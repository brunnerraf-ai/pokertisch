/* Alle Töne entstehen im Browser, ohne Dateien. Ein Regler (0 bis 100) steuert die Gesamtlautstärke. */
(function (root) {
  'use strict';
  let AC = null,
    BUS = null,
    WET = null,
    level = 70,
    AMP = 1,
    RATE = 1;
  /* Verstärkung je Ton, damit ihn auch kleine Handy-Lautsprecher über der Musik hörbar machen. Gemessen mit sicht/handyton.py, Ziel dort: mindestens -33 */
  const LOUD = {
    hauen: 1.9,
    krug: 2.0,
    chip: 1,
    heart: 1.2,
    card: 1.7,
    deal: 1.35,
    tick: 2,
    tap: 2.1,
    lose: 2,
    rise: 1.7,
    Fold: 1.4,
    Check: 1.3,
    crate: 2,
    allin: 1.2,
    turn: 1.15,
    d_tick: 2.6,
    d_blitz: 1.5,
    s_stopp: 1.8,
    s_rast: 4.5,
    s_griff: 7,
    s_zaehl: 7,
    s_zug: 1.6,
    s_feder: 1.3,
    s_herz: 1.5,
    s_lauf: 1.5,
    s_leg: 1.7,
    s_zurueck: 1.5,
    s_kleben: 1.5,
    s_spann: 1.1,
    j_zieh: 5,
    j_fleder: 2,
    j_blick: 1.5,
    j_dunkel: 1.5,
    j_zuviel: 1.5,
    j_weg: 1.35,
    fx_cards: 1.9,
    fx_confetti: 1.5,
    fx_firework: 1.5,
    fx_dragon: 1.25,
    fx_ufo: 1.2,
    fx_train: 2,
    fx_phoenix: 1.3,
    fx_kraken: 1.2,
    fx_eggs: 1.2,
    n_koffer: 1.4,
    n_beute: 1.4,
    n_karte: 1.4,
    n_kessel: 1.4,
    n_legion: 1.3,
    n_spiegel: 1.4,
    n_tod: 1.3,
    n_leben: 1.2,
    n_frei: 1.3
  };
  const loud = v => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.7) * 1.15; // gleichmäßig empfundene Stufen
  function build(ctx) {
    AC = ctx;
    BUS = AC.createGain();
    BUS.gain.value = loud(level);
    const c = AC.createDynamicsCompressor();
    c.threshold.value = -16;
    c.ratio.value = 6;
    c.attack.value = 0.004;
    c.release.value = 0.22;
    const soft = AC.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 10500;
    soft.Q.value = 0.5;
    c.connect(soft).connect(BUS);
    BUS.input = c;
    /* Letzte Stufe gegen Verzerren: Begrenzer ab -3 dB (lässt leise Töne unverändert, trim hebt die eingebaute Anhebung auf), dahinter eine weiche Kante für kurze Spitzen. Prüfen: sicht/spitzen.py */
    const lim = AC.createDynamicsCompressor();
    lim.threshold.value = -3;
    lim.knee.value = 0;
    lim.ratio.value = 20;
    lim.attack.value = 0.001;
    lim.release.value = 0.12;
    const trim = AC.createGain(),
      edge = AC.createWaveShaper(),
      Z = 4097,
      curve = new Float32Array(Z);
    trim.gain.value = Math.pow(10, (-0.6 * 2.85) / 20) / 4;
    for (let i = 0; i < Z; i++) {
      const x = ((i / (Z - 1)) * 2 - 1) * 4,
        y = Math.abs(x);
      curve[i] = Math.sign(x) * (y < 0.75 ? y : 0.75 + 0.17 * Math.tanh((y - 0.75) / 0.17));
    }
    edge.curve = curve; // bis 0,75 unverändert, höchstens 0,92
    BUS.connect(lim).connect(trim).connect(edge).connect(AC.destination);
    const n = Math.floor(AC.sampleRate * 1.5),
      b = AC.createBuffer(2, n, AC.sampleRate);
    for (let k = 0; k < 2; k++) {
      const a = b.getChannelData(k);
      for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2);
    }
    WET = AC.createConvolver();
    WET.buffer = b;
    const g = AC.createGain();
    g.gain.value = 0.26;
    WET.connect(g).connect(c); // Raumklang
  }
  function wake() {
    if (!AC)
      try {
        build(new (window.AudioContext || window.webkitAudioContext)());
        AC.addEventListener('statechange', () => flush());
      } catch (e) {}
    if (AC && AC.state !== 'running') AC.resume().then(flush, () => {});
  }
  if (root.document) {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && AC) wake();
    });
    root.addEventListener('pageshow', () => {
      if (AC) wake();
    });
    root.addEventListener('focus', () => {
      if (AC) wake();
    });
  }
  let LANE = null; // eigene Spur für lange Klänge, die man abbrechen kann (Boss-Auftritt)
  const out = (g, wet) => {
    if (LANE) return g.connect(wet ? LANE.wet : LANE.dry);
    g.connect(BUS.input);
    if (wet) g.connect(WET);
  };
  let long = null;
  const lane = () => {
    const dry = AC.createGain(),
      wet = AC.createGain();
    wet.connect(dry);
    wet.connect(WET);
    dry.connect(BUS.input);
    return { dry, wet };
  };
  function cut() {
    if (!long || !AC) return;
    for (const g of [long.dry.gain, long.wet.gain]) {
      g.cancelScheduledValues(AC.currentTime);
      g.setValueAtTime(1, AC.currentTime);
      g.linearRampToValueAtTime(0, AC.currentTime + 0.16);
    }
    long = null;
  }
  // Grundton: o = {to: Zielton, a: Anschwellen, cut: [Filter von, bis], wet: Hall, hold: Halten}
  function osc(type, f, t, d, v, o = {}) {
    t /= RATE;
    d /= RATE;
    v *= AMP;
    const x = AC.createOscillator(),
      g = AC.createGain(),
      s = AC.currentTime + t,
      a = Math.min((o.a || 0.004) / RATE, d * 0.97);
    x.type = type;
    x.frequency.setValueAtTime(f, s);
    if (o.to) x.frequency.exponentialRampToValueAtTime(o.to, s + d);
    if (o.det) x.detune.value = o.det;
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(v, s + a);
    if (o.hold) g.gain.setValueAtTime(v, s + Math.max(a, d * o.hold));
    g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    if (o.cut) {
      const q = AC.createBiquadFilter();
      q.type = 'lowpass';
      q.Q.value = 1.2;
      q.frequency.setValueAtTime(o.cut[0], s);
      q.frequency.linearRampToValueAtTime(o.cut[1], s + Math.min(0.09, d / 2));
      q.frequency.linearRampToValueAtTime(o.cut[0] * 1.4, s + d);
      x.connect(q).connect(g);
    } else x.connect(g);
    out(g, o.wet);
    x.start(s);
    x.stop(s + d + 0.02);
  }
  let hush = null;
  function noise(t, d, v, type, f, o = {}) {
    if (!hush || hush.sampleRate !== AC.sampleRate) {
      const n = AC.sampleRate * 2;
      hush = AC.createBuffer(1, n, AC.sampleRate);
      const a = hush.getChannelData(0);
      for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1;
    }
    t /= RATE;
    d /= RATE;
    v *= AMP;
    const x = AC.createBufferSource(),
      q = AC.createBiquadFilter(),
      g = AC.createGain(),
      s = AC.currentTime + t;
    x.buffer = hush;
    x.loop = true;
    q.type = type;
    q.Q.value = o.q || 0.8;
    q.frequency.setValueAtTime(f, s);
    if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, s + d);
    g.gain.setValueAtTime(0.0001, s);
    g.gain.exponentialRampToValueAtTime(v, s + Math.min((o.a || 0.003) / RATE, d * 0.97));
    g.gain.exponentialRampToValueAtTime(0.0001, s + d);
    x.connect(q).connect(g);
    out(g, o.wet);
    x.start(s, Math.random());
    x.stop(s + d + 0.02);
  }
  const R = Math.random;
  // Klangfarben: weich und warm, keine Rechteck- oder rohen Sägezahntöne, kaum etwas über 6 kHz
  const mallet = (f, t, v = 0.2, d = 0.7) => {
    osc('sine', f, t, d, v, { a: 0.006, wet: 1 });
    osc('sine', f * 2, t, d * 0.5, v * 0.22, { a: 0.005 });
    osc('sine', f * 3.93, t, d * 0.13, v * 0.16, { a: 0.003 });
  }; // Marimba
  const pad = (l, t, d, v = 0.05) =>
    l.forEach((f, i) => {
      for (const det of [-5, 5]) osc('triangle', f, t, d, v, { det: det + i, a: Math.min(0.22, d * 0.3), hold: 0.6, cut: [380, 1150], wet: 1 });
    }); // warmer Teppich
  const clack = (t, v = 0.3) => {
    const r = 0.9 + R() * 0.22;
    noise(t, 0.022, v * 1.5, 'bandpass', 2100 * r, { q: 2.2 });
    osc('sine', 1650 * r, t, 0.035, v * 0.32, { a: 0.002 });
    osc('sine', 2540 * r, t, 0.026, v * 0.2, { a: 0.002 });
    osc('sine', 3700 * r, t, 0.016, v * 0.09, { a: 0.002 });
  }; // Tonchips
  const glint = (t, v) => {
    const f = 4300 + R() * 3300;
    osc('sine', f, t, 0.05 + R() * 0.05, v, { a: 0.002 });
    osc('sine', f * 1.19, t, 0.04, v * 0.5, { a: 0.002 });
  }; // heller Schimmer der Chips
  const wood = (f, t, v) => {
    osc('sine', f, t, 0.06, v, { a: 0.002 });
    osc('sine', f * 3, t, 0.035, v * 0.3, { a: 0.002 });
    osc('sine', f * 5, t, 0.02, v * 0.14, { a: 0.002 });
  }; // Holzticken
  const bloom = (l, t, step, v) =>
    l.forEach((f, i) => {
      osc('sine', f, t + i * step, 1.15 - i * 0.1, v, { a: 0.03, hold: 0.25, wet: 1 });
      osc('triangle', f / 2, t + i * step, 0.9, v * 0.35, { a: 0.04, cut: [300, 800] });
      osc('sine', f * 2.01, t + i * step, 0.4, v * 0.12, { a: 0.02 });
    }); // weicher, aufblühender Akkord
  const spill = (a, b, n, v) => {
    for (let i = 0; i < n; i++) {
      const t = a + (b - a) * Math.pow(i / n, 0.85) + R() * 0.035,
        q = 0.45 + R() * 0.55;
      clack(t, v * q);
      glint(t + 0.004, v * q * 0.34);
      glint(t + 0.03 + R() * 0.05, v * q * 0.2);
    }
  }; // Chips fallen auf den Stapel
  const thud = (t, v = 0.5, f = 92) => {
    osc('triangle', f * 4.5, t, 0.13, v * 0.2, { to: 170, a: 0.004 });
    osc('sine', f, t, 0.42, v, { to: 44, a: 0.006 });
    noise(t, 0.09, v * 0.35, 'lowpass', 260, { a: 0.004 });
  };
  const swish = (t, d, v, f, to) => noise(t, d, v, 'bandpass', f, { to, a: d * 0.35, q: 0.7 });
  const hands = (a, b, n, v) => {
    for (let i = 0; i < n; i++) {
      const q = i / n;
      noise(
        a + (b - a) * q + R() * 0.05,
        0.05 + R() * 0.03,
        v * Math.sin(Math.min(1, q * 1.4 + 0.22) * 3.1) * (0.5 + R() * 0.5) + 0.001,
        'bandpass',
        850 + R() * 850,
        { q: 1.2, a: 0.004 }
      );
    }
  }; // ferner Applaus
  /* Klopfen auf den Holztisch: Schwingungen einer dicken Platte [Hz, Stärke, Abklingzeit in ms], angestoßen von zwei, drei Knöcheln kurz nacheinander.
     Tonlage, Ausklang und Abstand sind an Messwerte echter Klopfaufnahmen angelehnt. Einmal gerechnet, danach nur noch abgespielt */
  const PLATE = [
    [96, 0.3, 20],
    [148, 0.62, 19],
    [217, 0.95, 19],
    [288, 1, 18],
    [371, 0.92, 17],
    [463, 0.86, 15],
    [588, 0.8, 13],
    [742, 0.7, 11],
    [905, 0.68, 9],
    [1130, 0.62, 7.5],
    [1420, 0.5, 6],
    [1790, 0.3, 5],
    [2300, 0.13, 4]
  ];
  let motiv = 0,
    akkord = -1;
  let KNOCKS = null;
  function knocks() {
    if (KNOCKS && KNOCKS.rate === AC.sampleRate) return KNOCKS;
    const sr = AC.sampleRate,
      n = Math.floor(sr * 0.42);
    KNOCKS = [];
    KNOCKS.rate = sr;
    for (let k = 0; k < 4; k++) {
      const dry = new Float32Array(n),
        tips = [
          [0, 1],
          [0.0016 + R() * 0.0012, 0.55],
          [0.0042 + R() * 0.002, 0.28]
        ],
        modes = PLATE.map(([f, a, d]) => [f * (0.985 + R() * 0.03), a * (0.8 + R() * 0.4), d / 1000]);
      for (const [at, v] of tips) {
        const o = Math.floor(at * sr);
        let lp = 0,
          l2 = 0;
        const ph = modes.map(() => R() * 0.9);
        for (let i = 0; i < n - o; i++) {
          const t = i / sr,
            rise = 1 - Math.exp(-t / 0.00045);
          let y = 0;
          if (t < 0.16)
            for (let m = 0; m < modes.length; m++) {
              const q = modes[m];
              y += q[1] * Math.exp(-t / q[2]) * Math.sin(6.2832 * q[0] * t + ph[m]);
            }
          if (t < 0.04) {
            lp += 0.3 * (R() * 2 - 1 - lp);
            l2 += 0.3 * (lp - l2);
            y += l2 * 3.2 * Math.exp(-t / 0.0035);
          }
          dry[i + o] += y * rise * v;
        }
      }
      const b = AC.createBuffer(1, n, sr),
        a = b.getChannelData(0);
      let top = 0,
        w = 0,
        h = 0,
        h2 = 0; // dazu ein paar frühe Rückwürfe und ein leiser Nachhall vom Raum
      for (let i = 0; i < n; i++) {
        let e = 0;
        for (const [d, g] of [
          [0.0113, 0.16],
          [0.0191, 0.11],
          [0.0307, 0.08],
          [0.0473, 0.05]
        ]) {
          const j = i - Math.floor(d * sr);
          if (j >= 0) e += dry[j] * g;
        }
        w += 0.22 * (e - w);
        const t = i / sr;
        h += 0.07 * (R() * 2 - 1 - h);
        h2 += 0.07 * (h - h2);
        a[i] = (dry[i] + w + (t > 0.006 ? h2 * 2.6 * Math.exp(-t / 0.065) : 0)) * Math.min(1, (n - i) / (sr * 0.03));
        top = Math.max(top, Math.abs(a[i]));
      }
      for (let i = 0; i < n; i++) a[i] /= top;
      KNOCKS.push(b);
    }
    return KNOCKS;
  }
  const knock = (t, v, pitch = 1) => {
    const l = knocks(),
      x = AC.createBufferSource(),
      g = AC.createGain();
    x.buffer = l[Math.floor(R() * l.length)];
    x.playbackRate.value = pitch * (0.98 + R() * 0.04);
    g.gain.value = v * AMP;
    x.connect(g);
    out(g);
    x.start(AC.currentTime + t / RATE);
  };
  const run = (l, t, step, v, d) => l.forEach((f, i) => mallet(f, t + i * step, v, d));
  const dunkel = () => {
      noise(0.02, 0.03, 0.4, 'bandpass', 1500, { q: 1.5 });
      thud(0.03, 0.5, 88);
      osc('triangle', 240, 0.05, 0.6, 0.12, { to: 46, a: 0.01, cut: [500, 300] });
      noise(0.2, 0.02, 0.16, 'bandpass', 2600);
      noise(0.34, 0.02, 0.12, 'bandpass', 2300);
    },
    wumm = t => {
      for (let i = 0; i < 5; i++) thud(t + i * 0.055, 0.2, 96);
      thud(t + 0.3, 0.7, 74);
    }; // Licht aus, Name schlägt ein
  const SOUND = {
    card: () => {
      swish(0, 0.12, 0.9, 900, 2300);
      noise(0.075, 0.03, 0.35, 'lowpass', 900);
    },
    deal: () => {
      for (let i = 0; i < 6; i++) swish(i * 0.09, 0.085, 0.5, 950 + i * 60, 2100);
    },
    /* Einsatz: q = Big Blinds. Ein kleiner Einsatz klickt nur, ein großer rasselt schwer auf den Tisch */
    chip: (q = 4) => {
      if (q < 2.5) {
        clack(0, 0.95);
        clack(0.055, 0.6);
        glint(0.012, 0.1);
        return;
      }
      if (q < 7) {
        glint(0.01, 0.13);
        glint(0.06, 0.1);
        clack(0, 1.05);
        clack(0.05, 0.8);
        clack(0.11, 0.6);
        return;
      }
      const n = q < 20 ? 7 : q < 60 ? 15 : 27,
        d = q < 20 ? 0.26 : q < 60 ? 0.46 : 0.78;
      swish(0, d * 0.8, 0.09 + n * 0.004, 420, 1500);
      spill(0.02, d, n, 0.46 + n * 0.003);
      if (q >= 20) {
        thud(0.05, q < 60 ? 0.3 : 0.46, q < 60 ? 108 : 92);
        noise(0.04, d + 0.1, 0.1, 'lowpass', 420, { a: 0.05 });
      }
      if (q >= 60) {
        thud(d * 0.72, 0.4, 84);
        spill(d * 0.85, d + 0.42, 9, 0.2);
      }
    },
    /* Herzschlag beim All-in: v = Stärke. Mit Obertönen, damit ihn auch kleine Handy-Lautsprecher wiedergeben */
    heart: (v = 1) => {
      const lub = (t, a, f) => {
        osc('sine', f, t, 0.2, 0.85 * a, { a: 0.034 });
        osc('sine', f * 2, t, 0.19, 0.5 * a, { a: 0.034 });
        osc('sine', f * 3, t, 0.17, 0.38 * a, { a: 0.032 });
        noise(t, 0.19, 0.7 * a, 'lowpass', 300, { a: 0.034, q: 0.5 });
        osc('sine', f * 4, t, 0.17, 0.3 * a, { a: 0.034 });
        osc('sine', f * 5, t, 0.16, 0.24 * a, { a: 0.034 });
        osc('sine', f * 6, t, 0.15, 0.18 * a, { a: 0.034 });
      };
      lub(0, v, 56);
      lub(0.27, v * 0.6, 67);
    },
    /* Tischkarten: Jede Karte klingt höher, die fünfte löst die Spannung auf. o = {k: 0 bis 4, v: Stärke, all: All-in, end: 1 gewonnen, -1 verloren} */
    rise: (o = {}) => {
      const k = o.k || 0,
        v = o.v === undefined ? 1 : o.v,
        f = [294, 330, 392, 494, 523][k];
      mallet(f, 0, 0.13 * v, 0.7);
      osc('sine', f * 2, 0.012, 0.5, 0.035 * v, { a: 0.02, wet: 1 });
      if (k === 3) pad([247, 294, 349], 0, 0.95, 0.024 * v);
      if (k < 4) return;
      const l = o.end === -1 ? [220, 262, 330, 440] : [262, 330, 392, 523];
      if (!o.all) {
        l.slice(1).forEach((x, i) => mallet(x * (o.end === -1 ? 1 : 1), 0.05 + i * 0.045, 0.07 * v, 0.8));
        pad(l.slice(0, 3), 0.02, 0.8, 0.02 * v);
        return;
      }
      thud(0, 0.7 * v, 88);
      noise(0, 0.5, 0.16 * v, 'highpass', 3000, { wet: 1 });
      if (o.end === -1) {
        [440, 392, 330, 262, 220].forEach((x, i) => mallet(x, 0.05 + i * 0.11, 0.15 * v, 0.9));
        pad([110, 131, 165, 220], 0.05, 2, 0.05 * v);
      } else {
        [523, 659, 784, 1047, 1319].forEach((x, i) => mallet(x, 0.02 + i * 0.05, 0.15 * v, 1));
        pad([131, 196, 262, 330, 392], 0.02, 1.9, 0.05 * v);
        for (let i = 0; i < 9; i++) glint(0.1 + i * 0.07, 0.05 * v);
      }
    },
    /* Anlauf vor der letzten Karte: o = {d: Sekunden, v: Stärke} */
    swell: (o = {}) => {
      const d = o.d || 2.4,
        v = o.v === undefined ? 1 : o.v;
      for (const [f, g] of [
        [196, 0.036],
        [247, 0.03],
        [294, 0.026],
        [349, 0.024]
      ])
        for (const det of [-6, 6]) osc('triangle', f, 0, d, g * v, { det, a: d * 0.92, hold: 0.97, cut: [300, 1500], wet: 1 });
      osc('sine', 196, 0, d, 0.05 * v, { to: 392, a: d * 0.9, hold: 0.96, wet: 1 });
      noise(0, d, 0.13 * v, 'bandpass', 380, { to: 2400, a: d * 0.94, q: 1.1 });
      let t = 0,
        g = 0.3;
      while (t < d - 0.06) {
        wood(700 + (500 * t) / d, t, (0.05 + (0.13 * t) / d) * v);
        t += g;
        g = Math.max(0.055, g * 0.87);
      }
    },
    Check: () => {
      const p = 0.94 + R() * 0.12;
      knock(0.16, 0.5, p);
      knock(0.35, 0.4, p);
    },
    n_klopf: () => [0.1, 0.75, 1.4].forEach(x => knock(x, 0.34, 0.62)), // dreimal, langsam, von unten
    crate: () => {
      thud(0, 0.34, 150);
      thud(0.13, 0.26, 140);
    },
    Fold: () => swish(0, 0.24, 0.75, 1300, 420),
    /* Watten: Karte auf den Tisch hauen (v = Schwung), Bierkrüge klirren */
    hauen: (v = 1) => {
      thud(0, 0.5 + 0.3 * v, 82);
      knock(0, 1 + 0.5 * v, 0.82);
      noise(0, 0.045, 0.55 * v, 'lowpass', 1500, { a: 0.001 });
      for (let i = 0; i < 3 + 3 * v; i++) {
        const f = 1900 + R() * 1500,
          t = 0.05 + i * 0.035 + R() * 0.03;
        osc('sine', f, t, 0.12, 0.05 * v, { a: 0.002, wet: 1 });
        osc('sine', f * 2.76, t, 0.06, 0.018 * v, { a: 0.002 });
      }
    },
    krug: () => {
      osc('sine', 1760, 0, 0.34, 0.16, { a: 0.002, wet: 1 });
      osc('sine', 2790, 0, 0.22, 0.09, { a: 0.002, wet: 1 });
      osc('sine', 4350, 0, 0.1, 0.04, { a: 0.001 });
      osc('sine', 1865, 0.045, 0.26, 0.08, { a: 0.002, wet: 1 });
      thud(0, 0.12, 150);
    },
    // Neue Nachricht: zwei kurze helle Töne
    post: () => {
      mallet(784, 0, 0.17, 0.35);
      mallet(1175, 0.09, 0.15, 0.55);
    },
    turn: () => {
      mallet(392, 0, 0.15, 0.45);
      mallet(523, 0.11, 0.15, 0.6);
    },
    allin: () => {
      thud(0, 0.75, 80);
      thud(0.26, 0.5, 74);
      pad([110, 165, 220], 0.02, 1, 0.05);
      spill(0.08, 0.5, 9, 0.3);
    },
    win: () => {
      run([523, 659, 784], 0, 0.09, 0.2, 0.7);
      spill(0.12, 0.42, 5, 0.26);
    },
    win2: () => {
      thud(0, 0.28);
      run([392, 523, 659, 784, 1047], 0, 0.08, 0.19, 0.85);
      pad([262, 330, 392], 0.1, 1.3, 0.045);
      spill(0.3, 1.15, 13, 0.28);
    },
    win3: () => {
      thud(0, 0.5);
      pad([131, 196, 262, 330, 392], 0, 2.3, 0.05);
      run([262, 330, 392, 523, 659, 784, 1047], 0.05, 0.075, 0.18, 1);
      run([784, 1047, 1319], 0.78, 0.11, 0.13, 1.1);
      spill(0.5, 2.1, 26, 0.27);
      hands(0.7, 2.9, 80, 0.16);
    },
    big: () => {
      pad([175, 220, 262, 349], 0, 0.95, 0.055);
      swish(0, 0.8, 0.25, 300, 1800);
      thud(0.85, 0.75, 84);
      pad([196, 247, 294, 392], 0.85, 0.85, 0.06);
      thud(1.6, 0.85, 88);
      pad([131, 196, 262, 330, 392, 523], 1.6, 2.6, 0.05);
      run([523, 659, 784, 1047, 784, 1047, 1319], 1.65, 0.1, 0.17, 1.1);
      run([1047, 1319, 1568], 2.5, 0.12, 0.1, 1.3);
      spill(1.5, 3.5, 34, 0.27);
      hands(1.7, 4.5, 130, 0.19);
    },
    /* Spieluhr: „Stille Nacht“ (Franz Xaver Gruber, 1818), je Ton Höhe, Beginn und Länge in Schlägen */
    spieluhr: () => {
      const q = 0.42,
        lied = [
          [784, 0, 1.5],
          [880, 1.5, 0.5],
          [784, 2, 1],
          [659, 3, 3],
          [784, 6, 1.5],
          [880, 7.5, 0.5],
          [784, 8, 1],
          [659, 9, 3],
          [1175, 12, 2],
          [1175, 14, 1],
          [988, 15, 3],
          [1047, 18, 2],
          [1047, 20, 1],
          [784, 21, 3]
        ];
      for (const [f, t, d] of lied) {
        mallet(f * 2, t * q, 0.15, 0.7 + d * 0.35);
        glint(t * q, 0.012);
      }
      [
        [262, 330],
        [262, 330],
        [262, 330],
        [262, 330],
        [294, 392],
        [294, 392],
        [262, 330],
        [262, 330]
      ].forEach((l, i) => l.forEach((f, k) => mallet(f * 2, (i * 3 + k) * q, 0.045, 1.1)));
    },
    level: () => {
      run([392, 494, 587, 784, 988, 1175], 0, 0.07, 0.17, 0.8);
      pad([392, 494, 587], 0.35, 1.1, 0.045);
    },
    bonus: () => {
      mallet(659, 0, 0.18, 0.5);
      mallet(880, 0.09, 0.18, 0.8);
      clack(0.02, 0.2);
      clack(0.12, 0.16);
    },
    open: () => {
      swish(0, 0.45, 0.4, 260, 1700);
      bloom([523, 659, 784, 1047], 0.1, 0.11, 0.12);
    },
    tap: () => {
      noise(0, 0.1, 0.6, 'bandpass', 650, { to: 1500, q: 0.6, a: 0.03 });
      noise(0.06, 0.04, 0.17, 'lowpass', 500, { a: 0.006 });
    } /* Umschalten: leises Kartenwischen */,
    buy: () => {
      clack(0, 0.4);
      clack(0.06, 0.3);
      mallet(784, 0.05, 0.17, 0.5);
      mallet(1047, 0.14, 0.17, 0.8);
    },
    tick: () => wood(640 + R() * 30, 0, 0.5),
    /* Diamanttruhe, Zeiten passend zu diamantshow.js: Absturz (Aufprall nach 0,76 s), Sprünge, Schloss bricht, Münzen, Faktor, Blitze, Aufladen (1,5 s), Knall */
    d_fall: () => {
      noise(0, 0.78, 0.5, 'bandpass', 260, { to: 2400, a: 0.55, q: 0.7 });
      osc('sine', 880, 0, 0.76, 0.1, { to: 165, a: 0.3, wet: 1 });
      thud(0.76, 1, 58);
      thud(0.8, 0.6, 92);
      noise(0.76, 0.7, 0.55, 'lowpass', 900, { to: 90 });
      noise(0.77, 0.3, 0.2, 'highpass', 3000);
      [587, 784, 988, 1175, 1568, 1976].forEach((f, i) => osc('sine', f, 0.9 + i * 0.075, 0.9, 0.07, { a: 0.01, wet: 1 }));
      for (let i = 0; i < 16; i++) glint(0.85 + i * 0.055 + R() * 0.04, 0.05);
    },
    d_riss: () =>
      [0, 0.12, 0.2, 0.26, 0.3, 0.33].forEach((t, i) => {
        noise(t, 0.03, 0.4 + i * 0.05, 'highpass', 2400);
        osc('triangle', 900 + R() * 900, t, 0.05, 0.12, { a: 0.002 });
      }),
    d_bruch: () => {
      thud(0, 0.7, 96);
      noise(0, 0.18, 0.75, 'highpass', 2200);
      noise(0.01, 0.6, 0.28, 'bandpass', 4600, { q: 0.6 });
      for (let i = 0; i < 18; i++) {
        const f = 1500 + R() * 3600,
          t = R() * R() * 0.7;
        osc('sine', f, t, 0.12 + R() * 0.25, 0.055, { a: 0.002, wet: 1 });
        osc('sine', f * 2.4, t, 0.05, 0.02, { a: 0.001 });
      }
      for (let i = 0; i < 9; i++) wood(1500 + R() * 900, 0.18 + i * 0.06 + R() * 0.04, 0.16 * (1 - i / 12)); // Kettenglieder
    },
    d_muenzen: () => {
      swish(0, 0.4, 0.3, 400, 1800);
      spill(0.45, 1.55, 30, 0.3);
      run([523, 659, 784, 988, 1175, 1319, 1568], 0.5, 0.13, 0.1, 0.6);
    },
    d_mal: (m = 2) => {
      thud(0, 0.75, 72);
      noise(0, 0.25, 0.35, 'highpass', 2600);
      const n = { 2: 3, 3: 5, 5: 7, 10: 9 }[m] || 3;
      run([523, 659, 784, 1047, 1319, 1568, 2093, 2637, 3136].slice(0, n), 0.02, 0.06, 0.18, 1);
      pad(m > 3 ? [131, 196, 262, 330, 392] : [262, 330, 392], 0, m > 3 ? 2 : 1.1, 0.055);
      if (m > 3) {
        thud(0.5, 0.6, 84);
        run([784, 1047, 1319, 1568], 0.55, 0.08, 0.14, 1.1);
        hands(0.5, m === 10 ? 4 : 2.6, m === 10 ? 120 : 70, 0.18);
      }
      if (m === 10) {
        thud(1.1, 0.8, 62);
        pad([175, 220, 262, 349, 440], 1.1, 0.9, 0.055);
        pad([196, 262, 330, 392, 523], 2, 1.8, 0.055);
      }
    },
    /* Automat „Blattgold“ (slotbild.js, 20_slot.js): Hebel, Lauf der Walzen (Dauer in s), Anhalten je Walze, Truhe Nummer k, Spannung, Goldkarte, Gewinne */
    s_hebel: () => {
      wood(210, 0, 0.55);
      noise(0.02, 0.2, 0.16, 'bandpass', 1500, { to: 500, q: 1.6 });
      for (let i = 0; i < 5; i++) wood(950 - i * 60, 0.03 + i * 0.032, 0.16);
      thud(0.2, 0.35, 120);
      wood(300, 0.34, 0.25);
    },
    // Hebel von Hand: anfassen, einrasten (k = 1 bis 9), unten auslösen, zurückfedern
    s_griff: () => {
      wood(260, 0, 0.3);
      noise(0, 0.03, 0.25, 'bandpass', 1900, { q: 1.2 });
    },
    s_rast: (k = 1) => {
      wood(620 + k * 55, 0, 0.42);
      noise(0, 0.018, 0.5, 'bandpass', 2400 + k * 130, { q: 1.6 });
      osc('triangle', 300 + k * 28, 0, 0.07, 0.2, { a: 0.002 });
    },
    s_zug: () => {
      thud(0, 0.95, 74);
      clack(0, 0.9);
      wood(210, 0.005, 0.6);
      noise(0, 0.12, 0.8, 'bandpass', 1500, { to: 600, q: 0.8 });
      osc('sine', 1245, 0.01, 0.5, 0.16, { a: 0.002, wet: 1 });
      osc('sine', 1865, 0.012, 0.35, 0.05, { a: 0.002, wet: 1 });
    },
    s_feder: (x = 1) => {
      for (let i = 0; i < 7; i++) osc('triangle', 300 - i * 16, 0.02 + i * 0.045, 0.06, 0.11 * x * (1 - i / 9), { to: 420 - i * 22, a: 0.004 });
      wood(480, 0.3, 0.3 * x);
    },
    // Lauf der Walzen: Surren und dazu ein kleines Motiv in C-Dur, wie es echte Automaten spielen. Jedes Mal eine andere der vier Folgen
    s_lauf: (d = 1.6) => {
      noise(0.06, d, 0.07, 'bandpass', 620, { to: 760, a: 0.2, q: 0.9 });
      const M = [
          [523, 659, 784, 1047, 784, 659],
          [392, 523, 659, 784, 659, 523],
          [440, 523, 659, 880, 659, 523],
          [349, 440, 523, 698, 523, 440]
        ],
        m = M[(motiv = (motiv + 1 + Math.floor(R() * 2)) % 4)];
      for (let t = 0.12, i = 0; t < d; t += 0.105, i++) {
        mallet(m[i % 6], t, 0.062, 0.2);
        if (i % 2 === 0) wood(520 + R() * 60, t, 0.05);
        if (i % 6 === 0) osc('triangle', m[0] / 4, t, 0.3, 0.1, { a: 0.006, cut: [500, 200] });
      }
    },
    // In den Freispielen trägt eine Folge von vier Akkorden durch die ganze Serie
    s_nacht: (d = 1.9) => {
      const A = [
          [220, 440, 523, 659, 880],
          [175, 349, 440, 523, 698],
          [131, 523, 659, 784, 1047],
          [196, 392, 494, 587, 784]
        ][(akkord = (akkord + 1) % 4)],
        F = [1, 2, 3, 4, 3, 2, 4, 3];
      noise(0.05, d, 0.06, 'bandpass', 700, { to: 900, a: 0.2, q: 0.9 });
      for (let t = 0.04, i = 0; t < d; t += 0.118, i++) {
        mallet(A[F[i % 8]], t, 0.075, 0.32);
        if (i % 4 === 0) {
          osc('triangle', A[0] / 2, t, 0.34, 0.2, { a: 0.006, cut: [700, 220] });
          thud(t, 0.22, 84);
        }
        if (i % 4 === 2) noise(t, 0.05, 0.16, 'highpass', 5200);
      }
      pad(A.slice(1, 4), 0, d, 0.022);
    },
    // n > 0: auf allen Walzen bis hier liegt noch dasselbe Symbol, der Ton steigt
    s_stopp: (n = 0) => {
      thud(0, 0.42, 92 + n * 7);
      wood(620 + n * 60, 0.004, 0.55); // hoch genug für kleine Lautsprecher
      wood(1240 + n * 120, 0.02, 0.22);
      noise(0, 0.07, 0.34, 'bandpass', 2300, { q: 0.8 });
      if (n) {
        const f = [523, 659, 784, 1047, 1319][Math.min(5, n) - 1];
        mallet(f, 0.01, 0.15 + n * 0.02, 0.5);
        if (n > 2) mallet(f * 1.5, 0.05, 0.1, 0.5);
      }
    },
    s_klimper: (n = 8) => {
      for (let i = 0; i < n; i++) {
        const t = 0.55 + i * 0.045;
        osc('sine', 2093 * 2 ** ((i % 5) / 12), t, 0.16, 0.075, { a: 0.002 });
        glint(t, 0.07);
        clack(t + 0.004, 0.3);
      }
    },
    s_regen: () => {
      noise(0, 0.9, 0.5, 'lowpass', 420, { to: 130 });
      thud(0, 0.9, 56);
      run([523, 622, 740, 880, 1047, 1245, 1480, 1760], 0.12, 0.06, 0.15, 0.4);
      for (let i = 0; i < 5; i++) mallet([1568, 1319][i % 2], 0.7 + i * 0.085, 0.13, 0.18); // er kichert
      osc('sawtooth', 110, 0.1, 1.5, 0.05, { to: 330, a: 1.2, cut: [300, 1900] });
      for (let i = 0; i < 14; i++) glint(0.3 + i * 0.08, 0.05);
    },
    s_plumps: (k = 1) => {
      thud(0, 0.85, 96);
      osc('triangle', 180, 0, 0.2, 0.3, { to: 420 + k * 60, a: 0.004 });
      mallet([784, 988, 1175, 1568][Math.min(4, k) - 1], 0.03, 0.24, 0.8);
      for (let i = 0; i < 4; i++) glint(0.05 + i * 0.05, 0.07);
    },
    s_truhauf: (k = 1) => {
      wood(330, 0, 0.5);
      noise(0, 0.16, 0.4, 'bandpass', 700, { to: 1700, a: 0.05, q: 1.2 });
      thud(0.05, 0.7, 80);
      [0, 4, 7, 12].forEach((h, i) => mallet(523 * 2 ** ((h + (k - 1) * 2) / 12), 0.06 + i * 0.045, 0.19, 0.8));
      for (let i = 0; i < 8; i++) glint(0.1 + i * 0.04, 0.06);
    },
    s_stufe: (k = 1) => {
      thud(0, 1.1, 50);
      noise(0, 0.4, 0.55, 'highpass', 2000);
      const g = 2 ** (((k - 1) * 2) / 12);
      pad(
        [262, 330, 392, 523].map(f => f * g),
        0,
        1.3,
        0.07
      );
      run(
        [784, 1047, 1319, 1568].map(f => f * g),
        0,
        0.045,
        0.18,
        0.7
      );
    },
    // Musik zur großen Gewinnshow, d Sekunden lang, wird immer dichter
    s_jubel: (d = 3) => {
      const C = [
        [131, 523, 659, 784],
        [196, 494, 587, 784],
        [220, 523, 659, 880],
        [175, 523, 698, 880]
      ];
      for (let t = 0.1, i = 0; t < d; t += 0.125, i++) {
        const c = C[Math.floor(i / 4) % 4],
          q = t / d;
        mallet(c[1 + (i % 3)] * (q > 0.6 ? 2 : 1), t, 0.07 + 0.05 * q, 0.3);
        if (i % 2 === 0) osc('triangle', c[0], t, 0.22, 0.2, { a: 0.005, cut: [800, 240] });
        if (i % 4 === 0) thud(t, 0.4, 78);
        if (i % 4 === 2) noise(t, 0.07, 0.26, 'highpass', 3600);
      }
      spill(0.3, d, Math.round(d * 9), 0.17);
      hands(0.5, d + 0.8, Math.round(d * 26), 0.12);
    },
    s_zaehl: (q = 0) => {
      osc('sine', 660 * 2 ** (q * 1.5), 0, 0.09, 0.3, { a: 0.002 });
      wood(1300 + q * 900, 0, 0.1);
    },
    s_truhe: (k = 1) => {
      [0, 4, 7].forEach((h, i) => osc('sine', 523 * 2 ** ((h + (k - 1) * 3) / 12), i * 0.045, 0.7, 0.15, { a: 0.004, wet: 1 }));
      thud(0, 0.5, 78);
      for (let i = 0; i < 5; i++) glint(0.06 + i * 0.05, 0.05);
    },
    s_spann: (d = 1.1) => {
      osc('sawtooth', 110, 0, d, 0.05, { to: 220, a: d * 0.85, cut: [300, 1600] });
      osc('triangle', 220, 0, d, 0.1, { to: 440, a: d * 0.9 });
      for (let t = 0, k = 0; t < d; t += 0.15 - k * 0.011, k = Math.min(8, k + 1)) thud(t, 0.2 + k * 0.03, 74);
    },
    s_gold: () => {
      swish(0, 0.24, 0.25, 900, 3600);
      [988, 1319, 1976].forEach((f, i) => osc('sine', f, 0.2 + i * 0.06, 0.8, 0.13, { a: 0.003, wet: 1 }));
      for (let i = 0; i < 8; i++) glint(0.22 + i * 0.05, 0.06);
    },
    s_leg: () => {
      wood(700, 0, 0.5);
      osc('sine', 1568, 0.01, 0.35, 0.12, { a: 0.003, wet: 1 });
    },
    s_zurueck: () => {
      wood(520, 0, 0.3);
      wood(440, 0.07, 0.24);
    },
    s_gewinn: (stufe = 1) => {
      run([523, 659, 784, 1047, 1319, 1568].slice(0, 2 + stufe * 2), 0, 0.075, 0.17, 0.55);
      if (stufe > 1) spill(0.12, 0.5 + stufe * 0.3, 8 + stufe * 6, 0.2);
      if (stufe > 2) pad([262, 330, 392, 523], 0.05, 1.5, 0.05);
    },
    s_riesig: () => {
      thud(0, 0.9, 58);
      noise(0, 0.5, 0.4, 'highpass', 2200);
      pad([131, 196, 262, 330, 392], 0.02, 2.2, 0.06);
      run([523, 659, 784, 1047, 1319, 1568, 2093], 0.08, 0.075, 0.18, 1.2);
      thud(1.15, 0.7, 70);
      pad([175, 220, 262, 349, 440], 1.15, 0.9, 0.055);
      pad([196, 262, 330, 392, 523, 659], 2, 2.4, 0.055);
      run([784, 1047, 1319, 1568, 2093, 2637], 2.02, 0.09, 0.14, 1.2);
      spill(0.5, 3.2, 46, 0.24);
      hands(0.8, 3.6, 110, 0.16);
    },
    s_frei: () => {
      thud(0, 0.8, 62);
      run([392, 523, 659, 784, 1047, 1319, 1568], 0, 0.085, 0.18, 0.9);
      pad([262, 330, 392, 523], 0.6, 1.9, 0.06);
      for (let i = 0; i < 16; i++) glint(0.3 + i * 0.08, 0.05);
      hands(0.7, 1.8, 50, 0.13);
    },
    s_kleben: () => {
      thud(0, 0.45, 130);
      osc('triangle', 330, 0, 0.3, 0.2, { to: 660, a: 0.01, wet: 1 });
      glint(0.1, 0.08);
    },
    s_herz: () => {
      thud(0, 0.5, 58);
      wood(480, 0, 0.3);
      thud(0.2, 0.36, 52);
      wood(430, 0.2, 0.22);
    },
    /* Blackjack (20_jack.js): umdrehen, Nachschauen, Klopfen für Halten, überkauft, Bank platzt, Blackjack, Karten weg, Mischen, langsam aufziehen */
    j_um: () => {
      swish(0, 0.1, 0.6, 1400, 3000);
      noise(0.07, 0.04, 0.6, 'bandpass', 1700, { q: 0.8 });
      wood(620, 0.075, 0.3);
    },
    j_blick: () => {
      swish(0, 0.16, 0.35, 700, 1700);
      osc('triangle', 392, 0.1, 0.5, 0.09, { to: 415, a: 0.05, wet: 1 });
      swish(0.62, 0.12, 0.3, 1500, 800);
    },
    j_klopf: () => {
      knock(0, 0.6, 1.1);
      knock(0.11, 0.5, 1.15);
    },
    j_zuviel: () => {
      osc('triangle', 659, 0, 0.16, 0.16, { to: 523, a: 0.004 });
      osc('triangle', 494, 0.14, 0.36, 0.18, { to: 330, a: 0.004 });
      osc('sine', 247, 0.14, 0.34, 0.16, { to: 165, a: 0.004 });
      thud(0.14, 0.35, 90);
    },
    j_platzt: () => {
      noise(0, 0.1, 0.55, 'highpass', 1800);
      thud(0, 0.7, 86);
      for (let i = 0; i < 9; i++) clack(0.06 + i * 0.045 + R() * 0.02, 0.5 - i * 0.04);
      hands(0.1, 1.1, 26, 0.14);
    },
    j_bj: () => {
      thud(0, 0.7, 64);
      run([440, 554, 659, 880, 1109, 1319, 1760], 0, 0.062, 0.19, 0.9);
      pad([220, 277, 330, 440], 0.06, 1, 0.06);
      thud(0.5, 0.6, 82);
      pad([294, 370, 440, 587, 740], 0.5, 1.7, 0.055);
      run([1175, 1480, 1760, 2349], 0.52, 0.08, 0.13, 1.1);
      for (let i = 0; i < 14; i++) glint(0.2 + i * 0.09, 0.055);
      hands(0.45, 2.3, 50, 0.13);
    },
    j_weg: () => {
      swish(0, 0.22, 0.45, 1500, 600);
      clack(0.05, 0.35);
      clack(0.12, 0.25);
    },
    j_misch: () => {
      for (let k = 0; k < 2; k++) {
        for (let i = 0; i < 20; i++) noise(k * 0.75 + i * 0.019, 0.014, 0.3 + (i % 3) * 0.05, 'bandpass', 1900 + i * 45, { q: 1.1 });
        swish(k * 0.75 + 0.42, 0.24, 0.5, 2100, 900);
      }
      wood(520, 1.5, 0.45);
      wood(560, 1.62, 0.35);
    },
    j_chips: (n = 6) => {
      for (let i = 0; i < n; i++) {
        clack(0.42 + i * 0.045 + R() * 0.01, 0.75);
        glint(0.425 + i * 0.045, 0.1);
      }
      swish(0, 0.4, 0.22, 700, 2200);
    },
    j_ring: () => {
      thud(0, 0.85, 70);
      clack(0, 1);
      clack(0.03, 0.8);
      osc('triangle', 220, 0.02, 0.5, 0.15, { to: 440, a: 0.02, wet: 1 });
      spill(0.05, 0.3, 7, 0.4);
    },
    j_schnitt: () => {
      swish(0, 0.13, 0.9, 3200, 1100);
      osc('sine', 2637, 0.06, 0.5, 0.1, { to: 2093, a: 0.002, wet: 1 });
      osc('sine', 3951, 0.065, 0.34, 0.05, { a: 0.002, wet: 1 });
      noise(0.05, 0.12, 0.3, 'highpass', 4200);
    },
    j_feuer: (stufe = 1) => {
      noise(0, 1.5, 0.42, 'bandpass', 260, { to: 900, a: 0.3, q: 0.6 });
      noise(0.05, 1.3, 0.2, 'bandpass', 1300, { to: 2400, a: 0.25, q: 0.7 });
      for (let i = 0; i < 12; i++) noise(0.15 + R() * 1.1, 0.012, 0.35, 'bandpass', 2000 + R() * 2200, { q: 2 });
      run(
        [392, 494, 587, 784, 988].map(f => f * (stufe > 2 ? 1.335 : stufe > 1 ? 1.1225 : 1)),
        0.05,
        0.08,
        0.17,
        0.7
      );
      thud(0, 0.6, 76);
    },
    j_glanz: () => {
      run([1047, 1319, 1568, 2093], 0, 0.055, 0.14, 0.7);
      for (let i = 0; i < 6; i++) glint(0.05 + i * 0.06, 0.06);
    },
    j_dunkel: () => {
      thud(0, 1, 48);
      osc('sawtooth', 110, 0, 1.3, 0.07, { to: 55, a: 0.02, cut: [700, 160], wet: 1 });
      osc('triangle', 622, 0.03, 0.9, 0.1, { to: 587, a: 0.02, wet: 1 });
      osc('triangle', 440, 0.03, 0.9, 0.1, { to: 415, a: 0.02, wet: 1 });
      osc('triangle', 311, 0.03, 0.9, 0.12, { to: 294, a: 0.02, wet: 1 });
      osc('triangle', 220, 0.03, 0.9, 0.12, { to: 208, a: 0.02, wet: 1 });
    },
    j_fleder: () => {
      noise(0, 0.5, 0.35, 'lowpass', 500, { to: 160 });
      for (let i = 0; i < 26; i++) noise(0.04 + i * 0.05 + R() * 0.02, 0.035, 0.32 * (1 - i / 32), 'bandpass', 620 + R() * 700, { q: 0.9 });
      for (const t of [0.12, 0.3, 0.36, 0.62, 0.85, 0.91]) osc('sine', 3100 + R() * 900, t, 0.06, 0.07, { to: 4300, a: 0.004, wet: 1 });
      osc('triangle', 147, 0, 1.1, 0.12, { to: 98, a: 0.05, cut: [600, 200], wet: 1 });
    },
    j_sand: () => {
      noise(0, 1.5, 0.5, 'bandpass', 900, { to: 3400, a: 0.45, q: 0.7 });
      noise(0.1, 1.3, 0.25, 'highpass', 4200, { a: 0.5 });
      [587, 622, 740, 784, 880, 932].forEach((f, i) => mallet(f, 0.1 + i * 0.09, 0.15, 0.6));
      osc('triangle', 147, 0, 1.4, 0.12, { a: 0.1, cut: [300, 700], wet: 1 });
    },
    j_kurz: () => {
      for (let i = 0; i < 13; i++) noise(i * 0.07 + R() * 0.03, 0.05, 0.6, 'bandpass', 1700 + R() * 3000, { q: 1.5 });
      [880, 740, 587, 440, 330, 220, 147].forEach((f, i) => osc('triangle', f, 0.1 + i * 0.11, 0.1, 0.17, { a: 0.003, to: f * 0.9 }));
      thud(0, 0.5, 120);
      for (let i = 0; i < 6; i++) wood(1500 + R() * 900, 0.7 + i * 0.09 + R() * 0.03, 0.3);
    },
    j_kanone: () => {
      swish(0, 0.32, 0.35, 2600, 700);
      thud(0.32, 1.1, 46);
      thud(0.34, 0.8, 78);
      noise(0.32, 0.7, 0.8, 'lowpass', 1500, { to: 120 });
      noise(0.42, 0.9, 0.35, 'bandpass', 2600, { to: 900, a: 0.12, q: 0.6 });
      for (let i = 0; i < 8; i++) wood(300 + R() * 400, 0.42 + i * 0.07 + R() * 0.04, 0.35);
    },
    j_mehl: () => {
      noise(0, 0.5, 0.6, 'lowpass', 900, { to: 200 });
      noise(0.02, 0.9, 0.18, 'bandpass', 3200, { to: 1500, a: 0.06, q: 0.6 });
      mallet(1568, 0.16, 0.22, 1.2);
      mallet(1976, 0.34, 0.17, 1.2);
      for (const t of [0.75, 0.9, 1.02, 1.15]) {
        thud(t, 0.22, 150);
        noise(t, 0.05, 0.25, 'lowpass', 900);
      }
    },
    j_zieh: () => {
      noise(0, 0.07, 1, 'bandpass', 2100 + R() * 700, { q: 0.8 });
      wood(900 + R() * 200, 0, 0.12);
    },
    d_tick: () => {
      wood(860 + R() * 40, 0, 0.6);
      osc('sine', 2150, 0, 0.07, 0.12, { a: 0.002, wet: 1 });
    },
    d_blitz: () => {
      for (let i = 0; i < 6; i++) noise(i * 0.055 + R() * 0.02, 0.05, 0.5, 'bandpass', 1800 + R() * 2600, { q: 1.4 });
      osc('triangle', 1500, 0, 0.32, 0.14, { to: 80, a: 0.003 });
      thud(0.06, 0.5, 110);
    },
    d_lade: () => {
      noise(0, 1.5, 0.5, 'bandpass', 180, { to: 3000, a: 1.42, q: 0.7 });
      osc('triangle', 98, 0, 1.5, 0.17, { to: 784, a: 1.3, cut: [420, 2200] });
      osc('triangle', 147, 0, 1.5, 0.1, { to: 1175, a: 1.35, cut: [420, 2600] });
      [0, 0.4, 0.72, 0.97, 1.16, 1.3, 1.4].forEach((t, i) => thud(t, 0.3 + i * 0.07, 70 + i * 6));
    },
    d_knall: (stufe = 2) => {
      thud(0, 1.1, 50);
      thud(0.03, 0.8, 82);
      noise(0, 1.3, 0.6, 'lowpass', 1400, { to: 110 });
      noise(0, 0.35, 0.4, 'highpass', 2400);
      pad([131, 196, 262, 330, 392], 0.02, 2.6, 0.06);
      run([523, 659, 784, 1047, 1319, 1568, 2093], 0.08, 0.065, 0.17, 1.3);
      for (let i = 0; i < 26; i++) glint(0.2 + i * 0.09 + R() * 0.06, 0.05 * (1 - i / 34));
      if (stufe === 3) {
        thud(1.2, 0.7, 74);
        pad([175, 220, 262, 349, 440], 1.2, 0.8, 0.06);
        thud(2, 0.9, 58);
        pad([131, 196, 262, 330, 392, 523], 2, 2.8, 0.06);
        run([784, 1047, 1319, 1568, 2093], 2.02, 0.09, 0.15, 1.3);
        hands(0.8, 4.6, 130, 0.18);
      } else hands(0.7, 2.6, 60, 0.14);
    },
    land: () => {
      thud(0, 0.5);
      bloom([784, 988, 1175], 0, 0.05, 0.1);
    },
    /* Siegeffekte, Zeiten passend zu fx/*.js (Bild und Ton gemeinsam ändern) */
    fx_confetti: () => {
      // Kanonen rollen heran, vier Schüsse, die Goldkugel platzt, Fanfare und Applaus
      noise(0, 0.95, 0.3, 'lowpass', 240, { to: 420, a: 0.2 });
      for (let i = 0; i < 9; i++) wood(300 + (i % 2) * 70, 0.06 + i * 0.1, 0.3);
      noise(0.86, 0.14, 0.2, 'highpass', 4200, { a: 0.1 });
      osc('triangle', 330, 1.5, 0.55, 0.07, { to: 660, a: 0.3 });
      for (const t of [1, 1.26, 2.32, 2.42]) {
        thud(t, 0.8, 90);
        noise(t, 0.2, 0.6, 'bandpass', 1500, { to: 380, q: 0.5 });
        swish(t + 0.06, 0.6, 0.14, 800, 3000);
      }
      thud(2.1, 0.7, 74);
      noise(2.1, 0.5, 0.35, 'highpass', 3600, { to: 1800 });
      [
        [392, 2.1, 0.14],
        [392, 2.27, 0.1],
        [523, 2.4, 0.5],
        [659, 2.4, 0.5],
        [784, 2.56, 0.75]
      ].forEach(([f, t, d]) => {
        osc('sawtooth', f, t, d, 0.055, { a: 0.02, hold: 0.6, cut: [900, 2600], wet: 1 });
        mallet(f, t, 0.13, d + 0.3);
      });
      for (let i = 0; i < 16; i++) glint(2.2 + R() * 1.6, 0.06);
      hands(2.25, 4.5, 80, 0.16);
    },
    fx_hearts: () => {
      // drei Herzschläge, Amors Pfeil, Harfe
      for (const t of [0.45, 1.05, 1.6]) {
        thud(t, 0.85, 62);
        thud(t + 0.18, 0.55, 56);
        osc('sine', 988, t + 0.02, 0.1, 0.05, { a: 0.004 });
      }
      pad([262, 330, 392], 0.3, 2, 0.03);
      osc('triangle', 180, 1.64, 0.3, 0.1, { to: 240, a: 0.1 });
      noise(1.95, 0.05, 0.4, 'bandpass', 1800);
      swish(1.96, 0.34, 0.5, 900, 5200);
      wood(420, 2.3, 0.8);
      thud(2.3, 0.6, 82);
      osc('sawtooth', 210, 2.31, 0.4, 0.05, { to: 190, cut: [900, 400] });
      run([523, 659, 784, 1047, 1319, 1568, 2093], 2.38, 0.075, 0.15, 1.3);
      pad([262, 330, 392, 494], 2.45, 2.3, 0.05);
      run([1319, 1175, 1047, 1319, 1568], 3.15, 0.2, 0.12, 1);
      for (let i = 0; i < 20; i++) glint(2.5 + R() * 2.1, 0.05);
    },
    fx_coins: () => {
      // Automat kracht herunter, Hebel, Walzen, drei Siebenen, Jackpot
      osc('sine', 1300, 0, 0.37, 0.1, { to: 300, a: 0.05 });
      thud(0.38, 1, 64);
      noise(0.38, 0.35, 0.4, 'bandpass', 1900, { to: 500, q: 0.6 });
      clack(0.4, 0.8);
      wood(180, 0.74, 0.7);
      noise(0.72, 0.2, 0.2, 'bandpass', 900, { to: 1700, a: 0.1 });
      for (let t = 0.84, k = 0; t < 2.23; t += t < 1.2 ? 0.038 : t < 1.6 ? 0.055 : 0.085, k++) wood(820 + (k % 3) * 110, t, 0.17);
      [
        [1.2, 392],
        [1.6, 494],
        [2.25, 587]
      ].forEach(([t, f]) => {
        thud(t, 0.45, 110);
        mallet(f, t, 0.24, 0.5);
        mallet(f * 2, t, 0.1, 0.3);
      });
      osc('triangle', 180, 1.62, 0.62, 0.06, { to: 560, a: 0.4 });
      for (let i = 0; i < 17; i++)
        for (const f of [1760, 2217]) osc('sine', f * (i % 2 ? 1.12 : 1), 2.32 + i * 0.09, 0.1, 0.05, { a: 0.003, wet: 1 });
      run([523, 659, 784, 1047, 784, 1047, 1319], 2.32, 0.1, 0.17, 0.7);
      thud(2.32, 0.8, 72);
      spill(2.45, 4.7, 78, 0.36);
      for (let i = 0; i < 40; i++) glint(2.5 + R() * 2.2, 0.09);
      run([1047, 1319, 1568, 2093], 3.95, 0.08, 0.13, 1.2);
    },
    fx_cards: () => {
      // Tornado, dann knallen fünf Karten einzeln hin
      noise(0, 2.7, 0.42, 'bandpass', 260, { to: 1300, a: 1.5, q: 0.9 });
      noise(0.2, 2.4, 0.2, 'bandpass', 700, { to: 2300, a: 1.2, q: 2 });
      osc('triangle', 82, 0.1, 2.5, 0.13, { to: 164, a: 1 });
      for (let i = 0; i < 34; i++) swish(0.1 + 2.4 * Math.pow(i / 34, 0.8), 0.08, 0.16 + i * 0.009, 900 + i * 45, 2600 + i * 60);
      [2.88, 3.06, 3.24, 3.42, 3.72].forEach((t, i) => {
        noise(t, 0.045, 0.75, 'bandpass', 1500 + i * 120, { q: 0.8 });
        wood(300 + i * 45, t, 0.5);
        thud(t, i > 3 ? 1 : 0.35, i > 3 ? 60 : 105);
        mallet([392, 494, 587, 784, 988][i], t, 0.2, i > 3 ? 1.6 : 0.5);
      });
      osc('triangle', 220, 3.43, 0.28, 0.08, { to: 440, a: 0.2 });
      noise(3.72, 0.8, 0.35, 'lowpass', 1600, { to: 90, wet: 1 });
      bloom([494, 587, 784, 988], 3.76, 0.05, 0.12);
      for (let i = 0; i < 18; i++) glint(3.76 + R() * 1.2, 0.06);
      hands(3.9, 5.3, 40, 0.12);
    },
    fx_bolt: () => {
      // Grollen, vier Einschläge bei den Mitspielern, Aufladen, der große Blitz, Kugelblitz
      const donner = (t, v) => {
        noise(t, 0.08, 0.75 * v, 'highpass', 1700, { q: 0.4 });
        noise(t, 0.16, 0.5 * v, 'bandpass', 3200, { q: 0.5 });
        noise(t + 0.01, 1.3 * v + 0.2, 0.8 * v, 'lowpass', 1500, { to: 60, wet: 1 });
        thud(t + 0.01, 0.85 * v, 66);
      };
      noise(0, 1.3, 0.34, 'lowpass', 130, { to: 260, a: 0.5 });
      noise(0.3, 2.2, 0.1, 'highpass', 5200, { a: 0.5 });
      [1.05, 1.43, 1.81, 2.19].forEach((t, i) => donner(t, 0.5 + i * 0.06));
      osc('sawtooth', 70, 2.2, 0.66, 0.1, { to: 420, a: 0.5, cut: [500, 2600] });
      osc('sine', 700, 2.3, 0.54, 0.07, { to: 4200, a: 0.4 });
      for (let i = 0; i < 14; i++) noise(2.3 + i * 0.038, 0.02, 0.1 + i * 0.015, 'highpass', 3600);
      donner(2.85, 1.15);
      thud(2.85, 1, 48);
      noise(3.1, 1.7, 0.3, 'lowpass', 300, { to: 50, a: 0.2 });
      for (let i = 0; i < 26; i++) noise(3 + R() * 0.85, 0.025, 0.2, 'bandpass', 3000 + R() * 2600, { q: 2 });
      osc('sawtooth', 110, 3, 0.85, 0.055, { to: 150, a: 0.2, cut: [900, 2200] });
      noise(3.85, 0.3, 0.4, 'bandpass', 2600, { to: 700 });
      bloom([392, 587, 784, 1175], 3.9, 0.05, 0.11);
    },
    fx_firework: () => {
      // jede Rakete zischt hoch und platzt, Schlusssalve, zuletzt das goldene Pik
      const rakete = (t, v = 1) => {
          osc('sine', 480 + R() * 260, t, 0.5, 0.045 * v, { to: 1700 + R() * 700, a: 0.1 });
          noise(t, 0.5, 0.1 * v, 'bandpass', 1800, { to: 3600, a: 0.1, q: 1.5 });
        },
        knall = (t, v, k) => {
          noise(t, 0.6, 0.55 * v, 'lowpass', 1100, { to: 80, wet: 1 });
          thud(t, 0.6 * v, 70);
          for (let i = 0; i < k; i++) noise(t + 0.2 + R() * 0.7, 0.018, 0.16 * v, 'bandpass', 3200 + R() * 2600, { q: 3 });
        };
      [0.1, 0.42, 0.75, 1.08, 1.35, 1.65, 1.95, 2.2, 2.45, 2.75].forEach((t, i) => {
        rakete(t);
        knall(t + 0.52, 0.75 + (i % 3) * 0.1, i % 3 === 1 ? 14 : 6);
      });
      for (let i = 0; i < 7; i++) {
        rakete(3.25 + i * 0.1, 0.6);
        knall(3.77 + i * 0.1, 0.6, 4);
      }
      osc('sine', 300, 3.6, 0.75, 0.08, { to: 2300, a: 0.3 });
      knall(4.35, 1.25, 26);
      thud(4.36, 1, 50);
      bloom([523, 659, 784, 1047, 1319], 4.42, 0.06, 0.12);
      hands(4.5, 6.3, 70, 0.17);
    },
    fx_gold: () => {
      // Tropfen, Welle, Schätze plumpsen, die Krone landet
      osc('sine', 1500, 0.1, 0.5, 0.13, { to: 420, a: 0.06 });
      osc('sine', 300, 0.62, 0.3, 0.35, { to: 1100, a: 0.004 });
      thud(0.62, 0.7, 80);
      noise(0.62, 0.4, 0.3, 'bandpass', 700, { to: 2200 });
      noise(0.95, 1.5, 0.18, 'bandpass', 900, { to: 5200, a: 0.8, q: 1.2 });
      [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093].forEach((f, i) => mallet(f, 0.95 + i * 0.11, 0.1 + i * 0.006, 1.1));
      pad([131, 196, 262, 330, 392], 0.95, 3.6, 0.055);
      for (let i = 0; i < 46; i++) glint(1 + R() * 3.5, 0.05 + R() * 0.06);
      [2.1, 2.5, 2.9, 3.3, 3.7].forEach((t, i) => {
        thud(t, 0.5, 96 + i * 5);
        clack(t, 0.6);
        clack(t + 0.05, 0.4);
        osc('sine', 2093 + i * 180, t, 0.45, 0.07, { a: 0.002, wet: 1 });
      });
      spill(2, 4.3, 48, 0.24);
      swish(3.2, 0.7, 0.22, 3200, 900);
      thud(3.9, 0.6, 88);
      for (const [f, v] of [
        [1047, 0.16],
        [2637, 0.1],
        [4186, 0.05]
      ])
        osc('sine', f, 3.9, 1.5, v, { a: 0.003, wet: 1 });
      bloom([523, 659, 784, 1047, 1319], 3.95, 0.05, 0.12);
      noise(4.75, 0.9, 0.14, 'bandpass', 4200, { to: 700, a: 0.3 });
    },
    fx_ufo: () => {
      // Späher, Mutterschiff, Strahl mit Kuh, alles fällt, Beamen, Warpsprung
      [0.12, 0.28, 0.44].forEach((t, i) => {
        osc('sine', 700 + i * 160, t, 1.05, 0.06, { to: 1900 + i * 220, a: 0.4 });
        swish(t + 0.2, 0.8, 0.16, 700, 2600);
      });
      osc('sawtooth', 48, 0.85, 4.9, 0.09, { to: 55, a: 0.7, hold: 0.85, cut: [160, 420] });
      osc('triangle', 96, 0.9, 4.8, 0.1, { to: 110, a: 0.6, hold: 0.85 });
      thud(1.25, 0.8, 58);
      for (let i = 0; i < 11; i++) osc('sine', i % 2 ? 523 : 392, 1.65 + i * 0.186, 0.2, 0.1, { to: i % 2 ? 392 : 523, a: 0.04, hold: 0.7, wet: 1 });
      osc('sine', 220, 1.65, 2, 0.1, { to: 880, a: 0.5, wet: 1 });
      for (const [f, v] of [
        [165, 0.2],
        [330, 0.11],
        [495, 0.07]
      ]) {
        osc('triangle', f, 2.35, 0.3, v, { to: f * 1.3, a: 0.08, cut: [500, 1100] });
        osc('triangle', f * 1.3, 2.62, 0.6, v, { to: f * 0.8, a: 0.02, cut: [1100, 500] });
      }
      osc('sine', 880, 3.64, 0.14, 0.16, { to: 160, a: 0.004 });
      thud(3.98, 0.8, 78);
      spill(3.98, 4.3, 12, 0.4);
      [523, 659, 784, 1047, 1319].forEach((f, i) => {
        osc('sine', f, 4.05 + i * 0.09, 0.16, 0.1, { a: 0.01, wet: 1 });
        osc('sine', f, 4.6 + i * 0.09, 0.16, 0.07, { a: 0.01, wet: 1 });
      });
      spill(4.5, 5.6, 30, 0.32);
      for (const t of [4.75, 4.95]) for (const f of [587, 740]) osc('triangle', f, t, 0.13, 0.08, { a: 0.01, hold: 0.7 });
      osc('sine', 160, 5.6, 0.5, 0.2, { to: 3600, a: 0.35 });
      noise(5.6, 0.5, 0.3, 'bandpass', 500, { to: 5200, a: 0.4 });
      thud(6.08, 1, 52);
      noise(6.08, 0.7, 0.5, 'lowpass', 2600, { to: 70, wet: 1 });
      for (let i = 0; i < 10; i++) glint(6.1 + R() * 0.5, 0.07);
    },
    fx_dragon: () => {
      // er rauscht herum, Kopf, Gebrüll, Feuerstrahl von links nach rechts, die Perle
      for (let i = 0; i < 4; i++) swish(i * 0.5, 0.75, 0.34, 260 + i * 60, 1100 + i * 120);
      for (let i = 0; i < 40; i++) noise(0.1 + i * 0.048, 0.03, 0.1 + 0.06 * Math.sin(i * 0.8), 'bandpass', 2400 + (i % 4) * 400, { q: 2.5 });
      osc('triangle', 58, 0.1, 2, 0.13, { to: 74, a: 0.5 });
      thud(2.12, 0.9, 60);
      osc('triangle', 110, 2.15, 0.35, 0.1, { to: 82, a: 0.1, cut: [300, 600] });
      for (const [f, g, v] of [
        [128, 58, 0.26],
        [96, 44, 0.26],
        [191, 82, 0.13]
      ])
        osc('sawtooth', f, 2.48, 0.85, v * 0.75, { to: g, a: 0.06, hold: 0.5, cut: [380, 1300], wet: 1 });
      noise(2.48, 0.9, 0.55, 'bandpass', 480, { to: 190, a: 0.06, wet: 1, q: 0.7 });
      noise(2.9, 0.22, 0.3, 'bandpass', 500, { to: 1500, a: 0.16 });
      noise(3.05, 1.9, 0.8, 'lowpass', 900, { to: 420, a: 0.1 });
      noise(3.05, 1.75, 0.3, 'bandpass', 1700, { to: 800, a: 0.12, q: 0.6 });
      osc('triangle', 52, 3.05, 1.7, 0.25, { to: 42, a: 0.1, hold: 0.7 });
      for (let i = 0; i < 44; i++) noise(3.15 + R() * 2.3, 0.025, 0.2 * R() + 0.06, 'bandpass', 1300 + R() * 2200, { q: 2 });
      run([784, 988, 1175, 1568, 1976], 5, 0.1, 0.11, 0.7);
      swish(5, 0.54, 0.25, 700, 3200);
      thud(5.55, 1, 60);
      noise(5.55, 0.7, 0.4, 'lowpass', 2400, { to: 100, wet: 1 });
      bloom([440, 554, 659, 880, 1109], 5.58, 0.05, 0.13);
      spill(5.75, 6.7, 30, 0.32);
      for (let i = 0; i < 20; i++) glint(5.6 + R() * 1.3, 0.06);
      noise(5.95, 1.2, 0.16, 'bandpass', 3000, { to: 900, a: 0.3 });
    },
    fx_hole: () => {
      // Sog, Zerreißen, Stille, Urknall, Weltall
      noise(0.1, 2.84, 0.75, 'lowpass', 90, { to: 2300, a: 2.6 });
      osc('sine', 260, 0.1, 2.85, 0.2, { to: 28, a: 1, hold: 0.8 });
      osc('sawtooth', 120, 0.6, 2.34, 0.06, { to: 30, a: 1.5, cut: [700, 180] });
      osc('sine', 1300, 0.8, 2.13, 0.05, { to: 120, a: 1.2, wet: 1 });
      for (let i = 0; i < 30; i++) {
        const t = 1 + 1.88 * Math.pow(i / 30, 0.6);
        clack(t, 0.12 + i * 0.012);
        osc('sine', 1500 - i * 40, t, 0.1, 0.04, { to: 300, a: 0.004 });
      }
      osc('sine', 2093, 3, 0.43, 0.035, { a: 0.3 });
      thud(3.45, 1.2, 44);
      thud(3.48, 0.8, 66);
      noise(3.45, 0.12, 0.6, 'highpass', 2000);
      noise(3.45, 2, 0.95, 'lowpass', 3600, { to: 50, wet: 1 });
      osc('sine', 60, 3.45, 1.5, 0.4, { to: 26, a: 0.004 });
      noise(3.7, 0.8, 0.25, 'bandpass', 700, { to: 3600, a: 0.4 });
      pad([131, 196, 294, 392, 494], 4, 3, 0.065);
      bloom([392, 587, 784, 988, 1175], 4.1, 0.14, 0.12);
      [
        [988, 4.9],
        [1175, 5.2],
        [784, 5.5],
        [1480, 5.9],
        [1175, 6.2]
      ].forEach(([f, t]) => mallet(f, t, 0.12, 1.5));
      for (let i = 0; i < 34; i++) glint(3.9 + R() * 3, 0.05);
      osc('sine', 500, 6.65, 0.6, 0.06, { to: 1500, a: 0.4 });
      bloom([784, 1175, 1568], 7.25, 0.03, 0.12);
    },
    fx_train: () => {
      // aus dem Tunnel: Grollen, Hupe, vorbei; dann bremsen, auskippen, pfeifen, abdampfen
      const puff = (t, v) => {
          noise(t, 0.13, 0.6 * v, 'bandpass', 520, { to: 220, a: 0.012 });
          osc('sine', 72, t, 0.1, 0.35 * v, { a: 0.006 });
        },
        pfiff = (t, d, v = 1, h = 1) => {
          for (const f of [523, 622, 784]) osc('sawtooth', f * h, t, d, 0.06 * v, { to: f * h * 0.985, a: 0.05, cut: [2600, 1800], wet: 1 });
          noise(t, d, 0.08 * v, 'bandpass', 1600, { q: 2, a: 0.05 });
        };
      noise(0, 2.05, 0.7, 'lowpass', 90, { to: 520, a: 1.85 });
      osc('triangle', 41, 0, 2, 0.3, { to: 62, a: 1.7 });
      for (let t = 0.1, g = 0.16; t < 1.95; t += g, g = Math.max(0.07, g * 0.945)) puff(t, 0.25 + t * 0.42);
      pfiff(0.7, 0.3, 0.5);
      pfiff(1.15, 0.72, 1.15, 1.06);
      noise(1.9, 0.75, 0.95, 'bandpass', 1500, { to: 260, q: 0.5, a: 0.05 });
      thud(1.93, 1, 50);
      osc('sawtooth', 560, 1.93, 0.5, 0.07, { to: 380, cut: [2400, 700], wet: 1 });
      osc('sawtooth', 2300, 2.35, 0.7, 0.035, { to: 1700, a: 0.15 });
      osc('sine', 2650, 2.35, 0.7, 0.055, { to: 2050, a: 0.15 });
      for (let t = 2.1, g = 0.1; t < 3; t += g, g *= 1.15) puff(t, 0.7);
      noise(3.05, 0.8, 0.4, 'bandpass', 3600, { to: 1300, q: 0.5, a: 0.03 });
      wood(210, 3.15, 0.6);
      spill(3.35, 4.7, 54, 0.4);
      thud(3.8, 0.5, 88);
      bloom([523, 659, 784], 3.85, 0.05, 0.09);
      pfiff(4.2, 0.16);
      pfiff(4.42, 0.55);
      for (let t = 4.38, g = 0.28; t < 6.3; t += g, g = Math.max(0.085, g * 0.88)) puff(t, Math.min(1, (6.5 - t) / 1.5));
    },
    fx_slash: () => {
      // Wind und Flöte, Landung, Funkeln, acht Schnitte, Stille, Klick, dann reißt der Tisch auf
      const zisch = (t, i, v = 1) => {
        swish(t - 0.02, 0.19, 0.62 * v, 1300, 7600);
        osc('triangle', 2700 + i * 230, t + 0.05, 0.5, 0.06 * v, { a: 0.003, wet: 1 });
        osc('sine', 4300 + i * 310, t + 0.05, 0.42, 0.04 * v, { a: 0.003 });
      };
      noise(0, 1.15, 0.1, 'bandpass', 420, { to: 760, a: 0.4, q: 0.8 });
      osc('triangle', 587, 0.06, 0.55, 0.075, { to: 594, a: 0.1, hold: 0.6, wet: 1 });
      osc('triangle', 698, 0.56, 0.5, 0.075, { to: 659, a: 0.06, hold: 0.5, wet: 1 });
      swish(0.2, 0.26, 0.3, 2200, 500);
      thud(0.44, 0.8, 70);
      wood(980, 0.84, 0.35);
      osc('sine', 3300, 0.94, 0.7, 0.07, { to: 3900, a: 0.02, wet: 1 });
      osc('sine', 4950, 0.96, 0.5, 0.04, { to: 5600, a: 0.02 });
      noise(1.16, 0.14, 0.4, 'highpass', 3200, { a: 0.01 });
      [0, 1, 2, 3, 4, 5, 6].forEach(i => zisch(1.25 + i * 0.082, i));
      zisch(1.824, 2, 1.5);
      thud(1.84, 0.55, 78);
      noise(2.02, 0.56, 0.07, 'bandpass', 2600, { to: 3900, q: 3, a: 0.2 });
      osc('sine', 1850, 2.6, 0.1, 0.2, { to: 900, a: 0.002 });
      wood(1250, 2.6, 0.7);
      thud(2.63, 1, 52);
      noise(2.63, 1.2, 0.62, 'lowpass', 2100, { to: 70, wet: 1 });
      noise(2.63, 0.55, 0.3, 'highpass', 4200, { to: 2200, a: 0.003 });
      osc('sawtooth', 62, 2.63, 0.95, 0.12, { to: 44, a: 0.02, cut: [300, 120] });
      for (let i = 0; i < 14; i++) glint(2.66 + R() * 0.6, 0.05);
      thud(3.54, 0.85, 62);
      wood(420, 3.54, 0.5);
      spill(3.15, 4.5, 34, 0.28);
      run([1175, 932, 880, 784, 587, 622, 880, 1175], 3.7, 0.11, 0.12, 1.2);
    },
    fx_kraken: () => {
      // Wasser steigt, Auftauchen, Arme greifen zu, Schlag auf den Tisch, Tinte, Abtauchen
      noise(0, 1.4, 0.4, 'lowpass', 300, { to: 900, a: 0.9 });
      osc('sine', 44, 0, 5.9, 0.16, { to: 56, a: 0.8, hold: 0.8 });
      for (let i = 0; i < 34; i++) {
        const f = 240 + R() * 380;
        osc('sine', f, 0.15 + R() * 5.9, 0.07 + R() * 0.08, 0.11, { to: f * 2.1, a: 0.01 });
      }
      thud(1.3, 0.9, 56);
      noise(1.3, 0.9, 0.7, 'bandpass', 1500, { to: 380, a: 0.03, q: 0.5 });
      for (const [f, g] of [
        [86, 52],
        [129, 74]
      ])
        osc('sawtooth', f, 1.45, 0.95, 0.12, { to: g, a: 0.15, cut: [320, 900], wet: 1 });
      [1.55, 1.72, 1.9, 2.25, 2.43].forEach(t => noise(t, 0.4, 0.26, 'bandpass', 380, { to: 1500, a: 0.16 }));
      for (let i = 0; i < 5; i++) {
        const t = 2.67 + i * 0.22;
        osc('sine', 480 + R() * 160, t, 0.1, 0.2, { to: 170, a: 0.004 });
        noise(t, 0.06, 0.3, 'bandpass', 900, { q: 1.5 });
        clack(t + 0.03, 0.35);
        clack(t + 0.09, 0.25);
      }
      noise(3.45, 0.42, 0.45, 'bandpass', 320, { to: 1600, a: 0.3 });
      osc('sawtooth', 70, 3.45, 0.5, 0.1, { to: 150, a: 0.35, cut: [300, 900] });
      thud(3.95, 1.2, 46);
      thud(3.97, 0.7, 80);
      noise(3.95, 1.2, 0.95, 'lowpass', 3000, { to: 140, wet: 1 });
      for (let i = 0; i < 7; i++) {
        const t = 4.11 + i * 0.055;
        osc('sine', 700 - i * 40, t, 0.08, 0.13, { to: 170, a: 0.003 });
        noise(t, 0.09, 0.26, 'bandpass', 800, { to: 300 });
      }
      spill(4.55, 5.65, 38, 0.36);
      bloom([330, 440, 554, 659], 4.7, 0.06, 0.1);
      noise(5.5, 1.2, 0.4, 'bandpass', 1100, { to: 200, a: 0.3 });
      osc('sine', 420, 5.9, 0.7, 0.09, { to: 90, a: 0.1 });
    },
    fx_phoenix: () => {
      // das Ei pocht und reißt, Explosion, Schrei, Vorbeiflug, Sturzflug, Flügel
      for (let i = 0; i < 6; i++) {
        thud(0.4 + i * 0.19, 0.35 + i * 0.1, 60 + i * 3);
        wood(1500 + R() * 700, 0.45 + i * 0.15, 0.35);
        noise(0.45 + i * 0.15, 0.04, 0.25, 'highpass', 3000);
      }
      noise(0.1, 1.4, 0.4, 'bandpass', 220, { to: 1900, a: 1.15, q: 0.7 });
      osc('sine', 98, 0.3, 1.2, 0.2, { to: 294, a: 1 });
      thud(1.5, 1.15, 52);
      noise(1.5, 1.4, 0.85, 'lowpass', 2600, { to: 140, wet: 1 });
      noise(1.5, 0.35, 0.4, 'highpass', 2600);
      noise(1.6, 1.3, 0.35, 'bandpass', 700, { to: 1500, a: 0.3, q: 0.6 });
      for (const [f, g, v] of [
        [1050, 2350, 0.15],
        [2100, 4700, 0.05],
        [1575, 3500, 0.036]
      ]) {
        osc('sine', f, 2.28, 0.26, v, { to: g, a: 0.04, wet: 1 });
        osc('sine', g, 2.52, 0.6, v, { to: f * 1.1, a: 0.02, wet: 1 });
      }
      [1.95, 2.3, 2.7, 3].forEach(t => noise(t, 0.28, 0.42, 'bandpass', 620, { to: 160, a: 0.08 }));
      noise(3.25, 1.15, 0.95, 'bandpass', 260, { to: 1300, a: 0.5, q: 0.5 });
      noise(3.55, 0.7, 0.6, 'lowpass', 500, { to: 160, a: 0.15 });
      osc('triangle', 70, 3.3, 0.95, 0.25, { to: 48, a: 0.4 });
      osc('sine', 2900, 4.4, 0.6, 0.08, { to: 700, a: 0.2, wet: 1 });
      noise(4.4, 0.6, 0.45, 'bandpass', 3000, { to: 500, a: 0.5 });
      thud(5, 1.2, 48);
      noise(5, 1.3, 0.8, 'lowpass', 3000, { to: 110, wet: 1 });
      noise(5.05, 1.9, 0.26, 'bandpass', 900, { to: 500, a: 0.1, q: 0.5 });
      for (let i = 0; i < 26; i++) noise(5.2 + R() * 1.7, 0.025, 0.17, 'bandpass', 1500 + R() * 2200, { q: 2 });
      bloom([392, 494, 587, 784, 988], 5.08, 0.06, 0.14);
      spill(5.15, 6.3, 26, 0.3);
      run([784, 988, 1175, 1568], 5.7, 0.11, 0.11, 1.2);
    },
    /* Feiertage */
    fx_xmas: () => {
      // Glöckchen aus der Ferne, dicht vorbei, Geschenke, der Baum wächst, „Jingle Bells“ (1857) als Spieluhr
      const schelle = (t, v) => {
        for (const f of [2637, 3136, 3951]) osc('sine', f * (1 + R() * 0.004), t, 0.14, v, { a: 0.002 });
        noise(t, 0.03, v, 'highpass', 6000);
      };
      for (let i = 0; i < 28; i++) {
        const t = 0.5 + i * 0.135;
        schelle(
          t,
          (t < 2.3 ? 0.035 * Math.sin(((t - 0.4) / 2) * 3.1) + 0.012 : 0.085 * Math.sin(Math.min(1, (t - 2.3) / 1.9) * 3.05) + 0.008)
            * (i % 2 ? 0.65 : 1)
        );
      }
      pad([262, 330, 392], 0.2, 3.4, 0.035);
      noise(0, 4, 0.06, 'bandpass', 600, { to: 900, a: 1, q: 1.5 });
      noise(2.35, 1.45, 0.5, 'bandpass', 300, { to: 1300, a: 0.6, q: 0.6 });
      for (let i = 0; i < 12; i++) thud(2.5 + i * 0.1, 0.3, 130);
      [2.95, 3.17, 3.39].forEach((t, i) => {
        for (const [f, v] of [
          [147, 0.2],
          [294, 0.1],
          [440, 0.06]
        ])
          osc('triangle', f * (1 - i * 0.04), t, 0.19, v, { to: f * 0.85, a: 0.03, cut: [500, 1100] });
        noise(t, 0.1, 0.08, 'bandpass', 900, { a: 0.03 });
      });
      [2.85, 3.05, 3.2, 3.35, 3.5, 3.65].forEach(t => {
        thud(t + 0.42, 0.25, 140);
        wood(360 + R() * 200, t + 0.42, 0.25);
      });
      run([392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319], 3.85, 0.09, 0.12, 0.8);
      swish(3.85, 0.95, 0.25, 500, 3200);
      bloom([523, 659, 784, 1047, 1319], 4.85, 0.03, 0.13);
      thud(4.85, 0.5, 80);
      spill(5.25, 6.3, 22, 0.26);
      let z = 5.05;
      for (const [f, d] of [
        [659, 0.16],
        [659, 0.16],
        [659, 0.32],
        [659, 0.16],
        [659, 0.16],
        [659, 0.32],
        [659, 0.16],
        [784, 0.16],
        [523, 0.24],
        [587, 0.08],
        [659, 0.5]
      ]) {
        mallet(f * 2, z, 0.16, 0.7);
        mallet(f, z, 0.09, 0.5);
        schelle(z, 0.03);
        z += d;
      }
      for (let i = 0; i < 16; i++) glint(4.9 + R() * 1.9, 0.05);
    },
    fx_midnight: () => {
      // drei Schläge, Mitternacht, Korken, Sekt, Raketen, Gläser
      for (let i = 0; i < 3; i++) {
        for (const [f, v, d] of [
          [131, 0.3, 1.3],
          [196, 0.32, 1.1],
          [392, 0.14, 0.9],
          [523, 0.08, 0.6]
        ])
          osc('sine', f, i, d, v, { a: 0.004, wet: 1 });
        thud(i, 0.5 + i * 0.15, 70);
        wood(1100, i + 0.25, 0.22);
        wood(900, i + 0.5, 0.28);
        wood(1100, i + 0.75, 0.22);
      }
      osc('triangle', 196, 2.3, 0.7, 0.08, { to: 392, a: 0.5 });
      for (const [f, v, d] of [
        [131, 0.4, 2.6],
        [262, 0.34, 2.4],
        [523, 0.16, 1.8],
        [659, 0.1, 1.4]
      ])
        osc('sine', f, 3, d, v, { a: 0.004, wet: 1 });
      for (const t of [3, 3.06]) {
        osc('sine', 240, t, 0.09, 0.5, { to: 900, a: 0.002 });
        noise(t, 0.06, 0.7, 'bandpass', 1100, { q: 1.3 });
      }
      noise(3.03, 1.7, 0.3, 'highpass', 4200, { a: 0.05 });
      for (let i = 0; i < 24; i++) osc('sine', 1400 + R() * 1800, 3.1 + R() * 1.7, 0.04, 0.035, { to: 3400, a: 0.004 });
      const knall = (t, v) => {
        noise(t, 0.5, 0.5 * v, 'lowpass', 1000, { to: 80, wet: 1 });
        thud(t, 0.5 * v, 72);
        for (let k = 0; k < 5; k++) noise(t + 0.15 + R() * 0.6, 0.018, 0.14 * v, 'bandpass', 3200 + R() * 2400, { q: 3 });
      };
      for (let i = 0; i < 17; i++) {
        const t = 3.3 + i * 0.14 + (i > 3 ? 0.75 : 0);
        osc('sine', 600 + R() * 200, t, 0.43, 0.03, { to: 1900 + R() * 500, a: 0.1 });
        knall(t + 0.45, 0.55 + (i % 3) * 0.12);
      }
      osc('sine', 300, 3.7, 0.45, 0.07, { to: 2100, a: 0.2 });
      knall(4.15, 1.25);
      thud(4.16, 0.9, 50);
      run([523, 659, 784, 1047, 1319, 1568], 4.2, 0.09, 0.15, 1.1);
      for (const [f, v] of [
        [2794, 0.15],
        [4110, 0.1],
        [5588, 0.05]
      ])
        osc('sine', f, 4.76, 1.1, v, { a: 0.002, wet: 1 });
      hands(3.2, 7.6, 130, 0.17);
      run([784, 880, 1047, 1319, 1047, 1319, 1568], 5.7, 0.15, 0.12, 0.8);
    },
    fx_eggs: () => {
      // das Riesenei hüpft herein, wackelt, reißt; Küken, Würfe, Hasensprünge, Schlüpfen
      noise(0, 1.5, 0.22, 'lowpass', 260, { to: 160, a: 0.3 });
      [0.3, 0.62, 0.94, 1.26].forEach((t, i) => {
        thud(t, 0.85 - i * 0.14, 84);
        wood(210 + i * 30, t, 0.5 - i * 0.08);
        osc('sine', 260 + i * 60, t + 0.04, 0.22, 0.09, { to: 520 + i * 60, a: 0.03 });
      });
      for (let i = 0; i < 12; i++) wood(260 + (i % 2) * 60, 1.55 + 0.8 * Math.pow(i / 12, 0.8), 0.2 + i * 0.02);
      for (let i = 0; i < 8; i++) noise(1.82 + i * 0.075, 0.03, 0.3, 'highpass', 2600);
      osc('triangle', 200, 1.8, 0.64, 0.06, { to: 700, a: 0.5 });
      const piep = (t, v = 1, h = 1) => {
        const f = (2100 + R() * 500) * h;
        osc('sine', f, t, 0.08, 0.11 * v, { to: f * 1.4, a: 0.006 });
        osc('sine', f * 1.3, t + 0.085, 0.07, 0.08 * v, { to: f * 0.95, a: 0.004 });
      };
      thud(2.45, 0.9, 68);
      noise(2.45, 0.4, 0.6, 'bandpass', 2200, { to: 600, q: 0.5 });
      bloom([523, 659, 784, 1047], 2.48, 0.04, 0.13);
      [2.6, 2.85, 3.78, 5.08, 6.3].forEach(t => {
        piep(t, 1.5, 0.62);
        piep(t + 0.2, 1.3, 0.66);
      });
      [523, 587, 659, 784, 659, 784, 880, 1047, 880, 784, 1047, 1175, 1319, 1047].forEach((f, i) => mallet(f, 2.7 + i * 0.24, 0.13, 0.5));
      pad([262, 330, 392], 2.6, 3.9, 0.035);
      for (let i = 0; i < 10; i++) {
        const t = 2.7 + (i % 5) * 0.1 + (i > 4 ? 0.5 : 0);
        swish(t, 0.4, 0.1, 900, 2200);
        osc('sine', 520, t + 0.5, 0.09, 0.13, { to: 180, a: 0.003 });
      }
      for (let i = 0; i < 6; i++) osc('triangle', 190 + i * 14, 3.66 + i * 0.333, 0.24, 0.15, { to: 430 + i * 20, a: 0.01, cut: [500, 1400] });
      for (let i = 0; i < 7; i++) {
        wood(520 + i * 40, 4.3 + i * 0.14, 0.3);
        noise(5.15 + i * 0.15, 0.035, 0.3, 'highpass', 2600);
        piep(5.25 + i * 0.15, 0.8);
        piep(5.9 + R() * 0.7, 0.5);
      }
      spill(4.55, 5.7, 20, 0.28);
      for (let i = 0; i < 14; i++) glint(2.6 + R() * 3.5, 0.04);
    },
    fx_ghosts: () => {
      // Donner, Fledermäuse, Geister, Knochenhand, der Kürbis lacht
      const donner = (t, v) => {
        noise(t, 0.08, 0.5 * v, 'highpass', 1800, { q: 0.4 });
        noise(t, 1.4, 0.75 * v, 'lowpass', 1300, { to: 55, wet: 1 });
        thud(t, 0.6 * v, 58);
      };
      noise(0, 7.2, 0.17, 'bandpass', 380, { to: 760, a: 2, q: 2.5, wet: 1 });
      donner(0.35, 0.8);
      donner(1.95, 0.6);
      donner(4.1, 1);
      for (let i = 0; i < 44; i++) {
        const t = 1 + i * 0.04;
        noise(t, 0.035, 0.1 + 0.16 * Math.sin((i / 44) * 3.1), 'bandpass', 900 + R() * 600, { q: 1.5 });
        if (i % 6 === 0) osc('sine', 5200, t, 0.05, 0.03, { to: 4300, a: 0.005 });
      }
      for (const [t, f, g] of [
        [1.5, 420, 820],
        [2.15, 760, 400],
        [2.8, 480, 900],
        [3.4, 820, 340]
      ])
        for (const k of [1, 1.012, 1.5]) osc('sine', f * k, t, 0.95, k > 1.2 ? 0.03 : 0.09, { to: g * k, a: 0.3, hold: 0.5, wet: 1 });
      [147, 156, 147, 139, 147, 208].forEach((f, i) => {
        mallet(f, 0.5 + i * 0.33, 0.24, 0.6);
        mallet(f * 2, 0.5 + i * 0.33, 0.08, 0.4);
      });
      thud(2.5, 0.9, 62);
      noise(2.5, 0.5, 0.5, 'bandpass', 700, { to: 250, q: 0.6 });
      for (let i = 0; i < 9; i++) {
        wood(1300 + R() * 900, 2.7 + i * 0.075, 0.28);
        noise(2.7 + i * 0.075, 0.015, 0.2, 'bandpass', 2600, { q: 3 });
      }
      noise(3.35, 0.6, 0.2, 'bandpass', 500, { to: 900, a: 0.2 });
      spill(3.95, 4.3, 14, 0.35);
      thud(4.12, 1, 50);
      for (let i = 0; i < 7; i++) {
        const t = 4.83 + i * 0.23,
          k = 1 - i * 0.035;
        for (const [f, v] of [
          [165, 0.2],
          [247, 0.11],
          [330, 0.09],
          [660, 0.035]
        ])
          osc('sawtooth', f * k, t, 0.17, v * 0.62, { to: f * k * 0.72, a: 0.02, cut: [500, 1500], wet: 1 });
        noise(t, 0.1, 0.14, 'bandpass', 800, { a: 0.02 });
      }
      for (const f of [73, 147, 175, 220]) osc('triangle', f, 4.15, 2.5, 0.06, { a: 0.2, hold: 0.8, cut: [300, 800], wet: 1 });
      spill(4.95, 6.5, 34, 0.3);
      noise(6.65, 0.7, 0.35, 'bandpass', 900, { to: 300, a: 0.1 });
      mallet(147, 6.7, 0.22, 1);
      mallet(208, 6.7, 0.14, 1);
    },
    /* Boss-Auftritte, Zeiten passend zu auftritt.js */
    boss_kalle: () => {
      dunkel();
      for (const [t, d] of [
        [0.72, 0.08],
        [0.9, 0.08]
      ])
        noise(t, d, 0.1, 'bandpass', 2600, { q: 3 });
      osc('triangle', 100, 0.98, 5, 0.018, { hold: 0.9, a: 0.05, cut: [500, 900] });
      thud(1.75, 0.8, 120);
      noise(1.75, 0.1, 0.4, 'lowpass', 900);
      osc('triangle', 330, 1.82, 0.34, 0.05, { to: 210, a: 0.08, cut: [500, 900] });
      osc('triangle', 230, 2.3, 0.4, 0.04, { to: 300, a: 0.1, cut: [500, 900] });
      [
        [131, 1.95],
        [98, 2.35],
        [131, 2.75],
        [98, 3.15],
        [131, 3.55],
        [98, 3.95],
        [131, 4.35]
      ].forEach(([f, t]) => {
        mallet(f, t, 0.3, 0.4);
        pad([262, 330, 392], t + 0.2, 0.16, 0.035);
      });
      run([392, 440, 523, 659, 523], 2.75, 0.13, 0.1, 0.35);
      for (const t of [2.55, 2.8, 3.05]) {
        noise(t, 0.32, 0.12, 'bandpass', 900, { to: 1500, a: 0.1 });
        for (const f of [2093, 3180, 4310]) osc('sine', f, t + 0.36, 0.5, 0.06, { a: 0.002, wet: 1 });
      }
      wumm(3.3);
      for (let i = 0; i < 26; i++) {
        glint(3.35 + i * 0.07, 0.05);
        if (i % 2) clack(3.4 + i * 0.07, 0.09);
      }
      hands(3.5, 5.9, 60, 0.14);
    },
    boss_sina: () => {
      dunkel();
      for (let i = 0; i < 12; i++) wood(i % 2 ? 1250 : 1500, 0.5 + i * 0.5, 0.16);
      for (let i = 0; i < 7; i++) {
        osc('sine', 700 + i * 90, 0.95 + i * 0.09, 0.12, 0.05, { to: 1900 + i * 60, a: 0.01 });
        osc('sine', 1700 - i * 110, 3 + i * 0.08, 0.1, 0.045, { to: 500, a: 0.005 });
      }
      osc('triangle', 110, 1.1, 1.9, 0.03, { a: 0.3, hold: 0.8, cut: [300, 500] });
      [
        [147, 1.2],
        [175, 1.5],
        [208, 1.8],
        [175, 2.1],
        [147, 2.4],
        [139, 2.7]
      ].forEach(([f, t]) => mallet(f, t, 0.26, 0.35));
      noise(1.78, 0.72, 0.22, 'bandpass', 1700, { to: 600, a: 0.1, q: 1.4 });
      thud(2.56, 0.22, 110);
      swish(2.98, 0.16, 0.5, 900, 2800);
      run([1175, 1397, 1760, 2349], 3.06, 0.05, 0.09, 0.7);
      pad([147, 175, 220, 277], 3.3, 2.4, 0.05);
      wumm(3.3);
      for (let i = 0; i < 9; i++) glint(3.5 + i * 0.28, 0.05);
    },
    boss_aurelio: () => {
      dunkel();
      for (let i = 0; i < 19; i++) {
        const t = 0.97 + 1 * Math.pow(i / 19, 0.8);
        wood(420 + (i % 3) * 40, t, 0.32);
        clack(t, 0.08);
      }
      thud(1.98, 0.7, 100);
      thud(2.06, 0.5, 86);
      noise(1.99, 0.07, 0.4, 'lowpass', 1300);
      osc('triangle', 82, 2.08, 0.95, 0.2, { to: 55, a: 0.15, hold: 0.6, cut: [180, 420] });
      noise(2.08, 0.9, 0.16, 'lowpass', 260, { a: 0.2 });
      pad([131, 196, 262, 330, 392], 2.45, 3, 0.06);
      bloom([523, 659, 784, 1047], 2.5, 0.1, 0.11);
      spill(2.75, 5, 60, 0.26);
      wumm(3.3);
      run([784, 988, 1175, 1568], 3.35, 0.09, 0.1, 1);
    },
    boss_blanche: () => {
      dunkel();
      for (let i = 0; i < 15; i++) wood(760 + i * 45, 0.7 + i * 0.055, 0.16);
      swish(1.45, 0.7, 0.3, 500, 2200);
      for (let i = 0; i < 8; i++) {
        const t = 1.9 + i * 0.23;
        clack(t, 0.3);
        wood(1050, t, 0.12);
        if (i % 2 === 0) {
          thud(t, 0.4, 76);
          pad([220, 277, 330], t + 0.115, 0.1, 0.03);
        }
        noise(t + 0.115, 0.04, 0.1, 'highpass', 5200);
      }
      for (let i = 0; i < 17; i++) {
        const t = 1.95 + R() * 3.6;
        noise(t, 0.02, 0.16, 'highpass', 3200);
        noise(t + 0.05, 0.03, 0.12, 'bandpass', 2400);
      }
      wumm(3.3);
      swish(3.45, 0.3, 0.3, 800, 4200);
      bloom([1047, 1319, 1568, 2093], 3.7, 0.08, 0.09);
      pad([220, 277, 330, 415], 3.7, 2.2, 0.045);
      for (let i = 0; i < 16; i++) glint(3.75 + i * 0.11, 0.04);
      hands(3.9, 6.2, 90, 0.15);
    },
    boss_magnus: () => {
      dunkel();
      noise(0.65, 2.05, 0.4, 'lowpass', 70, { to: 230, a: 1.5 });
      osc('sine', 55, 0.7, 2, 0.22, { to: 82, a: 0.9, hold: 0.8 });
      for (const [f, v] of [
        [1568, 0.035],
        [1976, 0.025],
        [2349, 0.02]
      ])
        osc('sine', f, 1, 1.68, v, { a: 0.7, hold: 0.9, wet: 1 });
      for (let i = 0; i < 11; i++) glint(1 + i * 0.13, 0.05);
      for (let i = 0; i < 9; i++) {
        const t = 2.15 + Math.pow(i / 9, 0.7) * 0.5;
        noise(t, 0.035, 0.4, 'highpass', 2600);
        osc('sine', 2600 + R() * 1600, t, 0.07, 0.07, { a: 0.002 });
      }
      thud(2.7, 1, 64);
      noise(2.7, 1.7, 0.75, 'lowpass', 5200, { to: 180, wet: 1 });
      for (let i = 0; i < 46; i++) glint(2.72 + 2 * Math.pow(R(), 1.6), 0.1 * R() + 0.03);
      pad([87, 131, 175, 208, 262], 2.95, 1.3, 0.07);
      pad([98, 147, 196, 247, 294, 392], 4.05, 2.2, 0.07);
      wumm(3.3);
      thud(4.05, 0.8, 70);
    },
    /* ---------- Nachtgäste: Auftritte ---------- */
    boss_casanova: () => {
      dunkel();
      noise(0.7, 6.4, 0.05, 'lowpass', 420, { a: 1 });
      for (let i = 0; i < 6; i++) noise(1.1 + i * 0.42, 0.5, 0.1, 'bandpass', 520, { to: 900, a: 0.2, q: 0.8 }); // Ruderschläge
      const zupf = (f, t, v = 0.16) => {
        mallet(f, t, v, 0.5);
        osc('triangle', f, t, 0.16, v * 0.5, { a: 0.003, cut: [2600, 700] });
      };
      // Barkarole im Sechsachteltakt
      [
        [220, 330, 440, 523, 440, 330],
        [196, 294, 392, 494, 392, 294],
        [175, 262, 349, 440, 349, 262]
      ].forEach((l, k) => l.forEach((f, i) => zupf(f, 0.95 + k * 0.78 + i * 0.13, i ? 0.1 : 0.18)));
      [
        [659, 0.95, 0.5],
        [784, 1.47, 0.3],
        [740, 1.73, 0.5],
        [659, 2.25, 0.3],
        [587, 2.51, 0.6]
      ].forEach(([f, t, d]) => osc('triangle', f, t, d, 0.07, { a: 0.05, hold: 0.7, cut: [900, 1800], wet: 1 }));
      wumm(3.3);
      bloom([440, 554, 659, 880], 3.35, 0.09, 0.1);
      pad([110, 165, 220, 277], 3.4, 2.6, 0.05);
      for (let i = 0; i < 16; i++) glint(3.5 + i * 0.16, 0.035);
      run([880, 1109, 1319], 5.6, 0.12, 0.08, 0.6);
    },
    boss_capot: () => {
      dunkel();
      noise(0.5, 6.8, 0.075, 'highpass', 3600, { a: 0.6 }); // Regen
      noise(0.5, 6.8, 0.05, 'bandpass', 1500, { a: 0.6 });
      osc('triangle', 62, 0.8, 1.45, 0.2, { to: 48, a: 0.3, hold: 0.8, cut: [160, 260] }); // Motor
      for (let i = 0; i < 18; i++) thud(0.95 + i * 0.066 * (1 + i * 0.012), 0.12, 70);
      osc('triangle', 262, 1.12, 0.2, 0.13, { to: 392, a: 0.03, cut: [900, 1500] }); // Hupe
      osc('triangle', 392, 1.32, 0.4, 0.13, { to: 247, a: 0.02, cut: [1400, 700] });
      osc('sine', 1500, 2.0, 0.24, 0.035, { to: 1150, a: 0.05 });
      noise(2.3, 1.5, 0.6, 'lowpass', 420, { to: 80, a: 0.02, wet: 1 }); // Donner
      thud(2.62, 0.4, 110);
      // gezupfter Bass
      [
        [73, 2.75],
        [87, 3.05],
        [98, 3.6],
        [104, 3.9],
        [110, 4.2],
        [98, 4.5],
        [87, 4.8],
        [73, 5.1],
        [73, 5.7]
      ].forEach(([f, t]) => {
        osc('triangle', f, t, 0.34, 0.3, { a: 0.006, cut: [700, 180] });
        mallet(f * 2, t, 0.1, 0.24);
      });
      for (let i = 0; i < 9; i++) noise(3.6 + i * 0.3 + (i % 2) * 0.06, 0.05, 0.11, 'highpass', 4200); // Besen
      wumm(3.3);
      spill(3.36, 4.9, 34, 0.2);
      pad([147, 175, 220, 262], 4.2, 1.5, 0.04);
    },
    boss_baba: () => {
      dunkel();
      noise(0.6, 6.6, 0.05, 'bandpass', 480, { a: 1, q: 1.5 });
      for (const t of [1.05, 1.4, 1.75, 2.1]) {
        thud(t, 0.75, 68);
        noise(t, 0.12, 0.3, 'lowpass', 700);
        for (let i = 0; i < 3; i++) wood(320 + R() * 160, t + 0.04 + i * 0.045, 0.12); // die Balken klappern
      }
      thud(2.47, 0.9, 58);
      osc('triangle', 190, 2.58, 0.36, 0.06, { to: 310, a: 0.06, cut: [700, 1500] }); // Türangel
      osc('triangle', 250, 2.66, 0.28, 0.04, { to: 420, a: 0.06, cut: [700, 1500] });
      for (let i = 0; i < 34; i++) {
        const t = 1.4 + i * 0.16 + R() * 0.08,
          f = 220 + R() * 260;
        osc('sine', f, t, 0.09, 0.07, { to: f * 2.1, a: 0.01 }); // blubbern
      }
      [
        [311, 1.25],
        [370, 1.42],
        [466, 1.6],
        [440, 1.95],
        [311, 2.3]
      ].forEach(([f, t]) => mallet(f * 2, t, 0.1, 0.5));
      wumm(3.3);
      pad([78, 117, 156, 185, 233], 3.35, 2.8, 0.06);
      run([622, 740, 932, 880, 740, 622], 3.6, 0.13, 0.1, 0.6);
      for (let i = 0; i < 6; i++) osc('triangle', 720 - i * 34, 5.5 + i * 0.13, 0.09, 0.07, { to: 600 - i * 30, a: 0.01, cut: [1200, 2200] }); // Kichern
    },
    boss_raisputin: () => {
      dunkel();
      noise(0.5, 6.8, 0.16, 'bandpass', 420, { to: 760, a: 1.2, q: 1.6 }); // Sturm
      noise(0.9, 2, 0.1, 'bandpass', 900, { to: 500, a: 0.8, q: 2 });
      for (const t of [1.35, 1.6, 1.85, 2.1]) noise(t, 0.12, 0.2, 'bandpass', 1200, { to: 400, a: 0.02 });
      osc('sine', 55, 0.9, 1.9, 0.2, { to: 73, a: 0.7, hold: 0.8 });
      for (const t of [2.05, 2.45]) {
        thud(t, 0.6, 62);
        thud(t + 0.16, 0.35, 56);
      }
      for (let i = 0; i < 12; i++) {
        const t = 2.25 + Math.pow(i / 12, 0.7) * 0.55;
        noise(t, 0.03, 0.32, 'highpass', 2800);
        osc('sine', 2300 + R() * 1500, t, 0.06, 0.05, { a: 0.002 });
      }
      thud(2.85, 1, 60);
      noise(2.85, 1.5, 0.7, 'lowpass', 5200, { to: 200, wet: 1 });
      for (let i = 0; i < 44; i++) glint(2.87 + 1.9 * Math.pow(R(), 1.6), 0.09 * R() + 0.03);
      wumm(3.3);
      pad([73, 110, 147, 175, 220], 3.35, 1.7, 0.07);
      pad([65, 98, 131, 156, 196], 5.05, 1.9, 0.07);
      for (const t of [3.35, 5.05])
        for (const [q, v] of [
          [1, 0.22],
          [2.4, 0.07],
          [3.9, 0.035]
        ])
          osc('sine', 98 * q, t, 2.4, v, { a: 0.005, wet: 1 }); // Glocke
    },
    boss_caesar: () => {
      dunkel();
      const horn = (l, t, d, v = 0.07) =>
        l.forEach(f => {
          osc('triangle', f, t, d, v, { a: 0.03, hold: 0.75, cut: [600, 2600], wet: 1 });
          osc('sine', f * 2, t, d, v * 0.35, { a: 0.04, hold: 0.7 });
        });
      noise(0.7, 6.4, 0.075, 'bandpass', 760, { a: 1.2, q: 0.7 }); // Menge
      horn([392], 0.95, 0.12);
      horn([392], 1.1, 0.12);
      horn([392], 1.25, 0.12);
      horn([392, 523], 1.4, 0.42);
      horn([392], 1.86, 0.12);
      horn([523, 659], 2.0, 0.3);
      horn([523, 659, 784], 2.32, 0.8, 0.06);
      for (let i = 0; i < 26; i++) clack(1.36 + i * 0.036, 0.13);
      thud(2.32, 0.7, 84);
      for (let i = 0; i < 8; i++) thud(1.7 + i * 0.2, 0.22, 96); // Schritte
      wumm(3.3);
      for (let i = 0; i < 5; i++) {
        thud(3.42 + i * 0.045, 0.3, 120);
        glint(3.42 + i * 0.045, 0.07);
      }
      noise(3.35, 2.6, 0.26, 'bandpass', 900, { to: 640, a: 0.3, q: 0.6 });
      hands(3.4, 6.6, 110, 0.15);
      horn([262, 392, 523, 659], 3.5, 1.5, 0.05);
      horn([294, 440, 587, 698], 5.1, 0.4, 0.045);
      horn([262, 392, 523, 784], 5.5, 1.3, 0.05);
    },
    boss_schatten: () => {
      dunkel();
      osc('sine', 49, 0.6, 5.8, 0.16, { a: 1.2, hold: 0.8 });
      // Spieluhr, die langsamer wird
      [
        [1319, 0.95],
        [1175, 1.2],
        [1047, 1.47],
        [1175, 1.78],
        [988, 2.14]
      ].forEach(([f, t]) => {
        osc('sine', f, t, 0.9, 0.1, { a: 0.003, wet: 1 });
        osc('sine', f * 2.76, t, 0.2, 0.025, { a: 0.002 });
      });
      for (const t of [1.7, 2.1, 2.45, 2.75]) {
        thud(t, 0.5, 60);
        thud(t + 0.13, 0.28, 54);
      }
      for (let i = 0; i < 7; i++) noise(2.2 + R() * 0.45, 0.03 + R() * 0.03, 0.16, 'bandpass', 700 + R() * 2600, { q: 4 }); // Störung
      osc('sine', 988, 2.3, 0.6, 0.05, { to: 415, a: 0.05, wet: 1 });
      for (let i = 0; i < 8; i++) noise(2.5 + i * 0.045, 0.03, 0.3, 'highpass', 3000);
      thud(2.95, 1, 58);
      noise(2.95, 1.3, 0.6, 'highpass', 1600, { to: 4200, wet: 1 });
      for (let i = 0; i < 50; i++) glint(2.96 + 1.7 * Math.pow(R(), 1.7), 0.1 * R() + 0.03);
      wumm(3.3);
      pad([58, 87, 117, 123, 175], 3.35, 3.2, 0.06);
      osc('sine', 932, 3.6, 2.6, 0.018, { to: 880, a: 0.8, hold: 0.6, wet: 1 });
      for (let i = 0; i < 4; i++) noise(4 + i * 0.6, 0.45, 0.05, 'bandpass', 1900 + R() * 900, { a: 0.18, q: 3 }); // Flüstern
    },
    /* Nachtgäste: Regeln im Duell */
    n_koffer: () => {
      clack(0, 0.5);
      thud(0.05, 0.35, 120);
      spill(0.02, 0.35, 5, 0.3);
      noise(0.4, 0.03, 0.4, 'bandpass', 1900, { q: 2 });
    },
    n_beute: () => {
      noise(0, 0.03, 0.5, 'bandpass', 1900, { q: 2 });
      noise(0.1, 0.03, 0.5, 'bandpass', 2300, { q: 2 });
      osc('triangle', 210, 0.14, 0.26, 0.07, { to: 340, a: 0.05, cut: [700, 1400] });
      bloom([523, 659, 784, 1047], 0.36, 0.07, 0.13);
      spill(0.38, 1.6, 26, 0.34);
    },
    n_karte: () => {
      swish(0, 0.16, 0.6, 900, 2400);
      run([659, 831, 988, 1319], 0.12, 0.09, 0.13, 0.7);
      noise(0.62, 0.06, 0.24, 'bandpass', 2400, { q: 3 }); // Kuss
      osc('sine', 1400, 0.62, 0.07, 0.06, { to: 2300, a: 0.01 });
    },
    n_kessel: () => {
      for (let i = 0; i < 18; i++) {
        const t = i * 0.075 + R() * 0.03,
          f = 200 + R() * 260 + i * 14;
        osc('sine', f, t, 0.1, 0.13, { to: f * 2.2, a: 0.01 });
      }
      noise(0, 1.4, 0.14, 'bandpass', 420, { to: 1500, a: 0.5, q: 1.2 });
      run([466, 622, 740, 932], 1.05, 0.08, 0.13, 0.7);
      noise(1.32, 0.5, 0.3, 'highpass', 2600, { a: 0.02 });
      for (let i = 0; i < 10; i++) glint(1.34 + i * 0.05, 0.06);
    },
    n_legion: () => {
      const h = (l, t, d) => l.forEach(f => osc('triangle', f, t, d, 0.12, { a: 0.03, hold: 0.75, cut: [700, 2800], wet: 1 }));
      h([392], 0, 0.11);
      h([392], 0.14, 0.11);
      h([392, 523], 0.28, 0.24);
      h([523, 659, 784], 0.56, 0.7);
      for (let i = 0; i < 6; i++) thud(i * 0.18, 0.4, 92);
    },
    n_spiegel: () => {
      osc('sine', 1865, 0, 1.6, 0.13, { a: 0.003, wet: 1 });
      osc('sine', 1865 * 1.005, 0, 1.6, 0.1, { a: 0.003, wet: 1 });
      osc('sine', 1865 * 2.76, 0, 0.4, 0.04, { a: 0.002 });
      noise(0.05, 0.9, 0.16, 'bandpass', 2600, { to: 700, a: 0.35, q: 2 });
      osc('sine', 98, 0.1, 1.3, 0.24, { a: 0.3, hold: 0.6 });
    },
    n_tod: () => {
      thud(0, 0.8, 70);
      noise(0, 1.3, 0.3, 'lowpass', 900, { to: 120, a: 0.02 });
      osc('triangle', 220, 0.05, 1.2, 0.12, { to: 55, a: 0.02, cut: [700, 200] });
    },
    n_leben: () => {
      for (const t of [0, 0.7, 1.2, 1.55]) {
        thud(t, 0.6 + t * 0.2, 62);
        thud(t + 0.15, 0.4, 56);
      }
      noise(0.2, 1.7, 0.24, 'bandpass', 300, { to: 1300, a: 1.3, q: 1.4 });
      thud(1.9, 1, 58);
      pad([73, 110, 147, 175, 220], 1.88, 1.8, 0.1);
      for (let i = 0; i < 22; i++) glint(1.92 + R() * 0.9, 0.07);
    },
    n_frei: () => {
      for (let i = 0; i < 9; i++) wood(520 + i * 70, i * 0.06, 0.22);
      clack(0.6, 0.6);
      thud(0.64, 0.7, 92);
      bloom([523, 659, 784, 1047, 1319], 0.72, 0.09, 0.15);
      pad([131, 196, 262, 330, 392], 0.72, 2.2, 0.08);
      spill(0.8, 2.4, 30, 0.22);
      for (let i = 0; i < 14; i++) glint(0.8 + i * 0.1, 0.07);
    },
    lose: () => {
      mallet(294, 0, 0.17, 0.6);
      mallet(247, 0.2, 0.16, 0.9);
    }
  };
  const fire = (k, x, rate = 1) => {
    if (k.startsWith('boss_') || k === 'swell') {
      cut();
      LANE = long = lane();
    }
    AMP = LOUD[k] || 1;
    RATE = rate;
    try {
      SOUND[k](x);
    } catch (e) {}
    LANE = null;
    AMP = RATE = 1;
  };
  /* Nach Sperrbildschirm, Anruf oder App-Wechsel steht die Tonausgabe still. Manche Handys melden dann sogar „läuft“, obwohl die Uhr steht.
     Deshalb: aufwecken und den Ton nachholen, wenn es schnell genug geht */
  let late = null,
    fixed = 0,
    clock = { at: 0, t: -1 };
  const frozen = () => {
    const n = Date.now(),
      t = AC.currentTime,
      f = n - clock.at > 250 && t === clock.t;
    if (t !== clock.t) clock = { at: n, t };
    return f;
  };
  const flush = () => {
    if (AC.state !== 'running' || !late) return;
    const l = late;
    late = null;
    if (Date.now() - l.at < 700) fire(l.k, l.x, l.rate);
  };
  function play(k, x, rate = 1) {
    if (!level || !AC || !SOUND[k]) return;
    const run = AC.state === 'running';
    if (run && !frozen()) return fire(k, x, rate);
    const n = Date.now();
    if (run && n - fixed < 4000) return fire(k, x, rate);
    /* gerade erst neu gestartet */ if (run) fixed = n;
    late = { k, x, rate, at: n };
    try {
      (run ? AC.suspend().then(() => AC.resume()) : AC.resume()).then(flush, () => {});
    } catch (e) {}
  }
  /* Aufnahme zu einem langen Klang (Boss-Stimme): vorab laden, dann auf derselben Spur abspielen. ab: Sekunden nach dem Start */
  const CLIP = {},
    load = url =>
      (CLIP[url] =
        CLIP[url]
        || fetch(url)
          .then(r => (r.ok ? r.arrayBuffer() : Promise.reject()))
          .catch(() => {
            delete CLIP[url];
            return null;
          }));
  async function clip(url, ab, v = 1) {
    if (!AC || !level) return;
    const my = long,
      t0 = AC.currentTime,
      raw = await load(url);
    if (!raw || !my) return;
    let b;
    try {
      b = await AC.decodeAudioData(raw.slice(0));
    } catch (e) {
      return;
    }
    if (long !== my) return;
    const x = AC.createBufferSource(),
      g = AC.createGain(),
      when = t0 + ab;
    x.buffer = b;
    g.gain.value = v;
    x.connect(g);
    g.connect(my.dry);
    if (when > AC.currentTime) x.start(when);
    else if (AC.currentTime - when < 0.8) x.start();
  }
  /* Mehrere Aufnahmen auf einer gemeinsamen Uhr (Film der geheimen Runde): liste = [[url, Sekunde, Lautstärke]]. Liefert { zeit(), stop(s) } oder null ohne Ton */
  async function spur(liste) {
    if (!AC || !level) return null;
    const roh = await Promise.all(liste.map(x => load(x[0]))),
      buf = await Promise.all(roh.map(r => (r ? AC.decodeAudioData(r.slice(0)).catch(() => null) : null)));
    if (!buf[0]) return null;
    if (AC.state !== 'running') {
      try {
        await Promise.race([AC.resume(), new Promise(r => setTimeout(r, 300))]);
      } catch (e) {}
      if (AC.state !== 'running') return null;
    }
    cut();
    const my = (long = lane()),
      t0 = AC.currentTime + 0.08,
      alle = [];
    buf.forEach((b, i) => {
      if (!b) return;
      const x = AC.createBufferSource(),
        g = AC.createGain();
      x.buffer = b;
      g.gain.value = liste[i][2] === undefined ? 1 : liste[i][2];
      x.connect(g).connect(my.dry);
      x.start(t0 + liste[i][1]);
      alle.push(x);
    });
    return {
      zeit: () => AC.currentTime - t0,
      stop: (s = 0.5) => {
        if (long === my) long = null;
        my.dry.gain.setValueAtTime(1, AC.currentTime);
        my.dry.gain.linearRampToValueAtTime(0.0001, AC.currentTime + s);
        alle.forEach(x => {
          try {
            x.stop(AC.currentTime + s + 0.05);
          } catch (e) {}
        });
      }
    };
  }
  /* Kurze Aufnahme (Publikum): ohne v nur vorab laden, mit v abspielen. Gibt eine Funktion zum Ausblenden zurück */
  const SAMP = {};
  function sample(url, v) {
    if (!SAMP[url]) SAMP[url] = load(url);
    if (!v || !level || !AC) return null;
    let off = false,
      g = null,
      x = null;
    SAMP[url]
      .then(async raw => {
        if (!raw) {
          delete SAMP[url];
          return;
        }
        if (raw.byteLength !== undefined && !(raw instanceof AudioBuffer)) {
          const b = await AC.decodeAudioData(raw.slice(0));
          SAMP[url] = Promise.resolve(b);
          raw = b;
        }
        if (off || AC.state !== 'running') return;
        x = AC.createBufferSource();
        g = AC.createGain();
        x.buffer = raw;
        g.gain.value = v;
        x.connect(g).connect(BUS.input);
        x.start();
      })
      .catch(() => {});
    return () => {
      off = true;
      if (!g) return;
      const t = AC.currentTime;
      g.gain.setValueAtTime(g.gain.value, t);
      g.gain.linearRampToValueAtTime(0, t + 0.35);
      try {
        x.stop(t + 0.4);
      } catch (e) {}
    };
  }
  function volume(v) {
    level = v;
    if (BUS) BUS.gain.setTargetAtTime(loud(v), AC.currentTime, 0.02);
  }
  // Zum Testen: Ton ohne Lautsprecher berechnen
  async function render(k, v, sec = 5, x, wait = 0) {
    const keep = [AC, BUS, WET, level];
    level = v;
    build(new OfflineAudioContext(1, 44100 * sec, 44100));
    const c = AC,
      mine = [AC, BUS, WET, level],
      go = () => {
        AMP = LOUD[k] || 1;
        SOUND[k](x);
        AMP = 1;
      };
    if (wait)
      c.suspend(wait).then(() => {
        const other = [AC, BUS, WET, level];
        [AC, BUS, WET, level] = mine;
        go();
        [AC, BUS, WET, level] = other;
        c.resume();
      });
    else go();
    [AC, BUS, WET, level] = keep;
    return (await c.startRendering()).getChannelData(0);
  } // wait: erst nach so vielen Sekunden Stille, wie im echten Spiel
  root.Sound = {
    get ctx() {
      return AC;
    },
    wake,
    play,
    cut,
    load,
    clip,
    spur,
    vorab: load,
    sample,
    volume,
    render,
    KINDS: Object.keys(SOUND)
  };
})(globalThis);
