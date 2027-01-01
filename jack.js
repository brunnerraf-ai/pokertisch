/* Blackjack im Club. Reine Regeln, keine Anzeige (die ist in ui/20_jack.js). Nur Spielchips.
   Regeln wie an guten Tischen in Las Vegas: sechs Decks, Bank steht bei jeder 17, Blackjack zahlt 3 zu 2, Verdoppeln mit zwei Karten immer, auch nach dem Teilen,
   bis zu vier Hände je Box, geteilte Asse bekommen nur eine Karte. Zeigt die Bank Zehn oder Ass, schaut sie nach, bevor jemand zieht.
   Der Schuh ist echt: 312 Karten, einmal gemischt, nichts wird nachgeholt oder gebremst. Darum funktioniert auch Kartenzählen. Gespeichert werden nur die Startzahlen und die Stelle.
   Reihenfolge wie im Casino von rechts nach links: rechter Nachbar, du, linker Nachbar, Bank.
   Stand in life.jack: { schuh, r (laufende Runde), n Runden, ein, aus, bj, folge, best, zuege, gut, fehl, sch (dieser Schuh) }
   Runde r: { e, poker, h: [{ b Box, k Karten, e, z verdoppelt, t geteilt, fertig }], nb: [rechts, links] je { id, e, k }, d [offen, verdeckt, ...], an, ph: vers | zug | fertig, vers, erg } */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    Slot = node ? require('./slot.js') : root.Slot;
  const DECKS = 6,
    KARTEN = DECKS * 52,
    HAENDE = 3, // so viele Boxen darf man auf einmal spielen
    JEBOX = 4, // so viele Hände können durch Teilen aus einer Box werden
    PLATZ = 6; // mehr Hände passen nicht auf den Tisch
  const wert = c => (c >> 2 === 12 ? 11 : Math.min(10, (c >> 2) + 2)),
    wuerfel = n => Math.floor(P.rnd() * n);
  // Summe einer Hand, w = weich (ein Ass zählt gerade elf)
  function zahl(k) {
    let t = 0,
      a = 0;
    for (const c of k) {
      const v = wert(c);
      t += v;
      if (v === 11) a++;
    }
    while (t > 21 && a) {
      t -= 10;
      a--;
    }
    return { t, w: a > 0 };
  }
  const istBj = k => k.length === 2 && zahl(k).t === 21;

  /* ---------- Schuh ---------- */
  function zufall(a, b, c, d) {
    // sfc32: aus vier Startzahlen immer dieselbe Folge
    return () => {
      a |= 0;
      b |= 0;
      c |= 0;
      d |= 0;
      const t = (((a + b) | 0) + d) | 0;
      d = (d + 1) | 0;
      a = b ^ (b >>> 9);
      b = (c + (c << 3)) | 0;
      c = (c << 21) | (c >>> 11);
      c = (c + t) | 0;
      return (t >>> 0) / 4294967296;
    };
  }
  let fertig = { k: '', l: null };
  function karten(schuh) {
    if (schuh.l) return schuh.l; // feste Reihenfolge, nur für Tests
    const key = schuh.s.join();
    if (fertig.k !== key) {
      const r = zufall(...schuh.s),
        l = Array.from({ length: KARTEN }, (_, i) => i % 52);
      for (let i = 0; i < 20; i++) r();
      for (let i = KARTEN - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [l[i], l[j]] = [l[j], l[i]];
      }
      fertig = { k: key, l };
    }
    return fertig.l;
  }
  // Die Schnittkarte steckt bei etwa drei Vierteln. Kommt sie, wird nach der Runde gemischt
  const neuerSchuh = () => ({ s: [0, 0, 0, 0].map(() => wuerfel(4294967296)), pos: 0, schnitt: 222 + wuerfel(25), runden: 0 });
  const nimm = s => karten(s.schuh)[s.schuh.pos++ % KARTEN]; // der Rest nach der Schnittkarte reicht immer, % nur zur Sicherheit

  const neuSch = () => ({ n: 0, gew: 0, netto: 0, z: 0, g: 0 });
  const neu = () => ({ schuh: null, r: null, n: 0, ein: 0, aus: 0, bj: 0, folge: 0, best: 0, zuege: 0, gut: 0, fehl: 0, sch: neuSch() });
  const istKarte = c => Number.isInteger(c) && c >= 0 && c < 52,
    gueltig = r =>
      r
      && ['vers', 'zug', 'fertig'].includes(r.ph)
      && Array.isArray(r.h)
      && r.h.length
      && r.h.every(h => h && h.e > 0 && Array.isArray(h.k) && h.k.length && h.k.every(istKarte))
      && Array.isArray(r.d)
      && r.d.length > 1
      && r.d.every(istKarte)
      && Array.isArray(r.nb)
      && r.nb.every(x => x && Array.isArray(x.k) && x.k.every(istKarte))
      && (r.ph !== 'zug' || !!r.h[r.an]);
  // Gespeichertes prüfen: Ein kaputter Stand darf den Tisch nicht sperren
  function stand(life) {
    const s = Object.assign(neu(), life.jack || {}),
      q = s.schuh;
    if (!q || !Array.isArray(q.s) || q.s.length !== 4 || !(q.pos >= 0 && q.pos <= KARTEN) || !(q.schnitt > 0 && q.schnitt < KARTEN - 50))
      s.schuh = s.r = null;
    if (!gueltig(s.r)) s.r = null;
    if (!s.sch || !(s.sch.n >= 0)) s.sch = neuSch();
    return (life.jack = s);
  }
  const hoechst = chips => Slot.grenze(chips);

  /* ---------- Pokerwette (im Casino „21+3“): deine zwei Karten und die offene der Bank ---------- */
  const WETTE = { 5: 100, 4: 40, 3: 30, 2: 10, 1: 5 },
    WETTNAME = ['', 'Flush', 'Straße', 'Drilling', 'Straight Flush', 'Drilling in einer Farbe'];
  function wette(a, b, c) {
    const r = [a >> 2, b >> 2, c >> 2].sort((x, y) => x - y),
      f = (a & 3) === (b & 3) && (b & 3) === (c & 3),
      drei = r[0] === r[2],
      reihe = (r[0] + 1 === r[1] && r[1] + 1 === r[2]) || (r[0] === 0 && r[1] === 1 && r[2] === 12);
    return drei ? (f ? 5 : 3) : reihe ? (f ? 4 : 2) : f ? 1 : 0;
  }

  /* ---------- Die beste Entscheidung ----------
     Mittlerer Gewinn je Einsatz für jeden Zug, nachdem die Bank nachgeschaut hat. Gerechnet mit den Anteilen in sechs Decks ohne die offene Karte.
     Das ergibt genau die bekannte Basisstrategie (tests/test_jack.js vergleicht jede Zelle) */
  const TAFEL = {};
  function tafel(up) {
    if (TAFEL[up]) return TAFEL[up];
    const p = Array(12).fill(0);
    for (let v = 2; v <= 11; v++) p[v] = (v === 10 ? 16 : 4) * DECKS;
    p[up]--;
    for (let v = 2; v <= 11; v++) p[v] /= KARTEN - 1;
    const dazu = (t, w, v) => {
      let n = t + v,
        weich = w || v === 11;
      if (w && v === 11) n -= 10;
      if (n > 21 && weich) {
        n -= 10;
        weich = false;
      }
      return [n, weich];
    };
    const ende = Array(23).fill(0); // 17 bis 21, 22 = überkauft
    (function zieh(t, w, q, erste) {
      if (t > 21) return void (ende[22] += q);
      if (t >= 17) return void (ende[t] += q);
      const sperr = erste ? (up === 10 ? 11 : up === 11 ? 10 : 0) : 0,
        rest = sperr ? 1 - p[sperr] : 1;
      for (let v = 2; v <= 11; v++) if (v !== sperr) zieh(...dazu(t, w, v), (q * p[v]) / rest, false);
    })(up, up === 11, 1, true);
    const halten = t => {
      if (t > 21) return -1;
      let x = ende[22];
      for (let d = 17; d <= 21; d++) x += d < t ? ende[d] : d > t ? -ende[d] : 0;
      return x;
    };
    const merk = {},
      karte = (t, w) => {
        const key = t + (w ? 'w' : '');
        if (merk[key] !== undefined) return merk[key];
        let x = 0;
        for (let v = 2; v <= 11; v++) {
          const [n, q] = dazu(t, w, v);
          x += p[v] * (n > 21 ? -1 : n === 21 ? halten(21) : Math.max(halten(n), karte(n, q)));
        }
        return (merk[key] = x);
      },
      doppelt = (t, w) => {
        let x = 0;
        for (let v = 2; v <= 11; v++) x += 2 * p[v] * halten(dazu(t, w, v)[0]);
        return x;
      },
      teilen = v => {
        let x = 0;
        for (let q = 2; q <= 11; q++) {
          const [t, w] = dazu(v, v === 11, q);
          x += 2 * p[q] * (v === 11 ? halten(t) : Math.max(halten(t), karte(t, w), doppelt(t, w)));
        }
        return x;
      };
    return (TAFEL[up] = { p, ende, halten, karte, doppelt, teilen });
  }
  // darf: { doppelt, teilen }. Antwort: { zug, w: { halten, karte, … }, zuviel: Chance, sich mit einer Karte zu überkaufen }
  function rat(k, up, darf = {}) {
    const T = tafel(wert(up)),
      { t, w } = zahl(k),
      x = { halten: T.halten(t), karte: T.karte(t, w) };
    if (darf.doppelt) x.doppelt = T.doppelt(t, w);
    // Der einzige Fall, der kippt, wenn man auch die eigenen zwei Karten herausrechnet: Ass und Zwei gegen die Fünf
    if (darf.doppelt && w && t === 13 && wert(up) === 5) x.doppelt += 0.005;
    if (darf.teilen) x.teilen = T.teilen(wert(k[0]));
    let zug = 'halten';
    for (const z in x) if (x[z] > x[zug] + 1e-12) zug = z;
    let zuviel = 0;
    if (!w) for (let v = 2; v <= 10; v++) if (t + v > 21) zuviel += T.p[v];
    return { zug, w: x, zuviel };
  }

  /* ---------- Kartenzählen (Hi-Lo) ----------
     Zwei bis Sechs zählen +1, Zehn bis Ass −1. Nur was man sieht: ohne die verdeckte Karte der Bank und ohne verdeckt verdoppelte Karten */
  const hilo = c => (v => (v <= 6 ? 1 : v >= 10 ? -1 : 0))(wert(c));
  function zaehler(s, offen = true) {
    if (!s.schuh) return { lauf: 0, je: 0, rest: KARTEN };
    let n = 0;
    const l = karten(s.schuh),
      r = s.r;
    for (let i = 0; i < s.schuh.pos; i++) n += hilo(l[i]);
    if (r && offen && r.ph !== 'fertig') {
      n -= hilo(r.d[1]);
      for (const h of r.h) if (h.z) n -= hilo(h.k[2]);
    }
    const rest = KARTEN - s.schuh.pos;
    return { lauf: n, je: n / (rest / 52), rest };
  }

  /* ---------- Nachbarn ----------
     Sie ziehen echte Karten aus demselben Schuh. Je schwächer die Figur, desto öfter daneben */
  const FEHLER = [0, 0.3, 0.2, 0.1, 0.04, 0];
  function nachbarZug(b, k, up) {
    const { t, w } = zahl(k);
    if (t >= 21) return 'halten';
    if (b.art === 'angst' && !w && t >= 12) return 'halten'; // überkauft sich nie
    if (b.art === 'wild' && !w && t < 17 + (b.wild || 0)) return 'karte';
    const gut = rat(k, up).zug;
    if (P.rnd() < (FEHLER[b.lv] || 0)) return w || t >= 18 || t <= 11 ? gut : gut === 'karte' ? 'halten' : 'karte';
    return gut;
  }
  function nachbar(s, i) {
    const r = s.r,
      b = r.nb[i];
    if (!b || istBj(b.k)) return;
    while (b.k.length < 9 && nachbarZug(b, b.k, r.d[0]) === 'karte') {
      b.k.push(nimm(s));
      r.letzt = b.id;
      if (zahl(b.k).t > 21) break;
    }
  }

  /* ---------- Ablauf ---------- */
  // o: { e Einsatz je Hand, n Hände, poker Pokerwette je Hand, nb: [{ id, lv, art, e }] }. Antwort: null oder { neu: frisch gemischt, wette: [Art je Box] }
  function geben(s, w, o) {
    if (s.r && s.r.ph !== 'fertig') return null;
    const { e, n = 1, poker = 0 } = o,
      kosten = n * (e + poker);
    if (
      !(Number.isInteger(e) && e >= 100 && e <= hoechst(w.chips))
      || !(n >= 1 && n <= HAENDE)
      || !(Number.isInteger(poker) && poker >= 0 && poker <= e)
    )
      return null;
    if (kosten > w.chips) return null;
    const z = { neu: false, wette: [] };
    if (!s.schuh || s.schuh.pos >= s.schuh.schnitt) {
      z.alt = s.sch.n ? s.sch : null; // Bilanz des letzten Schuhs
      s.sch = neuSch();
      s.schuh = neuerSchuh();
      z.neu = true;
    }
    s.schuh.runden++;
    w.chips -= kosten;
    s.ein += kosten;
    s.n++;
    const r = (s.r = {
        e,
        poker,
        h: Array.from({ length: n }, (_, b) => ({ b, k: [], e, z: 0, t: 0 })),
        nb: (o.nb || []).slice(0, 2).map(x => ({ id: x.id, lv: x.lv, art: x.art, wild: x.wild, e: x.e, k: [] })),
        d: [],
        an: -1,
        ph: 'zug',
        vers: 0,
        zug: [0, 0],
        gez: kosten,
        aus: 0,
        letzt: ''
      }),
      reihe = [r.nb[0], ...r.h, r.nb[1]].filter(Boolean);
    for (let i = 0; i < 2; i++) {
      reihe.forEach(x => x.k.push(nimm(s)));
      r.d.push(nimm(s));
    }
    r.ab = s.schuh.pos;
    if (poker) {
      r.wette = r.h.map(h => wette(h.k[0], h.k[1], r.d[0]));
      for (const a of r.wette) if (a) zahle(s, w, poker * (WETTE[a] + 1));
    }
    if (wert(r.d[0]) === 11) r.ph = 'vers';
    else if (istBj(r.d)) schluss(s, w);
    else {
      nachbar(s, 0);
      naechste(s, w);
    }
    return z;
  }
  function zahle(s, w, n) {
    w.chips += n;
    s.aus += n;
    s.r.aus += n;
  }
  // Ass bei der Bank: halber Einsatz darauf, dass sie Blackjack hat. Zahlt 2 zu 1
  const versPreis = r => r.h.reduce((a, h) => a + h.e / 2, 0);
  function versichern(s, w, ja) {
    const r = s.r;
    if (!r || r.ph !== 'vers') return null;
    if (ja) {
      const n = versPreis(r);
      if (n > w.chips) return null;
      w.chips -= n;
      s.ein += n;
      r.gez += n;
      r.vers = n;
    }
    r.ph = 'zug';
    const bj = istBj(r.d);
    if (bj) {
      if (r.vers) zahle(s, w, r.vers * 3);
      schluss(s, w);
    } else {
      nachbar(s, 0);
      naechste(s, w);
    }
    return { bj };
  }
  const offenH = h => !h.fertig && !h.z && zahl(h.k).t < 21;
  function naechste(s, w) {
    const r = s.r;
    for (let i = Math.max(0, r.an); i < r.h.length; i++)
      if (offenH(r.h[i])) {
        r.an = i;
        return;
      }
    r.an = -1;
    nachbar(s, 1);
    schluss(s, w);
  }
  function darf(s, w, i = s.r ? s.r.an : -1) {
    const r = s.r,
      h = r && r.ph === 'zug' && r.h[i];
    if (!h || !offenH(h)) return {};
    const zwei = h.k.length === 2,
      geld = w.chips >= h.e;
    return {
      karte: true,
      halten: true,
      doppelt: zwei && geld,
      teilen: zwei && geld && wert(h.k[0]) === wert(h.k[1]) && r.h.length < PLATZ && r.h.filter(x => x.b === h.b).length < JEBOX,
      arm: zwei && !geld
    };
  }
  // was: karte, halten, doppelt, teilen. Mit tipp zählt der Zug nicht für die eigene Trefferquote. Antwort: null oder { rat, gut, fehl }
  function zug(s, w, was, tipp) {
    const r = s.r,
      d = darf(s, w);
    if (!d[was]) return null;
    const h = r.h[r.an],
      x = rat(h.k, r.d[0], d),
      fehl = x.w[x.zug] - x.w[was],
      gut = fehl < 0.005;
    if (!tipp) {
      s.zuege++;
      s.sch.z++;
      r.zug[0]++;
      if (gut) {
        s.gut++;
        s.sch.g++;
        r.zug[1]++;
      } else s.fehl += fehl;
    }
    if (!gut) {
      if (!r.pat || fehl > r.pat.fehl)
        r.pat = { was, zug: x.zug, t: zahl(h.k).t, w: zahl(h.k).w, paar: was === 'teilen' || x.zug === 'teilen' ? 1 : 0, fehl };
    }
    if (was === 'halten') h.fertig = 1;
    else if (was === 'karte') {
      h.k.push(nimm(s));
      r.letzt = 'ich';
    } else if (was === 'doppelt') {
      w.chips -= h.e;
      s.ein += h.e;
      r.gez += h.e;
      h.e *= 2;
      h.z = 1;
      h.k.push(nimm(s));
      r.letzt = 'ich';
    } else {
      w.chips -= h.e;
      s.ein += h.e;
      r.gez += h.e;
      const neu = { b: h.b, k: [h.k.pop()], e: h.e, z: 0, t: 1 },
        ass = wert(h.k[0]) === 11;
      h.t = 1;
      r.h.splice(r.an + 1, 0, neu);
      h.k.push(nimm(s));
      neu.k.push(nimm(s));
      if (ass) h.fertig = neu.fertig = 1;
      r.letzt = 'ich';
    }
    naechste(s, w);
    return { rat: x, gut, fehl };
  }
  // Was würde die Bank aus diesen Karten machen?
  function bankZieht(k, l, pos) {
    const d = k.slice();
    while (zahl(d).t < 17) d.push(l[pos++]);
    return d;
  }
  /* Bank spielt zu Ende, alles wird abgerechnet.
     held: Wer hat mit der letzten gezogenen Karte das Blatt der Bank gedreht? Nachgerechnet, nicht erfunden: dieselben Karten ohne diesen Zug */
  function schluss(s, w) {
    const r = s.r,
      bj = istBj(r.d),
      lebt = k => !istBj(k) && zahl(k).t <= 21;
    r.ph = 'fertig';
    r.an = -1;
    if (!bj && (r.h.some(h => h.z || h.t || lebt(h.k)) || r.nb.some(b => lebt(b.k)))) {
      const l = karten(s.schuh),
        vor = r.d.slice(),
        pos = s.schuh.pos;
      r.d = bankZieht(vor, l, pos);
      s.schuh.pos += r.d.length - 2;
      if (r.letzt && pos > r.ab && r.d.length > 2) {
        const sonst = zahl(bankZieht(vor, l, pos - 1)).t,
          ist = zahl(r.d).t,
          gut = ist > 21;
        // dir: Hätte das auch dein Ergebnis geändert?
        if (gut !== sonst > 21) r.held = { wer: r.letzt, gut, dir: r.h.some(h => lebt(h.k) && zahl(h.k).t <= (gut ? sonst : ist)) };
      }
    }
    const t = zahl(r.d).t;
    for (const h of r.h) {
      const m = zahl(h.k).t,
        meinBj = !h.t && istBj(h.k);
      h.erg = m > 21 ? 'zuviel' : meinBj && !bj ? 'bj' : bj ? (meinBj ? 'gleich' : 'weg') : t > 21 || m > t ? 'gut' : m === t ? 'gleich' : 'weg';
      h.aus = h.erg === 'bj' ? h.e * 2.5 : h.erg === 'gut' ? h.e * 2 : h.erg === 'gleich' ? h.e : 0;
      if (h.erg === 'bj') s.bj++;
      if (h.aus) zahle(s, w, h.aus);
    }
    for (const b of r.nb) {
      const m = zahl(b.k).t,
        ihrBj = istBj(b.k);
      b.erg = m > 21 ? 'zuviel' : ihrBj && !bj ? 'bj' : bj ? (ihrBj ? 'gleich' : 'weg') : t > 21 || m > t ? 'gut' : m === t ? 'gleich' : 'weg';
    }
    const netto = (r.netto = r.aus - r.gez);
    if (netto > 0) s.folge++;
    else if (netto < 0) s.folge = 0;
    s.best = Math.max(s.best, s.folge);
    s.sch.n++;
    s.sch.netto += netto;
    if (netto > 0) s.sch.gew++;
  }

  // Haus und Ausgänge: werkzeug/jack_quote.js (150 Millionen Hände mit Basisstrategie, Fehler ± 0,01), der Rest exakt gerechnet. In Prozent, bj = 1 von
  const QUOTE = { haus: 0.44, poker: 4.62, gew: 43, verl: 48, gleich: 9, bj: 21, bank: 28 };
  const api = {
    DECKS,
    KARTEN,
    HAENDE,
    WETTE,
    WETTNAME,
    QUOTE,
    wert,
    zahl,
    istBj,
    karten,
    neuerSchuh,
    neu,
    stand,
    hoechst,
    wette,
    tafel,
    rat,
    zaehler,
    nachbarZug,
    geben,
    versPreis,
    versichern,
    darf,
    zug
  };
  if (node) module.exports = api;
  else root.Jack = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
