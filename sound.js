/* Alle Töne entstehen im Browser, ohne Dateien. Ein Regler (0 bis 100) steuert die Gesamtlautstärke. */
(function (root) {
  'use strict';
  let AC = null, BUS = null, WET = null, level = 70;
  const loud = v => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.7) * 1.15; // gleichmäßig empfundene Stufen
  function build(ctx) {
    AC = ctx; BUS = AC.createGain(); BUS.gain.value = loud(level);
    const c = AC.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 6; c.attack.value = .004; c.release.value = .22; const soft = AC.createBiquadFilter(); soft.type = 'lowpass'; soft.frequency.value = 10500; soft.Q.value = .5; c.connect(soft).connect(BUS); BUS.connect(AC.destination); BUS.input = c;
    const n = Math.floor(AC.sampleRate * 1.5), b = AC.createBuffer(2, n, AC.sampleRate); for (let k = 0; k < 2; k++) { const a = b.getChannelData(k); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    WET = AC.createConvolver(); WET.buffer = b; const g = AC.createGain(); g.gain.value = .26; WET.connect(g).connect(c); // Raumklang
  }
  function wake() { if (!AC) try { build(new (window.AudioContext || window.webkitAudioContext)()); } catch (e) {} if (AC && AC.state !== 'running') AC.resume(); }
  const out = (g, wet) => { g.connect(BUS.input); if (wet) g.connect(WET); };
  // Grundton: o = {to: Zielton, a: Anschwellen, cut: [Filter von, bis], wet: Hall, hold: Halten}
  function osc(type, f, t, d, v, o = {}) {
    const x = AC.createOscillator(), g = AC.createGain(), s = AC.currentTime + t, a = o.a || .004; x.type = type; x.frequency.setValueAtTime(f, s); if (o.to) x.frequency.exponentialRampToValueAtTime(o.to, s + d); if (o.det) x.detune.value = o.det;
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + a); if (o.hold) g.gain.setValueAtTime(v, s + Math.max(a, d * o.hold)); g.gain.exponentialRampToValueAtTime(.0001, s + d);
    if (o.cut) { const q = AC.createBiquadFilter(); q.type = 'lowpass'; q.Q.value = 1.2; q.frequency.setValueAtTime(o.cut[0], s); q.frequency.linearRampToValueAtTime(o.cut[1], s + Math.min(.09, d / 2)); q.frequency.linearRampToValueAtTime(o.cut[0] * 1.4, s + d); x.connect(q).connect(g); } else x.connect(g);
    out(g, o.wet); x.start(s); x.stop(s + d + .02);
  }
  let hush = null;
  function noise(t, d, v, type, f, o = {}) {
    if (!hush || hush.sampleRate !== AC.sampleRate) { const n = AC.sampleRate * 2; hush = AC.createBuffer(1, n, AC.sampleRate); const a = hush.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; }
    const x = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(), s = AC.currentTime + t; x.buffer = hush; x.loop = true; q.type = type; q.Q.value = o.q || .8; q.frequency.setValueAtTime(f, s); if (o.to) q.frequency.exponentialRampToValueAtTime(o.to, s + d);
    g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + (o.a || .003)); g.gain.exponentialRampToValueAtTime(.0001, s + d); x.connect(q).connect(g); out(g, o.wet); x.start(s, Math.random()); x.stop(s + d + .02);
  }
  const R = Math.random;
  // Klangfarben: weich und warm, keine Rechteck- oder rohen Sägezahntöne, kaum etwas über 6 kHz
  const mallet = (f, t, v = .2, d = .7) => { osc('sine', f, t, d, v, { a: .006, wet: 1 }); osc('sine', f * 2, t, d * .5, v * .22, { a: .005 }); osc('sine', f * 3.93, t, d * .13, v * .16, { a: .003 }); };   // Marimba
  const pad = (l, t, d, v = .05) => l.forEach((f, i) => { for (const det of [-5, 5]) osc('triangle', f, t, d, v, { det: det + i, a: Math.min(.22, d * .3), hold: .6, cut: [380, 1150], wet: 1 }); });                             // warmer Teppich
  const clack = (t, v = .3) => { const r = .9 + R() * .22; noise(t, .022, v * 1.5, 'bandpass', 2100 * r, { q: 2.2 }); osc('sine', 1650 * r, t, .035, v * .32, { a: .002 }); osc('sine', 2540 * r, t, .026, v * .2, { a: .002 }); osc('sine', 3700 * r, t, .016, v * .09, { a: .002 }); };   // Tonchips
  const glint = (t, v) => { const f = 4300 + R() * 3300; osc('sine', f, t, .05 + R() * .05, v, { a: .002 }); osc('sine', f * 1.19, t, .04, v * .5, { a: .002 }); };                             // heller Schimmer der Chips
  const wood = (f, t, v) => { osc('sine', f, t, .06, v, { a: .002 }); osc('sine', f * 3, t, .035, v * .3, { a: .002 }); osc('sine', f * 5, t, .02, v * .14, { a: .002 }); };                     // Holzticken
  const bloom = (l, t, step, v) => l.forEach((f, i) => { osc('sine', f, t + i * step, 1.15 - i * .1, v, { a: .03, hold: .25, wet: 1 }); osc('triangle', f / 2, t + i * step, .9, v * .35, { a: .04, cut: [300, 800] }); osc('sine', f * 2.01, t + i * step, .4, v * .12, { a: .02 }); });   // weicher, aufblühender Akkord
  const spill = (a, b, n, v) => { for (let i = 0; i < n; i++) { const t = a + (b - a) * Math.pow(i / n, .85) + R() * .035, q = .45 + R() * .55; clack(t, v * q); glint(t + .004, v * q * .34); glint(t + .03 + R() * .05, v * q * .2); } };                     // Chips fallen auf den Stapel
  const thud = (t, v = .5, f = 92) => { osc('sine', f, t, .42, v, { to: 44, a: .006 }); noise(t, .09, v * .35, 'lowpass', 260, { a: .004 }); };
  const swish = (t, d, v, f, to) => noise(t, d, v, 'bandpass', f, { to, a: d * .35, q: .7 });
  const hands = (a, b, n, v) => { for (let i = 0; i < n; i++) { const q = i / n; noise(a + (b - a) * q + R() * .05, .05 + R() * .03, v * Math.sin(Math.min(1, q * 1.4 + .22) * 3.1) * (.5 + R() * .5) + .001, 'bandpass', 850 + R() * 850, { q: 1.2, a: .004 }); } };   // ferner Applaus
  /* Klopfen auf den Holztisch: Schwingungen einer dicken Platte [Hz, Stärke, Abklingzeit in ms], angestoßen von zwei, drei Knöcheln kurz nacheinander.
     Tonlage, Ausklang und Abstand sind an Messwerte echter Klopfaufnahmen angelehnt. Einmal gerechnet, danach nur noch abgespielt */
  const PLATE = [[96, .30, 20], [148, .62, 19], [217, .95, 19], [288, 1, 18], [371, .92, 17], [463, .86, 15], [588, .80, 13], [742, .70, 11], [905, .68, 9], [1130, .62, 7.500], [1420, .50, 6], [1790, .30, 5], [2300, .13, 4]];
  let KNOCKS = null;
  function knocks() {
    if (KNOCKS && KNOCKS.rate === AC.sampleRate) return KNOCKS; const sr = AC.sampleRate, n = Math.floor(sr * .42); KNOCKS = []; KNOCKS.rate = sr;
    for (let k = 0; k < 4; k++) {
      const dry = new Float32Array(n), tips = [[0, 1], [.0016 + R() * .0012, .55], [.0042 + R() * .002, .28]], modes = PLATE.map(([f, a, d]) => [f * (.985 + R() * .03), a * (.8 + R() * .4), d / 1000]);
      for (const [at, v] of tips) { const o = Math.floor(at * sr); let lp = 0, l2 = 0; const ph = modes.map(() => R() * .9);
        for (let i = 0; i < n - o; i++) { const t = i / sr, rise = 1 - Math.exp(-t / .00045); let y = 0; if (t < .16) for (let m = 0; m < modes.length; m++) { const q = modes[m]; y += q[1] * Math.exp(-t / q[2]) * Math.sin(6.2832 * q[0] * t + ph[m]); }
          if (t < .04) { lp += .3 * (R() * 2 - 1 - lp); l2 += .3 * (lp - l2); y += l2 * 3.200 * Math.exp(-t / .0035); } dry[i + o] += y * rise * v; } }
      const b = AC.createBuffer(1, n, sr), a = b.getChannelData(0); let top = 0, w = 0, h = 0, h2 = 0; // dazu ein paar frühe Rückwürfe und ein leiser Nachhall vom Raum
      for (let i = 0; i < n; i++) { let e = 0; for (const [d, g] of [[.0113, .16], [.0191, .11], [.0307, .08], [.0473, .05]]) { const j = i - Math.floor(d * sr); if (j >= 0) e += dry[j] * g; } w += .22 * (e - w); const t = i / sr; h += .07 * (R() * 2 - 1 - h); h2 += .07 * (h - h2); a[i] = (dry[i] + w + (t > .006 ? h2 * 2.600 * Math.exp(-t / .065) : 0)) * Math.min(1, (n - i) / (sr * .03)); top = Math.max(top, Math.abs(a[i])); }
      for (let i = 0; i < n; i++) a[i] /= top; KNOCKS.push(b);
    }
    return KNOCKS;
  }
  const knock = (t, v, pitch = 1) => { const l = knocks(), x = AC.createBufferSource(), g = AC.createGain(); x.buffer = l[Math.floor(R() * l.length)]; x.playbackRate.value = pitch * (.98 + R() * .04); g.gain.value = v; x.connect(g); out(g); x.start(AC.currentTime + t); };
  const run = (l, t, step, v, d) => l.forEach((f, i) => mallet(f, t + i * step, v, d));
  const SOUND = {
    card: () => { swish(0, .12, .9, 900, 2300); noise(.075, .03, .35, 'lowpass', 900); }, deal: () => { for (let i = 0; i < 6; i++) swish(i * .09, .085, .5, 950 + i * 60, 2100); },
    chip: () => { glint(.01, .07); glint(.06, .05); clack(0, .42); clack(.05, .3); clack(.11, .22); }, Check: () => { const p = .94 + R() * .12; knock(.16, .5, p); knock(.35, .4, p); }, crate: () => { thud(0, .34, 150); thud(.13, .26, 140); }, Fold: () => swish(0, .24, .75, 1300, 420),
    turn: () => { mallet(392, 0, .15, .45); mallet(523, .11, .15, .6); },
    allin: () => { thud(0, .75, 80); thud(.26, .5, 74); pad([110, 165, 220], .02, 1, .05); spill(.08, .5, 9, .3); },
    win: () => { run([523, 659, 784], 0, .09, .2, .7); spill(.12, .42, 5, .26); },
    win2: () => { thud(0, .28); run([392, 523, 659, 784, 1047], 0, .08, .19, .85); pad([262, 330, 392], .1, 1.3, .045); spill(.3, 1.15, 13, .28); },
    win3: () => { thud(0, .5); pad([131, 196, 262, 330, 392], 0, 2.3, .05); run([262, 330, 392, 523, 659, 784, 1047], .05, .075, .18, 1); run([784, 1047, 1319], .78, .11, .13, 1.1); spill(.5, 2.1, 26, .27); hands(.7, 2.9, 80, .16); },
    big: () => { pad([175, 220, 262, 349], 0, .95, .055); swish(0, .8, .25, 300, 1800); thud(.85, .75, 84); pad([196, 247, 294, 392], .85, .85, .06); thud(1.6, .85, 88); pad([131, 196, 262, 330, 392, 523], 1.6, 2.6, .05); run([523, 659, 784, 1047, 784, 1047, 1319], 1.65, .1, .17, 1.1); run([1047, 1319, 1568], 2.5, .12, .1, 1.3); spill(1.5, 3.5, 34, .27); hands(1.7, 4.5, 130, .19); },
    level: () => { run([392, 494, 587, 784, 988, 1175], 0, .07, .17, .8); pad([392, 494, 587], .35, 1.1, .045); },
    bonus: () => { mallet(659, 0, .18, .5); mallet(880, .09, .18, .8); clack(.02, .2); clack(.12, .16); },
    open: () => { swish(0, .45, .4, 260, 1700); bloom([523, 659, 784, 1047], .1, .11, .12); }, tap: () => { noise(0, .1, .6, 'bandpass', 650, { to: 1500, q: .6, a: .03 }); noise(.06, .04, .17, 'lowpass', 500, { a: .006 }); } /* Umschalten: leises Kartenwischen */, buy: () => { clack(0, .4); clack(.06, .3); mallet(784, .05, .17, .5); mallet(1047, .14, .17, .8); },
    tick: () => wood(640 + R() * 30, 0, .5), land: () => { thud(0, .5); bloom([784, 988, 1175], 0, .05, .1); },
    /* Siegeffekte */
    fx_confetti: () => { thud(0, .7, 96); noise(0, .16, .5, 'bandpass', 1500, { to: 500, q: .5 }); thud(.32, .4, 104); noise(.32, .12, .3, 'bandpass', 1700, { to: 600, q: .5 }); swish(.05, .7, .16, 700, 2600); hands(.3, 2.2, 46, .13); },
    fx_hearts: () => { for (const t of [0, .77, 1.54]) { thud(t, .55, 66); thud(t + .19, .38, 60); } run([523, 659, 784, 988, 1047], .25, .16, .13, 1.1); pad([262, 330, 392], .3, 1.9, .03); },
    fx_coins: () => { spill(.15, 1.9, 34, .3); for (let i = 0; i < 12; i++) glint(.2 + i * .13, .09); run([784, 988, 1175, 1568], 1.500, .07, .1, .9); },
    fx_cards: () => { for (let i = 0; i < 17; i++) swish(i * .1, .085, .2 + .1 * Math.sin(i), 800 + i * 70, 2400 + i * 60); swish(1.900, .7, .26, 500, 2800); },
    fx_bolt: () => { for (const [t, v] of [[.2, .7], [.53, .6], [.93, 1]]) { noise(t, .07, .6 * v, 'highpass', 1800, { q: .4 }); noise(t + .01, 1.200 * v, .75 * v, 'lowpass', 1500, { to: 70, wet: 1 }); thud(t + .02, .8 * v, 70); } noise(1.200, 1.100, .22, 'lowpass', 320, { to: 60, a: .2 }); },
    fx_firework: () => { for (let i = 0; i < 9; i++) { const t = i * .3 + .06; osc('sine', 500 + R() * 200, t, .48, .035, { to: 1500 + R() * 500, a: .1 }); noise(t + .5, .5, .42, 'lowpass', 900, { to: 90, wet: 1 }); thud(t + .5, .42, 72); for (let k = 0; k < 9; k++) noise(t + .72 + R() * .6, .018, .1, 'bandpass', 3200 + R() * 2200, { q: 3 }); } },
    fx_gold: () => { bloom([523, 659, 784, 1047], 0, .12, .1); pad([131, 196, 262, 330], 0, 2.900, .05); for (let i = 0; i < 38; i++) glint(.2 + R() * 2.800, .05 + R() * .05); run([1047, 1319, 1568, 2093], 1.100, .1, .08, 1.200); },
    fx_ufo: () => { for (let i = 0; i < 15; i++) osc('sine', i % 2 ? 430 : 330, i * .19, .2, .085, { to: i % 2 ? 330 : 430, a: .04, hold: .7, wet: 1 }); osc('triangle', 110, 0, 3.600, .06, { to: 90, a: .3, hold: .8 }); osc('sine', 260, .85, 1, .1, { to: 900, a: .2, wet: 1 }); osc('sine', 900, 2.600, .9, .1, { to: 260, a: .1, wet: 1 }); spill(2.900, 3.700, 12, .26); swish(3.700, .7, .25, 400, 2600); },
    fx_dragon: () => { swish(0, .9, .3, 200, 900); osc('triangle', 96, .95, 1.500, .34, { to: 48, a: .12, hold: .5, cut: [240, 700], wet: 1 }); osc('triangle', 71, .97, 1.400, .3, { to: 40, a: .14, hold: .5, cut: [200, 520] }); noise(.95, 1.500, .4, 'lowpass', 420, { to: 150, a: .15, wet: 1 }); noise(1.100, 1.900, .28, 'bandpass', 700, { to: 1100, a: .3, q: .5 }); for (let i = 0; i < 20; i++) noise(1.200 + R() * 1.800, .03, .12, 'bandpass', 900 + R() * 1200, { q: 2 }); swish(3.300, 1.200, .26, 1000, 260); },
    fx_hole: () => { osc('sine', 210, 0, 1.900, .22, { to: 30, a: .3, hold: .6 }); noise(0, 1.880, .3, 'lowpass', 140, { to: 1500, a: 1.400 }); osc('sine', 900, .4, 1.450, .05, { to: 90, a: .4, wet: 1 }); thud(1.900, 1, 58); noise(1.900, 1.300, .6, 'lowpass', 1800, { to: 60, wet: 1 }); bloom([523, 784, 1047, 1568], 2.600, .1, .11); for (let i = 0; i < 16; i++) glint(2.400 + R() * 1.400, .06); },
    lose: () => { mallet(294, 0, .17, .6); mallet(247, .2, .16, .9); }
  };
  const play = k => { if (level && AC && AC.state !== 'suspended' && SOUND[k]) try { SOUND[k](); } catch (e) {} };
  function volume(v) { level = v; if (BUS) BUS.gain.setTargetAtTime(loud(v), AC.currentTime, .02); }
  // Zum Testen: Ton ohne Lautsprecher berechnen
  async function render(k, v, sec = 5) { const keep = [AC, BUS, WET, level]; level = v; build(new OfflineAudioContext(1, 44100 * sec, 44100)); const c = AC; SOUND[k](); [AC, BUS, WET, level] = keep; return (await c.startRendering()).getChannelData(0); }
  root.Sound = { get ctx() { return AC; }, wake, play, volume, render, KINDS: Object.keys(SOUND) };
})(globalThis);
