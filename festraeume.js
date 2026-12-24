/* Fest-Räume, Fest-Tische und ihre Bewegung: Weihnachtsmarkt, Dachterrasse, Osterwiese, Geisterhaus. Ergänzt rooms.js und leben.js */
(function (root) {
  'use strict';
  const { EXTRA, DESIGNS, DRAW, NAMES } = root.Rooms,
    L = root.Leben && root.Leben.KIT,
    LIFE = root.Leben && root.Leben.LIFE,
    TAU = Math.PI * 2;
  Object.assign(NAMES, { xmas: 'Weihnachtsmarkt', silvester: 'Dachterrasse', ostern: 'Osterwiese', halloween: 'Geisterhaus' });
  const line = (c, col, lw, ...p) => {
    c.strokeStyle = col;
    c.lineWidth = lw;
    c.lineCap = c.lineJoin = 'round';
    c.beginPath();
    p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
  };
  const oval = (c, x, y, a, b, f, r = 0) => {
    c.fillStyle = f;
    c.beginPath();
    c.ellipse(x, y, a, b, r, 0, TAU);
    c.fill();
  };
  const KETTE = (w, n = 5) => {
      const l = [];
      for (let i = 0; i < n; i++)
        for (let k = 0; k < 11; k++) {
          const t = (k + 0.5) / 11,
            x = ((i + t) * w) / n,
            y = 3 + Math.sin(t * Math.PI) * 17;
          l.push([x, y, i * 11 + k]);
        }
      return l;
    },
    BUNT = ['#ffd98a', '#ff6b6b', '#7fe0a0', '#7fc8ff'];

  /* ---------- Weihnachtsmarkt ---------- */
  EXTRA.xmas = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 190, lin(0, 0, 0, 170, '#050a22', '#122458', '#3b4688'));
    for (let i = 0; i < 120; i++) {
      c.globalAlpha = 0.3 + rnd() * 0.7;
      dot(rnd() * w, rnd() * 80, 0.3 + rnd() * 0.8, '#fff');
    }
    c.globalAlpha = 1;
    dot(m + 40, 26, 10, '#fff6dc');
    dot(m + 35.5, 23.5, 8.8, '#0c1744');
    glow(m + 40, 26, 46, '#fff0c8', 0.4);
    const haus = (x, b, h, col, dach) => {
      const y = 158;
      box(x, y - h, b, h, lin(x, 0, x + b, 0, col, col, '#0003'));
      box(x, y - h, b, h, lin(x, 0, x + b, 0, '#0000', '#0004'));
      for (let q = x; q <= x + b + 0.1; q += b / 3) line(c, '#2a160c', 1.6, [q, y - h], [q, y]);
      for (let q = y - h; q < y; q += 24) line(c, '#2a160c', 1.6, [x, q], [x + b, q]);
      line(c, '#2a160c', 1.2, [x, y - h + 24], [x + b / 3, y - h]);
      line(c, '#2a160c', 1.2, [x + b, y - h + 24], [x + (b * 2) / 3, y - h]);
      poly(dach, [x - 5, y - h], [x + b / 2, y - h - b * 0.62], [x + b + 5, y - h]);
      poly(
        '#e9f1ff',
        [x - 6, y - h + 1],
        [x + b / 2, y - h - b * 0.62 - 3],
        [x + b + 6, y - h + 1],
        [x + b - 1, y - h + 1.5],
        [x + b / 2, y - h - b * 0.62 + 7],
        [x + 1, y - h + 1.5]
      );
      for (let r = 0; r < Math.floor(h / 24); r++)
        for (let i = 0; i < 3; i++) {
          const X = x + ((i + 0.5) * b) / 3 - 3.4,
            Y = y - h + 6 + r * 24;
          if (rnd() < 0.82) {
            round(X, Y, 6.8, 11, 1, '#ffd27a');
            box(X + 3, Y, 0.8, 11, '#6a3a12');
            box(X, Y + 5, 6.8, 0.8, '#6a3a12');
            glow(X + 3.4, Y + 5, 15, '#ffb84a', 0.5);
          } else round(X, Y, 6.8, 11, 1, '#1b2348');
        }
      dot(x + b / 2, y - h - b * 0.22, 3, '#ffcf7a');
    };
    for (let x = -14, i = 0; x < w; i++) {
      const b = 44 + rnd() * 18,
        h = 58 + rnd() * 26;
      haus(x, b, h, ['#c98a62', '#e0c49a', '#a85a48', '#8fa08a', '#d8a85a'][i % 5], ['#5a2a24', '#43303c', '#6a3428'][i % 3]);
      x += b + 3;
    }
    {
      const x = w * 0.735;
      box(x - 13, 24, 26, 134, lin(x - 13, 0, x + 13, 0, '#6a5a72', '#a493a8', '#574a62'));
      poly('#33486a', [x - 16, 26], [x, -34], [x + 16, 26]);
      poly('#e9f1ff', [x - 17, 27], [x, -36], [x + 3, -24], [x - 9, 27]);
      dot(x, 42, 8, '#fff4d0');
      line(c, '#2a160c', 1.3, [x, 42], [x, 36.5]);
      line(c, '#2a160c', 1.3, [x, 42], [x + 4, 44]);
      round(x - 4, 60, 8, 15, 4, '#ffcf7a');
      glow(x, 66, 22, '#ffb84a', 0.6);
    }
    /* Boden: Schnee auf Pflaster */
    box(0, 156, w, 204, lin(0, 156, 0, 360, '#8fa2d2', '#c3d0ec', '#7f90bd', '#3d4a78'));
    for (let r = 0; r < 12; r++)
      for (let i = -9; i < 10; i++) {
        const y = 165 + r * r * 1.5 + r * 4,
          s = 0.6 + r * 0.17;
        c.globalAlpha = 0.16;
        oval(c, m + (i + (r % 2) * 0.5) * 48 * s, y, 19 * s, 4.2 * s, '#3b4878');
      }
    c.globalAlpha = 1;
    for (const [x, a] of [
      [w * 0.1, 0.5],
      [w * 0.9, 0.5],
      [w * 0.275, 0.4]
    ]) {
      c.save();
      c.translate(x, 190);
      c.scale(1, 0.3);
      glow(0, 0, 130, '#ffb84a', a);
      c.restore();
    }
    /* Tanne */
    {
      const x = w * 0.275;
      box(x - 5, 140, 10, 20, '#3a2010');
      for (let i = 0; i < 6; i++) {
        const y = 148 - i * 24,
          b = 47 - i * 7.4;
        const g = lin(x - b, 0, x + b, 0, '#0d3a22', '#2a7a45', '#0f4527');
        poly(g, [x, y - 40], [x + b, y], [x + b * 0.5, y - 5], [x, y + 3], [x - b * 0.5, y - 5], [x - b, y]);
        line(c, '#e9f1ff', 2.4, [x - b, y - 0.5], [x - b * 0.55, y - 6]);
        line(c, '#e9f1ff', 2.2, [x + b * 0.3, y - 5.5], [x + b * 0.95, y - 1.5]);
        for (let k = 0; k < 7 - i; k++) {
          const u = ((k + 0.5) / (7 - i)) * 2 - 1;
          const X = x + u * b * 0.8,
            Y = y - 5 - (1 - Math.abs(u)) * 14;
          dot(X, Y, 2.2, BUNT[(k + i) % 4]);
          glow(X, Y, 11, BUNT[(k + i) % 4], 0.7);
        }
      }
      c.fillStyle = '#ffe27a';
      c.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5,
          r = i % 2 ? 3.6 : 9;
        c.lineTo(x + Math.cos(a) * r, -11 + 12 + Math.sin(a) * r);
      }
      c.fill();
      glow(x, 2, 36, '#ffe08a', 0.9);
    }
    /* Buden */
    for (const [x, a, k] of [
      [-22, 146, 0],
      [w - 124, 146, 1]
    ]) {
      const y = 84,
        t = 214;
      box(x + 4, y, a - 8, t - y, lin(0, y, 0, t, '#6b3a18', '#3a1c0a'));
      box(x + 12, y + 14, a - 24, 58, lin(0, y + 14, 0, y + 72, '#ffcf7a', '#c9742a'));
      glow(x + a / 2, y + 40, 95, '#ffb04a', 0.75);
      for (let i = 0; i < 8; i++) {
        const X = x + 20 + (i * (a - 40)) / 7,
          Y = y + 24 + (i % 2) * 5;
        line(c, '#5a2a10', 0.7, [X, y + 14], [X, Y]);
        if (k) (dot(X, Y + 5, 5, ['#d3202f', '#f2c14e', '#2f7fd0', '#2f9e63'][i % 4]), dot(X - 1.6, Y + 3.3, 1.5, '#fffb'));
        else {
          c.fillStyle = '#8a4a1e';
          c.beginPath();
          c.moveTo(X, Y + 11);
          c.bezierCurveTo(X - 11, Y + 3, X - 6, Y - 3, X, Y + 1.5);
          c.bezierCurveTo(X + 6, Y - 3, X + 11, Y + 3, X, Y + 11);
          c.fill();
          c.strokeStyle = '#fff';
          c.lineWidth = 0.9;
          c.stroke();
        }
      }
      for (let i = 0; i < 6; i++) {
        const X = x + 24 + (i * (a - 48)) / 5,
          Y = y + 72;
        if (k) {
          round(X - 5, Y - 13, 10, 13, 1.5, ['#d3202f', '#2f9e63', '#f2c14e'][i % 3]);
          box(X - 1, Y - 13, 2, 13, '#fff');
        } else {
          round(X - 4.5, Y - 10, 9, 10, 1.5, '#c8202f');
          c.strokeStyle = '#c8202f';
          c.lineWidth = 1.5;
          c.beginPath();
          c.arc(X + 5.5, Y - 5, 2.8, -1.4, 1.4);
          c.stroke();
          box(X - 4.5, Y - 7, 9, 1.3, '#fff');
        }
      }
      box(x, y + 72, a, 7, lin(0, y + 72, 0, y + 79, '#c98a4a', '#6b3a18'));
      for (let i = 0; i < 7; i++) line(c, '#0005', 1, [x + 10 + (i * a) / 7, y + 80], [x + 10 + (i * a) / 7, t]);
      const n = 9;
      for (let i = 0; i < n; i++) {
        const X = x - 6 + (i * (a + 12)) / n,
          q = (a + 12) / n;
        poly(
          i % 2 ? '#f6efe0' : k ? '#1f7a48' : '#c8202f',
          [X + (n / 2 - i) * 1.2, y - 12],
          [X + q + (n / 2 - i - 1) * 1.2, y - 12],
          [X + q, y + 9],
          [X, y + 9]
        );
        dot(X + q / 2, y + 9, q / 2, i % 2 ? '#e4dcc8' : k ? '#175c36' : '#9a1522');
      }
      c.fillStyle = '#eef4ff';
      c.beginPath();
      c.moveTo(x, y - 11);
      for (let i = 0; i <= 8; i++) c.quadraticCurveTo(x + ((i - 0.5) * a) / 8, y - 25 - (i % 2) * 3, x + (i * a) / 8, y - 13 + (i % 2) * 5);
      c.lineTo(x + a, y - 10);
      c.fill();
    }
    /* Schneemann, Lichterketten */
    {
      const x = w - 34,
        y = 330;
      oval(c, x, y + 4, 27, 7, '#0004');
      dot(x, y - 16, 21, lin(x - 20, 0, x + 20, 0, '#ffffff', '#b9c8ea'));
      dot(x, y - 46, 14.5, lin(x - 14, 0, x + 14, 0, '#ffffff', '#c3d0ee'));
      round(x - 11, y - 74, 22, 17, 2, '#22242a');
      round(x - 16, y - 60, 32, 4, 2, '#22242a');
      box(x - 11, y - 64, 22, 4, '#c8202f');
      dot(x - 5, y - 49, 1.7, '#22242a');
      dot(x + 4, y - 49, 1.7, '#22242a');
      poly('#ff8a2a', [x - 1, y - 46], [x - 15, y - 42.5], [x - 1, y - 42.5]);
      round(x - 14, y - 36, 28, 5.5, 2.5, '#c8202f');
      round(x + 4, y - 33, 6, 17, 2, '#a81623');
      for (const q of [-22, -13]) dot(x, y + q, 1.9, '#22242a');
    }
    for (const [x, y, i] of KETTE(w)) {
      if (i % 11 === 0)
        line(c, '#0a1030', 1.2, ...Array.from({ length: 12 }, (_, k) => [x - w / 110 + (k * w) / 55, 3 + Math.sin((k / 11) * Math.PI) * 17]));
      round(x - 1.3, y - 1.5, 2.6, 3, 0.5, '#1a3a2a');
      oval(c, x, y + 4, 2.5, 3.5, BUNT[i % 4]);
      glow(x, y + 4, 14, BUNT[i % 4], 0.65);
    }
  };
  DESIGNS.xmas = {
    felt: ['#c8303f', '#8f1524', '#430711'],
    rail: ['#2f8a50', '#14522c', '#062313'],
    side: ['#c9962f', '#4a3108'],
    trim: '#ffe3a0',
    studs: ['#ffd98a', '#ff7b7b', '#9dffbe', '#9fd8ff'],
    light: '#ffd9a0'
  };
  DRAW.xmas = (c, P, A, w, h) => {
    let s = 7;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
      at = (X, z) => {
        const [x, y] = P(X * A, z);
        return [x * w, y * h];
      },
      flake = (X, z, q, al, lw) => {
        c.strokeStyle = `rgba(255,255,255,${al})`;
        c.lineWidth = lw * h;
        c.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const a = (i * TAU) / 6 + 0.26,
            f = (l, da = 0, l0 = 0) =>
              at(X + Math.cos(a) * l0 * q + Math.cos(a + da) * l * q, z + (Math.sin(a) * l0 * q + Math.sin(a + da) * l * q) * 1.75);
          c.beginPath();
          c.moveTo(...at(X, z));
          c.lineTo(...f(1));
          for (const [l0, l] of [
            [0.38, 0.26],
            [0.62, 0.3],
            [0.84, 0.16]
          ])
            for (const d of [-0.95, 0.95]) {
              c.moveTo(...f(0, 0, l0));
              c.lineTo(...f(l, d, l0));
            }
          c.stroke();
        }
      };
    flake(0, 0.5, 0.46, 0.2, 0.0042);
    for (let i = 0; i < 46; i++) {
      const X = (r() * 2 - 1) * 0.92,
        z = 0.05 + r() * 0.9,
        far = Math.hypot(X, (z - 0.5) * 1.9);
      if (far > 0.58) flake(X, z, 0.022 + r() * 0.03, 0.16 + r() * 0.22, 0.0014);
    }
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * TAU,
        k = 0.845,
        [x, y] = at(Math.cos(a) * k, 0.5 + Math.sin(a) * k * 0.485),
        q = h * (i % 4 ? 0.0045 : 0.01);
      c.fillStyle = '#ffdf8acc';
      c.beginPath();
      for (let j = 0; j < 10; j++) {
        const b = -Math.PI / 2 + (j * Math.PI) / 5,
          l = j % 2 ? q * 0.42 : q;
        c.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l * 0.72);
      }
      c.fill();
    }
  };

  /* ---------- Dachterrasse an Silvester ---------- */
  const TURM = w => [w * 0.735, 56, 21];
  EXTRA.silvester = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 200, lin(0, 0, 0, 170, '#04051a', '#17114a', '#4b2470', '#a24a78'));
    for (let i = 0; i < 160; i++) {
      c.globalAlpha = 0.3 + rnd() * 0.7;
      dot(rnd() * w, rnd() * 100, 0.3 + rnd() * 0.8, '#fff');
    }
    c.globalAlpha = 1;
    const burst = (x, y, r, col, n = 26) => {
      glow(x, y, r * 1.3, col, 0.4);
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < n; i++) {
        const a = (i / n) * TAU,
          q = r * (0.85 + rnd() * 0.3);
        const g = c.createLinearGradient(x, y, x + Math.cos(a) * q, y + Math.sin(a) * q);
        g.addColorStop(0, col + '00');
        g.addColorStop(0.75, col);
        g.addColorStop(1, '#fff');
        c.strokeStyle = g;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2);
        c.quadraticCurveTo(x + Math.cos(a) * q * 0.7, y + Math.sin(a) * q * 0.7, x + Math.cos(a) * q, y + Math.sin(a) * q + 3);
        c.stroke();
        dot(x + Math.cos(a) * q, y + Math.sin(a) * q + 3, 1, '#fff');
      }
      c.restore();
    };
    burst(w * 0.13, 44, 32, '#ffd24d');
    burst(w * 0.42, 24, 22, '#ff6b9a', 20);
    burst(w * 0.9, 30, 27, '#6fe0ff');
    burst(w * 0.285, 66, 15, '#9dff8a', 16);
    for (let r = 0; r < 3; r++)
      for (let x = -10; x < w;) {
        const b = 16 + rnd() * 24,
          h = 26 + rnd() * [58, 46, 30][r],
          y = 168 + r * 5,
          col = ['#2a1c58', '#1b1242', '#100a2c'][r];
        box(x, y - h, b, h + 30, lin(x, 0, x + b, 0, col, '#0006'));
        box(x, y - h, b, h + 30, col + 'cc');
        if (rnd() < 0.3) line(c, col, 1.5, [x + b / 2, y - h], [x + b / 2, y - h - 12]);
        for (let yy = y - h + 5; yy < y + 4; yy += 6)
          for (let xx = x + 3; xx < x + b - 3; xx += 5)
            if (rnd() < 0.42) box(xx, yy, 2.4, 3, ['#ffd98a', '#ffc46a', '#fff0c2', '#ffb0d0'][Math.floor(rnd() * 4)]);
        x += b + 2 + rnd() * 3;
      }
    /* Uhrturm, die Zeiger malt die Bewegung */
    {
      const [x, y, r] = TURM(w);
      box(x - 19, y - 30, 38, 150, lin(x - 19, 0, x + 19, 0, '#4a3a6a', '#a48fc0', '#5a4880', '#2a1c48'));
      box(x - 23, y - 34, 46, 6, '#cbb8e4');
      box(x - 23, y + 27, 46, 5, '#cbb8e4');
      poly(lin(x - 20, 0, x + 20, 0, '#24406a', '#6fa0c8', '#1a2c50'), [x - 20, y - 34], [x, y - 92], [x + 20, y - 34]);
      for (const d of [-1, 1]) poly('#5a7aa8', [x + d * 21 - 4, y - 34], [x + d * 21, y - 50], [x + d * 21 + 4, y - 34]);
      glow(x, y, 60, '#ffe9a8', 0.7);
      dot(x, y, r, '#c9962f');
      dot(x, y, r - 2.5, '#fff8e0');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        line(
          c,
          '#2a1c48',
          i % 3 ? 1.1 : 2.2,
          [x + Math.cos(a) * (r - 4.5), y + Math.sin(a) * (r - 4.5)],
          [x + Math.cos(a) * (r - (i % 3 ? 7 : 8.5)), y + Math.sin(a) * (r - (i % 3 ? 7 : 8.5))]
        );
      }
    }
    /* Terrasse */
    box(0, 166, w, 194, lin(0, 166, 0, 360, '#3b2a5c', '#1c1336', '#0a0618'));
    c.strokeStyle = '#8f7bd42e';
    c.lineWidth = 1;
    for (let i = -14; i <= 14; i++) {
      c.beginPath();
      c.moveTo(m + i * 34, 176);
      c.lineTo(m + i * 108, 360);
      c.stroke();
    }
    for (let i = 0, t = 184; t < 360; i++, t += 10 + i * 7) {
      c.beginPath();
      c.moveTo(0, t);
      c.lineTo(w, t);
      c.stroke();
    }
    for (const [x, col] of [
      [w * 0.13, '#ffd24d'],
      [w * 0.9, '#6fe0ff'],
      [w * 0.45, '#ff6b9a']
    ]) {
      c.save();
      c.translate(x, 200);
      c.scale(1, 0.35);
      glow(0, 0, 110, col, 0.3);
      c.restore();
    }
    box(0, 132, w, 46, '#bfd0ff14');
    for (let x = 0; x < w; x += 74) box(x, 128, 3, 50, lin(x, 0, x + 3, 0, '#ffe9ad', '#8a5d1c'));
    box(0, 127, w, 4, lin(0, 127, 0, 131, '#ffe9ad', '#a8752a'));
    for (let i = 0; i < w / 14; i++) {
      const x = i * 14 + 5,
        y = 137 + Math.sin(((i % 5.3) / 5.3) * Math.PI) * 5;
      dot(x, y, 1.5, '#fff2cc');
      glow(x, y, 9, '#ffd98a', 0.6);
    }
    /* Stehtische mit Kühler */
    for (const x of [34, w - 34]) {
      oval(c, x, 304, 26, 6, '#0007');
      box(x - 2.5, 226, 5, 74, lin(x - 3, 0, x + 3, 0, '#5a3c0c', '#ffe9ad', '#5a3c0c'));
      poly(
        lin(x - 34, 0, x + 34, 0, '#cfc3e4', '#ffffff', '#a99bc8'),
        [x - 33, 224],
        [x + 33, 224],
        [x + 22, 262],
        [x + 6, 250],
        [x - 8, 266],
        [x - 24, 252]
      );
      oval(c, x, 223, 34, 7.5, '#fffdf6');
      poly(lin(x - 13, 0, x + 13, 0, '#8d979e', '#ffffff', '#9aa6b0', '#5f6972'), [x - 13, 194], [x + 13, 194], [x + 10, 222], [x - 10, 222]);
      oval(c, x, 194, 13, 3, '#dfe9f2');
      c.save();
      c.translate(x + 2, 194);
      c.rotate(0.25);
      round(-4.5, -20, 9, 26, 3, '#1d5a34');
      round(-2.2, -36, 4.4, 18, 1.5, '#1d5a34');
      round(-2.7, -38, 5.4, 9, 2, '#f2c14e');
      round(-4.5, -12, 9, 9, 1, '#fff3c8');
      c.restore();
      for (const d of [-22, 21]) {
        line(c, '#eaf4ff', 1, [x + d, 222], [x + d, 211]);
        c.fillStyle = '#ffe08acc';
        c.beginPath();
        c.roundRect(x + d - 2.8, 196, 5.6, 16, [1, 1, 3, 3]);
        c.fill();
        c.strokeStyle = '#ffffff99';
        c.lineWidth = 0.7;
        c.stroke();
      }
    }
    /* Jahreszahl aus Folienballons */
    {
      const n = new Date(Date.now() + 8 * 864e5).getFullYear() + '';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 46px "Barlow Condensed",sans-serif';
      [...n].forEach((q, i) => {
        const x = 18 + i * 25,
          y = 98 + (i % 2) * 5;
        line(c, '#ffffff55', 0.8, [x, y + 18], [x + 2, 176]);
        c.lineJoin = 'round';
        c.strokeStyle = '#7a4d08';
        c.lineWidth = 7;
        c.strokeText(q, x, y);
        c.strokeStyle = '#e8b93e';
        c.lineWidth = 4.5;
        c.strokeText(q, x, y);
        c.fillStyle = lin(0, y - 18, 0, y + 18, '#fffbe0', '#f2c14e', '#c98a16');
        c.fillText(q, x, y);
        c.fillStyle = '#ffffffcc';
        c.beginPath();
        c.ellipse(x - 5, y - 11, 2.5, 4.5, 0.5, 0, TAU);
        c.fill();
      });
      glow(56, 100, 66, '#ffd24d', 0.3);
    }
    {
      const n = 7;
      for (let i = 0; i < n; i++) {
        const a = (i * w) / n,
          b = ((i + 1) * w) / n;
        line(c, '#ffffff66', 1, ...Array.from({ length: 13 }, (_, k) => [a + ((b - a) * k) / 12, Math.sin((k / 12) * Math.PI) * 13]));
        for (let k = 0; k < 6; k++) {
          const t = (k + 0.5) / 6,
            x = a + (b - a) * t,
            y = Math.sin(t * Math.PI) * 13;
          poly(['#f2c14e', '#ff6b9a', '#6fe0ff', '#c79bff'][(i + k) % 4], [x - 6, y], [x + 6, y], [x, y + 11]);
        }
      }
    }
  };
  DESIGNS.silvester = {
    felt: ['#2f479f', '#15235f', '#060b26'],
    rail: ['#3a3550', '#17142a', '#06050e'],
    side: ['#d9a93a', '#4d3307'],
    trim: '#ffe08a',
    studs: ['#ffe9a8', '#ffffff'],
    led: '#ffd24d',
    light: '#c9d6ff'
  };
  DRAW.silvester = (c, P, A, w, h) => {
    let s = 19;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
      at = (a, k) => {
        const [x, y] = P(Math.cos(a) * k * A, 0.5 - Math.sin(a) * k * 0.5);
        return [x * w, y * h];
      },
      ring = (k, lw, col) => {
        c.beginPath();
        for (let i = 0; i <= 120; i++) c.lineTo(...at((i / 120) * TAU, k));
        c.lineWidth = lw * h;
        c.strokeStyle = col;
        c.stroke();
      };
    for (let i = 0; i < 130; i++) {
      const [x, y] = at(r() * TAU, 0.15 + r() * 0.85);
      c.globalAlpha = 0.2 + r() * 0.5;
      c.fillStyle = ['#ffe9a8', '#fff', '#ff9ec7', '#9fe4ff'][i % 4];
      c.beginPath();
      c.arc(x, y, h * (0.0008 + r() * 0.0018), 0, 7);
      c.fill();
    }
    c.globalAlpha = 1;
    ring(0.88, 0.0034, '#ffe08a99');
    ring(0.7, 0.0018, '#ffe08a66');
    ring(0.52, 0.0014, '#ffe08a3a');
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * TAU;
      c.beginPath();
      c.moveTo(...at(a, 0.88));
      c.lineTo(...at(a, i % 5 ? 0.855 : 0.825));
      c.lineWidth = h * (i % 5 ? 0.0016 : 0.0036);
      c.strokeStyle = '#ffe08a99';
      c.stroke();
    }
    ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((t, i) => {
      const a = (i / 12) * TAU - Math.PI / 2,
        [x, y] = at(a, 0.775);
      c.save();
      c.translate(x, y);
      c.scale(1, 0.62);
      c.font = `700 ${h * 0.055}px "Barlow Condensed",sans-serif`;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#ffe08a8c';
      c.fillText(t, 0, 0);
      c.restore();
    });
    for (const [a, k, lw] of [
      [-Math.PI / 2, 0.3, 0.009],
      [-Math.PI / 2 - 0.52, 0.47, 0.006]
    ]) {
      const [x0, y0] = at(a + Math.PI, 0.05),
        [x1, y1] = at(a, k);
      c.beginPath();
      c.moveTo(x0, y0);
      c.lineTo(x1, y1);
      c.lineCap = 'round';
      c.lineWidth = lw * h;
      c.strokeStyle = '#ffe08a40';
      c.stroke();
    }
  };

  /* ---------- Osterwiese ---------- */
  const EI = [
    ['#ff8fb0', '#fff'],
    ['#7fc8ff', '#fff6b8'],
    ['#ffd24d', '#ff7b7b'],
    ['#b48aff', '#ffe3f2'],
    ['#7fdc9a', '#fff'],
    ['#ff9f5a', '#fff2c8']
  ];
  const egg = (c, x, y, s, k, rot = 0) => {
    const [a, b] = EI[k % 6];
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.moveTo(0, -1.25 * s);
    c.bezierCurveTo(0.75 * s, -1.25 * s, s, -0.1 * s, s, 0.28 * s);
    c.bezierCurveTo(s, 0.85 * s, 0.55 * s, 1.15 * s, 0, 1.15 * s);
    c.bezierCurveTo(-0.55 * s, 1.15 * s, -s, 0.85 * s, -s, 0.28 * s);
    c.bezierCurveTo(-s, -0.1 * s, -0.75 * s, -1.25 * s, 0, -1.25 * s);
    c.closePath();
    c.fillStyle = a;
    c.fill();
    c.save();
    c.clip();
    c.strokeStyle = b;
    c.fillStyle = b;
    c.lineWidth = 0.2 * s;
    if (k % 3 === 0) {
      for (const y0 of [-0.45, 0.15, 0.75]) {
        c.beginPath();
        for (let i = 0; i <= 8; i++) c.lineTo((i - 4) * 0.27 * s, (y0 + (i % 2 ? 0.14 : -0.14)) * s);
        c.stroke();
      }
    } else if (k % 3 === 1) {
      for (const [X, Y] of [
        [-0.4, -0.5],
        [0.35, -0.35],
        [-0.55, 0.25],
        [0.1, 0.15],
        [0.6, 0.35],
        [-0.2, 0.75],
        [0.35, 0.85]
      ]) {
        c.beginPath();
        c.arc(X * s, Y * s, 0.15 * s, 0, 7);
        c.fill();
      }
    } else {
      c.fillRect(-s, -0.35 * s, 2 * s, 0.22 * s);
      c.fillRect(-s, 0.1 * s, 2 * s, 0.42 * s);
      c.fillStyle = a;
      for (let i = -2; i < 3; i++) {
        c.beginPath();
        c.arc(i * 0.42 * s, 0.31 * s, 0.1 * s, 0, 7);
        c.fill();
      }
    }
    c.fillStyle = '#ffffff66';
    c.beginPath();
    c.ellipse(-0.42 * s, -0.35 * s, 0.18 * s, 0.42 * s, 0.35, 0, 7);
    c.fill();
    c.fillStyle = '#0000001f';
    c.beginPath();
    c.ellipse(0.75 * s, 0.5 * s, 0.5 * s, 1.1 * s, 0.3, 0, 7);
    c.fill();
    c.restore();
    c.restore();
  };
  EXTRA.ostern = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 170, lin(0, 0, 0, 150, '#4fb0ec', '#9fd8f7', '#e4f6fb'));
    dot(w * 0.62, 34, 17, '#fffbe0');
    glow(w * 0.62, 34, 70, '#fff3b0', 0.4);
    const wolke = (x, y, s) => {
      for (const [a, b, r] of [
        [-22, 4, 11],
        [-8, -3, 15],
        [9, -1, 13],
        [23, 5, 10],
        [0, 7, 13]
      ])
        dot(x + a * s, y + b * s, r * s, '#ffffffe0');
    };
    wolke(w * 0.3, 26, 0.9);
    wolke(w * 0.84, 22, 0.75);
    wolke(w * 0.47, 46, 0.5);
    const hill = (y, a, f, col, p = 0) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, 360);
      for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, y + Math.sin((x / w) * f + p) * a);
      c.lineTo(w, 360);
      c.fill();
    };
    hill(96, 13, 7, lin(0, 80, 0, 150, '#a9dc9a', '#7cc27a'), 1);
    hill(116, 10, 9, lin(0, 100, 0, 170, '#86cc6e', '#5dab58'), 3);
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w,
        y = 112 + rnd() * 14;
      oval(c, x, y, 6 + rnd() * 5, 7 + rnd() * 4, ['#4f9a50', '#62ad5a', '#7fc26a'][i % 3]);
    }
    {
      const x = w * 0.74,
        y = 122;
      poly(lin(x - 14, 0, x + 14, 0, '#fff', '#e4d8c0'), [x - 10, 62], [x + 10, 62], [x + 15, y], [x - 15, y]);
      poly('#b5453a', [x - 13, 63], [x, 44], [x + 13, 63]);
      round(x - 4, 100, 8, 22, 4, '#7a4a28');
      round(x - 3, 74, 6, 7, 1, '#7fb8d8');
      c.save();
      c.translate(x, 58);
      for (let i = 0; i < 4; i++) {
        c.rotate(Math.PI / 2);
        box(-1, 0, 2, 42, '#7a4a28');
        c.fillStyle = '#fffaf0';
        c.fillRect(1, 9, 9, 32);
        c.strokeStyle = '#c9b48a';
        c.lineWidth = 0.6;
        for (let k = 9; k <= 41; k += 5.3) {
          c.beginPath();
          c.moveTo(1, k);
          c.lineTo(10, k);
          c.stroke();
        }
      }
      dot(0, 0, 3, '#5a3418');
      c.restore();
    }
    {
      const x = w * 0.26;
      box(x - 26, 92, 52, 30, lin(0, 92, 0, 122, '#fff6e4', '#e6d3b0'));
      poly('#c8553f', [x - 33, 94], [x - 20, 72], [x + 20, 72], [x + 33, 94]);
      round(x - 5, 102, 10, 20, 1, '#8a5a30');
      for (const d of [-18, 12]) {
        round(x + d, 99, 8, 9, 1, '#8fcbe8');
        box(x + d + 3.6, 99, 0.8, 9, '#fff');
      }
      box(x + 10, 62, 6, 13, '#a8604a');
    }
    hill(146, 4, 10, lin(0, 140, 0, 360, '#7ed05e', '#4fae48', '#2f7f38'), 0);
    for (let i = 0; i < 700; i++) {
      const y = 150 + rnd() * 210,
        s = 0.5 + (y - 150) / 150,
        x = rnd() * w;
      line(c, ['#a4e07c', '#3f9a42', '#6cc458'][i % 3], 0.8 * s, [x, y], [x + (rnd() - 0.5) * 4 * s, y - 6 * s]);
    }
    for (let x = -4; x < w; x += 17) {
      if (Math.abs(x - m) < w * 0.2) continue;
      round(x, 128, 8, 26, [4, 4, 0, 0], '#fffdf6');
      round(x + 6, 129, 2, 25, 0, '#0000001c');
    }
    for (const y of [136, 146]) {
      box(0, y, m - w * 0.2, 3, '#f3ecdc');
      box(m + w * 0.2, y, w, 3, '#f3ecdc');
    }
    for (let i = 0; i < 120; i++) {
      const y = 160 + rnd() * 195,
        x = rnd() * w,
        s = 0.6 + (y - 150) / 130,
        col = ['#fff', '#ffd24d', '#ff8fb0', '#d9b0ff'][i % 4];
      for (let k = 0; k < 5; k++) {
        const a = (k * TAU) / 5;
        dot(x + Math.cos(a) * 1.5 * s, y + Math.sin(a) * 1.2 * s, 1.05 * s, col);
      }
      dot(x, y, 0.8 * s, col === '#ffd24d' ? '#e08a1f' : '#ffcf3a');
    }
    /* Kirschbäume */
    for (const [x, d] of [
      [-6, 1],
      [w + 6, -1]
    ]) {
      c.lineCap = 'round';
      for (const [p, lw] of [
        [
          [
            [0, 262],
            [6, 200],
            [14, 150],
            [10, 90]
          ],
          15
        ],
        [
          [
            [12, 160],
            [34, 120],
            [52, 84]
          ],
          7
        ],
        [
          [
            [12, 128],
            [30, 88],
            [28, 52]
          ],
          6
        ],
        [
          [
            [10, 100],
            [58, 60],
            [84, 40]
          ],
          5
        ]
      ]) {
        c.strokeStyle = '#5a3a2c';
        c.lineWidth = lw;
        c.beginPath();
        p.forEach(([X, Y], i) => (i ? c.lineTo(x + d * X, Y) : c.moveTo(x + d * X, Y)));
        c.stroke();
      }
      for (let i = 0; i < 230; i++) {
        const a = rnd() * TAU,
          q = Math.sqrt(rnd()),
          X = x + d * (38 + Math.cos(a) * 66 * q),
          Y = 44 + Math.sin(a) * 50 * q;
        dot(X, Y, 4 + rnd() * 5.5, ['#ffb7d0', '#ffd6e4', '#ff9dc0', '#fff0f6'][i % 4]);
      }
      for (let i = 0; i < 40; i++) oval(c, x + d * (10 + rnd() * 80), 230 + rnd() * 50, 2.6, 1.3, '#ffd6e4', rnd() * 3);
    }
    /* Eier im Gras und Hasen */
    [
      [70, 212, 6, 0],
      [w - 76, 206, 6, 1],
      [28, 300, 10, 2],
      [w - 30, 296, 10, 3],
      [58, 334, 11, 4],
      [w - 66, 338, 11, 5]
    ].forEach(([x, y, s, k]) => {
      oval(c, x + 1, y + s, s * 1.1, s * 0.3, '#0003');
      egg(c, x, y, s, k, (k % 2 ? 1 : -1) * 0.22);
      for (let i = -3; i < 4; i++) line(c, '#5dbb4e', s * 0.17, [x + i * s * 0.36, y + s * 1.3], [x + i * s * 0.4, y + s * (0.55 + (i & 1) * 0.2)]);
    });
    for (const [x, y, s, d, col] of [
      [46, 252, 1, 1, '#b98a62'],
      [w - 48, 250, 1, -1, '#f4efe8']
    ]) {
      c.save();
      c.translate(x, y);
      c.scale(d * s, s);
      oval(c, 0, 17, 19, 4, '#0003');
      oval(c, -4, 4, 14, 13, col);
      dot(-17, 8, 5, '#fff');
      oval(c, 9, -9, 9, 8, col);
      oval(c, 5, -25, 3, 11, col, -0.15);
      oval(c, 12, -25, 3, 11, col, 0.2);
      oval(c, 5, -24, 1.4, 8, '#ffb0c4', -0.15);
      oval(c, 12, -24, 1.4, 8, '#ffb0c4', 0.2);
      dot(12, -10.5, 1.5, '#22160c');
      dot(12.5, -11, 0.5, '#fff');
      dot(18, -8, 1.3, '#ff8fa8');
      oval(c, 8, 14, 7, 3, col);
      oval(c, -4, 15, 9, 3.5, col);
      c.restore();
    }
  };
  DESIGNS.ostern = {
    felt: ['#8ed67a', '#4fa353', '#1f5a2c'],
    rail: ['#e9c78e', '#b98549', '#6d4720'],
    side: ['#a8743a', '#4c300f'],
    wood: 1,
    trim: '#fff2c8',
    studs: ['#ff8fb0', '#ffd24d', '#7fc8ff', '#b48aff'],
    light: '#fff6c0'
  };
  DRAW.ostern = (c, P, A, w, h) => {
    let s = 31;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
      at = (X, z) => {
        const [x, y] = P(X * A, z);
        return [x * w, y * h, 1 / (1 + 1.3 * z)];
      };
    for (let i = 0; i < 150; i++) {
      const X = (r() * 2 - 1) * 0.95,
        z = r(),
        far = Math.hypot(X, (z - 0.5) * 1.9);
      if (far < 0.42) continue;
      const [x, y] = at(X, z),
        q = h * (0.0024 + r() * 0.002);
      c.globalAlpha = 0.55 * Math.min(1, (far - 0.4) * 3);
      for (let k = 0; k < 5; k++) {
        const a = (k * TAU) / 5;
        c.fillStyle = ['#fff', '#ffe27a', '#ffb7d0', '#dcc4ff'][i % 4];
        c.beginPath();
        c.arc(x + Math.cos(a) * q * 1.5, y + Math.sin(a) * q, q, 0, 7);
        c.fill();
      }
      c.fillStyle = '#ffb92e';
      c.beginPath();
      c.arc(x, y, q * 0.7, 0, 7);
      c.fill();
    }
    c.globalAlpha = 0.82;
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * TAU + 0.14,
        [x, y] = at(Math.cos(a) * 0.8, 0.5 + Math.sin(a) * 0.385);
      c.save();
      c.translate(x, y);
      c.scale(1, 0.74);
      egg(c, 0, 0, h * 0.0165, i, Math.sin(i * 2.3) * 0.5);
      c.restore();
    }
    c.globalAlpha = 1;
  };

  /* ---------- Geisterhaus an Halloween ---------- */
  const kuerbis = (c, x, y, s, an = 1) => {
    oval(c, x, y + 14 * s, 21 * s, 4 * s, '#0008');
    for (const [d, b, f] of [
      [-12, 9, '#c4560e'],
      [12, 9, '#c4560e'],
      [-7, 10, '#e06c14'],
      [7, 10, '#e06c14'],
      [0, 10, '#f78a24']
    ])
      oval(c, x + d * s, y, b * s, 14 * s, f);
    c.fillStyle = '#4a6a2a';
    c.beginPath();
    c.moveTo(x - 3 * s, y - 12 * s);
    c.quadraticCurveTo(x - 2 * s, y - 20 * s, x + 5 * s, y - 21 * s);
    c.lineTo(x + 5 * s, y - 17 * s);
    c.quadraticCurveTo(x + 2 * s, y - 16 * s, x + 3 * s, y - 12 * s);
    c.fill();
    if (!an) return;
    c.fillStyle = '#ffe27a';
    for (const d of [-1, 1]) {
      c.beginPath();
      c.moveTo(x + d * 3 * s, y - 2 * s);
      c.lineTo(x + d * 11 * s, y - 2 * s);
      c.lineTo(x + d * 7 * s, y - 8 * s);
      c.fill();
    }
    c.beginPath();
    c.moveTo(x - 13 * s, y + 2 * s);
    c.quadraticCurveTo(x, y + 9 * s, x + 13 * s, y + 2 * s);
    c.quadraticCurveTo(x + 8 * s, y + 11.5 * s, x + 4 * s, y + 10.5 * s);
    c.lineTo(x + 3 * s, y + 7.5 * s);
    c.lineTo(x - 1 * s, y + 7.5 * s);
    c.lineTo(x - 2 * s, y + 11 * s);
    c.quadraticCurveTo(x - 9 * s, y + 10 * s, x - 13 * s, y + 2 * s);
    c.fill();
  };
  EXTRA.halloween = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 200, lin(0, 0, 0, 180, '#07031a', '#1f0b42', '#5a1f66', '#c0502e'));
    for (let i = 0; i < 80; i++) {
      c.globalAlpha = 0.2 + rnd() * 0.6;
      dot(rnd() * w, rnd() * 80, 0.3 + rnd() * 0.7, '#fff');
    }
    c.globalAlpha = 1;
    {
      const x = w * 0.275,
        y = 52;
      glow(x, y, 130, '#ffd98a', 0.55);
      dot(x, y, 40, lin(x - 40, y - 40, x + 40, y + 40, '#fff6d8', '#ffdf9a', '#e0a85a'));
      for (const [a, b, r] of [
        [-14, -10, 8],
        [12, 6, 10],
        [-6, 17, 6],
        [18, -17, 5],
        [-24, 6, 4]
      ])
        dot(x + a, y + b, r, '#d9a45a55');
      for (const [a, b, q] of [
        [-34, 16, 30],
        [22, 24, 34],
        [48, 6, 24]
      ])
        oval(c, x + a, y + b, q, 5, '#1f0b42cc');
    }
    c.fillStyle = '#160a2c';
    c.beginPath();
    c.moveTo(0, 360);
    for (let x = 0; x <= w; x += 6) c.lineTo(x, 146 - 34 * Math.exp(-(((x - w * 0.74) / 92) ** 2)) - 6 * Math.sin(x / 60));
    c.lineTo(w, 360);
    c.fill();
    /* Haus */
    {
      const x = w * 0.74,
        y = 118,
        col = lin(x - 50, 0, x + 50, 0, '#0c0618', '#23123c', '#0a0414'),
        win = (X, Y, a, b) => {
          round(X, Y, a, b, [a / 2, a / 2, 0, 0], '#ffb52e');
          glow(X + a / 2, Y + b / 2, 20, '#ff8a1f', 0.8);
          box(X + a / 2 - 0.5, Y, 1, b, '#160a2c');
          box(X, Y + b * 0.5, a, 1, '#160a2c');
        };
      c.fillStyle = col;
      poly(col, [x - 40, y + 4], [x - 42, 66], [x + 24, 64], [x + 28, y + 4]);
      poly('#0a0414', [x - 50, 68], [x - 26, 40], [x + 14, 38], [x + 34, 66]);
      poly(col, [x + 14, y + 4], [x + 11, 40], [x + 38, 38], [x + 42, y + 4]);
      poly('#0a0414', [x + 5, 42], [x + 26, -6], [x + 45, 40]);
      line(c, '#0a0414', 1.5, [x + 26, -6], [x + 26, -18]);
      poly(col, [x - 52, y + 4], [x - 52, 54], [x - 33, 53], [x - 32, y + 4]);
      poly('#0a0414', [x - 58, 56], [x - 43, 20], [x - 27, 55]);
      poly('#0a0414', [x - 10, 40], [x - 10, 26], [x - 2, 26], [x - 2, 40]);
      win(x - 46, 64, 7, 12);
      win(x + 20, 50, 9, 14);
      win(x + 22, 78, 8, 12);
      win(x - 24, 74, 9, 14);
      win(x - 6, 74, 9, 14);
      round(x - 14, 98, 13, 24, [6, 6, 0, 0], '#3a1a0c');
      win(x - 23, 50, 6, 7);
    }
    /* Boden */
    box(0, 166, w, 194, lin(0, 166, 0, 360, '#2a1a3c', '#171026', '#07040f'));
    c.fillStyle = lin(0, 140, 0, 175, '#160a2c', '#2a1a3c');
    c.fillRect(0, 146, w, 24);
    for (let i = 0; i < 260; i++) {
      const y = 172 + rnd() * 186,
        x = rnd() * w,
        s = 0.6 + (y - 170) / 130;
      line(c, ['#3a4a32', '#24302a', '#4a3a5a'][i % 3], 0.9 * s, [x, y], [x + (rnd() - 0.5) * 5 * s, y - 6 * s]);
    }
    for (let x = 4; x < w; x += 13) {
      if (Math.abs(x - m) < w * 0.2) continue;
      box(x, 130, 2, 38, '#05030a');
      poly('#05030a', [x - 1.5, 131], [x + 1, 124], [x + 3.5, 131]);
    }
    for (const y of [138, 158]) {
      box(0, y, m - w * 0.2, 2, '#05030a');
      box(m + w * 0.2, y, w, 2, '#05030a');
    }
    /* Grabsteine, kahle Bäume, Kürbisse */
    for (const [x, y, s, t] of [
      [92, 192, 0.85, 'RIP'],
      [w - 96, 196, 0.85, 'RIP'],
      [w - 40, 258, 1.15, 'ALL-IN'],
      [30, 262, 1.1, '7-2']
    ]) {
      oval(c, x, y + 4 * s, 20 * s, 4 * s, '#0008');
      round(x - 14 * s, y - 34 * s, 28 * s, 38 * s, [14 * s, 14 * s, 0, 0], lin(x - 14 * s, 0, x + 14 * s, 0, '#8b8a9c', '#5a586e', '#38364a'));
      c.fillStyle = '#24222f';
      c.font = `700 ${9 * s}px "Barlow Condensed",sans-serif`;
      c.textAlign = 'center';
      c.fillText(t, x, y - 15 * s);
      line(c, '#24222f88', 0.8, [x - 9 * s, y - 28 * s], [x - 5 * s, y - 22 * s], [x - 8 * s, y - 17 * s]);
    }
    for (const [x, d] of [
      [-4, 1],
      [w + 4, -1]
    ]) {
      const ast = (X, Y, a, l, b) => {
        if (b < 1) return;
        const x1 = X + Math.cos(a) * l * d,
          y1 = Y + Math.sin(a) * l;
        line(c, '#05030a', b, [X, Y], [(X + x1) / 2 + (rnd() - 0.5) * 5, (Y + y1) / 2], [x1, y1]);
        ast(x1, y1, a - 0.35 - rnd() * 0.35, l * 0.76, b * 0.66);
        ast(x1, y1, a + 0.3 + rnd() * 0.4, l * 0.7, b * 0.6);
      };
      ast(x, 238, -1.42, 62, 14);
      ast(x + d * 6, 150, -0.5, 34, 6);
    }
    for (const [x, y, s] of [
      [62, 318, 1.25],
      [24, 336, 0.8],
      [w - 66, 320, 1.3],
      [w - 22, 338, 0.85],
      [118, 178, 0.5],
      [w - 122, 176, 0.5]
    ]) {
      glow(x, y, 62 * s, '#ff8a1f', 0.75);
      kuerbis(c, x, y, s);
      glow(x, y + 2 * s, 17 * s, '#ffd24d', 0.55);
    }
    for (const [x, y, q, a] of [
      [w * 0.15, 178, 130, 0.2],
      [w * 0.85, 184, 140, 0.2],
      [m, 170, 200, 0.14]
    ]) {
      c.save();
      c.translate(x, y);
      c.scale(1, 0.16);
      glow(0, 0, q, '#b98aff', a * 2);
      c.restore();
    }
  };
  DESIGNS.halloween = {
    felt: ['#7a3ab8', '#421a72', '#17062e'],
    rail: ['#3a3240', '#17131c', '#060408'],
    side: ['#c4560e', '#3a1504'],
    trim: '#ff9a3c',
    studs: ['#ffb04a', '#9dff6b'],
    led: '#ff7a1f',
    light: '#e0b8ff'
  };
  DRAW.halloween = (c, P, A, w, h) => {
    const at = (a, k) => {
        const [x, y] = P(Math.cos(a) * k * A, 0.5 + Math.sin(a) * k * 0.5);
        return [x * w, y * h];
      },
      N = 18;
    c.lineCap = 'round';
    c.strokeStyle = '#e9d8ff4d';
    for (let i = 0; i < N; i++) {
      const a = (i / N) * TAU;
      c.lineWidth = h * 0.0022;
      c.beginPath();
      c.moveTo(...at(a, 0.05));
      c.lineTo(...at(a, 1.1));
      c.stroke();
    }
    [0.14, 0.25, 0.37, 0.5, 0.64, 0.79, 0.95].forEach((k, j) => {
      c.lineWidth = h * (0.0013 + j * 0.00025);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * TAU,
          b = ((i + 1) / N) * TAU,
          m = (a + b) / 2;
        c.beginPath();
        c.moveTo(...at(a, k));
        c.quadraticCurveTo(...at(m, k * 0.87), ...at(b, k));
        c.stroke();
      }
    });
    const bat = (a, k, s) => {
      const [x, y] = at(a, k);
      c.save();
      c.translate(x, y);
      c.scale(s * h, s * h * 0.74);
      c.fillStyle = '#0b0416b0';
      c.beginPath();
      c.moveTo(0, 0.16);
      c.quadraticCurveTo(-0.3, -0.08, -0.55, 0.22);
      c.quadraticCurveTo(-0.62, -0.1, -1, -0.1);
      c.quadraticCurveTo(-0.62, -0.52, -0.2, -0.18);
      c.lineTo(-0.15, -0.42);
      c.lineTo(-0.05, -0.27);
      c.lineTo(0.05, -0.27);
      c.lineTo(0.15, -0.42);
      c.lineTo(0.2, -0.18);
      c.quadraticCurveTo(0.62, -0.52, 1, -0.1);
      c.quadraticCurveTo(0.62, -0.1, 0.55, 0.22);
      c.quadraticCurveTo(0.3, -0.08, 0, 0.16);
      c.fill();
      c.restore();
    };
    [
      [0.45, 0.74, 0.052],
      [2.72, 0.75, 0.05],
      [3.85, 0.78, 0.036],
      [5.55, 0.8, 0.038]
    ].forEach(q => bat(...q));
    {
      const [x, y] = at(2.45, 0.845);
      c.save();
      c.translate(x, y);
      c.scale(h * 0.011, h * 0.0085);
      c.strokeStyle = '#0b0416';
      c.lineWidth = 0.34;
      for (const d of [-1, 1])
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(d * 1.5, -1.1 + i * 0.6);
          c.lineTo(d * 2.3, -0.3 + i * 0.85);
          c.stroke();
        }
      c.fillStyle = '#0b0416';
      c.beginPath();
      c.ellipse(0, 0.4, 1, 1.2, 0, 0, 7);
      c.ellipse(0, -0.9, 0.6, 0.6, 0, 0, 7);
      c.fill();
      c.restore();
    }
  };

  /* ---------- Bewegung ---------- */
  if (LIFE) {
    const { R, many, glow, twinkle, fall, haze } = L,
      dunkel = f => (c, W, H, t) => {
        c.globalCompositeOperation = 'source-over';
        f(c, W, H, t);
        c.globalAlpha = 1;
        c.globalCompositeOperation = 'lighter';
      };
    const kette = (c, W, H, t) =>
      KETTE((W * 360) / H).forEach(([x, y, i]) =>
        glow(c, (x * H) / 360, ((y + 4) * H) / 360, 13, BUNT[i % 4], 0.3 + 0.5 * Math.max(0, Math.sin(t * 2.1 + i * 1.9)))
      );
    const raketen = (n, y0, y1, pace) => {
      const l = [],
        cols = ['#ffd24d', '#ff5d7a', '#6fe0ff', '#9dff8a', '#d69bff', '#ffffff'];
      let next = 0.3;
      return (c, W, H, t) => {
        if (t > next) {
          next = t + R(0.25, pace);
          l.push({ x: R(0.03, 0.97), y: R(y0, y1), t: t + 0.55, r: R(0.035, 0.075), k: cols[Math.floor(R(0, 6))], n: 14 + Math.floor(R(0, 5)) });
        }
        for (let i = l.length - 1; i >= 0; i--) {
          const f = l[i],
            a = t - f.t;
          if (a > 1.5) {
            l.splice(i, 1);
            continue;
          }
          const X = f.x * W,
            Y = f.y * H;
          if (a < 0) {
            const q = -a / 0.55;
            glow(c, X, Y + q * H * 0.3, W / 110, f.k, 0.9);
            continue;
          }
          const q = 1 - Math.exp(-a * 3.8);
          if (a < 0.14) glow(c, X, Y, W * 0.09, f.k, 1);
          for (let j = 0; j < f.n * 2; j++) {
            const g = (j / f.n) * TAU + (j >= f.n ? 0.2 : 0),
              m = (j < f.n ? 1 : 0.55) * f.r * W * q;
            glow(c, X + Math.cos(g) * m, Y + Math.sin(g) * m + a * a * H * 0.02, W / 190, f.k, 1.3 - a);
          }
        }
      };
    };
    const uhr = (c, W, H) => {
      const k = H / 360,
        [x, y, r] = TURM(W / k),
        d = new Date(),
        z = (a, l, lw) => {
          c.lineWidth = lw * k;
          c.beginPath();
          c.moveTo(x * k - Math.sin(a) * 3 * k, y * k + Math.cos(a) * 3 * k);
          c.lineTo((x + Math.sin(a) * l) * k, (y - Math.cos(a) * l) * k);
          c.stroke();
        };
      c.strokeStyle = '#20123c';
      c.lineCap = 'round';
      z((((d.getHours() % 12) + d.getMinutes() / 60) / 12) * TAU, r * 0.48, 2.6);
      z((d.getMinutes() / 60) * TAU, r * 0.72, 1.7);
      c.strokeStyle = '#d3202f';
      z((d.getSeconds() / 60) * TAU, r * 0.74, 0.8);
    };
    const falter = n => {
      const P = many(n, i => [R(0, 1), R(0.15, 0.8), R(0, 6), ['#ff9ec7', '#ffd24d', '#9fd8ff', '#fff'][i % 4]]);
      return (c, W, H, t) =>
        P.forEach(([x, y, p, k]) => {
          const X = (x + Math.sin(t * 0.23 + p) * 0.11) * W,
            Y = (y + Math.sin(t * 0.6 + p * 2) * 0.06) * H,
            f = Math.abs(Math.sin(t * 9 + p)),
            s = W / 95;
          c.fillStyle = k;
          for (const d of [-1, 1]) {
            c.beginPath();
            c.ellipse(X + d * s * 0.5 * f, Y - s * 0.25, s * 0.55 * f + 0.3, s * 0.6, d * 0.4, 0, 7);
            c.ellipse(X + d * s * 0.4 * f, Y + s * 0.4, s * 0.4 * f + 0.3, s * 0.4, 0, 0, 7);
            c.fill();
          }
          c.fillStyle = '#3a2412';
          c.fillRect(X - 0.5, Y - s * 0.5, 1, s);
        });
    };
    const fleder = n => {
      const P = many(n, () => ({ x: R(-0.2, 1.2), y: R(0.03, 0.3), v: R(0.03, 0.07) * (Math.random() < 0.5 ? -1 : 1), p: R(0, 6), s: R(0.6, 1.3) }));
      return (c, W, H, t) => {
        c.fillStyle = '#07031a';
        P.forEach(b => {
          const X = (((((b.x + t * b.v) % 1.4) + 1.4) % 1.4) - 0.2) * W,
            Y = (b.y + Math.sin(t * 1.6 + b.p) * 0.03) * H,
            s = (b.s * W) / 42,
            f = Math.sin(t * 13 + b.p) * 0.5;
          c.beginPath();
          c.moveTo(X, Y + s * 0.2);
          c.quadraticCurveTo(X - s * 0.35, Y - s * 0.05, X - s * 0.55, Y + s * (0.18 + f * 0.3));
          c.quadraticCurveTo(X - s * 0.7, Y - s * 0.1, X - s, Y + s * (f - 0.1));
          c.quadraticCurveTo(X - s * 0.55, Y - s * 0.45, X - s * 0.15, Y - s * 0.14);
          c.lineTo(X - s * 0.13, Y - s * 0.36);
          c.lineTo(X, Y - s * 0.2);
          c.lineTo(X + s * 0.13, Y - s * 0.36);
          c.lineTo(X + s * 0.15, Y - s * 0.14);
          c.quadraticCurveTo(X + s * 0.55, Y - s * 0.45, X + s, Y + s * (f - 0.1));
          c.quadraticCurveTo(X + s * 0.7, Y - s * 0.1, X + s * 0.55, Y + s * (0.18 + f * 0.3));
          c.quadraticCurveTo(X + s * 0.35, Y - s * 0.05, X, Y + s * 0.2);
          c.fill();
        });
      };
    };
    const spuk = () => {
      let at = 2,
        x0 = 0.2,
        d = 1;
      return (c, W, H, t) => {
        const a = t - at;
        if (a > 7) {
          at = t + R(3, 7);
          x0 = R(0.05, 0.9);
          d = Math.random() < 0.5 ? -1 : 1;
          return;
        }
        if (a < 0) return;
        const X = (x0 + d * a * 0.03) * W,
          Y = (0.36 - a * 0.02 + Math.sin(a * 2) * 0.012) * H,
          s = H * 0.055,
          al = Math.sin((a / 7) * 3.14) * 0.75;
        c.globalAlpha = al;
        c.fillStyle = '#eef4ff';
        c.beginPath();
        c.moveTo(X - s, Y + s * 1.5);
        c.quadraticCurveTo(X - s * 1.1, Y - s * 1.2, X, Y - s * 1.2);
        c.quadraticCurveTo(X + s * 1.1, Y - s * 1.2, X + s, Y + s * 1.5);
        for (let i = 0; i < 4; i++)
          c.quadraticCurveTo(X + s * (0.75 - i * 0.5), Y + s * (i % 2 ? 1.7 : 1.05) + Math.sin(t * 5 + i) * 2, X + s * (0.5 - i * 0.5), Y + s * 1.45);
        c.fill();
        c.fillStyle = '#1a0f33';
        for (const q of [-0.35, 0.35]) {
          c.beginPath();
          c.ellipse(X + q * s, Y - s * 0.35, s * 0.15, s * 0.24, 0, 0, 7);
          c.fill();
        }
        c.beginPath();
        c.ellipse(X, Y + s * 0.2, s * 0.16, s * 0.24, 0, 0, 7);
        c.fill();
      };
    };
    const flacker = (pts, col) => (c, W, H, t) => {
      const k = H / 360,
        w = W / k;
      pts(w).forEach(([x, y, r], i) => glow(c, x * k, y * k, r * k, col, 0.34 + 0.16 * Math.sin(t * 7 + i * 2) + 0.1 * Math.sin(t * 17 + i)));
    };
    Object.assign(LIFE, {
      xmas: () => [
        kette,
        flacker(
          w => [
            [50, 124, 70],
            [w - 50, 124, 70]
          ],
          '#ffb04a'
        ),
        twinkle(18, [0.235, 0.315, 0.02, 0.4], BUNT, 7),
        dunkel(fall(110, ['#ffffff', '#eaf2ff'], 0.07, 1.2))
      ],
      silvester: () => [
        raketen(8, 0.04, 0.3, 1.5),
        twinkle(26, [0, 1, 0.3, 0.46], ['#ffe9a6', '#ffb0d0'], 3),
        dunkel(uhr),
        dunkel(fall(20, ['#ffd24d', '#ff8fc7', '#6fe0ff', '#fff'], 0.05, 1.6))
      ],
      ostern: () => [
        dunkel(fall(26, ['#ffd6e4', '#ffb7d0', '#fff0f6'], 0.045, 1.7)),
        dunkel(falter(6)),
        (c, W, H, t) => glow(c, 0.62 * W, 0.095 * H, W * 0.16, '#fff3b0', 0.25 + 0.08 * Math.sin(t))
      ],
      halloween: () => [
        flacker(
          w => [
            [62, 318, 60],
            [w - 66, 320, 62],
            [118, 178, 26],
            [w - 122, 176, 26],
            [24, 336, 40],
            [w - 22, 338, 40]
          ],
          '#ff8a1f'
        ),
        haze('#8f5bd0'),
        dunkel(spuk()),
        dunkel(fleder(7)),
        (() => {
          let at = R(5, 10);
          return (c, W, H, t) => {
            const a = t - at;
            if (a > 0.5) at = t + R(7, 16);
            else if (a > 0) {
              c.globalAlpha = a < 0.1 || (a > 0.18 && a < 0.28) ? 0.3 : 0.06;
              c.fillStyle = '#c9b0ff';
              c.fillRect(0, 0, W, H * 0.5);
              c.globalAlpha = 1;
            }
          };
        })()
      ]
    });
  }
  root.Festraeume = { egg, kuerbis, IDS: ['xmas', 'silvester', 'ostern', 'halloween'] };
})(globalThis);
