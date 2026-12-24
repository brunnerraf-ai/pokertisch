/* Siegeffekte Günstig bis Luxus: Konfettikanone, Herzen, Münzregen, Kartenwirbel, Blitzschlag, Feuerwerk, Goldregen. Werkzeug siehe effekte.js */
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
      HEART,
      SUIT,
      BUNT,
      CH,
      muenze,
      karte,
      rueck,
      herz,
      chip3,
      teile,
      dunkel,
      ring,
      welle,
      strahlen,
      stern,
      schein,
      zack,
      blitz,
      rufer
    } = root.Effekte.T,
    BY = root.Effekte.Bayern, // die Sachen der Watten-Fassung (E.watt)
    FX = {};

  /* ---------- Konfettikanone: zwei Goldkanonen rollen an, dann platzt eine Goldkugel über dem Tisch ---------- */
  FX.fx_confetti = {
    ms: 4600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = Math.max(12 * u, E.py - 1 * u),
        K = teile(),
        rch = teile(),
        ruf = rufer(E),
        SCHUSS = [
          [1, -1],
          [1.26, 1],
          [2.32, -1],
          [2.42, 1]
        ],
        AUF = 2.1,
        FARB = E.watt ? BY.WB : BUNT,
        los = {},
        BAL = many(9, i => ({
          x: W * (0.08 + i * 0.105) + R(-2, 2) * u,
          at: 2.2 + R(0, 0.7),
          v: R(13, 19) * u,
          s: R(2.3, 3.2) * u,
          c: any(['#ff5d5d', '#f2c14e', '#6fd0ff', '#c79bff', '#5fd38a', '#ff8fc7']),
          p: R(0, 6)
        }));
      const rohr = pic('rohr', 300, 130, c => {
        const g = lin(c, 0, 20, 0, 110, [
          [0, '#fff6c9'],
          [0.3, '#f6c53f'],
          [0.62, '#c98516'],
          [1, '#6e3f06']
        ]);
        c.fillStyle = g;
        c.beginPath();
        c.arc(13, 65, 12, 0, TAU);
        c.fill();
        c.beginPath();
        c.moveTo(48, 20);
        c.bezierCurveTo(120, 30, 200, 36, 262, 38);
        c.lineTo(262, 92);
        c.bezierCurveTo(200, 94, 120, 100, 48, 110);
        c.quadraticCurveTo(18, 102, 18, 65);
        c.quadraticCurveTo(18, 28, 48, 20);
        c.fill();
        c.fillStyle = lin(c, 0, 20, 0, 110, [
          [0, '#ff7a86'],
          [0.4, '#d3202f'],
          [1, '#6a0a14']
        ]);
        for (const [x, a, b] of [
          [74, 25, 105],
          [146, 32, 98],
          [212, 36, 94]
        ])
          c.fillRect(x, a, 13, b - a);
        c.fillStyle = g;
        c.beginPath();
        c.roundRect(256, 26, 28, 78, 8);
        c.fill();
        c.fillStyle = '#2a1604';
        c.beginPath();
        c.ellipse(284, 65, 8, 31, 0, 0, TAU);
        c.fill();
        c.save();
        c.translate(180, 65);
        c.scale(1.5, 1.5);
        c.fillStyle = '#6e3f06';
        c.fill(SUIT[0]);
        c.restore();
      });
      const rolle = pic('rolle', 120, 120, c => {
        c.translate(60, 60);
        c.fillStyle = '#7d0f1c';
        c.beginPath();
        c.arc(0, 0, 57, 0, TAU);
        c.arc(0, 0, 42, 0, TAU, true);
        c.fill();
        c.strokeStyle = '#f2c14e';
        c.lineWidth = 4;
        c.beginPath();
        c.arc(0, 0, 55, 0, TAU);
        c.stroke();
        c.strokeStyle = '#b8182a';
        c.lineWidth = 9;
        for (let i = 0; i < 8; i++) {
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos((i / 8) * TAU) * 44, Math.sin((i / 8) * TAU) * 44);
          c.stroke();
        }
        c.fillStyle = '#f2c14e';
        c.beginPath();
        c.arc(0, 0, 13, 0, TAU);
        c.fill();
      });
      const wurf = (x, y, w, n, v, str = 0) => {
        for (let i = 0; i < n; i++) {
          const a = w + R(-0.34, 0.34),
            k = R(0.45, 1.1) * v;
          K.neu({
            x,
            y,
            vx: Math.cos(a) * k * u,
            vy: Math.sin(a) * k * u,
            g: 42 * u,
            d: 1.5,
            l: R(1.9, 3.2),
            s: R(0.6, 1.25) * u,
            w: R(-7, 7),
            f: R(4, 10),
            p: R(0, 6),
            c: any(FARB),
            k: i < str ? 3 : i % 7 === 0 ? 2 : i % 3 ? 0 : 1
          });
        }
      };
      const kanone = (c, side, t) => {
        const roll = ease(t / 0.55) * (1 - rein((t - 3.3) / 0.7)),
          x = W / 2 + side * (38 + 28 * (1 - roll)) * u,
          y = H - 4.5 * u,
          an = -0.98 * ease((t - 0.45) / 0.4);
        let r = 0;
        for (const [at, s] of SCHUSS) if (s === side && t > at) r = Math.max(r, Math.exp(-(t - at) * 7));
        c.save();
        c.translate(x + side * r * 3 * u, y);
        c.scale(-side, 1);
        c.save();
        c.rotate(an);
        c.translate(-r * 2.5 * u, 0);
        c.drawImage(rohr, -5.5 * u, -2.9 * u, 14 * u, 6.067 * u);
        c.restore();
        c.save();
        c.rotate(roll * 9);
        c.drawImage(rolle, -3.4 * u, -3.4 * u, 6.8 * u, 6.8 * u);
        c.restore();
        c.restore();
        return [x - side * Math.cos(an) * 8.5 * u, y + Math.sin(an) * 8.5 * u, x + side * Math.cos(an) * 4.5 * u, y - Math.sin(an) * 4.5 * u];
      };
      return (c, t, dt) => {
        dunkel(c, E, '20,8,34', 0.34 * fenster(t, 0, 4.3, 0.4, 0.5));
        ruf('b', t, 0.5, 'blick', { x: X, y: Y });
        SCHUSS.forEach(([at], i) => ruf('s' + i, t, at, 'beben', { s: 0.55 * u, ms: 240 }));
        ruf('w', t, AUF, 'gefuehl', { k: 'wow', ms: 1500 });
        ruf('h', t, AUF, 'huepf', { x: X, y: Y, h: 2.2 * u, ms: 520 });
        for (const b of BAL) {
          const q = t - b.at;
          if (q < 0) continue;
          const x = b.x + Math.sin(q * 2 + b.p) * 1.5 * u,
            y = H + 5 * u - q * b.v,
            a = clamp((4.5 - t) * 2.5);
          if (E.watt) {
            put(c, BY.lebherz('', Math.floor(b.p * 3) % 3), x, y, b.s * 2.7, Math.sin(q * 2.4 + b.p) * 0.2, 1, 1, a);
            continue;
          }
          c.save();
          c.globalAlpha = a * 0.95;
          c.strokeStyle = '#ffffff70';
          c.lineWidth = 0.14 * u;
          c.beginPath();
          c.moveTo(x, y + b.s * 1.15);
          c.quadraticCurveTo(x + Math.sin(q * 3 + b.p) * u, y + b.s * 2.2, x, y + b.s * 3.2);
          c.stroke();
          c.fillStyle = rad(c, x - b.s * 0.35, y - b.s * 0.4, 0, b.s * 1.5, [
            [0, '#ffffff'],
            [0.22, b.c],
            [1, '#00000090']
          ]);
          c.beginPath();
          c.ellipse(x, y, b.s * 0.86, b.s, 0, 0, TAU);
          c.fill();
          poly(c, [
            [x - 0.4 * u, y + b.s * 1.2],
            [x + 0.4 * u, y + b.s * 1.2],
            [x, y + b.s * 0.95]
          ]);
          c.fill();
          c.restore();
        }
        // Goldkugel an der Schnur
        const ab = back((t - 1.25) / 0.45),
          py = Y - 24 * u * (1 - ab),
          sw = Math.sin((t - 1.25) * 5) * 0.12 * Math.exp(-(t - 1.25) * 1.2),
          o = t > AUF ? ease((t - AUF) / 0.22) : 0,
          ka = t > 1.25 ? clamp((3.5 - t) * 3) : 0;
        if (ka > 0) {
          const r = 5.6 * u;
          c.save();
          c.globalAlpha = ka;
          c.translate(X, -2 * u);
          c.rotate(sw);
          const L = py + 2 * u - r;
          c.strokeStyle = '#e8c46a';
          c.lineWidth = 0.3 * u;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(0, L);
          c.stroke();
          c.translate(0, L);
          if (o) {
            const h = 17 * u * ease((t - AUF) / 0.4);
            c.fillStyle = lin(c, -2.6 * u, 0, 2.6 * u, 0, [
              [0, '#8f0f1f'],
              [0.5, '#e02a3c'],
              [1, '#8f0f1f']
            ]);
            if (E.watt) BY.rauten(c, -2.4 * u, r, 4.8 * u, h, 3.2 * u);
            else c.fillRect(-2.4 * u, r, 4.8 * u, h);
            c.fillStyle = '#ffd86a';
            c.fillRect(-2.4 * u, r + h - 0.5 * u, 4.8 * u, 0.5 * u);
            SUIT.forEach((p, i) => {
              if (h < (i + 1) * 4 * u) return;
              c.save();
              c.translate(0, r + (i + 0.55) * 4.1 * u);
              c.scale(0.16 * u, 0.16 * u);
              if (E.watt) {
                c.fillStyle = '#fffaf0';
                c.beginPath();
                c.arc(0, 0, 12.5, 0, TAU);
                c.fill();
              }
              c.fillStyle = E.watt ? ['#8a5a20', '#c1121f', '#2f7d32', '#b9820c'][i] : '#ffe9a8';
              c.fill(p);
              c.restore();
            });
          }
          for (const s of [-1, 1]) {
            c.save();
            c.rotate(-s * o * 1.25);
            c.beginPath();
            if (E.watt) {
              c.rect(s < 0 ? -9 * u : 0, -3 * u, 9 * u, 20 * u);
              c.clip();
              BY.brezn(c, 0, r * 0.95, r * 1.35);
              c.restore();
              continue;
            } // beim Watten hängt eine Riesenbreze und bricht entzwei
            c.arc(0, r, r, -Math.PI / 2, Math.PI / 2, s < 0);
            c.closePath();
            c.fillStyle = rad(c, -r * 0.4, r * 0.55, 0, r * 1.7, [
              [0, '#fffbe0'],
              [0.25, '#ffd85a'],
              [0.65, '#d18f1a'],
              [1, '#6e3f06']
            ]);
            c.fill();
            c.strokeStyle = '#a8690c';
            c.lineWidth = 0.2 * u;
            for (const k of [0.35, 0.75]) {
              c.beginPath();
              c.ellipse(0, r, r * k, r, 0, -Math.PI / 2, Math.PI / 2, s < 0);
              c.stroke();
            }
            if (o) {
              c.fillStyle = '#5a3206';
              c.beginPath();
              c.ellipse(0, r, r * 0.16, r, 0, 0, TAU);
              c.fill();
            }
            c.restore();
          }
          c.restore();
        }
        if (t > AUF && !los.k) {
          los.k = 1;
          for (let i = 0; i < 170; i++) {
            const a = R(0, TAU),
              v = R(8, 54);
            K.neu({
              x: X,
              y: Y,
              vx: Math.cos(a) * v * u,
              vy: Math.sin(a) * v * 0.8 * u - 10 * u,
              g: 26 * u,
              d: 1.7,
              l: R(1.5, 2.5),
              s: R(0.5, 1) * u,
              w: R(-7, 7),
              f: R(4, 10),
              p: R(0, 6),
              c: i % 3 ? any(FARB) : '#ffd24d',
              k: i < 8 ? 3 : i % 6 === 0 ? 2 : i % 2
            });
          }
        }
        const q0 = t - AUF;
        add(c, () => {
          if (q0 > 0) {
            strahlen(c, X, Y, 16, 46 * u, 0.07, '#ffe08a', 0.5 * clamp(1.5 - q0), t * 0.6);
            glow(c, X, Y, 34 * u, '#fff0b8', clamp(1 - q0 / 0.5));
          }
        });
        welle(c, X, Y, q0 / 0.6, 44 * u, 2 * u, '#ffe9a8');
        for (const side of [-1, 1]) {
          const [mx, my, fx, fy] = kanone(c, side, t),
            first = SCHUSS.find(s => s[1] === side)[0];
          if (t > 0.5 && t < first) {
            add(c, () => {
              glow(c, fx, fy, R(2, 3.2) * u, '#ffb84a', 1);
              for (let i = 0; i < 6; i++) {
                const a = R(0, TAU),
                  l = R(1, 3) * u;
                c.strokeStyle = '#ffe9a8';
                c.lineWidth = 0.16 * u;
                c.beginPath();
                c.moveTo(fx, fy);
                c.lineTo(fx + Math.cos(a) * l, fy + Math.sin(a) * l);
                c.stroke();
              }
            });
          }
          SCHUSS.forEach(([at, s], i) => {
            if (s !== side) return;
            if (t >= at && !los[i]) {
              los[i] = 1;
              const w = Math.atan2(my - (H - 4.5 * u), mx - (W / 2 + side * 38 * u));
              wurf(mx, my, w, i < 2 ? 105 : 70, 92, 8);
              for (let k = 0; k < 12; k++)
                rch.neu({
                  x: mx,
                  y: my,
                  vx: Math.cos(w + R(-0.5, 0.5)) * R(6, 26) * u,
                  vy: Math.sin(w + R(-0.5, 0.5)) * R(6, 26) * u,
                  d: 3,
                  l: R(0.6, 1.1),
                  s: R(1.5, 3) * u,
                  r: R(0, 6),
                  w: R(-1, 1)
                });
            }
            const f = t - at;
            if (f > 0 && f < 0.16)
              add(c, () => {
                glow(c, mx, my, 13 * u * (1 - f / 0.16) + 4 * u, '#ffd27a', 1);
                strahlen(c, mx, my, 10, 14 * u, 0.12, '#fff0c0', 1 - f / 0.16, side);
              });
          });
        }
        rch.step(dt, (p, q) => rauch(c, p.x, p.y, p.s * (1 + q * 2.2), '#e9e2f2', 0.7 * (1 - q), p.r));
        K.step(dt, (p, q) => {
          const a = clamp((1 - q) * 4) * clamp((4.55 - t) * 5),
            f = Math.sin(t * p.f + p.p);
          c.save();
          c.globalAlpha = a;
          c.translate(p.x + Math.sin(t * 3 + p.p) * 0.5 * u, p.y);
          c.fillStyle = c.strokeStyle = p.c;
          if (p.k === 3) {
            const w = Math.atan2(p.vy, p.vx);
            c.rotate(w);
            c.lineWidth = 0.55 * u;
            c.lineCap = 'round';
            c.beginPath();
            for (let i = 0; i <= 16; i++) {
              const x = -i * 0.75 * u,
                y = Math.sin(i * 0.9 - t * 14 + p.p) * (0.25 + i * 0.05) * u;
              i ? c.lineTo(x, y) : c.moveTo(x, y);
            }
            c.stroke();
          } else {
            c.rotate(p.r);
            c.scale(1, 0.15 + 0.85 * Math.abs(f));
            if (f < 0) c.globalAlpha = a * 0.75;
            if (p.k === 1) {
              c.beginPath();
              c.arc(0, 0, p.s * 0.55, 0, TAU);
              c.fill();
            } else if (p.k === 2) {
              c.scale(p.s * 0.1, p.s * 0.1);
              c.fill(SUIT[E.watt ? Math.floor(p.p * 4) % 4 : 0]);
            } else if (E.watt) {
              poly(c, [
                [0, -p.s * 0.85],
                [p.s * 0.52, 0],
                [0, p.s * 0.85],
                [-p.s * 0.52, 0]
              ]);
              c.fill();
            } else c.fillRect(-p.s * 0.7, -p.s * 0.45, p.s * 1.4, p.s * 0.9);
          }
          c.restore();
        });
        schein(c, E, 0.8 * fenster(t, 2.2, 4.3, 0.4, 0.6));
      };
    }
  };

  /* ---------- Herzen: ein Riesenherz schlägt, der ganze Tisch im Takt, dann trifft Amors Pfeil ---------- */
  FX.fx_hearts = {
    ms: 5200,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 4 * u,
        ruf = rufer(E),
        B = [0.45, 1.05, 1.6],
        TREFF = 2.3,
        side = E.x > W / 2 ? 1 : -1,
        F = teile(),
        ROSE = many(34, () => ({ x: R(-0.1, 1.05) * W, y: R(-0.7, 1) * H, v: R(5, 10) * u, s: R(0.6, 1.3) * u, p: R(0, 6) })),
        HZ = many(54, i => {
          const a = (i / 54) * TAU,
            b = R(0, TAU),
            v = R(12, 46) * u;
          return {
            zx: 16 * Math.sin(a) ** 3,
            zy: -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)),
            vx: Math.cos(b) * v,
            vy: Math.sin(b) * v * 0.8,
            s: R(1.2, 2) * u,
            p: R(0, 6),
            k: i % 3
          };
        });
      let los = 0;
      const leb = (c, x, y, s, f, a = 1, rot = 0) => put(c, BY.lebherz('', FARB.indexOf(f)), x, y, s * 3, rot, 1, 1, a);
      const FARB = [
          ['#ff9db5', '#e3123f'],
          ['#ffd0e4', '#ff5fa2'],
          ['#ff7d7d', '#a80f2a']
        ],
        schlag = t => {
          let s = 0;
          for (const b of B) {
            const q = t - b;
            if (q > 0 && q < 0.5)
              s = Math.max(s, Math.sin(Math.min(1, q / 0.16) * Math.PI) * 0.2 + Math.sin(clamp((q - 0.18) / 0.16) * Math.PI) * 0.1);
          }
          return s;
        };
      const riesig = pic('grossherz', 400, 400, c => {
        c.translate(200, 205);
        c.scale(17, 17);
        c.fillStyle = rad(c, -4, -5, 0, 19, [
          [0, '#ffd3de'],
          [0.18, '#ff6f91'],
          [0.5, '#ea1f4d'],
          [0.85, '#a30a30'],
          [1, '#6d0420']
        ]);
        c.fill(HEART);
        c.save();
        c.clip(HEART);
        c.fillStyle = '#ffffff55';
        c.beginPath();
        c.ellipse(-5.5, -6, 3.4, 1.7, -0.65, 0, TAU);
        c.fill();
        c.fillStyle = '#ffffff22';
        c.beginPath();
        c.ellipse(5.5, -6.5, 2.6, 1.2, 0.5, 0, TAU);
        c.fill();
        c.strokeStyle = '#ff9db580';
        c.lineWidth = 0.6;
        c.beginPath();
        c.moveTo(9.5, -2);
        c.quadraticCurveTo(7, 4, 1, 9);
        c.stroke();
        c.restore();
      });
      const gross = E.watt ? BY.lebherz('Gwonna!') : riesig; // Lebkuchen statt Rubin
      const pfeil = (c, x, y, w, a) => {
        c.save();
        c.globalAlpha = a;
        c.translate(x, y);
        c.rotate(w);
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 0.7 * u;
        c.beginPath();
        c.moveTo(-15 * u, 0);
        c.lineTo(0, 0);
        c.stroke();
        c.strokeStyle = '#fff6d0';
        c.lineWidth = 0.2 * u;
        c.beginPath();
        c.moveTo(-15 * u, -0.18 * u);
        c.lineTo(0, -0.18 * u);
        c.stroke();
        c.save();
        c.translate(1.2 * u, 0);
        c.rotate(-Math.PI / 2);
        herz(c, 0, 0, 2.3 * u, ['#fff0b0', '#d18f1a']);
        c.restore();
        for (let i = 0; i < 4; i++)
          for (const s of [-1, 1]) {
            c.fillStyle = i % 2 ? '#ffd0e4' : '#ff5fa2';
            poly(c, [
              [(-14.8 + i * 1.1) * u, 0],
              [(-16.6 + i * 1.1) * u, s * 2 * u],
              [(-15.6 + i * 1.1) * u, s * 2 * u],
              [(-13.8 + i * 1.1) * u, 0]
            ]);
            c.fill();
          }
        c.restore();
      };
      return (c, t, dt) => {
        const an = fenster(t, 0, 5.05, 0.3, 0.5);
        dunkel(c, E, '44,4,26', 0.6 * an);
        B.forEach((b, i) => {
          ruf('b' + i, t, b, 'huepf', { x: X, y: Y, h: 1.7 * u, ms: 330 });
        });
        ruf('l', t, 0.3, 'blick', { x: X, y: Y });
        ruf('t', t, TREFF, 'beben', { s: 0.8 * u, ms: 300 });
        ruf('v', t, TREFF + 0.1, 'gefuehl', { k: '😍', ms: 2300 });
        for (const r of ROSE) {
          const y = ((r.y + t * r.v + H) % (H * 1.7)) - 0.4 * H,
            x = r.x + Math.sin(t * 1.3 + r.p) * 2 * u;
          put(
            c,
            pic('rosenblatt', 40, 40, c => {
              c.fillStyle = lin(c, 0, 0, 40, 40, [
                [0, '#ff8aa8'],
                [1, '#b3103a']
              ]);
              c.beginPath();
              c.moveTo(20, 38);
              c.bezierCurveTo(-6, 24, 4, 0, 20, 8);
              c.bezierCurveTo(36, 0, 46, 24, 20, 38);
              c.fill();
            }),
            x,
            y,
            r.s * 2,
            t * 0.8 + r.p,
            1,
            0.4 + 0.6 * Math.abs(Math.sin(t * 2 + r.p)),
            0.85 * an
          );
        }
        // Herzlinie quer über den Tisch, im Takt der Schläge
        const lauf = clamp((t - 0.1) / 1.9),
          la = fenster(t, 0.1, TREFF + 0.1, 0.1, 0.25);
        if (la > 0)
          add(c, () => {
            const p = [];
            for (let i = 0; i <= 160 * lauf; i++) {
              const x = i / 160,
                z = 0.1 + x * 1.9;
              let y = 0;
              for (const b of B) {
                const q = (z - b) / 0.16;
                if (q > -0.5 && q < 1) y -= [0, 0.15, -0.25, 1, -0.55, 0.2, 0][Math.floor(((q + 0.5) / 1.5) * 6.99)] || 0;
              }
              p.push([x * W, Y + y * 13 * u]);
            }
            if (p.length > 1) {
              for (const [w, col, a] of [
                [2.2, '#ff2f66', 0.3],
                [0.9, '#ff7da0', 0.7],
                [0.35, '#ffffff', 1]
              ]) {
                c.globalAlpha = a * la;
                c.strokeStyle = col;
                c.lineWidth = w * u;
                c.lineJoin = 'round';
                c.beginPath();
                p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
                c.stroke();
              }
              c.globalAlpha = 1;
              const [x, y] = p[p.length - 1];
              glow(c, x, y, 3.5 * u, '#ffffff', la);
            }
          });
        B.forEach(b => {
          welle(c, X, Y, (t - b) / 0.55, 50 * u, 2.6 * u, '#ff6f95', 0.62);
          welle(c, X, Y, (t - b - 0.18) / 0.5, 34 * u, 1.6 * u, '#ffc0d0', 0.62);
        });
        const s = schlag(t),
          g = back((t - 0.15) / 0.4),
          da = t < TREFF + 0.12 ? clamp((t - 0.15) * 6) : 0,
          r = 21 * u * g * (1 + s);
        if (da) {
          add(c, () => {
            glow(c, X, Y, r * 1.5, '#ff2f66', 0.55 + s * 2);
          });
          put(c, gross, X, Y, E.watt ? r * 1.12 : r, t > TREFF ? R(-0.03, 0.03) : 0);
        }
        // Der Pfeil
        const q = clamp((t - 1.95) / (TREFF - 1.95)),
          wi = side > 0 ? 0.28 : Math.PI - 0.28;
        if (t > 1.95 && t < TREFF + 0.12) {
          const L = 70 * u * (1 - q),
            x = X - Math.cos(wi) * L,
            y = Y - Math.sin(wi) * L;
          add(c, () => {
            const z = 26 * u;
            c.strokeStyle = c.createLinearGradient(x, y, x - Math.cos(wi) * z, y - Math.sin(wi) * z);
            c.strokeStyle.addColorStop(0, '#ffe9a8');
            c.strokeStyle.addColorStop(1, '#ffe9a800');
            c.lineWidth = 1.6 * u;
            c.beginPath();
            c.moveTo(x, y);
            c.lineTo(x - Math.cos(wi) * z, y - Math.sin(wi) * z);
            c.stroke();
          });
          pfeil(c, x + Math.cos(wi) * (q >= 1 ? 4 * u : 0), y + Math.sin(wi) * (q >= 1 ? 4 * u : 0), wi, 1);
        }
        const z = t - TREFF - 0.12;
        if (z > 0) {
          if (!los) {
            los = 1;
            for (let i = 0; i < 26; i++) {
              const a = R(0, TAU),
                v = R(18, 52);
              F.neu({
                x: X,
                y: Y,
                vx: Math.cos(a) * v * u,
                vy: Math.sin(a) * v * u,
                g: 40 * u,
                d: 1,
                l: R(0.7, 1.3),
                s: R(1.5, 4) * u,
                r: R(0, 6),
                w: R(-6, 6)
              });
            }
          }
          add(c, () => {
            glow(c, X, Y, 48 * u, '#ffd0de', clamp(1 - z / 0.35));
            strahlen(c, X, Y, 14, 60 * u, 0.06, '#ff9dbd', 0.7 * clamp(1 - z / 0.8), t);
          });
          welle(c, X, Y, z / 0.6, 62 * u, 3 * u, '#ffd0de');
          F.step(dt, (p, k) => {
            c.save();
            c.globalAlpha = clamp((1 - k) * 2);
            c.translate(p.x, p.y);
            c.rotate(p.r);
            c.fillStyle = E.watt ? '#8a4a1c' : '#d0143f';
            poly(c, [
              [-p.s * 0.5, -p.s * 0.3],
              [p.s * 0.5, -p.s * 0.1],
              [0, p.s * 0.5]
            ]);
            c.fill();
            c.fillStyle = E.watt ? '#fff6e6' : '#ff7d9a';
            poly(c, [
              [-p.s * 0.5, -p.s * 0.3],
              [p.s * 0.5, -p.s * 0.1],
              [0, 0]
            ]);
            c.fill();
            c.restore();
          });
          for (const h of HZ) {
            const e = 1 - Math.exp(-z * 3),
              x0 = X + h.vx * e,
              y0 = Y + h.vy * e,
              k = inout((z - 0.3 - (h.p / 6) * 0.22) / 0.5),
              heim = inout((z - 1.65 - (h.p / 6) * 0.3) / 0.55),
              puls = 1 + 0.09 * Math.sin((t - 3) * 12),
              zx = X + h.zx * 1.5 * u * puls,
              zy = Y - 3 * u + h.zy * 0.98 * u * puls,
              sx = mix(x0, zx, k),
              sy = mix(y0, zy, k);
            (E.watt ? leb : herz)(
              c,
              mix(sx, E.x + (h.p - 3) * 1.6 * u, heim),
              mix(sy, E.y, heim) - Math.sin(heim * Math.PI) * 6 * u,
              h.s * (1.05 + 0.2 * Math.sin(t * 9 + h.p)),
              FARB[h.k],
              clamp((5.1 - t) * 4) * clamp((1 - heim) * 4 + 0.25),
              Math.sin(t * 4 + h.p) * 0.2 * (1 - k)
            );
          }
          add(c, () => glow(c, X, Y - 2 * u, 26 * u, '#ff3b72', 0.55 * fenster(z, 0.7, 1.9, 0.25, 0.3)));
          for (const o of E.seats) {
            const k = z - 0.15;
            if (k > 0)
              for (let i = 0; i < 3; i++) {
                const b = k - i * 0.35;
                if (b > 0 && b < 1.3)
                  (E.watt ? leb : herz)(
                    c,
                    o.x + Math.sin(b * 5 + i) * 1.5 * u,
                    o.y - 6 * u - b * 9 * u,
                    1.5 * u * ease(b * 4),
                    FARB[i],
                    clamp((1.3 - b) * 2)
                  );
              }
          }
          schein(c, E, 0.9 * fenster(t, 4.1, 5.15, 0.3, 0.4), '#ff7da0', 26);
        }
      };
    }
  };

  /* ---------- Münzregen: der Spielautomat fällt vom Himmel, drei Siebenen, Jackpot ---------- */
  FX.fx_coins = {
    ms: 5400,
    hoch: 1,
    make: E => {
      const u = E.u,
        H = E.H,
        X = E.px,
        BO = E.py + 10.5 * u,
        ruf = rufer(E),
        LAND = 0.38,
        STOP = [1.2, 1.6, 2.25],
        JP = 2.3,
        M = teile(),
        LEUCHT = many(28, i => i),
        BILD = [0, 1, 4, 2, 3, 4, 0, 5],
        aus = 4.55;
      let mess = 0;
      const kasten = pic('automat', 420, 400, c => {
        const g = lin(c, 0, 0, 420, 0, [
          [0, '#5e0712'],
          [0.12, '#c81e34'],
          [0.5, '#ff5868'],
          [0.88, '#c81e34'],
          [1, '#5e0712']
        ]);
        c.fillStyle = '#3a0410';
        c.beginPath();
        c.roundRect(24, 352, 372, 44, 12);
        c.fill();
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(40, 110);
        c.quadraticCurveTo(44, 10, 210, 8);
        c.quadraticCurveTo(376, 10, 380, 110);
        c.lineTo(392, 366);
        c.lineTo(28, 366);
        c.closePath();
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 7;
        c.stroke();
        c.fillStyle = '#25040c';
        c.beginPath();
        c.moveTo(66, 100);
        c.quadraticCurveTo(76, 32, 210, 30);
        c.quadraticCurveTo(344, 32, 354, 100);
        c.closePath();
        c.fill();
        c.strokeStyle = '#ffd86a';
        c.lineWidth = 4;
        c.stroke();
        c.fillStyle = lin(c, 0, 118, 0, 262, [
          [0, '#fff0b0'],
          [0.5, '#d39a24'],
          [1, '#7a4b08']
        ]);
        c.beginPath();
        c.roundRect(48, 118, 324, 144, 16);
        c.fill();
        c.fillStyle = '#1a0a08';
        c.beginPath();
        c.roundRect(60, 130, 300, 120, 10);
        c.fill();
        c.fillStyle = lin(c, 0, 280, 0, 340, [
          [0, '#7a4b08'],
          [0.5, '#ffe08a'],
          [1, '#8a560a']
        ]);
        c.beginPath();
        c.roundRect(76, 282, 268, 60, 14);
        c.fill();
        c.fillStyle = '#120406';
        c.beginPath();
        c.roundRect(90, 294, 240, 44, 10);
        c.fill();
      });
      const walze = (c, r, n, x, y) => {
        // echte Karten auf den Walzen, am Ende Spitz, Belli und Maxi
        c.fillStyle = '#f4ead2';
        c.fillRect(x, y - 4, 100, 108);
        c.drawImage(BY.blatt(n === 0 ? BY.KRITISCH[r] : [12, 5, 29, 13, 20, 7, 31][(((n * 3 + r * 2) % 7) + 7) % 7]), x + 17, y - 3, 66, 105.6);
      };
      const symb = i =>
        pic('symb' + i, 100, 100, c => {
          c.fillStyle = lin(c, 0, 0, 0, 100, [
            [0, '#d8d4c8'],
            [0.25, '#ffffff'],
            [0.75, '#ffffff'],
            [1, '#d8d4c8']
          ]);
          c.fillRect(0, 0, 100, 100);
          c.translate(50, 50);
          if (i < 4) {
            c.scale(3.3, 3.3);
            c.fillStyle = i % 2 ? '#d3202f' : '#1b1d22';
            c.fill(SUIT[i]);
          } else if (i === 4) {
            c.font = 'italic 900 92px "Barlow Condensed","Arial Black",sans-serif';
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.lineWidth = 9;
            c.strokeStyle = '#7a4b08';
            c.lineJoin = 'round';
            c.strokeText('7', 0, 5);
            c.fillStyle = lin(c, 0, -38, 0, 40, [
              [0, '#ff7a6a'],
              [0.5, '#e0182c'],
              [1, '#8f0a1a']
            ]);
            c.fillText('7', 0, 5);
          } else {
            c.fillStyle = '#f2b92c';
            c.beginPath();
            c.arc(0, 0, 34, 0, TAU);
            c.fill();
            c.fillStyle = '#8a560a';
            c.scale(2, 2);
            c.fill(SUIT[0]);
          }
        });
      return (c, t, dt) => {
        dunkel(c, E, '18,4,26', 0.55 * fenster(t, 0.1, 5.2, 0.4, 0.5));
        const jp = t > JP,
          blink = Math.floor(t * (jp ? 7 : 3));
        ruf('l', t, LAND, 'beben', { s: 1.1 * u, ms: 380 });
        ruf('h', t, LAND, 'huepf', { x: X, y: BO, h: 3 * u, ms: 480 });
        ruf('b', t, 0.5, 'blick', { x: X, y: BO - 10 * u });
        STOP.forEach((s, i) => ruf('s' + i, t, s, 'beben', { s: (0.25 + i * 0.15) * u, ms: 140 }));
        ruf('j', t, JP + 0.05, 'huepf', { x: X, y: BO, h: 3.5 * u, ms: 620 });
        ruf('w', t, JP, 'gefuehl', { k: 'wow', ms: 2200 });
        ruf('g', t, JP + 1, 'gefuehl', { k: '🤑', ms: 1700 });
        const fall = t < LAND ? -46 * u * (1 - rein(t / LAND)) : 0,
          stauch = t > LAND ? Math.exp(-(t - LAND) * 8) * Math.cos((t - LAND) * 26) * 0.16 : 0,
          weg2 = t > aus ? -60 * u * rein((t - aus) / 0.6) : 0,
          ruett = jp && t < aus ? Math.sin(t * 60) * 0.18 * u : 0,
          B = 25.5 * u,
          Hh = (B * 400) / 420,
          z = B / 420;
        if (jp)
          add(c, () => {
            strahlen(c, X, BO - 14 * u, 22, 80 * u, 0.05, '#ffd24d', 0.5 * fenster(t, JP, aus, 0.15, 0.4), t * 0.9);
            glow(c, X, BO - 14 * u, 44 * u, '#ffb03a', 0.55 * fenster(t, JP, aus, 0.1, 0.4));
          });
        for (let i = 0; i < 12; i++) {
          const q = (t - LAND) / 0.55;
          if (q > 0 && q < 1)
            rauch(
              c,
              X + (i % 2 ? 1 : -1) * (11 + i * 1.5 * ease(q) + 8 * ease(q)) * u,
              BO - (i % 3) * 1 * u,
              (2 + q * 4) * u,
              '#cdb9a8',
              0.55 * (1 - q),
              i
            );
        }
        c.save();
        c.translate(X + ruett, BO + fall + weg2);
        c.scale(1 + stauch, 1 - stauch);
        c.fillStyle = '#0006';
        c.beginPath();
        c.ellipse(0, 0, B * 0.52, 1.3 * u, 0, 0, TAU);
        if (t > LAND && t < aus) c.fill();
        // Hebel
        const zug = Math.sin(clamp((t - 0.5) / 0.4) * Math.PI),
          hx = B * 0.47,
          hy = -Hh * 0.52;
        c.strokeStyle = '#aeb8c4';
        c.lineWidth = 1.1 * u;
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(hx, hy + 4 * u);
        c.lineTo(hx + 3 * u, hy + 4 * u);
        c.lineTo(hx + 3 * u + zug * 0.8 * u, hy + 4 * u - (1 - zug * 1.9) * 9 * u);
        c.stroke();
        c.fillStyle = rad(c, hx + 2.6 * u, hy - 5.4 * u + zug * 17 * u, 0, 2 * u, [
          [0, '#ffc0c0'],
          [0.4, '#ff2f3f'],
          [1, '#8f0a1a']
        ]);
        c.beginPath();
        c.arc(hx + 3 * u + zug * 0.8 * u, hy + 4 * u - (1 - zug * 1.9) * 9 * u, 1.5 * u, 0, TAU);
        c.fill();
        c.drawImage(kasten, -B / 2, -Hh, B, Hh);
        c.save();
        c.translate(-B / 2, -Hh);
        c.scale(z, z);
        // Schrift und Lampen
        c.font = E.watt ? '700 48px "Gotisch","Wirtshaus",serif' : '900 50px "Barlow Condensed","Arial Black",sans-serif';
        c.textAlign = 'center';
        c.fillStyle = jp ? (blink % 2 ? '#fff6c0' : '#ffd24d') : '#d9a23a';
        if (jp) {
          c.shadowColor = '#ffb03a';
          c.shadowBlur = 26;
        }
        c.fillText(E.watt ? 'Maschine' : 'JACKPOT', 210, 88);
        c.shadowBlur = 0;
        for (const i of LEUCHT) {
          const a = Math.PI + ((i + 0.5) / 28) * Math.PI,
            x = 210 + Math.cos(a) * 163,
            y = 112 + Math.sin(a) * 96,
            hell = jp ? (i + blink) % 3 === 0 : (i + blink) % 7 === 0;
          c.fillStyle = hell ? '#fffbe0' : '#b5791a';
          c.beginPath();
          c.arc(x, y, 6, 0, TAU);
          c.fill();
          if (hell) add(c, () => glow(c, x, y, 19, '#ffd86a', 0.9));
        }
        // Walzen
        for (let r = 0; r < 3; r++) {
          const x = 66 + r * 98,
            s = STOP[r];
          c.save();
          c.beginPath();
          c.rect(x, 134, 92, 112);
          c.clip();
          const rest = Math.max(0, s - t),
            dreht = t > 0.72,
            weg3 = dreht ? (rest > 0.28 ? (s - 0.28 - t) * 16 + 1.6 : rest * rest * 20) : 40 + r;
          const o = t > s ? -Math.exp(-(t - s) * 14) * 0.16 * Math.cos((t - s) * 40) : 0,
            p = weg3 + o,
            i0 = Math.floor(p),
            fr = p - i0;
          for (let j = -1; j < 2; j++) {
            const n = i0 - j,
              id = n === 0 ? 4 : BILD[(((n * 3 + r * 2) % 8) + 8) % 8];
            if (E.watt) walze(c, r, n, x - 4, 190 - 50 + (j + fr) * 108);
            else c.drawImage(symb(id === 4 && n !== 0 ? 5 : id), x - 4, 190 - 50 + (j + fr) * 108, 100, 100);
          }
          if (rest > 0.3 && dreht) {
            c.fillStyle = '#ffffff55';
            c.fillRect(x, 134, 92, 112);
          }
          c.fillStyle = lin(c, 0, 134, 0, 246, [
            [0, '#000000b0'],
            [0.24, '#00000000'],
            [0.76, '#00000000'],
            [1, '#000000b0']
          ]);
          c.fillRect(x, 134, 92, 112);
          if (jp && blink % 2) {
            c.strokeStyle = '#ffd24d';
            c.lineWidth = 8;
            c.strokeRect(x + 3, 137, 86, 106);
          }
          c.restore();
          const f = t - s;
          if (f > 0 && f < 0.3) add(c, () => glow(c, x + 46, 190, 90, '#ffe08a', 1 - f / 0.3));
        }
        c.fillStyle = '#ff3b4a';
        c.fillRect(48, 187, 12, 6);
        c.fillRect(360, 187, 12, 6);
        if (jp && t < aus) {
          c.save();
          c.translate(210, 4);
          c.fillStyle = '#ff3040';
          c.beginPath();
          c.arc(0, 0, 15, Math.PI, 0);
          c.fill();
          add(c, () => {
            for (const s of [0, Math.PI]) {
              const a = t * 9 + s;
              c.globalAlpha = 0.45;
              c.fillStyle = '#ff5060';
              c.beginPath();
              c.moveTo(0, -6);
              c.lineTo(Math.cos(a) * 190 - 20, -6 + Math.sin(a) * 40 - 26);
              c.lineTo(Math.cos(a) * 190 + 20, -6 + Math.sin(a) * 40 + 26);
              c.fill();
            }
            c.globalAlpha = 1;
          });
          c.restore();
        }
        c.restore();
        c.restore();
        // Münzen strömen aus Schacht und Dach
        if (jp && t < 4.1) {
          mess += dt * 135;
          while (mess > 1) {
            mess--;
            const oben = Math.random() < 0.5;
            M.neu(
              oben
                ? {
                    x: X + R(-3, 3) * u,
                    y: BO - Hh,
                    vx: R(-46, 46) * u,
                    vy: -R(20, 46) * u,
                    g: 88 * u,
                    d: 0.2,
                    l: R(1.4, 1.9),
                    s: R(1.3, 1.9) * u,
                    p: R(0, 6),
                    f: R(7, 13),
                    z: Math.random() < 0.5
                  }
                : {
                    x: X + R(-7, 7) * u,
                    y: BO - 3.6 * u,
                    vx: R(-52, 52) * u,
                    vy: -R(6, 26) * u,
                    g: 80 * u,
                    d: 0.2,
                    l: R(1.3, 1.7),
                    s: R(1.3, 1.9) * u,
                    p: R(0, 6),
                    f: R(7, 13),
                    z: Math.random() < 0.6
                  }
            );
          }
        }
        M.step(dt, (p, q) => {
          if (p.y > H - 3 * u && p.vy > 0) {
            p.vy *= -0.42;
            p.y = H - 3 * u;
            p.vx *= 0.7;
          }
          const g = p.z ? inout((q - 0.52) / 0.4) : 0;
          muenze(
            c,
            mix(p.x, E.x + Math.sin(p.p * 9) * 5 * u, g),
            mix(p.y, E.y + Math.cos(p.p * 5) * 2 * u, g),
            p.s,
            t * p.f + p.p,
            Math.sin(p.p) * 0.8,
            clamp((1 - q) * 5)
          );
        });
        schein(c, E, 0.9 * fenster(t, 3, 5.3, 0.4, 0.5));
      };
    }
  };

  /* ---------- Kartenwirbel: ein Tornado aus Karten fegt über den Tisch und spuckt einen Royal Flush aus ---------- */
  FX.fx_cards = {
    ms: 5600,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        ruf = rufer(E),
        FUSS = E.py + 13 * u,
        HO = 30 * u,
        side = E.x > W / 2 ? -1 : 1,
        RING = many(120, i => ({ h: (i / 120) ** 0.8, p: R(0, TAU), k: i % 4, o: R(-0.12, 0.12), w: R(0, 6), v: R(0.85, 1.2) })),
        ZIEL = 2.5,
        FL = ['10', 'J', 'Q', 'K', 'A'],
        BL = [13, 5, BY.SPITZ, BY.BELLI, BY.MAX], // beim Watten: zwei Ober und die drei Kritischen, der Maxi zuletzt
        AT = [2.72, 2.9, 3.08, 3.26, 3.56],
        WIND = many(26, () => ({ y: R(0.05, 0.95) * H, x: R(0, 1), v: R(1.3, 2.4), l: R(8, 22) * u })),
        S = teile();
      const wo = t => {
        const q = clamp(t / ZIEL);
        return X + side * (-44 * u * (1 - inout(q * 2)) + (q > 0.5 ? Math.sin((q - 0.5) * TAU) * 24 * u : 0));
      };
      const platz = i => [X + (i - 2) * 11.2 * u, E.py + 3 * u + Math.abs(i - 2) * 0.55 * u, (i - 2) * 0.055];
      return (c, t, dt) => {
        const an = fenster(t, 0.05, 5.3, 0.4, 0.5);
        dunkel(c, E, '10,14,30', 0.55 * an);
        ruf('w1', t, 0.25, 'wind', { d: side, s: 2.6 * u, ms: 1300 });
        ruf('w2', t, 1.45, 'wind', { d: -side, s: 2.2 * u, ms: 1100 });
        ruf('wo', t, 0.6, 'gefuehl', { k: 'wow', ms: 1700 });
        ruf('b', t, ZIEL + 0.2, 'blick', { x: X, y: E.py });
        AT.forEach((a, i) => ruf('k' + i, t, a + 0.16, 'beben', { s: (i === 4 ? 1.2 : 0.35) * u, ms: i === 4 ? 420 : 130 }));
        ruf('h', t, AT[4] + 0.16, 'huepf', { x: X, y: E.py, h: 3 * u, ms: 520 });
        const wa = fenster(t, 0.05, ZIEL + 0.3, 0.3, 0.3);
        if (wa > 0) {
          c.strokeStyle = '#dfe8ff';
          c.lineCap = 'round';
          for (const w of WIND) {
            const x = (((w.x + t * w.v * 0.55) % 1.3) - 0.15) * W;
            c.globalAlpha = 0.22 * wa;
            c.lineWidth = 0.28 * u;
            c.beginPath();
            const a = side > 0 ? x : W - x;
            c.moveTo(a, w.y);
            c.quadraticCurveTo(a - side * w.l * 0.5, w.y + Math.sin(t * 6 + w.x * 9) * 1.5 * u, a - side * w.l, w.y);
            c.stroke();
          }
          c.globalAlpha = 1;
        }
        // Trichter: hintere Karten zuerst
        const zu = inout((t - ZIEL) / 0.28),
          tr = fenster(t, 0.05, ZIEL + 0.42, 0.35, 0.16),
          fx = wo(t);
        if (tr > 0) {
          const L = RING.map(k => {
            const h = Math.min(1, k.h + zu * 0.5),
              r = (2 + 15 * h ** 1.5) * u * (1 - zu * 0.75) * ease(t / 0.6),
              a = k.p + t * (9.5 - h * 4) * k.v,
              sch = Math.sin(t * 3 + h * 4) * 3 * h * u;
            return { k, x: fx + Math.cos(a) * r + sch, y: FUSS - h * HO * (1 + zu * 0.9) + Math.sin(a) * r * 0.28, z: Math.sin(a), a, h };
          });
          for (let i = 0; i < 9; i++) {
            const h = i / 8,
              r = (2 + 15 * h ** 1.5) * u * (1 - zu * 0.7);
            rauch(c, fx + Math.sin(t * 3 + h * 4) * 3 * h * u, FUSS - h * HO, r * 1.45, '#8f9cc0', 0.3 * tr, t * 3 + i);
          }
          L.sort((a, b) => a.z - b.z);
          for (const { k, x, y, z, a, h } of L) {
            put(
              c,
              k.k % 3 ? (E.watt ? BY.blatt(BY.WIRBEL[Math.floor(k.w * 2.1) % BY.WIRBEL.length]) : karte(FL[k.k + (k.w > 3 ? 1 : 0)], k.k)) : rueck(),
              x,
              y,
              (2.2 + 1.5 * h) * u * (0.8 + 0.25 * z),
              a * 0.9 + k.w,
              1,
              0.25 + 0.75 * Math.abs(Math.sin(t * 6 * k.v + k.w)),
              tr * (z < 0 ? 0.72 : 1)
            );
          }
          for (let i = 0; i < 8; i++) {
            const q = (t * 1.6 + i / 8) % 1,
              a = i * 2.4 + t * 5;
            rauch(c, fx + Math.cos(a) * (3 + q * 9) * u, FUSS + Math.sin(a) * 1.5 * u, (1.5 + q * 3) * u, '#a8a0b8', 0.5 * (1 - q) * tr, i);
            chip3(c, fx + Math.cos(a * 1.3) * (3 + q * 8) * u, FUSS - q * 20 * u, 1.35 * u, CH[i % 5], a * 2, tr);
          }
        }
        const q1 = t - ZIEL - 0.2;
        add(c, () => {
          glow(c, X, E.py - 4 * u, 34 * u, '#ffffff', 0.8 * clamp(1 - Math.abs(q1) / 0.2));
        });
        // Royal Flush: jede Karte knallt einzeln auf ihren Platz
        const ab = t - 4.75;
        FL.forEach((r, i) => {
          const q = (t - AT[i]) / 0.16;
          if (q < 0) return;
          const [zx, zy, zr] = platz(i),
            e = rein(clamp(q)),
            f = ab > 0 ? inout((ab - i * 0.05) / 0.42) : 0,
            gr = i === 4 ? 13.5 : 10.5,
            x = mix(mix(X, zx, ease(q)), E.x + (i - 2) * 2.2 * u, f),
            y = mix(mix(E.py - 16 * u, zy, e), E.y - 3 * u, f),
            w = mix(gr * (3.2 - 2.2 * e), 6, f) * u,
            dreh = mix((1 - clamp(q)) * 4 * (i % 2 ? 1 : -1) + zr, (i - 2) * 0.22, f);
          c.save();
          c.shadowColor = '#000a';
          c.shadowBlur = 2 * u;
          put(c, E.watt ? BY.blatt(BL[i], 1) : karte(r, 0, 1), x, y, E.watt ? w * 0.93 : w, dreh, 1, 1, clamp(q * 3) * clamp((5.55 - t) * 5));
          c.restore();
          const k = t - AT[i] - 0.16;
          if (k > 0 && k < 0.35) {
            add(c, () => glow(c, zx, zy, (i === 4 ? 40 : 16) * u, '#ffe08a', 1 - k / 0.35));
            welle(c, zx, zy, k / 0.35, (i === 4 ? 46 : 14) * u, 1.8 * u, '#ffe9a8');
            if (k < 0.05)
              for (let n = 0; n < (i === 4 ? 12 : 3); n++) {
                const a = R(0, TAU);
                S.neu({ x: zx, y: zy + 5 * u, vx: Math.cos(a) * R(10, 40) * u, vy: -R(5, 30) * u, g: 60 * u, l: R(0.4, 0.8), s: R(0.4, 0.9) * u });
              }
          }
        });
        add(c, () => {
          S.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 2, '#ffcf5a', 1 - q));
          const g = (t - 3.95) / 0.55;
          if (g > 0 && g < 1) {
            const x = X + (g * 2 - 1) * 34 * u;
            c.save();
            c.beginPath();
            FL.forEach((r, i) => {
              const [zx, zy] = platz(i),
                w = (i === 4 ? 13.5 : 10.5) * u;
              c.rect(zx - w / 2, zy - w * 0.7, w, w * 1.4);
            });
            c.clip();
            c.fillStyle = lin(c, x - 7 * u, 0, x + 7 * u, 0, [
              [0, '#ffffff00'],
              [0.5, '#ffffffc0'],
              [1, '#ffffff00']
            ]);
            c.beginPath();
            c.moveTo(x - 4 * u, 0);
            c.lineTo(x + 10 * u, 0);
            c.lineTo(x + 4 * u, H);
            c.lineTo(x - 10 * u, H);
            c.fill();
            c.restore();
          }
          const k = t - AT[4] - 0.16;
          if (k > 0) strahlen(c, X, E.py + 3 * u, 20, 70 * u, 0.05, '#ffd86a', 0.5 * fenster(t, AT[4] + 0.16, 4.9, 0.1, 0.4), t * 0.5);
        });
        schein(c, E, 0.9 * fenster(t, 4.95, 5.55, 0.2, 0.3));
      };
    }
  };

  /* ---------- Blitzschlag: Gewitter zieht auf, trifft die Mitspieler, dann schlägt der große Blitz in den Pot ---------- */
  FX.fx_bolt = {
    ms: 5400,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 5 * u,
        ruf = rufer(E),
        GR = 2.85,
        OB = E.watt ? Y - 21 * u : Y, // beim Watten schlägt der Blitz in den Maibaum ein
        n = E.seats.length,
        ZIEL = (
          n
            ? E.seats.filter((_, i) => n < 5 || i % Math.ceil(n / 4) === 0).slice(0, 4)
            : [
                { x: W * 0.14, y: H * 0.42 },
                { x: W * 0.84, y: H * 0.4 },
                { x: W * 0.5, y: H * 0.14 }
              ]
        ).map((s, i) => Object.assign({ at: 1.05 + i * 0.38 }, s)),
        WOLK = many(22, i => ({ x: ((i % 11) / 10) * 1.15 - 0.075, y: R(-4, 3) * u, r: R(8.5, 11.5) * u, s: i % 2 ? 1 : -1, p: R(0, 6), d: i < 11 })),
        REG = many(70, () => ({ x: R(-0.1, 1.1) * W, y: R(0, 1) * H, v: R(75, 115) * u, l: R(2, 4.5) * u })),
        F = teile(),
        RA = teile();
      let ar = [],
        arAt = 0,
        gross = null;
      const PF = ZIEL.map(z => {
          const P = zack(z.x + R(-9, 9) * u, 2 * u, z.x, z.y - 3 * u, 5 * u);
          return {
            P,
            Q: many(3, () => {
              const [x, y] = P[Math.floor(P.length * R(0.25, 0.7))];
              return zack(x, y, x + R(-11, 11) * u, y + R(4, 9) * u, 2 * u, 4);
            })
          };
        }),
        los = {};
      return (c, t, dt) => {
        const an = fenster(t, 0.05, 4.5, 0.9, 0.8),
          hell = clamp((t - 3.9) / 0.6);
        dunkel(c, E, '6,9,24', 0.5 * an);
        ruf('b', t, 0.4, 'blick', { x: X, y: 0 });
        ruf('a', t, 0.5, 'gefuehl', { k: '😬', ms: 1300 });
        ZIEL.forEach((z, i) => {
          ruf('z' + i, t, z.at, 'beben', { s: 0.45 * u, ms: 170 });
          if (z.i !== undefined) {
            ruf('f' + i, t, z.at, 'farbe', { i: z.i, f: 'brightness(.42) contrast(1.250) grayscale(.75)', ms: 3000 });
            ruf('e' + i, t, z.at + 0.1, 'gefuehl', { i: z.i, k: '😵', ms: 2100 });
          }
        });
        ruf('g', t, GR, 'beben', { s: 1.7 * u, ms: 620 });
        ruf('h', t, GR, 'huepf', { x: X, y: Y, h: 5 * u, ms: 600 });
        c.strokeStyle = '#a9c4ff';
        c.lineWidth = 0.16 * u;
        c.globalAlpha = 0.4 * an;
        c.beginPath();
        for (const r of REG) {
          const y = ((r.y + t * r.v) % (H * 1.2)) - 0.1 * H,
            x = r.x - y * 0.16;
          c.moveTo(x, y);
          c.lineTo(x - r.l * 0.16, y + r.l);
        }
        c.stroke();
        c.globalAlpha = 1;
        // Wolken, von innen beleuchtet. Am Ende reißen sie auf und Licht fällt auf den Gewinner
        const zuck = Math.max(...ZIEL.map(z => clamp(1 - Math.abs(t - z.at - 0.04) / 0.1)), clamp(1 - Math.abs(t - GR - 0.05) / 0.16));
        for (const w of WOLK) {
          const rein2 = ease(t / 1),
            x = (w.x + w.s * 0.55 * (1 - rein2) + w.s * 0.7 * inout((t - 3.8) / 1.1)) * W;
          rauch(c, x + Math.sin(t + w.p) * u, w.y, w.r * 1.3, w.d ? '#1a1e30' : '#454d70', 0.95 * clamp(t * 3), w.p + t * 0.1);
        }
        if (zuck > 0)
          add(c, () =>
            WOLK.forEach((w, i) => {
              if (i % 3 === 0) glow(c, w.x * W, w.y, w.r * 1.2, '#8fa8ff', zuck * 0.5);
            })
          );
        // Blitze auf die Mitspieler
        ZIEL.forEach((z, i) => {
          const q = t - z.at;
          if (q < 0) return;
          if (!los[i]) {
            los[i] = 1;
            for (let k = 0; k < 14; k++) {
              const a = R(-Math.PI, 0);
              F.neu({
                x: z.x,
                y: z.y - 2 * u,
                vx: Math.cos(a) * R(8, 34) * u,
                vy: Math.sin(a) * R(8, 30) * u,
                g: 70 * u,
                l: R(0.3, 0.7),
                s: R(0.4, 0.9) * u,
                c: '#9fd0ff'
              });
            }
          }
          if (q < 0.34) {
            const a = q < 0.07 ? 1 : q < 0.11 ? 0.35 : clamp((0.34 - q) / 0.2);
            add(c, () => {
              glow(c, z.x, z.y - 2 * u, 20 * u, '#8fc0ff', a);
              glow(c, PF[i].P[0][0], 2 * u, 20 * u, '#8fb0ff', a * 0.8);
              blitz(c, PF[i].P, 0.8 * u, '#7fb4ff', a);
              PF[i].Q.forEach(P => blitz(c, P, 0.26 * u, '#7fb4ff', a * 0.8));
            });
          }
          if (q > 0.05 && q < 2.3 && Math.random() < 0.5)
            RA.neu({ x: z.x + R(-2, 2) * u, y: z.y - 4 * u, vx: R(-1, 1) * u, vy: -R(5, 9) * u, l: R(0.8, 1.3), s: R(1, 1.8) * u, r: R(0, 6) });
        });
        RA.step(dt, (p, q) => rauch(c, p.x, p.y, p.s * (1 + q * 1.8), '#4a4a58', 0.65 * (1 - q), p.r));
        if (E.watt) {
          const h = back((t - 0.35) / 0.5) * (1 - rein((t - 4.75) / 0.45)),
            q = t - GR,
            wack = q > 0 ? Math.sin(q * 26) * 0.09 * Math.exp(-q * 3.2) : Math.sin(t * 2) * 0.008;
          if (h > 0.01) {
            c.save();
            c.translate(X, Y + 1.5 * u);
            c.rotate(wack);
            c.fillStyle = '#0007';
            c.beginPath();
            c.ellipse(0, 0, 4.5 * u, 1.1 * u, 0, 0, TAU);
            c.fill();
            c.drawImage(BY.maibaum(), -4.7 * u, -25.3 * u * h, 9.4 * u, 25.3 * u * h);
            if (q > 0)
              add(c, () => {
                const a = clamp((2.1 - q) / 1.4) * clamp(q * 9);
                for (let i = 0; i < 6; i++)
                  glow(
                    c,
                    Math.sin(i * 9 + t * 14) * 0.6 * u,
                    (-23 + i * 4.2) * u,
                    (3.6 + Math.sin(t * 21 + i) * 0.8) * u,
                    i % 2 ? '#8fc4ff' : '#ffffff',
                    0.75 * a
                  );
              });
            c.restore();
          }
        }
        // Aufladen in den Wolken
        const la = clamp((t - 2.15) / (GR - 2.15));
        if (t > 2.15 && t < GR)
          add(c, () => {
            glow(c, X, 5 * u, (6 + 20 * la) * u, '#a8c8ff', la);
            for (let i = 0; i < 5; i++) {
              const a = R(0, TAU),
                r = (12 + 24 * (1 - la)) * u;
              blitz(c, zack(X + Math.cos(a) * r, 5 * u + Math.sin(a) * r * 0.4, X, 5 * u, 3 * u, 4), 0.16 * u, '#9fc4ff', la * R(0.3, 1));
            }
          });
        // Der große Einschlag
        const q = t - GR;
        if (q > 0) {
          if (!gross) {
            gross = [
              zack(X + 3 * u, -2 * u, X, OB, E.watt ? 3 * u : 7 * u, 6),
              zack(X - 3 * u, -2 * u, X, OB, E.watt ? 4 * u : 9 * u, 6),
              ...many(7, () => zack(X, Y, X + R(-34, 34) * u, Y + R(-9, 13) * u, 5 * u, 5))
            ];
            for (let i = 0; i < 46; i++) {
              const a = R(-Math.PI, 0);
              F.neu({
                x: X,
                y: Y,
                vx: Math.cos(a) * R(12, 66) * u,
                vy: Math.sin(a) * R(12, 60) * u,
                g: 80 * u,
                l: R(0.5, 1.2),
                s: R(0.5, 1.2) * u,
                c: i % 3 ? '#a8d4ff' : '#ffe9a8'
              });
            }
          }
          const a = q < 0.1 ? 1 : clamp((0.62 - q) / 0.5) * (0.75 + 0.25 * Math.sin(q * 70));
          if (q < 0.1) dunkel(c, E, '200,220,255', 0.55 * (1 - q / 0.1));
          if (a > 0)
            add(c, () => {
              glow(c, X, OB, 60 * u, '#8fbcff', a);
              blitz(c, gross[0], 2.3 * u, '#5f9cff', a);
              blitz(c, gross[1], 1.2 * u, '#8f7dff', a * 0.8);
              gross.slice(2).forEach(P => blitz(c, P, 0.5 * u, '#7fb4ff', a));
            });
          welle(c, X, Y, q / 0.7, 66 * u, 3.5 * u, '#bfe0ff', 0.55);
          welle(c, X, Y, (q - 0.12) / 0.7, 48 * u, 2 * u, '#8f9dff', 0.55);
          // Brandspur
          c.save();
          c.translate(X, Y);
          c.scale(1, 0.45);
          add(c, () => {
            const g = clamp((2 - q) / 1.2) * clamp(q * 8);
            c.strokeStyle = '#ff9a4a';
            c.lineWidth = 0.4 * u;
            c.globalAlpha = g * 0.9;
            for (let i = 0; i < 9; i++) {
              const w = (i / 9) * TAU + 0.3;
              c.beginPath();
              c.moveTo(0, 0);
              c.lineTo(Math.cos(w) * 6 * u, Math.sin(w) * 6 * u);
              c.lineTo(Math.cos(w + 0.25) * 11 * u, Math.sin(w + 0.25) * 11 * u);
              c.lineTo(Math.cos(w + 0.05) * (15 + (i % 3) * 3) * u, Math.sin(w + 0.05) * (15 + (i % 3) * 3) * u);
              c.stroke();
            }
            c.globalAlpha = 1;
          });
          c.restore();
          // Kugelblitz wandert zum Gewinner und bleibt als knisternder Ring
          const k = inout((q - 0.4) / 0.75),
            ka = clamp((q - 0.3) * 5),
            bx = mix(X, E.x, k),
            by = mix(Y, E.y, k) - Math.sin(k * Math.PI) * 8 * u,
            end = clamp((5.2 - t) * 3);
          if (t - arAt > 0.05) {
            arAt = t;
            ar = many(7, () => {
              const a = R(0, TAU),
                r = k < 1 ? 5 * u : 9.5 * u,
                b = a + R(0.6, 1.5);
              return zack(
                bx + Math.cos(a) * r,
                by + Math.sin(a) * r * (k < 1 ? 1 : 0.8),
                bx + Math.cos(b) * r,
                by + Math.sin(b) * r * (k < 1 ? 1 : 0.8),
                2 * u,
                4
              );
            });
          }
          add(c, () => {
            if (k < 1) {
              glow(c, bx, by, 9 * u, '#7fb4ff', ka);
              glow(c, bx, by, 4.5 * u, '#ffffff', ka);
            } else {
              const z = q - 1.15;
              glow(c, E.x, E.y, 22 * u, '#7fb4ff', clamp(1 - z / 0.3) + 0.5 * end);
            }
            ar.forEach(P => blitz(c, P, 0.2 * u, '#8fc4ff', ka * end));
          });
          if (k >= 1) welle(c, E.x, E.y, (q - 1.15) / 0.5, 30 * u, 2 * u, '#cfe6ff');
        }
        add(c, () => F.step(dt, (p, k) => glow(c, p.x, p.y, p.s * 1.7, p.c, 1 - k)));
        if (hell > 0)
          add(c, () => {
            const a = hell * clamp((5.35 - t) * 3);
            c.globalAlpha = 0.4 * a;
            c.fillStyle = lin(c, 0, 0, 0, E.y + 6 * u, [
              [0, '#fff0c0'],
              [1, '#ffe08a10']
            ]);
            poly(c, [
              [E.x + 6 * u, -2 * u],
              [E.x + 14 * u, -2 * u],
              [E.x + 10 * u, E.y + 6 * u],
              [E.x - 10 * u, E.y + 6 * u]
            ]);
            c.fill();
            c.globalAlpha = 1;
            glow(c, E.x, E.y, 20 * u, '#ffe08a', 0.8 * a);
          });
      };
    }
  };

  /* ---------- Feuerwerk: Raketen von allen Plätzen, am Ende ein Pik aus Gold am Nachthimmel ---------- */
  FX.fx_firework = {
    ms: 6400,
    hoch: 1,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        ruf = rufer(E),
        F = teile(),
        G = teile(),
        ST = many(46, () => [R(0, W), R(0, H * 0.6), R(0.1, 0.28) * u, R(0, 6)]),
        FARB = E.watt
          ? [
              ['#6fb8ff', '#ffffff'],
              ['#ffffff', '#9fd0ff'],
              ['#ffd24d', '#fff6c0'],
              ['#3f9bff', '#ffffff'],
              ['#ffffff', '#5fb0ff'],
              ['#9fd0ff', '#ffe9a8']
            ]
          : [
              ['#ff5d6c', '#ffd0a0'],
              ['#5fd3ff', '#ffffff'],
              ['#ffd24d', '#fff6c0'],
              ['#8fff9d', '#ffffa0'],
              ['#d08bff', '#ffc0f0'],
              ['#ff9a3a', '#fff0b0']
            ],
        start = () => {
          const s = E.seats.length && Math.random() < 0.7 ? any(E.seats) : null;
          return s ? [s.x, s.y - 3 * u] : [R(0.1, 0.9) * W, H];
        };
      // Rakete: Start, Zünden, Ort, Größe, Art (0 Kugel, 1 Trauerweide, 2 Ring, 3 Herz, 4 Knister, 5 Doppelkugel)
      const RAK = [
          [0.1, 0.3, 0.26, 24, 0],
          [0.42, 0.68, 0.2, 26, 1],
          [0.75, 0.5, 0.3, 25, 2],
          [1.08, 0.16, 0.24, 22, 4],
          [1.35, 0.82, 0.34, 24, 3],
          [1.65, 0.4, 0.18, 27, 5],
          [1.95, 0.62, 0.36, 23, 0],
          [2.2, 0.22, 0.4, 25, 2],
          [2.45, 0.8, 0.2, 26, 1],
          [2.75, 0.5, 0.24, 30, 5]
        ]
          .concat(many(7, i => [3.25 + i * 0.1, 0.1 + i * 0.133, i % 2 ? 0.18 : 0.38, 21, [0, 5, 2, 4, 0, 2, 5][i]]))
          .map(([at, x, y, r, art], i) => {
            const [sx, sy] = start();
            return { at, x: x * W, y: y * H, r: r * u, art, sx, sy, k: FARB[i % 6], b: at + 0.52 };
          }),
        PIK = 4.35,
        SP = (() => {
          const v = document.createElement('canvas');
          v.width = v.height = 60;
          const c = v.getContext('2d');
          c.translate(30, 31);
          c.scale(E.watt ? 2.15 : 1.9, E.watt ? 2.15 : 1.9);
          c.lineWidth = E.watt ? 1.1 : 1.3;
          c.stroke(E.watt ? root.Effekte.Bayern.BREZN : SUIT[0]);
          const d = c.getImageData(0, 0, 60, 60).data,
            P = [];
          for (let y = 0; y < 60; y++) for (let x = 0; x < 60; x++) if (d[(y * 60 + x) * 4 + 3] > 120) P.push([(x - 30) / 30, (y - 30) / 30]);
          return P.sort(() => Math.random() - 0.5)
            .slice(0, 130)
            .map(p => ({ p, f: R(0, 6), g: R(0, 0.35) }));
        })();
      const los = {};
      let licht = [];
      return (c, t, dt) => {
        const an = fenster(t, 0, 6.2, 0.4, 0.7),
          PX = W / 2,
          PY = 15.5 * u;
        dunkel(c, E, '3,5,22', 0.74 * an);
        c.fillStyle = '#fff';
        for (const [x, y, r, p] of ST) {
          c.globalAlpha = an * (0.4 + 0.4 * Math.sin(t * 3 + p));
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        }
        c.globalAlpha = 1;
        ruf('b', t, 0.2, 'blick', { x: W * 0.5, y: H * 0.15 });
        ruf('w', t, 0.7, 'gefuehl', { k: 'wow', ms: 1800 });
        ruf('w2', t, 3.9, 'gefuehl', { k: 'wow', ms: 2000 });
        ruf('p', t, PIK, 'beben', { s: 1.2 * u, ms: 500 });
        ruf('h', t, PIK, 'huepf', { x: PX, y: PY, h: 3 * u, ms: 560 });
        RAK.forEach((k, i) => {
          if (i % 2 === 0) ruf('r' + i, t, k.b, 'beben', { s: 0.35 * u, ms: 150 });
        });
        // Lichtschein der Explosionen auf Tisch und Raum
        add(c, () => {
          licht = licht.filter(l => t - l.t < 0.7).slice(-5);
          for (const l of licht) {
            const a = 1 - (t - l.t) / 0.7;
            glow(c, l.x, l.y, 32 * u, l.c, 0.55 * a);
            c.save();
            c.translate(l.x * 0.6 + W * 0.2, H * 0.72);
            c.scale(1, 0.3);
            glow(c, 0, 0, 44 * u, l.c, 0.34 * a);
            c.restore();
          }
        });
        RAK.forEach((k, i) => {
          const q = (t - k.at) / 0.52;
          if (q < 0) return;
          if (q < 1) {
            const e = 1 - (1 - q) ** 1.7,
              x = mix(k.sx, k.x, e) + Math.sin(q * 20) * 0.3 * u,
              y = mix(k.sy, k.y, e);
            add(c, () => {
              glow(c, x, y, 2.2 * u, '#ffe9b0', 1);
            });
            G.neu({ x, y, vx: R(-2, 2) * u, vy: R(4, 12) * u, l: R(0.25, 0.5), s: R(0.4, 0.8) * u, c: '#ffb85a' });
            G.neu({ x, y, vx: R(-1, 1) * u, vy: R(3, 8) * u, l: R(0.25, 0.5), s: R(0.3, 0.7) * u, c: '#ff8a3a' });
            return;
          }
          if (los[i]) return;
          los[i] = 1;
          licht.push({ x: k.x, y: k.y, c: k.k[0], t });
          const n = [64, 46, 40, 44, 54, 70][k.art];
          for (let j = 0; j < n; j++) {
            let a = (j / n) * TAU + R(-0.04, 0.04),
              v = k.r * (k.art === 2 || k.art === 3 ? 1 : R(0.75, 1.05));
            let vx = Math.cos(a),
              vy = Math.sin(a);
            if (k.art === 0 || k.art === 4) {
              const z = Math.sqrt(1 - R(0, 0.92) ** 2);
              vx *= z;
              vy *= z;
            }
            if (k.art === 2) vy *= 0.42;
            if (k.art === 3) {
              vx = (16 * Math.sin(a) ** 3) / 15;
              vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15;
            }
            if (k.art === 5 && j % 2) v *= 0.5;
            F.neu({
              x: k.x,
              y: k.y,
              vx: vx * v * 2.7,
              vy: vy * v * 2.7,
              d: k.art === 1 ? 2.1 : 2.7,
              g: (k.art === 1 ? 17 : 8) * u,
              l: k.art === 1 ? R(1.5, 2) : R(0.95, 1.35),
              s: R(0.55, 0.85) * u,
              c: k.art === 1 ? '#ffcf5a' : k.art === 5 && j % 2 ? k.k[1] : k.k[0],
              art: k.art,
              px: k.x,
              py: k.y
            });
          }
        });
        add(c, () => {
          G.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 1.5, p.c, 0.8 * (1 - q)));
          c.lineCap = 'round';
          F.step(dt, (p, q) => {
            const a = q < 0.7 ? 1 : (1 - q) / 0.3,
              z = p.art === 1 ? 0.16 : 0.06;
            c.globalAlpha = a * 0.8;
            c.strokeStyle = p.c;
            c.lineWidth = p.s * 0.5;
            c.beginPath();
            c.moveTo(p.x, p.y);
            c.lineTo(p.x - p.vx * z, p.y - p.vy * z);
            c.stroke();
            c.globalAlpha = 1;
            glow(c, p.x, p.y, p.s * 1.7, p.c, a);
            if (p.art === 4 && q > 0.45 && Math.random() < 0.3) stern(c, p.x + R(-1, 1) * u, p.y + R(-1, 1) * u, R(1, 2.2) * u, 0.9);
          });
          RAK.forEach(k => {
            const f = t - k.b;
            if (f > 0 && f < 0.16) {
              glow(c, k.x, k.y, 16 * u, '#ffffff', 1 - f / 0.16);
            }
          });
        });
        // Das goldene Pik
        const up = (t - PIK + 0.62) / 0.62;
        if (up > 0 && up < 1) {
          const y = mix(H, PY, 1 - (1 - up) ** 1.8);
          add(c, () => glow(c, PX, y, 3.4 * u, '#fff0b0', 1));
          for (let i = 0; i < 3; i++)
            G.neu({ x: PX + R(-0.5, 0.5) * u, y, vx: R(-3, 3) * u, vy: R(6, 18) * u, l: R(0.4, 0.7), s: R(0.6, 1.1) * u, c: '#ffcf5a' });
        }
        const q = t - PIK;
        if (q > 0)
          add(c, () => {
            glow(c, PX, PY, 60 * u, '#fff0c0', clamp(1 - q / 0.4));
            strahlen(c, PX, PY, 24, 80 * u, 0.03, '#ffd86a', 0.55 * clamp(1.3 - q), q * 0.4);
            glow(c, PX, PY, 26 * u, '#ffb03a', 0.5 * fenster(t, PIK, 5.9, 0.2, 0.5));
            for (const s of SP) {
              const e = back(q / 0.5),
                fall = Math.max(0, q - 0.85 - s.g),
                zug = inout(fall / 0.75),
                x = mix(PX + s.p[0] * 16 * u * e, E.x + s.p[0] * 5 * u, zug),
                y = mix(PY + s.p[1] * 14.5 * u * e, E.y + s.p[1] * 3 * u, zug * zug),
                a = clamp((6.25 - t) * 3) * (0.65 + 0.35 * Math.sin(t * 16 + s.f));
              if (fall > 0) {
                c.globalAlpha = 0.4 * a;
                c.strokeStyle = '#ffcf5a';
                c.lineWidth = 0.3 * u;
                c.beginPath();
                c.moveTo(x, y);
                c.lineTo(x - (E.x - PX) * 0.05, y - 4 * u);
                c.stroke();
                c.globalAlpha = 1;
              }
              glow(c, x, y, 1.5 * u, '#ffd24d', a);
              glow(c, x, y, 0.7 * u, '#ffffff', a);
            }
          });
        welle(c, PX, PY, q / 0.8, 62 * u, 2.6 * u, '#ffe9a8');
        schein(c, E, fenster(t, 5.25, 6.35, 0.4, 0.4));
      };
    }
  };

  /* ---------- Goldregen: ein Tropfen flüssiges Gold überzieht alles, dann regnet es Schätze und eine Krone sinkt herab ---------- */
  FX.fx_gold = {
    ms: 6200,
    hoch: 0,
    make: E => {
      const u = E.u,
        W = E.W,
        H = E.H,
        X = E.px,
        Y = E.py + 6 * u,
        ruf = rufer(E),
        FALL = 0.62,
        WELLE = 0.95,
        ZUR = 4.7,
        KRONE = 3.2,
        F = teile(),
        REG = teile(),
        KZ = many(16, i => ({ a: (i / 16) * TAU, h: R(5, 9) * u, w: R(0.8, 1.4) * u })),
        KA = R(0, 6),
        kante = (a, t) => 1 + 0.05 * Math.sin(a * 3 + KA + t * 1.3) + 0.035 * Math.sin(a * 5 - KA - t * 2) + 0.02 * Math.sin(a * 9 + t * 3),
        HAUF = many(90, i => ({ x: R(0, W), h: R(0, 1), k: i % 9 === 0 ? 1 : 0, r: R(-0.6, 0.6), s: R(1.3, 1.9) * u, f: R(-0.8, 0.8) })).sort(
          (a, b) => b.h - a.h
        );
      let mess = 0;
      const barren = pic('barren', 160, 90, c => {
        c.fillStyle = lin(c, 0, 20, 0, 88, [
          [0, '#ffe58a'],
          [1, '#b9780f']
        ]);
        poly(c, [
          [8, 84],
          [34, 30],
          [126, 30],
          [152, 84]
        ]);
        c.fill();
        c.fillStyle = lin(c, 30, 8, 126, 32, [
          [0, '#fffbe0'],
          [0.5, '#ffe27a'],
          [1, '#f0b838']
        ]);
        poly(c, [
          [34, 30],
          [48, 10],
          [112, 10],
          [126, 30]
        ]);
        c.fill();
        c.strokeStyle = '#8a560a';
        c.lineWidth = 2;
        c.strokeRect(52, 44, 56, 24);
        c.save();
        c.translate(80, 56);
        c.fillStyle = '#8a560a';
        c.fill(SUIT[0]);
        c.restore();
      });
      const krone = pic('krone', 300, 220, c => {
        const g = lin(c, 0, 20, 300, 200, [
          [0, '#fff6c0'],
          [0.35, '#ffd24d'],
          [0.7, '#d18f1a'],
          [1, '#8a560a']
        ]);
        c.fillStyle = '#8f0f2a';
        c.beginPath();
        c.ellipse(150, 128, 104, 60, 0, Math.PI, 0);
        c.fill();
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(34, 190);
        c.lineTo(14, 66);
        c.lineTo(78, 122);
        c.lineTo(104, 40);
        c.lineTo(132, 112);
        c.lineTo(150, 16);
        c.lineTo(168, 112);
        c.lineTo(196, 40);
        c.lineTo(222, 122);
        c.lineTo(286, 66);
        c.lineTo(266, 190);
        c.quadraticCurveTo(150, 214, 34, 190);
        c.fill();
        c.strokeStyle = '#7a4b08';
        c.lineWidth = 3;
        c.stroke();
        c.fillStyle = '#fff3b8';
        c.beginPath();
        c.moveTo(34, 166);
        c.quadraticCurveTo(150, 190, 268, 166);
        c.lineTo(267, 176);
        c.quadraticCurveTo(150, 200, 35, 176);
        c.fill();
        for (const [x, y, r, k] of [
          [14, 62, 11, '#7fd8ff'],
          [104, 36, 11, '#ff4a6a'],
          [150, 14, 14, '#7fffb0'],
          [196, 36, 11, '#ff4a6a'],
          [286, 62, 11, '#7fd8ff'],
          [90, 156, 12, '#3a9bff'],
          [150, 160, 16, '#ff2f55'],
          [210, 156, 12, '#3a9bff']
        ]) {
          c.fillStyle = rad(c, x - r * 0.3, y - r * 0.3, 0, r * 1.2, [
            [0, '#ffffff'],
            [0.4, k],
            [1, '#00000090']
          ]);
          c.beginPath();
          c.arc(x, y, r, 0, TAU);
          c.fill();
        }
      });
      const schatz = E.watt ? BY.krug() : barren,
        haupt = E.watt ? BY.hut() : krone,
        SCHAUM = many(74, i => ({ a: (i / 74) * TAU + R(-0.03, 0.03), r: R(1.1, 2.6) * u, d: R(-0.6, 0.9) * u })),
        PERLEN = many(46, () => ({ x: R(-0.95, 0.95), y: R(-0.9, 0.9), s: R(0.25, 0.75) * u, v: R(0.35, 0.8), p: R(0, 1) }));
      return (c, t, dt) => {
        dunkel(c, E, '26,12,2', 0.5 * fenster(t, 0, 5.8, 0.5, 0.6));
        ruf('b', t, 0.15, 'blick', { x: X, y: 4 * u });
        ruf('p', t, FALL, 'beben', { s: 0.8 * u, ms: 280 });
        ruf('h', t, FALL, 'huepf', { x: X, y: Y, h: 2 * u, ms: 460 });
        ruf('f', t, WELLE, 'farbe', {
          x: X,
          y: Y,
          v: 46 * u,
          f: 'grayscale(1) sepia(1) saturate(4.500) hue-rotate(-8deg) brightness(1.150) contrast(1.150)',
          ms: (ZUR - WELLE) * 1000
        });
        ruf('kr', t, KRONE, 'bild', {
          img: haupt,
          x: E.x,
          y: E.y - (E.watt ? 5.4 : 4.9) * u,
          b: (E.watt ? 12.5 : 10.5) * u,
          fall: 26 * u,
          land: 700,
          ms: 2800
        });
        ruf('k', t, KRONE + 0.7, 'beben', { s: 0.7 * u, ms: 260 });
        for (const [i, z] of [2.1, 2.5, 2.9, 3.3, 3.7].entries()) ruf('t' + i, t, z, 'beben', { s: 0.22 * u, ms: 130 });
        // Flüssiges Gold breitet sich über den Tisch aus und fließt am Ende zum Gewinner zurück
        const w = inout((t - FALL) / 1.7),
          z = inout((t - ZUR) / 0.8),
          rr = w * 66 * u * (1 - z),
          mx = mix(X, E.x, z),
          my = mix(Y + 4 * u, E.y, z);
        if (rr > 1) {
          c.save();
          c.beginPath();
          for (let i = 0; i <= 90; i++) {
            const a = (i / 90) * TAU,
              r = rr * kante(a, t),
              x = mx + Math.cos(a) * r,
              y = my + Math.sin(a) * r * 0.52;
            i ? c.lineTo(x, y) : c.moveTo(x, y);
          }
          c.closePath();
          c.shadowColor = '#ffb82a';
          c.shadowBlur = 3 * u;
          const o = ((t * 14) % 40) * u;
          c.fillStyle = lin(c, mx - 60 * u + o, my - 20 * u, mx + 20 * u + o, my + 24 * u, [
            [0, '#a86a0c'],
            [0.18, '#f6c53f'],
            [0.3, '#fff6c9'],
            [0.42, '#e0a326'],
            [0.6, '#c98516'],
            [0.74, '#ffe58a'],
            [0.86, '#d3921c'],
            [1, '#a86a0c']
          ]);
          c.globalAlpha = 0.93;
          c.fill();
          c.shadowBlur = 0;
          c.clip();
          add(c, () => {
            for (let i = 0; i < 7; i++) {
              const q = (t * 0.5 + i / 7) % 1;
              ring(c, mx, my, rr * q * 1.1, 1.5 * u * (1 - q), '#fff3c0', 0.4 * (1 - q), 0.52);
            }
            if (E.watt)
              for (const k of PERLEN) {
                const q = (t * k.v + k.p) % 1;
                ring(
                  c,
                  mx + k.x * rr * 0.9,
                  my + (k.y * 0.5 - q * 0.16) * rr,
                  k.s * (0.6 + q * 0.6),
                  0.16 * u,
                  '#fff6d8',
                  Math.sin(q * Math.PI) * 0.9
                );
              } // Kohlensäure
          });
          c.restore();
          c.strokeStyle = '#fff3c0';
          c.lineWidth = 0.35 * u;
          c.globalAlpha = 0.8 * (1 - z);
          c.beginPath();
          for (let i = 0; i <= 90; i++) {
            const a = (i / 90) * TAU,
              r = rr * kante(a, t),
              x = mx + Math.cos(a) * r,
              y = my + Math.sin(a) * r * 0.52;
            i ? c.lineTo(x, y) : c.moveTo(x, y);
          }
          c.closePath();
          c.stroke();
          c.globalAlpha = 1;
          if (E.watt)
            for (const [f, o] of [
              ['#e3cf9d', 0.45 * u],
              ['#fffdf4', 0]
            ]) {
              c.fillStyle = f;
              for (const k of SCHAUM) {
                const r = rr * kante(k.a, t) + k.d,
                  s = k.r * (1 - z) * clamp(rr / (14 * u));
                c.beginPath();
                c.arc(mx + Math.cos(k.a) * r, my + Math.sin(k.a) * r * 0.52 + o, Math.max(0, s), 0, TAU);
                c.fill();
              }
            } // Schaumrand
        }
        // Der Tropfen und seine Krone aus Spritzern
        if (t < FALL) {
          const q = t / FALL,
            y = mix(-6 * u, Y, rein(q)),
            s = 3 * u;
          c.fillStyle = rad(c, X - s * 0.3, y, 0, s * 1.6, [
            [0, '#fffbe0'],
            [0.35, '#ffd24d'],
            [1, '#a8690c']
          ]);
          c.beginPath();
          c.moveTo(X, y - s * (1.6 + q * 1.6));
          c.bezierCurveTo(X + s * 0.4, y - s * 0.8, X + s, y - s * 0.2, X + s, y + s * 0.2);
          c.arc(X, y + s * 0.2, s, 0, Math.PI);
          c.bezierCurveTo(X - s, y - s * 0.2, X - s * 0.4, y - s * 0.8, X, y - s * (1.6 + q * 1.6));
          c.fill();
          add(c, () => glow(c, X, y, 8 * u, '#ffcf5a', 0.7));
        }
        const sp = (t - FALL) / 0.6;
        if (sp > 0 && sp < 1) {
          const h = Math.sin(sp * Math.PI),
            r = 6 * u * (1 + sp * 1.2);
          c.fillStyle = lin(c, 0, Y - 10 * u, 0, Y, [
            [0, '#fff6c9'],
            [0.5, '#f6c53f'],
            [1, '#b9780f']
          ]);
          for (const k of KZ) {
            const x = X + Math.cos(k.a) * r,
              y = Y + Math.sin(k.a) * r * 0.4,
              tx = X + Math.cos(k.a) * r * 1.45,
              ty = y - k.h * h;
            c.beginPath();
            c.moveTo(x - k.w, y + 0.5 * u);
            c.quadraticCurveTo(tx - k.w * 0.3, y - k.h * h * 0.5, tx, ty);
            c.quadraticCurveTo(tx + k.w * 0.3, y - k.h * h * 0.5, x + k.w, y + 0.5 * u);
            c.fill();
            c.beginPath();
            c.arc(tx, ty - 0.6 * u, 0.8 * u * h, 0, TAU);
            c.fill();
          }
        }
        add(c, () => {
          if (rr > 1 && z === 0)
            for (let i = 0; i < 9; i++) {
              const a = i * 2.399 + Math.floor(t * 2.5 + i * 0.37) * 1.7,
                q = (t * 2.5 + i * 0.37) % 1,
                r = rr * (0.25 + ((i * 0.618) % 1) * 0.7);
              stern(c, mx + Math.cos(a) * r, my + Math.sin(a) * r * 0.5, 2.6 * u * Math.sin(q * Math.PI), Math.sin(q * Math.PI));
            }
        });
        // Es regnet Münzen und Barren, unten wächst der Schatz
        if (t > 1.7 && t < 4.35) {
          mess += dt * 30;
          while (mess > 1) {
            mess--;
            const b = Math.random() < 0.2;
            REG.neu({
              x: R(0.02, 0.98) * W,
              y: -5 * u,
              vy: R(10, 26) * u,
              vx: R(-3, 3) * u,
              g: 52 * u,
              l: 2.4,
              s: b ? R(5.5, 7) * u : R(1.5, 2.3) * u,
              b,
              p: R(0, 6),
              f: R(5, 11),
              r: R(-0.5, 0.5),
              w: b ? R(-1.2, 1.2) : 0,
              bo: H - R(1, 7) * u
            });
          }
        }
        REG.step(dt, p => {
          if (p.y > p.bo && p.vy > 0) {
            if (!p.h) for (let i = 0; i < 3; i++) F.neu({ x: p.x, y: p.bo, vx: R(-14, 14) * u, vy: -R(4, 16) * u, g: 50 * u, l: 0.4, s: 0.6 * u });
            p.h = (p.h || 0) + 1;
            p.vy *= -0.28;
            p.y = p.bo;
            if (p.h > 2) p.t = p.l;
          }
          if (p.b) put(c, schatz, p.x, p.y, E.watt ? p.s * 0.85 : p.s, p.r, 1, 1, 1);
          else if (E.watt && p.p > 3) BY.brezn(c, p.x, p.y, p.s * 1.35, t * p.f * 0.4 + p.p);
          else muenze(c, p.x, p.y, p.s, t * p.f + p.p, Math.sin(p.p) * 0.7);
        });
        const hh = ease((t - 1.9) / 2.3) * (1 - rein((t - 5.25) / 0.6));
        if (hh > 0)
          for (const m of HAUF) {
            const rand = Math.abs(m.x / W - 0.5) * 2,
              hoch = (1.5 + 8.5 * rand ** 1.6) * u,
              y = H + 2.5 * u - m.h * hoch * hh - 1.5 * u * hh;
            if (m.k) put(c, schatz, m.x, y - (E.watt ? 1.6 : 0.6) * u, (E.watt ? 5.4 : 6.2) * u, m.r * (E.watt ? 0.35 : 0.6));
            else if (E.watt && m.f > 0) BY.brezn(c, m.x, y, m.s * 1.3, m.r * 2);
            else muenze(c, m.x, y, m.s, 0.9 + m.f * 0.5, m.r);
          }
        add(c, () => F.step(dt, (p, q) => glow(c, p.x, p.y, p.s * 1.7, '#ffd86a', 1 - q)));
        // Die Krone
        const kq = clamp((t - KRONE) / 0.7),
          ka = clamp((t - KRONE) * 4) * clamp((6.1 - t) * 3);
        if (ka > 0) {
          const zy = E.y - (E.echt ? 4.9 : 5.6) * u,
            y = mix(zy - 24 * u, zy, prall(kq)),
            s = Math.sin((t - KRONE) * 3) * 0.05 * (1 - kq);
          add(c, () => {
            strahlen(c, E.x, zy, 16, 34 * u, 0.08, '#ffe08a', 0.6 * ka, t * 0.7);
            glow(c, E.x, zy, 15 * u, '#ffcf5a', 0.7 * ka);
          });
          if (!E.echt) put(c, haupt, E.x, y, 11 * u, s, 1, 1, ka);
          const g = t - KRONE - 0.75;
          add(c, () => {
            stern(c, E.x + 4 * u, y - 3 * u, 5 * u * Math.sin(clamp(g / 0.5) * Math.PI), Math.sin(clamp(g / 0.5) * Math.PI));
          });
          welle(c, E.x, E.y - 3 * u, g / 0.5, 26 * u, 1.6 * u, '#ffe9a8');
        }
        schein(c, E, 0.9 * fenster(t, KRONE + 0.5, 6.1, 0.4, 0.5));
      };
    }
  };

  Object.assign(root.Effekte.FX, FX);
  Object.assign(root.Effekte.AT, {
    fx_confetti: 0.53,
    fx_hearts: 0.27,
    fx_coins: 0.55,
    fx_cards: 0.74,
    fx_bolt: 0.545,
    fx_firework: 0.77,
    fx_gold: 0.52
  });
})(globalThis);
