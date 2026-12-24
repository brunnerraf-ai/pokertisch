/* Gezeichnete Kartenrücken aus dem Shop. Liefert fertige CSS-Regeln, kennt weder Spiel noch Konto. Feld 50 x 70 */
(function (root) {
  'use strict';
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''),
    c = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,
    p = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`,
    l = (d, s, w, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,
    bg = f => `<rect width="50" height="70" fill="${f}"/>`,
    lin = (id, ...s) =>
      `<linearGradient id="${id}" x2="0" y2="1">${s.map((v, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${v}"/>`).join('')}</linearGradient>`,
    rad = (id, ...s) =>
      `<radialGradient id="${id}">${s.map((v, i) => `<stop offset="${i / (s.length - 1)}" stop-color="${v}"/>`).join('')}</radialGradient>`,
    both = d => d + `<g transform="rotate(180 25 35)">${d}</g>`,
    frame = (s, w = 0.8, q = 2.5) =>
      `<rect x="${q}" y="${q}" width="${50 - 2 * q}" height="${70 - 2 * q}" rx="2.500" fill="none" stroke="${s}" stroke-width="${w}"/>`;
  const SPADE = 'M0-10C5-4 10-1 10 4a4.600 4.600 0 0 1-8 3c.3 2.500 1 4 3 5h-10c2-1 2.700-2.500 3-5a4.600 4.600 0 0 1-8-3c0-5 5-8 10-14z';
  let s = 5;
  const rnd = (a = 0, b = 1) => ((s = (s * 16807) % 2147483647), a + (s / 2147483647) * (b - a)),
    n = v => +v.toFixed(1);
  const ART = {
    /* Feiertage */
    bk_xmas: [
      '#fff',
      bg('#c81e34')
        + many(9, i => `<path d="M${i * 14 - 40} 74L${i * 14 + 14} -4" stroke="#a81226" stroke-width="5"/>`)
        + many(6, r =>
          many(4, i => {
            const x = i * 15 + (r % 2) * 7.5 - 1,
              y = r * 13 + 4;
            return `<g transform="translate(${x} ${y})" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".85">${many(3, k => `<path d="M0-3v6M-1-2.200L0-1.400 1-2.200M-1 2.200L0 1.400 1 2.200" transform="rotate(${k * 60})" fill="none"/>`)}</g>`;
          })
        )
        + '<path d="M21 0h8v70h-8zM0 31h50v8H0z" fill="#f2c14e"/><path d="M22.500 0v70M27.500 0v70M0 32.500h50M0 37.500h50" stroke="#fff3b8" stroke-width=".7"/>'
        + [1, -1]
          .map(
            k =>
              `<g transform="translate(25 35) scale(${k} 1)">${p('M1 1Q7 12 15 15l-4 2 1 4Q3 14-.5 3z', '#d99a22', 'stroke="#8a5d10" stroke-width=".5"')}${p('M0 0C4-14 20-14 18-4 17 3 6 4 0 0z', '#ffd86a', 'stroke="#8a5d10" stroke-width=".6"')}${p('M3-1.500C7-9 15-9 14-4 13 0 7 1 3-1.500z', '#d99a22')}</g>`
          )
          .join('')
        + c(25, 35, 4, '#ffe9a0', 'stroke="#8a5d10" stroke-width=".6"')
    ],
    bk_midnight: [
      '#f2c14e',
      `<defs>${rad('a', '#3a3aa0', '#151a55', '#060822')}</defs>`
        + bg('url(#a)')
        + [
          [10, 11, 8, '#ff6b9a'],
          [40, 10, 7, '#ffd24d'],
          [41, 60, 8, '#6fe0ff'],
          [9, 60, 7, '#9dff8a']
        ]
          .map(([x, y, r, k]) =>
            many(14, i => {
              const a = i * 0.4488;
              return (
                `<path d="M${n(x + Math.cos(a) * r * 0.35)} ${n(y + Math.sin(a) * r * 0.35)}L${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}" stroke="${k}" stroke-width=".7" stroke-linecap="round"/>`
                + c(n(x + Math.cos(a) * r), n(y + Math.sin(a) * r), 0.6, '#fff')
              );
            })
          )
          .join('')
        + many(30, () => c(n(rnd(2, 48)), n(rnd(2, 68)), n(rnd(0.2, 0.5)), '#fff'))
        + frame('#f2c14e', 0.9, 2)
        + c(25, 35, 15.5, '#8a5d10')
        + c(25, 35, 14.8, '#f2c14e')
        + c(25, 35, 13, '#fff8e0')
        + many(12, i => {
          const a = i * 0.5236;
          return `<path d="M${n(25 + Math.cos(a) * 11.8)} ${n(35 + Math.sin(a) * 11.8)}L${n(25 + Math.cos(a) * (i % 3 ? 10.3 : 9))} ${n(35 + Math.sin(a) * (i % 3 ? 10.3 : 9))}" stroke="#1b1650" stroke-width="${i % 3 ? 0.9 : 1.7}" stroke-linecap="round"/>`;
        })
        + l('M25 35V28.500', '#1b1650', 2.2)
        + l('M25 35L20.200 26.400', '#1b1650', 1.3)
        + c(25, 35, 1.6, '#d3202f')
    ],
    bk_eggs: [
      '#fff',
      bg('#bfeadd')
        + many(7, r =>
          many(5, i => {
            const x = i * 12 + (r % 2) * 6 - 2,
              y = r * 11.5 + 1,
              k = (r * 2 + i) % 6,
              [a, b] = [
                ['#ff8fb0', '#fff'],
                ['#6fbdf2', '#fff6b8'],
                ['#ffd24d', '#ff7b7b'],
                ['#b48aff', '#ffe3f2'],
                ['#6fd08a', '#fff'],
                ['#ff9f5a', '#fff2c8']
              ][k];
            return `<g transform="translate(${x} ${y}) rotate(${(r + i) % 2 ? 14 : -14})"><path d="M0-6.200C3.200-6.200 4.800-1 4.800 1.400 4.800 4.200 2.800 5.800 0 5.800S-4.800 4.200-4.800 1.400C-4.800-1-3.200-6.200 0-6.200z" fill="${a}" stroke="#0002" stroke-width=".4"/>${k % 3 === 0 ? l('M-3.700-2l1.800-1.300L0-2l1.900-1.300L3.700-2M-4.600 2l2.300-1.500L0 2l2.300-1.500L4.600 2', b, 1) : k % 3 === 1 ? c(-1.8, -2.5, 0.9, b) + c(1.7, -1.5, 0.9, b) + c(-2.3, 1.5, 0.9, b) + c(0.8, 2.2, 0.9, b) + c(3, 2.3, 0.8, b) : p('M-4.700 0h9.400v2.200h-9.400zM-3.300-3.600h6.600v1.200h-6.600z', b)}<ellipse cx="-1.900" cy="-1.800" rx=".8" ry="1.900" fill="#fff" opacity=".6" transform="rotate(18 -1.900 -1.800)"/></g>`;
          })
        )
        + frame('#fff', 1.2, 1.6)
    ],
    bk_web: [
      '#ff9a3c',
      `<defs>${rad('a', '#6a2fa0', '#341157', '#12041f')}</defs>`
        + bg('url(#a)')
        + many(
          14,
          i =>
            `<path d="M25 30L${n(25 + Math.cos(i * 0.4488) * 60)} ${n(30 + Math.sin(i * 0.4488) * 60)}" stroke="#eadcff" stroke-width=".5" opacity=".75"/>`
        )
        + [5, 10, 16, 23, 31, 40]
          .map(r =>
            l(
              Array.from({ length: 15 }, (_, i) => {
                const a = i * 0.4488,
                  b = a - 0.2244;
                return i
                  ? `Q${n(25 + Math.cos(b) * r * 0.84)} ${n(30 + Math.sin(b) * r * 0.84)} ${n(25 + Math.cos(a) * r)} ${n(30 + Math.sin(a) * r)}`
                  : `M${n(25 + r)} 30`;
              }).join(''),
              '#eadcff',
              0.5,
              'opacity=".75"'
            )
          )
          .join('')
        + [1, -1]
          .map(
            k =>
              `<g transform="translate(25 32) scale(${k} 1)">${l('M2-1L8-6l3 1M2.500 1L10-1l2.500 3M2.500 3L9 5l1.500 5M1.500 4.500L5 9l-1 5', '#0b0414', 1.2)}</g>`
          )
          .join('')
        + `<ellipse cx="25" cy="34" rx="4" ry="5" fill="#0b0414"/>`
        + c(25, 28.5, 2.7, '#0b0414')
        + c(24, 28, 0.6, '#ff5a3c')
        + c(26, 28, 0.6, '#ff5a3c')
        + p('M23.500 33l3 0-1.500 2 1.500 2h-3l1.500-2z', '#ff7a1f')
        + `<g transform="translate(25 62)"><ellipse cx="-5" rx="4.500" ry="5.500" fill="#c4560e"/><ellipse cx="5" rx="4.500" ry="5.500" fill="#c4560e"/><ellipse rx="5" ry="5.800" fill="#f78a24"/><path d="M-1-5.500q0-3 2.500-3.500l.3 1.500q-1.200.5-1 2z" fill="#4a6a2a"/><path d="M-5.500-.5h3.300l-1.700-2.700zM5.500-.5H2.200l1.700-2.700zM-6 1.500Q0 4.500 6 1.500 3 5.200 0 5.200T-6 1.500z" fill="#ffe27a"/></g>`
        + frame('#ff9a3c', 0.9, 1.8)
    ],
    bk_wave: [
      '#dfeefc',
      bg('#0e3768')
        + many(12, r =>
          many(7, i => {
            const x = i * 10 - 5 + (r % 2) * 5,
              y = r * 6.5 + 4;
            return (
              c(x, y + 3, 5.7, '#0e3768', 'stroke="#e9f5ff" stroke-width=".9"')
              + c(x, y + 3, 3.8, 'none', 'stroke="#7fc0f0" stroke-width=".9"')
              + c(x, y + 3, 1.9, '#3f8fd0')
            );
          })
        )
    ],
    bk_race: [
      '#fff',
      bg('#f6f6f4')
        + many(14, r => many(10, i => ((r + i) % 2 ? `<rect x="${i * 5}" y="${r * 5}" width="5" height="5" fill="#16181c"/>` : '')))
        + p('M0 24q12-6 25 0t25 0v22q-12 6-25 0t-25 0z', '#d3202f')
        + l('M0 27q12-6 25 0t25 0M0 43q12 5 25 0t25 0', '#fff', 0.8)
        + `<g transform="translate(25 35) scale(.62)">${p(SPADE, '#fff')}</g>`
    ],
    bk_pizza: [
      '#a8622a',
      bg('#f7c948')
        + many(26, () => c(n(rnd(1, 49)), n(rnd(1, 69)), n(rnd(1.5, 4)), rnd() < 0.5 ? '#ffe08a' : '#eeb02e'))
        + [
          [12, 12, 6],
          [35, 18, 6.5],
          [18, 33, 6.8],
          [40, 43, 6],
          [14, 55, 6.5],
          [34, 62, 5.5]
        ]
          .map(
            ([x, y, r]) =>
              c(x, y + 0.7, r, '#8f2413')
              + c(x, y, r, '#d0402a')
              + c(x - r * 0.3, y - r * 0.3, r * 0.5, '#e2624a')
              + c(x + 1.8, y + 1.6, 0.8, '#a32c1a')
              + c(x - 2, y + 2, 0.7, '#a32c1a')
          )
          .join('')
        + [
          [25, 20, 30],
          [28, 46, -40],
          [7, 24, 80],
          [42, 30, 10],
          [24, 63, 60],
          [45, 8, -20]
        ]
          .map(
            ([x, y, a]) =>
              `<g transform="translate(${x} ${y}) rotate(${a})">${p('M-4 0Q0-3.500 4 0 0 3.500-4 0z', '#3f8f3a')}${l('M-3 0h6', '#a7d98a', 0.5)}</g>`
          )
          .join('')
        + [
          [8, 40],
          [30, 8],
          [44, 56],
          [22, 48]
        ]
          .map(([x, y]) => c(x, y, 2.2, '#2a2320') + c(x, y, 0.9, '#f7c948'))
          .join('')
    ],
    bk_paw: [
      '#fff',
      bg('#ff9ec0')
        + many(6, r =>
          many(4, i => {
            const x = i * 15 + (r % 2) * 7.5 - 1,
              y = r * 13 + 3;
            return `<g transform="translate(${x} ${y}) rotate(${(r + i) % 2 ? 18 : -18}) scale(.8)" opacity=".75">${p('M0 .5c3 0 4.500 2.500 4 4.300C3.500 6.700 1.500 6 0 6s-3.500.7-4-1.200C-4.500 3 -3 .5 0 .5z', '#fff')}${c(-4.2, -0.4, 1.5, '#fff')}${c(-1.5, -2.6, 1.6, '#fff')}${c(1.5, -2.6, 1.6, '#fff')}${c(4.2, -0.4, 1.5, '#fff')}</g>`;
          })
        )
        + c(25, 35, 15.5, '#fff')
        + c(25, 35, 14, '#ffd3e2')
        + p('M14.500 33l-.5-11 8 5zM35.500 33l.5-11-8 5z', '#4a3a44')
        + p('M16 28.500l-.3-4 3.600 2.500zM34 28.500l.3-4-3.600 2.500z', '#ff9ec0')
        + `<ellipse cx="25" cy="36.500" rx="11.500" ry="9.800" fill="#4a3a44"/>`
        + `<ellipse cx="20.500" cy="35.500" rx="2.700" ry="3" fill="#ffe14d"/><ellipse cx="29.500" cy="35.500" rx="2.700" ry="3" fill="#ffe14d"/><ellipse cx="20.500" cy="35.500" rx=".9" ry="2.400" fill="#1a1216"/><ellipse cx="29.500" cy="35.500" rx=".9" ry="2.400" fill="#1a1216"/>`
        + p('M23.700 39.500h2.600L25 41z', '#ff9ec0')
        + l('M25 41q-1.500 2-3 .8M25 41q1.500 2 3 .8M15 38.500l-5-.8M15 40.500l-5 1M35 38.500l5-.8M35 40.500l5 1', '#fff', 0.6)
    ],
    bk_circuit: [
      '#c9a24a',
      bg('#0c3b2a')
        + both(
          l(
            'M4 6h8l4 4v8M4 12h5l3 3v9l4 4M4 20h3l3 3v12M10 4v3M18 3v7l5 5v8M25 3v14M32 3v7l-5 5v8M40 4v3M46 6h-8l-4 4v8M46 12h-5l-3 3v9l-4 4M46 20h-3l-3 3v12M4 28h3v7M46 28h-3v7',
            '#e0b84f',
            0.8
          )
            + [
              [4, 6],
              [4, 12],
              [4, 20],
              [4, 28],
              [46, 6],
              [46, 12],
              [46, 20],
              [46, 28],
              [18, 3.5],
              [25, 3.5],
              [32, 3.5]
            ]
              .map(([x, y]) => c(x, y, 1.3, '#e0b84f') + c(x, y, 0.5, '#0c3b2a'))
              .join('')
        )
        + many(7, i => `<path d="M${15.5 + i * 3.2} 21.500v27" stroke="#d8dee2" stroke-width="1"/>`)
        + many(6, i => `<path d="M11.500 ${27 + i * 3.2}h27" stroke="#d8dee2" stroke-width="1"/>`)
        + '<rect x="14" y="24" width="22" height="22" rx="1.500" fill="#15181d" stroke="#3a4048" stroke-width=".8"/>'
        + `<g transform="translate(25 34.500) scale(.68)">${p(SPADE, '#5dffb0')}</g>`
        + c(16.5, 26.5, 0.9, '#5dffb0')
    ],
    bk_rose: [
      '#e9c7a0',
      bg('#141a22')
        + many(16, i => {
          const x = [6, 25, 44][i % 3] + rnd(-3, 3),
            y = 4 + i * 4.3,
            a = rnd(0, 360);
          return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(a)})">${p('M0 0Q6-5 11 0 6 5 0 0z', '#2f6d42')}${l('M0 0h9', '#6fb27c', 0.5)}</g>`;
        })
        + [
          [13, 13, 8.5, 0],
          [37, 10, 7, 1],
          [40, 30, 8, 0],
          [10, 36, 7.5, 1],
          [27, 44, 9.5, 0],
          [43, 56, 7, 1],
          [11, 59, 8.5, 0],
          [28, 65, 5.5, 1]
        ]
          .map(([x, y, r, k]) => {
            const A = k ? ['#7d1430', '#b3264a', '#e0567a'] : ['#8a0f1c', '#c8202f', '#f0525c'];
            return (
              many(5, i => {
                const a = i * 1.257 + r;
                return c(n(x + Math.cos(a) * r * 0.5), n(y + Math.sin(a) * r * 0.5), n(r * 0.58), A[0], `stroke="${A[1]}" stroke-width=".5"`);
              })
              + c(x, y, r * 0.66, A[1])
              + l(
                `M${n(x - r * 0.42)} ${y}a${n(r * 0.42)} ${n(r * 0.42)} 0 1 1 ${n(r * 0.5)} ${n(r * 0.4)}a${n(r * 0.3)} ${n(r * 0.3)} 0 0 1-${n(r * 0.2)}-${n(r * 0.55)}`,
                A[2],
                0.9
              )
            );
          })
          .join('')
        + frame('#e9c7a0', 0.7, 1.5)
    ],
    bk_me: [
      '#f2c14e',
      `<defs>${rad('a', '#3f6fd0', '#152c66', '#0a1738')}</defs>`
        + bg('url(#a)')
        + many(
          24,
          i =>
            `<path d="M25 35L${n(25 + Math.cos(i * 0.2618) * 50)} ${n(35 + Math.sin(i * 0.2618) * 50)}" stroke="#f2c14e" stroke-width=".5" opacity=".45"/>`
        )
        + frame('#f2c14e', 1, 2.5)
        + frame('#f2c14e', 0.4, 4.3)
        + both(
          `<g transform="translate(8.700 9.700) scale(.36)">${p(SPADE, '#f2c14e')}</g><g transform="translate(41.300 9.700) scale(.36)">${p(SPADE, '#f2c14e')}</g>`
        )
        + p('M10 53q15 5 30 0l3 6q-18 6-36 0z', '#f2c14e', 'stroke="#8a5d10" stroke-width=".5"')
        + p('M17 11l-1.500-6 4.500 3 5-5 5 5 4.500-3L33 11z', '#f2c14e', 'stroke="#8a5d10" stroke-width=".5"')
    ],
    bk_koi: [
      '#dff1ea',
      `<defs>${rad('a', '#2f8f95', '#12565f', '#083037')}</defs>`
        + bg('url(#a)')
        + [
          [12, 14, 8],
          [40, 55, 9],
          [25, 35, 20],
          [25, 35, 23],
          [38, 10, 5]
        ]
          .map(([x, y, r]) => c(x, y, r, 'none', 'stroke="#bff0ea" stroke-width=".5" opacity=".5"'))
          .join('')
        + both(
          `<g transform="translate(8 60) rotate(-25)">${p('M0-7a7 7 0 1 1-4.500 1.600L0 0z', '#3f9a56', 'stroke="#256b3a" stroke-width=".6"')}${l('M0 0l5 3M0 0l-2 6M0 0l5.500-3', '#8fd39a', 0.5)}</g>`
            + p('M38 24C40 36 31 44 21 43 13 42 11 36 13 31c2 5 6 6.500 10 5 6-2 6-9 15-12z', '#fff8f0')
            + p(
              'M38 24c1.500 6 0 11-3.500 14.500-3.500-1.500-5.500-4-5.500-7.500 2-3 5-5.500 9-7zM24 43c-4.500.3-8-1.300-9.800-4 2.300 0 7 .3 10.800-2.300z',
              '#ff5a2a'
            )
            + p('M36.500 23q4-4 8-3.500-2 2-2.500 4 .5 2.500 3 4-5 .8-8.500-2z', '#ffb08a', 'opacity=".95"')
            + p('M31 40q3 3 3 6.500-4-1-6-4z', '#ffb08a', 'opacity=".9"')
            + c(15.3, 34.5, 0.9, '#1a1216')
            + l('M12.800 32q-2 0-3 1.500M13 34.500q-1.500 1-1.500 2.500', '#fff8f0', 0.5)
        )
        + `<g transform="translate(25 35)">${many(8, i => `<path d="M0 0Q2-3.500 0-6-2-3.500 0 0z" fill="${i % 2 ? '#ffd0e0' : '#ff9ec0'}" transform="rotate(${i * 45})"/>`)}${c(0, 0, 1.4, '#ffe14d')}</g>`
    ],
    bk_lion: [
      '#e0a93a',
      `<defs>${rad('a', '#8f1424', '#5a0a16', '#2c040a')}</defs>`
        + bg('url(#a)')
        + many(9, r => many(6, i => `<g transform="translate(${i * 10 + (r % 2) * 5 - 2} ${r * 8.5 + 1}) scale(.16)">${p(SPADE, '#f2c14e55')}</g>`))
        + frame('#f2c14e', 1.1, 2)
        + frame('#f2c14e', 0.4, 4)
        + many(
          18,
          i =>
            `<path d="M0-7Q5.500-14 0-20-5.500-14 0-7z" fill="${i % 2 ? '#c98a1a' : '#f2c14e'}" stroke="#7a4a08" stroke-width=".5" transform="translate(25 35) rotate(${i * 20})"/>`
        )
        + many(
          12,
          i =>
            `<path d="M0-5Q4-10 0-14.500-4-10 0-5z" fill="${i % 2 ? '#ffdc80' : '#e0a22a'}" stroke="#7a4a08" stroke-width=".4" transform="translate(25 35) rotate(${i * 30 + 15})"/>`
        )
        + p(
          'M25 24.500c6 0 9.500 4 9.500 9.500 0 6-4.500 11.500-9.500 11.500S15.500 40 15.500 34c0-5.500 3.500-9.500 9.500-9.500z',
          '#ffd878',
          'stroke="#7a4a08" stroke-width=".6"'
        )
        + p('M18 31.500l5 1.300-1 1.700-3.500-.8zM32 31.500l-5 1.300 1 1.700 3.500-.8z', '#3a1c04')
        + p('M22.800 37.500h4.400L25 40z', '#3a1c04')
        + l(
          'M25 40v1.500q-2 2-4 .5M25 41.500q2 2 4 .5M23.700 33.500l-.6 4M26.300 33.500l.6 4M19 39l-4 .7M31 39l4 .7M19 40.700l-3.500 2M31 40.700l3.500 2',
          '#7a4a08',
          0.6
        )
        + p('M18 23.500l-1-6 4 2.500 4-4.500 4 4.500 4-2.500-1 6q-7-2-14 0z', '#ffe9a8', 'stroke="#7a4a08" stroke-width=".6"')
        + c(25, 20, 0.9, '#e0283a')
    ],
    bk_neon: [
      '#2a0f4a',
      `<defs>${lin('a', '#0b0628', '#3a0f66', '#c0307a')}${lin('b', '#ffe14d', '#ff5a8a')}</defs>`
        + bg('url(#a)')
        + many(24, () => c(n(rnd(1, 49)), n(rnd(1, 26)), n(rnd(0.2, 0.6)), '#fff'))
        + c(25, 33, 13, 'url(#b)')
        + many(5, i => `<rect x="10" y="${34 + i * 2.6}" width="30" height="${0.7 + i * 0.25}" fill="#5a1670"/>`)
        + many(9, i => {
          const h = [15, 22, 12, 9, 7, 10, 13, 24, 16][i],
            x = i * 5.7 - 0.7;
          return (
            `<rect x="${n(x)}" y="${46 - h}" width="5" height="${h}" fill="#12062e" stroke="#3de0ff" stroke-width=".4"/>`
            + many(
              Math.floor(h / 3),
              j =>
                `<rect x="${n(x + 1 + (j % 2) * 1.7)}" y="${n(46 - h + 1.5 + j * 2.8)}" width="1.200" height="1.200" fill="${j % 3 ? '#ffe14d' : '#ff5fd0'}"/>`
            )
          );
        })
        + '<rect y="46" width="50" height="24" fill="#12062e"/>'
        + many(11, i => `<path d="M${25 + (i - 5) * 3} 46L${25 + (i - 5) * 13} 70" stroke="#ff4fc0" stroke-width=".6"/>`)
        + [46, 48, 51, 55, 60.5, 67].map(y => `<path d="M0 ${y}h50" stroke="#ff4fc0" stroke-width=".6"/>`).join('')
    ],
    bk_aurora: [
      '#bfe9ff',
      `<defs>${lin('a', '#040a24', '#0a2148', '#12406a')}</defs>`
        + bg('url(#a)')
        + many(40, () => c(n(rnd(1, 49)), n(rnd(1, 45)), n(rnd(0.15, 0.55)), '#fff'))
        + p('M0 24C10 14 18 30 28 20S44 8 50 14v14C42 22 38 32 28 36S8 30 0 40z', '#3dffb0', 'opacity=".5"')
        + p('M0 14C12 24 20 8 32 14s14 4 18-2v10c-8 6-14 0-22 2S10 34 0 26z', '#8a6bff', 'opacity=".5"')
        + p('M0 30c14-6 20 6 30 0s14-10 20-6v6c-8-2-14 8-22 10S10 36 0 40z', '#5dffe0', 'opacity=".45"')
        + p('M0 58l9-14 5 6 9-17 8 13 5-6 14 17v13H0z', '#0b1c3a')
        + p(
          'M23 33l-4.500 8.500 3-1.500 1.700 3 2.300-3.500 2.500 1.500zM9 44l-3 5 2.500-1 2.300 2 .8-2.700zM36 40l-3 4 2.500-.5 1.500 2 1.500-2.500 1.500.5z',
          '#e6f4ff'
        )
        + p('M0 60q12-4 25 0t25-1v11H0z', '#dcecff')
        + [
          [6, 62],
          [12, 64],
          [42, 61],
          [37, 65]
        ]
          .map(([x, y]) => p(`M${x} ${y - 9}l-3.500 9h7z`, '#0a2a2c'))
          .join('')
        + p('M22 64.500a4.500 4 0 0 1 9 0z', '#fff')
        + p('M25 64.500a1.500 1.800 0 0 1 3 0z', '#ffb84a')
    ],
    bk_phoenix: [
      '#ffcf5a',
      `<defs>${rad('a', '#c8281a', '#6a0a14', '#1c0308')}${lin('b', '#fff3b0', '#ffb52e', '#e8401a')}</defs>`
        + bg('url(#a)')
        + many(26, () => c(n(rnd(2, 48)), n(rnd(2, 68)), n(rnd(0.3, 0.9)), rnd() < 0.5 ? '#ffcf5a' : '#ff7a2a'))
        + frame('#ffcf5a', 0.8, 2)
        + [1, -1]
          .map(
            k =>
              `<g transform="translate(25 0) scale(${k} 1)">`
              + many(7, i =>
                p(
                  `M2 ${n(33 + i * 0.8)}C${n(9 + i * 1.2)} ${n(30 - i * 1.5)} ${n(18 - i * 1.3)} ${n(17 + i * 3.3)} ${n(21 - i * 1.2)} ${n(9 + i * 4.7)} ${n(19 - i)} ${n(24 + i * 3)} ${n(12 - i)} ${n(36 + i * 1.6)} 2 ${n(40 + i * 0.6)}z`,
                  ['#ffe27a', '#ffb52e', '#ff8a1f', '#ff6a1a', '#f04a18', '#d8301a', '#b81c1a'][6 - i],
                  'stroke="#7a1208" stroke-width=".35"'
                )
              )
              + many(
                3,
                i =>
                  p(
                    `M0 45C${2 + i * 2} 52 ${3 + i * 4} 56 ${2 + i * 5} ${66 - i * 3} ${5 + i * 5} ${58 - i * 2} ${4 + i * 3} 50 1.500 43z`,
                    ['#ffe27a', '#ff8a1f', '#e8401a'][i],
                    'stroke="#7a1208" stroke-width=".35"'
                  ) + c(2.2 + i * 5, 64.5 - i * 3, 1.3, '#3de0ff', 'stroke="#fff3b0" stroke-width=".5"')
              )
              + '</g>'
          )
          .join('')
        + p('M25 21c4 3 5 9 4 14s-2 10-4 13c-2-3-3-8-4-13s0-11 4-14z', 'url(#b)', 'stroke="#7a1208" stroke-width=".5"')
        + p(
          'M25 13.500c3 0 4.300 2.500 3.800 5-.4 2.200-1.800 4-3.800 5.500-2-1.500-3.400-3.300-3.800-5.500-.5-2.500.8-5 3.800-5z',
          '#ffe27a',
          'stroke="#7a1208" stroke-width=".5"'
        )
        + p('M25 14q-3.500-4-2.500-8 1.500 3 2.500 4 1-1 2.500-4 1 4-2.500 8z', '#ff8a1f')
        + p('M23.800 19.500h2.400L25 23z', '#a8480a')
        + c(23.3, 17.8, 0.7, '#2a0608')
        + c(26.7, 17.8, 0.7, '#2a0608')
    ],
    bk_holo: [
      '#e8f6ff',
      `<defs><linearGradient id="a" x2="1" y2="1">${['#ff9ad5', '#ffe08a', '#9dffc4', '#8ad8ff', '#c79bff', '#ff9ad5'].map((v, i) => `<stop offset="${i / 5}" stop-color="${v}"/>`).join('')}</linearGradient></defs>`
        + bg('url(#a)')
        + many(9, r =>
          many(
            7,
            i =>
              `<path d="M${i * 9 - 4 + (r % 2) * 4.5} ${r * 8}l4.500-2.600 4.500 2.600v5.200l-4.500 2.600-4.500-2.600z" fill="${['#ffffff55', '#ffffff18', '#0000000c'][(r * 2 + i) % 3]}" stroke="#ffffff90" stroke-width=".4"/>`
          )
        )
        + c(25, 35, 14, '#ffffff66', 'stroke="#fff" stroke-width=".9"')
        + c(25, 35, 11.5, 'none', 'stroke="#ffffffb0" stroke-width=".5"')
        + `<g transform="translate(25 34.200) scale(.86)">${p(SPADE, '#5a2a9a')}</g>`
        + frame('#ffffff', 0.9, 2)
    ]
  };
  const uri = a =>
    `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 70" preserveAspectRatio="none">${a}</svg>`).replace(/'/g, '%27')}")`;
  const css = () =>
    Object.entries(ART)
      .map(
        ([id, [edge, art]]) =>
          `#stage[data-back=${id}] .back:not([class*=b_]),.back.b_${id}{background:${uri(art)} center/100% 100%;border-color:${edge}}`
      )
      .join('\n');
  root.Backs = { css, list: Object.keys(ART) };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Backs;
})(globalThis);
