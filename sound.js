/* Alle Töne entstehen im Browser, ohne Dateien. Ein Regler (0 bis 100) steuert die Gesamtlautstärke. */
(function (root) {
  'use strict';
  let AC = null, BUS = null, WET = null, level = 70;
  const loud = v => Math.pow(Math.max(0, Math.min(100, v)) / 100, 1.7) * .95; // gleichmäßig empfundene Stufen
  function build(ctx) {
    AC = ctx; BUS = AC.createGain(); BUS.gain.value = loud(level);
    const c = AC.createDynamicsCompressor(); c.threshold.value = -16; c.ratio.value = 6; c.attack.value = .004; c.release.value = .22; c.connect(BUS); BUS.connect(AC.destination); BUS.input = c;
    const n = Math.floor(AC.sampleRate * 1.5), b = AC.createBuffer(2, n, AC.sampleRate); for (let k = 0; k < 2; k++) { const a = b.getChannelData(k); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    WET = AC.createConvolver(); WET.buffer = b; const g = AC.createGain(); g.gain.value = .32; WET.connect(g).connect(c); // Raumklang
  }
  function wake() { if (!AC) try { build(new (window.AudioContext || window.webkitAudioContext)()); } catch (e) {} if (AC && AC.state === 'suspended') AC.resume(); }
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
  const bell = (f, t, v = .13, d = 1) => { osc('sine', f, t, d, v, { wet: 1 }); osc('sine', f * 2.76, t, d * .45, v * .34); osc('sine', f * 5.4, t, d * .2, v * .14); };
  const coin = (t, v = .07) => { const r = .93 + R() * .16; osc('square', 1976 * r, t, .05, v * .4); osc('triangle', 2637 * r, t + .012, .26, v, { wet: 1 }); osc('sine', 5274 * r, t + .012, .1, v * .45); };
  const rain = (a, b, n, v) => { for (let i = 0; i < n; i++) coin(a + (b - a) * Math.pow(i / n, .9) + R() * .05, v * (.6 + R() * .5)); };
  const brass = (f, t, d, v = .1) => { for (const det of [-7, 6]) osc('sawtooth', f, t, d, v, { det, a: .025, hold: .65, cut: [420, 2900], wet: 1 }); osc('triangle', f / 2, t, d, v * .8, { a: .02, hold: .6 }); };
  const chord = (l, t, d, v) => l.forEach(f => brass(f, t, d, v));
  const boom = (t, v = .6) => { osc('sine', 128, t, .75, v, { to: 34 }); noise(t, .22, v * .5, 'lowpass', 420); };
  const crash = (t, v = .16, d = 1.9) => { noise(t, d, v, 'highpass', 5200, { wet: 1 }); noise(t, .35, v * .8, 'bandpass', 3200); };
  const clap = (a, b, n, v) => { for (let i = 0; i < n; i++) { const q = i / n; noise(a + (b - a) * q + R() * .04, .045 + R() * .03, v * Math.sin(Math.min(1, q * 1.6 + .25) * 3.1) ** 1 * (.5 + R() * .6) + .001, 'bandpass', 1100 + R() * 1500, { q: 1.6 }); } }; // Applaus
  const run = (l, t, step, v, d) => l.forEach((f, i) => bell(f, t + i * step, v, d));
  const SOUND = {
    card: () => noise(0, .09, 1.5, 'bandpass', 2600), deal: () => { for (let i = 0; i < 6; i++) noise(i * .09, .06, .6, 'bandpass', 2400 + i * 120); },
    chip: () => { for (const [f, t, v] of [[3100, 0, .3], [3900, .045, .24], [3400, .1, .18]]) osc('triangle', f, t, .06, v); noise(0, .03, .25, 'highpass', 4000); },
    Check: () => { osc('sine', 150, 0, .08, .36); osc('sine', 140, .11, .08, .3); noise(0, .03, .1, 'lowpass', 700); noise(.11, .03, .08, 'lowpass', 700); }, Fold: () => noise(0, .2, 1.1, 'bandpass', 1100, { to: 500 }), turn: () => { bell(880, 0, .07, .35); bell(1175, .09, .07, .45); },
    allin: () => { boom(0, .6); boom(.24, .42); chord([110, 165, 220], .02, .7, .06); noise(0, .7, .07, 'bandpass', 500, { to: 3800, a: .5 }); },
    win: () => { rain(0, .3, 4, .1); run([784, 1047, 1319], .05, .085, .12, .8); },
    win2: () => { boom(0, .25); run([523, 659, 784, 1047, 1319], 0, .075, .12, .9); chord([262, 330, 392], .36, .75, .035); rain(.3, 1.25, 10, .09); },
    win3: () => { boom(0, .35); for (const t of [0, .14, .28]) chord([392, 494], t, .13, .06); boom(.43, .6); crash(.43); chord([262, 392, 523, 659], .43, 1.15, .05); run([1047, 1319, 1568, 2093], .6, .09, .09, 1); rain(.6, 2.3, 20, .08); clap(.7, 2.7, 60, .1); },
    big: () => { for (let i = 0; i < 18; i++) noise(i * .038, .05, .03 + i * .009, 'bandpass', 1900, { q: .7 }); noise(0, .72, .12, 'bandpass', 400, { to: 5200, a: .6 }); boom(.72, .75); crash(.72, .2, 2.6);
      chord([349, 440, 523], .72, .32, .06); chord([392, 494, 587], 1.05, .32, .06); boom(1.4, .55); crash(1.4, .13); chord([262, 392, 523, 659, 784], 1.4, 1.5, .046); run([1047, 1319, 1568, 2093, 2637, 2093, 2637], 1.5, .1, .085, 1.2); rain(1.4, 3.6, 30, .08); clap(1.5, 4.1, 90, .11); },
    level: () => { noise(0, .45, .07, 'bandpass', 700, { to: 6000, a: .35 }); run([523, 659, 784, 1047, 1319, 1568], 0, .06, .1, .7); chord([523, 659, 784], .4, .55, .03); bell(2093, .42, .1, 1.3); },
    bonus: () => { coin(0, .12); coin(.09, .1); bell(1319, .05, .1, .6); bell(1760, .15, .1, .8); },
    open: () => { noise(0, .42, .2, 'bandpass', 350, { to: 5200, a: .28 }); for (let i = 0; i < 6; i++) bell(1568 + R() * 1600, .22 + i * .05, .04, .5); },
    buy: () => { noise(0, .04, .25, 'highpass', 3000); noise(.07, .03, .2, 'highpass', 2500); bell(2093, .09, .13, .9); bell(2637, .12, .1, .9); rain(.12, .35, 3, .06); },
    tick: () => { osc('square', 1450 + R() * 200, 0, .03, .2); noise(0, .015, .35, 'highpass', 3500); }, land: () => { boom(0, .4); bell(1568, .02, .14, .7); },
    lose: () => { osc('triangle', 311, 0, .32, .12, { cut: [500, 900], wet: 1 }); osc('triangle', 247, .2, .6, .12, { to: 233, cut: [400, 800], wet: 1 }); }
  };
  const play = k => { if (level && AC && AC.state !== 'suspended' && SOUND[k]) try { SOUND[k](); } catch (e) {} };
  function volume(v) { level = v; if (BUS) BUS.gain.setTargetAtTime(loud(v), AC.currentTime, .02); }
  // Zum Testen: Ton ohne Lautsprecher berechnen
  async function render(k, v, sec = 5) { const keep = [AC, BUS, WET, level]; level = v; build(new OfflineAudioContext(1, 44100 * sec, 44100)); const c = AC; SOUND[k](); [AC, BUS, WET, level] = keep; return (await c.startRendering()).getChannelData(0); }
  root.Sound = { wake, play, volume, render, KINDS: Object.keys(SOUND) };
})(globalThis);
