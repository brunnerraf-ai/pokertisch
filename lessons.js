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
  /* ---------- Stufe 2: nach dem Flop ---------- */
  const R = c => (c >> 2) + 2, S = c => c & 3, NAME = { 14: 'Ass', 13: 'König', 12: 'Dame', 11: 'Bube', 10: 'Zehn' };
  const pct = x => Math.round(x * 100) + ' %';
  // Board-Textur: trocken = alle Farben verschieden und Werte weit auseinander; nass = Flush- und Straßenmöglichkeiten
  function texture(b) {
    const r = b.map(R).sort((x, y) => y - x), u = [...new Set(r)], suits = b.map(S), same = Math.max(...[0, 1, 2, 3].map(k => suits.filter(x => x === k).length));
    const near = u.length === 3 && u[0] - u[2] <= 4, pair = u.length < 3;
    return { high: r[0], same, near, pair, dry: same === 1 && !near && !pair, wet: same >= 2 && near };
  }
  // Wie viele Karten bringen Straße oder besser? (für Draws auf dem Flop)
  function outs(h, b) { const all = h.concat(b); let k = 0; for (let x = 0; x < 52; x++) if (!all.includes(x) && P.category(P.evaluate(all.concat(x))) >= 4) k++; return k; }
  function made(h, b) { // 0 nichts, 1 Paar (ohne Top Pair), 2 Top Pair oder Overpair, 3 zwei Paare oder besser
    const c = P.category(P.evaluate(h.concat(b))), top = Math.max(...b.map(R)), hr = h.map(R);
    if (c >= 2) { const boardPair = new Set(b.map(R)).size < 3 && c === 2 && !hr.some(x => b.map(R).includes(x)) && hr[0] !== hr[1]; return boardPair ? 1 : 3; }
    if (c === 1) return (hr[0] === hr[1] && hr[0] > top) || hr.includes(top) ? 2 : 1;
    return 0;
  }
  /* ---- 6 Continuation Bet und Board-Textur ---- */
  function t6() {
    if (P.rnd() < .35) { let b, t; do { b = deal(3); t = texture(b); } while (!t.dry && !t.wet);
      return fixed('Ist dieses Board trocken oder nass?', ['Trocken', 'Nass'], t.dry ? 'Trocken' : 'Nass', t.dry ? 'Drei verschiedene Farben und die Werte liegen weit auseinander: kaum Straßen oder Flushs möglich. Wer hier vorn ist, bleibt meist vorn.' : 'Zwei oder mehr Karten einer Farbe und die Werte liegen nah beieinander: viele Straßen- und Flush-Draws. Hier ändert sich auf Turn und River viel.', { board: b }); }
    for (;;) {
      const d = deal(5), h = d.slice(0, 2), b = d.slice(2), t = texture(b), m = made(h, b), o = outs(h, b);
      if (t.dry && t.high >= 12 && m === 0 && o < 4) return fixed('Du hast vor dem Flop erhöht, ein Gegner ist mitgegangen und checkt. Was tust du?', ['Klein setzen', 'Groß setzen', 'Check'], 'Klein setzen', `Trockenes Board mit ${NAME[t.high]}: Es passt besser zu deinen Erhöhungs-Händen als zu seinen Calls. Ein kleiner Einsatz (etwa ein Drittel des Pots) gewinnt oft sofort und kostet wenig, wenn nicht.`, { hole: h, board: b });
      if (t.wet && t.high <= 10 && m === 0 && o < 4) return fixed('Du hast vor dem Flop erhöht, ein Gegner ist mitgegangen und checkt. Was tust du?', ['Klein setzen', 'Groß setzen', 'Check'], 'Check', 'Tiefe, verbundene Karten in einer Farbe treffen eher die Hände, die mitgehen. Ohne Paar und ohne Draw lohnt sich kein Einsatz: Check und gib auf, wenn er setzt.', { hole: h, board: b });
      if (t.wet && m >= 2) return fixed('Du hast vor dem Flop erhöht, ein Gegner ist mitgegangen und checkt. Was tust du?', ['Klein setzen', 'Groß setzen', 'Check'], 'Groß setzen', `Du hast ${m === 3 ? 'eine sehr starke Hand' : 'das höchste Paar'}, aber das Board ist nass. Setz groß (etwa zwei Drittel des Pots): Draws sollen teuer bezahlen und schlechtere Paare zahlen trotzdem.`, { hole: h, board: b });
    }
  }
  /* ---- 7 Einsatzgrößen ---- */
  function t7() {
    const k = rnd(3);
    if (k === 0) { const pot = 300 * (2 + rnd(10)), [f, n] = pick([[1 / 3, 'ein Drittel'], [1 / 2, 'die Hälfte'], [2 / 3, 'zwei Drittel'], [3 / 4, 'drei Viertel']]), x = Math.round(pot * f);
      return choice(`Im Pot sind ${num(pot)} Chips. Du willst ${n} des Pots setzen. Wie viel ist das?`, num(x), [num(pot), num(Math.round(pot / 4)), num(Math.round(pot * .9)), num(Math.round(pot * f * 1.5)), num(Math.round(pot * f / 2))], `${num(pot)} × ${n.replace('ein ', '1/').replace('die Hälfte', '1/2').replace('zwei Drittel', '2/3').replace('drei Viertel', '3/4')} = ${num(x)}. Ein Drittel für trockene Boards und dünne Value Bets, zwei Drittel bis Pot für nasse Boards und starke Hände.`); }
    const callers = B.BOTS.filter(b => b.sticky >= .75), scared = B.BOTS.filter(b => b.quirk.includes('scared'));
    if (k === 1) { const b = pick(callers); return fixed(`Du hast am River eine sehr starke Hand. ${b.name} („${b.type}“) geht fast immer mit. Wie viel setzt du?`, ['Klein, damit er bezahlt', 'Groß, er bezahlt sowieso'], 'Groß, er bezahlt sowieso', `${b.name} steigt kaum aus, egal wie viel du setzt. Gegen solche Spieler bringt ein großer Einsatz am meisten. Bluffen dagegen lohnt sich bei ihm nicht.`, { foes: [b.name] }); }
    const b = pick(scared); return fixed(`Du hast nichts, ${b.name} („${b.type}“) checkt am River. Wenn du bluffst: wie groß?`, ['Klein', 'Groß'], 'Groß', `${b.name} steigt vor allem bei großen Einsätzen aus. Ein kleiner Bluff lädt ihn zum Mitgehen ein, ein großer setzt ihn unter Druck.`, { foes: [b.name] });
  }
  /* ---- 8 Draws richtig spielen ---- */
  function t8() {
    if (P.rnd() < .5) { const [h, b, n] = pick(DRAWS.filter(d => d[2] >= 4)), two = 1 - (1 - n / 47) * (1 - n / 46), rule = n * 4 - (n > 8 ? n - 8 : 0);
      return choice(`Flop: Du hast ${n} Outs und bist All-in, Turn und River kommen beide noch. Wie hoch ist deine Chance etwa?`, Math.round(two * 100) + ' %', [n * 2 + ' %', Math.round(two * 50) + ' %', Math.min(95, n * 6) + ' %', Math.round(n / 47 * 100) + ' %'], `Faustregel: Outs × 4 bei zwei Karten (ab 9 Outs etwas weniger), Outs × 2 bei einer Karte. Genau: ${dec(two * 100)} %. Faustregel: etwa ${rule} %.`, { hole: cards(h), board: cards(b) }); }
    const callers = B.BOTS.filter(b => b.sticky >= .75), folders = B.BOTS.filter(b => b.sticky <= .3), [h, b, n] = pick(DRAWS.filter(d => d[2] >= 8)), sticky = P.rnd() < .5, foe = pick(sticky ? callers : folders);
    return fixed(`Flop: Du hast einen Draw mit ${n} Outs. ${foe.name} („${foe.type}“) checkt. Was tust du?`, ['Setzen (Semi-Bluff)', 'Check, freie Karte'], sticky ? 'Check, freie Karte' : 'Setzen (Semi-Bluff)', sticky ? `${foe.name} steigt fast nie aus. Ein Semi-Bluff gewinnt hier nur, wenn du triffst. Nimm lieber die kostenlose Karte.` : `${foe.name} steigt oft aus. Mit dem Einsatz gewinnst du sofort, und wenn er mitgeht, hast du noch ${n} Outs: zwei Wege zum Sieg.`, { hole: cards(h), board: cards(b), foes: [foe.name] });
  }
  /* ---- 9 Mehrere Gegner ---- */
  function t9() {
    if (P.rnd() < .6) { let d, h, b, m; do { d = deal(5); h = d.slice(0, 2); b = d.slice(2); m = made(h, b); } while (m !== 2);
      const n = pick([2, 3, 4]), one = P.equity(h, b, 1, 1500), many = P.equity(h, b, n, 1500), right = pct(many);
      return choice(`Du hast Top Pair. Gegen einen Gegner gewinnst du etwa ${pct(one)}. Wie oft etwa gegen ${n} Gegner?`, right, [pct(Math.min(.97, one + .08)), pct(one), pct(Math.max(.05, many - .25)), pct(Math.min(.95, many + .22))], `Jeder weitere Gegner kann etwas treffen. Gegen ${n} Gegner sinkt deine Chance auf etwa ${right} (gegen zufällige Hände gerechnet, gegen echte Calls eher noch weniger). In Pots mit vielen Gegnern: Top Pair vorsichtig spielen, keine großen Bluffs.`, { hole: h, board: b }); }
    const n = 2 + rnd(3); return fixed(`Am River checken ${n} Gegner zu dir. Du hast nichts. Bluffen?`, ['Ja, groß bluffen', 'Nein, check'], 'Nein, check', `Ein Bluff muss gegen alle ${n} klappen. Selbst wenn jeder einzeln oft aussteigt, steigen fast nie alle aus. Bluffs gehören in Pots mit einem Gegner.`);
  }
  /* ---- 10 Erhöhungen lesen ---- */
  function t10() {
    const honest = B.BOTS.filter(b => b.bluff <= .06 && b.level <= 3), wild = B.BOTS.filter(b => b.bluff >= .24), h0 = pick([['Ah Qd', 'Qs 9c 4h 2d 7s'], ['Kc Js', 'Kd 8h 5c 3s 2h'], ['Ts Th', '9d 6c 4h 2s 3d']]), soft = P.rnd() < .5, foe = pick(soft ? honest : wild), when = pick(['am River', 'nach deinem Einsatz mit einem Check-Raise']);
    return fixed(`Du hast ein gutes Paar und setzt. ${foe.name} („${foe.type}“) erhöht ${when}. Was tust du?`, ['Fold', 'Call'], soft ? 'Fold' : 'Call', soft ? `${foe.name} blufft fast nie. Eine Erhöhung von so jemandem heißt fast immer: Zwei Paare, Drilling oder besser. Ein Paar ist dann meistens hinten. Respektiere die Erhöhung.` : `${foe.name} blufft oft. Seine Erhöhungen enthalten viele schwache Hände, und dein gutes Paar ist oft vorn. Hier bezahlst du.`, { hole: cards(h0[0]), board: cards(h0[1]), foes: [foe.name] });
  }
  /* ---- 11 Pot-Kontrolle und Stack-zu-Pot-Verhältnis ---- */
  function t11() {
    const pot = 100 * (4 + rnd(16)), spr = pick([1.5, 2, 2.5, 3, 10, 12, 15, 20]), stack = Math.round(pot * spr / 50) * 50, r = stack / pot;
    if (P.rnd() < .35) return choice(`Im Pot sind ${num(pot)}, du und dein Gegner habt noch ${num(stack)}. Wie groß ist das Stack-zu-Pot-Verhältnis (SPR)?`, dec(r), [dec(pot / stack), dec(r * 2), dec(r / 2), dec(r + 3)], `SPR = Stack ÷ Pot = ${num(stack)} ÷ ${num(pot)} = ${dec(r)}. Unter etwa 3 bist du mit Top Pair schnell „festgelegt“, über 10 braucht ein großer Pot eine große Hand.`);
    const [h, b] = pick([['Ah Kd', 'Ks 8c 3h'], ['Qc Qd', 'Jh 7s 2c'], ['As Jh', 'Jd 9c 4s']]);
    return fixed(`Flop, du hast Top Pair mit guter Beikarte. Pot ${num(pot)}, ihr habt beide noch ${num(stack)} (SPR ${dec(r)}). Dein Gegner geht All-in. Was tust du?`, ['Call', 'Fold'], r <= 3 ? 'Call' : 'Fold', r <= 3 ? 'Bei so wenig Chips im Verhältnis zum Pot reicht Top Pair für alles. Er setzt hier oft auch mit Draws und schwächeren Paaren.' : 'Das ist ein riesiger Einsatz im Verhältnis zum Pot. Wer so viel riskiert, hat meist mehr als ein Paar. Mit einem Paar hältst du große Pots lieber klein.', { hole: cards(h), board: cards(b) });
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
      { h: 'Starthände und Position', t: ['Zu zweit kannst du sehr viele Hände spielen, zu zehnt nur die starken.', 'Wer spät dran ist, sieht zuerst, was die anderen tun, und darf mehr Hände spielen.'], width: true }] },
    { id: 6, stage: 2, title: 'Continuation Bet', task: t6, pages: [
      { h: 'Weiter angreifen', t: ['Wer vor dem Flop erhöht hat und auf dem Flop wieder setzt, macht eine Continuation Bet (C-Bet).', 'Sie funktioniert, weil der Gegner meistens nichts getroffen hat: Zwei Drittel aller Flops verfehlen eine Hand.'] },
      { h: 'Trocken oder nass?', t: ['Trocken: verschiedene Farben, Werte weit auseinander, gern mit Ass oder König. Hier reicht ein kleiner Einsatz, oft mit fast allem.', 'Nass: gleiche Farben, nahe Werte. Hier triffst du seltener als der Gegner. Ohne Paar oder Draw lieber checken, mit starker Hand groß setzen.'], board: cards('Ks 7d 2c') },
      { h: 'Nicht immer setzen', t: ['Profis setzen nicht automatisch. Weniger C-Bets ohne Position, weniger gegen mehrere Gegner, weniger auf tiefen, verbundenen Boards.'], board: cards('8h 7h 6c') }] },
    { id: 7, stage: 2, title: 'Die richtige Größe', task: t7, pages: [
      { h: 'Drei Größen genügen', t: ['Klein, etwa ein Drittel des Pots: trockene Boards und vorsichtige Value Bets.', 'Mittel bis groß, zwei Drittel bis ganzer Pot: nasse Boards, starke Hände, Bluffs gegen ängstliche Gegner.'] },
      { h: 'Gegen den Menschen setzen', t: ['Wer fast immer mitgeht: mit starken Händen groß setzen, nie bluffen.', 'Wer bei großen Einsätzen aussteigt: Bluffs groß, Value lieber kleiner, damit er bezahlt.'] }] },
    { id: 8, stage: 2, title: 'Draws richtig spielen', task: t8, pages: [
      { h: 'Vier und zwei', t: ['Auf dem Flop, wenn beide Karten noch kommen: Outs × 4. Auf dem Turn: Outs × 2.', 'Ein Flush-Draw mit 9 Outs trifft bis zum River in etwa 35 % der Fälle.'], hole: cards('Ah 9h'), board: cards('Kh 4h 2c') },
      { h: 'Der Semi-Bluff', t: ['Mit einem Draw setzen heißt Semi-Bluff: Du gewinnst sofort, wenn er aussteigt, oder später, wenn du triffst.', 'Gegen Spieler, die nie aussteigen, klappt das nicht. Dann lieber billig weiter.'] }] },
    { id: 9, stage: 2, title: 'Gegen mehrere Gegner', task: t9, pages: [
      { h: 'Jeder Gegner zählt', t: ['Top Pair ist gegen einen Gegner oft vorn, gegen drei oder vier deutlich seltener.', 'Mit mehreren Gegnern: starke Hände spielen, mittelmäßige Hände günstig halten, kaum bluffen.'], versus: cards('Ah Kd') },
      { h: 'Bluffs nur zu zweit', t: ['Ein Bluff muss alle zum Aussteigen bringen. Gegen drei Gegner klappt das fast nie.'] }] },
    { id: 10, stage: 2, title: 'Erhöhungen lesen', task: t10, pages: [
      { h: 'Wer erhöht hier?', t: ['Eine Erhöhung am River oder ein Check-Raise bedeutet bei den meisten Spielern Stärke.', 'Je seltener jemand blufft, desto ernster nimmst du seine Erhöhung. Ein Paar ist dann meistens nicht genug.'] },
      { h: 'Die Ausnahme', t: ['Gegen Spieler, die viel bluffen, bezahlst du mit guten Paaren. Schau im Steckbrief nach: Wie oft blufft er?'] }] },
    { id: 11, stage: 2, title: 'Große Pots, große Hände', task: t11, pages: [
      { h: 'Stack zu Pot', t: ['SPR = deine Chips ÷ Pot. Es sagt, wie viel noch zu gewinnen und zu verlieren ist.', 'Kleines SPR (unter 3): Mit Top Pair kannst du alles riskieren. Großes SPR (über 10): Ein Paar reicht selten für einen riesigen Pot.'] },
      { h: 'Pot-Kontrolle', t: ['Mit einer mittleren Hand den Pot klein halten: öfter checken, günstig zum Showdown.', 'Starke Hände dagegen schnell spielen, damit der Pot wächst.'] }] }
  ];
  const api = { LESSONS, RANKING, TYPES, need: 5, count: 6, examCount: 15, examNeed: 12, exam: () => P.shuffle([...Array(15).keys()]).map(i => LESSONS[i % LESSONS.length].task()) };
  if (node) module.exports = api; else root.Lessons = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
