/* Die Show beim Öffnen einer Diamanttruhe, gemalt auf ein einziges Bild (canvas). Kennt keine Regeln und kein Konto, nur: spiel diese Szene.
   Maße: Höhe 100, Breite je nach Handy, die Truhe steht mit den Füßen auf BODEN. Szenen geben ein Versprechen zurück und laufen auf der eigenen Uhr
   (tempo = Zeitraffer beim Antippen). hand: keine eigene Bildfolge, schritt(Sekunden) von außen (sicht/diamantshow.py). ruhig: ohne Bewegung, nur Standbilder */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2,
    R = Math.random,
    BODEN = 80,
    K = 0.5, // Truhe: 100 breit in eigenen Maßen, auf dem Bild 50
    clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    mix = (a, b, q) => a + (b - a) * q,
    raus = q => 1 - (1 - q) ** 3,
    rein = q => q * q * q,
    feder = q => (q === 0 || q === 1 ? q : 2 ** (-9 * q) * Math.sin((q * 9 - 0.75) * (TAU / 3)) + 1),
    EIS = ['#0a3680', '#1f74d6', '#58bdf6', '#b6ebff', '#ffffff'],
    // Farben je Faktor: Karte dunkel, hell, Funken
    MALFARBE = {
      2: ['#1c5fa8', '#7fd0ff', '#bfeaff'],
      3: ['#5a2ba8', '#c79bff', '#e6d2ff'],
      5: ['#a8660a', '#ffd24d', '#fff0b0'],
      10: ['#b3124f', '#ff7ab0', '#ffd9ea']
    },
    BUNT = ['#ff5d7a', '#ffb347', '#ffe45c', '#6ee7a0', '#6ec8ff', '#c08bff'];
  const blatt = (w, h) => {
    const e = document.createElement('canvas');
    e.width = Math.max(1, Math.ceil(w));
    e.height = Math.max(1, Math.ceil(h));
    return e;
  };
  const hex = f => [1, 3, 5].map(i => parseInt(f.slice(i, i + 2), 16)),
    farbe = q => {
      // 0 dunkel bis 1 weiß
      const x = clamp(q) * (EIS.length - 1),
        i = Math.min(EIS.length - 2, Math.floor(x)),
        a = hex(EIS[i]),
        b = hex(EIS[i + 1]);
      return `rgb(${a.map((v, k) => Math.round(mix(v, b[k], x - i))).join()})`;
    };
  // fester Zufall, damit die Truhe immer gleich geschliffen ist
  const saat = n => () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
  const weg = (c, l) => {
    c.beginPath();
    l.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  };
  // Geschliffene Fläche aus Dreiecken im Rechteck x0..x1, y0..y1. Vorher clippen
  function schliff(c, x0, y0, x1, y1, nx, ny, n, hell = 0) {
    const r = saat(n),
      P = [];
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++)
        P.push([
          mix(x0, x1, i / nx) + (i && i < nx ? (r() - 0.5) * ((x1 - x0) / nx) * 0.9 : 0),
          mix(y0, y1, j / ny) + (j && j < ny ? (r() - 0.5) * ((y1 - y0) / ny) * 0.9 : 0)
        ]);
    const p = (i, j) => P[j * (nx + 1) + i];
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++)
        for (const D of (i + j) % 2
          ? [
              [p(i, j), p(i + 1, j), p(i, j + 1)],
              [p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]
            ]
          : [
              [p(i, j), p(i + 1, j), p(i + 1, j + 1)],
              [p(i, j), p(i + 1, j + 1), p(i, j + 1)]
            ]) {
          weg(c, D);
          c.fillStyle = c.strokeStyle = farbe(0.62 - (0.38 * (j + 0.5)) / ny + (r() - 0.5) * 0.42 + hell);
          c.lineWidth = 0.35;
          c.fill();
          c.stroke();
        }
  }
  const goldQuer = (c, x0, x1) => {
      const g = c.createLinearGradient(x0, 0, x1, 0);
      [
        [0, '#7a4a0a'],
        [0.2, '#ffe9a8'],
        [0.45, '#e2a42c'],
        [0.7, '#fff6d2'],
        [1, '#8a560e']
      ].forEach(([p, f]) => g.addColorStop(p, f));
      return g;
    },
    goldHoch = (c, y0, y1) => {
      const g = c.createLinearGradient(0, y0, 0, y1);
      [
        [0, '#fff3c4'],
        [0.4, '#eab33d'],
        [1, '#85530d']
      ].forEach(([p, f]) => g.addColorStop(p, f));
      return g;
    };
  // Brillant von der Seite, Mitte 0/0, halbe Breite b. t = [dunkel, mittel, hell, weiß]
  const EISTON = ['#3f8fd0', '#7fd0ff', '#c9f1ff', '#ffffff'];
  function brillant(c, b, t = EISTON) {
    const o = -b * 0.62,
      m = -b * 0.18,
      u = b * 0.92,
      F = (l, f) => {
        weg(c, l);
        c.fillStyle = c.strokeStyle = f;
        c.lineWidth = b * 0.02;
        c.fill();
        c.stroke();
      };
    const i = b * 0.6,
      k = b * 0.32;
    F(
      [
        [-i, o],
        [i, o],
        [b, m],
        [0, u],
        [-b, m]
      ],
      t[1]
    );
    F(
      [
        [-i, o],
        [-b, m],
        [-k, m]
      ],
      t[2]
    );
    F(
      [
        [-i, o],
        [-k, m],
        [0, o]
      ],
      t[3]
    );
    F(
      [
        [0, o],
        [-k, m],
        [k, m]
      ],
      t[2]
    );
    F(
      [
        [0, o],
        [k, m],
        [i, o]
      ],
      t[3]
    );
    F(
      [
        [i, o],
        [k, m],
        [b, m]
      ],
      t[1]
    );
    F(
      [
        [-b, m],
        [-k, m],
        [0, u]
      ],
      t[1]
    );
    F(
      [
        [-k, m],
        [k, m],
        [0, u]
      ],
      t[2]
    );
    F(
      [
        [k, m],
        [b, m],
        [0, u]
      ],
      t[0]
    );
  }
  // Schlösser: [Schein, Schliff]. Gold für die Chips, Violett für den Faktor, Rubin für das Teil
  const SCHLOSSTON = [
    ['#ffd24d', ['#b8770e', '#ffc531', '#ffe99a', '#fffbe6']],
    ['#b98bff', ['#4a1f9c', '#9a5cf5', '#cfb0ff', '#f6efff']],
    ['#ff6f91', ['#8f0f35', '#f0345f', '#ff9db4', '#fff0f3']]
  ];
  /* Bilder, einmal je Größe gemalt */
  function bilder(s) {
    const q = s * K, // Bildpunkte je Truhen-Maß
      stueck = (w, h, ox, oy, malen, m = q) => {
        const e = blatt(w * m, h * m),
          c = e.getContext('2d');
        c.scale(m, m);
        c.translate(ox, oy);
        c.lineJoin = 'round';
        malen(c);
        return { e, w, h, ox, oy };
      };
    const riemen = (c, y0, y1) => {
      for (const x of [-35, 25]) {
        c.fillStyle = goldQuer(c, x, x + 10);
        c.fillRect(x, y0, 10, y1 - y0);
        c.fillStyle = '#5c3806';
        for (let y = y0 + 5; y < y1 - 2; y += 9) {
          c.beginPath();
          c.arc(x + 5, y, 1.35, 0, TAU);
          c.fill();
          c.fillStyle = '#fff6d2';
          c.beginPath();
          c.arc(x + 4.6, y - 0.5, 0.6, 0, TAU);
          c.fill();
          c.fillStyle = '#5c3806';
        }
      }
    };
    const leib = stueck(112, 52, 56, 50, c => {
      const P = [
        [-50, -46],
        [50, -46],
        [47, 0],
        [-47, 0]
      ];
      c.save();
      weg(c, P);
      c.clip();
      schliff(c, -50, -46, 50, 0, 9, 4, 7, -0.06);
      const g = c.createLinearGradient(0, -46, 0, 0);
      g.addColorStop(0, '#ffffff30');
      g.addColorStop(0.5, '#0a2a5200');
      g.addColorStop(1, '#06162e99');
      c.fillStyle = g;
      c.fillRect(-50, -46, 100, 46);
      riemen(c, -46, 0);
      c.restore();
      c.fillStyle = goldHoch(c, -7, 0);
      weg(c, [
        [-49.5, -7],
        [49.5, -7],
        [49, 0.5],
        [-49, 0.5]
      ]);
      c.fill();
      c.fillStyle = goldHoch(c, -48, -41);
      c.fillRect(-52, -48, 104, 7);
      c.fillStyle = '#ffffff90';
      c.fillRect(-52, -47.6, 104, 0.9);
      for (const x of [-49.5, 49.5]) {
        c.fillStyle = goldHoch(c, -48, 0);
        c.fillRect(x - 3, -46, 6, 46);
        c.fillStyle = '#ffffff55';
        c.fillRect(x - 2.4, -46, 1, 46);
      }
    });
    const kuppel = c => {
      c.beginPath();
      c.moveTo(-52, 0);
      c.lineTo(-52, -10);
      c.bezierCurveTo(-52, -30, -40, -36, -26, -36);
      c.lineTo(26, -36);
      c.bezierCurveTo(40, -36, 52, -30, 52, -10);
      c.lineTo(52, 0);
      c.closePath();
    };
    const deckel = stueck(112, 44, 56, 41, c => {
      c.save();
      kuppel(c);
      c.clip();
      schliff(c, -52, -36, 52, 0, 9, 3, 23, 0.04);
      const g = c.createLinearGradient(0, -36, 0, 0);
      g.addColorStop(0, '#ffffff66');
      g.addColorStop(0.35, '#ffffff00');
      g.addColorStop(1, '#06162e66');
      c.fillStyle = g;
      c.fillRect(-52, -36, 104, 36);
      riemen(c, -36, 0);
      c.restore();
      kuppel(c);
      c.strokeStyle = goldHoch(c, -36, 0);
      c.lineWidth = 3.4;
      c.stroke();
      c.fillStyle = goldHoch(c, -6.5, 0.5);
      c.fillRect(-53.5, -6.5, 107, 7);
      c.fillStyle = '#ffffff90';
      c.fillRect(-53.5, -6.2, 107, 0.9);
      c.save();
      c.translate(0, -20);
      c.beginPath();
      c.arc(0, 0, 12, 0, TAU);
      c.fillStyle = goldQuer(c, -12, 12);
      c.fill();
      c.beginPath();
      c.arc(0, 0, 9.6, 0, TAU);
      c.fillStyle = '#0c2647';
      c.fill();
      c.translate(0, -0.6);
      brillant(c, 8.2);
      c.restore();
    });
    const schloesser = SCHLOSSTON.map(([, ton]) =>
      stueck(30, 36, 15, 15, c => {
        c.lineWidth = 3.4;
        c.strokeStyle = goldQuer(c, -8, 8);
        c.beginPath();
        c.moveTo(-6.6, 0);
        c.lineTo(-6.6, -6);
        c.arc(0, -6, 6.6, Math.PI, 0);
        c.lineTo(6.6, 0);
        c.stroke();
        c.translate(0, 7);
        c.save();
        c.scale(1.09, 1.09);
        c.fillStyle = goldQuer(c, -13, 13);
        weg(c, [
          [-7.8, -8.6],
          [7.8, -8.6],
          [13, -2.3],
          [0, 12.6],
          [-13, -2.3]
        ]);
        c.fill();
        c.restore();
        brillant(c, 12.4, ton);
        c.fillStyle = '#0a1f3d';
        c.beginPath();
        c.arc(0, -2.4, 2.5, 0, TAU);
        c.fill();
        weg(c, [
          [-1.1, -1.2],
          [1.1, -1.2],
          [2, 4.6],
          [-2, 4.6]
        ]);
        c.fill();
      })
    );
    // Kettenglied: 0 von vorn, 1 von der Seite
    const glied = [0, 1].map(k =>
      stueck(8, 5, 4, 2.5, c => {
        const g = c.createLinearGradient(0, -2, 0, 2);
        g.addColorStop(0, '#f3f8ff');
        g.addColorStop(0.45, '#8fa3bb');
        g.addColorStop(1, '#2a3547');
        c.strokeStyle = g;
        c.lineCap = 'round';
        if (k) {
          c.lineWidth = 1.7;
          c.beginPath();
          c.moveTo(-2.4, 0);
          c.lineTo(2.4, 0);
          c.stroke();
        } else {
          c.lineWidth = 1.25;
          c.beginPath();
          c.ellipse(0, 0, 3, 1.7, 0, 0, TAU);
          c.stroke();
        }
      })
    );
    const schein = f => {
      const e = blatt(96, 96),
        c = e.getContext('2d'),
        g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
      g.addColorStop(0, '#fff');
      g.addColorStop(0.16, f);
      g.addColorStop(0.45, f + '55');
      g.addColorStop(1, f + '00');
      c.fillStyle = g;
      c.fillRect(0, 0, 96, 96);
      return e;
    };
    const strahlen = f => {
      const e = blatt(512, 512),
        c = e.getContext('2d'),
        r = saat(11);
      c.translate(256, 256);
      let a = 0;
      while (a < TAU - 0.05) {
        const w = 0.06 + r() * 0.16,
          l = 170 + r() * 86,
          g = c.createRadialGradient(0, 0, 8, 0, 0, l);
        g.addColorStop(0, f + '50');
        g.addColorStop(0.5, f + '1f');
        g.addColorStop(1, f + '00');
        c.fillStyle = g;
        // vier immer schmalere Keile übereinander: weiche Kanten
        for (let k = 0; k < 4; k++) {
          c.beginPath();
          c.moveTo(0, 0);
          c.arc(0, 0, l, a + k * w * 0.11, a + w * (1 - k * 0.11));
          c.fill();
        }
        a += w + 0.05 + r() * 0.16;
      }
      return e;
    };
    const muenze = (() => {
      const e = blatt(48, 48),
        c = e.getContext('2d');
      c.translate(24, 24);
      const kreis = (r, f) => {
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fillStyle = f;
        c.fill();
      };
      kreis(23, '#8a560e');
      kreis(21.5, goldQuer(c, -21, 21));
      kreis(16, '#c98a1b');
      kreis(14.6, goldHoch(c, -15, 15));
      c.save();
      c.scale(1, 1);
      brillant(c, 9, ['#a8660a', '#ffe28a', '#fff3c4', '#ffffff']);
      c.restore();
      return e;
    })();
    const TONE = [
        EISTON,
        ['#b3124f', '#ff7ab0', '#ffc4dc', '#fff'],
        ['#5a2ba8', '#b98bff', '#e2d0ff', '#fff'],
        ['#b8770e', '#ffd24d', '#ffefb0', '#fff'],
        ['#12805a', '#5fe0a8', '#c4ffe4', '#fff']
      ],
      steine = TONE.map(t => {
        const e = blatt(64, 64),
          c = e.getContext('2d');
        c.translate(32, 32);
        brillant(c, 30, t);
        return e;
      });
    const zahl = Object.fromEntries(
      Object.entries(MALFARBE).map(([m, [d, h, f]]) => [
        m,
        stueck(
          26,
          28,
          13,
          14,
          c => {
            const g = c.createLinearGradient(0, -13, 0, 13);
            g.addColorStop(0, h);
            g.addColorStop(0.5, d);
            g.addColorStop(1, '#07101f');
            c.beginPath();
            c.roundRect(-11.5, -12.5, 23, 25, 3);
            c.fillStyle = g;
            c.fill();
            c.save();
            c.clip();
            c.globalAlpha = 0.28;
            c.translate(0, 1);
            brillant(c, 14, [d, h, f, '#fff']);
            c.restore();
            c.lineWidth = 1;
            c.strokeStyle = +m > 3 ? goldQuer(c, -11, 11) : h;
            c.beginPath();
            c.roundRect(-11.5, -12.5, 23, 25, 3);
            c.stroke();
            c.font = '700 14.5px "Barlow Condensed","Roboto Condensed",sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.lineWidth = 1.6;
            c.strokeStyle = '#07101f';
            c.strokeText('×' + m, 0, 0.8);
            c.fillStyle = '#fff';
            c.fillText('×' + m, 0, 0.8);
          },
          s
        )
      ])
    );
    const S = {},
      ST = {};
    return {
      leib,
      deckel,
      schloesser,
      glied,
      muenze,
      steine,
      zahl,
      schein: f => S[f] || (S[f] = schein(f)),
      strahlen: f => ST[f] || (ST[f] = strahlen(f))
    };
  }
  // Höhle aus Kristall: dunkler Grund mit Zacken links und rechts, unten der spiegelnde Boden
  function hintergrund(w, h, s) {
    const e = blatt(w, h),
      c = e.getContext('2d'),
      B = w / s,
      cx = B / 2,
      r = saat(5);
    c.scale(s, s);
    let g = c.createRadialGradient(cx, 52, 4, cx, 52, B * 0.62);
    g.addColorStop(0, '#1d5590');
    g.addColorStop(0.35, '#0d2f5c');
    g.addColorStop(0.75, '#061631');
    g.addColorStop(1, '#030a18');
    c.fillStyle = g;
    c.fillRect(0, 0, B, 100);
    for (let k = 0; k < 2; k++)
      for (const seite of [-1, 1])
        for (let i = 0; i < 8; i++) {
          const x = cx + seite * (B * (k ? 0.3 : 0.22) + i * B * 0.035 + r() * 4),
            l = (k ? 34 : 24) + i * (k ? 5.4 : 4) + r() * 16,
            b = 4 + r() * 5,
            n = seite * (3 + r() * 9),
            oben = i % 3 === 1,
            y = oben ? 0 : BODEN + 4,
            d = oben ? 1 : -1,
            H = oben ? l * 0.62 : l;
          const A = [
            [x - b, y],
            [x + b, y],
            [x + b * 0.6 + n, y + d * H * 0.82],
            [x + n * 1.2, y + d * H],
            [x - b * 0.7 + n, y + d * H * 0.78]
          ];
          weg(c, A);
          c.fillStyle = k ? '#07193a' : '#0b2850';
          c.fill();
          weg(c, [A[0], [x - b * 0.1, y], [x + n * 1.2, y + d * H], A[4]]);
          c.fillStyle = k ? '#0d2b58' : '#164680';
          c.fill();
          weg(c, [A[0], A[4], [x + n * 1.2, y + d * H]]);
          c.fillStyle = k ? '#143a70' : '#2461a6';
          c.fill();
        }
    g = c.createLinearGradient(0, BODEN - 1, 0, 100);
    g.addColorStop(0, '#123c70');
    g.addColorStop(0.3, '#0a2448');
    g.addColorStop(1, '#030a18');
    c.fillStyle = g;
    c.fillRect(0, BODEN + 2, B, 20);
    c.fillStyle = '#8fd6ff30';
    c.fillRect(0, BODEN + 2, B, 0.25);
    g = c.createRadialGradient(cx, 50, 30, cx, 50, B * 0.6);
    g.addColorStop(0, '#0000');
    g.addColorStop(1, '#00040ccc');
    c.fillStyle = g;
    c.fillRect(0, 0, B, 100);
    return e;
  }
  // Drei Ketten: von wo bis wo (Truhen-Maße), wo hängt das Schloss
  const KETTEN = [
    { a: [-53, -70], b: [-12, 0], s: [-31, -34] },
    { a: [53, -70], b: [12, 0], s: [31, -34] },
    { a: [-53, -44], b: [53, -44], s: [0, -42] }
  ];
  KETTEN.forEach(k => {
    const L = Math.hypot(k.b[0] - k.a[0], k.b[1] - k.a[1]),
      n = Math.round(L / 4.3),
      w = Math.atan2(k.b[1] - k.a[1], k.b[0] - k.a[0]);
    k.l = Array.from({ length: n + 1 }, (_, i) => {
      const q = i / n;
      return [mix(k.a[0], k.b[0], q), mix(k.a[1], k.b[1], q) + Math.sin(q * Math.PI) * 3.5, w, i % 2];
    });
  });

  function neu(o) {
    const cv = o.cv,
      c = cv.getContext('2d'),
      dpr = o.spar ? 1 : Math.min(1.6, o.dpr || 1);
    cv.width = Math.round(o.W * dpr);
    cv.height = Math.round(o.H * dpr);
    const s = cv.height / 100,
      B = cv.width / s,
      cx = B / 2,
      bild = bilder(s),
      grund = hintergrund(cv.width, cv.height, s),
      viel = o.spar ? 0.45 : 1,
      ruhig = !!o.ruhig;
    const Z = {
      t: 0,
      da: 0, // Truhe steht da
      y: 0,
      dreh: 0,
      st: 1, // gestaucht
      beben: 0,
      hell: 0, // weißer Blitz
      dunkel: 0,
      strahl: 0,
      strahlF: '#7fd0ff',
      strahlY: 60,
      bunt: 0,
      saeule: 0,
      saeuleF: '#bfeaff',
      spalt: 0,
      zacken: 0,
      zackenF: '#7fd0ff',
      ketten: [1, 1, 1],
      riss: [0, 0, 0],
      wackel: [0, 0, 0],
      naechst: -1, // welches Schloss leuchtet
      kreis: 0, // kreisende Steine
      deckel: { x: 0, y: 0, r: 0, da: 1 },
      innen: 0,
      alpha: 1,
      walze: null,
      blitze: []
    };
    let teile = [],
      laeufe = [],
      quellen = [],
      aus = false,
      tempo = 1,
      last = 0;
    /* ---------- Uhr ---------- */
    const lauf = (sek, f) =>
      new Promise(ok => {
        if (ruhig || sek <= 0) {
          f(1);
          return ok();
        }
        laeufe.push({ t: 0, d: sek, f, ok });
      });
    const warte = sek => lauf(sek, () => 0);
    const quelle = (sek, je, f) => ruhig || quellen.push({ t: 0, d: sek, je: je * viel, rest: 0, f });
    const dazu = t => {
      if (!ruhig && teile.length < 520 * viel) teile.push(t);
    };
    const mal = (n, f) => {
      for (let i = 0; i < Math.round(n * viel); i++) dazu(f(i));
    };
    /* ---------- Teilchen ---------- */
    const funke = (x, y, v, f, o2 = {}) => {
      const a = o2.a === undefined ? R() * TAU : o2.a + (R() - 0.5) * (o2.b || 0.6),
        w = v * (0.35 + R() * 0.9);
      return Object.assign(
        { art: 'funke', x, y, vx: Math.cos(a) * w, vy: Math.sin(a) * w, g: 40, luft: 1.6, l: 0, d: 0.5 + R() * 0.7, gr: 0.7 + R() * 1.1, f },
        o2.x
      );
    };
    const splitter = (x, y, v, ton = EIS) => {
      const a = R() * TAU,
        w = v * (0.4 + R()),
        g = 0.9 + R() * 2.4;
      return {
        art: 'splitter',
        x,
        y,
        vx: Math.cos(a) * w,
        vy: Math.sin(a) * w - v * 0.35,
        g: 120,
        luft: 0.4,
        l: 0,
        d: 0.9 + R() * 0.7,
        r: R() * TAU,
        vr: (R() - 0.5) * 18,
        P: [0, 1, 2].map(k => [Math.cos(k * 2.1 + R()) * g, Math.sin(k * 2.1 + R()) * g]),
        f: ton[1 + Math.floor(R() * (ton.length - 1))]
      };
    };
    const stein = (x, y, vx, vy, k = 0, o2) =>
      Object.assign(
        { art: 'stein', x, y, vx, vy, g: 95, luft: 0.15, l: 0, d: 2.2, gr: 1.4 + R() * 1.8, r: (R() - 0.5) * 1.2, vr: (R() - 0.5) * 7, k, boden: 1 },
        o2
      );
    const ring = (x, y, gr, f, d = 0.6, flach = 0) => ({ art: 'ring', x, y, vx: 0, vy: 0, g: 0, luft: 0, l: 0, d, gr, f, flach });
    const truheX = x => cx + x * K,
      truheY = y => BODEN + y * K;
    /* ---------- Malen ---------- */
    const setz = (b, m = 1) => c.drawImage(b.e, -b.ox * m, -b.oy * m, b.w * m, b.h * m);
    const licht = (f, x, y, g, a) => {
      if (a <= 0.004) return;
      c.globalAlpha = Math.min(1, a);
      c.drawImage(bild.schein(f), x - g, y - g, g * 2, g * 2);
    };
    function truheMalen(spiegel) {
      c.save();
      c.translate(cx, BODEN + (spiegel ? 4.4 - Z.y : Z.y));
      c.rotate(spiegel ? -Z.dreh : Z.dreh);
      c.scale(K * (2 - Z.st), K * Z.st * (spiegel ? -1 : 1));
      if (Z.innen > 0) {
        // offen: Licht und Steine im Bauch
        c.fillStyle = '#081a36';
        weg(c, [
          [-46, -46],
          [46, -46],
          [40, -56],
          [-40, -56]
        ]);
        c.fill();
        if (!spiegel) {
          c.globalCompositeOperation = 'lighter';
          licht(Z.saeuleF, 0, -50, 46, 0.9 * Z.innen);
          c.globalCompositeOperation = 'source-over';
        }
        c.globalAlpha = Z.alpha;
        for (let i = 0; i < 13; i++) {
          const x = -40 + i * 6.7,
            g = 6.5 + ((i * 7) % 5);
          c.drawImage(bild.steine[[0, 3, 0, 1, 0, 2, 0, 4][i % 8]], x - g, -52 - g * 0.55 - ((i * 5) % 4), g * 2, g * 2);
        }
      }
      setz(bild.leib);
      if (Z.deckel.da) {
        c.save();
        c.translate(Z.deckel.x, -46 + Z.deckel.y);
        c.rotate(Z.deckel.r);
        setz(bild.deckel);
        c.restore();
      }
      KETTEN.forEach((k, i) => {
        if (!Z.ketten[i]) return;
        for (const [x, y, w, seite] of k.l) {
          c.save();
          c.translate(x, y);
          c.rotate(w);
          setz(bild.glied[seite]);
          c.restore();
        }
      });
      if (!spiegel)
        KETTEN.forEach((k, i) => {
          if (!Z.ketten[i]) return;
          const an = Z.naechst === i,
            puls = an ? 1.14 + 0.08 * Math.sin(Z.t * 6) : 1;
          if (an) {
            c.globalCompositeOperation = 'lighter';
            licht(SCHLOSSTON[i][0], k.s[0], k.s[1] + 6, 32 + 5 * Math.sin(Z.t * 6), 0.95 * Z.alpha);
            c.globalCompositeOperation = 'source-over';
            c.globalAlpha = Z.alpha;
          }
          c.save();
          c.translate(k.s[0], k.s[1]);
          c.rotate(Z.wackel[i] + Math.sin(Z.t * 1.7 + i) * 0.03);
          c.scale(puls, puls);
          setz(bild.schloesser[i]);
          if (Z.riss[i] > 0) {
            // Sprünge, aus denen Licht kommt
            c.strokeStyle = '#fff';
            c.lineWidth = 0.7;
            const r = saat(31 + i);
            for (let j = 0; j < 7; j++) {
              const a = (j / 7) * TAU + r(),
                l = (6 + r() * 5) * Z.riss[i];
              c.beginPath();
              c.moveTo(0, 6);
              c.lineTo(Math.cos(a) * l * 0.5 + r() * 2 - 1, 6 + Math.sin(a) * l * 0.5 + r() * 2 - 1);
              c.lineTo(Math.cos(a + 0.2) * l, 6 + Math.sin(a + 0.2) * l * 0.8);
              c.stroke();
            }
          }
          c.restore();
        });
      c.restore();
    }
    // Lichtstreifen, der ab und zu über die Truhe läuft
    function glanz() {
      const q = (Z.t % 3.4) / 0.9;
      if (q > 1 || !Z.deckel.da || Z.y < -1 || ruhig) return;
      c.save();
      c.beginPath();
      c.rect(cx - 52 * K, BODEN - 82 * K, 104 * K, 82 * K);
      c.clip();
      c.globalCompositeOperation = 'lighter';
      const x = mix(cx - 80 * K, cx + 80 * K, q),
        g = c.createLinearGradient(x - 6, 0, x + 6, 0);
      g.addColorStop(0, '#ffffff00');
      g.addColorStop(0.5, '#ffffff66');
      g.addColorStop(1, '#ffffff00');
      c.globalAlpha = 0.8 * Z.alpha;
      c.fillStyle = g;
      weg(c, [
        [x - 1, BODEN - 82 * K],
        [x + 9, BODEN - 82 * K],
        [x + 1, BODEN],
        [x - 9, BODEN]
      ]);
      c.fill();
      c.restore();
    }
    const ZACK = Array.from({ length: 11 }, (_, i) => {
      const r = saat(77 + i * 13);
      const x = (i - 5) * 6.4 + (r() - 0.5) * 3;
      return { x, l: 20 + r() * 16 - Math.abs(i - 5) * 1.6, b: 2 + r() * 1.8, n: (i - 5) * 1.5 + (r() - 0.5) * 3, v: r() * 0.25 };
    });
    function zacken() {
      if (Z.zacken <= 0) return;
      for (const z of ZACK) {
        const q = clamp((Z.zacken - z.v) / (1 - z.v));
        if (!q) continue;
        const x = cx + z.x * 1.12,
          h = z.l * q,
          y = BODEN + 2,
          sp = [x + z.n * q, y - h];
        weg(c, [[x - z.b, y], [x + z.b, y], [x + z.b * 0.8 + z.n * 0.7 * q, y - h * 0.74], sp, [x - z.b * 0.8 + z.n * 0.7 * q, y - h * 0.7]]);
        c.fillStyle = '#1b5a9e';
        c.fill();
        weg(c, [[x - z.b, y], [x + z.b * 0.1, y], sp, [x - z.b * 0.8 + z.n * 0.7 * q, y - h * 0.7]]);
        c.fillStyle = '#6cbcf0';
        c.fill();
        weg(c, [[x - z.b * 0.3, y], [x + z.b * 0.1, y], sp]);
        c.fillStyle = '#d4f4ff';
        c.fill();
      }
      c.globalCompositeOperation = 'lighter';
      for (const z of ZACK) if (Z.zacken > 0.6) licht(Z.zackenF, cx + z.x * 1.12 + z.n, BODEN + 2 - z.l, 6, 0.32 + 0.2 * Math.sin(Z.t * 3 + z.x));
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
    }
    function kreisen(vorn) {
      if (Z.kreis <= 0) return;
      for (let i = 0; i < 12; i++) {
        const a = Z.t * 0.9 + (i / 12) * TAU,
          t = Math.sin(a);
        if (t > 0 !== vorn) continue;
        const x = cx + Math.cos(a) * 34 * Z.kreis,
          y = 62 + t * 7 + Math.sin(Z.t * 2 + i * 2) * 1.4,
          g = (1.5 + 0.75 * t + (i % 3) * 0.4) * Z.kreis;
        c.globalAlpha = (0.6 + 0.4 * t) * Z.alpha;
        c.drawImage(bild.steine[i % 4 ? 0 : 2], x - g, y - g, g * 2, g * 2);
        if (Math.sin(Z.t * 5 + i * 1.9) > 0.86) {
          c.globalCompositeOperation = 'lighter';
          licht('#bfeaff', x, y, g * 3, 0.9 * Z.alpha);
          c.globalCompositeOperation = 'source-over';
        }
      }
      c.globalAlpha = 1;
    }
    function stern(x, y, g, a) {
      // vierzackiges Funkeln
      c.globalAlpha = a;
      c.fillStyle = '#fff';
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 ? g * 0.16 : g;
        c[i ? 'lineTo' : 'moveTo'](x + Math.cos((i * TAU) / 8) * r, y + Math.sin((i * TAU) / 8) * r);
      }
      c.fill();
    }
    function teilchen() {
      for (const p of teile) {
        const q = p.l / p.d,
          a = q < 0.7 ? 1 : (1 - q) / 0.3;
        if (p.l < 0) continue;
        if (p.art === 'funke') {
          c.globalCompositeOperation = 'lighter';
          licht(p.f, p.x, p.y, p.gr * (1.6 - q), a);
        } else if (p.art === 'stern') {
          c.globalCompositeOperation = 'lighter';
          const g = p.gr * Math.sin(q * Math.PI);
          licht(p.f, p.x, p.y, g * 1.6, 0.6);
          stern(p.x, p.y, g, 1);
        } else if (p.art === 'ring') {
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = (1 - q) * 0.9;
          c.strokeStyle = p.f;
          c.lineWidth = 0.3 + 2.4 * (1 - q);
          c.beginPath();
          c.ellipse(p.x, p.y, p.gr * raus(q), p.gr * raus(q) * (p.flach || 1), 0, 0, TAU);
          c.stroke();
        } else {
          c.globalCompositeOperation = 'source-over';
          c.globalAlpha = a;
          c.save();
          c.translate(p.x, p.y);
          if (p.art === 'muenze') {
            c.scale(Math.cos(p.r) || 0.05, 1);
            c.drawImage(bild.muenze, -p.gr, -p.gr, p.gr * 2, p.gr * 2);
          } else {
            c.rotate(p.r);
            if (p.art === 'splitter') {
              weg(c, p.P);
              c.fillStyle = p.f;
              c.fill();
            } else if (p.art === 'stein') c.drawImage(bild.steine[p.k], -p.gr, -p.gr, p.gr * 2, p.gr * 2);
            else if (p.art === 'glied') setz(bild.glied[p.k], K);
          }
          c.restore();
        }
      }
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
    }
    /* Die Walze: Karten auf einem Zylinder, der sich dreht */
    function walzeMalen() {
      const w = Z.walze;
      if (!w || w.a <= 0) return;
      const y = 47,
        g = c.createLinearGradient(0, y - 21, 0, y + 21);
      g.addColorStop(0, '#02081400');
      g.addColorStop(0.18, '#020814e6');
      g.addColorStop(0.82, '#020814e6');
      g.addColorStop(1, '#02081400');
      c.globalAlpha = w.a;
      c.fillStyle = g;
      c.fillRect(0, y - 21, B, 42);
      const mitte = Math.round(w.pos),
        l = [];
      for (let i = mitte - 5; i <= mitte + 5; i++) if (w.l[i]) l.push(i);
      l.sort((a, b) => Math.abs(b - w.pos) - Math.abs(a - w.pos));
      for (const i of l) {
        const a = (i - w.pos) * 0.3;
        if (Math.abs(a) > 1.35) continue;
        const t = Math.cos(a),
          fertig = w.fertig && i === w.ziel,
          m = (0.62 + 0.38 * t) * (fertig ? 1 + 0.42 * w.fertig : 1);
        c.save();
        c.translate(cx + Math.sin(a) * 74, y);
        c.scale(m * Math.max(0.25, t), m);
        c.globalAlpha = w.a * clamp((t - 0.15) * 1.6) * (w.fertig && !fertig ? 1 - 0.8 * w.fertig : 1);
        if (fertig) {
          c.globalCompositeOperation = 'lighter';
          c.drawImage(bild.schein(MALFARBE[w.l[i]][1]), -30, -30, 60, 60);
          c.globalCompositeOperation = 'source-over';
        }
        setz(bild.zahl[w.l[i]]);
        c.restore();
      }
      // Zeiger
      c.globalAlpha = w.a * (1 - (w.fertig || 0));
      c.fillStyle = '#ffe28a';
      for (const d of [-1, 1]) {
        weg(c, [
          [cx - 3.4, y + d * 19.5],
          [cx + 3.4, y + d * 19.5],
          [cx, y + d * 14.6]
        ]);
        c.fill();
      }
      c.globalAlpha = 1;
    }
    function blitzeMalen(dt) {
      if (!Z.blitze.length) return;
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineJoin = 'round';
      for (const b of Z.blitze) {
        b.l += dt;
        if (b.l < 0) continue;
        if (!b.P || R() < 0.35) {
          const n = 9;
          b.P = Array.from({ length: n + 1 }, (_, i) => {
            const q = i / n,
              u = i && i < n ? (R() - 0.5) * 9 : 0;
            return [mix(b.x0, b.x1, q) + u, mix(b.y0, b.y1, q) + u * 0.5];
          });
        }
        const a = 1 - b.l / b.d;
        for (const [d, f] of [
          [2.6, b.f + '55'],
          [1.1, b.f],
          [0.4, '#ffffff']
        ]) {
          c.globalAlpha = clamp(a * 1.4);
          c.strokeStyle = f;
          c.lineWidth = d;
          c.beginPath();
          b.P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
          c.stroke();
        }
      }
      c.restore();
      Z.blitze = Z.blitze.filter(b => b.l < b.d);
    }
    function malen(dt) {
      if (Z.naechst >= 0 && !ruhig) {
        // etwas will heraus: die Truhe ruckelt ab und zu
        const p = Z.t % 1.9;
        Z.dreh = p < 0.42 ? Math.sin(p * 48) * 0.013 * (1 + Z.naechst * 0.5) * (1 - p / 0.42) : 0;
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
      const b = ruhig ? 0 : Z.beben;
      c.drawImage(grund, 0, 0);
      c.setTransform(s, 0, 0, s, (R() - 0.5) * b * s * 2.6, (R() - 0.5) * b * s * 2.6);
      if (Z.strahl > 0) {
        c.globalCompositeOperation = 'lighter';
        const g = B * 0.78,
          dreh = (f, a, v) => {
            c.save();
            c.translate(cx, Z.strahlY);
            c.rotate(Z.t * v);
            c.globalAlpha = clamp(a);
            c.drawImage(bild.strahlen(f), -g, -g, g * 2, g * 2);
            c.restore();
          };
        if (Z.bunt) {
          const i = Z.t * 1.6,
            k = Math.floor(i),
            q = i - k;
          dreh(BUNT[k % 6], Z.strahl * (1 - q), 0.22);
          dreh(BUNT[(k + 1) % 6], Z.strahl * q, 0.22);
          dreh(BUNT[(k + 3) % 6], Z.strahl * 0.5, -0.15);
        } else {
          dreh(Z.strahlF, Z.strahl, 0.2);
          if (!o.spar) dreh(Z.strahlF, Z.strahl * 0.55, -0.13);
        }
        licht(Z.strahlF, cx, Z.strahlY, 46, Z.strahl * 0.7);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
      if (Z.saeule > 0) {
        c.globalCompositeOperation = 'lighter';
        const w = 21 * Z.saeule,
          g = c.createLinearGradient(cx - w * 1.5, 0, cx + w * 1.5, 0),
          f = Z.saeuleF;
        g.addColorStop(0, f + '00');
        g.addColorStop(0.3, f + '66');
        g.addColorStop(0.5, '#ffffffcc');
        g.addColorStop(0.7, f + '66');
        g.addColorStop(1, f + '00');
        c.globalAlpha = 0.75 * Math.min(1, Z.saeule) * Z.alpha;
        c.fillStyle = g;
        weg(c, [
          [cx - w * 1.5, -4],
          [cx + w * 1.5, -4],
          [cx + w * 0.95, Z.innen ? BODEN - 48 * K : BODEN + 2],
          [cx - w * 0.95, Z.innen ? BODEN - 48 * K : BODEN + 2]
        ]);
        c.fill();
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
      zacken();
      // Dunkel liegt hinter der Truhe, damit sie weiter leuchtet
      if (Z.dunkel > 0) {
        c.globalAlpha = Z.dunkel;
        c.fillStyle = '#01050d';
        c.fillRect(-5, -5, B + 10, 110);
        c.globalAlpha = 1;
      }
      if (Z.da) {
        kreisen(false);
        c.globalAlpha = 0.16 * Z.alpha;
        truheMalen(true);
        c.globalAlpha = 0.5 * Z.alpha * clamp(1 + Z.y / 60);
        c.fillStyle = '#01060f';
        c.beginPath();
        c.ellipse(cx, BODEN + 0.6, 26, 2.2, 0, 0, TAU);
        c.fill();
        c.globalAlpha = Z.alpha;
        truheMalen(false);
        c.globalAlpha = 1;
        glanz();
        if (Z.spalt > 0 && Z.deckel.da) {
          // Licht aus der Ritze
          c.globalCompositeOperation = 'lighter';
          const y = truheY(-46) + Z.y;
          for (let i = -4; i <= 4; i++)
            licht(i % 2 ? '#7fd0ff' : '#dff6ff', cx + i * 6.2, y, 5 + 9 * Z.spalt * Z.spalt, Z.spalt * (0.6 + 0.35 * Math.sin(Z.t * 23 + i * 2)));
          licht('#bfeaff', cx, y, 54 * Z.spalt * Z.spalt, 0.42 * Z.spalt * Z.spalt);
          c.globalAlpha = Z.spalt;
          c.fillStyle = '#fff';
          c.fillRect(cx - 52 * K, y - 0.35, 104 * K, 0.7);
          c.globalCompositeOperation = 'source-over';
          c.globalAlpha = 1;
        }
        kreisen(true);
      }
      walzeMalen();
      teilchen();
      blitzeMalen(dt);
      if (Z.hell > 0) {
        c.globalAlpha = clamp(Z.hell);
        c.fillStyle = '#eefaff';
        c.fillRect(-5, -5, B + 10, 110);
        c.globalAlpha = 1;
      }
    }
    /* ---------- Rechnen ---------- */
    function schritt(sek) {
      const dt = Math.min(0.05, sek) * tempo;
      if (!ruhig) Z.t += dt;
      Z.beben = Math.max(0, Z.beben - dt * 2.4 * Math.max(0.4, Z.beben));
      Z.hell = Math.max(0, Z.hell - dt * 3.2);
      const alt = laeufe;
      laeufe = [];
      for (const l of alt) {
        l.t += dt;
        const q = Math.min(1, l.t / l.d);
        l.f(q);
        q < 1 ? laeufe.push(l) : l.ok();
      }
      for (const q of quellen) {
        q.t += dt;
        q.rest += q.je * dt;
        while (q.rest >= 1) {
          q.rest--;
          dazu(q.f(q.t / q.d));
        }
      }
      quellen = quellen.filter(q => q.t < q.d);
      for (const p of teile) {
        p.l += dt;
        if (p.l < 0) continue;
        if (p.ziel && p.l > p.ab) {
          // zum Kontostand gezogen
          const dx = p.ziel[0] - p.x,
            dy = p.ziel[1] - p.y,
            e = Math.hypot(dx, dy),
            v = 60 + (p.l - p.ab) * 420;
          if (e < v * dt + 1.5) {
            p.l = p.d;
            p.an && p.an();
            continue;
          }
          p.vx = mix(p.vx, (dx / e) * v, 0.22);
          p.vy = mix(p.vy, (dy / e) * v, 0.22);
        } else p.vy += p.g * dt;
        const f = Math.exp(-p.luft * dt);
        p.vx *= f;
        p.vy *= f;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.vr) p.r += p.vr * dt;
        if (p.boden && p.y > BODEN + 2 && p.vy > 0) {
          p.y = BODEN + 2;
          p.vy *= -0.38;
          p.vx *= 0.7;
          p.vr *= 0.5;
        }
      }
      teile = teile.filter(p => p.l < p.d);
      malen(dt);
    }
    if (!o.hand)
      requestAnimationFrame(function bildf(t) {
        if (aus || !cv.isConnected) return;
        schritt(last ? (t - last) / 1000 : 0.016);
        last = t;
        requestAnimationFrame(bildf);
      });
    const ton = o.ton || (() => 0),
      stoss = o.stoss || (() => 0);
    // ab und zu blitzt irgendwo ein Stern auf
    const funkeln = (sek, je, x0, x1, y0, y1, f = '#bfeaff') =>
      quelle(sek, je, () => ({
        art: 'stern',
        x: mix(x0, x1, R()),
        y: mix(y0, y1, R()),
        vx: 0,
        vy: 0,
        g: 0,
        luft: 0,
        l: 0,
        d: 0.5 + R() * 0.5,
        gr: 1.4 + R() * 2.6,
        f
      }));
    /* ---------- Szenen ---------- */
    const api = {
      Z,
      schritt,
      get teile() {
        return teile.length;
      },
      B,
      set tempo(x) {
        tempo = x;
      },
      stop() {
        aus = true;
      },
      // Wie ein Komet kommt die Truhe herunter, beim Aufprall wachsen Kristalle aus dem Boden
      async auftritt() {
        if (!ruhig) {
          Z.dunkel = 0.72;
          ton('d_fall');
          // erst ein Licht von oben, das heller wird, davor Funkenregen
          await lauf(0.5, q => {
            Z.dunkel = 0.72 - 0.3 * q;
            Z.saeule = 0.5 * q;
            for (let i = 0; i < 2; i++)
              dazu(
                funke(cx + (R() - 0.5) * 16, -6, 95, i ? '#ffffff' : '#7fd0ff', {
                  a: Math.PI / 2,
                  b: 0.35,
                  x: { d: 0.7 + R() * 0.3, gr: 0.8 + R() * 1.8 }
                })
              );
          });
          Z.da = 1;
          await lauf(0.26, q => {
            Z.y = mix(-92, 0, q * q);
            Z.dreh = 0.16 * (1 - q);
            Z.saeule = 0.5 + 0.7 * q;
            for (let i = 0; i < 7; i++)
              dazu(
                funke(cx + (R() - 0.5) * 48, BODEN + Z.y - 38 + R() * 20, 30, ['#7fd0ff', '#ffffff', '#bfeaff'][i % 3], {
                  a: -Math.PI / 2,
                  b: 0.8,
                  x: { g: 0, gr: 1.4 + R() * 2.2 }
                })
              );
          });
        }
        Z.da = 1;
        Z.y = Z.dreh = Z.dunkel = 0;
        lauf(0.7, q => (Z.saeule = 1.2 * (1 - q)));
        Z.beben = 2.2;
        Z.hell = 0.85;
        stoss([70, 40, 30]);
        dazu(ring(cx, BODEN + 1, 95, '#bfeaff', 0.75, 0.16));
        dazu(ring(cx, BODEN + 1, 60, '#ffffff', 0.5, 0.16));
        dazu(ring(cx, 58, 80, '#7fd0ff', 0.6));
        mal(46, () => splitter(cx + (R() - 0.5) * 40, BODEN, 75));
        mal(60, () => funke(cx + (R() - 0.5) * 44, BODEN, 85, '#7fd0ff', { a: -Math.PI / 2, b: 2.9 }));
        lauf(0.45, q => (Z.st = 1 - 0.16 * Math.sin(q * Math.PI) * (1 - q)));
        lauf(0.9, q => (Z.strahl = 0.5 * raus(q)));
        lauf(1, q => (Z.kreis = raus(q)));
        await lauf(0.95, q => (Z.zacken = feder(q)));
        Z.zacken = 1;
        funkeln(1e6, 2.2, cx - 40, cx + 40, 36, 82);
      },
      bereit(k) {
        Z.naechst = k;
        if (ruhig) malen(0);
      },
      // Ein Schloss zittert, bekommt Sprünge und zerspringt, die Kette fällt in Gliedern herunter
      async brich(k) {
        Z.naechst = -1;
        const [x, y] = [truheX(KETTEN[k].s[0]), truheY(KETTEN[k].s[1] + 6)];
        ton('d_riss');
        await lauf(0.34, q => {
          Z.wackel[k] = Math.sin(q * 46) * 0.22 * q;
          Z.riss[k] = q;
          Z.beben = 0.35 * q;
        });
        Z.ketten[k] = 0;
        ton('d_bruch');
        stoss([25, 30, 55]);
        Z.beben = 1.3;
        Z.hell = 0.5;
        dazu(ring(x, y, 36, '#ffffff', 0.45));
        dazu(ring(x, y, 52, '#7fd0ff', 0.6));
        mal(40, () => splitter(x, y, 62));
        mal(34, () => funke(x, y, 70, '#bfeaff'));
        mal(7, i => stein(x, y, (R() - 0.5) * 80, -30 - R() * 50, i % 2 ? 0 : 3, { gr: 1 + R() }));
        for (const [gx, gy, w, seite] of KETTEN[k].l)
          dazu({
            art: 'glied',
            k: seite,
            x: truheX(gx),
            y: truheY(gy),
            vx: (R() - 0.5) * 46,
            vy: -10 - R() * 42,
            g: 130,
            luft: 0.2,
            l: 0,
            d: 1.1 + R() * 0.6,
            r: w,
            vr: (R() - 0.5) * 20,
            boden: 1
          });
        Z.spalt = [0.12, 0.3, 0.5][k];
        lauf(0.3, q => (Z.st = 1 + 0.07 * Math.sin(q * Math.PI)));
        await warte(0.32);
      },
      // Münzen springen aus der Ritze und fliegen zum Kontostand. an(Anteil) bei jeder Ankunft
      async muenzen(zx, zy, an) {
        const n = Math.max(12, Math.round(54 * viel));
        let da = 0;
        ton('d_muenzen');
        if (ruhig) return an(1);
        for (let i = 0; i < n; i++)
          teile.push({
            art: 'muenze',
            x: cx + (R() - 0.5) * 36,
            y: truheY(-46),
            vx: (R() - 0.5) * 74,
            vy: -58 - R() * 48,
            g: 120,
            luft: 0.3,
            l: -(i / n) * 0.75,
            d: 9,
            gr: 1.5 + R() * 0.9,
            r: R() * 6,
            vr: 8 + R() * 9,
            ziel: [zx + (R() - 0.5) * 16, zy],
            ab: 0.42 + R() * 0.2,
            an() {
              da++;
              an(da / n);
              if (da % 3 === 0) dazu(funke(zx + (R() - 0.5) * 18, zy, 22, '#ffe28a', { x: { d: 0.35 } }));
            }
          });
        while (da < n && !aus) await warte(0.05);
      },
      // Der Faktor. l: gezogene Folge, ziel: Stelle, an der sie stehen bleibt
      async walze(l, ziel) {
        const w = (Z.walze = { l, ziel, pos: 1, a: 0, fertig: 0 });
        lauf(0.25, q => (w.a = q));
        let vor = 1;
        await lauf(3.3, q => {
          w.pos = mix(1, ziel, 1 - (1 - q) ** 3.6);
          const k = Math.floor(w.pos + 0.5);
          if (k !== vor) {
            vor = k;
            ton('d_tick');
          }
        });
        w.pos = ziel;
        await warte(0.22);
        const m = l[ziel],
          F = MALFARBE[m];
        ton('d_mal', m);
        stoss(m > 3 ? [60, 40, 60, 40, 140] : [50, 30, 40]);
        Z.beben = { 2: 1, 3: 1.5, 5: 2.4, 10: 3.4 }[m];
        Z.hell = { 2: 0.3, 3: 0.45, 5: 0.7, 10: 0.95 }[m];
        dazu(ring(cx, 47, 70, F[1], 0.6));
        mal({ 2: 30, 3: 50, 5: 90, 10: 130 }[m], () => funke(cx, 47, m > 3 ? 120 : 80, m === 10 ? BUNT[Math.floor(R() * 6)] : F[1]));
        if (m > 2) mal(m > 3 ? 44 : 20, () => stein(cx, 47, (R() - 0.5) * 170, -20 - R() * 95, { 3: 2, 5: 3 }[m] || Math.floor(R() * 5)));
        if (m > 3) {
          Z.strahlF = F[1];
          Z.zackenF = F[1];
          Z.bunt = m === 10 ? 1 : 0;
          lauf(0.4, q => (Z.strahl = 0.5 + 0.5 * q));
          for (let i = 0; i < (m === 10 ? 5 : 3); i++) setzRing(i, F[1]);
        }
        await lauf(0.42, q => (w.fertig = feder(q)));
        w.fertig = 1;
      },
      // Blitze von der Zahl zum Kontostand
      async schlag(m, zx, zy) {
        const F = MALFARBE[m];
        ton('d_blitz');
        for (let i = 0; i < { 2: 2, 3: 3, 5: 5, 10: 8 }[m]; i++)
          Z.blitze.push({
            x0: cx + (R() - 0.5) * 12,
            y0: 36,
            x1: zx + (R() - 0.5) * 34,
            y1: zy,
            l: -i * 0.05,
            d: 0.34 + R() * 0.2,
            f: m === 10 ? BUNT[i % 6] : F[1]
          });
        mal(26, () => funke(zx + (R() - 0.5) * 34, zy, 46, F[1]));
        dazu(ring(zx, zy, 40, F[1], 0.5, 0.5));
        Z.beben = Math.max(Z.beben, 0.9);
        await warte(0.5);
      },
      async walzeWeg() {
        const w = Z.walze;
        if (!w) return;
        await lauf(0.3, q => (w.a = 1 - q));
        Z.walze = null;
      },
      // Vor dem Öffnen: alles wird in die Truhe gesogen, sie bebt immer stärker
      async ladung() {
        ton('d_lade');
        lauf(1.5, q => (Z.kreis = 1 - rein(q)));
        quelle(1.3, 90, () => {
          const a = R() * TAU,
            r = 46 + R() * 34;
          return {
            art: 'funke',
            x: cx + Math.cos(a) * r,
            y: 60 + Math.sin(a) * r * 0.7,
            vx: -Math.cos(a) * r * 1.7,
            vy: -Math.sin(a) * r * 1.2,
            g: 0,
            luft: 0,
            l: 0,
            d: 0.56,
            gr: 1.6 + R(),
            f: R() < 0.5 ? '#ffffff' : '#7fd0ff'
          };
        });
        await lauf(1.5, q => {
          Z.spalt = mix(0.5, 1, q);
          Z.beben = 0.25 + 1.1 * q * q;
          Z.dunkel = 0.42 * Math.sin((q * Math.PI) / 2);
          Z.deckel.y = -Math.abs(Math.sin(q * q * 34)) * 2.6 * q;
          Z.strahl = mix(Z.strahl, 0.15, 0.08);
        });
        // ein Atemzug Stille
        Z.beben = 0;
        await warte(0.16);
      },
      // Der Deckel fliegt weg, eine Lichtsäule schießt hoch. stufe 2 Luxus, 3 Legendär
      async knall(f, stufe) {
        ton('d_knall', stufe);
        stoss([120, 40, 60, 40, 160]);
        Z.hell = 1.25;
        Z.beben = stufe === 3 ? 3.6 : 2.8;
        Z.dunkel = Z.spalt = 0;
        Z.saeuleF = Z.strahlF = Z.zackenF = f;
        Z.bunt = 0;
        Z.innen = 1;
        const d = Z.deckel;
        lauf(0.95, q => {
          d.y = -190 * raus(q) - 40 * q;
          d.x = 38 * q;
          d.r = 5.4 * q;
        }).then(() => (d.da = 0));
        if (ruhig) d.da = 0;
        for (let i = 0; i < 3; i++) setzRing(i, i % 2 ? '#ffffff' : f);
        dazu(ring(cx, BODEN + 1, 110, f, 0.8, 0.16));
        mal(90, () => funke(cx, truheY(-50), 130, R() < 0.4 ? '#ffffff' : f, { a: -Math.PI / 2, b: 2.6 }));
        mal(50, i => stein(cx + (R() - 0.5) * 30, truheY(-50), (R() - 0.5) * 130, -70 - R() * 85, i % 5));
        quelle(stufe === 3 ? 3.4 : 2.2, 34, () => stein(cx + (R() - 0.5) * 26, truheY(-50), (R() - 0.5) * 96, -72 - R() * 62, Math.floor(R() * 5)));
        lauf(0.35, q => (Z.saeule = feder(q))).then(() => lauf(2.4, q => (Z.saeule = 1 - 0.45 * q)));
        lauf(0.5, q => (Z.strahl = mix(0.3, 1, q)));
        funkeln(5, 12, cx - 60, cx + 60, 6, 78, f);
        if (stufe === 3) feuerwerk(6.5);
        await warte(0.75);
      },
      // Übersprungen: gleich das Schlussbild
      sofort(f, stufe) {
        laeufe = [];
        quellen = [];
        teile = [];
        Object.assign(Z, {
          da: 0,
          walze: null,
          blitze: [],
          dunkel: 0,
          spalt: 0,
          zacken: 0,
          saeule: 0,
          bunt: 0,
          strahl: 1,
          strahlF: f,
          strahlY: 30,
          beben: 0,
          hell: 0.6
        });
        mal(70, () => funke(cx, 34, 120, R() < 0.4 ? '#ffffff' : f));
        funkeln(5, 12, cx - 60, cx + 60, 6, 78, f);
        if (stufe === 3) feuerwerk(4);
        if (ruhig) malen(0);
      },
      // Die Truhe versinkt, das Teil übernimmt die Bühne (es ist kein Teil dieses Bilds)
      ende(y = 30) {
        const von = Z.strahlY;
        lauf(0.8, q => {
          Z.strahlY = mix(von, y, raus(q));
          Z.alpha = 1 - q;
          Z.y = 16 * rein(q);
          Z.zacken = 1 - q;
          Z.kreis = 0;
          if (q === 1) Z.da = 0;
        });
        lauf(3, q => (Z.saeule = Math.min(Z.saeule, 1 - q)));
        if (ruhig) {
          Z.saeule = 0;
          malen(0);
        }
      }
    };
    function setzRing(i, f) {
      const r = ring(cx, 54, 90 + i * 22, f, 0.7);
      r.l = -i * 0.11;
      dazu(r);
    }
    function feuerwerk(sek) {
      quelle(sek, 2.4 / viel, () => {
        const x = mix(B * 0.08, B * 0.92, R()),
          y = 10 + R() * 34,
          f = R() < 0.55 ? '#ffd24d' : BUNT[Math.floor(R() * 6)];
        mal(26, i =>
          funke(x, y, 0, f, {
            x: { vx: Math.cos((i / 26) * TAU) * (26 + R() * 16), vy: Math.sin((i / 26) * TAU) * (26 + R() * 16), g: 26, d: 0.9 + R() * 0.5, gr: 1.3 }
          })
        );
        return ring(x, y, 16, f, 0.4);
      });
    }
    return api;
  }
  root.DiamantShow = { neu, MALFARBE };
})(typeof globalThis !== 'undefined' ? globalThis : this);
