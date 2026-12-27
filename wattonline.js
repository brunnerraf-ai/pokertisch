/* Watten online: reine Logik ohne Netz und Anzeige, läuft auf dem Server (und im Test). Gleiche Aufrufe wie online.js, server.js verteilt nach r.watt.
   Raum r: {watt: 1, code, stake, lot, size: 2 bis 4 Plätze, target, rules, strength, place, seats, queue, G: Spiel nach watten.js, frames, n, deadline, nextAt, out, serie, moods}
   Platz: Mensch {uid, name, look, wear, lvl, key, buy, in, away, miss, ready}, Bot {bot} oder null (leer, nur vor dem Start). Zu viert spielen Platz 0 und 2 gegen 1 und 3.
   Geld: Jede Partie kostet jeden Menschen den Einsatz (buy wächst, das Handy zieht ihn ab), Gewinner bekommen das Doppelte (zu dritt den geteilten Topf) als Gutschrift.
   frames des laufenden Spiels: {n, k: 'deal', s} · {n, k: 'act', i, a, s?} · {n, k: 'sign', i, z}. s ist der volle Stand, jeder sieht nur seine Sicht davon. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    B = node ? require('./bots.js') : root.Bots,
    M = node ? require('./money.js') : root.Money,
    W = node ? require('./watten.js') : root.Watten,
    WB = node ? require('./wattbots.js') : root.WattBots;
  const TURN = 30000,
    SLACK = 6000,
    REMATCH = 45000,
    PLACES = ['wstube', 'wgarten', 'whuette'];
  const pick = l => l[Math.floor(P.rnd() * l.length)],
    num = (x, a, b, d) => (Number.isInteger(x) && x >= a && x <= b ? x : d),
    fail = t => {
      const e = new Error(t);
      e.user = true;
      throw e;
    },
    copy = o => JSON.parse(JSON.stringify(o));
  const plain = o => {
    const r = {};
    if (o && typeof o === 'object')
      for (const k of Object.keys(o).slice(0, 14))
        if (/^[a-z]{1,8}$/i.test(k) && typeof o[k] === 'string' && /^[#\w-]{0,24}$/.test(o[k])) r[k] = o[k];
    return r;
  };
  const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
    newCode = () => Array.from({ length: 5 }, () => pick(CODE.split(''))).join('');
  const person = (u, r) => ({
    uid: u.uid,
    name: M.nick(u.name) || 'Gast',
    look: plain(u.look),
    wear: plain(u.wear),
    lvl: num(u.lvl, 1, 999, 1),
    key: Math.floor(P.rnd() * 1e9).toString(36) + r.n.toString(36),
    buy: 0,
    in: 0,
    away: false,
    miss: 0,
    ready: false
  });
  const humans = r => r.seats.filter(x => x && x.uid),
    seatOf = (r, uid) => r.seats.findIndex(x => x && x.uid === uid),
    running = r => !!r.G && !['done', 'over', 'start'].includes(r.G.phase),
    empty = r => !humans(r).length && !r.queue.length;

  function create(o, u) {
    const r = {
      v: 1,
      watt: 1,
      code: newCode(),
      stake: num(o.stake, 0, M.STAKES.length - 1, 0),
      size: num(o.size, 2, 4, 4),
      target: o.target === 15 ? 15 : 11,
      rules: { heben: o.heben !== false, maschine: o.maschine !== false, deuten: o.deuten !== false, wechsel: o.wechsel === true },
      strength: num(o.strength, 1, 5, 3),
      queue: [],
      G: null,
      frames: [],
      n: 0,
      deadline: 0,
      nextAt: 0,
      out: [],
      moods: {},
      serie: {}
    };
    r.lot = M.lot(r.stake, o.buy);
    r.strength = Math.max(r.strength, M.STAKES[r.stake].min);
    r.place = PLACES.includes(o.place) || /^[a-z]{3,10}$/.test(o.place || '') ? o.place : pick(PLACES);
    r.host = u.uid;
    r.seats = Array(r.size).fill(null);
    r.seats[0] = person(u, r);
    return r;
  }
  function join(r, u) {
    const i = seatOf(r, u.uid),
      old = i >= 0 ? r.seats[i] : r.queue.find(x => x.uid === u.uid);
    if (old) {
      Object.assign(old, {
        name: M.nick(u.name) || old.name,
        look: plain(u.look),
        wear: plain(u.wear),
        lvl: num(u.lvl, 1, 999, 1),
        away: false,
        miss: 0
      });
      flag(r);
      return;
    }
    if (humans(r).length + r.queue.length >= r.size) fail('Der Tisch ist voll');
    const p = person(u, r);
    if (r.G) r.queue.push(p);
    else {
      const order = r.size === 4 ? [2, 1, 3, 0] : [1, 2, 0],
        k = order.find(k => k < r.size && !r.seats[k]) ?? order.find(k => k < r.size && r.seats[k].bot); // sonst macht ein ausgesuchter Bot Platz
      r.seats[k] = p;
    } // der Zweite ist erst einmal Partner des Gastgebers
    if (!humans(r).some(x => x.uid === r.host)) r.host = u.uid;
  }
  function seat(r, uid, k) {
    // vor dem Start den Platz wechseln (und damit das Team), auch mit jemandem tauschen
    const i = seatOf(r, uid);
    if (i < 0 || r.G || !Number.isInteger(k) || k < 0 || k >= r.size || k === i) return false;
    const x = r.seats[k];
    r.seats[k] = r.seats[i];
    r.seats[i] = x;
    return true;
  }
  // Vor dem Start einen Bot aussuchen. Jeder am Tisch darf, ohne id sitzt dort wieder ein zufälliger. Um Chips gilt die Mindeststärke der Stufe
  function bot(r, uid, k, id) {
    if (seatOf(r, uid) < 0 || r.G || !Number.isInteger(k) || k < 0 || k >= r.size || (r.seats[k] && r.seats[k].uid)) return false;
    if (!id) {
      r.seats[k] = null;
      return true;
    }
    const b = Object.prototype.hasOwnProperty.call(B.byId, id) && B.BOTS.includes(B.byId[id]) && B.byId[id];
    if (!b) fail('Diesen Bot gibt es nicht');
    if (b.level < M.STAKES[r.stake].min) fail('Dieser Bot ist für die Stufe zu schwach');
    const da = r.seats.findIndex(x => x && x.bot === id);
    if (da >= 0) r.seats[da] = r.seats[k]; // sitzt er schon woanders, tauschen die Plätze
    r.seats[k] = { bot: id };
    return true;
  }
  function flag(r) {
    if (r.G)
      r.seats.forEach((x, i) => {
        const p = r.G.players[i];
        if (p && x) p.bot = !!(x.bot || x.away);
      });
  }
  function newBot(r) {
    const used = new Set(r.seats.map(x => x && x.bot)),
      free = B.BOTS.filter(b => !used.has(b.id)),
      l = free.filter(b => Math.abs(b.level - r.strength) <= (P.rnd() < 0.7 ? 0 : 1));
    return { bot: pick(l.length ? l : free).id };
  }
  function leave(r, uid, now) {
    const q = r.queue.findIndex(x => x.uid === uid);
    if (q >= 0) {
      r.queue.splice(q, 1);
      return;
    }
    const i = seatOf(r, uid);
    if (i < 0) return;
    if (!r.G) r.seats[i] = null;
    else {
      r.seats[i] = newBot(r);
      const p = r.G.players[i];
      Object.assign(p, { id: r.seats[i].bot, name: B.byId[r.seats[i].bot].name, bot: true });
    } // ein Bot spielt weiter, der Einsatz ist weg
    if (r.host === uid) r.host = (humans(r)[0] || r.queue[0] || {}).uid || null;
    if (r.G && running(r)) run(r, now);
    else if (r.G) tick(r, now);
  }
  const frame = (r, f) => {
    f.n = ++r.n;
    r.frames.push(f);
  };
  function match(r) {
    // neue Partie: Wartende setzen, Bots auffüllen, Einsätze zahlen
    for (const q of r.queue.splice(0)) {
      const k = r.seats.findIndex(x => !x || x.bot);
      if (k >= 0) r.seats[k] = q;
    }
    for (let i = 0; i < r.size; i++) if (!r.seats[i]) r.seats[i] = newBot(r);
    const last = r.G ? r.G.dealer : -1;
    r.seats.forEach(x => {
      if (x.uid) {
        x.buy += r.lot;
        x.in = r.lot;
        x.ready = false;
      }
    });
    r.G = W.create(
      r.seats.map(x => ({ id: x.bot || 'u' + x.key, name: x.bot ? B.byId[x.bot].name : x.name, bot: !!x.bot })),
      { target: r.target, rules: Object.assign({ wechsel: false }, r.rules), dealer: last < 0 ? undefined : (last + 1) % r.size }
    );
    flag(r);
  }
  function deal(r) {
    r.nextAt = 0;
    r.frames = [];
    r.moods = {};
    r.seats.forEach(x => {
      x.ready = false;
    });
    W.start(r.G);
    frame(r, { k: 'deal', s: copy(r.G) });
  }
  function start(r, uid, now) {
    if (r.G) return;
    if (uid !== r.host) fail('Nur der Gastgeber kann starten');
    match(r);
    deal(r);
    run(r, now);
  }

  const LEAD = {
    cut: 2600,
    wechsel: 1900,
    tausch: 1700,
    nein: 1500,
    schlag: 2100,
    farbe: 3400,
    raise: 1900,
    hold: 2100,
    fold: 1700,
    stay: 1200,
    go: 1500
  };
  function step(r, i, a, late) {
    // eine Handlung ausführen und als Bild festhalten
    const g = r.G,
      before = g.tricks.length,
      // zurückerhöht oder außer der Reihe gerufen: vollen Stand mitschicken
      konter =
        (a.type === 'raise' && (g.phase === 'raise' || g.toAct !== i)) || (a.type === 'hold' && !!g.ask && (!!g.ask.k || g.ask.turn !== g.ask.by));
    W.act(g, a, i);
    const f = { k: 'act', i, a };
    if (late) f.late = 1;
    if (konter || ['cut', 'farbe'].includes(a.type) || ['done', 'over'].includes(g.phase)) f.s = copy(g);
    frame(r, f);
    let ms = a.type === 'card' ? 1250 + (g.tricks.length > before ? 1500 : 0) : LEAD[a.type] || 1000;
    if (a.type === 'farbe' && g.rules.deuten && ['play', 'leave'].includes(g.phase))
      g.players.forEach((p, j) => {
        if (r.seats[j].bot && W.canSign(g, j)) {
          frame(r, { k: 'sign', i: j, z: W.sign(g, j, 3) });
          ms += 700;
        }
      });
    return ms;
  }
  function run(r, now) {
    // bis ein Mensch dran ist oder das Spiel endet
    const g = r.G;
    let lead = r.frames.length < 2 ? 2200 : 0,
      k = 0;
    flag(r);
    while (!['done', 'over'].includes(g.phase) && k++ < 400) {
      const f = r.frames[r.frames.length - 1];
      if (g.phase === 'play' && f && f.k === 'act' && f.a.type === 'card' && !f.ruf) {
        f.ruf = 1; // nach jeder Karte einmal: ruft ein Bot „Geht's ihr?“, der nicht dran ist?
        const j = WB.ruft(g);
        if (j >= 0) {
          lead += step(r, j, { type: 'raise' });
          continue;
        }
      }
      const i = g.toAct,
        x = r.seats[i];
      if (x.uid && !x.away) {
        rat(r, i);
        r.deadline = now + lead + TURN;
        r.nextAt = 0;
        return;
      }
      lead += step(r, i, WB.decide(g, i));
    }
    r.deadline = 0;
    if (r.nextAt) return;
    r.seats.forEach(x => {
      x.ready = false;
    });
    if (g.phase === 'over') {
      pay(r);
      r.nextAt = now + lead + REMATCH;
    } else r.nextAt = now + lead + 9000;
  }
  // Seid ihr gefragt, sagen die Bots auf deiner Seite gleich, was sie haben und was sie täten
  function rat(r, i) {
    const g = r.G;
    if (!['raise', 'leave'].includes(g.phase)) return;
    for (const j of W.mates(g, i)) if ((r.seats[j].bot || r.seats[j].away) && !((g.tells || {})[j] || {}).r) W.tell(g, j, WB.wort(g, j));
  }
  /* Ein Wort an den Partner: o = {w: Stiche, r: Rat, f: 1 = was hast du?}. Es liegt im Stand und zählt nicht als Bild: ein Zug, der gleichzeitig unterwegs ist, bleibt gültig */
  function tell(r, uid, o) {
    const i = seatOf(r, uid),
      g = r.G;
    if (i < 0 || !g || !o || ((g.tells || {})[i] || { n: 0 }).n >= 20) return false;
    if (!W.tell(g, i, { w: o.w, r: o.r, f: o.f ? 1 : 0 })) return false;
    if (o.f) for (const j of W.mates(g, i)) if (r.seats[j].bot || r.seats[j].away) W.tell(g, j, WB.wort(g, j));
    return true;
  }
  // Schlüssel der Menschen auf deiner Seite. Vor dem Start zählt der Platz (0 und 2 gegen 1 und 3), zu dritt gibt es ihn erst mit dem Spiel
  function partner(r, uid) {
    const i = seatOf(r, uid);
    if (i < 0 || r.size < 3 || (!r.G && r.size === 3)) return [];
    const l = r.G ? W.mates(r.G, i) : [(i + 2) % 4];
    return l.filter(j => r.seats[j] && r.seats[j].uid).map(j => r.seats[j].key);
  }
  function pay(r) {
    const g = r.G;
    r.seats.forEach((x, i) => {
      if (!x.uid || !x.in) return;
      x.in = 0;
      const won = g.champs.includes(i),
        k = x.uid;
      r.serie[k] = (r.serie[k] || 0) + (won ? 1 : 0);
      if (won) r.out.push({ uid: x.uid, key: x.key, amount: Math.round((r.lot * g.n) / g.champs.length) });
    });
    r.games = (r.games || 0) + 1;
  }
  function clean(a) {
    const t = a && a.type;
    if (t === 'card') {
      const o = { type: t, c: a.c };
      if (a.v > 0.7) o.v = Math.min(1.6, +a.v) || 0;
      return o;
    }
    if (t === 'schlag') return { type: t, r: a.r };
    if (t === 'farbe') return { type: t, s: a.s };
    if (t === 'cut') return { type: t, at: num(Math.round(a.at), 2, 30, 16) };
    return ['raise', 'hold', 'fold', 'stay', 'go', 'wechsel', 'tausch', 'nein'].includes(t) ? { type: t } : fail('Ungültige Aktion');
  }
  function act(r, uid, a, n, now) {
    const i = seatOf(r, uid),
      g = r.G;
    if (i < 0) fail('Du sitzt nicht an diesem Tisch');
    const x = r.seats[i];
    x.away = false;
    x.miss = 0;
    flag(r);
    const ruf = !!g && g.phase === 'play' && !!a && a.type === 'raise' && W.canRaise(g, i); // „Geht's ihr?“ darf man auch, wenn ein anderer dran ist
    if (!g || (g.toAct !== i && !ruf) || (n !== undefined && n !== r.n)) return false;
    try {
      step(r, i, clean(a));
    } catch (e) {
      fail(e.message);
    }
    run(r, now);
    return true;
  }
  function sign(r, uid) {
    const i = seatOf(r, uid),
      g = r.G;
    if (i < 0 || !g || !W.canSign(g, i)) return false;
    frame(r, { k: 'sign', i, z: W.sign(g, i, 3) });
    return true;
  }
  function tick(r, now) {
    const g = r.G;
    if (!g) return false;
    if (running(r) && r.deadline && now >= r.deadline + SLACK) {
      const i = g.toAct,
        x = r.seats[i];
      if (++x.miss >= 2) x.away = true;
      const a = WB.decide(g, i);
      step(r, i, a.type !== 'raise' ? a : g.phase === 'raise' ? { type: 'hold' } : { type: 'card', c: WB.rate(g, i, 30)[0].c }, 1);
      run(r, now);
      return true;
    } // Zeit um: ein Bot entscheidet, erhöht aber nie für dich
    const h = humans(r),
      da = h.filter(x => !x.away),
      all = da.length && da.every(x => x.ready);
    if (g.phase === 'done' && (all || (r.nextAt && now >= r.nextAt))) {
      if (!da.length) return false;
      deal(r);
      run(r, now);
      return true;
    }
    if (g.phase === 'over' && ((h.length && h.every(x => x.ready)) || (r.nextAt && now >= r.nextAt && h.some(x => x.ready)))) {
      r.seats.forEach((x, i) => {
        if (x.uid && !x.ready) r.seats[i] = newBot(r);
      });
      if (!humans(r).some(x => x.uid === r.host)) r.host = humans(r)[0].uid;
      match(r);
      deal(r);
      run(r, now);
      return true;
    } // Revanche: wer nicht will, für den setzt sich ein Bot
    return false;
  }
  function ready(r, uid, now) {
    const i = seatOf(r, uid);
    if (i < 0) return;
    const x = r.seats[i];
    x.away = false;
    x.miss = 0;
    flag(r);
    if (r.G && !running(r)) {
      x.ready = true;
      tick(r, now);
    }
  }
  // Umgezogen oder Level gestiegen: die anderen sehen es ab der nächsten Hand
  function dress(r, u) {
    const i = seatOf(r, u.uid),
      x = i >= 0 ? r.seats[i] : r.queue.find(q => q.uid === u.uid);
    if (!x) return false;
    Object.assign(x, { look: plain(u.look), wear: plain(u.wear), lvl: num(u.lvl, 1, 999, 1) });
  }
  function mood(r, uid, e) {
    const i = seatOf(r, uid);
    if (i < 0) return;
    const k = r.seats[i].key;
    r.moods[k] = {
      e: [...String(e || '')]
        .slice(0, 3)
        .join('')
        .replace(/[<>&"']/g, ''),
      n: ((r.moods[k] || {}).n || 0) + 1
    };
  }

  function seen(s, k) {
    return W.rotate(W.viewFor(s, k), k);
  }
  function view(r, uid, now) {
    const k = seatOf(r, uid),
      q = r.queue.find(x => x.uid === uid),
      me = k >= 0 ? r.seats[k] : q;
    if (!me) return null;
    const n = r.size;
    const who = x =>
      !x
        ? null
        : x.bot
          ? { bot: x.bot }
          : { name: x.name, look: x.look, wear: x.wear, lvl: x.lvl, away: x.away, ready: x.ready, mood: r.moods[x.key], wins: r.serie[x.uid] || 0 };
    const base = {
      v: 1,
      watt: 1,
      code: r.code,
      stake: r.stake,
      lot: r.lot,
      size: n,
      target: r.target,
      rules: r.rules,
      strength: r.strength,
      place: r.place,
      n: r.n,
      now,
      deadline: r.deadline,
      nextAt: r.nextAt,
      turn: TURN,
      games: r.games || 0,
      host: r.host === uid,
      hostName: (r.seats.concat(r.queue).find(x => x && x.uid === r.host) || {}).name || '',
      me: { key: me.key, buy: me.buy, ready: me.ready, seat: k, again: 0 },
      queue: r.queue.map(x => x.name),
      fill: true
    };
    if (k < 0 || !r.G) return Object.assign(base, { state: r.G ? 'queue' : 'lobby', people: r.seats.map(who), frames: [] });
    const m = i => (i - k + n) % n,
      mate = i => W.side(r.G, i) === W.side(r.G, k); // zu dritt wechseln die Seiten, darum aus dem Stand
    return Object.assign(base, {
      state: 'table',
      people: r.seats.slice(k).concat(r.seats.slice(0, k)).map(who),
      s: seen(r.G, k),
      frames: r.frames.map(f => {
        const o = { n: f.n, k: f.k };
        if (f.i !== undefined) o.i = m(f.i);
        if (f.a) o.a = f.a;
        if (f.late) o.late = 1;
        if (f.k === 'sign') o.z = mate(f.i) ? f.z : 1;
        if (f.s) o.s = seen(f.s, k);
        return o;
      })
    });
  }
  const peek = (r, uid) => ({
    watt: 1,
    code: r.code,
    stake: r.stake,
    lot: r.lot,
    size: r.size,
    target: r.target,
    mine: seatOf(r, uid) >= 0 || r.queue.some(x => x.uid === uid),
    hostName: (r.seats.concat(r.queue).find(x => x && x.uid === r.host) || {}).name || ''
  });
  const members = r => [
    ...new Set(
      humans(r)
        .concat(r.queue)
        .map(x => x.uid)
    )
  ];
  function close(r) {
    r.seats.forEach(x => {
      if (x && x.uid && x.in) {
        r.out.push({ uid: x.uid, key: x.key, amount: x.in });
        x.in = 0;
      }
    });
    r.seats = r.seats.map(x => (x && x.uid ? null : x));
    r.queue = [];
    r.G = null;
    r.frames = [];
  } // verlassener Tisch: Einsatz der offenen Partie zurück
  const no = () => false,
    api = {
      dress,
      create,
      join,
      seat,
      bot,
      leave,
      start,
      act,
      sign,
      tell,
      partner,
      tick,
      ready,
      mood,
      view,
      peek,
      members,
      empty,
      close,
      running,
      rebuy: no,
      help: no,
      TURN,
      SLACK,
      REMATCH
    };
  if (node) module.exports = api;
  else root.WattOnline = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
