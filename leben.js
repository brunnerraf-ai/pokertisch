/* Leben im Raum: kleine Lichter und Bewegungen zwischen Raum und Tisch. Läuft mit 16 Bildern je Sekunde in kleiner Auflösung */
(function (root) {
  'use strict';
  const R = (a, b) => a + Math.random() * (b - a),
    many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  // Jeder Lichtfleck wird je Farbe einmal gemalt und dann nur noch kopiert
  const SPOT = {},
    spot = col => {
      if (SPOT[col]) return SPOT[col];
      const v = document.createElement('canvas');
      v.width = v.height = 64;
      const g = v.getContext('2d'),
        k = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      k.addColorStop(0, col);
      k.addColorStop(1, '#0000');
      g.fillStyle = k;
      g.fillRect(0, 0, 64, 64);
      return (SPOT[col] = v);
    };
  const glow = (c, x, y, r, col, a) => {
    if (a <= 0.02) return;
    c.globalAlpha = Math.min(1, a);
    c.drawImage(spot(col), x - r, y - r, 2 * r, 2 * r);
    c.globalAlpha = 1;
  };
  const beam = (c, W, H, x, a, col, al) => {
    c.save();
    c.translate(x * W, -4);
    c.rotate(a);
    const g = c.createLinearGradient(0, 0, 0, H * 0.8);
    g.addColorStop(0, col);
    g.addColorStop(1, '#0000');
    c.globalAlpha = al;
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-3, 0);
    c.lineTo(3, 0);
    c.lineTo(W * 0.09, H * 0.8);
    c.lineTo(-W * 0.09, H * 0.8);
    c.fill();
    c.restore();
  };
  const star = (c, x, y, r, a) => {
    if (a <= 0) return;
    c.globalAlpha = a;
    c.strokeStyle = '#fff';
    c.lineWidth = Math.max(0.6, r * 0.18);
    c.beginPath();
    c.moveTo(x - r, y);
    c.lineTo(x + r, y);
    c.moveTo(x, y - r);
    c.lineTo(x, y + r);
    c.stroke();
    glow(c, x, y, r, '#fff8d8', a * 0.8);
  };
  const twinkle = (n, area, col, r = 5) => {
    const P = many(n, () => [R(area[0], area[1]), R(area[2], area[3]), R(0, 6.3), R(0.8, 2.4), col[Math.floor(R(0, col.length))]]);
    return (c, W, H, t) => P.forEach(([x, y, p, v, k]) => glow(c, x * W, y * H, (r * W) / 450, k, Math.max(0, Math.sin(t * v + p)) * 0.9));
  };
  const flash = (n, area, r = 7) => {
    const P = many(n, () => ({ t: R(0, 6) }));
    return (c, W, H, t) =>
      P.forEach(p => {
        const d = t - p.t;
        if (d > 0.5 || p.x === undefined) {
          if (d > 0.5) p.t = t + R(0.3, 4);
          p.x = R(area[0], area[1]);
          p.y = R(area[2], area[3]);
          return;
        }
        if (d > 0) star(c, p.x * W, p.y * H, (r * W) / 450, Math.sin((d / 0.5) * 3.14));
      });
  };
  const dust = (n, col, up = -0.012) => {
    const P = many(n, () => [R(0, 1), R(0, 1), R(0.5, 1.4), R(0, 6.3)]);
    return (c, W, H, t) => {
      c.fillStyle = col;
      P.forEach(([x, y, s, p]) => {
        c.globalAlpha = 0.28 + 0.25 * Math.sin(t * s + p);
        c.beginPath();
        c.arc(((x + Math.sin(t * 0.13 * s + p) * 0.03 + 1) % 1) * W, ((((y + t * up * s) % 1) + 1) % 1) * H, (s * W) / 620, 0, 7);
        c.fill();
      });
      c.globalAlpha = 1;
    };
  };
  const haze = col => (c, W, H, t) =>
    many(3, i => glow(c, (((t * 0.012 * (i + 1) + i * 0.37) % 1.4) - 0.2) * W, (0.16 + 0.12 * i) * H, W * 0.2, col, 0.16));
  const neon = (x, y, col, seed) => {
    let off = 0;
    return (c, W, H, t) => {
      if (Math.random() < 0.006) off = t + R(0.05, 0.22);
      glow(c, x * W, y * H, W * 0.11, col, t < off ? 0.05 : 0.5 + 0.08 * Math.sin(t * 9 + seed));
    };
  };
  const fall = (n, cols, v, size = 1) => {
    const P = many(n, () => [R(0, 1), R(0, 1), R(0.6, 1.3), R(0, 6.3), cols[Math.floor(R(0, cols.length))]]);
    return (c, W, H, t) =>
      P.forEach(([x, y, s, p, k]) => {
        c.fillStyle = k;
        c.globalAlpha = 0.75;
        const X = ((x + Math.sin(t * 0.5 * s + p) * 0.02 + 1) % 1) * W,
          Y = ((y + t * v * s) % 1) * H,
          r = (size * s * W) / 420;
        if (size > 1.4) {
          c.save();
          c.translate(X, Y);
          c.rotate(t * s + p);
          c.fillRect(-r, -r * 0.5 * Math.cos(t * 3 * s + p), 2 * r, r * Math.cos(t * 3 * s + p));
          c.restore();
        } else {
          c.beginPath();
          c.arc(X, Y, r, 0, 7);
          c.fill();
        }
        c.globalAlpha = 1;
      });
  };
  const inside = (areas, f) => (c, W, H, t) => {
    c.save();
    c.beginPath();
    areas.forEach(([a, b, x, y]) => c.rect(a * W, x * H, (b - a) * W, (y - x) * H));
    c.clip();
    f(c, W, H, t);
    c.restore();
  };
  const flies = n => {
    const P = many(n, () => [R(0, 1), R(0.35, 0.95), R(0, 6.3), R(0.4, 1)]);
    return (c, W, H, t) =>
      P.forEach(([x, y, p, v]) =>
        glow(
          c,
          (x + Math.sin(t * 0.4 * v + p) * 0.05) * W,
          (y + Math.sin(t * 0.7 * v + p * 2) * 0.06) * H,
          W / 70,
          '#e9ff7a',
          Math.max(0, Math.sin(t * 1.3 * v + p))
        )
      );
  };
  const gulls = () => (c, W, H, t) => {
    c.strokeStyle = '#3b1c3a';
    c.lineWidth = W / 420;
    many(3, i => {
      const x = (((t * 0.022 + i * 0.04) % 1.3) - 0.15) * W,
        y = (0.12 + 0.03 * i + 0.01 * Math.sin(t + i)) * H,
        w = W * 0.011,
        f = Math.sin(t * 5 + i) * w * 0.5;
      c.beginPath();
      c.moveTo(x - w, y - f);
      c.quadraticCurveTo(x - w * 0.4, y - w * 0.3, x, y);
      c.quadraticCurveTo(x + w * 0.4, y - w * 0.3, x + w, y - f);
      c.stroke();
    });
  };
  const waves = () => {
    const P = many(46, () => [R(0, 1), R(0.31, 0.42), R(0.7, 2), R(0, 6.3)]);
    return (c, W, H, t) => {
      c.fillStyle = '#ffe3b0';
      P.forEach(([x, y, v, p]) => {
        c.globalAlpha = Math.max(0, Math.sin(t * v + p)) * 0.75;
        c.fillRect((x + Math.sin(t * 0.2 + p) * 0.01) * W, y * H, W * 0.016 * v, Math.max(1, H / 260));
      });
      c.globalAlpha = 1;
    };
  };
  const passing = () => (c, W, H, t) => {
    many(4, i => {
      const v = [1.1, 0.7, 1.6, 0.5][i],
        x = (1.2 - ((t * v * 0.55 + i * 0.31) % 1.5)) * W,
        y = (0.17 + 0.03 * i) * H;
      const g = c.createLinearGradient(x, 0, x + W * 0.13, 0);
      g.addColorStop(0, '#ffe6a0');
      g.addColorStop(1, '#ffe6a000');
      c.globalAlpha = 0.55;
      c.fillStyle = g;
      c.fillRect(x, y, W * 0.13, H * 0.007);
    });
    c.globalAlpha = 1;
  };
  const shooting = () => {
    let at = 1.5,
      a = [0.2, 0.1];
    return (c, W, H, t) => {
      const d = t - at;
      if (d > 0.8) {
        at = t + R(2, 5);
        a = [R(0.05, 0.7), R(0.02, 0.16)];
        return;
      }
      if (d < 0) return;
      const x = (a[0] + d * 0.3) * W,
        y = (a[1] + d * 0.12) * H,
        g = c.createLinearGradient(x, y, x - W * 0.09, y - H * 0.07);
      g.addColorStop(0, '#fff');
      g.addColorStop(1, '#fff0');
      c.strokeStyle = g;
      c.lineWidth = W / 300;
      c.globalAlpha = 1 - d / 0.8;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x - W * 0.09, y - H * 0.07);
      c.stroke();
      c.globalAlpha = 1;
    };
  };
  const sway = (list, col, al) => (c, W, H, t) => list.forEach(([x, s, p]) => beam(c, W, H, x, Math.sin(t * s + p) * 0.5, col, al));
  const WIN = [
    [0.02, 0.13, 0.07, 0.24],
    [0.17, 0.37, 0.07, 0.24],
    [0.41, 0.6, 0.07, 0.24],
    [0.64, 0.82, 0.07, 0.24],
    [0.86, 0.99, 0.07, 0.24]
  ];
  const LIFE = {
    kitchen: () => [
      (c, W, H, t) => glow(c, (0.5 + Math.sin(t * 0.9) * 0.012) * W, 0.1 * H, W * 0.24, '#ffd98a', 0.34 + 0.05 * Math.sin(t * 1.7)),
      dust(26, '#ffeec4')
    ],
    garden: () => [twinkle(26, [0.04, 0.96, 0.02, 0.15], ['#ffd37a', '#ff9ec7', '#9fd8ff', '#fff'], 9), flies(18)],
    pub: () => [
      neon(0.105, 0.15, '#ff2f62', 1),
      neon(0.895, 0.15, '#39e6ff', 4),
      haze('#ffd9a0'),
      flash(5, [0.24, 0.76, 0.05, 0.22], 5),
      dust(18, '#ffe2ae')
    ],
    train: () => [inside(WIN, passing()), twinkle(6, [0.0, 1, 0.13, 0.17], ['#ffd98a'], 14)],
    hall: () => [
      sway(
        [
          [0.1, 0.5, 0],
          [0.34, 0.37, 2],
          [0.66, 0.43, 4],
          [0.9, 0.55, 1]
        ],
        '#7fc8ff',
        0.34
      ),
      flash(9, [0.02, 0.98, 0.24, 0.4], 8)
    ],
    beach: () => [
      waves(),
      gulls(),
      (c, W, H, t) => glow(c, 0.33 * W, 0.27 * H, W * 0.2, '#ffd27a', 0.3 + 0.06 * Math.sin(t * 0.8)),
      dust(12, '#fff0cf')
    ],
    casino: () => [
      flash(12, [0.12, 0.88, 0.0, 0.09], 9),
      twinkle(16, [0.0, 1, 0.26, 0.32], ['#ff4fd8', '#5dff9b', '#ffe14d', '#5fd0ff'], 13),
      dust(16, '#ffe9a8')
    ],
    penthouse: () => [
      inside([[0, 1, 0, 0.4]], fall(70, ['#fff', '#dce8ff'], 0.055, 1.1)),
      twinkle(34, [0.03, 0.97, 0.2, 0.4], ['#ffe9a6', '#ffd27a'], 3),
      (c, W, H, t) => {
        const x = (((t * 0.02) % 1.2) - 0.1) * W;
        if (Math.sin(t * 6) > 0) glow(c, x, 0.08 * H, W / 90, '#ff5a5a', 1);
      }
    ],
    final: () => [
      sway(
        [
          [0.25, 0.45, 0],
          [0.5, 0.33, 2],
          [0.75, 0.5, 4]
        ],
        '#d9a6ff',
        0.4
      ),
      flash(9, [0.32, 0.68, 0.0, 0.13], 9),
      fall(34, ['#ffd24d', '#c79bff', '#fff'], 0.05, 1.7)
    ],
    space: () => [twinkle(40, [0, 1, 0, 0.4], ['#fff', '#bfe0ff'], 4), shooting()]
  };
  function start(cv, room, W, H) {
    // liefert eine Funktion zum Beenden
    const c = cv.getContext('2d'),
      parts = (LIFE[room] || (() => []))();
    cv.width = W;
    cv.height = H;
    let stop = false,
      last = 0,
      t = 0,
      seen = true;
    const io = root.IntersectionObserver && new IntersectionObserver(l => (seen = l[0].isIntersecting));
    io && io.observe(cv);
    (function step() {
      if (stop) return;
      setTimeout(step, 62);
      if (!seen || document.hidden) return;
      const now = performance.now();
      t += Math.max(0, Math.min(0.1, (now - last) / 1000));
      last = now;
      c.clearRect(0, 0, W, H);
      c.globalCompositeOperation = 'lighter';
      for (const p of parts) p(c, W, H, t);
      c.globalCompositeOperation = 'source-over';
    })();
    return () => {
      stop = true;
      io && io.disconnect();
    };
  }
  root.Leben = { start, LIFE, KIT: { R, many, glow, star, twinkle, flash, dust, haze, fall, inside } };
})(globalThis);
