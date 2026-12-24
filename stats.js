/* Profi-Auswertung über dich selbst: Werte, Kosten der Fehler, Starthände, Plätze, Verlauf, Erkenntnisse, Wochenplan.
   Kennt keine Anzeige. Schreibt in M (memory.js): M.w[Woche] bekommt { sc, loss, h, st, s }, M.a sammelt alles, was nicht wochenweise läuft. Beträge immer in Big Blinds */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    Mem = node ? require('./memory.js') : root.Memory;
  const r1 = x => Math.round(x * 10) / 10,
    div = (a, b) => (b ? a / b : 0),
    STREETS = ['preflop', 'flop', 'turn', 'river'],
    R = 'AKQJT98765432';
  const PART = ['Morgens', 'Nachmittags', 'Abends', 'Nachts'],
    partOf = h => (h >= 5 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : h >= 18 && h < 23 ? 2 : 3);
  const LEN = ['Hand 1 bis 25', 'Hand 26 bis 60', 'ab Hand 61'],
    lenOf = h => (h < 25 ? 0 : h < 60 ? 1 : 2);
  const POS = { EP: 'Vorne', MP: 'Mitte', CO: 'Cutoff', BTN: 'Button', SB: 'Small Blind', BB: 'Big Blind' };
  const POINTS = { good: 1, close: 0.5, bad: 0 };
  const all = M => M.a || (M.a = { sh: {}, pos: {}, hr: {}, len: {}, cv: { k: 5, p: [], c: [0, 0, 0, 0] }, ses: [], n: 0 });
  const bump = (o, k, v) => {
    const e = o[k] || (o[k] = v.map(() => 0));
    v.forEach((x, i) => {
      e[i] = r1((e[i] || 0) + x);
    });
  };
  const keyOf = hole => {
    const [x, y] = [hole[0] >> 2, hole[1] >> 2].sort((a, b) => b - a).map(v => R[12 - v]);
    return x + y + (x === y ? '' : (hole[0] & 3) === (hole[1] & 3) ? 's' : 'o');
  };
  function posOf(s, seat) {
    // Platz am Tisch, vom Button aus gezählt
    const n = s.players.length,
      order = [];
    for (let k = 0; k < n; k++) {
      const i = (s.button + k) % n;
      if ((s.players[i].hole || []).length) order.push(i);
    }
    const m = order.length,
      k = order.indexOf(seat);
    if (m === 2) return k === 0 ? 'BTN' : 'BB';
    if (k < 3) return ['BTN', 'SB', 'BB'][k];
    return k === m - 1 ? 'CO' : (k >= m - 3 && m > 5) || (m === 5 && k === 3) ? 'MP' : 'EP';
  }
  // Eine Sitzung endet nach 25 Minuten Pause
  function session(M, day, now) {
    const A = all(M),
      L = A.ses,
      last = L[L.length - 1];
    if (last && now - last.t < 25 * 6e4) {
      last.t = now;
      return last;
    }
    const s = { d: day, t: now, h: 0, net: 0, n: 0, sc: 0, loss: 0 };
    L.push(s);
    if (L.length > 14) L.shift();
    return s;
  }

  /* Jede bewertete Entscheidung: x = Ergebnis von Coach.analyse, at = {day, hour, now} */
  function decision(M, x, at) {
    const w = Mem.week(M, at.day),
      A = all(M),
      p = POINTS[x.v],
      c = x.loss || 0,
      s = session(M, at.day, at.now);
    if (w.sc === undefined) w.sc = w.g - (x.v === 'good' ? 1 : 0); // vorher gab es nur richtig oder nicht
    w.sc = r1(w.sc + p);
    w.loss = r1((w.loss || 0) + c);
    bump(w.st || (w.st = {}), x.street, [1, p, c]);
    bump(A.hr, partOf(at.hour), [1, p]);
    bump(A.len, lenOf(s.h), [1, p]);
    s.n++;
    s.sc = r1(s.sc + p);
    s.loss = r1(s.loss + c);
    A.n++;
  }
  /* Mein Zug in einer echten Hand. T sammelt während der Hand, x = Coach.analyse */
  function turn(T, s, x) {
    const pre = s.street === 'preflop',
      put = x.type === 'call' || x.type === 'raise',
      wants = x.want === 'call' || x.want === 'raise';
    T.loss = (T.loss || 0) + (x.loss || 0);
    if (pre) {
      if (!T.p1) {
        T.p1 = 1;
        T.rvp = wants ? 1 : 0;
        T.rpf = x.want === 'raise' ? 1 : 0;
      }
      if (!x.open && !T.o3 && !T.pf) {
        T.o3 = 1;
        T.r3 = x.want === 'raise' ? 1 : 0;
        if (x.type === 'raise') T.b3 = 1;
      }
      if (put) T.vp = 1;
      if (x.type === 'raise') T.pf = 1;
      T.agg = x.type === 'raise' ? 1 : put ? 0 : T.agg;
      if (x.type === 'fold') T.out = 1;
      return;
    }
    if (s.street === 'flop') {
      if (!x.toCall && T.agg && !T.oc) {
        T.oc = 1;
        T.cb = x.type === 'raise' ? 1 : 0;
        T.rcb = x.want === 'raise' ? 1 : 0;
      }
      if (x.toCall && !T.of && !T.betF) {
        T.of = 1;
        T.ff = x.type === 'fold' ? 1 : 0;
        T.rff = x.want === 'fold' ? 1 : 0;
      }
      if (x.type === 'raise') T.betF = 1;
    }
    const k = x.type === 'raise' ? 'ag' : x.type === 'call' ? 'ca' : x.type === 'fold' ? 'fo' : '';
    if (k) T[k] = (T[k] || 0) + 1;
    if (x.want === 'raise') T.rag = (T.rag || 0) + 1;
    else if (x.want !== 'check') T.rpa = (T.rpa || 0) + 1;
  }
  // Was war bei einem All-in vor dem River im Schnitt zu erwarten? len = so viele Karten lagen beim All-in offen
  function expected(s, len, it = 1500) {
    const live = s.players.map((p, i) => i).filter(i => !s.players[i].folded),
      hole = i => s.players[i].hole;
    if (live.length < 2 || !live.includes(0) || live.some(i => (hole(i) || []).length !== 2 || hole(i)[0] < 0)) return null;
    const board = s.board.slice(0, len),
      known = new Set(board.concat(...live.map(hole))),
      deck = [];
    for (let c = 0; c < 52; c++) if (!known.has(c)) deck.push(c);
    const pots = P.sidePots(s.players).filter(p => p.seats.includes(0));
    let sum = 0;
    for (let t = 0; t < it; t++) {
      let end = deck.length;
      const b = board.slice();
      while (b.length < 5) {
        const i = Math.floor(P.rnd() * end--),
          c = deck[i];
        deck[i] = deck[end];
        deck[end] = c;
        b.push(c);
      }
      const v = {};
      live.forEach(i => {
        v[i] = P.evaluate(hole(i).concat(b));
      });
      for (const p of pots) {
        const m = Math.max(...p.seats.map(i => v[i]));
        if (v[0] === m) sum += p.amount / p.seats.filter(i => v[i] === m).length;
      }
    }
    return sum / it;
  }
  const WK = ['vp', 'pf', 'o3', 'b3', 'oc', 'cb', 'of', 'ff', 'ag', 'ca', 'fo', 'rvp', 'rpf', 'r3', 'rcb', 'rff', 'rag', 'rpa'];
  /* Echte Hand vorbei. at = {day, now}, who(i) = ['b', id] für Bots, ['p', name] für Menschen */
  function hand(M, T, s, at, who) {
    const me = s.players[0];
    if (!(me.hole || []).length) return;
    const A = all(M),
      w = Mem.week(M, at.day),
      S = w.s || (w.s = {}),
      W = s.result.winners,
      mine = W.find(x => !x.seat),
      won = mine ? mine.amount : 0,
      net = (won - me.total) / s.bb,
      shown = s.result.shown && !me.folded,
      flop = !T.out && s.board.length >= 3;
    const add = (k, v) => {
      if (v) S[k] = r1((S[k] || 0) + v);
    };
    add('n', 1);
    WK.forEach(k => add(k, T[k]));
    add('fl', flop ? 1 : 0);
    add('sd', shown && flop ? 1 : 0);
    add('ws', shown && flop && mine ? 1 : 0);
    add('wf', flop && mine ? 1 : 0);
    add('net', net);
    add(shown ? 'ns' : 'nn', net);
    let luck = 0;
    if (T.rv !== undefined && !me.folded) {
      const e = expected(s, T.rv);
      if (e !== null) {
        luck = (won - e) / s.bb;
        add('lk', luck);
        add('ai', 1);
      }
    }
    bump(A.sh, keyOf(me.hole), [1, T.vp || 0, net, T.loss || 0, T.rvp || 0]);
    bump(A.pos, posOf(s, 0), [1, T.vp || 0, T.pf || 0, net, T.loss || 0, T.rvp || 0, net * net]);
    const C = A.cv;
    C.c = C.c.map((x, i) => r1(x + [shown ? net : 0, shown ? 0 : net, luck, 1][i]));
    if (C.c[3] >= C.k) {
      C.p.push(C.c);
      C.c = [0, 0, 0, 0];
      if (C.p.length >= 80) {
        const q = [];
        for (let i = 0; i < C.p.length; i += 2) q.push(C.p[i].map((x, j) => r1(x + C.p[i + 1][j])));
        C.p = q;
        C.k *= 2;
      }
    }
    const ses = session(M, at.day, at.now);
    ses.h++;
    ses.net = r1(ses.net + net);
    // Von wem kamen die Chips, an wen gingen sie?
    const flow = s.players.map((p, i) => {
        const x = W.find(q => q.seat === i);
        return i ? (x ? x.amount : 0) - p.total : 0;
      }),
      side = flow.map(x => (net > 0 ? Math.max(0, -x) : Math.max(0, x))),
      tot = side.reduce((a, b) => a + b, 0);
    if (tot && net)
      side.forEach((x, i) => {
        if (!x) return;
        const [k, id] = who(i) || [];
        if (!k) return;
        const b = k === 'b' ? Mem.bot(M, id) : (M.p = M.p || {})[id] || (M.p[id] = { h: 0, you: 0, he: 0, t: at.day });
        b.z = r1((b.z || 0) + (net * x) / tot);
      });
  }
  const counted = (M, day) => {
    const w = Mem.week(M, day);
    w.h = (w.h || 0) + 1;
  };

  /* ---------- Auswerten ---------- */
  /* Woran wird gemessen? Mit ref: der Trainer in genau deinen Situationen, plus/minus tol. Ohne ref: lo bis hi, gemessen an 14.000 Händen des Trainers gegen diese Bots.
     pro = übliche Werte guter Spieler an echten Tischen mit 6 Leuten (nur zur Einordnung, hier wird viel öfter mitgegangen) */
  const LINES = [
    {
      id: 'vpip',
      n: 'Hände, die du spielst',
      en: 'VPIP',
      tol: 0.07,
      up: 0.14,
      pro: '22 bis 28 %',
      a: s => [s.vp, s.n],
      ref: s => s.rvp,
      min: 40,
      what: 'So oft steckst du vor dem Flop freiwillig Chips in den Pot.',
      high: 'Du spielst zu viele Hände. Wirf die schwächsten weg, vor allem auf den vorderen Plätzen.',
      low: 'Du wartest sehr lange. Am Button und im Cutoff darfst du mehr Hände spielen.'
    },
    {
      id: 'pfr',
      n: 'Hände, die du erhöhst',
      en: 'PFR',
      tol: 0.07,
      pro: '18 bis 22 %',
      a: s => [s.pf, s.n],
      ref: s => s.rpf,
      min: 40,
      what: 'So oft erhöhst du vor dem Flop. Der Wert sollte nah an „Hände, die du spielst“ liegen.',
      high: 'Du erhöhst auch schwache Hände. Such dir bessere aus.',
      low: 'Du gehst oft nur mit. Wenn du eine Hand spielst, dann erhöhe meistens.'
    },
    {
      id: 'three',
      n: 'Noch einmal erhöhen',
      en: '3-Bet',
      tol: 0.04,
      pro: '6 bis 9 %',
      a: s => [s.b3, s.o3],
      ref: s => s.r3,
      min: 25,
      what: 'So oft erhöhst du, wenn vor dir schon jemand erhöht hat.',
      high: 'Du erhöhst zu oft gegen Erhöhungen. Bleib bei deinen besten Händen.',
      low: 'Mit Assen, Königen, Damen und Ass-König darfst du noch einmal erhöhen.'
    },
    {
      id: 'cbet',
      n: 'Weitersetzen am Flop',
      en: 'C-Bet',
      tol: 0.12,
      pro: '65 bis 70 %',
      a: s => [s.cb, s.oc],
      ref: s => s.rcb,
      min: 15,
      what: 'So oft setzt du am Flop, nachdem du vorher erhöht hast.',
      high: 'Du setzt fast automatisch weiter. Gegen mehrere Gegner ohne Treffer lieber checken.',
      low: 'Du gibst nach deiner Erhöhung zu oft auf. Ein kleiner Einsatz gewinnt den Pot oft sofort.'
    },
    {
      id: 'foldf',
      n: 'Aussteigen am Flop',
      en: 'Fold to Bet',
      tol: 0.1,
      pro: '35 bis 50 %',
      a: s => [s.ff, s.of],
      ref: s => s.rff,
      min: 15,
      what: 'So oft steigst du aus, wenn am Flop jemand setzt.',
      high: 'Du lässt dich leicht vertreiben. Rechne erst den Preis aus.',
      low: 'Du bleibst zu oft dabei. Ohne Treffer und ohne gute Outs ist Aussteigen billiger.'
    },
    {
      id: 'aggr',
      n: 'Druck nach dem Flop',
      en: 'AFq',
      tol: 0.1,
      pro: '45 bis 60 %',
      a: s => [s.ag, (s.ag || 0) + (s.ca || 0) + (s.fo || 0)],
      ref: s => div(s.rag, (s.rag || 0) + (s.rpa || 0)) * ((s.ag || 0) + (s.ca || 0) + (s.fo || 0)),
      min: 25,
      what: 'So oft setzt oder erhöhst du, statt mitzugehen oder auszusteigen.',
      high: 'Du machst sehr viel Druck. Achte darauf, dass jeder Einsatz einen Grund hat.',
      low: 'Du reagierst meistens nur. Setz deine guten Hände selbst.'
    },
    {
      id: 'wtsd',
      n: 'Bis zum Aufdecken',
      en: 'WTSD',
      lo: 0.42,
      hi: 0.67,
      pro: '25 bis 28 %',
      a: s => [s.sd, s.fl],
      min: 30,
      what: 'So oft siehst du den Showdown, wenn du den Flop gesehen hast.',
      high: 'Du willst zu oft sehen, was der andere hat. Das kostet am River am meisten.',
      low: 'Du steigst oft vor dem Ende aus. Mittlere Hände darfst du öfter zu Ende spielen.'
    },
    {
      id: 'wsd',
      n: 'Gewonnen beim Aufdecken',
      en: 'W$SD',
      lo: 0.5,
      hi: 0.64,
      pro: '50 bis 55 %',
      a: s => [s.ws, s.sd],
      min: 15,
      what: 'So oft gewinnst du, wenn die Karten aufgedeckt werden.',
      high: 'Du deckst fast nur starke Hände auf. Vielleicht wirfst du zu viele mittlere weg.',
      low: 'Du gehst mit zu schwachen Händen bis zum Ende mit.'
    },
    {
      id: 'wwsf',
      n: 'Gewonnen nach dem Flop',
      en: 'WWSF',
      lo: 0.33,
      hi: 0.46,
      pro: '44 bis 52 %',
      a: s => [s.wf, s.fl],
      min: 30,
      what: 'So oft gewinnst du den Pot, wenn du den Flop gesehen hast.',
      high: 'Stark. Du gewinnst viele Pots, auch ohne aufzudecken.',
      low: 'Du überlässt den anderen zu viele Pots. Setz öfter, wenn alle Schwäche zeigen.'
    }
  ];
  const sums = (M, keys) => {
    const o = { n: 0, sc: 0, loss: 0, h: 0, st: {}, s: {} };
    keys.forEach(k => {
      const w = M.w[k];
      if (!w) return;
      o.n += w.n;
      o.sc += w.sc === undefined ? w.g : w.sc;
      o.loss += w.loss || 0;
      o.h += w.h || 0;
      for (const q in w.st || {}) bump(o.st, q, w.st[q]);
      for (const q in w.s || {}) o.s[q] = r1((o.s[q] || 0) + w.s[q]);
    });
    return o;
  };
  const NEED = 30,
    STEPS = [
      [0, 'Am Anfang'],
      [70, 'Ausbaufähig'],
      [82, 'Solide'],
      [90, 'Stark'],
      [95, 'Profi']
    ],
    level = x => STEPS.reduce((a, s, i) => (Math.round(x * 100) >= s[0] ? i : a), 0),
    grade = x => STEPS[level(x)][1];
  // Das Profil: fünf Fähigkeiten, Wert = Anteil richtiger Entscheidungen. Jede Situation zählt nur einmal: [Name, Situationen, Fehler innerhalb davon, Fehler außerhalb davon]
  const AXES = [
    ['Starthände', ['loose', 'tight'], ['limp'], []],
    ['Gegen Erhöhungen', ['vsraise', 'three'], [], []],
    ['Setzen', ['novalue'], [], ['spew']],
    ['Dranbleiben', ['scared'], [], []],
    ['Loslassen', ['chase', 'river'], [], []]
  ];
  function report(M, day) {
    const A = all(M),
      base = Mem.report(M, day),
      now = Mem.monday(day),
      keys = Object.keys(M.w).sort(),
      age = k => Mem.days(k, now) / 7,
      Q = sums(
        M,
        keys.filter(k => age(k) < 4)
      ),
      a = sums(
        M,
        keys.filter(k => age(k) < 1)
      ),
      b = sums(
        M,
        keys.filter(k => age(k) >= 1 && age(k) < 4)
      ),
      S = Q.s;
    const score = div(Q.sc, Q.n),
      cost = Q.h >= 20 ? (Q.loss / Q.h) * 100 : null,
      trend = a.n >= 25 && b.n >= 25 ? Math.round((div(a.sc, a.n) - div(b.sc, b.n)) * 100) : null;
    const lines = LINES.map(l => {
      const [x, y] = l.a(S).map(v => v || 0),
        v = div(x, y),
        ref = l.ref ? div(l.ref(S) || 0, y) : null,
        sure = y >= l.min,
        lo = Math.max(0, ref === null ? l.lo : ref - l.tol),
        hi = Math.min(1, ref === null ? l.hi : ref + (l.up || l.tol));
      const er = 1.3 * Math.sqrt(Math.max(0.02, v * (1 - v)) / Math.max(1, y));
      /* Zufall bei wenigen Händen */ return { l, v, ref, lo, hi, n: y, sure, state: !sure ? '' : v - er > hi ? 'high' : v + er < lo ? 'low' : 'ok' };
    });
    const per = (net, n) => (n ? (net / n) * 100 : 0),
      pos = Object.keys(POS)
        .filter(k => A.pos[k])
        .map(k => {
          const p = A.pos[k];
          return {
            k,
            n: p[0],
            name: POS[k],
            vpip: div(p[1], p[0]),
            pfr: div(p[2], p[0]),
            net: p[3],
            bb: per(p[3], p[0]),
            ref: div(p[5], p[0]),
            loss: per(p[4], p[0]),
            er: p[0] > 1 ? 100 * Math.sqrt(Math.max(0, (p[6] || 0) / p[0] - (p[3] / p[0]) ** 2) / p[0]) : 999
          };
        });
    pos.forEach(p => {
      p.sure = p.n >= 30 && Math.abs(p.bb) > 1.96 * p.er;
    });
    // Durchschnitt je 100 Hände mit 95-%-Bereich: Liegt die Null außerhalb, ist das Ergebnis kaum noch Zufall
    const T3 = [0, 3, 6].map(i => Object.values(A.pos).reduce((x, p) => x + (p[i] || 0), 0)),
      rate =
        T3[0] > 1
          ? (() => {
              const m = T3[1] / T3[0],
                er = 196 * Math.sqrt(Math.max(0, T3[2] / T3[0] - m * m) / (T3[0] - 1));
              return { n: T3[0], v: m * 100, lo: m * 100 - er, hi: m * 100 + er, sure: T3[0] >= 100 && Math.abs(m * 100) > er };
            })()
          : null;
    const cur = A.cv.p.concat(A.cv.c[3] ? [A.cv.c] : []);
    let x = 0,
      s1 = 0,
      s2 = 0,
      lk = 0;
    const curve = [{ h: 0, net: 0, sd: 0, ns: 0, fair: 0 }].concat(
        cur.map(q => {
          x += q[3];
          s1 += q[0];
          s2 += q[1];
          lk += q[2];
          return { h: x, net: r1(s1 + s2), sd: r1(s1), ns: r1(s2), fair: r1(s1 + s2 - lk) };
        })
      ),
      end = curve[curve.length - 1];
    const strip = (o, names) =>
      names.map((n, i) => {
        const e = o[i];
        return { n, c: e ? e[0] : 0, v: e ? div(e[1], e[0]) : 0 };
      });
    const foes = Object.keys(M.b)
      .filter(k => M.b[k].z)
      .map(k => ({ bot: k, z: M.b[k].z, h: M.b[k].h || 0 }))
      .concat(
        Object.keys(M.p || {})
          .filter(k => M.p[k].z)
          .map(k => ({ name: k, z: M.p[k].z, h: M.p[k].h }))
      )
      .filter(f => f.h >= 10)
      .sort((p, q) => q.z - p.z);
    const heavy = x => div(x.loss, Q.loss),
      rare = base.rows.filter(x => !base.weak.includes(x) && x.id !== 'tilt' && x.c >= 8 && x.m >= 3 && x.rate >= 0.05 && heavy(x) >= 0.2); // selten, aber teuer
    const weak = base.weak
      .concat(rare)
      .map(r => Object.assign(r, { bb: Q.h >= 20 ? (r.loss / Q.h) * 100 : null, share: div(r.loss, Q.loss) }))
      .sort((p, q) => q.loss - p.loss || q.cost - p.cost);
    const rep = {
      need: Math.max(0, NEED - Q.n),
      n: Q.n,
      hands: Q.h,
      real: S.n || 0,
      score,
      grade: grade(score),
      cost,
      trend,
      real2: a.n > 0 && b.n > 0 && beyond(div(a.sc, a.n), a.n, div(b.sc, b.n), b.n),
      weak,
      strong: base.strong.filter(x => heavy(x) < 0.15),
      rate,
      level: level(score),
      steps: STEPS,
      next: STEPS[level(score) + 1] ? { name: STEPS[level(score) + 1][1], miss: STEPS[level(score) + 1][0] - Math.round(score * 100) } : null,
      axes: AXES.map(([n, main, inside, extra]) => {
        const of = (ids, f) => base.rows.filter(x => ids.includes(x.id)).reduce((x, y) => x + y[f], 0),
          c = of(main, 'c') + of(extra, 'm'),
          m = of(main.concat(inside, extra), 'm');
        return { n, c, v: c ? Math.max(0, 1 - m / c) : 0, loss: of(main.concat(inside, extra), 'loss') };
      }),
      rows: base.rows,
      weeks: base.weeks.map(w => {
        const q = M.w[w.k];
        return Object.assign(w, { v: q && q.n ? div(q.sc === undefined ? q.g : q.sc, q.n) : 0 });
      }),
      streets: STREETS.map(k => {
        const e = Q.st[k];
        return {
          k,
          n: { preflop: 'Vor dem Flop', flop: 'Flop', turn: 'Turn', river: 'River' }[k],
          c: e ? e[0] : 0,
          v: e ? div(e[1], e[0]) : 0,
          share: e ? div(e[2], Q.loss) : 0
        };
      }),
      lines,
      pos,
      curve,
      end,
      total: end.h,
      luck: r1(end.net - end.fair),
      per100: per(end.net, end.h),
      hours: strip(A.hr, PART),
      len: strip(A.len, LEN),
      foes,
      ses: A.ses
        .filter(s => s.n || s.h)
        .slice()
        .reverse(),
      sh: A.sh
    };
    rep.tips = insights(rep);
    return rep;
  }
  /* Erkenntnisse: nur, was genug Hände hat und deutlich ist. w = Wichtigkeit, kind = good | bad | info */
  const de = x => (Math.abs(x) >= 20 ? Math.round(x) : Math.round(x * 10) / 10).toLocaleString('de-DE'),
    pct = x => Math.round(x * 100) + ' %',
    sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.round(Math.abs(x)).toLocaleString('de-DE');
  const beyond = (a, na, b, nb, z = 2.2) => Math.abs(a - b) > z * 0.45 * Math.sqrt(1 / na + 1 / nb); // Unterschied größer als der Zufall?
  const handWord = k => {
    const a = k
      .slice(0, 2)
      .split('')
      .map(x => (x === 'T' ? '10' : x));
    return k.length === 2 ? 'Paar ' + a[0] : `${a.join('-')} ${k[2] === 's' ? 'gleiche Farbe' : 'verschiedene Farben'}`;
  };
  function insights(r) {
    const out = [],
      say = (w, kind, head, text, go) => out.push({ w, kind, head, text, go });
    if (r.weak[0] && r.weak[0].share > 0.15)
      say(9, 'bad', r.weak[0].l.h, `Das allein macht ${pct(r.weak[0].share)} deiner Fehlerkosten aus. Hier lohnt sich Üben am meisten.`, 'leaks');
    if (r.trend !== null && Math.abs(r.trend) >= 3 && r.real2)
      say(
        7,
        r.trend > 0 ? 'good' : 'bad',
        r.trend > 0 ? 'Du wirst besser' : 'Diese Woche läuft es schwächer',
        `Dein Score liegt ${Math.abs(r.trend)} Punkte ${r.trend > 0 ? 'über' : 'unter'} dem Schnitt der drei Wochen davor.`,
        'trend'
      );
    const S = r.streets.filter(s => s.c >= 15),
      lo = S.slice().sort((a, b) => a.v - b.v)[0];
    if (S.length > 1 && lo && lo.v < r.score - 0.06 && beyond(lo.v, lo.c, r.score, r.n))
      say(
        6,
        'bad',
        `Schwachpunkt: ${lo.n}`,
        `Dort triffst du nur ${Math.round(lo.v * 100)} von 100 Punkten, insgesamt sind es ${Math.round(r.score * 100)}.`,
        'errs'
      );
    const [f, , l] = r.len;
    if (f.c >= 40 && l.c >= 40 && f.v - l.v >= 0.05 && beyond(f.v, f.c, l.v, l.c))
      say(
        8,
        'bad',
        'Lange Sitzungen kosten dich',
        `In den ersten 25 Händen schaffst du ${Math.round(f.v * 100)} Punkte, nach 60 Händen nur noch ${Math.round(l.v * 100)}. Mach vorher eine Pause.`,
        'trend'
      );
    const H = r.hours.filter(h => h.c >= 40).sort((a, b) => b.v - a.v);
    if (H.length > 1 && H[0].v - H[H.length - 1].v >= 0.05 && beyond(H[0].v, H[0].c, H[H.length - 1].v, H[H.length - 1].c, 2.6))
      say(
        5,
        'info',
        `${H[0].n} spielst du am besten`,
        `${H[0].n} sind es ${Math.round(H[0].v * 100)} Punkte, ${H[H.length - 1].n.toLowerCase()} nur ${Math.round(H[H.length - 1].v * 100)}.`,
        'trend'
      );
    const P2 = r.pos.filter(p => p.n >= 25).sort((a, b) => b.bb - a.bb);
    if (P2.length > 2 && P2[0].bb - P2[P2.length - 1].bb > 2.4 * Math.hypot(P2[0].er, P2[P2.length - 1].er)) {
      say(
        4,
        'info',
        `Bester Platz: ${P2[0].name}`,
        `Dort machst du ${sg(P2[0].bb)} Big Blinds je 100 Hände. ${P2[P2.length - 1].name} ist mit ${sg(P2[P2.length - 1].bb)} dein schwächster Platz${/Blind/.test(P2[P2.length - 1].name) ? '. In den Blinds verlieren fast alle etwas' : ''}.`,
        'hands'
      );
    }
    const ep = r.pos.find(p => p.k === 'EP' && p.n >= 25),
      bt = r.pos.find(p => p.k === 'BTN' && p.n >= 25);
    if (ep && bt && bt.vpip - ep.vpip < 0.03 && bt.ref - ep.ref > 0.06)
      say(
        6,
        'bad',
        'Dein Platz ist dir egal',
        `Vorne spielst du ${pct(ep.vpip)} deiner Hände, am Button ${pct(bt.vpip)}. Gute Spieler spielen am Button deutlich mehr als vorne.`,
        'hands'
      );
    if (Math.abs(r.luck) >= 15)
      say(
        5,
        'info',
        r.luck > 0 ? 'Du hattest Glück bei All-ins' : 'Du hattest Pech bei All-ins',
        r.luck > 0
          ? `Etwa ${de(r.luck)} Big Blinds deines Ergebnisses kamen von den Karten, nicht von deinem Spiel.`
          : `Mit normalem Glück hättest du etwa ${de(-r.luck)} Big Blinds mehr. Ein Teil deines Ergebnisses war also Pech.`,
        'trend'
      );
    // Gegen diese Bots macht der Trainer beim Aufdecken klar Gewinn und verliert ohne Aufdecken rund 30 je 100 Hände (Blinds)
    if (r.total >= 150) {
      const a = (r.end.sd / r.total) * 100,
        b = (r.end.ns / r.total) * 100;
      if (a < -20)
        say(
          7,
          'bad',
          'Du zahlst zu oft bis zum Ende',
          `Beim Aufdecken machst du ${sg(a)} Big Blinds je 100 Hände. Dort sollte ein Plus stehen. Meistens heißt das: zu oft mitgegangen.`,
          'trend'
        );
      else if (b < -75)
        say(
          6,
          'bad',
          'Du gibst viele Pots kampflos ab',
          `Ohne Aufdecken verlierst du ${de(-b)} Big Blinds je 100 Hände. Normal sind etwa 30. Setz öfter selbst, statt zu warten.`,
          'trend'
        );
    }
    const v = r.lines[0],
      q = r.lines[1];
    if (v.sure && v.v - q.v > 0.14 && v.ref !== null && v.v - q.v > v.ref - (q.ref || 0) + 0.05)
      say(6, 'bad', 'Du gehst oft nur mit', `Du spielst ${pct(v.v)} der Hände, erhöhst aber nur ${pct(q.v)}. Der Abstand sollte klein sein.`, 'pro');
    const F = r.foes.filter(x => x.h >= 25),
      top = F[0],
      bad = F[F.length - 1];
    if (bad && bad.z <= -20) say(4, 'info', 'Teuerster Gegner', { foe: bad, t: ` hat dir zusammen ${de(-bad.z)} Big Blinds abgenommen.` }, 'trend');
    if (top && top.z >= 20) say(3, 'good', 'Lieblingsgegner', { foe: top, t: ` hat dir zusammen ${de(top.z)} Big Blinds gebracht.` }, 'trend');
    const K = Object.keys(r.sh)
      .filter(k => r.sh[k][1] >= 4 && r.sh[k][2] <= -15)
      .sort((a, b) => r.sh[a][2] - r.sh[b][2])[0];
    if (K)
      say(
        5,
        'bad',
        `Teure Hand: ${handWord(K)}`,
        `${r.sh[K][1]} Mal gespielt, zusammen ${sg(r.sh[K][2])} Big Blinds.${r.sh[K][1] < 12 ? ' Bei so wenigen Malen kann das auch Pech sein.' : ''}`,
        'hands'
      );
    if (r.strong[0]) say(2, 'good', 'Das sitzt', r.strong[0].l.good + '.', 'leaks');
    return out.sort((a, b) => b.w - a.w).slice(0, 6);
  }

  /* ---------- Wochenplan ---------- */
  const GOAL = { d: 5, h: 40 };
  function plan(M, rep, day, errs = 99) {
    // errs: so viele eigene Fehler sind gerade offen, mehr kann man nicht lösen // jede Woche ein Schwerpunkt; bleibt bis Sonntag
    const k = Mem.monday(day),
      p = M.plan;
    if (p && p.k === k) {
      if (p.g === undefined) p.g = Math.min(GOAL.d, p.d + errs);
      return p;
    }
    if (rep.need || !rep.weak[0]) return null;
    return (M.plan = { k, id: rep.weak[0].id, r0: r1(rep.weak[0].rate * 100) / 100, l: 0, d: 0, h: 0, ok: 0, g: Math.min(GOAL.d, errs) });
  }
  function step(M, day, what, lesson) {
    // what: 'l' Lektion geschafft, 'd' Fehler gelöst, 'h' Hand gespielt; true = Plan gerade fertig
    const p = M.plan;
    if (!p || p.k !== Mem.monday(day) || p.ok) return false;
    if (what === 'l' && Mem.leak[p.id].lesson !== lesson) return false;
    p[what] = (p[what] || 0) + 1;
    if (p.l >= 1 && p.d >= (p.g === undefined ? GOAL.d : p.g) && p.h >= GOAL.h) {
      p.ok = 1;
      return true;
    }
    return false;
  }

  /* ---------- Eigene Fehler zum Nachspielen ---------- */
  const CAP = 40;
  const slim = s => ({
    handNo: s.handNo,
    sb: s.sb,
    bb: s.bb,
    button: s.button,
    sbSeat: s.sbSeat,
    bbSeat: s.bbSeat,
    phase: s.phase,
    street: s.street,
    board: s.board.slice(),
    pot: s.pot,
    currentBet: s.currentBet,
    lastRaise: s.lastRaise,
    toAct: s.toAct,
    reveal: false,
    hard: s.hard,
    players: s.players.map((p, i) => ({
      id: p.id,
      name: p.name,
      stack: p.stack,
      hole: i ? (p.hole || []).map(() => -1) : p.hole.slice(),
      folded: p.folded,
      allIn: p.allIn,
      bet: p.bet,
      total: p.total,
      aggr: p.aggr,
      moves: p.moves,
      calls: p.calls,
      pre: p.pre,
      hits: p.hits,
      paid: p.paid,
      last: p.last
    }))
  });
  const worth = x => (x.v === 'bad' ? (x.loss || 0) >= 0.2 : x.v === 'close' && (x.loss || 0) >= 1);
  function keepError(list, s, x, lines, day) {
    const c = {};
    for (const k of [
      'v',
      'did',
      'best',
      'same',
      'type',
      'want',
      'street',
      'toCall',
      'eq',
      'need',
      'sum',
      'against',
      'why',
      'extra',
      'tip',
      'loss',
      'amount'
    ])
      c[k] = x[k];
    c.v2 = 3;
    list.push({
      id: day + '-' + s.handNo + '-' + s.street + '-' + Math.floor(P.rnd() * 1e6).toString(36),
      d: day,
      s: slim(s),
      r: c,
      lines,
      leaks: Mem.LEAKS.filter(l => l.when(x) && l.bad(x)).map(l => l.id),
      ok: 0,
      bad: 0
    });
    while (list.length > CAP) {
      const i = list.map((e, k) => [e.ok ? -100 : e.r.loss - (list.length - k) * 0.05, k]).sort((a, b) => a[0] - b[0])[0][1];
      list.splice(i, 1);
    } // Gelöstes und Kleines zuerst weg
    return list[list.length - 1];
  }
  // Fehler aus der Zeit vor dem genaueren Trainer neu bewerten; was jetzt als richtig gilt, fliegt raus
  function renew(e) {
    if (!e || !e.s || !e.r) return null;
    if (e.r.v2 === 3) return e;
    if (!C() || (e.r.type === 'raise' && !e.r.amount)) return null;
    try {
      const x = C().analyse(JSON.parse(JSON.stringify(e.s)), e.r.type === 'raise' ? { type: 'raise', amount: e.r.amount } : { type: e.r.type });
      if (!worth(x)) return null;
      Object.keys(e.r).forEach(k => {
        if (k in x) e.r[k] = x[k];
      });
      e.r.v2 = 3;
      return e;
    } catch (q) {
      return null;
    }
  }
  const C = () => (node ? require('./coach.js') : root.Coach);
  const open = (list, id) => list.filter(e => !e.ok && (!id || e.leaks.includes(id)));

  const api = {
    STEPS,
    renew,
    decision,
    turn,
    hand,
    counted,
    expected,
    report,
    plan,
    step,
    GOAL,
    keepError,
    worth,
    open,
    keyOf,
    posOf,
    POS,
    LINES,
    grade,
    all,
    NEED
  };
  if (node) module.exports = api;
  else root.Stats = api;
})(typeof window === 'undefined' ? globalThis : window);
