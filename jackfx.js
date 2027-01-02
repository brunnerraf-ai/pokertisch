/* Effekte für die Spiele gegen das Haus: hier die vom Blackjack-Tisch, die vom Automaten stehen in slotfx.js und melden sich bei FX an. Alles auf einer Leinwand (#jkfx).
   Kennt keine Regeln: 20_jack.js sagt, was wo passiert, sound.js hat zu jedem Namen den Ton j_<name>.
   chips fliegen, platzt (Karten der Bank zerspringen), strahlen (Blackjack), ring (Verdoppeln), schnitt (Teilen), feuer (Siegesserie), glanz (21), dunkel (Blackjack der Bank).
   Jede Bank geht auf ihre Art unter: fleder Dracula, sand Kleopatra, kurz BEN-7, kanone Rubina, mehl Gerda.
   Die Leinwand läuft nur, solange etwas zu sehen ist. Koordinaten in Bildpunkten des Tisches */
(function (root) {
  'use strict';
  const R = Math.random,
    TAU = Math.PI * 2,
    zw = (a, b) => a + (b - a) * R(),
    cl = x => Math.max(0, Math.min(1, x)),
    BANK = { max: 'fleder', sophia: 'sand', ben: 'kurz', clara: 'kanone', gerda: 'mehl' };
  const blatt = (w, h, mal) => {
    const e = document.createElement('canvas');
    e.width = Math.ceil(w);
    e.height = Math.ceil(h);
    mal(e.getContext('2d'), e.width, e.height);
    return e;
  };
  // Bilder, die oft gebraucht werden, nur einmal malen
  const merk = {},
    bild = (k, f) => merk[k] || (merk[k] = f());
  const glut = f =>
      bild('glut' + f, () =>
        blatt(64, 64, c => {
          const g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
          g.addColorStop(0, '#fff');
          g.addColorStop(0.25, f);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = g;
          c.fillRect(0, 0, 64, 64);
        })
      ),
    wolke = f =>
      bild('wolke' + f, () =>
        blatt(96, 96, c => {
          for (const [x, y, r] of [
            [48, 50, 34],
            [30, 56, 22],
            [66, 56, 23],
            [42, 34, 21],
            [60, 36, 19]
          ]) {
            const g = c.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.1, x, y, r);
            g.addColorStop(0, f);
            g.addColorStop(0.55, f);
            g.addColorStop(1, 'rgba(0,0,0,0)');
            c.globalAlpha = 0.8;
            c.fillStyle = g;
            c.fillRect(x - r, y - r, r * 2, r * 2);
          }
        })
      ),
    muenze = f =>
      bild('chip' + f, () =>
        blatt(60, 60, c => {
          c.translate(30, 30);
          c.fillStyle = f;
          c.beginPath();
          c.arc(0, 0, 29, 0, TAU);
          c.fill();
          c.strokeStyle = '#fffdf4';
          c.lineWidth = 9;
          c.setLineDash([12, 14.7]);
          c.beginPath();
          c.arc(0, 0, 24.5, 0, TAU);
          c.stroke();
          c.setLineDash([]);
          c.lineWidth = 2;
          c.beginPath();
          c.arc(0, 0, 16, 0, TAU);
          c.stroke();
          c.strokeStyle = '#0005';
          c.beginPath();
          c.arc(0, 0, 28.5, 0, TAU);
          c.stroke();
        })
      ),
    strahl = f =>
      bild('strahl' + f, () =>
        blatt(480, 480, c => {
          c.translate(240, 240);
          const g = c.createRadialGradient(0, 0, 20, 0, 0, 240);
          g.addColorStop(0, f);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          c.fillStyle = g;
          for (let i = 0; i < 16; i++) {
            const a = (i / 16) * TAU,
              b = i % 2 ? 0.07 : 0.12;
            c.beginPath();
            c.moveTo(0, 0);
            c.arc(0, 0, 240, a - b, a + b);
            c.fill();
          }
        })
      );
  const stern = (c, x, y, r) => {
    c.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU,
        q = i % 2 ? r * 0.28 : r;
      c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
    }
    c.fill();
  };
  // Teilchen mit Schwerkraft. o: { n, x, y, v [von, bis], auf (Richtung), breit, g, leben, mal(c, p) }
  function teile(o) {
    const L = Array.from({ length: o.n }, () => {
      const a = o.auf + (R() - 0.5) * o.breit,
        v = zw(...o.v);
      return {
        x: o.x + (o.dx ? (R() - 0.5) * o.dx : 0),
        y: o.y + (o.dy ? (R() - 0.5) * o.dy : 0),
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        d: R() * TAU,
        vd: zw(-9, 9),
        s: zw(0.6, 1.3),
        l: zw(0.65, 1),
        i: R()
      };
    });
    return (c, t, dt, q) => {
      for (const p of L) {
        const k = q / p.l;
        if (k >= 1) continue;
        p.vy += o.g * dt;
        const br = 1 - (o.luft || 0) * dt;
        p.vx *= br;
        p.vy *= br;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.d += p.vd * dt;
        c.globalAlpha = k > 0.6 ? (1 - k) / 0.4 : 1;
        o.mal(c, p, k);
      }
      c.globalAlpha = 1;
    };
  }
  const ringMal = (c, x, y, r, b, f, a) => {
    if (a <= 0 || b <= 0) return;
    c.globalAlpha = a;
    c.strokeStyle = f;
    c.lineWidth = b;
    c.beginPath();
    c.ellipse(x, y, r, r * 0.62, 0, 0, TAU);
    c.stroke();
    c.globalAlpha = 1;
  };
  /* Jeder Effekt: (o, u) => { ms, mal(c, t Sekunden, dt, q Anteil 0 bis 1) }. u = Einheit des Tisches */
  const FX = {
    // Chips im Bogen von a nach b. an(i): Chip Nummer i ist da
    chips(o, u) {
      const [ax, ay] = o.von,
        [bx, by] = o.zu,
        n = o.n || 6,
        je = 0.045,
        flug = o.flug || 0.5,
        L = Array.from({ length: n }, (_, i) => ({
          t: i * je,
          h: zw(3, 7) * u,
          dx: zw(-1.6, 1.6) * u,
          dy: zw(-0.8, 0.8) * u,
          w: zw(7, 13),
          f: o.gold ? '' : o.farben[i % o.farben.length],
          da: false
        }));
      return {
        ms: (n * je + flug) * 1000 + 60,
        mal(c, t) {
          const r = 1.35 * u;
          L.forEach((p, i) => {
            const q = (t - p.t) / flug;
            if (q < 0) return;
            if (q >= 1) {
              if (!p.da) {
                p.da = true;
                if (o.an) o.an(i);
              }
              return;
            }
            const e = q * q * (3 - 2 * q),
              x = ax + (bx - ax) * e + p.dx * Math.sin(q * 3.14),
              y = ay + (by - ay) * e - Math.sin(q * 3.14) * p.h + p.dy,
              k = Math.cos(q * p.w);
            c.save();
            c.translate(x, y);
            c.fillStyle = '#0006';
            c.scale(1, Math.max(0.16, Math.abs(k)));
            c.beginPath();
            c.arc(0, r * 0.25, r, 0, TAU);
            c.fill();
            c.drawImage(o.gold ? root.Jackfx.H.gold() : muenze(p.f), -r, -r, 2 * r, 2 * r);
            c.restore();
          });
        }
      };
    },
    platzt(o, u) {
      const scherben = teile({
        n: o.spar ? 16 : 30,
        x: o.x,
        y: o.y,
        dx: o.b,
        dy: o.h * 0.6,
        v: [14 * u, 46 * u],
        auf: -Math.PI / 2,
        breit: TAU * 0.86,
        g: 85 * u,
        mal(c, p) {
          const s = 1.5 * u * p.s;
          c.save();
          c.translate(p.x, p.y);
          c.rotate(p.d);
          c.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.d * 1.3)));
          c.fillStyle = p.i < 0.22 ? '#c8202f' : p.i < 0.34 ? '#15181a' : '#fdfbf5';
          c.beginPath();
          c.moveTo(-s, -s * 0.7);
          c.lineTo(s * 0.9, -s * (0.3 + p.i * 0.5));
          c.lineTo(s * (p.i - 0.3), s);
          c.fill();
          c.restore();
        }
      });
      return {
        ms: 1100,
        mal(c, t, dt, q) {
          if (t < 0.14) {
            c.globalAlpha = 0.75 * (1 - t / 0.14);
            const r = 15 * u;
            c.drawImage(glut('#ffd9a0'), o.x - r, o.y - r, 2 * r, 2 * r);
            c.globalAlpha = 1;
          }
          ringMal(c, o.x, o.y, (4 + 24 * (1 - (1 - q) ** 3)) * u, (1 - q) * 1.1 * u, '#ffe28a', (1 - q) * 0.9);
          scherben(c, t, dt, q);
        }
      };
    },
    strahlen(o, u) {
      const funken = teile({
        n: o.spar ? 12 : 26,
        x: o.x,
        y: o.y,
        v: [12 * u, 40 * u],
        auf: -Math.PI / 2,
        breit: TAU,
        g: 26 * u,
        luft: 1.2,
        mal(c, p, k) {
          c.fillStyle = p.i < 0.5 ? '#fff6cf' : '#ffcf4a';
          stern(c, p.x, p.y, 1.1 * u * p.s * (1 - k * 0.5));
        }
      });
      return {
        ms: o.ms || 2000,
        mal(c, t, dt, q) {
          const a = cl(t / 0.18) * cl((1 - q) / 0.35),
            r = (o.r || 26) * u * (0.55 + 0.45 * (1 - (1 - cl(t / 0.45)) ** 3));
          c.globalCompositeOperation = 'lighter';
          // ohne: nur Ring und Funken, wenn der Effekt über einer Karte liegt
          for (const [s, f] of o.ohne
            ? []
            : [
                [0.5, '#c98a1e'],
                [-0.34, '#7a5210']
              ]) {
            c.save();
            c.translate(o.x, o.y);
            c.rotate(t * s);
            c.globalAlpha = a * 0.8;
            c.drawImage(strahl(f), -r, -r, 2 * r, 2 * r);
            c.restore();
          }
          c.globalCompositeOperation = 'source-over';
          ringMal(c, o.x, o.y, 30 * u * cl(t / 0.5), (1 - cl(t / 0.5)) * 1.2 * u, '#fff3c0', 1 - cl(t / 0.5));
          funken(c, t, dt, q);
        }
      };
    },
    ring(o, u) {
      const staub = teile({
        n: 10,
        x: o.x,
        y: o.y,
        v: [9 * u, 20 * u],
        auf: 0,
        breit: TAU,
        g: 0,
        luft: 3,
        mal(c, p, k) {
          const r = (1.4 + 2.4 * k) * u * p.s;
          c.globalAlpha *= 0.35;
          c.drawImage(wolke('#f0c8a8'), p.x - r, p.y * 1 - r * 0.7, 2 * r, 1.4 * r);
        }
      });
      return {
        ms: 620,
        mal(c, t, dt, q) {
          staub(c, t, dt, q);
          for (const v of [0, 0.14]) {
            const k = cl((t - v) / 0.42);
            if (k > 0) ringMal(c, o.x, o.y, (2 + 13 * (1 - (1 - k) ** 2)) * u, (1 - k) * 0.9 * u, '#8fd8ff', 1 - k);
          }
        }
      };
    },
    schnitt(o, u) {
      const funken = teile({
        n: 18,
        x: o.x,
        y: o.y,
        dy: o.h,
        v: [10 * u, 34 * u],
        auf: -0.3,
        breit: TAU,
        g: 50 * u,
        mal(c, p) {
          c.strokeStyle = '#e6d2ff';
          c.lineWidth = 0.28 * u;
          c.beginPath();
          c.moveTo(p.x, p.y);
          c.lineTo(p.x - p.vx * 0.03, p.y - p.vy * 0.03);
          c.stroke();
        }
      });
      return {
        ms: 560,
        mal(c, t, dt, q) {
          const k = cl(t / 0.11),
            a = 1 - cl((t - 0.12) / 0.3),
            l = o.h * 1.25,
            x0 = o.x + 2.2 * u,
            y0 = o.y - l / 2,
            x1 = x0 - 4.4 * u * k,
            y1 = y0 + l * k;
          c.globalAlpha = a;
          for (const [b, f] of [
            [1.5, '#a97be8'],
            [0.65, '#ffffff']
          ]) {
            c.fillStyle = f;
            c.beginPath();
            c.moveTo(x0, y0);
            c.lineTo((x0 + x1) / 2 + b * u, (y0 + y1) / 2);
            c.lineTo(x1, y1);
            c.lineTo((x0 + x1) / 2 - b * u, (y0 + y1) / 2);
            c.fill();
          }
          c.globalAlpha = 1;
          if (t > 0.08) funken(c, t, dt, q);
        }
      };
    },
    // stufe 1 orange, 2 blau, 3 violett
    feuer(o, u) {
      const f = [
          ['#ff8a1e', '#d8320a'],
          ['#4ab4ff', '#1a4fe0'],
          ['#d07aff', '#7a1ae0']
        ][Math.min(3, o.stufe) - 1],
        L = [],
        ms = 1900;
      return {
        ms,
        mal(c, t, dt, q) {
          const neu = t < ms / 1000 - 0.7 ? (o.spar ? 1 : 2) : 0;
          for (let i = 0; i < neu; i++)
            L.push({
              x: o.x + (R() - 0.5) * o.b,
              y: o.y,
              v: zw(20, 36) * u,
              s: zw(2.2, 4.2) * u,
              l: 0,
              e: zw(0.45, 0.85),
              p: R() * 6,
              k: R() < 0.55 ? 0 : 1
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
            p.x += Math.sin(t * 9 + p.p) * 5 * u * dt;
            const r = p.s * (1 - k * 0.75);
            c.globalAlpha = (1 - k) * 0.75;
            c.drawImage(glut(f[p.k]), p.x - r, p.y - r * 1.5, 2 * r, 3 * r);
          }
          c.globalAlpha = 1;
          c.globalCompositeOperation = 'source-over';
        }
      };
    },
    glanz(o, u) {
      const L = Array.from({ length: 9 }, (_, i) => ({
        x: o.x + (R() - 0.5) * o.b * 1.15,
        y: o.y + (R() - 0.5) * o.h * 1.1,
        t: i * 0.06,
        s: zw(1, 2) * u
      }));
      return {
        ms: 900,
        mal(c, t) {
          c.fillStyle = '#fff6cf';
          for (const p of L) {
            const k = (t - p.t) / 0.38;
            if (k > 0 && k < 1) stern(c, p.x, p.y, p.s * Math.sin(k * 3.14));
          }
        }
      };
    },
    dunkel(o, u) {
      return {
        ms: 1300,
        mal(c, t, dt, q) {
          const a = cl(t / 0.12) * cl((1 - q) / 0.5),
            g = c.createRadialGradient(o.x, o.y, 6 * u, o.x, o.y, 62 * u);
          g.addColorStop(0, 'rgba(20,0,6,0)');
          g.addColorStop(1, `rgba(10,0,4,${0.82 * a})`);
          c.fillStyle = g;
          c.fillRect(0, 0, o.W, o.H);
          const k = cl(t / 0.5);
          ringMal(c, o.x, o.y, (3 + 26 * k) * u, (1 - k) * 1.4 * u, '#ff4a5e', 1 - k);
        }
      };
    },
    /* ---------- So geht jede Bank unter ---------- */
    fleder(o, u) {
      const L = Array.from({ length: o.spar ? 9 : 17 }, (_, i) => {
          const a = -Math.PI / 2 + (R() - 0.5) * 4.2;
          return { a, v: zw(20, 46) * u, t: i * 0.035, s: zw(0.8, 1.7), p: R() * 6, w: zw(2, 5) * (R() < 0.5 ? -1 : 1) };
        }),
        rauch = teile({
          n: 7,
          x: o.x,
          y: o.y,
          v: [4 * u, 12 * u],
          auf: -Math.PI / 2,
          breit: TAU,
          g: -6 * u,
          luft: 1.5,
          mal(c, p, k) {
            const r = (3 + 6 * k) * u * p.s;
            c.globalAlpha *= 0.5;
            c.drawImage(wolke('#3a1a52'), p.x - r, p.y - r, 2 * r, 2 * r);
          }
        });
      return {
        ms: 1900,
        mal(c, t, dt, q) {
          rauch(c, t, dt, q);
          for (const p of L) {
            const k = t - p.t;
            if (k < 0) continue;
            const weg = p.v * k * (1 + k * 0.7),
              x = o.x + Math.cos(p.a) * weg + Math.sin(k * p.w + p.p) * 3 * u,
              y = o.y + Math.sin(p.a) * weg * 0.8 + Math.cos(k * 6 + p.p) * 1.2 * u,
              s = (1.3 + 2.6 * k) * u * p.s,
              f = Math.sin(k * 26 + p.p);
            c.globalAlpha = cl(k / 0.1) * cl((1.75 - k) / 0.4);
            c.save();
            c.translate(x, y);
            c.rotate(Math.sin(k * 5 + p.p) * 0.3);
            c.fillStyle = '#150a20';
            c.strokeStyle = '#8a5ab8';
            c.lineWidth = 0.1 * u;
            c.beginPath();
            c.moveTo(0, -s * 0.28);
            for (const z of [1, -1]) {
              if (z < 0) c.moveTo(0, -s * 0.28);
              c.quadraticCurveTo(z * s * 0.5, -s * (0.5 + 0.5 * f), z * s * 1.25, -s * (0.1 + 0.65 * f));
              c.quadraticCurveTo(z * s * 0.95, s * (0.1 - 0.2 * f), z * s * 0.72, s * (0.28 - 0.3 * f));
              c.quadraticCurveTo(z * s * 0.52, s * 0.05, z * s * 0.36, s * 0.34);
              c.quadraticCurveTo(z * s * 0.15, s * 0.16, 0, s * 0.42);
            }
            c.fill();
            c.stroke();
            c.beginPath();
            c.arc(0, -s * 0.16, s * 0.2, 0, TAU);
            c.moveTo(-s * 0.18, -s * 0.24);
            c.lineTo(-s * 0.15, -s * 0.52);
            c.lineTo(-s * 0.02, -s * 0.33);
            c.lineTo(s * 0.02, -s * 0.33);
            c.lineTo(s * 0.15, -s * 0.52);
            c.lineTo(s * 0.18, -s * 0.24);
            c.fill();
            c.fillStyle = '#ff4a5e';
            c.beginPath();
            c.arc(-s * 0.08, -s * 0.18, s * 0.045, 0, TAU);
            c.arc(s * 0.08, -s * 0.18, s * 0.045, 0, TAU);
            c.fill();
            c.restore();
          }
          c.globalAlpha = 1;
        }
      };
    },
    sand(o, u) {
      const n = o.spar ? 90 : 210,
        L = Array.from({ length: n }, () => ({
          h: R(),
          a: R() * TAU,
          r: zw(0.6, 1),
          s: zw(0.35, 0.95),
          f: R() < 0.2 ? '#fff1b0' : R() < 0.5 ? '#e8b84a' : '#c98d2e',
          v: zw(7, 11)
        })),
        K = Array.from({ length: 5 }, (_, i) => ({ a: (i / 5) * TAU, t: 0.12 * i, v: zw(20, 32) * u }));
      return {
        ms: 1800,
        mal(c, t, dt, q) {
          // Sandhose: wirbelt von den Karten hoch, unten schmal, oben breit, und löst sich auf
          const auf = cl(t / 0.35),
            weg = cl((q - 0.6) / 0.4);
          for (const p of L) {
            const h = p.h * auf,
              r = (4 + 19 * h * h + weg * 26 * p.r) * u * p.r,
              x = o.x + Math.cos(p.a + t * p.v) * r + Math.sin(t * 3 + h * 3) * 1.6 * u,
              y = o.y + 15 * u - h * 17 * u + Math.sin(p.a + t * p.v) * r * 0.24;
            c.globalAlpha = (1 - weg) * (0.55 + 0.45 * Math.sin(p.a + t * p.v));
            c.fillStyle = p.f;
            c.fillRect(x, y, p.s * u, p.s * u * 0.7);
          }
          // Skarabäen suchen das Weite
          for (const p of K) {
            const k = t - p.t;
            if (k < 0) continue;
            const d = p.v * k,
              x = o.x + Math.cos(p.a) * d,
              y = o.y + Math.sin(p.a) * d * 0.55 - Math.sin(k * 3) * 2 * u,
              s = 1.15 * u;
            c.globalAlpha = cl((1.5 - k) / 0.3);
            c.save();
            c.translate(x, y);
            c.rotate(p.a + Math.PI / 2);
            c.fillStyle = '#ffe28a';
            const fl = 0.5 + 0.5 * Math.abs(Math.sin(k * 30));
            for (const z of [1, -1]) {
              c.beginPath();
              c.ellipse(z * s * 0.95, 0, s * 0.9 * fl, s * 0.5, z * 0.4, 0, TAU);
              c.fill();
            }
            c.fillStyle = '#1d6fb0';
            c.beginPath();
            c.ellipse(0, 0, s * 0.62, s * 0.9, 0, 0, TAU);
            c.fill();
            c.strokeStyle = '#ffe28a';
            c.lineWidth = s * 0.13;
            c.beginPath();
            c.moveTo(0, -s * 0.4);
            c.lineTo(0, s * 0.9);
            c.moveTo(-s * 0.6, -s * 0.35);
            c.lineTo(s * 0.6, -s * 0.35);
            c.stroke();
            c.restore();
          }
          c.globalAlpha = 1;
        }
      };
    },
    kurz(o, u) {
      const schrauben = teile({
          n: 13,
          x: o.x,
          y: o.y,
          v: [18 * u, 44 * u],
          auf: -Math.PI / 2,
          breit: 2.6,
          g: 95 * u,
          mal(c, p) {
            const s = 1.1 * u * p.s;
            c.save();
            c.translate(p.x, p.y);
            c.rotate(p.d);
            c.fillStyle = p.i < 0.5 ? '#c9d1d6' : '#8b969d';
            if (p.i < 0.6) {
              // Zahnrad
              for (let i = 0; i < 6; i++) {
                c.rotate(TAU / 6);
                c.fillRect(-s * 0.22, -s * 1.1, s * 0.44, s * 0.5);
              }
              c.beginPath();
              c.arc(0, 0, s * 0.75, 0, TAU);
              c.arc(0, 0, s * 0.3, 0, TAU, true);
              c.fill();
            } else {
              c.fillRect(-s * 0.6, -s * 0.9, s * 1.2, s * 0.5);
              c.fillRect(-s * 0.25, -s * 0.5, s * 0.5, s * 1.5);
            }
            c.restore();
          }
        }),
        blitz = () => {
          const l = [],
            a = R() * TAU,
            n = 7;
          let x = o.x,
            y = o.y;
          for (let i = 0; i < n; i++) {
            l.push([x, y]);
            x += (Math.cos(a) * 3.2 + zw(-1.8, 1.8)) * u;
            y += (Math.sin(a) * 1.9 + zw(-1.6, 1.6)) * u;
          }
          return l;
        };
      let B = [],
        bis = 0;
      return {
        ms: 1400,
        mal(c, t, dt, q) {
          if (t < 0.95) {
            if (t >= bis) {
              B = Array.from({ length: 1 + Math.floor(R() * 4) }, blitz);
              bis = t + zw(0.04, 0.1);
            }
            c.lineJoin = 'round';
            for (const [b, f] of [
              [0.9, '#2aa8ff66'],
              [0.28, '#eafaff']
            ]) {
              c.strokeStyle = f;
              c.lineWidth = b * u;
              for (const l of B) {
                c.beginPath();
                l.forEach(([x, y]) => c.lineTo(x, y));
                c.stroke();
              }
            }
            // Bildstörung
            for (let i = 0; i < 4; i++) {
              c.fillStyle = ['#00e5ff44', '#ff2a8a44', '#ffffff33'][i % 3];
              c.fillRect(o.x - zw(8, 17) * u, o.y + zw(-9, 5) * u, zw(10, 30) * u, zw(0.2, 0.9) * u);
            }
          }
          schrauben(c, t, dt, q);
        }
      };
    },
    kanone(o, u) {
      const treff = 0.32,
        holz = teile({
          n: 16,
          x: o.x,
          y: o.y,
          v: [16 * u, 48 * u],
          auf: -Math.PI / 2,
          breit: 3.6,
          g: 90 * u,
          mal(c, p) {
            c.save();
            c.translate(p.x, p.y);
            c.rotate(p.d);
            c.fillStyle = p.i < 0.5 ? '#8a5a2a' : '#5a3616';
            c.fillRect(-1.6 * u * p.s, -0.28 * u, 3.2 * u * p.s, 0.56 * u);
            c.restore();
          }
        }),
        wasser = teile({
          n: o.spar ? 18 : 34,
          x: o.x,
          y: o.y,
          dx: 8 * u,
          v: [18 * u, 42 * u],
          auf: -Math.PI / 2,
          breit: 1.8,
          g: 88 * u,
          mal(c, p) {
            c.fillStyle = p.i < 0.3 ? '#eafaff' : '#6ac8f0';
            c.beginPath();
            c.ellipse(p.x, p.y, 0.45 * u * p.s, 0.75 * u * p.s, Math.atan2(p.vy, p.vx) + Math.PI / 2, 0, TAU);
            c.fill();
          }
        }),
        rauch = teile({
          n: 9,
          x: o.x,
          y: o.y,
          v: [5 * u, 15 * u],
          auf: -Math.PI / 2,
          breit: TAU,
          g: -9 * u,
          luft: 1.6,
          mal(c, p, k) {
            const r = (3 + 6.5 * k) * u * p.s;
            c.globalAlpha *= 0.55;
            c.drawImage(wolke('#cfc8c0'), p.x - r, p.y - r, 2 * r, 2 * r);
          }
        });
      return {
        ms: 1700,
        mal(c, t, dt) {
          if (t < treff) {
            const k = t / treff,
              x = -5 * u + (o.x + 5 * u) * k,
              y = o.y + 9 * u - Math.sin(k * 2.6) * 13 * u + k * 2 * u;
            c.fillStyle = '#ffffff22';
            for (let i = 1; i < 5; i++) {
              c.beginPath();
              c.arc(x - i * 2.2 * u, y + i * 0.5 * u, (1.5 - i * 0.22) * u, 0, TAU);
              c.fill();
            }
            c.fillStyle = '#1a1d24';
            c.beginPath();
            c.arc(x, y, 1.9 * u, 0, TAU);
            c.fill();
            c.fillStyle = '#ffffff55';
            c.beginPath();
            c.arc(x - 0.6 * u, y - 0.7 * u, 0.5 * u, 0, TAU);
            c.fill();
            return;
          }
          const s = t - treff,
            q = s / (1.7 - treff);
          if (s < 0.13) {
            c.globalAlpha = 1 - s / 0.13;
            const r = 16 * u;
            c.drawImage(glut('#ffb24a'), o.x - r, o.y - r, 2 * r, 2 * r);
            c.globalAlpha = 1;
          }
          rauch(c, s, dt, q);
          wasser(c, s, dt, q);
          holz(c, s, dt, q);
        }
      };
    },
    mehl(o, u) {
      const puder = teile({
          n: o.spar ? 10 : 18,
          x: o.x,
          y: o.y,
          dx: 7 * u,
          v: [5 * u, 20 * u],
          auf: -Math.PI / 2,
          breit: TAU,
          g: -3 * u,
          luft: 2,
          mal(c, p, k) {
            const r = (3 + 5.5 * k) * u * p.s;
            c.globalAlpha *= 0.6 * (1 - k);
            c.drawImage(wolke('#fffaf0'), p.x - r, p.y - r, 2 * r, 2 * r);
          }
        }),
        kuchen = teile({
          n: 11,
          x: o.x,
          y: o.y,
          v: [22 * u, 46 * u],
          auf: -Math.PI / 2,
          breit: 2.5,
          g: 92 * u,
          mal(c, p) {
            const s = 1.5 * u * p.s;
            c.save();
            c.translate(p.x, p.y);
            c.rotate(p.d * 0.5);
            if (p.i < 0.5) {
              // Törtchen
              c.fillStyle = '#c98a4a';
              c.beginPath();
              c.moveTo(-s * 0.8, 0);
              c.lineTo(s * 0.8, 0);
              c.lineTo(s * 0.55, s);
              c.lineTo(-s * 0.55, s);
              c.fill();
              c.fillStyle = p.i < 0.25 ? '#ff9ec4' : '#fff3d6';
              c.beginPath();
              c.arc(-s * 0.4, -s * 0.1, s * 0.5, 0, TAU);
              c.arc(s * 0.4, -s * 0.1, s * 0.5, 0, TAU);
              c.arc(0, -s * 0.5, s * 0.52, 0, TAU);
              c.fill();
              c.fillStyle = '#d8283c';
              c.beginPath();
              c.arc(0, -s, s * 0.24, 0, TAU);
              c.fill();
            } else {
              c.fillStyle = '#d99b52';
              c.beginPath();
              c.arc(0, 0, s * 0.85, 0, TAU);
              c.fill();
              c.fillStyle = '#5a2f12';
              for (const [x, y] of [
                [-0.35, -0.2],
                [0.3, -0.35],
                [0.1, 0.25],
                [-0.3, 0.4],
                [0.48, 0.2]
              ]) {
                c.beginPath();
                c.arc(x * s, y * s, s * 0.14, 0, TAU);
                c.fill();
              }
            }
            c.restore();
          }
        });
      return {
        ms: 1700,
        mal(c, t, dt, q) {
          kuchen(c, t, dt, q);
          puder(c, t, dt, q);
        }
      };
    }
  };
  function neu({ cv, W, H, u, dpr = 1, spar = false }) {
    const c = cv.getContext('2d'),
      d = spar ? 1 : Math.min(1.5, dpr);
    let L = [],
      laeuft = false,
      vor = 0;
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
    function bildlauf(jetzt) {
      if (!cv.isConnected) return void (laeuft = false);
      const dt = vor ? Math.max(0, Math.min(0.05, (jetzt - vor) / 1000)) : 0.016;
      vor = jetzt;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, cv.width, cv.height);
      c.setTransform(d, 0, 0, d, 0, 0);
      L = L.filter(e => e.t * 1000 < e.f.ms);
      for (const e of L) {
        e.t += dt;
        c.save();
        e.f.mal(c, e.t, dt, cl((e.t * 1000) / e.f.ms));
        c.restore();
      }
      if (L.length) requestAnimationFrame(bildlauf);
      else {
        laeuft = false;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, cv.width, cv.height);
      }
    }
    return {
      los(art, o = {}) {
        if (!FX[art]) return 0;
        const f = FX[art](Object.assign({ W, H, spar }, o), u);
        L.push({ f, t: 0 });
        if (!laeuft) {
          laeuft = true;
          vor = 0;
          requestAnimationFrame(bildlauf);
        }
        return f.ms;
      },
      aus() {
        L = [];
      }
    };
  }
  root.Jackfx = { neu, FX, BANK, H: { zw, cl, glut, wolke, strahl, stern, teile, ringMal, bild, blatt } };
})(globalThis);
