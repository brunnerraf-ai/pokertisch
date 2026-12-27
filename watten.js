/* Bayerisches Watten: die Regeln. Kennt keine Anzeige und kein Netz, läuft auf dem Handy, dem Server und im Test.
   Karte = Farbe * 8 + Rang. Farben: 0 Eichel, 1 Gras, 2 Herz, 3 Schellen. Ränge: 0 Sieben bis 7 Ass.
   Partie g: {n: Spieler, target: 11 | 15, rules: {heben, maschine, deuten, wechsel}, players: [{id, name, bot, hand}], dealer, fore, phase, toAct, schlag, farbe, value, raiser, ask, trick, tricks, score, signs, result}
   phase: cut (abheben) → schlag [⇄ wechsel: Schlagwechsel angeboten] → farbe → [leave: gespannt, gehen oder bleiben] → play ⇄ raise (Gegner halten oder geben auf) → done (Spiel vorbei) → over (Partie vorbei)
   Zu viert spielen 0+2 gegen 1+3, zu zweit jeder für sich, zu dritt der Schlag-Ansager (links vom Geber) allein gegen den Geber und den Dritten (jeder hat eigene Punkte).
   Den Schlag sagt der Nächste nach dem Geber an, die Farbe der Geber. Nehmen sie den Schlagwechsel, ist es umgekehrt (g.wechsel: 0 nein, 1 angeboten, 2 angenommen, 3 abgelehnt).
   Ausspielen tut immer der Nächste nach dem Geber.
   Regeln nach pagat.com (Bayerisch) und den gängigen Wirtshausregeln: gespannt ab 2 Punkten vor dem Ziel, dann zählt jedes Spiel 3. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  const SUITS = ['Eichel', 'Gras', 'Herz', 'Schellen'],
    RANKS = ['Sieben', 'Acht', 'Neun', 'Zehn', 'Unter', 'Ober', 'König', 'Ass'],
    CALLS = ['Siebener', 'Achter', 'Neuner', 'Zehner', 'Unter', 'Ober', 'König', 'Ass'],
    SHORT = ['7', '8', '9', '10', 'U', 'O', 'K', 'A'];
  const MAXI = 22,
    BELLI = 24,
    SPITZ = 0,
    KRIT = [MAXI, BELLI, SPITZ],
    KNAME = { [MAXI]: 'Maxi', [BELLI]: 'Belli', [SPITZ]: 'Spitz' };
  const suit = c => c >> 3,
    rank = c => c & 7,
    krit = c => c === MAXI || c === BELLI || c === SPITZ,
    name = c => SUITS[suit(c)] + '-' + RANKS[rank(c)];
  const fail = t => {
    const e = new Error(t);
    e.user = true;
    throw e;
  };

  /* Wie stark ist eine Karte? lead: zuerst gespielte Karte. 0 = kann nicht stechen. Gleich starke Karten: die frühere sticht */
  function power(c, lead, schlag, farbe) {
    if (c === MAXI) return 1000;
    if (c === BELLI) return 999;
    if (c === SPITZ) return 998;
    if (rank(c) === schlag) return suit(c) === farbe ? 900 : 800;
    if (suit(c) === farbe) return 700 + rank(c);
    return lead >= 0 && suit(c) === suit(lead) && !special(lead, schlag, farbe) ? 100 + rank(c) : 0;
  }
  const special = (c, schlag, farbe) => krit(c) || rank(c) === schlag || suit(c) === farbe; // Kritischer, Schlag oder Trumpf
  const haupt = g => {
    const c = g.farbe * 8 + g.schlag;
    return krit(c) ? -1 : c;
  }; // der Rechte: Schlag in Trumpffarbe
  function best(trick, schlag, farbe) {
    let b = 0;
    for (let k = 1; k < trick.length; k++) if (power(trick[k].c, trick[0].c, schlag, farbe) > power(trick[b].c, trick[0].c, schlag, farbe)) b = k;
    return b;
  }
  // Art der Karte in diesem Spiel: krit, haupt, blind (Schlag in anderer Farbe), trumpf oder ''
  const kind = (c, schlag, farbe) =>
    krit(c) ? 'krit' : schlag >= 0 && rank(c) === schlag ? (suit(c) === farbe ? 'haupt' : 'blind') : farbe >= 0 && suit(c) === farbe ? 'trumpf' : '';

  /* ---------- Seiten und Punkte ---------- */
  const side = (g, i) => (g.n === 3 ? (i === g.fore ? 0 : 1) : i % 2),
    members = (g, s) => g.players.map((_, i) => i).filter(i => side(g, i) === s),
    mates = (g, i) => members(g, side(g, i)).filter(j => j !== i);
  const points = (g, s) => (g.n === 3 ? Math.max(...members(g, s).map(i => g.score[i])) : g.score[s]),
    tight = (g, s) => points(g, s) >= g.target - 2;
  // Wer sagt die Farbe an? Der Geber. Nur ein zu dritt schon laufendes Spiel von vor dem 25.12.2026 geht nach der alten Regel zu Ende
  const farbeVon = g => (g.wechsel === 2 || (g.n === 3 && !g.rules.geteilt) ? g.fore : g.dealer);
  // Schlagwechsel: Der Ansager bietet dem Geber an, dass sie die Ansage tauschen. Zu zweit und zu viert, einmal je Spiel, vor dem Schlag
  const canWechsel = g => g.phase === 'schlag' && !!g.rules.wechsel && !g.wechsel && g.n !== 3 && g.toAct === g.fore;
  // Wer antwortet für eine Seite? Der erste Mensch in Spielrichtung, sonst der erste Bot
  const speaker = (g, s, from) => {
    const l = Array.from({ length: g.n }, (_, k) => (from + 1 + k) % g.n).filter(i => side(g, i) === s);
    return l.find(i => !g.players[i].bot) ?? l[0];
  };

  function create(players, o = {}) {
    const n = players.length;
    if (n < 2 || n > 4) fail('Watten geht zu zweit, zu dritt oder zu viert');
    return {
      v: 1,
      watt: 1,
      n,
      target: Number.isInteger(o.target) && o.target >= 3 && o.target <= 99 ? o.target : 11,
      rules: Object.assign({ heben: true, maschine: true, deuten: true, wechsel: true }, o.rules),
      players: players.map(p => ({ id: p.id, name: p.name, bot: !!p.bot, hand: [] })),
      score: Array(n === 3 ? 3 : 2).fill(0),
      dealer: Number.isInteger(o.dealer) ? o.dealer : Math.floor(P.rnd() * n),
      fore: 0,
      handNo: 0,
      phase: 'start',
      toAct: -1,
      schlag: -1,
      farbe: -1,
      value: 2,
      raiser: -1,
      ask: null,
      trick: [],
      tricks: [],
      signs: {},
      tells: {},
      wechsel: 0,
      cut: [],
      result: null,
      deck: []
    };
  }
  function start(g, deck) {
    // neues Spiel geben
    if (!['start', 'done'].includes(g.phase)) fail('Das Spiel läuft noch');
    if (g.handNo) g.dealer = (g.dealer + 1) % g.n;
    g.handNo++;
    g.rules.geteilt = true;
    g.fore = (g.dealer + 1) % g.n;
    Object.assign(g, {
      schlag: -1,
      farbe: -1,
      value: g.rules.basis || 2,
      raiser: -1,
      ask: null,
      trick: [],
      tricks: [],
      signs: {},
      tells: {},
      wechsel: 0,
      cut: [],
      result: null,
      void: {},
      moves: []
    });
    g.players.forEach(p => {
      p.hand = [];
    });
    g.deck = deck ? deck.slice() : P.shuffle(Array.from({ length: 32 }, (_, i) => i));
    g.phase = 'cut';
    g.toAct = (g.dealer + g.n - 1) % g.n;
    if (!g.rules.heben) deal(g);
    return g;
  }
  function lift(g, at) {
    // abheben: liegt unten ein Kritischer, darf man ihn behalten, der Nächste gehört dem Geber und so weiter
    const k = Math.max(2, Math.min(30, Math.round(at) || 16));
    g.deck = g.deck.slice(k).concat(g.deck.slice(0, k));
    for (let j = 0, who = g.toAct; j < 4; j++, who = who === g.toAct ? g.dealer : g.toAct) {
      const c = g.deck[g.deck.length - 1];
      if (j < 3 && krit(c)) {
        g.deck.pop();
        g.players[who].hand.push(c);
        g.cut.push({ c, by: who });
      } else {
        g.cut.push({ c, by: -1 });
        break;
      }
    }
    deal(g);
  }
  function deal(g) {
    for (let r = 0; r < 2; r++)
      for (let k = 0; k < g.n; k++) {
        const p = g.players[(g.fore + k) % g.n],
          want = r ? 5 : Math.max(p.hand.length, 3);
        while (p.hand.length < want) p.hand.push(g.deck.shift());
      }
    g.phase = 'schlag';
    g.toAct = g.fore;
  }
  // Vor der Ansage dürfen nur Ansager und Geber in ihre Karten schauen
  const peek = (g, i) => !['cut', 'schlag', 'wechsel', 'farbe'].includes(g.phase) || (g.phase !== 'cut' && (i === g.fore || i === g.dealer));

  function opened(g) {
    // Schlag und Farbe stehen fest
    const s0 = tight(g, 0),
      s1 = tight(g, 1);
    if (s0 || s1) g.value = Math.max(3, g.value);
    const m = g.rules.maschine ? g.players.findIndex(p => KRIT.every(c => p.hand.includes(c))) : -1;
    if (m >= 0) {
      g.machine = m;
      return finish(g, side(g, m), g.value, 'maschine');
    }
    if (s0 !== s1) {
      const s = s0 ? 0 : 1;
      g.phase = 'leave';
      g.toAct = speaker(g, s, g.dealer);
    } else {
      g.phase = 'play';
      g.toAct = g.fore;
    }
  }
  function finish(g, s, pts, why) {
    const win = members(g, s);
    if (g.n === 3)
      win.forEach(i => {
        g.score[i] += pts;
      });
    else g.score[s] += pts;
    g.result = { side: s, win, pts, why, schlag: g.schlag, farbe: g.farbe };
    g.phase = 'done';
    g.toAct = -1;
    g.ask = null;
    const top = Math.max(...g.score);
    if (top >= g.target) {
      g.phase = 'over';
      g.champs = g.players.map((_, i) => i).filter(i => (g.n === 3 ? g.score[i] : g.score[i % 2]) === top);
    }
  }
  /* Was darf Spieler i gerade tun? */
  // „Geht's ihr?“ geht nach der Ansage jederzeit, auch wenn gerade ein anderer dran ist
  function canRaise(g, i) {
    return g.phase === 'play' && i >= 0 && i < g.n && !tight(g, side(g, i)) && g.raiser !== side(g, i) && g.value < g.target && g.tricks.length < 5;
  }
  function forced(g) {
    // „Trumpf oder Kritisch!“: der Rechte kam beim ersten Stich heraus und ist noch nicht gestochen
    const h = haupt(g);
    return h >= 0 && !g.tricks.length && g.trick.length > 0 && g.trick[0].c === h && !g.trick.some(x => krit(x.c));
  }
  function cards(g, i) {
    const l = g.players[i].hand;
    if (!forced(g)) return l.slice();
    const f = l.filter(c => krit(c) || suit(c) === g.farbe);
    return f.length ? f : l.slice();
  }
  function legal(g, i = g.toAct) {
    if (g.toAct !== i || i < 0) return {};
    if (g.phase === 'cut') return { cut: true };
    if (g.phase === 'schlag') return { schlag: true, wechsel: canWechsel(g) };
    if (g.phase === 'wechsel') return { tausch: true, nein: true };
    if (g.phase === 'farbe') return { farbe: true };
    if (g.phase === 'leave') return { stay: true, go: true };
    if (g.phase === 'raise') return { hold: true, fold: true, raise: !tight(g, side(g, i)) && g.ask.to < g.target }; // halten, aufgeben oder gleich weiter erhöhen
    return { cards: cards(g, i), raise: canRaise(g, i) };
  }
  // von: wer handelt. Nur beim „Geht's ihr?“ darf das jemand sein, der nicht dran ist
  function act(g, a, von) {
    const t = a && a.type,
      ruf = t === 'raise' && g.phase === 'play' && Number.isInteger(von) && von !== g.toAct,
      i = ruf ? von : g.toAct,
      L = ruf ? { raise: canRaise(g, i) } : legal(g);
    if (i < 0) fail('Gerade ist niemand dran');
    if (g.moves) g.moves.push(Object.assign({ i }, a));
    if (t === 'cut' && L.cut) lift(g, a.at);
    else if (t === 'schlag' && L.schlag && Number.isInteger(a.r) && a.r >= 0 && a.r < 8) {
      g.schlag = a.r;
      g.phase = 'farbe';
      g.toAct = farbeVon(g);
    } else if (t === 'wechsel' && L.wechsel) {
      g.wechsel = 1;
      g.phase = 'wechsel';
      g.toAct = g.dealer;
    } else if ((t === 'tausch' && L.tausch) || (t === 'nein' && L.nein)) {
      g.wechsel = t === 'tausch' ? 2 : 3;
      g.phase = 'schlag';
      g.toAct = t === 'tausch' ? g.dealer : g.fore;
    } else if (t === 'farbe' && L.farbe && Number.isInteger(a.s) && a.s >= 0 && a.s < 4) {
      g.farbe = a.s;
      opened(g);
    } else if (t === 'go' && L.go) finish(g, 1 - side(g, i), 2, 'gangen');
    else if (t === 'stay' && L.stay) {
      g.phase = 'play';
      g.toAct = g.fore;
    } else if (t === 'raise' && L.raise) {
      const q = g.ask; // Antwort auf ein „Geht's ihr?“: das erste gilt, und es geht um einen Punkt mehr
      if (q) {
        g.value = q.to;
        g.raiser = q.side;
      }
      g.ask = { by: i, side: side(g, i), to: g.value + 1, turn: q ? (q.turn ?? q.by) : g.toAct, k: q ? (q.k || 0) + 1 : 0 }; // turn: wer danach ausspielt, k: wievieltes Zurückerhöhen
      g.phase = 'raise';
      g.toAct = speaker(g, 1 - side(g, i), i);
    } else if (t === 'hold' && L.hold) {
      g.value = g.ask.to;
      g.raiser = g.ask.side;
      g.phase = 'play';
      g.toAct = g.ask.turn ?? g.ask.by;
      g.ask = null;
    } else if (t === 'fold' && L.fold) finish(g, g.ask.side, g.value, 'aufgabe');
    else if (t === 'card' && L.cards && L.cards.includes(a.c)) {
      const h = g.players[i].hand;
      if (forced(g) && !(krit(a.c) || suit(a.c) === g.farbe)) (g.void = g.void || {})[i] = 1; // hat weder Trumpf noch Kritisch
      h.splice(h.indexOf(a.c), 1);
      g.trick.push({ i, c: a.c });
      if (g.trick.length < g.n) g.toAct = (i + 1) % g.n;
      else {
        const w = g.trick[best(g.trick, g.schlag, g.farbe)];
        g.tricks.push({ w: w.i, c: w.c, l: g.trick });
        g.trick = [];
        const s = side(g, w.i);
        if (took(g, s) >= 3) finish(g, s, g.value, 'stiche');
        else g.toAct = w.i;
      }
    } else {
      if (g.moves) g.moves.pop();
      fail('Das geht gerade nicht');
    }
    if (t !== 'card') for (const j in g.tells || {}) delete g.tells[j].r; // der Rat galt nur für diese eine Entscheidung
    return g;
  }
  const took = (g, s) => g.tricks.filter(t => side(g, t.w) === s).length;

  /* Deuten: der Partner erfährt Kritische, den Rechten und wie viele Blinde und Trümpfe man hat. Erst nach der Ansage erlaubt */
  const canSign = (g, i) =>
    g.rules.deuten
    && g.n > 2
    && ['play', 'leave', 'raise'].includes(g.phase)
    && !g.signs[i]
    && mates(g, i).length > 0
    && g.players[i].hand.length > 0;
  /* tief: wie gut sich die beiden verstehen. 0 nur Kritische, 1 auch der Rechte, 2 auch Blinde, 3 auch Trümpfe */
  function sign(g, i, tief = 3) {
    if (!canSign(g, i)) return null;
    const h = g.players[i].hand,
      k = c => kind(c, g.schlag, g.farbe),
      z = { k: h.filter(krit) };
    if (tief > 0) z.h = h.some(c => k(c) === 'haupt') ? 1 : 0;
    if (tief > 1) z.b = h.filter(c => k(c) === 'blind').length;
    if (tief > 2) z.t = h.filter(c => k(c) === 'trumpf').length;
    return (g.signs[i] = z);
  }

  /* Absprache: ein klares Wort an den Partner, das nur er hört. g.tells[i] = {n: wievieltes Wort, w: was ich an Stichen mache, s: nach wie vielen Stichen gesagt, r: mein Rat, f: 1 = ich frage dich}
     Geht, sobald angesagt ist, so oft man will */
  const WORT = { nix: 'Ich habe nichts', viell: 'Vielleicht einen Stich', eins: 'Einen Stich sicher', zwei: 'Zwei Stiche' },
    RAT = { geh: 'Gehen wir', bleib: 'Bleiben wir', auf: 'Erhöhen wir' };
  const canTell = (g, i) =>
    !!g.rules.deuten
    && g.n > 2
    && ['play', 'leave', 'raise'].includes(g.phase)
    && i >= 0
    && i < g.n
    && mates(g, i).length > 0
    && g.players[i].hand.length > 0;
  // Wird die Seite von i gerade gefragt, ob sie geht? Dann ist auch ein Rat erlaubt
  const asked = (g, i) => (g.phase === 'raise' || g.phase === 'leave') && g.toAct >= 0 && side(g, g.toAct) === side(g, i);
  function tell(g, i, o) {
    if (!canTell(g, i) || !o) return null;
    g.tells = g.tells || {};
    const old = g.tells[i] || {},
      z = { n: (old.n || 0) + 1 };
    if (Object.prototype.hasOwnProperty.call(WORT, o.w)) Object.assign(z, { w: o.w, s: g.tricks.length });
    else if (old.w) Object.assign(z, { w: old.w, s: old.s });
    if (asked(g, i) && Object.prototype.hasOwnProperty.call(RAT, o.r)) z.r = o.r;
    if (o.f) z.f = 1;
    return z.w || z.r || z.f ? (g.tells[i] = z) : null;
  }
  // Was gilt von seinem Wort noch? Hat er seinen Stich seitdem gemacht, ist es erledigt
  function told(g, i) {
    const z = (g.tells || {})[i];
    if (!z || !z.w || z.w === 'nix') return (z && z.w) || '';
    const da = g.tricks.slice(z.s).filter(t => t.w === i).length;
    return z.w === 'zwei' ? ['zwei', 'eins', ''][Math.min(2, da)] : da ? '' : z.w;
  }

  /* Nur was Spieler i sehen darf: fremde Karten verdeckt (-1), eigene vor der Ansage unter Umständen auch (-2), Zeichen und Absprachen nur vom eigenen Partner.
     Beim Abheben sieht jeder, dass einer einen Kritischen behält, aber nur er selbst, welchen (c: -1) */
  function viewFor(g, i) {
    const v = JSON.parse(JSON.stringify(g)),
      open = peek(g, i),
      aus = ['done', 'over'].includes(g.phase);
    delete v.deck;
    v.me = i;
    if (!aus)
      v.players.forEach((p, j) => {
        if (j !== i) p.hand = p.hand.map(() => -1);
        else if (!open) p.hand = p.hand.map(() => -2);
      });
    const m = i >= 0 ? mates(g, i) : [];
    for (const j in v.signs) if (+j !== i && !m.includes(+j)) v.signs[j] = 1;
    for (const j in v.tells) if (+j !== i && !m.includes(+j)) v.tells[j] = { n: v.tells[j].n };
    if (!aus) v.cut = (v.cut || []).map(x => (x.by >= 0 && x.by !== i ? { c: -1, by: x.by } : x));
    delete v.void;
    return v;
  }
  // Dieselbe Sicht, aber mit Spieler k auf Platz 0 (online sitzt jeder unten am eigenen Handy)
  function rotate(v, k) {
    const n = v.n,
      m = i => (i === undefined || i === null || i < 0 ? i : (i - k + n) % n),
      odd = n !== 3 && k % 2 === 1,
      sd = s => (odd && (s === 0 || s === 1) ? 1 - s : s),
      keys = o => Object.fromEntries(Object.entries(o || {}).map(([i, x]) => [m(+i), x])),
      wer = l => (l || []).map(x => Object.assign({}, x, { i: m(x.i) }));
    const g = Object.assign({}, v, {
      players: v.players.slice(k).concat(v.players.slice(0, k)),
      dealer: m(v.dealer),
      fore: m(v.fore),
      toAct: m(v.toAct),
      raiser: sd(v.raiser),
      trick: wer(v.trick),
      tricks: (v.tricks || []).map(t => Object.assign({}, t, { w: m(t.w), l: wer(t.l) })),
      cut: (v.cut || []).map(x => ({ c: x.c, by: m(x.by) })),
      signs: keys(v.signs),
      tells: keys(v.tells),
      moves: wer(v.moves),
      me: 0
    });
    g.score = n === 3 ? v.score.slice(k).concat(v.score.slice(0, k)) : odd ? [v.score[1], v.score[0]] : v.score.slice();
    if (v.ask) g.ask = Object.assign({}, v.ask, { by: m(v.ask.by), side: sd(v.ask.side), turn: m(v.ask.turn) });
    if (v.result) g.result = Object.assign({}, v.result, { side: sd(v.result.side), win: v.result.win.map(m) });
    if (v.champs) g.champs = v.champs.map(m);
    if (v.machine !== undefined) g.machine = m(v.machine);
    return g;
  }
  // Was sticht was? Für den Spickzettel, von oben nach unten
  function order(schlag, farbe) {
    const l = [
      ['Kritische', KRIT.slice(), 'Immer die höchsten: Maxi, Belli, Spitz'],
      ['Der Rechte', [], 'Schlag in der Trumpffarbe'],
      ['Blinde', [], 'Schlag in den anderen Farben, alle gleich stark: der zuerst gespielte sticht'],
      ['Trumpf', [], 'Farbe, vom Ass bis zur Sieben']
    ];
    for (let r = 7; r >= 0; r--)
      for (let s = 0; s < 4; s++) {
        const c = s * 8 + r,
          k = kind(c, schlag, farbe);
        if (k === 'haupt') l[1][1].push(c);
        if (k === 'blind') l[2][1].push(c);
        if (k === 'trumpf') l[3][1].push(c);
      }
    return l.filter(x => x[1].length);
  }
  const api = {
    SUITS,
    RANKS,
    CALLS,
    SHORT,
    MAXI,
    BELLI,
    SPITZ,
    KRIT,
    KNAME,
    suit,
    rank,
    krit,
    name,
    power,
    farbeVon,
    canWechsel,
    special,
    haupt,
    best,
    kind,
    side,
    members,
    mates,
    points,
    tight,
    create,
    start,
    peek,
    canRaise,
    forced,
    cards,
    legal,
    act,
    took,
    canSign,
    sign,
    WORT,
    RAT,
    canTell,
    asked,
    tell,
    told,
    viewFor,
    rotate,
    order
  };
  if (node) module.exports = api;
  else root.Watten = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
