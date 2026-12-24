/* Bayerische Fassung der Siegeffekte fürs Watten: Zeichen, Karten, Bierdeckel, Lebkuchen, Maßkrug, Hut, Maibaum und die Farbtöne je Effekt.
   effekte.js holt sich hier, was sich beim Watten von selbst tauscht. Die Effekte fragen mit E.watt ab und nehmen den Rest über Effekte.Bayern.
   laden() malt vorab die echten Karten (wattblatt.js) als Bilder; solange sie fehlen, springt eine gezeichnete Karte ein */
(function (root) {
  'use strict';
  const { TAU, R, bild, lin, rad, HEART, poly } = root.Effekte.T;
  /* Farbzeichen im selben Kasten wie Pik und Herz: 20 breit, Mitte 0/0. Reihenfolge Eichel, Herz, Gras, Schellen: ungerade sind rot */
  const EICHEL = new Path2D(
      'M-1-8.200C-1-9.600-.6-10.800.6-12.200L2.300-11.300C1.400-10.200 1.100-9.300 1.100-8.200zM-7.800-1.700C-8.400-5.800-4.800-8.200 0-8.200S8.400-5.800 7.800-1.700Q0-3.900-7.800-1.700zM-6.400-.500Q0-2.300 6.400-.500C6.700 5 3.400 8.700 1 10L0 11.600-1 10C-3.400 8.700-6.700 5-6.400-.500z'
    ),
    GRAS = new Path2D(
      'M0-11.500C3-7.200 9.800-4.600 9.800 1.200 9.800 5.200 6 7.200 3 6 1.900 5.600 1 4.900.500 4.100.700 7.300 1.500 9.300 3.500 11.300L.300 11.300C-1.100 9.200-1.400 6.800-1.100 4.100-1.700 5-2.500 5.700-3.600 6-6.400 6.900-9.800 5.200-9.800 1.200-9.800-4.600-3-7.200 0-11.500z'
    ),
    SCHELLE = new Path2D(
      'M-2.700-8A2.700 2.700 0 0 1 2.700-8H1.100A1.100 1.100 0 0 0-1.100-8zM-9 .300A9 8.600 0 0 1 9 .300zM-9 2.200H9A9 8.600 0 0 1 1.200 10.300V6.900H-1.200V10.300A9 8.600 0 0 1-9 2.200z'
    ),
    ZEICHEN = [EICHEL, HEART, GRAS, SCHELLE];
  const BREZN = new Path2D(
    'M-4.900 7.300C-3.700 4-1.700 2.300 0 .100 2-2.700 3.100-8 6.700-8 10.600-8 11-2.600 8.700 2 6.700 6.300 3.500 9 0 9S-6.700 6.300-8.700 2C-11-2.600-10.600-8-6.700-8-3.100-8-2-2.700 0 .100 1.700 2.300 3.700 4 4.900 7.300'
  );
  /* Farbtöne: [von, bis, Ziel, Sättigung ×, Helligkeit +] auf dem Farbkreis, nur für kräftige Farben */
  const dreh = (v, L) => {
    const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(v);
    if (!m) return v;
    const n = parseInt(m[1], 16),
      r = (n >> 16) / 255,
      g = ((n >> 8) & 255) / 255,
      b = (n & 255) / 255,
      hi = Math.max(r, g, b),
      lo = Math.min(r, g, b),
      d = hi - lo,
      l = (hi + lo) / 2,
      s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
    if (s < 0.16) return v;
    const h = ((hi === r ? (g - b) / d + (g < b ? 6 : 0) : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60) % 360;
    for (const [a, e, z, sx = 1, lx = 0] of L)
      if (a > e ? h >= a || h <= e : h >= a && h <= e) {
        const w = a > e ? (h - a + 360) % 360 : h - a,
          br = a > e ? e - a + 360 : e - a,
          H = (z[0] + (z[1] - z[0]) * (w / (br || 1)) + 360) % 360,
          S = Math.min(1, s * sx),
          Lh = Math.max(0, Math.min(1, l + lx)),
          q = S * Math.min(Lh, 1 - Lh),
          f = k => {
            const x = (k + H / 30) % 12;
            return Math.round((Lh - q * Math.max(-1, Math.min(x - 3, 9 - x, 1))) * 255)
              .toString(16)
              .padStart(2, '0');
          };
        return '#' + f(0) + f(8) + f(4) + (m[2] || '');
      }
    return v;
  };
  const tausch = (L, nurBild) => {
    const da = new Map(),
      f = v => {
        let x = da.get(v);
        if (x === undefined) da.set(v, (x = dreh(v, L)));
        return x;
      };
    f.nurBild = !!nurBild;
    return f;
  };
  const TON = {
    fx_confetti: tausch([[340, 20, [206, 212]]], true),
    fx_coins: tausch([[330, 22, [206, 214]]], true), // blauer Automat
    fx_train: tausch([[335, 22, [206, 214]]]), // die Lok fährt in Weiß-Blau
    fx_dragon: tausch([[340, 38, [146, 88], 0.62]], true), // der Tatzelwurm ist grün, sein Feuer bleibt Feuer
    fx_kraken: tausch([[186, 236, [42, 33], 1.05, 0.02]]), // aus dem Meer wird Bier
    fx_phoenix: tausch([
      [340, 37, [224, 208]],
      [37, 64, [206, 198], 0.75, 0.14]
    ]) // der Phönix brennt weiß-blau
  };
  /* Blattgold, Rauten, Holz */
  const rauten = (c, x, y, w, h, z) => {
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = '#ffffff';
    c.fillRect(x, y, w, h);
    c.fillStyle = '#2f86d6';
    for (let j = -1; j * z < h + z; j++)
      for (let i = -1; i * z * 0.62 < w + z; i++) {
        const X = x + i * z * 0.62 + (j % 2 ? z * 0.31 : 0),
          Y = y + j * z * 0.5;
        poly(c, [
          [X, Y - z * 0.5],
          [X + z * 0.31, Y],
          [X, Y + z * 0.5],
          [X - z * 0.31, Y]
        ]);
        if ((((i + (j >> 1)) % 1) + 1) % 1 === 0 && (j & 1) === 0) c.fill();
      }
    c.restore();
  };
  // Breze: r ist die halbe Breite
  const brezn = (c, x, y, r, rot = 0) => {
    c.save();
    c.translate(x, y);
    if (rot) c.rotate(rot);
    c.drawImage(
      bild('brezn', 240, 220, k => {
        k.translate(120, 106);
        k.scale(9.6, 9.6);
        k.lineCap = k.lineJoin = 'round';
        for (const [w, f] of [
          [4.7, '#4a2107'],
          [4, '#8a4513'],
          [3.1, '#b5651d'],
          [1.7, '#d98a35']
        ]) {
          k.strokeStyle = f;
          k.lineWidth = w;
          k.stroke(BREZN);
        }
        k.strokeStyle = '#f3c98b';
        k.lineWidth = 0.9;
        k.beginPath();
        k.moveTo(-3.6, 8.3);
        k.quadraticCurveTo(0, 9.4, 3.6, 8.3);
        k.stroke();
        k.strokeStyle = '#ffe3b5';
        k.lineWidth = 0.55;
        k.globalAlpha = 0.7;
        k.beginPath();
        k.arc(-6.6, -4.4, 3.4, Math.PI * 1.05, Math.PI * 1.7);
        k.moveTo(9.9, -4);
        k.arc(6.6, -4.4, 3.4, Math.PI * 1.35, Math.PI * 1.95);
        k.stroke();
        k.globalAlpha = 1;
        k.fillStyle = '#ffffff';
        for (const [a, b] of [
          [-8.4, -5.5],
          [-9.2, -1.6],
          [-7.2, 3.4],
          [-4.6, 5.9],
          [-1.7, 1.3],
          [1.9, 2.7],
          [5, 6.2],
          [7.7, 2.6],
          [9.3, -2.4],
          [7.4, -7.6],
          [3.9, -5.7],
          [-4.1, -6.3],
          [0.3, 7.9]
        ]) {
          k.beginPath();
          k.roundRect(a - 0.4, b - 0.35, 0.8, 0.7, 0.2);
          k.fill();
        }
      }),
      -r * 1.25,
      -r * 1.1,
      r * 2.5,
      r * 2.29
    );
    c.restore();
  };
  const krug = () =>
    bild('krug', 190, 200, c => {
      c.strokeStyle = '#9fb4bf';
      c.lineWidth = 17;
      c.beginPath();
      c.arc(142, 112, 32, -1.35, 1.35);
      c.stroke();
      c.strokeStyle = '#e8f3f7';
      c.lineWidth = 9;
      c.stroke();
      c.fillStyle = lin(c, 26, 0, 146, 0, [
        [0, '#c97a10'],
        [0.25, '#ffc93f'],
        [0.7, '#f3a51d'],
        [1, '#a85f08']
      ]);
      c.beginPath();
      c.roundRect(26, 50, 118, 140, 14);
      c.fill();
      c.strokeStyle = '#e8f3f7';
      c.lineWidth = 6;
      c.stroke();
      c.fillStyle = '#ffffff55';
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 4; i++) {
          c.beginPath();
          c.ellipse(42 + i * 28, 88 + j * 34, 10, 13, 0, 0, TAU);
          c.fill();
        }
      c.fillStyle = '#ffffff80';
      c.fillRect(36, 62, 7, 116);
      c.fillStyle = '#e9ddc0';
      for (const [x, y, r] of [
        [38, 48, 23],
        [68, 40, 27],
        [102, 42, 27],
        [132, 50, 21],
        [26, 66, 13]
      ]) {
        c.beginPath();
        c.arc(x, y + 4, r, 0, TAU);
        c.fill();
      }
      c.fillStyle = '#fffdf4';
      for (const [x, y, r] of [
        [38, 46, 22],
        [68, 37, 26],
        [102, 39, 26],
        [132, 47, 20],
        [26, 64, 12]
      ]) {
        c.beginPath();
        c.arc(x, y, r, 0, TAU);
        c.fill();
      }
    });
  // Filzhut mit Kordel und Gamsbart
  const hut = () =>
    bild('hut', 300, 230, c => {
      c.lineCap = 'round';
      for (let i = 0; i < 46; i++) {
        const a = -1.95 + (i / 45) * 1.25;
        c.strokeStyle = i % 3 ? '#4a2f14' : '#e9d6a8';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(222, 118);
        c.quadraticCurveTo(
          222 + Math.cos(a) * 40,
          118 + Math.sin(a) * 50,
          224 + Math.cos(a) * (84 + (i % 4) * 5),
          116 + Math.sin(a) * (92 + (i % 5) * 4)
        );
        c.stroke();
      }
      c.fillStyle = lin(c, 0, 20, 0, 190, [
        [0, '#5f9a4c'],
        [0.6, '#2f6a2c'],
        [1, '#173d18']
      ]);
      c.beginPath();
      c.moveTo(66, 168);
      c.bezierCurveTo(62, 70, 98, 26, 128, 44);
      c.quadraticCurveTo(150, 60, 172, 42);
      c.bezierCurveTo(206, 30, 236, 84, 232, 168);
      c.fill();
      c.fillStyle = '#ffffff22';
      c.beginPath();
      c.ellipse(104, 84, 14, 34, 0.35, 0, TAU);
      c.fill();
      c.fillStyle = lin(c, 0, 160, 0, 218, [
        [0, '#4d8a3f'],
        [1, '#173d18']
      ]);
      c.beginPath();
      c.ellipse(149, 182, 142, 30, 0, 0, TAU);
      c.fill();
      c.fillStyle = '#2f6a2c';
      c.beginPath();
      c.ellipse(149, 174, 126, 21, 0, 0, TAU);
      c.fill();
      c.strokeStyle = '#d9b24a';
      c.lineWidth = 9;
      c.beginPath();
      c.moveTo(65, 154);
      c.quadraticCurveTo(149, 186, 233, 154);
      c.stroke();
      c.strokeStyle = '#8a5f10';
      c.lineWidth = 2.5;
      for (let i = 0; i < 17; i++) {
        const x = 70 + i * 10,
          y = 157 + (1 - ((x - 149) / 84) ** 2) * 13;
        c.beginPath();
        c.moveTo(x, y - 5);
        c.lineTo(x + 5, y + 5);
        c.stroke();
      }
    });
  // Lebkuchenherz mit Zuckerguss; text in ein oder zwei Zeilen
  const lebherz = (text = '', ton = 0) =>
    bild('leb' + text + ton, 420, 420, c => {
      const G = ['#ffffff', '#ffd0e0', '#bfe3ff'][ton];
      c.translate(210, 214);
      const herz = (s, f) => {
        c.save();
        c.scale(s, s);
        c.fillStyle = f;
        c.fill(HEART);
        c.restore();
      };
      herz(18.4, '#3a1c08');
      c.save();
      c.scale(17.6, 17.6);
      c.fillStyle = rad(c, -3, -5, 0, 17, [
        [0, '#c98046'],
        [0.5, '#9a5423'],
        [1, '#6b3310']
      ]);
      c.fill(HEART);
      c.restore();
      // Rand aus Spritztupfen entlang der Herzform
      const P = Array.from({ length: 200 }, (_, i) => {
        const a = (i / 200) * TAU;
        return [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
      });
      let weit = 0;
      for (let i = 0; i < 200; i++) {
        const [x, y] = P[i],
          [a, b] = P[(i + 1) % 200];
        weit += Math.hypot(a - x, b - y) * 10;
        if (weit < 17) continue;
        weit = 0;
        const X = x * 10.4,
          Y = y * 10.2 - 8;
        c.fillStyle = '#00000040';
        c.beginPath();
        c.arc(X + 2, Y + 4, 11, 0, TAU);
        c.fill();
        c.fillStyle = G;
        c.beginPath();
        c.arc(X, Y, 11, 0, TAU);
        c.fill();
        c.fillStyle = '#ffffffb0';
        c.beginPath();
        c.arc(X - 3, Y - 3, 4, 0, TAU);
        c.fill();
      }
      const blume = (x, y, r, f) => {
        c.fillStyle = f;
        for (let i = 0; i < 5; i++) {
          c.beginPath();
          c.arc(x + Math.cos(i * 1.257) * r, y + Math.sin(i * 1.257) * r, r * 0.8, 0, TAU);
          c.fill();
        }
        c.fillStyle = '#ffd84a';
        c.beginPath();
        c.arc(x, y, r * 0.6, 0, TAU);
        c.fill();
      };
      if (!text) {
        blume(0, -8, 26, G);
        return;
      }
      blume(-62, -92, 13, '#ff6f8f');
      blume(62, -92, 13, '#ff6f8f');
      blume(0, 108, 12, '#8fd0ff');
      const Z = text.split('|');
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      Z.forEach((z, i) => {
        const gr = Math.min(74, 430 / z.length + 14);
        c.font = `700 ${gr}px "Gotisch","Wirtshaus",serif`;
        const y = -14 + (i - (Z.length - 1) / 2) * gr * 0.95;
        c.strokeStyle = '#00000050';
        c.lineWidth = 9;
        c.strokeText(z, 3, y + 5);
        c.fillStyle = G;
        c.strokeStyle = G;
        c.lineWidth = 3;
        c.strokeText(z, 0, y);
        c.fillText(z, 0, y);
      });
    });
  // Maibaum: weiß-blaue Stange, Kranz, Zunftschilder, oben ein Wipfel
  const maibaum = () =>
    bild('maibaum', 260, 700, c => {
      c.save();
      c.beginPath();
      c.roundRect(119, 96, 22, 596, 5);
      c.clip();
      c.fillStyle = '#ffffff';
      c.fillRect(110, 90, 40, 610);
      c.fillStyle = '#2f86d6';
      for (let y = 60; y < 720; y += 52)
        poly(c, [
          [110, y + 26],
          [150, y],
          [150, y + 26],
          [110, y + 52]
        ]) || c.fill();
      c.fillStyle = lin(c, 119, 0, 141, 0, [
        [0, '#00000055'],
        [0.35, '#ffffff30'],
        [1, '#00000066']
      ]);
      c.fillRect(110, 90, 40, 610);
      c.restore();
      for (const [y, b] of [
        [8, 30],
        [34, 40],
        [62, 50]
      ]) {
        c.fillStyle = '#1f7a40';
        poly(c, [
          [130, y],
          [130 + b, y + 44],
          [130 - b, y + 44]
        ]);
        c.fill();
        c.fillStyle = '#ffffff24';
        poly(c, [
          [130, y],
          [130, y + 44],
          [130 - b, y + 44]
        ]);
        c.fill();
      }
      c.strokeStyle = '#1b5a2e';
      c.lineWidth = 20;
      c.beginPath();
      c.ellipse(130, 168, 78, 22, 0, 0, TAU);
      c.stroke();
      c.strokeStyle = '#3aa35a';
      c.lineWidth = 9;
      c.setLineDash([7, 8]);
      c.stroke();
      c.setLineDash([]);
      for (const [x, f] of [
        [58, '#2f86d6'],
        [94, '#ffffff'],
        [166, '#2f86d6'],
        [202, '#ffffff']
      ]) {
        c.strokeStyle = f;
        c.lineWidth = 7;
        c.beginPath();
        c.moveTo(x, 182);
        c.quadraticCurveTo(x - 8, 214, x + 4, 246);
        c.stroke();
      }
      for (const [y, l] of [
        [286, 92],
        [392, 100],
        [498, 92]
      ]) {
        c.fillStyle = '#6b431a';
        c.fillRect(130 - l, y, l * 2, 9);
        for (const s of [-1, 1]) {
          const x = 130 + s * (l - 32),
            i = ((y / 53) | 0) + (s > 0 ? 1 : 0);
          c.fillStyle = '#fff6df';
          c.strokeStyle = '#6b431a';
          c.lineWidth = 5;
          c.beginPath();
          c.roundRect(x - 30, y + 12, 60, 58, 9);
          c.fill();
          c.stroke();
          c.save();
          c.translate(x, y + 41);
          c.scale(2.1, 2.1);
          c.fillStyle = ['#8a5a20', '#c1121f', '#2f7d32', '#b9820c'][i % 4];
          c.fill(ZEICHEN[i % 4]);
          c.restore();
        }
      }
    });
  /* Chips werden Bierdeckel, Brezen und Schellen */
  const scheibe = (c, innen, ring) => {
    c.fillStyle = ring;
    c.beginPath();
    c.arc(48, 48, 46, 0, TAU);
    c.fill();
    c.fillStyle = innen;
    c.beginPath();
    c.arc(48, 48, 38, 0, TAU);
    c.fill();
    c.strokeStyle = ring + '90';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(48, 48, 33, 0, TAU);
    c.stroke();
  };
  const zeichen = (c, p, f, dkl, s = 2.35) => {
    c.save();
    c.translate(48, 48);
    c.scale(s, s);
    c.lineJoin = 'round';
    c.strokeStyle = dkl;
    c.lineWidth = 1.6;
    c.stroke(p);
    c.fillStyle = f;
    c.fill(p);
    c.restore();
  };
  const DECKEL = {
    '#c8202f': c => {
      scheibe(c, '#fff6df', '#b3202b');
      zeichen(c, HEART, '#d81f2c', '#6d0710');
    },
    '#1d8a4a': c => {
      scheibe(c, '#fff6df', '#2f7d32');
      zeichen(c, GRAS, '#3f9a37', '#154d1c');
    },
    '#1f6fb5': c => {
      c.save();
      c.beginPath();
      c.arc(48, 48, 46, 0, TAU);
      c.clip();
      rauten(c, 0, 0, 96, 96, 30);
      c.restore();
      c.strokeStyle = '#ffffff';
      c.lineWidth = 7;
      c.beginPath();
      c.arc(48, 48, 42, 0, TAU);
      c.stroke();
    },
    '#7a2fa0': c => brezn(c, 48, 47, 40),
    '#d9a02b': c => {
      c.fillStyle = rad(c, 36, 34, 3, 60, [
        [0, '#fff6c0'],
        [0.4, '#f6c53f'],
        [1, '#9a5f0c']
      ]);
      c.beginPath();
      c.arc(48, 51, 40, 0, TAU);
      c.fill();
      c.strokeStyle = '#5e3d04';
      c.lineWidth = 3;
      c.stroke();
      c.lineWidth = 6;
      c.beginPath();
      c.arc(48, 9, 6, 0, TAU);
      c.stroke();
      c.fillStyle = '#b3202b';
      c.fillRect(8, 47, 80, 9);
      c.fillStyle = '#4a2c0c';
      c.fillRect(44, 62, 8, 27);
      c.beginPath();
      c.arc(48, 63, 7, 0, TAU);
      c.fill();
    }
  };
  const deckel = col => DECKEL[col] && bild('deckel' + col, 96, 96, DECKEL[col]);
  /* Karten: erst die echten Bilder, sonst eine einfache mit Farbzeichen. Nummern wie in watten.js: Farbe * 8 + Rang */
  const FERTIG = {},
    MAX = 22,
    BELLI = 24,
    SPITZ = 0,
    KRITISCH = [SPITZ, BELLI, MAX],
    WIRBEL = [5, 7, 12, 13, 15, 0, 20, 21, 22, 23, 24, 29, 31];
  let lade = null;
  function laden() {
    if (lade || !root.Blatt || typeof Image === 'undefined') return lade || Promise.resolve();
    const defs = root.Blatt.DEFS.replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return (lade = Promise.all(
      WIRBEL.map(
        n =>
          new Promise(ok => {
            const i = new Image();
            i.onload = () => {
              FERTIG[n] = i;
              ok();
            };
            i.onerror = ok;
            i.src =
              'data:image/svg+xml;charset=utf-8,'
              + encodeURIComponent(
                root.Blatt.svg(n)
                  .replace(
                    '<svg ',
                    '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="320" font-family="Georgia,serif" '
                  )
                  .replace('>', '>' + defs)
              );
          })
      )
    ));
  }
  const FB = ['#8a5a20', '#2f7d32', '#c1121f', '#b9820c'],
    PF = [EICHEL, GRAS, HEART, SCHELLE];
  const blatt = (n, gold) =>
    bild('bl' + n + (gold ? 'g' : '') + (FERTIG[n] ? '' : 'x'), 200, 320, c => {
      if (FERTIG[n]) c.drawImage(FERTIG[n], 0, 0, 200, 320);
      else {
        const s = n >> 3;
        c.fillStyle = '#fffaf0';
        c.beginPath();
        c.roundRect(2, 2, 196, 316, 18);
        c.fill();
        c.strokeStyle = FB[s];
        c.lineWidth = 3;
        c.stroke();
        for (const [x, y, z] of [
          [100, 170, 6.5],
          [38, 96, 2.2]
        ]) {
          c.save();
          c.translate(x, y);
          c.scale(z, z);
          c.fillStyle = FB[s];
          c.fill(PF[s]);
          c.restore();
        }
        c.fillStyle = FB[s];
        c.font = '700 66px Georgia,serif';
        c.textAlign = 'center';
        c.fillText(['7', '8', '9', '10', 'U', 'O', 'K', 'A'][n & 7], 38, 66);
      }
      if (gold) {
        c.strokeStyle = lin(c, 0, 0, 200, 320, [
          [0, '#fff0b0'],
          [0.5, '#e0a326'],
          [1, '#fff0b0']
        ]);
        c.lineWidth = 12;
        c.beginPath();
        c.roundRect(6, 6, 188, 308, 18);
        c.stroke();
      }
    });
  /* Pokerkarte (Rang, Farbe Pik Herz Kreuz Karo) wird ihr bayerisches Gegenstück */
  const NR = { A: 7, K: 6, Q: 5, J: 4, 10: 3 },
    karte = (rang, s, gold) => {
      let n = [0, 2, 1, 3][s] * 8 + (NR[rang] === undefined ? 3 : NR[rang]);
      if (!WIRBEL.includes(n)) n = WIRBEL[(n * 7) % WIRBEL.length];
      return blatt(n, gold);
    };
  // So heißen die Effekte beim Watten
  const NAME = {
    fx_confetti: 'Brezenkanone',
    fx_hearts: 'Lebkuchenherzen',
    fx_coins: 'Die Maschine',
    fx_cards: 'Bayerischer Kartenwirbel',
    fx_bolt: 'Blitz in den Maibaum',
    fx_firework: 'Weiß-blaues Feuerwerk',
    fx_gold: 'Freibier',
    fx_train: 'Brezenexpress',
    fx_ufo: 'Ufo über der Alm',
    fx_slash: 'Der Trachten-Ninja',
    fx_dragon: 'Tatzelwurm',
    fx_kraken: 'Krake im Maßkrug',
    fx_phoenix: 'Weiß-blauer Phönix',
    fx_hole: 'Brezen im Weltall'
  };
  const WB = ['#ffffff', '#2f86d6', '#9fd0ff', '#ffffff', '#1d6fc4', '#ffe08a', '#ffffff'];
  root.Effekte.Bayern = {
    NAME,
    ZEICHEN,
    BREZN,
    TON,
    WB,
    MAX,
    BELLI,
    SPITZ,
    KRITISCH,
    WIRBEL,
    laden,
    karte,
    blatt,
    deckel,
    brezn,
    krug,
    hut,
    lebherz,
    maibaum,
    rauten,
    R
  };
})(globalThis);
