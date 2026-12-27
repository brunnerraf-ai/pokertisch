/* Watten rund um die Regeln: Geld, Preiswatten, Bindung zum Partner, Statistik, Blatt des Tages, Story. Kennt keine Anzeige. Nie Echtgeld.
   Stand w (eigener Speicher): {v, m: laufende Partie oder null, st: Statistik, bond: {Figur: {n, w}}, day, tale: {Level: Sterne}, set: Einstellungen}
   Partie m: {g: Spiel nach watten.js, mode, lot, stake, place, put: gezahlter Einsatz, plus: bisher gewonnen, cup, lv, day}
   mode: wirt (Einsatz je Partie) · punkt (jeder Punkt kostet) · preis (Turnier) · frei (Übung mit Trainer) · tag (Blatt des Tages) · story */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    W = node ? require('./watten.js') : root.Watten,
    B = node ? require('./bots.js') : root.Bots,
    WB = node ? require('./wattbots.js') : root.WattBots;
  const MODES = {
    wirt: ['Wirtshaus', 'Einsatz je Partie. Die Verlierer zahlen die Runde.'],
    punkt: ['Punktgeld', 'Jeder Punkt kostet Chips, abgerechnet nach jedem Spiel.'],
    preis: ['Preiswatten', 'Turnier mit acht Paaren und Startgeld. Wer verliert, ist draußen.'],
    frei: ['Üben', 'Ohne Einsatz, mit Trainer.']
  };
  const price = lot => Math.max(10, Math.round(lot / 10)),
    PRIZE = [5, 2, 0.5],
    ROUND = ['Viertelfinale', 'Halbfinale', 'Finale']; // Preise je Person in Startgeldern: 8 Paare zahlen 16, ausgeschüttet werden 2 x 5 + 2 x 2 + 4 x 0,5 = 16
  const fresh = () => ({
    v: 1,
    m: null,
    st: {
      p: 0,
      w: 0,
      h: 0,
      hw: 0,
      up: 0,
      upw: 0,
      held: 0,
      gone: 0,
      mach: 0,
      bum: 0,
      run: 0,
      best: 0,
      plus: 0,
      big: 0,
      cup: 0,
      cupw: 0,
      tr: 0,
      maxi: 0,
      dec: 0,
      good: 0
    },
    bond: {},
    day: {},
    tale: {},
    set: {
      mode: 'wirt',
      n: 4,
      target: 11,
      mate: 'karl',
      foes: ['lisa', 'willi'],
      place: 'auto',
      heben: true,
      maschine: true,
      deuten: true,
      wechsel: true,
      hints: true
    }
  });
  function load(d) {
    const w = fresh();
    if (!d || d.v !== 1) return w;
    for (const k of ['st', 'set']) Object.assign(w[k], d[k]);
    for (const k of ['bond', 'day', 'tale']) w[k] = Object.assign({}, d[k]);
    if (d.cup && d.cup.c && Array.isArray(d.cup.c.pairs)) w.cup = d.cup;
    const s = w.set;
    if (!MODES[s.mode]) s.mode = 'wirt';
    if (![2, 3, 4].includes(s.n)) s.n = 4;
    if (!B.byId[s.mate]) s.mate = 'karl';
    s.foes = (s.foes || []).filter(id => B.byId[id] && id !== s.mate);
    for (const id of ['lisa', 'willi', 'otto']) if (s.foes.length < 2 && !s.foes.includes(id) && id !== s.mate) s.foes.push(id);
    s.foes.length = 2;
    const g = d.m && d.m.g;
    if (g && g.v === 1 && Array.isArray(g.players) && g.players.every(p => p.id === 'du' || B.byId[p.id])) {
      w.m = d.m;
      g.players.forEach(p => {
        if (B.byId[p.id]) p.name = B.byId[p.id].name;
      });
    }
    return w;
  }

  /* ---------- Bindung: Je öfter ihr zusammen spielt, desto mehr zeigt ihr euch ---------- */
  const STEP = [0, 3, 8, 20],
    STAGE = ['Neu zusammen', 'Eingespielt', 'Gutes Gespann', 'Blindes Verständnis'],
    SHOWS = [
      'Zeigt dir die Kritischen.',
      'Zeigt dir auch den Rechten.',
      'Zeigt dir auch, wie viele Blinde da sind.',
      'Zeigt dir alles, auch die Trümpfe.'
    ];
  const bond = (w, id) => {
    const b = w.bond[id] || { n: 0, w: 0 };
    let s = 0;
    STEP.forEach((x, i) => {
      if (b.n >= x) s = i;
    });
    return { n: b.n, w: b.w, s, name: STAGE[s], shows: SHOWS[s], next: STEP[s + 1] ? STEP[s + 1] - b.n : 0 };
  };

  /* ---------- Geld ---------- */
  function begin(w, o) {
    // o: {mode, players: [ids ohne dich], lot, stake, place, target, rules, score, name}
    const list = [{ id: 'du', name: o.name || 'Du' }].concat(o.players.map(id => ({ id, name: B.byId[id].name, bot: true }))),
      g = W.create(list, { target: o.target, rules: o.rules, dealer: o.dealer });
    if (o.score) g.score = o.score.slice();
    return (w.m = {
      g,
      mode: o.mode,
      lot: o.lot || 0,
      stake: o.stake || 0,
      place: o.place,
      put: o.mode === 'wirt' ? o.lot : 0,
      plus: 0,
      cup: o.cup || null,
      lv: o.lv || 0,
      day: o.day || '',
      log: { good: 0, all: 0 }
    });
  }
  // Nach jedem Spiel beim Punktgeld: was sich auf deinem Konto ändert
  function handPay(m) {
    const g = m.g,
      r = g.result;
    if (m.mode !== 'punkt' || !r) return 0;
    const me = r.win.includes(0),
      n = r.pts * price(m.lot);
    if (g.n < 4 && g.n === 3) return W.side(g, 0) === 0 ? (me ? 2 : -2) * n : (me ? 1 : -1) * n;
    return me ? n : -n;
  }
  // Partie vorbei: was dir ausgezahlt wird (dein Einsatz ist schon weg)
  function matchPay(m) {
    const g = m.g;
    if (g.phase !== 'over' || m.mode !== 'wirt') return 0;
    return g.champs.includes(0) ? Math.round((m.lot * g.n) / g.champs.length) : 0;
  }

  /* ---------- Statistik nach jedem Spiel und jeder Partie ---------- */
  function countHand(w, m = w.m) {
    // m: die laufende Partie, online die Sicht vom Server
    const g = m.g,
      s = w.st,
      r = g.result,
      me = r.win.includes(0),
      mv = g.moves || [];
    s.h++;
    if (me) s.hw++;
    const up = mv.filter(x => x.i === 0 && x.type === 'raise').length;
    s.up += up;
    if (up && r.why === 'aufgabe' && me) s.upw++;
    s.held += mv.filter(x => x.i === 0 && x.type === 'hold').length;
    s.gone += mv.filter(x => x.i === 0 && x.type === 'fold').length;
    s.tr += g.tricks.filter(t => t.w === 0).length;
    if (r.why === 'maschine' && g.machine === 0) s.mach++;
    if (me && r.pts > s.big) s.big = r.pts;
    if (g.tricks.some(t => t.w === 0 && t.c === W.MAXI)) s.maxi++;
    return me;
  }
  function countMatch(w, m = w.m) {
    const g = m.g,
      s = w.st,
      won = g.champs.includes(0);
    s.p++;
    if (won) {
      s.w++;
      s.run++;
      s.best = Math.max(s.best, s.run);
    } else {
      s.bum++;
      s.run = 0;
    }
    if (g.n === 4 && B.byId[g.players[2].id]) {
      const id = g.players[2].id,
        b = (w.bond[id] = w.bond[id] || { n: 0, w: 0 }),
        was = bond(w, id).s;
      b.n++;
      if (won) b.w++;
      const now = bond(w, id).s;
      if (now > was) return { won, stage: now, mate: id };
    }
    return { won };
  }

  /* ---------- Preiswatten: acht Paare, wer verliert, ist draußen ---------- */
  function cup(mate, min = 1) {
    // min: an teuren Tischen treten nur stärkere Figuren an (sind es zu wenige, kommen die nächstbesten dazu)
    const pool = P.shuffle(
        P.shuffle(B.BOTS.filter(b => b.id !== mate))
          .sort((a, b) => Math.min(min, b.level) - Math.min(min, a.level))
          .slice(0, min > 1 ? Math.max(14, B.BOTS.filter(b => b.id !== mate && b.level >= min).length) : 29)
          .map(b => b.id)
      ),
      pairs = [['du', mate]];
    while (pairs.length < 8) pairs.push([pool.pop(), pool.pop()]);
    const rest = P.shuffle(pairs.slice(1));
    return { r: 0, pairs: [pairs[0]].concat(rest), live: [0, 1, 2, 3, 4, 5, 6, 7], res: [], out: false };
  }
  const foe = c => c.pairs[c.live[c.live.indexOf(0) ^ 1]]; // euer Gegner in dieser Runde
  // Ein Schritt einer Partie nur mit Bots, für die anderen Tische
  function auto(g) {
    if (g.phase === 'start' || g.phase === 'done') return W.start(g);
    g.players.forEach((p, i) => {
      if (W.canSign(g, i)) W.sign(g, i, 2);
    });
    return W.act(g, WB.decide(g));
  }
  const table = (a, b, target) =>
    W.create(
      [a[0], b[0], a[1], b[1]].map(id => ({ id, name: B.byId[id] ? B.byId[id].name : 'Du', bot: true })),
      { target }
    );
  function cupRound(c, mine, others) {
    // mine: [ihr, die anderen], others: Ergebnisse der übrigen Tische in Reihenfolge
    const next = [],
      res = [];
    let k = 0;
    for (let i = 0; i < c.live.length; i += 2) {
      const a = c.live[i],
        b = c.live[i + 1],
        s = a === 0 ? mine : b === 0 ? mine.slice().reverse() : others[k++];
      res.push([a, b, s[0], s[1]]);
      next.push(s[0] > s[1] ? a : b);
    }
    c.res.push(res);
    c.live = next;
    c.r++;
    c.out = !next.includes(0);
    return c;
  }
  const cupPrize = c => (!c.out && c.live.length === 1 ? PRIZE[0] : c.out && c.r === 3 ? PRIZE[1] : c.out && c.r === 2 ? PRIZE[2] : 0);
  const cupPlace = c => (!c.out && c.live.length === 1 ? 'Sieger' : c.r === 3 ? 'Zweiter' : c.r === 2 ? 'Halbfinale' : 'Viertelfinale');

  /* ---------- Blatt des Tages: fünf Spiele, für alle dieselben Karten ---------- */
  const rng = seed => () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const hash = t => [...t].reduce((a, c) => Math.imul(a ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261),
    DAYS = 5;
  const seeded = (key, f) => P.withRandom(rng(hash(key)), f);
  function dayPlayers(d) {
    return seeded(d + 'wer', () => {
      const l = P.shuffle(B.BOTS.filter(b => b.level > 1).map(b => b.id)),
        s = P.shuffle(B.BOTS.filter(b => b.level > 3).map(b => b.id));
      return [s[0], l.find(x => !s.slice(0, 2).includes(x)), s[1]];
    });
  }
  const dayDeck = (d, n) => seeded(d + 'blatt' + n, () => P.shuffle(Array.from({ length: 32 }, (_, i) => i)));
  const dayDecide = (m, g) => seeded([m.day, g.handNo, g.tricks.length, g.trick.length, g.phase, g.toAct, g.value].join(), () => WB.decide(g));
  const dayText = (d, r) =>
    `Blatt des Tages vom ${+d.slice(8)}.${+d.slice(5, 7)}.: ${r[0]} zu ${r[1]} nach fünf Spielen Watten. Du bekommst genau dieselben Karten. Schaffst du mehr?`;

  /* ---------- Story: Der Weg zum Wattkönig ---------- */
  const CH = [
    ['wstube', 'Das Stüberl'],
    ['wgarten', 'Der Biergarten'],
    ['whuette', 'Die Berghütte'],
    ['wwiesn', 'Das Festzelt']
  ];
  const L = (t, foes, mate, o, text) => Object.assign({ t, foes, mate, target: 11, text }, o);
  const LEVELS = [
    L('Servus am Stammtisch', ['otto', 'gerda'], 'lisa', { target: 5 }, 'Zum Warmwerden: Wer zuerst 5 Punkte hat, gewinnt.'),
    L('Das erste Bier', ['toni', 'ben'], 'lisa', { target: 7 }, 'Bis 7 Punkte. Schau deinem Partner ins Gesicht, er zeigt dir seine Kritischen.'),
    L(
      'Pokerface',
      ['emma', 'chris'],
      'karl',
      { target: 7, rules: { deuten: false } },
      'Heute wird nicht gedeutet. Jeder verlässt sich auf sein Gefühl.'
    ),
    L('Aufholjagd', ['bruno', 'rolf'], 'karl', { score: [0, 4] }, 'Ihr liegt schon 0 zu 4 hinten. Trau dich zu erhöhen.'),
    L(
      'Die Stammtischbrüder',
      ['kalle', 'bruno'],
      'karl',
      { boss: 1 },
      'Kalle sitzt hier seit dreißig Jahren jeden Tag. Er erhöht gern und gibt nie auf.'
    ),
    L(
      'Unter Kastanien',
      ['heidi', 'susi'],
      'nina',
      {},
      'Eine ganze Partie bis 11. Neu ist der Schlagwechsel: Wer den Schlag ansagt, darf mit dem Geber tauschen.'
    ),
    L('Unter vier Augen', ['jonas'], '', { n: 2, target: 9 }, 'Zu zweit: Du gegen Rico. Wer gibt, sagt die Farbe an, der andere den Schlag.'),
    L('Teures Pflaster', ['fatima', 'jonas'], 'nina', { rules: { basis: 3 } }, 'Heute zählt jedes Spiel von Anfang an 3 Punkte.'),
    L('Ohne Netz', ['igor', 'paul'], 'gerda', { rules: { deuten: false } }, 'Wieder ohne Zeichen und mit Gerda, die sich nicht alles merkt.'),
    L('Die Geschäftsleute', ['sina', 'jonas'], 'nina', { boss: 2 }, 'Sina rechnet, Rico macht Druck. Halt dagegen, wenn deine Karten es hergeben.'),
    L('Hüttengaudi', ['clara', 'igor'], 'hans', {}, 'Bis 11 gegen Käpt’n Rubina und Meister Takeo.'),
    L(
      'Drei am Berg',
      ['willi', 'yuki'],
      '',
      { n: 3 },
      'Zu dritt: Wer den Schlag ansagt, spielt allein. Der Geber sagt die Farbe an und hält mit dem Dritten dagegen. Jeder zählt für sich.'
    ),
    L('Lange Nacht', ['max', 'ines'], 'hans', { target: 15 }, 'Heute geht es bis 15.'),
    L('Steiler Anstieg', ['willi', 'falk'], 'toni', { score: [0, 5] }, 'Ihr fangt mit 0 zu 5 an.'),
    L('Das Traumpaar', ['aurelio', 'blanche'], 'hans', { boss: 3 }, 'Aurelio und Blanche spielen seit Jahren zusammen. Sie verstehen sich blind.'),
    L('Ozapft is', ['kern', 'falk'], 'viktor', {}, 'Zwei von der Uni. Sie zählen jede Karte mit.'),
    L('Auf Messers Schneide', ['leo', 'sophia'], 'viktor', { score: [9, 9] }, 'Es steht 9 zu 9, beide sind gespannt. Jedes Spiel zählt 3.'),
    L('Blindflug', ['aylin', 'viktor'], 'vera', { rules: { deuten: false } }, 'Gegen Medusa und Sherlock, ohne Zeichen.'),
    L('Bis fünfzehn', ['vera', 'leo'], 'viktor', { target: 15, score: [0, 3] }, 'Bis 15, und die anderen haben schon 3 Punkte.'),
    L('Der Wattkönig', ['magnus', 'blanche'], 'vera', { boss: 4 }, 'Magnus hat den Titel noch nie verloren. Hol ihn dir.')
  ].map((x, i) =>
    Object.assign(x, { id: i + 1, ch: Math.floor(i / 5), n: x.n || 4, rules: Object.assign(i < 5 ? { wechsel: false } : {}, x.rules) })
  ); // im ersten Kapitel noch ohne Schlagwechsel
  const open = (w, id) => id === 1 || !!w.tale[id - 1],
    starsFor = g => {
      const a = g.score[0],
        b = Math.max(...g.score.filter((_, i) => i));
      return a < g.target || !g.champs.includes(0) ? 0 : b < g.target * 0.4 ? 3 : b < g.target * 0.75 ? 2 : 1;
    };
  const api = {
    MODES,
    price,
    PRIZE,
    ROUND,
    fresh,
    load,
    STAGE,
    STEP,
    SHOWS,
    bond,
    begin,
    handPay,
    matchPay,
    countHand,
    countMatch,
    cup,
    foe,
    auto,
    table,
    cupRound,
    cupPrize,
    cupPlace,
    DAYS,
    dayPlayers,
    dayDeck,
    dayDecide,
    dayText,
    seeded,
    CH,
    LEVELS,
    open,
    starsFor
  };
  if (node) module.exports = api;
  else root.WattSpiel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
