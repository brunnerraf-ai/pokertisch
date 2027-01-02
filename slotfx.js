/* Effekte am Automaten „Blattgold“. Sie laufen auf derselben Maschine wie die vom Blackjack-Tisch (jackfx.js) und melden sich dort an:
   fontaene (Goldmünzen sprudeln und prallen ab), truhe (Truhe platzt auf), landung (Joker schlägt ein), glutsaeule (Spannung an einer Walze), sternenregen (um große Schrift), wirbel (Lichtstaub beim Jokerregen) */
(function (root) {
  'use strict';
  const { FX, H } = root.Jackfx,
    { zw, cl, glut, strahl, stern, teile, ringMal, bild, blatt } = H,
    R = Math.random,
    TAU = Math.PI * 2;
  // Goldmünze von vorn, mit Ass darauf
  H.gold = () =>
    bild('gold', () =>
      blatt(72, 72, c => {
        c.translate(36, 36);
        const g = c.createLinearGradient(-30, -34, 30, 34);
        [
          [0, '#fffbe0'],
          [0.3, '#f6cf62'],
          [0.52, '#c98d1e'],
          [0.7, '#f3cd62'],
          [1, '#9a6612']
        ].forEach(([p, f]) => g.addColorStop(p, f));
        c.fillStyle = '#6a4206';
        c.beginPath();
        c.arc(0, 0, 35, 0, TAU);
        c.fill();
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, 33, 0, TAU);
        c.fill();
        c.lineWidth = 2.5;
        c.strokeStyle = '#8a5a0e';
        c.beginPath();
        c.arc(0, 0, 26, 0, TAU);
        c.stroke();
        c.fillStyle = '#8a5a0e';
        c.font = "700 40px 'Barlow Condensed', sans-serif";
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('A', 0, 2);
      })
    );
  const muenzen = (o, u) => {
    // o: { x, y, n, v [von, bis], auf, breit, ms, H }
    const L = Array.from({ length: o.n }, (_, i) => {
      const a = o.auf + (R() - 0.5) * o.breit,
        v = zw(...o.v) * u;
      return {
        t: (i / o.n) * (o.ueber || 0.7),
        x: o.x + zw(-1, 1) * u,
        y: o.y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        d: R() * 6,
        vd: zw(7, 16),
        s: zw(1, 1.9) * u,
        p: 0
      };
    });
    return (c, t, dt) => {
      const m = H.gold();
      for (const p of L) {
        if (t < p.t) continue;
        p.vy += 95 * u * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.d += p.vd * dt;
        if (p.y > o.H - p.s && p.vy > 0 && p.p < 2) {
          // prallt am unteren Rand ab
          p.p++;
          p.y = o.H - p.s;
          p.vy *= -0.42;
          p.vx *= 0.7;
        }
        if (p.y > o.H + p.s * 2) continue;
        const k = Math.cos(p.d);
        c.save();
        c.translate(p.x, p.y);
        c.rotate(p.d * 0.15);
        c.scale(Math.max(0.12, Math.abs(k)), 1);
        c.drawImage(m, -p.s, -p.s, 2 * p.s, 2 * p.s);
        if (Math.abs(k) > 0.96) {
          c.fillStyle = '#fffdf0';
          stern(c, -p.s * 0.3, -p.s * 0.35, p.s * 0.55);
        }
        c.restore();
      }
    };
  };
  Object.assign(FX, {
    fontaene(o, u) {
      const mal = muenzen({ v: [38, 68], auf: -Math.PI / 2, breit: 0.8, n: 20, ...o, n: Math.round((o.n || 20) * (o.spar ? 0.5 : 1)) }, u);
      return { ms: ((o.ueber || 0.7) + 2) * 1000, mal };
    },
    truhe(o, u) {
      const funken = teile({
        n: o.spar ? 12 : 24,
        x: o.x,
        y: o.y,
        v: [14 * u, 40 * u],
        auf: -Math.PI / 2,
        breit: TAU,
        g: 40 * u,
        luft: 0.8,
        mal(c, p, k) {
          c.fillStyle = p.i < 0.4 ? '#dcbcff' : p.i < 0.8 ? '#ffe28a' : '#fff';
          stern(c, p.x, p.y, 1.25 * u * p.s * (1 - k * 0.6));
        }
      });
      return {
        ms: 1000,
        mal(c, t, dt, q) {
          const r = 15 * u * (0.5 + 0.5 * cl(t / 0.2)),
            a = cl(t / 0.08) * (1 - q);
          c.globalCompositeOperation = 'lighter';
          c.save();
          c.translate(o.x, o.y);
          c.rotate(t * 1.4);
          c.globalAlpha = a * 0.9;
          c.drawImage(strahl('#8a4cff'), -r, -r, 2 * r, 2 * r);
          c.rotate(-t * 2.3);
          c.drawImage(strahl('#c98a1e'), -r * 0.8, -r * 0.8, 1.6 * r, 1.6 * r);
          c.restore();
          c.globalCompositeOperation = 'source-over';
          ringMal(c, o.x, o.y, (3 + 15 * (1 - (1 - q) ** 3)) * u, (1 - q) * 1.1 * u, '#f3e0ff', 1 - q);
          funken(c, t, dt, q);
        }
      };
    },
    landung(o, u) {
      const F = ['#ff5a6a', '#33b56c', '#4f9cf0', '#ffe28a'],
        rauten = teile({
          n: o.spar ? 9 : 18,
          x: o.x,
          y: o.y,
          v: [16 * u, 40 * u],
          auf: -Math.PI / 2,
          breit: 4.4,
          g: 85 * u,
          mal(c, p) {
            const s = 1.1 * u * p.s;
            c.save();
            c.translate(p.x, p.y);
            c.rotate(p.d);
            c.scale(0.3 + 0.7 * Math.abs(Math.cos(p.d * 1.6)), 1);
            c.fillStyle = F[Math.floor(p.i * 4)];
            c.beginPath();
            c.moveTo(0, -s * 1.3);
            c.lineTo(s * 0.8, 0);
            c.lineTo(0, s * 1.3);
            c.lineTo(-s * 0.8, 0);
            c.fill();
            c.restore();
          }
        });
      return {
        ms: 950,
        mal(c, t, dt, q) {
          const k = cl(t / 0.4);
          ringMal(c, o.x, o.y + 3 * u, (3 + 11 * (1 - (1 - k) ** 2)) * u, (1 - k) * 1.2 * u, '#ffe9a0', 1 - k);
          rauten(c, t, dt, q);
        }
      };
    },
    // steigende Glut links und rechts einer Walze. x, y = oben links, b, h
    glutsaeule(o, u) {
      const L = [];
      return {
        ms: o.ms || 1000,
        mal(c, t, dt, q) {
          if (q < 0.9)
            for (let i = 0; i < (o.spar ? 1 : 3); i++)
              L.push({
                x: o.x + (R() < 0.5 ? zw(-0.6, 0.8) * u : o.b + zw(-0.8, 0.6) * u),
                y: o.y + o.h * zw(0.3, 1.02),
                v: zw(16, 38) * u,
                l: 0,
                e: zw(0.3, 0.7),
                s: zw(0.5, 1.5) * u
              });
          c.globalCompositeOperation = 'lighter';
          for (let i = L.length - 1; i >= 0; i--) {
            const p = L[i];
            p.l += dt;
            const k = p.l / p.e;
            if (k >= 1) {
              L.splice(i, 1);
              continue;
            }
            p.y -= p.v * dt;
            c.globalAlpha = 1 - k;
            c.drawImage(glut('#ffb02a'), p.x - p.s, p.y - p.s, 2 * p.s, 2 * p.s);
          }
          c.globalAlpha = 1;
          c.globalCompositeOperation = 'source-over';
        }
      };
    },
    sternenregen(o, u) {
      const L = Array.from({ length: o.spar ? 14 : 30 }, () => ({
        x: o.x + (R() - 0.5) * o.b,
        y: o.y + (R() - 0.5) * o.h,
        t: R() * 1.1,
        s: zw(0.8, 2.3) * u
      }));
      return {
        ms: 1500,
        mal(c, t) {
          for (const p of L) {
            const k = (t - p.t) / 0.4;
            if (k <= 0 || k >= 1) continue;
            c.fillStyle = '#fffbe6';
            stern(c, p.x, p.y, p.s * Math.sin(k * 3.14));
          }
        }
      };
    },
    wirbel(o, u) {
      const F = ['#ff7a8a', '#6ae0a0', '#7ab8ff', '#ffe28a'],
        L = Array.from({ length: o.spar ? 30 : 64 }, () => ({
          x: R() * o.W,
          y: -R() * o.H * 0.7,
          v: zw(34, 70) * u,
          s: zw(0.5, 1.2) * u,
          f: F[Math.floor(R() * 4)],
          d: R() * 6
        }));
      return {
        ms: 1700,
        mal(c, t, dt, q) {
          c.globalAlpha = cl((1 - q) / 0.3);
          for (const p of L) {
            p.y += p.v * dt;
            p.d += 6 * dt;
            if (p.y > o.H + 10) continue;
            c.fillStyle = p.f;
            c.save();
            c.translate(p.x, p.y);
            c.scale(0.3 + 0.7 * Math.abs(Math.cos(p.d)), 1);
            c.beginPath();
            c.moveTo(0, -p.s * 1.4);
            c.lineTo(p.s * 0.85, 0);
            c.lineTo(0, p.s * 1.4);
            c.lineTo(-p.s * 0.85, 0);
            c.fill();
            c.restore();
          }
          c.globalAlpha = 1;
        }
      };
    }
  });
})(globalThis);
