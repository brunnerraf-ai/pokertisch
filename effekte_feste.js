/* Siegeffekte an Feiertagen: Weihnachten, Silvester, Ostern, Halloween. Werkzeug siehe effekte.js, gebaut mit fx/bau.py */
(function (root) {
  'use strict';
  const {
      TAU,
      R,
      any,
      many,
      clamp,
      mix,
      ease,
      inout,
      back,
      prall,
      fenster,
      pic,
      glow,
      rauch,
      put,
      add,
      poly,
      lin,
      rad,
      SPADE,
      SUIT,
      BUNT,
      CH,
      chip,
      chip3,
      teile,
      dunkel,
      welle,
      strahlen,
      stern,
      schein,
      zack,
      blitz,
      rufer
    } = root.Effekte.T,
    FX = {};

  /* ---------- Weihnachten: der Schlitten zieht am Mond vorbei, rauscht dicht über den Tisch, Geschenke fallen, ein Baum wächst ---------- */
  FX.fx_xmas = {
    ms: 7600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 6 * u,
        ruf = rufer(E),
        side = E.x > X ? -1 : 1,
        MX = X + side * 14 * u,
        MY = 11 * u,
        NAH = 2.35,
        NAHE = 3.75,
        BAUM = 3.85,
        STERN = 4.85,
        GLITZ = teile(),
        puste = (n, dt, f) => {
          for (let k = n * dt + Math.random(); k >= 1; k--) f();
        };
      const ren = pic('ren', 120, 90, c => {
        c.strokeStyle = '#7a4a26';
        c.lineCap = c.lineJoin = 'round';
        c.lineWidth = 6;
        c.beginPath();
        for (const p of [
          [
            [34, 52],
            [22, 66],
            [12, 62]
          ],
          [
            [42, 54],
            [36, 72],
            [26, 74]
          ],
          [
            [72, 52],
            [84, 64],
            [96, 60]
          ],
          [
            [66, 54],
            [74, 70],
            [86, 74]
          ]
        ])
          p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.stroke();
        c.fillStyle = '#a56a38';
        c.beginPath();
        c.ellipse(52, 46, 25, 13, -0.08, 0, TAU);
        c.fill();
        c.beginPath();
        c.moveTo(66, 44);
        c.lineTo(80, 20);
        c.lineTo(92, 26);
        c.lineTo(76, 54);
        c.fill();
        c.beginPath();
        c.ellipse(93, 23, 13, 8, 0.25, 0, TAU);
        c.fill();
        c.fillStyle = '#f4ecd8';
        c.beginPath();
        c.ellipse(28, 42, 6, 5, 0, 0, TAU);
        c.fill();
        c.strokeStyle = '#e0b878';
        c.lineWidth = 3;
        c.beginPath();
        for (const p of [
          [
            [84, 16],
            [80, 2]
          ],
          [
            [82, 9],
            [72, 4]
          ],
          [
            [90, 15],
            [94, 1]
          ],
          [
            [92, 8],
            [102, 4]
          ]
        ])
          p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.stroke();
        c.fillStyle = '#2a160c';
        c.beginPath();
        c.arc(92, 20, 2, 0, TAU);
        c.arc(105, 24, 3.2, 0, TAU);
        c.fill();
        c.strokeStyle = '#c8202f';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(70, 34);
        c.lineTo(80, 42);
        c.stroke();
      });
      const sled = pic('sled', 170, 120, c => {
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 6;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(14, 106);
        c.lineTo(132, 106);
        c.quadraticCurveTo(162, 104, 156, 82);
        c.moveTo(44, 90);
        c.lineTo(42, 106);
        c.moveTo(108, 90);
        c.lineTo(110, 106);
        c.stroke();
        c.fillStyle = '#8a5a30';
        c.beginPath();
        c.arc(42, 40, 27, 0, TAU);
        c.fill();
        c.beginPath();
        c.moveTo(34, 20);
        c.lineTo(50, 20);
        c.lineTo(56, 6);
        c.lineTo(28, 6);
        c.fill();
        for (const [x, y, k] of [
          [24, 12, '#2f9e63'],
          [48, 4, '#f2c14e']
        ]) {
          c.fillStyle = k;
          c.fillRect(x, y, 18, 15);
          c.fillStyle = '#fff';
          c.fillRect(x + 7, y, 4, 15);
        }
        c.fillStyle = '#d3202f';
        c.beginPath();
        c.ellipse(98, 50, 20, 25, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#f3c9a5';
        c.beginPath();
        c.arc(102, 24, 11, 0, TAU);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.ellipse(105, 33, 12, 10, 0, 0, TAU);
        c.fill();
        c.fillRect(86, 12, 30, 7);
        c.fillStyle = '#d3202f';
        c.beginPath();
        c.moveTo(87, 13);
        c.quadraticCurveTo(94, -6, 74, 2);
        c.lineTo(115, 13);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(76, 3, 5, 0, TAU);
        c.fill();
        c.fillStyle = '#2a160c';
        c.beginPath();
        c.arc(108, 23, 1.6, 0, TAU);
        c.fill();
        c.strokeStyle = '#d3202f';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(104, 46);
        c.lineTo(126, 50);
        c.stroke();
        const g = c.createLinearGradient(0, 56, 0, 96);
        g.addColorStop(0, '#e8374a');
        g.addColorStop(1, '#8a0f1c');
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(6, 46);
        c.quadraticCurveTo(10, 66, 26, 64);
        c.lineTo(112, 64);
        c.quadraticCurveTo(130, 64, 134, 46);
        c.quadraticCurveTo(150, 60, 138, 82);
        c.quadraticCurveTo(132, 94, 112, 94);
        c.lineTo(32, 94);
        c.quadraticCurveTo(4, 92, 6, 46);
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(24, 72);
        c.lineTo(122, 72);
        c.stroke();
      });
      const paket = k =>
        pic('gift' + k, 60, 60, c => {
          const [a, b] = [
            ['#d3202f', '#ffe08a'],
            ['#1f7a48', '#fff'],
            ['#2f6fd0', '#ffe08a'],
            ['#f2c14e', '#d3202f'],
            ['#8f4fc8', '#fff']
          ][k];
          c.fillStyle = a;
          c.fillRect(8, 22, 44, 34);
          c.fillStyle = '#0002';
          c.fillRect(8, 48, 44, 8);
          c.fillStyle = a;
          c.fillRect(5, 16, 50, 11);
          c.fillStyle = '#fff3';
          c.fillRect(5, 16, 50, 3);
          c.fillStyle = b;
          c.fillRect(26, 16, 8, 40);
          c.strokeStyle = b;
          c.lineWidth = 5;
          c.beginPath();
          c.ellipse(21, 10, 9, 5, 0.5, 0, TAU);
          c.ellipse(39, 10, 9, 5, -0.5, 0, TAU);
          c.stroke();
        });
      const nadel = pic('tanne', 420, 560, c => {
        c.fillStyle = lin(c, 180, 0, 240, 0, [
          [0, '#4a2a14'],
          [0.5, '#8a5a30'],
          [1, '#4a2a14']
        ]);
        c.fillRect(186, 470, 48, 80);
        for (let r = 5; r >= 0; r--) {
          const y0 = 24 + r * 68,
            w = 62 + r * 27,
            y1 = y0 + 128;
          for (const [dy, f] of [
            [7, '#0b2e1c'],
            [0, null]
          ]) {
            c.fillStyle =
              f
              || lin(c, 210 - w, y0, 210 + w, y1, [
                [0, '#4fc07a'],
                [0.45, '#1f7a48'],
                [1, '#0f4a2c']
              ]);
            c.beginPath();
            c.moveTo(210, y0 + dy);
            c.quadraticCurveTo(210 + w * 0.42, y0 + 80 + dy, 210 + w, y1 + dy);
            for (let k = 0; k < 6; k++) {
              const x0 = 210 + w - (k * w) / 3,
                x1 = 210 + w - ((k + 1) * w) / 3;
              c.quadraticCurveTo((x0 + x1) / 2, y1 + 22 + dy - Math.abs(k - 2.5) * 3, x1, y1 + dy + 4);
            }
            c.quadraticCurveTo(210 - w * 0.42, y0 + 80 + dy, 210, y0 + dy);
            c.fill();
          }
          c.strokeStyle = '#ffffffd0';
          c.lineWidth = 7;
          c.lineCap = 'round';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.moveTo(210 + s * w * 0.97, y1 - 3);
            c.quadraticCurveTo(210 + s * w * 0.74, y1 - 26, 210 + s * w * 0.56, y1 - 40);
            c.stroke();
          }
        }
      });
      const KUG = [];
      for (let r = 0; r < 6; r++)
        for (let k = 0; k <= 2 + r; k++) {
          const q = ((k + 0.5) / (3 + r)) * 2 - 1;
          KUG.push([
            q * (52 + r * 27) * 0.82,
            24 + r * 68 + 104 - Math.abs(q) * 5 - 280,
            ['#ff4d5d', '#ffd24d', '#5dc8ff', '#ff8fd0', '#ffffff'][(r * 2 + k) % 5],
            R(0, 6),
            r
          ]);
        }
      const FL = many(150, i => ({
          x: R(-0.1, 1.1) * W,
          y: R(-1, 1) * H,
          z: i % 3,
          p: R(0, 6),
          r: [0.22, 0.4, 0.8][i % 3] * R(0.7, 1.3) * u,
          v: [7, 12, 20][i % 3] * u
        })),
        ZIEL = E.seats.length
          ? E.seats
          : [
              [14, 14],
              [30, 9],
              [70, 9],
              [86, 14]
            ].map(([x, y], i) => ({ i, x: (x / 100) * W, y: (y / 46) * H }));
      const nahX = t => mix(side > 0 ? W + 70 * u : -70 * u, side > 0 ? -95 * u : W + 95 * u, (t - NAH) / (NAHE - NAH)),
        G = ZIEL.filter(z => Math.abs(z.x - X) > 13 * u)
          .map((z, i) => ({
            x: z.x,
            y: z.y,
            i: z.i,
            k: i % 5,
            s: 5 * u,
            at: NAH + (NAHE - NAH) * clamp(side > 0 ? (W + 70 * u - z.x) / (W + 165 * u) : (z.x + 70 * u) / (W + 165 * u)) + 0.02,
            w: R(-3, 3)
          }))
          .concat(
            many(11, i => ({
              x: E.x + (i - 5) * 3.3 * u,
              y: E.y + R(1, 4) * u,
              k: i % 5,
              s: R(3.6, 5.4) * u,
              at: NAH + 0.45 + i * 0.06,
              w: R(-4, 4),
              da: 1
            }))
          );
      const gespann = (c, x, y, s, d, t) => {
        c.save();
        c.translate(x, y);
        c.scale(d * s, s);
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 0.3 * u;
        c.beginPath();
        c.moveTo(7 * u, -0.5 * u);
        c.quadraticCurveTo(16 * u, 1.5 * u, 43 * u, -0.8 * u);
        c.stroke();
        c.drawImage(sled, -9.5 * u, -7 * u, 17 * u, 12 * u);
        for (let i = 0; i < 4; i++) {
          const g = Math.sin(t * 13 + i * 2.1);
          c.save();
          c.translate((13 + i * 9) * u, -1.5 * u + g * 0.5 * u);
          c.rotate(g * 0.09);
          c.drawImage(ren, -4.8 * u, -4 * u, 10 * u, 7.5 * u);
          if (i === 3) {
            c.fillStyle = '#ff2a3a';
            c.beginPath();
            c.arc(4 * u, -2 * u, 0.65 * u, 0, TAU);
            c.fill();
            add(c, () => glow(c, 4 * u, -2 * u, 3.6 * u, '#ff3a4a', 0.8 + 0.2 * Math.sin(t * 9)));
          }
          c.restore();
        }
        c.restore();
      };
      return (c, t, dt) => {
        const a = fenster(t, 0, 7.3, 0.4, 0.8),
          wd = t > NAH ? clamp((t - NAH) * 2) * clamp((NAHE + 0.5 - t) * 1.5) : 0;
        if (a > 0) {
          c.globalAlpha = 0.6 * a;
          c.fillStyle = lin(c, 0, 0, 0, H, [
            [0, '#060d2e'],
            [0.6, '#0d2250'],
            [1, '#16336a']
          ]);
          c.fillRect(0, 0, W, H);
          c.globalAlpha = 1;
        }
        ruf('b', t, 0.8, 'blick', { x: MX, y: MY });
        ruf('f', t, 1, 'gefuehl', { k: 'wow', ms: 1300 });
        ruf('b1', t, NAH - 0.05, 'blick', { x: side > 0 ? W : 0, y: H * 0.4 });
        ruf('w', t, NAH + 0.1, 'wind', { d: -side, s: 1.5, ms: 1300 });
        ruf('n', t, NAH + 0.4, 'beben', { s: 0.9 * u, ms: 700 });
        ruf('b2', t, NAH + 0.7, 'blick', { x: side > 0 ? 0 : W, y: H * 0.4 });
        for (const g of G)
          if (!g.da) {
            ruf('h' + g.i, t, g.at + 0.42, 'huepf', { x: g.x, y: g.y - 10 * u, h: 1.8 * u, ms: 260, i: g.i });
            ruf('e' + g.i, t, g.at + 0.5, 'gefuehl', { i: g.i, k: '🎁', ms: 1500 });
          }
        ruf('b3', t, BAUM, 'blick', { x: X, y: Y });
        ruf('s', t, STERN, 'beben', { s: 0.6 * u, ms: 350 });
        ruf('sf', t, STERN, 'farbe', { f: 'sepia(.4) saturate(1.800) brightness(1.200)', ms: 1800 });
        // Polarlicht, Mond, kleiner Schlitten davor
        add(c, () => {
          for (let k = 0; k < 3; k++)
            for (let i = 0; i < 26; i++) {
              const x = (i / 25) * W,
                y = (6 + k * 3.5) * u + Math.sin(i * 0.5 + t * (0.8 + k * 0.3) + k * 2) * 2.6 * u;
              c.globalAlpha = a * 0.1 * (1 + Math.sin(i * 0.9 - t * 1.7 + k));
              c.drawImage(
                pic('polar' + k, 4, 64, z => {
                  const f = ['#3dffb0', '#5dc8ff', '#c79bff'][k];
                  z.fillStyle = lin(z, 0, 0, 0, 64, [
                    [0, f + '00'],
                    [0.5, f],
                    [1, f + '00']
                  ]);
                  z.fillRect(0, 0, 4, 64);
                }),
                x - 2.2 * u,
                y - 6 * u,
                4.4 * u,
                12 * u
              );
            }
          c.globalAlpha = 1;
        });
        const m = back((t - 0.2) / 0.8) * a * clamp((BAUM + 0.4 - t) * 2.5);
        if (m > 0) {
          add(c, () => glow(c, MX, MY, 24 * u, '#cfe0ff', 0.6 * m));
          c.globalAlpha = m;
          c.fillStyle = rad(c, MX - 2 * u, MY - 2 * u, 1 * u, 11 * u, [
            [0, '#fffef4'],
            [0.7, '#f3ecd0'],
            [1, '#d8cfae']
          ]);
          c.beginPath();
          c.arc(MX, MY, 8.5 * u, 0, TAU);
          c.fill();
          c.fillStyle = '#c9bf9c70';
          for (const [x, y, r] of [
            [-3, -2, 1.6],
            [2.5, 1.5, 2.2],
            [-1, 4, 1.2],
            [4, -4, 1]
          ]) {
            c.beginPath();
            c.arc(MX + x * u, MY + y * u, r * u, 0, TAU);
            c.fill();
          }
          c.globalAlpha = 1;
        }
        const fl = o => {
          c.fillStyle = '#fff';
          for (const f of FL) {
            if (f.z !== o) continue;
            const y = (f.y + t * f.v + 2 * H) % (1.1 * H),
              x = f.x + Math.sin(t * 1.3 + f.p) * 2 * u - side * wd * 26 * u * (f.z + 1) * 0.5;
            c.globalAlpha = a * [0.55, 0.8, 0.9][o];
            if (o === 2)
              c.drawImage(
                pic('flocke', 40, 40, k => {
                  k.fillStyle = rad(k, 20, 20, 0, 19, [
                    [0, '#ffffff'],
                    [0.5, '#ffffffc0'],
                    [1, '#ffffff00']
                  ]);
                  k.fillRect(0, 0, 40, 40);
                }),
                x - f.r * 1.5,
                y - f.r * 1.5,
                f.r * 3,
                f.r * 3
              );
            else {
              c.beginPath();
              c.arc(x, y, f.r, 0, TAU);
              c.fill();
            }
          }
          c.globalAlpha = 1;
        };
        fl(0);
        if (t > 0.55 && t < 2.4) {
          const q = (t - 0.55) / 1.75,
            x = mix(MX - side * 62 * u, MX + side * 72 * u, q),
            y = MY + 1 * u - Math.sin(q * Math.PI) * 3.5 * u + Math.sin(t * 5) * 0.5 * u;
          puste(60, dt, () => GLITZ.neu({ x: x - side * R(0, 5) * u, y: y + R(0, 2) * u, vy: R(2, 6) * u, l: R(0.5, 1), s: R(0.4, 0.9) * u }));
          gespann(c, x, y, 0.5, side, t);
        }
        fl(1);
        // Baum wächst aus dem Tisch
        const bq = back((t - BAUM) / 0.95),
          be = clamp((7.15 - t) * 1.7);
        if (t > BAUM - 0.3 && be > 0) {
          const h = 21 * u,
            z = h / 560,
            by = Y + 1.5 * u - h / 2;
          add(c, () => {
            glow(c, X, by, 26 * u, '#ffd98a', 0.55 * clamp((t - BAUM + 0.3) * 2) * be);
            for (let i = 0; i < 46; i++) {
              const q = (t - BAUM + 0.3) * 0.9 - i * 0.012;
              if (q < 0 || q > 1.15) continue;
              const w = q * 13,
                r = (15 - q * 12.5) * u;
              glow(c, X + Math.cos(w) * r, Y - q * h, (1.7 - i * 0.025) * u, '#ffe08a', (1 - i / 46) * be);
            }
          });
          if (bq > 0.02) {
            c.save();
            c.globalAlpha = be;
            c.translate(X, Y + 1.5 * u);
            c.rotate(Math.sin(t * 9) * 0.03 * clamp(1.3 - (t - BAUM) * 0.8));
            c.scale(z * bq, z * bq * (1 + 0.06 * Math.sin((t - BAUM) * 12) * clamp(1.2 - (t - BAUM))));
            c.drawImage(nadel, -210, -550);
            c.translate(0, -270);
            for (const [x, y, k, p, r] of KUG) {
              const o = clamp((t - BAUM - 0.45 - (5 - r) * 0.06) * 6);
              if (!o) continue;
              c.fillStyle = rad(c, x - 4, y - 4, 1, 14, [
                [0, '#ffffff'],
                [0.35, k],
                [1, k]
              ]);
              c.beginPath();
              c.arc(x, y, 10.5 * o, 0, TAU);
              c.fill();
              if (t > STERN) add(c, () => glow(c, x, y, 34, k, 0.55 + 0.45 * Math.sin(t * 7 + p)));
            }
            c.restore();
            const sy = Y + 1.5 * u - 548 * z * bq,
              so = back((t - STERN + 0.1) / 0.3) * be;
            if (so > 0) {
              add(c, () => {
                strahlen(c, X, sy, 14, 34 * u, 0.05, '#ffe08a', 0.55 * so, t * 0.7);
                glow(c, X, sy, 12 * u, '#fff0b0', so);
                glow(c, X, sy, 40 * u, '#ffe9a8', 0.75 * clamp(1 - (t - STERN) / 0.35));
              });
              c.fillStyle = lin(c, X, sy - 3 * u, X, sy + 3 * u, [
                [0, '#fffbe0'],
                [1, '#f2b41c']
              ]);
              c.beginPath();
              for (let i = 0; i < 10; i++) {
                const w = (i / 10) * TAU - Math.PI / 2,
                  r = (i % 2 ? 1.3 : 3.1) * u * so;
                c[i ? 'lineTo' : 'moveTo'](X + Math.cos(w) * r, sy + Math.sin(w) * r);
              }
              c.closePath();
              c.fill();
            }
          }
        }
        // Geschenke
        for (const g of G) {
          const q = (t - g.at) / 0.42,
            e = clamp((g.da ? 6.9 : 6.3) - t, 0, 0.4) * 2.5;
          if (q < 0 || e <= 0) continue;
          const k = Math.min(1, q),
            y = mix(-8 * u, g.y - (g.da ? 0 : 4.5 * u), g.da ? k * k : k),
            hop = q > 1 ? Math.abs(Math.sin((q - 1) * 3.4)) * Math.exp(-(q - 1) * 1.5) * 4 * u : 0;
          put(c, paket(g.k), g.x + (1 - k) * side * 9 * u, y - hop, g.s, (1 - k) * g.w, 1, 1, e);
          if (q > 1 && q < 1.7)
            for (let i = 0; i < 5; i++) rauch(c, g.x + (i - 2) * 1.8 * u, y + 2 * u, (1.5 + (q - 1) * 3) * u, '#ffffff', 0.8 * (1 - (q - 1) / 0.7));
        }
        // Schlitten dicht an der Kamera
        if (t > NAH && t < NAHE) {
          const x = nahX(t),
            y = H * 0.4 + Math.sin(t * 5) * 1.2 * u;
          puste(170, dt, () =>
            GLITZ.neu({
              x: x + side * R(4, 30) * u,
              y: y + R(-8, 12) * u,
              vx: side * R(5, 20) * u,
              vy: R(-3, 9) * u,
              l: R(0.6, 1.3),
              s: R(0.8, 2) * u
            })
          );
          gespann(c, x, y, 2.1, -side, t);
        }
        fl(2);
        add(c, () => GLITZ.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 1.5, q < 0.5 ? '#fff0b0' : '#ffc83a', 1 - q)));
        // Kugeln am Baum werden zu Chips für den Gewinner
        for (let i = 0; i < 24; i++) {
          const q = (t - STERN - 0.35 - i * 0.035) / 0.7;
          if (q <= 0 || q > 1.4) continue;
          const p = Math.min(1, q),
            b = KUG[i % KUG.length];
          chip3(
            c,
            mix(X + b[0] * 0.0375 * u, E.x + ((i % 5) - 2) * 1.5 * u, inout(p)),
            mix(Y - 9 * u + b[1] * 0.0375 * u, E.y, p) - Math.sin(p * Math.PI) * 8 * u,
            1.6 * u,
            CH[i % 5],
            t * 8 + i,
            clamp((1.4 - q) * 4)
          );
        }
        schein(c, E, fenster(t, STERN + 0.5, 7.2, 0.4, 0.8));
        // Eisblumen am Rand
        const ei = fenster(t, 0.5, 6.9, 1.4, 0.8);
        if (ei > 0) {
          c.globalAlpha = 0.6 * ei;
          c.drawImage(
            pic('frost', 480, 220, (k, w, h) => {
              k.strokeStyle = '#e8f6ff';
              k.lineCap = 'round';
              for (const [x, y, d] of [
                [0, 0, 0.7],
                [w, 0, 2.4],
                [0, h, -0.7],
                [w, h, -2.4]
              ])
                for (let i = -3; i <= 3; i++) {
                  const v = d + i * 0.2,
                    l = 78 - Math.abs(i) * 13;
                  const ast = (x0, y0, w0, l0, n) => {
                    const x1 = x0 + Math.cos(w0) * l0,
                      y1 = y0 + Math.sin(w0) * l0;
                    k.lineWidth = n * 0.55;
                    k.globalAlpha = 0.25 + n * 0.18;
                    k.beginPath();
                    k.moveTo(x0, y0);
                    k.lineTo(x1, y1);
                    k.stroke();
                    if (n > 1)
                      for (let z = 1; z <= 4; z++)
                        for (const s of [-1, 1]) ast(mix(x0, x1, z / 5), mix(y0, y1, z / 5), w0 + s * 0.95, l0 * (0.38 - z * 0.05), n - 1);
                  };
                  ast(x, y, v, l, 3);
                }
            }),
            0,
            0,
            W,
            H
          );
          c.globalAlpha = 1;
        }
      };
    }
  };

  /* ---------- Silvester: Countdown an der großen Uhr, Korken knallen, das neue Jahr steht als Feuerwerk am Himmel ---------- */
  FX.fx_midnight = {
    ms: 8200,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = Math.max(14.5 * u, E.py - 4 * u),
        ruf = rufer(E),
        NULL = 3,
        JAHR = 4.15,
        d = new Date(),
        jahr = String(d.getFullYear() + (d.getMonth() > 5 ? 1 : 0)),
        F = teile(),
        SEK = teile(),
        KON = many(120, i => ({ x: R(0, W), y: -R(0, 26) * u, v: R(9, 19) * u, k: any(BUNT), p: R(0, 6), s: R(0.6, 1.3) * u })),
        puste = (n, dt, f) => {
          for (let k = n * dt + Math.random(); k >= 1; k--) f();
        };
      const PUNKT = (() => {
        const v = document.createElement('canvas');
        v.width = 240;
        v.height = 90;
        const c = v.getContext('2d', { willReadFrequently: true });
        c.font = '700 96px "Barlow Condensed","Roboto Condensed",sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#fff';
        c.fillText(jahr, 120, 49);
        const D = c.getImageData(0, 0, 240, 90).data,
          L = [];
        for (let y = 2; y < 90; y += 5)
          for (let x = 2; x < 240; x += 5) if (D[(y * 240 + x) * 4 + 3] > 120) L.push([(x - 120) / 240, (y - 45) / 240, R(0, 6), R(0, 0.25)]);
        return L;
      })();
      const RAK = many(17, i => ({
          at: 3.3 + i * 0.14 + (i > 3 ? 0.75 : 0),
          x: (i % 2 ? R(0.05, 0.2) : R(0.8, 0.95)) * W,
          y: R(0.1, 0.5) * H,
          r: R(9, 17) * u,
          k: ['#ffd24d', '#ff5d7a', '#6fe0ff', '#9dff8a', '#d69bff', '#ffffff'][i % 6],
          k2: ['#ff8a3d', '#ffd24d', '#ffffff', '#ffe14d', '#6fe0ff', '#ff5d7a'][i % 6],
          art: i % 4,
          w: R(0, 6)
        })),
        KORK = [-1, 1].map(s => ({ s, x: X + s * 41 * u, y: H + 1 * u, a: -Math.PI / 2 - s * 0.55 }));
      const flasche = pic('sekt', 120, 380, c => {
        c.fillStyle = lin(c, 10, 0, 110, 0, [
          [0, '#0c2a18'],
          [0.3, '#3a8a5a'],
          [0.5, '#1d5a38'],
          [1, '#07180e']
        ]);
        c.beginPath();
        c.moveTo(42, 20);
        c.lineTo(78, 20);
        c.lineTo(80, 120);
        c.bezierCurveTo(84, 170, 110, 180, 110, 230);
        c.lineTo(110, 372);
        c.lineTo(10, 372);
        c.lineTo(10, 230);
        c.bezierCurveTo(10, 180, 36, 170, 40, 120);
        c.fill();
        c.fillStyle = lin(c, 36, 0, 84, 0, [
          [0, '#8a560a'],
          [0.4, '#fff0b0'],
          [1, '#a8690c']
        ]);
        c.beginPath();
        c.moveTo(38, 14);
        c.lineTo(82, 14);
        c.lineTo(84, 126);
        c.lineTo(36, 126);
        c.fill();
        c.fillStyle = '#fff6df';
        c.beginPath();
        c.roundRect(14, 238, 92, 88, 6);
        c.fill();
        c.strokeStyle = '#c98a16';
        c.lineWidth = 4;
        c.stroke();
        c.save();
        c.translate(60, 282);
        c.scale(2.6, 2.6);
        c.fillStyle = '#15181d';
        c.fill(SUIT[0]);
        c.restore();
      });
      const glas = pic('sektglas', 90, 230, c => {
        c.fillStyle = '#ffffff30';
        c.strokeStyle = '#eaf6ff';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(18, 8);
        c.bezierCurveTo(14, 90, 26, 130, 45, 136);
        c.bezierCurveTo(64, 130, 76, 90, 72, 8);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = lin(c, 0, 30, 0, 130, [
          [0, '#fff2b0'],
          [1, '#f2b92c']
        ]);
        c.beginPath();
        c.moveTo(20, 34);
        c.bezierCurveTo(20, 96, 30, 124, 45, 130);
        c.bezierCurveTo(60, 124, 70, 96, 70, 34);
        c.fill();
        c.fillStyle = '#fffbe8';
        c.beginPath();
        c.ellipse(45, 34, 25, 6, 0, 0, TAU);
        c.fill();
        c.strokeStyle = '#eaf6ff';
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(45, 136);
        c.lineTo(45, 214);
        c.stroke();
        c.beginPath();
        c.ellipse(45, 218, 26, 6, 0, 0, TAU);
        c.stroke();
        c.strokeStyle = '#ffffffb0';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(28, 20);
        c.quadraticCurveTo(27, 80, 36, 112);
        c.stroke();
      });
      const uhr = pic('turmuhr', 520, 520, c => {
        c.translate(260, 260);
        c.fillStyle = lin(c, -250, -250, 250, 250, [
          [0, '#fff3b8'],
          [0.35, '#d79a1e'],
          [0.6, '#ffe58a'],
          [1, '#7a4d08']
        ]);
        c.beginPath();
        c.arc(0, 0, 254, 0, TAU);
        c.fill();
        c.fillStyle = '#5a3806';
        c.beginPath();
        c.arc(0, 0, 226, 0, TAU);
        c.fill();
        c.fillStyle = rad(c, 0, 0, 20, 226, [
          [0, '#ffffff'],
          [0.75, '#fff6df'],
          [1, '#e8d8a8']
        ]);
        c.beginPath();
        c.arc(0, 0, 219, 0, TAU);
        c.fill();
        c.fillStyle = '#1b1650';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '700 44px Georgia,serif';
        ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((z, i) => {
          const a = (i / 12) * TAU;
          c.save();
          c.rotate(a);
          c.fillText(z, 0, -168);
          c.restore();
        });
        c.strokeStyle = '#1b1650';
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * TAU;
          c.lineWidth = i % 5 ? 3 : 8;
          c.beginPath();
          c.moveTo(Math.sin(a) * 212, -Math.cos(a) * 212);
          c.lineTo(Math.sin(a) * (i % 5 ? 203 : 198), -Math.cos(a) * (i % 5 ? 203 : 198));
          c.stroke();
        }
      });
      const zahl = (c, s, q, y, g = 19) => {
        const z = 2.3 - 1.3 * ease(q * 3.2);
        c.save();
        c.translate(X, y);
        c.scale(z, z);
        c.globalAlpha = clamp(q * 8) * clamp((1 - q) * 4);
        c.font = `700 ${g * u}px "Barlow Condensed","Roboto Condensed",sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.lineJoin = 'round';
        c.strokeStyle = '#12174a';
        c.lineWidth = g * 0.15 * u;
        c.strokeText(s, 0, 0.6 * u);
        c.fillStyle = lin(c, 0, -g * 0.45 * u, 0, g * 0.45 * u, [
          [0, '#fffbe0'],
          [0.5, '#ffd24d'],
          [1, '#c07f10']
        ]);
        c.fillText(s, 0, 0.6 * u);
        c.restore();
      };
      return (c, t, dt) => {
        const nacht = fenster(t, 0, 7.9, 0.5, 0.9);
        if (nacht > 0) {
          c.globalAlpha = 0.74 * nacht;
          c.fillStyle = lin(c, 0, 0, 0, H, [
            [0, '#050820'],
            [1, '#1a1446']
          ]);
          c.fillRect(0, 0, W, H);
          c.globalAlpha = 1;
        }
        for (let i = 0; i < 3; i++) {
          ruf('b' + i, t, i + 0.02, 'beben', { s: (0.35 + i * 0.35) * u, ms: 260 });
          ruf('h' + i, t, i + 0.02, 'huepf', { x: X, y: Y, h: (0.8 + i * 0.8) * u, ms: 260 });
        }
        ruf('bl', t, 0.1, 'blick', { x: X, y: Y });
        ruf('n', t, NULL, 'beben', { s: 1.8 * u, ms: 700 });
        ruf('nh', t, NULL, 'huepf', { x: X, y: Y, h: 5 * u, ms: 650 });
        ruf('f', t, NULL + 0.1, 'gefuehl', { k: '🥳', ms: 2600 });
        ruf('f2', t, JAHR + 0.5, 'gefuehl', { k: 'wow', ms: 2300 });
        ruf('bo', t, JAHR - 0.1, 'blick', { x: X, y: 0 });
        RAK.forEach((r, i) => {
          if (i % 3 === 0)
            ruf('l' + i, t, r.at + 0.45, 'farbe', {
              f: `sepia(.6) saturate(2.200) hue-rotate(${[0, 300, 150, 70, 230, 0][i % 6]}deg) brightness(1.250)`,
              ms: 620,
              x: r.x,
              y: r.y,
              v: 900
            });
        });
        // Uhr mit Pendelschlag
        const da = clamp(t * 4) * clamp((NULL + 0.45 - t) * 4);
        if (da > 0) {
          const s = Math.min(3, Math.floor(t) + ease((t % 1) * 6)),
            an = -0.42 * (1 - s / 3),
            r = 14.5 * u * (0.75 + 0.25 * back(t / 0.5)) * (1 + 0.045 * clamp(1 - (t % 1) * 4)) * (t > NULL ? 1 + (t - NULL) * 2.5 : 1);
          add(c, () => glow(c, X, Y, r * 2, '#ffd98a', 0.5 * da));
          c.save();
          c.globalAlpha = da;
          c.translate(X, Y);
          c.drawImage(uhr, -r, -r, 2 * r, 2 * r);
          c.lineCap = 'round';
          for (const [a, l, w, k] of [
            [an / 12, 0.46, 0.075, '#1b1650'],
            [an, 0.68, 0.05, '#1b1650'],
            [(t * TAU) / 3 - 0.02, 0.74, 0.016, '#d3202f']
          ]) {
            c.strokeStyle = k;
            c.lineWidth = w * r;
            c.beginPath();
            c.moveTo(-Math.sin(a) * r * 0.12, Math.cos(a) * r * 0.12);
            c.lineTo(Math.sin(a) * r * l, -Math.cos(a) * r * l);
            c.stroke();
          }
          c.fillStyle = '#d3202f';
          c.beginPath();
          c.arc(0, 0, r * 0.055, 0, TAU);
          c.fill();
          c.restore();
        }
        for (let i = 0; i < 3; i++) welle(c, X, Y, (t - i) / 0.8, (24 + i * 9) * u, 1.3 * u, '#ffe08a');
        if (t < NULL) zahl(c, 3 - Math.floor(t), t % 1, Y);
        else if (t < JAHR + 0.1) zahl(c, 'PROSIT!', (t - NULL) / (JAHR + 0.1 - NULL), Y, 17);
        add(c, () => {
          glow(c, X, Y, 64 * u, '#fff3c8', t > NULL ? 1 - (t - NULL) / 0.4 : 0);
        });
        for (let i = 0; i < 3; i++) welle(c, X, Y, (t - NULL - i * 0.13) / 0.8, 66 * u, 2.6 * u, '#ffe08a', 0.7);
        // Raketen in vier Formen
        add(c, () => {
          for (const b of RAK) {
            const a = t - b.at - 0.45;
            if (a < -0.45 || a > 1.9) continue;
            if (a < 0) {
              const y = mix(b.y, H, (-a / 0.45) ** 1.3);
              glow(c, b.x, y, 1.6 * u, '#fff0c0', 1);
              if (Math.random() < 60 * dt) F.neu({ x: b.x, y, vx: R(-1, 1) * u, vy: R(2, 8) * u, l: 0.5, s: 0.8 * u, c: '#ffb04a' });
              continue;
            }
            const q = 1 - Math.exp(-a * 3.4),
              f = clamp(1.8 - a),
              n = 26;
            if (a < 0.13) glow(c, b.x, b.y, b.r * 1.5, b.k, 0.8);
            for (let j = 0; j < n * 2; j++) {
              const w = b.w + (j / n) * TAU,
                inn = j >= n,
                h =
                  b.art === 1
                    ? (() => {
                        const z = (j / (n * 2)) * TAU;
                        return [(16 * Math.sin(z) ** 3) / 16, -(13 * Math.cos(z) - 5 * Math.cos(2 * z) - 2 * Math.cos(3 * z) - Math.cos(4 * z)) / 16];
                      })()
                    : b.art === 2
                      ? [Math.cos(w), Math.sin(w) * 0.3 + (inn ? 0.3 : -0.3) * Math.cos(w)]
                      : [Math.cos(w) * (inn ? 0.56 : 1), Math.sin(w) * (inn ? 0.56 : 1)],
                fall = b.art === 3 ? a * a * 9 * u : a * a * 3 * u,
                x = b.x + h[0] * b.r * q,
                y = b.y + h[1] * b.r * q + fall,
                fz = b.art === 3 ? 0.5 + 0.5 * Math.sin(t * 40 + j) : 1;
              if (b.art === 3) {
                c.globalAlpha = f * 0.5;
                c.strokeStyle = '#ffcf6a';
                c.lineWidth = 0.25 * u;
                c.beginPath();
                c.moveTo(b.x + h[0] * b.r * q * 0.75, b.y + h[1] * b.r * q * 0.75 + fall * 0.45);
                c.lineTo(x, y);
                c.stroke();
                c.globalAlpha = 1;
              }
              glow(c, x, y, (inn ? 0.9 : 1.15) * u, b.art === 3 ? '#ffd86a' : inn ? b.k2 : b.k, f * fz);
            }
          }
        });
        // Das neue Jahr aus Lichtpunkten
        const j = t - JAHR;
        dunkel(c, E, '5,6,24', 0.55 * fenster(j, -0.2, 3.5, 0.3, 0.5));
        if (j > -0.45 && j < 3.6)
          add(c, () => {
            if (j < 0) {
              glow(c, X, mix(Y, H, (-j / 0.45) ** 1.3), 2.4 * u, '#ffffff', 1);
              return;
            }
            glow(c, X, Y, 44 * u, '#ffe0a0', clamp(1 - j / 0.35));
            const q = back(j / 0.55),
              f = clamp((3.5 - j) * 1.3),
              B = 62 * u;
            for (const [x, y, p, v] of PUNKT) {
              const s = 0.75 + 0.25 * Math.sin(t * 9 + p),
                e = clamp(j - 2.4 - v) ** 2 * 30 * u;
              const px = X + x * B * q,
                py = Y - 1 * u + y * B * q + e,
                k = y < -0.07 ? '#ff7a9a' : y < 0.06 ? '#ffd24d' : '#6fe0ff';
              glow(c, px, py, 1.5 * u * s, k, f * 0.75);
              c.globalAlpha = f;
              c.fillStyle = y < -0.07 ? '#ffd0dc' : y < 0.06 ? '#fff3c0' : '#d8f8ff';
              c.beginPath();
              c.arc(px, py, 0.36 * u * s, 0, TAU);
              c.fill();
              c.globalAlpha = 1;
            }
            c.globalAlpha = 1;
          });
        // Korken und Sektfontänen
        for (const k of KORK) {
          const da2 = ease((t - NULL + 0.55) / 0.4) * clamp((6.6 - t) * 2);
          if (da2 <= 0) continue;
          const wk = t < NULL ? Math.sin(t * 50) * 0.04 : 0,
            mx = k.x + Math.cos(k.a) * 19 * u,
            my = k.y + Math.sin(k.a) * 19 * u;
          c.save();
          c.translate(k.x, k.y + (1 - da2) * 26 * u);
          c.rotate(k.a + Math.PI / 2 + wk);
          c.drawImage(flasche, -3.3 * u, -20 * u, 6.6 * u, 20.9 * u);
          if (t < NULL) {
            c.fillStyle = '#d8b07a';
            c.beginPath();
            c.roundRect(-1.3 * u, -22.2 * u, 2.6 * u, 2.7 * u, 0.8 * u);
            c.fill();
          }
          c.restore();
          const q = t - NULL;
          if (q > 0 && q < 1.5) {
            const x = mx + Math.cos(k.a) * 62 * u * q,
              y = my + Math.sin(k.a) * 62 * u * q + 34 * u * q * q;
            c.save();
            c.translate(x, y);
            c.rotate(q * 14 * k.s);
            c.fillStyle = '#d8b07a';
            c.beginPath();
            c.roundRect(-1.3 * u, -1.4 * u, 2.6 * u, 2.8 * u, 0.8 * u);
            c.fill();
            c.restore();
          }
          if (q > 0 && q < 1.7)
            puste(190 * (1 - q / 2), dt, () => {
              const w = k.a + R(-0.16, 0.16),
                v = R(34, 72) * (1 - q * 0.35);
              SEK.neu({ x: mx, y: my, vx: Math.cos(w) * v * u, vy: Math.sin(w) * v * u, g: 62 * u, l: R(0.9, 1.7), s: R(0.35, 1.05) * u });
            });
        }
        SEK.step(dt, (p, q) => {
          c.globalAlpha = (1 - q) * 0.85;
          c.fillStyle = p.s > 0.7 * u ? '#fff8dc' : '#ffe08a';
          c.beginPath();
          c.arc(p.x, p.y, p.s, 0, TAU);
          c.fill();
          c.globalAlpha = 1;
        });
        add(c, () => F.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 1.6, p.c, 1 - q)));
        // Anstoßen beim Gewinner, Lametta
        const g = t - JAHR - 0.55;
        if (g > -0.4 && g < 2.9) {
          const q = back((g + 0.4) / 0.45),
            al = clamp((2.9 - g) * 2.5),
            st = g > 0.05 ? Math.exp(-(g - 0.05) * 3) * Math.sin(g * 26) * 0.1 : 0;
          const gx = E.x + (E.x > 30 * u ? -1 : 1) * 17 * u,
            gy = E.y - 3 * u;
          for (const s of [-1, 1])
            put(c, glas, gx + s * mix(22, 3.6, q) * u, gy - Math.sin(clamp((g + 0.4) / 0.45) * Math.PI) * 4 * u, 6.2 * u, s * (0.24 - st), 1, 1, al);
          add(c, () => {
            glow(c, E.x, E.y, 24 * u, '#ffd98a', 0.8 * al * clamp(g * 4));
            if (g > 0 && g < 0.5) stern(c, gx, gy - 7 * u, 11 * u * (1 - g * 2), 1 - g * 2);
          });
        }
        if (t > NULL)
          for (const s of KON) {
            const q = t - NULL,
              y = s.y + q * s.v * 1.5;
            if (y > H + 3 * u) continue;
            const f = Math.cos(t * 8 + s.p);
            c.save();
            c.globalAlpha = clamp((7.9 - t) * 2);
            c.translate(s.x + Math.sin(t * 2 + s.p) * 1.5 * u, y);
            c.rotate(t * 2 + s.p);
            c.fillStyle = s.k;
            c.fillRect(-s.s / 2, -s.s * 0.3 * Math.abs(f), s.s, s.s * 0.6 * Math.abs(f) + 0.4);
            c.restore();
          }
        for (let i = 0; i < 20; i++) {
          const q = (t - JAHR - 0.7 - i * 0.04) / 0.75;
          if (q <= 0 || q > 1.4) continue;
          const p = Math.min(1, q);
          chip3(
            c,
            mix(X + ((i % 7) - 3) * 7 * u, E.x + ((i % 5) - 2) * 1.5 * u, inout(p)),
            mix(Y, E.y, p * p),
            1.6 * u,
            CH[i % 5],
            t * 8 + i,
            clamp((1.4 - q) * 4)
          );
        }
      };
    }
  };

  /* ---------- Ostern: ein Riesenei rollt herein, platzt, das Küken legt los, Blumen sprießen, der Hase bringt die Eier ---------- */
  FX.fx_eggs = {
    ms: 7200,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 4 * u,
        ruf = rufer(E),
        dir = E.x > X ? -1 : 1,
        STEH = 1.5,
        PLATZ = 2.45,
        HASE = 3.65,
        FET = teile(),
        COL = [
          ['#ff8fb0', '#fff'],
          ['#6fbdf2', '#fff6b8'],
          ['#ffd24d', '#ff7b7b'],
          ['#b48aff', '#ffe3f2'],
          ['#6fd08a', '#fff'],
          ['#ff9f5a', '#fff2c8']
        ],
        ei = c => {
          c.beginPath();
          c.moveTo(0, -31);
          c.bezierCurveTo(17, -31, 24, -5, 24, 7);
          c.bezierCurveTo(24, 21, 14, 29, 0, 29);
          c.bezierCurveTo(-14, 29, -24, 21, -24, 7);
          c.bezierCurveTo(-24, -5, -17, -31, 0, -31);
          c.closePath();
        };
      const egg = k =>
        pic('egg' + k, 64, 72, c => {
          c.translate(32, 38);
          ei(c);
          const [a, b] = COL[k];
          c.fillStyle = a;
          c.fill();
          c.clip();
          c.strokeStyle = c.fillStyle = b;
          c.lineWidth = 5;
          if (k % 3 === 0)
            for (const y of [-12, 4, 18]) {
              c.beginPath();
              for (let i = 0; i <= 8; i++) c.lineTo((i - 4) * 7, y + (i % 2 ? 4 : -4));
              c.stroke();
            }
          else if (k % 3 === 1)
            for (const [x, y] of [
              [-9, -14],
              [8, -9],
              [-13, 6],
              [3, 4],
              [15, 9],
              [-5, 18],
              [9, 20]
            ]) {
              c.beginPath();
              c.arc(x, y, 3.8, 0, TAU);
              c.fill();
            }
          else {
            c.fillRect(-30, -10, 60, 5);
            c.fillRect(-30, 1, 60, 11);
          }
          c.fillStyle = '#ffffff70';
          c.beginPath();
          c.ellipse(-10, -9, 4.5, 10, 0.35, 0, TAU);
          c.fill();
        });
      const kueken = (f, auf) =>
        pic('chick' + f + auf, 70, 70, c => {
          c.translate(35, 36);
          c.strokeStyle = '#f08a1a';
          c.lineWidth = 3;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-7, 20);
          c.lineTo(-8 - (f ? 3 : 0), 28);
          c.moveTo(7, 20);
          c.lineTo(8 + (f ? 0 : 3), 28);
          c.stroke();
          const g = c.createRadialGradient(-7, -8, 2, 0, 0, 28);
          g.addColorStop(0, '#fff6a8');
          g.addColorStop(1, '#ffc928');
          c.fillStyle = g;
          c.beginPath();
          c.arc(0, 3, 21, 0, TAU);
          c.fill();
          c.strokeStyle = '#ffc928';
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(0, -18);
          c.lineTo(-4, -26);
          c.moveTo(0, -18);
          c.lineTo(1, -28);
          c.moveTo(0, -18);
          c.lineTo(6, -25);
          c.stroke();
          c.fillStyle = '#f2b41c';
          for (const s of [-1, 1]) {
            c.save();
            c.translate(s * 19, 4);
            c.rotate(s * (f ? -1 : -0.2));
            c.beginPath();
            c.ellipse(0, 4, 5, 10, 0, 0, TAU);
            c.fill();
            c.restore();
          }
          c.fillStyle = '#1a120a';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.arc(s * 7.5, -3, 3.1, 0, TAU);
            c.fill();
          }
          c.fillStyle = '#fff';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.arc(s * 7.5 - 1, -4.2, 1.1, 0, TAU);
            c.fill();
          }
          c.fillStyle = '#ff8a1f';
          if (auf) {
            c.beginPath();
            c.moveTo(-5, 3);
            c.lineTo(5, 3);
            c.lineTo(0, -1.5);
            c.fill();
            c.beginPath();
            c.moveTo(-4.5, 5);
            c.lineTo(4.5, 5);
            c.lineTo(0, 10);
            c.fill();
          } else {
            c.beginPath();
            c.moveTo(-5, 3);
            c.lineTo(5, 3);
            c.lineTo(0, 8.5);
            c.fill();
          }
          c.fillStyle = '#ff8f8f88';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.arc(s * 13, 4, 3, 0, TAU);
            c.fill();
          }
        });
      const riese = pic('riesenei', 460, 560, c => {
        const f = () => {
          c.beginPath();
          c.moveTo(230, 12);
          c.bezierCurveTo(370, 12, 446, 240, 446, 340);
          c.bezierCurveTo(446, 480, 350, 548, 230, 548);
          c.bezierCurveTo(110, 548, 14, 480, 14, 340);
          c.bezierCurveTo(14, 240, 90, 12, 230, 12);
          c.closePath();
        };
        f();
        c.save();
        c.clip();
        for (const [y, h, k] of [
          [0, 110, '#ff8fb0'],
          [110, 60, '#fff'],
          [170, 110, '#6fbdf2'],
          [280, 74, '#ffd24d'],
          [354, 100, '#b48aff'],
          [454, 110, '#6fd08a']
        ]) {
          c.fillStyle = k;
          c.fillRect(0, y, 460, h);
        }
        c.fillStyle = '#ff5d7a';
        for (let i = 0; i < 9; i++) {
          c.save();
          c.translate(26 + i * 52, 140);
          c.scale(1.5, 1.5);
          c.fill(SUIT[i % 4]);
          c.restore();
        }
        c.strokeStyle = '#fff';
        c.lineWidth = 13;
        c.beginPath();
        for (let i = 0; i <= 18; i++) c.lineTo(i * 27, 225 + (i % 2 ? 24 : -24));
        c.stroke();
        c.fillStyle = '#ff7b7b';
        for (let i = 0; i < 9; i++) {
          c.beginPath();
          c.arc(26 + i * 52, 317, 15, 0, TAU);
          c.fill();
        }
        c.strokeStyle = '#ffe3f2';
        c.lineWidth = 12;
        for (const y of [382, 420]) {
          c.beginPath();
          for (let i = 0; i <= 46; i++) c.lineTo(i * 10, y + Math.sin(i * 0.9) * 9);
          c.stroke();
        }
        c.fillStyle = rad(c, 160, 170, 20, 460, [
          [0, '#ffffff90'],
          [0.35, '#ffffff10'],
          [0.7, '#00000018'],
          [1, '#00000070']
        ]);
        c.fillRect(0, 0, 460, 560);
        c.restore();
        c.fillStyle = '#ffffffa0';
        c.beginPath();
        c.ellipse(138, 170, 26, 66, 0.42, 0, TAU);
        c.fill();
      });
      const hase = f =>
        pic('hase' + f, 190, 170, c => {
          c.strokeStyle = '#8a5a30';
          c.lineWidth = 3;
          const F2 = (k, g) => {
            c.fillStyle = k;
            c.beginPath();
            g();
            c.fill();
          };
          const ohr = (x, a, k, k2) => {
            c.save();
            c.translate(x, 52);
            c.rotate(a);
            F2(k, () => c.ellipse(0, -26, 9, 31, 0, 0, TAU));
            F2(k2, () => c.ellipse(0, -24, 4.5, 22, 0, 0, TAU));
            c.restore();
          };
          ohr(128, f ? -0.75 : -0.1, '#b98250', '#f0a8b8');
          F2('#fff', () => c.arc(34, 104, 13, 0, TAU));
          F2(
            rad(c, 74, 84, 6, 60, [
              [0, '#e0b080'],
              [1, '#b07a48']
            ]),
            () => c.ellipse(78, 104, 46, 32, f ? -0.2 : 0.05, 0, TAU)
          );
          F2('#c08a56', () => c.ellipse(f ? 38 : 58, f ? 128 : 132, 25, 10, f ? 0.7 : 0, 0, TAU));
          F2('#c08a56', () => c.ellipse(f ? 122 : 112, 130, 8, 18, f ? -0.9 : 0, 0, TAU));
          F2(
            rad(c, 126, 58, 4, 36, [
              [0, '#ecc090'],
              [1, '#b98250']
            ]),
            () => c.ellipse(134, 68, 26, 22, 0.1, 0, TAU)
          );
          ohr(134, f ? -0.95 : 0.12, '#d09a64', '#ffb8c8');
          F2('#fff6ea', () => c.ellipse(150, 76, 11, 9, 0, 0, TAU));
          F2('#ff7f98', () => c.ellipse(158, 69, 4.5, 3.5, 0, 0, TAU));
          F2('#1a120a', () => c.arc(141, 61, 4.5, 0, TAU));
          F2('#fff', () => c.arc(142.5, 59.5, 1.6, 0, TAU));
          c.strokeStyle = '#ffffffb0';
          c.lineWidth = 1.5;
          for (const y of [73, 78]) {
            c.beginPath();
            c.moveTo(156, y);
            c.lineTo(178, y + (y - 75) * 2);
            c.stroke();
          }
          F2('#a8692c', () => {
            c.moveTo(38, 60);
            c.lineTo(98, 60);
            c.lineTo(90, 90);
            c.lineTo(46, 90);
          });
          c.strokeStyle = '#7a4818';
          c.lineWidth = 2;
          for (let i = 0; i < 6; i++) {
            c.beginPath();
            c.moveTo(44 + i * 9, 60);
            c.lineTo(48 + i * 8, 90);
            c.stroke();
          }
          c.beginPath();
          c.moveTo(40, 74);
          c.lineTo(95, 74);
          c.stroke();
        });
      const blume = k =>
        pic('blume' + k, 80, 80, c => {
          c.translate(40, 40);
          const [a, b] = [
            ['#ff8fc0', '#ff5d9a'],
            ['#ffe14d', '#ffb52e'],
            ['#ffffff', '#d8e8ff'],
            ['#c79bff', '#8f5bff'],
            ['#ff9f5a', '#ff6a3a']
          ][k];
          for (let i = 0; i < 6; i++) {
            c.save();
            c.rotate((i / 6) * TAU);
            c.fillStyle = lin(c, 0, -36, 0, 0, [
              [0, a],
              [1, b]
            ]);
            c.beginPath();
            c.ellipse(0, -22, 11, 16, 0, 0, TAU);
            c.fill();
            c.restore();
          }
          c.fillStyle = '#ffd24d';
          c.beginPath();
          c.arc(0, 0, 10, 0, TAU);
          c.fill();
          c.fillStyle = '#d98a1a';
          for (let i = 0; i < 5; i++) {
            c.beginPath();
            c.arc(Math.cos(i * 1.257) * 5, Math.sin(i * 1.257) * 5, 1.8, 0, TAU);
            c.fill();
          }
        });
      const BL = many(38, i => {
          const a = (i / 38) * TAU + R(-0.06, 0.06);
          return {
            x: X + Math.cos(a) * R(41, 47) * u,
            y: E.py + 3 * u + Math.sin(a) * R(17, 20) * u,
            at: PLATZ + 0.1 + Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) * 0.28,
            s: R(3.2, 5.6) * u,
            k: i % 5,
            p: R(0, 6)
          };
        }).sort((a, b) => a.y - b.y),
        FALTER = many(9, i => ({
          a: R(0, TAU),
          r: R(12, 34) * u,
          k: ['#ff8fc0', '#6fbdf2', '#ffd24d', '#c79bff'][i % 4],
          p: R(0, 6),
          at: PLATZ + 0.2 + i * 0.07
        })),
        SCH = many(9, i => ({ a: -Math.PI / 2 + (i - 4) * 0.36, v: R(34, 54) * u, w: R(-9, 9), k: i })),
        ZIEL = E.seats.length
          ? E.seats
          : [
              [14, 14],
              [30, 9],
              [70, 9],
              [86, 14]
            ].map(([x, y], i) => ({ i, x: (x / 100) * W, y: (y / 46) * H }));
      const WURF = ZIEL.flatMap((z, i) => [0, 1].map(k => ({ z, k: (i + k * 3) % 6, at: PLATZ + 0.25 + i * 0.1 + k * 0.5 }))),
        KU = many(7, i => ({ x: E.x + (i - 3) * 6.2 * u, y: E.y + (4 - Math.abs(i - 3) * 1.3) * u, k: i % 6, at: HASE + 0.45 + i * 0.14 }));
      return (c, t, dt) => {
        const a = fenster(t, 0, 6.9, 0.4, 0.7);
        if (a > 0) {
          c.globalAlpha = 0.42 * a;
          c.fillStyle = lin(c, 0, 0, 0, H, [
            [0, '#3d8fd8'],
            [1, '#1f7a48']
          ]);
          c.fillRect(0, 0, W, H);
          c.globalAlpha = 1;
        }
        ruf('b', t, 0.1, 'blick', { x: dir > 0 ? 0 : W, y: Y });
        for (let i = 0; i < 4; i++) {
          ruf('p' + i, t, 0.3 + i * 0.32, 'beben', { s: (0.8 - i * 0.1) * u, ms: 220 });
          ruf('h' + i, t, 0.3 + i * 0.32, 'huepf', { x: X, y: Y, h: (2.4 - i * 0.4) * u, ms: 280 });
        }
        ruf('b1', t, STEH, 'blick', { x: X, y: Y });
        ruf('f', t, STEH, 'gefuehl', { k: '❓', ms: 900 });
        ruf('z', t, STEH + 0.35, 'beben', { s: 0.3 * u, ms: 600 });
        ruf('k', t, PLATZ, 'beben', { s: 1.6 * u, ms: 600 });
        ruf('kf', t, PLATZ + 0.1, 'gefuehl', { k: 'wow', ms: 900 });
        for (const w of WURF) {
          ruf('t' + w.z.i + w.at, t, w.at + 0.5, 'huepf', { x: X, y: Y, h: 2 * u, ms: 260, i: w.z.i });
          if (w.at > PLATZ + 0.7) ruf('g' + w.z.i, t, w.at + 0.55, 'gefuehl', { i: w.z.i, k: '🐣', ms: 1700 });
        }
        // Blumen rund um den Tisch
        for (const b of BL) {
          const q = back((t - b.at) / 0.5),
            e = clamp((6.7 - t) * 2.5);
          if (q <= 0 || e <= 0) continue;
          const w = Math.sin(t * 2 + b.p) * 0.1;
          c.save();
          c.translate(b.x, b.y + b.s * 0.8);
          c.rotate(w);
          c.scale(q * e, q * e);
          c.strokeStyle = '#2f8f4a';
          c.lineWidth = 0.55 * u;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(0.8 * u, -b.s * 0.5, 0, -b.s);
          c.stroke();
          c.fillStyle = '#4fbf6a';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.ellipse(s * 1.1 * u, -b.s * 0.35, 1.2 * u, 0.5 * u, s * -0.6, 0, TAU);
            c.fill();
          }
          c.drawImage(blume(b.k), -b.s / 2, -b.s * 1.5, b.s, b.s);
          c.restore();
        }
        // Riesenei: rollen, wackeln, reißen
        const hoeh = 21 * u,
          br = (hoeh * 460) / 560;
        if (t < PLATZ) {
          const q = clamp(t / STEH),
            e = 1 - (1 - q) ** 2.2,
            x = mix(X - dir * 74 * u, X, e),
            hop = Math.abs(Math.sin(q * Math.PI * 4.5)) * (1 - q) * 7 * u,
            dr = -dir * (1 - e) * 9,
            w = t > STEH ? Math.sin((t - STEH) * (18 + (t - STEH) * 24)) * (0.03 + (t - STEH) * 0.1) : 0,
            y = Y - hoeh * 0.36;
          c.globalAlpha = 0.4;
          c.fillStyle = '#000';
          c.beginPath();
          c.ellipse(x, Y + 3.8 * u, br * 0.42 * (1 - hop / (14 * u)), 1.6 * u, 0, 0, TAU);
          c.fill();
          c.globalAlpha = 1;
          c.save();
          c.translate(x, y - hop);
          c.rotate(dr + w);
          const sq = 1 + Math.sin(q * Math.PI * 9) * 0.05 * (1 - q);
          c.scale(1 / sq, sq);
          c.drawImage(riese, -br / 2, -hoeh / 2, br, hoeh);
          if (t > STEH + 0.3) {
            const k = clamp((t - STEH - 0.3) / 0.6);
            add(c, () => {
              for (const [w2, col, al] of [
                [0.9, '#ffb52e', 0.5],
                [0.35, '#fff6c8', 1]
              ]) {
                c.strokeStyle = col;
                c.globalAlpha = al;
                c.lineWidth = w2 * u;
                c.lineJoin = 'round';
                for (const s of [-1, 1]) {
                  c.beginPath();
                  c.moveTo(0, -1 * u);
                  for (let i = 1; i <= 9 * k; i++) c.lineTo(s * i * br * 0.055, -1 * u + (i % 2 ? -1.3 : 1.1) * u);
                  c.stroke();
                }
              }
              c.globalAlpha = 1;
              glow(c, 0, -1 * u, 14 * u * k, '#fff0a8', 0.8 * k);
            });
          }
          c.restore();
        }
        // Schalen fliegen, das große Küken kommt heraus
        const p = t - PLATZ;
        if (p > 0) {
          add(c, () => {
            glow(c, X, Y - 6 * u, 60 * u, '#fff3b8', clamp(1 - p / 0.35));
            strahlen(c, X, Y - 6 * u, 18, 60 * u, 0.06, '#ffe58a', 0.6 * a * clamp(2.2 - p), t * 0.5);
          });
          for (let i = 0; i < 2; i++) welle(c, X, Y - 4 * u, (p - i * 0.14) / 0.7, 60 * u, 2.4 * u, '#fff0b0', 0.7);
          const zu = clamp((6.5 - t) * 2.5),
            auf = back(p / 0.45),
            hu = Math.abs(Math.sin(p * 5.2)) * 2 * u * clamp(p - 0.3),
            schrei = p < 0.7 || p % 1.3 < 0.3 ? 1 : 0,
            fl = Math.sin(t * 15) > 0 && (p < 1.6 || p % 1.3 < 0.5) ? 1 : 0;
          if (zu > 0) put(c, kueken(fl, schrei), X, Y - 5 * u * auf - hu, 17 * u * (0.35 + 0.65 * auf), Math.sin(p * 5.2) * 0.1, 1, 1, zu);
          const zack = (o, dx, dy, r, al) => {
            if (al <= 0) return;
            c.save();
            c.globalAlpha = al;
            c.translate(X + dx, Y - hoeh * 0.36 + dy);
            c.rotate(r);
            c.beginPath();
            for (let i = 0; i <= 10; i++) c.lineTo(-br / 2 + (i * br) / 10, 2.5 * u + (i % 2 ? -1.4 : 1.4) * u);
            if (o) {
              c.lineTo(br, -hoeh);
              c.lineTo(-br, -hoeh);
            } else {
              c.lineTo(br, hoeh);
              c.lineTo(-br, hoeh);
            }
            c.closePath();
            c.clip();
            c.drawImage(riese, -br / 2, -hoeh / 2, br, hoeh);
            c.restore();
          };
          zack(0, 0, 0, Math.sin(p * 5.2) * 0.05, zu);
          if (zu > 0 && p > 0.75) {
            const s = 6.8 * u * back((p - 0.75) / 0.25);
            c.save();
            c.globalAlpha = zu;
            c.translate(X, Y - 5 * u - hu - 6.3 * u);
            c.rotate(Math.sin(p * 5.2) * 0.1 - 0.12);
            c.beginPath();
            for (let i = 0; i <= 8; i++) c.lineTo(-s * 0.62 + i * s * 0.155, (i % 2 ? -0.5 : 0.5) * u);
            c.arc(0, 0, s * 0.62, 0, Math.PI, true);
            c.clip();
            c.drawImage(riese, -s * 0.62, -s * 0.66, s * 1.24, s * 1.5);
            c.restore();
          }
          for (const k of SCH) {
            if (p > 1.4) break;
            const x = X + Math.cos(k.a) * k.v * p,
              y = Y - 9 * u + Math.sin(k.a) * k.v * p + 46 * u * p * p;
            c.save();
            c.globalAlpha = clamp((1.4 - p) * 3);
            c.translate(x, y);
            c.rotate(k.w * p);
            poly(c, [
              [-2.6 * u, -1.5 * u],
              [0.6 * u, -2.7 * u],
              [2.7 * u, 0.2 * u],
              [-0.6 * u, 2.2 * u]
            ]);
            c.clip();
            c.drawImage(riese, -br * 0.25 - (k.k % 3) * 2 * u, -hoeh * 0.15 - (k.k % 4) * 3 * u, br, hoeh);
            c.restore();
          }
          if (p < 0.3)
            for (let n = 260 * dt + Math.random(); n >= 1; n--) {
              const w = R(0, TAU),
                v = R(12, 50) * u;
              FET.neu({
                x: X,
                y: Y - 6 * u,
                vx: Math.cos(w) * v,
                vy: Math.sin(w) * v - 12 * u,
                d: 1,
                g: 26 * u,
                l: R(1.2, 2.6),
                s: R(0.8, 1.7) * u,
                r: R(0, 6),
                w: R(-6, 6),
                k: any(['#ff9ec7', '#ffffff', '#ffd24d', '#d9b0ff', '#8fd8ff'])
              });
            }
        }
        FET.step(dt, (q, z) => {
          c.save();
          c.globalAlpha = clamp((1 - z) * 3);
          c.translate(q.x + Math.sin(q.t * 3 + q.r) * u, q.y);
          c.rotate(q.r);
          c.fillStyle = q.k;
          c.beginPath();
          c.ellipse(0, 0, q.s * 0.75, q.s * 0.45 * Math.abs(Math.cos(q.t * 5 + q.r)) + 0.3, 0, 0, TAU);
          c.fill();
          c.restore();
        });
        for (const f of FALTER) {
          const q = t - f.at,
            e = clamp((6.7 - t) * 2);
          if (q < 0) continue;
          const w = f.a + q * 0.9,
            r = f.r * ease(q),
            x = X + Math.cos(w) * r * 1.3,
            y = Y - 6 * u + Math.sin(w * 1.7) * r * 0.5 + Math.sin(q * 6 + f.p) * 1.5 * u,
            fl = Math.abs(Math.sin(t * 13 + f.p));
          c.save();
          c.globalAlpha = e;
          c.translate(x, y);
          c.rotate(Math.sin(q * 2 + f.p) * 0.4);
          for (const s of [-1, 1]) {
            c.save();
            c.scale(s * (0.25 + 0.75 * fl), 1);
            c.fillStyle = f.k;
            c.beginPath();
            c.ellipse(1.3 * u, -0.7 * u, 1.3 * u, 1 * u, -0.5, 0, TAU);
            c.ellipse(1 * u, 0.8 * u, 0.9 * u, 0.7 * u, 0.5, 0, TAU);
            c.fill();
            c.fillStyle = '#ffffffa0';
            c.beginPath();
            c.arc(1.5 * u, -0.8 * u, 0.35 * u, 0, TAU);
            c.fill();
            c.restore();
          }
          c.fillStyle = '#2a160c';
          c.fillRect(-0.16 * u, -1.1 * u, 0.32 * u, 2.2 * u);
          c.restore();
        }
        // Das Küken wirft den Mitspielern Eier zu
        for (const w of WURF) {
          const q = (t - w.at) / 0.5;
          if (q < 0 || q > 1.9) continue;
          const k = Math.min(1, q);
          if (q < 1) put(c, egg(w.k), mix(X, w.z.x, k), mix(Y - 9 * u, w.z.y, k) - Math.sin(k * Math.PI) * 6 * u, 3.8 * u, t * 11 + w.k);
          else {
            const z = q - 1,
              al = clamp((0.9 - z) * 3);
            c.fillStyle = COL[w.k][0];
            c.globalAlpha = al;
            for (let i = 0; i < 8; i++) {
              const b = (i / 8) * TAU,
                r = z * 9 * u;
              c.beginPath();
              c.arc(w.z.x + Math.cos(b) * r, w.z.y + Math.sin(b) * r + z * z * 8 * u, 0.9 * u * (1 - z * 0.6), 0, TAU);
              c.fill();
            }
            c.globalAlpha = 1;
            add(c, () => glow(c, w.z.x, w.z.y, 6 * u, '#fff3b8', clamp(1 - z * 4)));
          }
        }
        // Der Hase hoppelt am Gewinner vorbei und legt Eier hin, aus denen Küken schlüpfen
        const hq = (t - HASE) / 2;
        for (const e of KU) {
          const q = t - e.at,
            al = clamp((6.9 - t) * 3);
          if (q < 0 || al <= 0) continue;
          const s = 5.4 * u,
            h = (s * 72) / 64,
            fa = prall(q / 0.4),
            y = mix(e.y - 11 * u, e.y, fa),
            auf2 = q - 1.05 - (e.k % 3) * 0.1;
          if (auf2 < 0) put(c, egg(e.k), e.x, y, s, auf2 > -0.4 && q > 0.5 ? Math.sin(t * 40) * 0.12 : 0, 1, 1, al);
          else {
            const f = Math.sin(t * 13 + e.k) > 0 ? 1 : 0;
            put(
              c,
              kueken(f, f),
              e.x,
              e.y - ease(auf2 * 3) * s * 0.34 - Math.abs(Math.sin(auf2 * 6.5)) * 2.6 * u * clamp(auf2 * 2.5),
              s * 0.95,
              Math.sin(t * 6.5 + e.k) * 0.13,
              1,
              1,
              al
            );
            c.save();
            c.globalAlpha = al;
            c.translate(e.x, e.y);
            c.beginPath();
            for (let i = 0; i <= 8; i++) c.lineTo(-s / 2 + (i * s) / 8, (i % 2 ? -0.07 : 0.07) * s);
            c.lineTo(s, h);
            c.lineTo(-s, h);
            c.closePath();
            c.clip();
            c.drawImage(egg(e.k), -s / 2, (-h * 38) / 72, s, h);
            c.restore();
          }
        }
        if (hq > 0 && hq < 1) {
          const n = (hq * 6) % 1,
            x = mix(dir > 0 ? E.x - 58 * u : E.x + 58 * u, dir > 0 ? Math.max(W + 14 * u, E.x + 70 * u) : Math.min(-14 * u, E.x - 70 * u), hq),
            y = E.y - 5 * u - Math.sin(n * Math.PI) * 6.5 * u;
          c.save();
          c.translate(x, y);
          c.scale(dir, 1);
          c.rotate(mix(-0.25, 0.25, n));
          for (let i = 0; i < 4; i++) c.drawImage(egg((i + 1) % 6), (-8 + i * 1.5) * u, (-6.6 + (i % 2) * 0.4) * u, 2.7 * u, 3 * u);
          c.drawImage(hase(n > 0.12 && n < 0.75 ? 1 : 0), -9.5 * u, -9 * u, 19 * u, 17 * u);
          c.restore();
        }
        for (let i = 0; i < 20; i++) {
          const q = (t - HASE - 0.8 - i * 0.05) / 0.7;
          if (q <= 0 || q > 1.4) continue;
          const k = Math.min(1, q);
          chip3(
            c,
            mix(X + ((i % 5) - 2) * 2 * u, E.x + ((i % 5) - 2) * 1.5 * u, inout(k)),
            mix(Y - 2 * u, E.y, k * k) - Math.sin(k * Math.PI) * 6 * u,
            1.6 * u,
            CH[i % 5],
            t * 8 + i,
            clamp((1.4 - q) * 4)
          );
        }
        schein(c, E, fenster(t, HASE + 0.9, 6.9, 0.4, 0.7));
      };
    }
  };

  /* ---------- Halloween: Nebel, ein Fledermausschwarm, Geister heben die Mitspieler hoch, eine Knochenhand holt den Pot, der Kürbis lacht ---------- */
  FX.fx_ghosts = {
    ms: 7800,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 5 * u,
        ruf = rufer(E),
        SCHW = 1,
        GEI = 1.5,
        HAND = 2.5,
        KUR = 4.1,
        ENDE = 6.75,
        FU = teile(),
        geist = k =>
          pic('ghost' + k, 90, 110, c => {
            const g = c.createLinearGradient(0, 0, 0, 110);
            g.addColorStop(0, '#ffffff');
            g.addColorStop(0.6, '#dfe8ff');
            g.addColorStop(1, '#b9a6ff00');
            c.fillStyle = g;
            c.beginPath();
            c.moveTo(12, 108);
            c.quadraticCurveTo(2, 8, 45, 6);
            c.quadraticCurveTo(88, 8, 78, 108);
            for (let i = 0; i < 6; i++) c.quadraticCurveTo(78 - i * 11 - 5.5, i % 2 ? 108 : 84, 78 - (i + 1) * 11, 100);
            c.fill();
            c.fillStyle = '#1a0f33';
            for (const s of [-1, 1]) {
              c.beginPath();
              c.ellipse(45 + s * 13, 40, 6.5, 9.5, 0, 0, TAU);
              c.fill();
            }
            c.beginPath();
            if (k) c.ellipse(45, 63, 9, 12, 0, 0, TAU);
            else {
              c.arc(45, 56, 12, 0.1, Math.PI - 0.1);
            }
            c.fill();
            c.fillStyle = '#ff9ec788';
            for (const s of [-1, 1]) {
              c.beginPath();
              c.arc(45 + s * 24, 54, 5, 0, TAU);
              c.fill();
            }
          });
      const bat = f =>
        pic('bat' + f, 90, 50, c => {
          c.translate(45, 26);
          c.fillStyle = '#12061f';
          const d = f ? 12 : -10;
          c.beginPath();
          c.moveTo(0, 9);
          c.quadraticCurveTo(-14, 0, -22, 8 + d * 0.5);
          c.quadraticCurveTo(-28, -4, -42, d);
          c.quadraticCurveTo(-24, -20, -8, -7);
          c.lineTo(-6, -17);
          c.lineTo(-1, -10);
          c.lineTo(1, -10);
          c.lineTo(6, -17);
          c.lineTo(8, -7);
          c.quadraticCurveTo(24, -20, 42, d);
          c.quadraticCurveTo(28, -4, 22, 8 + d * 0.5);
          c.quadraticCurveTo(14, 0, 0, 9);
          c.fill();
          c.fillStyle = '#ffce4a';
          for (const s of [-1, 1]) {
            c.beginPath();
            c.arc(s * 3, -4, 1.7, 0, TAU);
            c.fill();
          }
        });
      const ZIEL = E.seats.length
          ? E.seats
          : [
              [14, 14],
              [30, 9],
              [70, 9],
              [86, 14]
            ].map(([x, y], i) => ({ i, x: (x / 100) * W, y: (y / 46) * H })),
        G = ZIEL.map((z, i) => ({ z, at: GEI + i * 0.09, k: i % 2, p: i * 1.7 })),
        KR = many(7, i => ({ a: (i / 7) * TAU, s: R(7, 11) * u, k: i % 2 })),
        B = many(46, i => ({ a: R(0, TAU), v: R(0.4, 1.1), at: SCHW + R(0, 0.75), s: R(3, 6) * u, p: R(0, 6) })),
        N = many(13, i => ({
          x: (((i % 7) + R(0, 1)) / 7) * W,
          y: H * (i < 7 ? R(0.5, 0.75) : R(0.8, 1.05)),
          r: R(16, 25) * u,
          v: R(-5, 5) * u,
          p: R(0, 6),
          k: any(['#6a4fb0', '#4a7a5a', '#8a7ab8', '#5a4a80'])
        })),
        STEIN = many(
          5,
          i =>
            [
              [0.1, 0.74, 8],
              [0.24, 0.84, 7],
              [0.9, 0.72, 8],
              [0.77, 0.85, 7],
              [0.62, 0.9, 6]
            ][i]
        );
      const kopf = (c, x, y, s, al, auf, bose, t) => {
        if (al <= 0) return;
        add(c, () => glow(c, x, y, s * 34, '#ff7a1f', 0.5 * al));
        c.save();
        c.globalAlpha = al;
        c.translate(x, y);
        c.scale(s, s);
        for (const [d, b, h, f0, f1] of [
          [-13, 9, 14.5, '#b04a0a', '#7a2e04'],
          [13, 9, 14.5, '#b04a0a', '#7a2e04'],
          [-7.5, 9.5, 15.5, '#e07018', '#a84408'],
          [7.5, 9.5, 15.5, '#e07018', '#a84408'],
          [0, 9.5, 16, '#ff9a34', '#c85a0c']
        ]) {
          c.fillStyle = '#5a2204';
          c.beginPath();
          c.ellipse(d, 0, b + 0.5, h + 0.5, 0, 0, TAU);
          c.fill();
          c.fillStyle = lin(c, 0, -h, 0, h, [
            [0, f0],
            [1, f1]
          ]);
          c.beginPath();
          c.ellipse(d, 0, b, h, 0, 0, TAU);
          c.fill();
          c.fillStyle = '#ffffff20';
          c.beginPath();
          c.ellipse(d - b * 0.35, -h * 0.45, b * 0.22, h * 0.32, 0.2, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#2f4a1a';
        c.beginPath();
        c.moveTo(-3.5, -14);
        c.quadraticCurveTo(-3, -22, 6, -24);
        c.lineTo(6.5, -19.5);
        c.quadraticCurveTo(2.5, -18, 3.5, -14);
        c.fill();
        c.strokeStyle = '#4a6a2a';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(3, -15);
        c.bezierCurveTo(12, -22, 14, -12, 20, -17);
        c.stroke();
        const fz = 0.9 + 0.1 * Math.sin(t * 31),
          fe = k => {
            c.fillStyle = rad(c, 0, 3, 1, 20, [
              [0, '#fffbe0'],
              [0.5, '#ffd24d'],
              [1, '#ff8a1f']
            ]);
            c.save();
            c.globalAlpha = al * fz;
            k();
            c.fill();
            c.restore();
          };
        for (const d of [-1, 1]) {
          c.fillStyle = '#4a1a02';
          c.beginPath();
          c.moveTo(d * 2.4, -0.4 - bose);
          c.lineTo(d * 13, -5.4 - bose * 2);
          c.lineTo(d * 7.5, -11 - bose);
          c.fill();
          fe(() => {
            c.beginPath();
            c.moveTo(d * 3.4, -1.4 - bose);
            c.lineTo(d * 11.8, -5.5 - bose * 2);
            c.lineTo(d * 7.3, -9.7 - bose);
          });
        }
        fe(() =>
          poly(c, [
            [0, -2.5],
            [1.6, 0.6],
            [-1.6, 0.6]
          ])
        );
        const m = o => {
          const h = 2 + auf * 7.5;
          c.beginPath();
          c.moveTo(-15 - o, 2 - o);
          c.quadraticCurveTo(0, 6 - o, 15 + o, 2 - o);
          c.quadraticCurveTo(12, 6 + h + o, 7, 8 + h * 0.8 + o);
          c.lineTo(5.5, 5 + h * 0.55);
          c.lineTo(2, 5.3 + h * 0.55);
          c.lineTo(1, 9 + h * 0.8 + o);
          c.quadraticCurveTo(-5, 9 + h * 0.8 + o, -8, 7 + h * 0.8 + o);
          c.lineTo(-8.5, 4 + h * 0.55);
          c.lineTo(-11, 3.5 + h * 0.5);
          c.quadraticCurveTo(-14, 5 + o, -15 - o, 2 - o);
        };
        c.fillStyle = '#4a1a02';
        m(0.8);
        c.fill();
        fe(() => m(0));
        c.restore();
        add(c, () => {
          for (const d of [-1, 1]) glow(c, x + d * 7.5 * s, y - 6 * s, 9 * s, '#ffb03a', 0.6 * al * fz);
          glow(c, x, y + 8 * s, 14 * s, '#ff9a2a', 0.5 * al * fz * (0.4 + auf));
        });
      };
      const hand = (c, gr) => {
        const kn = (P, w) => {
          for (const [o, k] of [
            [0.5, '#3a3424'],
            [0, '#efe6cc']
          ]) {
            c.strokeStyle = k;
            c.lineCap = c.lineJoin = 'round';
            c.lineWidth = (w + o) * u;
            c.beginPath();
            P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x * u, y * u));
            c.stroke();
          }
          c.fillStyle = '#fffbea';
          for (const [x, y] of P) {
            c.beginPath();
            c.arc(x * u, y * u, w * 0.62 * u, 0, TAU);
            c.fill();
          }
        };
        kn(
          [
            [-0.9, 14],
            [-0.8, 2]
          ],
          1
        );
        kn(
          [
            [1, 14],
            [0.9, 2]
          ],
          0.9
        );
        for (let i = 0; i < 4; i++) {
          const x = -2.7 + i * 1.8,
            f = (i - 1.5) * 0.17,
            l = [3.3, 3.9, 3.7, 2.9][i],
            b = gr * 1.35,
            P = [
              [x * 0.5, 1.2],
              [x, -2.6]
            ];
          let a = f,
            px = x,
            py = -2.6;
          for (const k of [1, 0.8, 0.62]) {
            px += Math.sin(a) * l * k;
            py -= Math.cos(a) * l * k;
            P.push([px, py]);
            a += b * (i < 2 ? 0.7 : -0.7);
          }
          kn(P, 0.82);
        }
        kn(
          [
            [1.2, 1],
            [4 - gr, -0.6],
            [6 - gr * 3.5, -2.9 - gr],
            [6.3 - gr * 4.5, -5.3 + gr]
          ],
          0.85
        );
      };
      return (c, t, dt) => {
        const a = fenster(t, 0, 7.5, 0.5, 0.8),
          dn = [0.35, 1.95, KUR].map(z => (t > z ? Math.max(clamp(1 - (t - z) / 0.1), t > z + 0.16 ? 0.6 * clamp(1 - (t - z - 0.16) / 0.3) : 0) : 0)),
          bl = Math.max(...dn);
        if (a > 0) {
          c.globalAlpha = 0.66 * a;
          c.fillStyle = lin(c, 0, 0, 0, H, [
            [0, '#0a0418'],
            [0.6, '#1c0f38'],
            [1, '#12301f']
          ]);
          c.fillRect(0, 0, W, H);
          c.globalAlpha = 1;
        }
        dunkel(c, E, '190,180,255', 0.5 * bl);
        ruf('d', t, 0.35, 'beben', { s: 0.7 * u, ms: 500 });
        ruf('f', t, 0.5, 'gefuehl', { k: '😨', ms: 900 });
        ruf('b', t, SCHW, 'blick', { x: X, y: Y });
        ruf('s', t, GEI + 0.3, 'schweben', { h: 7 * u, ms: 2300 });
        ruf('sf', t, GEI + 0.3, 'gefuehl', { k: '😱', ms: 2100 });
        ruf('gf', t, GEI + 0.3, 'farbe', { f: 'hue-rotate(80deg) saturate(.6) brightness(.9)', ms: 2300 });
        ruf('h', t, HAND, 'beben', { s: 1.2 * u, ms: 420 });
        ruf('k', t, KUR, 'beben', { s: 1.5 * u, ms: 500 });
        ruf('kb', t, KUR + 0.2, 'blick', { x: X, y: 8 * u });
        for (let i = 0; i < 7; i++) ruf('l' + i, t, KUR + 0.75 + i * 0.23, 'beben', { s: 0.45 * u, ms: 170 });
        ruf('kf', t, KUR + 0.2, 'gefuehl', { k: '🎃', ms: 2200 });
        // Mond, Grabsteine, Nebel
        const m = a * clamp((KUR - t) * 2);
        add(c, () => glow(c, X, 9 * u, 24 * u, '#b8ff9a', 0.45 * m));
        if (m > 0) {
          c.globalAlpha = m;
          c.fillStyle = rad(c, X - 2 * u, 7 * u, 1 * u, 9 * u, [
            [0, '#fbffe8'],
            [1, '#c8d8a0']
          ]);
          c.beginPath();
          c.arc(X, 9 * u, 7.5 * u, 0, TAU);
          c.fill();
          c.globalAlpha = 1;
        }
        for (const [x, y, s] of STEIN) {
          const q = back((t - 0.3 - x * 0.4) / 0.5) * clamp((ENDE - t) * 3);
          if (q <= 0) continue;
          c.save();
          c.translate(x * W, y * H + 4 * u);
          c.rotate((x - 0.5) * 0.25);
          c.scale(1, q);
          c.fillStyle = lin(c, -s * 0.5 * u, 0, s * 0.5 * u, 0, [
            [0, '#8a8f9e'],
            [1, '#474b5a']
          ]);
          c.beginPath();
          c.moveTo(-s * 0.42 * u, 0);
          c.lineTo(-s * 0.42 * u, -s * 0.8 * u);
          c.quadraticCurveTo(-s * 0.4 * u, -s * 1.25 * u, 0, -s * 1.25 * u);
          c.quadraticCurveTo(s * 0.4 * u, -s * 1.25 * u, s * 0.42 * u, -s * 0.8 * u);
          c.lineTo(s * 0.42 * u, 0);
          c.fill();
          c.fillStyle = '#2a2d38';
          c.save();
          c.translate(0, -s * 0.72 * u);
          c.scale(0.16 * u, 0.16 * u);
          c.fill(SUIT[0]);
          c.restore();
          c.restore();
        }
        for (const n of N) rauch(c, n.x + t * n.v + Math.sin(t * 0.7 + n.p) * 4 * u, n.y, n.r * (0.6 + 0.4 * ease(t)), n.k, 0.42 * a, n.p + t * 0.15);
        if (dn[0] > 0.3) blitz(c, zack(W * 0.22, 0, W * 0.3, 17 * u, 5 * u), 0.35 * u, '#c8b8ff', dn[0]);
        if (dn[2] > 0.3) blitz(c, zack(W * 0.8, 0, W * 0.74, 19 * u, 5 * u), 0.35 * u, '#c8b8ff', dn[2]);
        // Geister heben die Mitspieler an und kreisen danach
        for (const g of G) {
          const q = t - g.at,
            w = clamp((t - 4) / 0.6);
          if (q < 0) continue;
          const al = 0.9 * clamp(q * 3) * clamp((ENDE + 0.2 - t) * 2),
            he = inout((t - GEI - 0.3) / 0.7) * (1 - inout((t - 3.7) / 0.4)) * 7 * u,
            x = g.z.x + (g.z.x < X ? 1 : -1) * 5 * u + Math.sin(q * 3 + g.p) * 1.2 * u,
            y = Math.max(6.5 * u, g.z.y - 2 * u - he * 0.7) + Math.sin(q * 4 + g.p) * 0.8 * u - w * w * 14 * u;
          put(c, geist(g.k), x, y, 9.5 * u * back(q / 0.4), Math.sin(q * 3 + g.p) * 0.16, 1, 1, al * (1 - w));
        }
        for (const g of KR) {
          const q = t - KUR - 0.2;
          if (q < 0) continue;
          const w = g.a + q * 1.9,
            x = X + Math.cos(w) * 37 * u,
            y = 14 * u + Math.sin(w) * 8 * u;
          if (Math.sin(w) > 0) continue;
          put(c, geist(g.k), x, y, g.s * (0.8 + 0.2 * Math.sin(w)), Math.sin(q * 3 + g.a) * 0.2, 1, 1, 0.8 * clamp(q * 3) * clamp((ENDE - t) * 2.5));
        }
        // Knochenhand holt sich den Pot
        const hq = t - HAND;
        if (hq > 0 && hq < 1.75) {
          const auf = back(hq / 0.35),
            gr = inout((hq - 0.55) / 0.25),
            zg = inout((hq - 0.85) / 0.6),
            hx = mix(X, E.x, zg),
            hy = mix(Y + 2 * u, E.y - 5 * u, zg) + (1 - auf) * 16 * u - Math.sin(zg * Math.PI) * 4 * u,
            al = clamp((1.75 - hq) * 6);
          c.globalAlpha = clamp((1.3 - hq) * 3);
          c.fillStyle = '#0a0612';
          c.beginPath();
          c.ellipse(X, Y + 5 * u, 9 * u * auf, 2.6 * u * auf, 0, 0, TAU);
          c.fill();
          c.strokeStyle = '#7dff6b';
          c.lineWidth = 0.35 * u;
          c.lineCap = 'round';
          for (let i = 0; i < 11; i++) {
            const w = (i / 11) * TAU;
            c.beginPath();
            c.moveTo(X + Math.cos(w) * 8.5 * u, Y + 5 * u + Math.sin(w) * 2.5 * u);
            c.lineTo(X + Math.cos(w + 0.1) * (12 + (i % 3) * 3) * u * auf, Y + 5 * u + Math.sin(w + 0.1) * (3.5 + (i % 3)) * u * auf);
            c.stroke();
          }
          c.globalAlpha = 1;
          add(c, () => glow(c, X, Y + 5 * u, 15 * u, '#6dff5a', 0.6 * clamp((1.3 - hq) * 3)));
          if (hq < 0.25)
            for (let n = 130 * dt + Math.random(); n >= 1; n--)
              FU.neu({
                x: X + R(-6, 6) * u,
                y: Y + 4 * u,
                vx: R(-22, 22) * u,
                vy: -R(12, 36) * u,
                g: 80 * u,
                l: R(0.6, 1.1),
                s: R(0.5, 1.2) * u,
                k: '#4a3a5a'
              });
          c.save();
          c.globalAlpha = al;
          c.beginPath();
          c.rect(0, -H, W, H + mix(Y + 5.5 * u, H * 2, zg));
          c.clip();
          c.translate(hx, hy);
          c.rotate(Math.sin(hq * 5) * 0.08 * (1 - gr) + zg * (E.x > X ? 0.5 : -0.5));
          if (gr > 0.3) for (let i = 0; i < 7; i++) chip(c, ((i % 3) - 1) * 1.9 * u, (-4 + ((i / 3) | 0) * 1.3) * u, 1.5 * u, CH[i % 5], i, 0.8);
          hand(c, gr);
          c.restore();
          if (hq > 1.45 && hq < 1.6)
            for (let n = 200 * dt + Math.random(); n >= 1; n--)
              FU.neu({
                x: E.x + R(-3, 3) * u,
                y: E.y - 5 * u,
                vx: R(-26, 26) * u,
                vy: -R(8, 32) * u,
                g: 70 * u,
                l: R(0.6, 1.2),
                s: 1.5 * u,
                k: any(CH),
                ch: 1
              });
        }
        FU.step(dt, (p, q) => {
          if (p.ch) return chip3(c, p.x, p.y, p.s, p.k, p.t * 9 + p.s, clamp((1 - q) * 4));
          c.globalAlpha = 1 - q;
          c.fillStyle = p.k;
          c.beginPath();
          c.arc(p.x, p.y, p.s, 0, TAU);
          c.fill();
          c.globalAlpha = 1;
        });
        // Riesiger Kürbis lacht und spuckt Chips aus
        const k = t - KUR;
        if (k > 0) {
          const lach = k > 0.7 && k < 2.35 ? Math.abs(Math.sin(((k - 0.7) * Math.PI) / 0.23)) : k < 0.35 ? 1 : 0.15,
            s = 0.72 * u * back(k / 0.5) * (1 + 0.05 * lach),
            al = clamp((ENDE - t) * 3),
            y = 15 * u - lach * 0.9 * u;
          add(c, () => strahlen(c, X, y + 4 * u, 16, 70 * u, 0.07, '#ff9a2a', 0.5 * al, t * 0.4));
          kopf(c, X, y, s, al, lach, 0.6 + 0.4 * Math.sin(k * 3), t);
          for (let i = 0; i < 30; i++) {
            const q = (k - 0.75 - i * 0.05) / 0.7;
            if (q <= 0 || q > 1.4) continue;
            const p = Math.min(1, q);
            chip3(
              c,
              mix(X + ((i % 5) - 2) * 1.5 * u, E.x + ((i % 7) - 3) * 1.3 * u, inout(p)),
              mix(y + 8 * u, E.y, p * p) - Math.sin(p * Math.PI) * 4 * u,
              1.6 * u,
              CH[i % 5],
              t * 8 + i,
              clamp((1.4 - q) * 4)
            );
          }
        }
        const pu = t - ENDE;
        if (pu > -0.15 && pu < 0.7)
          for (let i = 0; i < 16; i++) {
            const w = (i / 16) * TAU;
            rauch(
              c,
              X + Math.cos(w) * (6 + pu * 18) * u,
              15 * u + Math.sin(w) * (4 + pu * 12) * u,
              (8 + pu * 8) * u,
              i % 2 ? '#8a7ab8' : '#ff9a4a',
              0.7 * clamp((pu + 0.15) * 8) * clamp((0.7 - pu) * 2),
              w
            );
          }
        schein(c, E, fenster(t, KUR + 1, 7.5, 0.4, 0.7), '#ff9a3a');
        // Fledermäuse fliegen aus der Mitte auf die Kamera zu
        for (const b of B) {
          const q = (t - b.at) / 1.15;
          if (q < 0 || q > 1) continue;
          const e = q ** 2.2 * b.v,
            x = X + Math.cos(b.a) * 74 * u * e,
            y = 9 * u + Math.sin(b.a) * 46 * u * e + Math.sin(t * 9 + b.p) * u;
          put(
            c,
            bat(Math.sin(t * 26 + b.p) > 0 ? 1 : 0),
            x,
            y,
            b.s * (0.25 + q * q * 4),
            Math.sin(t * 5 + b.p) * 0.25,
            1,
            1,
            clamp(q * 8) * clamp((1 - q) * 6)
          );
        }
      };
    }
  };

  Object.assign(root.Effekte.FX, FX);
  Object.assign(root.Effekte.AT, { fx_xmas: 0.4, fx_midnight: 0.66, fx_eggs: 0.5, fx_ghosts: 0.45 });
})(globalThis);
