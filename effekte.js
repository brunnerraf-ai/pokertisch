/* Siegeffekte: Werkzeug und Motor. Malt auf eine durchsichtige Fläche über dem Tisch, kennt weder Spiel noch Shop.
   play(canvas, art, { W, H, dpr, x, y, px, py, seats, do }) – x, y: Gewinner, px, py: Pot, seats: Plätze der Mitspieler, alles in Bühnenpunkten.
   do(was, wie) bittet die Bühne um Hilfe (wackeln, schweben, einsaugen …, siehe fxHilfe in 04_bewegung.js). Liefert eine Funktion zum Beenden.
   Die Effekte selbst: effekte_klein.js, effekte_gross.js, effekte_feste.js. Jeder: { ms, hoch, make(E) => step(c, t, dt) }, t in Sekunden, u = Bühneneinheit
   Zwei Welten: Mit o.watt laufen dieselben Effekte bayerisch (E.watt). Karten, Chips, Münzen und Farbzeichen tauscht der Werkzeugkasten von selbst,
   die Sachen dafür (Bierdeckel, Karten, Lebkuchen, Hut …) und die Farbtöne je Effekt stehen in effekte_watt.js */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2,
    R = (a, b) => a + Math.random() * (b - a),
    any = l => l[Math.floor(Math.random() * l.length)],
    many = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
    clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
    mix = (a, b, q) => a + (b - a) * q;
  const ease = t => 1 - (1 - clamp(t)) ** 3,
    inout = t => {
      t = clamp(t);
      return t * t * (3 - 2 * t);
    },
    rein = t => clamp(t) ** 3,
    back = t => {
      t = clamp(t) - 1;
      return 1 + 2.7 * t * t * t + 1.7 * t * t;
    },
    prall = t => {
      t = clamp(t);
      return t < 0.55
        ? (t / 0.55) ** 2
        : t < 0.82
          ? 1 - 0.16 * Math.sin(((t - 0.55) / 0.27) * Math.PI)
          : 1 - 0.04 * Math.sin(((t - 0.82) / 0.18) * Math.PI);
    }; // prall: fallen und zweimal nachfedern
  const fenster = (t, a, b, ein = 0.2, aus = 0.3) => clamp((t - a) / ein) * clamp((b - t) / aus); // weich an ab a, weich aus bis b
  const WELT = { an: false, farbe: null }, // an: gerade wird die Watten-Fassung gemalt; farbe: ihr Farbtausch für den laufenden Effekt
    B = () => root.Effekte.Bayern;
  /* Farbtausch: Alle Farben, die auf c gesetzt werden, laufen durch F */
  const STIL = ['fillStyle', 'strokeStyle', 'shadowColor'].map(k => [k, Object.getOwnPropertyDescriptor(root.CanvasRenderingContext2D.prototype, k)]),
    bunt = (c, F) => {
      if (F && !c._bunt) {
        c._bunt = 1;
        for (const [k, d] of STIL)
          Object.defineProperty(c, k, { get: () => d.get.call(c), set: v => d.set.call(c, c._F && typeof v === 'string' ? c._F(v) : v) });
      }
      c._F = F;
    },
    farb = (c, col) => (c._F ? c._F(col) : col);
  /* einmal gemalte Bilder, danach nur noch kopiert, je Welt eigene */
  const C = {},
    pic = (k, w, h, f) => {
      if (WELT.an) k = 'w:' + k;
      if (C[k]) return C[k];
      const v = document.createElement('canvas');
      v.width = w;
      v.height = h;
      f(v.getContext('2d'), w, h);
      return (C[k] = v);
    },
    picE = (k, w, h, f) =>
      pic(k, w, h, (c, a, b) => {
        if (WELT.farbe) bunt(c, WELT.farbe);
        f(c, a, b);
      }); // für die Effekte: mit Farbtausch
  const glowPic = col =>
    pic('g' + col, 64, 64, c => {
      const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, col);
      g.addColorStop(0.35, col + '88');
      g.addColorStop(1, col + '00');
      c.fillStyle = g;
      c.fillRect(0, 0, 64, 64);
    });
  const glow = (c, x, y, r, col, a = 1) => {
    if (a <= 0.01 || r <= 0) return;
    c.globalAlpha = Math.min(1, a);
    c.drawImage(glowPic(farb(c, col)), x - r, y - r, 2 * r, 2 * r);
    c.globalAlpha = 1;
  };
  const rauchPic = col =>
    pic('r' + col, 96, 96, c => {
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU,
          x = 48 + Math.cos(a) * 17 * (i ? 1 : 0),
          y = 48 + Math.sin(a) * 17 * (i ? 1 : 0),
          g = c.createRadialGradient(x, y, 0, x, y, 29);
        g.addColorStop(0, col + '70');
        g.addColorStop(0.6, col + '38');
        g.addColorStop(1, col + '00');
        c.fillStyle = g;
        c.fillRect(0, 0, 96, 96);
      }
    });
  const rauch = (c, x, y, r, col, a = 1, rot = 0) => {
    if (a <= 0.01 || r <= 0) return;
    c.save();
    c.globalAlpha = Math.min(1, a);
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.drawImage(rauchPic(farb(c, col)), -r, -r, 2 * r, 2 * r);
    c.restore();
  };
  const put = (c, img, x, y, w, rot = 0, sx = 1, sy = 1, a = 1) => {
    if (a <= 0.01) return;
    c.save();
    c.globalAlpha = clamp(a);
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(sx, sy);
    const h = (w * img.height) / img.width;
    c.drawImage(img, -w / 2, -h / 2, w, h);
    c.restore();
  };
  const add = (c, f) => {
    const v = c.globalCompositeOperation;
    c.globalCompositeOperation = 'lighter';
    f();
    c.globalCompositeOperation = v;
  };
  const poly = (c, p) => {
    c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  };
  const weg = (c, p) => {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
  }; // Startpunkt, dann je Stützpunkt und Ziel
  const lin = (c, x0, y0, x1, y1, l) => {
      const g = c.createLinearGradient(x0, y0, x1, y1);
      l.forEach(([k, col]) => g.addColorStop(k, farb(c, col)));
      return g;
    },
    rad = (c, x, y, r0, r1, l) => {
      const g = c.createRadialGradient(x, y, r0, x, y, r1);
      l.forEach(([k, col]) => g.addColorStop(k, farb(c, col)));
      return g;
    };
  /* Zeichen und Dinge vom Pokertisch */
  const SPADE = new Path2D('M0-10C5-4 10-1 10 4a4.6 4.6 0 0 1-8 3c.3 2.5 1 4 3 5h-10c2-1 2.7-2.5 3-5a4.6 4.6 0 0 1-8-3c0-5 5-8 10-14z'),
    HEART = new Path2D('M0 10C-14 0-11-10-5-10-2-10 0-7 0-5 0-7 2-10 5-10 11-10 14 0 0 10z'),
    DIA = new Path2D('M0-11L8 0 0 11-8 0z');
  const CLUB = (() => {
      const p = new Path2D();
      for (const [x, y] of [
        [0, -5],
        [-5, 2],
        [5, 2]
      ]) {
        p.moveTo(x + 4.8, y);
        p.arc(x, y, 4.8, 0, TAU);
      }
      p.addPath(new Path2D('M-1 1h2c.2 5 1 7.5 3.5 9h-9c2.500-1.500 3.300-4 3.500-9z'));
      return p;
    })(),
    SUIT = [SPADE, HEART, CLUB, DIA],
    POKER = SUIT.slice(); // SUIT[0] ist das Wappen (Pik oder Eichel). welt() tauscht den Inhalt
  function welt(an, kind) {
    an = !!an && !!B();
    WELT.farbe = an ? B().TON[kind] || null : null;
    if (an !== WELT.an) {
      WELT.an = an;
      SUIT.splice(0, 4, ...(an ? B().ZEICHEN : POKER));
    }
  }
  const BUNT = ['#f2c14e', '#ff5d5d', '#5fd38a', '#6fd0ff', '#ffffff', '#c79bff', '#ff8fc7'],
    CH = ['#c8202f', '#1d8a4a', '#1f6fb5', '#7a2fa0', '#d9a02b'];
  const coinPic = () =>
    pic('coin', 96, 96, c => {
      c.translate(48, 48);
      let g = lin(c, -40, -40, 40, 40, [
        [0, '#fff3b8'],
        [0.45, '#f2b92c'],
        [1, '#a8690c']
      ]);
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, 46, 0, TAU);
      c.fill();
      g = lin(c, 30, 30, -30, -30, [
        [0, '#ffe68a'],
        [1, '#c98a16']
      ]);
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, 36, 0, TAU);
      c.fill();
      c.strokeStyle = '#a8690c80';
      c.lineWidth = 1.5;
      for (let i = 0; i < 40; i++) {
        const a = (i / 40) * TAU;
        c.beginPath();
        c.moveTo(Math.cos(a) * 41, Math.sin(a) * 41);
        c.lineTo(Math.cos(a) * 45, Math.sin(a) * 45);
        c.stroke();
      }
      c.scale(2.1, 2.1);
      c.fillStyle = '#8a560a';
      c.fill(SUIT[0]);
      c.translate(-0.7, -0.8);
      c.fillStyle = '#fff0b0';
      c.globalAlpha = 0.55;
      c.fill(SUIT[0]);
    });
  /* Münze mit Rand: phi dreht sie um die eigene Achse, rot legt die Achse schräg */
  const muenze = (c, x, y, r, phi, rot = 0, a = 1) => {
    if (a <= 0.01) return;
    const k = Math.cos(phi),
      w = Math.max(0.06, Math.abs(k)),
      d = r * 0.16 * Math.abs(Math.sin(phi));
    c.save();
    c.globalAlpha = clamp(a);
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.fillStyle = '#9a5f0c';
    c.beginPath();
    c.ellipse(d * Math.sign(k * Math.sin(phi)), 0, r * w, r, 0, 0, TAU);
    c.fill();
    if (d > 0.02 * r) c.fillRect(Math.min(0, d * Math.sign(k * Math.sin(phi))), -r, d, 2 * r);
    c.scale(w, 1);
    c.drawImage(coinPic(), -r, -r, 2 * r, 2 * r);
    c.restore();
  };
  const cardPic = i =>
    pic('card' + i, 60, 84, c => {
      c.fillStyle = '#fffdf6';
      c.beginPath();
      c.roundRect(1, 1, 58, 82, 8);
      c.fill();
      c.strokeStyle = '#0003';
      c.stroke();
      c.translate(30, 44);
      c.scale(1.7, 1.7);
      c.fillStyle = i % 2 ? '#c8202f' : '#15181d';
      c.fill(SUIT[i]);
      c.setTransform(1, 0, 0, 1, 11, 14);
      c.scale(0.62, 0.62);
      c.fill(SUIT[i]);
      c.setTransform(1, 0, 0, 1, 49, 70);
      c.scale(-0.62, -0.62);
      c.fill(SUIT[i]);
    });
  const karte = (rang, s, gold) =>
    (WELT.an && B().karte(rang, s, gold))
    || pic('k' + rang + s + (gold ? 'g' : ''), 180, 252, (c, w, h) => {
      c.fillStyle = gold
        ? lin(c, 0, 0, w, h, [
            [0, '#fffbe8'],
            [0.5, '#fff0bf'],
            [1, '#f7d98a']
          ])
        : '#fffdf6';
      c.beginPath();
      c.roundRect(3, 3, w - 6, h - 6, 18);
      c.fill();
      c.strokeStyle = gold ? '#c98a16' : '#d9a02b';
      c.lineWidth = gold ? 7 : 3;
      c.beginPath();
      c.roundRect(10, 10, w - 20, h - 20, 13);
      c.stroke();
      const col = s % 2 ? '#c8202f' : '#15181d',
        eck = () => {
          c.fillStyle = col;
          c.font = '700 48px "Barlow Condensed","Roboto Condensed",sans-serif';
          c.textAlign = 'center';
          c.fillText(rang, 36, 58);
          c.save();
          c.translate(36, 82);
          c.scale(1.35, 1.35);
          c.fill(SUIT[s]);
          c.restore();
        };
      eck();
      c.save();
      c.translate(w, h);
      c.rotate(Math.PI);
      eck();
      c.restore();
      c.save();
      c.translate(w / 2, h / 2 + 4);
      c.scale(5, 5);
      c.fillStyle = col;
      c.fill(SUIT[s]);
      c.restore();
    });
  const rueck = () =>
    pic('rueck', 120, 168, (c, w, h) => {
      c.fillStyle = '#fffdf6';
      c.beginPath();
      c.roundRect(2, 2, w - 4, h - 4, 13);
      c.fill();
      c.fillStyle = lin(
        c,
        0,
        0,
        w,
        h,
        WELT.an
          ? [
              [0, '#4aa3ea'],
              [1, '#1d5fae']
            ]
          : [
              [0, '#c8202f'],
              [1, '#7d0f1c']
            ]
      );
      c.beginPath();
      c.roundRect(9, 9, w - 18, h - 18, 8);
      c.fill();
      c.strokeStyle = '#ffffff40';
      c.lineWidth = 2;
      for (let i = -10; i < 20; i++) {
        c.beginPath();
        c.moveTo(i * 14, 0);
        c.lineTo(i * 14 + h, h);
        c.moveTo(i * 14, 0);
        c.lineTo(i * 14 - h, h);
        c.save();
        c.clip();
        c.restore();
      }
      c.save();
      c.beginPath();
      c.roundRect(12, 12, w - 24, h - 24, 6);
      c.clip();
      for (let i = -12; i < 22; i++) {
        c.beginPath();
        c.moveTo(i * 13, 0);
        c.lineTo(i * 13 + h, h);
        c.moveTo(i * 13, 0);
        c.lineTo(i * 13 - h, h);
        c.stroke();
      }
      c.restore();
      c.save();
      c.translate(w / 2, h / 2);
      c.fillStyle = '#fffdf6';
      c.beginPath();
      c.arc(0, 0, 21, 0, TAU);
      c.fill();
      c.scale(1.5, 1.5);
      c.fillStyle = WELT.an ? '#1d5fae' : '#a01526';
      c.fill(SUIT[0]);
      c.restore();
    });
  const herz = (c, x, y, r, col = ['#ff9db5', '#e3123f'], a = 1, rot = 0) => {
    if (a <= 0.01) return;
    c.save();
    c.globalAlpha = clamp(a);
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.scale(r / 10, r / 10);
    c.fillStyle = lin(c, -8, -10, 8, 10, [
      [0, col[0]],
      [1, col[1]]
    ]);
    c.fill(HEART);
    c.fillStyle = '#ffffffa0';
    c.beginPath();
    c.ellipse(-5.5, -5.6, 2.6, 1.5, -0.7, 0, TAU);
    c.fill();
    c.restore();
  };
  const heartPic = k =>
    pic('heart' + k, 64, 64, c =>
      herz(
        c,
        32,
        33,
        25,
        [
          ['#ff9db5', '#e3123f'],
          ['#ffd0e4', '#ff5fa2'],
          ['#ff6b6b', '#a80f2a']
        ][k]
      )
    );
  const chipPic = col =>
    (WELT.an && B().deckel(col))
    || pic('chip' + col, 72, 72, c => {
      c.translate(36, 36);
      c.fillStyle = col;
      c.beginPath();
      c.arc(0, 0, 34, 0, TAU);
      c.fill();
      c.strokeStyle = '#fffdf4';
      c.lineWidth = 11;
      c.setLineDash([17.8, 17.8]);
      c.beginPath();
      c.arc(0, 0, 28, 0, TAU);
      c.stroke();
      c.setLineDash([]);
      c.strokeStyle = '#ffffffa0';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(0, 0, 18, 0, TAU);
      c.stroke();
      c.fillStyle = '#ffffff26';
      c.beginPath();
      c.arc(0, 0, 17, 0, TAU);
      c.fill();
    });
  const chip = (c, x, y, s, col, rot = 0, flat = 1, a = 1) => {
    if (a <= 0.01) return;
    c.save();
    c.globalAlpha = clamp(a);
    c.translate(x, y);
    c.rotate(rot);
    c.scale(1, flat);
    c.drawImage(chipPic(col), -s, -s, 2 * s, 2 * s);
    c.restore();
  };
  const chip3 = (c, x, y, s, col, phi, a = 1) => chip(c, x, y, s, col, phi * 0.4, 0.35 + 0.65 * Math.abs(Math.cos(phi)), a); // wirbelt durch die Luft
  /* Chips fliegen im Bogen zum Gewinner. von: Ausgangspunkt, sonst der Pot */
  const haul = (E, n, at, sp = 0.05) => {
    const u = E.u,
      L = many(n, i => ({ at: at + i * sp, c: any(CH), h: R(6, 15) * u, dx: R(-5, 5) * u, dy: R(-1.5, 2) * u, r: R(0, 6) }));
    return (c, t, von) => {
      for (const k of L) {
        const q = (t - k.at) / 0.7;
        if (q < 0 || q > 1.5) continue;
        const p = inout(q),
          [a, b] = von || [E.px, E.py];
        chip3(
          c,
          a + (E.x + k.dx - a) * p,
          b + (E.y + k.dy - b) * p - Math.sin(Math.min(1, q) * Math.PI) * k.h,
          1.55 * u,
          k.c,
          k.r + q * 7,
          clamp((1.5 - q) * 3)
        );
      }
    };
  };
  /* Teilchen: neu({x, y, vx, vy, g: Fall, d: Bremse, l: Lebenszeit, s: Größe, r, w: Drehung}), step ruft malen(p, 0…1) */
  const teile = () => {
    const L = [];
    return {
      L,
      neu: o => {
        L.push(Object.assign({ t: 0, l: 1, vx: 0, vy: 0, g: 0, d: 0, s: 1, r: 0, w: 0 }, o));
      },
      step(dt, malen) {
        for (let i = L.length - 1; i >= 0; i--) {
          const p = L[i];
          p.t += dt;
          if (p.t >= p.l) {
            L.splice(i, 1);
            continue;
          }
          if (p.t < 0) continue;
          const b = Math.max(0, 1 - p.d * dt);
          p.vx *= b;
          p.vy = p.vy * b + p.g * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.r += p.w * dt;
          malen(p, p.t / p.l);
        }
      }
    };
  };
  /* Stimmung */
  const dunkel = (c, E, rgb, a) => {
      if (a > 0.005) {
        c.fillStyle = `rgba(${rgb},${a})`;
        c.fillRect(0, 0, E.W, E.H);
      }
    },
    kino = (c, E, k) => {
      const b = 3.1 * E.u * k;
      if (b > 0.1) {
        c.fillStyle = '#000';
        c.fillRect(0, 0, E.W, b);
        c.fillRect(0, E.H - b, E.W, b);
      }
    };
  const ring = (c, x, y, r, w, col, a = 1, f = 1) => {
    if (a <= 0.01 || r <= 0 || w <= 0) return;
    c.globalAlpha = clamp(a);
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.ellipse(x, y, r, r * f, 0, 0, TAU);
    c.stroke();
    c.globalAlpha = 1;
  };
  const welle = (c, x, y, q, r, w, col, f = 1) => {
    if (q > 0 && q < 1) ring(c, x, y, r * ease(q), w * (1 - q), col, 1 - q, f);
  }; // Druckwelle, q läuft 0 … 1
  const strahlen = (c, x, y, n, r, w, col, a, rot = 0) => {
    if (a <= 0.01) return;
    col = farb(c, col);
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, col.slice(0, 7) + '00');
    c.globalAlpha = clamp(a);
    c.fillStyle = g;
    for (let i = 0; i < n; i++) {
      const b = rot + (i / n) * TAU,
        k = w * (i % 2 ? 0.6 : 1);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + Math.cos(b - k) * r, y + Math.sin(b - k) * r);
      c.lineTo(x + Math.cos(b + k) * r, y + Math.sin(b + k) * r);
      c.fill();
    }
    c.globalAlpha = 1;
  };
  const stern = (c, x, y, r, a = 1, col = '#ffffff') => {
    if (a <= 0.01 || r <= 0) return;
    glow(c, x, y, r * 1.2, col, a);
    c.globalAlpha = clamp(a);
    c.fillStyle = '#fff';
    for (const [w, l] of [
      [0, 1],
      [Math.PI / 2, 1],
      [Math.PI / 4, 0.4],
      [-Math.PI / 4, 0.4]
    ]) {
      c.save();
      c.translate(x, y);
      c.rotate(w + 0.12);
      c.beginPath();
      c.moveTo(-r * l, 0);
      c.quadraticCurveTo(0, -r * 0.06, r * l, 0);
      c.quadraticCurveTo(0, r * 0.06, -r * l, 0);
      c.fill();
      c.restore();
    }
    c.globalAlpha = 1;
  };
  const schein = (c, E, a, col = '#ffd98a', r = 18) => add(c, () => glow(c, E.x, E.y, r * E.u, col, a)); // Licht am Gewinner
  /* Blitz: gezackte Linie, dazu Äste */
  const zack = (x0, y0, x1, y1, j, n = 5) => {
    let P = [
      [x0, y0],
      [x1, y1]
    ];
    for (let i = 0; i < n; i++, j *= 0.55) {
      const Q = [P[0]];
      for (let k = 1; k < P.length; k++) {
        const [a, b] = P[k - 1],
          [e, f] = P[k],
          dx = e - a,
          dy = f - b,
          l = Math.hypot(dx, dy) || 1,
          o = R(-j, j);
        Q.push([(a + e) / 2 - (dy / l) * o, (b + f) / 2 + (dx / l) * o], P[k]);
      }
      P = Q;
    }
    return P;
  };
  const blitz = (c, P, w, col, a = 1) => {
    if (a <= 0.01) return;
    c.lineJoin = c.lineCap = 'round';
    for (const [k, s, b] of [
      [6, col, 0.16],
      [2.6, col, 0.5],
      [1, '#ffffff', 1]
    ]) {
      c.globalAlpha = clamp(a * b);
      c.strokeStyle = s;
      c.lineWidth = w * k;
      c.beginPath();
      P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.stroke();
    }
    c.globalAlpha = 1;
  };
  /* ruf('name', t, wann, was, wie): bittet die Bühne genau einmal */
  const rufer = E => {
    const da = {};
    return (k, t, at, was, wie) => {
      if (t >= at && !da[k]) {
        da[k] = 1;
        if (E.do) E.do(was, wie || {});
      }
    };
  };
  const FX = {},
    AT = {}; // AT: bei welchem Anteil der Zeit das Standbild für den Shop entsteht
  function play(cv, kind, o) {
    const f = FX[kind];
    if (!f) return () => {};
    const c = cv.getContext('2d');
    let d = o.dpr || 1,
      zeit = 0,
      n = 0;
    const E = Object.assign({ u: Math.min(o.W / 100, o.H / 46), seats: [] }, o);
    cv.width = Math.round(o.W * d);
    cv.height = Math.round(o.H * d);
    let on = true,
      last = 0,
      t = 0;
    welt(E.watt, kind);
    const ton = WELT.farbe && !WELT.farbe.nurBild ? WELT.farbe : null,
      step = f.make(E);
    /* Der Zeitstempel des ersten Bildes liegt auf manchen Handys VOR dem Start: nie rückwärts laufen (daran scheiterte das Ufo) */
    (function run(now) {
      if (!on || !cv.isConnected) return;
      const dt = last ? Math.max(0, Math.min(0.05, (now - last) / 1000)) * (o.rate || 1) : 0.001;
      if (last) {
        t += dt;
        const ms = now - last;
        if (ms > 0 && ms < 400) {
          zeit += ms;
          n++;
        }
      }
      last = now;
      if (n >= 12) {
        if (zeit / n > 27 && d > 0.8) {
          d = Math.max(0.8, d * 0.72);
          cv.width = Math.round(o.W * d);
          cv.height = Math.round(o.H * d);
        }
        zeit = n = 0;
      } // Handy kommt nicht mit: gröber malen statt ruckeln
      c.setTransform(d, 0, 0, d, 0, 0);
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, o.W, o.H);
      if (t * 1000 > f.ms) {
        on = false;
        if (o.end) o.end();
        return;
      }
      try {
        welt(E.watt, kind);
        if (ton) bunt(c, ton);
        step(c, t, dt);
      } catch (e) {
        if (!play.told) {
          play.told = 1;
          setTimeout(() => {
            throw e;
          });
        }
      }
      requestAnimationFrame(run);
    })(performance.now());
    return () => {
      on = false;
    };
  }
  // Standbild für den Shop: Effekt ein Stück vorspulen und das Bild behalten
  function still(cv, kind, w, h, watt) {
    welt(watt, kind);
    cv.width = w;
    cv.height = h;
    const c = cv.getContext('2d'),
      E = { u: w / 50, W: w, H: h, x: w / 2, y: h * 0.74, px: w / 2, py: h * 0.5, seats: [], bild: 1, watt },
      st = FX[kind].make(E),
      end = (FX[kind].ms * (AT[kind] || 0.5)) / 1000;
    for (let t = 0; t < end;) {
      t += 1 / 30;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'source-over';
      c.clearRect(0, 0, w, h);
      if (WELT.farbe && !WELT.farbe.nurBild) bunt(c, WELT.farbe);
      st(c, t, 1 / 30);
    }
    welt(false);
  }
  root.Effekte = {
    FX,
    AT,
    still,
    play,
    welt,
    bunt,
    coinPic,
    heartPic,
    cardPic,
    T: {
      TAU,
      R,
      any,
      many,
      clamp,
      mix,
      ease,
      inout,
      rein,
      back,
      prall,
      fenster,
      pic: picE,
      bild: pic,
      glow,
      rauch,
      put,
      add,
      poly,
      weg,
      lin,
      rad,
      SPADE,
      HEART,
      DIA,
      CLUB,
      SUIT,
      BUNT,
      CH,
      coinPic,
      muenze,
      cardPic,
      karte,
      rueck,
      herz,
      heartPic,
      chip,
      chip3,
      haul,
      teile,
      dunkel,
      kino,
      ring,
      welle,
      strahlen,
      stern,
      schein,
      zack,
      blitz,
      rufer
    }
  };
})(globalThis);
