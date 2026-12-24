/* Räume und 3D-Tische, alles auf Canvas gezeichnet (einmal je Raum und Größe, danach nur ein Bild). */
(function (root) {
  'use strict';
  // Filz, Rand, Verzierung und Licht je Raum
  const STYLE = {
    kitchen: {
      felt: ['#3a9463', '#1d6a43', '#0d3a24'],
      rail: ['#d9a468', '#a56a35', '#5c3516'],
      side: ['#8a5528', '#3c200c'],
      wood: 1,
      trim: '#f0cf9a',
      light: '#ffd9a0'
    },
    pub: {
      felt: ['#23805a', '#0f5238', '#06281b'],
      rail: ['#7a4526', '#4a2411', '#220e05'],
      side: ['#4a2411', '#140702'],
      wood: 1,
      trim: '#d8a24a',
      studs: '#e8b860',
      light: '#ffb35c'
    },
    hall: {
      felt: ['#2c83c4', '#13548c', '#072a4c'],
      rail: ['#3d444d', '#1b1f25', '#08090c'],
      side: ['#1d232b', '#050608'],
      trim: '#7fd0ff',
      led: '#39b6ff',
      light: '#a8dcff'
    },
    casino: {
      felt: ['#b23149', '#7c1529', '#3d0712'],
      rail: ['#6e2f1c', '#3d140b', '#1a0603'],
      side: ['#8d6220', '#2d1a05'],
      trim: '#f4cf73',
      studs: '#ffe29a',
      light: '#ffd98a'
    },
    penthouse: {
      felt: ['#48515c', '#252b33', '#0e1115'],
      rail: ['#f2f4f6', '#b4bcc4', '#69727b'],
      side: ['#8c969f', '#2b3138'],
      trim: '#e6eef5',
      led: '#b9d9ff',
      light: '#cfe0ff'
    },
    garden: {
      felt: ['#4d9fc4', '#256f92', '#0f3a50'],
      rail: ['#e2b882', '#b07a43', '#63401d'],
      side: ['#94612f', '#42260f'],
      wood: 1,
      trim: '#ffe3ad',
      light: '#ffe0a0'
    },
    train: {
      felt: ['#2f8a78', '#13564a', '#072a24'],
      rail: ['#8a3a24', '#54190f', '#250805'],
      side: ['#5c2012', '#1a0604'],
      wood: 1,
      trim: '#e9bd62',
      studs: '#ffdc8c',
      light: '#ffc987'
    },
    beach: {
      felt: ['#f08a5d', '#b9472f', '#5e1c14'],
      rail: ['#f0d199', '#c2934c', '#75501f'],
      side: ['#a87433', '#4c300f'],
      wood: 1,
      trim: '#fff0c4',
      light: '#ffd9a0'
    },
    space: {
      felt: ['#3557b8', '#182a73', '#080e30'],
      rail: ['#dbe5f2', '#8a98b2', '#353f55'],
      side: ['#5d6b85', '#151b29'],
      trim: '#bfeaff',
      led: '#4fe3ff',
      light: '#bfe4ff'
    },
    final: {
      felt: ['#8248c4', '#4f2388', '#240c47'],
      rail: ['#3b1c66', '#1d0b38', '#0a0316'],
      side: ['#d9a93a', '#4d3307'],
      trim: '#ffe08a',
      studs: '#d8f4ff',
      led: '#c77bff',
      light: '#f1d4ff'
    }
  };
  const FELTS = {
    blue: ['#2c83b8', '#155580', '#0a304b'],
    wine: ['#b23149', '#75192e', '#400b18'],
    violet: ['#8248c4', '#4e2a80', '#2a144a'],
    black: ['#434a53', '#22272d', '#0e1114'],
    gold: ['#d1a440', '#8f6a1c', '#4d370a']
  };
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const EXTRA = {}; // Räume aus anderen Dateien (festraeume.js)
  /* ---------- Räume: Höhe immer 360 Einheiten, Breite je nach Bildschirm ---------- */
  function room(canvas, kind, W, H, dpr) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const c = canvas.getContext('2d'),
      k = canvas.height / 360,
      w = canvas.width / k,
      m = w / 2;
    c.setTransform(k, 0, 0, k, 0, 0);
    seed = 7 + kind.length * 31;
    const lin = (x0, y0, x1, y1, ...s) => {
      const g = c.createLinearGradient(x0, y0, x1, y1);
      s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v));
      return g;
    };
    const rad = (x, y, r, ...s) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v));
      return g;
    };
    const box = (x, y, a, b, f) => {
      c.fillStyle = f;
      c.fillRect(x, y, a, b);
    };
    const round = (x, y, a, b, r, f) => {
      c.fillStyle = f;
      c.beginPath();
      c.roundRect ? c.roundRect(x, y, a, b, r) : c.rect(x, y, a, b);
      c.fill();
    };
    const poly = (f, ...p) => {
      c.fillStyle = f;
      c.beginPath();
      p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
      c.fill();
    };
    const dot = (x, y, r, f) => {
      c.fillStyle = f;
      c.beginPath();
      c.arc(x, y, r, 0, 6.3);
      c.fill();
    };
    const glow = (x, y, r, col, a = 1) => {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = a;
      c.fillStyle = rad(x, y, r, col, col + '55', col + '00');
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
      c.restore();
    };
    const bokeh = (n, cols, y0, y1, r0, r1, a) => {
      for (let i = 0; i < n; i++) {
        c.globalAlpha = a * (0.4 + rnd() * 0.6);
        dot(rnd() * w, y0 + rnd() * (y1 - y0), r0 + rnd() * (r1 - r0), cols[Math.floor(rnd() * cols.length)]);
      }
      c.globalAlpha = 1;
    };
    const planks = (y, a, b, line) => {
      box(0, y, w, 360 - y, lin(0, y, 0, 360, a, b));
      c.strokeStyle = line;
      c.lineWidth = 1;
      for (let i = -24; i <= 24; i++) {
        c.beginPath();
        c.moveTo(m + i * 22, y);
        c.lineTo(m + i * 92, 360);
        c.stroke();
      }
      for (let i = 0, t = y; t < 360; i++, t += 8 + i * 5) {
        c.globalAlpha = 0.4;
        c.beginPath();
        c.moveTo(0, t);
        c.lineTo(w, t);
        c.stroke();
        c.globalAlpha = 1;
      }
    };
    const beam = (x, y, tx, spread, col, a) => {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = a;
      poly(lin(x, y, tx, 330, col, col + '00'), [x - 3, y], [x + 3, y], [tx + spread, 330], [tx - spread, 330]);
      c.restore();
    };
    const person = (x, y, s, col) => {
      dot(x, y - 11 * s, 4.6 * s, col);
      c.fillStyle = col;
      c.beginPath();
      c.ellipse(x, y + 2 * s, 8.5 * s, 9 * s, 0, 3.14, 6.29);
      c.fill();
    };
    const lamp = (x, y, r, col) => {
      c.strokeStyle = '#0009';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, y);
      c.stroke();
      poly(
        lin(x - r, 0, x + r, 0, '#171310', '#54402c', '#171310'),
        [x - r * 0.3, y],
        [x + r * 0.3, y],
        [x + r, y + r * 0.75],
        [x - r, y + r * 0.75]
      );
      c.fillStyle = '#fff3d0';
      c.beginPath();
      c.ellipse(x, y + r * 0.75, r * 0.9, r * 0.16, 0, 0, 6.3);
      c.fill();
      glow(x, y + r, r * 5.5, col, 0.55);
    };
    const spade = (x, y, s) => {
      c.beginPath();
      c.moveTo(x, y - s);
      c.bezierCurveTo(x - s * 0.4, y - s * 0.4, x - s, y - s * 0.1, x - s * 0.85, y + s * 0.4);
      c.bezierCurveTo(x - s * 0.7, y + s * 0.85, x - s * 0.2, y + s * 0.7, x, y + s * 0.35);
      c.bezierCurveTo(x + s * 0.2, y + s * 0.7, x + s * 0.7, y + s * 0.85, x + s * 0.85, y + s * 0.4);
      c.bezierCurveTo(x + s, y - s * 0.1, x + s * 0.4, y - s * 0.4, x, y - s);
      c.moveTo(x - s * 0.3, y + s);
      c.lineTo(x, y + s * 0.3);
      c.lineTo(x + s * 0.3, y + s);
      c.closePath();
    };
    const chandelier = (x, y, s, col, gem) => {
      c.strokeStyle = '#caa04a';
      c.lineWidth = 1.5 * s;
      c.beginPath();
      c.moveTo(x, 0);
      c.lineTo(x, y);
      c.stroke();
      for (const [ry, rx] of [
        [0, 46],
        [11, 33],
        [21, 19]
      ]) {
        c.strokeStyle = '#e8c46a';
        c.beginPath();
        c.ellipse(x, y + ry * s, rx * s, rx * 0.2 * s, 0, 0, 6.3);
        c.stroke();
        for (let i = 0; i < 15; i++) {
          const a = (i / 15) * 6.283,
            px = x + Math.cos(a) * rx * s,
            py = y + ry * s + Math.sin(a) * rx * 0.2 * s;
          c.fillStyle = gem;
          c.globalAlpha = 0.8;
          c.fillRect(px - 0.7 * s, py, 1.4 * s, (6 + (i % 3) * 3) * s);
          c.globalAlpha = 1;
          dot(px, py - 1.5 * s, 1.5 * s, '#fffbe6');
        }
      }
      glow(x, y + 8 * s, 130 * s, col, 0.75);
      glow(x, y + 5 * s, 40 * s, '#ffffff', 0.35);
    };
    const curtain = (x, a, col, dark) => {
      for (let i = 0; i < 7; i++) box(x + (i * a) / 7, 0, a / 7 + 0.6, 360, lin(x + (i * a) / 7, 0, x + ((i + 1) * a) / 7, 0, dark, col, dark));
    };
    const carpet = (y, a, b, fig) => {
      box(0, y, w, 360 - y, lin(0, y, 0, 360, a, b));
      for (let r = 0, t = y + 6; t < 365; r++, t += 10 + r * 5.5) {
        const s = 0.5 + (t - y) / 190;
        for (let i = -16; i <= 16; i++) {
          const x = m + (i + (r % 2) / 2) * 62 * s;
          c.globalAlpha = 0.5;
          c.strokeStyle = fig;
          c.lineWidth = 1.8 * s;
          c.beginPath();
          c.ellipse(x, t, 19 * s, 5.5 * s, 0, 0, 6.3);
          c.stroke();
          c.fillStyle = fig;
          c.beginPath();
          c.ellipse(x, t, 7 * s, 2 * s, 0, 0, 6.3);
          c.fill();
        }
      }
      c.globalAlpha = 1;
    };

    if (kind === 'kitchen') {
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#7d5a3a', '#b07a48'));
      for (let i = 0; i < w; i += 26) box(i, 0, 13, 170, '#ffffff0c');
      box(0, 128, w, 44, lin(0, 128, 0, 172, '#f1dfbf', '#c9ae84'));
      box(0, 126, w, 3, '#8a6036');
      planks(172, '#9a6234', '#3b1f0c', '#2a1406');
      for (const x of [m - 150, m + 90]) {
        round(x, 22, 66, 74, 3, '#f3e5cb');
        box(x + 4, 26, 58, 66, lin(0, 26, 0, 92, '#0c1b3e', '#32447c'));
        for (let i = 0; i < 14; i++) dot(x + 7 + rnd() * 52, 29 + rnd() * 40, 0.7, '#fff');
        box(x + 31.5, 26, 3, 66, '#f3e5cb');
        box(x + 4, 57, 58, 3, '#f3e5cb');
        for (const q of [x - 8, x + 56])
          for (let i = 0; i < 3; i++) box(q + i * 6, 16, 6.3, 88, lin(q + i * 6, 0, q + i * 6 + 6, 0, '#7d1f17', '#d9503f', '#7d1f17'));
        box(x - 12, 13, 90, 4, '#8a6036');
      }
      dot(m - 133, 42, 7, '#fff3c9');
      glow(m - 133, 42, 30, '#fff3c9', 0.5);
      for (const [x, a] of [
        [16, 96],
        [w - 116, 100]
      ]) {
        box(x, 78, a, 5, '#5d3617');
        box(x, 83, a, 2, '#0005');
        ['#d35400', '#27ae60', '#f1c40f', '#2980b9', '#c0392b', '#8e44ad'].forEach((q, i) => {
          round(x + 6 + i * 15, 56 + (i % 2) * 5, 11, 22 - (i % 2) * 5, 3, lin(x + 6 + i * 15, 0, x + 17 + i * 15, 0, '#0004', q, '#0004'));
          box(x + 7 + i * 15, 53 + (i % 2) * 5, 9, 4, '#e8d7b8');
        });
      }
      round(22, 100, 58, 100, 5, lin(22, 0, 80, 0, '#cfe3dd', '#f5fffb', '#9db8b0'));
      box(22, 138, 58, 2, '#7d968e');
      box(72, 112, 3, 18, '#7d968e');
      lamp(m, 6, 34, '#ffc470');
      glow(m, 130, 260, '#ff9a3c', 0.22);
    } else if (kind === 'pub') {
      box(0, 0, w, 360, lin(0, 0, 0, 220, '#2a1409', '#4d2812'));
      for (let i = 0; i < w; i += 44) {
        box(i, 0, 42, 150, lin(i, 0, i + 42, 0, '#0005', '#ffffff08', '#0005'));
      }
      planks(150, '#3d1f0e', '#120702', '#000');
      box(m - 190, 14, 380, 92, lin(0, 14, 0, 106, '#e08a2e', '#7a3607'));
      glow(m, 60, 230, '#ff9a2e', 0.5);
      for (let r = 0; r < 3; r++) {
        const y = 42 + r * 30;
        box(m - 190, y, 380, 4, '#2b1307');
        for (let i = 0; i < 27; i++) {
          const x = m - 184 + i * 14,
            q = ['#1e7a45', '#b5651d', '#f0d9a0', '#7b1d1d', '#2b5d8a', '#d9a441'][Math.floor(rnd() * 6)],
            a = 15 + rnd() * 8;
          round(x, y - a, 8, a, 2.5, lin(x, 0, x + 8, 0, '#0008', q, '#fff7', q, '#0008'));
          box(x + 2.7, y - a - 6, 2.6, 7, q);
        }
      }
      for (const x of [m - 197, m + 190]) box(x, 8, 8, 104, lin(x, 0, x + 8, 0, '#1c0c04', '#7b4a22', '#1c0c04'));
      box(0, 108, w, 12, lin(0, 108, 0, 120, '#a8662f', '#4a230d'));
      box(0, 120, w, 34, lin(0, 120, 0, 154, '#4a230d', '#1b0a03'));
      for (const x of [70, w - 70]) {
        c.save();
        c.strokeStyle = x < m ? '#ff3b6b' : '#3de0ff';
        c.lineWidth = 2.6;
        c.shadowColor = c.strokeStyle;
        c.shadowBlur = 14 * k;
        spade(x, 52, 22);
        c.stroke();
        c.stroke();
        c.restore();
        glow(x, 52, 75, x < m ? '#ff3b6b' : '#3de0ff', 0.35);
      }
      for (const x of [m - 95, m, m + 95]) person(x + 20, 112, 1.3, '#0d0502');
      for (const x of [m - 250, m - 85, m + 85, m + 250]) lamp(x, 0, 17, '#ffab4a');
    } else if (kind === 'hall') {
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#040a18', '#0d2a52'));
      carpet(152, '#123a6b', '#040d1e', '#3f86cf');
      for (const [x, a] of [
        [m - 235, 120],
        [m - 80, 160],
        [m + 115, 120]
      ]) {
        round(x - 3, 17, a + 6, 68, 4, '#000');
        box(x, 20, a, 62, lin(x, 20, x + a, 82, '#1261c4', '#0a2c66', '#17a0e0'));
        glow(x + a / 2, 50, a * 0.8, '#2a9dff', 0.4);
      }
      c.fillStyle = '#fff';
      spade(m, 47, 18);
      c.fill();
      for (const x of [m - 215, m + 135])
        for (let i = 0; i < 5; i++) {
          round(x + i * 16, 36, 13, 18, 1.5, '#f4f7fb');
          dot(x + 6.5 + i * 16, 45, 3, i % 2 ? '#c8202f' : '#15181a');
          box(x, 62 + (i % 2) * 6, 30 + i * 9, 2.5, '#9fd6ff55');
        }
      for (let r = 0; r < 3; r++)
        for (let i = 0; i < w / 15; i++)
          person(i * 15 + (r % 2) * 7 + rnd() * 3, 112 + r * 16, 0.95 + r * 0.18, ['#0a1730', '#081226', '#050b18'][r]);
      for (let i = 0; i < 9; i++) beam((w * (i + 0.5)) / 9, 0, (w * (i + 0.5)) / 9 + (i - 4) * -18, 52, i % 2 ? '#5fb8ff' : '#b48bff', 0.2);
      for (let i = 0; i < 9; i++) {
        dot((w * (i + 0.5)) / 9, 3, 3, '#fff');
        glow((w * (i + 0.5)) / 9, 3, 26, '#8fd0ff', 0.8);
      }
      bokeh(40, ['#fff', '#8fd0ff'], 95, 150, 0.5, 1.6, 0.7);
    } else if (kind === 'casino') {
      box(0, 0, w, 360, lin(0, 0, 0, 190, '#5b2d10', '#b0742c'));
      for (let i = -7; i <= 7; i++)
        poly(i % 2 ? '#e3b25a44' : '#5a2a0a55', [m + i * 26, 60], [m + (i + 1) * 26, 60], [m + (i + 1) * 110, 0], [m + i * 110, 0]);
      box(0, 58, w, 5, lin(0, 58, 0, 63, '#ffe7a6', '#9a6a1e'));
      box(0, 63, w, 90, lin(0, 63, 0, 153, '#6b3410', '#31150a'));
      for (let i = 0; i < w / 21; i++) {
        const x = i * 21 + 2;
        round(x, 92, 17, 44, 3, lin(x, 0, x + 17, 0, '#2a0d12', '#8f1f33', '#2a0d12'));
        const q = ['#ffd23f', '#ff5fa2', '#5fe0ff', '#8dff6a'][i % 4];
        round(x + 2.5, 97, 12, 13, 1.5, q);
        glow(x + 8, 103, 17, q, 0.5);
        dot(x + 8.5, 90, 2.6, q);
      }
      carpet(150, '#8a1526', '#2c0409', '#e0a63f');
      for (let i = 0; i < 30; i++) person(rnd() * w, 142 + rnd() * 18, 1 + rnd() * 0.4, ['#1d0a08', '#2c130c', '#120604'][i % 3]);
      for (let i = 0; i < 6; i++) {
        const x = (w * (i + 0.5)) / 6 - 11;
        box(x, 44, 22, 112, lin(x, 0, x + 22, 0, '#7a4d15', '#ffe9b0', '#c08a36', '#6a3f0e'));
        for (let j = 3; j < 20; j += 5) box(x + j, 52, 1, 96, '#5a340a66');
        round(x - 5, 40, 32, 9, 2, lin(0, 40, 0, 49, '#fff0c0', '#a8731f'));
        round(x - 5, 150, 32, 9, 2, lin(0, 150, 0, 159, '#f5d88c', '#7a4d15'));
      }
      chandelier(m, 14, 1.25, '#ffcf6b', '#fff3cf');
      chandelier(m - w * 0.31, 8, 0.7, '#ffc65a', '#fff3cf');
      chandelier(m + w * 0.31, 8, 0.7, '#ffc65a', '#fff3cf');
      bokeh(45, ['#ffe9a8', '#ffb84d', '#fff'], 10, 150, 0.8, 3.6, 0.35);
    } else if (kind === 'penthouse') {
      box(0, 0, w, 360, lin(0, 0, 0, 170, '#070b1f', '#2a2f63', '#c4658a'));
      for (let i = 0; i < 70; i++) dot(rnd() * w, rnd() * 70, 0.4 + rnd() * 0.6, '#ffffffaa');
      dot(m + w * 0.24, 34, 15, '#fff5dc');
      glow(m + w * 0.24, 34, 80, '#ffe9c4', 0.5);
      for (let r = 0; r < 3; r++)
        for (let x = -10; x < w;) {
          const a = 16 + rnd() * 24,
            b = [95, 70, 46][r] * (0.5 + rnd() * 0.7);
          box(x, 158 - b, a, b + 4, ['#2c2b58', '#1a1c40', '#0c0f26'][r]);
          for (let yy = 162 - b; yy < 154; yy += 5.5)
            for (let xx = x + 2.5; xx < x + a - 3; xx += 4.5)
              if (rnd() < 0.42) box(xx, yy, 1.9, 2.6, ['#ffd98a', '#ffeec2', '#8fd0ff'][Math.floor(rnd() * 3)] + (r ? 'dd' : '77'));
          x += a + rnd() * 5;
        }
      for (let i = 0; i <= 7; i++)
        box((w * i) / 7 - 2.5, 0, 5, 162, lin((w * i) / 7 - 2.5, 0, (w * i) / 7 + 2.5, 0, '#0a0c14', '#59627a', '#0a0c14'));
      box(0, 156, w, 7, '#0d0f18');
      box(0, 163, w, 197, lin(0, 163, 0, 360, '#4b4f68', '#11131c'));
      c.strokeStyle = '#ffffff22';
      for (let i = -14; i <= 14; i++) {
        c.beginPath();
        c.moveTo(m + i * 34, 163);
        c.lineTo(m + i * 140, 360);
        c.stroke();
      }
      for (let i = 0; i < 26; i++) {
        const x = rnd() * w;
        c.globalAlpha = 0.16;
        box(x, 163, 3 + rnd() * 6, 50 + rnd() * 70, lin(0, 163, 0, 270, '#ffd98a', '#ffd98a00'));
        c.globalAlpha = 1;
      }
      for (const x of [38, w - 38]) {
        round(x - 2, 88, 4, 82, 1, '#c9d3de');
        poly('#ffe9c4', [x - 11, 68], [x + 11, 68], [x + 17, 92], [x - 17, 92]);
        glow(x, 84, 90, '#ffdca0', 0.6);
      }
      box(0, 0, w, 7, '#0b0d15');
      for (let i = 0; i < 8; i++) glow((w * (i + 0.5)) / 8, 6, 42, '#cfe0ff', 0.5);
    } else if (kind === 'final') {
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#12041f', '#4a1a78'));
      carpet(152, '#3c1466', '#0c0318', '#d9a93a');
      for (let i = 0; i < 15; i++) beam(m, -20, (w * i) / 14, 26, i % 2 ? '#c77bff' : '#ffd98a', 0.15);
      for (let i = 0; i < 11; i++) {
        const x = (w * i) / 10,
          b = 62 + Math.abs(5 - i) * 9;
        poly(
          lin(x - 14, 0, x + 14, 0, '#6f3bb0', '#efd9ff', '#8f5ad0', '#3a1663'),
          [x, 150 - b],
          [x + 13, 165 - b],
          [x + 10, 152],
          [x - 10, 152],
          [x - 13, 165 - b]
        );
        glow(x, 130 - b / 2, 42, '#c77bff', 0.35);
      }
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < w / 14; i++) person(i * 14 + r * 7 + rnd() * 3, 134 + r * 15, 1 + r * 0.2, r ? '#0d0318' : '#1b0830');
      curtain(-8, 62, '#a3202f', '#3a050c');
      curtain(w - 54, 62, '#a3202f', '#3a050c');
      for (const x of [54, w - 58]) box(x, 0, 4, 165, lin(x, 0, x + 4, 0, '#8a5d10', '#ffe9a8', '#8a5d10'));
      chandelier(m, 12, 1.6, '#e0a8ff', '#e8fbff');
      bokeh(95, ['#fff', '#ffe08a', '#d9b3ff'], 0, 165, 0.4, 2.4, 0.75);
    } else if (kind === 'garden') {
      // Sommerabend im Garten
      box(0, 0, w, 360, lin(0, 0, 0, 150, '#1d2a66', '#7a4a8c', '#f0925c', '#ffd08a'));
      for (let i = 0; i < 40; i++) dot(rnd() * w, rnd() * 45, 0.4 + rnd() * 0.6, '#ffffffb0');
      glow(m + w * 0.3, 128, 130, '#ffb45c', 0.7);
      dot(m - w * 0.3, 30, 9, '#fff6d8');
      glow(m - w * 0.3, 30, 40, '#fff0c0', 0.5);
      for (let r = 0; r < 2; r++)
        for (let i = 0; i < w / 20 + 2; i++) {
          const y = 112 + r * 10,
            q = 13 + rnd() * 15;
          dot(i * 20 + rnd() * 10, y, q, r ? '#123022' : '#2b3a3a');
        }
      box(0, 152, w, 208, lin(0, 152, 0, 360, '#3f7d35', '#0d2610'));
      for (let i = 0; i < 420; i++) {
        const y = 156 + Math.pow(rnd(), 1.4) * 200,
          x = rnd() * w,
          q = 2 + (y - 150) / 26;
        c.globalAlpha = 0.5;
        poly(rnd() < 0.5 ? '#7fc45a' : '#1c4a1c', [x, y], [x + q * 0.3, y - q * 1.6], [x + q * 0.55, y]);
      }
      c.globalAlpha = 1;
      for (let i = 0; i < w / 15; i++) {
        const x = i * 15;
        poly(lin(x, 0, x + 11, 0, '#d8cdbb', '#fffaf0', '#bdb09a'), [x, 160], [x, 116], [x + 5.5, 109], [x + 11, 116], [x + 11, 160]);
      }
      for (const y of [124, 146]) box(0, y, w, 4.5, lin(0, y, 0, y + 4.5, '#efe6d6', '#a89a82'));
      for (let i = 0; i < 22; i++) {
        const x = rnd() * w,
          y = 156 + rnd() * 9,
          q = ['#ff6f91', '#ffd23f', '#fff', '#ff8a3c', '#c08bff'][i % 5];
        for (let j = 0; j < 5; j++) dot(x + Math.cos(j * 1.257) * 2.6, y + Math.sin(j * 1.257) * 2.6, 2, q);
        dot(x, y, 1.5, '#7a4a12');
      }
      for (const x of [34, w - 34]) {
        box(x - 3, 20, 6, 150, lin(x - 3, 0, x + 3, 0, '#3a210f', '#8a5a30', '#3a210f'));
        for (let j = 0; j < 16; j++) dot(x + (rnd() - 0.5) * 92, 8 + rnd() * 42, 12 + rnd() * 10, ['#1d4a28', '#2f6b35', '#173a20'][j % 3]);
      }
      {
        const x = 92,
          y = 176;
        for (const q of [-11, 0, 11]) {
          c.strokeStyle = '#1a1c1f';
          c.lineWidth = 2.5;
          c.beginPath();
          c.moveTo(x + q * 0.6, y);
          c.lineTo(x + q * 1.5, y + 34);
          c.stroke();
        }
        c.fillStyle = lin(x - 24, 0, x + 24, 0, '#5a1512', '#e0483a', '#4a0f0d');
        c.beginPath();
        c.arc(x, y - 8, 24, 0, 3.14);
        c.fill();
        box(x - 25, y - 11, 50, 3.5, '#2a2c30');
        glow(x, y - 12, 44, '#ff7a2a', 0.8);
        for (let j = 0; j < 5; j++) {
          c.globalAlpha = 0.1;
          dot(x + Math.sin(j) * 7, y - 28 - j * 17, 10 + j * 4, '#fff');
        }
        c.globalAlpha = 1;
      }
      for (const [a, b, y] of [
        [34, m, 34],
        [m, w - 34, 34],
        [0, m * 0.6, 12],
        [w - m * 0.6, w, 12]
      ]) {
        c.strokeStyle = '#1a120a';
        c.lineWidth = 1.2;
        c.beginPath();
        for (let i = 0; i <= 20; i++) {
          const t = i / 20,
            x = a + (b - a) * t,
            yy = y - 12 + Math.sin(t * 3.14159) * 26;
          i ? c.lineTo(x, yy) : c.moveTo(x, yy);
        }
        c.stroke();
        for (let i = 1; i < 10; i++) {
          const t = i / 10,
            x = a + (b - a) * t,
            yy = y - 9 + Math.sin(t * 3.14159) * 26,
            q = ['#ffd98a', '#ff9d7a', '#a8e6ff', '#d8ffa0'][i % 4];
          dot(x, yy + 2, 3, '#fffbe8');
          glow(x, yy + 2, 22, q, 0.75);
        }
      }
      bokeh(26, ['#e8ff9a', '#fff3a0'], 70, 165, 0.6, 1.6, 0.8);
    } else if (kind === 'train') {
      // Speisewagen bei Nacht
      box(0, 0, w, 360, lin(0, 0, 0, 170, '#6a2f18', '#3d180b'));
      const n = Math.max(5, Math.round(w / 150)),
        a = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * a + 15,
          q = a - 30;
        round(x - 5, 23, q + 10, 100, 9, lin(x, 0, x + q, 0, '#8a5d1c', '#ffe3a0', '#9a6a22', '#ffe3a0', '#8a5d1c'));
        c.save();
        c.beginPath();
        c.roundRect ? c.roundRect(x, 28, q, 90, 6) : c.rect(x, 28, q, 90);
        c.clip();
        box(x, 28, q, 90, lin(0, 28, 0, 118, '#071230', '#1c3a6e', '#4a6a94'));
        for (let j = 0; j < 22; j++) dot(x + rnd() * q, 30 + rnd() * 40, 0.4 + rnd() * 0.5, '#fff');
        if (i === Math.floor(n / 2) + 1) {
          dot(x + q * 0.5, 48, 9, '#fff6da');
          glow(x + q * 0.5, 48, 44, '#dfe8ff', 0.6);
        }
        poly('#2c4468', [x, 96], [x + q * 0.25, 62], [x + q * 0.45, 86], [x + q * 0.72, 56], [x + q, 92], [x + q, 120], [x, 120]);
        poly('#f4f9ff', [x + q * 0.25, 62], [x + q * 0.2, 69], [x + q * 0.25, 67], [x + q * 0.3, 69]);
        poly('#f4f9ff', [x + q * 0.72, 56], [x + q * 0.65, 64], [x + q * 0.72, 61], [x + q * 0.78, 64]);
        for (let j = 0; j < 12; j++) {
          const t = x + (j * q) / 11,
            b = 13 + rnd() * 14;
          poly('#0a1728', [t, 112 - b], [t - 7, 120], [t + 7, 120]);
        }
        for (let j = 0; j < 5; j++) {
          const t = x + rnd() * q,
            y = 100 + rnd() * 12;
          c.globalAlpha = 0.7;
          box(t, y, 9 + rnd() * 16, 1.3, '#ffd98a');
          c.globalAlpha = 1;
        }
        poly('#ffffff14', [x + q * 0.12, 28], [x + q * 0.34, 28], [x + q * 0.12, 118], [x - q * 0.1, 118]);
        c.restore();
        for (const t of [x - 3, x + q - 12])
          for (let j = 0; j < 3; j++) box(t + j * 5, 26, 5.3, 78, lin(t + j * 5, 0, t + j * 5 + 5, 0, '#3f0a12', '#a82438', '#3f0a12'));
        box(x - 8, 20, q + 16, 5, lin(0, 20, 0, 25, '#ffe9b0', '#8a5d1c'));
      }
      box(0, 0, w, 15, lin(0, 0, 0, 15, '#2a0f06', '#8a4a26'));
      box(0, 14, w, 2.5, '#e9bd62');
      box(0, 126, w, 3, '#e9bd62');
      for (let i = 0; i < w / 54; i++) {
        round(i * 54 + 4, 133, 46, 28, 3, lin(0, 133, 0, 161, '#7d3a1e', '#3a1609'));
        c.strokeStyle = '#d8a24a88';
        c.lineWidth = 1;
        c.strokeRect(i * 54 + 8, 137, 38, 20);
      }
      carpet(163, '#6d1428', '#1c040a', '#d8a24a');
      for (let i = 0; i <= n; i++) {
        const x = i * a;
        box(x - 1.5, 62, 3, 10, '#c9962f');
        poly('#ffedc4', [x - 6, 46], [x + 6, 46], [x + 10, 63], [x - 10, 63]);
        glow(x, 56, 62, '#ffc06a', 0.75);
      }
      for (const x of [30, w - 30]) {
        round(x - 46, 118, 92, 96, 16, lin(x - 46, 0, x + 46, 0, '#3d0710', '#a3202f', '#5c0d18'));
        for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) dot(x - 30 + i * 20 + (j % 2) * 10, 136 + j * 19, 1.8, '#e9bd62');
        box(x - 46, 116, 92, 4, lin(0, 116, 0, 120, '#ffe3a0', '#8a5d1c'));
      }
    } else if (kind === 'beach') {
      // Strandbar im Sonnenuntergang
      box(0, 0, w, 360, lin(0, 0, 0, 122, '#3b2a78', '#b8477c', '#ff8a5c', '#ffd27a'));
      const sx = m + w * 0.17;
      dot(sx, 104, 23, '#fff1b8');
      glow(sx, 104, 190, '#ff9a4a', 0.8);
      glow(sx, 104, 60, '#fff0b0', 0.7);
      for (let i = 0; i < 9; i++) {
        c.globalAlpha = 0.3;
        c.fillStyle = i % 2 ? '#ffb07a' : '#8c3a78';
        c.beginPath();
        c.ellipse(rnd() * w, 20 + rnd() * 60, 50 + rnd() * 70, 3 + rnd() * 4, 0, 0, 6.3);
        c.fill();
      }
      c.globalAlpha = 1;
      box(0, 112, w, 44, lin(0, 112, 0, 156, '#e8825c', '#2f6f9a', '#1f8a96'));
      for (let i = 0; i < 70; i++) {
        const y = 114 + rnd() * 38;
        c.globalAlpha = 0.55;
        box(sx + (rnd() - 0.5) * (30 + (y - 112) * 5), y, 5 + rnd() * 20, 1.1, '#fff0b8');
      }
      c.globalAlpha = 1;
      for (let i = 0; i < 60; i++) {
        c.globalAlpha = 0.25;
        box(rnd() * w, 116 + rnd() * 36, 8 + rnd() * 24, 1, '#fff');
      }
      c.globalAlpha = 1;
      {
        const x = m - w * 0.2,
          y = 116;
        poly('#3a1f2c', [x - 18, y], [x + 18, y], [x + 12, y + 7], [x - 12, y + 7]);
        poly('#fff4e0', [x, y - 34], [x, y - 2], [x + 17, y - 2]);
        poly('#ffd9c0', [x - 2, y - 28], [x - 2, y - 2], [x - 14, y - 2]);
      }
      box(0, 152, w, 208, lin(0, 152, 0, 360, '#f2c98a', '#8a5a34', '#2c180c'));
      c.fillStyle = '#fff8';
      c.beginPath();
      c.moveTo(0, 152);
      for (let i = 0; i <= 40; i++) c.lineTo((w * i) / 40, 154 + Math.sin(i * 0.9) * 2);
      c.lineTo(w, 150);
      c.lineTo(0, 150);
      c.fill();
      for (let i = 0; i < 260; i++) {
        c.globalAlpha = 0.35;
        dot(rnd() * w, 160 + rnd() * 195, 0.5 + rnd(), rnd() < 0.5 ? '#fff1cc' : '#5c3717');
      }
      c.globalAlpha = 1;
      const palm = (x, y, s, d) => {
        c.strokeStyle = '#2a1410';
        c.lineCap = 'round';
        for (let i = 0; i < 14; i++) {
          const t = i / 14,
            u = (i + 1) / 14;
          c.lineWidth = (10 - 5 * t) * s;
          c.beginPath();
          c.moveTo(x + d * 42 * t * t * s, y - 165 * t * s);
          c.lineTo(x + d * 42 * u * u * s, y - 165 * u * s);
          c.stroke();
        }
        const tx = x + d * 42 * s,
          ty = y - 165 * s;
        for (let i = 0; i < 9; i++) {
          const g = -3.5 + i * 0.49,
            ex = tx + Math.cos(g) * 74 * s,
            ey = ty + Math.sin(g) * 34 * s + 28 * s;
          c.fillStyle = i % 2 ? '#14302a' : '#1d4433';
          c.beginPath();
          c.moveTo(tx, ty);
          c.quadraticCurveTo((tx + ex) / 2, ty + Math.sin(g) * 46 * s - 20 * s, ex, ey);
          c.quadraticCurveTo((tx + ex) / 2, ty + Math.sin(g) * 34 * s - 2 * s, tx, ty);
          c.fill();
        }
        dot(tx - 4 * s, ty + 5 * s, 4.5 * s, '#4a2814');
        dot(tx + 5 * s, ty + 6 * s, 4.5 * s, '#5c3319');
        c.lineCap = 'butt';
      };
      palm(26, 205, 1.05, 1);
      palm(w - 30, 205, 1.15, -1);
      palm(m - w * 0.36, 168, 0.62, -1);
      {
        const x = m + w * 0.31;
        box(x - 46, 112, 92, 46, lin(0, 112, 0, 158, '#9a6230', '#4a2810'));
        for (let i = 0; i < 12; i++) box(x - 46 + i * 7.7, 116, 1, 42, '#2a1406');
        box(x - 50, 108, 100, 5, '#d8a45c');
        for (const q of [-44, 41]) box(x + q, 62, 4, 48, '#5c3517');
        poly(lin(0, 34, 0, 72, '#e8c06a', '#9a6a28'), [x, 32], [x + 62, 70], [x - 62, 70]);
        for (let i = -14; i <= 14; i++) poly('#b88436', [x + i * 4.3, 68], [x + i * 4.3 + 4, 68], [x + i * 4.3 + 2, 78]);
        for (let i = 0; i < 7; i++) {
          const t = x - 34 + i * 11,
            q = ['#2fd0c0', '#ff6f91', '#ffd23f', '#8dff6a'][i % 4];
          round(t, 94, 6, 14, 2, q);
          glow(t + 3, 78, 12, '#ffd98a', 0.8);
        }
        person(x + 4, 106, 1.1, '#2a1410');
      }
      for (const x of [m - w * 0.27, m + w * 0.12]) {
        box(x - 1.5, 112, 3, 62, '#4a2810');
        poly('#ffb13d', [x - 5, 112], [x, 92], [x + 5, 112]);
        poly('#fff1b0', [x - 2.5, 112], [x, 102], [x + 2.5, 112]);
        glow(x, 104, 52, '#ff8a2a', 0.9);
      }
    } else if (kind === 'space') {
      // Raumstation über der Erde
      box(0, 0, w, 360, lin(0, 0, 0, 180, '#02030d', '#0b1030', '#1b1450'));
      for (let i = 0; i < 6; i++) glow(rnd() * w, 20 + rnd() * 90, 70 + rnd() * 80, ['#5b2bd6', '#1f6fe0', '#c23a9a'][i % 3], 0.28);
      for (let i = 0; i < 260; i++) dot(rnd() * w, rnd() * 165, 0.3 + Math.pow(rnd(), 4) * 1.5, ['#fff', '#cfe4ff', '#ffe9c4'][i % 3]);
      {
        const ex = m - w * 0.16,
          ey = 250,
          r = 190;
        c.save();
        c.beginPath();
        c.arc(ex, ey, r, 0, 6.3);
        c.fillStyle = rad(ex - 40, ey - 120, 260, '#6fc4ff', '#1f6fd0', '#071a4a');
        c.fill();
        c.clip();
        for (let i = 0; i < 12; i++) {
          c.globalAlpha = 0.75;
          c.fillStyle = ['#3f9a5a', '#6fae58', '#b89a5c'][i % 3];
          c.beginPath();
          c.ellipse(ex - 140 + rnd() * 280, ey - 175 + rnd() * 90, 14 + rnd() * 34, 5 + rnd() * 10, rnd() * 2 - 1, 0, 6.3);
          c.fill();
        }
        for (let i = 0; i < 26; i++) {
          c.globalAlpha = 0.35;
          c.fillStyle = '#fff';
          c.beginPath();
          c.ellipse(ex - 170 + rnd() * 340, ey - 185 + rnd() * 100, 14 + rnd() * 40, 1.5 + rnd() * 4, -0.15, 0, 6.3);
          c.fill();
        }
        c.globalAlpha = 1;
        c.fillStyle = lin(ex - r, 0, ex + r, 0, '#0000', '#0000', '#000c');
        c.fillRect(ex - r, ey - r, 2 * r, 2 * r);
        c.restore();
        c.save();
        c.shadowColor = '#7fd0ff';
        c.shadowBlur = 16 * k;
        c.strokeStyle = '#a8e2ff';
        c.lineWidth = 1.6;
        c.beginPath();
        c.arc(ex, ey, r, 3.5, 5.9);
        c.stroke();
        c.stroke();
        c.restore();
      }
      {
        const x = m + w * 0.24,
          y = 52;
        dot(x, y, 20, '#d9a06a');
        c.fillStyle = lin(x - 20, 0, x + 20, 0, '#ffe0b0', '#b8703a', '#3a1c10');
        c.beginPath();
        c.arc(x, y, 20, 0, 6.3);
        c.fill();
        c.strokeStyle = '#ffe9c8cc';
        c.lineWidth = 3;
        c.beginPath();
        c.ellipse(x, y, 37, 8, -0.3, -0.35, 3.5);
        c.stroke();
      }
      for (let i = 0; i <= 6; i++) {
        const x = (w * i) / 6;
        poly(lin(x - 9, 0, x + 9, 0, '#1a2133', '#c2cfe2', '#4a5670', '#141a28'), [x - 5, 0], [x + 5, 0], [x + 9, 172], [x - 9, 172]);
        box(x - 1, 20, 2, 120, '#4fe3ff');
        glow(x, 80, 46, '#4fe3ff', 0.3);
      }
      box(0, 0, w, 12, lin(0, 0, 0, 12, '#c2cfe2', '#3a455e'));
      box(0, 12, w, 2, '#4fe3ff');
      glow(m, 12, 200, '#4fe3ff', 0.25);
      box(0, 152, w, 22, lin(0, 152, 0, 174, '#aebcd2', '#3a455e', '#161c2b'));
      for (let i = 0; i < w / 18; i++) {
        const q = ['#4fe3ff', '#ff5fa2', '#8dff6a', '#ffd23f'][Math.floor(rnd() * 4)];
        round(i * 18 + 4, 158, 10, 5, 1.5, q);
        glow(i * 18 + 9, 160, 13, q, 0.6);
      }
      box(0, 174, w, 186, lin(0, 174, 0, 360, '#2b3650', '#080b14'));
      c.strokeStyle = '#4fe3ff55';
      c.lineWidth = 1.2;
      for (let i = -14; i <= 14; i++) {
        c.beginPath();
        c.moveTo(m + i * 34, 174);
        c.lineTo(m + i * 130, 360);
        c.stroke();
      }
      for (let i = 0, t = 180; t < 360; i++, t += 9 + i * 7) {
        c.beginPath();
        c.moveTo(0, t);
        c.lineTo(w, t);
        c.stroke();
      }
    } else if (kind === 'library') {
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#0c2733', '#14485a'));
      planks(158, '#5a3518', '#1a0c04', '#0b0401');
      for (let b = 0; b < Math.ceil(w / 118); b++) {
        const x = b * 118 + 2;
        box(x, 6, 114, 152, '#3a2110');
        for (let r = 0; r < 4; r++) {
          const y = 12 + r * 37;
          box(x + 5, y, 104, 33, '#150a04');
          for (let q = x + 6; q < x + 104;) {
            const a = 4 + rnd() * 5,
              t = 20 + rnd() * 11;
            box(
              q,
              y + 33 - t,
              a,
              t,
              lin(q, 0, q + a, 0, '#0006', ['#8c2f2f', '#2f6a8c', '#b08a3a', '#3b7a4f', '#6a4a8c', '#c9b48a'][Math.floor(rnd() * 6)], '#0006')
            );
            box(q, y + 36 - t, a, 1.2, '#ffe9a855');
            q += a + 0.6;
          }
        }
      }
      lamp(m - w * 0.28, 0, 22, '#ffd08a');
      lamp(m + w * 0.28, 0, 22, '#ffd08a');
      glow(m, 70, 260, '#4ab8d8', 0.2);
    } else if (kind === 'boutique') {
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#2b1a22', '#6b3a46'));
      box(0, 160, w, 200, lin(0, 160, 0, 360, '#8a6a62', '#1d1114'));
      c.strokeStyle = '#ffffff1a';
      for (let i = -12; i <= 12; i++) {
        c.beginPath();
        c.moveTo(m + i * 40, 160);
        c.lineTo(m + i * 150, 360);
        c.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const a = w / 6,
          x = i * a + 8;
        round(x, 14, a - 16, 138, 8, lin(0, 14, 0, 152, '#3d2029', '#1c0d12'));
        c.strokeStyle = '#e8c27a';
        c.lineWidth = 1.5;
        c.strokeRect(x + 4, 18, a - 24, 130);
        glow(x + a / 2 - 8, 24, 60, '#ffe2ad', 0.7);
        const q = ['#1f3fae', '#d9a93a', '#f1ede2', '#6d1023', '#1b1d22', '#3aa6a0'][i],
          cx = x + a / 2 - 8;
        if (i % 2) {
          dot(cx, 58, 9, '#d9b59a');
          c.fillStyle = q;
          c.beginPath();
          c.moveTo(cx - 20, 76);
          c.quadraticCurveTo(cx, 62, cx + 20, 76);
          c.lineTo(cx + 16, 132);
          c.lineTo(cx - 16, 132);
          c.fill();
          box(cx - 1.5, 132, 3, 16, '#e8c27a');
        } else
          for (let r = 0; r < 3; r++) {
            box(x + 10, 62 + r * 34, a - 36, 3, '#e8c27a');
            for (let j = 0; j < 3; j++) {
              c.fillStyle = ['#d7263d', '#f2c14e', '#e8eef2', '#2f6a8c'][(j + r + i) % 4];
              c.beginPath();
              c.ellipse(x + 26 + (j * (a - 60)) / 2, 60 + r * 34, 12, 10, 0, 3.14, 6.29);
              c.fill();
            }
          }
      }
    } else if (EXTRA[kind]) EXTRA[kind]({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd });
    else {
      // trophy
      box(0, 0, w, 360, lin(0, 0, 0, 200, '#1d0f2b', '#4a2a1a'));
      carpet(156, '#5c1420', '#16040a', '#c9962f');
      for (let i = 0; i < 7; i++) {
        const a = w / 7,
          x = i * a + 6,
          cx = x + a / 2 - 6;
        round(x, 10, a - 12, 140, 6, lin(0, 10, 0, 150, '#2c1a12', '#120906'));
        glow(cx, 20, 62, '#ffd98a', 0.75);
        for (let r = 0; r < 2; r++) {
          const y = 76 + r * 62,
            s = 1 + ((i + r) % 3) * 0.2;
          box(x + 5, y, a - 22, 3, '#c9962f');
          const g = lin(cx - 14, 0, cx + 14, 0, '#8a5d10', '#fff0b8', '#d79a1e', '#7a4d08');
          c.strokeStyle = '#d79a1e';
          c.lineWidth = 2.4 * s;
          c.beginPath();
          c.arc(cx - 10 * s, y - 25 * s, 6 * s, 0, 6.3);
          c.arc(cx + 10 * s, y - 25 * s, 6 * s, 0, 6.3);
          c.stroke();
          c.fillStyle = g;
          c.beginPath();
          c.moveTo(cx - 12 * s, y - 34 * s);
          c.lineTo(cx + 12 * s, y - 34 * s);
          c.quadraticCurveTo(cx + 11 * s, y - 14 * s, cx, y - 12 * s);
          c.quadraticCurveTo(cx - 11 * s, y - 14 * s, cx - 12 * s, y - 34 * s);
          c.fill();
          box(cx - 2 * s, y - 13 * s, 4 * s, 8 * s, g);
          box(cx - 8 * s, y - 6 * s, 16 * s, 6 * s, '#2a1608');
        }
      }
    }
    // Tiefe: Ränder dunkler, oben leichter Dunst
    c.fillStyle = rad(m, 150, w * 0.62, '#0000', '#0000', '#000b');
    c.fillRect(0, 0, w, 360);
    c.fillStyle = lin(0, 200, 0, 360, '#0000', '#000a');
    c.fillRect(0, 200, w, 160);
  }

  /* ---------- Tisch in Perspektive ---------- */
  const HY = -1.1,
    YF = 0.9,
    YB = 0.205,
    K = (YF - HY) / (YB - HY) - 1;
  const proj = (X, z) => {
    const s = 1 / (1 + K * z);
    return [0.5 + X * s, HY + (YF - HY) * s];
  };
  const noise = (() => {
    let p = null;
    return c => {
      if (p) return c.createPattern(p, 'repeat');
      p = document.createElement('canvas');
      p.width = p.height = 128;
      const x = p.getContext('2d'),
        d = x.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) {
        const v = Math.random() * 255;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 26;
      }
      x.putImageData(d, 0, 0);
      return c.createPattern(p, 'repeat');
    };
  })();
  /* Geheime Tischdesigns: eigener Rand, eigene Farben und ein gezeichnetes Muster auf dem Filz.
     draw(c, P, A, w, h): P(X, z) rechnet einen Punkt der Tischplatte (X -A..A, z 0 hinten..1 vorn) in Bildpunkte um */
  const DESIGNS = {
    stars: {
      felt: ['#24459a', '#0f1f56', '#050a24'],
      rail: ['#2b3358', '#141a38', '#070a1c'],
      side: ['#c9a24a', '#3d2c0a'],
      trim: '#ffe3a0',
      studs: '#fff3cf',
      light: '#9fc4ff'
    },
    deco: {
      felt: ['#17614f', '#0a3a30', '#031511'],
      rail: ['#2a2a2e', '#121214', '#040405'],
      side: ['#d9b04e', '#4a340a'],
      trim: '#f3cd6b',
      light: '#ffe6a6'
    },
    dragon: {
      felt: ['#1f6b3a', '#0c3a20', '#03140a'],
      rail: ['#3c6b3a', '#17351b', '#061009'],
      side: ['#2b4d22', '#081206'],
      trim: '#ffcf5a',
      studs: '#ffe07a',
      led: '#7dff6b',
      light: '#d8ff9a'
    },
    obsidian: {
      felt: ['#2c2730', '#141118', '#050406'],
      rail: ['#3a343f', '#18151c', '#060508'],
      side: ['#2a1a16', '#090405'],
      trim: '#ff8a3c',
      led: '#ff5a1f',
      light: '#ffb27a'
    }
  };
  const DRAW = {
    stars(c, P, A, w, h) {
      let s = 11;
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
        ring = (rx, rz, lw, col, dash) => {
          c.beginPath();
          for (let i = 0; i <= 120; i++) {
            const t = (i / 120) * 6.28319,
              [x, y] = P(Math.cos(t) * rx * A, 0.5 + Math.sin(t) * rz);
            i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
          }
          c.setLineDash(dash || []);
          c.lineWidth = lw * h;
          c.strokeStyle = col;
          c.stroke();
          c.setLineDash([]);
        };
      for (let i = 0; i < 260; i++) {
        const [x, y] = P((r() * 2 - 1) * A * 0.93, r());
        c.globalAlpha = 0.25 + r() * 0.6;
        c.fillStyle = r() > 0.8 ? '#ffe9b0' : '#dfeaff';
        c.beginPath();
        c.arc(x * w, y * h, h * (0.0009 + r() * 0.0022), 0, 6.3);
        c.fill();
      }
      c.globalAlpha = 1;
      [
        [0.88, 0.43],
        [0.7, 0.34],
        [0.5, 0.24],
        [0.3, 0.14]
      ].forEach(([a, b], i) => ring(a, b, 0.0022, '#ffe3a066', i % 2 ? [h * 0.012, h * 0.01] : null));
      ring(0.79, 0.385, 0.001, '#ffe3a040');
      for (let i = 0; i < 72; i++) {
        const t = (i / 72) * 6.28319,
          k = i % 6 ? 0.02 : 0.05,
          [x, y] = P(Math.cos(t) * 0.88 * A, 0.5 + Math.sin(t) * 0.43),
          [u, v] = P(Math.cos(t) * (0.88 - k) * A, 0.5 + Math.sin(t) * (0.43 - k * 0.5));
        c.beginPath();
        c.moveTo(x * w, y * h);
        c.lineTo(u * w, v * h);
        c.lineWidth = h * 0.0018;
        c.strokeStyle = '#ffe3a088';
        c.stroke();
      }
      // Sternbilder
      [
        [
          [-0.74, 0.3],
          [-0.66, 0.2],
          [-0.56, 0.24],
          [-0.5, 0.12],
          [-0.4, 0.16]
        ],
        [
          [0.4, 0.14],
          [0.5, 0.22],
          [0.62, 0.16],
          [0.7, 0.28],
          [0.6, 0.34],
          [0.5, 0.22]
        ],
        [
          [-0.7, 0.72],
          [-0.6, 0.64],
          [-0.52, 0.74],
          [-0.42, 0.68],
          [-0.44, 0.8]
        ],
        [
          [0.44, 0.82],
          [0.52, 0.7],
          [0.64, 0.76],
          [0.74, 0.66]
        ],
        [
          [-0.12, 0.1],
          [0, 0.17],
          [0.12, 0.1],
          [0.04, 0.04]
        ]
      ].forEach(g => {
        c.beginPath();
        g.forEach(([X, z], i) => {
          const [x, y] = P(X * A, z);
          i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
        });
        c.lineWidth = h * 0.0016;
        c.strokeStyle = '#a9c8ffaa';
        c.stroke();
        g.forEach(([X, z]) => {
          const [x, y] = P(X * A, z),
            q = h * 0.008;
          c.save();
          c.shadowColor = '#cfe2ff';
          c.shadowBlur = h * 0.02;
          c.fillStyle = '#fff';
          c.beginPath();
          for (let i = 0; i < 8; i++) {
            const a = i * 0.7854,
              l = i % 2 ? q * 0.3 : q;
            c.lineTo(x * w + Math.cos(a) * l, y * h + Math.sin(a) * l * 0.75);
          }
          c.closePath();
          c.fill();
          c.restore();
        });
      });
      // Planeten auf den Bahnen
      [
        [0.88, 0.43, 0.35, 0.013, '#e8b45c'],
        [0.88, 0.43, 2.75, 0.01, '#c9d6e8'],
        [0.7, 0.34, 5.7, 0.012, '#d9694a'],
        [0.7, 0.34, 3.65, 0.009, '#7fd0c4'],
        [0.5, 0.24, 1.2, 0.008, '#b79cf0']
      ].forEach(([a, b, t, q, col]) => {
        const [x, y] = P(Math.cos(t) * a * A, 0.5 + Math.sin(t) * b),
          g = c.createRadialGradient(x * w - q * h * 0.4, y * h - q * h * 0.4, 0, x * w, y * h, q * h);
        g.addColorStop(0, '#fff');
        g.addColorStop(0.35, col);
        g.addColorStop(1, '#060a20');
        c.fillStyle = g;
        c.beginPath();
        c.arc(x * w, y * h, q * h, 0, 6.3);
        c.fill();
      });
    },
    deco(c, P, A, w, h) {
      // Strahlen aus der Mitte
      for (let i = 0; i < 48; i++) {
        const t = (i / 48) * 6.28319,
          d = (6.28319 / 48) * 0.5,
          q = (a, k) => {
            const [x, y] = P(Math.cos(a) * k * A, 0.5 + Math.sin(a) * k * 0.5);
            return [x * w, y * h];
          };
        c.beginPath();
        c.moveTo(...q(t, 0.34));
        c.lineTo(...q(t, 1.3));
        c.lineTo(...q(t + d, 1.3));
        c.lineTo(...q(t + d, 0.34));
        c.closePath();
        c.fillStyle = '#00000030';
        c.fill();
      }
      // Fächer in Reihen
      const fan = (X, z, rx, rz, al) => {
        c.globalAlpha = al;
        for (const k of [1, 0.78, 0.56, 0.34]) {
          c.beginPath();
          for (let i = 0; i <= 24; i++) {
            const t = Math.PI + (i / 24) * Math.PI,
              [x, y] = P(X + Math.cos(t) * rx * k, z + Math.sin(t) * rz * k);
            i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
          }
          c.lineWidth = h * (k === 1 ? 0.0036 : 0.0018);
          c.strokeStyle = '#f3cd6b';
          c.stroke();
        }
        for (let i = 1; i < 6; i++) {
          const t = Math.PI + (i / 6) * Math.PI,
            [x, y] = P(X + Math.cos(t) * rx * 0.34, z + Math.sin(t) * rz * 0.34),
            [u, v] = P(X + Math.cos(t) * rx, z + Math.sin(t) * rz);
          c.beginPath();
          c.moveTo(x * w, y * h);
          c.lineTo(u * w, v * h);
          c.lineWidth = h * 0.0015;
          c.stroke();
        }
      };
      const n = 16,
        rx = (A * 2) / n / 2;
      for (let row = 0; row < 9; row++)
        for (let i = -1; i <= n; i++) {
          const X = -A + (i + (row % 2 ? 1 : 0.5)) * rx * 2,
            z = 0.12 + row * 0.115,
            far = Math.hypot(X / A, (z - 0.5) * 1.7);
          if (far > 0.5) fan(X, z, rx, 0.115, Math.min(0.62, (far - 0.5) * 1.5));
        }
      c.globalAlpha = 1;
      // Medaillon
      [
        [0.47, 0.0046],
        [0.445, 0.0016],
        [0.42, 0.0028]
      ].forEach(([k, lw]) => {
        c.beginPath();
        for (let i = 0; i <= 8 * 12; i++) {
          const t = (i / 96) * 6.28319,
            q = k * (1 + 0.035 * Math.cos(t * 8)),
            [x, y] = P(Math.cos(t) * q * A, 0.5 + Math.sin(t) * q * 0.56);
          i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
        }
        c.lineWidth = lw * h;
        c.strokeStyle = '#f3cd6bcc';
        c.stroke();
      });
    },
    dragon(c, P, A, w, h) {
      // Schuppen, zur Mitte hin ausgeblendet
      const n = 34,
        rx = (A * 2) / n / 2;
      for (let row = 0; row < 19; row++)
        for (let i = -1; i <= n; i++) {
          const X = -A + (i + (row % 2 ? 1 : 0.5)) * rx * 2,
            z = -0.02 + row * 0.058,
            far = Math.hypot(X / A, (z - 0.5) * 1.8),
            al = Math.min(1, Math.max(0, (far - 0.42) * 2));
          if (!al) continue;
          const [x0, y0] = P(X - rx, z),
            [x1] = P(X + rx, z),
            [xm, ym] = P(X, z + 0.085),
            g = c.createLinearGradient(0, y0 * h, 0, ym * h),
            v = (i * 7 + row * 13 + 7) % 5;
          g.addColorStop(0, '#04140a');
          g.addColorStop(0.6, ['#1d6b38', '#23803f', '#185a30', '#2a8a45', '#1a6236'][v]);
          g.addColorStop(1, '#b8d85a');
          c.globalAlpha = al * 0.85;
          c.beginPath();
          c.moveTo(x0 * w, y0 * h);
          c.quadraticCurveTo(x0 * w, ym * h * 0.985 + y0 * h * 0.015, xm * w, ym * h);
          c.quadraticCurveTo(x1 * w, ym * h * 0.985 + y0 * h * 0.015, x1 * w, y0 * h);
          c.closePath();
          c.fillStyle = g;
          c.fill();
          c.lineWidth = h * 0.0012;
          c.strokeStyle = '#021007';
          c.stroke();
        }
      c.globalAlpha = 1;
      // Drachenauge
      const eye = k => {
        c.beginPath();
        for (let i = 0; i <= 80; i++) {
          const t = (i / 80) * 6.28319,
            X = Math.cos(t),
            Z = Math.sin(t) * Math.pow(Math.abs(Math.sin(t)), 0.55),
            [x, y] = P(X * k * A, 0.5 + Z * k * 0.72);
          i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
        }
        c.closePath();
      };
      const [mx, my] = P(0, 0.5);
      eye(0.56);
      c.fillStyle = '#031008';
      c.fill();
      c.lineWidth = h * 0.006;
      c.strokeStyle = '#ffcf5a';
      c.stroke();
      c.save();
      eye(0.53);
      c.clip();
      const g = c.createRadialGradient(mx * w, my * h, 0, mx * w, my * h, w * 0.24);
      g.addColorStop(0, '#ffe066');
      g.addColorStop(0.35, '#e08a12');
      g.addColorStop(0.75, '#7a2406');
      g.addColorStop(1, '#1a0602');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) {
        const t = (i / 90) * 6.28319,
          k = 0.3 + ((i * 37) % 11) / 40,
          [x, y] = P(Math.cos(t) * k * A, 0.5 + Math.sin(t) * k * 0.8);
        c.beginPath();
        c.moveTo(mx * w, my * h);
        c.lineTo(x * w, y * h);
        c.lineWidth = h * 0.0016;
        c.strokeStyle = i % 2 ? '#fff0a055' : '#4a1202aa';
        c.stroke();
      }
      c.beginPath();
      const [, y0] = P(0, 0.08),
        [, y1] = P(0, 0.92);
      c.moveTo(mx * w, y0 * h);
      c.quadraticCurveTo(mx * w + w * 0.042, my * h, mx * w, y1 * h);
      c.quadraticCurveTo(mx * w - w * 0.042, my * h, mx * w, y0 * h);
      c.shadowColor = '#fff09a';
      c.shadowBlur = h * 0.03;
      c.fillStyle = '#060201';
      c.fill();
      c.restore();
    },
    obsidian(c, P, A, w, h) {
      let s = 23;
      const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      // Glasflächen
      for (let i = 0; i < 90; i++) {
        const X = (r() * 2 - 1) * A,
          z = r(),
          q = 0.03 + r() * 0.09;
        c.beginPath();
        const n = 3 + Math.floor(r() * 3),
          o = r() * 6.3;
        for (let k = 0; k < n; k++) {
          const t = o + (k / n) * 6.28319,
            [x, y] = P(X + Math.cos(t) * q * 0.6, z + Math.sin(t) * q);
          c.lineTo(x * w, y * h);
        }
        c.closePath();
        c.fillStyle = r() > 0.5 ? `rgba(190,170,220,${0.03 + r() * 0.06})` : `rgba(0,0,0,${0.12 + r() * 0.2})`;
        c.fill();
      }
      // Risse mit Glut
      const crack = (X, z, a, n, lw, deep) => {
        const pts = [[X, z]];
        for (let i = 0; i < n; i++) {
          a += (r() - 0.5) * 1.1;
          X += Math.cos(a) * 0.034;
          z += Math.sin(a) * 0.062;
          pts.push([X, z]);
          if (deep && r() > 0.62) crack(X, z, a + (r() > 0.5 ? 1 : -1) * (0.6 + r() * 0.6), Math.floor(n * 0.45), lw * 0.55, deep - 1);
        }
        for (const [k, col, bl] of [
          [3.2, '#ff4a1430', 0.03],
          [1.5, '#ff6a1f', 0.02],
          [0.55, '#ffe2a0', 0]
        ]) {
          c.save();
          c.beginPath();
          pts.forEach(([X, z], i) => {
            const [x, y] = P(X, z);
            i ? c.lineTo(x * w, y * h) : c.moveTo(x * w, y * h);
          });
          c.lineJoin = c.lineCap = 'round';
          c.lineWidth = lw * k * h;
          c.strokeStyle = col;
          if (bl) {
            c.shadowColor = '#ff5a1f';
            c.shadowBlur = bl * h;
          }
          c.stroke();
          c.restore();
        }
      };
      for (let i = 0; i < 11; i++) {
        const t = (i / 11) * 6.28319 + 0.2;
        crack(Math.cos(t) * A * 0.97, 0.5 + Math.sin(t) * 0.5, t + Math.PI, 8 + Math.floor(r() * 6), 0.0032, 2);
      }
      const g = c.createRadialGradient(w / 2, h * 0.5, 0, w / 2, h * 0.5, w * 0.28);
      g.addColorStop(0, '#0d0a10');
      g.addColorStop(0.6, '#0d0a1099');
      g.addColorStop(1, '#0d0a1000');
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }
  };
  function table(canvas, kind, W, H, dpr, feltId, label, desk) {
    const w = (canvas.width = Math.round(W * dpr)),
      h = (canvas.height = Math.round(H * dpr)),
      c = canvas.getContext('2d'),
      own = DESIGNS[desk],
      st = own || STYLE[kind] || STYLE.casino,
      felt = own ? own.felt : FELTS[feltId] || st.felt;
    const asp = W / H,
      A = Math.min(0.5, (0.5 * 2.2) / asp + 0.02);
    const path = (ins, dy = 0) => {
      c.beginPath();
      for (let i = 0; i <= 160; i++) {
        const t = (i / 160) * 6.28319,
          a = Math.cos(t),
          b = Math.sin(t),
          X = Math.sign(a) * Math.pow(Math.abs(a), 0.72) * (A - ins),
          z = 0.5 + 0.5 * Math.sign(b) * Math.pow(Math.abs(b), 0.78) * (1 - ins * asp * 1.25),
          [x, y] = proj(X, z);
        i ? c.lineTo(x * w, y * h + dy) : c.moveTo(x * w, y * h + dy);
      }
      c.closePath();
    };
    const lin = (y0, y1, s) => {
      const g = c.createLinearGradient(0, y0 * h, 0, y1 * h);
      s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v));
      return g;
    };
    c.clearRect(0, 0, w, h);
    c.save();
    c.shadowColor = '#000';
    c.shadowBlur = h * 0.09;
    c.shadowOffsetY = h * 0.05;
    path(0, h * 0.05);
    c.fillStyle = '#000';
    c.fill();
    c.restore(); // Schatten am Boden
    const thick = h * 0.072;
    for (let d = thick; d >= 0; d -= Math.max(1, dpr * 0.8)) {
      const t = d / thick;
      path(0, d);
      c.fillStyle = t > 0.86 ? st.trim : mix(st.side[0], st.side[1], t);
      c.fill();
    } // Seitenwand
    if (st.led) {
      c.save();
      c.shadowColor = st.led;
      c.shadowBlur = h * 0.05;
      path(0, thick * 0.5);
      c.strokeStyle = st.led;
      c.lineWidth = h * 0.006;
      c.save();
      c.beginPath();
      c.rect(0, h * 0.45, w, h);
      c.clip();
      path(0, thick * 0.5);
      c.stroke();
      c.stroke();
      c.restore();
      c.restore();
    }
    path(0);
    c.fillStyle = lin(YB, YF, [st.rail[2], st.rail[1], st.rail[0]]);
    c.fill(); // Polster oder Holz
    c.save();
    path(0);
    c.clip();
    if (st.wood) {
      c.globalAlpha = 0.28;
      for (let i = 0; i < 60; i++) {
        path(i * 0.0016);
        c.strokeStyle = i % 3 ? '#2a1204' : '#ffdca8';
        c.lineWidth = (0.5 + ((i * 7) % 5) * 0.25) * dpr;
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    c.fillStyle = noise(c);
    c.globalAlpha = st.wood ? 0.5 : 0.9;
    c.fillRect(0, 0, w, h);
    c.globalAlpha = 1;
    c.filter = `blur(${h * 0.008}px)`;
    path(0.02);
    c.strokeStyle = '#ffffff66';
    c.lineWidth = h * 0.011;
    c.stroke();
    path(0.001);
    c.strokeStyle = '#000a';
    c.lineWidth = h * 0.014;
    c.stroke();
    c.filter = 'none';
    c.restore();
    path(0);
    c.strokeStyle = st.trim + 'aa';
    c.lineWidth = 1.3 * dpr;
    c.stroke();
    if (st.studs) {
      for (let i = 0; i < 84; i++) {
        const t = (i / 84) * 6.28319,
          a = Math.cos(t),
          b = Math.sin(t),
          X = Math.sign(a) * Math.pow(Math.abs(a), 0.72) * (A - 0.006),
          z = 0.5 + 0.5 * Math.sign(b) * Math.pow(Math.abs(b), 0.78) * (1 - 0.006 * asp * 1.25),
          [x, y] = proj(X, z),
          r = (h * 0.0055) / (1 + K * z);
        const g = c.createRadialGradient(x * w - r * 0.4, y * h - r * 0.4, 0, x * w, y * h, r * 1.3);
        g.addColorStop(0, '#fff');
        g.addColorStop(0.5, Array.isArray(st.studs) ? st.studs[i % st.studs.length] : st.studs);
        g.addColorStop(1, '#0008');
        c.fillStyle = g;
        c.beginPath();
        c.arc(x * w, y * h, r * 1.3, 0, 6.3);
        c.fill();
      }
    }
    const I = 0.047;
    path(I - 0.006);
    c.fillStyle = '#000c';
    c.fill();
    path(I - 0.004);
    c.strokeStyle = st.trim;
    c.lineWidth = 2 * dpr;
    c.stroke(); // Fuge und Zierleiste
    path(I);
    const g = c.createRadialGradient(w / 2, h * 0.46, 0, w / 2, h * 0.5, w * 0.44);
    g.addColorStop(0, felt[0]);
    g.addColorStop(0.55, felt[1]);
    g.addColorStop(1, felt[2]);
    c.fillStyle = g;
    c.fill(); // Filz
    if (own) {
      c.save();
      path(I);
      c.clip();
      DRAW[desk](c, proj, A, w, h);
      c.restore();
    }
    c.save();
    path(I);
    c.clip();
    c.fillStyle = noise(c);
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    const l = c.createRadialGradient(w / 2, h * 0.36, 0, w / 2, h * 0.42, w * 0.3);
    l.addColorStop(0, st.light + '44');
    l.addColorStop(1, st.light + '00');
    c.fillStyle = l;
    c.fillRect(0, 0, w, h);
    c.globalCompositeOperation = 'source-over';
    c.filter = `blur(${h * 0.018}px)`;
    path(I, -h * 0.004);
    c.strokeStyle = '#000c';
    c.lineWidth = h * 0.035;
    c.stroke();
    c.filter = 'none';
    c.restore();
    path(I + 0.042);
    c.strokeStyle = st.trim + '66';
    c.lineWidth = 1.6 * dpr;
    c.stroke();
    path(I + 0.047);
    c.strokeStyle = st.trim + '2e';
    c.lineWidth = 1 * dpr;
    c.stroke();
    if (label) {
      c.save();
      c.translate(w / 2, h * 0.618);
      c.scale(1, 0.72);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = `700 ${h * 0.068}px "Barlow Condensed","Roboto Condensed",sans-serif`;
      try {
        c.letterSpacing = h * 0.012 + 'px';
      } catch (e) {}
      c.fillStyle = '#0005';
      c.fillText(label.toUpperCase(), 0, 2 * dpr);
      c.fillStyle = st.trim + '66';
      c.fillText(label.toUpperCase(), 0, 0);
      c.restore();
    }
  }
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  function mix(a, b, t) {
    const x = hex(a),
      y = hex(b);
    return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join()})`;
  }
  const thumbs = {};
  function thumb(kind) {
    if (!thumbs[kind]) {
      const c = document.createElement('canvas');
      room(c, kind, 220, 99, 1);
      thumbs[kind] = `url(${c.toDataURL('image/jpeg', 0.8)})`;
    }
    return thumbs[kind];
  }
  // Je Schwierigkeitsgrad zwei Orte, die sich abwechseln
  const PLACES = [
    ['kitchen', 'garden'],
    ['pub', 'train'],
    ['hall', 'beach'],
    ['casino', 'penthouse'],
    ['final', 'space']
  ];
  const NAMES = {
    kitchen: 'Küchentisch',
    garden: 'Gartenabend',
    pub: 'Kneipe',
    train: 'Nachtzug',
    hall: 'Stadtturnier',
    beach: 'Strandbar',
    casino: 'Casino',
    penthouse: 'Penthouse',
    final: 'Weltfinale',
    space: 'Raumstation'
  };
  const place = (grade, n = 0) => PLACES[Math.max(0, Math.min(4, grade))][Math.abs(n) % 2];
  // Kleines Vorschaubild eines Tischs
  const minis = {};
  const mini = (kind, felt, desk) => {
    const k = [kind, felt, desk].join();
    if (minis[k]) return minis[k];
    const c = document.createElement('canvas');
    table(c, kind, 260, 118, 2, felt, '', desk);
    return (minis[k] = c.toDataURL());
  };
  root.Rooms = { DESIGNS, DRAW, EXTRA, mini, room, table, thumb, STYLE, PLACES, NAMES, place };
})(globalThis);
