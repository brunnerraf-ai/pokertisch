/* Feiertage: wann welches Fest ist, was es dann gibt und die kleine Aufgabe mit Geschenk. Kennt keine Anzeige.
   Fortschritt steht in der Karriere: life.fest = {k: 'xmas2026', n: Hände, got: 1} */
(function (root) {
  'use strict';
  const GOAL = 10,
    DAY = 864e5;
  // Ostersonntag nach dem gregorianischen Kalender (Verfahren von Meeus und Butcher)
  function easter(y) {
    const a = y % 19,
      b = Math.floor(y / 100),
      c = y % 100,
      d = Math.floor(b / 4),
      e = b % 4,
      f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4),
      k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7,
      m = Math.floor((a + 11 * h + 22 * l) / 451),
      n = h + l - 7 * m + 114;
    return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  }
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n),
    fix = (m, t) => y => new Date(y, m - 1, t);
  // von und bis: erster und letzter Tag. gift gibt es geschenkt, items kann man nur in dieser Zeit kaufen (Preise in money.js)
  const FESTE = [
    {
      id: 'xmas',
      name: 'Weihnachten',
      place: 'Weihnachtsmarkt',
      from: fix(12, 18),
      to: fix(12, 27),
      gift: 'santa',
      items: ['antlers', 'suit_xmas', 'bk_xmas', 'fx_xmas'],
      hello: 'Frohe Weihnachten!'
    },
    {
      id: 'silvester',
      name: 'Silvester',
      place: 'Dachterrasse',
      from: fix(12, 28),
      to: y => new Date(y + 1, 0, 2),
      gift: 'glitter',
      items: ['starband', 'suit_party', 'bk_midnight', 'fx_midnight'],
      hello: 'Guten Rutsch!'
    },
    {
      id: 'ostern',
      name: 'Ostern',
      place: 'Osterwiese',
      from: y => add(easter(y), -7),
      to: y => add(easter(y), 1),
      gift: 'bunny',
      items: ['wreath', 'suit_bunny', 'bk_eggs', 'fx_eggs'],
      hello: 'Frohe Ostern!'
    },
    {
      id: 'halloween',
      name: 'Halloween',
      place: 'Geisterhaus',
      from: fix(10, 24),
      to: fix(11, 1),
      gift: 'witch',
      items: ['pumpkin', 'suit_bones', 'bk_web', 'fx_ghosts'],
      hello: 'Süßes oder Saures!'
    }
  ];
  const byId = Object.fromEntries(FESTE.map(f => [f.id, f])),
    ofItem = id => FESTE.find(f => f.gift === id || f.items.includes(id));
  const one = (f, y, d) => {
    const a = f.from(y),
      b = f.to(y);
    return d >= a && d < add(b, 1) ? Object.assign({}, f, { key: f.id + y, end: b, left: Math.round((b - add(d, 0)) / DAY) + 1 }) : null;
  }; // left: Tage, heute zählt mit
  // Welches Fest ist heute? null = keins
  function now(d = new Date()) {
    if (root.FEST !== undefined) {
      const f = byId[root.FEST];
      return f
        ? Object.assign({}, f, { key: f.id + 'test', end: f.to(f.to(d.getFullYear()) < add(d, 0) ? d.getFullYear() + 1 : d.getFullYear()), left: 4 })
        : null;
    }
    /* nur für Tests und die Vorschau */ for (const y of [d.getFullYear(), d.getFullYear() - 1])
      for (const f of FESTE) {
        const x = one(f, y, d);
        if (x) return x;
      }
    return null;
  }
  const open = (id, d) => {
    const f = now(d);
    return !!f && f.items.includes(id);
  };
  // Nächster Termin eines Fests, für die Anzeige im Shop
  function next(id, d = new Date()) {
    const f = byId[id];
    for (const y of [d.getFullYear(), d.getFullYear() + 1]) if (f.from(y) >= add(d, 0)) return f.from(y);
    return null;
  }
  /* Eine Hand um Chips ist gespielt. Nach GOAL Händen gibt es das Geschenk; wer es schon hat, bekommt eine Level-Truhe */
  function state(life, f) {
    return life.fest && life.fest.k === f.key ? life.fest : { k: f.key, n: 0 };
  }
  function hand(life, purse, d) {
    const f = now(d);
    if (!f) return null;
    const s = (life.fest = state(life, f));
    if (s.got) return null;
    s.n++;
    if (s.n < GOAL) return null;
    s.got = 1;
    if (purse.own.includes(f.gift)) {
      life.chests = (life.chests || 0) + 1;
      return { f, chest: 1 };
    }
    purse.own.push(f.gift);
    return { f, item: f.gift };
  }
  const api = { FESTE, GOAL, byId, easter, now, open, next, ofItem, state, hand };
  root.Feste = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
