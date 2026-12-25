/* Die Orte der sechs Nachtgäste: gemalt für den Raum am Tisch und als Kulisse im Auftritt (auftritt_nacht.js). Dazu Tischfarben und Bewegung im Raum.
   SZENE.xyz(T, w, m, r): T = Malwerkzeug aus auftritt.js, w Breite, m Mitte, Höhe immer 360, r = Zufall mit festem Anfang */
(function (root) {
  'use strict';
  const { EXTRA, STYLE, NAMES } = root.Rooms,
    { tool, seeded, TAU } = root.Auftritt.KIT,
    { fall, twinkle, dust, haze, glow: licht } = root.Leben.KIT,
    LIFE = root.Leben.LIFE;
  Object.assign(NAMES, {
    n_casanova: 'Venedig bei Nacht',
    n_capot: 'Chicago, Hintertür',
    n_baba: 'Hexenwald',
    n_raisputin: 'Winterpalast',
    n_caesar: 'Kolosseum',
    n_schatten: 'Spiegelsaal'
  });
  const sterne = (T, w, n, h, r) => {
    for (let i = 0; i < n; i++) T.alpha(0.3 + r() * 0.7, () => T.dot(r() * w, r() * h, 0.3 + r() * 0.8, '#fff'));
  };
  const bogen = (T, x, y, b, h, f, spitz) => {
    // Fenster oder Tor mit Rundbogen (spitz: gotisch). x Mitte, y Unterkante
    const { c } = T;
    c.fillStyle = f;
    c.beginPath();
    c.moveTo(x - b / 2, y);
    c.lineTo(x - b / 2, y - h + b / 2);
    if (spitz) {
      c.quadraticCurveTo(x - b / 2, y - h, x, y - h - b * 0.28);
      c.quadraticCurveTo(x + b / 2, y - h, x + b / 2, y - h + b / 2);
    } else c.arc(x, y - h + b / 2, b / 2, Math.PI, TAU);
    c.lineTo(x + b / 2, y);
    c.closePath();
    c.fill();
  };
  const SZENE = {
    /* ---------- Venedig: Palazzi, Kanal, Vollmond ---------- */
    casanova(T, w, m, r) {
      const { box, lin, dot, glow, line, round, poly, oval, c } = T;
      box(0, 0, w, 210, lin(0, 0, 0, 200, '#0a0d36', '#33205f', '#8d3a78', '#e58a6a'));
      sterne(T, w, 110, 90, r);
      const mx = m + w * 0.17;
      glow(mx, 52, 110, '#ffe9c0', 0.55);
      dot(mx, 52, 25, lin(mx - 25, 27, mx + 25, 77, '#fffaf0', '#ffe4b0', '#f2c287'));
      for (const [a, b, q] of [
        [-8, -6, 5],
        [7, 5, 6],
        [-3, 11, 3.5]
      ])
        dot(mx + a, 52 + b, q, '#e8b98055');
      // ferne Kuppeln
      const fern = '#4a2a66';
      for (const [x, s] of [
        [m - 70, 1],
        [m - 34, 0.6],
        [m + 24, 0.7]
      ]) {
        box(x - 17 * s, 150 - 14 * s, 34 * s, 40, fern);
        c.fillStyle = fern;
        c.beginPath();
        c.ellipse(x, 137, 17 * s, 21 * s, 0, Math.PI, TAU);
        c.fill();
        box(x - 2.5 * s, 137 - 30 * s, 5 * s, 12 * s, fern);
        line(fern, 1.2, [x, 137 - 30 * s], [x, 137 - 38 * s]);
      }
      box(m - 120, 96, 9, 70, fern);
      poly(fern, [m - 122, 97], [m - 115.5, 78], [m - 109, 97]);
      // Palazzi links und rechts
      const haus = (x, b, h, farbe, dunkel, s) => {
        const y = 196;
        box(x, y - h, b, h + 4, lin(x, 0, x + b, 0, s > 0 ? farbe : dunkel, farbe, s > 0 ? dunkel : farbe));
        box(x - 2, y - h - 4, b + 4, 5, '#f0d9b8');
        for (let i = 0; i < b / 7; i++) poly('#f0d9b8', [x + i * 7, y - h - 4], [x + i * 7 + 3.5, y - h - 10], [x + i * 7 + 7, y - h - 4]);
        const n = Math.max(2, Math.floor(b / 24));
        for (let e = 0; e < Math.floor(h / 46); e++)
          for (let i = 0; i < n; i++) {
            const X = x + ((i + 0.5) * b) / n,
              Y = y - h + 40 + e * 46,
              an = r() < 0.72;
            bogen(T, X, Y, 14, 27, '#f0d9b8', true);
            bogen(T, X, Y - 1, 10.5, 23, an ? lin(0, Y - 26, 0, Y, '#ffe9a6', '#ff9c4a') : '#25173f', true);
            if (an) glow(X, Y - 12, 20, '#ffb45a', 0.4);
            line('#5b3350', 0.9, [X, Y - 26], [X, Y]);
            if (e === 1) {
              box(X - 10, Y, 20, 2.5, '#f0d9b8');
              for (let k = -8; k <= 8; k += 4) box(X + k - 0.6, Y - 7, 1.2, 7, '#f0d9b8');
              box(X - 10, Y - 8, 20, 1.5, '#f0d9b8');
            }
          }
      };
      haus(-6, m * 0.36, 176, '#b5563f', '#4f2338', 1);
      haus(m * 0.36 - 4, m * 0.24, 138, '#c98a4c', '#5d3440', 1);
      haus(w - m * 0.34, m * 0.34 + 8, 184, '#a8445a', '#451d3c', -1);
      haus(w - m * 0.34 - m * 0.22, m * 0.22 + 2, 128, '#d39a5a', '#633a48', -1);
      // Brücke
      c.strokeStyle = '#d9b893';
      c.lineWidth = 9;
      c.beginPath();
      c.ellipse(m, 208, m * 0.42, 52, 0, Math.PI * 1.06, Math.PI * 1.94);
      c.stroke();
      c.strokeStyle = '#7a4a4e';
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(m, 212, m * 0.41, 49, 0, Math.PI * 1.07, Math.PI * 1.93);
      c.stroke();
      for (let i = -5; i <= 5; i++) {
        const X = m + i * m * 0.062,
          Y = 208 - 52 * Math.sqrt(Math.max(0, 1 - (i * 0.148) ** 2));
        line('#d9b893', 1.6, [X, Y - 4], [X, Y - 14]);
        if (i % 2 === 0) {
          dot(X, Y - 18, 2.4, '#ffe9a6');
          glow(X, Y - 18, 16, '#ffc46a', 0.7);
        }
      }
      line(
        '#d9b893',
        1.8,
        ...Array.from({ length: 21 }, (_, i) => [m + (i - 10) * m * 0.031, 194 - 52 * Math.sqrt(Math.max(0, 1 - ((i - 10) * 0.074) ** 2))])
      );
      // Kanal mit Spiegelungen
      box(0, 194, w, 166, lin(0, 194, 0, 360, '#5a2c66', '#1d1a52', '#090a2a'));
      for (let i = 0; i < 260; i++) {
        const y = 196 + r() ** 1.5 * 160,
          x = r() * w,
          b = 4 + (y - 190) * 0.16;
        T.alpha(0.1 + r() * 0.35, () => oval(x, y, b, 0.6 + (y - 190) * 0.007, ['#ffb46a', '#ff8fa8', '#8f86ff', '#ffe9b8'][Math.floor(r() * 4)]));
      }
      for (let i = 0; i < 26; i++)
        T.alpha(0.55 - i * 0.017, () => oval(mx + (r() - 0.5) * 16, 198 + i * 5.6, 9 + r() * (8 + i), 1 + i * 0.05, '#ffe9c0'));
      for (const [x, q] of [
        [w * 0.055, 1],
        [w * 0.115, 0.82],
        [w * 0.94, 1.05],
        [w * 0.885, 0.8]
      ]) {
        const b = 8 * q,
          y = 150 + (1 - q) * 60;
        for (let k = 0; k < 18; k++) box(x - b / 2, y + k * 11 * q, b, 11.4 * q, k % 2 ? '#f6ead8' : '#c21b46');
        box(x - b / 2, y, b, 200, lin(x - b / 2, 0, x + b / 2, 0, '#0004', '#fff3', '#0005'));
        dot(x, y - 2, b * 0.75, lin(x - 6, y - 8, x + 6, y + 6, '#ffe9a6', '#b8862c'));
      }
      box(0, 300, w, 60, lin(0, 300, 0, 360, '#05061c00', '#05061ccc'));
    },
    /* ---------- Chicago 1928: Regen, Blumenladen, Neon ---------- */
    capot(T, w, m, r) {
      const { box, lin, dot, glow, line, round, poly, c } = T;
      box(0, 0, w, 220, lin(0, 0, 0, 210, '#060a16', '#122238', '#2e4a56', '#8a6a48'));
      for (let i = 0; i < 26; i++) {
        const b = 22 + r() * 30,
          h = 50 + r() * 100,
          x = m - m * 0.62 + r() * m * 1.24 - b / 2;
        box(x, 190 - h, b, h, lin(0, 190 - h, 0, 190, '#0d1826', '#1b2c3a'));
        if (r() < 0.4) line('#0d1826', 1.5, [x + b / 2, 190 - h], [x + b / 2, 176 - h]);
        for (let y = 196 - h; y < 184; y += 8)
          for (let X = x + 3; X < x + b - 4; X += 6) if (r() < 0.32) box(X, y, 2.6, 4, r() < 0.8 ? '#ffd98a' : '#9fd0ff');
      }
      glow(m, 180, 190, '#ffb35c', 0.3, 60);
      const ziegel = (x0, x1, a, b) => {
        box(x0, 0, x1 - x0, 240, lin(x0, 0, x1, 0, a, b));
        for (let y = 0, k = 0; y < 240; y += 8, k++) {
          box(x0, y, x1 - x0, 0.9, '#0006');
          for (let x = x0 + (k % 2) * 9; x < x1; x += 18) {
            box(x, y, 0.9, 8, '#0006');
            if (r() < 0.16) box(x + 1, y + 1, 16.5, 6.5, r() < 0.5 ? '#ffffff12' : '#00000030');
          }
        }
      };
      const L = m * 0.5,
        R = w - m * 0.5;
      ziegel(0, L, '#5a2f22', '#2d1711');
      ziegel(R, w, '#2a1713', '#533026');
      // links: Blumenladen
      box(0, 128, L - 8, 100, '#14100e');
      box(4, 134, L - 26, 66, lin(0, 134, 0, 200, '#ffe6a8', '#e8a04a'));
      glow((L - 20) / 2, 170, L * 0.7, '#ffc46a', 0.55);
      for (let i = 0; i < 26; i++) {
        const x = 8 + r() * (L - 36),
          y = 172 + r() * 26;
        line('#2f6a3a', 1.2, [x, y], [x + (r() - 0.5) * 5, 200]);
        dot(x, y, 3 + r() * 2.4, ['#e0283a', '#ff8fb0', '#fff', '#f2c14e', '#a36bd6'][Math.floor(r() * 5)]);
      }
      for (let i = 0; i < 9; i++)
        poly(
          i % 2 ? '#f3ead6' : '#1d6b43',
          [(i * (L - 8)) / 9, 116],
          [((i + 1) * (L - 8)) / 9, 116],
          [((i + 1) * (L - 8)) / 9 + 5, 138],
          [(i * (L - 8)) / 9 + 5, 138]
        );
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '700 19px "Barlow Condensed",sans-serif';
      c.fillStyle = '#ffe9b8';
      c.fillText('BLUMEN', (L - 8) / 2, 100);
      c.font = '600 9px "Barlow Condensed",sans-serif';
      c.fillText('Al Capot. Nur Blumen. Wirklich.', (L - 8) / 2, 112);
      // Feuerleiter
      for (let e = 0; e < 2; e++) {
        const y = 24 + e * 36;
        box(L * 0.12, y, L * 0.62, 2.4, '#0a0908');
        for (let x = L * 0.12; x <= L * 0.74; x += 7) box(x, y - 11, 1.1, 11, '#0a0908');
        box(L * 0.12, y - 12, L * 0.62, 1.5, '#0a0908');
        line('#0a0908', 1.6, [L * 0.2, y + 2], [L * 0.5, y + 34]);
        line('#0a0908', 1.6, [L * 0.28, y + 2], [L * 0.58, y + 34]);
      }
      // rechts: Hintertür mit Klappe und Neonschild
      const dx = (R + w) / 2 + 4;
      round(dx - 27, 116, 54, 112, 2, '#0c0a0a');
      round(dx - 23, 121, 46, 107, 1.5, lin(dx - 23, 0, dx + 23, 0, '#3a1d14', '#6e3a24', '#3a1d14'));
      for (const y of [166, 198]) round(dx - 17, y, 34, 24, 1.5, '#2a140d');
      round(dx - 12, 138, 24, 9, 1.5, '#0a0605');
      box(dx - 10, 140, 20, 5, '#ffce7a');
      dot(dx - 4.5, 142.5, 1.7, '#111');
      dot(dx + 4.5, 142.5, 1.7, '#111');
      dot(dx + 17, 182, 2.2, '#e2b64a');
      c.save();
      c.shadowColor = '#ff2f62';
      c.shadowBlur = 14;
      c.strokeStyle = '#ff5b84';
      c.lineWidth = 2.6;
      c.font = '700 27px "Barlow Condensed",sans-serif';
      c.strokeText('CLUB 28', dx, 78);
      c.restore();
      c.strokeStyle = '#ffe1e9';
      c.lineWidth = 0.9;
      c.font = '700 27px "Barlow Condensed",sans-serif';
      c.strokeText('CLUB 28', dx, 78);
      glow(dx, 80, 90, '#ff2f62', 0.4, 46);
      // nasse Straße
      box(0, 196, w, 164, lin(0, 196, 0, 360, '#1c2630', '#0d1218', '#05070a'));
      poly(
        '#2a3540',
        [0, 226],
        [L - 6, 226],
        [L + 26, 196],
        [R - 26, 196],
        [R + 6, 226],
        [w, 226],
        [w, 219],
        [R + 4, 219],
        [R - 24, 192],
        [L + 24, 192],
        [L - 4, 219],
        [0, 219]
      );
      for (let i = 0; i < 90; i++) {
        const y = 206 + r() * 150;
        T.alpha(0.08 + r() * 0.2, () => T.oval(r() * w, y, 6 + (y - 196) * 0.22, 0.8, '#9fc0d4'));
      }
      T.alpha(0.5, () => glow(dx, 290, 90, '#ff2f62', 0.6, 90));
      T.alpha(0.6, () => glow(L * 0.45, 290, 110, '#ffb35c', 0.6, 90));
      for (const x of [L + 14, R - 14]) {
        box(x - 1.8, 96, 3.6, 118, '#0b0d10');
        box(x - 5, 208, 10, 8, '#0b0d10');
        poly('#0b0d10', [x - 8, 96], [x - 5, 80], [x + 5, 80], [x + 8, 96]);
        dot(x, 90, 5.5, '#fff2c8');
        glow(x, 90, 52, '#ffdc98', 0.85);
      }
      box(0, 290, w, 70, lin(0, 290, 0, 360, '#02030500', '#020305cc'));
    },
    /* ---------- Hexenwald. haus: mit Hütte (Raum) oder ohne (Auftritt, da läuft sie selbst herein) ---------- */
    baba(T, w, m, r, haus = true) {
      const { box, lin, dot, glow, line, poly, oval, c } = T;
      box(0, 0, w, 230, lin(0, 0, 0, 220, '#04140f', '#0d3326', '#2c6b3e', '#a8c65a'));
      sterne(T, w, 60, 70, r);
      glow(m, 76, 190, '#e6ff9a', 0.6);
      dot(m, 76, 52, lin(m - 50, 26, m + 50, 126, '#fbffe0', '#e2f29a', '#b9d068'));
      for (const [a, b, q] of [
        [-18, -14, 9],
        [15, 8, 12],
        [-8, 22, 6],
        [24, -20, 6]
      ])
        dot(m + a, 76 + b, q, '#a9c05a55');
      const baum = (x, b, col, s, hoehe) => {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(x - b, 250);
        c.quadraticCurveTo(x - b * 0.4, 170, x - b * 0.5, hoehe);
        c.lineTo(x + b * 0.5, hoehe);
        c.quadraticCurveTo(x + b * 0.4, 170, x + b * 1.1, 250);
        c.fill();
        for (let i = 0; i < 5; i++) {
          const y = hoehe + 12 + i * 26 + r() * 10,
            d = i % 2 ? 1 : -1,
            l = (26 + r() * 34) * s;
          c.strokeStyle = col;
          c.lineCap = 'round';
          c.lineWidth = b * 0.28;
          c.beginPath();
          c.moveTo(x, y + 10);
          c.quadraticCurveTo(x + d * l * 0.5, y + 4, x + d * l, y - 14 * s);
          c.stroke();
          c.lineWidth = b * 0.13;
          c.beginPath();
          c.moveTo(x + d * l * 0.6, y - 1);
          c.quadraticCurveTo(x + d * l * 0.8, y - 12, x + d * l * 0.7, y - 22 * s);
          c.moveTo(x + d * l * 0.8, y - 7);
          c.lineTo(x + d * l * 1.25, y - 8);
          c.stroke();
        }
      };
      for (let i = 0; i < 12; i++) baum((i + 0.5) * (w / 12) + (r() - 0.5) * 20, 5 + r() * 3, '#1d4a33', 0.7, 20 + r() * 40);
      box(0, 176, w, 184, lin(0, 176, 0, 360, '#1f4a2c', '#0e2a1c', '#050f0b'));
      glow(m, 190, 230, '#d9ff9a', 0.3, 36);
      for (const x of [w * 0.02, w * 0.13, w * 0.235, w * 0.77, w * 0.875, w * 0.985]) baum(x, 13 + r() * 5, '#08201a', 1.1, -20);
      if (haus) huette(T, w * 0.182, 152, 0.72, 0, 1);
      // Augen im Dunkeln
      for (const [x, y, k] of [
        [0.075, 92, 1],
        [0.185, 132, 0.7],
        [0.82, 104, 0.9],
        [0.93, 140, 1.1],
        [0.28, 160, 0.6]
      ])
        for (const d of [-1, 1]) {
          glow(x * w + d * 4 * k, y, 8 * k, '#d8ff6a', 0.8);
          oval(x * w + d * 4 * k, y, 2.3 * k, 1.7 * k, '#efffb0');
          oval(x * w + d * 4 * k, y, 0.5 * k, 1.5 * k, '#12200a');
        }
      for (let i = 0; i < 150; i++) {
        const y = 206 + r() * 150,
          x = r() * w,
          s = 0.6 + (y - 200) / 110;
        line(['#3f7a3a', '#1d5a34', '#6a8a3a'][i % 3], 1 * s, [x, y], [x + (r() - 0.5) * 6 * s, y - 8 * s]);
      }
      const pilz = (x, y, s, col) => {
        glow(x, y - 8 * s, 18 * s, col, 0.55);
        T.round(x - 2.4 * s, y - 9 * s, 4.8 * s, 9 * s, 2 * s, '#f2ead4');
        c.fillStyle = col;
        c.beginPath();
        c.ellipse(x, y - 8 * s, 8.5 * s, 7 * s, 0, Math.PI, TAU);
        c.fill();
        for (const [a, b] of [
          [-4, -10.5],
          [1, -13],
          [4.5, -10]
        ])
          dot(x + a * s, y + b * s, 1.2 * s, '#fff');
      };
      for (const [x, y, s, k] of [
        [0.05, 214, 1, '#e0483a'],
        [0.085, 222, 0.7, '#e0483a'],
        [0.2, 208, 0.8, '#7fd6ff'],
        [0.8, 210, 0.9, '#7fd6ff'],
        [0.95, 222, 1.15, '#e0483a'],
        [0.915, 214, 0.7, '#ffb52e'],
        [0.03, 330, 1.7, '#7fd6ff'],
        [0.965, 328, 1.8, '#ffb52e']
      ])
        pilz(x * w, y, s, k);
      box(0, 300, w, 60, lin(0, 300, 0, 360, '#020a0700', '#020a07cc'));
    },
    /* ---------- Winterpalast: Eisblumen, Kerzen, Schneesturm ---------- */
    raisputin(T, w, m, r) {
      const { box, lin, dot, glow, line, poly, oval, round, c } = T;
      box(0, 0, w, 250, lin(0, 0, 0, 240, '#141c34', '#22304f', '#182238'));
      const X = [-0.44, -0.27, 0, 0.27, 0.44].map(k => m + k * w);
      const kuppel = (x, y, s, col) => {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(x - 9 * s, y);
        c.bezierCurveTo(x - 20 * s, y - 16 * s, x - 4 * s, y - 22 * s, x, y - 40 * s);
        c.bezierCurveTo(x + 4 * s, y - 22 * s, x + 20 * s, y - 16 * s, x + 9 * s, y);
        c.fill();
        box(x - 7 * s, y, 14 * s, 60 * s, '#22395c');
        line('#ffe9a6', 1.2 * s, [x, y - 40 * s], [x, y - 49 * s]);
        dot(x, y - 41 * s, 1.7 * s, '#ffe9a6');
      };
      X.forEach((x, i) => {
        const b = i === 2 ? 128 : 74,
          h = i === 2 ? 186 : 162;
        bogen(T, x, 208, b + 14, h + 10, lin(x - b / 2, 0, x + b / 2, 0, '#7a5a1c', '#f5d98a', '#a87c2a'));
        c.save();
        c.beginPath();
        c.moveTo(x - b / 2, 204);
        c.lineTo(x - b / 2, 208 - h + b / 2);
        c.arc(x, 208 - h + b / 2, b / 2, Math.PI, TAU);
        c.lineTo(x + b / 2, 204);
        c.closePath();
        c.clip();
        box(x - b, 0, 2 * b, 210, lin(0, 20, 0, 204, '#0c1a38', '#2a4d7c', '#9cc4e4'));
        if (i === 2) {
          kuppel(x - 34, 150, 1, '#3a6ea8');
          kuppel(x + 34, 156, 0.9, '#3a8a7a');
          kuppel(x, 128, 1.35, '#c08a2c');
        } else kuppel(x + (i % 2 ? 9 : -9), 152, 1.05, ['#3a8a7a', '#8a3a5a', '', '#c08a2c', '#3a6ea8'][i]);
        for (let k = 0; k < 70; k++) T.alpha(0.4 + r() * 0.6, () => dot(x - b / 2 + r() * b, 30 + r() * 174, 0.6 + r() * 1.5, '#fff'));
        for (let k = 0; k < 9; k++) {
          const a = r() * 6,
            q = x - b / 2 + (k / 8) * b;
          for (let z = 0; z < 5; z++) line('#ffffff90', 0.8, [q, 206], [q + Math.cos(a + z) * 9, 196 - r() * 16]);
        }
        c.restore();
        const q = b / (i === 2 ? 4 : 3);
        for (let k = 1; k < (i === 2 ? 4 : 3); k++) line('#d9b45a', 2, [x - b / 2 + k * q, 204], [x - b / 2 + k * q, 208 - h + b * 0.12]);
        for (let y = 200 - 36; y > 208 - h + b * 0.4; y -= 36) line('#d9b45a', 2, [x - b / 2, y], [x + b / 2, y]);
      });
      // Säulen
      for (const k of [-0.36, -0.165, 0.165, 0.36]) {
        const x = m + k * w;
        round(x - 11, 14, 22, 200, 1, lin(x - 11, 0, x + 11, 0, '#2a4a5c', '#bfe4ee', '#5a90a4', '#1e3646'));
        round(x - 16, 8, 32, 11, 2, lin(0, 8, 0, 19, '#fff0b8', '#a87c2a'));
        round(x - 15, 206, 30, 10, 2, lin(0, 206, 0, 216, '#fff0b8', '#a87c2a'));
      }
      box(0, 0, w, 9, lin(0, 0, 0, 9, '#a87c2a', '#f5d98a'));
      // Boden
      box(0, 212, w, 148, lin(0, 212, 0, 360, '#2f4a68', '#16253c', '#080d18'));
      for (let i = -16; i <= 16; i++) line('#a9d4ee1c', 1, [m + i * 30, 212], [m + i * 92, 360]);
      for (const y of [222, 238, 262, 298]) line('#a9d4ee1c', 1, [0, y], [w, y]);
      poly('#5a1426', [m - 46, 212], [m + 46, 212], [m + 120, 360], [m - 120, 360]);
      poly('#7d1d33', [m - 40, 212], [m + 40, 212], [m + 106, 360], [m - 106, 360]);
      line('#e2b64a', 1.6, [m - 42, 212], [m - 111, 360]);
      line('#e2b64a', 1.6, [m + 42, 212], [m + 111, 360]);
      // Kerzenständer
      for (const [x, y, s] of [
        [w * 0.085, 246, 1.2],
        [w * 0.915, 246, 1.2],
        [w * 0.235, 224, 0.85],
        [w * 0.765, 224, 0.85]
      ]) {
        line('#c9972f', 3 * s, [x, y], [x, y - 64 * s]);
        poly('#c9972f', [x - 13 * s, y + 3], [x, y - 8 * s], [x + 13 * s, y + 3]);
        for (const d of [-1, 0, 1]) {
          const X2 = x + d * 14 * s,
            Y = y - (d ? 62 : 70) * s;
          if (d) {
            c.strokeStyle = '#c9972f';
            c.lineWidth = 2.2 * s;
            c.beginPath();
            c.moveTo(x, y - 48 * s);
            c.quadraticCurveTo(X2, y - 46 * s, X2, Y);
            c.stroke();
          }
          round(X2 - 2 * s, Y - 13 * s, 4 * s, 13 * s, 1, '#f6efdc');
          glow(X2, Y - 19 * s, 30 * s, '#ffb35c', 0.75);
          oval(X2, Y - 18 * s, 1.9 * s, 5 * s, '#ffcf6a');
          oval(X2, Y - 16.5 * s, 0.9 * s, 2.5 * s, '#fff8dc');
        }
      }
      box(0, 300, w, 60, lin(0, 300, 0, 360, '#02050d00', '#02050dcc'));
    },
    /* ---------- Kolosseum bei Sonnenuntergang ---------- */
    caesar(T, w, m, r) {
      const { box, lin, dot, glow, line, poly, oval, round, c } = T;
      box(0, 0, w, 150, lin(0, 0, 0, 140, '#3a1c5a', '#a83a5c', '#ff8a4a', '#ffd98a'));
      glow(m, 66, 240, '#ffe9a6', 0.8, 90);
      dot(m, 56, 27, '#fff6d0');
      for (let i = 0; i < 7; i++) T.alpha(0.4, () => oval(r() * w, 20 + r() * 50, 40 + r() * 50, 3 + r() * 3, '#ffb0a0'));
      // Ränge: drei Bögen, vorne am tiefsten in der Mitte
      const kurve = (x, tief, y) => y + tief * (1 - ((x - m) / m) ** 2);
      const rang = (y, tief, h, a, b, bogenzahl) => {
        c.fillStyle = lin(0, y, 0, y + tief + h, a, b);
        c.beginPath();
        c.moveTo(0, kurve(0, tief, y));
        for (let x = 0; x <= w; x += 8) c.lineTo(x, kurve(x, tief, y));
        c.lineTo(w, 330);
        c.lineTo(0, 330);
        c.fill();
        for (let i = 0; i < bogenzahl; i++) {
          const x = ((i + 0.5) / bogenzahl) * w,
            Y = kurve(x, tief, y) + h;
          bogen(T, x, Y, (w / bogenzahl) * 0.56, h * 0.76, '#4a1f22');
          bogen(T, x, Y, (w / bogenzahl) * 0.42, h * 0.62, lin(0, Y - h, 0, Y, '#1c0a12', '#7a2c22'));
        }
        c.strokeStyle = '#ffe2b0';
        c.lineWidth = 2.2;
        c.beginPath();
        for (let x = 0; x <= w; x += 8) c.lineTo(x, kurve(x, tief, y));
        c.stroke();
      };
      rang(6, 66, 34, '#d98a5a', '#a85a3c', 26);
      rang(46, 66, 34, '#e09a66', '#a85a3c', 24);
      // Publikum
      for (let z = 0; z < 5; z++)
        for (let i = 0; i < w / 6.5; i++) {
          const x = i * 6.5 + r() * 4 + (z % 2) * 3,
            y = kurve(x, 62 - z, 88 + z * 9) + r() * 2;
          if (z === 0 && i === 0) {
            c.fillStyle = '#5a2620';
            c.beginPath();
            for (let q = 0; q <= w; q += 8) c.lineTo(q, kurve(q, 62, 84));
            c.lineTo(w, 330);
            c.lineTo(0, 330);
            c.fill();
          }
          round(x - 2.7, y + 1, 5.4, 8, 2, ['#f3e6d0', '#c8402f', '#d9a84a', '#7a4a8a', '#e8c9a0', '#4a7a8a'][Math.floor(r() * 6)]);
          dot(x, y - 1, 2.3, ['#e9b48c', '#c98d62', '#8d5a3b', '#f3c9a5'][Math.floor(r() * 4)]);
        }
      // Brüstung mit Bannern
      c.fillStyle = lin(0, 130, 0, 240, '#f0c08a', '#b06a44');
      c.beginPath();
      for (let x = 0; x <= w; x += 8) c.lineTo(x, kurve(x, 56, 134));
      c.lineTo(w, 330);
      c.lineTo(0, 330);
      c.fill();
      c.strokeStyle = '#fff0cf';
      c.lineWidth = 4;
      c.beginPath();
      for (let x = 0; x <= w; x += 8) c.lineTo(x, kurve(x, 56, 135));
      c.stroke();
      for (const k of [0.045, 0.15, 0.255, 0.745, 0.85, 0.955]) {
        const x = k * w,
          y = kurve(x, 56, 128),
          b = 15;
        box(x - b - 3, y, 2 * b + 6, 3.5, '#f5c84a');
        poly(lin(x - b, 0, x + b, 0, '#7d0f22', '#d0243c', '#8a1428'), [x - b, y + 3], [x + b, y + 3], [x + b, y + 62], [x, y + 74], [x - b, y + 62]);
        poly(
          '#f5c84a',
          [x, y + 14],
          [x + 9, y + 25],
          [x + 3, y + 34],
          [x + 1.5, y + 31],
          [x + 4, y + 42],
          [x - 4, y + 42],
          [x - 1.5, y + 31],
          [x - 3, y + 34],
          [x - 9, y + 25]
        );
        line('#f5c84a', 1.4, [x - b + 2.5, y + 6], [x - b + 2.5, y + 59], [x, y + 70], [x + b - 2.5, y + 59], [x + b - 2.5, y + 6]);
      }
      // Sand
      c.fillStyle = lin(0, 196, 0, 360, '#f0c07a', '#c98a4a', '#6a3a1c');
      c.beginPath();
      for (let x = 0; x <= w; x += 8) c.lineTo(x, 236 - 12 * (1 - ((x - m) / m) ** 2));
      c.lineTo(w, 360);
      c.lineTo(0, 360);
      c.fill();
      for (let i = 0; i < 260; i++) T.alpha(0.25, () => oval(r() * w, 230 + r() * 130, 1 + r() * 5, 0.6, r() < 0.5 ? '#7a4a20' : '#ffe9b8'));
      box(0, 300, w, 60, lin(0, 300, 0, 360, '#1c080400', '#1c0804b0'));
    },
    /* ---------- Spiegelsaal: Schachbrett, Rahmen, nichts dahinter ---------- */
    schatten(T, w, m, r) {
      const { box, lin, dot, glow, line, poly, oval, round, rad, c } = T;
      box(0, 0, w, 360, lin(0, 0, 0, 360, '#05030c', '#120a26', '#05030c'));
      glow(m, 130, 260, '#4a2f9a', 0.5, 150);
      // Schachbrett in die Tiefe
      const hz = 208;
      for (let z = 0; z < 9; z++) {
        const y0 = hz + 152 * (z / 9) ** 1.7,
          y1 = hz + 152 * ((z + 1) / 9) ** 1.7,
          s0 = 26 + (y0 - hz) * 1.05,
          s1 = 26 + (y1 - hz) * 1.05;
        for (let i = -26; i < 26; i++)
          if ((i + z) & 1)
            poly(lin(0, y0, 0, y1, '#3a2c70', '#241a4c'), [m + i * s0, y0], [m + (i + 1) * s0, y0], [m + (i + 1) * s1, y1], [m + i * s1, y1]);
      }
      box(0, hz, w, 152, lin(0, hz, 0, 360, '#120a26', '#120a2600', '#02010800'));
      const spiegel = (x, y, a, b, schraeg, k) => {
        c.save();
        c.translate(x, y);
        c.transform(1, schraeg, 0, 1, 0, 0);
        const gold = lin(-a, -b, a, b, '#f5dc9a', '#8a6420', '#e2b64a', '#5a3c0c');
        if (k % 3 === 0) {
          oval(0, 0, a + 7, b + 7, gold);
          oval(0, 0, a + 2, b + 2, '#2a1a05');
          oval(0, 0, a, b, lin(-a, -b, a, b, '#a99bf0', '#2c2160', '#0d0820', '#5a48b8'));
        } else {
          round(-a - 7, -b - 7, 2 * a + 14, 2 * b + 14, k % 3 === 1 ? 4 : [a, a, 3, 3], gold);
          round(-a - 1.5, -b - 1.5, 2 * a + 3, 2 * b + 3, k % 3 === 1 ? 2 : [a, a, 2, 2], '#2a1a05');
          round(-a, -b, 2 * a, 2 * b, k % 3 === 1 ? 1 : [a, a, 1, 1], lin(-a, -b, a, b, '#a99bf0', '#2c2160', '#0d0820', '#5a48b8'));
        }
        // jeder Spiegel zeigt dieselbe Gestalt
        c.save();
        c.beginPath();
        c.ellipse(0, 0, a, b, 0, 0, TAU);
        c.clip();
        const q = b / 46;
        dot(0, -6 * q, 13 * q, '#05030c');
        round(-22 * q, 8 * q, 44 * q, 60 * q, 16 * q, '#05030c');
        for (const d of [-1, 1]) {
          glow(d * 5 * q, -7 * q, 9 * q, '#ff3d64', 0.9);
          oval(d * 5 * q, -7 * q, 2.2 * q, 1.3 * q, '#ffd0da');
        }
        c.restore();
        T.alpha(0.28, () => poly('#fff', [-a * 0.7, b * 0.2], [-a * 0.1, -b * 0.8], [a * 0.14, -b * 0.8], [-a * 0.46, b * 0.2]));
        for (const [X, Y] of [
          [0, -b - 8],
          [0, b + 8],
          [-a - 8, 0],
          [a + 8, 0]
        ]) {
          dot(X, Y, 4.5, '#ffe9a6');
          dot(X, Y, 2, '#8f7bff');
        }
        c.restore();
      };
      [
        [0.06, 104, 30, 64, 0.1, 1],
        [0.175, 92, 26, 52, 0.07, 0],
        [0.285, 100, 22, 44, 0.04, 2],
        [0.94, 104, 30, 64, -0.1, 2],
        [0.825, 92, 26, 52, -0.07, 1],
        [0.715, 100, 22, 44, -0.04, 0]
      ].forEach(([x, y, a, b, s, k]) => spiegel(x * w, y, a, b, s, k));
      for (let i = 0; i < 50; i++) T.alpha(r() * 0.7, () => dot(r() * w, r() * 200, 0.4 + r(), '#b9a8ff'));
      box(0, 296, w, 64, lin(0, 296, 0, 360, '#02010800', '#020108dd'));
    }
  };
  /* Die Hütte auf Hühnerbeinen. y: Boden, s: Größe, schritt: Bein vor oder zurück (-1 … 1), sitzt: 0 steht hoch, 1 hockt. tuer: 0 zu, 1 offen */
  function huette(T, x, y, s, schritt = 0, tuer = 0, sitzt = 0) {
    const { c, box, lin, poly, line, dot, glow, round, oval } = T,
      bein = 52 * (1 - 0.62 * sitzt);
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    for (const d of [-1, 1]) {
      const fx = d * 24 + d * 3 + schritt * d * 15,
        heb = Math.max(0, schritt * d) * 12,
        knie = [d * 30 + schritt * d * 9, -bein * 0.52 - heb * 0.4];
      line('#a8641a', 8, [d * 22, -bein - 4], knie, [fx, -5 - heb]);
      line('#f2a83a', 5.5, [d * 22, -bein - 4], knie, [fx, -5 - heb]);
      for (const q of [-13, 0, 13]) {
        line('#a8641a', 5.5, [fx, -5 - heb], [fx + q, 1 - heb]);
        line('#f2a83a', 3.4, [fx, -5 - heb], [fx + q, 1 - heb]);
      }
    }
    c.translate(0, -bein);
    c.rotate(schritt * 0.05);
    for (const d of [-1, 1]) oval(d * 22, 0, 13, 9, '#d9c9a8');
    round(-52, -58, 104, 62, 5, lin(-52, 0, 52, 0, '#4a2c16', '#8a5a30', '#4a2c16'));
    for (let i = 0; i < 6; i++) {
      line('#2a160a', 1.6, [-52, -48 + i * 10], [52, -48 + i * 10]);
      dot(-54, -53 + i * 10, 5, '#a8743e');
      dot(-54, -53 + i * 10, 2.5, '#6a4220');
      dot(54, -53 + i * 10, 5, '#a8743e');
      dot(54, -53 + i * 10, 2.5, '#6a4220');
    }
    poly(lin(0, -112, 0, -50, '#3f6a34', '#1f3f22'), [-68, -50], [-8, -112], [20, -106], [68, -50]);
    for (let i = 0; i < 5; i++) line('#7a9a4a', 1.7, [-60 + i * 9, -56 - i * 9.5], [60 - i * 7.5, -56 - i * 9.5]);
    box(28, -108, 13, 30, '#5a4a44');
    box(25, -111, 19, 5, '#7a6a60');
    // Fenster und Tür
    for (const d of [-1, 1]) {
      round(d * 34 - 9, -42, 18, 20, 3, '#2a160a');
      round(d * 34 - 7, -40, 14, 16, 2, lin(0, -40, 0, -24, '#eaff8a', '#8fd63a'));
      glow(d * 34, -32, 24, '#b8ff4a', 0.6);
      line('#2a160a', 1.5, [d * 34, -40], [d * 34, -24]);
      line('#2a160a', 1.5, [d * 34 - 7, -32], [d * 34 + 7, -32]);
    }
    round(-15, -46, 30, 49, [15, 15, 0, 0], '#2a160a');
    if (tuer > 0) {
      round(-12.5, -43, 25, 46, [12.5, 12.5, 0, 0], lin(0, -43, 0, 3, '#f4ffb0', '#9fe04a', '#4a8a1a'));
      glow(0, -18, 60 * tuer, '#c8ff5a', 0.75 * tuer);
    }
    const zu = 1 - tuer;
    if (zu > 0.05) {
      round(-12.5, -43, 25 * zu, 46, [12.5, 3, 0, 0], '#6a3d1c');
      dot(-12.5 + 20 * zu, -19, 1.6, '#e2b64a');
    }
    c.restore();
  }
  for (const id in SZENE) EXTRA['n_' + id] = ({ c, w, m }) => SZENE[id](tool(c), w, m, seeded(77));
  Object.assign(STYLE, {
    n_casanova: {
      felt: ['#a82a5a', '#6f1238', '#33061a'],
      rail: ['#5a2a4a', '#33142c', '#150612'],
      side: ['#c9972f', '#4a300a'],
      trim: '#ffd98a',
      studs: '#ffe9a6',
      light: '#ffc0b0'
    },
    n_capot: {
      felt: ['#2c6a4a', '#123f2b', '#061c13'],
      rail: ['#3a3e4a', '#1a1c24', '#07080b'],
      side: ['#6e3a24', '#1c0c06'],
      trim: '#ffcf7a',
      studs: '#e8b860',
      light: '#ffc98a'
    },
    n_baba: {
      felt: ['#5a7a2c', '#2f4a18', '#132208'],
      rail: ['#6a4a2a', '#3a2412', '#170c05'],
      side: ['#4a2c14', '#120803'],
      wood: 1,
      trim: '#d8ff7a',
      studs: '#ff8a5a',
      light: '#e2ff9a'
    },
    n_raisputin: {
      felt: ['#3a7aa8', '#1b4a70', '#0a2036'],
      rail: ['#c9d6e2', '#7f93a8', '#3a4a5c'],
      side: ['#c9972f', '#4a300a'],
      trim: '#f5dc9a',
      studs: '#ffe9a6',
      light: '#cfe9ff'
    },
    n_caesar: {
      felt: ['#c0344a', '#861426', '#41060f'],
      rail: ['#fbf4e6', '#d9c7a4', '#93805c'],
      side: ['#c9972f', '#5a3a0c'],
      trim: '#ffe29a',
      studs: '#f5c84a',
      light: '#ffdca0'
    },
    n_schatten: {
      felt: ['#33246e', '#180f3c', '#080416'],
      rail: ['#2a2438', '#120e1c', '#040308'],
      side: ['#1c1630', '#030206'],
      trim: '#a58bff',
      led: '#7a4dff',
      light: '#b9a0ff'
    }
  });
  // Bewegung im Raum
  const regen = n => {
    const p = Array.from({ length: n }, () => [Math.random(), Math.random(), 0.8 + Math.random() * 0.6]);
    return (c, W, H, t) => {
      c.strokeStyle = '#cfe4ff';
      c.lineWidth = 0.8;
      c.globalAlpha = 0.38;
      c.beginPath();
      for (const [x, y, v] of p) {
        const Y = ((y + t * 1.5 * v) % 1.1) * H,
          X = ((((x - t * 0.12 * v) % 1) + 1) % 1) * W;
        c.moveTo(X, Y);
        c.lineTo(X - 1.7, Y + 11 * v);
      }
      c.stroke();
      c.globalAlpha = 1;
    };
  };
  const flackern = (punkte, col, gr) => (c, W, H, t) =>
    punkte.forEach(([x, y], i) => licht(c, x * W, y * H, W * gr, col, 0.42 + 0.16 * Math.sin(t * 7 + i * 2.1) + 0.1 * Math.sin(t * 17 + i)));
  Object.assign(LIFE, {
    n_casanova: () => [fall(9, ['#ff5f86', '#e0284f', '#ff9db4'], 0.035, 1.8), twinkle(22, [0.02, 0.98, 0.56, 0.8], ['#ffe9b8', '#ffb46a'], 5)],
    n_capot: () => [regen(46), flackern([[0.86, 0.22]], '#ff2f62', 0.12)],
    n_baba: () => [haze('#b8ff7a'), twinkle(20, [0.02, 0.98, 0.1, 0.62], ['#d8ff6a', '#7fffb0'], 6)],
    n_raisputin: () => [
      fall(30, ['#fff'], 0.05, 1),
      flackern(
        [
          [0.085, 0.46],
          [0.915, 0.46],
          [0.235, 0.44],
          [0.765, 0.44]
        ],
        '#ffb35c',
        0.08
      )
    ],
    n_caesar: () => [fall(10, ['#e0284f', '#ffd76a', '#fff'], 0.045, 1.7), dust(24, '#ffe9b8')],
    n_schatten: () => [twinkle(18, [0.02, 0.98, 0.05, 0.6], ['#8f6bff', '#ff4d7a'], 6), haze('#6a4bd0')]
  });
  root.Nachtraeume = { SZENE, huette, IDS: Object.keys(SZENE).map(k => 'n_' + k) };
})(globalThis);
