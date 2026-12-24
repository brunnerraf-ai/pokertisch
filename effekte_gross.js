/* Siegeffekte Legendär: Goldexpress, Ufo, Klingenschnitt, Drache, Krake, Phönix, Schwarzes Loch. Werkzeug siehe effekte.js, gebaut mit fx/bau.py */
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
      rein,
      back,
      fenster,
      pic,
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
      SUIT,
      CH,
      karte,
      chip,
      chip3,
      teile,
      dunkel,
      ring,
      welle,
      strahlen,
      stern,
      schein,
      rufer
    } = root.Effekte.T,
    BY = root.Effekte.Bayern, // die Sachen der Watten-Fassung (E.watt)
    FX = {};

  /* ---------- Goldexpress: kommt aus dem Tunnel genau auf den Zuschauer zu, bremst im Dampf am Gewinner und kippt die Wagen aus ---------- */
  FX.fx_train = {
    ms: 6600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        ruf = rufer(E),
        HO = 8.5 * u,
        DA = 1.95,
        HALT = 3.05,
        AB = 4.35,
        Y = E.y > H * 0.55 ? 23.5 * u : clamp(E.y + 9 * u, 19 * u, 23.5 * u),
        dir = E.x > W * 0.55 ? -1 : 1,
        LEN = 62 * u,
        stop = E.x + dir * 7 * u,
        x0 = dir > 0 ? -16 * u : W + 16 * u,
        x1 = dir > 0 ? W + LEN + 26 * u : -LEN - 26 * u,
        PF = teile(),
        SP = teile(),
        load = many(3, () => many(11, () => ({ x: R(-3.8, 3.8) * u, y: -R(0, 2.6) * u, c: any(CH), r: R(0, 6) }))),
        fall = many(42, i => ({ at: HALT + 0.22 + i * 0.026, x: R(-9, 9) * u, c: any(CH), r: R(0, 6), w: i % 3 })),
        WAND = many(15, i => ({
          x: (((i % 5) + R(0.2, 0.8)) / 5) * W,
          y: ((((i / 5) | 0) + R(0.2, 0.8)) / 3) * H,
          r: R(20, 28) * u,
          p: R(0, 6),
          a: R(0.75, 1)
        }));
      let last = x0,
        ph = 0;
      const front = pic('lokfront', 600, 730, c => {
        c.lineJoin = 'round';
        c.fillStyle = '#5c0d17';
        c.beginPath();
        c.roundRect(62, 118, 476, 400, 26);
        c.fill();
        c.fillStyle = lin(c, 0, 118, 0, 518, [
          [0, '#d02a3a'],
          [1, '#7d1420']
        ]);
        c.beginPath();
        c.roundRect(74, 130, 452, 380, 20);
        c.fill();
        c.fillStyle = '#3b0a11';
        c.beginPath();
        c.moveTo(40, 132);
        c.quadraticCurveTo(300, 34, 560, 132);
        c.lineTo(560, 150);
        c.lineTo(40, 150);
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(44, 148);
        c.lineTo(556, 148);
        c.stroke();
        for (const x of [92, 444]) {
          c.fillStyle = rad(c, x + 32, 220, 4, 70, [
            [0, '#fff6cf'],
            [1, '#ffb23a']
          ]);
          c.beginPath();
          c.roundRect(x, 172, 64, 96, 10);
          c.fill();
          c.strokeStyle = '#ffd86a';
          c.lineWidth = 6;
          c.stroke();
        }
        c.fillStyle = lin(c, 230, 0, 370, 0, [
          [0, '#0c0f14'],
          [0.35, '#5b6472'],
          [1, '#0c0f14']
        ]);
        poly(c, [
          [252, 150],
          [240, 58],
          [222, 22],
          [378, 22],
          [360, 58],
          [348, 150]
        ]);
        c.fill();
        c.fillStyle = lin(c, 214, 0, 386, 0, [
          [0, '#a8690c'],
          [0.4, '#fff0b0'],
          [1, '#a8690c']
        ]);
        c.beginPath();
        c.roundRect(214, 8, 172, 24, 8);
        c.fill();
        c.fillStyle = '#07090c';
        c.beginPath();
        c.arc(300, 318, 208, 0, TAU);
        c.fill();
        c.fillStyle = rad(c, 230, 220, 20, 330, [
          [0, '#7d899a'],
          [0.4, '#343b47'],
          [1, '#0c0f14']
        ]);
        c.beginPath();
        c.arc(300, 318, 200, 0, TAU);
        c.fill();
        c.strokeStyle = lin(c, 100, 120, 500, 520, [
          [0, '#fff0b0'],
          [0.5, '#d8a53a'],
          [1, '#7a4a08']
        ]);
        c.lineWidth = 17;
        c.beginPath();
        c.arc(300, 318, 192, 0, TAU);
        c.stroke();
        c.lineWidth = 7;
        c.beginPath();
        c.arc(300, 318, 148, 0, TAU);
        c.stroke();
        c.fillStyle = '#ffd86a';
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * TAU;
          c.beginPath();
          c.arc(300 + Math.cos(a) * 170, 318 + Math.sin(a) * 170, 6.5, 0, TAU);
          c.fill();
        }
        c.fillStyle = lin(c, 220, 220, 380, 400, [
          [0, '#fff0b0'],
          [0.5, '#e9b53f'],
          [1, '#8a560a']
        ]);
        c.beginPath();
        c.arc(300, 300, 92, 0, TAU);
        c.fill();
        c.fillStyle = rad(c, 300, 300, 6, 76, [
          [0, '#ffffff'],
          [0.6, '#fff3c0'],
          [1, '#ffcf5a']
        ]);
        c.beginPath();
        c.arc(300, 300, 74, 0, TAU);
        c.fill();
        c.fillStyle = '#7a0f1a';
        c.beginPath();
        c.roundRect(208, 414, 184, 58, 10);
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 6;
        c.stroke();
        c.fillStyle = '#ffe9a8';
        for (const [x, s] of [
          [250, SUIT[0]],
          [300, SUIT[1]],
          [350, SUIT[3]]
        ]) {
          c.save();
          c.translate(x, 443);
          c.scale(1.6, 1.6);
          c.fill(s);
          c.restore();
        }
        c.fillStyle = lin(c, 0, 494, 0, 556, [
          [0, '#e23a4a'],
          [1, '#8f1622']
        ]);
        c.beginPath();
        c.roundRect(28, 494, 544, 62, 10);
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 5;
        c.stroke();
        for (const x of [92, 508]) {
          c.fillStyle = '#14181f';
          c.beginPath();
          c.arc(x, 525, 40, 0, TAU);
          c.fill();
          c.strokeStyle = '#aeb8c4';
          c.lineWidth = 6;
          c.stroke();
          c.fillStyle = rad(c, x - 8, 516, 2, 26, [
            [0, '#fff'],
            [1, '#ffb23a']
          ]);
          c.beginPath();
          c.arc(x, 525, 22, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#5c0d17';
        poly(c, [
          [70, 556],
          [530, 556],
          [578, 716],
          [22, 716]
        ]);
        c.fill();
        c.strokeStyle = '#e23a4a';
        c.lineWidth = 19;
        c.lineCap = 'round';
        for (let i = -5; i <= 5; i++) {
          c.beginPath();
          c.moveTo(300 + i * 40, 562);
          c.lineTo(300 + i * 51, 704);
          c.stroke();
        }
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 13;
        c.beginPath();
        c.moveTo(26, 712);
        c.lineTo(574, 712);
        c.stroke();
      });
      const portal = pic('tunnel', 520, 400, c => {
        c.fillStyle = '#2a2d36';
        c.beginPath();
        c.moveTo(10, 400);
        c.lineTo(10, 210);
        c.bezierCurveTo(10, -60, 510, -60, 510, 210);
        c.lineTo(510, 400);
        c.fill();
        for (let i = 0; i <= 12; i++) {
          const a = Math.PI + (i / 12) * Math.PI;
          c.save();
          c.translate(260 + Math.cos(a) * 205, 212 + Math.sin(a) * 172);
          c.rotate(a + Math.PI / 2);
          c.fillStyle = i === 6 ? '#e9b53f' : i % 2 ? '#8a90a0' : '#6d7382';
          c.beginPath();
          c.roundRect(-26, -36, 52, 72, 6);
          c.fill();
          c.restore();
        }
        for (const x of [18, 432])
          for (let y = 226; y < 400; y += 44) {
            c.fillStyle = ((y / 44) | 0) % 2 ? '#8a90a0' : '#6d7382';
            c.beginPath();
            c.roundRect(x, y, 70, 40, 6);
            c.fill();
          }
        c.fillStyle = '#05060a';
        c.beginPath();
        c.moveTo(92, 400);
        c.lineTo(92, 220);
        c.bezierCurveTo(92, 26, 428, 26, 428, 220);
        c.lineTo(428, 400);
        c.fill();
      });
      const rad2 = (c, x, y, r, a, n = 8) => {
        c.save();
        c.translate(x, y);
        c.fillStyle = '#1a1214';
        c.beginPath();
        c.arc(0, 0, r, 0, TAU);
        c.fill();
        c.strokeStyle = '#d8a53a';
        c.lineWidth = r * 0.2;
        c.beginPath();
        c.arc(0, 0, r * 0.84, 0, TAU);
        c.stroke();
        c.rotate(a);
        c.strokeStyle = '#c22a35';
        c.lineWidth = r * 0.16;
        for (let i = 0; i < n; i++) {
          c.rotate(TAU / n);
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(r * 0.76, 0);
          c.stroke();
        }
        c.fillStyle = '#ffd86a';
        c.beginPath();
        c.arc(0, 0, r * 0.24, 0, TAU);
        c.fill();
        c.restore();
      };
      const pos = t =>
          t < HALT
            ? x0 + (stop - x0) * (1 - (1 - clamp((t - DA) / (HALT - DA))) ** 2.3)
            : t < AB
              ? stop
              : stop + (x1 - stop) * clamp((t - AB) / 1.75) ** 2.1,
        puste = (n, dt, f) => {
          for (let k = n * dt + Math.random(); k >= 1; k--) f();
        };
      return (c, t, dt) => {
        dunkel(c, E, '6,8,18', 0.62 * fenster(t, 0, 5.9, 0.25, 0.7));
        for (let i = 0; i < 8; i++) ruf('g' + i, t, 0.12 + i * 0.22, 'beben', { s: (0.12 + i * 0.11) * u, ms: 210 });
        for (let i = 0; i < 5; i++) ruf('h' + i, t, 0.7 + i * 0.24, 'huepf', { x: X, y: 0, h: (0.5 + i * 0.45) * u, ms: 210 });
        ruf('b', t, 0.25, 'blick', { x: X, y: 0 });
        ruf('f', t, 1.05, 'gefuehl', { k: '😱', ms: 900 });
        ruf('w', t, DA - 0.04, 'beben', { s: 2 * u, ms: 520 });
        ruf('wi', t, DA - 0.04, 'wind', { d: 1, s: 1.2, ms: 800 });
        ruf('b1', t, 2.3, 'blick', { x: E.x, y: E.y });
        ruf('f1', t, HALT, 'gefuehl', { k: 'wow', ms: 1700 });
        ruf('ab', t, AB, 'beben', { s: 0.5 * u, ms: 700 });
        ruf('b2', t, AB + 0.4, 'blick', { x: dir > 0 ? W : 0, y: Y });
        // Aus dem Tunnel auf den Zuschauer zu
        if (t < DA + 0.1) {
          const an = ease(t / 0.4),
            q = clamp((t - 0.3) / (DA - 0.3)),
            s = 4.2 * u * 24 ** (q ** 1.45),
            bo = z => HO + z * 0.62,
            z0 = 5 * u,
            z1 = 100 * u;
          c.globalAlpha = an;
          c.fillStyle = '#15171f';
          poly(c, [
            [X - z0 * 0.62, bo(z0)],
            [X + z0 * 0.62, bo(z0)],
            [X + z1 * 0.75, bo(z1)],
            [X - z1 * 0.75, bo(z1)]
          ]);
          c.fill();
          for (let i = 0; i < 17; i++) {
            const z = z0 * 20 ** (i / 16),
              h = z * 0.07;
            c.fillStyle = '#5a3a22';
            c.fillRect(X - z * 0.56, bo(z), z * 1.12, h);
            c.fillStyle = '#0005';
            c.fillRect(X - z * 0.56, bo(z) + h * 0.7, z * 1.12, h * 0.3);
          }
          for (const k of [-1, 1]) {
            c.fillStyle = lin(c, 0, bo(z0), 0, H, [
              [0, '#8d99a6'],
              [1, '#f2f6fa']
            ]);
            poly(c, [
              [X + k * z0 * 0.34, bo(z0)],
              [X + k * z0 * 0.4, bo(z0)],
              [X + k * z1 * 0.4, bo(z1)],
              [X + k * z1 * 0.34, bo(z1)]
            ]);
            c.fill();
          }
          c.globalAlpha = 1;
          put(c, portal, X, HO - 2.2 * u, 15 * u, 0, an, an, an);
          const sh = R(-0.012, 0.012) * s * q,
            y = bo(s) - s * 0.6,
            ly = y + s * 1.217 * (300 / 730 - 0.5);
          if (t > 0.3) {
            put(c, front, X + sh, y + sh * 0.6, s, (sh / s) * 0.5, 1, 1, clamp((t - 0.3) * 6));
            if (s < 26 * u)
              puste(46, dt, () =>
                PF.neu({
                  x: X + R(-0.2, 0.2) * s,
                  y: y - s * 0.6,
                  vx: R(-0.5, 0.5) * s,
                  vy: -R(0.4, 0.9) * s,
                  l: R(0.4, 0.8),
                  s: s * 0.16,
                  c: '#e8edf4'
                })
              );
            add(c, () => {
              const k = Math.min(s * 0.6, 8 * u);
              glow(c, X + sh, ly, k * 2.6, '#ffd98a', 0.75);
              glow(c, X + sh, ly, k, '#ffffff', 0.9);
              stern(c, X + sh, ly, k * 2.2, 0.75);
              for (const z of [-1, 1]) glow(c, X + sh + z * s * 0.347, y + s * 1.217 * (525 / 730 - 0.5), s * 0.1, '#ffd98a', 0.8);
              c.globalAlpha = 0.16;
              c.fillStyle = '#fff0b0';
              poly(c, [
                [X, ly],
                [X - 60 * u, H + 10 * u],
                [X + 60 * u, H + 10 * u]
              ]);
              c.fill();
              c.globalAlpha = 1;
            });
          }
        }
        // Seitenansicht: einfahren, auskippen, abdampfen
        if (t > DA - 0.05) {
          const x = pos(t),
            v = (x - last) / Math.max(0.004, dt);
          last = x;
          ph += (dir * v * dt) / (2 * u);
          const on = clamp((t - DA + 0.05) * 20) * clamp((6.3 - t) * 3);
          c.save();
          c.globalAlpha = on;
          for (let s = 0; s < W; s += 2.6 * u) {
            c.fillStyle = '#5a3a22';
            c.fillRect(s, Y + 0.1 * u, 1.3 * u, 1.7 * u);
            c.fillStyle = '#0003';
            c.fillRect(s, Y + 1.4 * u, 1.3 * u, 0.4 * u);
          }
          for (const [y, col] of [
            [Y + 0.15 * u, '#e8edf2'],
            [Y + 1.35 * u, '#9aa6b2']
          ]) {
            c.fillStyle = col;
            c.fillRect(0, y, W, 0.36 * u);
          }
          c.restore();
          const kippt = i => -0.42 * Math.sin(clamp((t - HALT - 0.1 - i * 0.1) / 1.05) * Math.PI) * (t < AB ? 1 : 0);
          c.save();
          c.globalAlpha = on;
          c.translate(
            x,
            Y
              - 0.05 * u
              + (Math.abs(v) / (u * 400)) * Math.sin(t * 46) * 0.5 * u
              + (t > HALT && t < HALT + 0.3 ? Math.sin((t - HALT) * 40) * 0.25 * u * (1 - (t - HALT) / 0.3) : 0)
          );
          c.scale(dir, 1);
          for (let i = 0; i < 3; i++) {
            const wx = -(20 + i * 13.4) * u,
              k = kippt(i);
            c.fillStyle = '#241a1c';
            c.fillRect(wx + 4.6 * u, -2.3 * u, 4.2 * u, 0.7 * u);
            c.save();
            c.translate(wx - 4.9 * u, -2 * u);
            c.rotate(k);
            c.translate(4.9 * u, 2 * u);
            if (t < HALT + 0.55 + i * 0.1)
              for (const z of load[i]) chip(c, z.x, -7 * u + z.y, 1.45 * u, z.c, z.r, 0.75, clamp((HALT + 0.55 + i * 0.1 - t) * 4));
            c.fillStyle = lin(c, 0, -7 * u, 0, -1.6 * u, [
              [0, '#fff0b0'],
              [0.4, '#e9b53f'],
              [1, '#8a560a']
            ]);
            poly(c, [
              [-5.9 * u, -7.2 * u],
              [5.9 * u, -7.2 * u],
              [5 * u, -1.6 * u],
              [-5 * u, -1.6 * u]
            ]);
            c.fill();
            c.fillStyle = lin(c, 0, -6.6 * u, 0, -2 * u, [
              [0, '#2f8f5a'],
              [0.5, '#1d6b41'],
              [1, '#0e3d25']
            ]);
            poly(c, [
              [-5.2 * u, -6.6 * u],
              [5.2 * u, -6.6 * u],
              [4.5 * u, -2.2 * u],
              [-4.5 * u, -2.2 * u]
            ]);
            c.fill();
            c.save();
            c.translate(0, -4.4 * u);
            c.scale(dir * 0.18 * u, 0.18 * u);
            c.fillStyle = '#ffd86a';
            c.fill(SUIT[i]);
            c.restore();
            c.restore();
            rad2(c, wx - 3 * u, -0.9 * u, 1.35 * u, ph * 1.4);
            rad2(c, wx + 3 * u, -0.9 * u, 1.35 * u, ph * 1.4);
          }
          c.fillStyle = '#8f1622';
          c.fillRect(-12.5 * u, -3.6 * u, 23 * u, 1.5 * u);
          c.fillStyle = '#ffd86a';
          c.fillRect(-12.5 * u, -3.7 * u, 23 * u, 0.3 * u);
          c.fillStyle = lin(c, 0, -10 * u, 0, -3 * u, [
            [0, '#7d899a'],
            [0.35, '#2c323c'],
            [1, '#0f1217']
          ]);
          c.beginPath();
          c.roundRect(-4.5 * u, -9.2 * u, 14 * u, 5.7 * u, 2.4 * u);
          c.fill();
          for (const q of [-1.6, 2.2, 6]) {
            c.fillStyle = '#ffd86a';
            c.fillRect(q * u, -9.2 * u, 0.5 * u, 5.7 * u);
          }
          for (const [r, k] of [
            [2.3, '#e9b53f'],
            [1.75, '#3a2a10']
          ]) {
            c.fillStyle = k;
            c.beginPath();
            c.arc(9.3 * u, -6.4 * u, r * u, 0, TAU);
            c.fill();
          }
          c.fillStyle = '#fff6cf';
          c.beginPath();
          c.arc(9.5 * u, -6.4 * u, 1.15 * u, 0, TAU);
          c.fill();
          c.fillStyle = '#22272f';
          poly(c, [
            [5.6 * u, -9 * u],
            [5 * u, -13 * u],
            [4.2 * u, -14.2 * u],
            [8.8 * u, -14.2 * u],
            [8 * u, -13 * u],
            [7.4 * u, -9 * u]
          ]);
          c.fill();
          c.fillStyle = '#ffd86a';
          c.fillRect(4.1 * u, -14.4 * u, 4.8 * u, 0.6 * u);
          c.beginPath();
          c.arc(1.2 * u, -9.2 * u, 1.6 * u, Math.PI, 0);
          c.fill();
          c.fillStyle = '#b01e2c';
          c.fillRect(-12.4 * u, -13 * u, 8.2 * u, 9.5 * u);
          c.fillStyle = '#7d1420';
          c.fillRect(-13.2 * u, -14 * u, 9.8 * u, 1.3 * u);
          c.fillStyle = '#ffd86a';
          c.fillRect(-13.2 * u, -12.8 * u, 9.8 * u, 0.28 * u);
          c.fillStyle = '#ffe9a8';
          c.beginPath();
          c.roundRect(-10.8 * u, -11.6 * u, 5 * u, 4 * u, 0.6 * u);
          c.fill();
          if (t > HALT - 0.1) {
            const w = Math.sin(t * 13) * 0.35;
            c.save();
            c.translate(-6.6 * u, -8.6 * u);
            c.rotate(0.7 + w);
            c.strokeStyle = '#1d3f7a';
            c.lineWidth = 0.9 * u;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(0, 0);
            c.lineTo(0, -2.6 * u);
            c.stroke();
            c.fillStyle = '#e9b98e';
            c.beginPath();
            c.arc(0, -3.2 * u, 0.7 * u, 0, TAU);
            c.fill();
            c.restore();
          }
          c.fillStyle = '#e9b98e';
          c.beginPath();
          c.arc(-8.2 * u, -9.2 * u, 1.4 * u, 0, TAU);
          c.fill();
          c.fillStyle = '#1d3f7a';
          c.fillRect(-9.9 * u, -11 * u, 3.5 * u, 1.1 * u);
          c.fillRect(-7.2 * u, -10.2 * u, 1.8 * u, 0.35 * u);
          c.fillStyle = '#1a0a06';
          c.beginPath();
          c.arc(-7.5 * u, -9.3 * u, 0.2 * u, 0, TAU);
          c.fill();
          c.fillStyle = '#b01e2c';
          c.fillRect(-10.8 * u, -8.1 * u, 5 * u, 0.7 * u);
          c.fillStyle = '#c22a35';
          poly(c, [
            [10.4 * u, -3.4 * u],
            [14.4 * u, -0.1 * u],
            [9.4 * u, -0.1 * u]
          ]);
          c.fill();
          c.strokeStyle = '#ffd86a';
          c.lineWidth = 0.25 * u;
          for (const q of [0.3, 0.55, 0.8]) {
            c.beginPath();
            c.moveTo(10.2 * u, -3 * u);
            c.lineTo((9.6 + q * 4.4) * u, -0.2 * u);
            c.stroke();
          }
          for (const q of [-9.4, -3.7, 2]) rad2(c, q * u, -1.95 * u, 2.35 * u, ph * 0.8, 10);
          rad2(c, 7 * u, -1 * u, 1.35 * u, ph * 1.4);
          const kx = Math.cos(ph * 0.8) * 1.3 * u,
            ky = Math.sin(ph * 0.8) * 1.3 * u;
          c.strokeStyle = '#dfe6ee';
          c.lineWidth = 0.55 * u;
          c.lineCap = 'round';
          c.beginPath();
          c.moveTo(-9.4 * u + kx, -1.95 * u + ky);
          c.lineTo(2 * u + kx, -1.95 * u + ky);
          c.stroke();
          c.restore();
          const laeuft = Math.abs(v) > 4 * u;
          if (t < 5.9)
            puste(laeuft ? 48 : 16, dt, () =>
              PF.neu({
                x: x + dir * 6.5 * u + R(-0.5, 0.5) * u,
                y: Y - 14.5 * u,
                vx: -dir * R(1, 5) * u,
                vy: -R(6, 11) * u,
                d: 0.9,
                l: R(0.9, 1.5),
                s: R(1.6, 2.6) * u,
                c: '#ffffff'
              })
            );
          if (t > DA + 0.2 && t < HALT)
            puste(190, dt, () => SP.neu({ x: x - dir * R(-4, 50) * u, y: Y, vx: dir * R(6, 34) * u, vy: -R(3, 18) * u, g: 50 * u, l: R(0.25, 0.6) }));
          if ((t > HALT - 0.05 && t < HALT + 0.45) || (t > AB && t < AB + 0.4))
            puste(110, dt, () =>
              PF.neu({ x: x + dir * R(-10, 9) * u, y: Y - 1 * u, vx: R(-18, 18) * u, vy: -R(0, 3) * u, d: 1, l: 0.9, s: R(1.8, 3) * u, c: '#ffffff' })
            );
          add(c, () => {
            glow(c, x + dir * 9.5 * u, Y - 6.4 * u, 6 * u, '#fff0b0', on);
            c.globalAlpha = 0.17 * on;
            c.fillStyle = lin(c, x + dir * 10 * u, 0, x + dir * 46 * u, 0, [
              [0, '#fff0b0'],
              [1, '#fff0b000']
            ]);
            poly(c, [
              [x + dir * 10 * u, Y - 7 * u],
              [x + dir * 46 * u, Y - 16 * u],
              [x + dir * 46 * u, Y + 3 * u],
              [x + dir * 10 * u, Y - 5.6 * u]
            ]);
            c.fill();
            c.globalAlpha = 1;
            glow(c, E.x, E.y, 20 * u, '#ffd98a', 0.8 * fenster(t, HALT + 0.5, 5.8, 0.4, 0.8));
            strahlen(c, E.x, E.y, 16, 38 * u, 0.07, '#ffd24d', 0.55 * fenster(t, HALT + 0.7, 5.6, 0.4, 0.8), t * 0.8);
            const k = t - HALT - 0.75;
            if (k > 0) glow(c, E.x, E.y, 28 * u, '#fff0b0', clamp(1 - k / 0.4));
          });
          welle(c, E.x, E.y, (t - HALT - 0.75) / 0.6, 34 * u, 2 * u, '#ffe08a');
          for (const k of fall) {
            const q = (t - k.at) / 0.62;
            if (q < 0 || q > 2.6) continue;
            const p = Math.min(1, q),
              fx = stop - dir * (25 + k.w * 13.4) * u;
            chip3(
              c,
              fx + (E.x + k.x * 0.8 - fx) * p,
              Y - 8 * u + (E.y + 1 * u - Y + 8 * u) * p * p - Math.sin(p * Math.PI) * 9 * u,
              1.6 * u,
              k.c,
              k.r + p * 7,
              clamp((2.6 - q) * 2)
            );
          }
        }
        PF.step(dt, (p, q) => {
          c.globalAlpha = 0.55 * (1 - q) * clamp(q * 8);
          c.drawImage(
            pic('dampf', 64, 64, k => {
              k.fillStyle = rad(k, 26, 22, 2, 32, [
                [0, '#ffffff'],
                [0.7, '#f0f4f8'],
                [1, '#e3e8ee00']
              ]);
              k.beginPath();
              k.arc(32, 32, 32, 0, TAU);
              k.fill();
            }),
            p.x - p.s * (1 + q * 1.9),
            p.y - p.s * (1 + q * 1.9),
            2 * p.s * (1 + q * 1.9),
            2 * p.s * (1 + q * 1.9)
          );
          c.globalAlpha = 1;
        });
        add(c, () => SP.step(dt, (p, q) => glow(c, p.x, p.y, 0.95 * u, '#ffc04a', 1 - q)));
        // Dampfwand beim Vorbeirauschen
        const d = t < DA ? clamp((t - DA + 0.22) / 0.2) : 1 - ease((t - DA - 0.06) / 0.65);
        if (d > 0) {
          if (t < DA + 0.2) dunkel(c, E, '196,204,218', 0.85 * d * (t < DA ? 1 : 1 - (t - DA) / 0.2));
          for (const k of WAND)
            rauch(
              c,
              k.x + (t - DA) * 14 * u * (k.x < W / 2 ? -1 : 1),
              k.y - (t - DA) * 9 * u,
              k.r * (1 + (t - DA) * 0.5),
              '#dfe5ee',
              k.a * d,
              k.p + t * 0.4
            );
        }
      };
    }
  };

  /* ---------- Ufo: das Mutterschiff schwebt über den Tisch, alles hebt ab, dann beamt es den Pot zum Gewinner ---------- */
  FX.fx_ufo = {
    ms: 6800,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        ruf = rufer(E),
        side = E.x > W / 2 ? 1 : -1,
        SY = 5.5 * u,
        TY = E.py + 12 * u,
        AN = 1.25,
        STR = 1.65,
        AUS = 3.7,
        GEW = 4.05,
        WARP = 5.7,
        KL = many(3, i => ({ at: 0.12 + i * 0.16, y: (9 + i * 7) * u, d: i % 2 ? -1 : 1, v: R(0.75, 0.9) })),
        DING = many(20, i => ({ x: R(-13, 13) * u, at: STR + 0.1 + i * 0.07, c: any(CH), k: i % 5, p: R(0, 6), h: R(9, 24) * u })),
        FUNK = many(40, () => ({ x: R(-1, 1), p: R(0, 1), v: R(0.5, 1.1), s: R(0.25, 0.6) * u })),
        ST = many(50, () => [R(0, W), R(0, H * 0.7), R(0.1, 0.25) * u, R(0, 6)]);
      const schiff = pic('mutterschiff', 900, 330, c => {
        // Kuppel, Rumpf mit Ringen, Unterseite
        c.fillStyle = rad(c, 400, 60, 10, 220, [
          [0, '#f0feff'],
          [0.35, '#8fdcf2'],
          [0.8, '#2f7f9c'],
          [1, '#174a60']
        ]);
        c.beginPath();
        c.ellipse(450, 130, 170, 120, 0, Math.PI, 0);
        c.fill();
        c.strokeStyle = '#ffffff90';
        c.lineWidth = 7;
        c.beginPath();
        c.ellipse(450, 130, 142, 96, 0, Math.PI * 1.12, Math.PI * 1.42);
        c.stroke();
        c.strokeStyle = '#1c5066';
        c.lineWidth = 4;
        for (const a of [-0.55, 0, 0.55]) {
          c.beginPath();
          c.ellipse(450, 130, Math.abs(Math.sin(a)) * 170 + 2, 120, 0, a < 0 ? Math.PI : -Math.PI / 2, a < 0 ? Math.PI * 1.5 : 0);
          c.stroke();
        }
        c.fillStyle = lin(c, 0, 90, 0, 250, [
          [0, '#f4f8fc'],
          [0.25, '#aab8c8'],
          [0.55, '#5e6d80'],
          [1, '#222c3a']
        ]);
        c.beginPath();
        c.ellipse(450, 170, 440, 82, 0, 0, TAU);
        c.fill();
        c.strokeStyle = '#ffffff80';
        c.lineWidth = 4;
        c.beginPath();
        c.ellipse(450, 166, 430, 72, 0, Math.PI * 1.05, Math.PI * 1.95);
        c.stroke();
        c.strokeStyle = '#1a2330';
        c.lineWidth = 3;
        for (const k of [0.82, 0.62]) {
          c.beginPath();
          c.ellipse(450, 160, 440 * k, 82 * k, 0, 0, TAU);
          c.stroke();
        }
        for (let i = 0; i < 26; i++) {
          const a = (i / 26) * TAU;
          c.beginPath();
          c.moveTo(450 + Math.cos(a) * 272, 160 + Math.sin(a) * 51);
          c.lineTo(450 + Math.cos(a) * 361, 160 + Math.sin(a) * 67);
          c.stroke();
        }
        c.fillStyle = lin(c, 0, 200, 0, 300, [
          [0, '#2a3546'],
          [1, '#0c121c']
        ]);
        c.beginPath();
        c.ellipse(450, 218, 250, 62, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#0a2a24';
        c.beginPath();
        c.ellipse(450, 240, 150, 34, 0, 0, TAU);
        c.fill();
        c.strokeStyle = '#5dffc0';
        c.lineWidth = 5;
        c.stroke();
      });
      const kuh = pic('kuh', 160, 120, c => {
        c.fillStyle = '#f6f3ee';
        for (const [x, a] of [
          [46, -0.3],
          [62, 0.15],
          [98, -0.1],
          [114, 0.3]
        ]) {
          c.save();
          c.translate(x, 78);
          c.rotate(a);
          c.fillRect(-5, 0, 10, 28);
          c.fillStyle = '#3a2c28';
          c.fillRect(-5, 24, 10, 7);
          c.restore();
          c.fillStyle = '#f6f3ee';
        }
        c.beginPath();
        c.ellipse(80, 62, 46, 26, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#2a2324';
        for (const [x, y, a, b] of [
          [66, 52, 15, 11],
          [100, 66, 13, 10],
          [50, 72, 8, 7]
        ]) {
          c.beginPath();
          c.ellipse(x, y, a, b, 0.4, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#ff9db0';
        c.beginPath();
        c.ellipse(94, 88, 11, 7, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#f6f3ee';
        c.beginPath();
        c.ellipse(130, 42, 19, 16, 0.2, 0, TAU);
        c.fill();
        c.fillStyle = '#2a2324';
        c.beginPath();
        c.ellipse(112, 34, 11, 5, -0.5, 0, TAU);
        c.fill();
        c.fillStyle = '#ffb3c0';
        c.beginPath();
        c.ellipse(143, 49, 10, 8, 0.2, 0, TAU);
        c.fill();
        c.fillStyle = '#7a3a44';
        c.beginPath();
        c.arc(140, 48, 2, 0, TAU);
        c.arc(147, 50, 2, 0, TAU);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(128, 36, 6, 0, TAU);
        c.arc(138, 36, 6, 0, TAU);
        c.fill();
        c.fillStyle = '#111';
        c.beginPath();
        c.arc(129, 35, 3, 0, TAU);
        c.arc(139, 35, 3, 0, TAU);
        c.fill();
        c.strokeStyle = '#e8d9b8';
        c.lineWidth = 5;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(122, 27);
        c.quadraticCurveTo(118, 18, 122, 13);
        c.moveTo(138, 26);
        c.quadraticCurveTo(144, 18, 141, 12);
        c.stroke();
        c.strokeStyle = '#f6f3ee';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(36, 56);
        c.quadraticCurveTo(16, 56, 14, 78);
        c.stroke();
      });
      const klein = (c, x, y, s, t, typ) => {
        c.save();
        c.translate(x, y);
        c.scale(s, s);
        c.fillStyle = '#8fdcf2aa';
        c.beginPath();
        c.ellipse(0, -1, 3.7, 4.5, 0, Math.PI, 0);
        c.fill();
        if (typ) {
          c.fillStyle = '#7ddc5a';
          c.beginPath();
          c.ellipse(0, -2.5, 1.9, 2.2, 0, 0, TAU);
          c.fill();
          c.fillStyle = '#111b10';
          c.beginPath();
          c.roundRect(-1.9, -3.2, 1.8, 1.1, 0.3);
          c.roundRect(0.1, -3.2, 1.8, 1.1, 0.3);
          c.fill();
          c.fillRect(-0.4, -3.1, 0.8, 0.3);
          c.strokeStyle = '#10240c';
          c.lineWidth = 0.2;
          c.beginPath();
          c.arc(0, -1.7, 0.7, 0.2, Math.PI - 0.2);
          c.stroke();
          c.strokeStyle = '#7ddc5a';
          c.lineWidth = 0.6;
          c.lineCap = 'round';
          const w = Math.sin(t * 14) * 0.5;
          c.beginPath();
          c.moveTo(1.5, -1);
          c.quadraticCurveTo(3.8, -2, 4 + w, -5);
          c.stroke();
          for (const a of [-0.4, 0, 0.4]) {
            c.lineWidth = 0.35;
            c.beginPath();
            c.moveTo(4 + w, -5);
            c.lineTo(4 + w + Math.sin(a) * 1.3, -6.2);
            c.stroke();
          }
          if (E.watt) c.drawImage(BY.hut(), -2.9, -7.7, 5.8, 4.45);
        }
        c.fillStyle = lin(c, 0, -2, 0, 2.5, [
          [0, '#f2f6fa'],
          [0.45, '#a9b6c4'],
          [1, '#465262']
        ]);
        c.beginPath();
        c.ellipse(0, 0, 8.2, 2.1, 0, 0, TAU);
        c.fill();
        for (let i = 0; i < 7; i++) {
          const a = (i / 7 + t * 0.4) % 1;
          c.fillStyle = ['#ff5d5d', '#ffe14d', '#5dffb0'][i % 3];
          c.beginPath();
          c.arc((a - 0.5) * 14.5, Math.sqrt(Math.max(0, 1 - ((a - 0.5) * 1.9) ** 2)) * 1.3, 0.45, 0, TAU);
          c.fill();
        }
        c.restore();
      };
      const strahl = (c, x, y0, y1, b0, b1, a, k, t) => {
        if (a <= 0) return;
        c.globalAlpha = 0.62 * a;
        c.fillStyle = lin(c, 0, y0, 0, y1, [
          [0, k[0]],
          [0.6, k[1] + 'a0'],
          [1, k[1] + '20']
        ]);
        c.beginPath();
        c.moveTo(x - b0, y0);
        c.lineTo(x + b0, y0);
        c.lineTo(x + b1, y1);
        c.ellipse(x, y1, b1, b1 * 0.2, 0, 0, Math.PI);
        c.closePath();
        c.fill();
        c.globalAlpha = 1;
        for (let i = 0; i < 7; i++) {
          const q = (t * 0.9 + i / 7) % 1,
            y = mix(y1, y0, q);
          ring(c, x, y, mix(b1, b0, q), 0.4 * u, '#e0fff0', 0.7 * a * Math.sin(q * Math.PI), 0.2);
        }
      };
      return (c, t, dt) => {
        const an = fenster(t, 0, 6.4, 0.3, 0.6),
          da = back((t - AN + 0.35) / 0.75),
          hov = Math.sin(t * 2.6) * 0.6 * u,
          w = t > WARP ? (t - WARP) / 0.5 : 0,
          sx = X + Math.sin(t * 1.3) * 1.5 * u,
          sy = SY - 34 * u * (1 - da) + hov - (w > 0 ? 3 * u * Math.sin(Math.min(1, w * 2) * Math.PI) : 0);
        dunkel(c, E, '3,8,22', 0.66 * an);
        c.fillStyle = '#cfe0ff';
        for (const [x, y, r, p] of ST) {
          c.globalAlpha = an * (0.3 + 0.4 * Math.sin(t * 3 + p));
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        }
        c.globalAlpha = 1;
        ruf('b0', t, 0.1, 'blick', { x: X, y: 0 });
        ruf('f0', t, 0.3, 'gefuehl', { k: 'wow', ms: 1500 });
        ruf('a', t, AN, 'beben', { s: 0.5 * u, ms: 900 });
        ruf('s', t, STR + 0.1, 'schweben', { h: 6.5 * u, ms: (AUS - STR) * 1000 });
        ruf('f1', t, STR + 0.3, 'gefuehl', { k: '👽', ms: 1900 });
        ruf('l', t, AUS - 0.02, 'beben', { s: 1.3 * u, ms: 420 });
        ruf('b1', t, GEW, 'blick', { x: E.x, y: E.y });
        ruf('b2', t, WARP, 'blick', { x: X, y: 0 });
        ruf('wa', t, WARP + 0.05, 'beben', { s: 0.9 * u, ms: 400 });
        // Späher flitzen voraus
        for (const k of KL) {
          const q = (t - k.at) * k.v;
          if (q < 0 || q > 1.05) continue;
          const x = X + k.d * mix(-62, 62, q) * u,
            y = k.y + Math.sin(q * 9) * 3 * u;
          add(c, () => {
            c.strokeStyle = lin(c, x, 0, x - k.d * 30 * u, 0, [
              [0, '#7dffcf90'],
              [1, '#7dffcf00']
            ]);
            c.lineWidth = 1.6 * u;
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x - k.d * 30 * u, y);
            c.stroke();
          });
          klein(c, x, y, 0.62 * u, t, 0);
        }
        // Kornkreis auf dem Tisch
        const gl = fenster(t, STR, AUS + 0.5, 0.5, 0.5);
        if (gl > 0)
          add(c, () => {
            c.save();
            c.translate(X, TY);
            c.scale(1, 0.34);
            c.rotate(t * 0.5);
            c.strokeStyle = '#6dffb8';
            c.lineCap = 'round';
            for (const [r, b, d] of [
              [15, 0.6, 0],
              [11, 0.4, 6],
              [6, 0.8, 0]
            ]) {
              c.globalAlpha = 0.75 * gl;
              c.lineWidth = b * u;
              c.setLineDash(d ? [d * u * 0.5, d * u * 0.4] : []);
              c.beginPath();
              c.arc(0, 0, r * u, 0, TAU * ease((t - STR) / 0.7));
              c.stroke();
            }
            c.setLineDash([]);
            for (let i = 0; i < 6; i++) {
              const a = (i / 6) * TAU;
              c.globalAlpha = 0.75 * gl;
              c.lineWidth = 0.5 * u;
              c.beginPath();
              c.moveTo(Math.cos(a) * 6 * u, Math.sin(a) * 6 * u);
              c.lineTo(Math.cos(a) * 19 * u, Math.sin(a) * 19 * u);
              c.stroke();
              c.fillStyle = '#6dffb8';
              c.beginPath();
              c.arc(Math.cos(a) * 20.5 * u, Math.sin(a) * 20.5 * u, (i % 2 ? 1.7 : 1) * u, 0, TAU);
              c.fill();
            }
            c.restore();
            c.globalAlpha = 1;
          });
        const r1 = fenster(t, STR, AUS, 0.2, 0.1),
          r2 = fenster(t, GEW, WARP - 0.25, 0.2, 0.25);
        add(c, () => {
          strahl(c, sx, sy + 6.2 * u, TY + 2 * u, 7 * u, 24 * u, r1, ['#d0fff0', '#3dffb0'], t);
          if (r1 > 0)
            for (const f of FUNK) {
              const q = (t * f.v + f.p) % 1;
              glow(c, X + f.x * mix(22, 6, q) * u, mix(TY + 2 * u, sy + 7 * u, q), f.s * 2, '#b8ffe0', r1 * Math.sin(q * Math.PI));
            }
        });
        // Chips, Karten und eine Kuh schweben hoch und fallen wieder
        for (const d of DING) {
          const q = clamp((t - d.at) / 0.9),
            f = t > AUS ? rein((t - AUS) / 0.34) : 0;
          if (t < d.at) continue;
          const y = mix(TY - ease(q) * d.h + Math.sin(t * 3 + d.p) * 0.8 * u, TY + 1 * u, f),
            x = X + d.x * mix(1, 0.7, q),
            a = clamp((AUS + 0.75 - t) * 3);
          if (d.k === 0)
            put(
              c,
              karte(['A', 'K', 'Q', 'J', '10'][Math.floor(d.p) % 5], Math.floor(d.p * 3) % 4),
              x,
              y,
              3.4 * u,
              t * 1.5 + d.p,
              1,
              0.35 + 0.65 * Math.abs(Math.cos(t * 2 + d.p)),
              a
            );
          else chip3(c, x, y, 1.6 * u, d.c, t * 4 + d.p, a);
        }
        const kq = (t - STR - 0.25) / 1.5;
        if (kq > 0 && t < AUS + 0.5) {
          const f = t > AUS ? rein((t - AUS) / 0.36) : 0;
          put(
            c,
            kuh,
            X + Math.sin(t * 1.2) * 4 * u,
            mix(TY - ease(kq) * 13 * u, TY - 1 * u, f),
            10 * u,
            Math.sin(t * 1.7) * 0.5 * (1 - f),
            1,
            1,
            clamp(kq * 5) * clamp((AUS + 0.5 - t) * 6)
          );
        }
        // Mutterschiff
        if (w < 1) {
          c.save();
          c.translate(sx, sy);
          if (w > 0) c.scale(1 + w * w * 2.5, Math.max(0.02, 1 - ease(w)));
          else c.rotate(Math.sin(t * 1.3) * 0.025);
          const B = 48 * u;
          add(c, () => glow(c, 0, 1 * u, 30 * u, '#3dffb0', 0.35 + 0.3 * (r1 + r2)));
          c.drawImage(schiff, -B / 2, -B * 0.19, B, (B * 330) / 900);
          for (let i = 0; i < 18; i++) {
            const a = (i / 18) * TAU + t * 1.5,
              x = Math.cos(a) * 22 * u,
              y = Math.sin(a) * 3.9 * u - 0.1 * u;
            if (Math.sin(a) < -0.15) continue;
            const k = ['#ff4d5d', '#ffe14d', '#4dffb0', '#5dc8ff'][i % 4];
            c.fillStyle = k;
            c.beginPath();
            c.arc(x, y, 0.55 * u, 0, TAU);
            c.fill();
            add(c, () => glow(c, x, y, 2 * u, k, 0.85));
          }
          add(c, () => glow(c, 0, 4 * u, 9 * u, r2 > 0 ? '#ffd86a' : '#7dffd0', 0.5 + 0.5 * Math.max(r1, r2)));
          c.restore();
        }
        // Beamen zum Gewinner
        if (r2 > 0)
          add(c, () => {
            const a = E.y + 4 * u;
            c.globalAlpha = 0.6 * r2;
            c.fillStyle = lin(c, sx, sy, E.x, a, [
              [0, '#fff6d0'],
              [1, '#ffc24d30']
            ]);
            poly(c, [
              [sx - 6 * u, sy + 5 * u],
              [sx + 6 * u, sy + 5 * u],
              [E.x + 13 * u, a],
              [E.x - 13 * u, a]
            ]);
            c.fill();
            c.globalAlpha = 1;
            for (let i = 0; i < 6; i++) {
              const q = (t * 1.2 + i / 6) % 1;
              ring(c, mix(sx, E.x, q), mix(sy + 5 * u, a, q), mix(6, 13, q) * u, 0.4 * u, '#fff0c0', r2 * Math.sin(q * Math.PI), 0.22);
            }
          });
        for (let i = 0; i < 26; i++) {
          const q = (t - GEW - 0.1 - i * 0.045) / 0.55;
          if (q < 0 || q > 1.3) continue;
          const k = Math.min(1, q);
          chip3(
            c,
            mix(sx, E.x, k) + Math.sin(i * 9) * mix(3, 7, k) * u,
            mix(sy + 5 * u, E.y, k * k) + Math.cos(i * 5) * u,
            1.6 * u,
            CH[i % 5],
            t * 9 + i,
            clamp((1.3 - q) * 4)
          );
        }
        // Der Pilot winkt im Beiboot
        const pq = fenster(t, GEW + 0.35, WARP - 0.05, 0.001, 0.001) ? back((t - GEW - 0.35) / 0.5) * (1 - rein((t - WARP + 0.4) / 0.35)) : 0;
        if (pq > 0) klein(c, X + side * -1 * mix(70, 33, pq) * u, 21 * u + Math.sin(t * 5) * 0.8 * u, 1.35 * u, t, 1);
        if (w > 0.25)
          add(c, () => {
            const q = (w - 0.25) / 1.4;
            if (q < 1) {
              stern(c, X, SY, 26 * u * (1 - q), 1 - q);
              c.globalAlpha = 1 - q;
              c.fillStyle = '#d8fff0';
              c.fillRect(X - 70 * u * ease(q * 2), SY - 0.35 * u * (1 - q), 140 * u * ease(q * 2), 0.7 * u * (1 - q));
              c.globalAlpha = 1;
            }
          });
        welle(c, X, SY, (w - 0.5) / 1.3, 70 * u, 2.5 * u, '#a8ffe0', 0.4);
        schein(c, E, fenster(t, GEW + 0.3, 6.7, 0.3, 0.5));
      };
    }
  };

  /* ---------- Schwarzes Loch: der Tisch samt Mitspielern wird eingesaugt, Stille, Urknall, Planeten kreisen um den Gewinner ---------- */
  FX.fx_hole = {
    ms: 8000,
    hoch: 0,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 4 * u,
        ruf = rufer(E),
        WEG = 2.95,
        KNALL = 3.45,
        RM = Math.hypot(W, H) * 0.62,
        ST = many(150, () => ({
          a: R(0, TAU),
          r: R(0.05, 1) * RM,
          s: R(0.1, 0.34) * u,
          p: R(0, 6),
          c: any(['#ffffff', '#cfdcff', '#ffe6c8', '#d8c8ff'])
        })),
        STAUB = many(170, () => ({
          a: R(0, TAU),
          r: R(16, 60) * u,
          at: R(0.3, 1.9),
          c: any(['#ffb27a', '#ffffff', '#ff8a4a', '#b89aff', '#8fc0ff']),
          s: R(0.2, 0.6) * u
        })),
        CHIPS = many(22, i => ({ a: R(0, TAU), r: R(16, 40) * u, at: R(0.5, 1.7), c: CH[i % 5] })),
        NEB = many(15, i => ({
          a: i * 2.399,
          r: R(10, 58) * u,
          s: R(12, 22) * u,
          c: any(['#7a3dff', '#ff3d9a', '#2f8fff', '#ff8a3d', '#22d0c0']),
          w: R(-0.4, 0.4),
          p: R(0, 6)
        })),
        EXPL = many(150, () => ({
          a: R(0, TAU),
          v: R(20, 95) * u,
          s: R(0.4, 1.3) * u,
          c: any(['#fff6c8', '#ffd24d', '#c9a2ff', '#8fd8ff', '#ff9ac8'])
        })),
        GAL = many(3, i => ({
          x: [0.14, 0.86, 0.72][i] * W,
          y: [0.24, 0.3, 0.78][i] * H,
          r: [11, 9, 7][i] * u,
          w: R(0, 6),
          k: ['#b89aff', '#8fd0ff', '#ffb0d8'][i]
        })),
        PL = [
          { r: 17, s: 2.9, v: 1.5, p: 0, c: ['#ffd9a0', '#c9762a', '#6a3210'], ring: 1 },
          { r: 12.5, s: 1.9, v: 2.2, p: 2, c: ['#a8e0ff', '#2f78d0', '#0c2a66'] },
          { r: 21, s: 2.2, v: 1.15, p: 4, c: ['#ffb0a0', '#c23a2a', '#5a0f0c'] },
          { r: 15, s: 1.3, v: 1.9, p: 5.2, c: ['#d8ffd0', '#3aa86a', '#0f4a2c'] }
        ];
      const galaxie = k =>
        pic('gal' + k, 200, 200, c => {
          c.translate(100, 100);
          add(c, () => {
            for (let i = 0; i < 900; i++) {
              const q = Math.random(),
                a = q * 7 + (i % 2) * Math.PI + R(-0.45, 0.45) * (1 - q * 0.4),
                r = q * 92;
              c.globalAlpha = (1 - q) * 0.8 + 0.12;
              c.fillStyle = q < 0.25 ? '#fff6e0' : k;
              c.fillRect(Math.cos(a) * r, Math.sin(a) * r, R(0.8, 2.4), R(0.8, 2.4));
            }
            c.globalAlpha = 1;
            glow(c, 0, 0, 40, '#fff6e0', 1);
          });
        });
      const planet = (c, x, y, s, k, a) => {
        if (a <= 0) return;
        if (E.watt) {
          const i = PL.indexOf(k) % 4;
          c.globalAlpha = a;
          if (i === 1) BY.brezn(c, x, y, s * 1.35, Math.sin(x * 0.02) * 0.4);
          else c.drawImage(...[[BY.deckel('#d9a02b')], 0, [BY.lebherz('', 1)], [BY.krug()]][i], x - s * 1.3, y - s * 1.3, s * 2.6, s * 2.6);
          c.globalAlpha = 1;
          return;
        }
        c.save();
        c.globalAlpha = a;
        if (k.ring) {
          c.strokeStyle = '#ffe0b0';
          c.lineWidth = 0.5 * s;
          c.beginPath();
          c.ellipse(x, y, s * 1.9, s * 0.55, -0.35, Math.PI, TAU);
          c.stroke();
        }
        c.fillStyle = rad(c, x - s * 0.4, y - s * 0.4, 0, s * 1.5, [
          [0, k.c[0]],
          [0.45, k.c[1]],
          [1, k.c[2]]
        ]);
        c.beginPath();
        c.arc(x, y, s, 0, TAU);
        c.fill();
        if (k.ring) {
          c.beginPath();
          c.ellipse(x, y, s * 1.9, s * 0.55, -0.35, 0, Math.PI);
          c.stroke();
        }
        c.restore();
      };
      return (c, t, dt) => {
        const all = fenster(t, 0.1, 7.5, 0.9, 0.7),
          nach = t > KNALL,
          q0 = t - KNALL,
          saug = clamp((t - 1) / (WEG - 1)),
          stark = saug ** 2;
        ruf('b', t, 0.3, 'blick', { x: X, y: Y });
        ruf('f', t, 0.7, 'gefuehl', { k: '😱', ms: 1900 });
        for (let i = 0; i < 9; i++) ruf('r' + i, t, 0.8 + i * 0.22, 'beben', { s: (0.15 + i * 0.09) * u, ms: 230 });
        ruf('s', t, 1.25, 'sog', { x: X, y: Y, ms: 1550, alles: 1 });
        ruf('k', t, KNALL, 'beben', { s: 2.2 * u, ms: 900 });
        ruf('z', t, KNALL + 0.12, 'zurueck', { x: X, y: Y, ms: 950, alles: 1 });
        ruf('w', t, KNALL + 1, 'gefuehl', { k: 'wow', ms: 2400 });
        // Weltraum verdeckt Raum und Tisch
        c.globalAlpha = all;
        c.fillStyle = nach
          ? rad(c, X, Y, 0, RM, [
              [0, '#1c0f3e'],
              [0.6, '#0a0620'],
              [1, '#04020e']
            ])
          : '#03020a';
        c.fillRect(0, 0, W, H);
        c.globalAlpha = 1;
        const stw = nach ? 1 : 1 - stark * 0.9;
        if (!(t > WEG && !nach))
          for (const s of ST) {
            const a = s.a + (nach ? q0 * 0.02 : stark * 3 * (1 - s.r / RM)),
              r = nach ? s.r * back(q0 / 0.8) : s.r * (1 - stark * 0.35);
            c.globalAlpha = all * stw * (0.45 + 0.45 * Math.sin(t * 3 + s.p));
            c.fillStyle = s.c;
            c.beginPath();
            c.arc(X + Math.cos(a) * r, Y + Math.sin(a) * r, s.s, 0, TAU);
            c.fill();
          }
        c.globalAlpha = 1;
        // Der echte Tisch wird in Ringen verdreht und verschluckt, nach dem Knall kommt er zurück
        const tisch = (k, dreh, al) => {
          if (!E.tisch || al <= 0) return;
          if (!dreh) {
            c.save();
            c.globalAlpha = al;
            c.translate(X, Y);
            c.scale(k, k);
            c.drawImage(E.tisch, -X, -Y, W, H);
            c.restore();
            return;
          }
          const N = 11,
            RR = 62 * u;
          for (let i = N - 1; i >= 0; i--) {
            const r1 = ((i + 1) / N) * RR,
              r0 = (i / N) * RR,
              w = dreh * (1 - i / N) ** 1.7;
            c.save();
            c.globalAlpha = al;
            c.translate(X, Y);
            c.scale(k, k);
            c.beginPath();
            c.arc(0, 0, r1 + 0.6, 0, TAU);
            c.arc(0, 0, Math.max(0, r0 - 0.6), 0, TAU, true);
            c.clip();
            c.rotate(w);
            c.drawImage(E.tisch, -X, -Y, W, H);
            c.restore();
          }
        };
        if (t < WEG) tisch(1 - rein(clamp((t - 1.5) / 1.4)), 7.5 * clamp((t - 0.7) / 2.2) ** 2.2, all);
        else if (nach) tisch(back((q0 - 0.15) / 0.8), 0, all * clamp((q0 - 0.15) * 4));
        // Akkretionsscheibe, Lichtring, Schwärze
        const g = ease((t - 0.15) / 1) * (1 + 0.35 * stark) * (t > WEG - 0.16 ? clamp((WEG - t) / 0.16) : 1),
          rr = 7.6 * u * g;
        if (t < WEG && rr > 0.3) {
          add(c, () => {
            glow(c, X, Y, rr * 4.2, '#7a3dff', 0.55);
            glow(c, X, Y, rr * 2.6, '#ff7a2a', 0.6);
          });
          const scheibe = vorn =>
            add(c, () => {
              c.save();
              c.translate(X, Y);
              c.rotate(-0.24);
              c.scale(1, 0.3);
              for (let k = 0; k < 34; k++) {
                const r = rr * (1.28 + k * 0.066),
                  a = t * (8.5 - k * 0.17) + k * 0.8;
                c.strokeStyle = k < 7 ? '#fffbe8' : k < 15 ? '#ffc46a' : k < 25 ? '#ff7a2a' : '#b03dff';
                c.globalAlpha = 0.55 * (1 - k / 40);
                c.lineWidth = rr * 0.085;
                c.beginPath();
                c.arc(0, 0, r, vorn ? 0.02 : Math.PI + 0.02, vorn ? Math.PI - 0.02 : TAU - 0.02);
                c.stroke();
                c.globalAlpha *= 0.9;
                c.strokeStyle = '#ffffff';
                c.lineWidth = rr * 0.03;
                c.beginPath();
                const s = a % Math.PI;
                c.arc(0, 0, r, (vorn ? 0 : Math.PI) + s, (vorn ? 0 : Math.PI) + Math.min(Math.PI, s + 0.7));
                c.stroke();
              }
              c.restore();
              c.globalAlpha = 1;
            });
          scheibe(false);
          add(c, () => {
            for (const [k, w, a, col] of [
              [1.42, 0.3, 0.5, '#ff9a4a'],
              [1.22, 0.14, 0.9, '#ffe0a8'],
              [1.09, 0.06, 1, '#ffffff']
            ])
              ring(c, X, Y, rr * k, rr * w, col, a);
          });
          for (const p of STAUB) {
            const q = clamp((t - p.at) / 1.05);
            if (t < p.at || q >= 1) continue;
            const f = s => [p.a + s * s * 8, mix(p.r, rr * 0.9, s ** 2)],
              [a, r] = f(q),
              [b, r2] = f(Math.max(0, q - 0.06));
            c.globalAlpha = clamp(q * 6);
            c.strokeStyle = p.c;
            c.lineWidth = p.s;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(X + Math.cos(b) * r2, Y + Math.sin(b) * r2 * 0.72);
            c.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.72);
            c.stroke();
          }
          c.globalAlpha = 1;
          for (const p of CHIPS) {
            const q = clamp((t - p.at) / 1.1);
            if (t < p.at || q >= 1) continue;
            const a = p.a + q * q * 7,
              r = mix(p.r, rr * 0.8, q ** 2);
            chip3(c, X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.72, 1.7 * u * (1 - q * 0.75), p.c, a * 3);
          }
          c.fillStyle = '#000';
          c.beginPath();
          c.arc(X, Y, rr, 0, TAU);
          c.fill();
          scheibe(true);
        }
        // Stille: nur ein Lichtpunkt
        if (t >= WEG && !nach) {
          const q = (t - WEG) / (KNALL - WEG),
            p = 0.5 + 0.5 * Math.sin(q * 20);
          add(c, () => {
            glow(c, X, Y, (1.2 + q * 3) * u, '#ffffff', 1);
            stern(c, X, Y, (2 + 9 * q * p) * u, 0.9);
          });
        }
        // Urknall
        if (nach) {
          add(c, () => {
            for (const n of NEB) {
              const e = 1 - Math.exp(-q0 * 2.6),
                a = n.a + n.w * q0 * 0.4;
              rauch(
                c,
                X + Math.cos(a) * n.r * e,
                Y + Math.sin(a) * n.r * e * 0.62,
                n.s * (0.4 + e),
                n.c,
                all * clamp(q0 * 5) * (0.19 + 0.34 * clamp(1 - q0 / 1.1)) * clamp((7.2 - t) * 0.8),
                n.p + q0 * n.w
              );
            }
            for (const s of EXPL) {
              const e = 1 - Math.exp(-q0 * 2.2),
                a = clamp(1.7 - q0);
              if (a > 0) glow(c, X + Math.cos(s.a) * s.v * e, Y + Math.sin(s.a) * s.v * e * 0.75, s.s * 1.8, s.c, a);
            }
            glow(c, X, Y, 80 * u, '#ffffff', clamp(1.1 - q0 / 0.42));
            strahlen(c, X, Y, 28, 90 * u, 0.03, '#fff0ff', 0.8 * clamp(1 - q0 / 0.9), q0);
          });
          if (q0 < 0.22) dunkel(c, E, '255,250,255', 0.9 * (1 - q0 / 0.22));
          for (const [d, col, w] of [
            [0, '#ffffff', 4],
            [0.12, '#c9a2ff', 3],
            [0.26, '#8fd8ff', 2.2],
            [0.42, '#ffb0d8', 1.6]
          ])
            welle(c, X, Y, (q0 - d) / 1, 92 * u, w * u, col, 0.8);
          for (const k of GAL) put(c, galaxie(k.k), k.x, k.y, k.r * 2 * back((q0 - 0.3) / 0.8), k.w + t * 0.5, 1, 0.6, all * clamp((q0 - 0.3) * 3));
          const o = clamp((t - 4.3) / 0.8),
            ab = inout((t - 6.7) / 0.6);
          PL.forEach((k, i) => {
            const e = back((t - 4.25 - i * 0.14) / 0.7);
            if (e <= 0) return;
            const a = k.p + (t - 4) * k.v,
              r = k.r * u * e * (1 - ab),
              x = E.x + Math.cos(a) * r * 1.25,
              y = E.y - 1 * u + Math.sin(a) * r * 0.5;
            if (i === 0) for (const z of PL) ring(c, E.x, E.y - 1 * u, z.r * 1.25 * u * o * (1 - ab), 0.12 * u, '#b8c8ff', 0.35 * o * all, 0.4);
            if (ab < 1) planet(c, x, y, k.s * u * (0.85 + 0.25 * Math.sin(a)) * e * (1 - ab * 0.6), k, 1);
            if (Math.random() < 0.3 && ab === 0) add(c, () => glow(c, x, y, k.s * 2.4 * u, k.c[1], 0.35));
          });
          add(c, () => {
            glow(c, E.x, E.y, 20 * u, '#b89aff', 0.7 * o * all);
            const f = (t - 7.25) / 0.5;
            if (f > 0 && f < 1) {
              glow(c, E.x, E.y, 34 * u, '#fff0c0', 1 - f);
            }
          });
          welle(c, E.x, E.y, (t - 7.25) / 0.6, 34 * u, 2.4 * u, '#ffe9a8');
        }
      };
    }
  };

  /* Klingenschnitt */
  FX.fx_slash = {
    name: 'Klingenschnitt',
    ms: 5800,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 4 * u,
        A = -0.19,
        ca = Math.cos(A),
        sa = Math.sin(A),
        LAND = 0.44,
        ZIEH = 1.18,
        BR = 2.62,
        ZU = BR + 0.92,
        seite = E.x > W * 0.62 ? -1 : 1,
        FX = W / 2 + seite * W * 0.31,
        FY = Math.min(H - 1.5 * u, Y + 25 * u),
        MR = 15.5 * u;
      // Schnitte: Versatz vom Pot, Winkel, Zeitpunkt. Der letzte liegt genau auf der Linie, an der alles aufreißt
      const CUT = [
          [-14, -3, 0.62],
          [12, 5, -0.95],
          [-4, 7, 0.16],
          [20, -6, 1.18],
          [-24, 4, -0.42],
          [5, -8, 0.4],
          [-9, 2, -1.3],
          [0, 0, A]
        ].map(([x, y, a], i) => ({ x: X + x * u, y: Y + y * u, a, at: ZIEH + 0.07 + i * 0.082, d: i % 2 ? -1 : 1, w: i === 7 ? 1.9 : R(0.8, 1.25) })),
        LETZT = CUT[7].at;
      const wo = (o, q) => [X + ca * o * u - sa * q * u, Y + sa * o * u + ca * q * u]; // Punkt an der Schnittlinie: entlang o, quer q
      const PET = many(58, i => ({
          x: R(-0.2, 1.1) * W,
          y: R(-0.6, 1) * H,
          v: R(5, 12) * u,
          s: R(0.5, 1.2) * u,
          p: R(0, 6),
          w: R(1.5, 3.5),
          k: any(['#ffc2d6', '#ff9dbd', '#ffe3ec', '#ff7fa6'])
        })),
        BLATT = many(80, () => ({
          x: R(-2.6, 2.6),
          y: -R(0, 10.5),
          a: R(-2.6, -0.4),
          v: R(6, 20) * u,
          s: R(0.5, 1.1) * u,
          p: R(0, 6),
          at: R(0, 0.35),
          k: any(['#2a0f1c', '#5a1230', '#ff7fa6', '#ffc2d6'])
        }));
      const MUENZ = many(62, i => {
          const o = R(-34, 34),
            n = i % 2 ? 1 : -1;
          return {
            o,
            n,
            at: BR + 0.02 + R(0, 0.42),
            v: R(13, 40) * u,
            s: R(-9, 9) * u,
            c: any(CH),
            r: R(0, 6),
            g: 1.35 + R(-0.3, 0.45) * 1,
            z: [R(-5.5, 5.5) * u, R(-1.6, 2.2) * u]
          };
        }),
        KARTE = many(9, i => ({
          o: R(-26, 26),
          n: i % 2 ? 1 : -1,
          a: R(-0.9, 0.9),
          v: R(16, 34) * u,
          s: R(-16, 16) * u,
          r: R(-4, 4),
          k: i % 4,
          z: R(5, 7.5) * u
        })),
        FUNK = many(110, () => ({ o: R(-50, 50), n: any([-1, 1]), v: R(8, 46) * u, s: R(-14, 14) * u, l: R(0.25, 0.85), g: R(0.5, 1.3) * u })),
        STAUB = many(16, i => ({ a: R(-0.25, 0.25) + (i % 2 ? 0 : Math.PI), v: R(9, 26) * u, s: R(1.2, 2.6) * u })),
        NACH = many(26, () => ({ o: R(-46, 46), n: R(-1, 1), v: R(-9, -3) * u, l: R(0.5, 1.1), s: R(0.4, 0.9) * u }));
      const SYM = ['#15181d', '#c8202f'],
        kart = k =>
          pic('sk' + k, 120, 168, (c, w, h) => {
            c.fillStyle = '#fffdf6';
            c.beginPath();
            c.roundRect(2, 2, w - 4, h - 4, 13);
            c.fill();
            c.strokeStyle = '#d9a02b';
            c.lineWidth = 3;
            c.beginPath();
            c.roundRect(8, 8, w - 16, h - 16, 9);
            c.stroke();
            c.fillStyle = SYM[k % 2];
            c.textAlign = 'center';
            c.font = '700 74px serif';
            c.fillText('♠♥♣♦'[k], w / 2, h / 2 + 27);
            c.font = '700 26px sans-serif';
            c.fillText('A', 24, 36);
          });
      const mond = pic('mond', 480, 480, (c, w) => {
        const r = w / 2 - 4;
        c.beginPath();
        c.arc(w / 2, w / 2, r, 0, TAU);
        c.clip();
        let g = c.createRadialGradient(w * 0.4, w * 0.34, 10, w / 2, w / 2, r);
        g.addColorStop(0, '#ffd9a0');
        g.addColorStop(0.35, '#ff7a4a');
        g.addColorStop(0.75, '#d4263a');
        g.addColorStop(1, '#7d0d2a');
        c.fillStyle = g;
        c.fillRect(0, 0, w, w);
        c.globalAlpha = 0.16;
        c.fillStyle = '#5a0820';
        for (const [x, y, q] of [
          [0.32, 0.3, 0.09],
          [0.62, 0.24, 0.06],
          [0.7, 0.5, 0.12],
          [0.42, 0.62, 0.1],
          [0.26, 0.55, 0.05],
          [0.56, 0.8, 0.07],
          [0.8, 0.72, 0.05]
        ]) {
          c.beginPath();
          c.ellipse(w * x, w * y, w * q, w * q * 0.8, 0.4, 0, TAU);
          c.fill();
        }
        c.globalAlpha = 0.2;
        c.fillStyle = '#2a0414';
        for (const [y, h, x] of [
          [0.66, 0.035, 0.1],
          [0.74, 0.022, 0.35],
          [0.82, 0.05, -0.1]
        ]) {
          c.beginPath();
          c.ellipse(w * (0.5 + x), w * y, w * 0.5, w * h, 0, 0, TAU);
          c.fill();
        }
      });
      const RAND = '#ff6a4d',
        N0 = [0.95, -5.35],
        NR = [0.955, -0.297]; // N0: Mündung der Scheide, NR: Richtung der Klinge
      const weg = (c, p) => {
        c.beginPath();
        c.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 4) c.quadraticCurveTo(p[i], p[i + 1], p[i + 2], p[i + 3]);
      };
      // Krieger in eigenen Einheiten, 11 hoch, Füße auf 0. zug: so weit steckt das Schwert aus der Scheide
      const krieger = (c, x, y, s, dir, zug, t, al, wind = 1) => {
        if (al <= 0.01) return;
        c.save();
        c.globalAlpha = al;
        c.translate(x, y);
        c.scale(s * dir, s);
        c.lineJoin = c.lineCap = 'round';
        // Schal: zwei Bahnen im Wind
        for (const [k, col, l, b] of [
          [0, '#7d1022', 7.6, 0.62],
          [1, '#e02a3c', 6.4, 0.8]
        ]) {
          const P = [];
          for (let i = 0; i <= 16; i++) {
            const q = i / 16;
            P.push([
              -0.4 - q * l * wind,
              -8.15 + Math.sin(t * 8 - q * 6.5 + k * 1.7) * (0.15 + q * 1.05) * wind - q * (1.5 - k * 0.8) * wind + q * (1 - wind) * 4,
              b * (1 - q * 0.35) * 0.5
            ]);
          }
          c.fillStyle = col;
          c.beginPath();
          P.forEach(([a, e, w], i) => (i ? c.lineTo(a, e - w) : c.moveTo(a, e - w)));
          P.slice()
            .reverse()
            .forEach(([a, e, w]) => c.lineTo(a, e + w));
          c.closePath();
          c.fill();
        }
        // Scheide hinter dem Körper
        c.strokeStyle = '#1c0a12';
        c.lineWidth = 0.5;
        c.beginPath();
        c.moveTo(N0[0], N0[1]);
        c.quadraticCurveTo(-1.6, -4.7, -5, -3.2);
        c.stroke();
        c.strokeStyle = '#b3202e';
        c.lineWidth = 0.12;
        c.beginPath();
        c.moveTo(N0[0] - 0.3, N0[1] - 0.05);
        c.quadraticCurveTo(-1.7, -4.85, -4.9, -3.36);
        c.stroke();
        c.strokeStyle = '#e0b04a';
        c.lineWidth = 0.56;
        c.beginPath();
        c.moveTo(-4.72, -3.33);
        c.lineTo(-5.05, -3.18);
        c.stroke();
        let g = c.createLinearGradient(-3, -9, 3, 0);
        g.addColorStop(0, '#2b1522');
        g.addColorStop(0.5, '#140a12');
        g.addColorStop(1, '#08040a');
        c.fillStyle = g;
        // Hakama: weite Hose, zwei Beine
        weg(
          c,
          [
            -1.25, -4.9, -2.3, -2.4, -3.6, -0.35, -2.3, 0.25, -0.9, -0.1, -0.6, -1.6, 0.15, -2.6, 0.75, -1.4, 1.15, -0.05, 2.5, 0.3, 3.5, -0.35, 2.3,
            -2.6, 1.25, -4.9
          ]
        );
        c.fill();
        c.strokeStyle = '#00000066';
        c.lineWidth = 0.1;
        for (const [a, b] of [
          [-0.9, -2.6],
          [-0.4, -1.7],
          [0.5, 1.7],
          [0.95, 2.6]
        ]) {
          c.beginPath();
          c.moveTo(a, -4.6);
          c.lineTo(b, -0.35);
          c.stroke();
        }
        c.fillStyle = '#1c1016';
        for (const a of [-2.35, 2.35]) {
          c.beginPath();
          c.ellipse(a + 0.35, 0.02, 1.15, 0.3, 0, 0, TAU);
          c.fill();
        }
        // Mantel, wehender Saum
        c.fillStyle = g;
        const f = Math.sin(t * 6) * 0.25 * wind;
        weg(c, [
          -0.7,
          -8.35,
          -2.6,
          -8.2,
          -3.1,
          -7.35,
          -2.9,
          -5.6,
          -3.4 - f,
          -3.1 + f,
          -2.1,
          -3.6,
          -1.2,
          -3.3,
          -0.2,
          -3.9,
          1.2,
          -3.5,
          2.1,
          -3.7,
          2.7 + f * 0.4,
          -3.2,
          2.3,
          -5.6,
          2.7,
          -7.3,
          2.3,
          -8.2,
          0.7,
          -8.35
        ]);
        c.fill();
        c.fillStyle = '#241019';
        weg(c, [-0.8, -8.2, -3, -8.55, -4, -7.55, -2.8, -7.2, -1.6, -7.05, -1, -7.5, -0.8, -8.2]);
        c.fill();
        weg(c, [0.8, -8.2, 2.8, -8.55, 3.7, -7.55, 2.6, -7.2, 1.6, -7.05, 1, -7.5, 0.8, -8.2]);
        c.fill(); // Schulterteile
        c.strokeStyle = '#d8a23f';
        c.lineWidth = 0.11;
        for (const p of [
          [-0.62, -8.2, -0.5, -6.6, 0.15, -5],
          [0.62, -8.2, 0.55, -6.6, -0.1, -5],
          [-3.9, -7.6, -2.8, -7.25, -1.6, -7.1],
          [3.6, -7.6, 2.6, -7.25, 1.6, -7.1]
        ]) {
          weg(c, p);
          c.stroke();
        }
        c.fillStyle = '#a01a2c';
        c.beginPath();
        c.moveTo(-1.5, -5.25);
        c.lineTo(1.5, -5.25);
        c.lineTo(1.45, -4.5);
        c.lineTo(-1.45, -4.5);
        c.closePath();
        c.fill();
        c.fillStyle = '#e0b04a';
        c.fillRect(-1.5, -4.95, 3, 0.13);
        // Lichtkante vom Mond
        c.strokeStyle = RAND;
        c.lineWidth = 0.12;
        c.globalAlpha = al * 0.85;
        for (const p of [
          [-4, -7.55, -3, -8.55, -0.9, -8.3],
          [-2.95, -6.9, -3, -5.4, -3.4 - f, -3.1 + f],
          [-2.2, -3, -2.6, -1.8, -3.55, -0.4]
        ]) {
          weg(c, p);
          c.stroke();
        }
        c.globalAlpha = al;
        // Klinge, Stichblatt, Griff
        const gx = N0[0] + NR[0] * zug,
          gy = N0[1] + NR[1] * zug;
        if (zug > 0.03) {
          c.strokeStyle = '#5f6d7d';
          c.lineWidth = 0.34;
          c.lineCap = 'butt';
          c.beginPath();
          c.moveTo(N0[0], N0[1]);
          c.lineTo(gx, gy);
          c.stroke();
          c.strokeStyle = '#f4fbff';
          c.lineWidth = 0.17;
          c.beginPath();
          c.moveTo(N0[0], N0[1] - 0.05);
          c.lineTo(gx, gy - 0.05);
          c.stroke();
          c.lineCap = 'round';
        }
        c.strokeStyle = '#e8bb52';
        c.lineWidth = 0.3;
        c.beginPath();
        c.moveTo(gx - NR[1] * 0.55, gy + NR[0] * 0.55 - 0.05);
        c.lineTo(gx + NR[1] * 0.55, gy - NR[0] * 0.55 - 0.05);
        c.stroke();
        c.strokeStyle = '#efe6d8';
        c.lineWidth = 0.36;
        c.beginPath();
        c.moveTo(gx + NR[0] * 0.22, gy + NR[1] * 0.22);
        c.lineTo(gx + NR[0] * 2.1, gy + NR[1] * 2.1);
        c.stroke();
        c.strokeStyle = '#7d1022';
        c.lineWidth = 0.1;
        for (let i = 0; i < 5; i++) {
          const q = 0.4 + i * 0.38;
          c.beginPath();
          c.moveTo(gx + NR[0] * q, gy + NR[1] * q - 0.17);
          c.lineTo(gx + NR[0] * (q + 0.2), gy + NR[1] * (q + 0.2) + 0.17);
          c.stroke();
        }
        // Arme: linke Hand an der Scheide, rechte am Griff
        const hx = gx + NR[0] * 0.75,
          hy = gy + NR[1] * 0.75;
        c.strokeStyle = '#170b13';
        c.lineWidth = 1.25;
        c.beginPath();
        c.moveTo(-2, -7.1);
        c.quadraticCurveTo(-2.7, -5.5, -0.6, -5.2);
        c.stroke();
        c.beginPath();
        c.moveTo(2, -7.2);
        c.quadraticCurveTo(3.1 + zug * 0.12, -6.1, hx - 0.15, hy - 0.1);
        c.stroke();
        c.fillStyle = '#c98f6a';
        for (const [a, b] of [
          [0.25, -5.15],
          [hx, hy]
        ]) {
          c.beginPath();
          c.ellipse(a, b, 0.42, 0.36, 0, 0, TAU);
          c.fill();
        }
        // Kopf und Strohhut
        c.fillStyle = '#0a0508';
        c.beginPath();
        c.ellipse(0.1, -8.65, 0.95, 0.85, 0, 0, TAU);
        c.fill();
        c.fillStyle = '#b01b30';
        c.beginPath();
        c.ellipse(0.05, -7.9, 1.15, 0.4, 0, 0, TAU);
        c.fill();
        g = c.createLinearGradient(-3, -11, 3, -8.6);
        g.addColorStop(0, '#c98a45');
        g.addColorStop(0.4, '#6b3f20');
        g.addColorStop(1, '#25130f');
        c.fillStyle = g;
        weg(c, [-3.15, -8.85, -1.4, -9.7, 0, -11.15, 1.4, -9.7, 3.15, -8.85, 0, -8.5, -3.15, -8.85]);
        c.fill();
        c.strokeStyle = '#1a0c0a88';
        c.lineWidth = 0.07;
        for (let i = -4; i <= 4; i++) {
          c.beginPath();
          c.moveTo(0, -11.1);
          c.quadraticCurveTo(i * 0.32, -9.7, i * 0.68, -8.62 + Math.abs(i) * -0.035);
          c.stroke();
        }
        c.strokeStyle = '#ffb06a';
        c.lineWidth = 0.1;
        weg(c, [-3.15, -8.85, -1.4, -9.7, 0, -11.15]);
        c.stroke();
        if (E.watt) {
          c.lineWidth = 0.09;
          for (let i = 0; i < 26; i++) {
            const a = -1.1 - (i / 25) * 0.95;
            c.strokeStyle = i % 3 ? '#e9d6a8' : '#8a6232';
            c.beginPath();
            c.moveTo(-1.1, -9.9);
            c.lineTo(-1.1 + Math.cos(a) * (1.9 + (i % 4) * 0.12) - 0.35, -9.9 + Math.sin(a) * (2.5 + (i % 5) * 0.1));
            c.stroke();
          }
          c.strokeStyle = '#d9b24a';
          c.lineWidth = 0.2;
          weg(c, [-2.2, -9.28, 0, -8.95, 2.2, -9.28]);
          c.stroke();
        } // Gamsbart und Kordel am Strohhut
        c.fillStyle = '#ff4a3a';
        for (const a of [0.05, 0.75]) {
          c.beginPath();
          c.ellipse(a, -8.44, 0.23, 0.085, 0.1, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#fff';
        for (const a of [0.05, 0.75]) {
          c.beginPath();
          c.ellipse(a, -8.44, 0.09, 0.045, 0, 0, TAU);
          c.fill();
        }
        c.restore();
      };
      const stern = (c, x, y, r, a) => {
        if (a <= 0) return;
        glow(c, x, y, r * 1.3, '#ffffff', a);
        c.globalAlpha = a;
        c.fillStyle = '#fff';
        for (const [w, l] of [
          [0, 1],
          [Math.PI / 2, 1],
          [Math.PI / 4, 0.4],
          [-Math.PI / 4, 0.4]
        ]) {
          c.save();
          c.translate(x, y);
          c.rotate(w + 0.15);
          c.beginPath();
          c.moveTo(-r * l, 0);
          c.quadraticCurveTo(0, -r * 0.06, r * l, 0);
          c.quadraticCurveTo(0, r * 0.06, -r * l, 0);
          c.fill();
          c.restore();
        }
        c.globalAlpha = 1;
      };
      const blatt = (c, x, y, s, r, f, k, a) => {
        c.save();
        c.globalAlpha = clamp(a);
        c.translate(x, y);
        c.rotate(r);
        c.scale(1, 0.3 + 0.7 * Math.abs(f));
        c.fillStyle = k;
        c.beginPath();
        c.moveTo(0, -s);
        c.bezierCurveTo(s * 1.1, -s * 0.7, s * 0.8, s * 0.8, 0, s);
        c.bezierCurveTo(-s * 0.8, s * 0.8, -s * 1.1, -s * 0.7, 0, -s);
        c.fill();
        c.restore();
      };
      const done = {},
        ruf = (k, t, at, n, o) => {
          if (t >= at && !done[k]) {
            done[k] = 1;
            if (E.do) E.do(n, o);
          }
        };
      let zeit = 0;
      return (c, t, dt) => {
        const still = t > 0.8 && t < ZIEH ? 0.18 : t > LETZT + 0.12 && t < BR ? 0.12 : 1;
        zeit += dt * still; // Zeitlupe vor dem Ziehen und in der Stille
        ruf('l', t, LAND, 'beben', { s: 0.55 * u, ms: 260 });
        ruf('z', t, LETZT, 'beben', { s: 0.5 * u, ms: 220 });
        ruf('b', t, BR, 'schnitt', { x: X, y: Y, a: A, s: 3.6 * u, ms: (ZU - BR) * 1000 });
        ruf('zu', t, ZU, 'beben', { s: 1 * u, ms: 420 });
        const nacht = clamp(t * 4) * clamp((4.9 - t) * 1.6),
          auf = t > BR && t < ZU + 0.12 ? ease((t - BR) / 0.13) * (1 - inout((t - ZU + 0.1) / 0.16)) : 0;
        c.fillStyle = `rgba(12,2,14,${(0.7 - 0.42 * auf) * nacht})`;
        c.fillRect(0, 0, W, H);
        // Mond, nach dem Schnitt in zwei Hälften
        const m = back((t - 0.04) / 0.5) * clamp(t * 6),
          ma = clamp(t * 5) * clamp((4.35 - t) * 2.2);
        if (ma > 0.01) {
          add(c, () => glow(c, X, Y - 5 * u, MR * 2.3 * m, '#ff3b3b', 0.5 * ma));
          const gl = auf * 2.6 * u;
          for (const n of t > BR ? [-1, 1] : [0]) {
            c.save();
            if (n) {
              c.translate(-n * ca * gl - sa * n * gl * 0.7, -n * sa * gl + ca * n * gl * 0.7);
              c.beginPath();
              const p = [wo(-90, 0), wo(90, 0), wo(90, n * 90), wo(-90, n * 90)];
              p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
              c.closePath();
              c.clip();
            }
            c.globalAlpha = ma * (1 - 0.45 * auf);
            c.drawImage(mond, X - MR * m, Y - 5 * u - MR * m, 2 * MR * m, 2 * MR * m);
            c.restore();
          }
          c.globalAlpha = 1;
        }
        // Kinobalken
        const bal = ease(t / 0.3) * (1 - inout((t - ZU - 0.1) / 0.4)) * 3.1 * u;
        if (bal > 0.1) {
          c.fillStyle = '#000';
          c.fillRect(0, 0, W, bal);
          c.fillRect(0, H - bal, W, bal);
        }
        // Blütenblätter hinter dem Krieger
        const on = clamp(t * 4) * clamp((5.6 - t) * 2.2),
          pt = (from, to) => {
            for (let i = from; i < to; i++) {
              const p = PET[i],
                x = ((p.x + zeit * p.v * 1.5 + W * 0.2) % (W * 1.3)) - 0.15 * W,
                y = ((p.y + zeit * p.v * 0.8 + H * 0.6) % (H * 1.2)) - 0.1 * H;
              blatt(c, x + Math.sin(zeit * 1.5 + p.p) * 2 * u, y, p.s, zeit * p.w * 0.7 + p.p, Math.sin(zeit * p.w + p.p), p.k, on);
            }
          };
        pt(0, 30);
        // Auftritt: Sprung vor den Mond, Stellung, Funkeln am Griff
        const S1 = 1.62 * u,
          fy = Y + 5.8 * u;
        if (t < ZIEH + 0.05) {
          const q = clamp((t - 0.2) / (LAND - 0.2)),
            y = fy - (1 - q * q) * 30 * u,
            hock = t > LAND ? Math.sin(clamp((t - LAND) / 0.3) * Math.PI) * 0.12 : 0;
          c.save();
          c.translate(X, y);
          c.scale(1 + hock * 0.6, 1 - hock);
          c.translate(-X, -y);
          krieger(c, X, y, S1, seite, t > 0.86 ? 0.42 * ease((t - 0.86) / 0.22) : 0, t, clamp((t - 0.2) * 12) * clamp((ZIEH + 0.05 - t) * 20), 1);
          c.restore();
          if (t > LAND)
            for (const s of STAUB) {
              const p = (t - LAND) / 0.6;
              if (p > 1) continue;
              const e = ease(p);
              glow(c, X + Math.cos(s.a) * s.v * e, fy + Math.sin(s.a) * s.v * e * 0.3 - e * 2 * u, s.s * (2 + p * 3), '#e8b8ae', 0.75 * (1 - p));
            }
          const f = clamp(1 - Math.abs(t - 1.02) / 0.17);
          add(c, () => stern(c, X + seite * 1.45 * S1, y - 5.5 * S1, 9 * u * f, f));
        }
        // Acht Schnitte quer über den ganzen Tisch, am Ende jeder Linie ein Schatten
        for (const k of CUT) {
          const q = (t - k.at) / 0.06;
          if (q <= 0 || t > BR + 0.5) continue;
          const L = 66 * u,
            s = ease(q),
            f = clamp(1 - (t - k.at - 0.06) / 0.3),
            x0 = -L * k.d,
            x1 = x0 + 2 * L * s * k.d;
          if (t < k.at + 0.13) {
            const e = clamp((t - k.at) / 0.06),
              sx = k.x + Math.cos(k.a) * (-L * 0.42 + L * 0.84 * e) * k.d,
              sy = k.y + Math.sin(k.a) * (-L * 0.42 + L * 0.84 * e) * k.d;
            for (let i = 0; i < 3; i++) {
              c.save();
              c.translate(sx - Math.cos(k.a) * i * 4 * u * k.d, sy - Math.sin(k.a) * i * 4 * u * k.d + 7 * u);
              c.transform(1, 0, -0.75 * k.d, 1, 0, 0);
              krieger(c, 0, 0, 1.35 * u, k.d, 2.6, t, (0.75 - i * 0.24) * clamp((k.at + 0.13 - t) * 16), 1);
              c.restore();
            }
          }
          add(c, () => {
            c.save();
            c.translate(k.x, k.y);
            c.rotate(k.a);
            const w = k.w * u;
            if (f > 0)
              for (const [b, col, al] of [
                [4.2, '#ff2348', 0.4],
                [2, '#ff9db0', 0.65],
                [0.8, '#ffffff', 1]
              ]) {
                c.globalAlpha = al * f;
                c.fillStyle = col;
                c.beginPath();
                c.moveTo(x0, 0);
                c.quadraticCurveTo((x0 + x1) / 2, -w * b * f, x1, 0);
                c.quadraticCurveTo((x0 + x1) / 2, w * b * f, x0, 0);
                c.fill();
              }
            const nach = t < BR ? 0.55 + 0.25 * Math.sin(t * 22 + k.x) : clamp(1 - (t - BR) / 0.4) * 1.6;
            c.globalAlpha = clamp(nach);
            c.strokeStyle = t < BR ? '#ff9aa8' : '#fff2c8';
            c.lineWidth = (t < BR ? 0.16 : 0.5) * u;
            c.beginPath();
            c.moveTo(-L, 0);
            c.lineTo(-L + 2 * L * clamp(q), 0);
            c.stroke();
            c.restore();
            c.globalAlpha = 1;
          });
        }
        // Ein heller Moment beim letzten Schnitt
        const bl = clamp(1 - Math.abs(t - LETZT - 0.06) / 0.075);
        if (bl > 0) {
          c.fillStyle = `rgba(255,240,230,${0.85 * bl})`;
          c.fillRect(0, 0, W, H);
        }
        // Stille: er steht vorn, dreht den Rücken zu und schiebt die Klinge langsam zurück
        const ka = clamp((t - LETZT - 0.1) * 9) * clamp((ZU + 0.62 - t) * 3.2),
          zug = t < LETZT + 0.32 ? 4.3 : 4.3 * (1 - inout((t - LETZT - 0.32) / (BR - LETZT - 0.34)));
        const S2 = 2.25 * u;
        if (ka > 0.01) {
          krieger(c, FX, FY, S2, -seite, Math.max(0, zug), t, ka, t < BR ? 0.55 : 1.15);
          if (t < BR) {
            const q = clamp((t - LETZT - 0.3) / 0.35),
              e = Math.sin(q * Math.PI);
            add(c, () =>
              stern(c, FX - seite * (N0[0] + NR[0] * zug * (1 - q * 0.7)) * S2, FY + (N0[1] + NR[1] * zug * (1 - q * 0.7)) * S2, 5 * u * e, e)
            );
          } else {
            const e = clamp(1 - (t - BR) / 0.22);
            add(c, () => stern(c, FX - seite * N0[0] * S2, FY + N0[1] * S2, 13 * u * e, e));
          }
        }
        const wegt = t - ZU - 0.05;
        if (wegt > 0)
          for (const b of BLATT) {
            const q = wegt - b.at;
            if (q < 0 || q > 1.5) continue;
            const e = 1 - Math.exp(-q * 2.2);
            blatt(
              c,
              FX - seite * b.x * S2 + Math.cos(b.a) * b.v * e - seite * q * q * 14 * u,
              FY + b.y * S2 + Math.sin(b.a) * b.v * e * 0.8 - q * 3 * u,
              b.s,
              q * 4 + b.p,
              Math.sin(q * 6 + b.p),
              b.k,
              clamp((1.5 - q) * 1.6)
            );
          }
        // Der Tisch reißt auf: Licht aus dem Spalt, Chips und halbe Karten schießen heraus
        const q = t - BR;
        if (q > 0) {
          add(c, () => {
            c.save();
            c.translate(X, Y);
            c.rotate(A);
            const L = 74 * u * ease(q / 0.14);
            if (auf > 0.02) {
              const T = 11 * u * auf,
                g = c.createLinearGradient(0, -T, 0, T);
              for (const [k, col] of [
                [0, 'rgba(255,60,20,0)'],
                [0.2, 'rgba(255,80,30,.1)'],
                [0.36, 'rgba(255,140,50,.34)'],
                [0.44, 'rgba(255,205,110,.75)'],
                [0.475, '#fff6d8'],
                [0.525, '#fff6d8'],
                [0.56, 'rgba(255,205,110,.75)'],
                [0.64, 'rgba(255,140,50,.34)'],
                [0.8, 'rgba(255,80,30,.1)'],
                [1, 'rgba(255,60,20,0)']
              ])
                g.addColorStop(k, col);
              c.fillStyle = g;
              c.beginPath();
              c.moveTo(-L, 0);
              c.quadraticCurveTo(-L * 0.5, -T, 0, -T);
              c.quadraticCurveTo(L * 0.5, -T, L, 0);
              c.quadraticCurveTo(L * 0.5, T, 0, T);
              c.quadraticCurveTo(-L * 0.5, T, -L, 0);
              c.fill();
              for (let i = 0; i < 19; i++) {
                const o = (i - 9) * 6.6 * u + Math.sin(i * 5) * 2 * u,
                  n = i % 2 ? 1 : -1,
                  l = (17 + 10 * Math.sin(i * 2.7 + t * 4)) * u * auf,
                  sg = c.createLinearGradient(0, 0, 0, -n * l);
                sg.addColorStop(0, 'rgba(255,226,150,.55)');
                sg.addColorStop(1, 'rgba(255,190,90,0)');
                c.fillStyle = sg;
                const w = (1.6 + 1.2 * Math.sin(i * 3.1 + t * 3)) * u,
                  sk = o * 0.12;
                c.beginPath();
                c.moveTo(o - 0.4 * u, 0);
                c.lineTo(o + sk - w, -n * l);
                c.lineTo(o + sk + w, -n * l);
                c.lineTo(o + 0.4 * u, 0);
                c.fill();
              }
            }
            c.restore();
            c.globalAlpha = 1;
            const r = q / 0.55;
            if (r < 1) {
              c.strokeStyle = '#ffcf8a';
              c.globalAlpha = 1 - r;
              c.lineWidth = 2.2 * u * (1 - r);
              c.beginPath();
              c.arc(X, Y, 62 * u * ease(r), 0, TAU);
              c.stroke();
              c.globalAlpha = 1;
            }
            glow(c, X, Y, 50 * u, '#fff0c0', 0.8 * clamp(1 - q / 0.3));
            for (const s of FUNK) {
              const p = q / s.l;
              if (p > 1) continue;
              const e = ease(p),
                [x, y] = wo(s.o, 0);
              glow(
                c,
                x - sa * s.n * s.v * e * -1 + ca * s.s * e,
                y + ca * s.n * s.v * e + q * q * 14 * u,
                s.g * 1.7,
                p < 0.4 ? '#fff0b0' : '#ff9a3a',
                1 - p
              );
            }
            const w = t - ZU;
            if (w > 0 && w < 1.1) {
              for (const n of NACH) {
                if (w > n.l) continue;
                const [x, y] = wo(n.o, n.n);
                glow(c, x, y + n.v * w, n.s * 1.6, '#ffcf6a', 1 - w / n.l);
              }
              c.save();
              c.translate(X, Y);
              c.rotate(A);
              c.globalAlpha = clamp(1 - w / 0.5);
              c.strokeStyle = '#fff0c0';
              c.lineWidth = 0.5 * u;
              c.beginPath();
              c.moveTo(-60 * u, 0);
              c.lineTo(60 * u, 0);
              c.stroke();
              c.restore();
              c.globalAlpha = 1;
            }
            glow(c, E.x, E.y, 18 * u, '#ffd98a', 0.85 * clamp((q - 1.25) * 2.5) * clamp((5.4 - t) * 2));
          });
          for (const k of KARTE) {
            const p = q - 0.03;
            if (p < 0 || p > 1.15) continue;
            const [bx, by] = wo(k.o, 0),
              e = 1 - Math.exp(-p * 2.6);
            for (const n of [-1, 1]) {
              c.save();
              c.globalAlpha = clamp((1.15 - p) * 3);
              c.translate(
                bx - sa * k.n * k.v * e * -1 + ca * (k.s * e + n * 3.2 * u * e),
                by + ca * k.n * k.v * e + p * p * 16 * u + n * 1.5 * u * e
              );
              c.rotate(k.a + (k.r + n * 1.3) * p);
              c.scale(1, 0.55 + 0.45 * Math.cos(p * 6 + k.o));
              c.beginPath();
              const z = k.z;
              c.moveTo(-z, -z * 0.55);
              c.lineTo(z, z * 0.35);
              if (n < 0) {
                c.lineTo(z, -z * 1.6);
                c.lineTo(-z, -z * 1.6);
              } else {
                c.lineTo(z, z * 1.6);
                c.lineTo(-z, z * 1.6);
              }
              c.closePath();
              c.clip();
              if (E.watt) c.drawImage(BY.blatt(BY.WIRBEL[(k.k * 3 + (Math.abs(k.o || 0) | 0)) % 13]), -z * 0.45, -z * 0.72, z * 0.9, z * 1.44);
              else c.drawImage(kart(k.k), -z / 2, -z * 0.7, z, z * 1.4);
              c.restore();
            }
          }
          for (const k of MUENZ) {
            const p = t - k.at;
            if (p < 0) continue;
            const [bx, by] = wo(k.o, 0),
              e = 1 - Math.exp(-p * 3),
              x = bx - sa * k.n * k.v * e * -1 + ca * k.s * e,
              y = by + ca * k.n * k.v * e + p * p * 9 * u,
              z = inout((p - k.g * 0.62) / 0.62),
              al = clamp(1 - (p - k.g * 0.62 - 0.62) * 2.6);
            if (al <= 0) continue;
            chip(
              c,
              x + (E.x + k.z[0] - x) * z,
              y + (E.y + k.z[1] - y) * z - Math.sin(z * Math.PI) * 7 * u,
              1.6 * u,
              k.c,
              k.r + p * 6,
              0.35 + 0.65 * Math.abs(Math.cos(p * 8 + k.r)),
              al
            );
          }
        }
        pt(30, 58);
      };
    }
  };

  /* ---------- Drache: schlängelt sich einmal um den ganzen Tisch, erhebt sich und speit Feuer über die Mitspieler ---------- */
  FX.fx_dragon = {
    ms: 7600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        ruf = rufer(E),
        KY = 11.5 * u,
        DA = 2.05,
        BR = 2.5,
        FEU = 3.05,
        FEE = 4.7,
        PERL = 5,
        TREF = 5.55,
        WEG = 5.9,
        N = 86,
        F = teile(),
        G = teile(),
        NEB = many(9, i => ({ x: R(0, W), y: R(0, 1) * H, r: R(8, 15) * u, v: R(-4, 4) * u, p: R(0, 6) }));
      // Weg: von rechts oben herein, links hinunter, vorn vorbei, rechts hinauf, bis hinter die Tischmitte
      const P = [
          [1.12, 0.1],
          [0.8, 0.06],
          [0.45, 0.15],
          [0.12, 0.16],
          [0.035, 0.5],
          [0.13, 0.9],
          [0.42, 0.985],
          [0.75, 0.965],
          [0.955, 0.74],
          [0.965, 0.36],
          [0.84, 0.14],
          [0.66, 0.1],
          [0.5, 0.2]
        ].map(([x, y]) => [x * W, y * H]),
        weg2 = s => {
          s = clamp(s) * (P.length - 1);
          const i = Math.min(P.length - 2, Math.floor(s)),
            q = s - i,
            [a, b, d, e] = [P[Math.max(0, i - 1)], P[i], P[i + 1], P[Math.min(P.length - 1, i + 2)]],
            k = z =>
              0.5
              * (2 * b[z] + (d[z] - a[z]) * q + (2 * a[z] - 5 * b[z] + 4 * d[z] - e[z]) * q * q + (3 * b[z] - a[z] - 3 * d[z] + e[z]) * q * q * q);
          return [k(0), k(1)];
        };
      const LEN = (() => {
          let l = 0,
            v = weg2(0);
          const L = [[0, 0]];
          for (let i = 1; i <= 240; i++) {
            const p = weg2(i / 240);
            l += Math.hypot(p[0] - v[0], p[1] - v[1]);
            v = p;
            L.push([l, i / 240]);
          }
          return L;
        })(),
        GES = LEN[240][0],
        anteil = l => {
          if (l <= 0) return 0;
          if (l >= GES) return 1;
          let a = 0,
            b = 240;
          while (b - a > 1) {
            const m = (a + b) >> 1;
            if (LEN[m][0] < l) a = m;
            else b = m;
          }
          return mix(LEN[a][1], LEN[b][1], (l - LEN[a][0]) / (LEN[b][0] - LEN[a][0] || 1));
        },
        D = (GES * 0.985) / N;
      const kopf = pic('drachenkopf', 560, 520, c => {
        // Vorderansicht: Mähne, Hörner, Stirn, Schnauze
        c.translate(280, 250);
        c.lineJoin = c.lineCap = 'round';
        for (const [n, r, col] of [
          [22, 1.12, ['#7a0d12', '#c2331a']],
          [20, 0.96, ['#c2331a', '#ff8a1f']],
          [16, 0.78, ['#ff8a1f', '#ffd24d']]
        ])
          for (let i = 0; i < n; i++) {
            const a = Math.PI * (0.93 + (i / (n - 1)) * 1.14),
              l = 215 * r * (0.86 + 0.22 * Math.sin(i * 2.7)),
              b = a + (i / n - 0.5) * 0.5;
            c.fillStyle = lin(c, 0, 0, Math.cos(b) * l, Math.sin(b) * l, [
              [0.3, col[0]],
              [1, col[1]]
            ]);
            c.beginPath();
            c.moveTo(Math.cos(a - 0.1) * 85, Math.sin(a - 0.1) * 85);
            c.quadraticCurveTo(Math.cos(a - 0.06) * l * 0.7, Math.sin(a - 0.06) * l * 0.7, Math.cos(b) * l, Math.sin(b) * l);
            c.quadraticCurveTo(Math.cos(a + 0.14) * l * 0.6, Math.sin(a + 0.14) * l * 0.6, Math.cos(a + 0.1) * 85, Math.sin(a + 0.1) * 85);
            c.fill();
          }
        for (const s of [-1, 1]) {
          c.save();
          c.scale(s, 1);
          c.strokeStyle = '#5a3206';
          c.lineWidth = 34;
          c.beginPath();
          c.moveTo(62, -96);
          c.quadraticCurveTo(100, -170, 82, -232);
          c.stroke();
          c.lineWidth = 21;
          c.beginPath();
          c.moveTo(92, -164);
          c.quadraticCurveTo(140, -176, 158, -222);
          c.stroke();
          c.strokeStyle = lin(c, 60, -90, 110, -240, [
            [0, '#a8690c'],
            [0.5, '#f2c14e'],
            [1, '#fff6c9']
          ]);
          c.lineWidth = 25;
          c.beginPath();
          c.moveTo(62, -96);
          c.quadraticCurveTo(100, -170, 82, -232);
          c.stroke();
          c.lineWidth = 13;
          c.beginPath();
          c.moveTo(92, -164);
          c.quadraticCurveTo(140, -176, 158, -222);
          c.stroke();
          c.strokeStyle = '#8a560a90';
          c.lineWidth = 4;
          for (const y of [-118, -140, -160, -182, -202]) {
            c.beginPath();
            c.moveTo(66 + (y + 118) * -0.16, y);
            c.lineTo(100 + (y + 118) * -0.06, y - 8);
            c.stroke();
          }
          c.fillStyle = '#5c0a10';
          c.beginPath();
          c.moveTo(108, -56);
          c.quadraticCurveTo(196, -104, 236, -66);
          c.quadraticCurveTo(190, -30, 118, -8);
          c.fill();
          c.fillStyle = '#e8503a';
          c.beginPath();
          c.moveTo(116, -50);
          c.quadraticCurveTo(184, -84, 214, -64);
          c.quadraticCurveTo(176, -36, 122, -18);
          c.fill();
          c.restore();
        }
        c.fillStyle = '#4a060c';
        c.beginPath();
        c.moveTo(0, -128);
        c.bezierCurveTo(88, -128, 140, -76, 132, -8);
        c.bezierCurveTo(128, 40, 112, 70, 96, 100);
        c.bezierCurveTo(70, 142, -70, 142, -96, 100);
        c.bezierCurveTo(-112, 70, -128, 40, -132, -8);
        c.bezierCurveTo(-140, -76, -88, -128, 0, -128);
        c.fill();
        c.fillStyle = rad(c, -20, -60, 10, 230, [
          [0, '#ff7a55'],
          [0.35, '#e2352a'],
          [0.75, '#a81220'],
          [1, '#6a0a14']
        ]);
        c.beginPath();
        c.moveTo(0, -120);
        c.bezierCurveTo(82, -120, 130, -72, 123, -8);
        c.bezierCurveTo(119, 36, 104, 66, 88, 94);
        c.bezierCurveTo(64, 132, -64, 132, -88, 94);
        c.bezierCurveTo(-104, 66, -119, 36, -123, -8);
        c.bezierCurveTo(-130, -72, -82, -120, 0, -120);
        c.fill();
        c.fillStyle = lin(c, 0, -118, 0, 40, [
          [0, '#ffe58a'],
          [1, '#d18f1a']
        ]);
        for (let i = 0; i < 5; i++) {
          const y = -104 + i * 27,
            w = 26 - i * 2.5;
          c.beginPath();
          c.moveTo(0, y - 14);
          c.quadraticCurveTo(w, y - 6, w * 0.8, y + 10);
          c.lineTo(0, y + 16);
          c.lineTo(-w * 0.8, y + 10);
          c.quadraticCurveTo(-w, y - 6, 0, y - 14);
          c.fill();
          c.strokeStyle = '#8a4a0a';
          c.lineWidth = 2.5;
          c.stroke();
        }
        for (const s of [-1, 1]) {
          c.save();
          c.scale(s, 1);
          c.fillStyle = '#2a0408';
          c.beginPath();
          c.moveTo(26, -28);
          c.quadraticCurveTo(64, -74, 112, -52);
          c.quadraticCurveTo(98, -6, 50, -4);
          c.quadraticCurveTo(32, -8, 26, -28);
          c.fill();
          c.fillStyle = lin(c, 20, -40, 116, -74, [
            [0, '#ffd24d'],
            [1, '#ff8a1f']
          ]);
          c.beginPath();
          c.moveTo(18, -30);
          c.quadraticCurveTo(62, -92, 128, -80);
          c.quadraticCurveTo(84, -66, 44, -26);
          c.fill();
          c.strokeStyle = '#7a2a06';
          c.lineWidth = 3;
          c.stroke();
          c.strokeStyle = '#6a0a14';
          c.lineWidth = 4;
          for (const [x, y] of [
            [96, 14],
            [84, 40],
            [104, -14]
          ]) {
            c.beginPath();
            c.arc(x, y, 14, 0.3, 2.2);
            c.stroke();
          }
          c.restore();
        }
        c.fillStyle = rad(c, -14, 44, 6, 100, [
          [0, '#ff9a6a'],
          [0.5, '#e2352a'],
          [1, '#8f101c']
        ]);
        c.beginPath();
        c.moveTo(-44, 30);
        c.quadraticCurveTo(0, 6, 44, 30);
        c.quadraticCurveTo(84, 60, 74, 96);
        c.quadraticCurveTo(40, 118, 0, 106);
        c.quadraticCurveTo(-40, 118, -74, 96);
        c.quadraticCurveTo(-84, 60, -44, 30);
        c.fill();
        c.strokeStyle = '#6a0a14';
        c.lineWidth = 4;
        c.stroke();
        for (const s of [-1, 1]) {
          c.fillStyle = '#2a0408';
          c.beginPath();
          c.ellipse(s * 30, 62, 15, 9, s * -0.5, 0, TAU);
          c.fill();
          c.strokeStyle = '#ffb06a';
          c.lineWidth = 4;
          c.beginPath();
          c.arc(s * 30, 62, 17, Math.PI * 1.15, Math.PI * 1.85);
          c.stroke();
        }
        c.fillStyle = '#fffbe8';
        for (const [x, l] of [
          [-62, 34],
          [-42, 20],
          [-24, 15],
          [-8, 12],
          [8, 12],
          [24, 15],
          [42, 20],
          [62, 34]
        ]) {
          c.beginPath();
          c.moveTo(x - 8, 98);
          c.quadraticCurveTo(x - 2, 100 + l * 0.7, x, 100 + l);
          c.quadraticCurveTo(x + 5, 100 + l * 0.6, x + 8, 98);
          c.fill();
        }
      });
      const kiefer = pic('kiefer', 260, 170, c => {
        c.translate(130, 20);
        c.fillStyle = '#4a060c';
        c.beginPath();
        c.moveTo(-84, -4);
        c.quadraticCurveTo(-80, 96, 0, 104);
        c.quadraticCurveTo(80, 96, 84, -4);
        c.fill();
        c.fillStyle = lin(c, 0, 0, 0, 104, [
          [0, '#c2262a'],
          [1, '#7a0d18']
        ]);
        c.beginPath();
        c.moveTo(-76, 0);
        c.quadraticCurveTo(-72, 88, 0, 96);
        c.quadraticCurveTo(72, 88, 76, 0);
        c.quadraticCurveTo(50, 44, 0, 46);
        c.quadraticCurveTo(-50, 44, -76, 0);
        c.fill();
        c.fillStyle = '#ffb52e';
        for (const [x, l] of [
          [-36, 30],
          [-18, 42],
          [0, 50],
          [18, 42],
          [36, 30]
        ]) {
          c.beginPath();
          c.moveTo(x - 11, 86);
          c.quadraticCurveTo(x - 4, 90 + l * 0.6, x + x * 0.1, 92 + l);
          c.quadraticCurveTo(x + 8, 88 + l * 0.5, x + 11, 86);
          c.fill();
        }
        c.fillStyle = '#fffbe8';
        for (const [x, l] of [
          [-58, 30],
          [-34, 16],
          [-12, 13],
          [12, 13],
          [34, 16],
          [58, 30]
        ]) {
          const y = 44 - Math.abs(x) * 0.42;
          c.beginPath();
          c.moveTo(x - 7, y + 4);
          c.lineTo(x, y - l);
          c.lineTo(x + 7, y + 4);
          c.fill();
        }
      });
      const seite = (c, x, y, an, s, t) => {
        c.save();
        c.translate(x, y);
        c.rotate(an);
        if (Math.cos(an) < 0) c.scale(1, -1);
        c.scale(s, s);
        c.lineCap = 'round';
        c.strokeStyle = '#ffb52e';
        c.lineWidth = 0.55;
        for (const k of [0, 1, 2, 3]) {
          c.beginPath();
          c.moveTo(-1.5, -1.5 + k * 0.9);
          c.quadraticCurveTo(-5, -3 + k * 1.7 + Math.sin(t * 8 + k) * 0.8, -8, -2 + k * 1.8 + Math.sin(t * 8 + k + 1) * 1.2);
          c.stroke();
        }
        c.save();
        c.rotate(0.2 + 0.1 * Math.sin(t * 6));
        c.fillStyle = '#8f1020';
        c.beginPath();
        c.moveTo(-1, 0.4);
        c.quadraticCurveTo(3, 2.9, 6.2, 1.1);
        c.lineTo(5.8, 0.3);
        c.quadraticCurveTo(3, 1, 0, 0.1);
        c.fill();
        c.fillStyle = '#fff';
        for (const q of [2.8, 4.2, 5.3]) {
          poly(c, [
            [q - 0.3, 0.85],
            [q, -0.15],
            [q + 0.3, 0.85]
          ]);
          c.fill();
        }
        c.restore();
        c.fillStyle = '#5c0a10';
        weg(c, [-3, 1.9, -3.5, -2.8, 0.6, -3.1, 3.2, -2.7, 4, -1.7, 6.8, -2.2, 7.3, -0.6, 7.3, 0.9, 5.6, 0.9, 2, 1.3, -3, 1.9]);
        c.fill();
        c.fillStyle = '#d3202f';
        weg(c, [-2.6, 1.5, -3, -2.4, 0.6, -2.7, 3, -2.3, 3.9, -1.3, 6.5, -1.8, 6.9, -0.5, 6.9, 0.5, 5.5, 0.5, 2, 0.9, -2.6, 1.5]);
        c.fill();
        c.fillStyle = '#fff';
        for (const q of [3.1, 4.5, 5.7]) {
          poly(c, [
            [q - 0.32, 0.5],
            [q, 1.6],
            [q + 0.32, 0.45]
          ]);
          c.fill();
        }
        c.fillStyle = '#ffe14d';
        c.beginPath();
        c.ellipse(1.5, -1.15, 0.95, 0.72, -0.15, 0, TAU);
        c.fill();
        c.fillStyle = '#120404';
        c.beginPath();
        c.ellipse(1.75, -1.1, 0.26, 0.62, 0, 0, TAU);
        c.fill();
        c.strokeStyle = '#5c0a10';
        c.lineWidth = 0.5;
        c.beginPath();
        c.moveTo(0.3, -2.1);
        c.lineTo(2.7, -1.7);
        c.stroke();
        c.strokeStyle = '#ffd98a';
        c.lineWidth = 0.8;
        for (const k of [0, 1]) {
          c.beginPath();
          c.moveTo(-0.6 - k, -2.3);
          c.quadraticCurveTo(-2.5 - k, -4, -4.6 - k * 0.6, -4.7 + k * 0.9);
          c.stroke();
        }
        c.restore();
      };
      return (c, t, dt) => {
        const an = fenster(t, 0, 7.2, 0.4, 0.6);
        dunkel(c, E, '26,6,4', 0.56 * an);
        for (const n of NEB) rauch(c, (n.x + t * n.v + W) % W, n.y, n.r, '#5a2a24', 0.42 * an, n.p + t * 0.1);
        ruf('b', t, 0.2, 'blick', { x: W, y: 4 * u });
        ruf('b2', t, 0.9, 'blick', { x: 0, y: H * 0.5 });
        ruf('b3', t, 1.7, 'blick', { x: W, y: H * 0.5 });
        ruf('b4', t, 2.15, 'blick', { x: X, y: KY });
        ruf('f', t, 0.35, 'gefuehl', { k: 'wow', ms: 1700 });
        for (let i = 0; i < 7; i++) ruf('g' + i, t, 0.2 + i * 0.26, 'beben', { s: 0.22 * u, ms: 200 });
        ruf('r', t, BR, 'beben', { s: 1.5 * u, ms: 620 });
        ruf('rh', t, BR, 'huepf', { x: X, y: KY, h: 3.5 * u, ms: 560 });
        ruf('rf', t, BR, 'gefuehl', { k: '😱', ms: 700 });
        const fw = t < FEU ? 0 : inout((t - FEU) / (FEE - FEU)),
          winkel = mix(Math.PI * 1.02, -0.02, fw),
          feuer = fenster(t, FEU, FEE, 0.12, 0.15);
        for (const s of E.seats) {
          let a = Math.atan2(s.y - KY - 5 * u, s.x - X);
          if (a < -1) a += TAU;
          a = clamp(a, 0.02, Math.PI);
          const at = FEU + (FEE - FEU) * clamp(1 - a / Math.PI, 0.06, 0.94);
          ruf('k' + s.i, t, at, 'farbe', { i: s.i, f: 'brightness(.34) sepia(.7) saturate(1.600) contrast(1.300)', ms: (WEG + 0.7 - at) * 1000 });
          ruf('e' + s.i, t, at, 'gefuehl', { i: s.i, k: '🥵', ms: 1900 });
        }
        for (let i = 0; i < 6; i++) ruf('fb' + i, t, FEU + i * 0.27, 'beben', { s: 0.35 * u, ms: 230 });
        // Leib: Kette aus Schuppen, vorn größer
        const kl = Math.min(GES, GES * inout((t - 0.12) / (DA - 0.12)) * 1.001),
          loes = clamp((t - WEG) / 0.75),
          ganz = [];
        for (let i = 0; i < N; i++) {
          const l = kl - i * D;
          if (l < 0) break;
          const s = anteil(l),
            [x, y] = weg2(s),
            w = Math.sin(t * 3.2 - i * 0.35) * 0.5 * u;
          ganz.push([x + w * 0.4, y + w, i]);
        }
        const dick = (i, y) =>
            (1.75 + 1.9 * clamp(y / H)) * u * (i < 5 ? 0.85 + i * 0.03 : i > N * 0.55 ? Math.max(0.12, 1 - (i - N * 0.55) / (N * 0.45)) ** 0.75 : 1),
          raus = i => (loes > 0 ? clamp(1 - (loes * 1.35 - (1 - i / N) * 0.35) * 4) : 1),
          hinten = p => p[1] < H * 0.3,
          teil = f => {
            const L = ganz.filter(f);
            for (let z = L.length - 1; z >= 0; z--) {
              const [x, y, i] = L[z],
                a = raus(i);
              if (a <= 0 || i < 1) continue;
              const v = ganz[i - 1],
                w = dick(i, y),
                an2 = Math.atan2(v[1] - y, v[0] - x),
                up = Math.cos(an2) >= 0 ? -1 : 1;
              c.globalAlpha = a;
              if (i % 2 === 0) {
                c.save();
                c.translate(x, y);
                c.rotate(an2);
                c.fillStyle = '#ffb52e';
                poly(c, [
                  [1.2 * w * 0.5, up * w * 0.7],
                  [-0.9 * w * 0.5, up * w * 1.65],
                  [-1 * w * 0.6, up * w * 0.65]
                ]);
                c.fill();
                c.restore();
              }
              c.fillStyle = '#4a060c';
              c.beginPath();
              c.arc(x, y, w * 1.1, 0, TAU);
              c.fill();
            }
            for (let z = L.length - 1; z >= 0; z--) {
              const [x, y, i] = L[z],
                a = raus(i);
              if (a <= 0) continue;
              const v = ganz[Math.max(0, i - 1)],
                w = dick(i, y),
                an2 = i ? Math.atan2(v[1] - y, v[0] - x) : 0,
                up = Math.cos(an2) >= 0 ? 1 : -1;
              c.globalAlpha = a;
              c.drawImage(
                pic('schuppe' + (i % 3), 80, 80, k => {
                  k.translate(40, 40);
                  k.fillStyle = rad(k, -8, -14, 2, 48, [
                    [0, ['#ff7a55', '#f2553c', '#e8402f'][i % 3]],
                    [0.5, ['#d3202f', '#c81c2c', '#bd182a'][i % 3]],
                    [1, '#7a0d18']
                  ]);
                  k.beginPath();
                  k.arc(0, 0, 38, 0, TAU);
                  k.fill();
                }),
                x - w,
                y - w,
                2 * w,
                2 * w
              );
              c.save();
              c.translate(x, y);
              c.rotate(an2);
              c.fillStyle = '#ffc757';
              c.beginPath();
              c.ellipse(0, up * w * 0.58, w * 0.62, w * 0.36, 0, 0, TAU);
              c.fill();
              c.strokeStyle = '#ff9a7a90';
              c.lineWidth = w * 0.1;
              for (const q of [-0.45, 0.1]) {
                c.beginPath();
                c.arc(q * w * 0.4, up * w * q - up * w * 0.15, w * 0.42, Math.PI * 0.6, Math.PI * 1.4);
                c.stroke();
              }
              c.restore();
            }
            c.globalAlpha = 1;
          };
        if (loes > 0)
          for (const p of ganz) {
            const a = raus(p[2]);
            if (a > 0.05 && a < 0.95 && Math.random() < 9 * dt)
              G.neu({
                x: p[0],
                y: p[1],
                vx: R(-9, 9) * u,
                vy: -R(4, 20) * u,
                l: R(0.5, 1.1),
                s: R(0.5, 1.2) * u,
                c: any(['#ffd24d', '#ff8a2a', '#ff4a2a'])
              });
          }
        teil(hinten);
        teil(p => !hinten(p));
        if (ganz.length && t < DA + 0.02) {
          const [x, y] = ganz[0],
            v = ganz[Math.min(2, ganz.length - 1)];
          seite(c, x, y, Math.atan2(y - v[1], x - v[0]), (0.8 + (0.55 * y) / H) * u, t);
        }
        // Der Kopf von vorn
        const kq = back((t - DA) / 0.38),
          ka = t > DA ? 1 - clamp((t - WEG - 0.35) / 0.4) : 0;
        if (ka > 0) {
          const br = Math.sin(clamp((t - BR + 0.1) / 0.85) * Math.PI),
            maul = Math.max(br * 0.9, feuer, 0.75 * fenster(t, PERL - 0.12, PERL + 0.25, 0.1, 0.15)),
            blick = feuer > 0 ? Math.cos(winkel) : 0,
            x = X + blick * 3 * u + (t > WEG ? 0 : Math.sin(t * 1.7) * 0.8 * u),
            y = KY + Math.sin(t * 2.3) * 0.5 * u - (br * 1 + 0) * u,
            s = 25 * u * kq * (1 + br * 0.1),
            z = s / 560,
            lu = clamp((t - BR - 0.5) / 0.5) * clamp((FEU - t) * 10);
          c.save();
          c.globalAlpha = ka;
          c.translate(x, y);
          c.rotate(blick * -0.1 + (br > 0 ? R(-0.012, 0.012) * br * 3 : 0));
          c.scale(z, z);
          if (maul > 0.02) {
            c.fillStyle = '#1a0204';
            c.beginPath();
            c.ellipse(0, 96 + maul * 46, 70, 24 + maul * 60, 0, 0, TAU);
            c.fill();
            c.fillStyle = rad(c, 0, 110 + maul * 40, 4, 80, [
              [0, feuer > 0 || lu > 0 ? '#fff6c0' : '#c2262a'],
              [0.4, feuer > 0 || lu > 0 ? '#ff9a2a' : '#7a0d18'],
              [1, '#3a040800']
            ]);
            c.beginPath();
            c.ellipse(0, 106 + maul * 46, 58, 14 + maul * 52, 0, 0, TAU);
            c.fill();
          }
          c.drawImage(kiefer, -130, 62 + maul * 78);
          c.drawImage(kopf, -280, -250);
          for (const s2 of [-1, 1]) {
            c.save();
            c.scale(s2, 1);
            const li = t % 2.3 > 2.2 ? 0.15 : 1;
            c.fillStyle = rad(c, 68, -34, 2, 34, [
              [0, '#fffbd0'],
              [0.45, '#ffd21f'],
              [1, '#ff7a00']
            ]);
            c.beginPath();
            c.ellipse(68, -34, 29, 20 * li, -0.22, 0, TAU);
            c.fill();
            c.fillStyle = '#120404';
            c.beginPath();
            c.ellipse(68 + s2 * blick * 9, -34, 6, 18 * li, 0, 0, TAU);
            c.fill();
            c.strokeStyle = '#ffb52e';
            c.lineWidth = 7;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(58, 88);
            c.bezierCurveTo(130, 96 + Math.sin(t * 5) * 14, 170, 150, 236 + Math.sin(t * 4) * 14, 118 + Math.sin(t * 5 + 1) * 30);
            c.stroke();
            c.restore();
          }
          c.restore();
          add(c, () => {
            for (const s2 of [-1, 1]) glow(c, x + s2 * 68 * z, y - 34 * z, 3.6 * u, '#ffc21f', 0.7 * ka);
            if (lu > 0)
              for (let i = 0; i < 9; i++) {
                const a = R(0, TAU),
                  r = R(3, 16) * u * (1 - lu * 0.5);
                glow(c, x + Math.cos(a) * r, y + 5 * u + Math.sin(a) * r, 0.7 * u, '#ffb03a', lu);
              }
            if (t > DA && t < DA + 0.3) glow(c, x, y, 30 * u, '#ffcf8a', 1 - (t - DA) / 0.3);
          });
          for (let i = 0; i < 4; i++) welle(c, x, y + 4 * u, (t - BR - i * 0.1) / 0.6, 64 * u, 1.5 * u, '#ffd0a0', 0.7);
          if (feuer > 0) {
            const mx = x,
              my = y + 5.5 * u;
            for (let n = 210 * dt + Math.random(); n >= 1; n--) {
              const a = winkel + R(-0.17, 0.17),
                v = R(70, 125);
              F.neu({
                x: mx + Math.cos(a) * 2 * u,
                y: my + Math.sin(a) * 1.5 * u,
                vx: Math.cos(a) * v * u,
                vy: Math.sin(a) * v * 0.75 * u,
                d: 1.3,
                g: -14 * u,
                l: R(0.4, 0.85),
                s: R(1.5, 3) * u
              });
            }
          }
          // Perle fliegt zum Gewinner
          const p = (t - PERL) / (TREF - PERL);
          if (p > 0 && p < 1) {
            const e = inout(p),
              px = mix(x, E.x, e),
              py = mix(y + 6 * u, E.y, e) - Math.sin(e * Math.PI) * 5 * u;
            add(c, () => glow(c, px, py, 9 * u, '#ffe08a', 0.9));
            c.fillStyle = rad(c, px - 0.8 * u, py - 0.8 * u, 0, 3.4 * u, [
              [0, '#ffffff'],
              [0.4, '#ffe58a'],
              [1, '#c98516']
            ]);
            c.beginPath();
            c.arc(px, py, 2.4 * u, 0, TAU);
            c.fill();
            if (Math.random() < 50 * dt) G.neu({ x: px, y: py, vx: R(-4, 4) * u, vy: R(-4, 4) * u, l: 0.5, s: R(0.5, 1) * u, c: '#ffe08a' });
          }
        }
        add(c, () => {
          F.step(dt, (p, q) => {
            glow(c, p.x, p.y, p.s * (1 + q * 2.9), q < 0.12 ? '#ffe48a' : q < 0.4 ? '#ff8a1a' : '#c4240e', (1 - q) * 0.5);
          });
          G.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 1.7, p.c, 1 - q));
          if (feuer > 0) {
            glow(c, X + Math.cos(winkel) * 26 * u, KY + 8 * u + Math.sin(winkel) * 16 * u, 34 * u, '#ff7a1f', 0.45 * feuer);
          }
          for (const s of E.seats) {
            let a = Math.atan2(s.y - KY - 5 * u, s.x - X);
            if (a < -1) a += TAU;
            const at = FEU + (FEE - FEU) * clamp(1 - clamp(a, 0.02, Math.PI) / Math.PI, 0.06, 0.94),
              q = t - at;
            if (q > 0 && q < 2.2)
              for (let i = 0; i < 5; i++) {
                const z = (t * 1.7 + i / 5 + s.i) % 1;
                glow(
                  c,
                  s.x + Math.sin(i * 7 + t * 6) * 2.6 * u,
                  s.y + 1 * u - z * 9 * u,
                  (2.3 - z * 1.6) * u,
                  z < 0.4 ? '#ffd24d' : '#ff5a1f',
                  0.8 * (1 - z) * clamp((2.2 - q) * 1.5)
                );
              }
          }
          const k = t - TREF;
          if (k > 0) {
            glow(c, E.x, E.y, 40 * u, '#ffe9a8', clamp(1 - k / 0.45));
            strahlen(c, E.x, E.y, 18, 46 * u, 0.06, '#ffd24d', 0.7 * clamp(1.3 - k), t);
          }
        });
        welle(c, E.x, E.y, (t - TREF) / 0.6, 46 * u, 2.6 * u, '#ffe08a');
        if (t > TREF)
          for (let i = 0; i < 26; i++) {
            const k = t - TREF,
              a = (i / 26) * TAU + i,
              r = Math.sin(clamp(k / 1.1) * Math.PI) * (9 + (i % 5) * 2.6) * u,
              al = clamp((1.15 - k) * 5);
            if (al > 0)
              chip3(
                c,
                E.x + Math.cos(a) * r * 1.4,
                E.y + Math.sin(a) * r * 0.8 - Math.sin(clamp(k / 1.1) * Math.PI) * 4 * u,
                1.6 * u,
                CH[i % 5],
                k * 9 + i,
                al
              );
          }
        schein(c, E, fenster(t, TREF, 7.5, 0.15, 0.7));
      };
    }
  };

  /* ---------- Krake: das Wasser steigt, der Tisch schaukelt, Fangarme packen die Mitspieler, Tinte klatscht auf die Scheibe ---------- */
  FX.fx_kraken = {
    ms: 7200,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 5 * u,
        ruf = rufer(E),
        AUF = 1.3,
        GRIFF = 2.25,
        SCHLAG = 3.95,
        SINK = 5.5,
        TP = teile(),
        BL = teile(),
        N = 40,
        ZIEL = (
          E.seats.length
            ? E.seats
            : [
                [14, 14],
                [30, 8],
                [70, 8],
                [86, 14]
              ].map(([x, y], i) => ({ i, x: (x / 100) * W, y: (y / 46) * H, n: 1 }))
        ).slice(0, 7),
        puste = (n, dt, f) => {
          for (let k = n * dt + Math.random(); k >= 1; k--) f();
        };
      // Arme: erst greifen sie nach den Mitspielern, zwei freie stehen vorn; alle schlagen gemeinsam auf den Tisch
      const ARM = ZIEL.map((z, i) => ({
        z,
        bx: X + clamp((z.x - X) * 0.42, -21 * u, 21 * u),
        at: AUF - 0.15 + i * 0.07,
        w: 1.9 * u,
        s: z.x < X ? -1 : 1,
        p: i * 1.7,
        hin: GRIFF + i * 0.09
      })).concat(
        [-1, 1].map((s, i) => ({
          z: { x: X + s * 25 * u, y: 15 * u, frei: 1 },
          bx: X + s * 13 * u,
          at: AUF + 0.05 + i * 0.1,
          w: 2.3 * u,
          s,
          p: i * 2 + 1,
          hin: GRIFF
        }))
      );
      const KLECKS = [
          [0.19, 0.3, 6.5],
          [0.82, 0.24, 7.5],
          [0.66, 0.74, 5],
          [0.3, 0.8, 4.5],
          [0.08, 0.68, 4],
          [0.93, 0.64, 5],
          [0.7, 0.06, 3.5]
        ].map(([x, y, r], i) => ({
          x: x * W,
          y: y * H,
          r: r * u,
          at: SCHLAG + 0.16 + i * 0.035,
          z: many(13, () => R(0.72, 1.2)),
          t: many(9, () => [R(0, TAU), R(1.05, 1.9), R(0.05, 0.19)]),
          l: many(4, k => [(k - 1.5) * 0.38 + R(-0.1, 0.1), R(0.5, 2), R(0.07, 0.13)])
        })),
        CH2 = many(46, i => ({
          a: R(-Math.PI * 0.95, -Math.PI * 0.05),
          v: R(16, 44) * u,
          c: CH[i % 5],
          p: R(0, 6),
          at: SCHLAG + R(0, 0.12),
          z: R(-7, 7)
        }));
      const kopf = pic('krakenkopf2', 520, 800, c => {
        c.translate(260, 290);
        const mantel = k => {
          c.beginPath();
          c.moveTo(0, -272 * k);
          c.bezierCurveTo(150 * k, -272 * k, 222 * k, -130 * k, 192 * k, 10);
          c.bezierCurveTo(180 * k, 80, 146, 130, 156, 250);
          c.bezierCurveTo(164, 350, 210, 420, 250, 510);
          c.lineTo(-250, 510);
          c.bezierCurveTo(-210, 420, -164, 350, -156, 250);
          c.bezierCurveTo(-146, 130, -180 * k, 80, -192 * k, 10);
          c.bezierCurveTo(-222 * k, -130 * k, -150 * k, -272 * k, 0, -272 * k);
          c.closePath();
        };
        c.fillStyle = '#1d0b38';
        mantel(1.035);
        c.fill();
        c.fillStyle = rad(c, -70, -120, 20, 420, [
          [0, '#d59cf6'],
          [0.3, '#9a52d2'],
          [0.7, '#5b2a96'],
          [1, '#2e1258']
        ]);
        mantel(1);
        c.fill();
        c.save();
        mantel(1);
        c.clip();
        for (let i = 0; i < 46; i++) {
          const a = i * 2.399,
            r = 30 + i * 5.2,
            x = Math.cos(a) * r * 0.9,
            y = -110 + Math.sin(a) * r;
          if (Math.abs(x) < 130 && y > -20 && y < 90) continue;
          c.fillStyle = i % 3 ? '#4a1f80a0' : '#c88af080';
          c.beginPath();
          c.ellipse(x, y, 7 + (i % 4) * 4, 5 + (i % 4) * 3.5, a, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#ffffff30';
        c.beginPath();
        c.ellipse(-84, -170, 44, 74, 0.55, 0, TAU);
        c.fill();
        c.restore();
        c.strokeStyle = '#2a1050';
        c.lineWidth = 7;
        c.lineCap = 'round';
        for (const y of [92, 108]) {
          c.beginPath();
          c.moveTo(-60, y);
          c.quadraticCurveTo(0, y + 16, 60, y);
          c.stroke();
        }
        c.strokeStyle = '#f0b8e080';
        c.lineWidth = 6;
        c.beginPath();
        c.moveTo(-26, -214);
        c.lineTo(-58, -132);
        c.moveTo(-60, -196);
        c.lineTo(-22, -152);
        c.stroke();
      });
      const wy = (x, t, L) => L + Math.sin(x / (9 * u) + t * 2.6) * 0.9 * u + Math.sin(x / (4.3 * u) - t * 3.7) * 0.4 * u,
        wasser = (c, t, L, a, col) => {
          c.globalAlpha = a;
          c.fillStyle = lin(c, 0, L - 2 * u, 0, H, col);
          c.beginPath();
          c.moveTo(0, H + 2);
          for (let x = 0; x <= W + 2 * u; x += 2 * u) c.lineTo(x, wy(x, t, L));
          c.lineTo(W + 2 * u, H + 2);
          c.fill();
          c.globalAlpha = 1;
        };
      const linie = (A, t) => {
        const up = back((t - A.at) / 0.75) * (1 - rein((t - SINK - 0.1) / 0.6)),
          g = inout((t - A.hin) / 0.42) * (1 - inout((t - SCHLAG + 0.55) / 0.3)),
          holt = inout((t - SCHLAG + 0.5) / 0.34) * (1 - rein((t - SCHLAG + 0.14) / 0.14)),
          hau = rein((t - SCHLAG + 0.14) / 0.14) * (1 - inout((t - SCHLAG - 0.45) / 0.6)),
          wed = 1 - clamp(g + holt + hau),
          b = [A.bx, Y + 9 * u],
          sw = Math.sin(t * 2.3 + A.p),
          frei = [A.bx + A.s * (6 + 2.5 * sw) * u, Y - (19 + 2 * Math.cos(t * 1.9 + A.p)) * u],
          zi = [A.z.x + (A.z.frei ? sw * 2 * u : 0), A.z.y + 1 * u],
          ho = [A.bx + A.s * 7 * u, 3 * u],
          hu = [X + (A.bx - X) * 1.15, Y + 4 * u],
          sum = g + holt + hau + wed || 1,
          z = [0, 1].map(k => (frei[k] * wed + zi[k] * g + ho[k] * holt + hu[k] * hau) / sum),
          end = [b[0] + (z[0] - b[0]) * up, b[1] + (z[1] - b[1]) * up],
          m1 = [b[0] + A.s * 1.5 * u * up, b[1] - 13 * u * up],
          m2 = [end[0] - A.s * mix(9, 4, g) * u * (1 - hau * 0.6), end[1] - mix(1, 5, g) * u * up - hau * 15 * u],
          P = [];
        for (let i = 0; i <= N; i++) {
          const q = i / N,
            k = 1 - q,
            wob = Math.sin(q * 7 - t * 5 + A.p) * 0.9 * u * q * (1 - hau);
          P.push([
            k * k * k * b[0] + 3 * k * k * q * m1[0] + 3 * k * q * q * m2[0] + q * q * q * end[0] + wob,
            k * k * k * b[1] + 3 * k * k * q * m1[1] + 3 * k * q * q * m2[1] + q * q * q * end[1] + wob * 0.5,
            A.w * (1 - q * 0.62) * clamp(up * 1.5)
          ]);
        }
        const M = 22,
          e = P[N],
          v = P[N - 2],
          a0 = Math.atan2(e[1] - v[1], e[0] - v[0]),
          r = mix(1.7, 3.9, g) * u * up;
        let a = a0,
          x = e[0],
          y = e[1];
        const dreh = A.s * mix(0.2, 0.33, g);
        for (let i = 1; i <= M; i++) {
          const q = i / M;
          x += Math.cos(a) * r * 0.33 * (1 - q * 0.45);
          y += Math.sin(a) * r * 0.33 * (1 - q * 0.45) * mix(1, 0.8, g);
          a += dreh * (1 + q * 0.7) * (1 - hau * 0.85);
          P.push([x, y, A.w * 0.38 * (1 - q * 0.82) * clamp(up * 1.5)]);
        }
        return P;
      };
      const male = (c, P, A) => {
        const n = P.length;
        for (const [o, col] of [
          [0.36, '#1d0b38'],
          [0, null]
        ])
          for (let i = 0; i < n; i++) {
            const [x, y, w] = P[i];
            if (w < 0.05) continue;
            c.fillStyle = col || `hsl(${277 - i * 0.7},${55 + i * 0.4}%,${32 + i * 0.55}%)`;
            c.beginPath();
            c.arc(x, y, w + o * u * Math.min(1, w / u), 0, TAU);
            c.fill();
          }
        c.fillStyle = '#ffffff22';
        for (let i = 0; i < n - 8; i += 1) {
          const [x, y, w] = P[i];
          c.beginPath();
          c.arc(x - w * 0.35, y - w * 0.35, w * 0.28, 0, TAU);
          c.fill();
        }
        for (let i = 3; i < n - 2; i += 2) {
          const [x, y, w] = P[i],
            v = P[i - 1],
            a = Math.atan2(y - v[1], x - v[0]) + (A.s * Math.PI) / 2,
            k = w * 0.6;
          c.fillStyle = '#f7bfe2';
          c.beginPath();
          c.arc(x + Math.cos(a) * k, y + Math.sin(a) * k, w * 0.34, 0, TAU);
          c.fill();
          c.fillStyle = '#a5458f';
          c.beginPath();
          c.arc(x + Math.cos(a) * k, y + Math.sin(a) * k, w * 0.15, 0, TAU);
          c.fill();
        }
      };
      return (c, t, dt) => {
        const da = fenster(t, 0, 6.9, 0.3, 0.7),
          L = H + 3 * u - (H - 21 * u) * inout((t - 0.1) / 1.15) * (1 - inout((t - SINK - 0.15) / 1.05)),
          nass = clamp((H - L) / (10 * u));
        dunkel(c, E, '3,14,38', 0.6 * da);
        ruf('b', t, 0.3, 'blick', { x: X, y: Y });
        ruf('k', t, 0.35, 'kipp', { a: 0.06, ms: 3300, n: 3 });
        ruf('f', t, 0.7, 'gefuehl', { k: 'wow', ms: 1100 });
        ruf('a', t, AUF, 'beben', { s: 1.3 * u, ms: 650 });
        ruf('an', t, AUF + 0.15, 'gefuehl', { k: '😱', ms: 1300 });
        for (let i = 0; i < 5; i++) ruf('z' + i, t, GRIFF + 0.42 + i * 0.22, 'huepf', { x: X, y: 0, h: (i % 2 ? 1.6 : 2.5) * u, ms: 210 });
        ruf('s', t, SCHLAG, 'beben', { s: 2.3 * u, ms: 700 });
        ruf('sh', t, SCHLAG, 'huepf', { x: X, y: Y, h: 5 * u, ms: 620 });
        ruf('t', t, SCHLAG + 0.3, 'gefuehl', { k: '😵', ms: 1700 });
        ruf('tf', t, SCHLAG + 0.3, 'farbe', { f: 'brightness(.55) hue-rotate(40deg) saturate(1.300)', ms: 1900 });
        wasser(
          c,
          t * 0.8 + 2,
          L - 1.6 * u,
          (E.watt ? 0.62 : 0.5) * da,
          E.watt
            ? [
                [0, '#ffc23a'],
                [0.5, '#d98a14'],
                [1, '#8a4a06']
              ]
            : [
                [0, '#2f8fc8'],
                [0.5, '#0f4a86'],
                [1, '#04163a']
              ]
        );
        // Strudel und Augen unter Wasser, bevor er auftaucht
        const vor = fenster(t, 0.55, AUF + 0.1, 0.25, 0.15);
        if (vor > 0) {
          c.save();
          c.translate(X, Y + 5 * u);
          c.scale(1, 0.34);
          for (let i = 0; i < 6; i++) {
            c.globalAlpha = vor * 0.5;
            c.strokeStyle = i % 2 ? '#9fe0ff' : '#0b2c5c';
            c.lineWidth = 1 * u;
            c.beginPath();
            c.arc(0, 0, (4 + i * 3.2) * u, t * 6 + i, t * 6 + i + 4.2);
            c.stroke();
          }
          c.restore();
          c.globalAlpha = 1;
          add(c, () => {
            for (const s of [-1, 1]) glow(c, X + s * 5 * u, Y + 3 * u, 6 * u * vor, '#ffb52e', 0.9 * vor);
          });
        }
        const LL = ARM.map(A => [A, t > A.at ? linie(A, t) : null]);
        LL.forEach(([A, P]) => {
          if (P && !A.z.frei) male(c, P, A);
        });
        // Kopf taucht auf
        const hq = back((t - AUF) / 0.55) * (1 - rein((t - SINK) / 0.7));
        if (hq > 0.01) {
          const wut = fenster(t, GRIFF, SCHLAG + 0.2, 0.2, 0.3),
            hh = 27 * u,
            hy =
              Y
              + 12 * u
              - hq * 17.5 * u
              + Math.sin(t * 2.4) * 0.6 * u
              - inout((t - SCHLAG + 0.5) / 0.3) * (1 - rein((t - SCHLAG + 0.12) / 0.12)) * 4 * u,
            z = hh / 600;
          c.save();
          c.beginPath();
          c.rect(X - 24 * u, -20 * u, 48 * u, Y + 10 * u + 20 * u);
          c.clip();
          c.translate(X, hy);
          c.rotate(Math.sin(t * 1.7) * 0.04);
          c.scale(z * (1 + 0.02 * Math.sin(t * 5)), z * (1 - 0.02 * Math.sin(t * 5)));
          c.drawImage(kopf, -260, -290);
          if (E.watt) c.drawImage(BY.hut(), -172, -418, 344, 264);
          const lx = clamp((E.x - X) / (30 * u), -1, 1) * (t > SCHLAG + 0.3 ? 1 : Math.sin(t * 2.6)) * 13,
            bl = t % 1.9 > 1.78 ? 0.12 : 1;
          for (const s of [-1, 1]) {
            c.fillStyle = '#2a1050';
            c.beginPath();
            c.ellipse(s * 82, 26, 66, 62, 0, 0, TAU);
            c.fill();
            c.fillStyle = rad(c, s * 82 - 10, 14, 4, 62, [
              [0, '#fff9d8'],
              [1, '#ffe07a']
            ]);
            c.beginPath();
            c.ellipse(s * 82, 26, 57, 53 * bl, 0, 0, TAU);
            c.fill();
            c.fillStyle = rad(c, s * 82 + lx, 28, 4, 40, [
              [0, '#ffc83a'],
              [1, '#e2700a']
            ]);
            c.beginPath();
            c.ellipse(s * 82 + lx, 28, 36, 36 * bl, 0, 0, TAU);
            c.fill();
            c.fillStyle = '#160a22';
            c.beginPath();
            c.ellipse(s * 82 + lx * 1.3, 28, 28, (12 + 3 * Math.sin(t * 3)) * bl, 0, 0, TAU);
            c.fill();
            c.fillStyle = '#ffffffd0';
            c.beginPath();
            c.arc(s * 82 + lx - 14, 12, 8 * bl, 0, TAU);
            c.fill();
            c.fillStyle = '#6b32ab';
            c.beginPath();
            c.moveTo(s * 10, -30 + wut * 34);
            c.quadraticCurveTo(s * 80, -66 + wut * 26, s * 160, -44);
            c.lineTo(s * 150, -10);
            c.quadraticCurveTo(s * 82, -34 + wut * 26, s * 14, 4 + wut * 24);
            c.fill();
            c.strokeStyle = '#2a1050';
            c.lineWidth = 7;
            c.stroke();
          }
          if (t > SCHLAG + 0.5) {
            c.strokeStyle = '#2a1050';
            c.lineWidth = 11;
            c.lineCap = 'round';
            c.beginPath();
            c.arc(0, 112, 42, 0.25, Math.PI - 0.25);
            c.stroke();
          }
          c.restore();
        }
        LL.forEach(([A, P]) => {
          if (P && A.z.frei) {
            male(c, P, A);
            const [x, y] = P.reduce((a, b) => (b[2] >= 0.05 ? b : a));
            if (E.watt)
              put(
                c,
                BY.krug(),
                x + A.s * 0.6 * u,
                y - 2.4 * u,
                7.4 * u,
                A.s * 0.12 + Math.sin(t * 3 + A.p) * 0.1,
                A.s < 0 ? -1 : 1,
                1,
                hq > 0.3 ? 1 : 0
              );
          }
        });
        // Chips, die er den Mitspielern abnimmt, und alles, was beim Schlag hochfliegt
        for (const A of ARM)
          if (!A.z.frei)
            for (let i = 0; i < 4; i++) {
              const q = (t - A.hin - 0.5 - i * 0.16) / 0.75;
              if (q <= 0 || q > 1.3) continue;
              const p = Math.min(1, q);
              chip3(
                c,
                mix(A.z.x, X, inout(p)),
                mix(A.z.y, Y + 3 * u, p * p) - Math.sin(p * Math.PI) * 7 * u,
                1.55 * u,
                CH[(i + A.z.i) % 5],
                t * 8 + i,
                clamp((1.3 - q) * 4)
              );
            }
        for (const k of CH2) {
          const q = t - k.at;
          if (q < 0 || q > 1.75) continue;
          const e = inout((q - 0.55) / 0.85),
            fx = X + Math.cos(k.a) * k.v * Math.min(q, 0.9) * 1.1,
            fy = Y + Math.sin(k.a) * k.v * q * 1.2 + 34 * u * q * q;
          chip3(c, mix(fx, E.x + k.z * u, e), mix(fy, E.y + k.z * 0.15 * u, e), 1.6 * u, k.c, k.p + q * 9, clamp((1.75 - q) * 4));
        }
        // Gischt
        if (t > AUF - 0.05 && t < AUF + 0.25)
          puste(260, dt, () =>
            TP.neu({ x: X + R(-9, 9) * u, y: Y + 4 * u, vx: R(-26, 26) * u, vy: -R(16, 48) * u, g: 80 * u, l: R(0.6, 1.3), s: R(0.3, 0.9) * u })
          );
        if (t > SCHLAG && t < SCHLAG + 0.14)
          puste(560, dt, () => {
            const x = R(-26, 26);
            TP.neu({ x: X + x * u, y: Y + 5 * u, vx: x * R(0.5, 2.2) * u, vy: -R(18, 56) * u, g: 80 * u, l: R(0.7, 1.5), s: R(0.3, 1.05) * u });
          });
        if (nass > 0) puste(16, dt, () => BL.neu({ x: R(0, W), y: H, vy: -R(8, 17) * u, l: R(1, 2), s: R(0.3, 0.95) * u, r: R(0, 6) }));
        TP.step(dt, (p, q) => {
          c.globalAlpha = (1 - q) * 0.9;
          c.drawImage(
            pic('tropfen', 40, 40, k => {
              k.fillStyle = rad(k, 14, 13, 1, 20, [
                [0, '#ffffff'],
                [0.5, '#a8e4ff'],
                [1, '#3a9ad8']
              ]);
              k.beginPath();
              k.arc(20, 20, 18, 0, TAU);
              k.fill();
            }),
            p.x - p.s,
            p.y - p.s,
            2 * p.s,
            2 * p.s * clamp(1 + Math.abs(p.vy) / (60 * u), 1, 1.7)
          );
          c.globalAlpha = 1;
        });
        // Wasser vorn mit Schaumkante
        wasser(
          c,
          t,
          L + 9 * u * hq,
          (E.watt ? 0.6 : 0.5) * da,
          E.watt
            ? [
                [0, '#ffe07a'],
                [0.25, '#f5a81c'],
                [1, '#a85c08']
              ]
            : [
                [0, '#4fb6e6'],
                [0.25, '#1b6fae'],
                [1, '#05214e']
              ]
        );
        if (E.watt && nass > 0) {
          const F = L + 9 * u * hq;
          for (const [f, o] of [
            ['#e6d3a4', 0.5 * u],
            ['#fffdf6', 0]
          ]) {
            c.fillStyle = f;
            c.globalAlpha = da * nass;
            c.beginPath();
            for (let i = 0; i * 1.7 * u < W + 3 * u; i++) {
              const x = i * 1.7 * u,
                r = (1 + 0.55 * Math.sin(i * 2.4) + 0.3 * Math.sin(i * 5.1)) * 1.15 * u;
              c.moveTo(x + r, wy(x, t, F) + o);
              c.arc(x, wy(x, t, F) - 0.2 * u + o, r, 0, TAU);
            }
            c.fill();
          }
          c.globalAlpha = 1;
        } // Schaumkrone
        c.lineCap = 'round';
        for (const [o, w, a] of [
          [0, 0.55, 0.9],
          [1.1 * u, 0.3, 0.5]
        ]) {
          c.globalAlpha = a * da * nass;
          c.strokeStyle = '#e8f8ff';
          c.lineWidth = w * u;
          c.beginPath();
          for (let x = 0; x <= W + 2 * u; x += 2 * u) c[x ? 'lineTo' : 'moveTo'](x, wy(x, t, L + 9 * u * hq) + o);
          c.stroke();
        }
        c.globalAlpha = 1;
        BL.step(dt, (p, q) => {
          if (p.y < L + 2 * u) return;
          ring(c, p.x + Math.sin(p.t * 5 + p.r) * u, p.y, p.s, 0.16 * u, '#d8f4ff', 0.8 * (1 - q));
        });
        add(c, () => {
          glow(c, X, Y, 46 * u, '#a8e8ff', clamp(1 - (t - SCHLAG) / 0.3) * (t > SCHLAG ? 0.8 : 0));
          glow(c, E.x, E.y, 20 * u, '#7fd8ff', 0.8 * fenster(t, SCHLAG + 0.8, 6.7, 0.4, 0.7));
          strahlen(c, E.x, E.y, 14, 36 * u, 0.07, '#7fd8ff', 0.5 * fenster(t, SCHLAG + 1, 6.5, 0.4, 0.8), t * 0.7);
        });
        for (let i = 0; i < 3; i++) welle(c, X, Y + 5 * u, (t - SCHLAG - i * 0.13) / 0.8, 62 * u, 2.6 * u, '#d8f6ff', 0.42);
        welle(c, E.x, E.y, (t - SCHLAG - 1.2) / 0.6, 30 * u, 1.8 * u, '#8fe6ff');
        // Tinte läuft an der Scheibe herunter
        for (const k of KLECKS) {
          const q = t - k.at;
          if (q < 0) continue;
          const g = back(q / 0.22),
            a = clamp((6.3 - t) * 1.3) * 0.94,
            l = ease(q / 2.2);
          if (a <= 0) continue;
          c.globalAlpha = a;
          c.fillStyle = '#150f38';
          c.beginPath();
          const n = k.z.length;
          for (let i = 0; i <= n; i++) {
            const a0 = ((i % n) / n) * TAU,
              r0 = k.r * g * k.z[i % n],
              r1 = k.r * g * (k.z[i % n] + k.z[(i + 1) % n]) * 0.4;
            i
              ? c.quadraticCurveTo(
                  k.x + Math.cos(a0 - (0.5 / n) * TAU) * r1,
                  k.y + Math.sin(a0 - (0.5 / n) * TAU) * r1,
                  k.x + Math.cos(a0) * r0,
                  k.y + Math.sin(a0) * r0
                )
              : c.moveTo(k.x + Math.cos(a0) * r0, k.y + Math.sin(a0) * r0);
          }
          c.fill();
          for (const [b, d, s] of k.t) {
            c.beginPath();
            c.arc(k.x + Math.cos(b) * k.r * d * g, k.y + Math.sin(b) * k.r * d * g, k.r * s, 0, TAU);
            c.fill();
          }
          for (const [x, y, w] of k.l) {
            const h = k.r * (0.6 + y * 1.3 * l);
            c.beginPath();
            c.roundRect(k.x + x * k.r - w * k.r, k.y, 2 * w * k.r, h, w * k.r);
            c.arc(k.x + x * k.r, k.y + h, w * k.r * 1.45, 0, TAU);
            c.fill();
          }
          c.fillStyle = '#8a7ae050';
          c.beginPath();
          c.ellipse(k.x - k.r * 0.3, k.y - k.r * 0.35, k.r * 0.28 * g, k.r * 0.13 * g, -0.6, 0, TAU);
          c.fill();
          c.globalAlpha = 1;
        }
      };
    }
  };

  /* ---------- Phönix: ein glühendes Ei zerspringt, er steigt auf, rauscht dicht an der Scheibe vorbei und verbrennt zu Flügeln am Gewinner ---------- */
  FX.fx_phoenix = {
    ms: 7600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 5 * u,
        ruf = rufer(E),
        PLATZ = 1.5,
        OBEN = 13 * u,
        FLUG = 2.95,
        NAH = 3.3,
        STURZ = 4.45,
        TREF = 5,
        GLUT = teile(),
        SCH = teile(),
        FED = teile(),
        sd = E.x >= X ? 1 : -1,
        sog = many(70, () => ({ a: R(0, TAU), r: R(16, 54) * u, at: R(0, 1.05), s: R(0.6, 1.5) * u })),
        RISS = many(7, i => {
          let x = R(-0.35, 0.35),
            y = R(-0.5, 0.3);
          return { at: 0.45 + i * 0.14, p: many(6, k => [(x += R(-0.17, 0.17)), (y += (i % 2 ? 0.13 : -0.13) * R(0.5, 1.3))]) };
        }),
        puste = (n, dt, f) => {
          for (let k = n * dt + Math.random(); k >= 1; k--) f();
        };
      const fpic = (k, a, b, z) =>
          pic('pf' + k, 64, 240, (c, w, h) => {
            c.fillStyle = lin(c, 0, h, 0, 0, [
              [0, a],
              [0.55, b],
              [1, z]
            ]);
            c.beginPath();
            c.moveTo(w / 2, h);
            c.bezierCurveTo(w * 0.02, h * 0.72, 0, h * 0.2, w / 2, 0);
            c.bezierCurveTo(w, h * 0.2, w * 0.98, h * 0.72, w / 2, h);
            c.fill();
            c.strokeStyle = '#fff3b0b0';
            c.lineWidth = 3;
            c.beginPath();
            c.moveTo(w / 2, h);
            c.lineTo(w / 2, h * 0.1);
            c.stroke();
            c.strokeStyle = '#7a120840';
            c.lineWidth = 2;
            for (let i = 2; i < 10; i++) {
              c.beginPath();
              c.moveTo(w / 2, (h * i) / 11);
              c.lineTo(w * 0.14, (h * (i - 0.9)) / 11);
              c.moveTo(w / 2, (h * i) / 11);
              c.lineTo(w * 0.86, (h * (i - 0.9)) / 11);
              c.stroke();
            }
          }),
        F1 = fpic(1, '#ffcf4a', '#f2521c', '#9e0f22'),
        F2 = fpic(2, '#ffe27a', '#ff8a24', '#e23a1a'),
        F3 = fpic(3, '#fff6c2', '#ffc83a', '#ff8f22'),
        fe = (c, im, l, w, a) => {
          c.save();
          c.rotate(a);
          c.drawImage(im, -w / 2, -l, w, l);
          c.restore();
        };
      const fluegel = (c, s, fl, x, y) => {
        c.save();
        c.scale(s, 1);
        c.translate(x * u, y * u);
        c.rotate(-(fl - 0.35) * 0.62);
        for (let i = 0; i < 13; i++) {
          const q = i / 12;
          c.save();
          c.translate((1 + q * 7.6) * u, -(q * 1.7 + Math.sin(q * 3) * 1.1) * u);
          fe(c, F1, (19.5 - Math.abs(q - 0.72) * 8) * u, 3.1 * u, 1.98 - q * 1.32);
          c.restore();
        }
        for (let i = 0; i < 9; i++) {
          const q = i / 8;
          c.save();
          c.translate((0.6 + q * 7) * u, -(q * 1.8 + Math.sin(q * 3) * 1.1) * u);
          fe(c, F2, (12 - Math.abs(q - 0.65) * 4) * u, 2.7 * u, 1.9 - q * 1.2);
          c.restore();
        }
        for (let i = 0; i < 7; i++) {
          const q = i / 6;
          c.save();
          c.translate((0.2 + q * 6.6) * u, -(q * 1.9 + Math.sin(q * 3) * 1.1) * u);
          fe(c, F3, (6.6 - q * 1.2) * u, 2.3 * u, 1.8 - q * 1.05);
          c.restore();
        }
        c.restore();
      };
      const vogel = (c, t, fl, hs, schrei) => {
        for (let i = 0; i < 7; i++) {
          const k = i - 3,
            L = (18 - Math.abs(k) * 1.9) * u;
          c.save();
          c.translate(k * 0.5 * u, 4 * u);
          c.strokeStyle = i % 2 ? '#ff8a24' : '#ffcf4a';
          c.lineWidth = 0.95 * u;
          c.lineCap = 'round';
          const ex = k * 3.1 * u + Math.sin(t * 5 + k) * 1.6 * u,
            ey = L + Math.cos(t * 4 + k) * 0.8 * u;
          c.beginPath();
          c.moveTo(0, 0);
          c.bezierCurveTo(k * 0.6 * u, L * 0.35, k * 3.6 * u - Math.sin(t * 5 + k) * 1.8 * u, L * 0.6, ex, ey);
          c.stroke();
          c.translate(ex, ey);
          c.rotate(-k * 0.16);
          for (const [r, q] of [
            [1.9, '#e23a1a'],
            [1.3, '#ffd24d'],
            [0.7, '#22b8c8'],
            [0.3, '#0b3f6a']
          ]) {
            c.fillStyle = q;
            c.beginPath();
            c.ellipse(0, 0, r * u * 0.78, r * u * 1.15, 0, 0, TAU);
            c.fill();
          }
          c.restore();
        }
        for (const s of [-1, 1]) fluegel(c, s, fl, 1.9, -1.6);
        c.fillStyle = lin(c, 0, -7 * u, 0, 6 * u, [
          [0, '#ffe48a'],
          [0.45, '#ff9a2a'],
          [1, '#d3301a']
        ]);
        c.beginPath();
        c.moveTo(0, -6.6 * u);
        c.bezierCurveTo(2.6 * u, -5 * u, 3.6 * u, -1 * u, 2.4 * u, 2.6 * u);
        c.quadraticCurveTo(1 * u, 6 * u, 0, 6.4 * u);
        c.quadraticCurveTo(-1 * u, 6 * u, -2.4 * u, 2.6 * u);
        c.bezierCurveTo(-3.6 * u, -1 * u, -2.6 * u, -5 * u, 0, -6.6 * u);
        c.fill();
        c.fillStyle = '#fff0b0b0';
        for (let r = 0; r < 4; r++)
          for (let k = -1; k <= 1; k++) {
            c.beginPath();
            c.arc(k * 1.15 * u + (r % 2 ? 0.55 * u : 0) - 0.25 * u, (-1.6 + r * 1.35) * u, 0.5 * u, 0.15, Math.PI - 0.15);
            c.fill();
          }
        for (let i = 0; i < 5; i++) {
          c.save();
          c.translate(-hs * 0.3 * u, -8.6 * u);
          c.rotate(-hs * (0.1 + i * 0.38) + Math.sin(t * 7 + i) * 0.07);
          c.drawImage(i % 2 ? F2 : F3, -0.6 * u, -(5.4 - i * 0.5) * u, 1.2 * u, (5.4 - i * 0.5) * u);
          c.restore();
        }
        c.fillStyle = '#ffb52e';
        c.beginPath();
        c.arc(0, -7.6 * u, 1.95 * u, 0, TAU);
        c.fill();
        c.fillStyle = '#fff0b0';
        c.beginPath();
        c.arc(hs * 0.5 * u, -7.5 * u, 1.25 * u, 0, TAU);
        c.fill();
        c.save();
        c.translate(hs * 1.4 * u, -7.5 * u);
        c.scale(hs, 1);
        c.fillStyle = '#b3240f';
        c.save();
        c.rotate(0.75 * schrei);
        c.beginPath();
        c.moveTo(0, 0.3 * u);
        c.quadraticCurveTo(1.5 * u, 0.4 * u, 1.9 * u, 1.2 * u);
        c.quadraticCurveTo(0.7 * u, 1.2 * u, -0.2 * u, 1 * u);
        c.fill();
        c.restore();
        c.fillStyle = '#e23a1a';
        c.save();
        c.rotate(-0.3 * schrei);
        c.beginPath();
        c.moveTo(0, -0.9 * u);
        c.quadraticCurveTo(2.7 * u, -0.4 * u, 2.2 * u, 1.2 * u);
        c.quadraticCurveTo(1.2 * u, 0.5 * u, 0, 0.8 * u);
        c.fill();
        c.restore();
        c.restore();
        c.fillStyle = '#1a0a06';
        c.beginPath();
        c.arc(hs * 0.75 * u, -7.8 * u, 0.42 * u, 0, TAU);
        c.fill();
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(hs * 0.88 * u, -7.95 * u, 0.14 * u, 0, TAU);
        c.fill();
      };
      const ei = pic('glutei', 300, 380, c => {
        const f = () => {
          c.beginPath();
          c.moveTo(150, 14);
          c.bezierCurveTo(246, 14, 288, 170, 288, 240);
          c.bezierCurveTo(288, 330, 222, 368, 150, 368);
          c.bezierCurveTo(78, 368, 12, 330, 12, 240);
          c.bezierCurveTo(12, 170, 54, 14, 150, 14);
        };
        c.fillStyle = rad(c, 110, 130, 10, 300, [
          [0, '#a8493a'],
          [0.4, '#5c1c18'],
          [1, '#1c0708']
        ]);
        f();
        c.fill();
        c.save();
        f();
        c.clip();
        c.strokeStyle = '#ff9a5a40';
        c.lineWidth = 3;
        for (let r = 0; r < 12; r++)
          for (let k = 0; k < 9; k++) {
            c.beginPath();
            c.arc(k * 38 + (r % 2 ? 19 : 0) - 10, 20 + r * 32, 20, 0.15, Math.PI - 0.15);
            c.stroke();
          }
        c.restore();
      });
      return (c, t, dt) => {
        const nacht = fenster(t, 0, 7.1, 0.4, 0.8);
        dunkel(c, E, '26,4,3', 0.62 * nacht);
        ruf('b', t, 0.2, 'blick', { x: X, y: Y });
        for (let i = 0; i < 6; i++) ruf('h' + i, t, 0.4 + i * 0.19, 'beben', { s: (0.2 + i * 0.1) * u, ms: 130 });
        ruf('p', t, PLATZ, 'beben', { s: 1.7 * u, ms: 650 });
        ruf('ph', t, PLATZ, 'huepf', { x: X, y: Y, h: 3.5 * u, ms: 520 });
        ruf('f', t, PLATZ + 0.2, 'gefuehl', { k: 'wow', ms: 1500 });
        ruf('w1', t, PLATZ + 0.3, 'farbe', { f: 'sepia(.55) saturate(2.400) brightness(1.120)', ms: 1500 });
        ruf('b1', t, PLATZ + 0.3, 'blick', { x: X, y: 0 });
        ruf('b2', t, FLUG + 0.1, 'blick', { x: sd > 0 ? 0 : W, y: 6 * u });
        ruf('wi', t, NAH + 0.1, 'wind', { d: sd, s: 1.7, ms: 1000 });
        ruf('nb', t, NAH + 0.25, 'beben', { s: 1.1 * u, ms: 550 });
        ruf('b3', t, NAH + 0.8, 'blick', { x: sd > 0 ? W : 0, y: H * 0.4 });
        ruf('tr', t, TREF, 'beben', { s: 1.9 * u, ms: 600 });
        ruf('b4', t, TREF, 'blick', { x: E.x, y: E.y });
        ruf('fw', t, TREF + 0.15, 'gefuehl', { k: 'wow', ms: 1900 });
        ruf('w2', t, TREF, 'farbe', { f: 'sepia(.45) saturate(2) brightness(1.150)', ms: 1900 });
        // Ei: Funken ziehen hinein, es pocht und reißt auf
        if (t < PLATZ) {
          const g = back(t / 0.4),
            po = Math.max(0, Math.sin(t * t * 9)) * clamp(t / 1.2),
            s = 13 * u * g * (1 + po * 0.07),
            wk = Math.sin(t * 34) * 0.05 * clamp((t - 0.6) * 2);
          add(c, () => {
            for (const k of sog) {
              const q = clamp((t - k.at) / 0.6);
              if (q <= 0 || q >= 1) continue;
              const a = k.a + q * q * 5,
                r = k.r * (1 - q ** 1.6);
              glow(c, X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.6, k.s * 1.6, '#ff9a2a', q * 1.4);
            }
            glow(c, X, Y, (20 + po * 16) * u, '#ff5a1f', 0.55 + po * 0.4);
          });
          for (let i = 0; i < 12; i++) {
            const a = (i / 12) * TAU;
            c.fillStyle = i % 2 ? '#2a1412' : '#3d1e18';
            c.beginPath();
            c.ellipse(X + Math.cos(a) * 7.5 * u * g, Y + 3.5 * u + Math.sin(a) * 1.8 * u, 3 * u, 1.5 * u, a, 0, TAU);
            c.fill();
          }
          c.save();
          c.translate(X, Y + 3.5 * u);
          c.rotate(wk);
          c.drawImage(ei, -s / 2, -s * 1.267, s, s * 1.267);
          c.translate(0, -s * 0.6);
          c.lineJoin = c.lineCap = 'round';
          add(c, () => {
            for (const r of RISS) {
              const q = clamp((t - r.at) / 0.22);
              if (q <= 0) continue;
              for (const [w, k, a] of [
                [0.12, '#ff6a1f', 0.5],
                [0.05, '#ffc83a', 0.9],
                [0.02, '#ffffff', 1]
              ]) {
                c.globalAlpha = a;
                c.strokeStyle = k;
                c.lineWidth = s * w * (0.6 + po * 0.6);
                c.beginPath();
                r.p
                  .slice(0, 1 + Math.ceil(q * 5))
                  .forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](clamp(x, -0.42, 0.42) * s, clamp(y, -0.55, 0.5) * s));
                c.stroke();
              }
            }
            c.globalAlpha = 1;
          });
          c.restore();
          puste(22, dt, () =>
            GLUT.neu({ x: X + R(-8, 8) * u, y: Y + R(0, 7) * u, vx: R(-3, 3) * u, vy: -R(5, 13) * u, l: R(0.6, 1.3), s: R(0.4, 0.9) * u })
          );
        }
        if (t >= PLATZ && !SCH.da) {
          SCH.da = 1;
          for (let i = 0; i < 26; i++) {
            const a = R(0, TAU),
              v = R(22, 62) * u;
            SCH.neu({
              x: X,
              y: Y,
              vx: Math.cos(a) * v,
              vy: Math.sin(a) * v - 14 * u,
              g: 70 * u,
              l: R(0.7, 1.3),
              s: R(1, 2.7) * u,
              r: a,
              w: R(-12, 12),
              n: i % 3
            });
          }
        }
        SCH.step(dt, (p, q) => {
          c.save();
          c.globalAlpha = clamp((1 - q) * 3);
          c.translate(p.x, p.y);
          c.rotate(p.r);
          c.fillStyle = ['#5c1c18', '#7a2a20', '#3a1210'][p.n];
          poly(c, [
            [-p.s * 0.8, -p.s * 0.5],
            [p.s * 0.3, -p.s * 0.8],
            [p.s * 0.9, p.s * 0.2],
            [-p.s * 0.2, p.s * 0.7]
          ]);
          c.fill();
          c.strokeStyle = '#ff9a2a';
          c.lineWidth = 0.3 * u;
          c.stroke();
          c.restore();
        });
        // Feuersäule
        const col = fenster(t, PLATZ, PLATZ + 1.25, 0.08, 0.6);
        add(c, () => {
          if (col > 0) {
            for (let i = 0; i < 34; i++) {
              const q = (t * 1.9 + i / 34) % 1,
                wd = (8 - q * 4.5) * u;
              glow(
                c,
                X + Math.sin(i * 7.3 + t * 9) * wd * 0.7,
                Y + 5 * u - q * 34 * u * col,
                (6 - q * 3.4) * u,
                i % 3 ? (q < 0.4 ? '#ffb52e' : '#ff4a1a') : '#ffd86a',
                0.5 * col * (1 - q * 0.6)
              );
            }
          }
          glow(c, X, Y, 66 * u, '#ffd9a0', t > PLATZ ? clamp(1 - (t - PLATZ) / 0.35) : 0);
        });
        for (let i = 0; i < 2; i++) welle(c, X, Y, (t - PLATZ - i * 0.14) / 0.75, 66 * u, 2.6 * u, '#ffb06a', 0.6);
        for (let i = 0; i < 3; i++) welle(c, X, OBEN - 7 * u, (t - 2.35 - i * 0.12) / 0.6, 40 * u, 1.2 * u, '#fff0b0', 0.8);
        // Der Vogel: aufsteigen, abdrehen, dicht vorbei, Sturzflug
        let b = null;
        if (t > PLATZ && t < FLUG + 0.45) {
          const q = ease((t - PLATZ) / 0.7),
            w = rein((t - FLUG) / 0.45),
            sc = 0.3 + q * 1.05;
          b = [
            X - sd * w * 66 * u,
            mix(Y + 2 * u, OBEN, q) + Math.sin(t * 5) * 0.6 * u * (1 - w) - w * 10 * u,
            sc * (1 - w * 0.3),
            t < 2.2 ? -0.25 + 0.9 * ease((t - 1.65) / 0.55) : 0.62 + 0.36 * Math.sin((t - 2.2) * 8),
            -sd * w * 0.5,
            1
          ];
        } else if (t > NAH && t < NAH + 0.95) {
          const q = (t - NAH) / 0.95;
          b = [
            mix(-52 * u, W + 52 * u, sd > 0 ? q : 1 - q),
            H * 0.52 + Math.sin(q * Math.PI) * -7 * u,
            3.3,
            0.25 + 0.3 * Math.sin(t * 9),
            sd * 0.3,
            0.96
          ];
        } else if (t > STURZ && t < TREF) {
          const q = rein((t - STURZ) / (TREF - STURZ)) * 0.6 + 0.4 * clamp((t - STURZ) / (TREF - STURZ));
          b = [mix(X + sd * 14 * u, E.x, q), mix(-22 * u, E.y - 3 * u, q), 1.15 - q * 0.35, -0.55, sd * 0.12 + Math.PI * 0.02, 1];
        }
        if (b) {
          const [x, y, s, fl, dr, a] = b;
          add(c, () => {
            const gs = Math.min(1.6, s);
            glow(c, x, y, 34 * u * gs, '#ff6a1f', 0.6 * a);
            glow(c, x, y, 18 * u * gs, '#ffc83a', 0.45 * a);
          });
          c.save();
          c.globalAlpha = a;
          c.translate(x, y);
          if (t > STURZ) {
            c.scale(1, 1.1);
            c.rotate(Math.PI * 0.96);
          } else c.rotate(dr);
          c.scale(s, s);
          vogel(c, t, fl, sd, fenster(t, 2.3, 2.85, 0.1, 0.15));
          c.restore();
          c.globalAlpha = 1;
          puste(130, dt, () =>
            GLUT.neu({
              x: x + R(-15, 15) * u * s,
              y: y + R(-5, 9) * u * s,
              vx: R(-6, 6) * u,
              vy: R(-7, 6) * u,
              l: R(0.5, 1.2),
              s: R(0.5, 1.3) * u * Math.min(1.7, s)
            })
          );
          if (t > NAH)
            puste(16, dt, () =>
              FED.neu({
                x: x + R(-10, 10) * u,
                y: y + R(-12, 6) * u,
                vx: R(-6, 6) * u,
                vy: R(1, 6) * u,
                d: 0.5,
                g: 7 * u,
                l: R(1.4, 2.2),
                s: R(1.5, 2.8) * u,
                r: R(0, 6),
                n: any([F1, F2, F3])
              })
            );
        }
        // Einschlag: Feuerflügel und Flammenkranz hinter dem Gewinner
        const k = t - TREF;
        if (k > 0) {
          const a = clamp((7.15 - t) * 1.8),
            auf = back(k / 0.6);
          add(c, () => {
            glow(c, E.x, E.y, 62 * u, '#ffe0a0', clamp(1 - k / 0.4));
            glow(c, E.x, E.y, 34 * u, '#ff7a1f', 0.6 * a);
            strahlen(c, E.x, E.y - 4 * u, 18, 46 * u, 0.06, '#ffb52e', 0.5 * a, t * 0.6);
          });
          c.save();
          c.globalAlpha = a;
          c.translate(E.x, E.y - 1 * u);
          const s = 1.35 * auf;
          c.scale(s, s);
          for (const z of [-1, 1]) fluegel(c, z, 0.75 + 0.17 * Math.sin(t * 5), 3.3, -0.5);
          c.restore();
          add(c, () => {
            for (let i = 0; i < 40; i++) {
              const b2 = (i / 40) * TAU + t * 1.6,
                r = (8.5 + 1.5 * Math.sin(t * 7 + i * 1.9)) * u * auf;
              glow(
                c,
                E.x + Math.cos(b2) * r * 1.25,
                E.y + Math.sin(b2) * r - Math.abs(Math.sin(t * 11 + i * 2.4)) * 2.6 * u,
                (2.2 + Math.sin(t * 13 + i * 1.7)) * u,
                i % 2 ? '#ff6a1f' : '#ffc83a',
                0.7 * a
              );
            }
          });
          for (let i = 0; i < 3; i++) welle(c, E.x, E.y, (k - i * 0.12) / 0.75, 56 * u, 2.4 * u, ['#fff0b0', '#ffb06a', '#ff6a3a'][i], 0.7);
          if (k < 1.5)
            puste(60, dt, () =>
              GLUT.neu({
                x: E.x + R(-12, 12) * u,
                y: E.y + R(-4, 4) * u,
                vx: R(-14, 14) * u,
                vy: -R(6, 26) * u,
                g: 10 * u,
                l: R(0.6, 1.4),
                s: R(0.5, 1.2) * u
              })
            );
          if (k < 0.5)
            puste(44, dt, () =>
              FED.neu({
                x: E.x,
                y: E.y - 3 * u,
                vx: R(-34, 34) * u,
                vy: -R(6, 30) * u,
                d: 1.6,
                g: 22 * u,
                l: R(1.4, 2.1),
                s: R(1.4, 2.6) * u,
                r: R(0, 6),
                n: any([F1, F2, F3])
              })
            );
          for (let i = 0; i < 22; i++) {
            const q = k - 0.1 - i * 0.02,
              al = clamp((1.3 - q) * 4);
            if (q <= 0 || al <= 0) continue;
            const b2 = (i / 22) * TAU,
              r = Math.sin(clamp(q / 1.2) * Math.PI) * (11 + (i % 4) * 3) * u;
            chip3(
              c,
              E.x + Math.cos(b2) * r * 1.4,
              E.y + Math.sin(b2) * r * 0.8 - Math.sin(clamp(q / 1.2) * Math.PI) * 4 * u,
              1.55 * u,
              CH[i % 5],
              q * 9 + i,
              al
            );
          }
        }
        add(c, () => GLUT.step(dt, (p, q) => glow(c, p.x, p.y, p.s * (1.7 - q), q < 0.35 ? '#ffd86a' : '#ff5a1f', 1 - q)));
        FED.step(dt, (p, q) => {
          c.save();
          c.globalAlpha = clamp((1 - q) * 3);
          c.translate(p.x + Math.sin(p.t * 4 + p.r) * 1.6 * u, p.y);
          c.rotate(Math.sin(p.t * 3 + p.r) * 1.1 + p.r);
          c.drawImage(p.n, -p.s * 0.35, -p.s * 1.2, p.s * 0.7, p.s * 2.4);
          c.restore();
        });
      };
    }
  };

  Object.assign(root.Effekte.FX, FX);
  Object.assign(root.Effekte.AT, {
    fx_train: 0.262,
    fx_ufo: 0.42,
    fx_slash: 0.165,
    fx_dragon: 0.36,
    fx_kraken: 0.47,
    fx_phoenix: 0.33,
    fx_hole: 0.22
  });
})(globalThis);
