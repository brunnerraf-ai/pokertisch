/* Hand des Tages: zu jedem Datum gehört genau eine Hand, für alle Spieler gleich. Kennt keine Anzeige.
   Karten, Gegner und Platz hängen nur am Datum, die Bots würfeln mit einem Zufall, der ebenfalls daran hängt. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    B = node ? require('./bots.js') : root.Bots,
    C = node ? require('./coach.js') : root.Coach;
  const STACK = 10000,
    SB = 50,
    BB = 100,
    FOES = 5;
  function rng(text) {
    // gleicher Text, gleiche Zahlenfolge auf jedem Gerät (nur ganze Zahlen)
    let a = 2166136261;
    for (const ch of text) a = Math.imul(a ^ ch.charCodeAt(0), 16777619) >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const copy = s => JSON.parse(JSON.stringify(s)),
    value = c => (c >> 2) + 2;
  // Lohnt es sich, mit diesen zwei Karten mitzuspielen? Sonst wäre die Hand des Tages nur ein Fold.
  function playable([a, b]) {
    const x = Math.max(value(a), value(b)),
      y = Math.min(value(a), value(b)),
      same = (a & 3) === (b & 3);
    return x === y ? x >= 4 : y >= 10 || (x === 14 && (same || y >= 9)) || (same && x - y === 1 && y >= 6);
  }
  const board = s => {
    const t = copy(s);
    let k = 0;
    while (t.phase !== 'done' && k++ < 200) {
      if (t.phase === 'advance') P.advance(t);
      else P.act(t, P.legal(t).canCheck ? { type: 'check' } : { type: 'call' });
    }
    return t.board;
  };
  function make(day, me, names) {
    // names: id => Name
    for (let k = 0; ; k++) {
      const r = rng(day + '#' + k),
        ids = [];
      for (let l = 1; ids.length < FOES; l = (l % 5) + 1) {
        const pool = B.BOTS.filter(b => b.level === l && !ids.includes(b.id));
        ids.push(pool[Math.floor(r() * pool.length)].id);
      }
      const s = P.createGame([{ id: me.id, name: me.name, stack: STACK }].concat(ids.map(id => ({ id, name: B.byId[id].name, stack: STACK }))), {
        sb: SB,
        bb: BB
      });
      P.withRandom(r, () => P.startHand(s));
      if (k < 400 && !playable(s.players[0].hole)) continue;
      // spannend heißt: deine Karten treffen etwas, und mindestens ein Gegner auch
      const five = board(s),
        low = P.category(P.evaluate(five)),
        hit = p => P.category(P.evaluate(p.hole.concat(five))) > low;
      if (k < 400 && !(hit(s.players[0]) && s.players.slice(1).some(hit))) continue;
      s.day = { d: day, n: 0, moves: [] };
      s.buy = STACK;
      s.stake = 0;
      return s;
    }
  }
  // Eigener Zufall je Zug: gleiche Entscheidungen führen bei allen zum gleichen Verlauf
  const seeded = (s, f) => P.withRandom(rng([s.day.d, s.street, s.toAct, s.day.n].join('|')), f);
  const decide = s => seeded(s, () => B.decide(s));
  const step = s => {
    s.day.n++;
  };
  const net = s => Math.round(((s.players[0].stack - STACK) / BB) * 10) / 10;
  function trainer(day, me) {
    // was der Trainer aus derselben Hand holt
    const s = make(day, me || { id: 'du', name: 'Du' });
    let k = 0;
    while (s.phase !== 'done' && k++ < 300) {
      if (s.phase === 'advance') {
        P.advance(s);
        continue;
      }
      const a = s.toAct
        ? decide(s)
        : seeded(s, () => {
            const x = C.study(s);
            return x.best === 'raise' ? { type: 'raise', amount: x.std } : { type: x.best };
          });
      P.act(s, a);
      step(s);
    }
    return net(s);
  }
  const de = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n).toLocaleString('de-DE');
  const share = (day, r) =>
    `Hand des Tages vom ${+day.slice(8)}.${+day.slice(5, 7)}.: Ich habe ${de(r.bb)} Big Blinds geholt, ${r.ok} von ${r.of} Entscheidungen ohne Fehler. Du bekommst genau dieselben Karten. Schaffst du mehr?`;
  const api = { BB, rng, playable, make, decide, seeded, step, net, trainer, share, de };
  if (node) module.exports = api;
  else root.Daily = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
