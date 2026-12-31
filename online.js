/* Online-Tisch: reine Logik ohne Netz und ohne Anzeige. Läuft auf dem Server (und im Test).
   Raum r: {code, stake, size, fill, strength, place, seats, queue, S, frames, n, deadline, nextAt, out}
   Platz: {uid, name, look, wear, lvl, key, buy, stack, away, miss, gone, ready, again} oder {bot: id}
   Team gegen die Bosse (r.team = {st: Stufe, foes: [Bosse], n: Hände, over: '' | 'win' | 'lose', help: schon geteilt}): zwei Menschen gegen Bosse, gleiche Turnierchips für alle (TCHIPS), Blinds steigen.
   Beide sehen die Karten des anderen. Sind alle Bosse pleite, bekommt jeder seinen Einkauf mal Faktor, sonst ist er weg. x.stack ist dabei nur bis zum Start echtes Guthaben.
   r.art = anderes Pokerspiel aus modi.js ('' = Hold'em, 'mix' = jede Hand ein anderes), dann höchstens MAXLEUTE am Tisch.
   r.frage = {v: {uid: Anzahl}, max, zu}: Alle Einsätze stehen, die Beteiligten sagen, wie oft gelaufen wird. Es gilt die kleinste Zahl, Bots sind mit allem einverstanden, wer nicht antwortet, will einmal.
   frames der laufenden Hand: {n, k: 'deal' | 'next', s: voller Stand} oder {n, k: 'act', i, a}. Jeder sieht nur view(r, uid). */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const P = node ? require('./modi.js') : root.Poker, // Regeln samt der anderen Spiele
    B = node ? require('./bots.js') : root.Bots,
    M = node ? require('./money.js') : root.Money;
  const TURN = 30000,
    SLACK = 6000,
    LAUFZEIT = 10000,
    MAX = 10,
    PLACES = [
      ['kitchen', 'garden'],
      ['pub', 'train'],
      ['hall', 'beach'],
      ['casino', 'penthouse'],
      ['final', 'space']
    ];
  const pick = l => l[Math.floor(P.rnd() * l.length)],
    num = (x, a, b, d) => (Number.isInteger(x) && x >= a && x <= b ? x : d);
  const fail = t => {
    const e = new Error(t);
    e.user = true;
    throw e;
  };
  const copy = o => JSON.parse(JSON.stringify(o));
  // Aussehen kommt vom Handy des Spielers: nur kurze, harmlose Werte durchlassen
  const plain = o => {
    const r = {};
    if (o && typeof o === 'object')
      for (const k of Object.keys(o).slice(0, 14))
        if (/^[a-z]{1,8}$/i.test(k) && typeof o[k] === 'string' && /^[#\w-]{0,24}$/.test(o[k])) r[k] = o[k];
    return r;
  };
  const buyin = r => r.lot || M.STAKES[r.stake].buy,
    lotOf = (r, n) => M.lot(r.stake, n, buyin(r)); // Bots kaufen sich wie der Gastgeber ein, jeder Mensch wählt selbst
  function person(u, r, buy) {
    return {
      uid: u.uid,
      name: M.nick(u.name) || 'Gast',
      look: plain(u.look),
      wear: plain(u.wear),
      lvl: num(u.lvl, 1, 999, 1),
      key: Math.floor(P.rnd() * 1e9).toString(36) + r.n.toString(36),
      buy,
      stack: buy,
      away: false,
      miss: 0,
      gone: false,
      ready: false,
      again: 0
    };
  }
  const TEAM = [
    null,
    { foes: ['kalle', 'sina'], pays: 2, place: 'pub' },
    { foes: ['sina', 'aurelio', 'blanche'], pays: 3, place: 'casino' },
    { foes: ['kalle', 'sina', 'aurelio', 'blanche', 'magnus'], pays: 5, place: 'final' }
  ];
  const TCHIPS = 5000,
    UPS = 6,
    BLINDS = [100, 150, 200, 300, 400, 600, 800, 1200, 1600, 2400, 3200, 5000],
    bigOf = n => BLINDS[Math.min(BLINDS.length - 1, Math.floor(n / UPS))]; // alle UPS Hände steigen die Blinds
  const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
    newCode = () => Array.from({ length: 5 }, () => pick(CODE.split(''))).join('');

  function create(o, u) {
    const r = {
      v: 1,
      code: newCode(),
      stake: num(o.stake, 0, M.STAKES.length - 1, 0),
      size: num(o.size, 2, MAX, 6),
      fill: o.fill !== false,
      strength: num(o.strength, 1, 5, 1),
      nacht: B.NACHT.map(b => b.id).filter(id => Array.isArray(o.nacht) && o.nacht.includes(id)), // diese Nachtgäste setzen sich zuerst dazu
      seats: [],
      queue: [],
      S: null,
      frames: [],
      n: 0,
      deadline: 0,
      nextAt: 0,
      out: [],
      moods: {}
    };
    r.art = !num(o.team, 1, TEAM.length - 1, 0) && Object.prototype.hasOwnProperty.call(P.modi, o.art) ? o.art : '';
    if (r.art) r.size = Math.min(r.size, P.MAXLEUTE);
    r.lot = M.lot(r.stake, o.buy);
    r.strength = Math.max(r.strength, M.STAKES[r.stake].min);
    r.place = pick(PLACES[r.strength - 1]);
    r.host = u.uid;
    const st = num(o.team, 1, TEAM.length - 1, 0);
    if (st) {
      r.team = { st, foes: TEAM[st].foes.slice(), n: 0, over: '', help: 0 };
      r.fill = false;
      r.strength = 5;
      r.size = 2 + r.team.foes.length;
      r.place = TEAM[st].place;
    }
    r.seats.push(person(u, r, buyin(r)));
    return r;
  }
  const humans = r => r.seats.filter(x => x.uid && !x.gone),
    seatOf = (r, uid) => r.seats.findIndex(x => x.uid === uid && !x.gone),
    running = r => r.S && r.S.phase !== 'done';
  function join(r, u) {
    const i = seatOf(r, u.uid),
      q = r.queue.find(x => x.uid === u.uid),
      old = i >= 0 ? r.seats[i] : q;
    if (old) {
      Object.assign(old, {
        name: M.nick(u.name) || old.name,
        look: plain(u.look),
        wear: plain(u.wear),
        lvl: num(u.lvl, 1, 999, 1),
        away: false,
        miss: 0
      });
      return;
    }
    if (r.team && (r.S || humans(r).length >= 2)) fail(r.S ? 'Dieses Spiel läuft schon' : 'Dieses Team ist schon voll');
    if (humans(r).length + r.queue.length >= (r.art ? P.MAXLEUTE : MAX)) fail('Der Tisch ist voll');
    const p = person(u, r, r.team ? buyin(r) : lotOf(r, u.buy));
    if (r.S) r.queue.push(p);
    else r.seats.push(p);
    if (!humans(r).some(x => x.uid === r.host)) r.host = u.uid;
  }
  function pay(r, x) {
    const n = x.stack;
    if (n > 0) r.out.push({ uid: x.uid, key: x.key, amount: n });
    x.stack = 0;
  }
  function leave(r, uid, now) {
    const q = r.queue.findIndex(x => x.uid === uid);
    if (q >= 0) {
      pay(r, r.queue[q]);
      r.queue.splice(q, 1);
      return;
    }
    const i = seatOf(r, uid);
    if (i < 0) return;
    const x = r.seats[i],
      p = r.S && r.S.players[i];
    if (!r.S) {
      pay(r, x);
      r.seats.splice(i, 1);
    } else {
      x.gone = true;
      if (!running(r) || p.folded) settle(r, i);
    } // sonst nach der Hand
    if (r.host === uid) r.host = (humans(r)[0] || r.queue[0] || {}).uid || null;
    if (r.S) run(r, now);
  }
  function settle(r, i) {
    const x = r.seats[i],
      p = r.S.players[i];
    if (r.team) {
      if (!x.paid) {
        x.stack = r.team.over === 'win' ? x.buy * TEAM[r.team.st].pays : 0;
        p.stack = 0;
        pay(r, x);
        x.paid = true;
      }
      return;
    }
    x.stack = p.stack + x.again;
    x.again = 0;
    p.stack = 0;
    pay(r, x);
    x.paid = true;
  }
  const empty = r => !humans(r).length && !r.queue.length;

  /* ---------- Team gegen die Bosse ---------- */
  function seatTeam(r) {
    // beim Start: Menschen und Bosse abwechselnd
    const [a, b] = r.seats,
      f = r.team.foes.map(id => ({ bot: id })),
      h = Math.ceil(f.length / 2);
    r.seats = [a, ...f.slice(0, h), b, ...f.slice(h)];
    r.seats.forEach(x => {
      x.stack = 0;
    });
    r.S = P.createGame(
      r.seats.map(x => ({ id: x.bot || 'u' + x.key, name: x.bot ? B.byId[x.bot].name : x.name, stack: TCHIPS })),
      { sb: BLINDS[0] / 2, bb: BLINDS[0] }
    );
  }
  function judgeTeam(r) {
    // nach jeder Hand: ist es entschieden?
    if (r.team.over || !r.S || r.S.phase !== 'done') return;
    const up = f => r.seats.some((x, i) => f(x) && !x.gone && r.S.players[i].stack > 0);
    r.team.over = !up(x => x.bot) ? 'win' : !up(x => x.uid) ? 'lose' : '';
    if (r.team.over) {
      r.nextAt = 0;
      r.deadline = 0;
      r.seats.forEach((x, i) => {
        if (x.uid && !x.paid) settle(r, i);
      });
    }
  }
  // Einmal je Spiel: Wer noch Chips hat, holt den Partner mit zwei Fünfteln davon zurück
  function help(r, uid) {
    const i = seatOf(r, uid),
      T = r.team;
    if (i < 0 || !T || !r.S || T.over) return;
    if (running(r)) fail('Erst nach der Hand');
    if (T.help) fail('Das geht nur einmal je Spiel');
    const j = r.seats.findIndex((x, k) => x.uid && !x.gone && k !== i),
      me = r.S.players[i];
    if (j < 0 || r.S.players[j].stack > 0 || me.stack < 100) return;
    const n = Math.floor((me.stack * 0.4) / 50) * 50;
    me.stack -= n;
    r.S.players[j].stack = n;
    T.help = 1;
    r.seats[j].away = false;
    r.seats[j].miss = 0;
    frame(r, { k: 'help', s: copy(r.S) });
  }
  /* ---------- Zwischen zwei Händen: Plätze neu ordnen ---------- */
  function arrange(r) {
    const S = r.S,
      buy = buyin(r);
    let list = r.seats.map((x, i) => ({ x, p: S ? S.players[i] : null, dealer: S && i === S.button }));
    if (S)
      list.forEach((e, i) => {
        if (e.x.gone && !e.x.paid) settle(r, i);
      });
    for (const e of list) if (e.x.gone) e.x = null;
    const bot = () => {
      const used = new Set(list.map(e => e.x && e.x.bot)),
        gast = (r.nacht || []).find(id => !used.has(id));
      if (gast) return { bot: gast };
      const min = M.STAKES[r.stake].min,
        near = B.BOTS.filter(b => !used.has(b.id) && b.level >= min),
        l = near.filter(b => Math.abs(b.level - r.strength) <= (P.rnd() < 0.7 ? 0 : 1));
      return { bot: pick(l.length ? l : near).id };
    };
    for (const q of r.queue) {
      // neue Mitspieler: zuerst leere Plätze, dann Bots ersetzen, sonst anhängen
      const e =
        list.find(e => !e.x)
        || list
          .slice()
          .reverse()
          .find(e => e.x.bot && list.length >= r.size)
        || null;
      if (e) {
        e.x = q;
        e.p = null;
      } else list.push({ x: q, p: null });
    }
    r.queue = [];
    const want = r.fill ? r.size : 0,
      count = () => list.filter(e => e.x).length;
    for (const e of list)
      if (!e.x && count() < want) {
        e.x = bot();
        e.p = null;
      }
    while (count() < want) list.push({ x: bot(), p: null });
    if (!r.fill) for (const e of list) if (e.x && e.x.bot) e.x = null;
    for (let i = list.length - 1; i >= 0 && count() > Math.max(want, 0); i--) if (list[i].x && list[i].x.bot) list[i].x = null; // zu viele Bots
    let d = list.findIndex(e => e.dealer);
    while (d >= 0 && !list[d].x) d--;
    const dealer = d >= 0 ? list[d] : null;
    list = list.filter(e => e.x);
    for (const e of list) {
      const x = e.x,
        id = x.bot || 'u' + x.key,
        name = x.bot ? B.byId[x.bot].name : x.name;
      if (!e.p || e.p.id !== id) e.p = P.createGame([{ id, name, stack: x.bot ? buy : x.stack }]).players[0];
      e.p.name = name;
      if (x.bot) {
        if (e.p.stack <= 0) e.p.stack = buy;
      } else {
        if (x.again) {
          e.p.stack += x.again;
          x.again = 0;
        }
        x.stack = 0;
        x.ready = false;
      }
    }
    if (!r.S) {
      r.S = P.createGame([], { sb: M.STAKES[r.stake].sb, bb: M.STAKES[r.stake].bb });
      if (r.art === 'mix') r.S.mix = 1;
      else if (r.art) r.S.art = r.art;
    }
    r.seats = list.map(e => e.x);
    r.S.players = list.map(e => e.p);
    r.S.button = dealer ? list.indexOf(dealer) : r.S.handNo ? list.length - 1 : -1;
  }
  const frame = (r, f) => {
    f.n = ++r.n;
    r.frames.push(f);
  };
  function deal(r) {
    if (r.team) {
      if (r.team.over) return false;
      if (!r.S) seatTeam(r);
      const bb = bigOf(r.team.n++);
      r.S.bb = bb;
      r.S.sb = bb / 2;
      r.seats.forEach(x => {
        x.ready = false;
      });
    } else arrange(r);
    r.nextAt = 0;
    r.frames = [];
    r.frage = null;
    r.moods = {};
    const ok = r.S.players.filter(p => p.stack > 0).length >= 2 && r.seats.some((x, i) => x.uid && r.S.players[i].stack > 0);
    if (!ok) {
      r.S.phase = 'done';
      r.S.result = null;
      r.S.board = [];
      r.S.players.forEach(p => Object.assign(p, { hole: [], folded: true, bet: 0, last: '' }));
      frame(r, { k: 'wait', s: copy(r.S) });
      return false;
    }
    P.startHand(r.S);
    frame(r, { k: 'deal', s: copy(r.S) });
    return true;
  }
  function start(r, uid, now) {
    if (r.S) return;
    if (uid !== r.host) fail('Nur der Gastgeber kann starten');
    if (!r.fill && r.seats.length < 2) fail(r.team ? 'Dein Partner fehlt noch' : 'Es fehlen noch Mitspieler');
    deal(r);
    run(r, now);
  }

  /* ---------- Mehrmals laufen lassen ---------- */
  // true = geklärt, es geht weiter
  function lauffrage(r, max, t) {
    const S = r.S,
      wer = r.seats.filter((x, i) => x.uid && !x.gone && !x.away && !S.players[i].folded).map(x => x.uid);
    if (wer.length && !r.frage) {
      r.frage = { v: {}, max };
      r.deadline = t + LAUFZEIT;
      r.nextAt = 0;
    }
    if (wer.some(u => !r.frage.v[u]) && !r.frage.zu) return false;
    S.lauf = wer.length ? Math.min(...wer.map(u => r.frage.v[u] || 1)) : 1;
    S.gefragt = 1;
    r.frage = null;
    r.deadline = 0;
    return true;
  }
  function lauf(r, uid, k, now) {
    if (!r.frage || !running(r) || seatOf(r, uid) < 0) return false;
    r.frage.v[uid] = [1, 2, 4].includes(k) && k <= r.frage.max ? k : 1;
    const x = r.seats[seatOf(r, uid)];
    x.away = false;
    x.miss = 0;
    trim(r);
    run(r, now);
  }
  /* ---------- Weiterspielen, bis ein Mensch dran ist oder die Hand endet ---------- */
  function run(r, now) {
    const S = r.S;
    let lead = 0,
      g = 0;
    while (S.phase !== 'done' && g++ < 600) {
      if (S.phase === 'advance') {
        const oft = r.team ? 0 : P.laufGeht(S);
        if (oft && !lauffrage(r, oft, now + lead)) return;
        P.advance(S);
        frame(r, { k: 'next', s: copy(S) });
        lead += 1500;
        continue;
      }
      const i = S.toAct,
        x = r.seats[i],
        L = P.legal(S);
      if (x.uid && !x.gone && !x.away) {
        r.deadline = now + lead + TURN;
        r.nextAt = 0;
        return;
      }
      const a = x.bot ? B.decide(S) : L.canCheck ? { type: 'check' } : { type: 'fold' };
      P.act(S, a);
      frame(r, { k: 'act', i, a });
      lead += 900;
    }
    if (S.phase === 'done') {
      r.deadline = 0;
      r.seats.forEach((x, i) => {
        if (x.gone && !x.paid) settle(r, i);
      });
      if (r.team) {
        judgeTeam(r);
        if (r.team.over) return;
      }
      if (!r.nextAt) {
        r.nextAt = now + lead + (S.result && S.result.shown ? 9000 : 5000);
        r.seats.forEach(x => {
          x.ready = false;
        });
      }
    }
  }
  /* Alte Schritte der Hand weglassen, sonst wird die Nachricht an jedes Handy immer größer. Wer höchstens 10 Schritte zurückliegt, verpasst nichts. Vorne steht immer ein voller Stand */
  function trim(r) {
    let j = 0;
    r.frames.forEach((f, i) => {
      if (f.s && f.n <= r.n - 10) j = i;
    });
    if (j) r.frames = r.frames.slice(j);
  }
  function act(r, uid, a, n, now) {
    const i = seatOf(r, uid),
      S = r.S;
    if (i < 0) fail('Du sitzt nicht an diesem Tisch');
    const x = r.seats[i];
    x.away = false;
    x.miss = 0;
    if (!S || S.phase !== 'bet' || S.toAct !== i || (n !== undefined && n !== r.n)) return false; // zu spät: der neue Stand klärt es
    const t = a && a.type;
    if (!['fold', 'check', 'call', 'raise'].includes(t)) fail('Ungültige Aktion');
    const b = t === 'raise' ? { type: t, amount: a.amount } : { type: t };
    trim(r);
    try {
      P.act(S, b);
    } catch (e) {
      fail(e.message);
    }
    frame(r, { k: 'act', i, a: b });
    run(r, now);
    return true;
  }
  // Uhr: jedes Handy darf anklopfen, entschieden wird hier
  function tick(r, now) {
    const S = r.S;
    if (!S || (r.team && r.team.over)) return false;
    if (r.frage && r.deadline && now >= r.deadline + SLACK) {
      r.frage.zu = 1;
      trim(r);
      run(r, now);
      return true;
    }
    if (S.phase === 'bet' && r.deadline && now >= r.deadline + SLACK) {
      const i = S.toAct,
        x = r.seats[i],
        L = P.legal(S),
        a = L.canCheck ? { type: 'check' } : { type: 'fold' };
      if (++x.miss >= 2) x.away = true;
      trim(r);
      P.act(S, a);
      frame(r, { k: 'act', i, a, late: 1 });
      run(r, now);
      return true;
    }
    if (S.phase === 'done') {
      const h = r.seats.filter((x, i) => x.uid && !x.gone && !x.away && S.players[i].stack + x.again > 0),
        all = h.length && h.every(x => x.ready);
      if (r.queue.length && !S.result) {
        deal(r) && run(r, now);
        return true;
      }
      if ((r.nextAt && now >= r.nextAt) || (all && S.result) || (all && !S.result && S.players.length > 1)) {
        if (!h.length && !r.queue.length) return false;
        if (deal(r)) run(r, now);
        return true;
      }
    }
    return false;
  }
  function ready(r, uid, now) {
    const i = seatOf(r, uid);
    if (i < 0) return;
    const x = r.seats[i];
    x.away = false;
    x.miss = 0;
    if (r.S && !running(r)) {
      x.ready = true;
      tick(r, now);
    }
  }
  function rebuy(r, uid, now, n) {
    const i = seatOf(r, uid);
    if (i < 0 || !r.S || r.team) return;
    const x = r.seats[i],
      p = r.S.players[i];
    if (running(r) && !p.folded) fail('Erst nach der Hand');
    if (p.stack + x.again > 0) return;
    x.again = lotOf(r, n);
    x.buy += x.again;
    ready(r, uid, now);
    if (r.S.phase === 'done' && !r.S.result) tick(r, now);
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
    r.moods[r.seats[i].key] = {
      e: [...String(e || '')]
        .slice(0, 3)
        .join('')
        .replace(/[<>&"']/g, ''),
      n: ((r.moods[r.seats[i].key] || {}).n || 0) + 1
    };
  }

  /* ---------- Was ein Spieler sehen darf, mit ihm selbst auf Platz 0 ---------- */
  function turn(s, k, mate = -1) {
    const n = s.players.length,
      m = i => (i < 0 || i === undefined ? -1 : (i - k + n) % n),
      keys = o => Object.fromEntries(Object.entries(o || {}).map(([i, v]) => [m(+i), v])),
      c = P.viewFor(s, k);
    if (mate >= 0 && s.players[mate]) c.players[mate].hole = (s.players[mate].hole || []).slice();
    for (const p of c.players) {
      delete p.tilt;
      delete p.level;
    }
    c.players = c.players.slice(k).concat(c.players.slice(0, k));
    for (const f of ['button', 'toAct', 'sbSeat', 'bbSeat']) c[f] = m(c[f]);
    if (c.result) {
      const q = c.result;
      q.winners.forEach(w => {
        w.seat = m(w.seat);
      });
      q.pots.forEach(p => {
        p.seats = p.seats.map(m);
        p.winners = p.winners.map(m);
      });
      q.scores = keys(q.scores);
      q.hands = keys(q.hands);
      if (q.praemie) q.praemie = Object.assign(q.praemie, { seat: m(q.praemie.seat), von: keys(q.praemie.von) });
      for (const b of q.bretter || []) for (const f of ['scores', 'hands', 'won', 'five']) b[f] = keys(b[f]);
    }
    return c;
  }
  function view(r, uid, now) {
    const k = seatOf(r, uid),
      me = k >= 0 ? r.seats[k] : r.queue.find(x => x.uid === uid);
    if (!me) return null;
    const who = x =>
        x.bot
          ? { bot: x.bot }
          : { name: x.name, look: x.look, wear: x.wear, lvl: x.lvl, away: x.away || x.gone, ready: x.ready, mood: r.moods[x.key] },
      n = r.seats.length;
    const base = {
      v: 1,
      code: r.code,
      stake: r.stake,
      lot: buyin(r),
      size: r.size,
      fill: r.fill,
      strength: r.strength,
      art: r.art || undefined,
      frage: r.frage && k >= 0 ? { max: r.frage.max, mein: r.frage.v[uid] || 0, dabei: !!r.S && !r.S.players[k].folded } : undefined,
      place: r.place,
      n: r.n,
      now,
      deadline: r.deadline,
      nextAt: r.nextAt,
      turn: TURN,
      host: r.host === uid,
      hostName: (r.seats.concat(r.queue).find(x => x.uid === r.host) || {}).name || '',
      me: { key: me.key, buy: me.buy, again: me.again, ready: me.ready },
      queue: r.queue.map(x => x.name)
    };
    if (r.team)
      base.team = {
        st: r.team.st,
        foes: r.team.foes,
        pays: TEAM[r.team.st].pays,
        win: me.buy * TEAM[r.team.st].pays,
        over: r.team.over,
        help: r.team.help,
        n: r.team.n,
        up: UPS - ((Math.max(1, r.team.n) - 1) % UPS),
        next: bigOf((Math.floor((Math.max(1, r.team.n) - 1) / UPS) + 1) * UPS)
      };
    const mate = r.team && r.S ? r.seats.findIndex((x, i) => x.uid && i !== k) : -1;
    if (k < 0 || !r.S) return Object.assign(base, { state: r.S ? 'queue' : 'lobby', people: r.seats.map(who), frames: [] });
    return Object.assign(base, {
      state: 'table',
      people: r.seats.slice(k).concat(r.seats.slice(0, k)).map(who),
      frames: r.frames.map(f =>
        f.k === 'act' ? { n: f.n, k: f.k, i: (f.i - k + n) % n, a: f.a, late: f.late } : { n: f.n, k: f.k, s: turn(f.s, k, mate) }
      )
    });
  }
  // Was jemand vor dem Beitreten sieht: Stufe und Gastgeber
  const peek = (r, uid) => ({
    team: r.team ? { st: r.team.st, pays: TEAM[r.team.st].pays, foes: r.team.foes } : undefined,
    code: r.code,
    stake: r.stake,
    art: r.art || undefined,
    lot: buyin(r),
    mine: seatOf(r, uid) >= 0 || r.queue.some(x => x.uid === uid),
    hostName: (r.seats.concat(r.queue).find(x => x.uid === r.host) || {}).name || ''
  });
  const members = r => [
    ...new Set(
      r.seats
        .filter(x => x.uid && !x.gone)
        .concat(r.queue)
        .map(x => x.uid)
    )
  ];
  // Verlassene Tische auflösen: jeder bekommt seine Chips zurück
  function close(r, now) {
    for (const uid of members(r)) leave(r, uid, now);
    if (r.S && running(r)) run(r, now);
    if (r.S)
      r.seats.forEach((x, i) => {
        if (x.uid && !x.paid) settle(r, i);
      });
  }

  const api = {
    TEAM,
    TCHIPS,
    help,
    dress,
    create,
    join,
    leave,
    start,
    act,
    tick,
    ready,
    rebuy,
    lauf,
    mood,
    view,
    peek,
    members,
    empty,
    close,
    turn,
    running,
    buyin,
    TURN,
    LAUFZEIT,
    SLACK,
    MAX
  };
  if (node) module.exports = api;
  else root.Online = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
