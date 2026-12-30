/* Diamanttruhe: gibt es nirgends zu kaufen, nur für die großen Siege. Reine Regeln, die Anzeige ist in ui/13_diamanttruhe.js.
   Verdient wird sie aus den Sternen der Story ausgerechnet: Level 25 (Diamantkönig) und Level 30 je eine, danach je Boss eine, für den letzten drei.
   Dazu ist jeder Stern ab Level 31 ein Splitter, SPLITTER davon ergeben eine Truhe. Gezählt werden nur die geöffneten (life.dia). Darum bekommt auch jeder seine Truhen, der die Level schon früher geschafft hat.
   Drei Schlösser: Chips (wachsen mit dem Level), ein Faktor, ein Teil der Klasse Luxus oder Legendär. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    M = node ? require('./money.js') : root.Money;
  const PREIS = { 25: 1, 30: 1, 35: 1, 40: 1, 45: 1, 50: 1, 55: 1, 60: 3 },
    SPLITTER = 10,
    MAL = [
      [2, 55],
      [3, 30],
      [5, 12],
      [10, 3]
    ],
    TEIL = [
      [2, 70],
      [3, 30]
    ]; // [Klasse, Prozent]
  const splitter = st => Object.keys(st).reduce((a, k) => a + (+k > 30 ? st[k] || 0 : 0), 0),
    verdient = st => Object.keys(PREIS).reduce((a, k) => a + (st[k] ? PREIS[k] : 0), 0) + Math.floor(splitter(st) / SPLITTER),
    offen = (c, st) => Math.max(0, verdient(st) - (c.dia || 0)),
    grund = lv => Math.round((500000 + 4000 * lv * lv) / 10000) * 10000;
  const zieh = l => {
    let r = P.rnd() * 100;
    for (const [x, o] of l) if ((r -= o) < 0) return x;
    return l[0][0];
  };
  // c Karriere, w Konto, st Sterne, lv Level. {chips, mal, item | null, statt, summe}: alles ist sofort gutgeschrieben
  function oeffnen(c, w, st, lv) {
    if (!offen(c, st)) return null;
    const chips = grund(lv),
      mal = zieh(MAL),
      wunsch = zieh(TEIL),
      frei = t => M.ITEMS.filter(i => i.tier === t && i.price && i.x !== 'fest' && !w.own.includes(i.id)),
      pool = [frei(wunsch), frei(5 - wunsch)].find(l => l.length),
      item = pool ? pool[Math.floor(P.rnd() * pool.length)].id : null,
      statt = item ? 0 : chips; // schon alles da: noch einmal die Chips
    if (item) {
      w.own.push(item);
      (w.kiste || (w.kiste = {}))[item] = chips; // beim Verkauf höchstens so viel, siehe Money.worth
    }
    w.chips += chips * mal + statt;
    c.dia = (c.dia || 0) + 1; // zuletzt: geht vorher etwas schief, ist die Truhe nicht weg
    return { chips, mal, item, statt, summe: chips * mal + statt };
  }
  const api = { PREIS, SPLITTER, MAL, TEIL, splitter, verdient, offen, grund, oeffnen };
  if (node) module.exports = api;
  else root.Diamant = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
