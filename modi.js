/* Andere Pokerspiele. Hängt sich an engine.js an: P.modi[id] sagt, was anders ist als bei Texas Hold'em. s.art = Kennung (leer = Hold'em).
   Felder je Spiel (alle freiwillig): hand Handkarten, brett [Karten je Runde], bretter wie viele Bretter von Anfang an, ante Einsatz aller in Big Blinds (dann ohne Setzen vor dem Flop),
   ab kleinster Rang im Deck, wert(hole, brett) Zahl zum Vergleichen, roh(wert) dieselbe Zahl in der Zählweise von engine.js (für Namen), fuenf, linie, dunkel (jeder sieht nur die Karten der anderen), praemie.
   Neues Spiel: hier eintragen, in ui/20_spiele2_auswahl.js Bild und Regeln dazu, fertig. Kein Zustand, keine Anzeige. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  const wert5 = P.evaluate,
    NICHTS = -1;
  /* ---------- Omaha: genau zwei eigene, genau drei vom Tisch ---------- */
  const fuenfer = [0, 0, 0, 0, 0];
  function paare(hole, brett, f) {
    // alle erlaubten Fünferhände (bis zum Flop weniger Tischkarten)
    const n = brett.length;
    for (let a = 0; a < hole.length; a++)
      for (let b = a + 1; b < hole.length; b++) {
        fuenfer[0] = hole[a];
        fuenfer[1] = hole[b];
        for (let i = 0; i < n; i++)
          for (let j = i + 1; j < n; j++)
            for (let k = j + 1; k < n; k++) {
              fuenfer[2] = brett[i];
              fuenfer[3] = brett[j];
              fuenfer[4] = brett[k];
              f(fuenfer);
            }
      }
  }
  // Schnelle Wertung für genau fünf Karten, gleiche Zahlen wie evaluate (Omaha braucht 60 davon je Hand)
  function schnell5(c) {
    let a = c[0] >> 2,
      b = c[1] >> 2,
      d = c[2] >> 2,
      e = c[3] >> 2,
      g = c[4] >> 2,
      t;
    if (a < b) ((t = a), (a = b), (b = t));
    if (d < e) ((t = d), (d = e), (e = t));
    if (a < d) ((t = a), (a = d), (d = t));
    if (b < e) ((t = b), (b = e), (e = t));
    if (b < d) ((t = b), (b = d), (d = t));
    // g einsortieren
    if (g > d) {
      if (g > b) {
        if (g > a) ((t = g), (g = e), (e = d), (d = b), (b = a), (a = t));
        else ((t = g), (g = e), (e = d), (d = b), (b = t));
      } else ((t = g), (g = e), (e = d), (d = t));
    } else if (g > e) ((t = g), (g = e), (e = t));
    a += 2;
    b += 2;
    d += 2;
    e += 2;
    g += 2;
    const s = c[0] & 3,
      flush = (c[1] & 3) === s && (c[2] & 3) === s && (c[3] & 3) === s && (c[4] & 3) === s;
    if (a !== b && b !== d && d !== e && e !== g) {
      const top = a - g === 4 ? a : a === 14 && b === 5 ? 5 : 0;
      if (top) return ((flush ? 8 : 4) << 20) | (top << 16);
      return ((flush ? 5 : 0) << 20) | (a << 16) | (b << 12) | (d << 8) | (e << 4) | g;
    }
    if (a === e || b === g) return (7 << 20) | (b << 16) | ((a === e ? g : a) << 12);
    if (a === d) return e === g ? (6 << 20) | (a << 16) | (e << 12) : (3 << 20) | (a << 16) | (e << 12) | (g << 8);
    if (d === g) return a === b ? (6 << 20) | (d << 16) | (a << 12) : (3 << 20) | (d << 16) | (a << 12) | (b << 8);
    if (b === e) return (3 << 20) | (b << 16) | (a << 12) | (g << 8);
    if (a === b) return d === e ? zwei(a, d, g) : e === g ? zwei(a, e, d) : eins(a, d, e, g);
    if (b === d) return e === g ? zwei(b, e, a) : eins(b, a, e, g);
    return d === e ? eins(d, a, b, g) : eins(e, a, b, d);
  }
  const zwei = (x, y, k) => (2 << 20) | (x << 16) | (y << 12) | (k << 8),
    eins = (x, k, l, m) => (1 << 20) | (x << 16) | (k << 12) | (l << 8) | (m << 4);
  function omahaWert(hole, brett) {
    let m = NICHTS;
    if (brett.length < 3) return NICHTS;
    paare(hole, brett, f => {
      const w = schnell5(f);
      if (w > m) m = w;
    });
    return m;
  }
  function omahaFuenf(hole, brett) {
    let m = NICHTS,
      l = [];
    paare(hole, brett, f => {
      const w = schnell5(f);
      if (w > m) {
        m = w;
        l = f.slice();
      }
    });
    return l;
  }
  /* ---------- Kreuz: Karten 0 links außen, 1 rechts außen, 2 oben, 3 unten, 4 links innen, 5 rechts innen, 6 oben innen, 7 unten innen, 8 Mitte ---------- */
  const REIHEN = [
      [0, 4, 8, 5, 1],
      [2, 6, 8, 7, 3]
    ],
    reihe = (brett, k) => REIHEN[k].map(i => brett[i]).filter(c => c !== undefined);
  const kreuzWert = (hole, brett) => Math.max(wert5(hole.concat(reihe(brett, 0))), wert5(hole.concat(reihe(brett, 1))));
  const kreuzLinie = (hole, brett) => (wert5(hole.concat(reihe(brett, 1))) > wert5(hole.concat(reihe(brett, 0))) ? 1 : 0);
  /* ---------- Kurzes Deck: Sechs bis Ass. Flush schlägt Full House, A-6-7-8-9 ist eine Straße ---------- */
  const TAUSCH = { 5: 6, 6: 5 },
    dreh = s => (s < 0 ? s : ((TAUSCH[s >> 20] || s >> 20) << 20) | (s & 0xfffff));
  function kurzWert(l) {
    let s = wert5(l);
    if (l.length >= 5) {
      // kleine Straße mit Ass unten: 6-7-8-9 und A, auch in einer Farbe
      let alle = 0;
      const f = [0, 0, 0, 0];
      for (const c of l) {
        const r = (c >> 2) + 2;
        alle |= 1 << r;
        f[c & 3] |= 1 << r;
      }
      const W = (1 << 6) | (1 << 7) | (1 << 8) | (1 << 9) | (1 << 14);
      if (f.some(m => (m & W) === W)) s = Math.max(s, (8 << 20) | (9 << 16));
      else if ((alle & W) === W) s = Math.max(s, (4 << 20) | (9 << 16));
    }
    return dreh(s);
  }
  /* ---------- Wilde Zweien: jede Zwei ist die Karte, die gerade am besten passt ---------- */
  function wildWert(l) {
    const n = new Uint8Array(15),
      fm = [0, 0, 0, 0],
      fc = [0, 0, 0, 0];
    let w = 0,
      alle = 0;
    for (const c of l) {
      const r = (c >> 2) + 2;
      if (r === 2) {
        w++;
        continue;
      }
      n[r]++;
      alle |= 1 << r;
      fm[c & 3] |= 1 << r;
      fc[c & 3]++;
    }
    if (!w) return wert5(l);
    const hoch = (m, k, sh) => {
      let o = 0;
      for (let r = 14; r > 2 && k > 0; r--)
        if (m & (1 << r)) {
          o |= r << sh;
          sh -= 4;
          k--;
        }
      return o;
    };
    // höchster Rang, der mit den Zweien mindestens k gleiche ergibt. Lauter Zweien zählen als Asse
    const gleich = k => {
      for (let r = 14; r > 2; r--) if (n[r] && n[r] + w >= k) return r;
      return w >= k ? 14 : 0;
    };
    const zaehl = m => {
      let k = 0;
      while (m) {
        m &= m - 1;
        k++;
      }
      return k;
    };
    const strasse = m => {
      if (m & (1 << 14)) m |= 2;
      for (let t = 14; t >= 5; t--) if (zaehl((m >> (t - 4)) & 31) + w >= 5) return t;
      return 0;
    };
    const f5 = gleich(5);
    if (f5) return (9 << 20) | (f5 << 16);
    if (l.length >= 5) {
      let sf = 0;
      for (const m of fm) sf = Math.max(sf, m ? strasse(m) : 0);
      if (sf) return (8 << 20) | (sf << 16);
    }
    const q = gleich(4);
    if (q) return (7 << 20) | (q << 16) | hoch(alle & ~(1 << q), 1, 12);
    if (w === 1) {
      const p = [];
      for (let r = 14; r > 2; r--) if (n[r] === 2) p.push(r);
      if (p.length > 1) return (6 << 20) | (p[0] << 16) | (p[1] << 12);
    }
    if (l.length >= 5) {
      let fl = 0;
      for (let u = 0; u < 4; u++)
        if (fc[u] + w >= 5) {
          let m = fm[u],
            k = w;
          for (let r = 14; r > 2 && k > 0; r--)
            if (!(m & (1 << r))) {
              m |= 1 << r;
              k--;
            }
          fl = Math.max(fl, hoch(m, 5, 16));
        }
      if (fl) return (5 << 20) | fl;
      const st = strasse(alle);
      if (st) return (4 << 20) | (st << 16);
    }
    const d = gleich(3);
    if (d) return (3 << 20) | (d << 16) | hoch(alle & ~(1 << d), 2, 12);
    const e = gleich(2);
    return (1 << 20) | (e << 16) | hoch(alle & ~(1 << e), 3, 12);
  }
  // Beste fünf für alle Spiele, die aus einem Topf wählen: die erste Auswahl, die genauso viel wert ist
  function fuenfAus(l, wert) {
    const ziel = wert(l),
      n = l.length;
    if (n <= 5) return l.slice();
    for (let i = 0; i < n; i++)
      for (let j = i + (n === 7 ? 1 : 0); j < n; j++) {
        if (n === 6 && j !== i) break;
        const f = l.filter((_, k) => k !== i && k !== j);
        if (wert(f) === ziel) return f;
      }
    return l.slice(0, 5);
  }
  const auto = wert => ({ wert: (h, b) => wert(h.concat(b)), fuenf: (h, b) => fuenfAus(h.concat(b), wert) });

  const MODI = {
    omaha: { name: 'Omaha', hand: 4, wert: omahaWert, fuenf: omahaFuenf },
    kreuz: {
      name: 'Kreuzpoker',
      brett: [4, 4, 1],
      wert: kreuzWert,
      fuenf: (h, b) => P.bestFive(h.concat(reihe(b, kreuzLinie(h, b)))),
      linie: kreuzLinie
    },
    bombe: { name: 'Bombenpot', bretter: 2, ante: 5 },
    kurz: Object.assign({ name: 'Kurzes Deck', ab: 6, roh: dreh }, auto(kurzWert)),
    wild: Object.assign({ name: 'Wilde Zweien' }, auto(wildWert)),
    stirn: { name: 'Stirnpoker', dunkel: true },
    sieben: { name: 'Sieben-Zwei', praemie: 3 },
    mix: { name: 'Wundertüte', mix: true }
  };
  // Aus der Wundertüte kommt jede Hand etwas anderes, auch normales Hold'em
  const TUETE = ['', 'omaha', 'kreuz', 'bombe', 'kurz', 'wild', 'stirn', 'sieben'];
  const MAXLEUTE = 6;
  const ART = s => (s && s.art && MODI[s.art]) || null;
  const BRETT = [3, 1, 1];
  const plan = s => (ART(s) || {}).brett || BRETT,
    ganz = s => plan(s).reduce((a, b) => a + b, 0),
    handZahl = s => (ART(s) || {}).hand || 2;
  // Wert einer Hand an diesem Tisch (Vergleichszahl), ihr Name, die fünf Karten
  const wert = (s, hole, brett) => {
      const m = ART(s);
      return m && m.wert ? m.wert(hole, brett) : wert5(hole.concat(brett));
    },
    roh = (s, w) => {
      const m = ART(s);
      return m && m.roh ? m.roh(w) : w;
    },
    fuenf = (s, hole, brett) => {
      const m = ART(s);
      return m && m.fuenf ? m.fuenf(hole, brett) : P.bestFive(hole.concat(brett));
    };
  const handName = (s, w) => P.handName(roh(s, w));
  // Kurz vor dem Flop: „Paar Könige“, „A-K gleiche Farbe“, bei Omaha das Beste daraus
  function text(s, hole, brett) {
    if (hole.some(c => c < 0) || hole.length < 2) return '';
    if (brett.length < 3) {
      if (hole.length === 2) {
        if (s.art === 'wild' && hole.some(c => c < 4)) return hole.every(c => c < 4) ? 'Zwei wilde Karten!' : 'Eine wilde Karte!';
        return P.describe(hole, []);
      }
      const r = hole.map(P.rank),
        p = r.find((x, i) => r.indexOf(x) !== i),
        f = [0, 1, 2, 3].map(u => hole.filter(c => P.suit(c) === u).length).sort((a, b) => b - a);
      return (
        (p ? P.describe([(p - 2) * 4, (p - 2) * 4 + 1], []) : 'Vier Karten')
        + (f[0] >= 2 && f[1] >= 2 ? ', zwei Farben doppelt' : f[0] >= 2 ? ', eine Farbe doppelt' : '')
      );
    }
    const m = ART(s),
      t = handName(s, wert(s, hole, brett));
    return m && m.linie ? `${t}, ${m.linie(hole, brett) ? 'senkrecht' : 'waagerecht'}` : t;
  }

  /* ---------- Gewinnchance ---------- */
  const deckVon = s => {
    const ab = ((ART(s) || {}).ab || 2) - 2,
      d = [];
    for (let c = ab * 4; c < 52; c++) d.push(c);
    return d;
  };
  function ziehen(deck, k) {
    for (let i = 0; i < k; i++) {
      const j = i + Math.floor(P.rnd() * (deck.length - i)),
        t = deck[i];
      deck[i] = deck[j];
      deck[j] = t;
    }
  }
  /* Anteil am Pot für einen Platz. haende: bekannte Karten je Gegner oder null (dann zufällig), eigene null = unbekannt (Stirnpoker). bretter: alle Bretter dieser Hand */
  function chance(s, eigene, haende, bretter, n) {
    const weg = new Set((eigene || []).concat(...bretter, ...haende.filter(Boolean))),
      deck = deckVon(s).filter(c => !weg.has(c)),
      hz = handZahl(s),
      voll = ganz(s),
      fehlt = bretter.map(b => voll - b.length),
      unb = haende.filter(h => !h).length + (eigene ? 0 : 1),
      need = fehlt.reduce((a, b) => a + b, 0) + unb * hz;
    let summe = 0;
    for (let t = 0; t < n; t++) {
      ziehen(deck, Math.min(need, deck.length));
      let k = 0;
      const nimm = z => deck.slice(k, (k += z)),
        ich = eigene || nimm(hz),
        H = haende.map(h => h || nimm(hz));
      for (let b = 0; b < bretter.length; b++) {
        const B = fehlt[b] ? bretter[b].concat(nimm(fehlt[b])) : bretter[b],
          w = wert(s, ich, B);
        let gleich = 1;
        for (const h of H) {
          const x = wert(s, h, B);
          if (x > w) {
            gleich = 0;
            break;
          }
          if (x === w) gleich++;
        }
        if (gleich) summe += 1 / gleich;
      }
    }
    return summe / n / bretter.length;
  }
  const bretterVon = s => [s.board].concat(s.mehr || []);
  // Alle Hände offen: Anteil je Platz in Prozent. l: Plätze. Für die Anzeige beim All-in
  function anteile(s, l, bretter, n) {
    const H = l.map(i => s.players[i].hole),
      weg = new Set([].concat(...H, ...bretter)),
      deck = deckVon(s).filter(c => !weg.has(c)),
      voll = ganz(s),
      fehlt = bretter.map(b => voll - b.length),
      need = fehlt.reduce((a, b) => a + b, 0),
      sum = l.map(() => 0),
      N = need ? n : 1;
    for (let t = 0; t < N; t++) {
      if (need) ziehen(deck, Math.min(need, deck.length));
      let k = 0;
      bretter.forEach((b, j) => {
        const B = fehlt[j] ? b.concat(deck.slice(k, (k += fehlt[j]))) : b,
          w = H.map(h => wert(s, h, B)),
          m = Math.max(...w),
          g = w.filter(x => x === m).length;
        w.forEach((x, i) => {
          if (x === m) sum[i] += 1 / g;
        });
      });
    }
    return sum.map(x => (x / N / bretter.length) * 100);
  }
  /* Vor dem Flop: wie gut ist die Hand, 0 = beste, 1 = schlechteste? Gemessen als Chance gegen eine zufällige Hand, verglichen mit QUANT (werkzeug/modi_eichen.js) */
  const QUANT = /*QUANT*/ {
    omaha: [
      0.725, 0.627, 0.585, 0.565, 0.547, 0.537, 0.529, 0.519, 0.51, 0.501, 0.494, 0.485, 0.477, 0.471, 0.463, 0.455, 0.444, 0.432, 0.419, 0.396, 0.295
    ],
    kreuz: [
      0.816, 0.623, 0.598, 0.579, 0.564, 0.552, 0.54, 0.529, 0.517, 0.506, 0.494, 0.484, 0.472, 0.46, 0.449, 0.436, 0.421, 0.407, 0.39, 0.369, 0.297
    ],
    bombe: [
      0.875, 0.659, 0.625, 0.601, 0.584, 0.569, 0.554, 0.54, 0.525, 0.511, 0.499, 0.485, 0.469, 0.455, 0.439, 0.422, 0.406, 0.391, 0.37, 0.345, 0.286
    ],
    kurz: [
      0.781, 0.615, 0.59, 0.576, 0.564, 0.552, 0.541, 0.529, 0.516, 0.506, 0.495, 0.484, 0.474, 0.463, 0.451, 0.439, 0.426, 0.415, 0.401, 0.376, 0.294
    ],
    wild: [
      0.996, 0.887, 0.865, 0.84, 0.574, 0.53, 0.511, 0.491, 0.476, 0.464, 0.451, 0.439, 0.427, 0.415, 0.403, 0.391, 0.378, 0.361, 0.345, 0.318, 0.24
    ],
    sieben: [
      0.895, 0.651, 0.62, 0.6, 0.585, 0.569, 0.554, 0.54, 0.521, 0.509, 0.495, 0.48, 0.465, 0.45, 0.436, 0.421, 0.404, 0.389, 0.375, 0.352, 0.292
    ]
  }; /*ENDE*/
  const LINEAR = [0.32, 0.72];
  function rang(s, hole, n) {
    const q = QUANT[s.art],
      e = chance(s, hole, [null], [[]], n || 90);
    if (!q) return clamp(1 - (e - LINEAR[0]) / (LINEAR[1] - LINEAR[0]), 0, 1);
    let i = 0;
    while (i < q.length && e < q[i]) i++; // q fällt von der besten zur schlechtesten Hand
    if (!i) return 0;
    if (i === q.length) return 1;
    return (i - 1 + (q[i - 1] - e) / Math.max(1e-6, q[i - 1] - q[i])) / (q.length - 1);
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* Für bots.js: {p, eq} statt percentile und equity. Beim Stirnpoker kennt der Bot die Karten der anderen, aber nicht seine */
  function blick(s, seat, n) {
    const me = s.players[seat],
      foes = s.players.filter((p, i) => i !== seat && !p.folded),
      B = bretterVon(s),
      dunkel = (ART(s) || {}).dunkel,
      eq = () =>
        chance(
          s,
          dunkel ? null : me.hole,
          foes.map(p => (dunkel ? p.hole : null)),
          B,
          n
        );
    if (s.street === 'preflop') {
      if (dunkel) return { p: clamp(0.5 - (eq() * (foes.length + 1) - 1) * 0.9, 0, 1) };
      return { p: rang(s, me.hole, Math.max(60, n)) };
    }
    return { eq: eq() };
  }

  /* ---------- Mehrmals laufen lassen ---------- */
  // Alle Einsätze stehen, mindestens zwei sind dabei, es fehlen noch Karten: jetzt darf gefragt werden
  function laufGeht(s) {
    if (s.phase !== 'advance' || s.mehr || s.gefragt || s.street === 'river') return 0;
    const l = s.players.filter(p => !p.folded);
    if (l.length < 2 || l.filter(p => !p.allIn).length > 1) return 0;
    const fehlt = ganz(s) - s.board.length,
      platz = Math.floor((s.deck ? s.deck.length - 3 : 40) / fehlt);
    return platz >= 4 && s.art !== 'kreuz' ? 4 : platz >= 2 ? 2 : 0; // vier Kreuze passen auf kein Handy
  }
  const api = Object.assign(P, {
    modi: MODI,
    TUETE,
    MAXLEUTE,
    art: ART,
    plan,
    ganz,
    handZahl,
    deckVon,
    wert,
    roh,
    fuenf,
    text,
    handNameVon: handName,
    chance,
    anteile,
    rang,
    blick,
    bretterVon,
    laufGeht,
    kreuzReihen: REIHEN,
    schnell5
  });
  if (node) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
