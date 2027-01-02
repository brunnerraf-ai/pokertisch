/* Zeichnet den Automaten „Blattgold“ auf ein Canvas: Symbole, Walzen, klebende Joker, Goldkarten, Gewinnrahmen. Kennt keine Regeln und kein Konto.
   Alle Symbole werden einmal gemalt (laden) und danach nur noch verschoben, das hält auch ältere Handys flüssig. Eine Bildfolge läuft nur, solange sich etwas bewegt.
   Zelle: w mal h Bildpunkte, Symbole sind in Einheiten 200 x 172 gezeichnet */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2,
    EW = 200,
    EH = 172,
    FIG = ['ben', 'clara', 'aylin', 'sophia'], // Symbole 5 bis 8
    // Medaillon: außen, innen, Strahlen
    GRUND = [
      ['#0f3f6e', '#3f8fd0', '#8fd0ff'],
      ['#7a1226', '#d8405a', '#ffb0ba'],
      ['#3a1a5e', '#8a55c8', '#dcbcff'],
      ['#0d4a4a', '#22a09a', '#a8f0e4'],
      ['#8a5a08', '#f4c64a', '#fff3c0']
    ],
    // Kartenwerte: hell, dunkel, Farbe des Zeichens
    WERTE = [
      ['10', '#2fa36b', '#0f5a38', 2],
      ['J', '#3b82d6', '#173f80', 3],
      ['Q', '#a04fc4', '#561f78', 1],
      ['K', '#ec6a2e', '#98300c', 2],
      ['A', '#d8283c', '#7c0c1e', 0]
    ],
    clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    raus = q => 1 - (1 - q) ** 3;
  const blatt = (w, h) => {
    const e = document.createElement('canvas');
    e.width = Math.max(1, Math.round(w));
    e.height = Math.max(1, Math.round(h));
    return e;
  };
  const verlauf = (c, x0, y0, x1, y1, ...l) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    l.forEach((f, i) => (Array.isArray(f) ? g.addColorStop(f[0], f[1]) : g.addColorStop(i / (l.length - 1), f)));
    return g;
  };
  const goldV = (c, y0, y1) =>
    verlauf(c, 0, y0, 0, y1, [0, '#fff6cf'], [0.28, '#f3cd62'], [0.5, '#c98d1e'], [0.56, '#8d5a0c'], [0.72, '#e2b244'], [1, '#fff0b4']);
  // Herz, Karo, Kreuz, Pik (Reihenfolge wie in engine.js: 0 Pik 1 Herz 2 Karo 3 Kreuz), Mitte 0/0, Höhe rund 2
  const ZEICHEN = ['♠', '♥', '♦', '♣'];
  function pip(c, f, x, y, g) {
    c.save();
    c.translate(x, y);
    c.scale(g, g);
    c.beginPath();
    if (f === 2) {
      c.moveTo(0, -1);
      c.quadraticCurveTo(0.35, -0.35, 0.78, 0);
      c.quadraticCurveTo(0.35, 0.35, 0, 1);
      c.quadraticCurveTo(-0.35, 0.35, -0.78, 0);
      c.quadraticCurveTo(-0.35, -0.35, 0, -1);
    } else if (f === 1) {
      c.moveTo(0, 0.95);
      c.bezierCurveTo(-1.5, -0.1, -0.95, -1.05, -0.45, -0.95);
      c.bezierCurveTo(-0.15, -0.9, 0, -0.65, 0, -0.45);
      c.bezierCurveTo(0, -0.65, 0.15, -0.9, 0.45, -0.95);
      c.bezierCurveTo(0.95, -1.05, 1.5, -0.1, 0, 0.95);
    } else if (f === 0) {
      c.moveTo(0, -1);
      c.bezierCurveTo(1.5, 0.05, 0.95, 0.85, 0.45, 0.7);
      c.bezierCurveTo(0.25, 0.65, 0.1, 0.5, 0.08, 0.4);
      c.quadraticCurveTo(0.1, 0.8, 0.32, 1);
      c.lineTo(-0.32, 1);
      c.quadraticCurveTo(-0.1, 0.8, -0.08, 0.4);
      c.bezierCurveTo(-0.1, 0.5, -0.25, 0.65, -0.45, 0.7);
      c.bezierCurveTo(-0.95, 0.85, -1.5, 0.05, 0, -1);
    } else {
      c.arc(0, -0.5, 0.45, 0, TAU);
      c.closePath();
      c.moveTo(0.95, 0.2);
      c.arc(0.5, 0.2, 0.45, 0, TAU);
      c.moveTo(-0.05, 0.2);
      c.arc(-0.5, 0.2, 0.45, 0, TAU);
      c.moveTo(0.1, 0);
      c.quadraticCurveTo(0.1, 0.8, 0.32, 1);
      c.lineTo(-0.32, 1);
      c.quadraticCurveTo(-0.1, 0.8, -0.1, 0);
    }
    c.fill();
    c.restore();
  }
  const schrift = (c, px) => (c.font = `700 ${px}px 'Barlow Condensed', sans-serif`);
  /* ---------- Symbole ---------- */
  function wertBild(c, [t, hell, dunkel, f]) {
    c.save();
    c.translate(EW / 2, EH / 2 + 4);
    schrift(c, 152);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.lineJoin = 'round';
    const x = t === '10' ? -1 : 0;
    c.fillStyle = '#3a230833';
    c.fillText(t, x + 4, 8);
    c.lineWidth = 17;
    c.strokeStyle = goldV(c, -62, 62);
    c.strokeText(t, x, 0);
    c.lineWidth = 7;
    c.strokeStyle = '#5a3406';
    c.strokeText(t, x, 0);
    c.fillStyle = verlauf(c, 0, -58, 0, 56, hell, [0.52, hell], [0.54, dunkel], [1, hell]);
    c.fillText(t, x, 0);
    c.save();
    c.globalCompositeOperation = 'source-atop';
    c.restore();
    c.fillStyle = dunkel;
    pip(c, f, 74, 52, 15);
    c.restore();
  }
  function medaillon(c, [a, b, s], r = 78, strahlen = 18) {
    const x = EW / 2,
      y = EH / 2 + 2;
    c.fillStyle = '#3a230840';
    c.beginPath();
    c.ellipse(x + 2, y + 7, r + 4, r + 3, 0, 0, TAU);
    c.fill();
    c.fillStyle = goldV(c, y - r, y + r);
    c.beginPath();
    c.arc(x, y, r + 4, 0, TAU);
    c.fill();
    c.fillStyle = '#4a2b06';
    c.beginPath();
    c.arc(x, y, r - 3, 0, TAU);
    c.fill();
    c.save();
    c.beginPath();
    c.arc(x, y, r - 6, 0, TAU);
    c.clip();
    const g = c.createRadialGradient(x, y + 20, 8, x, y + 10, r);
    g.addColorStop(0, b);
    g.addColorStop(1, a);
    c.fillStyle = g;
    c.fillRect(0, 0, EW, EH);
    // Fächer aus Strahlen, Art déco
    c.fillStyle = s;
    c.globalAlpha = 0.28;
    for (let i = 0; i < strahlen; i++) {
      const w = (i / strahlen) * TAU;
      c.beginPath();
      c.moveTo(x, y + 26);
      c.arc(x, y + 26, r * 1.6, w, w + TAU / strahlen / 2);
      c.fill();
    }
    c.restore();
  }
  function figurBild(c, img, farbe, gross) {
    medaillon(c, farbe, gross ? 82 : 78, gross ? 24 : 18);
    if (!img) return;
    // unten rund abgeschnitten, oben darf der Hut über den Rand
    const r = gross ? 76 : 72,
      x = EW / 2,
      y = EH / 2 + 2;
    c.save();
    c.beginPath();
    c.moveTo(x - r, -40);
    c.lineTo(x - r, y);
    c.arc(x, y, r, Math.PI, 0, true);
    c.lineTo(x + r, -40);
    c.closePath();
    c.clip();
    const b = gross ? 172 : 160,
      h = (b * 76) / 64;
    c.drawImage(img, x - b / 2, y + r - h + 2, b, h);
    c.restore();
  }
  function jokerBild(c) {
    const x = EW / 2;
    // Rautenmuster als Untergrund, damit er sofort auffällt
    c.save();
    c.beginPath();
    c.roundRect(7, 6, EW - 14, EH - 12, 20);
    c.fillStyle = goldV(c, 6, EH - 6);
    c.fill();
    c.beginPath();
    c.roundRect(13, 12, EW - 26, EH - 24, 15);
    c.clip();
    c.fillStyle = '#16141c';
    c.fillRect(0, 0, EW, EH);
    for (let i = -1; i < 9; i++)
      for (let j = -1; j < 6; j++) {
        c.fillStyle = (i + j) % 2 ? '#2b2636' : '#8e1630';
        c.beginPath();
        const X = i * 26 + 6,
          Y = j * 38 + (i % 2 ? 19 : 0);
        c.moveTo(X, Y);
        c.lineTo(X + 13, Y + 19);
        c.lineTo(X, Y + 38);
        c.lineTo(X - 13, Y + 19);
        c.fill();
      }
    const g = c.createRadialGradient(x, 76, 10, x, 80, 105);
    g.addColorStop(0, '#ffe9a0cc');
    g.addColorStop(0.45, '#ffce5055');
    g.addColorStop(1, '#0000');
    c.fillStyle = g;
    c.fillRect(0, 0, EW, EH);
    c.restore();
    // Narrenkappe: drei Zipfel mit Schellen
    const zipfel = (f1, f2, pfad) => {
      c.fillStyle = verlauf(c, 0, 20, 0, 118, f1, f2);
      c.strokeStyle = '#1a0d06';
      c.lineWidth = 4;
      c.lineJoin = 'round';
      c.beginPath();
      pfad();
      c.closePath();
      c.fill();
      c.stroke();
    };
    zipfel('#33b56c', '#0f5f38', () => {
      c.moveTo(66, 112);
      c.bezierCurveTo(60, 72, 48, 52, 24, 74);
      c.bezierCurveTo(26, 30, 74, 22, 100, 70);
      c.lineTo(104, 112);
    });
    zipfel('#4f9cf0', '#1b4b9c', () => {
      c.moveTo(134, 112);
      c.bezierCurveTo(140, 72, 152, 52, 176, 74);
      c.bezierCurveTo(174, 30, 126, 22, 100, 70);
      c.lineTo(96, 112);
    });
    zipfel('#ff5a6a', '#a80f2a', () => {
      c.moveTo(78, 112);
      c.bezierCurveTo(74, 70, 82, 40, 104, 20);
      c.bezierCurveTo(118, 44, 126, 74, 122, 112);
    });
    for (const [X, Y] of [
      [24, 78],
      [176, 78],
      [105, 20]
    ]) {
      c.fillStyle = verlauf(c, 0, Y - 11, 0, Y + 11, '#fff3b8', '#d89a22');
      c.strokeStyle = '#4a2b06';
      c.lineWidth = 3;
      c.beginPath();
      c.arc(X, Y, 10.5, 0, TAU);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(X - 6, Y + 2);
      c.lineTo(X + 6, Y + 2);
      c.stroke();
    }
    // Band
    c.fillStyle = goldV(c, 104, 150);
    c.strokeStyle = '#4a2b06';
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(24, 104, EW - 48, 44, 10);
    c.fill();
    c.stroke();
    schrift(c, 42);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#3a1604';
    c.letterSpacing = '3px';
    c.fillText('JOKER', x + 1.5, 128);
    c.letterSpacing = '0px';
  }
  function truheBild(c, img) {
    const x = EW / 2;
    c.save();
    c.beginPath();
    c.roundRect(7, 6, EW - 14, EH - 12, 20);
    c.fillStyle = goldV(c, 6, EH - 6);
    c.fill();
    c.beginPath();
    c.roundRect(13, 12, EW - 26, EH - 24, 15);
    c.clip();
    const g = c.createRadialGradient(x, 82, 6, x, 86, 120);
    g.addColorStop(0, '#b58cff');
    g.addColorStop(0.5, '#4a24a0');
    g.addColorStop(1, '#170a44');
    c.fillStyle = g;
    c.fillRect(0, 0, EW, EH);
    c.fillStyle = '#fff3c0';
    c.globalAlpha = 0.25;
    for (let i = 0; i < 20; i++) {
      c.beginPath();
      c.moveTo(x, 84);
      c.arc(x, 84, 170, (i / 20) * TAU, (i / 20) * TAU + TAU / 46);
      c.fill();
    }
    c.restore();
    if (img) c.drawImage(img, x - 62, 14, 124, 109);
    c.fillStyle = goldV(c, 112, 154);
    c.strokeStyle = '#4a2b06';
    c.lineWidth = 4;
    c.beginPath();
    c.roundRect(18, 112, EW - 36, 42, 10);
    c.fill();
    c.stroke();
    schrift(c, 35);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#3a1604';
    c.fillText('FREISPIELE', x, 135);
  }
  /* Goldkarte: eine Spielkarte aus Blattgold. c schon auf die Ecke links oben geschoben, b breit, h hoch */
  function goldkarte(c, karte, b, h) {
    const r = (karte >> 2) + 2,
      f = karte & 3,
      rot = f === 1 || f === 2,
      t = { 10: '10', 11: 'J', 12: 'Q', 13: 'K', 14: 'A' }[r] || String(r);
    c.save();
    c.beginPath();
    c.roundRect(0, 0, b, h, b * 0.1);
    c.fillStyle = verlauf(c, 0, 0, b, h, [0, '#fff4c4'], [0.25, '#f5cf66'], [0.45, '#fdeaa4'], [0.62, '#dba232'], [0.8, '#f8dc84'], [1, '#c98d1e']);
    c.fill();
    c.lineWidth = b * 0.035;
    c.strokeStyle = '#7a4c08';
    c.stroke();
    c.beginPath();
    c.roundRect(b * 0.07, b * 0.07, b * 0.86, h - b * 0.14, b * 0.06);
    c.lineWidth = b * 0.018;
    c.strokeStyle = '#9a6612';
    c.stroke();
    c.fillStyle = rot ? '#b3122a' : '#22160a';
    schrift(c, b * 0.62);
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    c.fillText(t, b * 0.5, h * 0.47);
    pip(c, f, b * 0.5, h * 0.72, b * 0.25);
    c.restore();
  }
  /* ---------- Laden ---------- */
  const bildVon = (svg, b) =>
    new Promise(ok => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  /* ich: { wear, look }, truhe: SVG-Text, css: Regeln für die Mimik, w/h: Zelle in Bildpunkten. Ergebnis: { s: [Symbole], f: [lachend], b: [verwischt] } */
  async function laden({ ich, truhe, css, w, h }) {
    const kopf = id => bildVon(root.Faces.kopf(id)),
      froh = (id, k) => bildVon(root.Faces.kopf(id, k, css));
    const LACH = ['m-laugh e-arc b-up x-blush', 'm-grin e-star b-up', 'm-laugh e-heart b-up x-blush', 'm-grin e-arc b-up x-blush'];
    const [imgs, lach, t] = await Promise.all([
      Promise.all([...FIG, ich].map(kopf)),
      css ? Promise.all([...FIG, ich].map((id, i) => froh(id, LACH[i % 4]))) : [],
      bildVon(truhe),
      document.fonts && document.fonts.load ? document.fonts.load("700 100px 'Barlow Condensed'").catch(() => 0) : 0
    ]);
    const eins = f => {
      const e = blatt(w, h),
        c = e.getContext('2d'),
        k = Math.min(w / (EW + 6), h / (EH + 4));
      c.translate(w / 2, h / 2);
      c.scale(k, k);
      c.translate(-EW / 2, -EH / 2);
      f(c);
      return e;
    };
    const s = [
      ...WERTE.map(x => eins(c => wertBild(c, x))),
      ...FIG.map((_, i) => eins(c => figurBild(c, imgs[i], GRUND[i]))),
      eins(c => figurBild(c, imgs[4], GRUND[4], true)),
      eins(jokerBild),
      eins(c => truheBild(c, t))
    ];
    const f = s.map((x, i) => (i >= 5 && i <= 9 && lach[i - 5] ? eins(c => figurBild(c, lach[i - 5], GRUND[i - 5], i === 9)) : x));
    // verwischt: dasselbe Bild mehrmals versetzt, dünn übereinander
    const b = s.map(x => {
      const e = blatt(w, h * 1.5),
        c = e.getContext('2d'),
        n = 22;
      for (let i = 0; i < n; i++) {
        c.globalAlpha = 0.095;
        c.drawImage(x, 0, (i / (n - 1)) * h * 0.5);
      }
      return e;
    });
    return { s, f, b, w, h };
  }
  /* ---------- Die Walzen ----------
     cv: Canvas, W/H in CSS-Pixeln, dpr, walzen/freiwalzen: Symbollisten, ton(name, wert) */
  function neu({ cv, W, H, dpr, walzen, freiwalzen, ton = () => {}, ruhig = false, spar = false }) {
    const D = Math.min(dpr || 1, spar ? 1.5 : 2),
      c = cv.getContext('2d', { alpha: false }),
      LUECKE = Math.round(W * D * 0.012);
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
    const cw = Math.floor((cv.width - LUECKE * 4) / 5),
      ch = Math.floor(cv.height / 3),
      X = r => r * (cw + LUECKE),
      n = walzen[0].length;
    let bilder = null,
      frei = false,
      feld = null,
      klebt = null, // Maske je Walze
      reels = walzen.map(() => ({ an: false })),
      hell = null, // { liste, ab } Gewinne zeigen
      karte = null, // { r, q, karte, ab }
      laeuft = 0,
      zeit = performance.now(),
      hand = null,
      spann = -1,
      grund = [null, null],
      blink = [0, 0, 0, 0, 0], // wann die Walze zuletzt eingerastet ist
      huepf = [], // Felder, die gerade springen: { r, q, ab, ms }
      fall = null, // Jokerregen: { l: [{ r, q, ab }], ok, da }
      pause = false; // verdeckt, solange die große Gewinnshow läuft
    /* Papier hinter den Symbolen und Schatten davor, für beide Stimmungen */
    function gruende() {
      grund = [0, 1].map(nacht => {
        const a = blatt(cw, cv.height),
          x = a.getContext('2d');
        x.fillStyle = nacht
          ? verlauf(x, 0, 0, 0, cv.height, '#141a52', '#2b2f86', '#141a52')
          : verlauf(x, 0, 0, 0, cv.height, '#ead9b0', '#fffaf0', '#ead9b0');
        x.fillRect(0, 0, cw, cv.height);
        // feine Linien wie auf alten Walzen
        x.strokeStyle = nacht ? '#7f8cff2e' : '#b58f4a3a';
        x.lineWidth = Math.max(1, D);
        for (const k of [0.045, 0.075, 0.925, 0.955]) {
          x.beginPath();
          x.moveTo(cw * k, 0);
          x.lineTo(cw * k, cv.height);
          x.stroke();
        }
        const b = blatt(cw, cv.height),
          y = b.getContext('2d');
        y.fillStyle = verlauf(y, 0, 0, 0, cv.height, [0, '#000a'], [0.13, '#0003'], [0.3, '#0000'], [0.7, '#0000'], [0.87, '#0003'], [1, '#000a']);
        y.fillRect(0, 0, cw, cv.height);
        y.fillStyle = verlauf(y, 0, 0, cw, 0, [0, '#0005'], [0.06, '#0000'], [0.94, '#0000'], [1, '#0005']);
        y.fillRect(0, 0, cw, cv.height);
        return [a, b];
      });
    }
    const symbolAn = (r, i) => {
      const w = (frei ? freiwalzen : walzen)[r];
      return w[((i % n) + n) % n];
    };
    function zelleHell(r, q) {
      return hell && hell.jetzt && hell.jetzt.orte.some(o => o[0] === r && o[1] === q);
    }
    function malen(t) {
      if (!bilder) return;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.fillStyle = frei ? '#070a26' : '#1a0f04';
      c.fillRect(0, 0, cv.width, cv.height);
      const [papier, schatten] = grund[frei ? 1 : 0];
      for (let r = 0; r < 5; r++) {
        const x = X(r),
          w = reels[r];
        c.save();
        c.beginPath();
        c.rect(x, 0, cw, cv.height);
        c.clip();
        c.drawImage(papier, x, 0);
        if (w.an) {
          const p = w.pos,
            i0 = Math.floor(p),
            off = p - i0;
          for (let q = -1; q < 4; q++) {
            const s = symbolAn(r, i0 + q);
            if (w.v > 9) c.drawImage(bilder.b[s], x, Math.round((q - off) * ch - ch * 0.25), cw, ch * 1.5);
            else c.drawImage(bilder.s[s], x, Math.round((q - off) * ch), cw, ch);
          }
        } else if (feld) {
          for (let q = 0; q < 3; q++) {
            const s = feld[r][q],
              an = zelleHell(r, q);
            if (klebt && klebt[r] & (1 << q)) continue;
            if (an) continue;
            c.drawImage(bilder.s[s], x, q * ch, cw, ch);
          }
        }
        c.restore();
      }
      // klebende Joker liegen vor der laufenden Walze
      if (klebt)
        for (let r = 0; r < 5; r++)
          for (let q = 0; q < 3; q++)
            if (klebt[r] & (1 << q) && !zelleHell(r, q)) {
              c.fillStyle = '#0b0f38';
              c.fillRect(X(r), q * ch, cw, ch);
              c.drawImage(bilder.s[10], X(r), q * ch, cw, ch);
            }
      for (let r = 0; r < 5; r++) c.drawImage(schatten, X(r), 0);
      // Einrasten: die Walze blitzt kurz auf
      for (let r = 0; r < 5; r++) {
        const q = 1 - (t - blink[r]) / 190;
        if (q > 0 && q <= 1) {
          c.fillStyle = `rgba(255,246,214,${0.42 * q})`;
          c.fillRect(X(r), 0, cw, cv.height);
        }
      }
      // Spannung: zwei Truhen liegen schon, die nächste Walze läuft länger. Der Rest wird dunkel, die Truhen pochen
      if (spann >= 0 && reels[spann].an) {
        const p = 0.5 + 0.5 * Math.sin(t / 70);
        for (let r = 0; r < 5; r++) {
          if (r === spann) continue;
          c.fillStyle = 'rgba(14,6,30,.62)';
          c.fillRect(X(r), 0, cw, cv.height);
          if (r < spann && feld) for (let q = 0; q < 3; q++) if (feld[r][q] === 11) gross(r, q, 1.02 + 0.07 * p, 0.6 + 0.4 * p);
        }
        const x = X(spann);
        c.globalCompositeOperation = 'lighter';
        for (const [x0, x1] of [
          [x, x + cw * 0.34],
          [x + cw, x + cw * 0.66]
        ]) {
          c.fillStyle = verlauf(c, x0, 0, x1, 0, `rgba(255,170,40,${0.5 + 0.35 * p})`, 'rgba(255,120,0,0)');
          c.fillRect(x, 0, cw, cv.height);
        }
        c.globalCompositeOperation = 'source-over';
        c.strokeStyle = `rgba(255,226,120,${0.6 + 0.4 * p})`;
        c.lineWidth = 5 * D;
        c.strokeRect(x + 2.5 * D, 2.5 * D, cw - 5 * D, cv.height - 5 * D);
      }
      for (const h of huepf) {
        const q = (t - h.ab) / h.ms;
        if (q >= 0 && q < 1) gross(h.r, h.q, 1 + 0.34 * Math.sin(q * Math.PI) * (1 - q * 0.4), 1 - q);
      }
      if (fall) fallMalen(t);
      if (hell && hell.jetzt) {
        const q = clamp((t - hell.seit) / 160);
        c.fillStyle = `rgba(${frei ? '4,6,30' : '30,16,2'},${0.62 * q})`;
        c.fillRect(0, 0, cv.width, cv.height);
        const puls = ruhig ? 1 : 1 + 0.045 * Math.sin((t - hell.seit) / 110);
        for (const [r, k] of hell.jetzt.orte) {
          const x = X(r),
            y = k * ch,
            s = feld[r][k];
          c.save();
          c.beginPath();
          c.rect(x, y, cw, ch);
          c.clip();
          c.drawImage(papier, 0, y, cw, ch, x, y, cw, ch);
          c.translate(x + cw / 2, y + ch / 2);
          c.scale(puls, puls);
          c.drawImage(bilder.f[s], -cw / 2, -ch / 2, cw, ch);
          c.restore();
          const g = 3.6 * D;
          c.lineWidth = g;
          c.strokeStyle = verlauf(c, x, y, x + cw, y + ch, '#fff4c0', '#f0b637', '#fff4c0', '#c98d1e');
          c.beginPath();
          c.roundRect(x + g / 2, y + g / 2, cw - g, ch - g, 7 * D);
          c.stroke();
          if (!ruhig) {
            // Lauflicht um den Rahmen
            c.setLineDash([9 * D, 13 * D]);
            c.lineDashOffset = -t * 0.075 * D;
            c.lineWidth = g * 0.8;
            c.strokeStyle = '#fffdf0';
            c.stroke();
            c.setLineDash([]);
          }
          // Glanz zieht einmal darüber
          const z = ((t - hell.seit) / 700 - r * 0.12) % 2.2;
          if (!ruhig && z > 0 && z < 1) {
            c.save();
            c.beginPath();
            c.rect(x, y, cw, ch);
            c.clip();
            const gx = x - cw * 0.5 + z * cw * 2;
            c.fillStyle = verlauf(c, gx - cw * 0.22, y, gx + cw * 0.22, y + ch * 0.3, '#fff0', '#ffffff85', '#fff0');
            c.fillRect(x, y, cw, ch);
            c.restore();
          }
        }
      }
      if (karte) karteMalen(t);
    }
    // Ein Symbol größer als sein Feld, mit Schein dahinter
    function gross(r, q, k, schein) {
      const x = X(r) + cw / 2,
        y = (q + 0.5) * ch,
        g = c.createRadialGradient(x, y, cw * 0.2, x, y, cw * 0.85);
      g.addColorStop(0, `rgba(255,224,120,${0.75 * clamp(schein)})`);
      g.addColorStop(1, 'rgba(255,200,60,0)');
      c.fillStyle = g;
      c.fillRect(x - cw, y - cw, cw * 2, cw * 2);
      c.drawImage(bilder.s[feld[r][q]], x - (cw * k) / 2, y - (ch * k) / 2, cw * k, ch * k);
    }
    // Joker fallen von oben auf ihr Feld und federn nach
    const FALL = 430,
      FEDER = 260;
    function fallMalen(t) {
      for (const f of fall.l) {
        const s = t - f.ab;
        if (s < 0 || f.fertig) continue;
        const q = clamp(s / FALL),
          ziel = f.q * ch,
          y = -ch * 1.3 + (ziel + ch * 1.3) * q * q,
          k = clamp((s - FALL) / FEDER),
          platt = s < FALL ? 0 : Math.sin(k * Math.PI) * 0.24 * (1 - k * 0.5);
        c.save();
        c.beginPath();
        c.rect(X(f.r) - cw * 0.1, 0, cw * 1.2, cv.height);
        c.clip();
        if (q < 1) {
          c.globalAlpha = 0.5;
          c.drawImage(bilder.b[10], X(f.r), y - ch * 0.9, cw, ch * 1.6);
          c.globalAlpha = 1;
        }
        c.translate(X(f.r) + cw / 2, y + ch);
        c.scale(1 + platt, 1 - platt);
        c.drawImage(bilder.s[10], -cw / 2, -ch, cw, ch);
        c.restore();
      }
    }
    /* Ein Feld dreht sich um: erst schmal, dann steht dort die Goldkarte */
    function karteMalen(t) {
      const q = clamp((t - karte.ab) / 420),
        x = X(karte.r),
        y = karte.q * ch,
        breit = Math.abs(Math.cos(q * Math.PI)),
        vorn = q > 0.5;
      c.save();
      c.beginPath();
      c.rect(x, y, cw, ch);
      c.clip();
      c.fillStyle = '#2a1804';
      c.fillRect(x, y, cw, ch);
      c.translate(x + cw / 2, y + ch / 2);
      c.scale(Math.max(0.02, breit), 1);
      if (vorn) {
        const g = c.createRadialGradient(0, 0, 4, 0, 0, cw * 0.7);
        g.addColorStop(0, '#ffe9a0');
        g.addColorStop(1, '#8a5a10');
        c.fillStyle = g;
        c.fillRect(-cw / 2, -ch / 2, cw, ch);
        const h = ch * 0.94,
          b = h / 1.38;
        c.translate(-b / 2, -h / 2);
        if (!karte.weg) goldkarte(c, karte.karte, b, h);
      } else {
        c.drawImage(grund[0][0], 0, y, cw, ch, -cw / 2, -ch / 2, cw, ch);
        c.drawImage(bilder.s[feld[karte.r][karte.q]], -cw / 2, -ch / 2, cw, ch);
      }
      c.restore();
    }
    /* ---------- Bildfolge ---------- */
    function schritt(t) {
      if (pause) return true;
      const dt = Math.min(0.05, (t - zeit) / 1000);
      zeit = t;
      let an = false;
      reels.forEach((w, r) => {
        if (!w.an) return;
        an = true;
        const s = (t - w.ab) / 1000;
        if (s < 0) {
          w.v = 0;
          return;
        }
        if (w.stopp === null || t < w.stopp) {
          // anlaufen: kurz nach oben ausholen, dann los
          w.v = s < 0.09 ? -2.2 : Math.min(30, (s - 0.09) * 190);
          w.pos -= w.v * dt;
          return;
        }
        if (!w.aus) {
          w.aus = true;
          w.von = w.halt + 2.6; // die Walze kommt von oben auf ihren Platz
          w.v = 0;
        }
        const q = clamp((t - w.stopp) / 330);
        // ausrollen, ein kleines Stück zu weit, zurückfedern
        const k = q < 0.62 ? raus(q / 0.62) * 1.07 : 1.07 - 0.07 * raus((q - 0.62) / 0.38);
        w.pos = w.von - 2.6 * k;
        if (!w.da && q > 0.5) {
          w.da = true;
          blink[r] = t;
          w.fertig(r);
        }
        if (q >= 1) w.an = false;
      });
      if (hell && hell.liste.length) {
        an = true;
        const i = Math.floor((t - hell.ab) / hell.je) % hell.liste.length;
        if (hell.i !== i) {
          hell.i = i;
          hell.jetzt = hell.liste[i];
          hell.seit = t;
          if (hell.bei) hell.bei(hell.jetzt, i, Math.floor((t - hell.ab) / hell.je));
        }
      }
      if (karte || blink.some(b => t - b < 200)) an = true;
      if (huepf.length) {
        huepf = huepf.filter(h => t - h.ab < h.ms);
        an = true;
      }
      if (fall) {
        an = true;
        for (const f of fall.l) {
          const s = t - f.ab;
          if (!f.da && s >= FALL) {
            f.da = true;
            fall.da(f.r, f.q);
          }
          if (!f.fertig && s >= FALL + FEDER) {
            f.fertig = true;
            feld[f.r][f.q] = 10;
          }
        }
        if (fall.l.every(f => f.fertig)) {
          const ok = fall.ok;
          fall = null;
          ok();
        }
      }
      malen(t);
      return an;
    }
    function lauf() {
      if (laeuft || hand) return;
      laeuft = 1;
      zeit = performance.now();
      requestAnimationFrame(function f(t) {
        if (!cv.isConnected) return (laeuft = 0);
        if (schritt(Math.max(t, zeit))) requestAnimationFrame(f);
        else laeuft = 0;
      });
    }
    /* Eine Drehung zeigen. ziel: { halt, feld, klebt (vorher), maske (nachher) }, lang: je Walze zusätzliche Zeit in ms (Spannung), halten(r) beim Anhalten */
    function dreh(ziel, { lang = [0, 0, 0, 0, 0], halten = () => {} } = {}) {
      hell = null;
      karte = null;
      huepf = [];
      fall = null;
      klebt = ziel.klebt || null;
      if (ruhig) {
        feld = ziel.feld;
        klebt = ziel.maske || null;
        malen(performance.now());
        for (let r = 0; r < 5; r++) halten(r);
        return Promise.resolve();
      }
      const t = performance.now();
      return new Promise(ok => {
        let da = 0,
          extra = 0;
        reels = reels.map((alt, r) => {
          extra += lang[r];
          return {
            an: true,
            pos: alt.pos === undefined ? ziel.halt[r] + 7 : alt.pos,
            v: 0,
            halt: ziel.halt[r],
            ab: t + r * 35,
            stopp: t + 960 + r * 300 + extra, // die letzte Walze steht nach 2,5 Sekunden, so lange wie an echten Automaten mindestens
            lang: lang[r],
            aus: false,
            da: false,
            fertig(k) {
              if (spann === k) spann = -1;
              if (lang[k + 1]) {
                spann = k + 1;
                ton('spann', lang[k + 1]);
              }
              if (ziel.maske) {
                klebt = klebt ? klebt.slice() : [0, 0, 0, 0, 0];
                klebt[k] = ziel.maske[k];
              }
              halten(k);
              if (++da === 5)
                setTimeout(() => {
                  feld = ziel.feld;
                  ok();
                }, 175);
            }
          };
        });
        feld = ziel.feld;
        lauf();
      });
    }
    // Antippen: alles, was noch läuft, hält jetzt an
    function stopp() {
      const t = performance.now();
      let k = 0;
      for (const w of reels)
        if (w.an && !w.aus) {
          w.stopp = Math.min(w.stopp, Math.max(t, w.ab + 200) + k * 55);
          k++;
        }
      spann = -1;
    }
    function bereit(b) {
      bilder = b;
      gruende();
      if (!feld) feld = [0, 1, 2, 3, 4].map(r => [0, 1, 2].map(q => symbolAn(r, q)));
      malen(performance.now());
    }
    return {
      cw: cw / D,
      ch: ch / D,
      px: [cw, ch],
      bereit,
      dreh,
      stopp,
      zeig(f, maske) {
        feld = f;
        klebt = maske || null;
        hell = null;
        malen(performance.now());
      },
      // Gewinne nacheinander zeigen, bis zur nächsten Drehung
      gewinne(liste, bei, je = 1150) {
        if (!liste.length) {
          hell = null;
          return malen(performance.now());
        }
        // Erst alle zusammen, dann jeder Gewinn für sich
        if (liste.length > 1) {
          const da = new Set();
          liste = [{ alle: liste.length, orte: liste.flatMap(g => g.orte).filter(o => !da.has(o + '') && da.add(o + '')) }, ...liste];
        }
        hell = { liste, bei, je, ab: performance.now(), i: -1, jetzt: null, seit: 0 };
        lauf();
      },
      aus() {
        hell = null;
        karte = null;
        malen(performance.now());
      },
      karte(r, q, k) {
        karte = { r, q, karte: k, ab: performance.now() - (ruhig ? 1000 : 0) };
        lauf();
      },
      // Felder springen lassen, zum Beispiel Truhen: [[Walze, Reihe], …]
      huepfe(l, ms = 480) {
        if (ruhig) return;
        huepf = huepf.concat(l.map(([r, q]) => ({ r, q, ab: performance.now(), ms })));
        lauf();
      },
      // Jokerregen auf diese Felder. da(r, q) beim Aufschlag
      regen(l, da = () => {}) {
        feld = feld.map(f => f.slice());
        if (ruhig) {
          l.forEach(([r, q]) => (feld[r][q] = 10));
          malen(performance.now());
          return Promise.resolve();
        }
        const t = performance.now();
        return new Promise(ok => {
          fall = { l: l.map(([r, q], i) => ({ r, q, ab: t + i * 230 })), ok, da };
          lauf();
        });
      },
      pause(an) {
        pause = an;
      },
      karteWeg() {
        karte = null;
        lauf();
      },
      stimmung(nacht) {
        frei = nacht;
        malen(performance.now());
      },
      // Mitte einer Zelle in CSS-Pixeln des Canvas
      ort: (r, q) => [(X(r) + cw / 2) / D, (q + 0.5) * (ch / D)],
      get bilder() {
        return bilder;
      },
      get dreht() {
        return reels.some(w => w.an);
      }
    };
  }
  root.Slotbild = { laden, neu, goldkarte, pip, FIG, WERTE, GRUND, EW, EH, blatt };
})(window);
