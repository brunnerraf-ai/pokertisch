/* Spiellogik Texas Hold'em. Kennt keine Anzeige: Zustand ist reines JSON, geändert wird er nur über
   startHand / act / advance. Läuft im Browser (window.Poker), in Node und später auf einem Server.
   Karte = Zahl 0..51: Rang = (c >> 2) + 2 (11 = J ... 14 = A), Farbe = c & 3 (0 Pik, 1 Herz, 2 Karo, 3 Kreuz). */
(function (root) {
  'use strict';
  const rank = c => (c >> 2) + 2,
    suit = c => c & 3;
  const RANK_TEXT = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
  const rankText = r => RANK_TEXT[r] || String(r);
  const PLURAL = {
    2: 'Zweien',
    3: 'Dreien',
    4: 'Vieren',
    5: 'Fünfen',
    6: 'Sechsen',
    7: 'Siebenen',
    8: 'Achten',
    9: 'Neunen',
    10: 'Zehnen',
    11: 'Buben',
    12: 'Damen',
    13: 'Könige',
    14: 'Asse'
  };

  /* ---------- Zufall ---------- */
  let random = Math.random;
  if (root.crypto && root.crypto.getRandomValues) {
    const buf = new Uint32Array(256);
    let i = 256;
    random = () => {
      if (i > 255) {
        root.crypto.getRandomValues(buf);
        i = 0;
      }
      return buf[i++] / 4294967296;
    };
  }
  const setRandom = f => {
    random = f;
  };
  const withRandom = (f, run) => {
    const keep = random;
    random = f;
    try {
      return run();
    } finally {
      random = keep;
    }
  }; // Zufall nur kurz austauschen
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  /* ---------- Handbewertung: beste 5 aus 5 bis 7 Karten. Höhere Zahl = bessere Hand ---------- */
  const cnt = new Uint8Array(15),
    sm = new Int32Array(4),
    sc = new Uint8Array(4);
  function straightTop(m) {
    if (m & (1 << 14)) m |= 2; // Ass zählt auch als 1
    for (let t = 14; t >= 5; t--) if (((m >> (t - 4)) & 31) === 31) return t;
    return 0;
  }
  function evaluate(cards) {
    cnt.fill(0);
    sm.fill(0);
    sc.fill(0);
    let mask = 0;
    for (let i = 0; i < cards.length; i++) {
      const c = cards[i],
        r = (c >> 2) + 2,
        s = c & 3;
      cnt[r]++;
      sm[s] |= 1 << r;
      sc[s]++;
      mask |= 1 << r;
    }
    let flush = 0;
    for (let s = 0; s < 4; s++)
      if (sc[s] >= 5) {
        const t = straightTop(sm[s]);
        if (t) return (8 << 20) | (t << 16);
        flush = sm[s];
      }
    let quad = 0,
      t1 = 0,
      p1 = 0,
      p2 = 0;
    for (let r = 14; r >= 2; r--) {
      const n = cnt[r];
      if (n === 4) quad = quad || r;
      else if (n === 3) {
        if (!t1) t1 = r;
        else if (!p1) p1 = r;
      } else if (n === 2) {
        if (!p1) p1 = r;
        else if (!p2) p2 = r;
      }
    }
    // Bei zwei Drillingen zählt der kleinere als Paar, sofern kein höheres Paar da ist
    if (t1)
      for (let r = 14; r >= 2; r--)
        if (r !== t1 && cnt[r] >= 2) {
          p1 = r;
          break;
        }
    const kick = (m, n, shift) => {
      let o = 0;
      for (let r = 14; r >= 2 && n > 0; r--)
        if (m & (1 << r)) {
          o |= r << shift;
          shift -= 4;
          n--;
        }
      return o;
    };
    if (quad) return (7 << 20) | (quad << 16) | kick(mask & ~(1 << quad), 1, 12);
    if (t1 && p1) return (6 << 20) | (t1 << 16) | (p1 << 12);
    if (flush) return (5 << 20) | kick(flush, 5, 16);
    const st = straightTop(mask);
    if (st) return (4 << 20) | (st << 16);
    if (t1) return (3 << 20) | (t1 << 16) | kick(mask & ~(1 << t1), 2, 12);
    if (p2) return (2 << 20) | (p1 << 16) | (p2 << 12) | kick(mask & ~(1 << p1) & ~(1 << p2), 1, 8);
    if (p1) return (1 << 20) | (p1 << 16) | kick(mask & ~(1 << p1), 3, 12);
    return kick(mask, 5, 16);
  }
  const category = s => s >> 20;
  function handName(s) {
    const a = (s >> 16) & 15,
      b = (s >> 12) & 15;
    switch (s >> 20) {
      case 8:
        return a === 14 ? 'Royal Flush' : 'Straight Flush bis ' + rankText(a);
      case 7:
        return 'Vierling ' + PLURAL[a];
      case 6:
        return 'Full House, ' + PLURAL[a] + ' und ' + PLURAL[b];
      case 5:
        return 'Flush bis ' + rankText(a);
      case 4:
        return 'Straße bis ' + rankText(a);
      case 3:
        return 'Drilling ' + PLURAL[a];
      case 2:
        return 'Zwei Paare, ' + PLURAL[a] + ' und ' + PLURAL[b];
      case 1:
        return 'Paar ' + PLURAL[a];
    }
    return 'Höchste Karte ' + rankText(a);
  }
  // Welche 5 Karten bilden die Hand? (zum Hervorheben)
  function bestFive(cards) {
    const goal = evaluate(cards),
      n = cards.length;
    if (n <= 5) return cards.slice();
    for (let i = 0; i < n; i++)
      for (let j = i + (n === 7 ? 1 : 0); j < n; j++) {
        if (n === 6 && j !== i) break;
        const five = cards.filter((_, k) => k !== i && k !== j);
        if (evaluate(five) === goal) return five;
      }
    return cards.slice(0, 5);
  }
  function describe(hole, board) {
    if (hole.length < 2) return '';
    if (!board.length) {
      const a = rank(hole[0]),
        b = rank(hole[1]);
      if (a === b) return 'Paar ' + PLURAL[a];
      return rankText(Math.max(a, b)) + '-' + rankText(Math.min(a, b)) + (suit(hole[0]) === suit(hole[1]) ? ' gleiche Farbe' : '');
    }
    return handName(evaluate(hole.concat(board)));
  }

  /* ---------- Gewinnchance gegen nOpp zufällige Hände (1 bis 9, ohne Deckel) ---------- */
  function equity(hole, board, nOpp, iterations) {
    nOpp = Math.max(1, Math.min(9, nOpp));
    const known = new Set(hole.concat(board)),
      deck = [];
    for (let c = 0; c < 52; c++) if (!known.has(c)) deck.push(c);
    const nb = 5 - board.length,
      need = nb + 2 * nOpp,
      n = deck.length;
    const hero = [hole[0], hole[1], 0, 0, 0, 0, 0],
      opp = [0, 0, 0, 0, 0, 0, 0];
    for (let i = 0; i < board.length; i++) hero[2 + i] = opp[2 + i] = board[i];
    let total = 0;
    for (let it = 0; it < iterations; it++) {
      for (let i = 0; i < need; i++) {
        const j = i + Math.floor(random() * (n - i)),
          t = deck[i];
        deck[i] = deck[j];
        deck[j] = t;
      }
      for (let i = 0; i < nb; i++) hero[2 + board.length + i] = opp[2 + board.length + i] = deck[i];
      const hs = evaluate(hero);
      let ties = 0,
        lost = false;
      for (let o = 0, k = nb; o < nOpp; o++, k += 2) {
        opp[0] = deck[k];
        opp[1] = deck[k + 1];
        const os = evaluate(opp);
        if (os > hs) {
          lost = true;
          break;
        }
        if (os === hs) ties++;
      }
      if (!lost) total += 1 / (ties + 1);
    }
    return total / iterations;
  }

  /* ---------- Spielablauf ---------- */
  // phase: 'bet' (toAct ist dran) | 'advance' (Setzrunde vorbei, advance() aufrufen) | 'done' (Hand vorbei)
  function createGame(players, opt) {
    opt = opt || {};
    return {
      v: 1,
      handNo: 0,
      sb: opt.sb || 50,
      bb: opt.bb || 100,
      button: -1,
      phase: 'done',
      street: 'preflop',
      deck: [],
      board: [],
      pot: 0,
      currentBet: 0,
      lastRaise: 0,
      toAct: -1,
      reveal: false,
      result: null,
      players: players.map(p => ({
        id: p.id,
        name: p.name,
        level: p.level || null,
        stack: p.stack,
        hole: [],
        folded: true,
        allIn: false,
        bet: 0,
        total: 0,
        acted: false,
        seen: 0,
        last: '',
        aggr: 0,
        moves: 0,
        calls: 0,
        tilt: 0
      }))
    };
  }
  const live = s => s.players.filter(p => !p.folded);
  function nextSeat(s, from, test) {
    const n = s.players.length;
    for (let k = 1; k <= n; k++) {
      const i = (from + k) % n;
      if (test(s.players[i], i)) return i;
    }
    return -1;
  }
  const inHand = p => !p.folded,
    canAct = p => !p.folded && !p.allIn;

  function put(s, p, amount) {
    amount = Math.min(amount, p.stack);
    p.stack -= amount;
    p.bet += amount;
    p.total += amount;
    if (p.stack === 0) p.allIn = true;
    return amount;
  }
  function startHand(s) {
    if (s.phase !== 'done') throw new Error('Hand läuft noch');
    if (s.players.filter(p => p.stack > 0).length < 2) throw new Error('Zu wenige Spieler');
    s.handNo++;
    s.board = [];
    s.pot = 0;
    s.reveal = false;
    s.result = null;
    s.street = 'preflop';
    s.deck = shuffle(Array.from({ length: 52 }, (_, i) => i));
    for (const p of s.players)
      Object.assign(p, {
        hole: [],
        folded: p.stack <= 0,
        allIn: false,
        bet: 0,
        total: 0,
        acted: false,
        seen: 0,
        last: '',
        pre: 'check',
        hits: 0,
        paid: 0,
        tilt: Math.max(0, (p.tilt || 0) - 1)
      });
    s.button = s.button < 0 ? Math.floor(random() * s.players.length) - 1 : s.button;
    s.button = nextSeat(s, (s.button + s.players.length) % s.players.length, inHand);
    const two = live(s).length === 2;
    const sb = two ? s.button : nextSeat(s, s.button, inHand),
      bb = nextSeat(s, sb, inHand);
    s.sbSeat = sb;
    s.bbSeat = bb;
    for (let round = 0; round < 2; round++)
      for (let k = 0, i = s.button; k < s.players.length; k++) {
        i = (i + 1) % s.players.length;
        if (!s.players[i].folded) s.players[i].hole.push(s.deck.pop());
      }
    put(s, s.players[sb], s.sb);
    s.players[sb].last = 'Small Blind';
    put(s, s.players[bb], s.bb);
    s.players[bb].last = 'Big Blind';
    s.currentBet = s.bb;
    s.lastRaise = s.bb;
    s.phase = 'bet';
    pass(s, bb);
    return s;
  }
  // Nächsten Spieler suchen oder Setzrunde schließen
  function pass(s, from) {
    const alive = live(s);
    s.toAct = -1;
    if (alive.length === 1) {
      s.phase = 'advance';
      return;
    }
    const able = alive.filter(canAct);
    if (able.length <= 1) {
      const p = able[0],
        most = Math.max(...alive.filter(q => q !== p).map(q => q.bet));
      if (!p || p.bet >= most) {
        s.phase = 'advance';
        return;
      }
    }
    const i = nextSeat(s, from, p => canAct(p) && (!p.acted || p.bet < s.currentBet));
    if (i < 0) s.phase = 'advance';
    else {
      s.phase = 'bet';
      s.toAct = i;
    }
  }
  const potTotal = s => s.pot + s.players.reduce((a, p) => a + p.bet, 0);

  function legal(s) {
    if (s.phase !== 'bet') return null;
    const p = s.players[s.toAct],
      toCall = Math.min(p.stack, Math.max(0, s.currentBet - p.bet));
    const max = p.bet + p.stack,
      others = s.players.some(q => q !== p && canAct(q));
    // Ein zu kleines All-in eröffnet das Erhöhen für den, der schon dran war, nicht neu
    const reopened = !p.acted || s.currentBet - p.seen >= s.lastRaise;
    const canRaise = others && reopened && max > s.currentBet;
    return {
      seat: s.toAct,
      toCall,
      canCheck: toCall === 0,
      canFold: toCall > 0,
      canRaise,
      minRaiseTo: Math.min(max, s.currentBet + s.lastRaise),
      maxRaiseTo: max,
      isBet: s.currentBet === 0,
      pot: potTotal(s)
    };
  }
  // action: {type:'fold'} | {type:'check'} | {type:'call'} | {type:'raise', amount: Einsatz gesamt in dieser Runde}
  function act(s, action) {
    const L = legal(s);
    if (!L) throw new Error('Niemand ist dran');
    const p = s.players[L.seat];
    p.moves++;
    if (action.type === 'fold') {
      p.folded = true;
      p.last = 'Fold';
    } else if (action.type === 'check') {
      if (!L.canCheck) throw new Error('Check nicht möglich');
      p.last = 'Check';
    } else if (action.type === 'call') {
      if (L.canCheck) throw new Error('Nichts zu bezahlen');
      put(s, p, L.toCall);
      p.calls = (p.calls || 0) + 1;
      p.last = p.allIn ? 'All-in' : 'Call';
    } else if (action.type === 'raise') {
      const to = action.amount;
      if (!L.canRaise) throw new Error('Erhöhen nicht möglich');
      if (!Number.isInteger(to) || to < L.minRaiseTo || to > L.maxRaiseTo) throw new Error('Einsatz ungültig: ' + to);
      const by = to - s.currentBet;
      put(s, p, to - p.bet);
      p.last = p.allIn ? 'All-in' : L.isBet ? 'Bet' : 'Raise';
      if (by >= s.lastRaise) s.lastRaise = by;
      s.currentBet = to;
      p.aggr++;
    } else throw new Error('Unbekannte Aktion');
    // Für Trainer und Rückblick: was hat der Spieler in dieser Hand gezeigt?
    if (s.street === 'preflop') {
      if (action.type === 'raise') p.pre = 'raise';
      else if (action.type === 'call' && p.pre !== 'raise') p.pre = 'call';
    } else if (action.type === 'raise') p.hits++;
    else if (action.type === 'call') p.paid++;
    p.acted = true;
    p.seen = s.currentBet;
    pass(s, L.seat);
    return s;
  }
  // Einen sichtbaren Schritt weiter: nächste Karten oder Showdown
  function advance(s) {
    if (s.phase !== 'advance') throw new Error('Setzrunde läuft noch');
    // Nicht bezahlten Teil des höchsten Einsatzes zurückgeben
    const by = s.players.slice().sort((a, b) => b.bet - a.bet);
    const extra = by[0].bet - by[1].bet;
    if (extra > 0) {
      const p = by[0];
      p.bet -= extra;
      p.total -= extra;
      p.stack += extra;
      if (!p.folded) p.allIn = false;
    }
    for (const p of s.players) {
      s.pot += p.bet;
      p.bet = 0;
      p.acted = false;
      p.seen = 0;
      if (!p.folded && !p.allIn) p.last = '';
    }
    s.currentBet = 0;
    s.lastRaise = s.bb;
    const alive = live(s);
    if (alive.length === 1 || s.street === 'river') return showdown(s, alive);
    if (alive.filter(canAct).length <= 1) s.reveal = true;
    s.deck.pop(); // Burn-Karte
    const n = s.street === 'preflop' ? 3 : 1;
    for (let i = 0; i < n; i++) s.board.push(s.deck.pop());
    s.street = { preflop: 'flop', flop: 'turn', turn: 'river' }[s.street];
    s.phase = 'bet';
    if (s.reveal) {
      s.phase = 'advance';
      s.toAct = -1;
    } else pass(s, s.button);
    return s;
  }
  function sidePots(players) {
    const levels = [...new Set(players.filter(inHand).map(p => p.total))].sort((a, b) => a - b),
      pots = [];
    let prev = 0;
    levels.forEach((lv, k) => {
      const cap = k === levels.length - 1 ? Infinity : lv;
      const amount = players.reduce((a, p) => a + Math.max(0, Math.min(p.total, cap) - prev), 0);
      const seats = [];
      players.forEach((p, i) => {
        if (!p.folded && p.total >= lv) seats.push(i);
      });
      const before = pots[pots.length - 1];
      if (before && before.seats.length === seats.length) before.amount += amount;
      else if (amount > 0) pots.push({ amount, seats });
      prev = lv;
    });
    return pots;
  }
  function showdown(s, alive) {
    const n = s.players.length,
      scores = {},
      won = {};
    const shown = alive.length > 1;
    if (shown) {
      s.reveal = true;
      s.players.forEach((p, i) => {
        if (!p.folded) scores[i] = evaluate(p.hole.concat(s.board));
      });
    }
    const pots = sidePots(s.players).map(pot => {
      const best = shown ? Math.max(...pot.seats.map(i => scores[i])) : 0;
      const winners = pot.seats.filter(i => !shown || scores[i] === best);
      winners.sort((a, b) => ((a - s.button - 1 + n) % n) - ((b - s.button - 1 + n) % n)); // ungerader Chip: zuerst links vom Dealer
      const share = Math.floor(pot.amount / winners.length);
      let rest = pot.amount - share * winners.length;
      for (const i of winners) {
        const a = share + (rest > 0 ? 1 : 0);
        if (rest > 0) rest--;
        won[i] = (won[i] || 0) + a;
        s.players[i].stack += a;
      }
      return { amount: pot.amount, seats: pot.seats, winners };
    });
    // Wer viel verliert, ist ein paar Hände lang gereizt (nur manche Bots lassen sich davon beeinflussen)
    s.players.forEach((p, i) => {
      if (p.total - (won[i] || 0) > s.bb * 25) p.tilt = 7;
    });
    s.result = {
      shown,
      pots,
      total: s.pot,
      winners: Object.keys(won).map(i => ({
        seat: +i,
        amount: won[i],
        name: shown ? handName(scores[i]) : '',
        category: shown ? category(scores[i]) : -1,
        five: shown ? bestFive(s.players[i].hole.concat(s.board)) : []
      })),
      scores,
      why: shown ? reason(scores, won) : '',
      hands: Object.fromEntries(Object.entries(scores).map(([i, v]) => [i, handName(v)]))
    };
    s.pot = 0;
    s.phase = 'done';
    s.toAct = -1;
    return s;
  }
  // Warum hat die beste Hand gewonnen? Vergleich mit der stärksten Hand, die leer ausging
  const KIND = ['Höchste Karte', 'Paar', 'Zwei Paare', 'Drilling', 'Straße', 'Flush', 'Full House', 'Vierling', 'Straight Flush'];
  function reason(scores, won) {
    const all = Object.keys(scores),
      a = Math.max(...all.filter(i => won[i]).map(i => scores[i])),
      rest = all.filter(i => !won[i]).map(i => scores[i]);
    const tie = all.filter(i => scores[i] === a).length;
    if (!rest.length) return tie > 1 ? 'Gleich starke Hände, der Pot wird geteilt' : '';
    const b = Math.max(...rest),
      ca = a >> 20,
      cb = b >> 20;
    if (b > a) return '';
    if (ca !== cb) return (a >> 16 === ((8 << 4) | 14) ? 'Royal Flush' : KIND[ca]) + ' schlägt ' + KIND[cb];
    for (let k = 0; k < 5; k++) {
      const x = (a >> (16 - 4 * k)) & 15,
        y = (b >> (16 - 4 * k)) & 15;
      if (x === y) continue;
      const d = rankText(x) + ' schlägt ' + rankText(y),
        main = { 0: 0, 1: 1, 2: 2, 3: 1, 4: 1, 5: 0, 6: 2, 7: 1, 8: 1 }[ca];
      if (ca === 0 || ca === 5) return (k ? 'Die nächste Karte entscheidet: ' : 'Die höchste Karte entscheidet: ') + d;
      if (k >= main)
        return (
          (ca === 1 ? 'Gleiches Paar' : ca === 2 ? 'Gleiche zwei Paare' : ca === 3 ? 'Gleicher Drilling' : 'Gleicher Vierling')
          + ', die Beikarte entscheidet: '
          + d
        );
      return (
        (ca === 4 || ca === 8
          ? 'Die höhere Straße gewinnt: '
          : ca === 1
            ? 'Das höhere Paar gewinnt: '
            : ca === 2
              ? k
                ? 'Das zweite Paar entscheidet: '
                : 'Das höhere Paar entscheidet: '
              : ca === 6 && k
                ? 'Gleicher Drilling, das Paar entscheidet: '
                : 'Der höhere Wert gewinnt: ') + d
      );
    }
    return '';
  }
  // Nur was dieser Platz sehen darf (wichtig für den späteren Mehrspieler)
  function viewFor(s, seat) {
    const c = JSON.parse(JSON.stringify(s));
    delete c.deck;
    c.players.forEach((p, i) => {
      if (i !== seat && !(c.reveal && !p.folded)) p.hole = p.hole.map(() => -1);
    });
    return c;
  }

  /* ---------- Sicht eines Bots (die Entscheidungen stehen in bots.js) ---------- */
  function botView(s) {
    const L = legal(s),
      me = s.players[L.seat],
      n = s.players.length;
    const opp = s.players.filter((p, i) => i !== L.seat && !p.folded);
    const order = [];
    for (let k = 1; k <= n; k++) {
      const i = (s.button + k) % n;
      if (!s.players[i].folded) order.push(i);
    }
    const m = opp.reduce((a, p) => [a[0] + p.aggr, a[1] + p.moves], [0, 0]);
    return {
      hole: me.hole,
      board: s.board,
      street: s.street,
      pot: L.pot,
      toCall: L.toCall,
      currentBet: s.currentBet,
      minRaiseTo: L.minRaiseTo,
      maxRaiseTo: L.maxRaiseTo,
      canRaise: L.canRaise,
      chips: me.stack,
      tilt: me.tilt || 0,
      dealt: s.players.filter(p => p.hole.length).length,
      bigBlind: s.bb,
      nOpp: opp.length,
      position: order.length > 1 ? order.indexOf(L.seat) / (order.length - 1) : 1,
      oppCalls: m[1] > 25 ? opp.reduce((a, p) => a + (p.calls || 0), 0) / m[1] : 0.25,
      oppAggression: m[1] > 12 ? m[0] / m[1] : 0.25
    };
  }
  const api = {
    rank,
    suit,
    rankText,
    evaluate,
    category,
    handName,
    bestFive,
    describe,
    equity,
    createGame,
    startHand,
    legal,
    act,
    advance,
    sidePots,
    potTotal,
    viewFor,
    botView,
    rnd: () => random(),
    setRandom,
    withRandom,
    shuffle
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Poker = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
