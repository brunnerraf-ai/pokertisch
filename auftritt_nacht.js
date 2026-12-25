/* Auftritte der sechs Nachtgäste. Gleiche Bauweise wie auftritt.js, die Kulissen kommen aus nachtraeume.js.
   Zeiten: bis 0,8 s geht das Licht an, bei 3,3 s knallt der Name, ab 3,9 s spricht der Boss */
(function (root) {
  'use strict';
  const { SHOW, MS, STAGE, KIT } = root.Auftritt,
    { seeded, TAU, R, many, ease, inout, any, at } = KIT,
    { SZENE, huette } = root.Nachtraeume;
  Object.assign(MS, { casanova: 7600, capot: 7600, baba: 7900, raisputin: 7700, caesar: 7700, schatten: 8000 });
  Object.assign(STAGE, {
    casanova: { b: 122, y: 76 },
    capot: { b: 128, y: 84 },
    baba: { b: 124, y: 92 },
    raisputin: { b: 132, y: 74 },
    caesar: { b: 126, y: 82 },
    schatten: { b: 126, y: 82 }
  });
  const kulisse = (E, id, ...x) => E.still(T => SZENE[id](T, E.w, E.m, seeded(77), ...x)),
    dunkel = (T, w, a, f = '2,2,10') => a > 0.004 && T.box(0, 0, w, 360, `rgba(${f},${Math.min(1, a)})`);
  /* Scherben aus Eis oder Glas: fliegen ab Zeit t0 auseinander */
  const scherben = (n, x, y, bx, by, farben) => {
    const l = many(n, () => {
      const a = R(0, TAU),
        s = R(5, 24);
      return {
        x: x + R(-bx, bx),
        y: y + R(-by, by),
        a: Math.atan2(R(-1, 1), R(-1, 1)),
        v: R(90, 420),
        r: a,
        q: R(-5, 5),
        f: any(farben),
        p: [
          [R(-1, -0.3) * s, R(-1, -0.2) * s],
          [R(0.2, 1) * s, R(-0.9, 0) * s],
          [R(-0.4, 0.7) * s, R(0.4, 1.1) * s]
        ]
      };
    });
    return (T, z) => {
      if (z < 0 || z > 3.4) return;
      const f = 1 - Math.exp(-z * 2.6);
      for (const h of l) {
        const X = h.x + Math.cos(h.a) * h.v * f,
          Y = h.y + Math.sin(h.a) * h.v * 0.75 * f + 95 * z * z;
        if (Y > 380) continue;
        T.c.save();
        T.c.translate(X, Y);
        T.c.rotate(h.r + h.q * z);
        T.c.globalAlpha = Math.max(0, 0.95 - z * 0.3);
        T.poly(h.f, ...h.p);
        T.line('#ffffffc0', 0.8, ...h.p);
        T.c.restore();
      }
      T.c.globalAlpha = 1;
    };
  };
  const blatt = (n, w, farben, t0) => {
    // Blütenblätter und Konfetti, die herabsegeln
    const l = many(n, () => [R(0, 1), R(0, 1.2), R(0.6, 1.3), R(0, 6), R(2.6, 5), any(farben)]);
    return (T, t) => {
      if (t < t0) return;
      const { c } = T,
        z = t - t0;
      for (const [x, d, v, p, s, f] of l) {
        const Y = -12 + (z - d) * 74 * v;
        if (Y < -10 || Y > 372) continue;
        c.save();
        c.translate(x * w + Math.sin(z * 1.6 * v + p) * 18, Y);
        c.rotate(p + z * 1.8 * v);
        c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(z * 2.4 * v + p)));
        T.oval(0, 0, s * 1.25, s * 0.8, f);
        c.restore();
      }
    };
  };
  /* Bewegung wie cubic-bezier in der Gestaltung, damit Leinwand und Figur zusammen laufen */
  const bez = (x1, y1, x2, y2) => t => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let u = t;
    const f = (a, b, q) => 3 * a * q * (1 - q) ** 2 + 3 * b * q * q * (1 - q) + q ** 3;
    for (let i = 0; i < 8; i++) {
      const d = f(x1, x2, u) - t,
        s = 3 * x1 * (1 - u) * (1 - 3 * u) + 3 * x2 * u * (2 - 3 * u) + 3 * u * u;
      u -= d / (s || 1);
    }
    return f(y1, y2, u);
  };

  Object.assign(SHOW, {
    /* ---------- Casanova: Die Gondel gleitet unter der Brücke herein, er steht darin und verteilt Rosen ---------- */
    casanova(E) {
      const { w, m, bild } = E,
        stadt = kulisse(E, 'casanova'),
        gleiten = bez(0.2, 0.7, 0.3, 1),
        weit = w / 2 + 190;
      const gondel = bild(
        380,
        120,
        ({ c, lin, line, dot, poly, round, oval, glow }) => {
          c.fillStyle = lin(0, 30, 0, 100, '#3a3446', '#14111c', '#07060b');
          c.beginPath();
          c.moveTo(14, 8);
          c.quadraticCurveTo(34, 58, 96, 62);
          c.lineTo(290, 62);
          c.quadraticCurveTo(346, 58, 366, 4);
          c.quadraticCurveTo(364, 74, 300, 96);
          c.quadraticCurveTo(190, 112, 84, 96);
          c.quadraticCurveTo(22, 78, 14, 8);
          c.fill();
          c.strokeStyle = '#e8bd4a';
          c.lineWidth = 2.6;
          c.beginPath();
          c.moveTo(16, 12);
          c.quadraticCurveTo(36, 60, 96, 64);
          c.lineTo(290, 64);
          c.quadraticCurveTo(344, 60, 364, 10);
          c.stroke();
          c.lineWidth = 1.2;
          c.strokeStyle = '#a4143a';
          c.beginPath();
          c.moveTo(34, 56);
          c.quadraticCurveTo(90, 84, 190, 86);
          c.quadraticCurveTo(300, 84, 348, 52);
          c.stroke();
          // Bugeisen
          poly(
            lin(356, 0, 376, 0, '#f4f7fa', '#8d99a3'),
            [362, 2],
            [376, 0],
            [378, 18],
            [370, 18],
            [370, 23],
            [377, 24],
            [377, 28],
            [369, 28],
            [369, 33],
            [375, 34],
            [375, 38],
            [366, 39],
            [360, 50],
            [358, 36]
          );
          // Polster und Laterne
          round(92, 44, 46, 22, 8, lin(0, 44, 0, 66, '#e0284f', '#7d0f2c'));
          round(242, 44, 46, 22, 8, lin(0, 44, 0, 66, '#e0284f', '#7d0f2c'));
          for (const x of [102, 115, 128, 252, 265, 278]) dot(x, 53, 1.4, '#ffd98a');
          line('#e8bd4a', 2, [40, 40], [40, 12]);
          round(34, 6, 12, 15, 2, '#ffe9a6');
          c.strokeStyle = '#8c6413';
          c.lineWidth = 1.4;
          c.strokeRect(34, 6, 12, 15);
          glow(40, 13, 30, '#ffc46a', 0.9);
          oval(190, 101, 150, 6, '#0005');
        },
        2
      );
      const petal = blatt(46, w, ['#ff5f86', '#e0284f', '#ff9db4', '#c8143c'], 3.25),
        herz = (T, x, y, s, a) => {
          const { c } = T;
          T.alpha(a, () => {
            c.fillStyle = '#ff4f7d';
            c.beginPath();
            c.moveTo(x, y + s);
            c.bezierCurveTo(x - 1.9 * s, y - 0.3 * s, x - 0.9 * s, y - 1.5 * s, x, y - 0.5 * s);
            c.bezierCurveTo(x + 0.9 * s, y - 1.5 * s, x + 1.9 * s, y - 0.3 * s, x, y + s);
            c.fill();
            T.dot(x - 0.55 * s, y - 0.55 * s, 0.22 * s, '#ffd0dc');
          });
        },
        funkel = many(60, () => [R(0, w), R(200, 340), R(0, 6), R(1, 2.6)]);
      return {
        back(T, t) {
          T.c.drawImage(stadt, 0, 0, w, 360);
          T.glow(m + w * 0.17, 52, 90 + 6 * Math.sin(t * 1.4), '#ffe9c0', 0.35);
          funkel.forEach(([x, y, p, s]) =>
            T.alpha(Math.max(0, Math.sin(t * 2.6 + p)) * 0.8, () => T.oval(x + Math.sin(t + p) * 4, y, 7 * s, 0.7 * s, '#ffe9c0'))
          );
          T.glow(m, 150, 210, '#ff7fa3', 0.32 * at(t, 2.6, 3.4));
          dunkel(T, w, 0.5 - 0.5 * at(t, 0.8, 1.6), '6,3,24');
          many(9, i => {
            const z = t - 3.5 - i * 0.3;
            if (z > 0)
              herz(
                T,
                m + Math.sin(i * 2.3) * 120 + Math.sin(z * 2 + i) * 10,
                250 - z * 62,
                6 + (i % 3) * 2.5,
                Math.min(1, z * 3) * Math.max(0, 1 - z / 3)
              );
          });
        },
        front(T, t) {
          const { c } = T,
            q = gleiten(at(t, 1.05, 3.05)),
            X = m + weit * (1 - q),
            wieg = Math.sin(t * 1.9) * 1.6;
          for (let i = 0; i < 5; i++) T.alpha((0.5 - i * 0.08) * (1 - q * 0.6), () => T.oval(X + 150 + i * 34, 324 + i * 2, 26, 1.5, '#ffe9f0'));
          c.save();
          c.translate(X, 306 + wieg);
          c.rotate(Math.sin(t * 1.5) * 0.008);
          c.drawImage(gondel, -190, -56, 380, 120);
          c.restore();
          c.fillStyle = T.lin(0, 338, 0, 362, '#1d1a5200', '#16144a', '#0a0a2c');
          c.fillRect(0, 334, w, 28);
          petal(T, t);
        }
      };
    },

    /* ---------- Al Capot: Regen, die schwarze Limousine hält, Scheinwerfer, dann steigt er aus ---------- */
    capot(E) {
      const { w, m, bild } = E,
        gasse = kulisse(E, 'capot'),
        fahren = t => ease(at(t, 0.95, 2.15));
      const wagen = bild(
        360,
        150,
        ({ c, lin, line, dot, round, poly, ring, glow }) => {
          round(70, 14, 176, 66, [26, 16, 4, 4], lin(0, 14, 0, 80, '#3a3f4c', '#12141b'));
          round(86, 24, 62, 40, [10, 4, 3, 3], lin(0, 24, 0, 64, '#8fb4cc', '#2a3a4a'));
          round(158, 24, 66, 40, [4, 10, 3, 3], lin(0, 24, 0, 64, '#8fb4cc', '#2a3a4a'));
          poly('#ffffff40', [96, 26], [112, 26], [98, 62], [86, 62]);
          round(24, 62, 306, 46, [14, 22, 8, 8], lin(0, 62, 0, 108, '#454b5a', '#1a1d26', '#0a0b10'));
          round(238, 52, 92, 26, [6, 18, 2, 2], lin(0, 52, 0, 78, '#4a5060', '#1c1f29'));
          line('#c9d2dc', 2, [28, 82], [326, 82]);
          line('#0a0b10', 1.5, [152, 66], [152, 106]);
          round(136, 74, 11, 3, 1.5, '#e6ecf2');
          round(162, 74, 11, 3, 1.5, '#e6ecf2');
          for (const x of [84, 276]) {
            c.fillStyle = '#0a0b10';
            c.beginPath();
            c.arc(x, 104, 34, Math.PI, TAU);
            c.fill();
            dot(x, 112, 26, '#0c0d11');
            dot(x, 112, 17, '#f1ead8');
            for (let i = 0; i < 12; i++) line('#8d8468', 1.3, [x, 112], [x + Math.cos((i * TAU) / 12) * 16, 112 + Math.sin((i * TAU) / 12) * 16]);
            dot(x, 112, 5, '#c9d2dc');
            ring(x, 112, 21, 1.5, '#3a3f4c');
          }
          round(10, 100, 340, 8, 4, lin(0, 100, 0, 108, '#e6ecf2', '#6a7480'));
          dot(332, 80, 10, lin(322, 70, 342, 90, '#ffffff', '#ffe9a6'));
          ring(332, 80, 10, 2.2, '#c9d2dc');
          glow(334, 80, 26, '#fff2c0', 1);
          poly('#e2b64a', [318, 54], [326, 40], [330, 54]);
        },
        2
      );
      const tropfen = many(110, () => [R(0, 1.1), R(0, 1), R(0.8, 1.5)]),
        ringe = many(26, () => [R(0, w), R(236, 350), R(0, 1), R(0.7, 1.3)]),
        chip = many(5, i =>
          bild(
            22,
            22,
            ({ dot, ring, c }) => {
              const f = ['#c8202f', '#1d8a4a', '#1f6fb5', '#1b1b1f', '#e2b64a'][i];
              dot(11, 11, 10, f);
              c.setLineDash([4, 4.4]);
              ring(11, 11, 8.5, 2.6, '#fff');
              c.setLineDash([]);
              ring(11, 11, 5.2, 1, '#fff9');
            },
            2
          )
        ),
        flug = many(38, () => ({
          x: m + R(-26, 26),
          y: 250,
          vx: R(-210, 210),
          vy: R(-430, -190),
          k: Math.floor(R(0, 5)),
          s: R(9, 16),
          r: R(0, 6),
          q: R(-6, 6),
          at: 3.32 + R(0, 0.5)
        }));
      return {
        back(T, t) {
          const { c } = T,
            q = fahren(t),
            X = -210 + (m - 22 + 210) * q,
            an = at(t, 0.9, 1.1),
            blitz = Math.max(0, 1 - Math.abs(t - 2.32) * 7);
          c.drawImage(gasse, 0, 0, w, 360);
          dunkel(T, w, 0.62 - 0.4 * at(t, 1.8, 2.6));
          if (an) {
            T.add(() => {
              c.globalAlpha = 0.34 * an;
              T.poly(T.lin(X + 150, 0, X + 520, 0, '#fff2c0', '#fff2c000'), [X + 160, 232], [X + 560, 150], [X + 560, 344], [X + 160, 250]);
            });
            T.alpha(0.6, () => T.oval(X, 306, 170, 9, '#000'));
            const wippe = q < 1 ? Math.sin(t * 26) * 0.8 : Math.sin((t - 2.15) * 11) * 3 * Math.exp(-(t - 2.15) * 4);
            c.save();
            c.translate(X, 236 + wippe);
            c.drawImage(wagen, -180, -72, 360, 150);
            c.restore();
          }
          T.glow(m, 170, 170, '#ffd98a', 0.4 * at(t, 2.4, 3.3));
          if (blitz) T.box(0, 0, w, 200, `rgba(210,228,255,${0.55 * blitz})`);
          for (const [x, y, d, v] of ringe) {
            const z = (t * v + d) % 1;
            T.alpha(0.5 * (1 - z), () => {
              c.strokeStyle = '#bcd6ea';
              c.lineWidth = 0.8;
              c.beginPath();
              c.ellipse(x, y, 1 + z * 9, 0.4 + z * 2.5, 0, 0, TAU);
              c.stroke();
            });
          }
        },
        front(T, t, dt) {
          const { c } = T;
          for (const f of flug) {
            if (t < f.at || f.y > 380) continue;
            f.vy += 620 * dt;
            f.x += f.vx * dt;
            f.y += f.vy * dt;
            f.r += f.q * dt;
            if (f.y > 330 && f.vy > 60 && !f.b) {
              f.b = 1;
              f.vy *= -0.35;
              f.vx *= 0.5;
            }
            T.put(chip[f.k], f.x, f.y, f.s, f.r, 0.35 + 0.65 * Math.abs(Math.cos(t * 5 + f.q)));
          }
          c.strokeStyle = '#d5e6ff';
          c.lineWidth = 1;
          c.globalAlpha = 0.42 * at(t, 0.5, 0.9);
          c.beginPath();
          for (const [x, y, v] of tropfen) {
            const Y = ((y + t * 2.1 * v) % 1.1) * 380 - 14,
              X = ((((x - t * 0.09 * v) % 1.1) + 1.1) % 1.1) * w;
            c.moveTo(X, Y);
            c.lineTo(X - 2.2, Y + 17 * v);
          }
          c.stroke();
          c.globalAlpha = 1;
        }
      };
    },

    /* ---------- Baba Jaga: Das Haus stampft auf Hühnerbeinen herein und setzt sich. Im Kessel kochen Karten ---------- */
    baba(E) {
      const { w, m, bild } = E,
        wald = kulisse(E, 'baba', false),
        TRITT = [1.05, 1.4, 1.75, 2.1],
        karte = ['A♠', 'K♥', '7♣', 'Q♦', 'J♠', '2♥'].map(k =>
          bild(
            26,
            36,
            ({ round, c }) => {
              round(1, 1, 24, 34, 3.5, '#fffdf6');
              c.strokeStyle = '#8a9a6a';
              c.lineWidth = 0.8;
              c.strokeRect(2.5, 2.5, 21, 31);
              c.fillStyle = /[♥♦]/.test(k) ? '#c8202f' : '#17191d';
              c.font = '700 15px "Barlow Condensed",sans-serif';
              c.textAlign = 'center';
              c.fillText(k[0], 13, 17);
              c.font = '13px sans-serif';
              c.fillText(k[1], 13, 30);
            },
            2
          )
        );
      const kx = m - 150,
        ky = 330,
        kessel = bild(
          120,
          84,
          ({ c, lin, line, oval, round, dot }) => {
            for (const [x, h] of [
              [26, 22],
              [60, 26],
              [94, 22]
            ]) {
              oval(x, 78, 9, h * 0.5, '#ff8a2a');
              oval(x, 80, 5, h * 0.34, '#ffe27a');
            }
            for (const d of [-1, 1]) line('#3a2010', 6, [60 + d * 40, 80], [60 - d * 6, 72]);
            c.fillStyle = lin(8, 0, 112, 0, '#101317', '#4a525c', '#1a1e24', '#07090c');
            c.beginPath();
            c.moveTo(10, 20);
            c.bezierCurveTo(-2, 84, 122, 84, 110, 20);
            c.closePath();
            c.fill();
            oval(60, 20, 54, 11, '#5b6470');
            oval(60, 20, 48, 8.5, lin(12, 0, 108, 0, '#4a9a1a', '#c8ff5a', '#6ad02a'));
            for (const x of [9, 111]) {
              c.strokeStyle = '#5b6470';
              c.lineWidth = 3;
              c.beginPath();
              c.arc(x, 32, 7, 0, TAU);
              c.stroke();
            }
            round(24, 40, 4, 16, 2, '#ffffff30');
            dot(32, 36, 1.5, '#ffffff50');
          },
          2
        );
      const blasen = many(26, () => [R(-44, 44), R(0, 1), R(0.5, 1.2), R(2, 7)]),
        flug = many(9, i => ({ at: 3.15 + i * 0.34, dx: R(-46, 90), h: R(150, 240), r: R(0, 6), q: R(-4, 4), k: i % 6 })),
        nebel = many(8, () => [R(0, 1), R(270, 350), R(0.02, 0.05), R(80, 150)]);
      const wank = t =>
        TRITT.reduce((a, s) => (t > s ? a + Math.exp(-(t - s) * 9) * Math.sin((t - s) * 46) * 5 : a), 0)
        + (t > 2.45 ? Math.exp(-(t - 2.45) * 7) * Math.sin((t - 2.45) * 40) * 6 : 0);
      return {
        back(T, t) {
          const { c } = T,
            geh = inout(at(t, 0.8, 2.2)),
            X = -130 + (m + 130) * geh,
            schritt = t < 2.2 ? Math.sin((t - 0.88) * (Math.PI / 0.35)) * (1 - at(t, 2.05, 2.2)) : 0,
            sitz = inout(at(t, 2.25, 2.5)),
            tuer = ease(at(t, 2.6, 2.95));
          c.save();
          c.translate(0, wank(t));
          c.drawImage(wald, 0, 0, w, 360);
          T.glow(m, 76, 120, '#e6ff9a', 0.2 + 0.06 * Math.sin(t * 2));
          dunkel(T, w, 0.35 - 0.2 * at(t, 2.6, 3.2), '1,12,8');
          T.alpha(0.55, () => T.oval(X, 292, 100, 10, '#000'));
          huette(T, X, 290, 1.72, schritt, tuer, sitz);
          c.restore();
          for (const [x, y, v, r] of nebel) T.glow((((x + t * v) % 1.3) - 0.15) * w, y, r, '#c8ff9a', 0.16, r * 0.3);
        },
        front(T, t) {
          const { c, put } = T,
            da = ease(at(t, 1.2, 1.6));
          c.save();
          c.translate(0, wank(t) + 90 * (1 - da));
          T.glow(kx, ky - 40, 96, '#b8ff4a', 0.6 + 0.15 * Math.sin(t * 6));
          for (const f of flug) {
            const z = (t - f.at) / 1.9;
            if (z <= 0 || z >= 1) continue;
            put(karte[f.k], kx + f.dx * z, ky - 46 - f.h * Math.sin(z * Math.PI), 24, f.r + f.q * z * 2, Math.cos(z * 7 + f.r), Math.min(1, z * 8));
          }
          put(kessel, kx, ky - 22, 128, 0);
          for (const [x, d, v, r] of blasen) {
            const z = (t * v + d) % 1;
            T.alpha(0.85 * (1 - z), () => {
              T.dot(kx + x + Math.sin(t * 3 + d * 9) * 3, ky - 48 - z * 70, r * (0.5 + 0.5 * z), '#9fe83a88');
              T.dot(kx + x + Math.sin(t * 3 + d * 9) * 3 - r * 0.25, ky - 48 - z * 70 - r * 0.25, r * 0.22, '#f4ffd8');
            });
          }
          c.restore();
        }
      };
    },

    /* ---------- Raisputin: eingefroren im Eisblock. Die Kerzen gehen aus, zwei Augen gehen an, das Eis zerspringt ---------- */
    raisputin(E) {
      const { w, m, bild } = E,
        saal = kulisse(E, 'raisputin'),
        BANG = 2.85,
        { b, y } = E.F,
        ex = [m - b / 2 + (b * 26) / 64, m - b / 2 + (b * 38) / 64],
        ey = y + (b * 32.4) / 64,
        BH = 266,
        BW = 176,
        by = 322 - BH;
      const eis = bild(
        BW + 20,
        BH + 20,
        ({ c, lin, poly, line, dot }) => {
          const P = [
            [22, 34],
            [60, 12],
            [128, 8],
            [176, 30],
            [188, 150],
            [180, 262],
            [104, 276],
            [16, 266],
            [8, 140]
          ];
          c.globalAlpha = 0.62;
          poly(lin(0, 0, 190, 270, '#eafaff', '#8fd0f0', '#c9efff', '#5aa6d6'), ...P);
          c.globalAlpha = 0.5;
          poly('#ffffff', [22, 34], [60, 12], [74, 70], [34, 120], [8, 140]);
          poly('#ffffff', [128, 8], [176, 30], [150, 60]);
          poly('#2f7fb0', [188, 150], [180, 262], [146, 230], [156, 160]);
          c.globalAlpha = 0.9;
          line('#ffffff', 2, ...P, P[0]);
          line('#ffffffb0', 1.2, [60, 12], [74, 70], [34, 120], [8, 140]);
          line('#ffffffb0', 1.2, [128, 8], [150, 60], [188, 150]);
          line('#ffffffb0', 1.2, [74, 70], [150, 60], [156, 160], [146, 230], [104, 276]);
          c.globalAlpha = 0.8;
          for (let i = 0; i < 26; i++) dot(R(20, 176), R(30, 260), R(0.8, 2.6), '#fff');
          c.globalAlpha = 1;
        },
        2
      );
      const risse = many(9, i => {
          let a = (i / 9) * TAU + R(-0.3, 0.3),
            X = 0,
            Y = 0;
          const l = [[0, 0]];
          for (let k = 0; k < 7; k++) {
            a += R(-0.7, 0.7);
            X += Math.cos(a) * 15;
            Y += Math.sin(a) * 22;
            l.push([X, Y]);
          }
          return l;
        }),
        splitter = scherben(96, m, by + BH / 2, 74, 118, ['#eafaffdd', '#bfe9ffdd', '#8fd0f0dd', '#ffffffdd']),
        schnee = many(120, () => [R(0, 1), R(0, 1), R(0.5, 1.5), R(0.7, 2.2)]);
      return {
        back(T, t) {
          const aus = [1.35, 1.6, 1.85, 2.1].reduce((a, s) => a + 0.16 * at(t, s, s + 0.08), 0),
            wieder = at(t, BANG, BANG + 0.4);
          T.c.drawImage(saal, 0, 0, w, 360);
          dunkel(T, w, 0.18 + aus * (1 - 0.8 * wieder));
          T.glow(m, 170, 200, '#7fdcff', 0.25 * at(t, 0.8, 1.4) + 0.3 * wieder);
          if (t > BANG)
            T.add(() => {
              for (let i = 0; i < 14; i++) {
                const a = (i / 14) * TAU + t * 0.16;
                T.c.globalAlpha = 0.13;
                T.poly(
                  T.rad(m, ey, 420, '#bfefff', '#5fc4ff44', '#5fc4ff00'),
                  [m, ey],
                  [m + Math.cos(a) * 440, ey + Math.sin(a) * 440],
                  [m + Math.cos(a + 0.2) * 440, ey + Math.sin(a + 0.2) * 440]
                );
              }
            });
          T.alpha(0.5, () => T.oval(m, 320, 100, 10, '#000'));
        },
        front(T, t) {
          const { c } = T,
            z = t - BANG,
            glut = at(t, 2.0, 2.3);
          if (z < 0) {
            const sh = at(t, 2.3, BANG) * 3;
            c.drawImage(eis, m - BW / 2 - 10 + R(-sh, sh), by - 10 + R(-sh, sh), BW + 20, BH + 20);
            const cr = at(t, 2.25, 2.75);
            if (cr)
              for (const l of risse) {
                const n = Math.ceil(cr * l.length);
                T.line('#ffffff', 2.2, ...l.slice(0, n + 1).map(([X, Y]) => [m + X, ey + 30 + Y]));
                T.line('#2f7fb0', 0.7, ...l.slice(0, n + 1).map(([X, Y]) => [m + X + 1, ey + 31 + Y]));
              }
          }
          for (const X of ex) {
            T.glow(X, ey, 40, '#58cfff', glut * (z < 0 ? 0.95 : Math.max(0.3, 1 - z * 0.6)));
            if (z < 0.1) T.glow(X, ey, 12, '#ffffff', glut);
          }
          for (const [x, d, v, r] of schnee) {
            const wind = 1 - at(t, 2.9, 3.5) * 0.75;
            T.dot((((x + t * 0.5 * v * wind) % 1.06) - 0.03) * w, ((d + t * 0.13 * v) % 1) * 360, r, '#ffffffc0');
          }
          splitter(T, z);
          if (z > 0) T.box(0, 0, w, 360, `rgba(225,246,255,${0.85 * Math.exp(-z * 5)})`);
        }
      };
    },

    /* ---------- Cäsar: Fanfaren, das Fallgitter hebt sich, die Legion steht stramm ---------- */
    caesar(E) {
      const { w, m, still, bild } = E,
        arena = still(T => {
          SZENE.caesar(T, w, m, seeded(77));
          const { box, round, lin, poly, dot } = T;
          round(m - 86, 70, 172, 182, [70, 70, 0, 0], lin(m - 86, 0, m + 86, 0, '#8a4a30', '#f0c08a', '#8a4a30'));
          for (let i = 0; i < 9; i++) {
            const a = Math.PI + (i / 8) * Math.PI;
            poly(
              '#5a2a1c66',
              [m + Math.cos(a) * 66, 140 + Math.sin(a) * 58],
              [m + Math.cos(a) * 86, 140 + Math.sin(a) * 70],
              [m + Math.cos(a + 0.03) * 86, 140 + Math.sin(a + 0.03) * 70],
              [m + Math.cos(a + 0.03) * 66, 140 + Math.sin(a + 0.03) * 58]
            );
          }
          round(m - 66, 86, 132, 170, [62, 62, 0, 0], lin(0, 86, 0, 250, '#120508', '#2a0c10', '#4a1a14'));
          round(m - 26, 58, 52, 22, 4, lin(0, 58, 0, 80, '#fff0b8', '#c9972f'));
          poly('#7d0f22', [m, 62], [m + 7, 68], [m, 77], [m - 7, 68]);
          dot(m, 68.5, 2.2, '#ffe9a6');
          box(m - 96, 250, 192, 5, '#0004');
        }),
        gitter = bild(
          140,
          180,
          ({ line, dot, poly }) => {
            for (let i = 0; i < 7; i++) {
              const x = 10 + i * 20;
              line('#17100c', 7, [x, 0], [x, 166]);
              line('#5a4a3c', 3.5, [x, 0], [x, 166]);
              poly('#5a4a3c', [x - 4, 165], [x + 4, 165], [x, 178]);
            }
            for (let i = 0; i < 6; i++) {
              const y = 14 + i * 29;
              line('#17100c', 7, [6, y], [134, y]);
              line('#6a584a', 3.5, [6, y], [134, y]);
              for (let k = 0; k < 7; k++) dot(10 + k * 20, y, 2.6, '#c9a06a');
            }
          },
          2
        ),
        soldat = bild(
          70,
          150,
          ({ c, lin, line, round, dot, poly, oval }) => {
            line('#7a4a22', 3, [58, 4], [58, 150]);
            poly('#dfe6ec', [58, -2], [62.5, 14], [53.5, 14]);
            c.fillStyle = '#c81f3a';
            c.beginPath();
            c.ellipse(32, 26, 21, 17, 0, Math.PI, TAU);
            c.fill();
            for (let i = 0; i < 9; i++) line('#7d0f22', 1.2, [13 + i * 4.7, 26], [15 + i * 4.3, 13]);
            dot(32, 40, 16, '#d9a578');
            c.fillStyle = lin(16, 0, 48, 0, '#8a5f0c', '#ffe9a6', '#a8741c');
            c.beginPath();
            c.moveTo(14, 44);
            c.quadraticCurveTo(13, 21, 32, 21);
            c.quadraticCurveTo(51, 21, 50, 44);
            c.lineTo(46, 54);
            c.lineTo(42, 40);
            c.lineTo(22, 40);
            c.lineTo(18, 54);
            c.closePath();
            c.fill();
            oval(26, 43, 1.7, 2, '#1c0f08');
            oval(38, 43, 1.7, 2, '#1c0f08');
            line('#7a4a2c', 1.6, [28, 50], [36, 50]);
            round(4, 60, 52, 88, 9, lin(4, 0, 56, 0, '#7d0f22', '#e0304a', '#8a1428'));
            c.strokeStyle = '#f5c84a';
            c.lineWidth = 2.6;
            c.beginPath();
            c.roundRect(6.5, 62.5, 47, 83, 7);
            c.stroke();
            for (const d of [-1, 1]) for (const e of [-1, 1]) line('#f5c84a', 2, [30, 102], [30 + d * 17, 102 + e * 28]);
            dot(30, 102, 9, lin(21, 93, 39, 111, '#fff6c8', '#b8862c'));
            poly('#7d0f22', [30, 96], [34, 101], [31.5, 104.5], [33, 108], [27, 108], [28.5, 104.5], [26, 101]);
          },
          2
        );
      const n = Math.max(3, Math.min(5, Math.floor((w / 2 - 90) / 62))),
        jubel = many(130, () => {
          const x = R(0, 1);
          return [x, R(0, 5), R(0, 6), R(5, 9), any(['#f3e6d0', '#c8402f', '#d9a84a', '#e8c9a0'])];
        }),
        regen = blatt(60, w, ['#e0284f', '#ffd76a', '#fff6d8', '#c8143c'], 3.25);
      return {
        back(T, t) {
          const { c } = T,
            hoch = inout(at(t, 1.35, 2.3)),
            licht = at(t, 2.2, 3.2);
          c.drawImage(arena, 0, 0, w, 360);
          T.glow(m, 180, 80, '#ffd98a', 0.8 * licht, 110);
          c.save();
          c.beginPath();
          c.roundRect(m - 66, 86, 132, 170, [62, 62, 0, 0]);
          c.clip();
          c.drawImage(gitter, m - 70, 78 - 176 * hoch + (hoch > 0 && hoch < 1 ? R(-0.8, 0.8) : 0), 140, 180);
          c.restore();
          for (const [x, z, p, v, f] of jubel) {
            const X = x * w,
              Y = 88 + 62 * (1 - ((X - m) / m) ** 2) + z * 9 - Math.abs(Math.sin(t * v + p)) * 7 * at(t, 2.2, 3);
            if (Math.abs(X - m) < 92) continue;
            T.dot(X, Y, 2.5, f);
          }
          dunkel(T, w, 0.62 - 0.62 * at(t, 1, 2.6), '26,6,16');
          if (licht)
            T.add(() => {
              for (let i = 0; i < 9; i++) {
                c.globalAlpha = 0.07 * licht;
                T.poly(T.lin(0, 100, 0, 330, '#ffe9a6', '#ffd98a00'), [m - 40, 120], [m + 40, 120], [m + 70 + i * 24, 330], [m - 70 - i * 24, 330]);
              }
            });
          T.alpha(0.4 * licht, () => T.oval(m, 316, 70, 8, '#2a0c04'));
        },
        front(T, t) {
          const { put, star } = T;
          for (const d of [-1, 1])
            for (let i = 0; i < n; i++) {
              const q = ease(at(t, 1.5 + i * 0.09, 2.3 + i * 0.09)),
                X = m + d * (112 + i * 62),
                stoss = Math.max(0, Math.sin(at(t, 3.28 + i * 0.04, 3.62 + i * 0.04) * Math.PI)) * 16;
              put(soldat, X + d * 260 * (1 - q), 296 - stoss + (i % 2) * 5, 66, 0, d);
              if (t > 3.3 && t < 4) star(X + d * 27, 222 - stoss, 13, 1 - (t - 3.3) * 1.5);
            }
          regen(T, t);
        }
      };
    },

    /* ---------- Der Schatten: Im Spiegel stehst du. Dann nicht mehr ---------- */
    schatten(E) {
      const { w, m, still, bild } = E,
        BANG = 2.95,
        A = 82,
        B = 132,
        cy = 178,
        saal = kulisse(E, 'schatten'),
        rahmen = bild(
          220,
          330,
          ({ c, lin, dot, oval }) => {
            const g = lin(0, 0, 220, 330, '#fff0b8', '#8a6420', '#f5dc9a', '#6a4a10', '#e2b64a');
            c.fillStyle = g;
            c.beginPath();
            c.ellipse(110, 165, A + 17, B + 17, 0, 0, TAU);
            c.ellipse(110, 165, A, B, 0, 0, TAU, true);
            c.fill();
            c.strokeStyle = '#4a300a';
            c.lineWidth = 2;
            for (const q of [0, 17]) {
              c.beginPath();
              c.ellipse(110, 165, A + q, B + q, 0, 0, TAU);
              c.stroke();
            }
            for (let i = 0; i < 28; i++) {
              const a = (i / 28) * TAU;
              dot(110 + Math.cos(a) * (A + 8.5), 165 + Math.sin(a) * (B + 8.5), i % 7 ? 2.6 : 7, i % 7 ? '#fff6d0' : '#e2b64a');
              if (i % 7 === 0) dot(110 + Math.cos(a) * (A + 8.5), 165 + Math.sin(a) * (B + 8.5), 3.6, '#7a4dff');
            }
            oval(110, 12, 24, 11, g);
            dot(110, 11, 7, '#7a4dff');
            dot(108, 9, 2, '#e6dcff');
          },
          2
        ),
        glas = still(({ c, lin, poly }) => {
          c.beginPath();
          c.ellipse(m, cy, A, B, 0, 0, TAU);
          c.clip();
          c.fillStyle = lin(m - A, cy - B, m + A, cy + B, '#dcd6ff', '#8f86d0', '#c9c2f5', '#5a4fa8');
          c.fillRect(m - A, cy - B, 2 * A, 2 * B);
          c.globalAlpha = 0.35;
          poly('#fff', [m - A, cy + 40], [m - 10, cy - B], [m + 22, cy - B], [m - 60, cy + 90]);
        }),
        risse = many(12, i => {
          let a = (i / 12) * TAU + R(-0.2, 0.2),
            X = 0,
            Y = -30;
          const l = [[0, -30]];
          for (let k = 0; k < 7; k++) {
            a += R(-0.45, 0.45);
            X += Math.cos(a) * 15;
            Y += Math.sin(a) * 21;
            l.push([X, Y]);
          }
          return l;
        }),
        splitter = scherben(90, m, cy, 66, 108, ['#dcd6ffd0', '#8f86d0d0', '#5a4fa8d0', '#ffffffd0', '#2c2160d0']),
        rauch = many(22, () => [R(-90, 90), R(0, 1), R(0.25, 0.6), R(40, 90)]);
      return {
        back(T, t) {
          const { c } = T,
            da = at(t, 0.7, 1.2),
            z = t - BANG,
            stoer = at(t, 2.15, BANG);
          c.drawImage(saal, 0, 0, w, 360);
          dunkel(T, w, 0.35 + 0.2 * stoer - 0.2 * at(t, BANG, 3.4));
          T.glow(m, cy, 230, '#6a4bd0', 0.5 * da);
          for (const [x, d, v, r] of rauch) {
            const q = (t * v + d) % 1;
            T.glow(m + x * (1 + q * 0.6), 330 - q * 200, r, '#2a1a5c', 0.5 * (1 - q) * da);
          }
          T.alpha(da, () => {
            if (z < 0) c.drawImage(glas, 0, 0, w, 360);
            else {
              c.fillStyle = '#040209';
              c.beginPath();
              c.ellipse(m, cy, A, B, 0, 0, TAU);
              c.fill();
              T.glow(m, cy, 110, '#ff2f5a', 0.35 + 0.1 * Math.sin(t * 3), 150);
            }
          });
          if (stoer > 0 && z < 0) {
            c.save();
            c.beginPath();
            c.ellipse(m, cy, A, B, 0, 0, TAU);
            c.clip();
            T.box(m - A, cy - B, 2 * A, 2 * B, `rgba(6,2,16,${0.9 * inout(at(t, 2.2, 2.6))})`);
            c.restore();
          }
          T.alpha(da, () => c.drawImage(rahmen, m - 110, cy - 165, 220, 330));
        },
        front(T, t) {
          const { c } = T,
            z = t - BANG,
            cr = at(t, 2.5, 2.85);
          if (z < 0 && cr)
            for (const l of risse) {
              const k = Math.ceil(cr * l.length);
              T.line('#ffffff', 1.8, ...l.slice(0, k + 1).map(([X, Y]) => [m + X, cy + Y]));
              T.line('#2c2160', 0.6, ...l.slice(0, k + 1).map(([X, Y]) => [m + X + 1, cy + Y + 1]));
            }
          if (z < 0) T.star(m - 46, cy - 84, 22 * (0.5 + 0.5 * Math.sin(t * 4)), at(t, 1, 1.4) * 0.8);
          splitter(T, z);
          if (z > 0) T.box(0, 0, w, 360, `rgba(190,170,255,${0.8 * Math.exp(-z * 6)})`);
          c.globalAlpha = 1;
        }
      };
    }
  });
  root.Auftritt.IDS = Object.keys(SHOW);
})(globalThis);
