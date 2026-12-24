/* Das bayerische Blatt: 32 Karten, selbst gezeichnet. Eichel, Gras, Herz, Schellen; unsere Figuren als Unter, Ober und König.
   Blatt.DEFS einmal in die Seite legen, dann Blatt.card(c) für eine offene Karte, Blatt.sym(farbe) für ein Farbzeichen. */
(function (root) {
  'use strict';
  const W = root.Watten,
    TINT = ['#8a5a20', '#2f7d32', '#c1121f', '#b9820c'],
    DARK = ['#4a2c0c', '#154d1c', '#6d0710', '#5e3d04'],
    PALE = ['#f3e3c4', '#deefd6', '#fbdcd8', '#fbeabf'];
  /* Farbzeichen, je 40 x 40 */
  const SYM = [
    '<path d="M20.500 1.500q2.300 2 1.300 6" stroke="#4a2c0c" stroke-width="2.600" fill="none" stroke-linecap="round"/><path d="M8.500 17.500c0 11 5.500 17.500 11.500 21 6-3.500 11.500-10 11.500-21z" fill="url(#wEi)" stroke="#4a2c0c" stroke-width="1.500"/><path d="M13 21c.5 6 2.500 10 5 13" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M6 17.500C5.500 10 12 6.500 20 6.500s14.500 3.500 14 11c-4 3-9 3.800-14 3.800S10 20.500 6 17.500z" fill="url(#wKa)" stroke="#173a15" stroke-width="1.500"/><path d="M9 12.500l8 8M13.500 8.800l11.500 12M20 7l9 11.500M27 8l5 7M31 12.500l-8 8M26.500 8.800L15 20.500M20 7l-9 11.500M13 8l-5 7" stroke="#cfe8a8" stroke-opacity=".45" stroke-width=".9"/>',
    '<path d="M19.500 27c.8 5-.5 8.500-4 11.500h5.500c2.800-3.200 3-7.500 1.500-11.500z" fill="#2c6b22" stroke="#123d13" stroke-width="1.200" stroke-linejoin="round"/><path d="M20 1.500C14.500 8.500 4.500 13 4.500 22.500c0 6 4.800 9.300 9.300 8.300 2.700-.6 4.800-2 6.200-4 1.400 2 3.500 3.400 6.200 4 4.500 1 9.300-2.300 9.300-8.300C35.500 13 25.500 8.500 20 1.500z" fill="url(#wGr)" stroke="#123d13" stroke-width="1.500" stroke-linejoin="round"/><path d="M20 7v20M20 14l-6-3M20 14l6-3M20 20l-9-4M20 20l9-4M20 25l-8-2M20 25l8-2" stroke="#e5f7cf" stroke-opacity=".6" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
    '<path d="M20 37C12 29.500 3 22.500 3 13.200 3 7.500 7.300 4 11.800 4c3.400 0 6.400 1.900 8.200 5.100C21.800 5.900 24.800 4 28.200 4 32.700 4 37 7.500 37 13.200 37 22.500 28 29.500 20 37z" fill="url(#wHe)" stroke="#6d0710" stroke-width="1.500"/><path d="M8 14c0-3.500 2-5.600 4.600-5.800" stroke="#fff" stroke-opacity=".75" stroke-width="2.600" fill="none" stroke-linecap="round"/>',
    '<path d="M16.500 6.500a3.500 3.500 0 1 1 7 0" fill="none" stroke="#7a4d08" stroke-width="2.600"/><circle cx="20" cy="22" r="15.500" fill="url(#wSc)" stroke="#5e3d04" stroke-width="1.500"/><path d="M4.700 20.200h30.600v4.600H4.900z" fill="#b3202b" stroke="#5e3d04" stroke-width="1"/><path d="M5 22.500h30" stroke="#ffd98a" stroke-width="1" stroke-dasharray="2 2"/><path d="M20 28.500v6M15.500 31.200h9" stroke="#3d2602" stroke-width="2.200" stroke-linecap="round"/><path d="M9.500 16.500c1.500-4 4.500-6 8-6.500" stroke="#fff" stroke-opacity=".8" stroke-width="2.400" fill="none" stroke-linecap="round"/>'
  ];
  const lin = (id, ...s) =>
    `<linearGradient id="${id}" x1=".2" y1="0" x2=".8" y2="1">${s.map((c, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${lin('wEi', '#ffd98a', '#d08a35', '#8a4a14')}${lin('wKa', '#6fae48', '#2f6a2a')}${lin('wGr', '#8ed45f', '#3f9a37', '#1f6a27')}${lin('wHe', '#ff6a63', '#d81f2c', '#96101c')}${lin('wSc', '#fff0a8', '#f2bc35', '#a86a0a')}${lin('wPa', '#fffdf6', '#f3ead4')}${lin('wGo', '#fff3b8', '#e0a52a', '#9a6210')}${SYM.map((s, i) => `<symbol id="w${i}" viewBox="0 0 40 40">${s}</symbol>`).join('')}</defs></svg>`;
  const use = (s, x, y, z, turn) =>
    `<use href="#w${s}" x="${x - z / 2}" y="${y - z / 2}" width="${z}" height="${z}"${turn ? ` transform="rotate(180 ${x} ${y})"` : ''}/>`;
  const sym = (s, cls = '') => `<svg class="wsym ${cls}" viewBox="0 0 40 40" aria-hidden="true"><use href="#w${s}"/></svg>`;
  // Zahlenkarten: Lage der Zeichen
  const PIPS = {
    0: [
      [50, 32],
      [80, 32],
      [50, 72],
      [80, 72],
      [50, 112],
      [80, 112],
      [65, 52]
    ],
    1: [
      [50, 32],
      [80, 32],
      [50, 72],
      [80, 72],
      [50, 112],
      [80, 112],
      [65, 52],
      [65, 92]
    ],
    2: [
      [50, 24],
      [80, 24],
      [50, 54],
      [80, 54],
      [50, 84],
      [80, 84],
      [50, 114],
      [80, 114],
      [65, 69]
    ],
    3: [
      [50, 24],
      [80, 24],
      [50, 54],
      [80, 54],
      [50, 84],
      [80, 84],
      [50, 114],
      [80, 114],
      [65, 39],
      [65, 99]
    ]
  };
  const RANKE = s =>
    `<g opacity=".5"><path d="M21 126C10 112 32 102 20 88 14 80 18 72 22 68" stroke="${TINT[s]}" stroke-width="2" fill="none" stroke-linecap="round"/>${[
      [13, 116, 50],
      [28, 107, -50],
      [27, 92, 55],
      [12, 83, -40],
      [27, 73, 40]
    ]
      .map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="6.500" fill="${TINT[s]}" transform="rotate(${a} ${x} ${y})"/>`)
      .join('')}</g>`; // Ranke unter der Ecke
  /* Bildkarten: wer ist wer? Hut und Krone kommen dazu, wenn die Figur keinen eigenen Kopfschmuck hat */
  const WHO = { 4: ['rolf', 'toni', 'emma', 'leo'], 5: ['bruno', 'nina', 'lisa', 'fatima'], 6: ['ines', 'hans', 'magnus', 'aurelio'] };
  const crown =
    '<path d="M15 17.500L12.500 4.500l9 6.500L32 1.500l10.500 9.500 9-6.500L49 17.500q-17-4.500-34 0z" fill="url(#wGo)" stroke="#5e3d04" stroke-width="1.100" stroke-linejoin="round"/><circle cx="32" cy="11" r="2.100" fill="#d81f2c"/><circle cx="21.500" cy="13" r="1.500" fill="#2f7fd0"/><circle cx="42.500" cy="13" r="1.500" fill="#3f9a37"/>';
  const hut = (a, b) =>
    `<path d="M46 13c5-3 8-8 8-13-5 2-9 6-10 11z" fill="#fff6e0" stroke="#6b5636" stroke-width=".8"/><path d="M46.500 11.500q3-4 6-8.500" stroke="#b59a68" stroke-width=".8"/><path d="M18 18C17 6 23 1.500 28 4.500c2.500-2 6-2 8 0C41.500 2 47 7 46 18z" fill="${a}" stroke="${b}" stroke-width="1"/><path d="M17.800 13.500q14 4 28.400 0v4.700q-14 4-28.400 0z" fill="${b}"/><path d="M8.500 18.500q23.500-6.500 47 0-3 5.500-23.500 5.500T8.500 18.500z" fill="${a}" stroke="${b}" stroke-width="1"/>`;
  const krug =
    '<g transform="translate(75 119)"><path d="M12-9q8 0 8 8t-8 8" fill="none" stroke="#cfdbe2" stroke-width="4"/><rect x="-10" y="-15" width="23" height="29" rx="3" fill="#f0a92a" stroke="#8a5a10" stroke-width="1.200"/><path d="M-5-9v18M1.500-9v18M8-9v18" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><g fill="#fffdf4" stroke="#d9cfb6" stroke-width=".7"><circle cx="-7" cy="-16" r="5"/><circle cx="1" cy="-18" r="6"/><circle cx="9" cy="-16" r="5"/></g></g>';
  let faceOf = {};
  const face = id =>
    faceOf[id]
    || (faceOf[id] = root.Faces.face(id)
      .replace('<svg ', '<svg x="17" y="34" width="66" height="66" ')
      .replace(/<rect width="64" height="64"[^>]*>(<\/rect>)?/g, ''));
  function court(s, r) {
    const id = WHO[r][s],
      k = r === 6,
      o = r === 5,
      own = k ? ['magnus'].includes(id) : false,
      top =
        own || (id === 'toni' && r === 4)
          ? ''
          : k
            ? crown
            : o
              ? hut(['#6b4a1c', '#2f6a3a', '#8a1f2a', '#3a4a7a'][s], ['#3a2509', '#123d1c', '#4d0a12', '#1b2547'][s])
              : '';
    // Hintergrund, Wappen, Figur, Kragen und Schleife mit dem Namen
    return (
      `<path d="M12 104V48Q12 27 50 27t38 21v56z" fill="${PALE[s]}" stroke="${TINT[s]}" stroke-width="1.400"/><g opacity=".16">${use(s, 26, 60, 22)}${use(s, 74, 60, 22)}</g>${face(id)}${top ? `<svg x="17" y="34" width="66" height="66" viewBox="0 0 64 64" overflow="visible">${top}</svg>` : ''}`
      + `<path d="M12 99q38-13 76 0v31q-38 9-76 0z" fill="${TINT[s]}" stroke="${DARK[s]}" stroke-width="1.200"/><path d="M50 95l-13 8 13 27 13-27z" fill="#fffdf4" stroke="${DARK[s]}" stroke-width="1"/>${k ? `<path d="M12 99q38-13 76 0v7q-38-13-76 0z" fill="#fffdf4" stroke="${DARK[s]}" stroke-width=".8"/>${[20, 30, 40, 60, 70, 80].map(x => `<path d="M${x} ${101 - (1 - ((x - 50) / 38) ** 2) * 5}l1.200 3.500" stroke="#2a1c10" stroke-width="1.600"/>`).join('')}` : `<path d="M22 97l6 33M78 97l-6 33" stroke="${DARK[s]}" stroke-width="3.400"/>`}${r === 4 ? krug : ''}`
      + (k ? use(s, 80, 20, 25) + use(s, 50, 114, 17) : o ? use(s, 80, 20, 25) + use(s, 50, 114, 13) : use(s, 50, 114, 17))
    );
  }
  const NAMEN = ['', '', '', '', 'UNTER', 'OBER', 'KÖNIG', 'ASS'];
  const memo = {};
  function svg(c) {
    if (memo[c]) return memo[c];
    const s = W.suit(c),
      r = W.rank(c),
      t = W.SHORT[r],
      K = W.KNAME[c];
    let h = `<rect x=".8" y=".8" width="98.400" height="158.400" rx="9" fill="url(#wPa)" stroke="#b9a77f" stroke-width="1"/><rect x="5" y="5" width="90" height="150" rx="6" fill="none" stroke="${TINT[s]}" stroke-opacity=".55" stroke-width="1.200"/>`;
    if (r < 4) h += RANKE(s) + PIPS[r].map(([x, y]) => use(s, x, y, r > 1 ? 22 : 25)).join('');
    else if (r === 7)
      h += `<path d="M20 118C2 92 14 58 34 44M80 118c18-26 6-60-14-74" stroke="#5c8a3a" stroke-width="3" fill="none" stroke-linecap="round"/>${[
        [14, 104, 20],
        [10, 86, 0],
        [13, 68, -18],
        [24, 52, -42],
        [86, 104, -20],
        [90, 86, 0],
        [87, 68, 18],
        [76, 52, 42]
      ]
        .map(
          ([x, y, a]) =>
            `<ellipse cx="${x}" cy="${y}" rx="4.200" ry="9.500" fill="#6fae48" stroke="#2c5a22" stroke-width=".9" transform="rotate(${a} ${x} ${y})"/>`
        )
        .join('')}${use(s, 50, 82, 58)}`;
    else h += court(s, r);
    if (r > 3 || K) {
      const n = K || NAMEN[r];
      h += `<path d="M10 136h80l-5 7.500 5 7.500H10l5-7.500z" fill="${K ? 'url(#wGo)' : '#fffdf4'}" stroke="${K ? '#7a4d08' : TINT[s]}" stroke-width="1.100"/><text x="50" y="148.600" text-anchor="middle" font-size="${K ? 15 : 13}" font-weight="700" fill="${K ? '#3d2602' : DARK[s]}" letter-spacing="1.200">${K ? K.toUpperCase() : n}</text>`;
    }
    // Ecke: groß und gut lesbar
    h += `<path d="M5.500 11q0-5.500 5.500-5.500h${r === 3 ? 30 : 24}q4 0 4 4v42q0 6-6 6H9.500q-4 0-4-4z" fill="#fffdf6" stroke="${TINT[s]}" stroke-opacity=".5" stroke-width="1"/><text x="${r === 3 ? 22 : 19}" y="34" text-anchor="middle" font-size="${r === 3 ? 31 : 36}" font-weight="700" fill="${s === 2 ? '#c1121f' : DARK[s]}" letter-spacing="-1">${t}</text>${use(s, r === 3 ? 22 : 19, 46, 19)}`;
    return (memo[c] = `<svg viewBox="0 0 100 160" aria-hidden="true">${h}</svg>`);
  }
  const card = (c, cls = '', x = '') =>
    `<div class="blk ${cls}" data-c="${c}" role="img" aria-label="${W.name(c)}${W.KNAME[c] ? ', ' + W.KNAME[c] : ''}" ${x}>${svg(c)}</div>`;
  root.Blatt = { DEFS, SYM, DARK, sym, card, svg, WHO };
})(globalThis);
