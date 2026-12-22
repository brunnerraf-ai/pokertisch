/* Karriere: Erfahrung, Level, Bot-Album, Bosse, Tagesaufgaben, Truhen. Kennt keine Anzeige. Nie Echtgeld.
   Stand: {v, xp, stickers: {botId: Anzahl}, boss: {Stufe: 1}, day, tasks: [{id, n, done}], bonus, chests, back, felt, learned: {}} */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, M = node ? require('./money.js') : root.Money, B = node ? require('./bots.js') : root.Bots, P = node ? require('./engine.js') : root.Poker;
  const MAX = 50;
  const TITLES = [[1, 'Anfänger'], [3, 'Kartenfreund'], [5, 'Stammgast'], [8, 'Tischkenner'], [12, 'Rechner'], [16, 'Stratege'], [20, 'Taktiker'], [25, 'Kartenhai'], [30, 'Profi'], [35, 'Champion'], [42, 'Großmeister'], [50, 'Legende']];
  const BACKS = [['red', 1, 'Klassisch Rot'], ['blue', 2, 'Nachtblau'], ['green', 6, 'Smaragd'], ['noir', 12, 'Schwarz-Gold'], ['galaxy', 20, 'Galaxie'], ['diamond', 35, 'Diamant']].map(([id, level, name]) => ({ id, level, name }));
  const FELTS = [['green', 1, 'Passend zum Raum'], ['blue', 4, 'Ozean'], ['wine', 9, 'Bordeaux'], ['violet', 15, 'Violett'], ['black', 24, 'Mitternacht'], ['gold', 40, 'Goldsaal']].map(([id, level, name]) => ({ id, level, name }));
  const BOSS = [['kalle', 'boss_chain', 3], ['sina', 'boss_mask', 8], ['aurelio', 'boss_hat', 13], ['blanche', 'boss_suit', 18], ['magnus', 'boss_aura', 24]].map(([id, item, need], stake) => ({ id, item, need, stake }));
  // ev: Ereignis, das zählt (siehe hand() und track())
  const TASKS = [['play', 15, 'Spiele 15 Hände'], ['win', 4, 'Gewinne 4 Hände'], ['show', 2, 'Gewinne 2 Hände im Showdown'], ['good', 20, 'Triff 20 richtige Entscheidungen'], ['foldpair', 1, 'Folde ein Paar, wenn es richtig ist'], ['steal', 2, 'Gewinne 2 Hände, ohne deine Karten zu zeigen'], ['value', 3, 'Mache 3 richtige Einsätze nach dem Flop'], ['strong', 1, 'Gewinne mit einem Drilling oder besser'], ['bust', 1, 'Nimm einem Gegner alle Chips ab'], ['train', 10, 'Triff 10 richtige Entscheidungen im Übungsmodus'], ['quiz', 5, 'Löse 5 Aufgaben unter Lernen'], ['clean', 5, 'Spiele 5 Hände ohne falsche Entscheidung']].map(([ev, goal, text]) => ({ id: ev, ev, goal, text }));
  const taskById = Object.fromEntries(TASKS.map(t => [t.id, t]));
  // Grundbeträge für Level 1. Ausgezahlt wird über pay(), also mit dem Level gestaffelt.
  const REWARD = { chips: 8000, all: 15000, level: 2500, sticker: 5000, xp: 40 };
  // Chancen je Preisklasse in Prozent. Nichts doppelt: Ist eine Klasse leer, gibt es Chips.
  /* Gratis-Boxen: meistens Chips, Kleidung sehr selten. [Name, Chance in %, von, bis]; die Beträge wachsen mit dem Level.
     Wer kauft, bekommt immer mindestens 80 % des Preises zurück (auch zur Kleidung gibt es diese Chips), im Schnitt deutlich mehr als bezahlt.
     Kein Beinahe-Gewinn. Nach 100 Boxen ohne Kleidung ist sicher ein Teil dabei (fällt genau dann ein Jackpot, kommt es in der nächsten). */
  const BOXES = {
    daily: { name: 'Tagesbox', rows: [['Kleine Chips', 55.8, 4000, 5000], ['Gute Chips', 31, 5500, 8000], ['Viele Chips', 11, 10000, 18700], ['Jackpot', 1, 100000, 100000], ['Trash-Kleidung', 1], ['Seltene Kleidung', .2]] },
    level: { name: 'Level-Truhe', rows: [['Kleine Chips', 51.5, 6400, 7600], ['Gute Chips', 33, 7800, 11000], ['Viele Chips', 11, 13000, 26000], ['Jackpot', 2, 80000, 80000], ['Trash-Kleidung', 2], ['Seltene Kleidung', .5]] }
  };
  const PER_DAY = 3, STASH = 30, SURE = 100;
  /* Pechschutz: So viele Boxen in Folge ohne gutes Teil, dann steigt die Chance in Stufen. Ein gutes Teil setzt den Zähler auf null.
     Gut heißt: Jackpot oder seltene Kleidung (Gratis-Boxen), Luxus (Holztruhe), Legendär (Goldtruhe). Trash-Kleidung zählt nicht.
     [ab so vielen, Prozentpunkte mehr Jackpot, mehr seltene Kleidung, mehr für die gute Klasse der Truhen]; ab LUCK_SURE ist es sicher. */
  const LUCK = [[50, 1.5, 1.5], [60, 2, 3], [70, 3, 5], [80, 4, 8], [90, 6, 14]], LUCK_CHEST = { 50: 5, 60: 10, 70: 15, 80: 25, 90: 40 }, LUCK_SURE = 100, GOOD = { wood: 2, gold: 3 };
  const luck = n => LUCK.reduce((a, s) => n >= s[0] ? s : a, null);
  // Chancen einer Box nach n Boxen ohne gutes Teil; was oben dazukommt, geht bei der häufigsten Klasse weg
  function oddsNow(kind, n) {
    const K = CHESTS[kind], o = K ? K.odds.slice() : BOXES[kind].rows.map(r => r[1]), s = luck(n), most = o.indexOf(Math.max(...o)); if (!s) return o;
    if (K) { o[GOOD[kind]] += LUCK_CHEST[s[0]]; o[most] -= LUCK_CHEST[s[0]]; } else { o[3] += s[1]; o[5] += s[2]; o[most] -= s[1] + s[2]; }
    return o;
  }
  // Nachkaufen mit Spielchips: lohnt sich im Schnitt, darum je Tag begrenzt. Der Preis wächst mit dem Level wie der Inhalt.
  const SHOP = { daily: { price: 5000, max: 5 }, level: { price: 8000, max: 2 } }; // Level-Truhe: Inhalt und Preis mal Level (Level 2: 16.000, Level 10: 80.000)
  const CHESTS = { wood: { name: 'Holztruhe', price: 50000, odds: [62, 33, 5, 0] }, gold: { name: 'Goldtruhe', price: 2000000, odds: [0, 58, 38, 4] } };
  const INSTEAD = [3000, 25000, 200000, 2000000];

  const fresh = () => ({ v: 1, xp: 0, stickers: {}, boss: {}, day: '', tasks: [], bonus: false, chests: 0, boxes: 0, boxDay: '', bought: {}, dry: 0, cold: { box: 0, wood: 0, gold: 0 }, back: 'red', felt: 'green', deck: 'classic', desk: 'room', learned: {} });
  function load(d) { const c = fresh(); if (!d || d.v !== 1) return c; Object.assign(c, d); c.xp = Math.max(0, Math.floor(+d.xp || 0)); c.top = Number.isFinite(+d.top) && d.top > 0 ? Math.floor(+d.top) : oldLevel(c.xp); /* schon erreichte Level geben keine Truhe ein zweites Mal */ for (const k of ['chests', 'boxes', 'dry']) c[k] = Math.max(0, Math.floor(+d[k] || 0)); c.bought = Object.assign({}, d.bought); c.cold = d.cold ? { box: 0, wood: 0, gold: 0 } : { box: Math.min(c.dry, LUCK_SURE - 1), wood: 0, gold: 0 }; if (d.cold) for (const k in c.cold) c.cold[k] = Math.max(0, Math.floor(+d.cold[k] || 0)); c.tasks = (d.tasks || []).filter(t => taskById[t.id]); return c; }
  const step = l => 80 + 25 * (l - 1) + 4 * Math.max(0, l - 5) ** 2; // Erfahrung von Level l zu l + 1, ab Level 6 wächst der Abstand immer schneller
  const oldStep = l => 80 + 25 * (l - 1), oldLevel = xp => { let l = 1; while (l < MAX && xp >= oldStep(l)) { xp -= oldStep(l); l++; } return l; };
  function level(xp) { let l = 1; while (l < MAX && xp >= step(l)) { xp -= step(l); l++; } return { level: l, have: l === MAX ? 0 : xp, need: l === MAX ? 0 : step(l) }; }
  const title = l => TITLES.filter(t => l >= t[0]).pop()[1];
  // Staffelung: Jedes Level macht alle Belohnungen, Boxen und Boxpreise 15 % vom Grundwert größer (Level 10: 2,35-fach, Level 50: 8,35-fach)
  const bonusFactor = xp => 1 + (level(xp).level - 1) * .15, pay = (c, n) => Math.round(n * bonusFactor(c.xp) / 100) * 100, times = (c, kind) => kind === 'level' ? level(c.xp).level : bonusFactor(c.xp), payBox = (c, kind, n) => Math.round(n * times(c, kind) / 100) * 100, de = n => n.toLocaleString('de-DE');
  // Erfahrung gutschreiben. Besseres Outfit bringt bis zu 20 % mehr.
  function gain(c, w, n) {
    const a = level(c.xp).level, add = Math.round(n * (1 + M.style(w).step * .05)); c.xp += add; const b = level(c.xp).level, news = []; c.top = Math.max(c.top || 0, a);
    for (let l = c.top + 1; l <= b; l++) { c.chests++; const n = REWARD.level * l; w.chips += n; news.push(`Level ${l}${title(l) !== title(l - 1) ? ': ' + title(l) : ''}! +${de(n)} Chips und eine Level-Truhe`); for (const x of BACKS) if (x.level === l) news.push('Neuer Kartenrücken: ' + x.name); for (const x of FELTS) if (x.level === l) news.push('Neue Tischfarbe: ' + x.name); }
    c.top = Math.max(c.top, b); return { add, news };
  }
  // Drei Aufgaben je Tag, aus dem Datum bestimmt. Was gestern offen blieb, verfällt ohne Nachteil.
  function today(c, day) {
    if (c.day === day && c.tasks.length === 3) return; c.day = day; c.bonus = false;
    let h = 2166136261; for (const ch of day) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    const pool = TASKS.slice(), out = []; while (out.length < 3) { h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0; h = (h ^ (h >>> 13)) >>> 0; out.push(pool.splice(h % pool.length, 1)[0]); }
    c.tasks = out.map(t => ({ id: t.id, n: 0, done: false }));
  }
  function track(c, w, day, ev) { // ev: {play: 1, win: 1, ...}
    today(c, day); const news = [];
    for (const t of c.tasks) { const T = taskById[t.id], k = ev[T.ev] || 0; if (!k || t.done) continue; t.n = Math.min(T.goal, t.n + k); if (t.n >= T.goal) { t.done = true; const n = pay(c, REWARD.chips); w.chips += n; c.boxes++; news.push(`Aufgabe geschafft: +${de(n)} Chips und eine Box`); news.push(...gain(c, w, REWARD.xp).news); } }
    if (!c.bonus && c.tasks.every(t => t.done)) { c.bonus = true; c.chests++; const n = pay(c, REWARD.all); w.chips += n; news.push(`Alle Tagesaufgaben geschafft: +${de(n)} Chips und eine Level-Truhe`); }
    return news;
  }
  /* Nach einer Hand im echten Spiel. verdicts: Liste {v, type, street, pair} der eigenen Entscheidungen */
  function hand(c, w, day, s, verdicts) {
    const me = s.players[0], mine = s.result.winners.find(x => x.seat === 0), count = f => verdicts.filter(f).length;
    let xp = verdicts.length ? 5 : 2; for (const v of verdicts) xp += v.v === 'good' ? (v.type === 'fold' && v.street === 'preflop' ? 1 : 4) : v.v === 'close' ? 1 : 0;
    if (mine) xp += 4;
    const ev = { play: 1, good: count(v => v.v === 'good'), win: mine ? 1 : 0, show: mine && s.result.shown ? 1 : 0, steal: mine && !s.result.shown && verdicts.some(v => v.type === 'raise') ? 1 : 0, value: count(v => v.v === 'good' && v.type === 'raise' && v.street !== 'preflop'), foldpair: count(v => v.v === 'good' && v.type === 'fold' && v.pair), strong: mine && s.result.shown && mine.category >= 3 ? 1 : 0, clean: verdicts.length && !count(v => v.v === 'bad') ? 1 : 0, bust: 0 };
    const news = [], got = [];
    if (mine && !s.duel) s.players.forEach((p, i) => { if (!i || !B.byId[p.id] || B.BOSSES.some(b => b.id === p.id) || s.result.winners.some(x => x.seat === i)) return; if (p.total > 0 && p.stack === 0) ev.bust++; if (p.total >= s.bb * 15) { /* Sticker: ihm in einer Hand mindestens 15 Big Blinds abgenommen */ if (!c.stickers[p.id]) { got.push(p.id); xp += 40; } c.stickers[p.id] = (c.stickers[p.id] || 0) + 1; } });
    for (const id of got) { const n = pay(c, REWARD.sticker); w.chips += n; news.push(`Neuer Sticker: ${B.byId[id].name} (${Object.keys(c.stickers).length} von 30), +${de(n)} Chips`); }
    const g = gain(c, w, xp); news.push(...g.news, ...track(c, w, day, ev)); return { xp: g.add, news };
  }
  const album = c => Object.keys(c.stickers).length;
  function beat(c, w, stake) { const b = BOSS[stake], first = !c.boss[stake]; c.boss[stake] = (c.boss[stake] || 0) + 1; const prize = first ? M.STAKES[stake].buy : M.STAKES[stake].buy / 5, news = [`Siegprämie: +${de(prize)} Chips`]; w.chips += prize; if (first) { if (!w.own.includes(b.item)) w.own.push(b.item); news.push(`Neu im Bot-Album: ${B.byId[b.id].name}`); news.push(...gain(c, w, 200).news); } return { first, item: b.item, news }; }
  function learned(c, w, know) { let xp = 0; for (const id in know.done) if (know.done[id] && !c.learned[id]) { c.learned[id] = 1; xp += 50; c.boxes++; } if (know.exam && !c.learned.exam) { c.learned.exam = 1; xp += 150; c.chests++; } return xp ? gain(c, w, xp) : { add: 0, news: [] }; }
  // Box für eine starke Kombi am Ende der Hand. Nur wenn die eigenen Karten mehr daraus machen als der Tisch allein.
  const COMBO = { 5: ['Flush', 'boxes', 1], 6: ['Full House', 'boxes', 1], 7: ['Vierling', 'chests', 1], 8: ['Straight Flush', 'chests', 3] };
  const royal = cards => [0, 1, 2, 3].some(u => [10, 11, 12, 13, 14].every(r => cards.some(x => (x >> 2) + 2 === r && (x & 3) === u)));
  function combo(c, s, w) {
    const me = s.players[0]; if (me.folded || s.board.length < 3) return []; const out = more(s, me, w); return out.concat(combo0(c, s));
  }
  function more(s, me, w) { // Seltene Hände schalten Auras frei, die man nicht kaufen kann
    if (!w || P.category(P.evaluate([...me.hole, ...s.board])) !== 8 || (s.board.length === 5 && P.category(P.evaluate(s.board)) === 8)) return []; const out = [], give = (id, t) => { if (!w.own.includes(id)) { w.own.push(id); out.push(t); } };
    give('aura_storm', 'Blitz-Aura freigeschaltet!'); if (royal([...me.hole, ...s.board])) give('aura_royal', 'Royal Flush! Royal-Aura freigeschaltet!'); return out;
  }
  function combo0(c, s) {
    const me = s.players[0];
    const cat = P.category(P.evaluate([...me.hole, ...s.board])), X = COMBO[cat]; if (!X || (s.board.length === 5 && P.category(P.evaluate(s.board)) >= cat)) return [];
    c[X[1]] += X[2]; return [`${X[0]}! Dafür gibt es ${X[1] === 'boxes' ? 'eine Box' : X[2] > 1 ? X[2] + ' Level-Truhen' : 'eine Level-Truhe'}`];
  }
  const price = (c, kind) => payBox(c, kind, SHOP[kind].price), left = (c, kind) => Math.max(0, SHOP[kind].max - (c.bought[kind] || 0));
  function buyBox(c, w, kind) { const p = price(c, kind); if (!left(c, kind) || w.chips < p) return false; w.chips -= p; c.bought[kind] = (c.bought[kind] || 0) + 1; c[kind === 'daily' ? 'boxes' : 'chests']++; return true; }
  // Jeden Tag drei neue Boxen, solange nicht schon 30 herumstehen.
  function refill(c, day) { if (c.boxDay === day) return 0; c.boxDay = day; c.bought = {}; const n = Math.max(0, Math.min(PER_DAY, STASH - c.boxes)); c.boxes += n; return n; }
  function openBox(c, w, kind) {
    const key = kind === 'daily' ? 'boxes' : 'chests'; if (!c[key]) return null; c[key]--;
    const rows = BOXES[kind].rows, n = c.cold.box++, odds = oddsNow(kind, n); let r = P.rnd() * 100, rank = 0; while (rank < 5 && r >= odds[rank]) r -= odds[rank++];
    if (n + 1 >= LUCK_SURE && rank !== 3) rank = 5;
    const mine = i => w.own.includes(i.id), rest = f => M.ITEMS.filter(i => f(i) && !mine(i)), rare = rest(i => i.x === 'rare'), sure = ++c.dry >= SURE;
    if (rank === 5 && !rare.length) rank = 3; // alle seltenen Teile da: Jackpot
    if (rank === 3 || rank === 5) c.cold.box = 0;
    if (sure && rank < 3) rank = 4;
    if (rank >= 4) {
      c.dry = 0; const pool = rank === 5 ? rare : [rest(i => i.x === 'junk'), rest(i => i.tier === 0 && i.price), rare].find(x => x.length);
      if (pool) { const item = pool[Math.floor(P.rnd() * pool.length)]; w.own.push(item.id); const chips = payBox(c, kind, rows[0][2]); w.chips += chips; return { rank, item: item.id, chips }; }
      rank = 2; // wirklich alles da: viele Chips
    }
    const [, , a, b] = rows[rank], chips = payBox(c, kind, a + P.rnd() * (b - a)); w.chips += chips; return { rank, chips };
  }
  function open(c, w, kind) {
    const K = CHESTS[kind]; if (w.chips < K.price) return null; w.chips -= K.price;
    const n = c.cold[kind]++, odds = oddsNow(kind, n); let r = P.rnd() * 100, tier = 0; while (tier < 3 && r >= odds[tier]) r -= odds[tier++];
    if (n + 1 >= LUCK_SURE && tier < GOOD[kind]) tier = GOOD[kind]; if (tier >= GOOD[kind]) c.cold[kind] = 0;
    const left = M.ITEMS.filter(i => i.tier === tier && i.price && !w.own.includes(i.id));
    const floor = K.price * .8; // Ist das Teil weniger wert als 80 % des Preises, kommt der Rest in Chips dazu
    if (!left.length) { const chips = Math.max(floor, INSTEAD[tier]); w.chips += chips; return { tier, chips }; }
    const item = left[Math.floor(P.rnd() * left.length)], chips = Math.max(0, floor - item.price); w.own.push(item.id); w.chips += chips; return { tier, item: item.id, chips };
  }
  // Was am Tisch dazugekommen ist: Stand beim Hinsetzen merken, beim Zurückkommen vergleichen
  const mark = c => ({ xp: c.xp, boxes: c.boxes, chests: c.chests, stickers: Object.keys(c.stickers).length });
  function since(c, m) { const a = level(m.xp).level, b = level(c.xp).level, more = k => Math.max(0, c[k] - m[k]); let chips = 0; for (let l = a + 1; l <= b; l++) chips += REWARD.level * l; return { from: a, to: b, up: b - a, chips, boxes: more('boxes'), chests: more('chests'), stickers: Math.max(0, Object.keys(c.stickers).length - m.stickers) }; }
  // Mittlerer Inhalt einer Box im Verhältnis zum Preis
  const value = kind => BOXES[kind].rows.reduce((a, [, o, x, y]) => a + o / 100 * (x ? (x + y) / 2 : BOXES[kind].rows[0][2]), 0) / SHOP[kind].price;
  const api = { payBox: (c, kind, n) => payBox(c, kind, n), mark, since, pay, value, MAX, TITLES, BACKS, FELTS, BOSS, TASKS, taskById, REWARD, CHESTS, INSTEAD, fresh, load, step, level, title, gain, today, track, hand, album, beat, learned, open, openBox, buyBox, price, left, combo, refill, bonusFactor, SHOP, BOXES, PER_DAY, STASH, SURE, LUCK_SURE, oddsNow };
  if (node) module.exports = api; else root.Career = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
