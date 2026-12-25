/* Der Film zur geheimen Runde: Strom weg, die Uhr schlägt zwölf, das Tor geht auf, sechs Gäste, einer steht hinter dir, Titel.
   Malt nur, kennt weder Spiel noch Seite. Höhe immer 360 Einheiten wie in auftritt.js, dessen Werkzeug er benutzt.
   play(canvas, { W, H, dpr, figuren, schrift, sparsam }) liefert { zeit(t) malt den Stand bei t Sekunden }. Die Uhr stellt die Seite (nach dem Ton).
   Z sind die Einsätze. Sie gehören zur Musik (stimme/geheim/musik.py), bitte nur gemeinsam ändern */
(function (root) {
  'use strict';
  const { tool, seeded, TAU, R, many, clamp, ease, inout, any, at } = root.Auftritt.KIT;
  const Z = {
    flacker: 1.35,
    aus: 2.15,
    hans: 3.0,
    schlag: [8.2, 9.1, 10.0],
    magnus: 10.9,
    tor: 13.4,
    vera: 15.1,
    hieb: [18.3, 18.8, 19.3, 19.8, 20.3, 20.8],
    still: 21.35,
    augen: 22.2,
    schatten: 22.6,
    drop: 25.7,
    takt: 1.2,
    ende: 30.5
  };
  const IDS = ['casanova', 'capot', 'baba', 'raisputin', 'caesar', 'schatten'],
    ROEM = ['I', 'II', 'III', 'IV', 'V', 'VI'],
    FARBE = { casanova: '#ff3f7a', capot: '#ffb347', baba: '#5dff7a', raisputin: '#6fd6ff', caesar: '#ff5a2e', schatten: '#9a5cff' },
    ZEILEN = ['30 neue Level', '6 Nachtgäste', 'Eigene Regeln'];
  const zurueck = (t, s = 1.7) => {
      t = clamp(t) - 1;
      return t * t * ((s + 1) * t + s) + 1;
    },
    weg = (a, b, q) => a + (b - a) * q;

  function play(cv, o) {
    const w = (o.W / o.H) * 360,
      m = w / 2,
      k = (o.H * o.dpr) / 360,
      SP = o.sparsam ? 0.5 : 1,
      F = o.figuren, // {id: Bild der ganzen Figur, ich: dein Bild}
      SCHRIFT = o.schrift || 'sans-serif';
    cv.width = Math.round(w * k);
    cv.height = Math.round(360 * k);
    const T = tool(cv.getContext('2d')),
      { c } = T;
    const bild = (a, b, f, q = Math.min(2, k)) => {
        const v = document.createElement('canvas');
        v.width = Math.round(a * q);
        v.height = Math.round(b * q);
        const d = v.getContext('2d');
        d.setTransform(q, 0, 0, q, 0, 0);
        f(tool(d), d);
        return v;
      },
      still = f => bild(w, 360, f, k),
      setz = (v, x, y, b, h, a = 1) => {
        if (a <= 0.004 || !v) return;
        c.globalAlpha = Math.min(1, a);
        c.drawImage(v, x, y, b, h);
        c.globalAlpha = 1;
      },
      schwarz = (a, f = '0,0,0') => a > 0.004 && T.box(0, 0, w, 360, `rgba(${f},${Math.min(1, a)})`),
      blitz = (z, a, v, f = '255,255,255') => z >= 0 && schwarz(a * Math.exp(-z * v), f),
      text = (d, t, x, y, g, f, dick = 700, wo = 'center') => {
        d.font = `${dick} ${g}px ${SCHRIFT}`;
        d.textAlign = wo;
        d.textBaseline = 'middle';
        d.fillStyle = f;
        d.fillText(t, x, y);
      };

    /* ---------- Figuren: Bild, Schattenriss und leuchtende Kante, einmal vorbereitet ---------- */
    const FB = 76,
      FH = 133, // Maße des Ausschnitts in Figur-Einheiten, passend zu Faces.bild
      figur = (id, f) => bild(FB * 2.6, FH * 2.6, (_, d) => f(d, F[id], FB * 2.6, FH * 2.6), Math.min(1.6, k)),
      riss = {},
      kante = {};
    const RISS = id =>
      (riss[id] =
        riss[id]
        || figur(id, (d, b, x, y) => {
          if (!b) return;
          d.drawImage(b, 0, 0, x, y);
          d.globalCompositeOperation = 'source-atop';
          d.fillStyle = '#05030b';
          d.fillRect(0, 0, x, y);
        }));
    const KANTE = (id, f = FARBE[id]) =>
      (kante[id + f] =
        kante[id + f]
        || figur(id, (d, b, x, y) => {
          if (!b) return;
          const s = bild(FB * 2.6, FH * 2.6, (_, e) => {
            e.drawImage(b, 0, 0, x, y);
            e.globalCompositeOperation = 'source-in';
            e.fillStyle = f;
            e.fillRect(0, 0, x, y);
          });
          for (const [r, a] of [
            [7, 0.07],
            [4.4, 0.13],
            [2.2, 0.4],
            [1.1, 0.8]
          ]) {
            d.globalAlpha = a;
            for (let i = 0; i < 12; i++) d.drawImage(s, Math.cos((i / 12) * TAU) * r, Math.sin((i / 12) * TAU) * r, x, y);
          }
        }));
    // Figur mit Fußpunkt x, y und Breite b. voll: wie viel vom echten Bild zu sehen ist
    const stell = (id, x, y, b, { hell = 1, voll = 0, f, a = 1 } = {}) => {
      const h = (b * FH) / FB,
        X = x - b / 2,
        Y = y - h * 0.945;
      setz(KANTE(id, f), X, Y, b, h, hell * a);
      setz(RISS(id), X, Y, b, h, a);
      if (voll) setz(F[id], X, Y, b, h, voll * a);
    };
    // Augen einer Figur: Lage im Bild des Ausschnitts
    const augen = (x, y, b, f, a, lid = 1, weit = 1) => {
      if (a <= 0.01) return;
      const h = (b * FH) / FB,
        Y = y - h * 0.945 + (42.2 / FH) * h,
        d = (6 / FB) * b * weit;
      for (const s of [-1, 1]) {
        T.glow(x + s * d, Y, b * 0.17, f, 0.75 * a);
        T.alpha(a, () => {
          c.save();
          c.translate(x + s * d, Y);
          c.rotate(s * 0.22);
          T.oval(0, 0, b * 0.047, b * 0.03 * lid, f);
          T.oval(0, 0, b * 0.024, b * 0.019 * lid, '#fff');
          c.restore();
        });
      }
    };

    /* ---------- Fertige Flächen ---------- */
    const r1 = seeded(41),
      saal = still(({ lin, rad, box, poly, dot, alpha, oval }) => {
        box(0, 0, w, 360, lin(0, 0, 0, 360, '#3a1408', '#7a3410', '#2a0d06'));
        box(0, 0, w, 360, rad(m, 120, 300, '#ffd98a', '#e2902e88', '#e2902e00'));
        for (let i = 0; i < 16; i++) {
          const a = -Math.PI / 2 + (i - 7.5) * 0.2;
          alpha(0.1, () =>
            poly(
              '#fff0c0',
              [m, 330],
              [m + Math.cos(a) * 520, 330 + Math.sin(a) * 520],
              [m + Math.cos(a + 0.09) * 520, 330 + Math.sin(a + 0.09) * 520]
            )
          );
        }
        for (let i = 0; i < 60; i++) alpha(0.12 + r1() * 0.2, () => dot(r1() * w, r1() * 250, 3 + r1() * 12, r1() < 0.5 ? '#ffcf70' : '#ff8d4a'));
        box(0, 306, w, 54, lin(0, 306, 0, 360, '#5a240c', '#1d0a04'));
        alpha(0.5, () => oval(m, 318, 190, 14, '#ffd98a55'));
        for (const [b, y, f] of [
          [150, 296, '#c98b2a'],
          [220, 312, '#a56a1c']
        ]) {
          box(m - b / 2, y, b, 18, lin(m - b / 2, 0, m + b / 2, 0, '#7a4a10', '#ffe08a', f, '#ffe9a8', '#7a4a10'));
          box(m - b / 2, y, b, 2, '#fff6d0');
        }
      }),
      strahl = bild(200, 360, ({ lin, poly }, d) => {
        d.globalAlpha = 0.9;
        poly(lin(0, 0, 0, 360, '#e9e2ffcc', '#bba8ff33', '#bba8ff00'), [92, 0], [108, 0], [190, 350], [10, 350]);
      });
    const UHR = 340,
      zahnrad = (r, z, f) =>
        bild(r * 2 + 8, r * 2 + 8, ({ dot }, d) => {
          const x = r + 4;
          d.fillStyle = f;
          d.beginPath();
          for (let i = 0; i < z * 4; i++) {
            const a = (i / (z * 4)) * TAU,
              q = i % 4 < 2 ? r : r * 0.87;
            d.lineTo(x + Math.cos(a) * q, x + Math.sin(a) * q);
          }
          d.closePath();
          d.fill();
          d.globalCompositeOperation = 'destination-out';
          for (let i = 0; i < 6; i++) dot(x + Math.cos((i / 6) * TAU) * r * 0.5, x + Math.sin((i / 6) * TAU) * r * 0.5, r * 0.17, '#000');
          dot(x, x, r * 0.13, '#000');
        }),
      raeder = [zahnrad(90, 22, '#2b1d10'), zahnrad(60, 16, '#3a2814'), zahnrad(130, 30, '#1d140c')],
      blatt = bild(UHR, UHR, ({ lin, rad, dot, ring, alpha }, d) => {
        const x = UHR / 2;
        dot(x, x, x - 2, lin(0, 0, UHR, UHR, '#fff0b8', '#8a6420', '#f5dc9a', '#5a3c0c', '#e2b64a'));
        dot(x, x, x - 15, '#1a1008');
        dot(x, x, x - 18, rad(x, x * 0.8, x, '#f8f0da', '#d9cba6', '#8d7c5c'));
        ring(x, x, x - 52, 1, '#4a3a22');
        ring(x, x, x - 26, 1, '#4a3a22');
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * TAU;
          d.strokeStyle = '#2a1d10';
          d.lineWidth = i % 5 ? 1 : 3;
          d.beginPath();
          d.moveTo(x + Math.cos(a) * (x - 26), x + Math.sin(a) * (x - 26));
          d.lineTo(x + Math.cos(a) * (x - (i % 5 ? 32 : 36)), x + Math.sin(a) * (x - (i % 5 ? 32 : 36)));
          d.stroke();
        }
        ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'].forEach((z, i) => {
          d.save();
          d.translate(x, x);
          d.rotate((i / 12) * TAU);
          text(d, z, 0, -(x - 60), 27, '#1d130a', 600);
          d.restore();
        });
        alpha(0.5, () => {
          d.fillStyle = lin(0, 0, UHR, UHR, '#ffffff88', '#ffffff00', '#00000000', '#00000055');
          d.beginPath();
          d.arc(x, x, x - 18, 0, TAU);
          d.fill();
        });
      }),
      mond = bild(UHR, UHR, ({ rad, dot, alpha }, d) => {
        const x = UHR / 2,
          r = seeded(9);
        dot(x, x, x - 2, rad(x * 0.86, x * 0.8, x * 1.25, '#ffffff', '#efe6ff', '#bfa6ee', '#6a4aa8'));
        d.save();
        d.beginPath();
        d.arc(x, x, x - 2, 0, TAU);
        d.clip();
        for (let i = 0; i < 40; i++) {
          const a = r() * TAU,
            q = Math.sqrt(r()) * x,
            s = 5 + r() * r() * 42;
          alpha(0.1 + r() * 0.12, () => dot(x + Math.cos(a) * q, x + Math.sin(a) * q, s, '#6f55a8'));
          alpha(0.16, () => dot(x + Math.cos(a) * q - s * 0.16, x + Math.sin(a) * q - s * 0.16, s * 0.82, '#e6d9ff'));
        }
        d.restore();
      });
    const huegel = (saat, y, h, f, baum) => {
      const r = seeded(saat),
        p = many(9, i => y - Math.sin(i * 1.7 + saat) * h - r() * h * 0.7);
      return bild(
        w * 1.3,
        360,
        ({ line }, d) => {
          const W = w * 1.3;
          d.fillStyle = f;
          d.beginPath();
          d.moveTo(0, 360);
          d.lineTo(0, p[0]);
          for (let i = 0; i < 8; i++) d.quadraticCurveTo((i / 8) * W + W / 24, p[i], ((i + 0.5) / 8) * W, (p[i] + p[i + 1]) / 2);
          d.lineTo(W, p[8]);
          d.lineTo(W, 360);
          d.fill();
          for (let i = 0; i < baum; i++) {
            const ast = (x, z, a, l, b) => {
              if (l < 4) return;
              const X = x + Math.cos(a) * l,
                Y = z + Math.sin(a) * l;
              line(f, b, [x, z], [X, Y]);
              ast(X, Y, a - 0.3 - r() * 0.4, l * (0.62 + r() * 0.16), b * 0.62);
              ast(X, Y, a + 0.25 + r() * 0.45, l * (0.6 + r() * 0.16), b * 0.62);
            };
            const x = (i % 2 ? 0.62 + r() * 0.34 : r() * 0.34) * W;
            ast(x, y + 8, -Math.PI / 2 + (r() - 0.5) * 0.3, 30 + r() * 26, 5);
          }
        },
        1
      );
    };
    const berge = [huegel(3, 250, 26, '#1b1236', 0), huegel(11, 285, 20, '#100a22', 7), huegel(23, 330, 14, '#070410', 4)],
      nebel = bild(
        400,
        120,
        ({ glow }) => {
          const r = seeded(5);
          for (let i = 0; i < 26; i++) glow(30 + r() * 340, 40 + r() * 50, 30 + r() * 46, '#8f7bd8', 0.16, 14 + r() * 16);
        },
        1
      );
    /* Das Tor: Pfeiler mit Laternen, zwei Flügel, in der Mitte ein Pik, das beim Öffnen auseinandergeht */
    const TB = 150,
      TH = 210,
      pik = (d, x, y, s) => {
        d.beginPath();
        d.moveTo(x, y - s);
        d.bezierCurveTo(x + s * 0.3, y - s * 0.55, x + s, y - s * 0.2, x + s * 0.86, y + s * 0.3);
        d.bezierCurveTo(x + s * 0.7, y + s * 0.68, x + s * 0.22, y + s * 0.6, x + s * 0.1, y + s * 0.34);
        d.lineTo(x + s * 0.32, y + s * 0.95);
        d.lineTo(x - s * 0.32, y + s * 0.95);
        d.lineTo(x - s * 0.1, y + s * 0.34);
        d.bezierCurveTo(x - s * 0.22, y + s * 0.6, x - s * 0.7, y + s * 0.68, x - s * 0.86, y + s * 0.3);
        d.bezierCurveTo(x - s, y - s * 0.2, x - s * 0.3, y - s * 0.55, x, y - s);
        d.closePath();
      },
      fluegel = bild(TB, TH, ({ lin, box, line, ring }, d) => {
        // linker Flügel, Angel links, Spalt rechts
        const eisen = lin(0, 0, TB, 0, '#2c2440', '#6a5a96', '#1a1428');
        for (let i = 0; i < 9; i++) {
          const x = 8 + i * 16.4,
            y = 40 - 30 * Math.sin((i / 8) * 1.45);
          box(x - 2, y, 4, TH - y - 6, eisen);
          d.fillStyle = '#8a78bc';
          pik(d, x, y - 6, 7);
          d.fill();
        }
        for (const y of [58, 128, 196]) box(4, y, TB - 4, 5, eisen);
        for (let i = 0; i < 4; i++) ring(28 + i * 33, 93, 12, 2.4, '#5a4a86');
        line('#5a4a86', 2.4, [10, 190], [TB - 10, 134]);
        d.save();
        d.beginPath();
        d.rect(0, 0, TB, TH);
        d.clip();
        d.fillStyle = lin(TB - 40, 60, TB, 130, '#fff3c0', '#b8862c', '#5a3a0c');
        pik(d, TB, 96, 42);
        d.fill();
        d.strokeStyle = '#2a1a06';
        d.lineWidth = 2;
        d.stroke();
        d.restore();
      }),
      pfeiler = bild(54, 250, ({ lin, box, line, dot, round }) => {
        box(8, 44, 38, 206, lin(8, 0, 46, 0, '#241b38', '#5a4a80', '#171024'));
        for (let y = 62; y < 250; y += 24) line('#120c1e', 1.4, [8, y], [46, y]);
        round(2, 36, 50, 12, 2, '#6a5a92');
        round(17, 8, 20, 28, 3, '#120b1e');
        dot(27, 23, 7, '#c9a6ff');
        dot(27, 23, 3.6, '#fff');
        line('#6a5a92', 2.4, [15, 8], [27, 0], [39, 8]);
      });
    const karten = many(5, i =>
      bild(30, 42, ({ round, lin }, d) => {
        round(0, 0, 30, 42, 3.4, i % 2 ? '#fbf8f0' : lin(0, 0, 30, 42, '#2b1650', '#6a35c8', '#1a0c34'));
        if (i % 2) {
          d.fillStyle = i === 1 ? '#17121f' : '#b01838';
          pik(d, 15, 20, 9);
          d.fill();
          text(d, 'A', 6, 8, 9, d.fillStyle);
        } else {
          d.strokeStyle = '#d9b8ff';
          d.lineWidth = 1;
          d.strokeRect(3, 3, 24, 36);
          d.fillStyle = '#e9d6ff';
          pik(d, 15, 21, 7);
          d.fill();
        }
      })
    );
    /* Die Kulissen der sechs, dunkel und in ihrer Farbe. Werden nach und nach gemalt, bevor sie dran sind */
    const kulissen = {},
      KULISSE = id =>
        (kulissen[id] =
          kulissen[id]
          || bild(
            w,
            360,
            (t, d) => {
              root.Nachtraeume.SZENE[id](t, w, m, seeded(77));
              d.globalAlpha = 0.62;
              t.box(0, 0, w, 360, '#04020c');
              d.globalAlpha = 0.34;
              t.box(0, 0, w, 360, FARBE[id]);
              d.globalAlpha = 1;
              t.box(0, 0, w, 360, t.rad(m, 170, w * 0.7, '#00000000', '#00000055', '#000000e8'));
            },
            Math.min(1, k)
          ));
    // Schrift aus Metall
    const metall = (t, g, oben, unten, tief, sperr = 0) => {
        const d0 = document.createElement('canvas').getContext('2d');
        d0.font = `700 ${g}px ${SCHRIFT}`;
        const B = d0.measureText(t).width + sperr * t.length + 40,
          H = g * 1.5;
        const v = bild(B, H, ({ lin }, d) => {
          d.font = `700 ${g}px ${SCHRIFT}`;
          d.textAlign = 'left';
          d.textBaseline = 'middle';
          const setze = (f, dx = 0, dy = 0) => {
            let x = 20 + sperr / 2;
            for (const q of t) {
              f(q, x + dx, H / 2 + dy);
              x += d.measureText(q).width + sperr;
            }
          };
          d.fillStyle = tief;
          for (let i = 7; i > 0; i--) setze((q, x, y) => d.fillText(q, x, y), 0, i * (g / 90));
          d.lineJoin = 'round';
          d.strokeStyle = '#14071f';
          d.lineWidth = g / 14;
          setze((q, x, y) => d.strokeText(q, x, y));
          d.fillStyle = lin(0, H / 2 - g * 0.42, 0, H / 2 + g * 0.42, ...oben, ...unten);
          setze((q, x, y) => d.fillText(q, x, y));
          d.strokeStyle = '#ffffffb0';
          d.lineWidth = g / 90;
          setze((q, x, y) => d.strokeText(q, x, y), 0, -g / 120);
        });
        v.B = B;
        v.H0 = H;
        return v;
      },
      titelG = Math.min(76, w / 8.6),
      titel = metall('DIE NACHTGÄSTE', titelG, ['#ffffff', '#efe2ff', '#b48bff'], ['#4a1f9a', '#c9a6ff', '#ffffff'], '#2a0d5c', titelG * 0.035),
      runde = metall('RUNDE 2', 24, ['#fff6cf', '#ffd45e'], ['#a8700f', '#ffe9a0'], '#4a2c04', 7),
      gold30 = metall('LEVEL 30 GESCHAFFT', Math.min(58, w / 11), ['#fffbe0', '#ffd45e'], ['#a8700f', '#fff0b0'], '#4a2c04', 2),
      zeilen = ZEILEN.map(z => metall(z.toUpperCase(), 19, ['#ffffff', '#e9dcff'], ['#a98be8', '#ffffff'], '#1c0a3a', 1.2)),
      zahl = ROEM.map((z, i) =>
        bild(220, 190, (_, d) => {
          d.font = `700 180px ${SCHRIFT}`;
          d.textAlign = 'center';
          d.textBaseline = 'middle';
          d.lineWidth = 3;
          d.strokeStyle = FARBE[IDS[i]];
          d.strokeText(z, 110, 100);
          d.globalAlpha = 0.16;
          d.fillStyle = FARBE[IDS[i]];
          d.fillText(z, 110, 100);
        })
      );
    const wort = (v, x, y, s = 1, a = 1) => setz(v, x - (v.B * s) / 2, y - (v.H0 * s) / 2, v.B * s, v.H0 * s, a);

    /* ---------- Zufall, einmal gezogen ---------- */
    const konfetti = many(Math.round(130 * SP), () => [
        R(0, w),
        R(-260, 340),
        R(60, 140),
        R(0, 6),
        R(6, 12),
        any(['#ffd45e', '#fff', '#ff5a6e', '#5fd1ff', '#7be08c'])
      ]),
      staub = many(Math.round(50 * SP), () => [R(0, w), R(0, 360), R(3, 12), R(0, 6), R(0.4, 1.3)]),
      fleder = many(Math.round(13 * SP), i => [R(-160, -10), R(40, 170), R(95, 180), R(0, 6), R(5, 12), 10.6 + i * 0.13]),
      blicke = IDS.map((id, i) => ({
        id,
        x: m + [-0.34, -0.2, 0.33, 0.19, -0.05, 0.03][i] * w,
        y: [150, 224, 170, 246, 118, 196][i],
        s: [40, 56, 48, 60, 34, 74][i],
        f: FARBE[id]
      })),
      wirbel = many(Math.round(64 * SP), i => [R(0, TAU), R(0.5, 1.5), R(0, 6), i % 5, R(16, 34), R(0, 1)]),
      glut = many(Math.round(56 * SP), () => [
        R(0, w),
        R(0, 1),
        R(0.5, 1.4),
        R(0, 6),
        R(0.8, 2.4),
        any(['#c9a6ff', '#9a5cff', '#ff8adf', '#ffd98a'])
      ]),
      zacken = many(7, () => {
        const l = [[0, 0]];
        let x = 0,
          y = 0;
        while (y < 230) {
          x += R(-22, 22);
          y += R(12, 26);
          l.push([x, y]);
        }
        return l;
      });
    const schein = (n, a = 1) => {
      for (const [x, y, v, p, s] of staub) {
        const X = (x + Math.sin(n * 0.4 + p) * 14 + w) % w,
          Y = (((y - n * v) % 360) + 360) % 360;
        T.glow(X, Y, s * 2.6, '#cfc2ff', a * (0.25 + 0.25 * Math.sin(n * 1.3 + p)));
      }
    };
    const blitzstrahl = (z, i, x, a = 1) => {
      if (z < 0 || z > 0.34) return;
      const q = a * (z < 0.05 || (z > 0.1 && z < 0.17) ? 1 : 0.35) * (1 - z / 0.34),
        l = zacken[i % 7].map(([X, Y]) => [x + X, Y]);
      T.alpha(q, () => {
        T.line('#7a4dff', 7, ...l);
        T.line('#d9c8ff', 3, ...l);
        T.line('#ffffff', 1.2, ...l);
      });
      T.glow(x, 60, 170, '#9a7bff', 0.5 * q);
    };
    const ringe = (x, y, z, f, n = 3, r = 420) => {
      for (let i = 0; i < n; i++) {
        const q = at(z, i * 0.07, 0.9 + i * 0.12);
        if (q > 0 && q < 1) T.alpha((1 - q) * 0.8, () => T.ring(x, y, 20 + ease(q) * r, (1 - q) * 12 + 0.6, f));
      }
    };
    const faecher = (n, f, a, breit) =>
        bild(
          1000,
          1000,
          ({ poly, rad }, d) => {
            for (let i = 0; i < n; i++) {
              const q = (i / n) * TAU;
              d.globalAlpha = a;
              poly(
                rad(500, 500, 500, ...f),
                [500, 500],
                [500 + Math.cos(q) * 520, 500 + Math.sin(q) * 520],
                [500 + Math.cos(q + breit) * 520, 500 + Math.sin(q + breit) * 520]
              );
            }
          },
          0.6
        ),
      lila = faecher(14, ['#e2c8ff', '#8a4dff66', '#8a4dff00'], 1, 0.2),
      dreh = (v, x, y, a, al) =>
        T.add(() => {
          c.globalAlpha = al;
          c.translate(x, y);
          c.rotate(a);
          c.drawImage(v, -500, -500, 1000, 1000);
        });
    const vignette = still(({ box, rad }) => box(0, 0, w, 360, rad(m, 175, w * 0.62, '#00000000', '#00000000', '#000000d0')));

    /* ---------- Die Bilder ---------- */
    // A: gewonnen, dann fällt der Strom aus
    const sieg = t => {
      const f = t < Z.flacker ? 1 : t >= Z.aus ? 0 : [1, 0.25, 0.9, 0.12, 0.7, 0.05, 0.85][Math.floor((t - Z.flacker) * 9.5) % 7],
        s = 1 + 0.05 * inout(t / 2.4);
      c.save();
      c.translate(m, 200);
      c.scale(s, s);
      c.translate(-m, -200);
      c.drawImage(saal, 0, 0, w, 360);
      T.add(() => {
        for (let i = 0; i < 8; i++) {
          c.globalAlpha = 0.09;
          const a = (i / 8) * TAU + t * 0.25;
          T.poly(
            '#ffe9a8',
            [m, 170],
            [m + Math.cos(a) * 480, 170 + Math.sin(a) * 480],
            [m + Math.cos(a + 0.24) * 480, 170 + Math.sin(a + 0.24) * 480]
          );
        }
      });
      T.glow(m, 190, 150, '#ffd98a', 0.5);
      if (F.ich) setz(F.ich, m - 68, 297 - 238 * 0.945 + Math.abs(Math.sin(t * 5.2)) * -9, 136, 238);
      const z = zurueck((t - 0.06) / 0.42, 2.2);
      wort(gold30, m, 46, 0.4 + 0.6 * z, at(t, 0.05, 0.2));
      for (const [x, y, v, p, g, col] of konfetti) {
        const Y = y + t * v;
        if (Y < -8 || Y > 366) continue;
        c.save();
        c.translate(x + Math.sin(t * 2 + p) * 12, Y);
        c.rotate(p + t * 3);
        c.scale(1, Math.cos(t * 6 + p));
        T.box(-g / 2, -g / 3, g, g * 0.66, col);
        c.restore();
      }
      c.restore();
      schwarz(1 - f, '3,1,6');
      if (t > Z.aus) {
        // Nachbild auf der Netzhaut
        wort(gold30, m, 46, 1, 0.22 * Math.exp(-(t - Z.aus) * 6));
        T.glow(m, 190, 90, '#ff9a4a', 0.35 * Math.exp(-(t - Z.aus) * 6));
      }
    };
    // B: Die Uhr. Kurz nach zehn, dann rasen die Zeiger auf zwölf
    const uhr = t => {
      const S = Z.schlag,
        z3 = t - S[2],
        q = at(t, 2.7, S[0]),
        r = weg(84, 150, inout(q)) + S.reduce((a, x) => a + (t > x ? 9 * Math.exp(-(t - x) * 3) + 5 : 0), 0),
        y = 180,
        da = at(t, 2.5, 4.1),
        wach = S.filter(x => t > x).length;
      let bebt = 0;
      for (const x of S) if (t > x) bebt += 7 * Math.exp(-(t - x) * 5);
      c.save();
      c.translate(R(-1, 1) * bebt, R(-1, 1) * bebt);
      T.box(-20, -20, w + 40, 400, T.rad(m, 180, w * 0.6, '#1c1230', '#0a0614', '#000000'));
      const rad = (v, x, z, R0, a) => {
        c.save();
        c.translate(x, z);
        c.rotate(a);
        setz(v, -R0, -R0, R0 * 2, R0 * 2, da * 0.9);
        c.restore();
      };
      const lauf = q * q * 9 + t * 0.25;
      rad(raeder[2], m - r * 1.55, 260, 150, lauf * 0.5);
      rad(raeder[0], m + r * 1.5, 90, 116, -lauf * 0.8);
      rad(raeder[1], m + r * 1.42 + 60, 262, 84, lauf * 1.2);
      rad(raeder[1], m - r * 1.3 - 60, 72, 74, -lauf);
      setz(strahl, m - 40, -10, 330, 420, 0.5 * da);
      T.glow(m, y, r * 1.9, wach ? '#7a3cff' : '#c99a4a', (0.35 + wach * 0.16) * da);
      if (z3 < 0.9) {
        setz(blatt, m - r, y - r, r * 2, r * 2, da * (1 - at(z3, 0, 0.8)));
        // von 10:08 bis 12:00, immer schneller
        const min = weg(-112, 0, q ** 2.6),
          wisch = clamp((q - 0.55) * 2.4) * (t < S[0] ? 1 : 0),
          zeiger = (a, l, b, f, al = 1) => {
            c.save();
            c.globalAlpha = Math.max(0, al * da * (1 - at(z3, 0, 0.5)));
            c.translate(m, y);
            c.rotate(a);
            T.poly(f, [-b, r * 0.14], [-b * 1.3, -l * 0.55], [0, -l], [b * 1.3, -l * 0.55], [b, r * 0.14]);
            c.restore();
          };
        const A = (min / 60) * TAU;
        zeiger(A / 12, r * 0.5, r * 0.035, '#140c06');
        for (let i = 6; i > 0; i--) zeiger(A - i * 0.09 * wisch, r * 0.74, r * 0.024, '#140c06', 0.13 * wisch);
        zeiger(A, r * 0.74, r * 0.024, '#140c06');
        T.dot(m, y, r * 0.06, '#c99a3a');
        if (wach) {
          T.glow(m, y - r * 0.65, r * 0.4, '#ff4fd8', 0.7);
          for (let i = 0; i < 7; i++) {
            const a = (i / 7) * TAU + 0.4,
              n = at(t, S[0], S[2] + 0.1);
            const l = zacken[i]
              .slice(0, 2 + Math.ceil(n * 6))
              .map(([X, Y]) => [m + Math.cos(a) * Y * 0.0075 * r * 0.9 + X * 0.35, y + Math.sin(a) * Y * 0.0075 * r * 0.9]);
            c.save();
            c.beginPath();
            c.arc(m, y, r * 0.9, 0, TAU);
            c.clip();
            T.line('#7a2cff', 3.4, ...l);
            T.line('#ffd6ff', 1.2, ...l);
            c.restore();
          }
        }
      }
      // Dritter Schlag: Aus dem Zifferblatt wird der Mond, dahinter kommt schon der Nachthimmel
      T.alpha(at(z3, 0.05, 0.5), () => T.box(-20, -20, w + 40, 400, T.lin(0, 0, 0, 360, '#0a0520', '#2b1658', '#5a2a86', '#1a0c30')));
      T.glow(m, y, r * 2.4, '#b48bff', 0.75 * at(z3, 0.05, 0.5));
      setz(mond, m - r * 0.95, y - r * 0.95, r * 1.9, r * 1.9, at(z3, 0, 0.8));
      // Das Pendel schwingt ganz vorn durchs Bild
      const pw = Math.sin(t * 2.2) * 0.85,
        px = m + pw * w * 0.62,
        py = 300 + Math.cos(pw) * 60;
      T.alpha(0.9 * da * (1 - at(t, 7.6, 8.4)), () => {
        T.line('#0b0702', 16, [m + pw * 20, -40], [px, py]);
        T.dot(px, py, 66, '#0b0702');
        T.dot(px, py, 58, T.rad(px - 18, py - 20, 90, '#8a6420', '#3a260a', '#120a02'));
      });
      c.restore();
      S.forEach((x, i) => {
        ringe(m, y, t - x, i > 1 ? '#ffffff' : '#c08bff', 3);
        blitz(t - x, 0.35 + i * 0.2, 6, i > 1 ? '255,255,255' : '190,130,255');
      });
      if (!wach) schein(t, da * 0.8);
    };
    // C: Mondnacht, Kamerafahrt zum Tor
    const nacht = t => {
      const q = inout(at(t, 10.2, 12.8)),
        vor = at(t, 13.9, 15.1) ** 2.4,
        r = weg(161, 74, q),
        my = weg(180, 92, q);
      c.save();
      c.translate(m, 214);
      c.scale(1 + vor * 5.5, 1 + vor * 5.5);
      c.translate(-m, -214);
      T.box(0, 0, w, 360, T.lin(0, 0, 0, 360, '#0a0520', '#2b1658', '#5a2a86', '#1a0c30'));
      for (let i = 0; i < 40; i++)
        T.alpha((0.3 + 0.5 * Math.abs(Math.sin(t * 1.4 + i))) * q, () => T.dot((i * 97.3) % w, (i * 53.7) % 190, 0.5 + (i % 3) * 0.4, '#fff'));
      T.glow(m, my, r * 2.5, '#b48bff', 0.75);
      T.glow(m, my, r * 1.5, '#ffffff', 0.35);
      setz(mond, m - r, my - r, r * 2, r * 2);
      // Wolkenfetzen vor dem Mond
      for (let i = 0; i < 4; i++)
        setz(nebel, ((((i * 260 + t * (14 + i * 5)) % (w + 460)) + w + 460) % (w + 460)) - 430, my - 60 + i * 34, 430, 70, 0.5 * q);
      berge.forEach((b, i) => {
        const h = weg(190 + i * 60, 0, ease(at(t, 10.55 + i * 0.1, 12.2 + i * 0.25)));
        setz(b, -w * 0.15 + Math.sin(t * 0.2) * (i + 1) * 5, h, w * 1.3, 360);
        setz(nebel, ((t * (18 + i * 9)) % 200) - 200, 232 + i * 34 + h, w + 420, 90, 0.7 * q);
      });
      // Fledermäuse
      for (const [x, y, v, p, s, ab] of fleder) {
        const z = t - ab;
        if (z < 0) continue;
        const X = x + z * v * 1.9,
          Y = y + Math.sin(z * 2.4 + p) * 22,
          f = Math.sin(z * 17 + p);
        T.poly(
          '#06030d',
          [X, Y + s * 0.3],
          [X - s * 0.6, Y - f * s * 0.5],
          [X - s * 1.6, Y - f * s + s * 0.2],
          [X - s * 0.9, Y + s * 0.2 - f * s * 0.2],
          [X, Y + s * 0.62],
          [X + s * 0.9, Y + s * 0.2 - f * s * 0.2],
          [X + s * 1.6, Y - f * s + s * 0.2],
          [X + s * 0.6, Y - f * s * 0.5]
        );
      }
      // Tor
      const da = at(t, 11.5, 12.7),
        auf = inout(at(t, Z.tor, 14.95)),
        g = weg(0.72, 1, ease(at(t, 11.5, 13.6))),
        ty = 338,
        hoch = weg(120, 0, ease(da));
      c.save();
      c.translate(m, ty + hoch);
      c.scale(g, g);
      if (da > 0) {
        if (auf > 0) {
          T.add(() => {
            for (let i = 0; i < 9; i++) {
              const a = -Math.PI / 2 + (i - 4) * 0.27 + Math.sin(t * 0.8 + i) * 0.05;
              c.globalAlpha = 0.2 * auf;
              T.poly(
                T.rad(0, -100, 330, '#e6d0ff', '#8a4dff66', '#8a4dff00'),
                [0, -90],
                [Math.cos(a) * 360, -90 + Math.sin(a) * 360],
                [Math.cos(a + 0.13) * 360, -90 + Math.sin(a + 0.13) * 360]
              );
            }
          });
          T.box(-TB * auf, -TH, TB * 2 * auf, TH, T.rad(0, -100, 190, '#ffffff', '#c89bff', '#4a1fb0', '#12062a'));
          T.glow(0, -100, 250 * auf, '#c08bff', 0.9);
        }
        const oeff = weg(1, 0.16, auf);
        for (const s of [-1, 1]) {
          c.save();
          c.scale(s, 1);
          c.translate(-TB, 0);
          c.scale(oeff, 1);
          setz(fluegel, 0, -TH, TB + 0.6, TH, da);
          c.restore();
          c.save();
          c.scale(s, 1);
          setz(pfeiler, -TB - 46, -250, 54, 250, da);
          c.restore();
          T.glow(s * (TB + 19), -227, 60 + 10 * Math.sin(t * 9 + s), '#b07bff', 0.85 * da);
        }
      }
      c.restore();
      blitzstrahl(t - 12.55, 2, m - w * 0.31);
      blitz(t - 12.55, 0.4, 9, '200,170,255');
      blitzstrahl(t - 14.85, 4, m + w * 0.3);
      c.restore();
      blitz(t - Z.schlag[2], 0.75, 6);
      schwarz(at(t, 14.72, 15.06));
    };
    // D1: Im Dunkeln gehen sechs Augenpaare auf
    const dunkel = t => {
      const z = t - Z.vera,
        nah = at(t, 16.3, 18.1);
      T.box(0, 0, w, 360, T.rad(m, 200, w * 0.62, '#1a0d34', '#080412', '#000000'));
      for (let i = 0; i < 5; i++) setz(nebel, ((i * 210 + t * (16 + i * 6)) % (w + 420)) - 420, 90 + i * 48, 460, 120, 0.5);
      const auf = clamp(zurueck(z / 0.16, 3), 0, 1.25),
        zwinker = t > 16.0 && t < 16.13 ? 0.1 : t > 17.92 ? Math.max(0, 1 - (t - 17.92) * 14) : 1;
      blicke.forEach((b, i) => {
        const ich = b.id === 'schatten',
          s = b.s * (1 + z * 0.05) * (ich ? 1 + 1.5 * inout(nah) : 1),
          x = b.x + Math.sin(t * 0.7 + i * 2) * 3,
          h = (s * 2 * FH) / FB,
          y = weg(b.y, 178, ich ? inout(nah) : 0);
        const a = ich ? 1 : 1 - 0.72 * inout(nah);
        T.alpha(a * 0.5, () => T.glow(x, y, s * 1.5, b.f, 0.35));
        augen(x, y + h * 0.945 - (42.2 / FH) * h, s * 2, b.f, a * at(z, 0, 0.06), auf * zwinker);
      });
      ringe(m, 180, z, '#c9a6ff', 2, 380);
      blitz(z, 0.55, 8, '190,150,255');
      c.drawImage(vignette, 0, 0, w, 360);
      // Sog: Striche laufen auf die Mitte zu
      const sog = at(t, 17.2, 18.3);
      if (sog)
        T.add(() => {
          for (let i = 0; i < 34; i++) {
            const a = i * 2.4,
              q = (i * 0.37 + t * 2.2) % 1,
              r0 = weg(460, 60, q);
            c.globalAlpha = sog * 0.5 * q;
            T.line(
              '#c9a6ff',
              1 + q * 1.6,
              [m + Math.cos(a) * r0, 180 + Math.sin(a) * r0],
              [m + Math.cos(a) * (r0 + 90 * sog), 180 + Math.sin(a) * (r0 + 90 * sog)]
            );
          }
        });
    };
    // D2: sechs Hiebe, sechs Schattenrisse
    const hieb = t => {
      const i = Math.min(5, Math.floor((t - Z.hieb[0]) / 0.5 + 1e-6)),
        id = IDS[i],
        z = t - Z.hieb[i],
        s = i % 2 ? -1 : 1,
        zoom = 1.32 - 0.24 * ease(z / 0.4) - z * 0.05,
        b = 10 * Math.exp(-z * 11);
      c.save();
      c.translate(m + R(-1, 1) * b, 180 + R(-1, 1) * b);
      c.rotate(s * 0.03 * (1 - z));
      c.scale(zoom, zoom);
      c.translate(-m, -180);
      c.drawImage(KULISSE(id), -8, -8, w + 16, 376);
      T.glow(m + s * w * 0.16, 170, 230, FARBE[id], 0.95);
      T.glow(m + s * w * 0.16, 150, 120, '#ffffff', 0.4 * Math.exp(-z * 5));
      setz(zahl[i], m - s * w * 0.24 - 110 - s * z * 60, 78, 220, 190, 0.95);
      c.restore();
      const x = m + s * w * 0.16 + s * 90 * Math.exp(-z * 13),
        gr = 262 + z * 34;
      stell(id, x, 402 + z * 16, gr, { hell: 1 });
      augen(x, 402 + z * 16, gr, FARBE[id], at(z, 0.03, 0.1));
      T.add(() => {
        for (let j = 0; j < 16; j++) {
          const y = (j * 71 + i * 37) % 360,
            l = 60 + ((j * 53) % 160),
            X = ((((j * 131 + s * z * 1900) % (w + 300)) + w + 300) % (w + 300)) - 150;
          c.globalAlpha = 0.4 * Math.exp(-z * 4);
          T.box(X, y, l, 1.6, j % 3 ? FARBE[id] : '#ffffff');
        }
      });
      // schwarze Balken wie im Kino, schließen beim letzten
      T.box(0, 0, w, 24, '#000');
      T.box(0, 336, w, 24, '#000');
      blitz(z, 0.9, 13);
    };
    // E: Du, allein im Licht. Und jemand hinter dir
    const allein = t => {
      const z = t - Z.still,
        licht = z < 0.28 ? 0 : t < 21.78 ? 0.35 : t < 21.84 ? 0.1 : t > 25.34 ? 0 : t > 25.05 && t < 25.12 ? 0.3 : 1,
        da = inout(at(t, Z.augen, 24.9)),
        atem = Math.sin(t * 1.5) * 2,
        gr = weg(250, 420, da),
        fuss = weg(420, 560, da) + atem;
      T.box(0, 0, w, 360, '#000');
      if (licht) {
        T.glow(m, 288, 190, '#b9a6ff', 0.4 * licht, 40);
        setz(strahl, m - 118, -30, 236, 342, 0.75 * licht);
        T.alpha(licht, () => T.oval(m, 290, 74, 11, '#d9ceff50'));
      }
      // der Schatten: dein eigener Umriss, riesig
      const kam = at(t, Z.augen - 0.05, 23.6);
      if (F.ich) {
        setz(KANTE('ich', '#8a4dff'), m - gr / 2, fuss - ((gr * FH) / FB) * 0.945, gr, (gr * FH) / FB, 0.9 * kam * (t > 25.34 ? 0 : 1));
        setz(RISS('ich'), m - gr / 2, fuss - ((gr * FH) / FB) * 0.945, gr, (gr * FH) / FB, kam * (t > 25.34 ? 0 : 1));
      }
      const spr = t > Z.schatten + 1.25 ? 1 : 0,
        ran = t > 25.34 ? 1 + ((t - 25.34) * 3.4) ** 2 : 1,
        kopf = 0.945 - 42.2 / FH, // von den Füßen bis zu den Augen, als Anteil der Höhe
        ay = fuss - ((gr * FH) / FB) * kopf; // bleibt beim Heranrasen gleich hoch
      augen(
        m,
        ay + ((gr * ran * FH) / FB) * kopf,
        gr * ran,
        '#b06bff',
        at(t, Z.augen, Z.augen + 0.05),
        (t > 23.05 && t < 23.14 ? 0.1 : 1) * (1 + spr * 0.25)
      );
      if (licht && F.ich) {
        setz(F.ich, m - 45, 288 - 157.5 * 0.945, 90, 157.5, licht);
        setz(RISS('ich'), m - 45, 288 - 157.5 * 0.945, 90, 157.5, 0.26 * da * licht);
      }
      schein(t, 0.7 * licht);
      for (let i = 0; i < 4; i++) setz(nebel, ((i * 230 + t * 20) % (w + 420)) - 420, 270 + i * 14, 460, 90, 0.5 * kam);
      c.drawImage(vignette, 0, 0, w, 360);
    };
    // F: Titel. Danach läuft das Bild ruhig weiter
    const REIHE = [
      ['caesar', -0.115, 330, 118],
      ['raisputin', 0.115, 330, 118],
      ['capot', -0.235, 340, 124],
      ['baba', 0.235, 340, 124],
      ['casanova', -0.36, 354, 132],
      ['schatten', 0.36, 354, 132]
    ];
    const finale = t => {
      const z = t - Z.drop,
        D = Z.takt,
        takt = clamp(Math.floor(z / D), 0, 4),
        zt = z - takt * D,
        laut = z < 5.4 ? Math.exp(-zt * 3.2) : 0,
        ruhe = at(t, Z.ende, Z.ende + 1.2),
        beben = 9 * Math.exp(-z * 4) + (z < 5 ? 2.6 * Math.exp(-zt * 7) : 0);
      c.save();
      c.translate(R(-1, 1) * beben, R(-1, 1) * beben);
      T.box(-20, -20, w + 40, 400, T.lin(0, 0, 0, 360, '#0a0318', '#2a0f5a', '#5a1f8a', '#140626'));
      const mr = 132 + laut * 8,
        my = 156;
      T.glow(m, my, mr * 3, '#8a3cff', 0.75 + laut * 0.25);
      dreh(lila, m, my, t * 0.09, 0.1 + laut * 0.13);
      setz(mond, m - mr, my - mr, mr * 2, mr * 2);
      T.alpha(0.5, () => T.dot(m, my, mr, '#5a1fb0'));
      for (let i = 0; i < 5; i++) setz(nebel, ((((i * 230 + t * (12 + i * 6)) % (w + 460)) + w + 460) % (w + 460)) - 440, 60 + i * 44, 460, 100, 0.6);
      setz(berge[2], -w * 0.15, 4, w * 1.3, 360);
      if (z < 5.4) for (let i = 0; i < 2; i++) blitzstrahl(zt, takt * 2 + i, m + (i ? 1 : -1) * w * (0.24 + 0.05 * (takt % 3)));
      // Karten wirbeln aus der Mitte
      for (const [a, v, p, j, g, r0] of wirbel) {
        const q = z < 3.2 ? ease(z / 2.6) : 1,
          d = 40 + (r0 * 0.7 + 0.45) * 420 * q * v,
          W = a + z * 0.35 * v + (1 - q) * 5,
          X = m + Math.cos(W) * d,
          Y = 170 + Math.sin(W) * d * 0.62;
        if (X < -30 || X > w + 30 || Y < -30 || Y > 390) continue;
        T.put(karten[j], X, Y, g * (0.5 + 0.6 * q), p + z * 1.2 * v, Math.cos(z * 2.4 * v + p), 0.95 - 0.45 * ruhe);
      }
      // Die sechs treten nacheinander aus dem Licht, beim Schlag blitzen sie kurz auf
      REIHE.forEach(([id, x, y, b], i) => {
        const q = ease((z - 0.1 - i * 0.05) / 0.5),
          X = m + x * w,
          Y = y + 44 * (1 - q);
        stell(id, X, Y, b, { hell: 0.85 + laut * 0.15, voll: q * (0.2 + 0.55 * laut + 0.32 * ruhe), a: q });
        augen(X, Y, b, FARBE[id], q * (0.9 - 0.5 * ruhe), 0.5 + Math.abs(Math.sin(t * 0.5 + i * 1.3)) ** 0.15 * 0.5);
      });
      for (let i = 0; i < 4; i++)
        setz(nebel, ((((i * 260 - t * (20 + i * 7)) % (w + 460)) + w + 460) % (w + 460)) - 440, 262 + i * 14, 480, 110, 0.85);
      for (const [x, d, v, p, g, f] of glut) {
        const q = (t * 0.16 * v + d) % 1;
        T.glow(x + Math.sin(t + p) * 16, 370 - q * 390, g * 3.4, f, 0.9 * Math.sin(q * Math.PI));
      }
      c.drawImage(vignette, 0, 0, w, 360);
      c.restore();
      // Titel knallt herein und rückt am Ende nach oben, damit unten Platz für die Knöpfe ist
      const ein = z < 0.3 ? weg(3.4, 0.94, (z / 0.3) ** 2) : 1 + 0.05 * laut - 0.06 * Math.exp(-(z - 0.3) * 9),
        hoch = inout(at(z, 0.62, 1.12)),
        ty = weg(weg(168, 78, hoch), 70, inout(ruhe)),
        tk = weg(1.12, 0.94, hoch);
      T.alpha(0.55 * at(z, 0.1, 0.4), () => T.glow(m, ty, 330, '#05020c', 1, 90));
      wort(titel, m, ty, ein * tk, at(z, 0, 0.12));
      T.add(() => {
        const g = at((z - 0.8) % 3.4, 0, 0.7);
        if (g > 0 && g < 1 && z > 0.8) T.star(m + (g - 0.5) * titel.B * 0.86 * tk, ty - 12 * tk, 26 * Math.sin(g * Math.PI), 0.95);
      });
      wort(runde, m, ty - titelG * 0.78 * tk, weg(1.8, 1, ease((z - 0.35) / 0.3)), at(z, 0.35, 0.5));
      zeilen.forEach((v, i) => {
        const q = z - (i + 1) * D;
        if (q < 0) return;
        const X = m + (i - 1) * Math.min(190, w * 0.27),
          a = 1 - at(t, Z.ende - 0.1, Z.ende + 0.35);
        T.alpha(a * at(q, 0, 0.08), () => {
          T.round(X - v.B / 2, 318 - 15, v.B, 30, 15, '#0a0318d8');
          T.c.strokeStyle = '#b48bff';
          T.c.lineWidth = 1.4;
          T.c.beginPath();
          T.c.roundRect(X - v.B / 2, 318 - 15, v.B, 30, 15);
          T.c.stroke();
        });
        wort(v, X, 319, weg(1.9, 1, ease(q / 0.18)), a);
        ringe(X, 318, q, '#d9b8ff', 1, 120);
      });
      ringe(m, 150, z, '#ffffff', 4, 560);
      ringe(m, 150, t - Z.ende, '#d9b8ff', 3, 520);
      blitz(z, 1, 3.6);
      for (let i = 1; i < 5; i++) blitz(z - i * D, i === 4 ? 0.7 : 0.22, 7, '215,190,255');
    };

    return {
      Z,
      vorher: id => KULISSE(id), // in Ruhe vormalen
      zeit(t) {
        c.setTransform(k, 0, 0, k, 0, 0);
        c.globalAlpha = 1;
        c.globalCompositeOperation = 'source-over';
        if (t < 2.5) sieg(t);
        else if (t < Z.schlag[2] + 0.55) uhr(t);
        else if (t < Z.vera) nacht(t);
        else if (t < Z.hieb[0]) dunkel(t);
        else if (t < Z.still) hieb(t);
        else if (t < Z.drop) allein(t);
        else finale(t);
        c.globalAlpha = 1;
      }
    };
  }
  root.Geheimfilm = { play, Z, IDS, FARBE };
})(globalThis);
