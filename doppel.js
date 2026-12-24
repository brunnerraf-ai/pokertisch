/* Doppelgänger: ein Bot, der so spielt wie du. Kennt keine Anzeige.
   Aus deinen gespielten Händen (memory.js) werden sechs Zahlen: wie viele Hände du spielst und erhöhst, wie viel Druck du nach dem Flop machst, wie oft du aussteigst, wie oft du ohne Paar setzt, wie gut du entscheidest.
   Daraus rechnet bot() die Werte eines Bots (siehe bots.js), der auf genau diese Zahlen kommt. Die Umrechnung FIT ist an 1.162 zufälligen Bots mit je 900 Händen gemessen (werkzeug/doppel_eichen.js). */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    B = node ? require('./bots.js') : root.Bots;
  const NEED = 60; // so viele echte Hände braucht er mindestens
  const FIT = [
    [
      -0.04, 1.1, -0.06, 0.12, 0.26, -0.08, -0.0, -0.05, -0.11, -0.09, 0.75, -0.01, -0.03, 0.17, -0.02, 0.02, 0.08, -0.0, -0.11, -0.17, 0.11, 0.0,
      -0.39, 0.04, 0.0, 0.09, -0.01, -0.0
    ],
    [
      0.56, -2.45, 6.75, -0.23, -0.34, -0.17, -0.0, 2.52, -6.75, 0.17, 0.64, -0.17, -0.04, 0.05, -0.04, -2.5, -0.07, 0.06, 0.01, -0.3, 0.57, 0.08,
      0.83, 0.03, -0.05, 0.3, 0.01, -0.0
    ],
    [
      -0.4, 0.47, -0.47, 1.53, -0.07, 0.63, -0.02, -0.29, 0.22, 1.7, -0.83, -2.42, 0.05, 0.23, 0.19, 0.1, 0.56, 0.01, 1.24, -0.69, -4.98, 0.19, 0.73,
      0.68, -0.17, 0.83, -0.1, 0.01
    ],
    [
      0.07, -0.12, 0.04, -0.52, 0.03, -0.1, -0.02, 0.0, 0.06, 0.17, -0.0, 0.73, 0.02, 0.18, -0.37, -0.1, -0.49, -0.03, 0.66, 0.22, 3.91, 0.06, -0.12,
      -1.04, -0.01, -1.25, 0.24, 0.03
    ],
    [
      0.98, 0.37, -0.55, -0.04, -4.72, 0.21, 0.13, 0.01, 0.79, -0.17, -0.16, 0.29, 0.09, -0.36, 0.29, -0.2, -0.07, -0.04, 0.41, 0.25, -0.89, 0.01,
      4.97, -0.0, -0.18, -0.26, 0.04, 0.03
    ]
  ];
  const LOW = [0.09, 0.02, 0.26, 0.02, 0.02],
    HIGH = [0.76, 0.45, 0.65, 0.41, 0.32]; // Bereich, in dem gemessen wurde
  const MEAN = [0.42, 0.17, 0.47, 0.17, 0.18],
    clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const REF = 0.239; // so viele Hände spielt der Trainer am 6er-Tisch. Spielst du an kleineren oder größeren Tischen, wird umgerechnet
  /* Zahlen aus dem Gedächtnis. Jüngere Wochen zählen mehr, wenige Hände werden zur Mitte gezogen */
  function stats(M) {
    const s = { n: 0, vp: 0, pf: 0, rvp: 0, ag: 0, ca: 0, fo: 0 },
      q = { n: 0, sc: 0 },
      keys = Object.keys((M && M.w) || {}).sort(),
      last = keys[keys.length - 1];
    let real = 0;
    for (const k of keys) {
      const w = M.w[k],
        f = Math.pow(0.85, Math.round((new Date(last) - new Date(k)) / 6048e5));
      if (w.s) {
        for (const x in s) s[x] += (w.s[x] || 0) * f;
        real += w.s.n || 0;
      }
      q.n += (w.n || 0) * f;
      q.sc += (w.sc === undefined ? w.g || 0 : w.sc) * f;
    }
    const me = (M && M.me) || [],
      pull = (a, n, m, k) => (a + m * k) / (n + k),
      wide = clamp(pull(s.rvp, s.n, REF, 20) / REF, 0.65, 2.4),
      act = s.ag + s.ca + s.fo;
    return {
      n: Math.round(real),
      v: [
        clamp(pull(s.vp, s.n, MEAN[0] * wide, 15) / wide, 0, 1),
        clamp(pull(s.pf, s.n, MEAN[1] * wide, 15) / wide, 0, 1),
        pull(s.ag, act, MEAN[2], 15),
        pull(s.fo, s.fo + s.ca, MEAN[3], 12),
        pull(me[5] || 0, me[4] || 0, MEAN[4], 12)
      ],
      sc: pull(q.sc, q.n, 0.84, 40)
    };
  }
  // Kurzform zum Verschicken: Hände-Spielt-Erhöht-Druck-Ausstieg-Blufft-Richtig, nur Ziffern und Striche
  function code(M) {
    const s = stats(M);
    return s.n < NEED
      ? ''
      : [Math.min(99999, s.n)]
          .concat(
            s.v.map(x => Math.min(99, Math.round(x * 100))),
            Math.min(99, Math.round(s.sc * 100))
          )
          .join('-');
  }
  const LEVEL = [0.79, 0.845, 0.875, 0.892],
    levelOf = sc => LEVEL.filter(x => sc >= x).length + 1; // gemessen: So oft liegen Bots der fünf Stärken richtig
  function read(t) {
    if (!/^\d{1,5}(-\d{1,2}){6}$/.test(t || '')) return null;
    const k = t.split('-').map(Number);
    return { n: k[0], v: k.slice(1, 6).map(x => x / 100), sc: k[6] / 100, level: levelOf(k[6] / 100) };
  }
  function values(v, level) {
    const x = v.map((y, i) => clamp(y, LOW[i], HIGH[i])).concat((level - 3) / 2),
      f = [1].concat(x);
    for (let i = 0; i < 6; i++) for (let j = i; j < 6; j++) f.push(x[i] * x[j]);
    const [vpip, pfr, aggr, bluff, sticky] = FIT.map((w, i) => {
      const y = w.reduce((a, c, k) => a + c * f[k], 0),
        [a, b] = [
          [0.08, 0.92],
          [0.04, 0.92],
          [0.08, 0.92],
          [0, 0.5],
          [0.05, 0.98]
        ][i];
      return Math.round(clamp(y, a, b) * 1000) / 1000;
    });
    return { vpip, pfr, aggr, bluff, sticky };
  }
  /* Beschreibung aus den Zahlen */
  const TYPE = [
    [d => d.vpip > 0.5 && d.aggr > 0.55, 'Wild und angriffslustig'],
    [d => d.vpip > 0.5, 'Geht gern mit'],
    [d => d.vpip < 0.24 && d.aggr > 0.5, 'Wählerisch und bissig'],
    [d => d.vpip < 0.24, 'Wartet auf gute Karten'],
    [d => d.aggr > 0.6, 'Macht viel Druck'],
    [d => d.aggr < 0.3, 'Ruhig und abwartend'],
    [() => true, 'Ausgewogen']
  ];
  const FLAW = [
    [d => d.bluff > 0.3, 'Blufft zu oft', 'Mit mittleren Paaren öfter mitgehen.'],
    [d => d.sticky > 0.72, 'Geht zu oft mit', 'Nie bluffen. Gute Hände groß setzen, das wird bezahlt.'],
    [d => d.sticky < 0.25, 'Steigt zu schnell aus', 'Öfter setzen, auch ohne Hand.'],
    [d => d.vpip > 0.5, 'Spielt zu viele Hände', 'Mit guten Karten erhöhen, da kommt oft etwas Schwächeres mit.'],
    [d => d.vpip < 0.18, 'Spielt sehr wenige Hände', 'Die Blinds stehlen. Erhöht der Doppelgänger selbst, aussteigen.'],
    [d => d.aggr < 0.3, 'Setzt gute Hände zu selten', 'Ein Check heißt hier nicht immer Schwäche.'],
    [d => d.bluff < 0.05, 'Blufft fast nie', 'Großen Einsätzen glauben.'],
    [() => true, 'Keine klare', 'Geduldig spielen und auf gute Hände warten.']
  ];
  function bot(name, t) {
    const r = read(t);
    if (!r) return null;
    const d = values(r.v, r.level),
      f = FLAW.find(x => x[0](d));
    return Object.assign(
      {
        id: idOf(name),
        name: 'Doppel-' + name,
        of: name,
        level: r.level,
        quirk: [],
        hands: r.n,
        seen: r.v,
        type: TYPE.find(x => x[0](d))[1],
        flaw: f[1],
        tip: f[2],
        mood: ['😎', '😤', '😏']
      },
      d
    );
  }
  const idOf = name => 'dg_' + name,
    is = id => typeof id === 'string' && id.startsWith('dg_'),
    nameOf = id => id.slice(3);
  const add = (name, t) => {
    const b = bot(name, t);
    if (b) B.byId[b.id] = b;
    return b;
  };
  const api = { NEED, stats, code, read, values, bot, add, idOf, is, nameOf, levelOf };
  if (node) module.exports = api;
  else root.Doppel = api;
})(typeof window === 'undefined' ? globalThis : window);
