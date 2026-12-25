/* Boss-Auftritte: fünf kurze Shows vor dem Duell. Malt nur, kennt weder Spiel noch Seite.
   play(hinten, vorn, id, { W, H, dpr, end }) läuft MS Millisekunden: hinten liegt hinter der Figur, vorn davor. Liefert eine Funktion zum Beenden.
   Höhe immer 360 Einheiten, Breite je nach Bildschirm. STAGE sagt, wo die Figur steht: Breite und Oberkante in Einheiten */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2,
    R = (a, b) => a + Math.random() * (b - a),
    many = (n, f) => Array.from({ length: n }, (_, i) => f(i)),
    clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
    ease = t => 1 - (1 - clamp(t)) ** 3,
    inout = t => {
      t = clamp(t);
      return t * t * (3 - 2 * t);
    },
    any = l => l[Math.floor(Math.random() * l.length)],
    at = (t, a, b) => clamp((t - a) / (b - a));
  const MS = { kalle: 8100, sina: 7700, aurelio: 7300, blanche: 7350, magnus: 8200 },
    STAGE = { kalle: { b: 136, y: 88 }, sina: { b: 122, y: 92 }, aurelio: { b: 126, y: 84 }, blanche: { b: 126, y: 84 }, magnus: { b: 126, y: 78 } };
  /* Werkzeug: gleiche Handgriffe für jede Fläche */
  const SPOT = {},
    spot = col => {
      if (SPOT[col]) return SPOT[col];
      const v = document.createElement('canvas');
      v.width = v.height = 128;
      const g = v.getContext('2d'),
        k = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      k.addColorStop(0, col);
      k.addColorStop(0.3, col + '88');
      k.addColorStop(1, col + '00');
      g.fillStyle = k;
      g.fillRect(0, 0, 128, 128);
      return (SPOT[col] = v);
    };
  function tool(c) {
    const grad = (g, a) => {
        a.forEach((v, i) => g.addColorStop(i / (a.length - 1), v));
        return g;
      },
      lin = (x0, y0, x1, y1, ...a) => grad(c.createLinearGradient(x0, y0, x1, y1), a),
      rad = (x, y, r, ...a) => grad(c.createRadialGradient(x, y, 0, x, y, r), a);
    const T = {
      c,
      lin,
      rad,
      box: (x, y, a, b, f) => {
        c.fillStyle = f;
        c.fillRect(x, y, a, b);
      },
      round: (x, y, a, b, r, f) => {
        c.fillStyle = f;
        c.beginPath();
        c.roundRect(x, y, a, b, r);
        c.fill();
      },
      poly: (f, ...p) => {
        c.fillStyle = f;
        c.beginPath();
        p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.closePath();
        c.fill();
      },
      dot: (x, y, r, f) => {
        c.fillStyle = f;
        c.beginPath();
        c.arc(x, y, r, 0, TAU);
        c.fill();
      },
      oval: (x, y, a, b, f) => {
        c.fillStyle = f;
        c.beginPath();
        c.ellipse(x, y, a, b, 0, 0, TAU);
        c.fill();
      },
      line: (col, lw, ...p) => {
        c.strokeStyle = col;
        c.lineWidth = lw;
        c.lineJoin = c.lineCap = 'round';
        c.beginPath();
        p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.stroke();
      },
      ring: (x, y, r, lw, f) => {
        c.strokeStyle = f;
        c.lineWidth = lw;
        c.beginPath();
        c.arc(x, y, r, 0, TAU);
        c.stroke();
      },
      glow: (x, y, r, col, a = 1, ry) => {
        if (a <= 0.01) return;
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = Math.min(1, a);
        c.drawImage(spot(col), x - r, y - (ry || r), 2 * r, 2 * (ry || r));
        c.restore();
      },
      add: f => {
        c.save();
        c.globalCompositeOperation = 'lighter';
        f();
        c.restore();
      },
      alpha: (a, f) => {
        if (a <= 0.005) return;
        c.save();
        c.globalAlpha = clamp(a);
        f();
        c.restore();
      },
      star: (x, y, r, a, col = '#fff') => {
        if (a <= 0.01) return;
        c.save();
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = clamp(a);
        c.fillStyle = col;
        c.beginPath();
        for (let i = 0; i < 8; i++) {
          const q = (i * TAU) / 8,
            l = i % 2 ? r * 0.12 : r;
          c.lineTo(x + Math.cos(q) * l, y + Math.sin(q) * l);
        }
        c.closePath();
        c.fill();
        c.restore();
        T.glow(x, y, r * 0.8, '#ffffff', a * 0.6);
      },
      put: (v, x, y, b, rot = 0, sx = 1, a = 1) => {
        if (a <= 0.01) return;
        c.save();
        c.globalAlpha = clamp(a);
        c.translate(x, y);
        if (rot) c.rotate(rot);
        c.scale(sx, 1);
        const h = (b * v.height) / v.width;
        c.drawImage(v, -b / 2, -h / 2, b, h);
        c.restore();
      }
    };
    return T;
  }
  const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  const SHOW = {
    /* ---------- Kalle: Neon flackert an, die Schwingtür fliegt auf, Biergläser rutschen über den Tresen ---------- */
    kalle(E) {
      const { w, m, still, bild } = E,
        TOP = 262,
        dx = 66;
      const wand = still(T => {
        const { box, lin, round, line, glow } = T,
          r = seeded(31);
        box(0, 0, w, 360, lin(0, 0, 0, 300, '#3a1c0c', '#5a2f16', '#2a1307'));
        for (let x = 0; x < w; x += 24) {
          box(x, 0, 1.2, 300, '#0007');
          box(x + 1.2, 0, 0.8, 300, '#ffb87014');
          for (let i = 0; i < 3; i++) line('#0002', 0.8, [x + 5 + r() * 14, r() * 260], [x + 5 + r() * 14, r() * 260 + 20]);
        }
        for (const [x0, x1] of [
          [14, m - 98],
          [m + 98, w - 14]
        ]) {
          round(x0 - 5, 58, x1 - x0 + 10, 200, 4, '#1a0b04');
          box(x0, 63, x1 - x0, 190, lin(0, 63, 0, 253, '#e8962e', '#a9551a', '#5a2408'));
          for (let s = 0; s < 4; s++) {
            const y = 108 + s * 47;
            for (let x = x0 + 7; x < x1 - 8; x += 11 + r() * 5) {
              const h = 24 + r() * 12,
                b = 6.5 + r() * 3,
                col = ['#2f6a34', '#8a3a12', '#c9d8d0', '#5a1d2e', '#b8862c', '#1e4a5e'][Math.floor(r() * 6)];
              round(x, y - h * 0.66, b, h * 0.66, 1.8, lin(x, 0, x + b, 0, '#0006', col, '#fff6', col, '#0006'));
              box(x + b * 0.32, y - h, b * 0.36, h * 0.4, col);
              box(x + b * 0.28, y - h - 1.5, b * 0.44, 3, '#e8c66a');
              round(x + 1, y - h * 0.45, b - 2, h * 0.24, 0.6, '#fff2cfcc');
            }
            box(x0, y, x1 - x0, 4, lin(0, y, 0, y + 4, '#a0622c', '#3a1a08'));
          }
          glow((x0 + x1) / 2, 70, (x1 - x0) * 0.6, '#ffc46a', 0.35);
        }
        round(m - dx - 12, 56, 2 * dx + 24, 210, 5, lin(m - dx - 12, 0, m + dx + 12, 0, '#8a4a20', '#d08a48', '#8a4a20'));
        round(m - dx - 4, 64, 2 * dx + 8, 204, 3, '#1c0b04');
      });
      const licht = still(({ box, lin, glow, poly, c }) => {
        c.beginPath();
        c.rect(m - dx, 68, 2 * dx, 200);
        c.clip();
        box(m - dx, 68, 2 * dx, 200, lin(0, 68, 0, 268, '#ffe9b0', '#ffb44a', '#b4501a'));
        glow(m, 150, 90, '#fff2c8', 0.9);
        for (let i = 0; i < 26; i++) {
          const a = (i / 26) * TAU;
          poly('#fff0c01c', [m, 150], [m + Math.cos(a) * 160, 150 + Math.sin(a) * 160], [m + Math.cos(a + 0.1) * 160, 150 + Math.sin(a + 0.1) * 160]);
        }
      });
      const neon = on =>
          still(({ c, line }) => {
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.font = '700 31px "Barlow Condensed",sans-serif';
            try {
              c.letterSpacing = '3px';
            } catch (e) {}
            const sg = (col, lw, blur) => {
              c.shadowColor = '#ff2f62';
              c.shadowBlur = on ? blur * E.k : 0;
              c.strokeStyle = col;
              c.lineWidth = lw;
              c.lineJoin = c.lineCap = 'round';
              c.strokeText('KALLES KNEIPE', m, 33);
              for (const s of [-1, 1]) {
                const x = m + s * 122;
                c.beginPath();
                c.roundRect(x - 9, 22, 16, 21, 3);
                c.moveTo(x + 7, 27);
                c.quadraticCurveTo(x + 14, 32.5, x + 7, 38);
                c.moveTo(x - 9, 22);
                c.arc(x - 6, 20, 4, 2.8, 6);
                c.arc(x + 1, 18.5, 4.5, 3.4, 6);
                c.arc(x + 6, 21, 3, 4, 7);
                c.stroke();
              }
            };
            if (on) {
              sg('#ff3f74', 3.2, 16);
              sg('#ff3f74', 3, 6);
              sg('#ffe3ea', 1.3, 0);
            } else sg('#5a2a33', 1.6, 0);
          }),
        an = neon(true),
        aus = neon(false);
      const fluegel = bild(
        66,
        128,
        ({ box, lin, round, line, c }) => {
          c.beginPath();
          c.moveTo(0, 10);
          c.quadraticCurveTo(33, 26, 66, 4);
          c.lineTo(66, 120);
          c.quadraticCurveTo(33, 132, 0, 118);
          c.closePath();
          c.fillStyle = lin(0, 0, 66, 0, '#7a3f18', '#c07a3a', '#8a4a1e');
          c.fill();
          c.strokeStyle = '#2a1005';
          c.lineWidth = 1.5;
          c.stroke();
          round(8, 32, 50, 78, 2, '#2a1206');
          for (let y = 35; y < 107; y += 7) box(10, y, 46, 5.5, lin(0, y, 0, y + 6, '#d89a58', '#7a441c'));
        },
        2
      );
      const tresen = still(({ box, lin, round, dot, glow, oval, line, c }) => {
        box(0, TOP, w, 98, lin(0, TOP, 0, 360, '#5a2c12', '#2a1207'));
        for (let x = 8; x < w; x += 74) {
          round(x, TOP + 24, 62, 58, 3, '#0005');
          round(x + 2, TOP + 26, 58, 54, 2, lin(0, TOP + 26, 0, TOP + 80, '#6e3a1a', '#3a1a0a'));
          c.strokeStyle = '#d8a24a55';
          c.lineWidth = 0.8;
          c.strokeRect(x + 7, TOP + 31, 48, 44);
        }
        box(0, TOP - 4, w, 17, lin(0, TOP - 4, 0, TOP + 13, '#e2a35e', '#a5622c', '#5a2c10'));
        box(0, TOP - 4, w, 1.4, '#ffe2b0');
        box(0, TOP + 13, w, 5, '#0006');
        box(0, 346, w, 5, lin(0, 346, 0, 351, '#fff0b8', '#b8862c', '#5a3c0c'));
        const x = m - 158;
        round(x - 11, TOP - 12, 22, 9, 2, lin(x - 11, 0, x + 11, 0, '#7a4f16', '#ffe9ad', '#a8752a'));
        round(x - 4.5, TOP - 66, 9, 56, 3, lin(x - 5, 0, x + 5, 0, '#7a4f16', '#fff2c4', '#a8752a'));
        round(x - 27, TOP - 70, 54, 9, 4, lin(0, TOP - 70, 0, TOP - 61, '#fff0b8', '#c78d32', '#6b4210'));
        for (const q of [-19, 0, 19]) {
          round(x + q - 2, TOP - 62, 4, 13, 1.5, '#e0b45a');
          round(x + q - 3, TOP - 94, 6, 24, 3, ['#a3273b', '#f4ecd8', '#1d6b43'][(q + 19) / 19]);
          dot(x + q, TOP - 95, 3.6, '#ffdf8a');
        }
      });
      const krug = bild(
        40,
        46,
        ({ lin, round, dot, c, line }) => {
          c.strokeStyle = '#ffffffb0';
          c.lineWidth = 3.6;
          c.beginPath();
          c.moveTo(29, 17);
          c.bezierCurveTo(42, 15, 42, 38, 29, 36);
          c.stroke();
          round(5, 9, 25, 35, 4, '#ffffff66');
          round(7, 12, 21, 30, 3, lin(7, 0, 28, 0, '#d98a12', '#ffc94a', '#ffdd7a', '#e09a1a'));
          for (let i = 0; i < 12; i++) dot(10 + ((i * 7) % 16), 20 + ((i * 5) % 20), 0.8, '#fff9');
          for (const x of [11, 17.5, 24]) line('#ffffff55', 1.4, [x, 16], [x, 40]);
          for (const [x, y, r] of [
            [8, 10, 5],
            [15, 7, 6],
            [22, 8, 5.5],
            [28, 11, 4.5],
            [12, 13, 4],
            [20, 13, 5]
          ])
            dot(x, y, r, '#fffdf2');
        },
        3
      );
      const kappe = i =>
          bild(
            20,
            20,
            ({ dot, c, lin }) => {
              const col = ['#c8202f', '#1f6fb5', '#1d8a4a', '#d9a02b'][i];
              c.beginPath();
              for (let k = 0; k < 42; k++) {
                const a = (k / 42) * TAU,
                  r = k % 2 ? 9.4 : 8.1;
                c.lineTo(10 + Math.cos(a) * r, 10 + Math.sin(a) * r);
              }
              c.closePath();
              c.fillStyle = lin(0, 0, 20, 20, '#f4f6f8', '#8d979e');
              c.fill();
              dot(10, 10, 7.2, col);
              dot(7.5, 7, 2.6, '#ffffff55');
              c.fillStyle = '#fff';
              c.font = '700 9px "Barlow Condensed",sans-serif';
              c.textAlign = 'center';
              c.textBaseline = 'middle';
              c.fillText('K', 10, 10.5);
            },
            3
          ),
        KAPPEN = many(4, kappe);
      const G = [
          [m + 96, 2.55],
          [m + 136, 2.8],
          [m + 176, 3.05]
        ],
        schaum = [],
        P = many(54, i => ({ x: R(20, w - 20), v: R(120, 210), s: R(8, 13), r: R(0, 6), q: R(-7, 7), at: 3.25 + i * 0.035, k: i % 4, y: -14, b: 0 })),
        staub = many(30, () => [R(-60, 60), R(0, 1), R(0.5, 1.4), R(0, 6)]);
      return {
        back(T, t) {
          const { c, glow, alpha } = T,
            hell = t < 0.72 ? 0 : t < 0.8 ? 0.5 : t < 0.9 ? 0.06 : t < 0.98 ? 0.6 : t < 1.08 ? 0.15 : 1,
            auf = at(t, 1.75, 2.05),
            winkel = auf ? 1.25 * ease(auf) * (1 + 0.38 * Math.exp(-(t - 1.75) * 2.2) * Math.sin((t - 1.75) * 7)) : 0;
          c.drawImage(wand, 0, 0, w, 360);
          if (winkel > 0.02) c.drawImage(licht, 0, 0, w, 360);
          else T.box(m - dx, 68, 2 * dx, 200, '#1c0b04');
          glow(m, 170, 14, '#ffb44a', hell * 0.8 * (1 - auf), 100);
          for (const s of [-1, 1]) {
            c.save();
            c.translate(m + s * dx, 116);
            c.scale(-s * Math.max(0.1, Math.cos(winkel)), 1);
            c.transform(1, Math.sin(winkel) * 0.2, 0, 1, 0, 0);
            c.drawImage(fluegel, 0, 0, dx, 128);
            c.fillStyle = `rgba(0,0,0,${0.5 * Math.sin(Math.min(1.5, Math.abs(winkel)))})`;
            c.fillRect(0, 4, dx, 122);
            c.restore();
          }
          T.box(0, 0, w, 360, `rgba(8,3,1,${0.86 - 0.42 * hell - 0.38 * ease(auf)})`);
          alpha(1, () => c.drawImage(aus, 0, 0, w, 360));
          if (hell) {
            const f = t > 1.1 ? 0.93 + 0.07 * Math.sin(t * 31) : hell;
            alpha(f, () => c.drawImage(an, 0, 0, w, 360));
            glow(m, 34, 210, '#ff2f62', 0.3 * f, 80);
          }
          if (auf) {
            T.add(() => {
              for (let i = 0; i < 7; i++) {
                c.globalAlpha = 0.06 * ease(auf);
                T.poly(
                  T.lin(0, 190, 0, 300, '#ffdf9a00', '#ffcf7a', '#ffb44a00'),
                  [m - 50 - i * 6, 150],
                  [m + 50 + i * 6, 150],
                  [m + 90 + i * 32, 300],
                  [m - 90 - i * 32, 300]
                );
              }
            });
            T.add(() =>
              staub.forEach(([x, y, v, p]) => {
                c.globalAlpha = 0.5 * auf * (0.5 + 0.5 * Math.sin(t * 2 * v + p));
                T.dot(m + x * (1 + y) + Math.sin(t * v + p) * 6, 90 + ((y - t * 0.04 * v + 9) % 1) * 170, 1.1, '#fff0c4');
              })
            );
          }
        },
        front(T, t, dt) {
          const { c, glow, put } = T,
            hell = at(t, 1.75, 2.1);
          c.drawImage(tresen, 0, 0, w, 360);
          T.box(0, TOP - 4, w, 102, `rgba(8,3,1,${0.8 - 0.25 * at(t, 0.98, 1.1) - 0.5 * hell})`);
          glow(m, TOP + 2, 130, '#ffcf7a', 0.45 * hell, 14);
          if (t > 1) glow(m, TOP + 3, 200, '#ff2f62', 0.16, 10);
          G.forEach(([x, s], i) => {
            if (t < s) return;
            const q = ease((t - s) / 0.55),
              X = w + 40 + (x - w - 40) * q,
              sw = Math.sin((t - s) * 14) * 0.16 * Math.exp(-(t - s) * 3.6);
            T.alpha(0.35, () => T.oval(X, TOP + 3, 17, 3, '#000'));
            put(krug, X, TOP - 19 - Math.abs(sw) * 10, 40, -sw - (1 - q) * 0.1);
            if (!schaum[i] && t > s + 0.3) {
              schaum[i] = many(16, () => ({ x, y: TOP - 40, vx: R(-70, 50), vy: R(-130, -50), r: R(1.2, 3.2) }));
            }
            (schaum[i] || []).forEach(f => {
              f.vy += 380 * dt;
              f.x += f.vx * dt;
              f.y += f.vy * dt;
              if (f.y < TOP + 6) T.dot(f.x, f.y, f.r, '#fffdf2');
            });
          });
          for (const p of P) {
            if (t < p.at) continue;
            p.v += 420 * dt;
            p.y += p.v * dt;
            p.r += p.q * dt;
            if (p.y > TOP + 4 && p.b < 2 && p.v > 0) {
              p.b++;
              p.v *= -0.36;
              p.y = TOP + 4;
            }
            if (p.y < 380) put(KAPPEN[p.k], p.x, p.y, p.s, p.r, 0.35 + 0.65 * Math.abs(Math.cos(t * 4 + p.q)));
          }
        }
      };
    },

    /* ---------- Sina: Mondlicht im Museum, rote Laser, sie kommt am Seil und nimmt die Uhr mit ---------- */
    sina(E) {
      const { w, m, still, bild } = E,
        F = 322,
        vx = m - 152;
      const saal = still(T => {
        const { box, lin, poly, round, line, dot, glow, oval } = T;
        box(0, 0, w, 360, lin(0, 0, 0, 320, '#1a2748', '#2a3b66', '#1c2849'));
        for (let x = (m % 118) - 118; x < w + 60; x += 118) {
          round(x - 9, 64, 18, F - 96, 1, lin(x - 9, 0, x + 9, 0, '#1b2748', '#7d8fc0', '#4a5a8c', '#18223f'));
          for (const q of [-4, 0, 4]) box(x + q, 78, 0.8, F - 122, '#0b132a66');
          box(x - 14, 54, 28, 10, lin(0, 54, 0, 64, '#93a4d2', '#3a4878'));
          box(x - 13, F - 40, 26, 9, lin(0, F - 40, 0, F - 31, '#93a4d2', '#2d3a66'));
        }
        box(0, 44, w, 10, lin(0, 44, 0, 54, '#7d8fc0', '#2a3762'));
        box(0, F - 32, w, 5, '#6f80b2');
        box(0, F - 27, w, 387 - F, lin(0, F - 27, 0, 360, '#23315a', '#0c1430'));
        for (let i = -14; i <= 14; i++) line('#8fa6e01c', 1, [m + i * 40, F - 27], [m + i * 96, 360]);
        for (const y of [F - 18, F - 3, F + 18]) line('#8fa6e01c', 1, [0, y], [w, y]);
        for (const [x, k] of [
          [m - 232, 0],
          [m + 146, 1],
          [m + 264, 2]
        ]) {
          round(x - 34, 104, 68, 84, 2, lin(x - 34, 104, x + 34, 188, '#e3c98a', '#6d5322', '#c9a85c'));
          box(x - 28, 110, 56, 72, ['#3b4a6e', '#33506a', '#4a3a66'][k]);
          if (k === 1) {
            poly('#dfe6f4', [x - 17, 126], [x - 8, 142], [x + 8, 142], [x + 17, 126], [x + 14, 152], [x, 172], [x - 14, 152]);
            poly('#aeb9d2', [x - 14, 152], [x, 158], [x + 14, 152], [x, 172]);
            dot(x - 6, 150, 1.8, '#16203a');
            dot(x + 6, 150, 1.8, '#16203a');
            dot(x, 169, 2.2, '#16203a');
          } else if (k) {
            dot(x + 9, 128, 7, '#f0e6b8');
            poly('#6f5a9a', [x - 28, 182], [x - 8, 142], [x + 8, 164], [x + 18, 150], [x + 28, 182]);
          } else {
            oval(x, 150, 13, 17, '#e5c4a8');
            oval(x, 134, 15, 9, '#5a3a2a');
            poly('#7a2a3a', [x - 22, 182], [x, 164], [x + 22, 182]);
          }
        }
        /* Oberlicht */ poly('#0b1230', [m - 92, 0], [m + 92, 0], [m + 66, 40], [m - 66, 40]);
        poly(lin(0, 0, 0, 40, '#0f1c4a', '#28407e'), [m - 86, 0], [m + 86, 0], [m + 62, 37], [m - 62, 37]);
        for (let i = 0; i < 22; i++) dot(m - 70 + ((i * 53) % 140), 2 + ((i * 17) % 32), 0.7, '#fff');
        dot(m + 34, 16, 11, '#fdf8e2');
        dot(m + 30, 13, 2.2, '#e2dcc0');
        dot(m + 38, 19, 1.6, '#e2dcc0');
        glow(m + 34, 16, 46, '#dfe8ff', 0.6);
        /* Vitrine */ round(vx - 26, F - 74, 52, 76, 2, lin(vx - 26, 0, vx + 26, 0, '#2a3558', '#7486b4', '#39466f'));
        box(vx - 30, F - 80, 60, 7, '#a9b8df');
        oval(vx, F - 81, 21, 4.5, '#6d1023');
        oval(vx, F - 83, 18, 4, '#a3273b');
      });
      const uhr = bild(
        40,
        48,
        ({ dot, ring, line, lin, c, round }) => {
          ring(20, 7, 4, 2, '#dfe6ee');
          round(17.5, 9, 5, 5, 1, '#c3ccd6');
          dot(20, 29, 16.5, lin(4, 12, 36, 46, '#ffffff', '#9aa6b4', '#eef3f8', '#6f7b88'));
          dot(20, 29, 13, '#fbfdff');
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * TAU;
            line(
              '#2a3550',
              i % 3 ? 0.8 : 1.7,
              [20 + Math.cos(a) * 11, 29 + Math.sin(a) * 11],
              [20 + Math.cos(a) * (i % 3 ? 9.8 : 8.8), 29 + Math.sin(a) * (i % 3 ? 9.8 : 8.8)]
            );
          }
          line('#16203a', 1.7, [20, 29], [20, 21]);
          line('#16203a', 1.3, [20, 29], [26.5, 32]);
          dot(20, 29, 1.5, '#a3273b');
          c.fillStyle = '#ffffff55';
          c.beginPath();
          c.ellipse(14.5, 23, 5, 3, -0.7, 0, TAU);
          c.fill();
        },
        3
      );
      const L = [
          [-20, 96, w + 20, 214, 0],
          [-20, 232, w + 20, 128, 1],
          [-20, 168, w + 20, 262, 0],
          [m - 250, -10, m + 120, 370, 1],
          [m + 270, -10, m - 90, 370, 0],
          [-20, 282, w + 20, 196, 1],
          [m - 60, -10, m - 230, 370, 0]
        ],
        glanz = many(34, () => [R(0, w), R(20, 330), R(0, 6), R(2, 5)]);
      const strahl = (T, [x0, y0, x1, y1], i, t) => {
        const an = at(t, 0.95 + i * 0.09, 1.05 + i * 0.09),
          weg = at(t, 3 + i * 0.08, 3.06 + i * 0.08),
          a = an * (1 - weg) * (t > 2.85 && t < 3 ? (Math.sin(t * 90) > 0 ? 1 : 0.2) : 1);
        if (a < 0.02) return;
        const q = Math.sin(t * 0.9 + i * 2) * 26;
        T.add(() => {
          T.c.globalAlpha = a * 0.32;
          T.line('#ff1f3d', 7, [x0, y0 + q], [x1, y1 - q]);
          T.c.globalAlpha = a * 0.8;
          T.line('#ff2f4a', 2, [x0, y0 + q], [x1, y1 - q]);
          T.c.globalAlpha = a;
          T.line('#ffc4cc', 0.8, [x0, y0 + q], [x1, y1 - q]);
        });
      };
      const hx = m + E.F.b * 0.4,
        hy = E.F.y + E.F.b * 0.43;
      return {
        back(T, t) {
          const { c, glow } = T,
            mond = at(t, 0.65, 1.4),
            weg = t > 3.05;
          c.drawImage(saal, 0, 0, w, 360);
          T.box(0, 0, w, 360, `rgba(2,5,18,${0.95 - 0.62 * mond - 0.14 * at(t, 3.05, 3.3)})`);
          T.add(() => {
            c.globalAlpha = 0.3 * mond;
            T.poly(T.lin(0, 30, 0, 350, '#cfdcff', '#8fb0ff33', '#8fb0ff00'), [m - 62, 36], [m + 62, 36], [m + 128, 350], [m - 128, 350]);
          });
          T.glow(m, F + 6, 150, '#9fbcff', 0.5 * mond, 26);
          for (const [p, v, x0] of [
            [0, 1.3, -0.32],
            [2, 1.7, 0.34]
          ]) {
            const a = at(t, 0.3, 0.5) * (1 - at(t, 2.7, 2.9));
            T.glow(m + (x0 + Math.sin(t * v + p) * 0.14) * w, 150 + Math.cos(t * v * 1.3 + p) * 60, 58, '#ffe9b0', 0.42 * a);
          }
          if (!weg) {
            T.put(uhr, vx, F - 104, 25, 0.06);
            glow(vx, F - 104, 34, '#dfe9ff', 0.55 * mond);
          } else {
            T.star(vx, F - 104, 26 * Math.max(0, 1 - (t - 3.05) * 2), 1 - (t - 3.05) * 2);
          }
          T.alpha(0.85, () => {
            c.strokeStyle = '#dfe9ff';
            c.lineWidth = 1;
            c.strokeRect(vx - 21, F - 126, 42, 46);
            T.poly('#cfe0ff26', [vx - 21, F - 126], [vx + 21, F - 126], [vx + 21, F - 80], [vx - 21, F - 80]);
            T.poly('#ffffff30', [vx - 14, F - 126], [vx - 5, F - 126], [vx - 14, F - 80], [vx - 21, F - 80]);
          });
          L.slice(0, 5).forEach((l, i) => strahl(T, l, i, t));
          {
            const s = ease(at(t, 1.45, 1.8));
            if (s) {
              const e = 36 + s * 262 * (1 - ease(at(t, 2.75, 3.1))),
                z = Math.sin(t * 3) * 3 * (1 - at(t, 2.6, 3));
              c.strokeStyle = '#0a1024';
              c.lineWidth = 4;
              c.beginPath();
              c.moveTo(m, 0);
              c.quadraticCurveTo(m + z, e / 2, m, e);
              c.stroke();
              c.strokeStyle = '#cdb98a';
              c.lineWidth = 2.2;
              c.stroke();
            }
          }
        },
        front(T, t) {
          const { c } = T;
          L.slice(5).forEach((l, i) => strahl(T, l, i + 5, t));
          if (t > 3.2) {
            const a = Math.sin((t - 3.2) * 3.6) * 0.5 * Math.exp(-(t - 3.2) * 0.22),
              l = 30,
              q = ease(at(t, 3.2, 3.5)),
              X = hx + Math.sin(a) * l * q,
              Y = hy + Math.cos(a) * l * q;
            c.strokeStyle = '#eef3fa';
            c.lineWidth = 1.5;
            c.setLineDash([2.4, 1.4]);
            c.beginPath();
            c.moveTo(hx, hy);
            c.lineTo(X, Y);
            c.stroke();
            c.setLineDash([]);
            T.put(uhr, X + Math.sin(a) * 15, Y + Math.cos(a) * 15, 30, -a);
            T.star(X + 6, Y + 6, 13, 0.5 + 0.5 * Math.sin(t * 5));
          }
          if (t > 3.05) {
            T.box(0, 0, w, 360, `rgba(225,235,255,${0.75 * Math.max(0, 1 - (t - 3.05) * 3.5)})`);
            glanz.forEach(([x, y, p, r]) => T.star(x, y + (t - 3) * 9, r, Math.max(0, Math.sin(t * 2.6 + p)) * 0.8 * at(t, 3.1, 3.6), '#dfe9ff'));
          }
        }
      };
    },

    /* ---------- Aurelio: Das Rad dreht sich, die Tresortür schwingt auf, Gold strömt heraus ---------- */
    aurelio(E) {
      const { w, m, still, bild } = E,
        cy = 168,
        r = 122;
      const wand = still(({ box, lin, round, dot, ring, rad, c, line }) => {
        box(0, 0, w, 360, lin(0, 0, 0, 340, '#3a4048', '#5b636d', '#2b3037'));
        for (let y = 6; y < 300; y += 36)
          for (let x = (m % 52) - 52; x < w; x += 52) {
            if (Math.hypot(x + 24 - m, y + 16 - cy) < r + 26) continue;
            round(x + 1.5, y, 49, 33, 2, lin(x, y, x + 49, y + 33, '#7d8792', '#454c55', '#2b3037'));
            round(x + 5, y + 4, 42, 25, 1.5, lin(x, y, x, y + 28, '#626b76', '#4a525c'));
            dot(x + 38, y + 16, 3.6, '#22262c');
            dot(x + 37.5, y + 15.5, 2.6, '#d9b04e');
            box(x + 9, y + 8, 14, 5, '#d9b04e99');
          }
        box(0, 300, w, 60, lin(0, 300, 0, 360, '#4a3a22', '#120c05'));
        for (let i = -12; i <= 12; i++) line('#ffd98a22', 1, [m + i * 46, 300], [m + i * 110, 360]);
        dot(m, cy, r + 20, lin(m - r, cy - r, m + r, cy + r, '#aeb8c2', '#4a525c', '#8c96a1', '#2b3037'));
        ring(m, cy, r + 13, 2, '#20242a');
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * TAU;
          dot(m + Math.cos(a) * (r + 13), cy + Math.sin(a) * (r + 13), 3.2, '#2b3037');
          dot(m + Math.cos(a) * (r + 13) - 0.7, cy + Math.sin(a) * (r + 13) - 0.7, 2.2, '#c9d2da');
        }
        dot(m, cy, r + 3, '#0c0a06');
      });
      const barren = bild(
        44,
        20,
        ({ poly, lin }) => {
          poly(lin(0, 6, 0, 20, '#ffdf7a', '#c98a16'), [2, 19], [8, 6], [36, 6], [42, 19]);
          poly('#fff3b8', [8, 6], [12, 1], [40, 1], [36, 6]);
          poly('#a8690c', [36, 6], [40, 1], [44, 13], [42, 19]);
          poly('#fff8', [10, 9], [22, 9], [20, 12], [9, 12]);
        },
        3
      );
      const kammer = still(T => {
        const { c, box, rad, glow, put } = T;
        c.save();
        c.beginPath();
        c.arc(m, cy, r, 0, TAU);
        c.clip();
        box(m - r, cy - r, 2 * r, 2 * r, rad(m, cy - 10, r * 1.1, '#fff6c8', '#ffcf4a', '#b8740e', '#4a2a04'));
        for (let s = 0; s < 6; s++)
          for (const d of [-1, 1]) for (let i = 0; i < 3; i++) put(barren, m + d * (56 + i * 32 + (s % 2) * 9), cy + 104 - s * 16 - i * 3, 34);
        for (let i = 0; i < 40; i++) {
          const a = (i / 40) * TAU;
          c.globalAlpha = 0.1;
          T.poly('#fff8d8', [m, cy], [m + Math.cos(a) * 160, cy + Math.sin(a) * 160], [m + Math.cos(a + 0.07) * 160, cy + Math.sin(a + 0.07) * 160]);
        }
        c.globalAlpha = 1;
        box(m - r, cy + 112, 2 * r, 20, '#8a560a');
        glow(m, cy, 130, '#fff0a8', 0.6);
        c.restore();
      });
      const tuer = bild(
        2 * r,
        2 * r,
        ({ dot, ring, lin, rad, c, line, round }) => {
          dot(r, r, r - 1, lin(0, 0, 2 * r, 2 * r, '#dfe6ec', '#7d8792', '#c3ccd4', '#4a525c'));
          ring(r, r, r - 9, 3, '#59626d');
          ring(r, r, r - 12, 1, '#fff9');
          dot(r, r, r - 24, lin(0, 2 * r, 2 * r, 0, '#b8c2cb', '#5b646e', '#a5afb8'));
          ring(r, r, r - 24, 2, '#3a4149');
          ring(r, r, r - 46, 5, '#d9b04e');
          ring(r, r, r - 46, 1.2, '#fff3b8');
          for (let i = 0; i < 16; i++) {
            const a = (i / 16) * TAU;
            dot(r + Math.cos(a) * (r - 17), r + Math.sin(a) * (r - 17), 4, '#4a525c');
            dot(r + Math.cos(a) * (r - 17) - 1, r + Math.sin(a) * (r - 17) - 1, 2.8, '#eef3f7');
          }
          for (let i = 0; i < 90; i++) {
            const a = (i / 90) * TAU;
            line(
              i % 2 ? '#ffffff12' : '#0000000d',
              1.2,
              [r + Math.cos(a) * 80, r + Math.sin(a) * 80],
              [r + Math.cos(a) * (r - 27), r + Math.sin(a) * (r - 27)]
            );
          }
        },
        2
      );
      const rad5 = bild(
        120,
        120,
        ({ dot, ring, line, lin, c }) => {
          for (let i = 0; i < 5; i++) {
            const a = (i / 5) * TAU - 0.3;
            line('#6b4a0c', 10, [60, 60], [60 + Math.cos(a) * 50, 60 + Math.sin(a) * 50]);
            line('#e8b93e', 7, [60, 60], [60 + Math.cos(a) * 50, 60 + Math.sin(a) * 50]);
            line('#fff3b8', 1.6, [59, 58], [59 + Math.cos(a) * 48, 58 + Math.sin(a) * 48]);
            dot(60 + Math.cos(a) * 52, 60 + Math.sin(a) * 52, 7, '#8a5d10');
            dot(59 + Math.cos(a) * 52, 59 + Math.sin(a) * 52, 5.5, '#ffdf7a');
          }
          ring(60, 60, 34, 7, '#6b4a0c');
          ring(60, 60, 34, 4.5, '#e8b93e');
          dot(60, 60, 15, '#6b4a0c');
          dot(60, 60, 13, lin(48, 48, 72, 72, '#fff3b8', '#d79a1e', '#8a5d10'));
        },
        2
      );
      const muenze = bild(
          30,
          30,
          ({ dot, lin, ring }) => {
            dot(15, 15, 14, lin(2, 2, 28, 28, '#fff3b8', '#f2b92c', '#a8690c'));
            ring(15, 15, 10, 1.4, '#a8690c');
            dot(11, 10, 3, '#fff8');
          },
          3
        ),
        haufen = still(({ put, c, glow }) => {
          const q = seeded(5);
          for (const d of [-1, 1]) {
            for (let i = 0; i < 210; i++) {
              const u = q(),
                X = d < 0 ? u * u * 210 : w - u * u * 210,
                h = 78 * (1 - u * u) * (0.3 + 0.7 * q());
              put(muenze, X, 366 - h, 17, 0, 1);
              put(muenze, X, 364 - h, 17, q() * 6, 0.35 + q() * 0.6);
            }
            for (let i = 0; i < 3; i++) put(barren, d < 0 ? 34 + i * 40 : w - 34 - i * 40, 296 + i * 21 + (i === 0 ? 0 : 3), 46, d * -0.12);
          }
        });
      const M = many(76, i => ({
          at: 2.55 + R(0, 1.5),
          a: R(-2.9, -0.24),
          v: R(130, 330),
          r: R(0, 6),
          q: R(-9, 9),
          s: R(10, 19),
          x: m + R(-40, 40),
          y: cy + 40
        })),
        funkeln = many(30, () => [R(0, w), R(200, 350), R(0, 6), R(4, 9)]);
      return {
        back(T, t) {
          const { c, glow } = T,
            an = at(t, 0.62, 0.8),
            auf = inout(at(t, 2.05, 2.85)),
            a = auf * 1.42,
            zu = Math.cos(a);
          c.drawImage(wand, 0, 0, w, 360);
          T.box(0, 0, w, 360, `rgba(4,3,1,${0.95 - 0.5 * an - 0.35 * auf})`);
          glow(m, cy, 250, '#ffe9c0', 0.34 * an * (1 - auf));
          if (auf) {
            T.alpha(at(auf, 0, 0.2), () => c.drawImage(kammer, 0, 0, w, 360));
            T.add(() => {
              for (let i = 0; i < 14; i++) {
                const q = (i / 14) * TAU + t * 0.16;
                c.globalAlpha = 0.13 * auf;
                T.poly(
                  T.rad(m, cy, 420, '#ffe07a', '#ffb52a55', '#ffb52a00'),
                  [m, cy],
                  [m + Math.cos(q) * 460, cy + Math.sin(q) * 460],
                  [m + Math.cos(q + 0.2) * 460, cy + Math.sin(q + 0.2) * 460]
                );
              }
            });
            glow(m, cy, 230, '#ffcf4a', 0.5 * auf);
          }
          {
            const z = at(t, 1.95, 2.06),
              hx = m - r;
            for (let i = 0; i < 12; i++) {
              const q = (i / 12) * TAU + 0.26,
                l = r - 3 + 9 * (1 - z);
              if (auf < 0.02)
                T.line('#dfe6ec', 6, [m + Math.cos(q) * (r - 14), cy + Math.sin(q) * (r - 14)], [m + Math.cos(q) * l, cy + Math.sin(q) * l]);
            }
            c.save();
            c.translate(hx, 0);
            const d = Math.sin(a) * 30;
            if (d > 1) {
              T.c.fillStyle = T.lin(2 * r * zu, 0, 2 * r * zu + d, 0, '#59626d', '#dfe6ec', '#4a525c');
              c.beginPath();
              c.ellipse(2 * r * zu * 0.5 + d, cy, r * zu, r, 0, -Math.PI / 2, Math.PI / 2);
              c.lineTo(2 * r * zu * 0.5, cy + r);
              c.ellipse(2 * r * zu * 0.5, cy, r * zu, r, 0, Math.PI / 2, -Math.PI / 2, true);
              c.closePath();
              c.fill();
            }
            c.scale(zu, 1);
            c.drawImage(tuer, 0, cy - r, 2 * r, 2 * r);
            const s = inout(at(t, 0.95, 1.95));
            c.translate(r, cy);
            c.rotate(s * 9.4);
            c.drawImage(rad5, -62, -62, 124, 124);
            c.restore();
            if (auf)
              T.alpha(0.45 * auf, () => {
                c.save();
                c.translate(hx, 0);
                c.scale(zu, 1);
                T.dot(r, cy, r, '#2a1a00');
                c.restore();
              });
          }
          T.alpha(at(t, 2.7, 3.1) * 0.5, () => T.oval(m, E.F.y + E.F.b * 1.83, 60, 8, '#000'));
        },
        front(T, t, dt) {
          const { c } = T,
            q = ease(at(t, 2.7, 3.7));
          if (q) c.drawImage(haufen, 0, 100 * (1 - q), w, 360);
          for (const p of M) {
            const z = t - p.at;
            if (z < 0) continue;
            const X = p.x + Math.cos(p.a) * p.v * z,
              Y = p.y + Math.sin(p.a) * p.v * z + 210 * z * z;
            if (Y < 380) T.put(muenze, X, Y, p.s, p.r + p.q * z, Math.cos(p.r + z * 9));
          }
          if (q)
            funkeln.forEach(([x, y, p, s]) => {
              if (Math.abs(x - m) > 110) T.star(x, y, s, Math.max(0, Math.sin(t * 3 + p)) * q, '#fff6cf');
            });
          T.glow(m, cy, 330, '#ffe28c', 0.8 * Math.max(0, 1 - Math.abs(t - 2.6) * 2.4));
        }
      };
    },

    /* ---------- Blanche: Laufsteg in Paris, Blitzlicht, Eiskristalle ---------- */
    blanche(E) {
      const { w, m, still, bild } = E,
        hz = 172,
        q = (u, z) => {
          const p = z * z * 0.75 + z * 0.25;
          return [m + u * (34 + 150 * p), hz + (366 - hz) * p];
        };
      const saal = still(T => {
        const { box, lin, poly, round, line, dot, c } = T,
          r = seeded(17);
        box(0, 0, w, 360, lin(0, 0, 0, 360, '#0b1420', '#182838', '#0a1018'));
        for (const y of [16, 30]) line('#4a5a6a', 2.4, [0, y], [w, y]);
        for (let x = 0; x < w; x += 14) line('#3a4856', 1.3, [x, 16], [x + 7, 30], [x + 14, 16]);
        round(m - 92, 40, 184, hz - 34, 6, lin(m - 92, 0, m + 92, 0, '#8fa3b2', '#f4fafd', '#8fa3b2'));
        box(m - 82, 50, 164, hz - 46, '#101c28');
        poly(lin(0, hz, 0, 360, '#dfeaf2', '#ffffff', '#c3d2de'), q(-1, 0), q(1, 0), q(1, 1), q(-1, 1));
        for (let i = 1; i < 9; i++) {
          const z = i / 9;
          line('#9fb4c433', 1, q(-1, z), q(1, z));
        }
        for (let row = 0; row < 6; row++) {
          const z = 0.2 + row * 0.17,
            s = 5 + row * 6.2;
          for (const d of [-1, 1])
            for (let i = 0; i < 9; i++) {
              const [X0, Y0] = q(d * 1.15, z),
                X = X0 + d * (s * 2.2 + 3 + i * s * 2.5) + (r() - 0.5) * s,
                Y = Y0 - s * 0.6 + (r() - 0.5) * s * 0.5,
                col = ['#0a1119', '#0d1620', '#111c28'][row % 3];
              dot(X, Y - s * 1.15, s * 0.72, col);
              round(X - s * 1.15, Y - s * 0.5, s * 2.3, s * 3.5, s * 0.9, col);
              c.strokeStyle = '#7fa6c826';
              c.lineWidth = 1;
              c.beginPath();
              c.arc(X, Y - s * 1.15, s * 0.72, 3.5, 6);
              c.stroke();
            }
        }
      });
      const flocke = k =>
          bild(
            40,
            40,
            ({ line, c }) => {
              for (let i = 0; i < 6; i++) {
                c.save();
                c.translate(20, 20);
                c.rotate((i * TAU) / 6);
                const f = ['#ffffff', '#d9f1ff', '#bfe6fb'][k];
                line(f, 1.7, [0, 0], [0, -17]);
                for (const [y, l] of [
                  [-6, 4 - k],
                  [-10, 5.5],
                  [-14, 3 + k]
                ]) {
                  line(f, 1.3, [0, y], [l * 0.8, y - l * 0.7]);
                  line(f, 1.3, [0, y], [-l * 0.8, y - l * 0.7]);
                }
                c.restore();
              }
            },
            3
          ),
        FL = many(3, flocke);
      const frost = still(({ line, c, rad, box }) => {
        const r = seeded(41),
          ast = (x, y, a, l, d) => {
            if (d < 0 || l < 3) return;
            const X = x + Math.cos(a) * l,
              Y = y + Math.sin(a) * l;
            line(`rgba(232,247,255,${0.16 + d * 0.13})`, 0.5 + d * 0.42, [x, y], [X, Y]);
            for (let i = 1; i < 5; i++) {
              const q = i / 5;
              for (const s of [-1, 1]) ast(x + (X - x) * q, y + (Y - y) * q, a + s * 1.05, l * 0.36 * (1.15 - q), d - 1);
            }
            ast(X, Y, a + (r() - 0.5) * 0.4, l * 0.6, d - 1);
          };
        for (const [x, y, a] of [
          [0, 0, 0.75],
          [w, 0, 2.4],
          [0, 360, -0.75],
          [w, 360, -2.4]
        ]) {
          for (let i = -2; i < 3; i++) ast(x, y, a + i * 0.3, 58 + r() * 34, 3);
        }
      });
      const F = many(46, () => ({ x: R(0, w), y: R(-360, 0), v: R(24, 64), s: R(6, 17), p: R(0, 6), k: Math.floor(R(0, 3)), q: R(-1.2, 1.2) })),
        blitz = many(15, i => ({ at: 1.9 + i * 0.11 + R(0, 0.3), x: 0, y: 0 }));
      return {
        back(T, t) {
          const { c, glow } = T,
            an = at(t, 0.7, 1.7),
            auf = inout(at(t, 1.45, 2.15));
          c.drawImage(saal, 0, 0, w, 360);
          T.box(0, 0, w, 360, `rgba(3,7,14,${0.93 - 0.5 * an - 0.22 * auf})`);
          if (auf) {
            T.box(m - 82, 50, 164, hz - 50, T.lin(0, 50, 0, hz, '#4f93c4', '#a5d3ee', '#e6f6ff'));
            glow(m, 110, 130, '#8fcdf0', auf * 0.45);
          }
          for (const d of [-1, 1]) {
            const b = 82 * (1 - auf * 0.84);
            for (let i = 0; i < 9; i++) {
              const x0 = d < 0 ? m - 82 + (i * b) / 9 : m + 82 - ((i + 1) * b) / 9;
              T.box(x0, 50, b / 9 + 0.5, hz - 50, T.lin(x0, 0, x0 + b / 9, 0, '#7d95a8', '#eef6fb', '#8fa6b8'));
            }
          }
          T.box(m - 82, 50, 164, hz - 50, `rgba(3,7,14,${0.86 * (1 - at(t, 0.9, 1.9))})`);
          T.poly(`rgba(240,249,255,${0.1 * an + 0.16 * auf})`, q(-1, 0), q(1, 0), q(1, 1), q(-1, 1));
          for (let i = 0; i < 15; i++) {
            const z = (i / 14) ** 0.8,
              a = at(t, 0.7 + i * 0.055, 0.76 + i * 0.055),
              s = 1 + z * z * 2.3;
            if (a)
              for (const d of [-1, 1]) {
                const [x, y] = q(d * 1.02, z);
                T.dot(x, y, s, `rgba(255,255,255,${a})`);
                glow(x, y, s * 6.5, '#8fd4ff', a * 0.5);
              }
          }
          T.add(() => {
            for (const [x, p, v] of [
              [0.12, 0, 0.7],
              [0.33, 2, 0.9],
              [0.67, 4, 0.8],
              [0.88, 5.5, 0.7]
            ]) {
              c.save();
              c.translate(x * w, 24);
              c.rotate((0.5 - x) * 0.9 + Math.sin(t * v + p) * 0.22);
              c.globalAlpha = 0.2 * auf;
              T.poly(T.lin(0, 0, 0, 330, '#e8f7ff', '#8fcdf0', '#8fcdf000'), [-4, 0], [4, 0], [54, 330], [-54, 330]);
              c.restore();
            }
          });
          for (const b of blitz) {
            if (t < b.at) continue;
            if (t > b.at + 0.16 || !b.x) {
              if (b.x) b.at = t + R(0.05, 0.8) * (t > 5 ? 2.4 : 1);
              b.x = (Math.random() < 0.5 ? R(0.02, 0.28) : R(0.72, 0.98)) * w;
              b.y = R(200, 335);
              continue;
            }
            const a = 1 - (t - b.at) / 0.16;
            T.star(b.x, b.y, 24, a);
            glow(b.x, b.y, 60, '#ffffff', a * 0.8);
          }
        },
        front(T, t, dt) {
          const { c } = T;
          if (t > 1.7)
            for (const f of F) {
              f.y += f.v * dt;
              if (f.y > 380) f.y = -20;
              T.put(FL[f.k], f.x + Math.sin(t * 0.8 + f.p) * 12, f.y, f.s, t * f.q + f.p, 1, 0.85);
            }
          const z = ease(at(t, 3.5, 4.7));
          if (z) {
            c.save();
            c.beginPath();
            c.rect(0, 0, w, 360);
            c.ellipse(m, 180, Math.max(1, w * 0.62 - z * w * 0.2), Math.max(1, 330 - z * 150), 0, 0, TAU, true);
            c.clip();
            c.drawImage(frost, 0, 0, w, 360);
            c.restore();
          }
          T.box(0, 0, w, 360, `rgba(255,255,255,${0.85 * Math.max(0, 1 - Math.abs(t - 3.72) * 7)})`);
        }
      };
    },

    /* ---------- Magnus: Ein Riesendiamant sinkt herab, zerspringt und gibt den König frei ---------- */
    magnus(E) {
      const { w, m, still } = E,
        cy = 170,
        BANG = 2.7,
        B = 104;
      const saal = still(T => {
        const { box, lin, poly, round, dot } = T;
        box(0, 0, w, 360, lin(0, 0, 0, 320, '#0d0820', '#2b1a5c', '#140a30'));
        for (const [d, s] of [
          [-1, 1],
          [1, 1],
          [-1, 0.72],
          [1, 0.72]
        ].reverse()) {
          const x = m + d * (s === 1 ? 250 : 166),
            b = 42 * s;
          round(x - b / 2, 0, b, 304, 1, lin(x - b / 2, 0, x + b / 2, 0, '#1a1040', '#8d78d8', '#4a3790', '#120a2c'));
          for (const q of [-0.28, 0, 0.28]) box(x + q * b, 0, 1, 290, '#0004');
          round(x - b * 0.68, 290, b * 1.36, 14, 2, lin(0, 290, 0, 304, '#b9a6ff', '#2d1d63'));
        }
        box(0, 302, w, 58, lin(0, 302, 0, 360, '#2a1a56', '#0a0518'));
        for (const [y, b, f] of [
          [300, 176, '#6f5bc0'],
          [312, 206, '#5a46a4'],
          [326, 240, '#473488']
        ]) {
          box(m - b, y, 2 * b, 14, lin(0, y, 0, y + 14, f, '#1c1140'));
          box(m - b, y, 2 * b, 1.5, '#d9ccff');
        }
        poly('#7a1c4b', [m - 46, 300], [m + 46, 300], [m + 84, 360], [m - 84, 360]);
        poly('#a3306a', [m - 40, 300], [m + 40, 300], [m + 74, 360], [m - 74, 360]);
        /* Thron */ poly(
          lin(m - 74, 0, m + 74, 0, '#7a5a18', '#ffe9a8', '#c9962f', '#7a5a18'),
          [m - 64, 300],
          [m - 72, 92],
          [m - 50, 112],
          [m - 34, 62],
          [m - 16, 92],
          [m, 34],
          [m + 16, 92],
          [m + 34, 62],
          [m + 50, 112],
          [m + 72, 92],
          [m + 64, 300]
        );
        poly(lin(0, 100, 0, 300, '#4a2a9a', '#1c0f48'), [m - 52, 300], [m - 56, 122], [m, 82], [m + 56, 122], [m + 52, 300]);
        for (let r = 0; r < 5; r++) for (let i = -2; i <= 2; i++) dot(m + i * 21 + (r % 2) * 10, 130 + r * 30, 1.7, '#e8dcff');
        for (const [x, y, s] of [
          [0, 34, 9],
          [-34, 62, 6],
          [34, 62, 6],
          [-72, 92, 5],
          [72, 92, 5]
        ]) {
          poly('#bdeeff', [m + x, y - s], [m + x + s, y], [m + x, y + s], [m + x - s, y]);
          poly('#fff', [m + x, y - s], [m + x + s * 0.4, y - s * 0.1], [m + x - s * 0.5, y]);
        }
        for (const d of [-1, 1]) {
          round(m + d * 78 - 13, 206, 26, 96, 5, lin(m + d * 78 - 13, 0, m + d * 78 + 13, 0, '#8a6a20', '#ffe9a8', '#8a6a20'));
          dot(m + d * 78, 204, 11, '#59c8f5');
          dot(m + d * 78 - 3, 200, 4, '#e8faff');
        }
      });
      /* Facetten: Krone, Rundiste, Unterteil */
      const V = [];
      {
        const top = [
            [-0.42, -0.62],
            [-0.14, -0.62],
            [0.14, -0.62],
            [0.42, -0.62]
          ],
          mid = [
            [-0.98, -0.24],
            [-0.62, -0.24],
            [-0.24, -0.24],
            [0.24, -0.24],
            [0.62, -0.24],
            [0.98, -0.24]
          ],
          tip = [0, 0.98],
          up = [
            [-0.72, -0.46],
            [-0.28, -0.44],
            [0, -0.44],
            [0.28, -0.44],
            [0.72, -0.46]
          ],
          lo = [
            [-0.46, 0.24],
            [0, 0.34],
            [0.46, 0.24]
          ];
        V.push(
          [top[0], top[1], up[1]],
          [top[1], top[2], up[2]],
          [top[2], top[3], up[3]],
          [top[1], up[1], up[2]],
          [top[2], up[2], up[3]],
          [top[0], up[0], up[1]],
          [top[3], up[4], up[3]],
          [up[0], mid[0], mid[1]],
          [up[0], mid[1], up[1]],
          [up[1], mid[1], mid[2]],
          [up[1], mid[2], up[2]],
          [up[2], mid[2], mid[3]],
          [up[2], mid[3], up[3]],
          [up[3], mid[3], mid[4]],
          [up[3], mid[4], up[4]],
          [up[4], mid[4], mid[5]],
          [top[0], up[0], mid[0]],
          [top[3], mid[5], up[4]],
          [mid[0], mid[1], lo[0]],
          [mid[1], mid[2], lo[0]],
          [mid[2], lo[1], lo[0]],
          [mid[2], mid[3], lo[1]],
          [mid[3], lo[2], lo[1]],
          [mid[3], mid[4], lo[2]],
          [mid[4], mid[5], lo[2]],
          [mid[0], lo[0], tip],
          [lo[0], lo[1], tip],
          [lo[1], lo[2], tip],
          [lo[2], mid[5], tip]
        );
      }
      const TON = ['#ffffff', '#d9f4ff', '#a9e2fb', '#6fc4f0', '#8fb4ff', '#c4b0ff', '#5a8fdc', '#eafcff'],
        facette = (T, p, i, t, x, y, s, a = 1) => {
          const v = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 1.7),
            k = TON[Math.floor((i * 5 + Math.floor(v * 3)) % TON.length)];
          T.c.globalAlpha = a;
          T.poly(k, ...p.map(([X, Y]) => [x + X * s, y + Y * s]));
          T.c.globalAlpha = a * 0.5 * v;
          T.poly('#fff', ...p.map(([X, Y]) => [x + X * s, y + Y * s]));
          T.c.globalAlpha = a * 0.5;
          T.line('#ffffff', 0.7, ...p.map(([X, Y]) => [x + X * s, y + Y * s]), [x + p[0][0] * s, y + p[0][1] * s]);
        };
      const SCH = [];
      V.forEach((p, i) => {
        const g = p.reduce((a, [x, y]) => [a[0] + x / 3, a[1] + y / 3], [0, 0]),
          a = Math.atan2(g[1], g[0]) + R(-0.2, 0.2);
        for (let k = 0; k < 3; k++) {
          const z = [0.62, 0.4, 0.3][k];
          SCH.push({
            p: p.map(([x, y]) => [(x - g[0]) * z * R(0.9, 1.3), (y - g[1]) * z * R(0.9, 1.3)]),
            x: g[0] * B,
            y: g[1] * B,
            a: a + R(-0.4, 0.4),
            v: R(90, 330),
            r: R(0, 6),
            q: R(-2.5, 2.5),
            i: i + k,
            f: k === 0 && i % 2 === 0
          });
        }
      });
      const risse = many(7, i => {
          let a = (i / 7) * TAU + R(-0.2, 0.2),
            x = 0,
            y = 0;
          const l = [[0, 0]];
          for (let k = 0; k < 6; k++) {
            a += R(-0.6, 0.6);
            x += Math.cos(a) * 17;
            y += Math.sin(a) * 15;
            l.push([x, y]);
          }
          return l;
        }),
        funken = many(46, () => [R(0, w), R(0, 340), R(0, 6), R(3, 9)]),
        RB = ['#ff5f7a', '#ffb14a', '#fff06a', '#6affa0', '#5fd0ff', '#8f7bff', '#ff7bf0'];
      const scherben = (T, t, vorn) => {
        const z = t - BANG;
        if (z < 0) return;
        const f = 1 - Math.exp(-z * 2.3);
        for (const h of SCH)
          if (h.f === vorn) {
            const d = h.v * f * 1.15,
              a = h.a + z * 0.07,
              X = m + h.x * (1 - f) + Math.cos(a) * d * 1.25,
              Y = cy + h.y * (1 - f) + Math.sin(a) * d * 0.8 + z * 3 + Math.sin(t * 1.3 + h.r) * 3,
              r = h.r + h.q * (f * 1.6 + z * 0.16);
            if (Math.abs(X - m) < 70 && vorn && Y < 300) continue;
            T.c.save();
            T.c.translate(X, Y);
            T.c.rotate(r);
            T.c.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * 0.9 + h.r)));
            facette(T, h.p, h.i, t, 0, 0, 46, 0.9);
            T.c.restore();
          }
        T.c.globalAlpha = 1;
      };
      return {
        back(T, t) {
          const { c, glow } = T,
            da = at(t, 1, 2.3),
            bang = t >= BANG,
            z = t - BANG;
          c.drawImage(saal, 0, 0, w, 360);
          T.box(0, 0, w, 360, `rgba(3,1,10,${bang ? 0.12 + 0.3 * Math.exp(-z * 2) : 0.97 - 0.2 * da})`);
          if (!bang) {
            const y = cy - 230 * (1 - ease(at(t, 0.75, 2.2))) ** 1,
              s = B * (0.96 + 0.04 * Math.sin(t * 5)),
              sh = at(t, 2.15, BANG) * 3.4,
              X = m + R(-sh, sh),
              Y = y + R(-sh, sh);
            T.add(() => {
              for (let i = 0; i < 21; i++) {
                const a = (i / 21) * TAU + t * 0.35,
                  q = 0.5 + 0.5 * Math.sin(t * 2 + i * 2.1);
                c.globalAlpha = 0.2 * da * q;
                T.poly(
                  T.rad(X, Y, 470, RB[i % 7], RB[i % 7] + '55', RB[i % 7] + '00'),
                  [X, Y],
                  [X + Math.cos(a) * 480, Y + Math.sin(a) * 480],
                  [X + Math.cos(a + 0.1) * 480, Y + Math.sin(a + 0.1) * 480]
                );
              }
            });
            glow(X, Y, 190, '#8fd0ff', 0.55 * da + 0.15);
            c.save();
            c.translate(X, 0);
            c.scale(0.93 + 0.07 * Math.cos(t * 1.9), 1);
            V.forEach((p, i) => facette(T, p, i, t, 0, Y, s));
            c.globalAlpha = 1;
            const cr = at(t, 2.15, 2.6);
            if (cr)
              for (const l of risse) {
                const n = Math.ceil(cr * l.length);
                T.line('#ffffff', 2.6, ...l.slice(0, n + 1).map(([x, q]) => [x, Y + q]));
                T.line('#4a2a9a', 0.9, ...l.slice(0, n + 1).map(([x, q]) => [x, Y + q]));
              }
            c.restore();
            T.star(X - 40, Y - 48, 30 * (0.5 + 0.5 * Math.sin(t * 4)), 0.9);
            T.star(X + 52, Y - 20, 22 * (0.5 + 0.5 * Math.sin(t * 5 + 2)), 0.8);
          } else {
            T.add(() => {
              for (let i = 0; i < 12; i++) {
                const a = (i / 12) * TAU + t * 0.1;
                c.globalAlpha = 0.1;
                T.poly(
                  T.rad(m, cy - 30, 420, '#d9ccff', '#8f7bff44', '#8f7bff00'),
                  [m, cy - 30],
                  [m + Math.cos(a) * 440, cy - 30 + Math.sin(a) * 440],
                  [m + Math.cos(a + 0.22) * 440, cy - 30 + Math.sin(a + 0.22) * 440]
                );
              }
            });
            glow(m, cy - 20, 200, '#a58bff', 0.45);
            scherben(T, t, false);
            T.alpha(0.45, () => T.oval(m, E.F.y + E.F.b * 1.83, 66, 8, '#000'));
          }
        },
        front(T, t) {
          scherben(T, t, true);
          if (t > BANG) funken.forEach(([x, y, p, s]) => T.star(x, y, s, Math.max(0, Math.sin(t * 2.7 + p)) * 0.85, any(['#fff', '#d9f4ff'])));
          T.box(0, 0, w, 360, `rgba(255,255,255,${t < BANG ? 0.9 * at(t, BANG - 0.07, BANG) : 0.98 * Math.exp(-(t - BANG) * 4.2)})`);
        }
      };
    }
  };

  function play(hinten, vorn, id, o) {
    const W = o.W,
      H = o.H,
      k = (H * o.dpr) / 360,
      w = (W / H) * 360,
      size = (v, a, b, q) => {
        v.width = Math.round(a * q);
        v.height = Math.round(b * q);
        const c = v.getContext('2d');
        c.setTransform(q, 0, 0, q, 0, 0);
        return c;
      };
    const bild = (a, b, f, q = 2) => {
        const v = document.createElement('canvas');
        f(tool(size(v, a, b, q)));
        return v;
      },
      E = {
        w,
        m: w / 2,
        k,
        F: STAGE[id],
        bild,
        still: f => {
          const v = document.createElement('canvas');
          const c = size(v, w, 360, k);
          f(tool(c));
          return v;
        }
      };
    const a = tool(size(hinten, w, 360, k)),
      b = tool(size(vorn, w, 360, k)),
      S = SHOW[id](E);
    let stop = false,
      last = 0,
      t = o.from || 0;
    const step = dt => {
      for (const T of [a, b]) {
        T.c.setTransform(k, 0, 0, k, 0, 0);
        T.c.globalAlpha = 1;
        T.c.globalCompositeOperation = 'source-over';
      }
      S.back(a, t, dt);
      b.c.clearRect(0, 0, w, 360);
      S.front(b, t, dt);
      const zu = 1 - at(t, 0.52, 0.78);
      if (zu)
        for (const T of [a, b]) {
          T.c.globalAlpha = 1;
          T.c.globalCompositeOperation = T === a ? 'source-over' : 'source-atop';
          T.box(0, 0, w, 360, `rgba(0,0,0,${zu * 0.97})`);
        }
    };
    if (o.hand)
      return {
        step(x) {
          const d = Math.max(0, x - t),
            n = Math.max(1, Math.ceil(d / 0.034));
          for (let i = 0; i < n; i++) {
            t += d / n;
            step(d / n);
          }
        }
      }; // zum Prüfen: Zeit von Hand
    requestAnimationFrame(function go(now) {
      if (stop) return;
      const dt = last ? Math.max(0, Math.min(0.05, (now - last) / 1000)) : 0;
      last = now;
      t += dt;
      step(dt);
      if (t * 1000 >= MS[id]) {
        stop = true;
        return o.end && o.end();
      }
      requestAnimationFrame(go);
    });
    return () => {
      stop = true;
    };
  }
  root.Auftritt = { play, MS, STAGE, IDS: Object.keys(SHOW), SHOW, KIT: { tool, seeded, TAU, R, many, clamp, ease, inout, any, at } };
})(globalThis);
