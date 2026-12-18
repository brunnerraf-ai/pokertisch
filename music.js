/* Hintergrundmusik: spielt die Stücke aus musik/ abwechselnd, bei jedem Start in anderer Reihenfolge.
   Neue Stücke: Datei in app/musik legen und hier eintragen. */
(function (root) {
  'use strict';
  const LIST = { ruhig: ['ruhig1.m4a', 'ruhig2.m4a'], stimme: ['stimme1.m4a', 'stimme2.m4a'] };
  LIST.beides = LIST.ruhig.flatMap((x, i) => [x, LIST.stimme[i]]).concat(LIST.stimme.slice(LIST.ruhig.length)).filter(Boolean); // abwechselnd
  let kind = 'aus', vol = 40, ac = null, gain = null, el = null, no = Math.floor(Math.random() * 12), playing = '', pause = 0, misses = 0;
  const loud = v => Math.pow(v / 100, 1.6) * 1.4;
  function src() { el.src = 'musik/' + LIST[kind][no % LIST[kind].length]; playing = kind; }
  const go = () => { const p = el.play(); if (p) p.then(() => { misses = 0; }, () => {}); };
  function start(ctx) { // bei jedem Antippen aufrufen: Handys erlauben Musik erst nach einer Berührung
    if (kind === 'aus' || !vol || document.hidden || !ctx) return;
    if (!el) {
      el = new Audio(); el.preload = 'none'; ac = ctx; gain = ctx.createGain(); gain.gain.value = 0; ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination); // über den Regler, weil iPhones el.volume ignorieren
      el.onended = () => { no++; src(); go(); }; el.onerror = () => { if (++misses < 4 && kind !== 'aus') { no++; setTimeout(() => { if (kind !== 'aus') { src(); go(); } }, 4000); } };
    }
    clearTimeout(pause); if (playing !== kind) src(); if (el.paused) { if (misses >= 4) misses = 0; go(); } gain.gain.setTargetAtTime(loud(vol), ac.currentTime, .5);
  }
  function rest() { if (!el) return; gain.gain.setTargetAtTime(0, ac.currentTime, .12); clearTimeout(pause); pause = setTimeout(() => el.pause(), 500); }
  function set(k, v) { const other = k !== kind; kind = LIST[k] ? k : 'aus'; vol = Math.max(0, Math.min(100, v)); if (!el) return; if (kind === 'aus' || !vol) return rest(); if (other) { // passt das laufende Stück auch zur neuen Auswahl, läuft es einfach weiter
      const i = LIST[kind].indexOf(el.src.split('/').pop()); if (i >= 0) { no = i; playing = kind; } else if (!el.paused) { no++; src(); go(); } } gain.gain.setTargetAtTime(loud(vol), ac.currentTime, .08); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (el) { clearTimeout(pause); el.pause(); } } else start(ac); }); // App im Hintergrund: Ruhe
  root.Music = { LIST, set, start, get state() { return { kind, vol, playing: !!el && !el.paused, file: el ? el.src.split('/').pop() : '', at: el ? el.currentTime : 0, gain: gain ? gain.gain.value : 0 }; } };
})(globalThis);
