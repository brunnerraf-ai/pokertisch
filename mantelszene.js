/* „Fall gelöst“: nächtliche Gasse im Regen, eine Laterne geht an, davor die eigene Figur im Mitternachtsmantel. Kennt das Spiel nicht, liefert nur das Bild.
   Aussehen und Bewegung stehen in ui/7_mantel.css. Bewegt werden nur transform und opacity */
(function (root) {
  'use strict';
  const viele = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(''),
    z = n => {
      const x = Math.sin(n * 91.7) * 9301.3;
      return x - Math.floor(x);
    };
  // Eine Hauswand in Fluchtlinien: Fenster, manche erleuchtet
  const wand = (links, an) =>
    viele(12, i => {
      const s = i % 3,
        r = Math.floor(i / 3),
        x = links ? 18 + s * 62 : 782 - s * 62,
        w = 34 - s * 5,
        h = 46 - s * 6,
        y = 26 + r * (74 - s * 7) + s * 13,
        hell = an.includes(i),
        d = links ? 1 : -1;
      return `<path d="M${x} ${y}l${d * w} ${4}v${h}l${-d * w} ${3}z" fill="${hell ? 'url(#mzfen)' : '#0a0f1f'}" stroke="#05070f" stroke-width="2.500"/><path d="M${x + (d * w) / 2} ${y + 2}v${h + 3}M${x} ${y + h / 2}l${d * w} 3" stroke="#05070f" stroke-width="1.800"/>`;
    });
  const gasse = `<svg class="mz-bild" viewBox="0 0 800 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
      <linearGradient id="mzhimmel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070b1c"/><stop offset=".55" stop-color="#1c2550"/><stop offset="1" stop-color="#3a2b55"/></linearGradient>
      <linearGradient id="mzwandl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d1226"/><stop offset="1" stop-color="#1b2342"/></linearGradient>
      <linearGradient id="mzwandr" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#0d1226"/><stop offset="1" stop-color="#1b2342"/></linearGradient>
      <linearGradient id="mzfen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#b8661f"/></linearGradient>
      <linearGradient id="mzweg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f52"/><stop offset="1" stop-color="#080a16"/></linearGradient>
      <radialGradient id="mzmond"><stop offset="0" stop-color="#fff8dc"/><stop offset=".3" stop-color="#ffeeb5"/><stop offset=".34" stop-color="#ffeeb566"/><stop offset="1" stop-color="#ffeeb500"/></radialGradient></defs>
    <rect width="800" height="400" fill="url(#mzhimmel)"/><circle class="mz-mond" cx="430" cy="78" r="86" fill="url(#mzmond)"/>
    <path d="M250 290V150h26v-30h34v44h30v-60l16-20 16 20v70h40v-34h44v52h34v-30h40v128z" fill="#121833"/><g fill="#ffcf7a" opacity=".7">${viele(16, i => `<rect x="${262 + Math.floor(z(i) * 260)}" y="${182 + Math.floor(z(i + 40) * 78)}" width="4" height="6"/>`)}</g>
    <path d="M0 0h210l54 96v196L0 372z" fill="url(#mzwandl)"/><path d="M800 0H590l-54 96v196l264 80z" fill="url(#mzwandr)"/>
    ${wand(true, [1, 5, 9])}${wand(false, [0, 4, 8, 10])}
    <path d="M0 372l264-82h272l264 82v28H0z" fill="url(#mzweg)"/>
    <g fill="none" stroke="#7f8fd0" stroke-opacity=".17" stroke-width="1.600">${viele(8, r => {
      const y = 300 + r * r * 1.75;
      return `<path d="M0 ${y.toFixed(1)}h800"/>${viele(14, i => {
        const x = 400 + (i - 6.5 + (r % 2) / 2) * (26 + r * 11),
          y2 = 300 + (r + 1) * (r + 1) * 1.75;
        return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${(400 + (x - 400) * 1.13).toFixed(1)} ${y2.toFixed(1)}"/>`;
      })}`;
    })}</g></svg>`;
  // Laterne und Lichtkegel, eigene Ebene. Mitte unten steht die Figur
  const laterne = `<svg class="mz-lampe" viewBox="0 0 200 400" aria-hidden="true"><defs><linearGradient id="mzkegel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".85"/><stop offset=".5" stop-color="#ffc961" stop-opacity=".3"/><stop offset="1" stop-color="#ffb84a" stop-opacity=".1"/></linearGradient><radialGradient id="mzglut"><stop offset="0" stop-color="#fffbe8"/><stop offset=".2" stop-color="#ffe08a" stop-opacity=".85"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient><radialGradient id="mzpf"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb84a" stop-opacity="0"/></radialGradient></defs>
    <g class="mz-licht"><path d="M84 58h32l74 330H10z" fill="url(#mzkegel)"/><ellipse cx="100" cy="380" rx="98" ry="17" fill="url(#mzpf)"/><circle cx="100" cy="52" r="62" fill="url(#mzglut)"/></g>
    <path d="M178 400V34q0-20-20-20h-42q-16 0-16 14" stroke="#05060d" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M175.500 400V34q0-17.500-17.500-17.500h-42" stroke="#7d6a45" stroke-opacity=".7" stroke-width="1.200" fill="none"/><path d="M168 392h20l5 8h-30zM170 250h16v7h-16z" fill="#05060d"/>
    <path d="M84 56l6-28h20l6 28z" fill="#0b0d18"/><path d="M88 54l5-22h14l5 22z" fill="#2a2a3d"/><path class="mz-licht" d="M88 54l5-22h14l5 22z" fill="#fff0bd"/><path d="M80 56h40v5H80zM92 22h16v7H92z" fill="#05060d"/></svg>`;
  const nebel = '<i class="mz-nebel"></i><i class="mz-nebel b"></i>',
    regen = '<i class="mz-regen"></i><i class="mz-regen b"></i>',
    funkel = viele(
      9,
      i =>
        `<b class="mz-funkel" style="left:${(8 + z(i + 3) * 84).toFixed(0)}%;top:${(6 + z(i + 17) * 78).toFixed(0)}%;--d:${(z(i + 31) * 2.4).toFixed(2)}s;--g:${(0.6 + z(i + 9)).toFixed(2)}"></b>`
    );
  // figur: fertiges Bild der ganzen Figur, rechts: Text und Knöpfe
  const html = (figur, rechts) =>
    `<div class="mz">${gasse}${nebel}<div class="mz-platz">${laterne}<div class="mz-figur">${figur}</div><div class="mz-glitzer">${funkel}</div></div>${regen}<i class="mz-dunkel"></i><div class="mz-text">${rechts}</div></div>`;
  const api = { html };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Mantelszene = api;
})(typeof window !== 'undefined' ? window : globalThis);
