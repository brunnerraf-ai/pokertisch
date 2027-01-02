/* „Blattgold“, der Automat im Club. Reine Regeln, keine Anzeige (die ist in ui/20_slot.js und slotbild.js). Nur Spielchips.
   Fünf Walzen mit je 32 festen Plätzen, drei davon sichtbar. Es gibt keine Linien, sondern Wege: gleiche Symbole auf Walzen nebeneinander, von links, egal in welcher Reihe.
   Joker (Walze 2 bis 4) ersetzt alles außer der Truhe. Drei Truhen: Freispiele, dabei bleiben Joker kleben, einer klebt von Anfang an in der Mitte.
   Manchmal regnet es Joker auf die mittleren Walzen.
   Bei jeder zehnten bezahlten Drehung dreht sich ein Feld um: eine Goldkarte (Zehn bis Ass). Fünf Goldkarten ergeben ein Pokerblatt, einmal darf man tauschen.
   Jede Drehung wird neu gewürfelt, nichts wird nachgeholt oder gebremst. Die Quote (QUOTE) ist exakt ausgerechnet, quote() rechnet sie nach, tests/test_slot.js prüft beides.
   Stand in life.slot: { n Drehungen, ein, aus, treffer, serien, blatt: [[Karte, Einsatz]], frei, best, arten } */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  const N = 32,
    KARTEN = 5, // Symbole 0 bis 4: 10 J Q K A
    ICH = 9,
    JOKER = 10,
    TRUHE = 11,
    ZEICHEN = 'XJQKAbrmkIWT',
    lies = s => [...s].map(c => ZEICHEN.indexOf(c));
  // Die Walzen, wie sie gedruckt sind. Ändert man ein Zeichen, ändert sich die Quote
  const WALZEN = /*WALZEN*/ [
      'JAbbbQXIIIXAJKrrrQATJQKXJkkkKXmm',
      'bbbKAWJXQrrrKJQAWKQXTAkkJXIImmmQ',
      'QWJkkkQrrrAXJKWXAIIKmmQAJbbbXTJK',
      'IIWQJKAQmmmXkkkXJbbbKrrQXTKAXJWA',
      'bbbQAXKQTJKrrrXJAmmmQJKXkkQKIIIA'
    ].map(lies) /*ENDE*/,
    FREIWALZEN = /*FREI*/ [
      'KXkkJQbbbArrrKJQXAJQXKJmmmXIIIQA',
      'XQJKAIIXQrrrAKQWXJAKbbbAmmmKQJkk',
      'JrrrAIIJXAKmmJXkkkJWQKAXQbbbQKAX',
      'WKAmmmKXIIAQJXKQJXkkkKQXArrJbbbQ',
      'XrrrKQbbbQIIIKAXJkkXmmJAXKQJKAQJ'
    ].map(lies); /*ENDE*/
  // Gewinn je Weg für drei, vier, fünf gleiche, als Vielfaches vom Einsatz
  const PLAN = [
    [0.2, 0.5, 1.2],
    [0.2, 0.5, 1.2],
    [0.2, 0.5, 1.5],
    [0.2, 0.5, 1.8],
    [0.3, 0.7, 2.2],
    [0.3, 0.8, 2.3],
    [0.4, 0.9, 2.8],
    [0.4, 1.3, 3.5],
    [0.5, 1.6, 4.5],
    [0.6, 2.3, 10]
  ];
  const RUNDEN = { 3: 8, 4: 10, 5: 15 }, // Freispiele je Zahl der Truhen
    START = [0, 0, 2, 0, 0], // klebende Joker am Anfang, Bit je Reihe
    GOLD = 0.1, // Chance auf eine Goldkarte je bezahlter Drehung
    REGEN = 0.025, // Jokerregen: zwei bis vier Joker fallen auf die mittleren Walzen, nur wenn dort keine Truhe liegt
    TROPFEN = { 2: 0.6, 3: 0.3, 4: 0.1 },
    MITTE = [1, 2, 3].flatMap(r => [0, 1, 2].map(q => [r, q])),
    DECKEL = 5000, // mehr als das Fünftausendfache zahlt keine Freispielserie
    BLATT = [1, 2, 3, 6, 12, 40, 500], // Vielfaches vom mittleren Einsatz
    BLATTNAME = ['Ein Paar', 'Zwei Paare', 'Drilling', 'Straße', 'Full House', 'Vierling', 'Royal Flush'];
  const EINSATZ = [100, 200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000],
    TEIL = 25; // höchstens ein Fünfundzwanzigstel der Chips je Drehung: Niemand verspielt alles auf einmal
  const wuerfel = n => Math.floor(P.rnd() * n),
    fenster = (w, s) => [w[s], w[(s + 1) % N], w[(s + 2) % N]];
  const grenze = chips => EINSATZ.reduce((a, e) => (e * TEIL <= chips ? e : a), chips >= EINSATZ[0] ? EINSATZ[0] : 0),
    /* Einsatz passend zum Level, Maßstab ist der Preis der Wochen-Rangliste (Career.weekPay): ein Fünfundsiebzigstel davon.
       Level 1: 500, Level 11: 10.000, Level 25: 50.000, Level 50: 200.000. Die Quote bleibt gleich, denn jeder Gewinn ist ein Vielfaches davon */
    richt = lv => EINSATZ.reduce((a, e) => (e * 75 <= 54000 + 6000 * lv ** 2 ? e : a), EINSATZ[0]),
    // Womit man anfängt: der Einsatz des Levels, aber nie mehr als ein Zweihundertstel der Chips (150 Drehungen kosten damit an 19 von 20 Abenden weniger als die Hälfte)
    vorschlag = (chips, lv) => EINSATZ.reduce((a, e) => (e * 200 <= chips && e <= richt(lv) ? e : a), EINSATZ[0]),
    // Das nächste Level, auf dem der passende Einsatz steigt, sonst 0
    steigt = (lv, max = 50) => {
      for (let l = lv + 1; l <= max; l++) if (richt(l) > richt(lv)) return l;
      return 0;
    };
  const neu = () => ({ n: 0, ein: 0, aus: 0, treffer: 0, serien: 0, blatt: [], frei: null, best: null, arten: [0, 0, 0, 0, 0, 0, 0] });
  // Gespeichertes prüfen: Ein kaputter Stand darf den Automaten nicht sperren
  function stand(life) {
    const s = Object.assign(neu(), life.slot || {}),
      karte = x => Array.isArray(x) && Number.isInteger(x[0]) && x[0] >= 32 && x[0] < 52 && x[1] > 0;
    if (!Array.isArray(s.blatt) || s.blatt.length > 5 || !s.blatt.every(karte) || new Set(s.blatt.map(x => x[0])).size !== s.blatt.length)
      s.blatt = [];
    if (s.frei && !(s.frei.rest > 0 && s.frei.e > 0 && Array.isArray(s.frei.maske) && s.frei.maske.length === 5)) s.frei = null;
    if (!Array.isArray(s.arten) || s.arten.length !== 7) s.arten = neu().arten;
    return (life.slot = s);
  }
  // Gewinne eines Bildes: je Symbol höchstens einer, dafür alle Wege zusammen
  function gewinne(feld) {
    const l = [];
    for (let s = 0; s < 10; s++) {
      const orte = [];
      let wege = 1,
        n = 0;
      for (let r = 0; r < 5; r++) {
        const q = [0, 1, 2].filter(i => feld[r][i] === s || feld[r][i] === JOKER);
        if (!q.length) break;
        wege *= q.length;
        n++;
        q.forEach(i => orte.push([r, i]));
      }
      if (n >= 3) l.push({ s, n, wege, mal: (PLAN[s][n - 3] * 10 * wege) / 10, orte });
    }
    return l.sort((a, b) => b.mal - a.mal);
  }
  const runde = x => Math.round(x * 10) / 10;
  /* Eine Drehung. Alles ist sofort abgerechnet, die Anzeige spielt es nur nach.
     { e, war (Freispiel?), halt, feld, regen (Felder der gefallenen Joker, roh = Bild davor), gewinne, mal, chips, truhen, los (neue Freispiele), gold, maske, klebt, ende (Summe der Serie) } */
  function dreh(s, w, wunsch) {
    const war = !!s.frei; // kommt die fünfte Goldkarte zusammen mit drei Truhen, laufen erst die Freispiele
    if (!war && s.blatt.length >= 5) return null; // erst das Blatt spielen
    const e = war ? s.frei.e : wunsch;
    if (!war) {
      if (!EINSATZ.includes(e) || e > grenze(w.chips)) return null;
      w.chips -= e;
      s.n++;
      s.ein += e;
    }
    const satz = war ? FREIWALZEN : WALZEN,
      halt = satz.map(() => wuerfel(N)),
      feld = satz.map((x, r) => fenster(x, halt[r])),
      truhen = feld.reduce((a, f) => a + f.filter(x => x === TRUHE).length, 0),
      z = { e, war, halt, truhen: war ? 0 : truhen, los: 0, gold: null, ende: null };
    if (!war && P.rnd() < REGEN && !feld.slice(1, 4).some(f => f.includes(TRUHE))) {
      // Jokerregen: roh ist das Bild davor, die Anzeige lässt die Joker danach fallen
      const u = P.rnd(),
        k = u < TROPFEN[2] ? 2 : u < TROPFEN[2] + TROPFEN[3] ? 3 : 4;
      z.roh = feld.map(f => f.slice());
      z.regen = P.shuffle(MITTE.slice()).slice(0, k);
      z.regen.forEach(([r, q]) => (feld[r][q] = JOKER));
    }
    if (war) {
      z.klebt = s.frei.maske.slice();
      s.frei.maske = s.frei.maske.map((m, r) => feld[r].reduce((a, x, q) => (x === JOKER ? a | (1 << q) : a), m));
      z.maske = s.frei.maske.slice();
      s.frei.maske.forEach((m, r) => feld[r].forEach((x, q) => m & (1 << q) && (feld[r][q] = JOKER)));
    }
    z.feld = feld;
    z.gewinne = gewinne(feld);
    z.mal = runde(z.gewinne.reduce((a, x) => a + x.mal, 0));
    if (war) z.mal = runde(Math.min(z.mal, DECKEL - s.frei.mal));
    z.chips = Math.round(z.mal * e);
    w.chips += z.chips;
    s.aus += z.chips;
    if (war) {
      s.frei.mal = runde(s.frei.mal + z.mal);
      s.frei.summe += z.chips;
      s.frei.rest--;
      z.rest = s.frei.rest;
      z.summe = s.frei.summe;
      if (!s.frei.rest) {
        z.ende = { chips: s.frei.summe, mal: s.frei.mal };
        rekord(s, s.frei.mal, s.frei.summe);
        s.frei = null;
      }
    } else {
      if (z.chips) s.treffer++;
      rekord(s, z.mal, z.chips);
      if (truhen >= 3) {
        z.los = RUNDEN[truhen];
        s.frei = { rest: z.los, von: z.los, e, mal: 0, summe: 0, maske: START.slice() };
        s.serien++;
      }
      if (P.rnd() < GOLD) {
        const da = s.blatt.map(x => x[0]),
          rest = DECK.filter(c => !da.includes(c)),
          orte = [];
        feld.forEach((f, r) => f.forEach((x, q) => x < JOKER && orte.push([r, q])));
        const [r, q] = orte[wuerfel(orte.length)];
        z.gold = { karte: rest[wuerfel(rest.length)], r, q, platz: da.length };
        s.blatt.push([z.gold.karte, e]);
      }
    }
    return z;
  }
  function rekord(s, mal, chips) {
    if (mal > 0 && (!s.best || mal > s.best.mal)) s.best = { mal, chips };
  }
  /* ---------- Das goldene Blatt: 20 Karten, Zehn (32) bis Ass (51). Darum gibt es immer mindestens ein Paar ---------- */
  const DECK = Array.from({ length: 20 }, (_, i) => i + 32);
  function art(h) {
    const n = [0, 0, 0, 0, 0];
    let f = true;
    for (const c of h) {
      n[(c >> 2) - 8]++;
      if ((c & 3) !== (h[0] & 3)) f = false;
    }
    let a = 0,
      b = 0;
    for (const x of n) {
      if (x > a) {
        b = a;
        a = x;
      } else if (x > b) b = x;
    }
    return a === 4 ? 5 : a === 3 ? (b === 2 ? 4 : 2) : a === 2 ? (b === 2 ? 1 : 0) : f ? 6 : 3;
  }
  // Mittlerer Wert, wenn man die Karten der Maske behält und den Rest tauscht
  function wert(h, maske) {
    const hand = h.filter((_, i) => maske & (1 << i)),
      rest = DECK.filter(c => !h.includes(c)),
      fehlt = 5 - hand.length;
    let sum = 0,
      n = 0;
    (function zieh(ab, k) {
      if (!k) {
        sum += BLATT[art(hand)];
        n++;
        return;
      }
      for (let i = ab; i <= rest.length - k; i++) {
        hand.push(rest[i]);
        zieh(i + 1, k - 1);
        hand.pop();
      }
    })(0, fehlt);
    return sum / n;
  }
  function beste(h) {
    let m = 31,
      w = -1;
    for (let i = 31; i >= 0; i--) {
      const x = wert(h, i);
      if (x > w + 1e-9) {
        w = x;
        m = i;
      }
    }
    return { maske: m, wert: w };
  }
  // maske: Bit je Karte, die bleibt. 31 = nichts tauschen
  function tausch(s, w, maske) {
    if (s.blatt.length < 5) return null;
    const vor = s.blatt.map(x => x[0]),
      e = s.blatt.reduce((a, x) => a + x[1], 0) / 5, // mittlerer Einsatz: billig sammeln und teuer einlösen geht nicht
      rest = P.shuffle(DECK.filter(c => !vor.includes(c))),
      nach = vor.map((c, i) => (maske & (1 << i) ? c : rest.pop())),
      a = art(nach),
      gut = beste(vor),
      z = {
        vor,
        nach,
        maske,
        art: a,
        mal: BLATT[a],
        e,
        chips: Math.round(BLATT[a] * e),
        gut: gut.maske,
        gutWert: gut.wert,
        seinWert: wert(vor, maske)
      };
    w.chips += z.chips;
    s.aus += z.chips;
    s.arten[a]++;
    s.blatt = [];
    return z;
  }
  /* ---------- Doppelt oder nichts ----------
     Für Gewinne am Automaten und Chips aus Truhen. n liegt schon auf dem Konto. Eine Karte aus vollen 52, rot oder schwarz: genau 50 zu 50, ohne Vorteil für das Haus */
  const STUFEN = 5; // höchstens so oft hintereinander, also bis zum 32-Fachen
  function risiko(w, n, rot) {
    if (!(n > 0) || n > w.chips) return null;
    const karte = wuerfel(52),
      f = karte & 3,
      gut = (f === 1 || f === 2) === rot;
    w.chips += gut ? n : -n;
    return { karte, gut, n: gut ? 2 * n : 0 };
  }
  /* ---------- Exakte Quote ---------- */
  // maske: zusätzliche Joker je Walze, trocken: nur Bilder ohne Truhe auf den mittleren Walzen (dann darf es regnen)
  function grundspiel(satz = WALZEN, maske = [0, 0, 0, 0, 0], trocken = false) {
    let sum = 0;
    const F = satz.map((w, r) => w.map((_, i) => fenster(w, i)).filter(f => !(trocken && r > 0 && r < 4 && f.includes(TRUHE))));
    for (let s = 0; s < 10; s++) {
      const E = [],
        Z = [];
      F.forEach((l, r) => {
        let e = 0,
          z = 0;
        for (const f of l) {
          const c = f.filter((x, q) => maske[r] & (1 << q) || x === s || x === JOKER).length;
          e += c;
          if (!c) z++;
        }
        E.push(e / l.length);
        Z.push(z / l.length);
      });
      const a = E[0] * E[1] * E[2];
      sum += a * (Z[3] * PLAN[s][0] + E[3] * (Z[4] * PLAN[s][1] + E[4] * PLAN[s][2]));
    }
    return sum;
  }
  // Jokerregen: Chance je Drehung, mittlerer Gewinn und was er zur Quote dazugibt. Über alle Stellen gerechnet, an denen Joker landen können
  function regen() {
    const je = REGEN * WALZEN.slice(1, 4).reduce((a, w) => a * (w.filter((_, i) => !fenster(w, i).includes(TRUHE)).length / N), 1);
    let w = 0;
    for (const k in TROPFEN) {
      let sum = 0,
        n = 0;
      (function leg(ab, m, rest) {
        if (!rest) {
          sum += grundspiel(WALZEN, m, true);
          n++;
          return;
        }
        for (let i = ab; i <= 9 - rest; i++) {
          const x = m.slice();
          x[MITTE[i][0]] |= 1 << MITTE[i][1];
          leg(i + 1, x, rest - 1);
        }
      })(0, [0, 0, 0, 0, 0], +k);
      w += (TROPFEN[k] * sum) / n;
    }
    return { je, wert: w, dazu: je * (w - grundspiel(WALZEN, undefined, true)) };
  }
  // Mittlerer Gewinn einer Serie: Die klebenden Joker sind je Walze unabhängig, darum reicht die Verteilung je Walze (ohne DECKEL, der fast nie greift)
  function serie(runden) {
    let d = START.map(m => {
        const x = Array(8).fill(0);
        x[m] = 1;
        return x;
      }),
      sum = 0;
    for (let k = 0; k < runden; k++) {
      const nd = d.map(() => Array(8).fill(0)),
        E = d.map(() => Array(10).fill(0)),
        Z = d.map(() => Array(10).fill(0));
      d.forEach((x, r) =>
        x.forEach((p, m) => {
          if (!p) return;
          for (let i = 0; i < N; i++) {
            const f = fenster(FREIWALZEN[r], i),
              m2 = f.reduce((a, y, q) => (y === JOKER ? a | (1 << q) : a), m),
              pp = p / N;
            nd[r][m2] += pp;
            for (let s = 0; s < 10; s++) {
              const c = f.filter((y, q) => m2 & (1 << q) || y === s).length;
              E[r][s] += pp * c;
              if (!c) Z[r][s] += pp;
            }
          }
        })
      );
      for (let s = 0; s < 10; s++) {
        const a = E[0][s] * E[1][s] * E[2][s];
        sum += a * (Z[3][s] * PLAN[s][0] + E[3][s] * (Z[4][s] * PLAN[s][1] + E[4][s] * PLAN[s][2]));
      }
      d = nd;
    }
    return sum;
  }
  function truhenChance() {
    const d = [1, 0, 0, 0, 0, 0];
    for (const w of WALZEN) {
      let p = 0;
      for (let i = 0; i < N; i++) p += fenster(w, i).includes(TRUHE) ? 1 / N : 0;
      for (let k = 5; k >= 0; k--) d[k] = d[k] * (1 - p) + (k ? d[k - 1] * p : 0);
    }
    return d;
  }
  // Mittlerer Wert des Blatts bei bester Wahl und ohne Tauschen. Rechnet ein paar Sekunden, nur für Tests und Werkzeug
  function blattWert() {
    let gut = 0,
      ohne = 0,
      n = 0;
    const ende = [0, 0, 0, 0, 0, 0, 0],
      kenn = new Map(); // Farben umbenennen ändert nichts: spart den größten Teil der Arbeit
    (function zieh(ab, h) {
      if (h.length === 5) {
        const f = {},
          k = h.map(c => (c & ~3) | (f[c & 3] === undefined ? (f[c & 3] = Object.keys(f).length) : f[c & 3])).join();
        kenn.set(k, (kenn.get(k) || 0) + 1);
        return;
      }
      for (let i = ab; i < 20; i++) zieh(i + 1, h.concat(DECK[i]));
    })(0, []);
    for (const [k, x] of kenn) {
      const h = k.split(',').map(Number),
        b = beste(h);
      gut += x * b.wert;
      ohne += x * BLATT[art(h)];
      n += x;
      ende[art(h)] += x;
    }
    return { gut: gut / n, ohne: ohne / n, haende: n, arten: ende };
  }
  const QUOTE = /*QUOTE*/ {
    summe: 0.9302,
    grund: 0.5039,
    regen: 0.0987,
    serie: 0.1942,
    blatt: 0.1334,
    ohne: 0.8473,
    treffer: 0.288,
    regenalle: 54,
    regenwert: 5.9029,
    seriealle: 140,
    blattalle: 50,
    seriewert: 26.4118,
    blattwert: 6.6717
  }; /*ENDE*/
  const api = {
    N,
    WALZEN,
    FREIWALZEN,
    PLAN,
    RUNDEN,
    START,
    GOLD,
    DECKEL,
    BLATT,
    BLATTNAME,
    EINSATZ,
    TEIL,
    richt,
    steigt,
    ICH,
    JOKER,
    TRUHE,
    KARTEN,
    DECK,
    QUOTE,
    fenster,
    grenze,
    vorschlag,
    neu,
    stand,
    gewinne,
    dreh,
    art,
    wert,
    beste,
    tausch,
    STUFEN,
    risiko,
    grundspiel,
    regen,
    REGEN,
    TROPFEN,
    MITTE,
    serie,
    truhenChance,
    blattWert
  };
  if (node) module.exports = api;
  else root.Slot = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
