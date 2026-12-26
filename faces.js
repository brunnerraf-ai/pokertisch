/* Gezeichnete Gesichter. h Haarform, hc Haarfarbe, k Haut, c Kleidung, b Hintergrund, x Extras */
(function (root) {
  const F = (h, hc, k, c, b, x = '', bc = '') => ({ h, hc, k, c, b, x, bc });
  const FACES = {
    du: F('short', '#4a2f1d', '#eebc95', '#1c3f77', '#7fb4d9', 'smile'),
    lisa: F('long', '#e8bf57', '#f3c9a5', '#e56b8c', '#f3a6b8', 'smile'),
    emma: F('bun', '#b9481f', '#f6d2b8', '#3f9c8c', '#9ad8c9', 'freckles smile'),
    otto: F('bald', '#d8d8d4', '#eab792', '#7a5232', '#d9b98a', 'mustache'),
    toni: F('mohawk', '#38c172', '#e9b48c', '#2b2b2b', '#f7c948', 'smile earring'),
    gerda: F('curls', '#d9d6df', '#f2cdb2', '#8e6bb0', '#e6cfe8', 'glasses smile'),
    ben: F('beanie', '#d9822b', '#f1c7a4', '#5a6b3b', '#bcd19a', 'freckles'),
    paul: F('short', '#1a1412', '#8d5a3b', '#d9dde0', '#c96f3b', 'phones smile'),
    heidi: F('braids', '#d99a3d', '#f5cdae', '#3b7d4f', '#cfe3a8', 'smile'),
    rolf: F('bald', '#8b8f92', '#d9a582', '#4b5257', '#8f9aa0', 'beard'),
    bruno: F('slick', '#2a1a12', '#e0a27a', '#b3261e', '#f08a4b', 'brow'),
    resi: F('bun', '#b8682a', '#f4caa8', '#fffdf6', '#8fc46a', 'lips smile'),
    susi: F('pony', '#8a4b2a', '#f4caa8', '#f2a541', '#8fd0e6', 'smile'),
    chris: F('cap', '#e8e3d5', '#e8b38a', '#151515', '#6f5bd0', 'chain smirk'),
    karl: F('cap', '#59636b', '#e0a77e', '#37474f', '#9db0bb', 'beard'),
    nina: F('bob', '#1d1a1c', '#c98d62', '#f0b429', '#5e8fd6', 'glasses'),
    jonas: F('curls', '#c98a3c', '#f0c09a', '#1f8a8a', '#7fd1c0', 'smirk'),
    fatima: F('long', '#2b1a14', '#c68a5e', '#0f766e', '#e2b766', 'lips earring'),
    igor: F('bun', '#c9ccce', '#e3b48c', '#22304a', '#8a3b2a', 'mustache brow'),
    clara: F('bob', '#a8322d', '#f6d0b5', '#e7e3da', '#f2b8a0', 'lips smile'),
    willi: F('cowboy', '#6b4020', '#dca077', '#8c1c24', '#d8a25a', 'beard smirk'),
    max: F('hood', '#2c3136', '#e7b48e', '#2c3136', '#4f7f5d', 'shades'),
    yuki: F('bob', '#15151b', '#f3cfae', '#2f4b8f', '#c9b8e8', ''),
    hans: F('slick', '#c9ccce', '#e4b08a', '#6d4c2f', '#c97b3a', 'mustache monocle'),
    ines: F('pony', '#17120f', '#a8693f', '#d7263d', '#ffd166', 'smirk earring'),
    falk: F('short', '#9a5a32', '#f0c4a4', '#6b7075', '#4f7f9a', 'beard smile'),
    vera: F('long', '#23161b', '#f0c4a2', '#111', '#a3273b', 'shades lips'),
    viktor: F('slick', '#15171c', '#eabf9f', '#20242e', '#6e7f94', 'glasses'),
    aylin: F('long', '#4a2a1a', '#dba47c', '#5b2a86', '#9d8df1', 'earring smirk'),
    kern: F('bald', '#8a7a68', '#efc3a0', '#1f2a44', '#c9b48a', 'glasses beard smile'),
    leo: F('curls', '#1b1512', '#d9a07a', '#2c6e6a', '#3b2a1a', 'mustache smirk'),
    sophia: F('long', '#101014', '#7c4a2d', '#e9c46a', '#1f3b73', 'lips crown earring')
  };
  const SP = (root.Sonder || {}).S || {};
  for (const id in SP) FACES[id] = Object.assign(F(...SP[id].F), { fs: SP[id].fs }); // besondere Figuren aus figuren.js
  Object.assign(FACES, {
    // Bosse
    kalle: F('beanie', '#2b3a55', '#e9a98a', '#7a3b12', '#d98e2b', 'beard smirk', '#6b3f22'),
    sina: F('slick', '#dfe4e8', '#f0c9ad', '#59636b', '#aeb9c4', 'lips brow earring'),
    aurelio: F('slick', '#1a1410', '#c98d62', '#c9971f', '#5a3a10', 'mustache chain brow'),
    blanche: F('bun', '#f3efe6', '#f4d3bd', '#b9d7e2', '#33586b', 'lips earring monocle'),
    magnus: F('mane', '#e9eef5', '#b98a68', '#20306e', '#3b1f6b', 'beard crown brow')
  });
  // Gesichtsformen
  const HEAD = {
    oval: 'M32 15.500c8 0 14.500 7.400 14.500 16.500S40 48.500 32 48.500 17.500 41.100 17.500 32 24 15.500 32 15.500z',
    weich: 'M32 15.800c7.900 0 13.600 6.200 13.600 14.600 0 9.700-6.300 18-13.600 18s-13.600-8.300-13.600-18c0-8.400 5.700-14.600 13.600-14.600z',
    rund: 'M32 16.800c8.500 0 15.300 6.900 15.300 15.500S40.500 48.200 32 48.200 16.700 40.900 16.700 32.300 23.500 16.800 32 16.800z',
    kantig: 'M17.500 26c0-7 6-10.500 14.500-10.500S46.500 19 46.500 26v9c0 9-6 13.500-14.500 13.500S17.500 44 17.500 35z',
    herz: 'M17.300 29c0-8.600 6.400-13.400 14.700-13.400S46.700 20.400 46.700 29c0 7-3 12-7 15.500-2.500 2.200-5 3.700-7.700 3.700s-5.200-1.500-7.700-3.700c-4-3.500-7-8.500-7-15.500z'
  };
  // Die Schatten der Bosse (sch_…): die Figur dahinter, abgedunkelt
  const VOR = id => /^sch_/.test(id) && FACES[id.slice(4)] && id.slice(4),
    schwarz = (id, still) =>
      dunkel(draw(FACES[id], id, { live: 1, still, sp: Object.assign({}, SP[id], { eye: Object.assign({}, SP[id].eye, NACHTAUGE) }) }));
  const face = id =>
    id === 'schatten'
      ? dunkel(schattenbild(0, 1))
      : VOR(id)
        ? schwarz(VOR(id), 1)
        : draw(FACES[id] || FACES.du, id, { live: 1, still: 1, sp: SP[id] });
  // o.body ersetzt den gezeichneten Oberkörper, o.over liegt ganz oben, o.full zeichnet ohne Hintergrund und Rahmen
  function draw(f, id, o = {}) {
    const H = f.hc,
      has = w => f.x.split(' ').includes(w),
      P = (d, c, o = '') => `<path d="${d}" fill="${c}" ${o}/>`,
      L = (d, c, w) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    const dots = (a, r, c) => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
    const behind =
      {
        long: P('M14 30C12 10 52 10 50 30l3 25H11z', H),
        midlong: P('M14 30C12 10 52 10 50 30l3 25H11z', H),
        bob: P('M14 30C12 9 52 9 50 30l1 13H13z', H),
        hood: P('M10 64C6 6 58 6 54 64z', H),
        bun: dots([[32, 9]], 7, H),
        pony: P('M44 14c16 0 14 22 8 34-2-12-2-20-10-26z', H),
        mane: dots(
          [
            [14, 22],
            [12, 34],
            [15, 46],
            [50, 22],
            [52, 34],
            [49, 46],
            [22, 12],
            [32, 9],
            [42, 12],
            [24, 53],
            [40, 53]
          ],
          9,
          H
        ),
        braids: P('M14 26c-5 10-4 22-1 30h6c0-10 0-20 1-28zM50 26c5 10 4 22 1 30h-6c0-10 0-20-1-28z', H),
        afro: P('M8 30C4 1 60 1 56 30c0 8-3 12-5 14H13c-2-2-5-6-5-14z', H),
        wavy: P('M14 28C12 8 52 8 50 28c2 6-1 10 1 16 1 4 3 7 2 11H11c-1-4 1-7 2-11 2-6-1-10 1-16z', H),
        spacebuns: dots(
          [
            [18, 13],
            [46, 13]
          ],
          7,
          H
        ),
        locs:
          P('M14 26C12 9 52 9 50 26l1 4H13z', H)
          + L('M16 28v25M20.500 31v24M43.500 31v24M48 28v25', H, 3.8)
          + L('M16 28v25M20.500 31v24M43.500 31v24M48 28v25', '#0002', 3.8).replace('stroke-linecap="round"', 'stroke-dasharray=".6 3"')
      }[f.h] || '';
    // Haaransatz über den ganzen Oberkopf, damit nie Haut durchscheint
    const cover = P('M16.800 30C15 9 49 9 47.200 30c-2-7-7-10.500-15.200-10.500S18.800 23 16.800 30z', H);
    const fringe = P('M17 29c0-19 30-19 30 0-4-8-10-10-15-10s-11 2-15 10z', H);
    const front =
      {
        midpart:
          cover
          + P('M32 17.500c-7 0-14 4.500-15.500 14 4-6 9-9.500 14.500-10.500zM32 17.500c7 0 14 4.500 15.500 14-4-6-9-9.500-14.500-10.500z', H)
          + L('M32 15.800v5.500', '#0004', 1),
        midlong:
          cover
          + P(
            'M32 17.500c-7 0-13.500 5-14.500 13 3.500-4.500 8.500-8.500 13.500-9.500zM32 17.500c7 0 13.500 5 14.500 13-3.500-4.500-8.500-8.500-13.500-9.500z',
            H
          )
          + L('M32 15.800v5.500', '#0004', 1),
        long: cover + P('M18 29c1-9 7-13 16-13 8 0 12 5 12 13-6-1-11-4-14-8-3 4-8 7-14 8z', H),
        bob: cover + P('M17 30c0-19 30-19 30 0-8-5-22-5-30 0z', H),
        bun: cover + fringe,
        braids: cover + fringe,
        pony: cover + fringe,
        mane: cover + fringe,
        short: cover + P('M17 28c-2-18 32-18 30 0l-3-6c-8 1-16 0-21-2z', H),
        slick: cover + P('M17 28c-1-19 31-19 30 0-2-5-4-8-8-9-7-1-15 0-22 9z', H),
        bald: P('M17 33c-2-3-2-8 0-10zM47 33c2-3 2-8 0-10z', H),
        mohawk: P('M27 19c-3-10 0-15 5-17 5 2 8 7 5 17z', H) + P('M17 32c-1-4 0-8 2-10zM47 32c1-4 0-8-2-10z', H, 'opacity=".5"'),
        curls:
          cover
          + dots(
            [
              [18, 24],
              [22, 17],
              [29, 14],
              [36, 14],
              [42, 17],
              [46, 24],
              [17, 31],
              [47, 31]
            ],
            5.5,
            H
          ),
        cap: P('M16 25c0-17 32-17 32 0z', H) + P('M14 25h30l8 3H15z', '#0006'),
        beanie:
          P('M16 26c0-20 32-20 32 0z', H)
          + `<rect x="15" y="23" width="34" height="6" rx="3" fill="#fff5"/><circle cx="32" cy="9" r="3.500" fill="#fff9"/>`,
        afro:
          P('M17 31C15 11 49 11 47 31c-3-6-8-9.500-15-9.500S20 25 17 31z', H)
          + dots(
            [
              [19, 22],
              [24, 17.5],
              [32, 16],
              [40, 17.5],
              [45, 22]
            ],
            3.2,
            H
          ),
        quiff: cover + P('M18 23c-2-13 10-19 24-15 7 2 9 7 6 11-7-5-17-5-24 2z', H) + L('M24 13q7-4 15-1', '#fff3', 1.2),
        spiky: P('M17 30L15 17l6 3 1-9 5 6 4-10 4 9 5-7 1 9 6-3-2 13c-3-6-9-9-15-9s-12 3-15 9z', H),
        buzz: P('M17.300 30C16 12 48 12 46.700 30c-2-6.500-7-10-14.700-10S19.300 23.500 17.300 30z', H, 'opacity=".8"'),
        wavy: cover + P('M17 31c0-11 7-16 15-15 9 0 14 5 15 13-5-6-11-8-16-7-6 1-11 4-14 9z', H),
        pixie: cover + P('M16.500 31C15 14 30 10 40 13c6 2 8 8 7 14-4-6-9-8-14-7-6 1-11 4-16 11z', H),
        spacebuns: cover,
        locs:
          cover
          + dots(
            [
              [20, 22],
              [26, 19],
              [32, 18],
              [38, 19],
              [44, 22]
            ],
            2.4,
            H
          ),
        sidepart: cover + P('M17 29c-1-17 27-20 30-4-8-3-17-4-24-2-2 1-4 3-6 6z', H) + L('M25.500 16.500q1.500 3 1.500 6.500', '#0003', 1),
        cowboy:
          P('M20 21c0-18 6-15 12-13 6-2 12-5 12 13z', H)
          + P('M20 20q12 5 24 0v5H20z', '#2a1608') // Band bis unter die Krempe, sonst schaut dazwischen die Stirn heraus
          + P('M6 19c9 7 43 7 52 0-3 11-49 11-52 0z', '#85532b')
          + P('M20 19q12 5 24 0v3q-12 4-24 0z', '#2a1608'),
        hood: P('M16 34c-1-21 33-21 32 0-3-11-8-14-16-14s-13 3-16 14z', '#3d444a')
      }[f.h] || '';
    const lid = ['bald', 'curls'].includes(f.h) ? '#8b8b86' : '#3a2418';
    const lash =
      has('fem') && !has('shades')
        ? L('M23.300 30.600l-1.600-1.300M24.600 29.900l-.9-1.700M40.700 30.600l1.600-1.300M39.400 29.900l.9-1.700', '#20140f', 0.9)
        : '';
    const eyes =
      lash
      + (has('shades')
        ? P('M19 29h26v3c0 5-9 6-11 0h-4c-2 6-11 5-11 0z', '#0c0d0f') + L('M22 31l4-1M37 31l4-1', '#fff8', 1.3)
        : dots(
            [
              [26, 32],
              [38, 32]
            ],
            2,
            '#20140f'
          )
          + (has('brow')
            ? L('M21.500 26.500l7 2.500M42.500 26.500l-7 2.500', '#2a1810', 2)
            : L('M22.500 27.500q3-2 6-.5M35.500 27q3-1.500 6 .5', lid, 1.5)));
    const mouth = has('lips')
      ? P('M27 42q3-2.500 5-1 2-1.500 5 1-5 4-10 0z', '#c21b34')
      : has('smile')
        ? P('M26 41q6 6 12 0z', '#fff', 'stroke="#7b2f2a" stroke-width="1.200"')
        : has('smirk')
          ? L('M27 42q6 2 11-2', '#5a2018', 1.8)
          : L('M28 42h8', '#7b3a2e', 1.6);
    const G = '<g fill="#ffffff30" stroke="#161616" stroke-width="1.600">';
    if (o.live) return alive();
    // Lebendige Fassung: gleiche Figur, aber in beweglichen Teilen (Haare, Körper, Kopf, Augen, Brauen, Mund) und mit Licht
    function alive() {
      const sp = o.sp || {},
        E = sp.eye || {},
        line = E.line || '#20140f'; // sp: besondere Figur
      const seed = [...id].reduce((a, c) => a + c.charCodeAt(0), 0),
        iris = o.iris || ['#6b4226', '#3f6fa8', '#4f7d4a', '#7a5a2e', '#4a3222'][seed % 5],
        head = sp.head || HEAD[f.fs || (has('fem') ? 'weich' : 'oval')] || HEAD.oval,
        bodyD = 'M8 66c0-14 12-17 24-17s24 3 24 17z',
        dark = d => d.split(H).join('#1a0d06');
      const ears =
        sp.ears !== undefined
          ? sp.ears
          : [
                'none',
                'short',
                'slick',
                'bald',
                'mohawk',
                'curls',
                'buzz',
                'quiff',
                'spiky',
                'sidepart',
                'cap',
                'beanie',
                'cowboy',
                'pixie',
                'bun',
                'pony',
                'spacebuns'
              ].includes(f.h)
            ? [
                [17, 1],
                [47, -1]
              ]
                .map(
                  ([x, d]) =>
                    `<ellipse cx="${x}" cy="33.500" rx="2.500" ry="3.700" fill="${f.k}"/><path d="M${x - d * 0.9} 31.600q${d * 1.7} 1.700 0 3.800" stroke="#0003" stroke-width=".9" fill="none" stroke-linecap="round"/>`
                )
                .join('')
            : '';
      const lashes = (x, k) =>
        has('fem')
          ? L(
              k < 0 ? `M${x - 3.3} 31.200l-1.500-1.100M${x - 2.4} 30.300l-1-1.500` : `M${x + 3.3} 31.200l1.500-1.100M${x + 2.4} 30.300l1-1.500`,
              '#20140f',
              0.9
            )
          : '';
      const heart = (x, y) =>
          `<path d="M${x} ${y + 3}c-3.200-2.200-4.200-3.800-3.600-5.400.7-1.700 2.900-1.600 3.600 0 .7-1.600 2.900-1.700 3.600 0 .6 1.600-.4 3.200-3.600 5.400z" fill="#ff2f5e"/>`,
        star = (x, y) =>
          `<path d="M${x} ${y - 4}l1.200 2.700 2.900.3-2.200 2 .7 2.900-2.600-1.500-2.600 1.500.7-2.900-2.200-2 2.900-.3z" fill="#ffd23d" stroke="#b9770a" stroke-width=".5"/>`;
      const still = o.still,
        eye = (x, k) => {
          const W = (k > 0 && E.white2) || E.white || '#fffdf8',
            I = (k > 0 && E.r) || E.l || iris,
            LID = (k > 0 && E.lid2) || E.lid || f.k,
            pup = E.slit
              ? `<ellipse cx="${x}" cy="32.300" rx=".65" ry="1.900" fill="#130c08"/>`
              : `<circle cx="${x}" cy="32.300" r="1.100" fill="${E.pupil || '#130c08'}"/>`,
            one = still
              ? `<ellipse cx="${x}" cy="32.200" rx="3.300" ry="2.700" fill="${W}"/><circle cx="${x}" cy="32.300" r="2" fill="${I}"/>${pup}<circle cx="${x - 0.8}" cy="31.500" r=".65" fill="#fff"/><path d="M${x - 3.5} 31.700q3.500-3.900 7 0" stroke="${line}" stroke-width="${has('fem') ? 1.2 : 0.9}" fill="none" stroke-linecap="round"/>${lashes(x, k)}`
              : `<g class="lv-eye ${k < 0 ? 'le' : 're'}"><g class="ev open"><ellipse cx="${x}" cy="32.200" rx="3.300" ry="2.700" fill="${W}"/><g class="lv-iris"><circle cx="${x}" cy="32.300" r="2" fill="${I}"/>${pup}<circle cx="${x - 0.8}" cy="31.500" r=".65" fill="#fff"/></g><path class="lv-half" d="M${x - 3.6} 32.200a3.600 3.200 0 0 1 7.200 0z" fill="${LID}"/><path class="lv-half" d="M${x - 3.5} 32.200h7" stroke="${line}" stroke-width="1" stroke-linecap="round"/><path class="lv-top" d="M${x - 3.5} 31.700q3.500-3.900 7 0" stroke="${line}" stroke-width="${has('fem') ? 1.2 : 0.9}" fill="none" stroke-linecap="round"/>${lashes(x, k)}<ellipse class="lv-lid" cx="${x}" cy="32.200" rx="3.500" ry="2.900" fill="${LID}"/><path class="lv-lid" d="M${x - 3.2} 33q3.200 1.600 6.400 0" stroke="${line}" stroke-width="1" fill="none" stroke-linecap="round"/></g>`
                + `<g class="ev arc">${L(`M${x - 3.2} 33.300q3.200-4.300 6.400 0`, line, 1.4)}${lashes(x, k)}</g><g class="ev line">${L(`M${x - 3.2} 31.800q3.200 2.300 6.400 0`, line, 1.3)}</g><g class="ev cross">${L(k < 0 ? `M${x - 2.6} 29.800l5 2.500-5 2.500` : `M${x + 2.6} 29.800l-5 2.500 5 2.500`, line, 1.5)}</g><g class="ev heart">${heart(x, 32)}</g><g class="ev star">${star(x, 32.3)}</g></g>`;
          return E.k ? `<g transform="translate(${x} 32.200) scale(${E.k}) translate(${-x} -32.200)">${one}</g>` : one;
        };
      const bw = has('brow') ? 2.1 : has('fem') ? 1.2 : 1.7,
        bc = sp.brow || (has('brow') ? '#2a1810' : lid);
      const looks =
        eye(26, -1)
        + eye(38, 1)
        + `<g class="lv-brow l">${L(has('brow') ? 'M21.600 26.600l7 1.900' : 'M22.300 27.600q3.200-2.300 6.600-.7', bc, bw)}</g><g class="lv-brow r">${L(has('brow') ? 'M42.400 26.600l-7 1.900' : 'M35.100 26.900q3.400-1.600 6.600.7', bc, bw)}</g>`
        + (has('shades')
          ? `<g class="lv-sh">${P('M18.500 28.500h27v3.500c0 5.500-10 6.500-12 0h-3c-2 6.500-12 5.500-12 0z', '#0c0d0f')}${L('M21.500 31l4-1.200M36.500 31l4-1.200', '#fff9', 1.3)}</g>`
          : '');
      const lip = sp.lip || (has('lips') ? '#c21b34' : '#7b2f2a'),
        M = (n, inner) => (!still ? `<g class="lv-m ${n}">${inner}</g>` : n === 'rest' ? inner : '');
      const teeth = d => `<path d="${d}" fill="#fff" stroke="${lip}" stroke-width="1.100" stroke-linejoin="round"/>`;
      const mouths =
        M('rest', sp.lip ? mouth.replace(/#(7b2f2a|5a2018|7b3a2e|c21b34)/g, lip) : mouth)
        + M(
          'laugh',
          `<path d="M25.300 40.300q6.700 1.700 13.400 0-.8 6.700-6.700 6.700t-6.700-6.700z" fill="#5d1720" stroke="${lip}" stroke-width="1"/><path d="M26.300 40.800q5.700 1.300 11.400 0l-.5 1.700q-5.200 1-10.400 0z" fill="#fff"/><path d="M28.300 45.400q3.700-2.300 7.400 0-1.500 1.500-3.700 1.500t-3.700-1.500z" fill="#e8737d"/>`
        )
        + M('grin', teeth('M25.500 40.500q6.500 2 13 0-.7 4.700-6.500 4.700t-6.500-4.700z') + L('M26.500 42.700q5.500 1.300 11 0', '#0003', 0.7))
        + M('smile', L('M26.800 41q5.200 4.300 10.400 0', lip, 1.7))
        + M('smirk', L('M27 42.800q6 1.800 10.500-2.800', lip, 1.8))
        + M('sad', L('M27 44.300q5-3.900 10 0', lip, 1.7))
        + M('wob', L('M26.500 43.500q1.400-2 2.800 0t2.800 0 2.800 0 2.800 0', lip, 1.5))
        + M('grit', teeth('M26.500 40.800h11v4h-11z') + L('M29.200 40.800v4M32 40.800v4M34.800 40.800v4M26.500 42.800h11', '#0004', 0.7))
        + M('flat', L('M27.500 42.500h9', lip, 1.7))
        + M('think', L('M29 43.200q3.600.300 6.300-1.700q.900-.500 1.300.300', lip, 1.6))
        + M('talk', `<ellipse class="lv-open" cx="32" cy="42.500" rx="3.600" ry="2.700" fill="#5d1720" stroke="${lip}" stroke-width="1"/>`)
        + M('wow', `<ellipse cx="32" cy="43" rx="2.600" ry="3.300" fill="#5d1720" stroke="${lip}" stroke-width="1"/>`)
        + M(
          'tongue',
          `<path d="M26.300 40.700q5.700 1.700 11.400 0-.8 4.300-5.700 4.300t-5.700-4.300z" fill="#5d1720" stroke="${lip}" stroke-width="1"/><path d="M30 43h5v3.300q-2.500 3.700-5 0z" fill="#f0717f" stroke="#b8434f" stroke-width=".6"/>`
        )
        + M(
          'kiss',
          `<path d="M31 40.400q3 .6 1 2.100 2.500 1.300-.8 2.500" stroke="${has('lips') ? '#c21b34' : lip}" stroke-width="1.700" fill="none" stroke-linecap="round"/>`
        );
      const extras = still
        ? ''
        : `<g class="lx blush"><ellipse cx="21.800" cy="38" rx="3.300" ry="2" fill="#ff4f6d80"/><ellipse cx="42.200" cy="38" rx="3.300" ry="2" fill="#ff4f6d80"/></g><g class="lx tears"><path class="lt" d="M23.500 35.500q-2 3.200 0 4.300 2-1.100 0-4.300z" fill="#6fd0ff" stroke="#2f8fc9" stroke-width=".4"/><path class="lt b" d="M40.500 35.500q-2 3.200 0 4.300 2-1.100 0-4.300z" fill="#6fd0ff" stroke="#2f8fc9" stroke-width=".4"/></g><g class="lx sweat"><path class="ls" d="M46.500 21q-3 4.500 0 6 3-1.500 0-6z" fill="#8fdcff" stroke="#2f8fc9" stroke-width=".5"/></g><g class="lx vein"><path d="M42 18q2 2 0 4M46.500 17q-1.500 2.500 1 4M41.500 23.500q2.500-1.500 4 .5M47.500 22.500q-1 1 0 2.500" stroke="#d3202f" stroke-width="1.300" fill="none" stroke-linecap="round"/></g><g class="lx steam"><circle class="lp" cx="24" cy="40" r="2.300" fill="#fffc"/><circle class="lp b" cx="40" cy="40" r="2.300" fill="#fffc"/></g><path class="lx red" d="${head}" fill="#e0202a40"/>`;
      const dim = (h, m) =>
        '#'
        + [1, 3, 5]
          .map(i =>
            Math.round(parseInt((h.length === 4 ? '#' + [...h.slice(1)].map(x => x + x).join('') : h).slice(i, i + 2), 16) * m)
              .toString(16)
              .padStart(2, '0')
          )
          .join('');
      const sk = f.hk || f.k, // Hände, wenn nötig mit Handschuhen
        sd = dim(sk, 0.62),
        cl = dim(f.c, 1),
        cd = dim(f.c, 0.6),
        FING = [
          [-3.1, -1.5, -4.7, -7.3],
          [-1.05, -2, -1.5, -9],
          [1.05, -2, 1.5, -8.8],
          [3.1, -1.5, 4.3, -7]
        ];
      const ln = (a, c, w) =>
          a.map(([x, y, u, v]) => `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`).join(''),
        pad = (c, o = '') => `<rect x="-4.500" y="-3.500" width="9" height="8.800" rx="3.400" fill="${c}" ${o}/>`;
      const both = (l, w, extra = '') => ln(l, sd, w + 1.3) + pad(sk, `stroke="${sd}" stroke-width="1.300"`) + ln(l, sk, w) + pad(sk) + extra,
        TH = [[-3.4, 3, -7, -0.6]];
      const fistIn =
        L('M-2.200-3v3.600M0-3.200v3.800M2.200-3v3.600', sd, 0.7)
        + `<path d="M-4 2.500Q-1 3.600 1.600 1.800" stroke="${sd}" stroke-width="3.700" stroke-linecap="round" fill="none"/><path d="M-4 2.500Q-1 3.600 1.600 1.800" stroke="${sk}" stroke-width="2.500" stroke-linecap="round" fill="none"/>`;
      const SHAPE = {
        open: both([...FING, ...TH], 2.5),
        fist: both([], 2, fistIn),
        point: both(
          [
            [-2.7, -2, -3, -10.5],
            [-3.6, 2.6, -7.8, 0.2]
          ],
          2.6,
          L('M-.6-3v3.600M1.600-3.200v3.800M3.300-2.600v3.200', sd, 0.7)
        ),
        thumb: `<path d="M-2.600-1.500Q-3.200-5-1.200-9" stroke="${sd}" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="-5.200" y="-3" width="10.400" height="9.600" rx="3.200" fill="${sk}" stroke="${sd}" stroke-width=".7"/><path d="M-2.600-1.500Q-3.200-5-1.200-9" stroke="${sk}" stroke-width="3.800" stroke-linecap="round" fill="none"/>${L('M.2-.6h4.300M-.2 1.800h4.900M.2 4.200h4.300', sd, 0.8)}`
      };
      const armD = 'M0 5q1 14 1 34',
        arm = o.tall
          ? // stehende Figur: Unterarm bis zum Ellbogen, der Oberarm (.oa) steckt im Körper. Maße passen zu werkzeug/arme.js
            `<path d="M0 5v15" stroke="${o.kurz ? sd : cd}" stroke-width="${o.kurz ? 7.6 : 10}" stroke-linecap="round"/><path d="M0 5v15" stroke="${o.kurz ? sk : cl}" stroke-width="${o.kurz ? 6.5 : 8.7}" stroke-linecap="round"/>${o.kurz ? '' : `<path d="M-4.200 5.800h8.400" stroke="${cd}" stroke-width="1.500" stroke-linecap="round"/>`}`
          : `<path d="${armD}" stroke="${cd}" stroke-width="10.600" fill="none"/><path d="${armD}" stroke="${cl}" stroke-width="9" fill="none"/><path d="M3 6q1 14 1 33" stroke="#0002" stroke-width="2.500" fill="none"/><path d="M-4.600 6.200h9.200" stroke="${cd}" stroke-width="1.700" stroke-linecap="round"/>`;
      const hand = (side, pr) =>
        `<span class="lv-h ${side}"><svg class="lv hw" viewBox="0 0 64 64" aria-hidden="true">${arm}${pr ? '<g class="prs"></g>' : ''}${Object.entries(
          SHAPE
        )
          .map(([k, v]) => `<g class="hs ${k}">${v}</g>`)
          .join('')}</svg></span>`;
      const crossed = `<g class="lv-x"><path d="M10 66q4-9 16-8l14 3" stroke="${cd}" stroke-width="9.600" fill="none" stroke-linecap="round"/><path d="M10 66q4-9 16-8l14 3" stroke="${cl}" stroke-width="8" fill="none" stroke-linecap="round"/><g transform="translate(19 60) rotate(-72) scale(.8)">${SHAPE.fist}</g><path d="M54 66q-4-9-14-8l-15 3.500" stroke="${cd}" stroke-width="9.600" fill="none" stroke-linecap="round"/><path d="M54 66q-4-9-14-8l-15 3.500" stroke="${cl}" stroke-width="8" fill="none" stroke-linecap="round"/><g transform="translate(43 59.500) rotate(66) scale(-.8 .8)">${SHAPE.open}</g></g>`;
      const G = '<g fill="#ffffff26" stroke="#161616" stroke-width="1.600">',
        shine = `${L('M23.500 29.500l3-1.500M36.500 29.500l3-1.500', '#ffffffa0', 1)}`;
      const gloss =
        f.h === 'none'
          ? ''
          : ['bald', 'hood', 'cap', 'cowboy', 'beanie'].includes(f.h)
            ? f.h === 'bald'
              ? L('M23 21q4-3.500 8-4', '#ffffff66', 2)
              : ''
            : L('M21.500 21.500q3.500-4.700 9-5.500', '#ffffff3a', 2.2);
      const S = still ? (c, inner) => inner : (c, inner) => `<svg class="lv ${c}" viewBox="0 0 64 64" aria-hidden="true">${inner}</svg>`;
      const back = behind || sp.back ? S('lv-head', `${behind}${behind ? `<g opacity=".14">${dark(behind)}</g>` : ''}${sp.back || ''}`) : '';
      return (
        (still
          ? o.full
            ? ''
            : `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${f.b}"/><rect width="64" height="64" fill="url(#lvBg)"/>${sp.bg || ''}`
          : `<span class="fg" style="--d:-${(seed % 37) / 10}s">${S('', `<circle cx="32" cy="32" r="32" fill="${f.b}"/><circle cx="32" cy="32" r="32" fill="url(#lvBg)"/>${sp.bg ? `<g clip-path="url(#lvRund)">${sp.bg}</g>` : ''}`)}<span class="lv-cl"><span class="lv-fig">`)
        + back
        + S(
          'lv-body',
          `${sp.cape || ''}${o.body || P(bodyD, f.c)}${o.full || o.tall ? '' : `<path d="${bodyD}" fill="url(#lvBody)"/><path d="M17 57q-1.500 4-1.500 9M47 57q1.500 4 1.500 9" stroke="#0002" stroke-width="1.200" fill="none"/>`}${o.cloth || sp.cloth || ''}${sp.par || ''}${has('chain') ? L('M22 52q10 10 20 0', '#f2c14e', 2.4) : ''}${has('bow') ? P('M32 55l-7-4v8zM32 55l7-4v8z', '#a3273b') : ''}${still ? '' : crossed}`
        )
        + S(
          'lv-head',
          `${P('M26 43h12v8q-6 5-12 0z', f.k)}<path d="M26 43h12v8q-6 5-12 0z" fill="#0000002e"/><path d="M26 46.500q6 4.500 12 0v2.500q-6 4-12 0z" fill="#0002"/>${ears}${P(head, f.k)}<path d="${head}" fill="url(#lvSkin)"/>${sp.skin || ''}${still ? '' : extras.match(/<path class="lx red".*$/)[0]}`
            + (sp.cheek === ''
              ? ''
              : dots(
                  [
                    [22.3, 38],
                    [41.7, 38]
                  ],
                  has('fem') ? 3 : 2.6,
                  sp.cheek || (has('fem') ? '#ff5f7738' : '#ff6a4d1f')
                ))
            + (sp.beard || '')
            + (has('beard')
              ? P('M17.500 33c1 23 28 23 29 0-3 5-6 5-9 4.500q-5.500-2-11 0c-3 .5-6 .5-9-4.500z', id === 'karl' ? '#b9bec0' : f.bc || H)
                + L('M23 44q3 3.500 6 4.300', '#fff2', 1.2)
              : '')
            + mouths
            + (sp.fang || '')
            + (sp.stache || '')
            + (has('mustache')
              ? P('M32 37c-4-2-8 0-10 4 4 1 8 0 10-2 2 2 6 3 10 2-2-4-6-6-10-4z', f.bc || H, 'stroke="#0002" stroke-width=".6"')
              : '')
            + (sp.nose === 0
              ? ''
              : L('M31.700 33.800q-2 3.300-.5 3.900 1.200.5 2.500 0', '#00000040', 1.2) + L('M32.600 31.500v3.500', '#ffffff40', 1.1))
            + (has('freckles')
              ? dots(
                  [
                    [23, 37],
                    [25.5, 38],
                    [39, 38],
                    [41.5, 37]
                  ],
                  0.8,
                  '#b9683f'
                )
              : '')
            + extras.replace(/<path class="lx red".*$/, '')
            + looks
            + (has('glasses')
              ? G + '<circle cx="25.500" cy="32" r="5.300"/><circle cx="38.500" cy="32" r="5.300"/><path d="M30.800 32h2.400"/></g>' + shine
              : '')
            + (has('monocle')
              ? G.replace('#161616', '#c9a227') + '<circle cx="38.500" cy="32" r="5.300"/><path d="M43 36l3 12" fill="none"/></g>'
              : '')
            + `<g opacity=".17" transform="translate(0 1.300)">${dark(front)}</g>`
            + front
            + (sp.front || '')
            + gloss
            + (o.over ? '' : sp.hat || '')
            + (sp.top || '')
            + (has('phones')
              ? L('M16 33C13 8 51 8 48 33', '#e33d3d', 3)
                + '<rect x="12" y="28" width="6" height="12" rx="3" fill="#e33d3d"/><rect x="46" y="28" width="6" height="12" rx="3" fill="#e33d3d"/>'
              : '')
            + (has('earring')
              ? dots(
                  [
                    [17.5, 40],
                    [46.5, 40]
                  ],
                  1.8,
                  '#f2c14e'
                )
                + dots(
                  [
                    [17, 39.5],
                    [46, 39.5]
                  ],
                  0.6,
                  '#fff'
                )
              : '')
            + (has('crown')
              ? P('M20 18l-2-11 8 6 6-9 6 9 8-6-2 11z', '#f2c14e', 'stroke="#a87c1c" stroke-width="1"') + dots([[32, 14]], 1.6, '#c8202f')
              : '')
            + (o.over || '')
        )
        + (still ? (o.full ? '' : '</svg>') : hand('l') + hand('r', 1) + '</span></span></span>')
      );
    }
    return (
      (o.full ? '' : `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${f.b}"/>`)
      + `${behind}${o.body || P('M8 66c0-14 12-17 24-17s24 3 24 17z', f.c)}${P('M26 44h12v7q-6 5-12 0z', f.k, 'style="filter:brightness(.88)"')}${P(HEAD[f.fs || (has('fem') ? 'weich' : 'oval')] || HEAD.oval, f.k)}`
      + (has('fem')
        ? dots(
            [
              [22.5, 37.5],
              [41.5, 37.5]
            ],
            2.6,
            '#ff6f7d40'
          )
        : '')
      + (has('beard') ? P('M17.500 33c1 23 28 23 29 0-3 5-6 5-9 4.500q-5.500-2-11 0c-3 .5-6 .5-9-4.500z', id === 'karl' ? '#b9bec0' : f.bc || H) : '')
      + mouth
      + (has('mustache') ? P('M32 37c-4-2-8 0-10 4 4 1 8 0 10-2 2 2 6 3 10 2-2-4-6-6-10-4z', f.bc || H, 'stroke="#0002" stroke-width=".6"') : '')
      + L('M32 33l-1.500 4h3', '#0003', 1.3)
      + (has('freckles')
        ? dots(
            [
              [23, 37],
              [25.5, 38],
              [39, 38],
              [41.5, 37]
            ],
            0.8,
            '#b9683f'
          )
        : '')
      + eyes
      + (has('glasses') ? G + '<circle cx="25.500" cy="32" r="5.300"/><circle cx="38.500" cy="32" r="5.300"/><path d="M30.800 32h2.400"/></g>' : '')
      + (has('monocle') ? G.replace('#161616', '#c9a227') + '<circle cx="38.500" cy="32" r="5.300"/><path d="M43 36l3 12" fill="none"/></g>' : '')
      + front
      + (has('phones')
        ? L('M16 33C13 8 51 8 48 33', '#e33d3d', 3)
          + '<rect x="12" y="28" width="6" height="12" rx="3" fill="#e33d3d"/><rect x="46" y="28" width="6" height="12" rx="3" fill="#e33d3d"/>'
        : '')
      + (has('earring')
        ? dots(
            [
              [17.5, 40],
              [46.5, 40]
            ],
            1.8,
            '#f2c14e'
          )
        : '')
      + (has('chain') ? L('M22 52q10 10 20 0', '#f2c14e', 2.4) : '')
      + (has('bow') ? P('M32 55l-7-4v8zM32 55l7-4v8z', '#a3273b') : '')
      + (has('crown')
        ? P('M20 18l-2-11 8 6 6-9 6 9 8-6-2 11z', '#f2c14e', 'stroke="#a87c1c" stroke-width="1"') + dots([[32, 14]], 1.6, '#c8202f')
        : '')
      + (o.over || '')
      + (o.full ? '' : '</svg>')
    );
  }
  // Gegenstände für die Hand
  const PROP = {
    beer: '<path d="M-5.500-15h10v14h-10z" fill="#f2b02e" stroke="#a86a10" stroke-width=".7"/><path d="M4.500-12q5-1 5 3.500t-5 3.500" stroke="#e8eef2" stroke-width="1.800" fill="none"/><path d="M-3-12v9M0-12v9M2.500-12v9" stroke="#fff6" stroke-width="1"/><g fill="#fff"><circle cx="-4" cy="-15.500" r="2.300"/><circle cx="-.5" cy="-16.600" r="2.700"/><circle cx="3.300" cy="-15.500" r="2.300"/></g>',
    cup2: '<path d="M-5.500-18h11v5q0 5-5.500 6-5.500-1-5.500-6z" fill="#f2c14e" stroke="#9a6d12" stroke-width=".7"/><path d="M-5.500-16.500q-4 0-3.500 3t4.500 3M5.500-16.500q4 0 3.500 3t-4.500 3" stroke="#d79a1e" stroke-width="1.400" fill="none"/><path d="M-1.200-7h2.400v3h-2.400zM-4-4h8v2.500h-8z" fill="#d79a1e"/><path d="M-3-16.500v4" stroke="#fff" stroke-width="1.200" stroke-linecap="round"/>',
    cup: '<path d="M-5.500-14h11v7q0 5-5.500 5t-5.500-5z" fill="#f6f3ea" stroke="#9c9685" stroke-width=".8"/><path d="M5.500-12.500q4 0 3.500 3.500t-4 2.800" stroke="#f6f3ea" stroke-width="1.700" fill="none"/><ellipse cx="0" cy="-14" rx="5.500" ry="1.500" fill="#7fa04a" stroke="#9c9685" stroke-width=".6"/><path class="pst" d="M-1.800-17q-1.500-2 0-4M1.800-17q1.500-2 0-4" stroke="#fffb" stroke-width="1.100" fill="none" stroke-linecap="round"/>',
    cake: '<path d="M0 0v-9" stroke="#cfd6da" stroke-width="1.400"/><path d="M-6-9l12-1v-5l-12-3z" fill="#f7d58c" stroke="#a8763a" stroke-width=".7"/><path d="M-6-18l12 3v-2.500q-6-5-12-3.500z" fill="#ff7fa6"/><path d="M-6-13.500l12 1" stroke="#fff" stroke-width="1.300"/><circle cx="-1" cy="-20.500" r="1.900" fill="#d3202f"/>',
    book: '<path d="M0-13q-5-3-10-1v12q5-2 10 1 5-3 10-1v-12q-5-2-10 1z" fill="#fbf7ea" stroke="#7a2f2a" stroke-width="1.300" stroke-linejoin="round"/><path d="M0-13v12M-8-11q3-1 6 .3M-8-8q3-1 6 .3M8-11q-3-1-6 .3M8-8q-3-1-6 .3" stroke="#9a927c" stroke-width=".7" fill="none"/>',
    pen: '<path d="M4 3l-9-15" stroke="#1c2740" stroke-width="2.600" stroke-linecap="round"/><path d="M-5-12l-2.200-3.600 3.500 2.600z" fill="#e6c25a"/><path d="M-1.500-6l2 3.400" stroke="#e6c25a" stroke-width="2.700"/>',
    lens: '<path d="M0 0v-6" stroke="#5a3a1e" stroke-width="2.600" stroke-linecap="round"/><circle cx="0" cy="-12.500" r="6.300" fill="#cfeaff66" stroke="#c9a227" stroke-width="1.700"/><path d="M-3-14.500q1.200-2.300 3.500-2.500" stroke="#fff" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
    pawn: '<path d="M-4.500-2q0-3 2.500-4.500l-.700-4h5.400l-.700 4q2.500 1.500 2.500 4.500z" fill="#23262c" stroke="#8a9099" stroke-width=".7"/><circle cx="0" cy="-13" r="3.600" fill="#23262c" stroke="#8a9099" stroke-width=".7"/><circle cx="-1.200" cy="-14.200" r=".9" fill="#fff9"/>',
    die: '<rect x="-5.500" y="-15" width="11" height="11" rx="2.200" fill="#fff" stroke="#8d8d8d" stroke-width=".7" transform="rotate(12 0 -9)"/><g fill="#c8202f" transform="rotate(12 0 -9)"><circle cx="-2.800" cy="-12.300" r="1.150"/><circle cx="2.800" cy="-12.300" r="1.150"/><circle cx="0" cy="-9.500" r="1.150"/><circle cx="-2.800" cy="-6.700" r="1.150"/><circle cx="2.800" cy="-6.700" r="1.150"/></g>',
    gem: '<path d="M-7-12l3-4.500h8l3 4.500-7 9.500z" fill="#7fe3ff" stroke="#2b8fc0" stroke-width=".8" stroke-linejoin="round"/><path d="M-7-12h14M-3-12l3 9.500 3-9.500-3-4.500z" stroke="#fff" stroke-width=".7" fill="none"/><path class="pst" d="M6-18v4M4-16h4" stroke="#fff" stroke-width="1"/>',
    chart:
      '<rect x="-7.500" y="-17" width="15" height="14" rx="1" fill="#fff" stroke="#8b949b" stroke-width=".7" transform="rotate(-6 0 -10)"/><path d="M-5.500-6l3.500-3 2.500 2 5-6.500" stroke="#1d8a4a" stroke-width="1.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M3-14l3.200-.3.300 3.100" stroke="#1d8a4a" stroke-width="1.300" fill="none"/>',
    rose: '<path d="M0 0v-9" stroke="#3b8a4a" stroke-width="1.500"/><g fill="#ff9ec4" stroke="#d65f90" stroke-width=".5"><circle cx="0" cy="-15.500" r="3"/><circle cx="-3.600" cy="-12.800" r="3"/><circle cx="3.600" cy="-12.800" r="3"/><circle cx="-2.200" cy="-8.900" r="3"/><circle cx="2.200" cy="-8.900" r="3"/></g><circle cx="0" cy="-12" r="2" fill="#ffd84d"/>',
    glass:
      '<path d="M-5-16h10l-4.200 7v5h2.200v1.200h-6v-1.200h2.200v-5z" fill="#e8f6ffb0" stroke="#d9e6ee" stroke-width=".7"/><path d="M-3.600-13.800h7.200l-3 5h-1.200z" fill="#ffb63d"/><circle cx="3" cy="-16.500" r="1.500" fill="#d3202f"/>',
    chip: '<circle cx="0" cy="-8.500" r="5.600" fill="#c8202f" stroke="#fff" stroke-width="1.800" stroke-dasharray="2.600 1.800"/><circle cx="0" cy="-8.500" r="3.100" fill="#c8202f" stroke="#fffa" stroke-width=".6"/>',
    hanky: '<path d="M-6-3q-3-7 1-11 3 3 5-1 3 4 6 1 2 6-1 11z" fill="#fff" stroke="#b9c4cc" stroke-width=".7"/>'
  };
  /* Eigener Avatar mit gekaufter Kleidung */
  const CAP = (c, peak, sign = '') =>
    `<path d="M16 25c0-18 32-18 32 0z" fill="${c}"/><path d="M14 24.500h34q6 1 7 4-20-2-41 0z" fill="${peak}"/>${sign}`;
  const CROWN = (c, gem) =>
    `<path d="M18 21l-3-14 9 7 8-11 8 11 9-7-3 14z" fill="${c}" stroke="#0004" stroke-width="1"/><rect x="18" y="18.500" width="28" height="4" rx="1" fill="${c}" stroke="#0003"/><g fill="${gem}"><circle cx="32" cy="14" r="2.200"/><circle cx="23.500" cy="17" r="1.500"/><circle cx="40.500" cy="17" r="1.500"/></g>`;
  const HAT = {
    cap_black: CAP('#22252a', '#101215', '<path d="M29 17l3-4 3 4-3 4z" fill="#fff"/>'),
    cap_red: CAP('#d7263d', '#8f1323', '<path d="M26 18h12" stroke="#fff" stroke-width="2.500"/>'),
    cap_mono: CAP(
      '#8a6a45',
      '#4c3722',
      '<g fill="#f0d9a8"><path d="M30 13h4l-2 6z"/><circle cx="23" cy="20" r="1.200"/><circle cx="41" cy="20" r="1.200"/><circle cx="32" cy="22" r="1.200"/></g>'
    ),
    cap_gold: CAP('#f2c14e', '#a87c1c', '<path d="M29 12h6l-3 9z" fill="#7a5510"/>'),
    fedora:
      '<path d="M19 21c0-16 5-15 13-12 8-3 13-4 13 12z" fill="#5b4636"/><path d="M19 18.500h26v4H19z" fill="#1d1410"/><ellipse cx="32" cy="23" rx="22" ry="4" fill="#6d5442"/>',
    tophat:
      '<path d="M21 3h22l-1.500 19h-19z" fill="#17181c"/><path d="M22 16h20l-.4 5H22.400z" fill="#8c1c24"/><ellipse cx="32" cy="22.500" rx="19" ry="3.600" fill="#22242a"/>',
    bucket:
      '<path d="M17 21q-5 30 15 30t15-30" stroke="#aeb8bf" stroke-width="1.300" fill="none"/><path d="M17 23L20.500 3h23L47 23q-15 5-30 0z" fill="#2f86c9"/><path d="M17 23L20.500 3h6l-2 21.500q-4-.4-7.500-1.500z" fill="#fff" fill-opacity=".35"/><path d="M16.500 23.500q15.500 5 31 0l-.6-3.500q-15 5-29.800 0z" fill="#1d659d"/><ellipse cx="32" cy="3.200" rx="11.500" ry="2" fill="#57a7e2"/>',
    cone: '<path d="M29 0h6l8.500 22h-23z" fill="#ff6f1f"/><path d="M27 6h10l2 5.500H25zM23.500 15h17l1.800 4.500H21.700z" fill="#fff"/><path d="M29 0h2.500L27 22h-6.500z" fill="#fff" fill-opacity=".3"/><path d="M12 21.500h40l2 4.500H10z" fill="#e2560c"/>',
    shower:
      '<path d="M14 24C9-2 55-2 50 24q-18 5-36 0z" fill="#ff9ec7"/><path d="M19 19C17 6 27 3 31 3" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="25" cy="15" r="1.800"/><circle cx="33" cy="10" r="1.800"/><circle cx="41" cy="15" r="1.800"/><circle cx="33" cy="19" r="1.800"/></g><path d="M12.500 25q2.500-4 5 0 2.500-4 5 0 2.500-4 5 0 2.500-4 5 0 2.500-4 5 0 2.500-4 5 0 2.500-4 5 0 2.500-4 4 0-19 6-39 0z" fill="#ffd0e4" stroke="#e57fae" stroke-width=".7"/>',
    party:
      '<path d="M18.500 22q-4 27 13.500 27t13.500-27" stroke="#fff" stroke-opacity=".75" stroke-width=".8" fill="none"/><path d="M32 2l10 20q-10 3.500-20 0z" fill="#7a4be0"/><path d="M29.700 6.500l7 4.500 2 4-11-5zM25.500 15l16 6-.5 1.300q-3 .9-6 1.100L23.800 18.500z" fill="#ffd23f"/><circle cx="32" cy="2.800" r="3.200" fill="#ff5c8a"/><g fill="#fff"><circle cx="31" cy="1.600" r=".9"/></g>',
    sieve:
      '<path d="M9 21h7M48 21h7" stroke="#7b868e" stroke-width="3.500" stroke-linecap="round"/><path d="M14.500 22C14-2 50-2 49.500 22q-17.500 5.500-35 0z" fill="#b9c3ca"/><path d="M18.500 19C18 8 25 4 30 3.500" stroke="#fff" stroke-opacity=".8" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="#4b555c"><circle cx="25" cy="10" r="1.200"/><circle cx="32" cy="8" r="1.200"/><circle cx="39" cy="10" r="1.200"/><circle cx="21.500" cy="16" r="1.200"/><circle cx="28.500" cy="15" r="1.200"/><circle cx="35.500" cy="15" r="1.200"/><circle cx="42.500" cy="16" r="1.200"/></g><path d="M13 22.500q19 6.500 38 0" stroke="#7b868e" stroke-width="2.600" fill="none" stroke-linecap="round"/>',
    viking:
      '<path d="M18 21C7 21 3 10 7 1c2 7 7 9 13 10zM46 21c11 0 15-11 11-20-2 7-7 9-13 10z" fill="#f3ead4" stroke="#a8966c" stroke-width=".9"/><path d="M16 23C15-1 49-1 48 23q-16 5-32 0z" fill="#8d99a3"/><path d="M20 18C20 8 26 5 29 5" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M29.500 4.500h5V24h-5zM15 20q17 5.500 34 0v4.500q-17 5.500-34 0z" fill="#f2c14e" stroke="#9a6d12" stroke-width=".7"/><g fill="#8a5f0c"><circle cx="20" cy="23.700" r=".9"/><circle cx="26" cy="24.800" r=".9"/><circle cx="38" cy="24.800" r=".9"/><circle cx="44" cy="23.700" r=".9"/></g>',
    foil: '<path d="M14 24L33 0l17 24q-18 6-36 0z" fill="#c9d1d6"/><path d="M33 0l4 25 13-1zM20 17l9 9-15-2zM33 0l-6 16 8 10z" fill="#fff" fill-opacity=".6"/><path d="M14 24L33 0l17 24q-18 6-36 0z" fill="none" stroke="#7d8a92"/>',
    paper:
      '<path d="M10 23L32 3l22 20q-22 7-44 0z" fill="#efeadd" stroke="#a79f8b"/><path d="M32 3v23" stroke="#a79f8b"/><path d="M22 17h8M19 20h11M36 14h6M36 17h9M36 20h11" stroke="#6a6557" stroke-width="1.200"/><path d="M10 23q22 7 44 0l-2-4q-20 6-40 0z" fill="#d9d2bf" stroke="#a79f8b" stroke-width=".7"/>',
    pot: '<path d="M15 8h34v13q-17 6-34 0z" fill="#8f9aa3"/><path d="M15 8h7v15q-4-.6-7-2z" fill="#fff" fill-opacity=".45"/><ellipse cx="32" cy="8" rx="17" ry="3" fill="#c4ccd2"/><path d="M49 12h12" stroke="#2a2f33" stroke-width="4" stroke-linecap="round"/><path d="M13 22q19 7 38 0" stroke="#5d676f" stroke-width="2" fill="none"/>',
    boss_hat:
      '<path d="M20 21c0-18 6-15 12-13 6-2 12-5 12 13z" fill="#f2c14e"/><path d="M20 20q12 5 24 0v5H20z" fill="#5a3305"/><path d="M6 19c9 7 43 7 52 0-3 11-49 11-52 0z" fill="#d79a1e"/><path d="M20 19q12 5 24 0v3q-12 4-24 0z" fill="#5a3305"/><path d="M32 9l1.500 3.500 3.500.5-2.500 2.500.5 3.500-3-2-3 2 .5-3.500L27 13l3.500-.5z" fill="#fff6cf"/>',
    beanie_grey:
      '<path d="M15 24C14 2 50 2 49 24z" fill="#7d858c"/><path d="M14 20h36v5H14z" fill="#5f666c"/><path d="M19 9v12M24 6v15M29 5v16M35 5v16M40 6v15M45 9v12" stroke="#0002" stroke-width="1.300"/><circle cx="32" cy="3" r="3.200" fill="#c9ced2"/>',
    bandana:
      '<path d="M15 24C15 6 49 6 49 24q-17 3-34 0z" fill="#c8202f"/><path d="M48 22l8 3-6 4z" fill="#a51826"/><g fill="#fff"><circle cx="22" cy="17" r="1.100"/><circle cx="29" cy="13" r="1.100"/><circle cx="36" cy="13" r="1.100"/><circle cx="43" cy="17" r="1.100"/><circle cx="32" cy="19" r="1.100"/></g>',
    beret:
      '<ellipse cx="29" cy="17" rx="19" ry="8" fill="#141518"/><path d="M15 21q17 6 34 0v3q-17 5-34 0z" fill="#0b0b0d"/><path d="M29 9l1-4" stroke="#141518" stroke-width="2"/><path d="M15 15q8-6 18-6" stroke="#fff" stroke-opacity=".15" stroke-width="2" fill="none"/>',
    cap_blue: CAP('#1b2c5c', '#0e1838', '<path d="M27 18l5-6 5 6" stroke="#f2c14e" stroke-width="2" fill="none"/>'),
    cowboy:
      '<path d="M20 21c0-16 6-13 12-11 6-2 12-5 12 11z" fill="#8a5a2b"/><path d="M20 19q12 4 24 0v5H20z" fill="#2b1a0c"/><path d="M5 18c10 8 44 8 54 0-3 11-51 11-54 0z" fill="#6d4420"/><path d="M20 18q12 4 24 0v3q-12 4-24 0z" fill="#2b1a0c"/>',
    panama:
      '<path d="M20 21c0-13 6-12 12-11 6-1 12-2 12 11z" fill="#efe3c2"/><path d="M20 17.500h24v4H20z" fill="#1d1d1f"/><ellipse cx="32" cy="22.500" rx="21" ry="3.800" fill="#e2d3ab"/><path d="M22 14h20M21 11h22" stroke="#cdbb8a" stroke-width=".6"/>',
    spuernase:
      '<path d="M18 23Q15 3 32 2.500 49 3 46 23q-14-5-28 0z" fill="#a9854f" stroke="#5d4322" stroke-width=".9"/><path d="M22 6.500q-3 8-2 15M28 3.500q-2 9-1.500 16.500M36 3.500q2 9 1.500 16.500M42 6.500q3 8 2 15M18 10q14-4 28 0M17.200 16q14.800-4.500 29.600 0" stroke="#7d5c2f" stroke-width="1.100" fill="none"/><path d="M20 9.500q12-3.500 24 0M19.500 13.500q12.500-4 25 0" stroke="#d9bd86" stroke-width=".7" fill="none"/><path d="M12 25.500q20-10.500 40 0-2 3.500-6 1.500-14-5.500-28 0-4 2-6-1.500z" fill="#8f6d3c" stroke="#5d4322" stroke-width=".9" stroke-linejoin="round"/><path d="M23 4.500q-7 1-7 11 5-1 8-7zM41 4.500q7 1 7 11-5-1-8-7z" fill="#b8945a" stroke="#5d4322" stroke-width=".8" stroke-linejoin="round"/><path d="M32 3.500q-6-6-8-1.500 1 4.500 8 1.500 6-6 8-1.500-1 4.500-8 1.500z" fill="#6b3a1e" stroke="#3a1d0c" stroke-width=".7" stroke-linejoin="round"/><circle cx="32" cy="3.300" r="1.500" fill="#3a1d0c"/>',
    fedora_red:
      '<path d="M19 21c0-16 5-15 13-12 8-3 13-4 13 12z" fill="#7a1022"/><path d="M19 18.500h26v4H19z" fill="#f2c14e"/><ellipse cx="32" cy="23" rx="22" ry="4" fill="#5d0c19"/><path d="M23 13q4-6 9-4" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"/>',
    tophat_gold:
      '<path d="M21 3h22l-1.500 19h-19z" fill="#e0ab36"/><path d="M24 4h4l-1 17h-3z" fill="#fff" fill-opacity=".35"/><path d="M22 16h20l-.4 5H22.400z" fill="#17181c"/><ellipse cx="32" cy="22.500" rx="19" ry="3.600" fill="#c48f20"/>',
    crown_ruby: CROWN('#e9e4da', '#d1123f') + '<path d="M16 21h32" stroke="#d1123f" stroke-width="1.400"/>',
    halo: '<ellipse cx="32" cy="5" rx="15" ry="4" fill="none" stroke="#fff6c4" stroke-width="3"/><ellipse cx="32" cy="5" rx="15" ry="4" fill="none" stroke="#ffd24d" stroke-width="1.200"/><path d="M14 2l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM51 1l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff"/>',
    crown_gold: CROWN('#f2c14e', '#c8202f'),
    crown_diamond: CROWN('#d9f4ff', '#59c8f5') + '<path d="M12 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM52 4l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#fff"/>'
  };
  const lens = (c, rim, d = 'M19 29h11v3c0 5-9 6-11 0zM34 29h11v3c-2 6-11 5-11 0z') =>
    `<path d="${d}" fill="${c}" stroke="${rim}" stroke-width="1.400"/><path d="M30 30h4M19 30l-3-1M45 30l3-1" stroke="${rim}" stroke-width="1.500"/>`;
  const GLASS = {
    dive: '<path d="M43 44q9 1 9-8V9" stroke="#f29f05" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M52 14V9" stroke="#e0283a" stroke-width="3.400" stroke-linecap="round"/><path d="M19 25.500h26q3 0 3 3.500v4q0 6-6 6h-4.500L35 35.500h-6L26.500 39H22q-6 0-6-6v-4q0-3.500 3-3.500z" fill="#8fe0f5" fill-opacity=".62" stroke="#f29f05" stroke-width="2.400"/><path d="M20 32l4-4M37 32l4-4" stroke="#fff" stroke-width="1.600" stroke-linecap="round"/>',
    sleep:
      '<path d="M16.500 27.500q15.500-4 31 0 1.500 11-7.500 11.500-5.500 0-8-4.500-2.500 4.500-8 4.500-9-.5-7.500-11.500z" fill="#5d45a5" stroke="#3b2a73"/><path d="M20.500 31q4 4 8 0M35.500 31q4 4 8 0M21.500 33.500l-1 1.500M24.500 34.200v1.800M27.500 33.500l1 1.500M36.500 33.500l-1 1.500M39.500 34.200v1.800M42.500 33.500l1 1.500" stroke="#fff" stroke-width="1.200" fill="none" stroke-linecap="round"/>',
    cucumber:
      '<g fill="#d8efb0" stroke="#3f8f3a" stroke-width="2"><circle cx="25.500" cy="32" r="5.400"/><circle cx="38.500" cy="32" r="5.400"/></g><g fill="#8fbf5e"><path d="M25.500 28.800l.8 2h-1.600zM25.500 35.200l.8-2h-1.600zM22.300 32l2-.8v1.600zM28.700 32l-2-.8v1.600zM38.500 28.800l.8 2h-1.600zM38.500 35.200l.8-2h-1.600zM35.300 32l2-.8v1.600zM41.700 32l-2-.8v1.600z"/></g>',
    pixel:
      '<path d="M15 27h34v3h-1.500v2.500H46V35h-2v2h-7v-2h-2v-2.500h-1.500V30h-3v2.500H29V35h-2v2h-7v-2h-2v-2.500h-1.500V30H15z" fill="#0b0b0d"/><path d="M19 30h2.200v2H19zM21.200 32h2.200v2h-2.200zM23.400 30h2.200v2h-2.200zM36.500 30h2.200v2h-2.200zM38.700 32h2.200v2h-2.200zM40.900 30h2.200v2h-2.200z" fill="#fff"/>',
    tape: '<g fill="#ffffff38" stroke="#161616" stroke-width="2"><circle cx="25" cy="32" r="5.700"/><circle cx="39" cy="32" r="5.700"/></g><path d="M29 29.500l6 1v3.500l-6-1z" fill="#f6f1e2" stroke="#b9b29c" stroke-width=".6"/><path d="M44 28l5-1.500v3l-5 1.200z" fill="#f6f1e2"/>',
    card3d:
      '<path d="M16 27h32v9h-12l-4-4-4 4H16z" fill="#f7f5ee" stroke="#b9b5a8"/><path d="M19 29h9v5h-9z" fill="#e0282ecc"/><path d="M36 29h9v5h-9z" fill="#1c6fe0cc"/>',
    boss_mask:
      '<path d="M17 27q7.500-3 15 1 7.500-4 15-1v5q-2 6-9 5.500-4-.5-6-4.500-2 4-6 4.500-7 .5-9-5.500z" fill="#dfe5ea" stroke="#7c8790"/><ellipse cx="25" cy="32" rx="3.400" ry="2.200" fill="#1a1f24"/><ellipse cx="39" cy="32" rx="3.400" ry="2.200" fill="#1a1f24"/>',
    nerd: '<g fill="#ffffff22" stroke="#111" stroke-width="2.400"><rect x="18.500" y="27.500" width="12" height="9" rx="1.500"/><rect x="33.500" y="27.500" width="12" height="9" rx="1.500"/></g><path d="M30.500 31h3" stroke="#111" stroke-width="2"/>',
    cateye: lens('#ff7ab6aa', '#e0408a', 'M17 28l13 1v3c0 5-9 6-11 0zM47 28l-13 1v3c0 5 9 6 11 0z'),
    heart:
      '<g fill="#ff2e63" stroke="#a5103a" stroke-width="1"><path d="M25 37l-6-6a3.500 3.500 0 016-4 3.500 3.500 0 016 4z"/><path d="M39 37l-6-6a3.500 3.500 0 016-4 3.500 3.500 0 016 4z"/></g><path d="M31 30h2" stroke="#a5103a" stroke-width="1.500"/>',
    sport:
      '<path d="M16 29q16-4 32 0l-1 4q-4 4-9 3l-3-3h-6l-3 3q-5 1-9-3z" fill="#ff5a1f" stroke="#7a2a0a"/><path d="M19 31q6-2 11 0M35 31q6-2 11 0" stroke="#ffd257" stroke-width="1.200" fill="none"/>',
    monocle:
      '<circle cx="39" cy="32" r="5.600" fill="#ffffff2a" stroke="#d79a1e" stroke-width="1.800"/><path d="M44 35q4 8 1 16" stroke="#d79a1e" stroke-width=".8" fill="none"/><path d="M36 29l3-1" stroke="#fff" stroke-width="1.300"/>',
    star: '<g fill="#ffd23f" stroke="#a87c1c" stroke-width=".9"><path d="M25 25.500l2 4.300 4.600.5-3.400 3.200 1 4.600-4.200-2.400-4.200 2.400 1-4.600-3.400-3.200 4.600-.5z"/><path d="M39 25.500l2 4.300 4.600.5-3.400 3.200 1 4.600-4.200-2.400-4.200 2.400 1-4.600-3.400-3.200 4.600-.5z"/></g>',
    mirror:
      lens('#7fd6ff', '#c0c8cf')
      + '<path d="M20 30l4-1.500M35 30l4-1.500" stroke="#fff" stroke-width="1.600"/><path d="M19 33q5 2 10-1M34 33q5 2 10-1" stroke="#ff7ab6" stroke-width="1" fill="none"/>',
    laser:
      '<path d="M15 27h34v5q-17 6-34 0z" fill="#ff1f4b" stroke="#80001a"/><path d="M17 29h30" stroke="#fff" stroke-width="1.300"/><path d="M15 30H2M49 30h13" stroke="#ff1f4b" stroke-width="1" opacity=".7"/>',
    glasses_ruby: lens('#d1123fdd', '#f9dd83') + '<path d="M22 31l3-1M37 31l3-1" stroke="#fff" stroke-width="1.500"/>',
    shades_gold:
      lens('#1a1205', '#f2c14e', 'M18.500 28.500h11.500c1 8-9 11-11.500 0zM34 28.500h11.500c-2.500 11-12.500 8-11.500 0z')
      + '<path d="M20.500 30l3-1M36 30l3-1" stroke="#ffe58f" stroke-width="1.400"/>',
    shades: lens('#0c0d0f', '#0c0d0f'),
    aviator: lens('#8a5a12cc', '#f2c14e', 'M18.500 28.500h11.500c1 8-9 11-11.500 0zM34 28.500h11.500c-2.500 11-12.500 8-11.500 0z'),
    visor: '<path d="M16 27h32v5q-16 6-32 0z" fill="#12e2c8" stroke="#0a7f78"/><path d="M18 29h28" stroke="#fff" stroke-width="1.300" opacity=".8"/>',
    round:
      '<g fill="#ffb34799" stroke="#33261a" stroke-width="1.500"><circle cx="25" cy="32" r="5.600"/><circle cx="39" cy="32" r="5.600"/><path d="M30.600 32h2.800"/></g>',
    glasses_diamond: lens('#bdeeffdd', '#fff') + '<path d="M22 31l3-1M37 31l3-1" stroke="#fff" stroke-width="1.500"/>',
    pro: lens('#1b3f77cc', '#5fd38a') + '<path d="M21 31.500h6M37 31.500h6" stroke="#5fd38a" stroke-width="1"/>'
  };
  const TIE = c => `<path d="M30.500 52h3l1.300 9-2.800 4-2.800-4z" fill="${c}"/>`,
    BOWTIE = c => `<path d="M32 54l-6-3v6zM32 54l6-3v6z" fill="${c}"/>`,
    GLINT = '<path d="M17 58l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM46 55l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff"/>';
  // [Jacke, Revers, Krawatte oder Fliege, Hose, Schuhe, Glanz, eigenes Vorderteil statt Hemd und Revers]
  const SUITS = {
    bag: [
      '#2c2f35',
      '#2c2f35',
      '',
      '#3d5a86',
      '#f4f1ea',
      '',
      '<path d="M23 49q9 7 18 0l3 4q-12 9-24 0z" fill="#17191d"/><path d="M23.500 51.500q8.500 7 17 0M36 55l3 7M37.500 54.500l6 5" stroke="#ffd23f" stroke-width="1.600" fill="none" stroke-linecap="round"/><path d="M22 61l4 7-3 9M43 64l-4 6 2 10M31 63l2 8-3 10" stroke="#fff" stroke-opacity=".4" stroke-width="1.200" fill="none" stroke-linecap="round"/>'
    ],
    box: [
      '#f4f1ea',
      '#f4f1ea',
      '',
      '#3d5a86',
      '#f4f1ea',
      '',
      '<path d="M14 54h36v31H14z" fill="#c99b62" stroke="#8d6637"/><path d="M14 54l6-4h24l6 4z" fill="#b08048" stroke="#8d6637" stroke-width=".8"/><path d="M29 54h6v31h-6z" fill="#ead7ad"/><path d="M21 66v10M18.500 69l2.500-3.500 2.500 3.500M43 66v10M40.500 69l2.500-3.500 2.500 3.500" stroke="#6b4a22" stroke-width="1.500" fill="none"/><path d="M14 54h36v3H14z" fill="#0002"/>'
    ],
    pyjama: [
      '#86aee0',
      '#86aee0',
      '',
      '#86aee0',
      '#f2a0b5',
      '',
      '<path d="M26 49l6 8 6-8q-6-1.500-12 0z" fill="#fff"/><path d="M25.500 48.500l6.500 9-6 2-4-8.500zM38.500 48.500l-6.500 9 6 2 4-8.500z" fill="#dbe8f8" stroke="#0002" stroke-width=".7"/><path d="M32 58v27" stroke="#5c83b5" stroke-width=".9"/><path d="M23 62l.7 1.300 1.500.2-1.100 1 .3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1 1.500-.2z" fill="#fff6b8"/><path d="M41 64l.7 1.300 1.500.2-1.100 1 .3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1 1.500-.2z" fill="#fff6b8"/><path d="M26 73l.7 1.300 1.500.2-1.100 1 .3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1 1.500-.2z" fill="#fff6b8"/><path d="M39 75l.7 1.300 1.500.2-1.100 1 .3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1 1.500-.2z" fill="#fff6b8"/><path d="M21 81l.7 1.300 1.500.2-1.100 1 .3 1.500-1.400-.7-1.400.7.3-1.500-1.100-1 1.500-.2z" fill="#fff6b8"/>'
    ],
    knit: [
      '#b5342d',
      '#b5342d',
      '',
      '#4a4f57',
      '#6b4a2b',
      '',
      '<path d="M24.500 49q7.500 8 15 0l1.500 2.500q-9 9-18 0z" fill="#8d231d"/><path d="M17 63l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3" stroke="#fff" stroke-width="1.700" fill="none"/><path d="M17 68h30" stroke="#2f8f5b" stroke-width="2.400"/><path d="M17 75l3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 2.500 3" stroke="#f2c14e" stroke-width="1.700" fill="none"/><path d="M18 82q14 3 28 0" stroke="#8d231d" stroke-width="3" fill="none"/>'
    ],
    vest: [
      '#59636b',
      '#59636b',
      '',
      '#2d3a4d',
      '#8a5a2b',
      '',
      '<path d="M26 49q6 5 12 0" stroke="#0004" stroke-width="1.500" fill="none"/><path d="M20 51.500l5-2.500 7 13 7-13 5 2.500 2.500 4-1 30q-13.500 3-27 0l-1-30z" fill="#ff7a12"/><path d="M18 68h28.500v4.500H18zM18.300 77h28v4.500h-28z" fill="#eaf6b0"/><path d="M32 62v24" stroke="#a8480a" stroke-width="1"/>'
    ],
    hawaii: [
      '#12a39a',
      '#12a39a',
      '',
      '#e8d9b5',
      '#8a5a2b',
      '',
      '<path d="M26 49l6 10 6-10q-6-1.500-12 0z" fill="#fff"/><path d="M25.500 48.500l6.500 11-7 2-4.500-10zM38.500 48.500l-6.500 11 7 2 4.500-10z" fill="#2cc4b8" stroke="#0002" stroke-width=".7"/><path d="M32 60v25" stroke="#0b736d" stroke-width=".9"/><g fill="#ff6f91"><circle cx="22.5" cy="64.3" r="1.500"/><circle cx="24.2" cy="65.7" r="1.500"/><circle cx="23.5" cy="67.6" r="1.500"/><circle cx="21.5" cy="67.6" r="1.500"/><circle cx="20.8" cy="65.7" r="1.500"/></g><circle cx="22.5" cy="66" r="1" fill="#ffd23f"/><g fill="#fff"><circle cx="41" cy="67.3" r="1.500"/><circle cx="42.7" cy="68.7" r="1.500"/><circle cx="42" cy="70.6" r="1.500"/><circle cx="40" cy="70.6" r="1.500"/><circle cx="39.3" cy="68.7" r="1.500"/></g><circle cx="41" cy="69" r="1" fill="#ffd23f"/><g fill="#ffb13d"><circle cx="26.5" cy="76.3" r="1.500"/><circle cx="28.2" cy="77.7" r="1.500"/><circle cx="27.5" cy="79.6" r="1.500"/><circle cx="25.5" cy="79.6" r="1.500"/><circle cx="24.8" cy="77.7" r="1.500"/></g><circle cx="26.5" cy="78" r="1" fill="#ffd23f"/><g fill="#ff6f91"><circle cx="39" cy="79.3" r="1.500"/><circle cx="40.7" cy="80.7" r="1.500"/><circle cx="40" cy="82.6" r="1.500"/><circle cx="38" cy="82.6" r="1.500"/><circle cx="37.3" cy="80.7" r="1.500"/></g><circle cx="39" cy="81" r="1" fill="#ffd23f"/>'
    ],
    space: [
      '#eef2f5',
      '#eef2f5',
      '',
      '#e3e9ed',
      '#7d8a92',
      '',
      '<path d="M20 52q12 9 24 0v-3.500q-12 8-24 0z" fill="#9aa7b0" stroke="#5f6c75" stroke-width=".8"/><path d="M24 65h16v10H24z" fill="#c9d2d8" stroke="#87939b" stroke-width=".8"/><circle cx="27.500" cy="68.500" r="1.500" fill="#e0283a"/><circle cx="32" cy="68.500" r="1.500" fill="#f2c14e"/><circle cx="36.500" cy="68.500" r="1.500" fill="#3fbf6f"/><path d="M26 72.500h12" stroke="#3a4a55" stroke-width="1.400"/><path d="M19 58l5 2M45 58l-5 2" stroke="#ff7a12" stroke-width="2"/><path d="M18 81q14 3.500 28 0" stroke="#9aa7b0" stroke-width="2.200" fill="none"/>'
    ],
    suit_navy: ['#1d2d52', '#2a3d6b', TIE('#c8a24a'), '#d8cfb8', '#5a3a1e'],
    suit_brown: ['#7a5232', '#8f6542', TIE('#2f5a3a'), '#4a3826', '#2a1a10'],
    suit_check: [
      '#6b6e74',
      '#4b4e54',
      TIE('#c8202f'),
      '#55585e',
      '#0b0b0d',
      '<path d="M16 58h32M16 66h32M16 74h32M22 50v35M42 50v35" stroke="#0003" stroke-width="1"/>'
    ],
    suit_green: ['#0f6b4a', '#094a33', TIE('#f2c14e'), '#0a4d36', '#0b0b0d'],
    suit_pink: ['#e86fa3', '#f6a6c8', BOWTIE('#2a0e1c'), '#d75b91', '#f4f1ea'],
    suit_purple: ['#4b1f78', '#2a0f47', BOWTIE('#f2c14e'), '#2e1250', '#0b0b0d', GLINT],
    suit_tux: ['#f7f4ec', '#1b1d22', BOWTIE('#111'), '#1b1d22', '#0b0b0d'],
    suit_noir: ['#121317', '#d4a62e', BOWTIE('#d4a62e'), '#0d0e11', '#d4a62e', GLINT],
    suit_ruby: ['#a3102f', '#f2c14e', BOWTIE('#2a0610'), '#6e0a20', '#f2c14e', GLINT],
    suit_galaxy: [
      '#24124d',
      '#6f4be0',
      BOWTIE('#fff'),
      '#150a30',
      '#b9a6ff',
      '<path d="M18 57l.8 1.600 1.700.3-1.300 1.100.4 1.700-1.600-.9-1.500.9.300-1.700-1.200-1.100 1.700-.3zM45 63l.6 1.200 1.300.2-1 .9.3 1.300-1.200-.7-1.200.7.3-1.300-1-.9 1.300-.2zM24 75l.5 1 1 .2-.7.7.2 1-.9-.5-.9.5.2-1-.8-.7 1.100-.2zM41 78l.5 1 1 .2-.7.7.2 1-.9-.5-.9.5.2-1-.8-.7 1.100-.2z" fill="#fff"/>'
    ],
    robe: ['#79add3', '#d3e8f6', '<path d="M25 63h14" stroke="#f6fbff" stroke-width="3"/>', '#e8dccb', '#d9827a'],
    boss_suit: ['#dfe6ea', '#ffffff', BOWTIE('#20306e'), '#c3ced5', '#0b0b0d', GLINT],
    suit_black: ['#1b1d22', '#2c2f36', TIE('#8c1c24'), '#15171b', '#0b0b0d'],
    suit_grey: ['#6c757d', '#858e96', TIE('#1c3f77'), '#5b646b', '#3a2a1c'],
    suit_white: ['#f1ede2', '#fffdf6', TIE('#3aa6a0'), '#e4dfd1', '#9a6b3f'],
    suit_velvet: ['#6d1023', '#1c0509', BOWTIE('#111'), '#17090c', '#0b0b0d'],
    suit_royal: ['#1f3fae', '#0d1c57', BOWTIE('#0a0f2a'), '#152c80', '#0b0b0d'],
    suit_gold: ['#e0ab36', '#f9dd83', BOWTIE('#3a2a05'), '#c48f20', '#f9dd83', GLINT],
    suit_diamond: ['#a9dff2', '#e8faff', BOWTIE('#2a6f8f'), '#8fcbe2', '#ffffff', GLINT]
  };
  const NECK =
    (c, more = '') =>
    k =>
      `<path d="M23 49.500q4 7 9 7t9-7q-9-3-18 0z" fill="${k}"/>${more}`;
  const OPEN = (inner, more = '') =>
    `<path d="M26 49l6 3 6-3 1 37h-14z" fill="${inner}"/><path d="M26 49l-1 37M38 49l1 37" stroke="#0004" stroke-width="1"/>${more}`;
  Object.assign(SUITS, {
    dress_red: [
      '#c8202f',
      '',
      '',
      '#c8202f',
      '#111',
      '',
      NECK('', '<path d="M22 50l2 6M42 50l-2 6" stroke="#8f1323" stroke-width="1.200"/>'),
      'dress'
    ],
    dress_flower: [
      '#5fb4d6',
      '',
      '',
      '#5fb4d6',
      '#f4f1ea',
      '',
      NECK(
        '',
        '<g fill="#fff"><circle cx="22" cy="64" r="1.600"/><circle cx="40" cy="60" r="1.600"/><circle cx="30" cy="74" r="1.600"/><circle cx="43" cy="76" r="1.600"/></g><g fill="#ffd23f"><circle cx="22" cy="64" r=".6"/><circle cx="40" cy="60" r=".6"/><circle cx="30" cy="74" r=".6"/><circle cx="43" cy="76" r=".6"/></g>'
      ),
      'dress'
    ],
    dress_black: [
      '#15161a',
      '',
      '',
      '#15161a',
      '#15161a',
      '',
      NECK('', '<path d="M23 50q9 8 18 0" stroke="#f2f2f2" stroke-width=".9" stroke-dasharray=".1 1.800" stroke-linecap="round" fill="none"/>'),
      'dress'
    ],
    dress_sequin: [
      '#d9a02b',
      '',
      '',
      '#d9a02b',
      '#7a5510',
      '',
      NECK(
        '',
        '<g fill="#fff8"><circle cx="21" cy="58" r=".9"/><circle cx="27" cy="63" r=".9"/><circle cx="35" cy="60" r=".9"/><circle cx="42" cy="66" r=".9"/><circle cx="24" cy="72" r=".9"/><circle cx="33" cy="77" r=".9"/><circle cx="40" cy="73" r=".9"/></g>'
          + GLINT
      ),
      'dress'
    ],
    dress_gown: [
      '#0f6b4a',
      '',
      '',
      '#0f6b4a',
      '#f2c14e',
      '',
      NECK('', '<path d="M22 63q10 4 20 0" stroke="#f2c14e" stroke-width="1.600" fill="none"/>'),
      'gown'
    ],
    dress_diamond: [
      '#dff4ff',
      '',
      '',
      '#bfe6fb',
      '#e8faff',
      '',
      NECK(
        '',
        '<path d="M22 63q10 4 20 0" stroke="#59c8f5" stroke-width="1.400" fill="none"/><path d="M24 70l2-3 2 3-2 3zM36 74l2-3 2 3-2 3z" fill="#fff"/>'
          + GLINT
      ),
      'gown'
    ],
    denim: [
      '#4a78b5',
      '',
      '',
      '#2f3a4d',
      '#f4f1ea',
      '',
      OPEN(
        '#f4f1ea',
        '<path d="M19 62h6M39 62h6" stroke="#f2c14e" stroke-width=".8"/><circle cx="25.500" cy="68" r=".9" fill="#c8c8c8"/><circle cx="38.500" cy="68" r=".9" fill="#c8c8c8"/>'
      )
    ],
    track: [
      '#1c3f77',
      '',
      '',
      '#1c3f77',
      '#f4f1ea',
      '',
      '<path d="M25 49q7 4 14 0v3q-7 4-14 0z" fill="#16325f"/><path d="M32 52v34" stroke="#ccc" stroke-width="1"/><path d="M18 56l-2 30M46 56l2 30" stroke="#fff" stroke-width="1.600"/>'
    ],
    bomber: [
      '#4f5d3a',
      '',
      '',
      '#22252a',
      '#22252a',
      '',
      '<path d="M25 49q7 4 14 0v3q-7 4-14 0z" fill="#22252a"/><path d="M32 52v31" stroke="#c8c8c8" stroke-width="1"/><path d="M18 82q14 3 28 0v3q-14 3-28 0z" fill="#22252a"/><path d="M38 60h5v4h-5z" fill="#ff7a12"/>'
    ],
    leather: [
      '#1d1d1f',
      '',
      '',
      '#2f3a4d',
      '#0b0b0d',
      '',
      OPEN(
        '#c8202f',
        '<path d="M26 49l-6 6 5 2M38 49l6 6-5 2" stroke="#000" stroke-width="1" fill="#2c2c30"/><path d="M41 60l2 10" stroke="#aaa" stroke-width=".9"/>'
      )
    ],
    varsity: [
      '#8c1c24',
      '',
      '',
      '#22252a',
      '#f4f1ea',
      '',
      '<path d="M25 49q7 4 14 0v3q-7 4-14 0z" fill="#f4f1ea"/><path d="M32 52v34" stroke="#f4f1ea" stroke-width="1"/><g fill="#f4f1ea"><circle cx="30" cy="60" r=".9"/><circle cx="30" cy="67" r=".9"/><circle cx="30" cy="74" r=".9"/></g><text x="40" y="66" font-size="8" font-weight="700" font-family="sans-serif" text-anchor="middle" fill="#f2c14e" stroke="#f4f1ea" stroke-width=".4">P</text>'
    ],
    trench: [
      '#c4a173',
      '',
      '',
      '#2f3a4d',
      '#5a3a1e',
      '',
      OPEN(
        '#22252a',
        '<path d="M18 72h28" stroke="#8d6f45" stroke-width="2.400"/><rect x="30" y="70.500" width="4" height="3" fill="#d9b98a" stroke="#5a3a1e" stroke-width=".5"/><g fill="#5a3a1e"><circle cx="22" cy="58" r=".9"/><circle cx="22" cy="64" r=".9"/><circle cx="42" cy="58" r=".9"/><circle cx="42" cy="64" r=".9"/></g>'
      )
    ],
    kimono: [
      '#a3273b',
      '',
      '',
      '#a3273b',
      '#22252a',
      '',
      '<path d="M24 49l12 20M40 49l-12 20" stroke="#f2c14e" stroke-width="2.200"/><path d="M18 70h28v6H18z" fill="#1d2d52"/><g fill="#ffb3c6"><circle cx="21" cy="60" r="1.300"/><circle cx="44" cy="62" r="1.300"/><circle cx="24" cy="82" r="1.300"/><circle cx="41" cy="81" r="1.300"/></g>',
      'gown'
    ],
    chrome: [
      '#b8c0c6',
      '',
      '',
      '#5b646b',
      '#e8faff',
      '',
      OPEN('#15161a', '<path d="M19 55l4 26M45 55l-4 26" stroke="#fff" stroke-opacity=".7" stroke-width="1.400"/>' + GLINT)
    ]
  });
  /* Feiertage */
  {
    const ST = (x, y, r, f, o = '') =>
        `<path d="${Array.from({ length: 10 }, (_, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 5,
            q = i % 2 ? r * 0.44 : r;
          return `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
        }).join('')}z" fill="${f}" ${o}/>`,
      DOTS = (l, r, f) => `<g fill="${f}">${l.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
      FL = (x, y, r, f, m = '#ffd23f') =>
        DOTS(
          [0, 1, 2, 3, 4].map(i => [(x + Math.cos(i * 1.257) * r).toFixed(1), (y + Math.sin(i * 1.257) * r).toFixed(1)]),
          r * 0.82,
          f
        ) + `<circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="${m}"/>`;
    Object.assign(HAT, {
      santa:
        '<path d="M15.500 24C14 8 26-1 38 1.500c10 2 17 9 18.500 19-5-6-9-8-12.500-8 3 4 4.500 8 4.500 12z" fill="#d3202f"/><path d="M44 12.500c-3-5-8-8-14-8" stroke="#8f0f1c" stroke-width="1.400" fill="none" stroke-linecap="round"/><path d="M20 19C20 11 25 6 31 5" stroke="#ff7a7a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M14.500 21q17.500-5 35 0 3 3 .5 6.500-18-4.500-36 0-2.500-3.500.5-6.500z" fill="#f2f5fb"/><g fill="#fff"><circle cx="17" cy="23.500" r="3"/><circle cx="23" cy="22" r="3.100"/><circle cx="29" cy="21.300" r="3.100"/><circle cx="35" cy="21.300" r="3.100"/><circle cx="41" cy="22" r="3.100"/><circle cx="47" cy="23.500" r="3"/><circle cx="56" cy="22.500" r="4.600"/></g><circle cx="54.500" cy="21" r="1.600" fill="#fff"/><path d="M53 26q3 1.500 6-.5" stroke="#c3cfe4" stroke-width="1" fill="none"/>',
      baum: `<path d="M14.500 24.500q17.500-5.500 35 0l.6 3.600q-18-5-36.200 0z" fill="#c8202f"/><path d="M15 26.600q17-4.800 34 0" stroke="#fff" stroke-opacity=".35" stroke-width=".9" fill="none"/>${[
        [11.5, 25, 19.5, '#1f7a40'],
        [6.5, 18.2, 14.5, '#2a9350'],
        [2, 11.6, 9.5, '#3aae62']
      ]
        .map(
          ([a, b, w, f]) =>
            `<path d="M32 ${a}L${32 + w} ${b}q${-w * 0.12} 2.200${-w * 0.33} .400q${-w * 0.14} 2.400${-w * 0.34} .300q${-w * 0.14} 2.200${-w * 0.33} .200q${-w * 0.18} 2.200${-w * 0.33} -.200q${-w * 0.18} 2.200${-w * 0.34} -.300q${-w * 0.18} 1.900${-w * 0.33} -.400z" fill="${f}" stroke="#0f4a26" stroke-width=".7" stroke-linejoin="round"/><path d="M32 ${a}L${32 - w} ${b}l${w * 0.75} .400z" fill="#fff" fill-opacity=".14"/>`
        )
        .join(
          ''
        )}<g fill="none" stroke="#ffd84a" stroke-width="1" stroke-linecap="round"><path d="M26.500 10q5.500 3.300 11-.500M21.500 16.600q10 4.600 21 0M17 23.300q15 5 30.500-.300"/></g><g class="lampe">${DOTS(
        [
          [27, 11],
          [37, 16.8],
          [22, 23.6],
          [42, 23.6]
        ],
        1.5,
        '#ff4d5a'
      )}</g><g class="lampe zwei">${DOTS(
        [
          [36.5, 10.6],
          [26, 17],
          [32, 24.6],
          [47, 22.6]
        ],
        1.5,
        '#ffe37a'
      )}${DOTS(
        [
          [32, 18.6],
          [17.5, 22.8]
        ],
        1.5,
        '#7fd4ff'
      )}</g>${ST(32, 3.2, 4.4, '#ffd84a', 'stroke="#b27607" stroke-width=".7"')}`,
      antlers:
        '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M24.500 18C22 11 16 10 12.500 2.500M19.500 11.500C15.500 12.500 11.500 11.500 8 9M17 8.500C18.500 5.500 18.500 3 18 .8M39.500 18C42 11 48 10 51.500 2.500M44.500 11.500c4 1 8 0 11.500-2.500M47 8.500C45.500 5.500 45.500 3 46 .8" stroke="#4a2a12" stroke-width="4.200"/><path d="M24.500 18C22 11 16 10 12.500 2.500M19.500 11.500C15.500 12.500 11.500 11.500 8 9M17 8.500C18.500 5.500 18.500 3 18 .8M39.500 18C42 11 48 10 51.500 2.500M44.500 11.500c4 1 8 0 11.500-2.500M47 8.500C45.500 5.500 45.500 3 46 .8" stroke="#a8703c" stroke-width="2.400"/></g><path d="M17 24C18.500 15 45.500 15 47 24" stroke="#c8202f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M28 18.500q-6-4.500-7 .5 3 3 7-.500zM36 18.500q6-4.500 7 .5-3 3-7-.500z" fill="#2f8f4a" stroke="#175c2c" stroke-width=".6"/><g fill="#ff3b46"><circle cx="30.300" cy="18" r="1.900"/><circle cx="33.900" cy="18" r="1.900"/><circle cx="32.100" cy="15.400" r="1.900"/></g><circle cx="29.700" cy="17.400" r=".6" fill="#fff"/>',
      glitter: `<g transform="rotate(-7 32 20)"><path d="M20.500 2h23l-1.700 20h-19.600z" fill="#b8227a"/><path d="M23 3h4.500l.6 18h-3.700z" fill="#fff" fill-opacity=".3"/>${DOTS(
        [
          [23, 5],
          [27, 7],
          [31, 4],
          [35, 7],
          [39, 4.5],
          [42, 7],
          [24, 10],
          [28, 12],
          [33, 10],
          [37, 12],
          [41, 10.5]
        ],
        0.9,
        '#ffd6f0'
      )}${DOTS(
        [
          [25, 7.5],
          [30, 9],
          [38, 8.5],
          [34, 13],
          [26, 13.5],
          [40, 13]
        ],
        0.7,
        '#ffe27a'
      )}<path d="M22 15.500h20l-.5 5.500H22.500z" fill="#f2c14e"/><path d="M22 16.500h20" stroke="#fff3b8" stroke-width="1"/>${ST(32, 18, 4.2, '#fff', 'stroke="#c98a16" stroke-width=".6"')}<ellipse cx="32" cy="22.500" rx="19" ry="3.600" fill="#8f1660"/><path d="M14 22q18 5 36 0" stroke="#ff8fd0" stroke-width=".9" fill="none"/></g>`,
      starband: `<path d="M17 25C17.500 13 46.500 13 47 25" stroke="#1b1d2e" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M25 16l-1-3 2.500-1.500-3.500-2 2-2.500-3.500-1.500M39 16l1-3-2.500-1.500 3.500-2-2-2.500 3.500-1.500" stroke="#dfe6ee" stroke-width="1.100" fill="none" stroke-linejoin="round"/>${ST(20, 5, 5.8, '#ffd24d', 'stroke="#a8690c" stroke-width=".7" stroke-linejoin="round"')}${ST(44, 5, 5.8, '#ffd24d', 'stroke="#a8690c" stroke-width=".7" stroke-linejoin="round"')}${DOTS(
        [
          [18.5, 3.5],
          [42.5, 3.5]
        ],
        0.9,
        '#fff'
      )}`,
      bunny:
        '<path d="M25.500 20C17 14 15 4 18.500.5 23-2 29 8 29.500 18.500z" fill="#fbf7f2" stroke="#cbbfb4" stroke-width=".8"/><path d="M26 17C20.500 12 18.500 6 20 3.500c2.500-1 6 6 7 13.500z" fill="#ffb0c6"/><path d="M35 18.500C35 8 40-1 44.500.5c3.500 1.500 3 6 1.500 9.500 4-1 8 .5 8.500 3.500-5 4-11 2.500-15.500 6.500z" fill="#fbf7f2" stroke="#cbbfb4" stroke-width=".8"/><path d="M37.500 17C38 9.500 41 3.500 43.500 3.500c1.500 1 .5 4.500-1 7.500z" fill="#ffb0c6"/><path d="M45.500 10.500q5-.5 8 2.500" stroke="#cbbfb4" stroke-width="1" fill="none"/><path d="M17 25C18 15.500 46 15.500 47 25" stroke="#ff8fb0" stroke-width="2.800" fill="none" stroke-linecap="round"/>',
      wreath: `<path d="M16 25C17 12.500 47 12.500 48 25" stroke="#3f8f3a" stroke-width="3.400" fill="none" stroke-linecap="round"/><path d="M19 18l-4-1.500 2.500 4zM45 18l4-1.500-2.500 4zM26 14.500l-1.500-4 4 2.500zM38 14.500l1.500-4-4 2.500z" fill="#6cc458"/>${FL(17.5, 23, 2.9, '#ff8fb0')}${FL(22.5, 17.5, 3.1, '#fff')}${FL(29, 14.5, 3.3, '#b48aff')}${FL(36, 14.5, 3.3, '#ffd24d', '#e0701f')}${FL(42, 17.5, 3.1, '#ff7b7b')}${FL(46.8, 23, 2.9, '#8fd4ff')}`,
      witch:
        '<path d="M18.500 22C22 12 24 6 30 1.500 34-1 41 0 44 5c-4-1-6 0-6 3 2 5 5 9 8 14z" fill="#3a2160"/><path d="M30 2c-5 5-7 12-8.500 19" stroke="#7a52b8" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/><path d="M36 9l4 1M37.500 13l5-1" stroke="#1d0f36" stroke-width="1.100" stroke-linecap="round"/><path d="M20 17q12 4 24.500 0l2.500 5.500q-14.500 4-28.500 0z" fill="#ff8a1f"/><rect x="28.500" y="17.500" width="7" height="5.800" rx="1" fill="none" stroke="#ffe27a" stroke-width="1.500"/><path d="M4 21q8 3 28 3t28-3q2 3-2 5.500-10 4-26 4T6 26.500Q2 24 4 21z" fill="#2a1648"/><path d="M6 22q9 3.500 26 3.500T58 22" stroke="#7a52b8" stroke-width=".9" fill="none"/>',
      pumpkin:
        '<path d="M33 5C32 2 34 0 38 .2l.5 2.800c-2 .2-2.500 1-2 3z" fill="#4a6a2a"/><path d="M36 5q6-4 9-1-3 3-8 2z" fill="#6c9a3a"/><path d="M12.500 25C9 6 24 3.500 32 5c8-1.500 23 1 19.500 20l-4.500-3.200-4.700 4-5-4.200-5.300 4.200-5.300-4.200-5 4.200-4.700-4z" fill="#f07a1a"/><path d="M22 21C18 13 21 7 27 5M42 21c4-8 1-14-5-16M32 24V5.500" stroke="#b84e0a" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M16.500 18C16 12 19 8.500 22 7.500" stroke="#ffc07a" stroke-width="1.800" fill="none" stroke-linecap="round"/>'
    });
    const R2 = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    Object.assign(SUITS, {
      suit_xmas: [
        '#1f6b42',
        '#1f6b42',
        '',
        '#3a4048',
        '#5a3a1e',
        '',
        `<path d="M24.500 49q7.500 8 15 0l1.500 2.500q-9 9-18 0z" fill="#c8202f"/><path d="M17.500 58.500l2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2" stroke="#f4ecd8" stroke-width="1.400" fill="none"/><path d="M32 60.500l5 6h-2.500l3.500 5h-3l3.500 5h-13l3.500-5h-3l3.500-5H27z" fill="#8fdc9a"/><rect x="30.800" y="76.500" width="2.400" height="3" fill="#8a5a2b"/><g fill="#ffd23f"><circle cx="32" cy="60" r="1.500"/><circle cx="30" cy="70.500" r=".8"/><circle cx="34.500" cy="75" r=".8"/></g><g fill="#ff5a5a"><circle cx="33.500" cy="66.500" r=".8"/><circle cx="29.500" cy="75" r=".8"/></g><g stroke="#f4ecd8" stroke-width=".9" stroke-linecap="round"><path d="M21.500 64v5M19.300 65.300l4.400 2.400M23.700 65.300l-4.400 2.400M42.500 64v5M40.300 65.300l4.400 2.400M44.700 65.300l-4.400 2.400"/></g><path d="M17.500 82q14.500 3 29 0" stroke="#c8202f" stroke-width="3.200" fill="none"/>`
      ],
      suit_party: [
        '#17204a',
        '#4a3aa8',
        BOWTIE('#ffd24d'),
        '#10162e',
        '#0b0b0d',
        DOTS(
          [
            [18.5, 57],
            [21, 62],
            [18, 67],
            [22, 71],
            [19, 77],
            [23, 81],
            [45.5, 57],
            [43, 62],
            [46, 67],
            [42, 71],
            [45, 77],
            [41, 81],
            [27, 76],
            [37, 74]
          ],
          0.8,
          '#ffe27a'
        )
          + DOTS(
            [
              [20, 60],
              [17.8, 73],
              [44, 60],
              [46, 73],
              [25, 68],
              [39, 79]
            ],
            0.7,
            '#ff9ec7'
          )
          + DOTS(
            [
              [22.5, 66],
              [20.5, 80],
              [41.5, 66],
              [43.5, 80]
            ],
            0.7,
            '#9fe4ff'
          )
          + ST(20.5, 62, 2.6, '#fff')
      ],
      suit_bunny: [
        '#f6f1ea',
        '#f6f1ea',
        '',
        '#f6f1ea',
        '#ffb0c6',
        '',
        '<path d="M23 49.500q9 7 18 0l1.500 3q-10.500 7.500-21 0z" fill="#fff" stroke="#d8cdc2" stroke-width=".8"/><ellipse cx="32" cy="71" rx="8.800" ry="12" fill="#ffc6d6"/><path d="M32 55v29" stroke="#e08aa4" stroke-width=".9" stroke-dasharray="1.800 1.400"/><circle cx="32" cy="58" r="1.400" fill="#ffd23f" stroke="#a8690c" stroke-width=".5"/><path d="M18 79q3 3 5 5M46 79q-3 3-5 5" stroke="#d8cdc2" stroke-width="1" fill="none"/><path d="M27 48.500l5 4 5-4 1.500 5.500-6.500-1.500-6.500 1.500z" fill="#5fb4e6"/><circle cx="32" cy="52.500" r="1.600" fill="#2f7fb8"/>'
      ],
      suit_bones: [
        '#17181d',
        '#17181d',
        '',
        '#17181d',
        '#0b0b0d',
        '',
        `<g stroke="#f4f1e6" fill="none" stroke-linecap="round"><path d="M32 53v26" stroke-width="3" stroke-dasharray="2.200 1.500"/>${R2(4, i => `<path d="M30 ${57 + i * 5}q-${9 - i} -1.500-${10 - i} 3.500M34 ${57 + i * 5}q${9 - i} -1.500 ${10 - i} 3.500" stroke-width="2.100"/>`)}<path d="M22 52q5 3 9 1.500M42 52q-5 3-9 1.500" stroke-width="2.200"/><path d="M26.500 90v18M37.500 90v18" stroke-width="2.600"/></g><path d="M24 78q3-1.500 5 .5 3 2 6 0 2-2 5-.5 1 4-3 6.500-2 .5-3-1.500-2-1.500-4 0-1 2-3 1.500-4-2.500-3-6.500z" fill="#f4f1e6"/>`
      ]
    });
  }
  /* Mitternachtsmantel: der Lohn für alle zwölf Stücke der Spur (fall.js). Schwarzes Leder mit Riemen und Nieten, rot gefüttert, am Gürtel ein Schlüsselloch. Bewusst ohne hohen Kragen (Rafael fand ihn hässlich).
     Zusätzlich zu den Farben: hinten = Schöße hinter dem Körper, unten = über den Beinen, rumpf = eigene Form, hand = Handschuhe, kette = Lupe, solange keine andere Kette getragen wird */
  const spiegeln = s => s + `<g transform="matrix(-1 0 0 1 64 0)">${s}</g>`;
  SUITS.mantel = Object.assign(
    [
      '#17171f',
      '',
      '',
      '#0d0d13',
      '#08080c',
      '',
      k =>
        // Haut im tiefen Ausschnitt
        `<path d="M24.500 48.500q7.500 3 15 0L32.700 70.500h-1.400z" fill="${k}"/><path d="M32 55v11M27.300 53.300q2.400 1.400 4 .6M36.700 53.300q-2.400 1.400-4 .6" stroke="#0004" stroke-width=".8" fill="none" stroke-linecap="round"/>`
        + spiegeln(
          // Seidenkante, flaches Lederrevers mit Naht und Glanz, Schulterriegel, Teilungsnaht
          '<path d="M24.600 48.400L32 72l-2.600-.8L22 53z" fill="#a51230"/>'
            + '<path d="M23.600 48.600l7.600 23.900-10.400-8.700 3.600-2.900-7.400-4.200q1.900-5.800 6.600-8.100z" fill="url(#lvLeder)" stroke="#050508" stroke-width=".5"/><path d="M31.100 72.300l-10.300-8.500 3.600-2.900-7.400-4.200" stroke="#f2c14e" stroke-width=".6" fill="none" stroke-linejoin="round"/>'
            + '<path d="M22.700 50.600q-3 2-4 5l5.300 3.100q.8-1.500-.2-3.600-1-2-1.100-4.500z" fill="url(#lvGlanz)"/><path d="M24.400 51.500l5.500 17.500" stroke="#9a9ab4" stroke-width=".4" stroke-dasharray="1 .8" fill="none"/>'
            + '<path d="M22.300 62.500q-1.600 4.700-.9 9.300" stroke="#050508" stroke-width=".8" fill="none"/><path d="M21.500 62.800q-1.500 4.500-.8 8.700" stroke="#9a9ab4" stroke-width=".35" stroke-dasharray="1 .8" fill="none"/><path d="M18.300 58.500q3.300.8 3.200 3.800-1.500 3.500-1 7.800-2.300-3.600-1.200-6.300-.9-2.400-1-5.300z" fill="url(#lvGlanz)"/>'
            + '<path d="M19.300 86.500q-.4-4 .3-7.500 3 .9 6 1.100-1.500 3.500-1.200 7.200z" fill="url(#lvGlanz)" opacity=".8"/>'
        )
        // breiter Gürtel mit Schlüsselloch, darunter schräg ein Nietenriemen
        + '<path d="M18.700 80.500q12 5.500 26.700-2.300" stroke="#050508" stroke-width="2.600" fill="none"/><path d="M18.900 79.500q12 5.300 26.300-2.300" stroke="#fff" stroke-opacity=".3" stroke-width=".4" fill="none"/><g fill="#f2c14e"><circle cx="22" cy="81.600" r=".65"/><circle cx="26" cy="82.500" r=".65"/><circle cx="30" cy="82.800" r=".65"/><circle cx="34" cy="82.500" r=".65"/><circle cx="38" cy="81.500" r=".65"/><circle cx="42" cy="80" r=".65"/></g>'
        + '<path d="M19.800 71.800q12.200 3.200 24.400 0l.3 4.800q-12.500 3.200-25 0z" fill="#07070a"/><path d="M20.400 72.300q11.600 3 23.200 0l.1 1.500q-11.700 2.800-23.400 0z" fill="#fff" opacity=".2"/><path d="M20 75.700q12 2.900 24 0" stroke="#9a9ab4" stroke-width=".35" stroke-dasharray="1 .8" fill="none"/><rect x="28" y="71.300" width="8" height="7.200" rx="1.400" fill="#f2c14e" stroke="#7d5711" stroke-width=".6"/><path d="M28.900 72.200h6.200" stroke="#fff7d1" stroke-width=".6"/><path d="M32 72.900a1.400 1.400 0 0 1 .8 2.500l.6 2.100h-2.800l.6-2.100a1.400 1.400 0 0 1 .8-2.500z" fill="#1a0b04"/>'
    ],
    {
      hand: '#3b3b4b',
      fuell: 'url(#lvLeder)',
      // Goldmanschette und Lichtkante am hängenden Arm
      arm: (x, x2) => {
        const l = `<path d="M22.600 53.600q-4.600-1.300-6.600 3.300l-.6 2.700q2.800-2.700 6.600-2.200z" fill="url(#lvGlanz)"/><path d="M15.700 60.700q2.600 1.300 7 .9" stroke="#9a9ab4" stroke-width=".4" stroke-dasharray="1 .8" fill="none"/><path d="M13.200 65.200l8.600 2" stroke="#050508" stroke-width="2.300"/><path d="M13.500 64.500l8.300 1.900" stroke="#fff" stroke-opacity=".25" stroke-width=".4"/><rect x="15.700" y="64.500" width="2.700" height="3" rx=".5" transform="rotate(13 17 66)" fill="none" stroke="#f2c14e" stroke-width=".8"/><path d="M12.700 69l-1.200 5.200 2.700.500 1-5.200z" fill="url(#lvGlanz)"/><path d="M9.700 74.600l8.700 1.900" stroke="#f2c14e" stroke-width="1.100"/><path d="M11 78.600q1.300-1.500 3.200-1.300" stroke="#fff" stroke-opacity=".45" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
        return x2 < 32 ? l : `<g transform="matrix(-1 0 0 1 64 0)">${l}</g>`;
      },
      rumpf:
        'M16.500 54.800q5-5.800 15.500-5.800t15.500 5.800q-.3 6-2.400 10.200-1.700 4-.8 8l2.200 13q-14.500 3.500-29 0l2.200-13q.9-4-.8-8-2.100-4.200-2.400-10.200z',
      hinten:
        '<g class="msaum"><path d="M19 62Q13 90 5.500 110.500q9 4.500 18 2.200L32 86l8.500 26.700q9 2.300 18-2.200Q51 90 45 62z" fill="#12121a"/><path d="M21.500 78Q18 97 11.500 111q6 2 11.600 1.100L32 84l8.900 28.100q5.600.9 11.600-1.100Q46 97 42.500 78z" fill="#7d0d25"/><path d="M24 84q-2 15-7 27M40 84q2 15 7 27" stroke="#d92a4e" stroke-width="1.100" fill="none" opacity=".75"/><path d="M5.500 110.500q9 4.500 18 2.200M58.500 110.500q-9 4.500-18 2.200" stroke="#f2c14e" stroke-width=".8" fill="none" stroke-linecap="round"/><path d="M16.800 74Q12.500 93 7.500 108M47.200 74q4.300 19 9.300 34" stroke="#fff" stroke-opacity=".12" stroke-width="1.300" fill="none" stroke-linecap="round"/></g>',
      unten: spiegeln(
        // hoher Stiefel mit Schnallen, darüber die vordere Hälfte des Schoßes
        '<path d="M22 95.500q4.500 1.600 8.800.3l-.3 16.200h-9.200z" fill="#050508"/><path d="M22 95.500q4.500 1.600 8.800.3l-.1 2.200q-4.300 1.200-8.800-.3z" fill="#23232e"/><path d="M23.800 99.500l-.6 10.500" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/><path d="M21.600 103.500h9M21.400 107.300h9.100" stroke="#2c2c39" stroke-width="1.300"/><path d="M27 102.700h1.900v1.600H27zM27 106.500h1.900v1.600H27z" fill="#f2c14e"/><path d="M24 84.500l3 .3-.7 10.300-2.900.2z" fill="url(#lvGlanz)"/>'
          + '<path d="M17.600 84q5.500 2 11.400 1.600Q27 99 21.700 111.600q-6.700 1-13-1.400Q15.200 98 17.600 84z" fill="url(#lvLeder)"/><path d="M29 85.600Q27 99 21.700 111.600" stroke="#c4183b" stroke-width="1.500" fill="none"/><path d="M30 85.500Q28 99.500 22.700 111.700" stroke="#f2c14e" stroke-width=".55" fill="none"/><path d="M18.700 86.500q3.400 1.100 4.700.9-1.700 12.600-8.200 23.200l-3.600-.4q5.700-11 7.100-23.700z" fill="url(#lvGlanz)"/><path d="M27.500 87.500Q25.600 99.500 20.200 111" stroke="#9a9ab4" stroke-width=".4" stroke-dasharray="1.100 .9" fill="none"/>'
      ),
      kette:
        '<path d="M24.900 50.300Q31 61.500 32 61.500t7.100-11.200" stroke="#f2c14e" stroke-width=".9" fill="none"/><g transform="translate(32 63.400) rotate(14)"><path d="M0 2.600v5" stroke="#f2c14e" stroke-width="1.500" stroke-linecap="round"/><circle r="3" fill="#cfefffdd" stroke="#f2c14e" stroke-width="1.100"/><path d="M-1.600-.6A1.800 1.800 0 0 1 .3-1.800" stroke="#fff" stroke-width=".8" fill="none" stroke-linecap="round"/></g>'
    }
  );
  /* ENTWÜRFE A, B, C: nur einer bleibt */
  const armSpiegel = l => (x, x2) => (x2 < 32 ? l : `<g transform="matrix(-1 0 0 1 64 0)">${l}</g>`);
  const lupe = (x, y, r = 14, g = 1) =>
    `<g transform="translate(${x} ${y}) rotate(${r}) scale(${g})"><path d="M0 2.200v4.600" stroke="#e8bd55" stroke-width="1.200" stroke-linecap="round"/><circle r="2.500" fill="#d8f1ffcc" stroke="#e8bd55" stroke-width=".9"/><path d="M-1.300-.5A1.500 1.500 0 0 1 .2-1.500" stroke="#fff" stroke-width=".7" fill="none" stroke-linecap="round"/></g>`;
  const schuhe = spiegeln('<path d="M20.300 113.200q1.500-1.700 4-1.600" stroke="#fff" stroke-opacity=".6" stroke-width=".9" fill="none" stroke-linecap="round"/>');
  // A: langer, schlanker Mantel mit Schalkragen und gebundenem Gürtel
  SUITS.mantel_a = Object.assign(
    [
      '#15151c', '', '', '#0c0c12', '#08080c', '',
      k =>
        `<path d="M25 48.500q7 2.800 14 0L32.500 68h-1z" fill="${k}"/><path d="M27.600 53.300q2.300 1.300 3.700.5M36.400 53.300q-2.300 1.300-3.700.5M32 56v7" stroke="#0004" stroke-width=".7" fill="none" stroke-linecap="round"/>`
        + spiegeln(
          '<path d="M25.200 48.300Q28 59 32 70q-3-1.500-5-5.500-3-6.500-4.300-14z" fill="#09090e"/><path d="M26 50q2 8.500 5 16.500" stroke="#7d86ad" stroke-width=".45" fill="none"/>'
            + '<path d="M23.900 48.500Q26 60.500 31.800 74.500q-7.200-4-10-10.300-2.300-5.200-2.500-10.900 1.800-3.400 4.600-4.800z" fill="url(#lvSatin)" stroke="#040407" stroke-width=".4"/><path d="M21.500 52.800q.2 5.600 2.300 10.200 1.600 3.600 4.600 6.600" stroke="#fff" stroke-opacity=".5" stroke-width=".7" fill="none" stroke-linecap="round"/>'
            + '<path d="M18.700 60.500q1.900 4.200 2.700 11.500l-1.600.3q.5-4-.4-6.600-.8-2.400-.7-5.200z" fill="url(#lvGlanz)"/>'
        )
        + '<path d="M20.500 72.300q11.500 2.700 23 0l.3 3.300q-11.800 2.700-23.600 0z" fill="#0a0a10"/><path d="M20.900 72.800q11.100 2.500 22.200 0l.1 1q-11.200 2.400-22.400 0z" fill="#fff" opacity=".22"/><path d="M30.400 76.500l-3.300 11.500 2.300.7 3-11.800z" fill="#0a0a10"/><path d="M33 76.500l1.400 13 2.400-.2-1.800-13z" fill="#12121a"/><path d="M33.700 78l1.200 10" stroke="#fff" stroke-opacity=".3" stroke-width=".5"/><path d="M29.700 72.200q2.300-1 4.600 0l.5 4.300q-2.800 1.100-5.600 0z" fill="#1d1d28" stroke="#040407" stroke-width=".4"/><path d="M30.300 73q1.700-.6 3.400 0" stroke="#fff" stroke-opacity=".5" stroke-width=".5" fill="none"/>'
        + '<circle cx="25" cy="60.500" r="1.500" fill="#e8bd55" stroke="#7d5711" stroke-width=".3"/><path d="M25 59.700a.5.500 0 0 1 .3.900l.2.800h-1l.2-.8a.5.500 0 0 1 .3-.9z" fill="#1a0b04"/>'
    ],
    {
      hand: '#2f2f3d', fuell: 'url(#lvLeder)', rumpf: 'M17.200 54.600q5-5.600 14.800-5.600t14.800 5.600q-.4 6.400-2.700 10.800-1.500 3.600-.9 7.200l1.700 13.400q-12.900 3-25.800 0l1.700-13.400q.6-3.600-.9-7.200-2.300-4.400-2.700-10.800z',
      arm: armSpiegel('<path d="M21.500 53.800q-4.200-.8-5.600 3.400-1 4-1.500 8 2.600-4 3.700-6.500 1.200-2.900 3.400-4.900z" fill="url(#lvGlanz)"/><path d="M9.900 73.600l8.500 1.900-.4 1.900-8.500-1.900z" fill="url(#lvSatin)"/><circle cx="16.600" cy="73.500" r=".5" fill="#e8bd55"/><circle cx="16.200" cy="71.700" r=".5" fill="#e8bd55"/>'),
      hinten: '<g class="msaum"><path d="M20 66Q17 92 12.500 111q9 2.700 19.500 2.300t19.500-2.300Q47 92 44 66z" fill="#0d0d13"/><path d="M26 86l-2 27q8 .5 16 0l-2-27z" fill="url(#lvRot)"/></g>',
      unten: spiegeln('<path d="M19.200 83.500q6.400 1.700 12.700 1.900-.2 13.500-3.200 27.400-7.600.500-14.600-1.700Q18 97.500 19.200 83.500z" fill="url(#lvLeder)"/><path d="M31.600 85.400q-.2 13.500-3.200 27.400" stroke="#a3122f" stroke-width=".9" fill="none"/><path d="M22 84.800q3.400 12-3.300 26.500-1.700-.2-2.500-.6Q21 97 22 84.800z" fill="url(#lvGlanz)"/><path d="M27.300 87q-.4 12-3.300 25.500" stroke="#050508" stroke-width=".5" fill="none"/>') + schuhe
    }
  );
  // B: Leder-Frack, weißes Hemd offen, gelöste Fliege, Lupe an der Uhrkette
  SUITS.mantel_b = Object.assign(
    [
      '#15151c', '', '', '#0d0d14', '#07070a', '',
      k =>
        `<path d="M24 48.500q8 3 16 0L34 77h-4z" fill="#f6f3ec"/><path d="M27.200 49.300q4.800 1.700 9.600 0L32.300 66h-.6z" fill="${k}"/><path d="M28.600 53.600q1.900 1 3 .4M35.400 53.600q-1.900 1-3 .4M32 56v5.500" stroke="#0004" stroke-width=".7" fill="none" stroke-linecap="round"/><path d="M32 66v9" stroke="#c9c4b8" stroke-width=".6"/><circle cx="32" cy="69" r=".55" fill="#0a0a10"/><circle cx="32" cy="72.200" r=".55" fill="#0a0a10"/>`
        + spiegeln(
          '<path d="M24.300 48.200l3.600 5.300 1.600-3.700-3.300-1.500z" fill="#fff" stroke="#c9c4b8" stroke-width=".3"/>'
            + '<path d="M23.500 48.600Q26.500 62 31.300 76q-6.600-4.200-9.300-10.800l2.900-1.500-7.300-3.800q1.100-7.700 5.900-11.300z" fill="url(#lvSatin)" stroke="#040407" stroke-width=".4"/><path d="M19.300 58.600q1-4.700 3.700-7.300 1.500 7 4 14" stroke="#fff" stroke-opacity=".45" stroke-width=".6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            + '<path d="M18.700 62.500q1.900 4.200 2.700 10.500l-1.600.3q.5-3.600-.4-6-.8-2.200-.7-4.800z" fill="url(#lvGlanz)"/>'
        )
        + '<path d="M26.200 48.900q2.300 5.600 2.600 11.300l-1.700 4.300 3.600-.5q.8-6.700-2.300-14.400z" fill="#101018" stroke="#040407" stroke-width=".3"/><path d="M37.800 48.900q-2.100 4.600-2.500 9.200l1.300 3.600-3.300-.4q-.6-5.700 2.300-11.700z" fill="#101018" stroke="#040407" stroke-width=".3"/><path d="M27.600 51.500q1.700 4.600 1.900 9.500M36.500 51.500q-1.600 3.700-1.800 7.600" stroke="#8d96bd" stroke-width=".45" fill="none"/>'
        // Frack vorn kurz, darunter die Hose mit Satinbund
        + '<path d="M18.300 87.600L22 80.500q5-1.200 10-4.500 5 3.300 10 4.500l3.700 7.100q-13.700 3-27.400 0z" fill="#0d0d14"/><path d="M22 80.500q5-1.200 10-4.500 5 3.300 10 4.500l.9 1.900q-5.600-.8-10.900-4-5.300 3.200-10.900 4z" fill="url(#lvSatin)"/><circle cx="32" cy="75.300" r="1.100" fill="#e8bd55" stroke="#7d5711" stroke-width=".3"/><circle cx="31.700" cy="75" r=".35" fill="#fff"/>'
        + '<path d="M32.500 76q2.700 6.500 7.500 3.500" stroke="#e8bd55" stroke-width=".6" fill="none"/>' + lupe(36.700, 82, 8, 0.78)
        + '<path d="M38.200 62.600l.7-3.700 1.700 1.400 1.300-2 1.300 4z" fill="#b5163a"/><path d="M37.900 62.700l5.600-.5" stroke="#040407" stroke-width=".6"/>'
    ],
    {
      hand: '#f3efe6', fuell: 'url(#lvLeder)', rumpf: 'M17.200 54.600q5-5.600 14.800-5.600t14.800 5.600q-.4 6.400-2.700 10.800-1.500 3.600-.9 7.200l1.700 13.400q-12.900 3-25.800 0l1.700-13.400q.6-3.600-.9-7.200-2.300-4.400-2.700-10.800z',
      arm: armSpiegel('<path d="M21.500 53.800q-4.200-.8-5.600 3.400-1 4-1.500 8 2.600-4 3.700-6.500 1.200-2.900 3.400-4.900z" fill="url(#lvGlanz)"/><path d="M9.800 74.400l8.600 1.900-.5 2.100-8.600-1.900z" fill="#fff" stroke="#c9c4b8" stroke-width=".3"/><circle cx="16.700" cy="77" r=".7" fill="#e8bd55"/>'),
      hinten: '<g class="msaum"><path d="M20 72Q17.500 95 14.500 111.500q5.500 2 10.500.3Q28.500 96 30.500 80zM44 72q2.500 23 5.500 39.500-5.500 2-10.500.3Q35.500 96 33.500 80z" fill="#101017"/><path d="M25 111.800Q28.500 96 30.500 80l-1.900.2Q26.500 97 22.700 112zM39 111.800Q35.500 96 33.500 80l1.900.2q2.100 16.800 5.900 31.800z" fill="url(#lvRot)"/><path d="M19.500 82q-1 15-3 28M44.500 82q1 15 3 28" stroke="#fff" stroke-opacity=".28" stroke-width="1" fill="none" stroke-linecap="round"/></g>',
      unten: spiegeln('<path d="M25.600 87q3.200 10 .8 24-2 .2-2.600-.2 2.300-12 1.800-23.800z" fill="url(#lvGlanz)"/><path d="M21.300 84.500l1 27.500" stroke="#3c3c50" stroke-width=".9" fill="none"/>') + schuhe
    }
  );
  // C: Mantel über den Schultern, rot gefüttert, darunter Lederweste auf schwarzer Seide
  SUITS.mantel_c = Object.assign(
    [
      '#1a1a24', '', '', '#0c0c12', '#08080c', '',
      k =>
        `<path d="M25 48.500q7 2.800 14 0L32.500 66.500h-1z" fill="${k}"/><path d="M27.600 53.300q2.300 1.300 3.700.5M36.400 53.300q-2.300 1.300-3.700.5M32 56v6.500" stroke="#0004" stroke-width=".7" fill="none" stroke-linecap="round"/>`
        + spiegeln(
          '<path d="M25.200 48.300Q28.300 58.500 32 68l-3 2.500Q23.500 60 21.800 51z" fill="#0b0b12"/><path d="M25.300 48.300l-3 4.300 4.700 4.400-1.300 2.500 5.600 7.500Q28 58.500 25.300 48.300z" fill="url(#lvSatin)"/>'
            + '<path d="M22.200 54.500Q26 63.500 32 70.300V86.700q-6.500 0-12.300-1.400l1.500-13.100q.6-3.600-.9-7.200-1-2.500-1.600-5.500z" fill="url(#lvLeder)" stroke="#040407" stroke-width=".4"/><path d="M22.700 57q3.600 7.600 8.600 13.600" stroke="#fff" stroke-opacity=".35" stroke-width=".5" fill="none"/><path d="M21.500 63q2 4 2.300 8.500l-.7 9-2.200-.3q.8-5 .9-8.700 0-4.500-.3-8.500z" fill="url(#lvGlanz)"/>'
        )
        + '<path d="M32 70.300v16" stroke="#040407" stroke-width=".6"/><g fill="#e8bd55"><circle cx="33.500" cy="72.800" r=".75"/><circle cx="33.500" cy="76.600" r=".75"/><circle cx="33.500" cy="80.400" r=".75"/></g><path d="M33.500 76.600q3.800 4.500 8.300 1.200" stroke="#e8bd55" stroke-width=".55" fill="none"/>'
        // Mantel: fällt vorn über beide Arme
        + spiegeln(
          '<path d="M23.300 49.300q-8.300 1.200-11 6Q8.200 74 6.800 100.500q3.700 2 8.800 1.900Q16.300 80 19.800 65q1.300-7.500 4.600-12.500z" fill="url(#lvLeder)" stroke="#040407" stroke-width=".4"/><path d="M15.600 102.400Q16.300 80 19.800 65l1.300 1Q18.300 81 17.800 102.200z" fill="url(#lvRot)"/><path d="M13.800 57.500q2.700-3 6.300-3.700-4 8-5.800 19.500-1.300 9.500-2.600 24.500Q9.300 76 13.800 57.500z" fill="url(#lvGlanz)"/><path d="M23.700 49q-5.200 1.200-7.900 5l4.500 9.500q1.300-6.700 4.600-11z" fill="url(#lvSatin)" stroke="#040407" stroke-width=".4"/><path d="M22.400 50.600q-3 1.200-4.600 3.500l2.600 5.600" stroke="#fff" stroke-opacity=".5" stroke-width=".6" fill="none" stroke-linecap="round"/>'
        )
    ],
    {
      hand: '#2f2f3d', rumpf: 'M17.200 54.600q5-5.600 14.800-5.600t14.800 5.600q-.4 6.400-2.700 10.800-1.500 3.600-.9 7.200l1.700 13.400q-12.900 3-25.800 0l1.700-13.400q.6-3.600-.9-7.200-2.300-4.400-2.700-10.800z', arm: () => '',
      hinten: '<g class="msaum"><path d="M15 56Q8.500 84 5.500 110q12.500 4 26.500 3.500T58.500 110Q55.500 84 49 56z" fill="#0d0d13"/><path d="M18 60Q13.500 86 10.500 110.200q9.500 2.400 21.500 2.100t21.500-2.100Q50.500 86 46 60z" fill="url(#lvRot)"/><path d="M19.500 84q-1.500 14-3.500 27M25 88l-1 24.500M39 88l1 24.500M44.500 84q1.500 14 3.500 27" stroke="#3d0612" stroke-width=".9" fill="none"/></g>',
      unten: spiegeln('<path d="M25.600 87q3.200 10 .8 24-2 .2-2.600-.2 2.300-12 1.800-23.800z" fill="url(#lvGlanz)"/>') + schuhe,
      kette: '<path d="M25.800 50.200Q31 59.500 32 59.500t6.200-9.300" stroke="#e8bd55" stroke-width=".6" fill="none"/>' + lupe(32, 61.500, 10, 0.72)
    }
  );
  const LAPEL = (u, k) =>
    typeof u[6] === 'function'
      ? u[6](k)
      : u[6]
        || `<path d="M25 49l7 15 7-15q-7-2-14 0z" fill="#fbfaf6"/><path d="M24 49l8 16-11-5zM40 49l-8 16 11-5z" fill="${u[1]}"/>${u[2]}${u[5] || ''}`;
  const RING = (c, w, more = '') => `<path d="M21 51q11 13 22 0" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>${more}`;
  const PEND = (c, inner, more = '') => RING(c, 1.4, `<g transform="translate(32 62)">${inner}</g>${more}`);
  const CHAIN2 = {
    chain_bead: '<path d="M21 51q11 13 22 0" stroke="#a8743f" stroke-width="3.600" stroke-dasharray=".1 3.200" stroke-linecap="round" fill="none"/>',
    chain_rope: RING('#c9a46a', 2, '<path d="M21 51q11 13 22 0" stroke="#7a5a2c" stroke-width="2" stroke-dasharray="1.200 1.200" fill="none"/>'),
    chain_dog: PEND(
      '#b8c0c6',
      '<rect x="-3" y="-2" width="6" height="8.500" rx="2" fill="#d5dbe0" stroke="#7d8a92" stroke-width=".7"/><path d="M-1.500 1h3M-1.500 3h3" stroke="#7d8a92" stroke-width=".6"/>'
    ),
    chain_coin: PEND(
      '#d79a1e',
      '<circle r="3.600" cy="2" fill="#f2c14e" stroke="#a87c1c" stroke-width=".8"/><circle r="2" cy="2" fill="none" stroke="#a87c1c" stroke-width=".6"/>'
    ),
    chain_heart: PEND('#f2c14e', '<path d="M0 6l-4-4a2.400 2.400 0 014-3 2.400 2.400 0 014 3z" fill="#ff2e63" stroke="#a5103a" stroke-width=".6"/>'),
    chain_chip: PEND(
      '#e8e8e8',
      '<circle r="4" cy="2" fill="#c8202f"/><circle r="4" cy="2" fill="none" stroke="#fff" stroke-width="1.400" stroke-dasharray="1.500 1.600"/><circle r="2" cy="2" fill="#fff"/>'
    ),
    chain_dollar: PEND(
      '#f2c14e',
      '<text y="6" text-anchor="middle" font-size="9" font-weight="700" font-family="sans-serif" fill="#f2c14e" stroke="#7a5510" stroke-width=".5">$</text>',
      RING('#f2c14e', 2.4)
    ),
    chain_crown: PEND(
      '#f2c14e',
      '<path d="M-4 4l-1-5 3 2 2-4 2 4 3-2-1 5z" fill="#f2c14e" stroke="#7a5510" stroke-width=".5"/>',
      RING('#f2c14e', 2.2)
    ),
    chain_ruby: RING(
      '#f9dd83',
      1.8,
      '<g fill="#d1123f" stroke="#fff" stroke-width=".4"><circle cx="24" cy="54" r="1.300"/><circle cx="28" cy="57.500" r="1.300"/><circle cx="32" cy="58.700" r="1.800"/><circle cx="36" cy="57.500" r="1.300"/><circle cx="40" cy="54" r="1.300"/></g>'
    ),
    chain_ace: PEND(
      '#e8faff',
      '<rect x="-3.400" y="-1" width="6.800" height="9" rx="1" fill="#fff" stroke="#59c8f5" stroke-width=".8"/><path d="M0 1l2 3h-4z" fill="#111"/><path d="M-6 -3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff"/>',
      RING('#bdeeff', 2.6)
    )
  };
  const CHAIN = {
    noodle: RING(
      '#f6efe0',
      1.2,
      '<path d="M21 51q11 13 22 0" stroke="#e9b13c" stroke-width="4.600" stroke-dasharray="3.400 5" fill="none"/><path d="M21 51q11 13 22 0" stroke="#e0503a" stroke-width="4.600" stroke-dasharray="0 4.200 3.400 .8" fill="none"/><path d="M21 51q11 13 22 0" stroke="#fff" stroke-opacity=".55" stroke-width="1.100" stroke-dasharray="3.400 .8" fill="none"/>'
    ),
    roll: '<path d="M36 53l7-1 1.500 18-7 .8z" fill="#f4f3ee" stroke="#b9b6aa" stroke-width=".7"/><path d="M19.500 49.500q12.500 8.500 25 0l.8 6q-13 9.500-26.600 0z" fill="#fff" stroke="#b9b6aa" stroke-width=".7"/><path d="M27 53.500v6M37 53.500v6M37 61.500l7-.8M37.400 66l7-.8" stroke="#b9b6aa" stroke-width=".8" stroke-dasharray="1.200 1.200"/>',
    dice: RING(
      '#c9962f',
      1.8,
      '<path d="M30 57l-3 2M34 57l3 2" stroke="#e9eef1" stroke-width="1"/><g stroke="#8f1230" stroke-width=".7"><rect x="21.500" y="58" width="8.500" height="8.500" rx="2" fill="#ff4f7b" transform="rotate(-10 26 62)"/><rect x="33.500" y="58" width="8.500" height="8.500" rx="2" fill="#ff4f7b" transform="rotate(12 38 62)"/></g><g fill="#fff"><circle cx="24" cy="60.800" r="1"/><circle cx="27.800" cy="63.800" r="1"/><circle cx="25.900" cy="62.300" r="1"/><circle cx="36.300" cy="60.300" r="1"/><circle cx="39.800" cy="61" r="1"/><circle cx="35.700" cy="63.600" r="1"/><circle cx="39.200" cy="64.400" r="1"/></g>'
    ),
    clips:
      '<path d="M21 51q11 13 22 0" stroke="#aeb8bf" stroke-width="3.400" stroke-dasharray="4.500 1.500" fill="none" stroke-linecap="round"/><path d="M21 51q11 13 22 0" stroke="#e9eef1" stroke-width="1.200" stroke-dasharray="3 3" fill="none"/>',
    boss_chain: RING(
      '#8b5a2b',
      1.8,
      '<g fill="#f2c14e" stroke="#7a4a10" stroke-width=".7"><circle cx="32" cy="59" r="4.600" stroke-dasharray="1.200 .8"/></g><path d="M30 59h4M32 57v4" stroke="#7a4a10" stroke-width="1.200"/>'
    ),
    chain_silver: RING('#dfe5e8', 2),
    chain_gold: RING('#f2c14e', 2.8),
    chain_spade: RING(
      '#f2c14e',
      2.4,
      '<circle cx="32" cy="59.500" r="4.500" fill="#f2c14e"/><path d="M32 56.500c-1 1.700-3 2.600-3 4.200 0 1.200 1.600 1.500 2.500.6l-.6 1.500h2.200l-.6-1.500c.9.900 2.500.6 2.500-.6 0-1.600-2-2.500-3-4.200z" fill="#15181a"/>'
    ),
    chain_diamond: RING(
      '#c9f1ff',
      4,
      '<path d="M21 51q11 13 22 0" stroke="#fff" stroke-width="1.600" stroke-dasharray=".1 3" fill="none" stroke-linecap="round"/><path d="M32 56l4 3.500-4 5-4-5z" fill="#e8faff" stroke="#59c8f5"/>'
    )
  };
  /* Auswahl im Avatar-Editor */
  const CHOICE = {
    k: ['#fbe0cb', '#f3c9a5', '#eebc95', '#dba47c', '#c68a5e', '#a8693f', '#8d5a3b', '#5e3a26'],
    h: [
      'short',
      'slick',
      'sidepart',
      'midpart',
      'quiff',
      'spiky',
      'buzz',
      'curls',
      'afro',
      'locs',
      'mohawk',
      'bald',
      'pixie',
      'bob',
      'long',
      'midlong',
      'wavy',
      'pony',
      'bun',
      'spacebuns',
      'braids',
      'mane'
    ],
    fs: ['oval', 'weich', 'rund', 'kantig', 'herz'],
    hc: ['#15151b', '#4a2f1d', '#8a4b2a', '#b9481f', '#d99a3d', '#e8d27a', '#c9ccce', '#d7508f', '#3aa0d8', '#38c172'],
    g: ['m', 'w'],
    bc: ['', '#15151b', '#4a2f1d', '#8a4b2a', '#b9481f', '#d99a3d', '#e8d27a', '#c9ccce', '#f4f1ea', '#d7508f', '#3aa0d8'],
    beard: ['', 'mustache', 'beard'],
    mouth: ['smile', 'smirk', '', 'lips'],
    extra: ['', 'freckles', 'earring', 'brow'],
    top: ['tee', 'polo', 'hoodie', 'turtle', 'blouse', 'tank', 'dress'],
    tc: ['#f4f1ea', '#3a3f46', '#1c3f77', '#c8202f', '#2f9e63', '#f2a541', '#8e6bb0', '#5fb4d6'],
    b: ['#7fb4d9', '#9ad8c9', '#f3a6b8', '#f7c948', '#c97b3a', '#9d8df1', '#8f9aa0', '#1f3b73']
  };
  const BASIC = {
    fs: 'oval',
    g: 'm',
    bc: '',
    k: '#eebc95',
    h: 'short',
    hc: '#4a2f1d',
    beard: '',
    mouth: 'smile',
    extra: '',
    top: 'tee',
    tc: '#f4f1ea',
    b: '#7fb4d9'
  };
  const clean = l => {
    const o = {};
    for (const k in CHOICE) o[k] = l && CHOICE[k].includes(l[k]) ? l[k] : BASIC[k];
    if (!l || !CHOICE.fs.includes(l.fs)) o.fs = o.g === 'w' ? 'weich' : 'oval';
    return o;
  };
  const LONG = ['bob', 'long', 'midlong', 'wavy', 'pixie', 'pony', 'bun', 'spacebuns', 'braids'];
  const randomLook = () => {
    const o = {};
    for (const k in CHOICE) o[k] = CHOICE[k][Math.floor(Math.random() * CHOICE[k].length)];
    if (LONG.includes(o.h) || o.g === 'w') o.beard = '';
    if (o.g === 'w' && Math.random() < 0.7) o.h = LONG[Math.floor(Math.random() * LONG.length)];
    if (o.g !== 'w' && o.top === 'dress') o.top = 'tee';
    else if (o.mouth === 'lips') o.mouth = 'smile';
    return o;
  };
  // Kragen und Details der einfachen Kleidung
  const DETAIL = {
    tee: k =>
      `<path d="M25 49q7 8 14 0q-7-1.500-14 0z" fill="${k}"/><path d="M24.500 49.500q7.500 9 15 0" stroke="#0003" stroke-width="1.300" fill="none"/>`,
    polo: k =>
      `<path d="M26 49l6 9 6-9q-6-1.500-12 0z" fill="${k}"/><path d="M25.500 48.500l6.500 9-6 2.500-4-9zM38.500 48.500l-6.500 9 6 2.500 4-9z" fill="#fff" fill-opacity=".45" stroke="#0003" stroke-width=".7"/><circle cx="32" cy="61" r=".8" fill="#0005"/>`,
    turtle: () =>
      '<path d="M24.500 52q7.500 4 15 0v-6q-7.500 3-15 0z" fill="#0002"/><path d="M24.500 49q7.500 3 15 0M24.500 51q7.500 3 15 0" stroke="#0003" stroke-width=".8" fill="none"/>',
    blouse: k =>
      `<path d="M26 49l6 7 6-7q-6-1.500-12 0z" fill="${k}"/><path d="M25 48.500q-2 4 1 6 3 1 6 1.500-3-3-7-7.500zM39 48.500q2 4-1 6-3 1-6 1.500 3-3 7-7.500z" fill="#fff" fill-opacity=".6"/><g fill="#fff9"><circle cx="32" cy="60" r=".8"/><circle cx="32" cy="65" r=".8"/></g>`,
    tank: k =>
      `<path d="M24 49q8 9 16 0" fill="${k}"/><path d="M19 52q4-1 6-3.500q7 8 14 0 2 2.500 6 3.500" fill="none"/><path d="M18 53l6-4M46 53l-6-4" stroke="${k}" stroke-width="3"/>`,
    dress: k =>
      `<path d="M23 49.500q4 7 9 7t9-7q-9-3-18 0z" fill="${k}"/><path d="M22.500 50q9.500 12 19 0" stroke="#0003" stroke-width="1" fill="none"/>`,
    hoodie: () =>
      '<path d="M21 51q11-7 22 0-2 10-11 10t-11-10z" fill="#0003"/><path d="M28.500 58v7M35.500 58v7" stroke="#fff" stroke-opacity=".8" stroke-width="1.200" stroke-linecap="round"/>'
  };
  function parts(wear, look) {
    const w = wear || {},
      l = clean(look),
      hat = HAT[w.hat],
      u = SUITS[w.suit];
    const h = !hat
      ? l.h
      : {
          mohawk: 'bald',
          curls: 'short',
          bun: 'short',
          slick: 'short',
          afro: 'short',
          quiff: 'short',
          spiky: 'short',
          sidepart: 'short',
          pixie: 'short',
          spacebuns: 'short',
          midpart: 'short',
          locs: 'locs',
          buzz: 'buzz'
        }[l.h] || l.h; // unter Hüten flach
    const f = {
      fs: l.fs,
      h,
      hc: l.hc,
      bc: l.bc,
      k: l.k,
      c: u ? u[0] : l.tc,
      b: l.b,
      hk: u && u.hand, // Handschuhe
      x: [l.beard, l.mouth, l.extra, l.g === 'w' ? 'fem' : ''].filter(Boolean).join(' ')
    };
    return {
      w,
      l,
      u,
      f,
      over: (GLASS[w.glasses] || '') + (hat || ''),
      front: (u ? LAPEL(u, l.k) : DETAIL[l.top](l.k)) + (CHAIN[w.chain] || CHAIN2[w.chain] || (u && u.kette) || '')
    };
  }
  function me(wear, look) {
    // Porträt für den Tisch
    const { f, over, front } = parts(wear, look);
    return draw(f, 'me', { live: 1, still: 1, cloth: front, over });
  }
  function figure(wear, look) {
    const { f, over, front } = parts(wear, look); // ganze Figur für Editor und Shop
    return `<svg viewBox="2 -2 60 123" aria-hidden="true">${draw(f, 'me', { full: true, live: 1, still: 1, body: whole(wear, look), cloth: front, over })}</svg>`;
  }
  function stand(wear, look) {
    const { f, over, front } = parts(wear, look);
    return `<span class="tall">${draw(f, 'me', { live: 1, tall: 1, kurz: kurzarm(wear, look), body: whole(wear, look, 1), cloth: front, over })}</span>`;
  } // ganze Figur, lebendig (Startseite)
  function whole(wear, look, live) {
    const { l, u, f } = parts(wear, look);
    return limbs(l, u, f, live);
  }
  const langarm = (l, u) => (u ? !u[7] || !!u[8] : ['hoodie', 'turtle'].includes(l.top));
  const kurzarm = (wear, look) => {
    const { l, u } = parts(wear, look);
    return !langarm(l, u);
  };
  function limbs(l, u, f, live) {
    // Beine, Rumpf und Arme
    const dress = u ? u[7] : l.top === 'dress' && 'dress',
      pants = dress ? l.k : u ? u[3] : '#3d5a86',
      shoes = u ? u[4] : dress ? '#c8202f' : '#f4f1ea',
      sleeve = langarm(l, u);
    const skirt = !dress
      ? ''
      : `<path d="${dress === 'gown' ? 'M18.500 80h27l9 33q-22.500 3-45 0z' : 'M18.500 80h27l6 22q-19.500 4-39 0z'}" fill="${u ? u[3] : f.c}"/><path d="M24 84l-3 16M32 84v18M40 84l3 16" stroke="#0002" stroke-width=".8"/>`;
    const arm = (x, y, x2) =>
      `<path d="M${x} ${y}L${x2} 80" stroke="${f.hk || f.k}" stroke-width="6.500" stroke-linecap="round"/><path d="M${x} ${y}L${sleeve ? x2 : x * 0.55 + x2 * 0.45} ${sleeve ? 77 : 65}" stroke="${f.c}" stroke-width="8.500" stroke-linecap="${sleeve ? 'butt' : 'round'}"/><path d="M${x} ${y}h.1" stroke="${f.c}" stroke-width="8.500" stroke-linecap="round"/>${u && u.arm ? u.arm(x, x2) : ''}`;
    // Oberarm für gehobene Hände, gedreht von 6_arme.css
    const ober = (x, k) =>
      `<g class="oa ${k}">${sleeve ? '' : `<path d="M${x} 57v15" stroke="${f.k}" stroke-width="6.500" stroke-linecap="round"/>`}<path d="M${x} 57v${sleeve ? 15 : 8}" stroke="${f.c}" stroke-width="8.700" stroke-linecap="round"/></g>`;
    const body = `<ellipse cx="32" cy="117" rx="21" ry="3" fill="#0005"/>${(u && u.hinten) || ''}<path d="M20.500 82h23l-1.500 31h-8.500l-1.500-22-1.500 22h-8.500z" fill="${pants}"/><path d="M19 116q0-5 6-5h6v5zM45 116q0-5-6-5h-6v5z" fill="${shoes}" stroke="#0004" stroke-width=".8"/>${skirt}${(u && u.unten) || ''}${live ? `<g class="al">${arm(19.5, 56, 14)}</g><g class="ar">${arm(44.5, 56, 50)}</g>${ober(19.5, 'l')}${ober(44.5, 'r')}` : arm(19.5, 56, 14) + arm(44.5, 56, 50)}<path d="${u && u.rumpf ? u.rumpf : /fem/.test(f.x) || dress ? 'M18 54q5-5 14-5t14 5l-1 9q-3 5-1.500 9l1.500 14q-13 3-26 0l1.500-14q1.500-4-1.500-9z' : 'M17 54q5-5 15-5t15 5l-1.500 32q-13.500 3-27 0z'}" fill="${(u && u.fuell) || f.c}"/>${u && u[6] ? '' : u ? '<path d="M32 64v22" stroke="#0005" stroke-width="1"/><circle cx="34" cy="70" r="1" fill="#0006"/><circle cx="34" cy="76" r="1" fill="#0006"/>' : l.top === 'hoodie' ? '<path d="M24 73h16l2 8H22z" fill="#0002"/>' : ''}`;
    return body;
  }
  /* Bosse als ganze Figur für ihren Auftritt: [Farben wie bei SUITS, zusätzlich etwas hinter dem Körper] */
  const GALA = {
    kalle: [
      [
        '#7a3b12',
        '#7a3b12',
        '',
        '#2b3442',
        '#1d120a',
        '',
        '<path d="M26 49l6 7 6-7q-6-1.500-12 0z" fill="#f4ecd8"/><path d="M24 58h16l1.500 30h-19z" fill="#3a2a1c"/><path d="M24 58l-2.500-8M40 58l2.500-8" stroke="#3a2a1c" stroke-width="2.200"/><path d="M24 58h16v2.500H24z" fill="#5a4028"/><path d="M27 71h10v8.500H27z" fill="#2a1d12" stroke="#6b4d30" stroke-width=".8" stroke-dasharray="1.400 1"/><path d="M41 66l6-1 1.500 14-6 1z" fill="#f4f1ea"/><path d="M41.500 70l6-1M42 74l6-1" stroke="#c8202f" stroke-width="1"/>'
      ]
    ],
    sina: [
      [
        '#59636b',
        '#59636b',
        '',
        '#3f474e',
        '#22262b',
        '',
        '<path d="M25 49l7 9 7-9q-7-2-14 0z" fill="#f0c9ad"/><path d="M32 58v26" stroke="#dfe6ee" stroke-width="1.100"/><circle cx="32" cy="60" r="1.300" fill="#fff"/><path d="M18.500 75q13.500 4 27 0" stroke="#22262b" stroke-width="3.200" fill="none"/><rect x="29.500" y="74.300" width="5" height="4.400" rx="1" fill="#dfe6ee"/><path d="M23 77.500l-2.500 7M41 77.500l3.500 7" stroke="#22262b" stroke-width="2"/>'
      ]
    ],
    aurelio: [['#c9971f', '#f9dd83', BOWTIE('#3a2a05'), '#a87716', '#3a2408', GLINT]],
    blanche: [
      [
        '#b9d7e2',
        '',
        '',
        '#cfe6ee',
        '#ffffff',
        '',
        k =>
          NECK(
            '',
            '<path d="M22 63q10 4 20 0" stroke="#fff" stroke-width="1.800" fill="none"/><g fill="#fff"><circle cx="25" cy="70" r=".9"/><circle cx="32" cy="74" r="1.100"/><circle cx="39" cy="70" r=".9"/><circle cx="28" cy="79" r=".8"/><circle cx="37" cy="80" r=".9"/></g>'
              + GLINT
          )(k),
        'gown'
      ],
      '<path d="M18 52Q5 84 0 114q32 7 64 0-5-30-18-62z" fill="#f4fbff"/><path d="M18 52Q5 84 0 114l7 1Q10 84 21 54zM46 52q13 32 18 62l-7 1Q54 84 43 54z" fill="#ffffff"/><path d="M12 72q-5 20-7 42M52 72q5 20 7 42" stroke="#a9cfe2" stroke-width="1.200" fill="none"/>'
    ],
    magnus: [
      [
        '#20306e',
        '#0d1c57',
        '',
        '#152254',
        '#0b0b0d',
        '',
        '<path d="M25 49l7 15 7-15q-7-2-14 0z" fill="#fbfaf6"/><path d="M24 49l8 16-11-5zM40 49l-8 16 11-5z" fill="#f2c14e"/><path d="M32 58l3.200 4-3.200 5-3.200-5z" fill="#bdeeff" stroke="#fff" stroke-width=".7"/><path d="M32 68v17" stroke="#f2c14e" stroke-width="1.200"/>'
          + GLINT
      ],
      '<path d="M17 52Q2 84 3 114q29 6 58 0 1-30-14-62z" fill="#6d1f8f"/><path d="M17 52Q2 84 3 114l6 1Q9 82 20 54zM47 52q15 32 14 62l-6 1q0-33-11-61z" fill="#8f3fb8"/><path d="M15 52q17-7 34 0l2 5q-19-8-38 0z" fill="#fbfaf6"/><g fill="#1b1d22"><circle cx="18" cy="54.500" r=".9"/><circle cx="25" cy="52.500" r=".9"/><circle cx="39" cy="52.500" r=".9"/><circle cx="46" cy="54.500" r=".9"/></g>'
    ]
  };
  Object.assign(GALA, (root.Sonder || {}).GALA);
  function boss(id) {
    if (id === 'schatten') return `<span class="tall">${dunkel(schattenbild(1))}</span>`;
    const f = FACES[id],
      [u, hinten = ''] = GALA[id];
    return `<span class="tall">${draw(Object.assign({}, f, { c: u[0], x: f.x + (['sina', 'blanche'].includes(id) ? ' fem' : '') }), id, { live: 1, tall: 1, sp: SP[id], body: limbs({ k: f.k, top: '' }, u, f, 1).replace(/(<ellipse[^>]*>)/, '$1' + hinten), cloth: LAPEL(u, f.k) + (id === 'blanche' ? '<path d="M16 54q3-6 9-6 2 7 7 8.500 5-1.500 7-8.500 6 0 9 6-3 5-7 4-3 4-9 4t-9-4q-4 1-7-4z" fill="#fff" stroke="#c7dfea" stroke-width=".8"/>' : '') })}</span>`;
  }
  // Bots mit Festmütze: große Frisuren und eigene Hüte verschwinden darunter
  const UNDER = {
    mohawk: 'bald',
    curls: 'short',
    bun: 'short',
    slick: 'short',
    afro: 'short',
    quiff: 'short',
    spiky: 'short',
    sidepart: 'short',
    pixie: 'short',
    spacebuns: 'short',
    midpart: 'short',
    cap: 'short',
    beanie: 'short',
    cowboy: 'short',
    hood: 'short'
  };
  /* Der Schatten: du selbst, aber alles in Nacht getaucht, nur die Augen glühen. selbst() liefert deine Kleidung und dein Aussehen (setzt die Oberfläche).
     Farben in rgb() bleiben, alle anderen werden dunkel */
  let selbst = () => ({ wear: {}, look: {} });
  const NACHTAUGE = { white: 'rgb(28,10,34)', l: 'rgb(255,52,92)', pupil: 'rgb(255,214,222)', line: 'rgb(150,118,255)', lid: 'rgb(16,11,30)' };
  const dunkel = t =>
    t.replace(/(url\()?#([0-9a-fA-F]{3,8})\b/g, (m, u, h) => {
      if (u) return m;
      const x = h.length < 6 ? [...h].map(q => q + q).join('') : h,
        [r, g, b] = [0, 2, 4].map(i => parseInt(x.slice(i, i + 2), 16)),
        l = Math.pow((0.3 * r + 0.59 * g + 0.11 * b) / 255, 1.25) * 0.8,
        mix = (a, z) =>
          Math.round(a + (z - a) * l)
            .toString(16)
            .padStart(2, '0');
      return '#' + mix(6, 92) + mix(5, 74) + mix(16, 160) + x.slice(6, 8);
    });
  function schattenbild(tall, still) {
    const { wear, look } = selbst(),
      { f, u, l, w } = parts(Object.assign({}, wear, { glasses: '' }), look);
    f.x = f.x.replace(/smile|lips/, 'smirk');
    return draw(f, 'schatten', {
      live: 1,
      still,
      tall,
      sp: { eye: NACHTAUGE },
      body: tall ? limbs(l, u, f, 1) : '',
      cloth: (u ? LAPEL(u, l.k) : DETAIL[l.top](l.k)) + (CHAIN[w.chain] || CHAIN2[w.chain] || (u && u.kette) || ''),
      over: HAT[w.hat] || ''
    });
  }
  const lively = (id, hat) => {
    if (id === 'schatten') return dunkel(schattenbild(0));
    if (VOR(id)) return schwarz(VOR(id));
    const f = FACES[id] || FACES.du,
      sp = SP[id];
    if (sp) return draw(f, id, { live: 1, sp, over: sp.hat ? '' : HAT[hat] });
    /* wer seinen eigenen Hut hat, behält ihn auch an Feiertagen */ return HAT[hat] && f
      ? draw(
          Object.assign({}, f, {
            h: UNDER[f.h] || f.h,
            hc: ['cap', 'beanie', 'cowboy', 'hood'].includes(f.h) ? '#4a2f1d' : f.hc,
            x: f.x.replace('crown', '')
          }),
          id,
          { live: 1, over: HAT[hat] }
        )
      : draw(f, id, { live: 1 });
  };
  function meLive(wear, look) {
    const { f, w, u, l } = parts(wear, look);
    return draw(f, 'me', {
      live: 1,
      cloth: (u ? LAPEL(u, l.k) : DETAIL[l.top](l.k)) + (CHAIN[w.chain] || CHAIN2[w.chain] || (u && u.kette) || ''),
      over: (GLASS[w.glasses] || '') + (HAT[w.hat] || '')
    });
  }
  // Verläufe für Licht und Schatten, einmal je Seite
  const LIGHT =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><clipPath id="lvRund"><circle cx="32" cy="32" r="32"/></clipPath><linearGradient id="lvGlanz" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".4" stop-color="#cfd4ff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="lvSatin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d5d78"/><stop offset=".35" stop-color="#23232f"/><stop offset=".7" stop-color="#0c0c12"/><stop offset="1" stop-color="#3b3b4e"/></linearGradient><linearGradient id="lvRot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5c0a1d"/><stop offset=".3" stop-color="#a8173a"/><stop offset=".5" stop-color="#6b0c22"/><stop offset=".72" stop-color="#b91c42"/><stop offset="1" stop-color="#5c0a1d"/></linearGradient><linearGradient id="lvLeder" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a4a60"/><stop offset=".28" stop-color="#1b1b25"/><stop offset=".62" stop-color="#101017"/><stop offset=".8" stop-color="#2c2c3b"/><stop offset="1" stop-color="#0d0d13"/></linearGradient><linearGradient id="lvSkin" x1=".15" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#5a1f10" stop-opacity=".38"/></linearGradient><linearGradient id="lvBody" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient><radialGradient id="lvBg" cx=".4" cy=".25" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient></defs></svg>';
  Object.assign(PROP, (root.Sonder || {}).PROP);
  /* Ganze Figur als ein einziges Bild zum Weitermalen (geheimfilm.js): Bot-Kennung oder { wear, look }. Ausschnitt 76 x 133 Einheiten */
  function bild(wer) {
    let innen;
    if (typeof wer === 'object') {
      const { f, over, front } = parts(wer.wear, wer.look);
      innen = draw(f, 'me', { full: true, live: 1, still: 1, body: whole(wer.wear, wer.look), cloth: front, over });
    } else {
      const f = FACES[wer],
        [u, hinten = ''] = GALA[wer];
      innen = draw(Object.assign({}, f, { c: u[0] }), wer, {
        full: true,
        live: 1,
        still: 1,
        sp: SP[wer],
        body: limbs({ k: f.k, top: '' }, u, f).replace(/(<ellipse[^>]*>)/, '$1' + hinten),
        cloth: LAPEL(u, f.k)
      });
    }
    const defs = LIGHT.replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="665" viewBox="-6 -10 76 133">${defs}${innen.replace('<ellipse cx="32" cy="117" rx="21" ry="3" fill="#0005"/>', '')}</svg>`;
  }
  // nur Kopf und Schultern ohne Hintergrund, für Schattenrisse
  const umriss = id =>
    `<svg viewBox="4 -4 56 70" aria-hidden="true">${id === 'schatten' ? dunkel(schattenbild(0, 1)).replace(/^<svg[^>]*><rect[^>]*><rect[^>]*>|<\/svg>$/g, '') : draw(FACES[id] || FACES.du, id, { live: 1, still: 1, full: 1, sp: SP[id] })}</svg>`;
  root.Faces = {
    hut: id => HAT[id] || '',
    umriss,
    bild,
    spiegel: f => (selbst = f),
    PROP,
    stand,
    boss,
    lively,
    meLive,
    LIGHT,
    face,
    me,
    figure,
    CHOICE,
    clean,
    randomLook
  };
})(globalThis);
