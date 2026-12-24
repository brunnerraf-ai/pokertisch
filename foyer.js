/* Der Clubraum: die Startseite als Szene. Malt nur, kennt weder Spielstand noch Knöpfe.
   plan(W, H) sagt, wo was steht (in % der Bühne), room() malt das Standbild, life() bewegt Schnee, Lichter und Staub. */
(function (root) {
  'use strict';
  const FLOOR = 208,
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // Orte der Möbel, gerechnet für 780 Einheiten Breite (Höhe immer 360)
  const BASE = {
    online: [64, 100, 44, 164],
    shop: [268, 100, 58, 150],
    fenster: [431, 200, 28, 126],
    lernen: [590, 92, 52, 156],
    karriere: [708, 116, 40, 168],
    ich: [160, 122, 96, 250],
    heute: [55, 92, 238, 108],
    truhe: [716, 92, 252, 92]
  };
  function plan(W, H) {
    const w = (W / H) * 360,
      q = w / 780,
      s = clamp(q, 0.74, 1.08),
      out = { w, s, q };
    for (const k in BASE) {
      const [x, b, y, h] = BASE[k],
        low = k === 'heute' || k === 'truhe' || k === 'ich',
        yy = low ? 352 - (352 - y) * Math.min(1, s * 1.02) : FLOOR - (FLOOR - y) * (k === 'fenster' ? 1 : s);
      out[k] = { cx: x * q, x: x * q - (b * s) / 2, y: yy, w: b * s, h: h * (low ? Math.min(1, s * 1.02) : k === 'fenster' ? 1 : s) };
    }
    const tw = 0.645 * w,
      th = tw / 2.2;
    out.tisch = { cx: 431 * q, x: 431 * q - tw / 2, y: FLOOR - 1 - 0.205 * th, w: tw, h: th, back: FLOOR - 1, front: FLOOR - 1 + 0.695 * th };
    return out;
  }
  const SKY = {
    morgen: ['#2f4d92', '#8f7fb4', '#f0a58c', '#ffd9a6'],
    tag: ['#2f7fd0', '#74b6ea', '#bfe0f6', '#e8f4fb'],
    abend: ['#10173f', '#43306f', '#b4547c', '#f59a5e'],
    nacht: ['#040819', '#0c1640', '#1d2b62', '#3a4a86']
  };
  const zeit = d => {
    const h = d.getHours();
    return h < 5 ? 'nacht' : h < 9 ? 'morgen' : h < 16 ? 'tag' : h < 20 ? 'abend' : 'nacht';
  };
  const fasching = d => {
    if (!root.Feste || !root.Feste.easter) return false;
    const n = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - root.Feste.easter(d.getFullYear())) / 864e5);
    return n >= -59 && n <= -47;
  }; // bis Faschingsdienstag, knapp zwei Wochen lang
  const fest = d => {
      const m = d.getMonth() + 1,
        f = root.Feste && root.Feste.now(d);
      return f ? f.id : fasching(d) ? 'fasching' : m === 12 || (m === 1 && d.getDate() < 7) ? 'winter' : '';
    },
    kalt = F => ['xmas', 'silvester', 'winter'].includes(F); // Fest nach feste.js, dazu Winterdeko im Dezember
  function room(cv, W, H, dpr, o = {}) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'),
      k = cv.height / 360,
      L = plan(W, H),
      w = L.w,
      s = L.s;
    c.setTransform(k, 0, 0, k, 0, 0);
    let seed = 91;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
      T = o.zeit || 'abend',
      F = o.fest || '',
      dark = T === 'nacht' || T === 'abend',
      WT = o.stil === 'watt'; // WT: dieselbe Stube als Wirtshaus, wenn Watten gewählt ist
    const grad = (g, a) => {
        a.forEach((v, i) => g.addColorStop(i / (a.length - 1), v));
        return g;
      },
      lin = (x0, y0, x1, y1, ...a) => grad(c.createLinearGradient(x0, y0, x1, y1), a),
      rad = (x, y, r, ...a) => grad(c.createRadialGradient(x, y, 0, x, y, r), a);
    const box = (x, y, a, b, f) => {
        c.fillStyle = f;
        c.fillRect(x, y, a, b);
      },
      round = (x, y, a, b, r, f) => {
        c.fillStyle = f;
        c.beginPath();
        c.roundRect(x, y, a, b, r);
        c.fill();
      },
      poly = (f, ...p) => {
        c.fillStyle = f;
        c.beginPath();
        p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.closePath();
        c.fill();
      },
      dot = (x, y, r, f) => {
        c.fillStyle = f;
        c.beginPath();
        c.arc(x, y, r, 0, 6.3);
        c.fill();
      };
    const line = (col, lw, ...p) => {
        c.strokeStyle = col;
        c.lineWidth = lw;
        c.lineJoin = c.lineCap = 'round';
        c.beginPath();
        p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.stroke();
      },
      svg = (d, x, y, z, f, st, lw) => {
        c.save();
        c.translate(x, y);
        c.scale(z, z);
        const p = new Path2D(d);
        if (f) {
          c.fillStyle = f;
          c.fill(p);
        }
        if (st) {
          c.strokeStyle = st;
          c.lineWidth = lw;
          c.lineCap = c.lineJoin = 'round';
          c.stroke(p);
        }
        c.restore();
      };
    const glow = (x, y, r, col, a = 1) => {
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = a;
        c.fillStyle = rad(x, y, r, col, col + '55', col + '00');
        c.fillRect(x - r, y - r, 2 * r, 2 * r);
        c.restore();
      },
      brass = (x0, x1) => lin(x0, 0, x1, 0, '#7a4f16', '#ffe9ad', '#c78d32', '#7a4f16'),
      text = (t, x, y, px, col, f = '600') => {
        c.fillStyle = col;
        c.font = `${f} ${px}px "Barlow Condensed",sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(t, x, y);
      };
    const SPADE = 'M0-10C5-4 10-1 10 4a4.600 4.600 0 0 1-8 3c.3 2.500 1 4 3 5h-10c2-1 2.700-2.500 3-5a4.600 4.600 0 0 1-8-3c0-5 5-8 10-14z',
      HEART = 'M0 10C-14 0-11-10-5-10-2-10 0-7 0-5 0-7 2-10 5-10 11-10 14 0 0 10z';
    /* Wand: petrolgrüne Tapete mit Pik-Muster, darunter Nussholz */
    if (WT) {
      // Wirtshaus: Zirbenholz, Balken, geschnitzte Herzen in der Bank
      const b = 30;
      for (let x = -6, i = 0; x < w; x += b, i++) {
        box(x, 0, b, FLOOR, lin(x, 0, x + b, 0, ['#b87a3e', '#c4864a', '#ad6f35'][i % 3], ['#c98d50', '#cf9457', '#bd7f42'][i % 3], '#9c6229'));
        for (let k = 0; k < 3; k++) {
          c.globalAlpha = 0.2;
          const a = x + 4 + rnd() * (b - 8);
          line('#5a2f10', 0.7, [a, 0], [a + rnd() * 3 - 1.5, 80], [a, 150]);
          c.globalAlpha = 1;
        }
        if (rnd() < 0.7) {
          c.fillStyle = '#6b3a16aa';
          c.beginPath();
          c.ellipse(x + 6 + rnd() * 18, 22 + rnd() * 100, 2, 3, 0, 0, 6.3);
          c.fill();
        }
        line('#4a240999', 1.2, [x, 0], [x, FLOOR]);
      }
      box(0, 0, w, 15, lin(0, 0, 0, 15, '#3a1c08', '#7a4720'));
      box(0, 14, w, 2.2, lin(0, 14, 0, 16, '#ffe2a0', '#8a5d1c'));
      for (let x = 20; x < w; x += 88) box(x, 0, 15, 19, lin(x, 0, x + 15, 0, '#5a3214', '#94602f', '#4a2810'));
      box(0, 148, w, FLOOR - 148, lin(0, 148, 0, FLOOR, '#8a5426', '#4a2810'));
      box(0, 146, w, 4, lin(0, 146, 0, 150, '#e0a862', '#6b3a14'));
      for (let x = 6; x < w; x += 46) {
        round(x, 155, 38, 42, 1.5, '#0003');
        round(x + 1.2, 156.2, 36, 40, 1.5, lin(x, 156, x + 36, 196, '#a8692f', '#6b3d18'));
        svg(HEART, x + 19, 175, 0.62, '#3a1c08');
      }
      box(0, FLOOR - 5, w, 6, lin(0, FLOOR - 5, 0, FLOOR + 1, '#9c6229', '#2a1406'));
    } else {
      box(0, 0, w, FLOOR, lin(0, 0, 0, FLOOR, '#0b2b2f', '#17494b', '#123c3f'));
      for (let r = 0; r < 7; r++) for (let i = -1; i < w / 24 + 1; i++) svg(SPADE, i * 24 + (r % 2) * 12, 26 + r * 19, 0.5, '#ffffff0b');
      box(0, 0, w, 15, lin(0, 0, 0, 15, '#1b0d06', '#5a3118'));
      box(0, 14, w, 2.2, lin(0, 14, 0, 16, '#ffe2a0', '#8a5d1c'));
      box(0, 148, w, FLOOR - 148, lin(0, 148, 0, FLOOR, '#5b321a', '#2a1409'));
      box(0, 146, w, 4, lin(0, 146, 0, 150, '#a86c38', '#4a260f'));
      for (let x = 6; x < w; x += 46) {
        round(x, 155, 38, 42, 1.5, '#0004');
        round(x + 1.2, 156.2, 36, 40, 1.5, lin(x, 156, x + 36, 196, '#6d3e21', '#3a1d0d'));
        c.strokeStyle = '#d8ad5c40';
        c.lineWidth = 0.6;
        c.strokeRect(x + 4.5, 160, 29, 32);
      }
      box(0, FLOOR - 5, w, 6, lin(0, FLOOR - 5, 0, FLOOR + 1, '#7a4826', '#1d0d05'));
    }
    /* Boden: Fischgrät aus dunkler Eiche, im Wirtshaus breite Dielen */
    box(
      0,
      FLOOR,
      w,
      360 - FLOOR,
      WT ? lin(0, FLOOR, 0, 360, '#6b4322', '#96622f', '#4f2e14') : lin(0, FLOOR, 0, 360, '#3b2012', '#6b4022', '#2f180c')
    );
    const P = (X, z) => {
      const d = 1 / (1 + z * 1.15);
      return [w / 2 + X * d, FLOOR + ((360 - FLOOR) * (d - 1 / 2.15)) / (1 - 1 / 2.15)];
    };
    if (WT)
      for (let i = -20; i <= 20; i++) {
        const X = i * 40,
          a = P(X, 1),
          b = P(X, -0.14);
        c.globalAlpha = 0.16;
        if (i % 2) poly('#ffdca0', a, P(X + 40, 1), P(X + 40, -0.14), b);
        c.globalAlpha = 0.75;
        line('#2a1406', 1, a, b);
        c.globalAlpha = 1;
      }
    else
      for (let r = 0; r < 15; r++)
        for (let i = -24; i < 24; i++) {
          const z = r / 14,
            X = i * 44,
            up = (i + r) % 2 === 0,
            n = 0.075,
            col = ['#8a5a32', '#6b4020', '#7b4d29', '#55301a'][Math.floor(rnd() * 4)];
          const p = up
            ? [P(X, z), P(X + 44, z - n), P(X + 44, z - n - 0.066), P(X, z - 0.066)]
            : [P(X, z - n), P(X + 44, z), P(X + 44, z - 0.066), P(X, z - n - 0.066)];
          if (p.some(q => q[1] < FLOOR - 1) || z - n - 0.07 < -0.2) {
            if (z < 0.08) continue;
          }
          c.globalAlpha = 0.5;
          poly(col, ...p);
          c.globalAlpha = 0.4;
          line('#1a0b04', 0.4, ...p, p[0]);
        }
    c.globalAlpha = 1;
    box(0, FLOOR, w, 22, lin(0, FLOOR, 0, FLOOR + 22, '#000a', '#0000'));
    /* Teppich unter dem Tisch */
    {
      const t = L.tisch,
        x = t.cx,
        y = 300;
      for (const [a, b, f] of WT
        ? [
            [1.18, 1.18, '#0005'],
            [1.14, 1.14, '#e9dcc0'],
            [1.105, 1.09, '#2f6a3a'],
            [1.06, 1.03, '#e9dcc0'],
            [1.03, 0.99, '#a8323a'],
            [0.99, 0.94, '#e9dcc0'],
            [0.96, 0.9, '#2f6a3a']
          ]
        : [
            [1.18, 1.18, '#0006'],
            [1.14, 1.14, '#c79a4a'],
            [1.115, 1.1, '#5e1420'],
            [1.03, 0.98, '#c79a4a'],
            [1.015, 0.96, '#7a1c2b']
          ]) {
        c.fillStyle = f;
        c.beginPath();
        c.ellipse(x, y + (a > 1.16 ? 3 : 0), t.w * 0.5 * a, 66 * b, 0, 0, 6.3);
        c.fill();
      }
    }
    /* Großes Fenster */
    {
      const f = L.fenster,
        x = f.x,
        y = f.y,
        a = f.w,
        b = f.h,
        hz = y + b * 0.8;
      round(x - 7, y - 7, a + 14, b + 15, 4, lin(x, y, x, y + b, '#8a5227', '#3a1b0a'));
      round(x - 3, y - 3, a + 6, b + 6, 2, '#d8ad5c');
      c.save();
      c.beginPath();
      c.rect(x, y, a, b);
      c.clip();
      box(x, y, a, b, lin(0, y, 0, hz + 6, ...SKY[T]));
      if (dark) {
        for (let i = 0; i < 60; i++) dot(x + rnd() * a, y + rnd() * b * 0.5, 0.25 + rnd() * 0.5, `rgba(255,255,255,${0.3 + rnd() * 0.7})`);
        dot(x + a * 0.8, y + b * 0.2, 6.5, '#fff6dc');
        dot(x + a * 0.8 - 2.8, y + b * 0.2 - 1.3, 5.7, T === 'nacht' ? '#0b1437' : '#2b2561');
        glow(x + a * 0.8, y + b * 0.2, 26, '#fff0c8', 0.35);
      } else {
        const sx = x + a * (T === 'tag' ? 0.78 : 0.2),
          sy = y + b * (T === 'tag' ? 0.2 : 0.62);
        dot(sx, sy, 7, '#fffbe6');
        glow(sx, sy, 60, '#ffe9a8', 0.8);
        for (let i = 0; i < 7; i++) {
          c.globalAlpha = 0.65;
          c.fillStyle = '#fff';
          const cx = x + rnd() * a,
            cy = y + 10 + rnd() * b * 0.35;
          for (let j = 0; j < 4; j++) {
            c.beginPath();
            c.ellipse(cx + j * 5, cy - (j % 2) * 2, 6, 2.8, 0, 0, 6.3);
            c.fill();
          }
        }
        c.globalAlpha = 1;
      }
      const M = { morgen: ['#7d7fae', '#dfe3f5'], tag: ['#6f95b8', '#ffffff'], abend: ['#4a3a70', '#d9a9b8'], nacht: ['#1a2654', '#8fa3d8'] }[T],
        pk = [
          [-0.05, 0.5],
          [0.06, 0.34],
          [0.13, 0.44],
          [0.22, 0.26],
          [0.31, 0.42],
          [0.4, 0.32],
          [0.49, 0.45],
          [0.6, 0.28],
          [0.7, 0.42],
          [0.8, 0.33],
          [0.9, 0.46],
          [1.05, 0.36]
        ];
      poly(M[0], [x - 5, hz + 8], ...pk.map(([u, v]) => [x + u * a, y + b * (v + 0.3)]), [x + a + 5, hz + 8]);
      pk.forEach(([u, v], i) => {
        if (v > 0.4) return;
        const X = x + u * a,
          Y = y + b * (v + 0.3);
        poly(M[1], [X, Y], [X - 5.5, Y + 6.5], [X - 2, Y + 5], [X, Y + 7.5], [X + 2.5, Y + 5], [X + 5.5, Y + 6.5]);
      });
      const B = { morgen: ['#6b6286', '#4a4263'], tag: ['#b58f72', '#8a6a55'], abend: ['#2a2148', '#181430'], nacht: ['#111a3c', '#090e24'] }[T],
        roof = { morgen: '#8a5560', tag: '#b5533a', abend: '#3b2040', nacht: '#1a1c3c' }[T],
        lamp = () => (dark ? ['#ffd98a', '#ffc46a', '#fff0c2'][Math.floor(rnd() * 3)] : '#ffffff30');
      for (let r = 0; r < 2; r++)
        for (let X = x - 6; X < x + a;) {
          const q = 9 + rnd() * 11,
            h = (r ? 11 : 18) + rnd() * 11,
            Y = hz + (r ? 7 : 0);
          box(X, Y - h, q, h + 26, B[r]);
          poly(roof, [X - 0.8, Y - h], [X + q * 0.5, Y - h - 5.5], [X + q + 0.8, Y - h]);
          for (let yy = Y - h + 3; yy < Y + 20; yy += 4.2)
            for (let xx = X + 1.8; xx < X + q - 2; xx += 3.5) if (rnd() < (dark ? 0.5 : 0.8)) box(xx, yy, 1.5, 2.1, lamp());
          X += q + rnd() * 1.5;
        }
      {
        const X = x + a * 0.3,
          Y = hz + 8,
          br = { morgen: '#80586a', tag: '#b9694c', abend: '#3d2746', nacht: '#1b1f45' }[T],
          cu = { morgen: '#5d8f94', tag: '#6fae9c', abend: '#3f5f78', nacht: '#2b4a6e' }[T];
        box(X + 9, Y - 28, 34, 32, br);
        poly(roof, [X + 9, Y - 28], [X + 13, Y - 43], [X + 41, Y - 43], [X + 45, Y - 28]);
        for (const d of [0, 14]) {
          box(X + d, Y - 58, 9.5, 62, br);
          box(X + d, Y - 58, 2.2, 62, '#ffffff14');
          for (let j = 0; j < 4; j++) box(X + d + 3.6, Y - 53 + j * 11, 2.3, 5, dark ? '#ffd98a' : '#0004');
          box(X + d - 0.7, Y - 59.5, 11, 2, cu);
          svg('M-5 0C-6-4-4-8 0-11 4-8 6-4 5 0z', X + d + 4.75, Y - 59, 1, cu);
          line(cu, 0.9, [X + d + 4.75, Y - 69], [X + d + 4.75, Y - 75]);
          dot(X + d + 4.75, Y - 75, 0.9, '#ffdf8a');
        }
      } // zwei Türme mit runden Hauben
      {
        const X = x + a * 0.9,
          Y = hz + 6;
        line(B[0], 1.5, [X, Y], [X, Y - 72]);
        round(X - 3.2, Y - 58, 6.4, 7, 2, B[0]);
        round(X - 2.2, Y - 48, 4.4, 3, 1, B[0]);
        if (dark) dot(X, Y - 72, 1, '#ff5a5a');
      }
      if (kalt(F)) {
        for (let i = 0; i < 26; i++) {
          const X = x + (i * a) / 25;
          c.fillStyle = dark ? '#aebcec' : '#fff';
          c.beginPath();
          c.ellipse(X, y + b + 1, 7, 3 + rnd() * 3, 0, 0, 6.3);
          c.fill();
        }
      }
      poly('#ffffff12', [x + a * 0.1, y], [x + a * 0.22, y], [x + a * 0.02, y + b], [x - a * 0.1, y + b]);
      c.restore();
      for (let i = 1; i < 4; i++) box(x + (a * i) / 4 - 1.5, y, 3, b, brass(x + (a * i) / 4 - 1.5, x + (a * i) / 4 + 1.5));
      box(x, y + b * 0.3, a, 2, '#c99a48');
      round(x - 11, y + b + 4, a + 22, 6, 2, lin(0, y + b, 0, y + b + 10, '#b67a41', '#4a260f'));
      for (const [X, d] of [
        [x - 16, 1],
        [x + a + 16, -1]
      ]) {
        for (let i = 0; i < 5; i++) {
          const q = X + d * i * 5.2;
          poly(
            WT
              ? lin(q - 3, 0, q + 3, 0, '#d9cdb4', i % 2 ? '#d8303f' : '#fffaf0', '#c9bb9c')
              : lin(q - 3, 0, q + 3, 0, '#3f0913', '#a3283c', '#4a0c18'),
            [q - 3, 18],
            [q + 3, 18],
            [X + d * (i * (i < 5 ? 3.3 : 5)) + 3, 118],
            [X + d * i * 3.3 - 3, 118]
          );
        }
        round(X - 5 + d * 5, 116, 15 * 1, 4, 2, '#e2b45a');
        for (let i = 0; i < 4; i++) {
          const q = X + d * i * 3.6;
          poly(
            WT
              ? lin(q - 3, 0, q + 3, 0, '#d9cdb4', i % 2 ? '#d8303f' : '#fffaf0', '#c9bb9c')
              : lin(q - 3, 0, q + 3, 0, '#3f0913', '#8f2034', '#3f0913'),
            [q - 2.5, 120],
            [q + 2.5, 120],
            [q + d * i * 1.2 + 3.5, 184],
            [q + d * i * 1.2 - 3.5, 184]
          );
        }
      }
      if (WT)
        for (const [X, d] of [
          [x - 16, 1],
          [x + a + 16, -1]
        ])
          for (let i = 0; i < 9; i++) {
            c.globalAlpha = 0.55;
            const Y = 24 + i * 10.5,
              l = Math.max(3, 24 - i * 1.1);
            poly('#d8303f', [X - 3 * d, Y], [X + d * l, Y], [X + d * l, Y + 4], [X - 3 * d, Y + 4]);
            c.globalAlpha = 1;
          }
      box(x - 24, 15.5, a + 48, 4, brass(x - 24, x + a + 24));
      dot(x - 25, 17.5, 3.5, '#e9bd62');
      dot(x + a + 25, 17.5, 3.5, '#e9bd62');
    }
    /* Tür zur Online-Lounge */
    {
      const f = L.online,
        x = f.x + 10 * s,
        a = f.w - 20 * s,
        y = f.y + 18 * s,
        b = FLOOR - y;
      round(x - 7, y - 7, a + 14, b + 7, 5, lin(x, 0, x + a, 0, '#8a5227', '#3f1f0d', '#8a5227'));
      round(x - 2, y - 2, a + 4, b + 2, 2, '#d8ad5c');
      c.save();
      c.beginPath();
      c.rect(x, y, a, b);
      c.clip();
      box(x, y, a, b, lin(0, y, 0, FLOOR, '#0a1440', '#1b2f7a', '#5a2f8a'));
      const hx = x + a * 0.52,
        hy = y + b * 0.62;
      poly('#101b4a', [x, y], [hx - a * 0.2, y + b * 0.2], [hx - a * 0.2, hy + 8], [x, FLOOR]);
      poly('#16245c', [x + a, y], [hx + a * 0.2, y + b * 0.2], [hx + a * 0.2, hy + 8], [x + a, FLOOR]);
      box(hx - a * 0.2, y + b * 0.2, a * 0.4, b * 0.5, lin(0, y + b * 0.2, 0, hy, '#2a1a5e', '#7a3fb0'));
      poly(lin(0, hy, 0, FLOOR, '#3b2a78', '#120c30'), [hx - a * 0.2, hy + 8], [hx + a * 0.2, hy + 8], [x + a, FLOOR], [x, FLOOR]);
      for (const [u, q] of [
        [-1, '#39e6ff'],
        [1, '#ff4fa8']
      ])
        for (let i = 0; i < 3; i++) {
          const v = i / 3,
            X = hx + u * a * (0.22 + v * 0.24);
          line(q, 1 + v * 1.4, [X, y + b * (0.2 - v * 0.13)], [X, hy + 6 + v * 26]);
          glow(X, y + b * 0.4, 24, q, 0.4);
        }
      glow(hx, hy - 14, 34, '#b98aff', 0.6);
      c.restore();
      poly(lin(x, 0, x + 14 * s, 0, '#6b3a1a', '#8f5529'), [x, y], [x + 15 * s, y + 8 * s], [x + 15 * s, FLOOR + 5], [x, FLOOR]);
      dot(x + 12 * s, y + b * 0.52, 1.7, '#ffdf8a');
      poly(
        lin(0, FLOOR, 0, FLOOR + 60, '#8f8bff66', '#8f8bff00'),
        [x + 13 * s, FLOOR],
        [x + a, FLOOR],
        [x + a + 26, FLOOR + 60],
        [x + 4, FLOOR + 60]
      );
    }
    /* Schaufenster */
    {
      const f = L.shop,
        x = f.x + 4 * s,
        a = f.w - 8 * s,
        y = f.y + 14 * s,
        b = FLOOR - 4 - y;
      round(x - 5, y - 4, a + 10, b + 6, 3, lin(x, y, x, FLOOR, '#a06a35', '#3f1f0d'));
      box(x, y, a, b, lin(0, y, 0, y + b, '#5a3b52', '#2b1a33'));
      glow(x + a * 0.3, y + 14 * s, 54 * s, '#ffcf8a', 0.75);
      glow(x + a * 0.76, y + 14 * s, 50 * s, '#ffcf8a', 0.65);
      const mx = x + a * 0.3,
        my = y + b;
      box(mx - 1.5 * s, my - 34 * s, 3 * s, 32 * s, '#c79a4a');
      c.fillStyle = '#c79a4a';
      c.beginPath();
      c.ellipse(mx, my - 3 * s, 11 * s, 2.8 * s, 0, 0, 6.3);
      c.fill();
      poly(
        lin(mx - 19 * s, 0, mx + 19 * s, 0, '#a8790f', '#ffe08a', '#b8860b'),
        [mx - 11 * s, my - 82 * s],
        [mx + 11 * s, my - 82 * s],
        [mx + 19 * s, my - 74 * s],
        [mx + 14 * s, my - 58 * s],
        [mx + 15 * s, my - 32 * s],
        [mx - 15 * s, my - 32 * s],
        [mx - 14 * s, my - 58 * s],
        [mx - 19 * s, my - 74 * s]
      );
      poly('#fff7e2', [mx - 4 * s, my - 82 * s], [mx + 4 * s, my - 82 * s], [mx, my - 58 * s]);
      poly(
        '#8f1d2b',
        [mx - 1.3 * s, my - 78 * s],
        [mx + 1.3 * s, my - 78 * s],
        [mx + 1.7 * s, my - 62 * s],
        [mx, my - 59 * s],
        [mx - 1.7 * s, my - 62 * s]
      );
      dot(mx, my - 90 * s, 6.5 * s, '#e6d3bb');
      round(mx - 7.5 * s, my - 108 * s, 15 * s, 12.5 * s, 1.5, '#15181d');
      round(mx - 11.5 * s, my - 97 * s, 23 * s, 2.8 * s, 1.4, '#15181d');
      box(mx - 7.5 * s, my - 100 * s, 15 * s, 2.5 * s, '#c8202f');
      for (let r = 0; r < 3; r++) {
        const yy = y + b - (14 + r * 32) * s,
          xx = x + a * 0.56;
        box(xx, yy, a * 0.4, 2.2 * s, '#d8ad5c');
        box(xx, yy + 2.2 * s, a * 0.4, 2 * s, '#0004');
      }
      {
        const xx = x + a * 0.76,
          y0 = y + b - 14 * s,
          y1 = y0 - 32 * s,
          y2 = y1 - 32 * s;
        svg('M-13 0h26l-2-3h-22zM-9-3C-9-15 9-15 9-3z', xx, y2, s, '#2e7fb8');
        line(
          '#f2c14e',
          2 * s,
          [xx - 9 * s, y1 - 12 * s],
          [xx - 6 * s, y1 - 5 * s],
          [xx, y1 - 2.5 * s],
          [xx + 6 * s, y1 - 5 * s],
          [xx + 9 * s, y1 - 12 * s]
        );
        dot(xx, y1 - 2 * s, 2.7 * s, '#ff5fa2');
        round(xx - 13 * s, y0 - 7.5 * s, 11 * s, 5.5 * s, 2.2, '#111');
        round(xx + 2 * s, y0 - 7.5 * s, 11 * s, 5.5 * s, 2.2, '#111');
        line('#111', 1.2, [xx - 3 * s, y0 - 6 * s], [xx + 3 * s, y0 - 6 * s]);
      }
      poly('#ffffff16', [x + a * 0.5, y], [x + a * 0.68, y], [x + a * 0.38, y + b], [x + a * 0.2, y + b]);
      const n = 8;
      for (let i = 0; i < n; i++) {
        const X = x - 9 * s + (i * (a + 18 * s)) / n,
          q = (a + 18 * s) / n;
        poly(
          lin(0, y - 13 * s, 0, y + 9 * s, i % 2 ? '#fff6e0' : '#d8303f', i % 2 ? '#cbbb98' : '#7d1420'),
          [X + (n / 2 - i) * 0.9, y - 13 * s],
          [X + q + (n / 2 - i - 1) * 0.9, y - 13 * s],
          [X + q, y + 4 * s],
          [X, y + 4 * s]
        );
        c.fillStyle = i % 2 ? '#d9caa8' : '#8f1826';
        c.beginPath();
        c.arc(X + q / 2, y + 4 * s, q / 2, 0, 3.15);
        c.fill();
      }
    }
    /* Schultafel und Bücher */
    {
      const f = L.lernen,
        x = f.x + 3 * s,
        a = f.w - 6 * s,
        y = f.y + 6 * s,
        b = 70 * s;
      round(x - 5, y - 5, a + 10, b + 10, 3, lin(x, y, x + a, y + b, '#b67a41', '#5c3216'));
      box(x, y, a, b, lin(x, y, x + a, y + b, '#1c4a3a', '#0f2f26'));
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = 0.06;
        c.fillStyle = '#fff';
        c.beginPath();
        c.ellipse(x + rnd() * a, y + rnd() * b, 16, 5, 0.4, 0, 6.3);
        c.fill();
      }
      c.globalAlpha = 1;
      const ch = '#f2f5ec';
      text(WT ? 'Was sticht?' : 'Pot Odds', x + a * 0.5, y + 11 * s, 11.5 * s, '#ffe08a', '700');
      line('#ffe08a90', 0.8, [x + a * 0.24, y + 18 * s], [x + a * 0.76, y + 17 * s]);
      text(WT ? 'Maxi, Belli, Spitz' : '50 : 200 = 25 %', x + a * 0.5, y + 28 * s, 10 * s, ch);
      for (const [i, t, d, r] of WT
        ? [
            [0, 'K', HEART, -0.1],
            [1, '7', 'M0-9a9 9 0 1 0 .1 0M-9 0h18M0 3v5', 0.1]
          ]
        : [
            [0, 'A', SPADE, -0.1],
            [1, 'K', HEART, 0.1]
          ]) {
        c.save();
        c.translate(x + a * (0.34 + i * 0.3), y + 51 * s);
        c.rotate(r);
        c.scale(s, s);
        c.strokeStyle = ch;
        c.lineWidth = 1.1;
        c.beginPath();
        c.roundRect(-8.5, -12, 17, 24, 2.5);
        c.stroke();
        text(t, -3.2, -5.8, 9, ch, '700');
        if (WT && i) svg(d, 1.5, 4, 0.5, 0, '#ffe08a', 2.2);
        else svg(d, 1.5, 4, 0.5, i || WT ? '#ff9d9d' : ch);
        c.restore();
      }
      box(x - 3, y + b + 4, a + 6, 3.5, '#8a5227');
      round(x + a * 0.7, y + b + 1.5, 9, 2.8, 1, '#fff');
      round(x + a * 0.18, y + b + 0.8, 12, 3.6, 1, '#c86a4a');
      const y1 = FLOOR - 4;
      round(x - 4, y1 - 46 * s, a + 8, 47 * s, 2, lin(0, y1 - 46 * s, 0, y1, '#7a4826', '#2f170a'));
      for (let r = 0; r < 1; r++) {
        const by = y1 - 6 * s;
        box(x, y1 - 42 * s, a, 37 * s, '#1a0c05');
        for (let X = x + 1.5; X < x + a - 6;) {
          const q = (4 + rnd() * 3.5) * s,
            h = (23 + rnd() * 10) * s,
            col = ['#a3283c', '#2e6f9a', '#d9a441', '#2f7d5a', '#6a4a9a', '#d8cdb8', '#c05a2a'][Math.floor(rnd() * 7)];
          box(X, by - h, q, h, lin(X, 0, X + q, 0, '#0006', col, '#0004'));
          box(X + 0.6, by - h * 0.82, q - 1.2, 1.3, '#ffe9ad');
          box(X + 0.6, by - h * 0.2, q - 1.2, 1.3, '#ffe9ad');
          X += q + 0.5;
        }
      }
    }
    /* Pokalschrank */
    {
      const f = L.karriere,
        x = f.x + 4 * s,
        a = f.w - 8 * s,
        y = f.y + 8 * s,
        b = FLOOR - 3 - y;
      round(x - 6, y - 7, a + 12, b + 10, 4, lin(x, y, x + a, FLOOR, '#a06a35', '#3f1f0d'));
      poly(
        lin(0, y - 17 * s, 0, y - 6, '#c98a4a', '#6b3a1a'),
        [x - 7, y - 6],
        [x + a * 0.2, y - 13 * s],
        [x + a * 0.5, y - 19 * s],
        [x + a * 0.8, y - 13 * s],
        [x + a + 7, y - 6]
      );
      svg(SPADE, x + a / 2, y - 9 * s, 0.5 * s, '#ffdf8a');
      box(x, y, a, b, lin(0, y, 0, y + b, '#3a5a7a', '#14243a'));
      for (const u of [0.2, 0.5, 0.8]) glow(x + a * u, y + 4, 40 * s, '#fff0c8', 0.55);
      const cup = (X, Y, z, col) => {
        const g = lin(
          X - 9 * z,
          0,
          X + 9 * z,
          0,
          ...{
            g: ['#a86f12', '#fff0b0', '#e0a02a', '#8a560a'],
            s: ['#7d8791', '#ffffff', '#b9c4cc', '#5f6972'],
            b: ['#6e3d1a', '#f0b98a', '#b8733a', '#5a2f10']
          }[col]
        );
        c.strokeStyle = g;
        c.lineWidth = 1.8 * z;
        c.beginPath();
        c.arc(X - 8 * z, Y - 20 * z, 4 * z, 1.2, 5);
        c.moveTo(X + 8 * z, Y - 24 * z);
        c.arc(X + 8 * z, Y - 20 * z, 4 * z, -1.9, 1.9);
        c.stroke();
        c.save();
        c.translate(X, Y);
        c.scale(z, z);
        c.fillStyle = g;
        c.restore();
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(X - 8 * z, Y - 27 * z);
        c.lineTo(X + 8 * z, Y - 27 * z);
        c.quadraticCurveTo(X + 8 * z, Y - 13 * z, X + 1.6 * z, Y - 11 * z);
        c.lineTo(X + 1.6 * z, Y - 6 * z);
        c.lineTo(X + 5 * z, Y - 4 * z);
        c.lineTo(X - 5 * z, Y - 4 * z);
        c.lineTo(X - 1.6 * z, Y - 6 * z);
        c.lineTo(X - 1.6 * z, Y - 11 * z);
        c.quadraticCurveTo(X - 8 * z, Y - 13 * z, X - 8 * z, Y - 27 * z);
        c.fill();
        box(X - 7 * z, Y - 4 * z, 14 * z, 4 * z, '#2a1409');
      };
      const sh = b / 3;
      for (let r = 0; r < 3; r++) {
        const Y = y + sh * (r + 1) - 3 * s;
        box(x, Y, a, 3 * s, lin(0, Y, 0, Y + 3, '#ffe9b8', '#8a5d1c'));
        if (r === 0) {
          cup(x + a * 0.5, Y, 1.22 * s, 'g');
          cup(x + a * 0.18, Y, 0.85 * s, 's');
          cup(x + a * 0.82, Y, 0.85 * s, 'b');
        }
        if (r === 1) {
          for (const [u, q] of [
            [0.16, '#d8303f'],
            [0.39, '#2e7fb8'],
            [0.62, '#2f9d5a']
          ]) {
            poly(
              q,
              [x + a * u - 5 * s, Y - 33 * s],
              [x + a * u - 1 * s, Y - 33 * s],
              [x + a * u + 1.5 * s, Y - 18 * s],
              [x + a * u - 1.5 * s, Y - 18 * s]
            );
            poly(
              q,
              [x + a * u + 5 * s, Y - 33 * s],
              [x + a * u + 1 * s, Y - 33 * s],
              [x + a * u - 1.5 * s, Y - 18 * s],
              [x + a * u + 1.5 * s, Y - 18 * s]
            );
            dot(x + a * u, Y - 12 * s, 7.5 * s, '#a86f12');
            dot(x + a * u, Y - 12 * s, 6.5 * s, '#ffd86a');
            svg(SPADE, x + a * u, Y - 12 * s, 0.42 * s, '#8a560a');
          }
          cup(x + a * 0.86, Y, 0.95 * s, 'g');
        }
        if (r === 2) {
          cup(x + a * 0.2, Y, 1 * s, 'b');
          round(x + a * 0.4, Y - 29 * s, 25 * s, 29 * s, 1.5, '#e9d9b8');
          round(x + a * 0.4 + 2.5 * s, Y - 26.5 * s, 20 * s, 24 * s, 1, '#2a6a4a');
          svg(HEART, x + a * 0.4 + 12.5 * s, Y - 14.5 * s, 0.7 * s, '#ff6b7a');
          cup(x + a * 0.84, Y, 0.9 * s, 's');
        }
      }
      poly('#ffffff18', [x + a * 0.06, y], [x + a * 0.24, y], [x + a * 0.1, y + b], [x, y + b], [x, y + b * 0.3]);
      box(x + a / 2 - 0.8, y, 1.6, b, '#d8ad5c90');
    }
    /* Lampen und Licht im Raum */
    {
      const X = L.tisch.cx;
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 9; i++) {
        c.globalAlpha = dark ? 0.034 : 0.016;
        poly(
          lin(0, 120, 0, 345, '#ffdf9a00', '#ffdf9a', '#ffdf9a00'),
          [X - 20 - i * 9, 60],
          [X + 20 + i * 9, 60],
          [X + L.tisch.w * (0.2 + i * 0.05), 345],
          [X - L.tisch.w * (0.2 + i * 0.05), 345]
        );
      }
      c.restore();
      glow(X, 285, L.tisch.w * 0.42, '#ffb85a', dark ? 0.3 : 0.12);
    }
    for (const X of [
      (L.online.cx + L.shop.cx) / 2 - 4 * s,
      (L.shop.x + L.shop.w + L.fenster.x) / 2 - 13 * s,
      (L.lernen.x + L.lernen.w + L.karriere.x) / 2,
      w - 7
    ]) {
      if (X > L.fenster.x - 30 && X < L.fenster.x + L.fenster.w + 26) continue;
      round(X - 1.5, 74, 3, 18, 1, '#c79a4a');
      poly(lin(0, 60, 0, 76, '#fff2cc', '#ffcf7a'), [X - 5, 60], [X + 5, 60], [X + 8, 76], [X - 8, 76]);
      glow(X, 70, 66, '#ffb85a', dark ? 0.55 : 0.25);
    }
    if (F) {
      // Festschmuck auf dem Boden neben der Truhe
      const X = L.truhe.x - 15 * s,
        Y = 247,
        A = root.Festraeume;
      c.fillStyle = '#0005';
      c.beginPath();
      c.ellipse(X, Y + 1, 21 * s, 4.5 * s, 0, 0, 6.3);
      c.fill();
      if (F === 'xmas')
        for (const [x, y, a, b, f, g] of [
          [-19, 0, 21, 17, '#c8202f', '#ffe08a'],
          [3, 0, 17, 23, '#1f7a48', '#fff3d0'],
          [-13, -17, 15, 12, '#2f6fd0', '#ffe08a']
        ]) {
          const x0 = X + x * s,
            y0 = Y + (y - b) * s;
          box(x0, y0, a * s, b * s, lin(x0, y0, x0 + a * s, y0 + b * s, f, f, '#0004'));
          box(x0, y0, a * s, b * s, lin(x0, 0, x0 + a * s, 0, '#fff2', '#0000', '#0003'));
          box(x0 + a * 0.42 * s, y0, a * 0.16 * s, b * s, g);
          box(x0 - 1 * s, y0 - 1 * s, (a + 2) * s, 4.5 * s, f);
          box(x0 + a * 0.42 * s, y0 - 1 * s, a * 0.16 * s, 4.5 * s, g);
          c.strokeStyle = g;
          c.lineWidth = 1.8 * s;
          for (const d of [-1, 1]) {
            c.beginPath();
            c.ellipse(x0 + (a / 2 + d * 3.6) * s, y0 - 3.5 * s, 3.6 * s, 2.2 * s, d * 0.5, 0, 6.3);
            c.stroke();
          }
        }
      if (F === 'silvester') {
        poly(
          lin(X - 13 * s, 0, X + 13 * s, 0, '#7d8791', '#ffffff', '#8a949e', '#5f6972'),
          [X - 14 * s, Y - 26 * s],
          [X + 14 * s, Y - 26 * s],
          [X + 10 * s, Y],
          [X - 10 * s, Y]
        );
        c.fillStyle = '#dfe9f2';
        c.beginPath();
        c.ellipse(X, Y - 26 * s, 14 * s, 3.2 * s, 0, 0, 6.3);
        c.fill();
        for (const [d, r, q] of [
          [-3, -0.22, '#1d5a34'],
          [5, 0.24, '#24304a']
        ]) {
          c.save();
          c.translate(X + d * s, Y - 24 * s);
          c.rotate(r);
          c.scale(s, s);
          round(-4.5, -20, 9, 22, 3, q);
          round(-2, -36, 4, 18, 1.5, q);
          round(-2.6, -38, 5.2, 9, 2, '#f2c14e');
          round(-4.5, -13, 9, 8, 1, '#fff3c8');
          c.restore();
        }
      }
      if (F === 'ostern' && A) {
        for (const [d, y, k, r] of [
          [-8, -18, 0, -0.2],
          [0, -22, 1, 0],
          [8, -18, 2, 0.2],
          [-4, -16, 3, 0.1],
          [5, -15, 4, -0.1]
        ])
          A.egg(c, X + d * s, Y + y * s, 6.5 * s, k, r);
        poly(
          lin(X - 17 * s, 0, X + 17 * s, 0, '#8a5a2b', '#e0b070', '#8a5a2b'),
          [X - 17 * s, Y - 15 * s],
          [X + 17 * s, Y - 15 * s],
          [X + 12 * s, Y],
          [X - 12 * s, Y]
        );
        for (let i = 0; i < 3; i++)
          line('#6d4218', 1 * s, [X - (16 - i * 1.5) * s, Y - (11.5 - i * 4) * s], [X + (16 - i * 1.5) * s, Y - (11.5 - i * 4) * s]);
        c.strokeStyle = '#b07a40';
        c.lineWidth = 2.6 * s;
        c.beginPath();
        c.ellipse(X, Y - 15 * s, 15 * s, 21 * s, 0, 3.14, 6.29);
        c.stroke();
      }
      if (F === 'halloween' && A) {
        A.kuerbis(c, X - 5 * s, Y - 14 * s, 0.95 * s);
        glow(X - 5 * s, Y - 13 * s, 34 * s, '#ff8a1f', 0.7);
        A.kuerbis(c, X + 15 * s, Y - 7 * s, 0.5 * s);
        glow(X + 15 * s, Y - 7 * s, 18 * s, '#ff8a1f', 0.5);
      }
    }
    if (WT) {
      // Bord mit Krügen über der Tafel, blau-weiße Fähnchen, wenn gerade kein Fest ist
      const M = root.Wattraum;
      if (M) {
        const f = L.shop,
          g = L.fenster,
          x0 = f.x + f.w + 6,
          a = Math.min(46, g.x - 26 - x0);
        if (a > 24) {
          box(x0, 116, a, 4, lin(0, 116, 0, 120, '#e0a862', '#6b3a14'));
          for (let i = 0; i < Math.floor(a / 15); i++) M.masskrug(c, x0 + 8 + i * 15, 116, 0.95);
        }
        const h = L.lernen,
          x1 = g.x + g.w + 26,
          b = h.x - x1 - 6;
        if (b > 22) {
          box(x1, 116, b, 4, lin(0, 116, 0, 120, '#e0a862', '#6b3a14'));
          for (let i = 0; i < Math.floor(b / 15); i++) M.masskrug(c, x1 + 8 + i * 15, 116, 0.95);
        }
      }
      if (!F) {
        const n = Math.round(w / 100);
        for (let i = 0; i < n; i++) {
          const a = (i * w) / n,
            b = ((i + 1) * w) / n;
          line('#6b4a22', 1, ...Array.from({ length: 13 }, (_, k) => [a + ((b - a) * k) / 12, 17 + Math.sin((k / 12) * Math.PI) * 11]));
          for (let k = 0; k < 6; k++) {
            const t = (k + 0.5) / 6,
              x = a + (b - a) * t,
              y = 17 + Math.sin(t * Math.PI) * 11;
            poly((i + k) % 2 ? '#fdfdf8' : '#3f8fd6', [x - 6, y], [x + 6, y], [x + 6, y + 9], [x, y + 13], [x - 6, y + 9]);
          }
        }
      }
    }
    if (F === 'fasching') {
      // Luftschlangen, Ballons, Masken und Konfetti
      const K = ['#ff5d7a', '#ffd24d', '#4fc3ff', '#7fe06a', '#c77bff', '#ff9a3c'],
        n = Math.round(w / 52);
      for (let i = 0; i < n; i++) {
        const a = ((i + rnd() * 0.5) * w) / n,
          l = 26 + rnd() * 44,
          q = K[i % 6];
        line(q, 2.2, ...Array.from({ length: 26 }, (_, k) => [a + Math.sin(k * 0.95) * (3 + k * 0.16), 15 + (k / 25) * l]));
      }
      for (let i = 0; i < Math.round(w / 78); i++) {
        const a = (i * w) / Math.round(w / 78),
          b = a + w / Math.round(w / 78),
          q = K[(i * 2 + 1) % 6];
        line(
          q,
          2,
          ...Array.from({ length: 40 }, (_, k) => [a + ((b - a) * k) / 39, 18 + Math.sin((k / 39) * Math.PI) * 15 + Math.sin(k * 1.15) * 2.2])
        );
      }
      const ballon = (x, y, r, q) => {
        line('#ffffff88', 0.8, [x, y + r], [x + 3, y + r + 16], [x - 1, y + r + 30]);
        c.fillStyle = grad(c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0, x, y, r * 1.2), ['#ffffff', q, q]);
        c.beginPath();
        c.ellipse(x, y, r * 0.88, r, 0, 0, 6.3);
        c.fill();
        poly(q, [x - 2, y + r + 2.5], [x + 2, y + r + 2.5], [x, y + r - 1]);
      };
      for (const [x, y, r, k] of [
        [L.online.x + L.online.w + 10, 62, 10, 0],
        [L.online.x + L.online.w + 24, 50, 11, 2],
        [L.karriere.x - 12, 58, 10, 4],
        [L.karriere.x - 25, 46, 11, 1],
        [L.karriere.x - 18, 74, 8, 3]
      ])
        ballon(x, y, r * s, K[k]);
      for (let i = 0; i < 230; i++) {
        const z = Math.pow(rnd(), 0.7),
          y = FLOOR + 4 + z * 146;
        c.save();
        c.translate(rnd() * w, y);
        c.rotate(rnd() * 6);
        c.fillStyle = K[i % 6];
        const q = 0.8 + z * 1.5;
        c.fillRect(-q, -q * 0.5, 2 * q, q);
        c.restore();
      }
      {
        const X = L.truhe.x - 15 * s,
          Y = 247;
        poly(lin(X - 14 * s, 0, X + 14 * s, 0, '#4a2a8a', '#8a5ae0', '#4a2a8a'), [X - 12 * s, Y], [X + 12 * s, Y], [X, Y - 38 * s]);
        for (const [a, b] of [
          [-4, -8],
          [4, -12],
          [-1, -21],
          [2, -4],
          [-7, -3]
        ])
          dot(X + a * s, Y + b * s, 1.7 * s, '#ffd24d');
        dot(X, Y - 38 * s, 4.2 * s, '#ff5d7a');
        c.fillStyle = '#ffd24d';
        c.strokeStyle = '#8a5a08';
        c.lineWidth = 0.8;
        c.beginPath();
        c.ellipse(X + 17 * s, Y - 6 * s, 10 * s, 6 * s, -0.15, 0, 6.3);
        c.fill();
        c.stroke();
        for (const d of [-4.2, 4.2]) {
          c.fillStyle = '#2a1238';
          c.beginPath();
          c.ellipse(X + (17 + d) * s, Y - 6.5 * s, 2.7 * s, 1.8 * s, 0, 0, 6.3);
          c.fill();
        }
      }
    }
    if (F === 'ostern') {
      const n = Math.round(w / 78);
      for (let i = 0; i < n; i++) {
        const a = (i * w) / n,
          b = ((i + 1) * w) / n,
          at = t => [a + (b - a) * t, 19 + Math.sin(t * Math.PI) * 12];
        for (let j = 0; j < 40; j++) {
          const [x, y] = at(j / 40),
            g = rnd() * 6.3;
          line(['#4f9a45', '#7cc45a', '#3c8038'][j % 3], 1.5, [x, y], [x + Math.cos(g) * 5, y + Math.sin(g) * 4]);
        }
        for (let j = 0; j < 7; j++) {
          const [x, y] = at((j + 0.5) / 7),
            k = ['#ff9ec0', '#fff', '#ffd24d', '#c9a6ff'][(i + j) % 4];
          for (let q = 0; q < 5; q++) dot(x + Math.cos(q * 1.257) * 2.3, y + 2 + Math.sin(q * 1.257) * 2.3, 1.9, k);
          dot(x, y + 2, 1.4, '#ffb92e');
        }
      }
    }
    if (F === 'halloween') {
      const n = Math.round(w / 78);
      for (let i = 0; i < n; i++) {
        const a = (i * w) / n,
          b = ((i + 1) * w) / n;
        line('#120820', 1.2, ...Array.from({ length: 13 }, (_, k) => [a + ((b - a) * k) / 12, 17 + Math.sin((k / 12) * Math.PI) * 13]));
        for (let k = 0; k < 5; k++) {
          const t = (k + 0.5) / 5,
            x = a + (b - a) * t,
            y = 17 + Math.sin(t * Math.PI) * 13;
          poly((i + k) % 2 ? '#ff8a1f' : '#2a1238', [x - 6.5, y], [x + 6.5, y], [x, y + 13]);
        }
      }
      for (const [x, d] of [
        [0, 1],
        [w, -1]
      ]) {
        c.strokeStyle = '#e9e2ff88';
        c.lineWidth = 0.8;
        for (let i = 0; i < 6; i++) {
          const a = (i / 5) * 1.57;
          c.beginPath();
          c.moveTo(x, 15);
          c.lineTo(x + d * Math.cos(a) * 66, 15 + Math.sin(a) * 66);
          c.stroke();
        }
        for (let r = 12; r < 66; r += 12) {
          c.beginPath();
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * 1.57,
              b = ((i + 1) / 5) * 1.57,
              m = (a + b) / 2;
            if (!i) c.moveTo(x + d * Math.cos(a) * r, 15 + Math.sin(a) * r);
            c.quadraticCurveTo(x + d * Math.cos(m) * r * 0.84, 15 + Math.sin(m) * r * 0.84, x + d * Math.cos(b) * r, 15 + Math.sin(b) * r);
          }
          c.stroke();
        }
      }
    }
    if (kalt(F)) {
      // Lichterkette und Tannengrün unter der Decke
      const n = Math.round(w / 78);
      for (let i = 0; i < n; i++) {
        const a = (i * w) / n,
          b = ((i + 1) * w) / n,
          at = t => [a + (b - a) * t, 19 + Math.sin(t * Math.PI) * 13];
        for (let j = 0; j < 46; j++) {
          const [x, y] = at(j / 46),
            g = rnd() * 6.3;
          line(['#1e5a34', '#2f7d47', '#17452a'][j % 3], 1.3, [x, y], [x + Math.cos(g) * 6, y + Math.sin(g) * 4.5]);
        }
        dot(a, 20, 4.8, '#c8202f');
        dot(a - 1.3, 18.6, 1.3, '#fff9');
      }
    }
    if (!dark) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      const f = L.fenster;
      c.globalAlpha = T === 'tag' ? 0.2 : 0.26;
      for (let i = 0; i < 4; i++)
        poly(
          lin(0, 60, 0, 330, T === 'tag' ? '#fff8e0' : '#ffc890', '#fff0'),
          [f.x + (i * f.w) / 4 + 3, f.y],
          [f.x + ((i + 1) * f.w) / 4 - 3, f.y],
          [f.x + ((i + 1) * f.w) / 4 - 80, 345],
          [f.x + (i * f.w) / 4 - 100, 345]
        );
      c.restore();
      c.save();
      c.globalCompositeOperation = 'soft-light';
      box(0, 0, w, 360, T === 'tag' ? '#ffffff55' : '#ffd9b044');
      c.restore();
    }
    c.fillStyle = grad(c.createRadialGradient(w / 2, 190, 120, w / 2, 190, w * 0.62), ['#0000', dark ? '#0308107a' : '#03081042']);
    c.fillRect(0, 0, w, 360);
  }
  /* Bewegung: Schnee oder Funkeln im Fenster, Lichterkette, Neonlicht, Staub im Lampenlicht, Glanz auf den Pokalen */
  function life(cv, W, H, o = {}) {
    const c = cv.getContext('2d'),
      L = plan(W, H),
      K = 1.1,
      k = K,
      R = (a, b) => a + Math.random() * (b - a),
      many = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
      F = o.fest || '',
      T = o.zeit || 'abend',
      dark = T === 'nacht' || T === 'abend';
    cv.width = Math.round(L.w * K);
    cv.height = Math.round(360 * K);
    const SP = {},
      spot = col => {
        if (SP[col]) return SP[col];
        const v = document.createElement('canvas');
        v.width = v.height = 48;
        const g = v.getContext('2d'),
          r = g.createRadialGradient(24, 24, 0, 24, 24, 24);
        r.addColorStop(0, col);
        r.addColorStop(1, col + '00');
        g.fillStyle = r;
        g.fillRect(0, 0, 48, 48);
        return (SP[col] = v);
      },
      glow = (x, y, r, col, a) => {
        if (a <= 0.02) return;
        c.globalAlpha = Math.min(1, a);
        c.drawImage(spot(col), x - r, y - r, 2 * r, 2 * r);
        c.globalAlpha = 1;
      };
    const f = L.fenster,
      snow = many(kalt(F) ? 80 : 0, () => [R(0, 1), R(0, 1), R(0.5, 1.5), R(0, 6)]),
      win = many(26, () => [f.x + R(4, f.w - 4), f.y + R(0.72, 0.97) * f.h, R(0, 6), R(0.3, 1.3)]),
      dust = many(34, () => [R(-0.5, 0.5), R(0, 1), R(0, 6), R(0.4, 1)]),
      n = Math.round(L.w / 78),
      bulbs =
        kalt(F) || F === 'halloween'
          ? many(n * 8, i => {
              const g = Math.floor(i / 8),
                t = ((i % 8) + 0.5) / 8;
              return [
                ((g + t) * L.w) / n,
                21 + Math.sin(t * Math.PI) * 13,
                (F === 'halloween' ? ['#ff9a3c', '#b98aff', '#ff9a3c', '#9dff6b'] : ['#ffd98a', '#ff6b6b', '#7fe0a0', '#7fc8ff'])[i % 4],
                i
              ];
            })
          : [];
    const papier =
        F === 'fasching'
          ? many(44, i => [R(0, 1), R(0, 1), R(0.5, 1.3), R(0, 6), ['#ff5d7a', '#ffd24d', '#4fc3ff', '#7fe06a', '#c77bff', '#ff9a3c'][i % 6]])
          : [],
      kr = L.karriere,
      shine = many(7, () => ({ t: R(0, 3) })),
      rockets = [];
    let on = true,
      t = 0,
      last = 0,
      next = 0.4;
    (function step() {
      if (!on || !cv.isConnected) return;
      setTimeout(step, 66);
      if (document.hidden || !cv.offsetParent) {
        last = 0;
        return;
      }
      const now = performance.now(),
        dt = last ? Math.max(0, Math.min(0.12, (now - last) / 1000)) : 0;
      last = now;
      t += dt;
      c.setTransform(k, 0, 0, k, 0, 0);
      c.clearRect(0, 0, L.w, 360);
      c.save();
      c.beginPath();
      c.rect(f.x, f.y, f.w, f.h);
      c.clip();
      c.globalCompositeOperation = 'lighter';
      if (dark) win.forEach(([x, y, p, v]) => glow(x, y, 3, '#ffd98a', 0.45 + 0.45 * Math.sin(t * v + p)));
      if (F === 'silvester' && dark) {
        if (t > next) {
          next = t + R(0.25, 0.8);
          rockets.push({
            x: f.x + R(0.08, 0.92) * f.w,
            y: f.y + R(0.12, 0.5) * f.h,
            t,
            c: ['#ffd24d', '#ff5d7a', '#6fe0ff', '#9dff8a', '#d69bff'][Math.floor(R(0, 5))],
            r: R(11, 20),
            n: 18
          });
        }
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i],
            a = t - r.t;
          if (a > 1.3) {
            rockets.splice(i, 1);
            continue;
          }
          const q = 1 - Math.exp(-a * 4);
          if (a < 0.12) glow(r.x, r.y, 30, r.c, 1);
          for (let j = 0; j < r.n * 2; j++) {
            const g = (j / r.n) * 6.283,
              m = j < r.n ? 1 : 0.55;
            glow(r.x + Math.cos(g) * r.r * q * m, r.y + Math.sin(g) * r.r * q * m + a * a * 5, 1.7, r.c, 1.2 - a);
          }
        }
      }
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#fff';
      snow.forEach(([x, y, v, p]) => {
        c.globalAlpha = 0.55 + 0.35 * Math.min(1, v - 0.5);
        c.beginPath();
        c.arc(f.x + ((x + Math.sin(t * 0.6 * v + p) * 0.02 + t * 0.008) % 1) * f.w, f.y + ((y + t * 0.075 * v) % 1) * f.h, v * 0.95, 0, 6.3);
        c.fill();
      });
      c.globalAlpha = 1;
      c.restore();
      papier.forEach(([x, y, v, p, q]) => {
        const X = ((((x + Math.sin(t * 0.5 * v + p) * 0.02) % 1) + 1) % 1) * L.w,
          Y = ((y + t * 0.035 * v) % 1) * 250;
        c.save();
        c.translate(X, Y);
        c.rotate(t * v + p);
        c.globalAlpha = 0.9;
        c.fillStyle = q;
        c.fillRect(-2.2 * v, -1.2 * v * Math.cos(t * 3 * v + p), 4.4 * v, 2.4 * v * Math.cos(t * 3 * v + p));
        c.restore();
      });
      c.globalAlpha = 1;
      c.globalCompositeOperation = 'lighter';
      bulbs.forEach(([x, y, q, i]) => {
        const a = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.7);
        glow(x, y, 8.5, q, 0.35 + 0.6 * a);
        glow(x, y, 2.2, '#ffffff', 0.9);
      });
      const on1 = Math.sin(t * 47) > -0.98 ? 1 : 0.3,
        ol = L.online;
      glow(ol.cx, ol.y + 40, 60, '#7f6bff', 0.28 * on1 + 0.05 * Math.sin(t * 1.3));
      dust.forEach(([x, y, p, v]) => {
        const yy = 40 + ((((y - t * 0.011 * v) % 1) + 1) % 1) * 250;
        glow(
          L.tisch.cx + (x + Math.sin(t * 0.2 * v + p) * 0.06) * L.tisch.w * 0.8,
          yy,
          1.5 * v,
          '#ffe9b0',
          (0.4 + 0.3 * Math.sin(t * v + p)) * (dark ? 1 : 0.6)
        );
      });
      shine.forEach(h => {
        const a = (t - h.t) / 0.7;
        if (a > 1 || h.x === undefined) {
          if (a > 1) h.t = t + R(0.6, 5);
          h.x = kr.x + R(0.12, 0.88) * kr.w;
          h.y = kr.y + [0.16, 0.22, 0.48, 0.74][Math.floor(R(0, 4))] * kr.h;
          return;
        }
        if (a < 0) return;
        const r = 5.5 * Math.sin(a * 3.14);
        c.globalAlpha = Math.sin(a * 3.14);
        c.strokeStyle = '#fff';
        c.lineWidth = 0.8;
        c.beginPath();
        c.moveTo(h.x - r, h.y);
        c.lineTo(h.x + r, h.y);
        c.moveTo(h.x, h.y - r);
        c.lineTo(h.x, h.y + r);
        c.stroke();
        c.globalAlpha = 1;
        glow(h.x, h.y, r * 1.4, '#fff3c8', 0.8);
      });
      c.globalCompositeOperation = 'source-over';
    })();
    return () => {
      on = false;
    };
  }
  root.Foyer = { plan, room, life, zeit, fest };
})(globalThis);
