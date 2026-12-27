/* Wie die 30 Figuren watten. Dieselben Werte wie beim Poker: Macht Druck = erhöht oft, Blufft = erhöht auch mit schlechten Karten, Geht mit = hält, statt aufzugeben,
   Stärke 1 bis 5 = rechnet genauer, merkt sich gespielte Karten und nutzt die Zeichen des Partners. Kennt keine Anzeige.
   Gerechnet wird mit Stichproben: fremde Karten zufällig passend verteilen, das Spiel schnell zu Ende spielen, zählen, wie oft die eigene Seite gewinnt. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    W = node ? require('./watten.js') : root.Watten,
    B = node ? require('./bots.js') : root.Bots;
  const { power, special, krit, suit, rank, side, kind } = W,
    ITER = [0, 8, 14, 28, 60, 130],
    NOISE = [0, 0.26, 0.18, 0.11, 0.05, 0],
    MID = { level: 3, aggr: 0.5, bluff: 0.15, sticky: 0.5 };
  const who = p => B.byId[p.id] || MID,
    rnd = () => P.rnd();

  /* Was weiß Spieler i? gone: sicher nicht mehr im Spiel, has[j]: sicher bei j */
  function know(g, i, lv) {
    const gone = new Set(),
      has = g.players.map(() => []);
    const own = g.players[i].hand,
      kr = {};
    const past = g.tricks.flatMap(t => t.l).concat(g.trick);
    past.forEach((x, k) => {
      if (lv > 2 || k >= past.length - g.n * (lv > 1 ? 2 : 1)) gone.add(x.c);
    }); // schwache Figuren vergessen alte Stiche
    for (const x of g.cut || [])
      if (x.by < 0) gone.add(x.c);
      else if (x.by !== i && lv > 1) kr[x.by] = (kr[x.by] || 0) + 1; // er hat einen Kritischen behalten, aber welchen?
    const sg = {};
    for (const j of W.mates(g, i)) {
      const s = g.signs[j];
      if (!s || typeof s !== 'object' || lv < 2) continue;
      const played = past.filter(x => x.i === j).map(x => x.c),
        k = c => kind(c, g.schlag, g.farbe);
      for (const c of s.k) if (!played.includes(c) && !has[j].includes(c)) has[j].push(c);
      if (s.h) {
        const h = W.haupt(g);
        if (!played.includes(h) && !has[j].includes(h)) has[j].push(h);
      }
      if (s.b !== undefined)
        sg[j] = {
          b: s.b - played.filter(c => k(c) === 'blind').length,
          t: s.t === undefined ? -1 : s.t - played.filter(c => k(c) === 'trumpf').length
        };
    }
    for (const j in kr) kr[j] = Math.max(0, kr[j] - past.filter(x => x.i === +j && krit(x.c)).length - has[j].filter(krit).length);
    return { i, own, gone, has, kr, sg, size: g.players.map(p => p.hand.length), none: g.void || {} };
  }
  function sample(g, K, schlag, farbe) {
    // eine mögliche Verteilung der unbekannten Karten
    const used = new Set(K.own);
    K.has.forEach(l => l.forEach(c => used.add(c)));
    const pool = [];
    for (let c = 0; c < 32; c++) if (!used.has(c) && !K.gone.has(c)) pool.push(c);
    P.shuffle(pool);
    const H = K.size.map((n, j) => (j === K.i ? K.own.slice() : K.has[j].slice(0, n))),
      take = f => {
        const k = pool.findIndex(f);
        return k < 0 ? -1 : pool.splice(k, 1)[0];
      };
    for (const j in K.kr)
      for (let q = 0; q < K.kr[j] && H[j].length < K.size[j]; q++) {
        const c = take(krit);
        if (c >= 0) H[j].push(c);
      }
    for (const j in K.sg) {
      const z = K.sg[j],
        k = c => kind(c, schlag, farbe);
      for (let q = 0; q < z.b; q++) {
        const c = take(c => k(c) === 'blind');
        if (c >= 0) H[j].push(c);
      }
      for (let q = 0; q < z.t; q++) {
        const c = take(c => k(c) === 'trumpf');
        if (c >= 0) H[j].push(c);
      }
      while (H[j].length < K.size[j]) {
        const c = take(c => (z.t < 0 ? !krit(c) && k(c) !== 'blind' : !special(c, schlag, farbe)));
        if (c < 0) break;
        H[j].push(c);
      }
      H[j].length = Math.min(H[j].length, K.size[j]);
    }
    K.size.forEach((n, j) => {
      while (H[j].length < n && pool.length) {
        let c = -1;
        if (K.none[j]) c = take(c => !krit(c) && suit(c) !== farbe);
        H[j].push(c >= 0 ? c : pool.pop());
      }
    });
    return H;
  }
  /* Schnelles, vernünftiges Spiel für die Stichproben. st: {n, H, trick, toAct, won: [a, b], first, schlag, farbe, seite: [...]} */
  function pickCard(st, i) {
    const h = st.H[i],
      S = st.schlag,
      F = st.farbe,
      T = st.trick;
    let l = h;
    if (h.length === 1) return h[0];
    if (!T.length) {
      let b = h[0],
        bp = -1,
        z = h[0],
        zp = 1e9,
        strong = 0;
      for (const c of h) {
        const p = power(c, c, S, F);
        if (p >= 800) strong++;
        if (p > bp) {
          bp = p;
          b = c;
        }
        if (p < zp) {
          zp = p;
          z = c;
        }
      }
      return strong > 1 || st.won[st.seite[i]] === 2 || (bp >= 998 && h.length < 4) ? b : rnd() < 0.5 ? b : z;
    }
    const lead = T[0].c;
    if (st.first && !krit(lead) && rank(lead) === S && suit(lead) === F && !T.some(x => krit(x.c))) {
      const f = h.filter(c => krit(c) || suit(c) === F);
      if (f.length) l = f;
    }
    let top = -1,
      by = -1;
    for (const x of T) {
      const p = power(x.c, lead, S, F);
      if (p > top) {
        top = p;
        by = x.i;
      }
    }
    const mine = st.seite[by] === st.seite[i],
      last = T.length === st.n - 1;
    let low = l[0],
      lp = 1e9,
      win = -1,
      wp = 1e9,
      best = -1,
      mp = -1;
    for (const c of l) {
      const p = power(c, lead, S, F),
        v = power(c, c, S, F);
      if (v < lp) {
        lp = v;
        low = c;
      }
      if (p > top) {
        if (p < wp) {
          wp = p;
          win = c;
        }
        if (p > mp) {
          mp = p;
          best = c;
        }
      }
    }
    if (mine && (last || top >= 800 || win < 0)) return low;
    if (mine) return top < 400 && rnd() < 0.5 ? win : low;
    if (win < 0) return low;
    if (last) return win;
    return wp < 750 && best >= 0 && rnd() < 0.5 ? best : win;
  }
  function playOut(st) {
    // bis eine Seite drei Stiche hat. Liefert die Seite
    for (let guard = 0; guard < 24; guard++) {
      const i = st.toAct,
        c = pickCard(st, i),
        h = st.H[i];
      h.splice(h.indexOf(c), 1);
      st.trick.push({ i, c });
      if (st.trick.length < st.n) {
        st.toAct = (i + 1) % st.n;
        continue;
      }
      const w = st.trick[W.best(st.trick, st.schlag, st.farbe)].i,
        s = st.seite[w];
      if (st.per) st.per[w]++;
      if (++st.won[s] >= 3) return s;
      st.trick = [];
      st.first = false;
      st.toAct = w;
      if (!st.H[w].length) return st.won[0] > st.won[1] ? 0 : 1;
    }
    return 0;
  }
  const seats = g => g.players.map((_, i) => side(g, i));
  const table = (g, H, o = {}) => ({
    n: g.n,
    H,
    trick: g.trick.map(x => ({ i: x.i, c: x.c })),
    toAct: o.toAct ?? g.toAct,
    won: [W.took(g, 0), W.took(g, 1)],
    first: !g.tricks.length,
    schlag: o.schlag ?? g.schlag,
    farbe: o.farbe ?? g.farbe,
    seite: o.seite
  });
  /* Gewinnchance der eigenen Seite von hier aus, ohne eigene Entscheidung */
  function chance(g, i, n = 60, lv = 5) {
    const K = know(g, i, lv),
      se = seats(g);
    let w = 0;
    const from = g.phase === 'raise' ? (g.ask.turn ?? g.ask.by) : g.phase === 'leave' ? g.fore : g.toAct;
    for (let k = 0; k < n; k++) if (playOut(table(g, sample(g, K, g.schlag, g.farbe), { toAct: from, seite: se })) === se[i]) w++;
    return w / n;
  }
  /* Chance je Karte. Dieselben Stichproben für jede Karte, damit der Vergleich fair ist */
  function rate(g, i, n, lv = 5) {
    const K = know(g, i, lv),
      se = seats(g),
      l = W.cards(g, i),
      w = l.map(() => 0);
    for (let k = 0; k < n; k++) {
      const H = sample(g, K, g.schlag, g.farbe);
      l.forEach((c, j) => {
        const st = table(
            g,
            H.map(h => h.slice()),
            { toAct: i, seite: se }
          ),
          h = st.H[i];
        h.splice(h.indexOf(c), 1);
        st.trick.push({ i, c });
        let s = -1;
        if (st.trick.length < st.n) st.toAct = (i + 1) % st.n;
        else {
          const a = st.trick[W.best(st.trick, st.schlag, st.farbe)].i;
          if (++st.won[se[a]] >= 3) s = se[a];
          st.trick = [];
          st.first = false;
          st.toAct = a;
        }
        if (s < 0) s = playOut(st);
        if (s === se[i]) w[j]++;
      });
    }
    return l.map((c, j) => ({ c, p: w[j] / n })).sort((a, b) => b.p - a.p);
  }
  // Welche Farbe würde jemand mit dieser Hand nehmen? Schnelle Faustregel für die Stichproben
  function quickSuit(h, schlag) {
    let b = 0,
      bp = -1;
    for (let s = 0; s < 4; s++) {
      let v = 0;
      for (const c of h)
        if (!krit(c)) {
          if (suit(c) === s) v += 2 + rank(c) * 0.12;
          if (rank(c) === schlag && suit(c) === s) v += 5;
        }
      if (h.includes(s * 8 + schlag) && krit(s * 8 + schlag)) v -= 1;
      if (v > bp) {
        bp = v;
        b = s;
      }
    }
    return b;
  }
  function rateCall(g, i, n, lv = 5) {
    // Schlag oder Farbe ansagen
    const K = know(g, i, lv),
      se = seats(g),
      what = g.phase,
      l = what === 'schlag' ? [0, 1, 2, 3, 4, 5, 6, 7] : [0, 1, 2, 3],
      w = l.map(() => 0);
    for (let k = 0; k < n; k++) {
      const H = sample(g, K, -1, -1);
      l.forEach((x, j) => {
        const schlag = what === 'schlag' ? x : g.schlag,
          farbe = what === 'farbe' ? x : quickSuit(H[W.farbeVon(g)], x);
        if (
          playOut(
            table(
              g,
              H.map(h => h.slice()),
              { toAct: g.fore, schlag, farbe, seite: se }
            )
          ) === se[i]
        )
          w[j]++;
      });
    }
    return l.map((x, j) => ({ x, p: w[j] / n })).sort((a, b) => b.p - a.p);
  }
  // Welchen Schlag würde jemand mit dieser Hand nehmen? Der, von dem er am meisten hat, bei Gleichstand der niedrigere
  function quickSchlag(h) {
    let b = 0,
      bp = -1;
    for (let r = 0; r < 8; r++) {
      const v = h.filter(c => !krit(c) && rank(c) === r).length * 10 - r * 0.1;
      if (v > bp) {
        bp = v;
        b = r;
      }
    }
    return b;
  }
  /* Schlagwechsel: Gewinnchance der eigenen Seite mit und ohne Tausch. Der Ansager (i = fore) kennt seine Hand, der Geber die seine */
  function rateWechsel(g, i, n, lv = 5) {
    const K = know(g, i, lv),
      se = seats(g),
      A = g.fore,
      D = g.dealer,
      w = Array.from({ length: 9 }, () => 0); // je Schlag, den ich selbst ansage, dazu die Lage, in der ihn der andere ansagt
    const v = w.slice(0, 8),
      half = n >> 1;
    for (let k = 0; k < n; k++) {
      const H = sample(g, K, -1, -1),
        spiel = (schlag, farbe) =>
          playOut(
            table(
              g,
              H.map(h => h.slice()),
              { toAct: A, schlag, farbe, seite: se }
            )
          ) === se[i];
      const er = i === A ? D : A;
      for (let r = 0; r < 8; r++)
        if (spiel(r, quickSuit(H[er], r))) {
          w[r]++;
          if (k < half) v[r]++;
        }
      const s = quickSchlag(H[er]);
      if (spiel(s, quickSuit(H[i], s))) w[8]++;
    }
    const top = l => l.reduce((b, x, k) => (x > l[b] ? k : b), 0),
      r = top(w.slice(0, 8)),
      r1 = top(v),
      a = (w[r1] - v[r1]) / (n - half), // mit der einen Hälfte ausgesucht, mit der anderen gemessen: sonst sieht das Beste aus acht zu gut aus
      b = w[8] / n;
    return i === A ? { ja: b, nein: a, r } : { ja: a, nein: b, r };
  }
  const blur = (l, z) => l.map(x => Object.assign({}, x, { q: x.p + (rnd() + rnd() - 1) * z })).sort((a, b) => b.q - a.q);

  /* Hausverstand: Stichproben schwanken. Ist eine starke Karte kaum besser als eine billige, nimmt man die billige:
     nicht über den Stich des Partners stechen, bei verlorenem Stich klein zugeben, als Letzter knapp stechen */
  function thrifty(g, i, l, lv) {
    const T = g.trick,
      x = l[0];
    if (lv < 2 || !T.length || l.length < 2) return x;
    const S = g.schlag,
      F = g.farbe,
      lead = T[0].c,
      own = c => power(c, c, S, F),
      k = W.best(T, S, F),
      top = power(T[k].c, lead, S, F),
      mate = side(g, T[k].i) === side(g, i),
      last = T.length === g.n - 1,
      wins = c => power(c, lead, S, F) > top;
    const some = l.some(q => wins(q.c));
    let pool = null;
    if ((mate && (last || top >= 900)) || !some) pool = l;
    else if (last && wins(x.c)) pool = l.filter(q => wins(q.c));
    if (!pool) return x;
    const low = pool.reduce((a, b) => (own(b.c) < own(a.c) ? b : a));
    return own(x.c) >= 700 && own(x.c) > own(low.c) && x.p - low.p < (lv > 4 ? 0.02 : 0.07) ? low : x;
  }

  /* ---------- Absprache mit dem Partner ---------- */
  // Was der Partner gesagt hat, verschiebt die eigene Rechnung
  const HOERT = { nix: -0.12, viell: 0, eins: 0.05, zwei: 0.18 },
    hoert = (g, i, lv) => (lv < 2 ? 0 : W.mates(g, i).reduce((s, j) => s + (HOERT[W.told(g, j)] || 0), 0));
  /* Was sagt Bot i seinem Partner? {w: Stiche, r: Rat, falls ihr gerade gefragt seid}. Ehrlich gerechnet, schwache Figuren verschätzen sich */
  function wort(g, i) {
    const lv = who(g.players[i]).level,
      K = know(g, i, lv),
      se = seats(g),
      n = Math.max(40, ITER[lv]),
      von = g.phase === 'raise' ? (g.ask.turn ?? g.ask.by) : g.phase === 'leave' ? g.fore : g.toAct;
    let a = 0,
      b = 0,
      win = 0;
    for (let k = 0; k < n; k++) {
      const st = table(g, sample(g, K, g.schlag, g.farbe), { toAct: von, seite: se });
      st.per = se.map(() => 0);
      if (playOut(st) === se[i]) win++;
      if (st.per[i] > 0) a++;
      if (st.per[i] > 1) b++;
    }
    const z = (rnd() - 0.5) * NOISE[lv],
      z1 = a / n + z,
      z2 = b / n + z,
      o = { w: z2 > 0.62 ? 'zwei' : z1 > 0.82 ? 'eins' : z1 > 0.36 ? 'viell' : 'nix' };
    if (W.asked(g, i)) {
      const me = W.side(g, i),
        op = W.points(g, 1 - me),
        p = win / n + hoert(g, i, lv) + z,
        weg = g.phase === 'leave' ? 2 : g.value,
        um = g.phase === 'leave' ? g.value : g.ask.to;
      if (op + weg >= g.target)
        o.r = 'bleib'; // gehen hieße Partie verlieren
      else if (g.phase === 'raise' && p > 0.76 && !W.tight(g, me) && g.ask.to < g.target) o.r = 'auf';
      else o.r = um * (2 * p - 1) >= -weg ? 'bleib' : 'geh';
    }
    return o;
  }

  /* Entscheidung für den Spieler, der dran ist */
  function decide(g, i = g.toAct) {
    const b = who(g.players[i]),
      lv = b.level,
      n = ITER[lv],
      me = side(g, i),
      my = W.points(g, me),
      op = W.points(g, 1 - me);
    if (g.phase === 'cut') return { type: 'cut', at: 6 + Math.floor(rnd() * 21) };
    if (g.phase === 'wechsel') {
      const q = rateWechsel(g, i, Math.max(40, n), lv);
      return { type: q.ja - q.nein + (rnd() - 0.5) * NOISE[lv] > 0 ? 'tausch' : 'nein' };
    }
    if (g.phase === 'schlag') {
      if (W.canWechsel(g) && i === g.fore) {
        const q = rateWechsel(g, i, Math.max(40, n), lv);
        if (q.ja - q.nein + (rnd() - 0.5) * NOISE[lv] * 0.6 > -0.04) return { type: 'wechsel' }; // rechnerisch lohnt es sich nur in 3 von 100 Spielen. Mit schwacher Hand bieten sie es trotzdem an, etwa jedes sechste Mal
      }
      const h = g.players[i].hand,
        l = blur(rateCall(g, i, Math.ceil(n * 0.8), lv), NOISE[lv] * 1.2);
      if (lv < 3 && rnd() < 0.5) {
        const c = h[Math.floor(rnd() * h.length)];
        return { type: 'schlag', r: rank(c) };
      }
      return { type: 'schlag', r: l[0].x };
    }
    if (g.phase === 'farbe') {
      if (lv < 3 && rnd() < 0.5) return { type: 'farbe', s: quickSuit(g.players[i].hand, g.schlag) };
      return { type: 'farbe', s: blur(rateCall(g, i, n, lv), NOISE[lv])[0].x };
    }
    if (g.phase === 'leave') {
      if (op + 2 >= g.target) return { type: 'stay' };
      const p = chance(g, i, n * 2, lv) + hoert(g, i, lv) + (rnd() - 0.5) * NOISE[lv];
      return { type: p < 0.3 - 0.22 * b.sticky ? 'go' : 'stay' };
    }
    if (g.phase === 'raise') {
      if (op + g.value >= g.target) return { type: 'hold' }; // aufgeben hieße Partie verlieren
      let p =
        chance(g, i, n * 2, lv) * (1 - 0.22 * (1 - (who(g.players[g.ask.by]).bluff || 0.15))) + hoert(g, i, lv) + (rnd() - 0.5) * NOISE[lv] * 1.5;
      if (my + g.ask.to >= g.target) p += 0.05; // gewinnt man, ist die Partie gewonnen
      const sound = 1 / (2 * g.ask.to) + 0.05,
        mood = 0.5 - 0.45 * b.sticky,
        w = [0, 1, 0.8, 0.55, 0.32, 0.18][lv];
      if (lv > 1 && W.legal(g, i).raise && p > 0.84 - 0.16 * b.aggr + 0.04 * (g.ask.to - 3) && rnd() < 0.25 + 0.45 * b.aggr)
        return { type: 'raise', p };
      return { type: p > sound * (1 - w) + mood * w ? 'hold' : 'fold' };
    }
    const l = blur(rate(g, i, n, lv), NOISE[lv]),
      p = Math.max(...l.map(x => x.p)) + hoert(g, i, lv);
    if (g.toAct === i && W.canRaise(g, i) && !(g.tried && g.tried === g.handNo + '.' + g.tricks.length + '.' + i)) {
      const lost = op + g.value >= g.target && my + g.value < g.target,
        over = my + g.value >= g.target; // lost: verlieren hieße ohnehin Partie weg, dann kostet Erhöhen nichts
      let want = false;
      if (lost && lv > 2) want = p > 0.3;
      else if (!over) {
        const left = g.n * 5 - g.tricks.length * g.n - g.trick.length,
          bar = 0.82 - 0.2 * b.aggr + 0.05 * (g.value - 2) + (rnd() - 0.5) * NOISE[lv];
        want = p > bar && rnd() < 0.1 + 0.34 * b.aggr + (lv > 3 && p > 0.8 && left < 12 ? 0.2 : 0);
        if (!want && p < 0.42 && p > 0.05 && rnd() < (b.bluff * 0.1) / (g.value - 1)) want = true;
      }
      if (want) return { type: 'raise', p };
    }
    return { type: 'card', c: thrifty(g, i, l, lv).c, p };
  }
  /* „Geht's ihr?“ außer der Reihe: welcher Bot ruft, bevor der Nächste spielt? Selten und nur mit starken Karten. -1: keiner */
  function ruft(g) {
    if (g.phase !== 'play') return -1;
    const l = g.players.map((_, i) => i).filter(i => i !== g.toAct && g.players[i].bot && W.canRaise(g, i));
    for (const i of l) {
      const b = who(g.players[i]),
        lv = b.level;
      if (rnd() > 0.05 + 0.13 * b.aggr) continue; // die meisten warten, bis sie dran sind
      if (W.points(g, side(g, i)) + g.value >= g.target) continue;
      if (chance(g, i, ITER[lv], lv) + hoert(g, i, lv) > 0.84 - 0.2 * b.aggr + 0.05 * (g.value - 2) + (rnd() - 0.5) * NOISE[lv]) return i;
    }
    return -1;
  }
  // Soll der Bot deuten? Sobald es erlaubt ist, starke zuverlässiger
  const wantsSign = (g, i) => W.canSign(g, i) && g.players[i].bot;
  /* ---------- Trainer: war das gut? ----------
     Rechnet nur mit dem, was der Spieler wissen kann. v: good, close, bad; p: Gewinnchance mit seiner Wahl, pb: mit der besten; best: beste Wahl */
  function judge(g, i, a, n = 420) {
    const N = W.name,
      S = g.schlag,
      F = g.farbe,
      grade = (d, x = 0.035, y = 0.09) => (d <= x ? 'good' : d <= y ? 'close' : 'bad');
    if (a.type === 'schlag' || a.type === 'farbe') {
      const l = rateCall(g, i, n, 5),
        x = l.find(q => q.x === (a.type === 'schlag' ? a.r : a.s)),
        b = l[0],
        h = g.players[i].hand,
        name = v => (a.type === 'schlag' ? W.CALLS[v] : W.SUITS[v]),
        v = grade(b.p - x.p, 0.04, 0.1);
      const have = r => h.filter(c => rank(c) === r && !krit(c)).length,
        inS = s => h.filter(c => suit(c) === s && !krit(c)).length;
      const why =
        v === 'good'
          ? ''
          : a.type === 'schlag'
            ? have(b.x) > 1
              ? `Du hast ${have(b.x)} ${W.CALLS[b.x]}. Als Schlag werden sie alle stark.`
              : `${W.CALLS[b.x]} passt besser zu deiner Hand.`
            : h.includes(b.x * 8 + S) && !krit(b.x * 8 + S)
              ? `Dein ${N(b.x * 8 + S)} wird damit zum Rechten, der stärksten Karte nach den Kritischen.`
              : inS(b.x) > inS(x.x)
                ? `Von ${W.SUITS[b.x]} hast du mehr Karten. Als Trumpf stechen sie alle.`
                : `Mit ${W.SUITS[b.x]} werden deine Karten stärker.`;
      return { v, p: x.p, pb: b.p, did: name(x.x), best: name(b.x), why, a: { type: a.type, [a.type === 'schlag' ? 'r' : 's']: b.x } };
    }
    if (['wechsel', 'tausch', 'nein'].includes(a.type)) {
      const q = rateWechsel(g, i, n, 5),
        geber = i === g.dealer,
        will = a.type !== 'nein',
        d = will ? q.nein - q.ja : q.ja - q.nein;
      return {
        v: grade(d, 0.04, 0.12),
        p: will ? q.ja : q.nein,
        pb: Math.max(q.ja, q.nein),
        did: a.type === 'wechsel' ? 'Schlagwechsel anbieten' : will ? 'Schlagwechsel annehmen' : 'Schlagwechsel ablehnen',
        best: geber ? (q.ja > q.nein ? 'Annehmen' : 'Ablehnen') : q.ja > q.nein ? 'Schlagwechsel anbieten' : `Selbst ${W.CALLS[q.r]} ansagen`,
        why:
          geber && q.ja > q.nein
            ? `Wer den Schlag ansagt, ist meistens im Vorteil. ${W.CALLS[q.r]} passt gut zu deiner Hand.`
            : geber
              ? 'Mit deinen Karten ist es besser, wenn du die Farbe bestimmst.'
              : q.ja > q.nein
                ? 'Du hast für keinen Schlag gute Karten. Bestimm lieber die Farbe.'
                : `Wer den Schlag ansagt, ist meistens im Vorteil. Gib das nur her, wenn du gar nichts hast.`,
        a: geber ? { type: q.ja > q.nein ? 'tausch' : 'nein' } : q.ja > q.nein ? { type: 'wechsel' } : { type: 'schlag', r: q.r }
      };
    }
    if (a.type === 'hold' || a.type === 'fold') {
      const p = chance(g, i, n, 5),
        me = side(g, i),
        op = W.points(g, 1 - me),
        to = g.ask.to,
        lost = op + g.value >= g.target,
        hold = lost ? 99 : to * (2 * p - 1),
        fold = -g.value,
        best = hold >= fold ? 'hold' : 'fold',
        d = Math.abs(hold - fold),
        v = a.type === best ? 'good' : lost ? 'bad' : d < 0.5 ? 'good' : d < 1.2 ? 'close' : 'bad',
        need = 1 / (2 * to);
      return {
        v,
        p,
        need,
        did: a.type === 'hold' ? 'Bleiben' : 'Gehen',
        best: best === 'hold' ? 'Bleiben' : 'Gehen',
        why: lost
          ? 'Gehen hätte die ganze Partie verloren. Da musst du immer bleiben.'
          : best === 'hold'
            ? `Gehen kostet sicher ${g.value} Punkte. Bleiben lohnt sich schon, wenn ihr etwa ${Math.round(need * 100)} von 100 Spielen gewinnt.`
            : `Ihr gewinnt hier nur etwa ${Math.round(p * 100)} von 100 Spielen. Da ist Gehen billiger.`,
        a: { type: best }
      };
    }
    if (a.type === 'go' || a.type === 'stay') {
      const p = chance(g, i, n, 5),
        op = W.points(g, 1 - side(g, i)),
        lost = op + 2 >= g.target,
        hold = 3 * (2 * p - 1),
        best = lost || hold >= -2 ? 'stay' : 'go',
        d = Math.abs(hold + 2);
      return {
        v: a.type === best || (d < 0.4 && !lost) ? 'good' : d < 1 && !lost ? 'close' : 'bad',
        p,
        did: a.type === 'go' ? 'Gehen' : 'Bleiben',
        best: best === 'go' ? 'Gehen' : 'Bleiben',
        why:
          best === 'stay'
            ? 'Gehen schenkt den anderen sicher 2 Punkte. Deine Karten sind dafür zu gut.'
            : `Ihr gewinnt hier nur etwa ${Math.round(p * 100)} von 100 Spielen. Zwei Punkte herzugeben ist besser, als drei zu verlieren.`,
        a: { type: best }
      };
    }
    if (a.type === 'raise' && g.phase === 'raise') {
      // zurückerhöhen: lohnt sich nur, wenn man deutlich öfter gewinnt als verliert
      const h = judge(g, i, { type: 'hold' }, n),
        gut = h.p >= 0.56,
        weg = h.a.type === 'fold';
      return {
        v: gut ? 'good' : weg || h.p < 0.44 ? 'bad' : 'close',
        p: h.p,
        need: 0.56,
        did: `Auf ${g.ask.to + 1} erhöhen`,
        best: gut ? 'Erhöhen' : h.best,
        why: gut ? '' : `Ihr gewinnt hier nur etwa ${Math.round(h.p * 100)} von 100 Spielen. Dann ist ${g.ask.to + 1} zu teuer.`,
        a: gut ? { type: 'raise' } : h.a
      };
    }
    if (a.type === 'raise') {
      const p = chance(g, i, n, 5);
      return {
        v: p >= 0.54 ? 'good' : p >= 0.42 ? 'close' : 'bad',
        p,
        did: 'Erhöhen',
        best: p >= 0.54 ? 'Erhöhen' : 'Weiterspielen',
        why:
          p >= 0.54
            ? ''
            : `Ihr gewinnt nur etwa ${Math.round(p * 100)} von 100 solchen Spielen. Erhöhen lohnt sich erst, wenn es deutlich mehr als die Hälfte sind.`,
        a: { type: 'raise' }
      };
    }
    if (a.type !== 'card') return null;
    const l = rate(g, i, n, 5);
    if (l.length < 2) return null;
    const x = l.find(q => q.c === a.c),
      b = l[0],
      v = grade(b.p - x.p),
      T = g.trick,
      lead = T.length ? T[0].c : -1,
      pw = (c, q) => power(c, q < 0 ? c : q, S, F),
      at = T.length ? W.best(T, S, F) : -1,
      top = at < 0 ? -1 : pw(T[at].c, lead),
      my = at >= 0 && side(g, T[at].i) === side(g, i),
      wins = c => pw(c, lead) > top;
    let why = '';
    if (v !== 'good') {
      if (T.length && my && pw(a.c, a.c) > pw(b.c, b.c)) why = 'Der Stich gehört schon deinem Partner. Spar dir die starke Karte.';
      else if (T.length && wins(b.c) && !wins(a.c)) why = `Mit ${N(b.c)} holst du den Stich.`;
      else if (T.length && wins(b.c) && wins(a.c) && pw(a.c, a.c) > pw(b.c, b.c))
        why = `${N(b.c)} reicht für diesen Stich. Heb dir die stärkere Karte auf.`;
      else if (T.length && wins(b.c) && wins(a.c)) why = `Hinter dir kommt noch jemand. ${N(b.c)} ist schwerer zu überstechen.`;
      else if (T.length && !wins(b.c) && wins(a.c)) why = 'Dieser Stich ist die starke Karte nicht wert. Du brauchst sie später.';
      else if (T.length) why = 'Den Stich bekommst du nicht. Wirf die schwächste Karte weg.';
      else
        why =
          pw(b.c, b.c) > pw(a.c, a.c)
            ? `Komm stark heraus. ${N(b.c)} holt den Stich eher.`
            : 'Komm mit einer schwächeren Karte heraus und heb dir die starke auf.';
    }
    return { v, p: x.p, pb: b.p, did: N(a.c), best: N(b.c), why, a: { type: 'card', c: b.c }, c: a.c, cb: b.c };
  }
  const api = { judge, decide, ruft, wort, chance, rate, rateWechsel, wantsSign, ITER, sample, know };
  if (node) module.exports = api;
  else root.WattBots = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
