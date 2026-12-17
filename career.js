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
  const REWARD = { chips: 3000, xp: 40 };
  // Chancen je Preisklasse in Prozent. Nichts doppelt: Ist eine Klasse leer, gibt es Chips.
  /* Gratis-Boxen: meistens Chips, Kleidung sehr selten. [Name, Chance in %, von, bis]; die Beträge wachsen mit dem Level.
     Kein Beinahe-Gewinn. Nach 100 Boxen ohne Kleidung ist sicher ein Teil dabei. */
  const BOXES = {
    daily: { name: 'Tagesbox', rows: [['Kleine Chips', 71.8, 500, 1500], ['Gute Chips', 20, 2000, 5000], ['Viele Chips', 6, 10000, 25000], ['Jackpot', 1, 100000, 100000], ['Trash-Kleidung', 1], ['Seltene Kleidung', .2]] },
    level: { name: 'Level-Truhe', rows: [['Kleine Chips', 51.5, 5000, 10000], ['Gute Chips', 33, 15000, 30000], ['Viele Chips', 11, 50000, 100000], ['Jackpot', 2, 500000, 500000], ['Trash-Kleidung', 2], ['Seltene Kleidung', .5]] }
  };
  const PER_DAY = 3, STASH = 30, SURE = 100;
  // Nachkaufen mit Spielchips: teurer als der mittlere Inhalt und je Tag begrenzt. Der Preis wächst mit dem Level wie der Inhalt.
  const SHOP = { daily: { price: 5000, max: 5 }, level: { price: 40000, max: 2 } };
  const CHESTS = { wood: { name: 'Holztruhe', price: 15000, odds: [72, 25, 3, 0] }, gold: { name: 'Goldtruhe', price: 2000000, odds: [0, 75, 23, 2] } };
  const INSTEAD = [3000, 25000, 200000, 2000000];

  const fresh = () => ({ v: 1, xp: 0, stickers: {}, boss: {}, day: '', tasks: [], bonus: false, chests: 0, boxes: 0, boxDay: '', bought: {}, dry: 0, back: 'red', felt: 'green', learned: {} });
  function load(d) { const c = fresh(); if (!d || d.v !== 1) return c; Object.assign(c, d); c.xp = Math.max(0, Math.floor(+d.xp || 0)); for (const k of ['chests', 'boxes', 'dry']) c[k] = Math.max(0, Math.floor(+d[k] || 0)); c.bought = Object.assign({}, d.bought); c.tasks = (d.tasks || []).filter(t => taskById[t.id]); return c; }
  const step = l => 80 + 25 * (l - 1); // Erfahrung von Level l zu l + 1
  function level(xp) { let l = 1; while (l < MAX && xp >= step(l)) { xp -= step(l); l++; } return { level: l, have: l === MAX ? 0 : xp, need: l === MAX ? 0 : step(l) }; }
  const title = l => TITLES.filter(t => l >= t[0]).pop()[1];
  // Erfahrung gutschreiben. Besseres Outfit bringt bis zu 20 % mehr.
  function gain(c, w, n) {
    const a = level(c.xp).level, add = Math.round(n * (1 + M.style(w).step * .05)); c.xp += add; const b = level(c.xp).level, news = [];
    for (let l = a + 1; l <= b; l++) { c.chests++; news.push(`Level ${l}${title(l) !== title(l - 1) ? ': ' + title(l) : ''}! Du bekommst eine Level-Truhe`); for (const x of BACKS) if (x.level === l) news.push('Neuer Kartenrücken: ' + x.name); for (const x of FELTS) if (x.level === l) news.push('Neue Tischfarbe: ' + x.name); }
    return { add, news };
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
    for (const t of c.tasks) { const T = taskById[t.id], k = ev[T.ev] || 0; if (!k || t.done) continue; t.n = Math.min(T.goal, t.n + k); if (t.n >= T.goal) { t.done = true; w.chips += REWARD.chips; c.boxes++; news.push(`Aufgabe geschafft: +${REWARD.chips.toLocaleString('de-DE')} Chips und eine Box`); news.push(...gain(c, w, REWARD.xp).news); } }
    if (!c.bonus && c.tasks.every(t => t.done)) { c.bonus = true; c.chests++; news.push('Alle Tagesaufgaben geschafft: eine Level-Truhe für dich'); }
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
    for (const id of got) news.push(`Neuer Sticker: ${B.byId[id].name} (${Object.keys(c.stickers).length} von 30)`);
    const g = gain(c, w, xp); news.push(...g.news, ...track(c, w, day, ev)); return { xp: g.add, news };
  }
  const album = c => Object.keys(c.stickers).length;
  function beat(c, w, stake) { const b = BOSS[stake], first = !c.boss[stake]; c.boss[stake] = (c.boss[stake] || 0) + 1; const news = []; if (first) { if (!w.own.includes(b.item)) w.own.push(b.item); news.push(...gain(c, w, 200).news); } return { first, item: b.item, news }; }
  function learned(c, w, know) { let xp = 0; for (const id in know.done) if (know.done[id] && !c.learned[id]) { c.learned[id] = 1; xp += 50; c.boxes++; } if (know.exam && !c.learned.exam) { c.learned.exam = 1; xp += 150; c.chests++; } return xp ? gain(c, w, xp) : { add: 0, news: [] }; }
  // Box für eine starke Kombi am Ende der Hand. Nur wenn die eigenen Karten mehr daraus machen als der Tisch allein.
  const COMBO = { 5: ['Flush', 'boxes', 1], 6: ['Full House', 'boxes', 1], 7: ['Vierling', 'chests', 1], 8: ['Straight Flush', 'chests', 3] };
  function combo(c, s) {
    const me = s.players[0]; if (me.folded || s.board.length < 3) return [];
    const cat = P.category(P.evaluate([...me.hole, ...s.board])), X = COMBO[cat]; if (!X || (s.board.length === 5 && P.category(P.evaluate(s.board)) >= cat)) return [];
    c[X[1]] += X[2]; return [`${X[0]}! Dafür gibt es ${X[1] === 'boxes' ? 'eine Box' : X[2] > 1 ? X[2] + ' Level-Truhen' : 'eine Level-Truhe'}`];
  }
  const price = (c, kind) => Math.round(SHOP[kind].price * bonusFactor(c.xp)), left = (c, kind) => Math.max(0, SHOP[kind].max - (c.bought[kind] || 0));
  function buyBox(c, w, kind) { const p = price(c, kind); if (!left(c, kind) || w.chips < p) return false; w.chips -= p; c.bought[kind] = (c.bought[kind] || 0) + 1; c[kind === 'daily' ? 'boxes' : 'chests']++; return true; }
  // Jeden Tag drei neue Boxen, solange nicht schon 30 herumstehen.
  function refill(c, day) { if (c.boxDay === day) return 0; c.boxDay = day; c.bought = {}; const n = Math.max(0, Math.min(PER_DAY, STASH - c.boxes)); c.boxes += n; return n; }
  const bonusFactor = xp => 1 + Math.floor(level(xp).level / 5) * .5;
  function openBox(c, w, kind) {
    const key = kind === 'daily' ? 'boxes' : 'chests'; if (!c[key]) return null; c[key]--;
    const rows = BOXES[kind].rows; let r = P.rnd() * 100, rank = 0; while (rank < 5 && r >= rows[rank][1]) r -= rows[rank++][1];
    const mine = i => w.own.includes(i.id), rest = f => M.ITEMS.filter(i => f(i) && !mine(i)), rare = rest(i => i.x === 'rare'), sure = ++c.dry >= SURE;
    if (rank === 5 && !rare.length) rank = 3; // alle seltenen Teile da: Jackpot
    if (sure && rank < 4) rank = 4;
    if (rank >= 4) {
      c.dry = 0; const pool = rank === 5 ? rare : [rest(i => i.x === 'junk'), rest(i => i.tier === 0 && i.price), rare].find(x => x.length);
      if (pool) { const item = pool[Math.floor(P.rnd() * pool.length)]; w.own.push(item.id); return { rank, item: item.id }; }
      rank = 2; // wirklich alles da: viele Chips
    }
    const [, , a, b] = rows[rank], chips = Math.round((a + P.rnd() * (b - a)) * bonusFactor(c.xp) / 100) * 100; w.chips += chips; return { rank, chips };
  }
  function open(c, w, kind) {
    const K = CHESTS[kind]; if (w.chips < K.price) return null; w.chips -= K.price;
    let r = P.rnd() * 100, tier = 0; while (tier < 3 && r >= K.odds[tier]) r -= K.odds[tier++];
    const left = M.ITEMS.filter(i => i.tier === tier && i.price && !w.own.includes(i.id));
    if (!left.length) { w.chips += INSTEAD[tier]; return { tier, chips: INSTEAD[tier] }; }
    const item = left[Math.floor(P.rnd() * left.length)]; w.own.push(item.id); return { tier, item: item.id };
  }
  const api = { MAX, TITLES, BACKS, FELTS, BOSS, TASKS, taskById, REWARD, CHESTS, INSTEAD, fresh, load, step, level, title, gain, today, track, hand, album, beat, learned, open, openBox, buyBox, price, left, combo, refill, bonusFactor, SHOP, BOXES, PER_DAY, STASH, SURE };
  if (node) module.exports = api; else root.Career = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
