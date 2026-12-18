/* Tutorial: Erklärungen und Aufgaben. Die Aufgaben werden jedes Mal neu erzeugt und von der Spiellogik gelöst.
   Aufgabe: {q, hole?, board?, rows?: [[Name, Karten]], opts, a: Index der richtigen Antwort, why} */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, P = node ? require('./engine.js') : root.Poker, B = node ? require('./bots.js') : root.Bots, C = node ? require('./coach.js') : root.Coach;
  const cards = t => t.split(' ').map(x => ('23456789TJQKA'.indexOf(x[0]) << 2) | 'shdc'.indexOf(x[1]));
  const rnd = n => Math.floor(P.rnd() * n), pick = a => a[rnd(a.length)], num = n => Math.round(n).toLocaleString('de-DE');
  const dec = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
  const deal = n => P.shuffle([...Array(52).keys()]).slice(0, n);
  function choice(q, right, wrong, why, more) { const opts = P.shuffle([right, ...new Set(wrong.filter(x => x !== right))].slice(0, 4)); return Object.assign({ q, opts, a: opts.indexOf(right), why }, more); }
  const fixed = (q, opts, right, why, more) => Object.assign({ q, opts, a: opts.indexOf(right), why }, more);

  /* ---- 1 Handrangfolge ---- */
  const RANKING = [['Royal Flush', 'As Ks Qs Js Ts', '10 bis Ass in einer Farbe'], ['Straight Flush', '9h 8h 7h 6h 5h', 'Straße in einer Farbe'], ['Vierling', 'Qs Qh Qd Qc 4s', 'vier gleiche Werte'], ['Full House', 'Ks Kh Kd 9c 9s', 'Drilling und Paar'], ['Flush', 'Ad Jd 8d 5d 2d', 'fünf Karten einer Farbe'], ['Straße', '9s 8h 7d 6c 5s', 'fünf Werte in Folge'], ['Drilling', '7s 7h 7d Kc 2s', 'drei gleiche Werte'], ['Zwei Paare', 'Js Jh 4d 4c As', 'zwei verschiedene Paare'], ['Paar', 'Ts Th Ad 7c 3s', 'zwei gleiche Werte'], ['Höchste Karte', 'Ah Jd 8s 6c 2h', 'nichts davon']].map(([n, c, t]) => [n, cards(c), t]);
  function t1() {
    if (P.rnd() < .35) { const want = 1 + rnd(7); let d; do d = deal(7); while (P.category(P.evaluate(d)) !== want); const n = c => RANKING[9 - c][0];
      return choice('Was ist deine beste Hand?', n(want), P.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).map(n), `Deine besten fünf Karten: ${P.handName(P.evaluate(d))}.`, { hole: d.slice(0, 2), board: d.slice(2), glow: P.bestFive(d) }); }
    let d, a, b; do { d = deal(9); a = P.evaluate(d.slice(0, 2).concat(d.slice(4))); b = P.evaluate(d.slice(2, 4).concat(d.slice(4))); } while (Math.max(P.category(a), P.category(b)) < 1 || (a === b && P.rnd() < .5) || (P.category(a) !== P.category(b) && P.rnd() < .3));
    const same = P.category(a) === P.category(b) && a !== b;
    return fixed('Wer gewinnt?', ['Anna', 'Geteilt', 'Tom'], a > b ? 'Anna' : a < b ? 'Tom' : 'Geteilt', `Anna: ${P.handName(a)}. Tom: ${P.handName(b)}.` + (a === b ? ' Die besten fünf Karten sind gleich viel wert, der Pot wird geteilt.' : same ? ' Bei gleicher Art zählen die höheren Werte, danach die Beikarte.' : ''), { board: d.slice(4), rows: [['Anna', d.slice(0, 2)], ['Tom', d.slice(2, 4)]] });
  }
  /* ---- 2 Outs, Pot Odds, Erwartungswert ---- */
  const DRAWS = [['Ah 9h', 'Kh 4h 2c', 9, 'Flush Draw: 13 Karten einer Farbe, 4 siehst du, bleiben 9'], ['9s 8h', 'Tc 7d 2s', 8, 'Offene Straße: vier Sechsen und vier Buben'], ['Kd Qc', 'Th 9s 3d', 4, 'Für die Straße fehlt genau der Bube, davon gibt es 4'], ['5c 5h', 'Kd 9s 2h', 2, 'Zum Drilling fehlen dir die zwei übrigen Fünfen'], ['Jh Th', 'Qh 9h 2c', 15, '9 Karten für den Flush, dazu 6 Straßenkarten, die nicht schon mitgezählt sind'], ['7d 6d', 'Ad Jd 2s', 9, 'Flush Draw: 13 minus 4 gleich 9']];
  function t2() {
    const k = rnd(3);
    if (k === 0) { const [h, b, n, w] = pick(DRAWS), goal = n === 2 ? 'deinen Drilling' : n === 15 ? 'Straße oder Flush' : n === 9 ? 'den Flush' : 'die Straße'; return choice(`Wie viele Outs hast du für ${goal}?`, String(n), P.shuffle(['2', '4', '6', '8', '9', '12', '15']), w + '.', { hole: cards(h), board: cards(b) }); }
    const pot = 100 * (2 + rnd(9)), bet = Math.round(pot * pick([.25, .5, .75, 1]) / 50) * 50, need = bet / (pot + 2 * bet) * 100;
    if (k === 1) return choice(`Im Pot sind ${num(pot)}, dein Gegner setzt ${num(bet)}. Wie viel Gewinnchance brauchst du für den Call?`, Math.round(need) + ' %', [Math.round(bet / (pot + bet) * 100), Math.round(bet / pot * 100), Math.round(need / 2), 50].map(x => x + ' %'), `Preis ÷ (Pot + Einsatz + dein Call) = ${num(bet)} ÷ ${num(pot + 2 * bet)} = ${dec(need)} %.`);
    let [h, b, n, w] = pick(DRAWS.filter(d => d[2] > 2)), have = n / 46 * 100, p2, b2, nd;
    // Turn-Karte, die nichts an der Zahl der Outs ändert (nachgezählt)
    const base = cards(h + ' ' + b); let turn;
    for (const c of deal(52)) { if (base.includes(c)) continue; const all = base.concat(c); if (P.category(P.evaluate(all)) > 0) continue; let k2 = 0; for (let x = 0; x < 52; x++) if (!all.includes(x) && P.category(P.evaluate(all.concat(x))) >= 4) k2++; if (k2 === n) { turn = cards(b).concat(c); break; } }
    do { p2 = 100 * (2 + rnd(12)); b2 = Math.round(p2 * pick([.15, .25, .5, .75, 1]) / 50) * 50 || 50; nd = b2 / (p2 + 2 * b2) * 100; } while (Math.abs(nd - have) < 4);
    const ev = have / 100 * (p2 + b2) - (1 - have / 100) * b2;
    return fixed(`Turn: Im Pot sind ${num(p2)}, dein Gegner setzt ${num(b2)} und ist danach All-in. Du hast ${n} Outs. Was tust du?`, ['Fold', 'Call'], have > nd ? 'Call' : 'Fold', `Chance: ${n} ÷ 46 = ${dec(have)} % (Faustregel × 2: ${n * 2} %). Nötig: ${num(b2)} ÷ ${num(p2 + 2 * b2)} = ${dec(nd)} %. Ein Call bringt im Schnitt ${ev > 0 ? '+' : '−'}${num(Math.abs(ev))} Chips.`, { hole: cards(h), board: turn });
  }
  /* ---- 3 Value Bet, Bluff, Check ---- */
  const SPOTS = [
    ['Ah Qh', 'Qd 9c 2s', 'Lisa', 1, 'Value Bet', 'Du hast das höchste Paar mit starker Beikarte, und Lisa bezahlt auch mit schwächeren Paaren.'],
    ['7h 6h', 'Ks Qd 3c 2s 9d', 'Lisa', 1, 'Check', 'Du hast nichts, und Lisa steigt fast nie aus. Ein Bluff verliert hier nur Chips.'],
    ['7h 6h', 'Ks Qd 3c 2s 9d', 'Otto', 1, 'Bluff', 'Gewinnen kannst du nur, wenn Otto aussteigt. Er ist ängstlich und tut das bei großen Einsätzen oft.'],
    ['7h 6h', 'Ks Qd 3c 2s 9d', 'Otto, Karl und Lisa', 3, 'Check', 'Für einen Bluff müssten alle drei aussteigen. Das passiert fast nie.'],
    ['8s 8h', 'Ac Kd 5h', 'Takeo', 1, 'Check', 'Schlechtere Hände bezahlen kaum, bessere steigen nicht aus. Weder Value Bet noch Bluff.'],
    ['Ks Kh', 'Kd 8c 3s 2h Jd', 'Clara', 1, 'Value Bet', 'Drei Könige sind fast immer vorn, und Clara geht am Ende oft noch mit.'],
    ['Ad Kd', 'Td 6d 2c', 'Susi', 1, 'Bluff', 'Genauer: ein Semi-Bluff. Susi steigt nach dem Flop oft aus, und wenn nicht, hast du 9 Outs zum Flush.'],
    ['Js Jh', '9c 5d 2h', 'Paul', 1, 'Value Bet', 'Deine Buben sind höher als alles auf dem Tisch. Paul gibt kein kleineres Paar her und bezahlt.'],
    ['Tc 9c', 'Ah Th 4s 4d 2c', 'Viktor', 1, 'Check', 'Dein mittleres Paar ist zu gut zum Bluffen und zu schwach für Value. Check und günstig zum Showdown.'],
    ['Qc Qd', 'Qs 7h 7d 4c', 'Toni', 1, 'Value Bet', 'Full House gegen jemanden, der fast alles spielt: so viel wie möglich in den Pot bringen.']
  ];
  function t3() {
    if (P.rnd() < .3) { const pot = 100 * (2 + rnd(9)), bet = Math.round(pot * pick([.25, .5, .75, 1]) / 50) * 50, f = bet / (pot + bet) * 100; return choice(`Du bluffst ${num(bet)} in einen Pot von ${num(pot)}. Wie oft muss dein Gegner mindestens aussteigen?`, Math.round(f) + ' %', [50, Math.round(bet / (pot + 2 * bet) * 100), Math.round(bet / pot * 100), Math.round(100 - f)].map(x => x + ' %'), `Einsatz ÷ (Pot + Einsatz) = ${num(bet)} ÷ ${num(pot + bet)} = ${dec(f)} %. Steigt er öfter aus, machst du Gewinn.`); }
    const [h, b, who, n, a, w] = pick(SPOTS); return fixed(`${n > 1 ? 'Gegner: ' : 'Gegner ist '}${who}${n > 1 ? '. Alle haben' : ' und hat'} gecheckt. Was ist dein bester Plan?`, ['Value Bet', 'Bluff', 'Check'], a, w, { hole: cards(h), board: cards(b), foes: who.split(/, | und /) });
  }
  /* ---- 4 Spielertypen ---- */
  const TYPES = ['Tight-aggressiv', 'Loose-aggressiv', 'Loose-passiv', 'Tight-passiv'];
  const PLAN = { lisa: 'Nie bluffen, gute Hände groß setzen', otto: 'Oft groß setzen, auch ohne gute Hand', toni: 'Auf gute Hände warten und dann mitgehen', rolf: 'Seine Blinds stehlen, bei Gegenwehr aussteigen', susi: 'Nach dem Flop setzen, sie gibt oft auf', chris: 'Große Einsätze öfter mit gutem Paar bezahlen', fatima: 'Nach Check und Erhöhung aussteigen', willi: 'Mit guten Paaren mitgehen statt erhöhen' };
  function t4() {
    if (P.rnd() < .5) { const loose = P.rnd() < .5, ag = P.rnd() < .5, v = loose ? 36 + rnd(30) : 10 + rnd(13), p = Math.round(v * (ag ? .72 + P.rnd() * .18 : .1 + P.rnd() * .3)); const a = TYPES[ag ? (loose ? 1 : 0) : loose ? 2 : 3];
      return fixed(`Ein Spieler spielt ${v} % seiner Hände und erhöht vor dem Flop mit ${p} %. Welcher Typ ist das?`, TYPES, a, `${v} % ist ${loose ? 'mehr als etwa 30 %, also loose' : 'weniger als etwa 25 %, also tight'}. ${p} von ${v} sind ${ag ? 'mehr als zwei Drittel, also aggressiv' : 'weniger als die Hälfte, also passiv'}.`); }
    const id = pick(Object.keys(PLAN)), b = B.byId[id]; return choice(`${b.name}: „${b.type}“. Schwäche: ${b.flaw}. Wie spielst du dagegen?`, PLAN[id], P.shuffle(Object.values(PLAN)), b.tip, { foes: [b.name] });
  }
  /* ---- 5 Spielerzahl, Position, Starthände ---- */
  const place = p => p < .34 ? 'früh (viele sind nach dir dran)' : p > .66 ? 'spät (kaum jemand ist nach dir dran)' : 'in der Mitte';
  function t5(n) {
    n = n || 2 + rnd(9);
    if (P.rnd() < .25) { const [a, b] = P.shuffle([1, 2, 3, 5, 7, 9]).slice(0, 2).sort((x, y) => x - y), h = cards(pick(['As Ah', 'Ks Kh', 'Ad Kd', 'Js Jh', 'Kh Qh'])), x = P.equity(h, [], a, 6000), y = P.equity(h, [], b, 6000); return fixed(`Wann ist die Gewinnchance dieser Hand höher?`, [`Gegen ${a} Gegner`, `Gegen ${b} Gegner`, 'Gleich'], `Gegen ${a} Gegner`, `Gegen ${a}: ${Math.round(x * 100)} %, gegen ${b}: ${Math.round(y * 100)} %. Je mehr Gegner, desto öfter trifft einer etwas Besseres.`, { hole: h }); }
    const pos = n === 2 ? 1 : pick([.1, .5, .95]), w = C.openWidth(n, pos); let h, p; const want = P.rnd() < .5; do { h = deal(2); p = B.percentile(h); } while (want ? p > w * .75 : p < Math.min(w * 1.35, (1 + w) / 2) || p > Math.max(.6, w * 2.2));
    return fixed(`${n} Spieler am Tisch, deine Position: ${n === 2 ? 'Dealer' : place(pos)}. Noch hat niemand erhöht. Was tust du?`, ['Fold', 'Erhöhen'], want ? 'Erhöhen' : 'Fold', `Hier sind etwa die besten ${Math.round(w * 100)} % der Hände spielbar. Deine gehört zu den besten ${Math.max(1, Math.ceil(p * 100))} %.`, { hole: h });
  }
  const V = id => 'https://www.youtube.com/watch?v=' + id;
  const LESSONS = [
    { id: 1, title: 'Welche Hand schlägt welche?', video: V('XkIpQSxqig4'), task: t1, pages: [{ h: 'Die Rangfolge', ranking: true }, { h: 'Fünf aus sieben', t: ['Du hast 2 Karten, in der Mitte liegen 5. Es zählen immer die besten 5 davon.', 'Haben beide ein Paar, gewinnt das höhere. Ist auch das gleich, entscheidet die höchste Beikarte (der Kicker).', 'Pik, Herz, Karo und Kreuz sind gleich viel wert.'], hole: cards('Ah Kd'), board: cards('As 9c 7d 4h 2s') }] },
    { id: 2, title: 'Lohnt sich der Call?', video: V('Qrek1P9sBXY'), task: t2, pages: [
      { h: 'Outs: Was hilft dir?', t: ['Outs sind Karten, die deine Hand fertig machen. Hier fehlt ein Herz zum Flush: 13 Herz minus 4 sichtbare gleich 9 Outs.', 'Faustregel: Outs × 2 gleich Prozent für die nächste Karte. 9 × 2 = 18 %, genau 19,1 %.', 'Outs × 4 gilt nur am Flop, wenn du beide Karten sicher siehst, zum Beispiel nach einem All-in.'], hole: cards('Ah 9h'), board: cards('Kh 4h 2c') },
      { h: 'Pot Odds: der Preis', t: ['Im Pot sind 1.000, dein Gegner setzt 500. Du zahlst 500, danach liegen 2.000 im Pot.', '500 ÷ 2.000 = 25 %. Gewinnst du öfter als in einem von vier Fällen, lohnt sich der Call.'], bars: [['Deine Chance', .32], ['Nötig', .25]] },
      { h: 'Erwartungswert', t: ['Der Erwartungswert sagt, was eine Entscheidung im Schnitt bringt.', 'Bei 32 % Chance: 0,32 × 1.500 Gewinn minus 0,68 × 500 Verlust = +140 Chips.', 'Eine einzelne Hand kannst du trotzdem verlieren. Auf Dauer zählt die richtige Entscheidung.'] }] },
    { id: 3, title: 'Warum setze ich?', video: V('Qz0ZHyWIS2Q'), task: t3, pages: [
      { h: 'Value Bet', t: ['Du setzt, weil viele schlechtere Hände bezahlen.', 'Hier hast du das höchste Paar. Kleinere Paare und offene Straßen gehen mit.'], hole: cards('Ah Qh'), board: cards('Qd 9c 2s') },
      { h: 'Bluff', t: ['Du setzt, damit bessere Hände aussteigen.', 'Nötige Erfolgsquote: Einsatz ÷ (Pot + Einsatz). 250 in einen Pot von 1.000 müssen nur in 20 % der Fälle klappen.', 'Gegen mehrere Gegner klappt es selten, weil alle aussteigen müssen.'], bars: [['¼ Pot', .2], ['½ Pot', .333], ['Ganzer Pot', .5]] },
      { h: 'Sonst: Check', t: ['Bezahlen nur bessere Hände und steigen nur schlechtere aus, bringt ein Einsatz nichts.', 'Dann nimmst du die kostenlose Karte.'], hole: cards('8s 8h'), board: cards('Ac Kd 5h') }] },
    { id: 4, title: 'Wer sitzt mir gegenüber?', video: V('ol4hVpa1Ddo'), task: t4, pages: [
      { h: 'Zwei Fragen genügen', t: ['Wie viele Hände spielt jemand? Unter etwa 25 % nennt man tight, über 30 % loose.', 'Wie oft erhöht er davon? Mehr als zwei Drittel ist aggressiv, weniger als die Hälfte passiv.'], grid: [['Tight-aggressiv', 'yuki', 'Wenige Hände, viel Druck. Respektieren.'], ['Loose-aggressiv', 'willi', 'Viele Hände, viel Druck. Geduld haben.'], ['Tight-passiv', 'rolf', 'Wartet nur. Blinds stehlen.'], ['Loose-passiv', 'lisa', 'Geht immer mit. Nie bluffen.']] },
      { h: 'Am Tisch nachsehen', t: ['Tippe am Tisch auf einen Gegner. Sein Steckbrief zeigt, wie er spielt und was gegen ihn hilft.', 'Dieselbe Hand spielst du gegen Lisa und Otto völlig verschieden.'], grid: [['Gegen Lisa', 'lisa', 'Gute Hände groß setzen.'], ['Gegen Otto', 'otto', 'Groß setzen, auch ohne Hand.']] }] },
    { id: 5, title: 'Wie viele sitzen am Tisch?', task: t5, players: true, pages: [
      { h: 'Mehr Gegner, kleinere Chance', t: ['Selbst zwei Asse gewinnen gegen 9 Gegner nur in knapp einem Drittel der Fälle.'], versus: cards('As Ah') },
      { h: 'Starthände und Position', t: ['Zu zweit kannst du sehr viele Hände spielen, zu zehnt nur die starken.', 'Wer spät dran ist, sieht zuerst, was die anderen tun, und darf mehr Hände spielen.'], width: true }] }
  ];
  const api = { LESSONS, RANKING, TYPES, need: 5, count: 6, examCount: 15, examNeed: 12, exam: () => P.shuffle([...Array(15).keys()]).map(i => LESSONS[i % 5].task()) };
  if (node) module.exports = api; else root.Lessons = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
