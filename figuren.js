/* Besondere Figuren: Alien, Roboter, Vampir, Medusa … Alles eigene Zeichnungen im Feld 64 mal 64.
   F  Grundwerte wie in faces.js: [Haarform, Haarfarbe, Haut, Kleidung, Hintergrund, Extras]
   bg Hintergrund | cape hinter dem Rumpf | cloth auf dem Rumpf | back hinter dem Kopf | head Kopfform | ears Ohren ('' = keine) | skin auf der Haut
   beard Bart unter dem Mund | fang über dem Mund | front Haare | hat Kopfschmuck (weicht einem Festtagshut) | top ganz oben
   eye {k Größe, white, l linke Iris, r rechte Iris, pupil, slit Schlitzpupille, line Lidstrich, lid Lidfarbe} | brow, lip, cheek Farben | nose: 0 = ohne Nase */
(function (root) {
  'use strict';
  const P = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`,
    L = (d, c, w, o = '') => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,
    O = (x, y, r, c, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${o}/>`;
  const G = (cls, d, inner, o = '') => `<g class="${cls}" style="--d:-${d}s;${o}">${inner}</g>`,
    many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const STARS =
    '<g fill="#fff"><circle cx="9" cy="20" r=".8"/><circle cx="14" cy="9" r=".6"/><circle cx="52" cy="8" r=".9"/><circle cx="57" cy="24" r=".7"/><circle cx="5" cy="36" r=".6"/><circle cx="59" cy="40" r=".8"/><circle cx="46" cy="4" r=".5"/><circle cx="23" cy="4" r=".5"/></g>';
  const BUT = (l, c, r = 1) => l.map(([x, y]) => O(x, y, r, c, 'stroke="#0005" stroke-width=".4"')).join('');
  // Eine Schlange: Ansatz, Bogen, Kopf
  const snake = (x, y, cx, cy, u, v, c, i) => {
    const a = (Math.atan2(v - cy, u - cx) * 180) / Math.PI;
    return G(
      'snk',
      i * 0.37,
      `${L(`M${x} ${y}Q${cx} ${cy} ${u} ${v}`, '#1f4a2a', 5.4)}${L(`M${x} ${y}Q${cx} ${cy} ${u} ${v}`, c, 4)}${L(`M${x} ${y}Q${cx} ${cy} ${u} ${v}`, '#fff3', 1.1, 'stroke-dasharray=".6 2.400"')}<g transform="translate(${u} ${v}) rotate(${a.toFixed(0)})">${L('M4.500 0h2.600M7.100 0l1.400-1M7.100 0l1.400 1', '#e2304a', 0.7)}<ellipse cx="1.600" cy="0" rx="4" ry="2.900" fill="${c}" stroke="#1f4a2a" stroke-width=".8"/><circle cx="2.600" cy="-1.300" r=".8" fill="#ffe14d"/><circle cx="2.600" cy="1.300" r=".8" fill="#ffe14d"/><circle cx="2.800" cy="-1.300" r=".35" fill="#111"/><circle cx="2.800" cy="1.300" r=".35" fill="#111"/></g>`,
      `transform-origin:${x}px ${y}px`
    );
  };
  const LEAF = (x, y, a) =>
    `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0q3.400-3.600 7.400 0-4 3.600-7.400 0z" fill="#f5c84a" stroke="#a87414" stroke-width=".5"/><path d="M.8 0h5" stroke="#a87414" stroke-width=".5"/></g>`;
  const BOLT = (x, y, s, i) =>
    G(
      'zap',
      i * 0.7,
      `<path transform="translate(${x} ${y}) scale(${s})" d="M2-6L-3 1h2.600L-2 6 4-1.500H1.200L4-6z" fill="#fff27a" stroke="#5fc4ff" stroke-width=".9" stroke-linejoin="round"/>`
    );
  const STAR5 = (x, y, r, f, s) =>
    `<path d="${many(10, i => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        q = i % 2 ? r * 0.46 : r;
      return `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
    })}z" fill="${f}" stroke="${s}" stroke-width="1" stroke-linejoin="round"/>`;
  const S = {
    /* Zorp: violettes Alien mit drittem Auge und leuchtenden Fühlern */
    emma: {
      F: ['none', '#6f52d9', '#a98cff', '#cfd6e6', '#1d1a4a', 'smile'],
      head: 'M32 11.500c11.500 0 18.500 7.300 18.500 16.500C50.500 38.500 40 49 32 49S13.500 38.500 13.500 28c0-9.200 7-16.500 18.500-16.500z',
      ears: '',
      bg: STARS + P('M46 13a7 7 0 1 0 6 11 8.500 8.500 0 0 1-6-11z', '#ffd86b'),
      back:
        G('ant', 0.2, L('M23 15C21 9 17 7 13.500 4.500', '#7a5be0', 2.2) + O(12.8, 4.2, 3.2, '#ffe14d', 'class="led"') + O(11.9, 3.3, 1, '#fff'))
        + G('ant b', 0.9, L('M41 15C43 9 47 7 50.500 4.500', '#7a5be0', 2.2) + O(51.2, 4.2, 3.2, '#5dffb0', 'class="led"') + O(50.3, 3.3, 1, '#fff')),
      skin: `<g fill="#7a5be0" opacity=".75">${O(18.5, 25, 1.7, '#7a5be0')}${O(20.8, 20.5, 1.2, '#7a5be0')}${O(45.5, 25, 1.7, '#7a5be0')}${O(43.2, 20.5, 1.2, '#7a5be0')}${O(24, 43, 1.1, '#7a5be0')}${O(40.5, 42.5, 1.3, '#7a5be0')}</g><ellipse cx="32" cy="21" rx="4" ry="3.300" fill="#fffdf8" stroke="#6f52d9" stroke-width="1"/><g class="lv-iris">${O(32, 21.1, 2, '#ff5fa8')}${O(32, 21.1, 1, '#130c08')}${O(31.2, 20.3, 0.6, '#fff')}</g>`,
      cloth:
        L('M20 51.500q12 8.500 24 0', '#8f9bb5', 4)
        + L('M20 50.800q12 8 24 0', '#fff', 1)
        + O(32, 60, 3.6, '#1d1a4a')
        + O(32, 60, 2.3, '#5dffb0', 'class="led"')
        + L('M14 57l5 6M50 57l-5 6', '#8f9bb5', 1.4),
      eye: { k: 1.28, l: '#22c79a', line: '#2a1a6b' },
      brow: '#5a3fc4',
      lip: '#5a2f9c',
      cheek: '#ff6fd04d'
    },
    /* BEN-7: Roboter mit Bildschirm statt Augen */
    ben: {
      F: ['none', '#8e9ba5', '#c6d1d9', '#7d8b96', '#ff8f3d', ''],
      head: 'M18 21q0-6 6-6h16q6 0 6 6v18q0 9-9 9H27q-9 0-9-9z',
      nose: 0,
      cheek: '',
      bg: `<g stroke="#fff" stroke-opacity=".22" stroke-width="1.200" fill="none"><path d="M0 14h12v10h8M64 18H52v14h-6M0 44h9v-8M64 48h-9v-9"/></g><g fill="#fff" fill-opacity=".3"><circle cx="20" cy="24" r="1.600"/><circle cx="46" cy="32" r="1.600"/><circle cx="9" cy="36" r="1.600"/><circle cx="55" cy="39" r="1.600"/></g>`,
      back: L('M32 15V7', '#6c7983', 2) + O(32, 5.5, 3, '#ff4a4a', 'class="led"') + O(31.2, 4.6, 0.9, '#fff'),
      ears: '<g fill="#8e9ba5" stroke="#5b6771" stroke-width=".8"><rect x="12.500" y="26.500" width="6" height="11" rx="2"/><rect x="45.500" y="26.500" width="6" height="11" rx="2"/></g><path d="M14 30h3M14 33.500h3M47 30h3M47 33.500h3" stroke="#5b6771" stroke-width=".9"/>',
      skin:
        P('M18.500 22.500h27', 'none', 'stroke="#7d8b96" stroke-width=".9"')
        + '<rect x="19.800" y="25.500" width="24.400" height="12.800" rx="5.500" fill="#0c1a24" stroke="#5b6771" stroke-width="1"/><path d="M23 27.500q4-1.200 8-1" stroke="#fff" stroke-opacity=".35" stroke-width="1.100" fill="none" stroke-linecap="round"/><rect x="24" y="39.600" width="16" height="7.400" rx="2.600" fill="#0c1a24"/>'
        + BUT(
          [
            [20.5, 18.5],
            [43.5, 18.5],
            [20.5, 43],
            [43.5, 43]
          ],
          '#8e9ba5',
          1.1
        )
        + '<text x="32" y="22" font-size="6.500" font-weight="800" text-anchor="middle" font-family="sans-serif" fill="#ff8f3d" stroke="#5b2a06" stroke-width=".25">7</text>',
      cloth:
        '<rect x="21" y="54" width="22" height="12" rx="2.500" fill="#5b6771"/>'
        + O(26, 59, 1.9, '#ff4a4a', 'class="led"')
        + O(32, 59, 1.9, '#ffd23f')
        + O(38, 59, 1.9, '#3fe08a', 'class="led b"')
        + L('M13 58l4 1.500M51 58l-4 1.500', '#5b6771', 1.6),
      eye: { white: '#0c1a24', l: '#31e7ff', pupil: '#eaffff', line: '#31e7ff', lid: '#0c1a24' },
      brow: '#31e7ff',
      lip: '#31e7ff'
    },
    /* Jekyll & Hyde: links der feine Doktor, rechts das Ungeheuer */
    paul: {
      F: ['none', '#4a2f1d', '#efc6a4', '#23262e', '#4b4f8c', 'smirk'],
      bg:
        P('M32 0h32v64H32z', '#1f4a2c')
        + '<g fill="#9dff7a" opacity=".5"><circle cx="54" cy="12" r="2.400"/><circle cx="59" cy="22" r="1.500"/><circle cx="51" cy="23" r="1.200"/></g><path d="M8 8h12v3H8zM8 14h9v2H8z" fill="#fff" opacity=".25"/>',
      ears: '<ellipse cx="17" cy="33.500" rx="2.500" ry="3.700" fill="#efc6a4"/><path d="M46 29.500l7-4.500-3.500 12.500q-3 1-3.500-1z" fill="#93b070" stroke="#55713a" stroke-width=".6"/>',
      skin:
        P('M32 15.500c8 0 14.500 7.400 14.500 16.500S40 48.500 32 48.500l1.200-3.500-2-3 1.800-4-1.500-4 1.300-4-1.600-4 1.300-4z', '#93b070')
        + L('M42 37.500l3.500 1.500M43.500 35.500l-1 5', '#55713a', 0.9)
        + L('M36 21l5 1.500M38 19.500l1 4', '#55713a', 0.8),
      front:
        P('M32 14.500C20 13.500 15 21 16.500 31c2-6.500 7-10 15.500-10z', '#4a2f1d')
        + L('M21 21q4-4 10-4.500', '#fff3', 1.2)
        + P('M32 21c7 0 12 4 14 10l4-3-1-5 5-2-5-3 3-6-7 2 0-8-6 5-3-6-4 7z', '#27351f')
        + L('M37 15l2-4M42 18l5-3M45 23l5-1', '#5d7a45', 1),
      fang: P('M34.500 44.800l1.100-3.800 1.200 3.500z', '#fff', 'stroke="#0003" stroke-width=".3"'),
      top: '<circle cx="26" cy="32" r="5.400" fill="#ffffff1f" stroke="#c9a227" stroke-width="1.300"/><path d="M21 34.500q-3 7-1.500 15" stroke="#c9a227" stroke-width=".7" fill="none"/>',
      cloth:
        P('M32 49c12 0 24 3 24 17H32z', '#5b2a6b')
        + P('M44 52l2 5 3-3 1 6 4-3 2 9H42z', '#46204f')
        + P('M27 49.500l5 15V50z', '#fff')
        + P('M32 50v14l6-14z', '#cfc6b4')
        + P('M32 53l-6-3v6zM32 53l6-3v6z', '#c8202f'),
      eye: { l: '#6b4226', r: '#e0202a', white2: '#ffe79a' },
      brow: '#2a1a10',
      lip: '#7b2f2a'
    },
    /* Münchhausen: Lügenbaron mit Dreispitz und Zwirbelbart */
    heidi: {
      F: ['slick', '#eef0f3', '#f2c4a0', '#b5202c', '#6fb0d8', 'smirk'],
      bg:
        '<g fill="#fff" opacity=".85"><ellipse cx="9" cy="17" rx="8" ry="3.500"/><ellipse cx="14" cy="14.500" rx="5" ry="3.500"/><ellipse cx="57" cy="27" rx="7" ry="3"/></g>'
        + O(55, 11, 4.2, '#23262c')
        + O(53.7, 9.7, 1.2, '#fff8')
        + L('M50 14l-8 4M50.500 16l-5 4', '#fff', 1),
      back: P('M44 36c6 2 9 9 6 18-4-2-7-8-8-14z', '#e2e6ea') + P('M45 37l6-2-1 6zM45 38l-1 6 5-2z', '#1c2742'),
      front: many(
        3,
        i =>
          O(16 + i * 0.3, 30.5 + i * 4.3, 2.9, '#f7f8fa', 'stroke="#c3cad2" stroke-width=".7"')
          + O(48 - i * 0.3, 30.5 + i * 4.3, 2.9, '#f7f8fa', 'stroke="#c3cad2" stroke-width=".7"')
      ),
      hat:
        P('M8 21C14 9 24 7 32 4c8 3 18 5 24 17-9-3.500-16-4-24-4S17 17.500 8 21z', '#22335c')
        + L('M8.500 20.700C17 17.300 24 16.800 32 16.800s15 .5 23.500 3.900', '#f2c14e', 1.9)
        + L('M10 18.500C15 10 24 8 32 5.200c8 2.800 17 4.800 22 13.300', '#f2c14e', 1)
        + P('M39 13C43 3 52-1 58 2c-1 7-9 11-18 12z', '#ffffff', 'stroke="#c3cad2" stroke-width=".6"')
        + L('M40 13q8-3 15-9', '#c3cad2', 0.7)
        + O(39.5, 13.5, 2, '#c8202f', 'stroke="#f2c14e" stroke-width=".7"'),
      stache: P(
        'M32 37.300c-3-1.700-7-.8-9.200 1.200-2 1.700-5.300 1-6-2.500-2 5 2.500 8 7 6.700 3.800-1 6.200-2.700 8.200-3.300 2 .6 4.400 2.300 8.200 3.300 4.500 1.300 9-1.700 7-6.700-.7 3.500-4 4.200-6 2.500-2.200-2-6.200-2.900-9.200-1.200z',
        '#fdfdfd',
        'stroke="#aeb7c0" stroke-width=".7"'
      ),
      cloth:
        P('M26 49l6 15 6-15q-6 3-12 0z', '#fff')
        + L('M28.500 53q3.500 2 7 0M29.500 57q2.500 1.500 5 0', '#c3cad2', 0.9)
        + P('M24.500 49.500L31 66H20zM39.500 49.500L33 66h11z', '#fbf5e4')
        + BUT(
          [
            [23.5, 56],
            [24, 61],
            [40.5, 56],
            [40, 61]
          ],
          '#f2c14e',
          1.3
        )
        + '<g fill="#f2c14e" stroke="#a87414" stroke-width=".5"><path d="M9 57q4-5 10-5l-2 5q-4 0-8 3zM55 57q-4-5-10-5l2 5q4 0 8 3z"/></g>',
      eye: { l: '#3f6fa8' },
      brow: '#8f9aa3',
      cheek: '#ff5a5a40'
    },
    /* Roxy: gefallener Fernsehstar */
    susi: {
      F: ['wavy', '#ff4f9e', '#eab58f', '#2a1033', '#ffc23d', 'lips earring fem'],
      bg: '<g fill="#fff" opacity=".9"><path d="M10 12l1.300 3.200 3.200 1.300-3.200 1.300L10 21l-1.300-3.200-3.200-1.300 3.200-1.300zM54 9l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1zM57 30l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></g>',
      skin:
        `<g opacity=".55">${P('M21.500 30.500q4-4.500 9 .5-4.500-1.500-9-.5zM42.500 30.500q-4-4.500-9 .5 4.500-1.500 9-.5z', '#8a3df0')}</g>`
        + O(39.8, 39.7, 0.75, '#4a1f16'),
      front: L('M19 27q5-8 14-9M22 25q4-5 10-6', '#ffb0d6', 1.3) + L('M46 30q3 8 1 16M17.500 32q-2 7-.5 14', '#d02f7e', 1.6),
      hat:
        STAR5(24.5, 17.5, 6.8, '#1c1030', '#ffd23f')
        + STAR5(39.5, 17.5, 6.8, '#1c1030', '#ffd23f')
        + L('M30.800 17h2.400', '#ffd23f', 1.4)
        + L('M21.500 16.500l3-1.500M36.500 16.500l3-1.500', '#fff', 1),
      cloth:
        `<g fill="#fff" stroke="#e3d3e6" stroke-width=".6">${[
          [11, 60, 4.5],
          [15, 55, 4.5],
          [20, 51.5, 4],
          [25, 52.5, 3.5],
          [39, 52.5, 3.5],
          [44, 51.5, 4],
          [49, 55, 4.5],
          [53, 60, 4.5]
        ]
          .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
          .join('')}</g>`
        + P('M27 50q5 6 10 0l-1 15h-8z', '#eab58f')
        + L('M27 52q5 7 10 0', '#ffd23f', 1.5)
        + STAR5(32, 58.5, 2.6, '#ffd23f', '#a87414'),
      top: O(17.3, 43, 3, 'none', 'stroke="#ffd23f" stroke-width="1.200"') + O(46.7, 43, 3, 'none', 'stroke="#ffd23f" stroke-width="1.200"'),
      eye: { l: '#2f9ad8' },
      brow: '#a3246a'
    },
    /* Frank Stein: zusammengenähtes Monster mit Glühbirne */
    karl: {
      F: ['none', '#23262b', '#9fb8c6', '#6d4a2c', '#33394a', 'brow'],
      fs: 'kantig',
      head: 'M16.500 24c0-6 5-9 15.500-9s15.500 3 15.500 9v12c0 9-6.500 13-15.500 13s-15.500-4-15.500-13z',
      bg: L('M52 0l-7 12h6l-8 14', '#b8e6ff', 1.6, 'class="zap"') + L('M4 6l5 8H5l6 9', '#b8e6ff', 1.2, 'class="zap"'),
      ears: '<ellipse cx="15.800" cy="33" rx="2.800" ry="4" fill="#9fb8c6" stroke="#5f7a8a" stroke-width=".6"/><ellipse cx="48.200" cy="33" rx="2.800" ry="4" fill="#cbb18c" stroke="#8a7350" stroke-width=".6"/>',
      skin:
        P('M47.500 28v8c0 6.500-3.500 10.400-8.800 12L35.500 37l6-8z', '#cbb18c')
        + L('M47.300 28l-6 1-6 8 3.200 11', '#4a3626', 0.9, 'stroke-dasharray="1.600 1.400"')
        + L('M17 25.500l12-2.500', '#3f5563', 1)
        + L('M19 23.500l.7 3.500M22 23l.7 3.500M25 22.500l.7 3.500M28 21.800l.7 3.500', '#3f5563', 0.9),
      front:
        P('M16.500 27C15 11 49 11 47.500 27l-3.500-4-3 4.500-3.500-4.500-3 4-3-4-3.500 4.500-3.500-4.500-3 4z', '#23262b')
        + L('M20 18q5-3 10-3', '#fff2', 1.6),
      hat: '<rect x="28.500" y="8.500" width="7" height="5" rx="1" fill="#8e9ba5" stroke="#4f5b64" stroke-width=".7"/><path d="M28.500 11h7" stroke="#4f5b64" stroke-width=".7"/><g class="bulb"><circle cx="32" cy="4" r="9" fill="#ffe27a" opacity=".28"/><path d="M32-2c3.700 0 6 2.600 6 5.500 0 2.400-2 3.500-2.500 5.200h-7C28 7 26 5.900 26 3.500 26 .6 28.300-2 32-2z" fill="#ffe98f" stroke="#b98a1c" stroke-width=".7"/><path d="M30 8l.5-4 1.500 1.500L33.500 4l.5 4" stroke="#d97a12" stroke-width=".9" fill="none"/></g>',
      cloth:
        P('M25 49l7 14 7-14q-7 3-14 0z', '#d8d0bd')
        + P('M12 56h9v8h-9z', '#8a6a45')
        + L('M12 56h9v8', '#2f1e10', 0.9, 'stroke-dasharray="1.500 1.300"')
        + L('M24.500 49.500L31 65M39.500 49.500L33 65', '#4a301a', 1.6)
        + BUT([[36, 63]], '#e8e0cc', 1.2),
      eye: { l: '#6b4226', r: '#2f8fd0', lid2: '#cbb18c' },
      brow: '#1c2025',
      lip: '#3a2a3a',
      cheek: ''
    },
    /* Rico Rendite: Skandal-Chef mit Headset und fallendem Kurs */
    jonas: {
      F: ['quiff', '#e9bd4a', '#e09a5e', '#5a2fd0', '#16324f', 'smile brow'],
      bg:
        L('M2 44l9-7 7 4 9-16 8 6 8-24', '#3fe08a', 1.6)
        + L('M43 7l5 26 6 8 8 20', '#ff4a5e', 2.2)
        + '<path d="M59 55l3.500 6.500L64 55z" fill="#ff4a5e"/>',
      skin: `<g opacity=".5">${P('M19 27q7-4 12 0M33 27q5-4 12 0', '#fff4')}</g>`,
      brow: '#a87420',
      cloth:
        P('M24.500 49l7.500 16 7.500-16q-7.500 4-15 0z', '#fff')
        + P('M23.500 49L31 66H17zM40.500 49L33 66h14z', '#7a4ff0')
        + L('M26.500 50q5.500 9 11 0', '#f2c14e', 1.3)
        + '<path d="M17.500 57.500h5v5h-5z" fill="#f2c14e" stroke="#a87414" stroke-width=".5" transform="rotate(8 20 60)"/><text x="20" y="62" font-size="4.500" font-weight="800" text-anchor="middle" font-family="sans-serif" fill="#5a3a05">$</text>',
      top:
        L('M47.500 32q1.500 9-9 12', '#15171c', 1.3)
        + '<rect x="45.500" y="28.500" width="4.500" height="8" rx="2" fill="#15171c"/><ellipse cx="38" cy="44.200" rx="2.200" ry="1.500" fill="#15171c"/>'
        + L('M44 40l1.500-1.500 1.500 1.500-1.500 1.500z', '#fff', 0.1),
      eye: { l: '#3f8fd8' }
    },
    /* Käpt'n Rubina: Piratin mit Papagei */
    clara: {
      F: ['long', '#b32a1e', '#dc9f74', '#1f3a5c', '#3fb0c0', 'lips earring fem'],
      bg: P('M0 46q8-5 16 0t16 0 16 0 16 0v18H0z', '#1f7a94') + L('M0 46q8-5 16 0t16 0 16 0 16 0', '#fff8', 1),
      skin: L('M41 38.500l3.500 3', '#8a4a30', 1) + L('M43.500 38l-1.500 3.500', '#8a4a30', 0.8),
      front: L('M18 30q-3 12 0 22M46 30q3 12 0 22', '#7d160e', 1.6) + L('M15.500 34q-1 9 1 17M48.500 34q1 9-1 17', '#e0553f', 1.3),
      hat:
        P('M15.500 25q16.500-8 33 0l-1-4.500h-31z', '#d9202f')
        + P('M9 22C12 8 22 5 32 3c10 2 20 5 23 19-7-4.500-14-6-23-6S16 17.500 9 22z', '#1b1d26')
        + L('M9.500 21.500C17 17 24 16 32 16s15 1 22.500 5.500', '#f2c14e', 1.5)
        + `<g fill="#fff">${O(32, 9.5, 3, '#fff')}<path d="M30.400 11.500h3.200v2.200h-3.200z"/></g>${O(30.9, 9.5, 0.8, '#1b1d26')}${O(33.1, 9.5, 0.8, '#1b1d26')}`
        + L('M27 14.500l10-3M37 14.500l-10-3', '#fff', 1),
      top:
        L('M17.500 26.500L46 36', '#15171c', 1.2)
        + P('M33.500 28.500q5-2.500 9.500 0 .5 6-4 8.500-5-2-5.500-8.500z', '#15171c')
        + L('M35.500 30q3-1.300 5.500-.3', '#fff4', 0.8),
      cloth:
        P('M25 49l7 15 7-15q-7 4-14 0z', '#fff')
        + L('M27.500 53q4.500 3 9 0M29 57.500q3 2 6 0', '#c8d4dc', 1)
        + P('M23.500 49.500L31 66H19zM40.500 49.500L33 66h12z', '#2b4f7c')
        + L('M24 49.800L31 65.500M40 49.800L33 65.500', '#f2c14e', 1.4)
        + BUT(
          [
            [24, 58],
            [40, 58]
          ],
          '#f2c14e',
          1.2
        ),
      par: G(
        'par',
        0.3,
        `${P('M9 61q-4 5-3 9l4-3z', '#1f7ac0')}<ellipse cx="11" cy="55" rx="5" ry="7.500" fill="#28a745"/>${P('M12 51q6 3 4 10-5-1-6-6z', '#1f7ac0')}${O(11.5, 47, 4.4, '#e2304a')}${O(13, 46, 1.5, '#fff')}${O(13.4, 46, 0.8, '#111')}${P('M15.300 46q4 .5 3 4.500-2-.5-3.500-2.500z', '#ffc23d')}`
      ),
      eye: { l: '#2f8f5f' },
      brow: '#7d160e'
    },
    /* Graf Dracula: blasser Vampir mit hohem Kragen */
    max: {
      F: ['none', '#17141c', '#e7e2ef', '#15131a', '#4a1030', 'smirk brow'],
      bg:
        O(52, 12, 7, '#ffe9b8')
        + P('M7 13q3-4 6 0 3-4 6 0-1-1-2 1-2-1-4 1.500-2-2.500-4-1.500-1-2-2-1z', '#120a16')
        + P('M46 22q2.500-3 5 0 2.500-3 5 0-2.500 0-5 2.500-2.500-2.500-5-2.500z', '#120a16'),
      cape:
        P('M4 66C1 46 7 32 13 26l12 26zM60 66c3-20-3-34-9-40L39 52z', '#15131a')
        + P('M8 64C6 48 10 37 14 31.500l9.500 20zM56 64c2-16-2-27-6-32.500l-9.500 20z', '#b3122b'),
      ears: '<path d="M18 29.500l-7-5.500 3.500 13q3 1.500 4-.5zM46 29.500l7-5.500-3.500 13q-3 1.500-4-.5z" fill="#e7e2ef" stroke="#a79fb5" stroke-width=".6"/>',
      skin: `<g opacity=".35">${P('M20 36q2 6 6 8-5-1-7-5zM44 36q-2 6-6 8 5-1 7-5z', '#7d6f92')}</g>`,
      front:
        P('M16.800 31C14 11 50 11 47.200 31c-1.500-6-5-9.500-9-10-3 0-5 2.500-6.200 6-1.200-3.500-3.200-6-6.200-6-4 .5-7.500 4-9 10z', '#17141c')
        + L('M19.500 26q2-6 7-8M44.500 26q-2-6-7-8', '#6c6678', 1.2),
      fang: P('M28.300 42.200l1.100 3.500 1.100-3.500zM33.500 42.200l1.100 3.500 1.100-3.500z', '#fff', 'stroke="#0003" stroke-width=".3"'),
      cloth:
        P('M25 49l7 15 7-15q-7 3.500-14 0z', '#fff')
        + L('M28 53q4 2.500 8 0M29.500 57q2.500 1.500 5 0', '#c9c3d4', 0.9)
        + L('M24 50q8 8 16 0', '#c9a227', 1.3)
        + O(32, 56.5, 2.6, '#d1123f', 'stroke="#c9a227" stroke-width="1"')
        + O(31.2, 55.7, 0.7, '#fff'),
      eye: { l: '#d3142a' },
      brow: '#17141c',
      lip: '#8a1230',
      cheek: '#b07fd01f'
    },
    /* Glitch: Hackerin aus dem Jahr 2184 */
    yuki: {
      F: ['pixie', '#15d6cc', '#efc3a2', '#14162a', '#1b0f3a', 'fem smirk'],
      bg: `<g fill="#ff3df0" opacity=".5"><path d="M2 40h6v24H2zM10 30h7v34h-7zM48 34h6v30h-6zM56 24h7v40h-7z"/></g><g fill="#15d6cc">${many(14, i => `<rect x="${[3.5, 5.5, 12, 14, 12, 14.5, 49.5, 51.5, 57.5, 60, 57.5, 60, 49.5, 13][i]}" y="${[43, 48, 33, 37, 42, 47, 37, 42, 27, 31, 36, 41, 48, 52][i]}" width="1.200" height="1.600"/>`)}</g>`,
      skin: L('M19 35h4l2 3v3M20 38.500h2.500l1.500 2', '#15d6cc', 0.9) + O(25, 41.5, 0.9, '#15d6cc', 'class="led"'),
      front:
        P('M32 13c8-1 16 5 15.200 17-1.500-4-3-6.500-5.200-8.500-3-3-6-4-10-4z', '#ff3df0')
        + L('M20 24q5-7 14-8.500M34 15.500q8 1 11 8', '#fff6', 1.1)
        + P('M16.500 28q-3 9 0 16l2.500-1q-1.500-8 0-14z', '#15d6cc'),
      top: '<path d="M32.500 27.500h11.500q2 0 2 2v5q0 2-2 2H35q-2.500 0-2.500-2.500z" fill="#ff3df033" stroke="#ff3df0" stroke-width="1"/><path class="scan" d="M33.500 32h11.500" stroke="#fff" stroke-width=".8" opacity=".8"/><rect x="45.500" y="28.500" width="4" height="7.500" rx="1.500" fill="#2a2d44" stroke="#15d6cc" stroke-width=".7"/>',
      cloth:
        P('M20 50q12 9 24 0l3 5q-15 11-30 0z', '#22264a')
        + L('M18.500 54.500q13.500 9.500 27 0', '#15d6cc', 1.3)
        + L('M32 60v6M14 60l3 6M50 60l-3 6', '#ff3df0', 1.3)
        + L('M27 48.500q5 3 10 0', '#0c0d18', 2),
      eye: { l: '#15b8d6', r: '#ff3df0' },
      brow: '#0f7f7a',
      lip: '#b0246a'
    },
    /* Sherlock Holmes: Karomütze, Umhang, scharfer Blick */
    viktor: {
      F: ['short', '#3a2618', '#efc8a8', '#8a6d48', '#6d7f8c', ''],
      bg:
        '<g fill="#fff" opacity=".22"><ellipse cx="12" cy="20" rx="14" ry="3"/><ellipse cx="54" cy="30" rx="13" ry="3"/><ellipse cx="8" cy="40" rx="11" ry="2.600"/></g>'
        + P('M52 4h6l1 4v20h-8V8z', '#4f5f6b')
        + O(55, 11, 2.3, '#ffe9a8')
        + L('M55 11v-1.500M55 11h1.200', '#333', 0.5),
      skin:
        L('M30.800 32.500l-1.600 4.800q1 1.300 3 .7', '#0000003a', 1.2) + L('M22 41.500q1.500 2.500 4 4M42 41.500q-1.500 2.500-4 4', '#0002', 0.9),
      hat:
        P('M14.500 24C13 6 51 6 49.500 24q-17.500-6-35 0z', '#a08258')
        + `<g stroke="#5c4526" stroke-width="1" fill="none" opacity=".75"><path d="M16 17q16-5.500 32 0M20 11.500q12-3.500 24 0M24 9.500q-2 6-2 12M32 8.500V20M40 9.500q2 6 2 12"/></g><g stroke="#c8402f" stroke-width=".7" fill="none" opacity=".8"><path d="M15 20.500q17-5.500 34 0M28 9q-1 5-1 11.500M36 9q1 5 1 11.500"/></g>`
        + P('M11 25.500Q32 13.500 53 25.500q1.500 3-2.500 3Q32 17.500 13.500 28.500q-4 0-2.500-3z', '#7a5f3a', 'stroke="#4a371f" stroke-width=".7"')
        + P('M32 8l-6-4q-3 1-1 4l6 1.500zM32 8l6-4q3 1 1 4l-6 1.500z', '#7a5f3a', 'stroke="#4a371f" stroke-width=".6"'),
      cloth:
        P('M8 66c0-14 12-17 24-17v6c-8 0-13 4-15 11z', '#75593a')
        + P('M56 66c0-14-12-17-24-17v6c8 0 13 4 15 11z', '#75593a')
        + '<g stroke="#4a371f" stroke-width=".7" opacity=".7"><path d="M14 56l6 10M20 52l6 12M50 56l-6 10M44 52l-6 12"/></g>'
        + P('M25 49q7 6 14 0l1.500 4q-8.500 7-17 0z', '#f1ede2')
        + P('M29 55l3 9 3-9q-3 1.500-6 0z', '#8c1c24'),
      eye: { l: '#5f7f95' },
      brow: '#2f1e12'
    },
    /* Medusa: Schlangen statt Haare */
    aylin: {
      F: ['none', '#2f7a45', '#b4d69a', '#f4efe2', '#2b5d63', 'lips fem'],
      bg: '<g fill="#fff" opacity=".2"><path d="M4 16h9v3H4zM5 19h7v45H5zM51 16h9v3h-9zM52 19h7v45h-7z"/></g>',
      back:
        P('M14 32C11 8 53 8 50 32c0 9-5 15-8 15H22c-3 0-8-6-8-15z', '#1f5a32')
        + snake(17, 36, 5, 34, 6, 46, '#4fae62', 1)
        + snake(47, 36, 59, 34, 58, 46, '#4fae62', 2)
        + snake(17, 27, 5, 24, 4.5, 31, '#3c9650', 3)
        + snake(47, 27, 59, 24, 59.5, 31, '#3c9650', 4)
        + snake(20, 20, 7, 18, 7.5, 10, '#57bd6b', 5)
        + snake(44, 20, 57, 18, 56.5, 10, '#57bd6b', 6)
        + snake(26, 16, 18, 8, 19.5, 1.5, '#3c9650', 7)
        + snake(38, 16, 46, 8, 44.5, 1.5, '#3c9650', 8),
      skin: `<g stroke="#6fa457" stroke-width=".7" fill="none"><path d="M20 38q1.500 1.500 3 0M21.500 40.200q1.500 1.500 3 0M41 38q1.500 1.500 3 0M39.500 40.200q1.500 1.500 3 0M29 20.500q1.500 1.500 3 0M32 20.500q1.500 1.500 3 0"/></g><g opacity=".6">${P('M21.500 30.500q4-4.500 9 .5-4.500-1.500-9-.5zM42.500 30.500q-4-4.500-9 .5 4.500-1.500 9-.5z', '#1f7a6a')}</g>`,
      front:
        P('M17 29.500C15 10 49 10 47 29.500c-3-6-8.500-9-15-9s-12 3-15 9z', '#2f8f48')
        + `<g stroke="#1f5a32" stroke-width=".8" fill="none"><path d="M21 21q2 2 4 0M25 18.500q2 2 4 0M29 17.500q3 2 6 0M35 18.500q2 2 4 0M39 21q2 2 4 0"/></g>`,
      hat:
        L('M17.500 27.500Q32 15.500 46.500 27.500', '#f2c14e', 2)
        + O(32, 21.3, 2.3, '#1fd0b0', 'stroke="#a87414" stroke-width=".8"')
        + snake(31, 17, 25, 8, 33, 5, '#6fd07f', 9),
      cloth:
        P('M20 51l12 15 12-15q-12 6-24 0z', '#e2d9c2')
        + L('M20 51l11.500 15M44 51L32.500 66M24 50.500l7.500 11M40 50.500l-7.500 11', '#b9ad8c', 0.9)
        + O(15.5, 54.5, 2.6, '#f2c14e', 'stroke="#a87414" stroke-width=".7"')
        + O(48.5, 54.5, 2.6, '#f2c14e', 'stroke="#a87414" stroke-width=".7"')
        + L('M25 48.500q7 5 14 0', '#f2c14e', 1.3),
      eye: { k: 1.08, l: '#ffd21f', slit: 1, line: '#123d22' },
      brow: '#1f5a32',
      cheek: '#2f8f4830'
    },
    /* Kleopatra: Königin mit Kobra-Diadem */
    sophia: {
      F: ['none', '#101015', '#b97b4e', '#f7efda', '#e08f2a', 'lips fem'],
      bg: O(50, 13, 6.5, '#ffe9a0') + P('M-2 52L14 26l16 26z', '#c9781c') + P('M14 26l16 26h-9z', '#a85f12') + P('M0 50h64v14H0z', '#d9a04a'),
      back:
        P('M12 32C9 7 55 7 52 32l1 23H42V36H22v19H11z', '#101015')
        + L('M14 34v20M17.500 36v18M46.500 36v18M50 34v20', '#33333c', 0.9)
        + `<g fill="#f2c14e">${[
          [12.5, 55],
          [16, 55.5],
          [19.5, 55.5],
          [44.5, 55.5],
          [48, 55.5],
          [51.5, 55]
        ]
          .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700"/>`)
          .join('')}</g>`,
      skin:
        P('M21 30.500q4-5 10 .5-5-1.500-10-.5zM43 30.500q-4-5-10 .5 5-1.500 10-.5z', '#12b5a6')
        + L('M22.500 33.500q-2.500.5-4.500 2.800M41.500 33.500q2.500.5 4.500 2.800', '#14100e', 1.4)
        + L('M22.500 31q-2.500-.8-4-.3M41.500 31q2.500-.8 4-.3', '#14100e', 1.2),
      front:
        P('M15.800 32C13 8 51 8 48.200 32q-1-4.500-1.700-6.500-14.500-4.500-29 0-.7 2-1.700 6.500z', '#101015')
        + L('M20 24.500q12-3.500 24 0', '#2c2c36', 1)
        + L('M22 15q4-2.500 9-2.600', '#fff3', 1.6),
      hat:
        P('M15.500 23.500Q32 14 48.500 23.500l-.5-4Q32 10 16 19.500z', '#f2c14e', 'stroke="#a87414" stroke-width=".7"')
        + BUT(
          [
            [21, 19.6],
            [26.5, 17.6],
            [37.5, 17.6],
            [43, 19.6]
          ],
          '#1f9ad8',
          1.2
        )
        + P('M29.500 17.500C27 11 29 6 32 6s5 5 2.500 11.500q-2.500 1.500-5 0z', '#e0a52e', 'stroke="#a87414" stroke-width=".7"')
        + P('M32 1.500q3 1 2.500 5.500h-5Q29 2.500 32 1.500z', '#f2c14e', 'stroke="#a87414" stroke-width=".6"')
        + O(31, 4.5, 0.6, '#c8202f')
        + O(33, 4.5, 0.6, '#c8202f'),
      top: many(2, i => P(`M${i ? 46.5 : 17.5} 38l-2 6h4z`, '#f2c14e', 'stroke="#a87414" stroke-width=".6"')),
      cloth:
        P('M17 52q15 10 30 0l5 6q-20 14-40 0z', '#f2c14e')
        + L('M15.500 54.500q16.500 11 33 0', '#12b5a6', 2)
        + L('M14 57q18 12 36 0', '#c8202f', 1.5)
        + L('M18.500 52.500q13.500 8.500 27 0', '#1f5ad0', 1.5),
      eye: { l: '#4a2a14', line: '#14100e' },
      brow: '#14100e',
      cheek: '#d8482f38'
    },
    /* Zeus: Göttervater mit Lorbeer und Gewitterlaune */
    ines: {
      F: ['none', '#f1f4f8', '#e5ae86', '#fbf8ee', '#3d4f96', 'brow'],
      bg: '<g fill="#c5d0ea" opacity=".8"><ellipse cx="8" cy="14" rx="11" ry="5"/><ellipse cx="17" cy="10" rx="8" ry="5"/><ellipse cx="56" cy="12" rx="11" ry="5"/><ellipse cx="47" cy="8" rx="8" ry="5"/></g>',
      back:
        BOLT(7, 27, 1.1, 1)
        + BOLT(57, 24, 1.1, 2)
        + P('M14 30C10 7 54 7 50 30c3.500 7 1 14 5.500 20-6 3-11-1-12.500-7H21c-1.500 6-6.500 10-12.500 7C13 44 10.500 37 14 30z', '#dfe5ee')
        + L('M14 34q-1 8-3 13M50 34q1 8 3 13', '#b9c4d4', 1.1),
      beard:
        P('M16.500 32c-2 19 7 31 15.500 31s17.500-12 15.500-31c-2.500 6-6 7-9.500 5.500q-6-2.500-12 0C22.500 39 19 38 16.500 32z', '#f1f4f8')
        + L('M21 44q2 9 6 13M26 48q1.500 6 4 10M43 44q-2 9-6 13M38 48q-1.500 6-4 10M32 49v10', '#c3cddc', 1.1)
        + P('M26.500 40.500q5.500-2 11 0 1 6-5.500 6.500-6.500-.5-5.500-6.500z', '#e5ae86')
        + L('M25.500 38.700q3.500-2 6.500 0 3-2 6.500 0', '#dfe6ef', 2.4),
      front:
        P('M16.800 31C14.500 9 49.500 9 47.200 31c-2-7.500-7-11-15.200-11s-13.200 3.500-15.200 11z', '#f1f4f8')
        + L('M20 24q5-6 11-7M44 24q-4-5-9-6.500', '#c3cddc', 1.2),
      hat:
        [
          [17.5, 27.5, -100],
          [18.5, 22.5, -75],
          [22, 18.8, -50],
          [26.3, 16.7, -25]
        ]
          .map(([x, y, a]) => LEAF(x, y, a) + LEAF(x, y, a + 42))
          .join('')
        + `<g transform="translate(64 0) scale(-1 1)">${[
          [17.5, 27.5, -100],
          [18.5, 22.5, -75],
          [22, 18.8, -50],
          [26.3, 16.7, -25]
        ]
          .map(([x, y, a]) => LEAF(x, y, a) + LEAF(x, y, a + 42))
          .join('')}</g>`,
      cloth:
        P('M44 50.500c7 2 12 6 12 15.500H38z', '#e5ae86')
        + P('M12 55L42 66H9z', '#e8e3d2')
        + L('M13 54q14 3 29 12M16 52q12 3 24 11', '#cfc7ae', 1.1)
        + O(15.5, 54, 3, '#f2c14e', 'stroke="#a87414" stroke-width=".8"')
        + L('M14.500 54.300l1-1.800.2 1.500 1-.2-1.200 2z', '#7a4a08', 0.5),
      eye: { l: '#2fb4ff', white: '#eefaff' },
      brow: '#dfe6ef',
      cheek: '#ff6a4d2e'
    }
  };
  // Gegenstände für die Hand
  const PROP = {
    bolt: '<path d="M3-20L-5-8.500h4L-3.500 1 6.500-11.500H2L6-20z" fill="#fff27a" stroke="#4fb4ff" stroke-width="1.100" stroke-linejoin="round"/>',
    phone:
      '<rect x="-4.500" y="-18" width="9" height="16" rx="1.800" fill="#1c1030" stroke="#ff7ab6" stroke-width=".9"/><rect x="-3.400" y="-16.500" width="6.800" height="12" rx=".7" fill="#7fe3ff"/><circle cx="0" cy="-12" r="1.900" fill="#ff4f9e"/><path d="M-2.600-6.500h5.200" stroke="#fff" stroke-width="1"/>',
    ball: '<circle cx="0" cy="-10" r="7.500" fill="#2a2d33" stroke="#0e1013" stroke-width=".8"/><path d="M-4.500-13q1.500-3 4.500-3.500" stroke="#fff8" stroke-width="1.500" fill="none" stroke-linecap="round"/>',
    juice:
      '<path d="M-5-17h10q.5 8-5 8.500Q-5.500-9-5-17z" fill="#e8f6ffa0" stroke="#d9e6ee" stroke-width=".7"/><path d="M-4.700-14h9.400q-.5 5-4.700 5.300-4.200-.3-4.700-5.300z" fill="#d1202f"/><path d="M0-8.500v5M-3-3h6" stroke="#d9e6ee" stroke-width="1.300"/><path d="M4-17l4-5" stroke="#3fae5a" stroke-width="1.300"/><path d="M8-22q2 1 1 3-2 0-1-3z" fill="#5fce74"/>',
    oil: '<path d="M-6-3h10v-7H-6z" fill="#ff8f3d" stroke="#8a3f08" stroke-width=".7"/><path d="M4-9l6-6M-6-8q-4 0-4 3t4 1.500" stroke="#8a3f08" stroke-width="1.300" fill="none"/><path d="M-3-10v-2.500h4v2.500z" fill="#8a3f08"/><path class="pst" d="M10.500-13q-1.500 2.500 0 3.500 1.500-1 0-3.500z" fill="#2a1a08"/>',
    flask:
      '<path d="M-2-18h4v6l4.500 8q1 3-2 3h-9q-3 0-2-3l4.500-8z" fill="#e8f6ffb0" stroke="#c9d6de" stroke-width=".8"/><path d="M-4.200-7.500h8.400l2 3.700q.6 2-1.400 2h-9.600q-2 0-1.400-2z" fill="#58e06a"/><circle class="pst" cx="-1" cy="-9.500" r="1.200" fill="#b6ffb0"/><circle class="pst" cx="1.500" cy="-13" r=".9" fill="#b6ffb0"/>',
    map: '<path d="M-8-16l5 2 5-2 6 2v12l-6-2-5 2-5-2z" fill="#f0dba4" stroke="#8a6a30" stroke-width=".8" stroke-linejoin="round"/><path d="M-5-6q3-4 5-1t4-3" stroke="#a3402a" stroke-width="1" stroke-dasharray="1.500 1.200" fill="none"/><path d="M4-12.500l3 3M7-12.500l-3 3" stroke="#c8202f" stroke-width="1.300"/>',
    mirror:
      '<path d="M0 1v-7" stroke="#c9a227" stroke-width="2.600" stroke-linecap="round"/><ellipse cx="0" cy="-13" rx="5.600" ry="7" fill="#bfe9f5" stroke="#c9a227" stroke-width="1.600"/><path d="M-2.500-16q1-2 3-2.500" stroke="#fff" stroke-width="1.200" fill="none" stroke-linecap="round"/><path d="M-1-9l2-4" stroke="#3c9650" stroke-width="1" />'
  };
  root.Sonder = { S, PROP, KIT: { P, L, O, G, many, BUT, LEAF } };
})(typeof window === 'undefined' ? globalThis : window);
