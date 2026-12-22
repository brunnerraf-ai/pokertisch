/* Trainer: bewertet eine Entscheidung. Kennt keine Anzeige.
   Grundlage ist die Gewinnchance gegen Hände, die zum jeweiligen Bot und seinem bisherigen Verhalten passen. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, P = node ? require('./engine.js') : root.Poker, B = node ? require('./bots.js') : root.Bots;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), pct = x => Math.round(x * 100) + ' %', num = n => Math.round(n).toLocaleString('de-DE');
  const MID = { vpip: .28, pfr: .6, aggr: .5, bluff: .15, sticky: .45, quirk: [] };
  const bot = (p, s) => B.byId[p.id] ? s && s.hard ? B.harden(B.byId[p.id]) : B.byId[p.id] : MID;

  function strongEnough(h, board) {
    const all = h.concat(board);
    if (P.category(P.evaluate(all)) > (board.length ? P.category(P.evaluate(board)) : 0)) return true;
    for (let s = 0; s < 4; s++) if (board.length < 5 && all.filter(c => P.suit(c) === s).length >= 4 && h.some(c => P.suit(c) === s)) return true;
    return false;
  }
  // Gewinnchance gegen realistische Hände der Gegner, die noch dabei sind
  function equity(s, seat, iterations) {
    const me = s.players[seat], board = s.board, r = P.rnd, dealt = s.players.filter(p => p.hole.length).length;
    const opp = s.players.filter((p, i) => i !== seat && !p.folded).map(p => {
      const b = bot(p, s), open = Math.min(.96, b.vpip * B.WIDTH[Math.min(10, dealt)]);
      return { w: p.pre === 'raise' ? Math.max(.03, open * b.pfr) : p.pre === 'call' ? open : 1, leak: !p.hits && !p.paid ? 1 : p.hits ? clamp(.12 + b.bluff * .9, 0, .6) : clamp(.12 + b.sticky * .4, 0, .6) };
    });
    const known = new Set(me.hole.concat(board)), deck = []; for (let c = 0; c < 52; c++) if (!known.has(c)) deck.push(c);
    let total = 0;
    for (let it = 0; it < iterations; it++) {
      let end = deck.length; const draw = () => { const i = Math.floor(r() * end--); const t = deck[i]; deck[i] = deck[end]; deck[end] = t; return t; };
      const hands = opp.map(o => { for (let k = 0; ; k++) { const h = [draw(), draw()]; if (k > 24 || ((B.percentile(h) <= o.w || r() < .05) && (o.leak === 1 || r() < o.leak || strongEnough(h, board)))) return h; end += 2; } });
      const full = board.slice(); while (full.length < 5) full.push(draw());
      const mine = P.evaluate(me.hole.concat(full)); let ties = 1;
      for (const h of hands) { const v = P.evaluate(h.concat(full)); if (v > mine) { ties = 0; break; } if (v === mine) ties++; }
      if (ties) total += 1 / ties;
    }
    return total / iterations;
  }
  // Karten, die aus der eigenen Hand deutlich mehr machen (nicht nur das Board verbessern)
  function outs(hole, board) {
    if (board.length < 3 || board.length > 4) return [];
    const known = new Set(hole.concat(board)), now = P.category(P.evaluate(hole.concat(board))), list = [];
    for (let c = 0; c < 52; c++) if (!known.has(c)) { const cat = P.category(P.evaluate(hole.concat(board, c))); if (cat > now && cat > P.category(P.evaluate(board.concat(c))) && cat >= (now ? 2 : 1)) list.push(c); }
    return list;
  }
  const foldChance = (p, size, s) => { const b = bot(p, s); return clamp(.62 - b.sticky * .66 + size * .18 - (p.paid ? .08 : 0) + (b.quirk.includes('scared') ? .25 : 0), .03, .88); };
  // Empfehlung vor dem Flop: welcher Anteil der Hände ist hier spielbar?
  const openWidth = (dealt, position) => Math.min(.92, .27 * B.WIDTH[clamp(dealt, 2, 10)] * (1 + (position - .5) * .8));

  function study(s) {
    const L = P.legal(s), v = P.botView(s), seat = L.seat, opp = s.players.filter((p, i) => i !== seat && !p.folded), n = opp.length;
    const eq = equity(s, seat, n > 5 ? 1200 : 2000), need = L.toCall / (L.pot + L.toCall), fair = 1 / (n + 1);
    const raiseEV = to => {
      const cost = to - s.players[seat].bet, extra = Math.max(0, to - s.currentBet), size = extra / Math.max(1, L.pot + L.toCall);
      const F = opp.reduce((a, p) => a * (p.allIn ? 0 : foldChance(p, size, s) * (L.toCall ? .6 : 1)), 1), loose = opp.reduce((a, p) => a + bot(p, s).sticky, 0) / n, eqC = clamp(eq - (.07 + .07 * Math.min(2, size)) * (1.3 - loose), .01, .99); // wer viel mitgeht, zahlt auch mit schwachen Händen
      return { ev: F * L.pot + (1 - F) * (eqC * (L.pot + cost + extra) - cost), F, size, cost };
    };
    const ev = { fold: 0, passive: eq * (L.pot + L.toCall) - L.toCall };
    const std = L.canRaise ? clamp(Math.round(s.currentBet + (L.pot + L.toCall) * .6), L.minRaiseTo, L.maxRaiseTo) : 0;
    const r = L.canRaise ? raiseEV(std) : null;
    let best = L.toCall ? (ev.passive > 0 ? 'call' : 'fold') : 'check';
    let p = 0, width = 0;
    if (s.street === 'preflop') {
      p = B.percentile(s.players[seat].hole); width = openWidth(v.dealt, v.position);
      const short = v.chips / s.bb <= 12; // kurzer Stapel: All-in oder aussteigen
      if (short && L.canRaise) { if (s.currentBet <= s.bb) best = p < width * .95 ? 'raise' : L.toCall ? 'fold' : 'check'; else best = eq > need + .02 ? (L.toCall >= s.players[seat].stack * .4 || !L.canRaise ? 'call' : 'raise') : 'fold'; return { L, v, seat, opp, n, eq, need, fair, ev, r, raiseEV, best, p, width, std: L.maxRaiseTo, short }; }
      if (s.currentBet <= s.bb) best = p < width * .8 && L.canRaise ? 'raise' : L.toCall ? (p < width ? (L.canRaise ? 'raise' : 'call') : 'fold') : 'check';
      else if (L.canRaise && (p < .035 || eq > fair + .22 * (1 - fair) && p < .08)) best = 'raise';
      else best = eq > need + .02 ? 'call' : 'fold';
    } else if (r && r.ev > Math.max(0, ev.passive) + L.pot * .04 && (!L.toCall || eq > fair + .3 * (1 - fair))) best = 'raise';
    return { L, v, seat, opp, n, eq, need, fair, ev, r, raiseEV, best, p, width, std };
  }
  const WORD = { fold: 'Fold', check: 'Check', call: 'Call', raise: 'Erhöhen' };
  const word = (t, L) => t === 'raise' && L.isBet ? 'Setzen' : WORD[t];

  function analyse(s, action) {
    const k = study(s), { L, n, eq, need, ev, best, p, width, seat } = k, t = action.type, pre = s.street === 'preflop', me = s.players[seat];
    const raised = t === 'raise' ? k.raiseEV(action.amount) : null, mine = t === 'fold' ? 0 : t === 'raise' ? raised.ev : ev.passive;
    let v = 'good', why = '';
    const top = x => 'besten ' + pct(Math.min(1, x)), against = n === 1 ? 'gegen 1 Gegner' : 'gegen ' + n + ' Gegner';
    if (k.short) {
      const all = t === 'raise' && action.amount >= L.maxRaiseTo * .99, want = best === 'raise';
      const edge = s.currentBet <= s.bb ? p > width * .75 && p < width * 1.25 : Math.abs(eq - need) < .05;
      v = all === want && (all || t === best) ? 'good' : edge || (want && t === 'raise') || (t === 'call' && best === 'raise' && s.currentBet > s.bb) ? 'close' : 'bad';
      why = `Du hast nur noch ${Math.round(k.v.chips / s.bb)} Big Blinds. Dann heißt es: All-in oder aussteigen. ` + (s.currentBet <= s.bb ? `Hier sind etwa die besten ${pct(width)} der Hände gut genug, deine gehört zu den besten ${pct(Math.max(.01, p))}.` : `Deine Chance ist ${pct(eq)}, nötig sind ${pct(need)}.`);
    } else if (pre && s.currentBet <= s.bb) {
      const ok = p < width, edge = p > width * .8 && p < width * 1.25;
      const place = `Bei ${k.v.dealt} Spielern ${k.v.position > .65 ? 'in später Position' : k.v.position < .35 ? 'in früher Position' : 'in mittlerer Position'} sind etwa die ${top(width)} der Hände spielbar. Deine gehört zu den ${top(Math.max(.01, p))}.`;
      if (t === 'fold') v = ok ? (edge ? 'close' : 'bad') : 'good';
      else if (t === 'check') v = p < width * .4 ? 'close' : 'good';
      else if (t === 'call') v = ok ? 'close' : edge ? 'close' : 'bad';
      else v = ok ? 'good' : edge ? 'close' : 'bad';
      why = place + (t === 'call' && ok ? ' Wenn du sie spielst, dann lieber mit einer Erhöhung: So gewinnst du öfter sofort.' : '') + (t === 'check' && v === 'good' ? ' Der Check kostet nichts.' : '');
      if (t === 'raise' && action.amount > s.bb * 8 && action.amount < L.maxRaiseTo * .99) why += ' Das 2,5- bis 4-Fache des Big Blinds hätte gereicht.';
      if (t === 'raise' && action.amount >= s.bb * 25) { v = v === 'good' && p < .03 ? 'close' : 'bad'; why += ' Viel zu groß: Nur bessere Hände gehen dann mit.'; }
    } else if (pre) {
      const d = eq - need;
      if (t === 'fold') v = best === 'fold' ? 'good' : d < .07 && p > .06 ? 'close' : 'bad';
      else if (t === 'call') v = best === 'raise' ? 'close' : d > .02 ? 'good' : d > -.04 ? 'close' : 'bad';
      else v = best === 'raise' ? 'good' : p < .14 || (d > .05 && raised.F > .35) ? 'close' : 'bad';
      why = t === 'raise' ? (best === 'raise' ? 'Mit so einer starken Hand willst du den Pot groß machen.' : 'Noch einmal zu erhöhen lohnt sich fast nur mit Spitzenhänden.') : d > .02 ? 'Deine Chance ist höher als der Preis.' + (t === 'fold' ? ' Aussteigen verschenkt Chips.' : '') : d > -.04 ? 'Chance und Preis liegen fast gleichauf.' : 'Deine Chance deckt den Preis nicht.';
      if (best === 'raise' && t !== 'raise') why = 'Die Hand ist stark genug, um selbst zu erhöhen.';
    } else {
      const loss = (Math.max(0, ev.passive, k.r ? k.r.ev : -1e9, mine) - mine) / Math.max(1, L.pot);
      v = loss < .07 ? 'good' : loss < .2 ? 'close' : 'bad';
      if (t !== 'raise' && v === 'bad' && (t === 'fold' ? ev.passive <= 0 : t === 'check' || eq > need)) v = 'close'; // Vorsicht ist höchstens knapp daneben
      if (t === best) v = t === 'raise' && loss >= .2 ? 'close' : 'good';
      if (t === 'raise') {
        const be = raised.cost / (L.pot + raised.cost), val = eq > k.fair + .2 * (1 - k.fair);
        if (val) why = `Value Bet: Du hast oft die beste Hand und willst, dass schlechtere Hände bezahlen.`;
        else why = `Bluff: Er lohnt sich, wenn alle in mehr als ${pct(be)} der Fälle aussteigen (${num(raised.cost)} ÷ ${num(L.pot + raised.cost)}). Hier schätze ich ${pct(raised.F)}.`;
        if (v !== 'good' && !val) why += ' Das reicht nicht.';
        if (v !== 'good' && val) why += raised.size > 1.3 ? ' Der Einsatz ist aber zu groß, nur starke Hände gehen mit.' : ' Deine Hand ist dafür aber etwas knapp.';
      } else if (t === 'check') why = best === 'raise' ? (eq > .5 ? 'Du bist oft vorn. Ein Einsatz von etwa ' + num(k.std) + ' holt mehr Chips heraus.' : 'Hier könntest du mit einem Einsatz von etwa ' + num(k.std) + ' oft sofort gewinnen.') : eq > k.fair + .25 * (1 - k.fair) ? 'Du bist oft vorn, aber Checken und Setzen bringen hier etwa gleich viel.' : 'Weder Value Bet noch Bluff lohnt sich. Dann ist die kostenlose Karte richtig.';
      else if (t === 'call') why = best === 'raise' ? 'Mitgehen ist in Ordnung, aber die Hand ist stark genug für eine Erhöhung.' : eq > need ? 'Deine Chance ist höher als der Preis, also lohnt sich der Call auf Dauer.' : 'Deine Chance ist niedriger als der Preis. Auf Dauer verlierst du damit Chips.';
      else why = best === 'fold' ? 'Deine Chance deckt den Preis nicht. Aussteigen spart Chips.' : 'Deine Chance war höher als der Preis. Aussteigen verschenkt hier Chips.';
    }
    // Was kostet der Fehler ungefähr, in Big Blinds? Vor dem Flop geschätzt, danach aus dem Vergleich mit der besten Wahl
    let loss = 0; if (v !== 'good') {
      const bb = s.bb, gap = Math.max(0, p - width), pass = ev.passive / bb;
      if (k.short) loss = s.currentBet <= s.bb ? .3 + Math.abs(p - width) * 2.5 : Math.max(.3, Math.abs(pass) * .7);
      else if (pre && s.currentBet <= bb) loss = t === 'fold' ? .1 + 1.6 * Math.max(0, 1 - p / width) ** 2 + (p < .03 ? 3 : 0) : t === 'check' ? .4 : t === 'call' ? (p < width ? .2 : .25 + gap * 1.5) : action.amount >= bb * 25 ? 2 + action.amount / bb * .05 : .4 + gap * 2;
      else if (pre) loss = t === 'fold' ? Math.max(.1, pass * .5) : t === 'call' ? (best === 'raise' ? Math.max(.2, Math.min(3, k.r ? (k.r.ev - ev.passive) / bb * .5 : 0)) : Math.max(.15, -pass)) : Math.max(.3, (Math.max(0, ev.passive) - raised.ev) / bb);
      else loss = Math.max(0, Math.max(0, ev.passive, k.r ? k.r.ev : -1e9, mine) - mine) / bb;
      loss = Math.round(Math.min(loss, (me.stack / bb) * .6, 60) * 10) / 10;
    }
    const o = L.toCall && !pre ? outs(me.hole, s.board) : [];
    let extra = '';
    if (o.length && o.length < 18 && P.category(P.evaluate(me.hole.concat(s.board))) < 2) {
      const u = 52 - 2 - s.board.length, two = 1 - ((u - o.length) / u) * ((u - 1 - o.length) / (u - 1));
      extra = `${o.length} Outs: Faustregel × 2 = ${o.length * 2} %, genau ${(o.length / u * 100).toFixed(1).replace('.', ',')} % für die nächste Karte.` + (s.board.length === 3 ? ` Nur bei All-in × 4 = ${o.length * 4} %, genau ${pct(two)}.` : '');
    }
    const foe = s.players.filter((q, i) => i !== seat && !q.folded).sort((a, b) => b.bet - a.bet || b.hits - a.hits)[0], b = foe && B.byId[foe.id];
    return { v, loss, short: !!k.short, n, did: word(t, L), best: k.short && best === 'raise' ? 'All-in' : word(best, L), same: t === best, type: t, want: best, street: s.street, toCall: L.toCall, size: raised ? raised.size : 0, pair: P.rank(me.hole[0]) === P.rank(me.hole[1]) || (!pre && P.category(P.evaluate(me.hole.concat(s.board))) >= 1), hand: P.describe(me.hole, s.board), seat, bb: seat === s.bbSeat, open: s.currentBet <= s.bb, outs: o.length, eq, need: L.toCall ? need : null, sum: L.toCall ? `${num(L.toCall)} ÷ ${num(L.pot + L.toCall)}` : '', against, why, extra, tip: b ? `${b.name} (${b.type}): ${b.tip}` : '' };
  }
  function hint(s) { const k = study(s); return { best: k.short && k.best === 'raise' ? 'All-in' : word(k.best, k.L), eq: k.eq, need: k.L.toCall ? k.need : null, n: k.n }; }
  const versus = (hole, board, it) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => P.equity(hole, board, n, it || 2500));
  const api = { analyse, hint, equity, outs, versus, openWidth, study };
  if (node) module.exports = api; else root.Coach = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
