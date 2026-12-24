/* Bilder fürs Watten-Menü: Tischplatte von oben (Hintergrund aller Watten-Seiten) und die Türen beim Wechsel zwischen Poker und Watten. Nur Malen, keine Logik. */
(function (root) {
  'use strict';
  const zufall = s => () => (s = (s * 16807) % 2147483647) / 2147483647,
    grad = (g, a) => {
      a.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (a.length - 1), v)));
      return g;
    };
  const HERZ = 'M0 10C-14 0-11-10-5-10-2-10 0-7 0-5 0-7 2-10 5-10 11-10 14 0 0 10z',
    PIK = 'M0-10C5-4 10-1 10 4a4.600 4.600 0 0 1-8 3c.3 2.500 1 4 3 5h-10c2-1 2.700-2.500 3-5a4.600 4.600 0 0 1-8-3c0-5 5-8 10-14z';
  /* Bretter mit Maserung. quer: Bretter liegen waagrecht */
  function bretter(c, w, h, o) {
    const r = zufall(o.seed || 7),
      q = o.quer,
      L = q ? w : h,
      B = q ? h : w,
      n = o.n,
      b = B / n;
    c.save();
    if (!q) {
      c.translate(w, 0);
      c.rotate(Math.PI / 2);
    }
    for (let i = 0; i < n; i++) {
      const y = i * b,
        t = o.ton[i % o.ton.length];
      c.fillStyle = grad(c.createLinearGradient(0, y, 0, y + b), [t[0], t[1], t[0]]);
      c.fillRect(0, y, L, b + 1);
      c.save();
      c.beginPath();
      c.rect(0, y, L, b);
      c.clip();
      const kx = r() * L,
        ky = y + b * (0.25 + r() * 0.5),
        ks = b * (0.05 + r() * 0.06),
        ast = r() < 0.7;
      for (let k = 0; k < 13; k++) {
        const y0 = y + ((k + r()) * b) / 13;
        c.strokeStyle = r() < 0.7 ? o.ader : o.hell;
        c.globalAlpha = 0.1 + r() * 0.2;
        c.lineWidth = 0.6 + r() * 1.4;
        c.beginPath();
        for (let x = 0; x <= L; x += L / 26) {
          const d = ast ? Math.exp(-(((x - kx) / (ks * 5)) ** 2)) * ks * 2.2 * Math.sign(y0 - ky || 1) : 0,
            yy = y0 + Math.sin((x / L) * 5 + i * 2 + k * 0.3) * b * 0.025 + d;
          x ? c.lineTo(x, yy) : c.moveTo(x, yy);
        }
        c.stroke();
      }
      if (ast) {
        c.globalAlpha = 0.55;
        for (let k = 4; k > 0; k--) {
          c.strokeStyle = o.ader;
          c.lineWidth = 1.2;
          c.beginPath();
          c.ellipse(kx, ky, (ks * 1.5 * k) / 4, (ks * k) / 4, 0, 0, 6.3);
          c.stroke();
        }
        c.fillStyle = o.ader;
        c.beginPath();
        c.ellipse(kx, ky, ks * 0.5, ks * 0.32, 0, 0, 6.3);
        c.fill();
      }
      c.restore();
      c.globalAlpha = 0.75;
      c.fillStyle = o.fuge;
      c.fillRect(0, y - 1.1, L, 2.2);
      c.globalAlpha = 0.2;
      c.fillStyle = '#ffe2b0';
      c.fillRect(0, y + 1.4, L, 1);
      c.globalAlpha = 1;
    }
    c.restore();
  }
  const TON = [
    ['#6b3f1e', '#7d4c26'],
    ['#734522', '#87532b'],
    ['#653a1a', '#774722'],
    ['#704220', '#824f28']
  ];
  /* ---------- Was auf dem Tisch liegt ---------- */
  const schatten = (c, f) => {
    c.save();
    c.shadowColor = '#000a';
    c.shadowBlur = 9;
    c.shadowOffsetX = 3;
    c.shadowOffsetY = 5;
    f();
    c.restore();
  };
  function an(c, x, y, s, a, f) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.scale(s, s);
    f();
    c.restore();
  }
  function breze(c, x, y, s, a) {
    an(c, x, y, s, a, () => {
      const p = new Path2D('M-13 14C-3 7 15-1 17-10 19-21 4-21 0-10-4-21-19-21-17-10-15-1 3 7 13 14');
      c.lineCap = c.lineJoin = 'round';
      schatten(c, () => {
        c.strokeStyle = '#5a2a0c';
        c.lineWidth = 9;
        c.stroke(p);
      });
      c.strokeStyle = '#a65a1e';
      c.lineWidth = 7.4;
      c.stroke(p);
      c.strokeStyle = '#d18a3c';
      c.lineWidth = 3.4;
      c.stroke(p);
      c.strokeStyle = '#f0bd74aa';
      c.lineWidth = 1.1;
      c.stroke(p);
      const r = zufall(31);
      c.fillStyle = '#fffdf4';
      for (const [u, v] of [
        [-14, -12],
        [-9, -17],
        [-15, -5],
        [-7, 1],
        [0, 3],
        [7, 1],
        [15, -5],
        [9, -17],
        [14, -12],
        [3, -14],
        [-3, -14],
        [-10, 11],
        [10, 11]
      ]) {
        c.fillRect(u + r() * 2 - 1, v + r() * 2 - 1, 1.7, 1.3);
      }
    });
  }
  function radi(c, x, y, s, a) {
    an(c, x, y, s, a, () => {
      c.strokeStyle = '#3f8a35';
      c.lineCap = 'round';
      for (const q of [-0.6, -0.2, 0.25, 0.6]) {
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(0, -7);
        c.quadraticCurveTo(q * 10, -14, q * 20, -20);
        c.stroke();
        c.fillStyle = q > 0 ? '#5fb04c' : '#4a9a3c';
        c.beginPath();
        c.ellipse(q * 19, -20, 3.4, 7.5, q, 0, 6.3);
        c.fill();
      }
      schatten(c, () => {
        c.fillStyle = grad(c.createRadialGradient(-3, -4, 1, 0, 0, 10), ['#ff86a8', '#d8234f', '#9c1236']);
        c.beginPath();
        c.arc(0, 0, 8.5, 0, 6.3);
        c.fill();
      });
      c.strokeStyle = '#fff';
      c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(0, 8);
      c.lineTo(1, 15);
      c.stroke();
      c.fillStyle = '#ffffffb0';
      c.beginPath();
      c.ellipse(-3, -4, 1.8, 2.6, 0.5, 0, 6.3);
      c.fill();
    });
  }
  function zweig(c, x, y, s, a) {
    an(c, x, y, s, a, () => {
      const r = zufall(17);
      c.lineCap = 'round';
      schatten(c, () => {
        c.strokeStyle = '#4a2c12';
        c.lineWidth = 2.6;
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(30, -6, 66, 0);
        c.stroke();
      });
      for (let i = 0; i < 120; i++) {
        const t = i / 120,
          X = t * 66,
          Y = -12 * t * (1 - t),
          l = 15 * (1 - t * 0.55),
          d = i % 2 ? 1 : -1,
          g = (0.75 + r() * 0.3) * d;
        c.strokeStyle = ['#1e5a34', '#2f7d47', '#3f9356', '#17452a'][i % 4];
        c.lineWidth = 1.5;
        c.beginPath();
        c.moveTo(X, Y);
        c.lineTo(X + Math.cos(g) * l, Y + Math.sin(g) * l);
        c.stroke();
      }
    });
  }
  function stern(c, x, y, s, a, guss) {
    an(c, x, y, s, a, () => {
      const p = (R, r) => {
        c.beginPath();
        for (let i = 0; i < 12; i++) {
          const q = (i / 12) * 6.283,
            d = i % 2 ? r : R;
          i ? c.lineTo(Math.cos(q) * d, Math.sin(q) * d) : c.moveTo(d, 0);
        }
        c.closePath();
      };
      schatten(c, () => {
        c.fillStyle = '#c98a48';
        p(12, 7);
        c.fill();
      });
      c.fillStyle = guss;
      p(9.5, 5.4);
      c.fill();
      c.fillStyle = '#d8303f';
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.arc(Math.cos(i * 1.047) * 5, Math.sin(i * 1.047) * 5, 0.8, 0, 6.3);
        c.fill();
      }
    });
  }
  const BUNT = ['#ff5d7a', '#ffd24d', '#4fc3ff', '#7fe06a', '#c77bff', '#ff9a3c'];
  function streu(c, w, h, n, seed) {
    const r = zufall(seed);
    for (let i = 0; i < n; i++) {
      const rand = r() < 0.8,
        x = rand ? (r() < 0.5 ? r() * 0.12 : 1 - r() * 0.12) * w : r() * w,
        y = r() * h;
      an(c, x, y, 1, r() * 6, () => {
        c.fillStyle = BUNT[i % 6];
        c.fillRect(-3, -1.6, 6, 3.2);
      });
    }
  }
  function schlange(c, x, y, l, q, a) {
    an(c, x, y, 1, a, () => {
      c.strokeStyle = q;
      c.lineWidth = 3.4;
      c.lineCap = 'round';
      c.beginPath();
      for (let i = 0; i <= 60; i++) {
        const t = i / 60,
          X = t * l,
          Y = Math.sin(t * 22) * 7;
        i ? c.lineTo(X, Y) : c.moveTo(X, Y);
      }
      schatten(c, () => c.stroke());
    });
  }
  /* Tischplatte von oben */
  function platte(cv, W, H, dpr, fest) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const u = Math.min(W / 100, H / 46),
      A = root.Festraeume || {};
    bretter(c, W, H, { quer: 1, n: Math.max(5, Math.round(H / (u * 9))), ton: TON, ader: '#2f1706', hell: '#c08a52', fuge: '#1c0c03', seed: 5 });
    c.fillStyle = grad(c.createRadialGradient(W * 0.34, H * 0.5, 0, W * 0.34, H * 0.5, W * 0.62), ['#ffd08a4d', '#ffb85a1a', '#0000']);
    c.fillRect(0, 0, W, H);
    c.fillStyle = grad(c.createRadialGradient(W * 0.42, H * 0.52, H * 0.35, W / 2, H / 2, W * 0.68), ['#0000', '#0c040059', '#0c0400c4']);
    c.fillRect(0, 0, W, H);
    // nasse Ringe von Krügen
    for (const [x, y, s] of [
      [0.075, 0.33, 1],
      [0.555, 0.9, 0.85],
      [0.3, 0.985, 1.1]
    ]) {
      c.strokeStyle = '#1c0c0366';
      c.lineWidth = u * 0.5;
      c.beginPath();
      c.arc(x * W, y * H, u * 3.6 * s, 0.4, 5.9);
      c.stroke();
    }
    const ul = [W * 0.035, H * 0.93],
      ur = [W * 0.975, H * 0.95],
      s = u / 8.4;
    if (['xmas', 'winter', 'silvester'].includes(fest)) {
      zweig(c, -6, H + 2, 2.1 * s, -0.62);
      zweig(c, -10, H * 0.8, 1.5 * s, -0.1);
      stern(c, W * 0.085, H * 0.93, 1.5 * s, 0.3, '#fff6ea');
      stern(c, W * 0.125, H * 0.985, 1.2 * s, 0.8, '#ffe0e6');
      zweig(c, W + 8, H + 4, 1.9 * s, 3.72);
    }
    if (fest === 'silvester') {
      streu(c, W, H, 90, 9);
      schlange(c, W * 0.02, H * 0.2, 120 * s, '#ffd24d', 1.2);
    } else if (fest === 'fasching') {
      streu(c, W, H, 130, 12);
      schlange(c, W * 0.01, H * 0.35, 150 * s, '#ff5d7a', 1.1);
      schlange(c, W * 0.07, H * 0.8, 130 * s, '#4fc3ff', 0.35);
      schlange(c, W * 0.93, H * 0.3, 140 * s, '#7fe06a', 1.7);
    } else if (fest === 'ostern' && A.egg) {
      for (const [x, y, k, r] of [
        [0.03, 0.93, 0, -0.5],
        [0.07, 0.985, 1, 0.4],
        [0.105, 0.94, 2, 1.2],
        [0.985, 0.93, 3, -0.3]
      ])
        schatten(c, () => A.egg(c, x * W, y * H, 17 * s, k, r));
    } else if (fest === 'halloween' && A.kuerbis) {
      A.kuerbis(c, W * 0.05, H * 0.92, 1.9 * s);
      A.kuerbis(c, W * 0.105, H * 0.97, 1.1 * s);
    } else if (!['xmas', 'winter'].includes(fest)) {
      breze(c, ul[0] + 26 * s, ul[1] - 6 * s, 2 * s, -0.35);
      radi(c, ul[0] + 78 * s, ul[1] + 8 * s, 1.35 * s, 1.9);
      radi(c, ur[0] - 4 * s, ur[1] - 8 * s, 1.3 * s, -0.7);
    }
  }
  /* ---------- Türen ---------- */
  // seite: -1 linker, 1 rechter Flügel. Gemalt wird ein Flügel von w x h, die innere Kante liegt links bzw. rechts am Spalt
  function tor(cv, seite, art, w, h, dpr) {
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (seite > 0) {
      c.translate(w, 0);
      c.scale(-1, 1);
    } // gemalt wie der linke Flügel: außen links, Spalt rechts
    const u = h / 46;
    if (art === 'watten') {
      bretter(c, w, h, {
        n: Math.max(4, Math.round(w / (u * 8.5))),
        ton: [
          ['#8a5527', '#a56a35'],
          ['#93602f', '#b0743d'],
          ['#824f23', '#9c632f']
        ],
        ader: '#4a240a',
        hell: '#e0ab6a',
        fuge: '#2a1204',
        seed: 11
      });
      const balken = (x, y, a, b) => {
        c.save();
        c.shadowColor = '#000a';
        c.shadowBlur = u * 1.4;
        c.shadowOffsetY = u * 0.5;
        c.fillStyle = grad(c.createLinearGradient(0, y, 0, y + b), ['#c08548', '#8f5a28', '#6b3f18']);
        c.fillRect(x, y, a, b);
        c.restore();
        c.strokeStyle = '#ffdca055';
        c.lineWidth = 1.2;
        c.beginPath();
        c.moveTo(x, y + 1);
        c.lineTo(x + a, y + 1);
        c.stroke();
      };
      balken(0, u * 5, w, u * 5.4);
      balken(0, h - u * 10.4, w, u * 5.4);
      // Herz ausgesägt, dahinter warmes Licht
      c.save();
      c.translate(w * 0.5, h * 0.5);
      c.scale(u * 1.05, u * 1.05);
      const p = new Path2D(HERZ);
      c.fillStyle = '#2a1204';
      c.save();
      c.translate(-0.5, -0.6);
      c.fill(p);
      c.restore();
      c.fillStyle = grad(c.createRadialGradient(0, 0, 0, 0, 0, 13), ['#fff0b8', '#ffc35a', '#c97818']);
      c.fill(p);
      c.strokeStyle = '#3a1a06';
      c.lineWidth = 0.9;
      c.stroke(p);
      c.restore();
      // Eisenbänder und Griff
      for (const y of [u * 7.7, h - u * 7.7]) {
        c.save();
        c.shadowColor = '#000c';
        c.shadowBlur = u * 0.7;
        c.shadowOffsetY = u * 0.3;
        c.fillStyle = grad(c.createLinearGradient(0, y - u, 0, y + u), ['#5b5f66', '#2a2d32', '#15171a']);
        c.beginPath();
        c.moveTo(0, y - u * 1.1);
        c.lineTo(w * 0.62, y - u * 0.7);
        c.quadraticCurveTo(w * 0.7, y - u * 1.6, w * 0.74, y);
        c.quadraticCurveTo(w * 0.7, y + u * 1.6, w * 0.62, y + u * 0.7);
        c.lineTo(0, y + u * 1.1);
        c.fill();
        c.restore();
        c.fillStyle = '#8b9098';
        for (const q of [0.1, 0.28, 0.46, 0.66]) {
          c.beginPath();
          c.arc(w * q, y, u * 0.38, 0, 6.3);
          c.fill();
        }
      }
      c.save();
      c.shadowColor = '#000c';
      c.shadowBlur = u;
      c.shadowOffsetY = u * 0.4;
      c.strokeStyle = '#2a2d32';
      c.lineWidth = u * 0.8;
      c.beginPath();
      c.arc(w - u * 3.4, h * 0.56, u * 2, 0, 6.3);
      c.stroke();
      c.fillStyle = '#4a4e55';
      c.beginPath();
      c.arc(w - u * 3.4, h * 0.56 - u * 2, u * 0.9, 0, 6.3);
      c.fill();
      c.restore();
    } else {
      c.fillStyle = grad(c.createLinearGradient(0, 0, w, h), ['#0d3b2a', '#15553c', '#0b3021']);
      c.fillRect(0, 0, w, h);
      const g = u * 6.4;
      for (let y = -1; y * g < h + g; y++)
        for (let x = -1; x * g < w + g; x++)
          for (const o of [0, 0.5]) {
            const X = (x + o) * g,
              Y = (y + o) * g;
            c.fillStyle = grad(c.createRadialGradient(X + g / 2 - u, Y - u * 1.2, 0, X + g / 2, Y, g * 0.52), ['#2a7f5c55', '#1a5e4230', '#0000']);
            c.beginPath();
            c.moveTo(X, Y);
            c.lineTo(X + g / 2, Y - g / 2);
            c.lineTo(X + g, Y);
            c.lineTo(X + g / 2, Y + g / 2);
            c.fill();
          }
      c.strokeStyle = '#06201599';
      c.lineWidth = u * 0.28;
      for (let k = -Math.ceil(h / g) - 1; k * g < w + h; k++) {
        c.beginPath();
        c.moveTo(k * g, 0);
        c.lineTo(k * g + h, h);
        c.moveTo(k * g + h, 0);
        c.lineTo(k * g, h);
        c.stroke();
      }
      for (let y = 0; y * g < h + g; y++)
        for (let x = 0; x * g < w + g; x++)
          for (const o of [0, 0.5]) {
            const X = (x + o) * g,
              Y = (y + o) * g;
            c.fillStyle = grad(c.createRadialGradient(X - u * 0.15, Y - u * 0.2, 0, X, Y, u * 0.55), ['#fff3c0', '#d8a53a', '#7a5210']);
            c.beginPath();
            c.arc(X, Y, u * 0.5, 0, 6.3);
            c.fill();
          }
      c.strokeStyle = grad(c.createLinearGradient(0, 0, w, h), ['#ffe9a6', '#b8801c', '#fff0b8', '#9a6814']);
      c.lineWidth = u * 1.3;
      c.strokeRect(u * 1.6, u * 1.6, w - u * 2.6, h - u * 3.2);
      c.save();
      c.shadowColor = '#000c';
      c.shadowBlur = u;
      c.fillStyle = grad(c.createLinearGradient(w - u * 4, 0, w - u * 2.4, 0), ['#a8790f', '#ffe9a6', '#a8790f']);
      c.beginPath();
      c.roundRect(w - u * 4.4, h * 0.4, u * 1.5, h * 0.2, u * 0.75);
      c.fill();
      c.restore();
    }
    c.fillStyle = grad(c.createLinearGradient(w - u * 2.2, 0, w, 0), ['#0000', '#0009']);
    c.fillRect(w - u * 2.2, 0, u * 2.2, h);
    c.fillStyle = '#000c';
    c.fillRect(w - 1.5, 0, 1.5, h);
  }
  root.Wattmenu = { platte, tor, HERZ, PIK };
})(globalThis);
