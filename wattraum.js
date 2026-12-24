/* Die Orte zum Watten: Stüberl, Biergarten, Berghütte, Festzelt, dazu der Wirtshaustisch aus Holz. Ergänzt rooms.js und leben.js. Höhe immer 360 Einheiten. */
(function (root) {
  'use strict';
  const { EXTRA, NAMES } = root.Rooms,
    LIFE = root.Leben && root.Leben.LIFE,
    L = root.Leben && root.Leben.KIT,
    TAU = Math.PI * 2;
  Object.assign(NAMES, { wstube: 'Stüberl', wgarten: 'Biergarten', whuette: 'Berghütte', wwiesn: 'Festzelt' });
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
  const kranz = (n, w, h, y0) => {
    const l = [];
    for (let i = 0; i < n; i++)
      for (let k = 0; k < 9; k++) {
        const t = (k + 0.5) / 9;
        l.push([((i + t) * w) / n, y0 + Math.sin(t * Math.PI) * h, i * 9 + k]);
      }
    return l;
  };
  const masskrug = (c, x, y, s) => {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.strokeStyle = '#dfe8ec';
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(6.5, -7, 4.2, -1.5, 1.5);
    c.stroke();
    const g = c.createLinearGradient(-6, 0, 6, 0);
    g.addColorStop(0, '#c97a10');
    g.addColorStop(0.4, '#ffd05a');
    g.addColorStop(1, '#b8690c');
    c.fillStyle = g;
    c.beginPath();
    c.roundRect(-6, -14, 12, 14, 1.6);
    c.fill();
    c.fillStyle = '#fffaf0';
    for (const [a, b, r] of [
      [-4, -14, 2.8],
      [0, -15, 3.4],
      [4, -14, 2.8]
    ]) {
      c.beginPath();
      c.arc(a, b, r, 0, TAU);
      c.fill();
    }
    c.restore();
  };
  const rauten = (c, x, y, w, h, n) => {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = '#f4f8ff';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#2f7fc4';
    const b = w / n;
    for (let r = -1; r < (h / b) * 1.4 + 1; r++)
      for (let i = -1; i <= n; i++) {
        const X = x + (i + (r % 2 ? 0.5 : 0)) * b,
          Y = y + r * b * 0.75;
        c.beginPath();
        c.moveTo(X + b * 0.25, Y);
        c.lineTo(X + b * 0.75, Y);
        c.lineTo(X + b * 0.5, Y + b * 0.75);
        c.lineTo(X, Y + b * 0.75);
        c.closePath();
        if ((r + i) % 1 === 0) c.fill();
      }
    c.restore();
  };

  /* ---------- Stüberl: Zirbenholz, Kachelofen, Kuckucksuhr ---------- */
  EXTRA.wstube = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 230, lin(0, 0, 0, 200, '#6b3d1a', '#a8672e', '#8a4f20'));
    const b = 38;
    for (let x = -4, i = 0; x < w; x += b, i++) {
      box(x, 0, b - 1, 210, lin(x, 0, x + b, 0, '#b97a3c', '#c98a4a', '#a8652c'));
      for (let k = 0; k < 4; k++) {
        c.globalAlpha = 0.22;
        const a = x + 5 + rnd() * (b - 10);
        line(c, '#5a2f10', 0.8, [a, 0], [a + rnd() * 4 - 2, 105], [a, 210]);
        c.globalAlpha = 1;
      }
      if (rnd() < 0.8) {
        const y = 20 + rnd() * 120;
        oval(c, x + b / 2 + rnd() * 10 - 5, y, 2.8, 4, '#6b3a16');
      }
      line(c, '#4a2409', 1.6, [x + b - 0.8, 0], [x + b - 0.8, 210]);
    }
    box(0, 0, w, 13, lin(0, 0, 0, 13, '#3a1c08', '#6e3f1a'));
    box(0, 128, w, 5, lin(0, 128, 0, 133, '#e0a862', '#6b3a14'));
    box(0, 133, w, 90, '#5a2f1055');
    /* Boden */
    box(0, 206, w, 154, lin(0, 206, 0, 360, '#6b3f1e', '#3f2210'));
    c.strokeStyle = '#2a1306';
    c.lineWidth = 1;
    for (let i = -18; i <= 18; i++) {
      c.beginPath();
      c.moveTo(m + i * 26, 206);
      c.lineTo(m + i * 80, 360);
      c.stroke();
    }
    /* Kachelofen links */
    {
      const x = 14,
        B = 92,
        y = 46,
        F = 292;
      oval(c, x + B / 2, F + 2, 62, 10, '#0006');
      box(x - 6, F - 26, B + 12, 26, lin(0, F - 26, 0, F, '#8a5a34', '#4a2c14'));
      box(x, y, B, F - 26 - y, lin(x, 0, x + B, 0, '#1f5a40', '#3f8f66', '#1a4a35'));
      for (let r = 0; r < 8; r++)
        for (let i = 0; i < 4; i++) {
          const X = x + 3 + i * 22,
            Y = y + 4 + r * 27;
          round(X, Y, 20.5, 25, 2, lin(X, Y, X + 20, Y + 25, '#6fc796', '#2f7d58', '#1f5a40'));
          round(X + 3, Y + 3, 14.5, 19, 6, lin(X, Y, X + 20, Y + 25, '#2f7d58', '#5cb385'));
          dot(X + 7, Y + 8, 1.4, '#eafff2aa');
        }
      box(x - 5, y - 9, B + 10, 10, lin(0, y - 9, 0, y + 1, '#7ad0a2', '#1f5a40'));
      round(x + 28, F - 92, 36, 34, 3, '#1a0f08');
      round(x + 31, F - 89, 30, 28, 2, lin(0, F - 89, 0, F - 61, '#ff8a2a', '#ffd24d'));
      for (let i = 0; i < 4; i++) box(x + 34 + i * 7.5, F - 89, 2, 28, '#2a1408');
      glow(x + 46, F - 72, 90, '#ff8a2a', 0.7);
    }
    /* Fenster mit Karovorhang */
    const fenster = x => {
      round(x - 46, 22, 92, 92, 3, '#5a2f12');
      box(x - 40, 28, 80, 80, lin(0, 28, 0, 108, '#0b1840', '#33508f', '#8fa8d8'));
      poly('#dfeaff', [x - 40, 92], [x - 18, 66], [x - 6, 80], [x + 12, 56], [x + 40, 90], [x + 40, 108], [x - 40, 108]);
      poly('#9fb8e6', [x - 18, 66], [x - 6, 80], [x - 12, 108], [x - 30, 108]);
      dot(x + 22, 42, 5, '#fff6d8');
      glow(x + 22, 42, 26, '#fff0c8', 0.5);
      box(x - 1.8, 28, 3.6, 80, '#7a441e');
      box(x - 40, 64, 80, 3.6, '#7a441e');
      for (const d of [-1, 1]) {
        c.save();
        c.beginPath();
        c.moveTo(x + d * 46, 18);
        c.lineTo(x + d * 8, 18);
        c.quadraticCurveTo(x + d * 14, 64, x + d * 40, 84);
        c.lineTo(x + d * 46, 84);
        c.closePath();
        c.clip();
        box(x - 50, 14, 100, 80, '#fff7ee');
        c.globalAlpha = 0.75;
        for (let i = -7; i < 8; i++) {
          box(x + i * 7, 14, 3.5, 80, '#d0343f');
        }
        for (let i = 0; i < 12; i++) box(x - 50, 14 + i * 7, 100, 3.5, '#d0343f88');
        c.globalAlpha = 1;
        c.restore();
      }
      box(x - 50, 14, 100, 5, lin(0, 14, 0, 19, '#e0a862', '#6b3a14'));
      round(x - 48, 112, 96, 6, 2, '#c98a4a');
      for (let i = 0; i < 5; i++) {
        const X = x - 32 + i * 16;
        oval(c, X, 108, 7, 5, '#3f7d3a');
        dot(X - 3, 104, 3, '#e8303f');
        dot(X + 3, 105, 2.6, '#ff5d6b');
      }
    };
    fenster(w * 0.315);
    fenster(w * 0.69);
    /* Geweih und Teller in der Mitte bleiben hinter dem Kopf des Partners, darum hoch und breit */
    {
      const y = 40;
      for (const d of [-1, 1]) {
        const x = m + d * 60;
        oval(c, x, y + 12, 11, 13, '#5a2f12');
        oval(c, x, y + 12, 8, 10, '#8a5228');
        for (const e of [-1, 1]) {
          line(c, '#e9d3a4', 2.4, [x, y + 6], [x + e * 9, y - 4], [x + e * 13, y - 17]);
          line(c, '#e9d3a4', 1.8, [x + e * 8, y - 3], [x + e * 17, y - 5]);
          line(c, '#e9d3a4', 1.8, [x + e * 11, y - 10], [x + e * 5, y - 18]);
        }
      }
    }
    /* Kuckucksuhr */
    {
      const x = w * 0.855,
        y = 58;
      poly('#6b3a16', [x - 24, y], [x, y - 26], [x + 24, y], [x + 19, y], [x + 19, y + 28], [x - 19, y + 28], [x - 19, y]);
      poly('#8a5228', [x - 28, y + 3], [x, y - 31], [x + 28, y + 3], [x + 22, y + 4], [x, y - 22], [x - 22, y + 4]);
      round(x - 5, y - 13, 10, 11, 2, '#2a1408');
      dot(x, y - 6, 3, '#ffd24d');
      dot(x, y + 13, 10.5, '#f8ecd0');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * TAU;
        dot(x + Math.cos(a) * 8.5, y + 13 + Math.sin(a) * 8.5, 0.8, '#3a1c08');
      }
      const d = new Date(),
        h = (((d.getHours() % 12) + d.getMinutes() / 60) / 12) * TAU,
        q = (d.getMinutes() / 60) * TAU;
      line(c, '#2a1408', 1.7, [x, y + 13], [x + Math.sin(h) * 5, y + 13 - Math.cos(h) * 5]);
      line(c, '#2a1408', 1.1, [x, y + 13], [x + Math.sin(q) * 8, y + 13 - Math.cos(q) * 8]);
      for (const d2 of [-8, 8]) {
        line(c, '#caa04a', 0.8, [x + d2, y + 28], [x + d2, y + 62 + d2]);
        oval(c, x + d2, y + 66 + d2, 2.6, 6, '#5a3a1c');
      }
    }
    /* Regal mit Krügen rechts */
    {
      const x = w - 58;
      for (const y of [150, 196]) {
        box(x - 44, y, 104, 5, lin(0, y, 0, y + 5, '#d99a55', '#5a2f12'));
        for (let i = 0; i < 4; i++) {
          const X = x - 32 + i * 23;
          if ((i + y) % 3) masskrug(c, X, y, 1.25);
          else {
            oval(c, X, y - 13, 12, 12, '#dfe9f2');
            oval(c, X, y - 13, 8, 8, '#8fb3d8');
            dot(X, y - 13, 3, '#fff');
          }
        }
      }
    }
    /* Hängelampe */
    line(c, '#2a1408', 1.8, [m, 0], [m, 10]);
    poly(lin(m - 40, 0, m + 40, 0, '#4a1a10', '#c43a2a', '#4a1a10'), [m - 14, 8], [m + 14, 8], [m + 40, 27], [m - 40, 27]);
    oval(c, m, 27, 37, 5, '#fff0c0');
    glow(m, 32, 190, '#ffcf7a', 0.75);
    glow(m, 28, 60, '#fff3cf', 0.5);
  };

  /* ---------- Biergarten: Kastanien, Lichterketten, Schänke ---------- */
  EXTRA.wgarten = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 220, lin(0, 0, 0, 190, '#1b2a5e', '#5a4a8a', '#e08a5f', '#ffd39a'));
    glow(w * 0.68, 128, 150, '#ffb45f', 0.7);
    poly(
      '#4a4f86',
      [0, 150],
      [w * 0.12, 118],
      [w * 0.22, 134],
      [w * 0.36, 104],
      [w * 0.5, 132],
      [w * 0.64, 108],
      [w * 0.8, 136],
      [w * 0.92, 114],
      [w, 132],
      [w, 200],
      [0, 200]
    );
    /* Zwiebelturm */
    {
      const x = w * 0.335;
      box(x - 9, 92, 18, 70, '#efe2cb');
      box(x - 11, 90, 22, 4, '#b98a5a');
      c.fillStyle = '#3f7a68';
      c.beginPath();
      c.moveTo(x - 10, 90);
      c.bezierCurveTo(x - 17, 76, x - 5, 72, x - 2, 60);
      c.lineTo(x, 48);
      c.lineTo(x + 2, 60);
      c.bezierCurveTo(x + 5, 72, x + 17, 76, x + 10, 90);
      c.fill();
      dot(x, 102, 4.5, '#fff4d0');
      box(x - 60, 128, 54, 34, '#e9d6b4');
      poly('#a84a35', [x - 66, 130], [x - 33, 108], [x - 2, 130]);
    }
    /* Kies */
    box(0, 160, w, 200, lin(0, 160, 0, 360, '#9a7f63', '#c4a883', '#8a6f52'));
    for (let i = 0; i < 420; i++) {
      const y = 164 + Math.pow(rnd(), 1.3) * 190;
      c.globalAlpha = 0.35;
      oval(c, rnd() * w, y, 0.8 + (y - 160) / 90, 0.5 + (y - 160) / 160, rnd() < 0.5 ? '#5f4a34' : '#f0dcbc');
    }
    c.globalAlpha = 1;
    /* Gäste an Bierbänken */
    for (const [x, y, s] of [
      [w * 0.16, 168, 0.8],
      [w * 0.86, 168, 0.8],
      [w * 0.45, 158, 0.55],
      [w * 0.6, 158, 0.55]
    ]) {
      for (let i = 0; i < 6; i++) {
        const X = x + (i - 2.5) * 17 * s,
          k = ['#3a2a4a', '#4a2f3a', '#2f3a4a'][i % 3];
        dot(X, y - 27 * s, 5.5 * s, ['#e0ad85', '#c98f66', '#f0c4a0'][i % 3]);
        c.fillStyle = ['#5a2a20', '#2a1c14', '#c9a050'][(i * 2) % 3];
        c.beginPath();
        c.arc(X, y - 28.5 * s, 5.7 * s, 3.1, 6.3);
        c.fill();
        round(X - 7 * s, y - 21 * s, 14 * s, 16 * s, 5 * s, k);
      }
      box(x - 58 * s, y - 8 * s, 116 * s, 5 * s, lin(0, y - 8 * s, 0, y - 3 * s, '#f0b96a', '#a8662c'));
      for (let i = 0; i < 5; i++) masskrug(c, x + (i - 2) * 23 * s, y - 8 * s, 0.8 * s);
      line(c, '#3f7a4a', 3 * s, [x - 46 * s, y - 3 * s], [x - 50 * s, y + 18 * s]);
      line(c, '#3f7a4a', 3 * s, [x + 46 * s, y - 3 * s], [x + 50 * s, y + 18 * s]);
    }
    /* Schänke rechts */
    {
      const x = w - 104,
        y = 60;
      box(x, y + 26, 130, 150, lin(0, y, 0, y + 170, '#8a5228', '#4a2810'));
      box(x + 8, y + 40, 100, 46, lin(0, y + 40, 0, y + 86, '#ffd88a', '#c97a34'));
      glow(x + 58, y + 62, 90, '#ffb04a', 0.7);
      for (let i = 0; i < 4; i++) masskrug(c, x + 24 + i * 23, y + 85, 1.2);
      box(x - 4, y + 86, 138, 7, lin(0, y + 86, 0, y + 93, '#e0a862', '#7a441e'));
      for (let i = 0; i < 6; i++) line(c, '#2a140699', 1, [x + 12 + i * 22, y + 94], [x + 12 + i * 22, y + 176]);
      rauten(c, x - 6, y + 4, 142, 24, 7);
      round(x + 20, y - 14, 80, 18, 3, '#2a4a34');
      c.fillStyle = '#ffe9ad';
      c.font = '700 13px "Barlow Condensed",sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('SCHÄNKE', x + 60, y - 4.5);
    }
    /* Kastanien: Stämme und Kronen */
    for (const [x, s] of [
      [36, 1.15],
      [w * 0.205, 0.8],
      [w * 0.79, 0.8]
    ]) {
      poly(
        lin(x - 12 * s, 0, x + 12 * s, 0, '#4a3222', '#8a6444', '#3a2618'),
        [x - 9 * s, 0],
        [x + 9 * s, 0],
        [x + 11 * s, 170 + 60 * (s - 0.8)],
        [x - 11 * s, 170 + 60 * (s - 0.8)]
      );
    }
    for (let i = 0; i < 130; i++) {
      const x = rnd() * w,
        d = Math.abs(x - m) / m,
        y = -8 + rnd() * (14 + d * d * 46);
      oval(c, x, y, 13 + rnd() * 9, 7 + rnd() * 5, ['#1f4a2a', '#2f6a35', '#3f8040', '#17381f'][i % 4], rnd() * 3);
    }
    for (let i = 0; i < 16; i++) {
      const x = rnd() * w,
        d = Math.abs(x - m) / m;
      const y = 8 + d * d * 40 * rnd();
      poly('#fff3dc', [x - 2.5, y + 8], [x, y - 5], [x + 2.5, y + 8]);
    }
    for (const [x, y, i] of kranz(4, w, 16, 20)) {
      if (i % 9 === 0)
        line(c, '#1a1420', 1.1, ...Array.from({ length: 10 }, (_, k) => [x - w / 72 + (k * w) / 36, 20 + Math.sin((k / 9) * Math.PI) * 16]));
      oval(c, x, y + 4, 3, 3.8, '#ffe9a8');
      glow(x, y + 4, 17, '#ffcf6a', 0.75);
    }
  };

  /* ---------- Berghütte: Terrasse vor den Bergen ---------- */
  EXTRA.whuette = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 200, lin(0, 0, 0, 160, '#2f7fd0', '#8cc4ee', '#e4f3fb'));
    glow(w * 0.24, 30, 120, '#fff6d0', 0.9);
    dot(w * 0.24, 30, 13, '#fffbe6');
    const berg = (pts, col, dark, snow) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(0, 180);
      pts.forEach(([x, y]) => c.lineTo(x * w, y));
      c.lineTo(w, 180);
      c.fill();
      pts.forEach(([x, y], i) => {
        const a = pts[i - 1],
          b = pts[i + 1];
        if (!a || !b || a[1] < y || b[1] < y) return;
        const X = x * w;
        poly(dark, [X, y], [b[0] * w, b[1]], [b[0] * w, 180], [X + 10, 180], [X - 6, y + 40]);
        if (snow) {
          const t = 0.42,
            A = [X + (a[0] * w - X) * t, y + (a[1] - y) * t],
            C = [X + (b[0] * w - X) * t, y + (b[1] - y) * t];
          poly('#ffffff', [X, y], A, [X - 9, A[1] - 5], [X - 3, A[1] + 5], [X + 6, C[1] - 7], C);
          poly('#c9dcf2', [X, y], [X + 6, C[1] - 7], C);
        }
      });
    };
    berg(
      [
        [0, 96],
        [0.08, 60],
        [0.17, 92],
        [0.27, 40],
        [0.38, 88],
        [0.47, 22],
        [0.58, 84],
        [0.69, 34],
        [0.8, 86],
        [0.9, 48],
        [1, 80]
      ],
      '#7f9cc4',
      '#5f7dab',
      1
    );
    berg(
      [
        [0, 130],
        [0.12, 104],
        [0.24, 128],
        [0.36, 108],
        [0.5, 134],
        [0.64, 106],
        [0.76, 130],
        [0.9, 104],
        [1, 122]
      ],
      '#4f7f6a',
      '#3f6a5a'
    );
    c.fillStyle = lin(0, 126, 0, 210, '#8fc45f', '#5a9a42');
    c.beginPath();
    c.moveTo(0, 150);
    c.quadraticCurveTo(w * 0.25, 126, w * 0.5, 144);
    c.quadraticCurveTo(w * 0.75, 160, w, 134);
    c.lineTo(w, 220);
    c.lineTo(0, 220);
    c.fill();
    for (let i = 0; i < 26; i++) {
      const x = rnd() * w,
        y = 136 + rnd() * 14,
        s = 0.5 + rnd() * 0.5;
      poly('#2c5f3a', [x - 6 * s, y + 8], [x, y - 14 * s], [x + 6 * s, y + 8]);
    }
    const kuh = (x, y, s, d) => {
      c.save();
      c.translate(x, y);
      c.scale(s * d, s);
      c.fillStyle = '#8a5230';
      c.beginPath();
      c.roundRect(-13, -11, 25, 12, 5);
      c.fill();
      for (const X of [-11, -6, 6, 10]) c.fillRect(X, 0, 2.6, 8);
      c.beginPath();
      c.ellipse(15, -11, 5.5, 4.2, 0.4, 0, TAU);
      c.fill();
      oval(c, 18.5, -8.5, 3, 2.4, '#f0cdb0');
      line(c, '#f2e6c8', 1.2, [12, -14], [11, -17.5]);
      line(c, '#f2e6c8', 1.2, [16, -15], [17.5, -18]);
      oval(c, -3, -6, 5, 3.5, '#fff4e4');
      dot(12, -4.5, 2.2, '#f2c14e');
      line(c, '#8a5230', 1.4, [-13, -9], [-16, -1]);
      c.restore();
    };
    kuh(w * 0.2, 152, 0.9, 1);
    kuh(w * 0.74, 156, 1, -1);
    kuh(w * 0.85, 148, 0.7, 1);
    /* Terrasse */
    box(0, 184, w, 176, lin(0, 184, 0, 360, '#b98a58', '#8a5f38', '#5a3a20'));
    c.strokeStyle = '#3f240f88';
    c.lineWidth = 1.2;
    for (let i = -18; i <= 18; i++) {
      c.beginPath();
      c.moveTo(m + i * 27, 184);
      c.lineTo(m + i * 84, 360);
      c.stroke();
    }
    box(0, 118, w, 8, lin(0, 118, 0, 126, '#e6b578', '#7a4a22'));
    box(0, 172, w, 7, lin(0, 172, 0, 179, '#d9a566', '#6b3f1c'));
    for (let x = 6; x < w; x += 19) {
      round(x, 126, 9, 47, 1, lin(x, 0, x + 9, 0, '#c98f52', '#8a5a2c'));
      c.fillStyle = '#fff3';
      c.beginPath();
      c.arc(x + 3.2, 146, 1.7, 0, TAU);
      c.arc(x + 5.8, 146, 1.7, 0, TAU);
      c.fill();
    }
    for (let x = 0; x < w; x += 84) {
      round(x + 10, 108, 62, 13, 2, lin(0, 108, 0, 121, '#8a5228', '#5a3214'));
      for (let i = 0; i < 24; i++) {
        const X = x + 13 + rnd() * 56,
          Y = 98 + rnd() * 12;
        dot(X, Y, 2.6 + rnd() * 1.2, i % 3 ? ['#e8242f', '#ff4f63', '#d0162a'][i % 3] : '#2f7a35');
      }
    }
    /* Balken und Dach */
    for (const x of [0, w - 26]) {
      box(x, 0, 26, 300, lin(x, 0, x + 26, 0, '#5a3418', '#a8713c', '#4a2810'));
      for (let i = 0; i < 6; i++) line(c, '#3a1e0a66', 1, [x + 4 + i * 4, 0], [x + 5 + i * 4, 300]);
    }
    poly(lin(0, 0, 0, 22, '#4a2810', '#8a5a2e'), [0, 0], [w, 0], [w, 16], [0, 16]);
    for (let x = 30; x < w; x += 64) box(x, 12, 13, 13, lin(0, 12, 0, 25, '#a8713c', '#5a3418'));
    /* Kuhglocke, Seil und Laterne */
    {
      const x = 52;
      line(c, '#8a2a20', 4, [x, 16], [x, 40]);
      poly(lin(x - 14, 0, x + 14, 0, '#8a5a10', '#ffe08a', '#a8700f'), [x - 9, 40], [x + 9, 40], [x + 15, 70], [x - 15, 70]);
      oval(c, x, 70, 15, 3.5, '#7a4d08');
      dot(x, 74, 3.5, '#4a2c08');
      box(x - 10, 50, 20, 4, '#c8202f');
    }
    {
      const x = w - 54;
      line(c, '#3a1e0a', 1.5, [x, 16], [x, 30]);
      poly('#2a2a2e', [x - 9, 34], [x, 27], [x + 9, 34]);
      box(x - 7, 34, 14, 24, '#ffdf8a');
      for (const d of [-7, 0, 6]) box(x + d, 34, 1.4, 24, '#2a2a2e');
      box(x - 9, 58, 18, 3, '#2a2a2e');
      glow(x, 46, 40, '#ffcf6a', 0.6);
    }
  };

  /* ---------- Festzelt: Himmel aus Stoffbahnen, Hopfen, Blaskapelle ---------- */
  const KAPELLE = w => [w * 0.5, 118];
  EXTRA.wwiesn = ({ c, w, m, lin, rad, box, round, poly, dot, glow, rnd }) => {
    box(0, 0, w, 220, lin(0, 0, 0, 200, '#fff1cf', '#e6b873', '#8a5a2e'));
    const n = 15;
    for (let i = 0; i < n; i++) {
      const a = (i / n - 0.5) * 2,
        b = ((i + 1) / n - 0.5) * 2;
      poly(i % 2 ? '#fdfaf0' : '#3f8fd6', [m + a * 26, 54], [m + b * 26, 54], [m + b * w * 0.95, -10], [m + a * w * 0.95, -10]);
    }
    box(0, 0, w, 60, lin(0, 0, 0, 60, '#0000', '#5a341033'));
    for (const d of [-1, 1])
      poly(lin(m, 0, m + d * m, 0, '#d9b27a', '#f6dfb2'), [m + d * 26, 54], [m + d * w * 0.62, 8], [m + d * w * 0.62, 150], [m + d * 26, 96]);
    /* Bühne mit Kapelle */
    {
      const [x, y] = KAPELLE(w);
      round(x - 118, y - 62, 236, 74, 6, lin(0, y - 62, 0, y + 12, '#6b2a20', '#3a120c'));
      for (let i = 0; i < 8; i++)
        poly(i % 2 ? '#fdfaf0' : '#3f8fd6', [x - 118 + i * 29.5, y - 62], [x - 88.5 + i * 29.5, y - 62], [x - 103 + i * 29.5, y - 48]);
      for (let i = 0; i < 7; i++) {
        const X = x - 93 + i * 31,
          Y = y - 6 - (i % 2) * 5;
        round(X - 8, Y - 14, 16, 26, 5, '#a81f2a');
        round(X - 2.5, Y - 14, 5, 22, 1, '#fff');
        dot(X, Y - 20, 6, ['#f0c4a0', '#e0ad85', '#c98f66'][i % 3]);
        round(X - 7, Y - 29, 14, 5, 2, '#2f5a3a');
        oval(c, X, Y - 24, 9.5, 2, '#24462c');
        if (i % 3 === 0) {
          oval(c, X + 8, Y - 8, 8, 8, '#f2c14e');
          oval(c, X + 8, Y - 8, 4.5, 4.5, '#7a4d08');
        } else if (i % 3 === 1) {
          line(c, '#f2c14e', 2.5, [X + 2, Y - 15], [X + 13, Y - 13]);
          oval(c, X + 14, Y - 13, 2.5, 4.5, '#ffd96a');
        } else line(c, '#2a1408', 2.5, [X + 1, Y - 15], [X + 5, Y]);
      }
      box(x - 124, y + 8, 248, 9, lin(0, y + 8, 0, y + 17, '#d99a55', '#6b3a16'));
      for (let i = 0; i < 9; i++) {
        dot(x - 112 + i * 28, y + 12, 1.7, '#fff3cf');
        glow(x - 112 + i * 28, y + 12, 11, '#ffd98a', 0.7);
      }
    }
    /* Menge auf den Bänken, nach vorn größer */
    for (const [y, s, k] of [
      [142, 0.62, 34],
      [158, 0.8, 26],
      [180, 1.05, 20]
    ]) {
      for (let i = 0; i < k; i++) {
        const x = ((i + 0.5 + (rnd() - 0.5) * 0.5) * w) / k;
        if (Math.abs(x - m) < 122 && y < 150) continue;
        const Y = y - rnd() * 6 * s,
          col = ['#a8323e', '#2f6a8a', '#3f7a4a', '#f4efe2', '#7a4a8a', '#c9862f'][Math.floor(rnd() * 6)];
        round(x - 8 * s, Y - 12 * s, 16 * s, 26 * s, 6 * s, col);
        dot(x, Y - 19 * s, 6.2 * s, ['#f0c4a0', '#e0ad85', '#c98f66', '#8a5a3a'][Math.floor(rnd() * 4)]);
        c.fillStyle = ['#3a2010', '#c99a4a', '#1a100a', '#7a3a1a'][Math.floor(rnd() * 4)];
        c.beginPath();
        c.arc(x, Y - 20.5 * s, 6.4 * s, 3, 6.4);
        c.fill();
        if (rnd() < 0.28) {
          line(c, '#f0c4a0', 3 * s, [x + 6 * s, Y - 8 * s], [x + 11 * s, Y - 24 * s]);
          masskrug(c, x + 12 * s, Y - 22 * s, 0.85 * s);
        }
      }
      box(0, y + 6 * s, w, 5 * s, lin(0, y + 6 * s, 0, y + 11 * s, '#f0c07a', '#a8703a'));
    }
    box(0, 190, w, 170, lin(0, 190, 0, 360, '#a87a4a', '#6b4422'));
    c.strokeStyle = '#3f240f77';
    c.lineWidth = 1.2;
    for (let i = -18; i <= 18; i++) {
      c.beginPath();
      c.moveTo(m + i * 27, 190);
      c.lineTo(m + i * 84, 360);
      c.stroke();
    }
    /* Hopfenkränze */
    for (const [x, y, s] of [
      [w * 0.17, 34, 1],
      [w * 0.83, 34, 1],
      [w * 0.34, 22, 0.7],
      [w * 0.66, 22, 0.7]
    ]) {
      for (const d of [-1, 1]) line(c, '#6b4a22', 0.9, [x, y - 40], [x + d * 26 * s, y]);
      for (let i = 0; i < 46; i++) {
        const a = (i / 46) * TAU;
        oval(
          c,
          x + Math.cos(a) * 32 * s + (rnd() - 0.5) * 5,
          y + Math.sin(a) * 8 * s + (rnd() - 0.5) * 6,
          5 * s,
          3.2 * s,
          ['#4f8f3a', '#6fae48', '#a8cf6a'][i % 3],
          a
        );
      }
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * TAU;
        const X = x + Math.cos(a) * 32 * s,
          Y = y + Math.sin(a) * 8 * s - 4 * s;
        dot(X, Y, 2.2 * s, '#fff6d8');
        glow(X, Y, 16 * s, '#ffd98a', 0.7);
      }
      poly('#3f8fd6', [x - 4 * s, y + 8 * s], [x + 4 * s, y + 8 * s], [x + 9 * s, y + 30 * s], [x + 2 * s, y + 25 * s]);
      poly('#fdfaf0', [x - 4 * s, y + 8 * s], [x + 2 * s, y + 8 * s], [x - 3 * s, y + 25 * s], [x - 9 * s, y + 30 * s]);
    }
  };

  /* ---------- Der Tisch: schwere Holzbretter, vorn breiter als hinten ---------- */
  const HOLZ = {
    wstube: ['#c4843f', '#a5662a', '#7a4517', '#4a2509'],
    wgarten: ['#e6b06a', '#cf9350', '#a86c30', '#5f3a16'],
    whuette: ['#c39a6c', '#a57c50', '#7f5b36', '#45301a'],
    wwiesn: ['#eec184', '#d9a565', '#b17c40', '#6b4419'],
    fest: ['#b3733a', '#8f5527', '#673812', '#3a1c07']
  };
  const plan = (w, v) => {
    const a = 0.305 * w,
      b = 0.56 * w,
      half = 1 / ((1 - v) / a + v / b);
    return { half, y: 92 + ((half - a) / (b - a)) * 262 };
  }; // v: 0 hinten bis 1 vorn
  function table(cv, kind, W, H, dpr, label) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d'),
      k = cv.height / 360,
      w = cv.width / k,
      m = w / 2,
      col = HOLZ[kind] || HOLZ.fest;
    c.setTransform(k, 0, 0, k, 0, 0);
    let s = 23;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const P = (u, v) => {
        const q = plan(w, v);
        return [m + u * q.half, q.y];
      },
      lin = (y0, y1, ...l) => {
        const g = c.createLinearGradient(0, y0, 0, y1);
        l.forEach((v, i) => g.addColorStop(i / (l.length - 1), v));
        return g;
      },
      form = (u0, v0, u1, v1) => {
        c.beginPath();
        c.moveTo(...P(u0, v0));
        c.lineTo(...P(u1, v0));
        c.lineTo(...P(u1, v1));
        c.lineTo(...P(u0, v1));
        c.closePath();
      };
    const rand = (g, dy = 0) => {
      const r = 9,
        [x0, y0] = P(-1 - g, 0),
        [x1] = P(1 + g, 0),
        [x2, y2] = P(1 + g, 1),
        [x3] = P(-1 - g, 1);
      c.beginPath();
      c.moveTo(x0 + r, y0 + dy - g * 60);
      c.lineTo(x1 - r, y0 + dy - g * 60);
      c.quadraticCurveTo(x1, y0 + dy - g * 60, x1 + 3, y0 + r + dy);
      c.lineTo(x2, y2 + dy);
      c.lineTo(x3, y2 + dy);
      c.lineTo(x0 - 3, y0 + r + dy);
      c.quadraticCurveTo(x0, y0 + dy - g * 60, x0 + r, y0 + dy - g * 60);
      c.closePath();
    };
    c.save();
    c.shadowColor = '#000';
    c.shadowBlur = 40 * k;
    c.shadowOffsetY = 14 * k;
    rand(0.02, 12);
    c.fillStyle = '#000c';
    c.fill();
    c.restore();
    for (let d = 15; d >= 0; d--) {
      rand(0.02, d);
      c.fillStyle = d > 12 ? '#1a0a02' : d > 2 ? col[3] : col[2];
      c.fill();
    } // dicke Platte
    c.save();
    rand(0.02);
    c.clip();
    const N = 6;
    for (let i = 0; i < N; i++) {
      const a = i / N,
        b = (i + 1) / N,
        ya = P(0, a)[1],
        yb = P(0, b)[1],
        f = [0, 0.1, -0.05, 0.06, -0.08, 0.03][i];
      form(-1.3, a, 1.3, b);
      c.fillStyle = lin(ya, yb, col[f > 0 ? 0 : 1], col[1], col[2]);
      c.fill();
      c.globalAlpha = Math.abs(f) * 1.5;
      c.fillStyle = f > 0 ? '#fff0d0' : '#2a1204';
      c.fill();
      c.globalAlpha = 1;
      c.save();
      form(-1.3, a, 1.3, b);
      c.clip();
      for (let q = 0; q < 15; q++) {
        const v = a + (b - a) * rnd(),
          y = P(0, v)[1],
          amp = (1 + rnd() * 2.5) * (0.5 + v),
          ph = rnd() * 6;
        c.globalAlpha = 0.1 + rnd() * 0.22;
        c.strokeStyle = rnd() < 0.7 ? col[3] : '#ffe6bd';
        c.lineWidth = 0.5 + rnd() * 1.1 * (0.6 + v);
        c.beginPath();
        for (let x = -10; x <= w + 10; x += 14) c.lineTo(x, y + Math.sin(x / (70 + ph * 9) + ph) * amp);
        c.stroke();
      }
      if (i % 2 || i === 2) {
        const x = m + (rnd() * 1.5 - 0.75) * plan(w, a).half,
          y = (ya + yb) / 2,
          z = 3 + 4 * a;
        for (let q = 5; q > 0; q--) {
          c.globalAlpha = 0.28;
          oval(c, x, y, z * q * 0.62, z * q * 0.27, q % 2 ? col[3] : col[1]);
        }
        c.globalAlpha = 0.8;
        oval(c, x, y, z * 0.8, z * 0.36, '#3a1c08');
      }
      c.globalAlpha = 1;
      c.restore();
      line(c, '#1f0c0299', 1.3 + a, P(-1.3, b), P(1.3, b));
      line(c, '#ffe6bd33', 0.8, [P(-1.3, b)[0], yb + 1.4 + a], [P(1.3, b)[0], yb + 1.4 + a]);
    }
    /* Hirnholzleisten links und rechts mit Holznägeln */
    for (const d of [-1, 1]) {
      c.beginPath();
      c.moveTo(...P(d * 0.915, 0));
      c.lineTo(...P(d * 1.04, 0));
      c.lineTo(...P(d * 1.04, 1));
      c.lineTo(...P(d * 0.915, 1));
      c.closePath();
      c.fillStyle = lin(92, 354, col[1], col[2]);
      c.fill();
      line(c, '#1f0c02aa', 1.6, P(d * 0.915, 0), P(d * 0.915, 1));
      for (let i = 0; i < 6; i++) {
        const [x, y] = P(d * 0.957, (i + 0.5) / 6);
        oval(c, x, y, 2.2 + i * 0.35, 1.5 + i * 0.25, '#3a1c08');
        oval(c, x - 0.5, y - 0.5, 1.3 + i * 0.2, 0.8 + i * 0.15, col[0]);
      }
    }
    /* eingeschnitztes Edelweiß in der Mitte, dazu der Name der Einsatzstufe */
    {
      const [x, y] = P(0, 0.47);
      c.save();
      c.translate(x, y);
      c.scale(1, 0.52);
      for (const [o, f] of [
        [1.2, '#ffe6bd44'],
        [0, '#2a120488']
      ]) {
        c.save();
        c.translate(0, o * 1.5);
        c.strokeStyle = f;
        c.lineWidth = 2;
        for (let i = 0; i < 9; i++) {
          c.save();
          c.rotate((i / 9) * TAU);
          c.beginPath();
          c.moveTo(0, -11);
          c.bezierCurveTo(9, -24, 6, -40, 0, -50);
          c.bezierCurveTo(-6, -40, -9, -24, 0, -11);
          c.stroke();
          c.restore();
        }
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * TAU;
          c.beginPath();
          c.arc(Math.cos(a) * 6, Math.sin(a) * 6, 2.6, 0, TAU);
          c.stroke();
        }
        c.beginPath();
        c.arc(0, 0, 60, 0, TAU);
        c.stroke();
        c.restore();
      }
      c.restore();
    }
    if (label) {
      const [x, y] = P(0.5, 0.52);
      c.save();
      c.translate(x, y);
      c.scale(1, 0.7);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 21px "Barlow Condensed",sans-serif';
      try {
        c.letterSpacing = '4px';
      } catch (e) {}
      c.fillStyle = '#ffe6bd55';
      c.fillText(label.toUpperCase(), 0, 1.7);
      c.fillStyle = '#2a1204aa';
      c.fillText(label.toUpperCase(), 0, 0);
      c.restore();
    }
    /* Licht von oben, Glanz am Rand */
    c.globalCompositeOperation = 'lighter';
    const g = c.createRadialGradient(m, 150, 0, m, 170, w * 0.36);
    g.addColorStop(0, '#ffdca044');
    g.addColorStop(1, '#ffdca000');
    c.fillStyle = g;
    c.fillRect(0, 0, w, 360);
    c.globalCompositeOperation = 'source-over';
    const q = c.createRadialGradient(m, 190, w * 0.2, m, 210, w * 0.6);
    q.addColorStop(0, '#0000');
    q.addColorStop(1, '#0009');
    c.fillStyle = q;
    c.fillRect(0, 0, w, 360);
    c.restore();
    rand(0.02);
    c.strokeStyle = '#ffe6bd66';
    c.lineWidth = 1.2;
    c.stroke();
  }

  /* Runder Holztisch für den Clubraum */
  const R0 = root.Rooms;
  R0.DESIGNS.wholz = {
    felt: ['#c98a4a', '#9c602b', '#5f3512'],
    rail: ['#a8662e', '#6e3f18', '#371a06'],
    side: ['#6e3f18', '#241003'],
    wood: 1,
    trim: '#ffdca0',
    light: '#ffd9a0'
  };
  R0.DRAW.wholz = (c, P, A, w, h) => {
    let s = 5;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647,
      at = (X, z) => {
        const [x, y] = P(X * A, z);
        return [x * w, y * h];
      };
    for (let i = 0; i <= 7; i++) {
      const a = at(-1.1, i / 7),
        b = at(1.1, i / 7);
      c.strokeStyle = '#2a1204aa';
      c.lineWidth = h * 0.006;
      c.beginPath();
      c.moveTo(...a);
      c.lineTo(...b);
      c.stroke();
      for (let q = 0; q < 6; q++) {
        const z = (i + r()) / 7,
          p0 = at(-1.1, z),
          p1 = at(1.1, z);
        c.strokeStyle = q % 2 ? '#ffe6bd2e' : '#3a1c0844';
        c.lineWidth = h * 0.003;
        c.beginPath();
        c.moveTo(...p0);
        c.quadraticCurveTo((p0[0] + p1[0]) / 2, p0[1] + (r() - 0.5) * h * 0.04, ...p1);
        c.stroke();
      }
    }
  };

  if (LIFE && L) {
    const { glow, twinkle, fall, haze, dust } = L,
      normal = f => (c, W, H, t) => {
        c.globalCompositeOperation = 'source-over';
        f(c, W, H, t);
        c.globalAlpha = 1;
        c.globalCompositeOperation = 'lighter';
      },
      feuer = (X, Y, r, col) => (c, W, H, t) => {
        const k = H / 360;
        glow(c, (X < 0 ? W / k + X : X) * k, Y * k, r * k, col, 0.4 + 0.16 * Math.sin(t * 7) + 0.1 * Math.sin(t * 17.3));
      };
    const wolken = () => (c, W, H, t) => {
      for (let i = 0; i < 4; i++) {
        const x = (((t * 0.006 * (1 + i * 0.3) + i * 0.29) % 1.3) - 0.15) * W,
          y = (0.07 + 0.035 * (i % 3)) * H;
        c.fillStyle = '#fff';
        c.globalAlpha = 0.75;
        for (const [a, b, r] of [
          [0, 0, 5],
          [6, -2, 7],
          [14, 0, 6],
          [20, 1, 4]
        ]) {
          c.beginPath();
          c.ellipse(x + (a * W) / 420, y + (b * H) / 200, (r * W) / 420, (r * 0.6 * W) / 420, 0, 0, 7);
          c.fill();
        }
      }
    };
    const kapelle = () => {
      const N = [];
      let next = 0;
      return (c, W, H, t) => {
        if (t > next) {
          next = t + 0.5 + Math.random() * 0.7;
          N.push({ x: 0.4 + Math.random() * 0.2, t, s: '♪♫♩'[Math.floor(Math.random() * 3)], d: Math.random() - 0.5 });
        }
        c.fillStyle = '#fff6d0';
        c.font = `700 ${H * 0.05}px sans-serif`;
        for (let i = N.length - 1; i >= 0; i--) {
          const n = N[i],
            a = (t - n.t) / 2.2;
          if (a > 1) {
            N.splice(i, 1);
            continue;
          }
          c.globalAlpha = Math.sin(a * 3.14) * 0.85;
          c.fillText(n.s, (n.x + n.d * a * 0.1) * W, (0.2 - a * 0.14) * H);
        }
      };
    };
    Object.assign(LIFE, {
      wstube: () => [
        feuer(60, 220, 78, '#ff8a2a'),
        (c, W, H, t) => glow(c, W / 2, 0.09 * H, W * 0.2, '#ffd98a', 0.26 + 0.05 * Math.sin(t * 1.3)),
        dust(24, '#ffeec4')
      ],
      wgarten: () => [
        (c, W, H, t) =>
          kranz(4, (W * 360) / H, 16, 20).forEach(([x, y, i]) =>
            glow(c, (x * H) / 360, ((y + 4) * H) / 360, ((14 * H) / 360) * 1.3, '#ffd27a', 0.3 + 0.32 * Math.max(0, Math.sin(t * 1.6 + i * 1.7)))
          ),
        feuer(-46, 122, 74, '#ffb04a'),
        normal(fall(7, ['#c98a2f', '#a8622a', '#7f9a3a'], 0.05, 1.8)),
        dust(14, '#ffe9b8')
      ],
      whuette: () => [
        normal(wolken()),
        (c, W, H, t) => glow(c, 0.24 * W, 0.083 * H, W * 0.13, '#fff6c8', 0.4 + 0.08 * Math.sin(t * 0.7)),
        dust(12, '#ffffff', -0.02)
      ],
      wwiesn: () => [
        normal(kapelle()),
        (c, W, H, t) =>
          [
            [0.17, 34, 1],
            [0.83, 34, 1],
            [0.34, 22, 0.7],
            [0.66, 22, 0.7]
          ].forEach(([x, y, s], j) => {
            for (let i = 0; i < 9; i++) {
              const a = (i / 9) * TAU,
                k = H / 360;
              glow(
                c,
                x * W + Math.cos(a) * 32 * s * k,
                (y + Math.sin(a) * 8 * s - 4 * s) * k,
                13 * s * k,
                '#ffe08a',
                0.3 + 0.4 * Math.max(0, Math.sin(t * 3 + i * 2.1 + j))
              );
            }
          }),
        twinkle(16, [0, 1, 0.33, 0.5], ['#ffd98a', '#fff'], 5),
        haze('#ffe0a0')
      ]
    });
  }
  // Festzelt nur im Herbst: von Mitte September bis Mitte Oktober
  const wiesn = d => {
    const k = (d.getMonth() + 1) * 100 + d.getDate();
    return k >= 912 && k <= 1012;
  };
  root.Wattraum = { table, plan, HOLZ, IDS: ['wstube', 'wgarten', 'whuette', 'wwiesn'], wiesn, masskrug };
})(globalThis);
