/* Trainer: bewertet eine Entscheidung. Kennt keine Anzeige.
   Grundlage ist die Gewinnchance gegen Hände, die zum jeweiligen Bot und seinem bisherigen Verhalten passen. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    B = node ? require('./bots.js') : root.Bots;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
    pct = x => Math.round(x * 100) + ' %',
    num = n => Math.round(n).toLocaleString('de-DE');
  const MID = { vpip: 0.28, pfr: 0.6, aggr: 0.5, bluff: 0.15, sticky: 0.45, quirk: [] };
  const bot = (p, s) => (B.byId[p.id] ? (s && s.hard ? B.harden(B.byId[p.id]) : B.byId[p.id]) : MID);

  /* Wie gut trifft eine Hand den Tisch? 0 nichts, 1 Flush-Draw, 2 kleineres Paar, 3 höchstes Paar, 4 zwei Paare oder besser. cb = Kategorie des Tischs allein */
  function tier(h, board, cb) {
    const all = h.concat(board),
      c = P.category(P.evaluate(all));
    if (c > cb) {
      if (c >= 3 || (c === 2 && !cb)) return 4;
      const R = board.map(P.rank),
        a = P.rank(h[0]),
        b = P.rank(h[1]),
        pair = a === b ? a : Math.max(R.includes(a) ? a : 0, R.includes(b) ? b : 0);
      return pair >= Math.max(...R) ? 3 : 2;
    }
    if (board.length < 5) for (let u = 0; u < 4; u++) if (all.filter(x => P.suit(x) === u).length >= 4 && h.some(x => P.suit(x) === u)) return 1;
    return 0;
  }
  /* Was verrät ein Spielzug? Gewicht je Stufe, gemessen an 14.000 Händen der Bots: Wer setzt, hat meistens etwas; wer checkt, selten etwas Starkes */
  function tells(p, s, b) {
    const n = s.board.length;
    if (!n) return null;
    const w =
      p.bet > 0 && /Bet|Raise|All-in/.test(p.last || '') && (p.last !== 'All-in' || p.bet >= s.currentBet)
        ? [clamp(0.05 + b.bluff * 0.95, 0.08, 0.5), n === 3 ? 0.53 : 0.34, 0.5, 0.8, 1]
        : p.bet > 0
          ? [clamp(b.sticky * 1.1 - 0.25, 0.12, 0.75), 1, 0.95, 0.62, 0.45]
          : p.acted
            ? [1, 0.85, 0.8, clamp(0.55 - b.bluff * 0.8, 0.2, 0.55), clamp(0.55 - b.bluff * 1.1, 0.1, 0.55)]
            : p.hits
              ? [clamp((n === 5 ? 0.2 : 0.08) + b.bluff * 1.3, 0.1, 0.85), 0.6, 0.7, 0.88, 1]
              : p.paid
                ? [n === 5 ? 0.95 : 0.73, 1, 0.9, 0.7, 0.7]
                : n === 3
                  ? null
                  : [1, 0.95, 0.72, 0.44, 0.53];
    if (w && p.hits > 1) {
      w[0] *= 0.6;
      w[1] *= 0.7;
      w[2] *= 0.7;
    }
    return w;
  }
  // Gewinnchance gegen realistische Hände der Gegner, die noch dabei sind
  function equity(s, seat, iterations) {
    const me = s.players[seat],
      board = s.board,
      r = P.rnd,
      dealt = s.players.filter(p => p.hole.length).length;
    const opp = s.players
      .filter((p, i) => i !== seat && !p.folded)
      .map(p => {
        const b = bot(p, s),
          open = Math.min(0.96, b.vpip * B.WIDTH[Math.min(10, dealt)]);
        return { w: p.pre === 'raise' ? Math.max(0.03, open * b.pfr) : p.pre === 'call' ? open : 1, t: tells(p, s, b) };
      });
    const known = new Set(me.hole.concat(board)),
      deck = [];
    for (let c = 0; c < 52; c++) if (!known.has(c)) deck.push(c);
    const cb = board.length ? P.category(P.evaluate(board)) : 0;
    let total = 0;
    for (let it = 0; it < iterations; it++) {
      let end = deck.length;
      const draw = () => {
        const i = Math.floor(r() * end--);
        const t = deck[i];
        deck[i] = deck[end];
        deck[end] = t;
        return t;
      };
      const hands = opp.map(o => {
        for (let k = 0; ; k++) {
          const h = [draw(), draw()];
          if (k > 40 || ((B.percentile(h) <= o.w || r() < 0.05) && (!o.t || r() < o.t[tier(h, board, cb)]))) return h;
          end += 2;
        }
      });
      const full = board.slice();
      while (full.length < 5) full.push(draw());
      const mine = P.evaluate(me.hole.concat(full));
      let ties = 1;
      for (const h of hands) {
        const v = P.evaluate(h.concat(full));
        if (v > mine) {
          ties = 0;
          break;
        }
        if (v === mine) ties++;
      }
      if (ties) total += 1 / ties;
    }
    return total / iterations;
  }
  // Karten, die aus der eigenen Hand deutlich mehr machen (nicht nur das Board verbessern)
  function outs(hole, board) {
    if (board.length < 3 || board.length > 4) return [];
    const known = new Set(hole.concat(board)),
      now = P.category(P.evaluate(hole.concat(board))),
      list = [];
    for (let c = 0; c < 52; c++)
      if (!known.has(c)) {
        const cat = P.category(P.evaluate(hole.concat(board, c)));
        if (cat > now && cat > P.category(P.evaluate(board.concat(c))) && cat >= (now ? 2 : 1)) list.push(c);
      }
    return list;
  }
  /* Wie wahrscheinlich steigt dieser Gegner nach meinem Einsatz aus? Kurve aus 90.000 Reaktionen der Bots: Wer viel mitgeht, bleibt; wer selbst gesetzt hat, bleibt fast immer */
  const foldChance = (p, size, s) => {
    const b = bot(p, s),
      z = Math.min(2.5, size),
      shy = b.quirk.includes('scared') ? 1 : 0;
    const x = s.board.length
      ? -0.68
        - 3.7 * b.sticky
        + 1.22 * z
        + 0.69 * shy
        + (p.bet > 0 ? -1.96 : p.acted ? 0 : p.hits ? -1.72 : p.paid ? -0.69 : 0)
        + (s.board.length === 5 ? 1.05 : s.board.length === 4 ? 0.31 : 0)
      : 2.94 - 4.53 * b.sticky + 0.64 * z - 1.47 * shy + (p.pre === 'raise' ? -1.91 : p.pre === 'call' ? -0.39 : 0);
    return clamp(1 / (1 + Math.exp(-x)), 0.01, 0.95);
  };
  // Empfehlung vor dem Flop: welcher Anteil der Hände ist hier spielbar?
  // Echter Verlust geteilt durch geschätzten, gemessen je Fehlerart: [Flop, Turn, River]
  const CAL = {
    'raise-check': [2.1, 1, 0.55],
    'raise-fold': [2.4, 2.1, 1.6],
    'raise-call': [1.2, 1, 1],
    'raise-raise': [1, 1, 1],
    'call-fold': [1, 1.1, 1.8],
    'call-raise': [1.1, 1.1, 1.7],
    'call-call': [1, 1, 1],
    'fold-call': [1.3, 1.2, 1.4],
    'fold-raise': [1.2, 1.2, 1.3],
    'fold-fold': [1, 1, 1],
    'check-raise': [0.65, 0.9, 1.15],
    'check-check': [1, 1, 1],
    'check-fold': [1, 1, 1]
  };
  const openWidth = (dealt, position) => Math.min(0.92, 0.27 * B.WIDTH[clamp(dealt, 2, 10)] * (1 + (position - 0.5) * 0.8));

  /* Die Gewinnchance ist der teure Teil. Für dieselbe Entscheidung wird sie nur einmal ausgerechnet: am Tisch schon, während du überlegst (askMe).
     Die Tageshand rechnet mit festem Zufall und merkt sich deshalb nichts */
  let merk = { k: '', eq: 0 };
  function chance(s, seat, it) {
    if (s.day) return equity(s, seat, it);
    const k = JSON.stringify([
      seat,
      s.handNo,
      s.street,
      s.currentBet,
      s.board,
      !!s.hard,
      s.players.map(p => [p.id, p.hole, p.folded, p.bet, p.stack, p.pre, p.hits, p.paid, p.acted, p.last])
    ]);
    if (merk.k !== k) merk = { k, eq: equity(s, seat, it) };
    return merk.eq;
  }
  function study(s) {
    const L = P.legal(s),
      v = P.botView(s),
      seat = L.seat,
      opp = s.players.filter((p, i) => i !== seat && !p.folded),
      n = opp.length;
    const eq = chance(s, seat, n > 5 ? 1200 : 2000),
      need = L.toCall / (L.pot + L.toCall),
      fair = 1 / (n + 1);
    const raiseEV = to => {
      const cost = to - s.players[seat].bet,
        extra = Math.max(0, to - s.currentBet),
        size = extra / Math.max(1, L.pot + L.toCall);
      const go = opp.map(p => (p.allIn ? 0 : foldChance(p, size, s))),
        F = go.reduce((a, f) => a * f, 1),
        stay = opp.reduce((a, p, i) => a + (p.allIn ? 0 : 1 - go[i]), 0) / Math.max(0.05, 1 - F); // stay: so viele zahlen im Schnitt, wenn jemand zahlt
      const eqC = clamp(s.board.length ? eq - 0.015 : Math.max(eq - 0.02, 0.22 + 0.42 * eq), 0.01, 0.99); // gemessen: wer nach einem Einsatz bleibt, ist kaum stärker als vorher gedacht, dafür sind es weniger Gegner
      return { ev: F * L.pot + (1 - F) * (eqC * (L.pot + cost + extra * stay) - cost), F, size, cost };
    };
    const ev = { fold: 0, passive: eq * (L.pot + L.toCall) - L.toCall };
    const std = L.canRaise ? clamp(Math.round(s.currentBet + (L.pot + L.toCall) * 0.6), L.minRaiseTo, L.maxRaiseTo) : 0;
    const r = L.canRaise ? raiseEV(std) : null;
    let best = L.toCall ? (ev.passive > 0 ? 'call' : 'fold') : 'check';
    let p = 0,
      width = 0;
    if (s.street === 'preflop') {
      p = B.percentile(s.players[seat].hole);
      width = openWidth(v.dealt, v.position);
      const short = v.chips / s.bb <= 12; // kurzer Stapel: All-in oder aussteigen
      if (short && L.canRaise) {
        if (s.currentBet <= s.bb) best = p < width * 0.95 ? 'raise' : L.toCall ? 'fold' : 'check';
        else best = eq > need + 0.02 ? (L.toCall >= s.players[seat].stack * 0.4 || !L.canRaise ? 'call' : 'raise') : 'fold';
        return { L, v, seat, opp, n, eq, need, fair, ev, r, raiseEV, best, p, width, std: L.maxRaiseTo, short };
      }
      if (s.currentBet <= s.bb)
        best = p < width * 0.8 && L.canRaise ? 'raise' : L.toCall ? (p < width ? (L.canRaise ? 'raise' : 'call') : 'fold') : 'check';
      else if (L.canRaise && (p < 0.035 || (eq > fair + 0.22 * (1 - fair) && p < 0.08))) best = 'raise';
      else best = eq > need + 0.02 ? 'call' : 'fold';
    } else if (r && r.ev > Math.max(0, ev.passive) + L.pot * 0.04 && (!L.toCall || eq > fair + 0.3 * (1 - fair))) best = 'raise';
    return { L, v, seat, opp, n, eq, need, fair, ev, r, raiseEV, best, p, width, std };
  }
  /* Billig mitgehen (1 Big Blind) mit einer Hand außerhalb der spielbaren Hände: Was bringt das im Durchschnitt gegenüber Fold, in Big Blinds?
     Gemessen an 187.000 Händen (werkzeug/billige_calls.js), Mittel aus fehlerfreiem Weiterspielen und einem Menschen, der jeden fünften Zug danebenliegt.
     L = Stärke der Gegner (Mitspieler ohne Bot-Werte zählen als 3,5), x = Hand im Verhältnis zur spielbaren Grenze. Der eigene Stapel spielt keine Rolle. */
  const levelOf = (s, seat) => {
    const l = s.players.filter((p, i) => i !== seat && !p.folded).map(p => (B.byId[p.id] ? bot(p, s).level : 3.5));
    return l.length ? l.reduce((a, x) => a + x, 0) / l.length : 3;
  };
  const CX = [1.25, 1.75, 2.5, 3.6],
    CALLS = [
      [2.7, 2.5, 1, 0],
      [0.7, 0.3, -0.1, -0.5],
      [0.6, 0.2, -0.15, -0.6],
      [0.1, 0, -0.5, -1.4],
      [0.1, -0.2, -0.9, -1.5]
    ]; // Zeile: Stärke 1 bis 5, Spalte: x wie in CX
  function cheapCall(L, x, small) {
    const row = l => {
      const r = CALLS[l],
        v = clamp(x, CX[0], CX[3]);
      let i = 0;
      while (i < 2 && v > CX[i + 1]) i++;
      return r[i] + ((r[i + 1] - r[i]) * (v - CX[i])) / (CX[i + 1] - CX[i]);
    };
    const l = clamp(L, 1, 5) - 1,
      a = Math.floor(l),
      b = Math.min(4, a + 1);
    return row(a) + (row(b) - row(a)) * (l - a) + (small ? 0.5 : 0); // Small Blind: halber Preis
  }
  const WORD = { fold: 'Fold', check: 'Check', call: 'Call', raise: 'Erhöhen' };
  const word = (t, L) => (t === 'raise' && L.isBet ? 'Setzen' : WORD[t]);

  function analyse(s, action) {
    const k = study(s),
      { L, n, eq, need, ev, p, width, seat } = k;
    let best = k.best,
      cheap = null;
    const t = action.type,
      pre = s.street === 'preflop',
      me = s.players[seat];
    const raised = t === 'raise' ? k.raiseEV(action.amount) : null,
      mine = t === 'fold' ? 0 : t === 'raise' ? raised.ev : ev.passive;
    let v = 'good',
      why = '';
    const top = x => 'besten ' + pct(Math.min(1, x)),
      against = n === 1 ? 'gegen 1 Gegner' : 'gegen ' + n + ' Gegner';
    if (k.short) {
      const all = t === 'raise' && action.amount >= L.maxRaiseTo * 0.99,
        want = best === 'raise';
      const edge = s.currentBet <= s.bb ? p > width * 0.75 && p < width * 1.25 : Math.abs(eq - need) < 0.05;
      v =
        all === want && (all || t === best)
          ? 'good'
          : edge || (want && t === 'raise') || (t === 'call' && best === 'raise' && s.currentBet > s.bb)
            ? 'close'
            : 'bad';
      why =
        `Du hast nur noch ${Math.round(k.v.chips / s.bb)} Big Blinds. Dann heißt es: All-in oder aussteigen. `
        + (s.currentBet <= s.bb
          ? `Hier sind etwa die besten ${pct(width)} der Hände gut genug, deine gehört zu den besten ${pct(Math.max(0.01, p))}.`
          : `Deine Chance ist ${pct(eq)}, nötig sind ${pct(need)}.`);
    } else if (pre && s.currentBet <= s.bb) {
      const ok = p < width,
        edge = p > width * 0.8 && p < width * 1.25;
      const place = `Bei ${k.v.dealt} Spielern ${k.v.position > 0.65 ? 'in später Position' : k.v.position < 0.35 ? 'in früher Position' : 'in mittlerer Position'} sind etwa die ${top(width)} der Hände spielbar. Deine gehört zu den ${p > 0.6 ? 'schlechtesten ' + pct(Math.max(0.01, 1 - p)) : top(Math.max(0.01, p))}.`;
      if (t === 'fold') v = ok ? (edge ? 'close' : 'bad') : 'good';
      else if (t === 'check') v = p < width * 0.4 ? 'close' : 'good';
      else if (t === 'call' && ok) v = 'close';
      else if (t === 'call') {
        cheap = cheapCall(levelOf(s, seat), p / width, L.toCall < s.bb);
        v = cheap >= 0.4 ? 'good' : cheap >= -0.7 ? 'close' : 'bad';
        if (v === 'good') best = 'call';
      } else v = ok ? 'good' : p < width * 1.75 ? 'close' : 'bad'; // gemessen: knapp zu schwache Hände bringen an diesen Tischen etwa null
      why =
        place
        + (cheap !== null
          ? (v === 'good'
              ? ' Gegen so schwache Gegner darfst du sie so billig trotzdem spielen. Leg sie nach dem Flop weg, wenn du nichts triffst.'
              : v === 'close'
                ? (cheap > -0.25
                    ? ' So billig kostet sie dich gegen diese Gegner aber kaum etwas.'
                    : ` Das kostet dich gegen diese Gegner aber nur etwa ${(-cheap).toFixed(1).replace('.', ',')} Big Blinds.`)
                  + ' Gegen starke Gegner lieber weglegen.'
                : ` Gegen so starke Gegner kostet dieser Call im Durchschnitt etwa ${(-cheap).toFixed(1).replace('.', ',')} Big Blinds.`)
            + (v !== 'good' && me.stack > 2 * Math.max(...k.opp.map(q => q.stack + q.bet))
              ? ' Dein großer Stapel ändert daran nichts: Du kannst nie mehr gewinnen, als der Gegner vor sich hat.'
              : '')
          : !ok && v === 'close' && t !== 'fold'
            ? ' Weil hier viele mitgehen, kostet sie dich kaum etwas. An stärkeren Tischen lieber weglegen.'
            : '')
        + (t === 'call' && ok ? ' Wenn du sie spielst, dann lieber mit einer Erhöhung: So gewinnst du öfter sofort.' : '')
        + (t === 'check' && v === 'good' ? ' Der Check kostet nichts.' : '');
      if (t === 'raise' && action.amount > s.bb * 8 && action.amount < L.maxRaiseTo * 0.99)
        why += ' Das 2,5- bis 4-Fache des Big Blinds hätte gereicht.';
      if (t === 'raise' && action.amount >= s.bb * 25) {
        v = v === 'good' && p < 0.03 ? 'close' : 'bad';
        why += ' Viel zu groß: Nur bessere Hände gehen dann mit.';
      }
    } else if (pre) {
      const d = eq - need;
      if (t === 'fold') v = best === 'fold' ? 'good' : d < 0.07 && p > 0.06 ? 'close' : 'bad';
      else if (t === 'call')
        v = best === 'raise' ? 'close' : d > 0.02 ? 'good' : d > -0.15 ? 'close' : 'bad'; // gemessen: bis etwa 15 Punkte unter dem Preis kostet Mitgehen fast nichts, weil nach dem Flop noch Chips dazukommen
      else v = best === 'raise' ? 'good' : p < 0.14 || (d > 0.05 && raised.F > 0.35) ? 'close' : 'bad';
      why =
        t === 'raise'
          ? best === 'raise'
            ? 'Mit so einer starken Hand willst du den Pot groß machen.'
            : 'Noch einmal zu erhöhen lohnt sich fast nur mit Spitzenhänden.'
          : d > 0.02
            ? 'Deine Chance ist höher als der Preis.' + (t === 'fold' ? ' Aussteigen verschenkt Chips.' : '')
            : d > -0.04
              ? 'Chance und Preis liegen fast gleichauf.'
              : 'Deine Chance deckt den Preis nicht.'
                + (t === 'call' && d > -0.15 ? ' Triffst du den Flop, kannst du aber noch mehr gewinnen. Deshalb ist es nur knapp daneben.' : '');
      if (best === 'raise' && t !== 'raise') why = 'Die Hand ist stark genug, um selbst zu erhöhen.';
    } else {
      const loss = (Math.max(0, ev.passive, k.r ? k.r.ev : -1e9, mine) - mine) / Math.max(1, L.pot);
      v = loss < 0.07 ? 'good' : loss < 0.2 ? 'close' : 'bad';
      if (t !== 'raise' && v === 'bad' && (t === 'fold' ? ev.passive <= 0 : t === 'check' || eq > need)) v = 'close'; // Vorsicht ist höchstens knapp daneben
      if (t === best) v = t === 'raise' && loss >= 0.2 ? 'close' : 'good';
      if (t === 'raise') {
        const be = raised.cost / (L.pot + raised.cost),
          val = eq > k.fair + 0.2 * (1 - k.fair);
        if (val) why = `Value Bet: Du hast oft die beste Hand und willst, dass schlechtere Hände bezahlen.`;
        else
          why = `Bluff: Er lohnt sich, wenn alle in mehr als ${pct(be)} der Fälle aussteigen (${num(raised.cost)} ÷ ${num(L.pot + raised.cost)}). Hier schätze ich ${pct(raised.F)}.`;
        if (v !== 'good' && !val) why += ' Das reicht nicht.';
        if (v !== 'good' && val)
          why += raised.size > 1.3 ? ' Der Einsatz ist aber zu groß, nur starke Hände gehen mit.' : ' Deine Hand ist dafür aber etwas knapp.';
      } else if (t === 'check')
        why =
          best === 'raise'
            ? eq > 0.5
              ? 'Du bist oft vorn. Ein Einsatz von etwa ' + num(k.std) + ' holt mehr Chips heraus.'
              : 'Hier könntest du mit einem Einsatz von etwa ' + num(k.std) + ' oft sofort gewinnen.'
            : eq > k.fair + 0.25 * (1 - k.fair)
              ? 'Du bist oft vorn, aber Checken und Setzen bringen hier etwa gleich viel.'
              : 'Weder Value Bet noch Bluff lohnt sich. Dann ist die kostenlose Karte richtig.';
      else if (t === 'call')
        why =
          best === 'raise'
            ? 'Mitgehen ist in Ordnung, aber die Hand ist stark genug für eine Erhöhung.'
            : eq > need
              ? 'Deine Chance ist höher als der Preis, also lohnt sich der Call auf Dauer.'
              : 'Deine Chance ist niedriger als der Preis. Auf Dauer verlierst du damit Chips.';
      else
        why =
          best === 'fold'
            ? 'Deine Chance deckt den Preis nicht. Aussteigen spart Chips.'
            : 'Deine Chance war höher als der Preis. Aussteigen verschenkt hier Chips.';
    }
    if (t === 'fold' && !L.toCall) {
      v = Math.max(ev.passive, k.r ? k.r.ev : 0) > s.bb * 0.5 ? 'bad' : 'close';
      why = 'Checken war hier kostenlos. ' + (v === 'bad' ? 'Deine Hand war dafür zu gut.' : 'Wegwerfen musst du erst, wenn jemand setzt.');
    } // vorher gewählter Fold, obwohl niemand gesetzt hat
    // Was kostet der Fehler ungefähr, in Big Blinds? Vor dem Flop geschätzt, danach aus dem Vergleich mit der besten Wahl
    let loss = 0;
    if (v !== 'good') {
      const bb = s.bb,
        pass = ev.passive / bb;
      if (k.short) loss = s.currentBet <= s.bb ? 0.3 + Math.abs(p - width) * 2.5 : Math.max(0.3, Math.abs(pass) * 0.7);
      // Geeicht an 160.000 nachgespielten Entscheidungen: Mittel aus fehlerfreiem Weiterspielen und einem Menschen, der jeden fünften Zug danebenliegt. x = Hand im Verhältnis zur spielbaren Grenze
      else if (pre && s.currentBet <= bb) {
        const x = p / width;
        loss =
          t === 'fold'
            ? 1.5 + 9.3 * Math.max(0, 1 - x) ** 1.2 + 10 * Math.exp(-50 * p)
            : t === 'check'
              ? 0.4
              : t === 'call'
                ? x < 1
                  ? 0.3 + 1.2 * (1 - x)
                  : Math.max(0.1, -cheap)
                : action.amount >= bb * 25
                  ? 2 + (action.amount / bb) * 0.05
                  : 0.1 * x;
      } else if (pre) {
        const d = eq - need;
        loss =
          t === 'fold'
            ? best === 'raise'
              ? 20
              : 1.5 + 22 * Math.max(0, d)
            : t === 'call'
              ? best === 'raise'
                ? 0.5
                : d > -0.15
                  ? 0.1
                  : Math.min(2, 0.3 + 2 * (-d - 0.15))
              : best === 'call'
                ? 3
                : p > 0.3
                  ? 2.5
                  : 1;
      } else
        loss =
          (Math.max(0, Math.max(0, ev.passive, k.r ? k.r.ev : -1e9, mine) - mine) / bb)
          * CAL[best + '-' + t][{ flop: 0, turn: 1, river: 2 }[s.street]];
      loss = Math.round(Math.min(loss, (me.stack / bb) * 0.6, 60) * 10) / 10;
    }
    const o = pre ? [] : outs(me.hole, s.board); // auch ohne Einsatz davor: wer mit Outs selbst setzt, spielt einen Semi-Bluff
    let extra = '';
    if (L.toCall && o.length && o.length < 18 && P.category(P.evaluate(me.hole.concat(s.board))) < 2) {
      const u = 52 - 2 - s.board.length,
        two = 1 - ((u - o.length) / u) * ((u - 1 - o.length) / (u - 1));
      extra =
        `${o.length} Outs: Faustregel × 2 = ${o.length * 2} %, genau ${((o.length / u) * 100).toFixed(1).replace('.', ',')} % für die nächste Karte.`
        + (s.board.length === 3 ? ` Nur bei All-in × 4 = ${o.length * 4} %, genau ${pct(two)}.` : '');
    }
    const foe = s.players.filter((q, i) => i !== seat && !q.folded).sort((a, b) => b.bet - a.bet || b.hits - a.hits)[0],
      b = foe && B.byId[foe.id];
    return {
      v,
      loss,
      amount: action.amount,
      short: !!k.short,
      n,
      did: word(t, L),
      best: k.short && best === 'raise' ? 'All-in' : word(best, L),
      same: t === best,
      type: t,
      want: best,
      street: s.street,
      toCall: L.toCall,
      size: raised ? raised.size : 0,
      pair: P.rank(me.hole[0]) === P.rank(me.hole[1]) || (!pre && P.category(P.evaluate(me.hole.concat(s.board))) >= 1),
      hand: P.describe(me.hole, s.board),
      seat,
      bb: seat === s.bbSeat,
      open: s.currentBet <= s.bb,
      outs: o.length,
      eq,
      need: L.toCall ? need : null,
      sum: L.toCall ? `${num(L.toCall)} ÷ ${num(L.pot + L.toCall)}` : '',
      against,
      why,
      extra,
      tip: b ? `${b.name} (${b.type}): ${b.tip}` : ''
    };
  }
  function hint(s) {
    const k = study(s);
    return { best: k.short && k.best === 'raise' ? 'All-in' : word(k.best, k.L), eq: k.eq, need: k.L.toCall ? k.need : null, n: k.n };
  }
  const versus = (hole, board, it) => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => P.equity(hole, board, n, it || 2500));
  const api = { analyse, cheapCall, hint, equity, outs, versus, openWidth, study };
  if (node) module.exports = api;
  else root.Coach = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
