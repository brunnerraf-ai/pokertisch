/* Gedächtnis: deine Fehler Woche für Woche (Analyse) und was jeder Bot über Wochen von dir weiß.
   Kennt keine Anzeige. M = { v, w: {Woche: {n, g, L: {Fehler: [Gelegenheiten, Fehler]}, s: [...]}}, b: {Bot: {...}} } */
(function (root) {
  'use strict';
  /* Deine eigenen Werte, die deine Freunde sehen. me = [Hände, gespielt, Züge, erhöht, Einsätze nach dem Flop, davon ohne Treffer, vor Einsatz gestanden, geblieben], all = Hände insgesamt */
  const ME0 = () => [0, 0, 0, 0, 0, 0, 0, 0];
  /* Rekorde für den Trophäenraum: h Hände, w gewonnen, net Ergebnis, sum gewonnene Pots, pot größter Pot, f Ausstiege je Straße, on Online-Hände, best die stärksten Hände, since seit wann */
  const rec = M => M.rec || (M.rec = { h: 0, w: 0, net: 0, sum: 0, pot: 0, f: [0, 0, 0, 0], on: 0, best: [] });
  const ST = ['preflop', 'flop', 'turn', 'river'];
  // r: {day, won (Chips aus dem Pot), put (eigene Chips im Pot), online, hand: {c: fünf Karten, n: Name, s: Wert, foe}}
  function record(M, r) {
    const R = rec(M);
    if (!R.since) R.since = r.day;
    R.h++;
    R.net += r.won - r.put;
    if (r.online) R.on++;
    if (r.won) {
      R.w++;
      R.sum += r.won;
      if (r.won > R.pot) R.pot = r.won;
    }
    if (r.hand) {
      R.best.push({ c: r.hand.c, n: r.hand.n, s: r.hand.s, p: r.won, foe: r.hand.foe || '', d: r.day });
      R.best.sort((a, b) => b.s - a.s || b.p - a.p);
      R.best.length = Math.min(8, R.best.length);
    }
  }
  /* Pokale in Bronze, Silber und Gold. have(x) mit x = {R, M, stars, lessons, album, bosses, level} */
  const CUPS = [
    { id: 'play', icon: '🃏', n: 'Stammspieler', t: 'Hände gespielt', at: [100, 1000, 5000], have: x => x.R.h },
    { id: 'win', icon: '⭐', n: 'Siegertyp', t: 'Hände gewonnen', at: [25, 250, 1000], have: x => x.R.w },
    { id: 'pot', icon: '💰', n: 'Dicker Fisch', t: 'Chips im größten Pot', at: [10000, 250000, 5000000], have: x => x.R.pot },
    {
      id: 'hand',
      icon: '🔥',
      n: 'Traumhand',
      t: 'Full House, Vierling, Straight Flush',
      at: [6, 7, 8],
      have: x => (x.R.best[0] ? x.R.best[0].s >> 20 : 0),
      step: true
    },
    { id: 'story', icon: '📖', n: 'Geschichte geschrieben', t: 'Story-Level geschafft', at: [10, 30, 60], have: x => x.stars },
    { id: 'learn', icon: '🎓', n: 'Streber', t: 'Lektionen geschafft', at: [5, 11, 16], have: x => x.lessons },
    { id: 'album', icon: '📒', n: 'Sammler', t: 'Sticker im Bot-Album', at: [8, 18, 30], have: x => x.album },
    { id: 'boss', icon: '👑', n: 'Bossbezwinger', t: 'Bosse besiegt', at: [1, 3, 5], have: x => x.bosses },
    { id: 'level', icon: '🚀', n: 'Aufsteiger', t: 'Dein Level', at: [10, 25, 50], have: x => x.level },
    { id: 'pal', icon: '🤝', n: 'Beliebt', t: 'Bots als Freunde', at: [1, 3, 8], have: x => Object.values(x.M.b).filter(b => stage(b) === 2).length },
    { id: 'foe', icon: '⚔️', n: 'Gefürchtet', t: 'Erzrivalen', at: [1, 3, 8], have: x => Object.values(x.M.b).filter(b => stage(b) === -2).length },
    { id: 'net', icon: '🌍', n: 'Gute Gesellschaft', t: 'Hände online gespielt', at: [20, 200, 1000], have: x => x.R.on },
    /* Watten: W sind die Werte aus wattspiel.js */
    { id: 'wwin', icon: '🍺', n: 'Wirtshauskönig', t: 'Partien Watten gewonnen', at: [3, 25, 100], have: x => (x.W || {}).w || 0 },
    { id: 'wrun', icon: '🥨', n: 'Unaufhaltsam', t: 'Watt-Siege in Folge', at: [2, 4, 8], have: x => (x.W || {}).best || 0 },
    { id: 'wmach', icon: '🔔', n: 'Maschinist', t: 'Maschinen beim Watten', at: [1, 5, 20], have: x => (x.W || {}).mach || 0 },
    { id: 'wcup', icon: '🥇', n: 'Preiswatter', t: 'Preiswatten gewonnen', at: [1, 5, 15], have: x => (x.W || {}).cupw || 0 }
  ];
  const tier = (c, v) => c.at.filter(a => v >= a).length;
  // Neue Pokale seit dem letzten Mal; einmal gewonnene bleiben
  function cups(M, x) {
    const C = M.cups || (M.cups = {}),
      out = [];
    x = Object.assign({ R: rec(M), M }, x);
    for (const c of CUPS) {
      const t = tier(c, c.have(x));
      if (t > (C[c.id] || 0)) {
        C[c.id] = t;
        out.push({ c, t });
      }
    }
    return out;
  }
  const progress = (M, x) => {
    x = Object.assign({ R: rec(M), M }, x);
    return CUPS.map(c => {
      const v = c.have(x),
        t = Math.max((M.cups || {})[c.id] || 0, tier(c, v));
      return { c, v, t, next: c.at[t] };
    });
  };
  // Temperament von 0 (kalt) bis 1 (heiß): wie viele Hände und wie viel Druck
  const heat = c => Math.max(0, Math.min(1, 0.5 * Math.min(1, c.vpip / 0.65) + 0.5 * Math.min(1, c.aggr / 0.6))),
    HEAT = ['Eiskalt', 'Kühl', 'Ausgeglichen', 'Warm', 'Heiß'],
    heatName = h => HEAT[Math.min(4, Math.floor(h * 5))];
  function own(M, a) {
    const k = M.me || (M.me = ME0());
    if (a.type === 'fold') rec(M).f[Math.max(0, ST.indexOf(a.street))]++;
    if (a.toCall) {
      k[6]++;
      if (a.type !== 'fold') k[7]++;
    }
    if (a.type !== 'fold') {
      k[2]++;
      if (a.type === 'raise') {
        k[3]++;
        if (a.street !== 'preflop') {
          k[4]++;
          if (!a.pair) k[5]++;
        }
      }
    }
  }
  function ownHand(M, played, day) {
    const k = M.me || (M.me = ME0());
    M.all = (M.all || 0) + 1;
    k[0]++;
    if (played) k[1]++;
    if (k[0] >= 600) M.me = k.map(x => Math.round(x / 2));
    M.card = card(M, day);
  }
  // Kurzform zum Verschicken: Hände-Spielt-Druck-Blufft-Gehtmit-Richtig-Schwäche (höchstens 24 Zeichen, nur Ziffern und Striche)
  function card(M, day) {
    const k = M.me;
    if (!k || !k[0]) return '';
    const p = (a, b) => (b ? Math.min(99, Math.round((a / b) * 100)) : 0),
      r = report(M, day);
    return [
      Math.min(99999, M.all || k[0]),
      p(k[1], k[0]),
      p(k[3], k[2]),
      p(k[5], k[4]),
      p(k[7], k[6]),
      r.need ? 0 : Math.max(1, p(r.acc, 1)),
      r.need || !r.weak.length ? 99 : LEAKS.indexOf(r.weak[0].l)
    ].join('-');
  }
  function read(t) {
    if (!/^\d{1,5}(-\d{1,2}){6}$/.test(t || '')) return null;
    const [n, v, a, b, c, q, f] = t.split('-').map(Number),
      loose = v > 45,
      tight = v < 26,
      hard = a > 38,
      soft = a < 20;
    return {
      n,
      vpip: v / 100,
      aggr: a / 100,
      bluff: b / 100,
      sticky: c / 100,
      stars: q ? (q < 60 ? 1 : q < 69 ? 2 : q < 78 ? 3 : q < 87 ? 4 : 5) : 0,
      type: loose
        ? hard
          ? 'Wild und angriffslustig'
          : 'Geht gern mit'
        : tight
          ? hard
            ? 'Wählerisch und bissig'
            : 'Vorsichtig'
          : hard
            ? 'Macht viel Druck'
            : soft
              ? 'Ruhig und abwartend'
              : 'Ausgewogen',
      flaw: FOE[(LEAKS[f] || {}).id] || null
    };
  }
  // Gemeinsame Hände mit echten Mitspielern
  function mates(M, names, r) {
    const P = M.p || (M.p = {});
    names.forEach(n => {
      const b = P[n] || (P[n] = { h: 0, you: 0, he: 0 });
      b.h++;
      b.t = r.day;
      if (r.pot < r.bb * 12) return;
      const mine = r.winner === '' && r.losers.includes(n),
        his = r.winner === n && r.me;
      if (mine) b.you++;
      if (his) b.he++;
      if ((mine || his) && (!b.big || r.pot > b.big[1])) b.big = [mine ? 'du' : 'er', r.pot];
    });
    const l = Object.keys(P);
    if (l.length > 60)
      l.sort((a, b) => (P[a].t < P[b].t ? -1 : 1))
        .slice(0, l.length - 60)
        .forEach(n => delete P[n]);
  }
  // Schwäche und Tipp aus Sicht der anderen
  const FOE = {
    river: ['Geht am River zu oft mit', 'Am River gute Hände groß setzen, nicht bluffen.'],
    chase: ['Läuft schwachen Händen hinterher', 'Am Flop und Turn kräftig setzen, das wird bezahlt.'],
    loose: ['Spielt zu viele Starthände', 'Mit guten Händen erhöhen, da kommt oft etwas Schwächeres mit.'],
    vsraise: ['Zahlt Erhöhungen mit schwachen Händen', 'Starke Hände vor dem Flop größer erhöhen.'],
    novalue: ['Setzt gute Hände zu selten', 'Ein Check heißt hier nicht immer Schwäche.'],
    limp: ['Geht oft nur mit, statt zu erhöhen', 'Mit einer Erhöhung selbst die Führung übernehmen.'],
    tight: ['Wirft gute Starthände weg', 'Öfter die Blinds stehlen.'],
    three: ['Erhöht starke Hände kaum noch einmal', 'Nach einem Call vor dem Flop trotzdem vorsichtig sein.'],
    scared: ['Steigt nach dem Flop zu früh aus', 'Öfter setzen, das reicht häufig schon.'],
    spew: ['Setzt oft ohne guten Grund', 'Mit ordentlichen Händen ruhig mal mitgehen.'],
    size: ['Setzt oft zu groß', 'Große Einsätze nur mit starken Händen bezahlen.'],
    short: ['Unsicher mit wenig Chips', 'Druck machen, wenn der Stapel klein wird.'],
    tilt: ['Macht nach Verlusten mehr Fehler', 'Direkt nach einem großen Pot gut aufpassen.']
  };
  const post = s => s.street !== 'preflop',
    off = s => s.v !== 'good',
    put = s => s.type === 'call' || s.type === 'raise';
  /* Jede Schwäche: wann ging es darum (when), wann ging es schief (bad), wie teuer ist sie ungefähr (w), welche Lektion hilft */
  const LEAKS = [
    {
      id: 'river',
      lesson: 11,
      w: 2,
      when: s => s.street === 'river' && s.toCall && s.want === 'fold',
      bad: s => put(s) && off(s),
      h: 'Du gehst am River zu oft mit',
      good: 'Am River wirfst du schwache Hände weg',
      t: (m, c) => `${m} von ${c} Mal hast du am River bezahlt, obwohl deine Chance zu klein war.`,
      tip: 'Frag dich vor dem Call: Welche schlechtere Hand würde hier so setzen? Fällt dir keine ein, steig aus.'
    },
    {
      id: 'chase',
      lesson: 2,
      w: 1.4,
      when: s => (s.street === 'flop' || s.street === 'turn') && s.toCall && s.want === 'fold',
      bad: s => put(s) && off(s),
      h: 'Du läufst schwachen Händen hinterher',
      good: 'Du zahlst am Flop und Turn nur, wenn es sich lohnt',
      t: (m, c) => `${m} von ${c} Mal hast du am Flop oder Turn bezahlt, obwohl der Preis zu hoch war.`,
      tip: 'Vergleiche immer beides: deine Chance und den Preis. Ist der Preis höher, steig aus.'
    },
    {
      id: 'loose',
      lesson: 5,
      w: 1,
      when: s => !post(s) && s.open && s.toCall && s.want === 'fold' && !s.short,
      bad: s => put(s) && s.v === 'bad',
      h: 'Du spielst zu viele Starthände',
      good: 'Du wirfst schwache Starthände weg',
      t: (m, c) => `${m} von ${c} schwachen Starthänden hast du trotzdem gespielt.`,
      tip: 'Je mehr Leute am Tisch sitzen und je früher du dran bist, desto besser muss deine Hand sein.'
    },
    {
      id: 'vsraise',
      lesson: 10,
      w: 1.4,
      when: s => !post(s) && !s.open && s.want === 'fold' && !s.short,
      bad: s => put(s) && s.v === 'bad',
      h: 'Du gehst bei Erhöhungen zu oft mit',
      good: 'Du respektierst Erhöhungen vor dem Flop',
      t: (m, c) => `${m} von ${c} Mal hast du eine Erhöhung bezahlt, obwohl deine Hand zu schwach war.`,
      tip: 'Wer erhöht, hat meistens etwas. Dann brauchst du eine bessere Hand als sonst.'
    },
    {
      id: 'novalue',
      lesson: 3,
      w: 1.2,
      when: s => post(s) && !s.toCall && s.want === 'raise',
      bad: s => s.type === 'check' && off(s),
      h: 'Du setzt zu selten',
      good: 'Du setzt, wenn es sich lohnt',
      t: (m, c) => `${m} von ${c} Mal hast du gecheckt, obwohl ein Einsatz mehr gebracht hätte.`,
      tip: 'Mit einer guten Hand willst du, dass die anderen bezahlen. Von allein wird der Pot nicht groß.'
    },
    {
      id: 'limp',
      lesson: 5,
      w: 0.8,
      when: s => !post(s) && s.open && s.toCall && s.want === 'raise' && !s.short && s.type !== 'fold',
      bad: s => s.type === 'call',
      h: 'Du gehst nur mit, statt zu erhöhen',
      good: 'Wenn du einsteigst, dann mit einer Erhöhung',
      t: (m, c) => `${m} von ${c} guten Starthänden hast du nur mitgespielt, statt zu erhöhen.`,
      tip: 'Wenn du eine Hand spielst, dann erhöhe auf etwa das Dreifache des Big Blinds. So gewinnst du oft sofort.'
    },
    {
      id: 'tight',
      lesson: 5,
      w: 0.8,
      when: s => !post(s) && s.open && s.toCall && s.want !== 'fold' && !s.short,
      bad: s => s.type === 'fold' && s.v === 'bad',
      h: 'Du wirfst gute Starthände weg',
      good: 'Du spielst deine guten Starthände',
      t: (m, c) => `${m} von ${c} spielbaren Starthänden hast du weggeworfen.`,
      tip: 'Je später du dran bist, desto mehr Hände kannst du spielen. Am Button darfst du mutiger sein.'
    },
    {
      id: 'three',
      lesson: 12,
      w: 0.8,
      when: s => !post(s) && !s.open && s.want === 'raise' && !s.short,
      bad: s => s.type !== 'raise',
      h: 'Du machst zu selten eine 3-Bet',
      good: 'Du erhöhst starke Hände noch einmal',
      t: (m, c) => `${m} von ${c} Spitzenhänden hast du nach einer Erhöhung nicht noch einmal erhöht.`,
      tip: 'Mit Assen, Königen, Damen und Ass-König willst du vor dem Flop einen großen Pot.'
    },
    {
      id: 'scared',
      lesson: 2,
      w: 1.2,
      when: s => post(s) && s.toCall && s.want !== 'fold',
      bad: s => s.type === 'fold' && off(s),
      h: 'Du steigst zu früh aus',
      good: 'Du lässt dich nicht leicht vertreiben',
      t: (m, c) => `${m} von ${c} Mal bist du nach dem Flop ausgestiegen, obwohl sich Mitgehen gelohnt hätte.`,
      tip: 'Rechne erst den Preis aus. Kleine Einsätze darfst du öfter bezahlen, als man denkt.'
    },
    {
      id: 'spew',
      lesson: 6,
      w: 1.3,
      when: s => post(s) && s.type === 'raise',
      bad: s => s.want !== 'raise' && off(s),
      h: 'Du setzt, wenn es sich nicht lohnt',
      good: 'Deine Einsätze nach dem Flop haben einen Grund',
      t: (m, c) => `${m} von ${c} deiner Einsätze nach dem Flop hatten zu wenig Aussicht.`,
      tip: 'Vor jedem Einsatz eine Frage: Soll jemand Schlechteres bezahlen oder jemand Besseres aussteigen?'
    },
    {
      id: 'size',
      lesson: 7,
      w: 1,
      when: s => post(s) && s.type === 'raise' && s.want === 'raise',
      bad: s => off(s) && s.size > 1,
      h: 'Du setzt oft zu groß',
      good: 'Deine Einsätze haben eine gute Größe',
      t: (m, c) => `${m} von ${c} deiner guten Einsätze waren zu groß.`,
      tip: 'Die Hälfte bis drei Viertel vom Pot reicht fast immer. Sonst bleiben nur bessere Hände dabei.'
    },
    {
      id: 'short',
      lesson: 15,
      w: 1.5,
      when: s => !!s.short,
      bad: s => s.v === 'bad',
      h: 'Mit wenig Chips triffst du oft die falsche Wahl',
      good: 'Mit wenig Chips spielst du richtig',
      t: (m, c) => `${m} von ${c} Mal war es mit höchstens 12 Big Blinds die falsche Entscheidung.`,
      tip: 'Mit so wenig Chips gibt es vor dem Flop nur zwei Möglichkeiten: All-in oder aussteigen.'
    },
    {
      id: 'tilt',
      lesson: 16,
      w: 1.6,
      when: s => !!s.after,
      bad: s => s.v === 'bad',
      h: 'Nach großen Verlusten machst du mehr Fehler',
      good: 'Auch nach Verlusten bleibst du ruhig',
      t: (m, c) => `Kurz nach einem großen verlorenen Pot waren ${m} von ${c} Entscheidungen klar falsch.`,
      tip: 'Setz nach einem großen Verlust eine Hand aus oder mach eine kurze Pause.'
    }
  ];
  const leak = Object.fromEntries(LEAKS.map(l => [l.id, l])),
    KEEP = 12,
    MIN = 30;
  // Montag der Woche als Schlüssel, so sortieren sich die Wochen von selbst
  const monday = day => {
    const d = new Date(day + 'T12:00:00Z');
    d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    return d.toISOString().slice(0, 10);
  };
  const days = (a, b) => Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5);
  function fresh(old, rivals) {
    const M = old && old.v === 1 && old.w && old.b ? old : { v: 1, w: {}, b: {} };
    for (const id in rivals || {}) {
      const r = rivals[id],
        b = bot(M, id);
      if (!b.you && !b.bot) Object.assign(b, { you: r.you || 0, bot: r.bot || 0, last: r.last });
    }
    return M;
  }
  function week(M, day) {
    const k = monday(day);
    if (!M.w[k]) {
      M.w[k] = { n: 0, g: 0, L: {} };
      Object.keys(M.w)
        .sort()
        .slice(0, -KEEP)
        .forEach(x => delete M.w[x]);
    }
    return M.w[k];
  }
  // Eine bewertete Entscheidung merken
  function learn(M, s, day) {
    const w = week(M, day);
    w.n++;
    if (s.v === 'good') w.g++;
    for (const l of LEAKS)
      if (l.when(s)) {
        const e = w.L[l.id] || (w.L[l.id] = [0, 0, 0]);
        e[0]++;
        if (l.bad(s)) {
          e[1]++;
          e[2] = Math.round(((e[2] || 0) + (s.loss || 0)) * 10) / 10;
        }
      }
  }
  const sum = (M, keys) => {
    const o = { n: 0, g: 0, L: {} };
    keys.forEach(k => {
      const w = M.w[k];
      if (!w) return;
      o.n += w.n;
      o.g += w.g;
      for (const id in w.L) {
        const e = o.L[id] || (o.L[id] = [0, 0, 0]);
        e[0] += w.L[id][0];
        e[1] += w.L[id][1];
        e[2] += w.L[id][2] || 0;
      }
    });
    return o;
  };
  function report(M, day) {
    const now = monday(day),
      all = Object.keys(M.w).sort(),
      from = k => days(k, now) / 7,
      recent = all.filter(k => from(k) < 4),
      R = sum(M, recent),
      fresh2 = sum(
        M,
        all.filter(k => from(k) < 2)
      ),
      before = sum(
        M,
        all.filter(k => from(k) >= 2)
      );
    const base = R.n ? 1 - R.g / R.n : 0,
      rate = e => (e && e[0] ? e[1] / e[0] : 0);
    const chance = (a, b) => {
      const p = Math.min(0.95, Math.max(0.05, (a[1] + b[1]) / (a[0] + b[0])));
      return 1.7 * Math.sqrt(p * (1 - p) * (1 / a[0] + 1 / b[0]));
    }; // so viel Unterschied macht schon der Zufall
    const rows = LEAKS.map(l => {
      const e = R.L[l.id] || [0, 0],
        a = fresh2.L[l.id],
        b = before.L[l.id],
        d = a && b && a[0] >= 6 && b[0] >= 6 ? rate(a) - rate(b) : null;
      return {
        id: l.id,
        l,
        c: e[0],
        m: e[1],
        loss: e[2] || 0,
        rate: rate(e),
        trend: d === null ? '' : Math.abs(d) < Math.max(0.08, chance(a, b)) ? 'gleich' : d < 0 ? 'besser' : 'schlechter',
        cost: (l.w * e[1]) / Math.max(1, R.n)
      };
    });
    const isBad = r => r.c >= 8 && r.m >= 3 && r.rate >= (r.id === 'tilt' ? Math.max(0.12, base * 1.2) : 0.2);
    return {
      n: R.n,
      need: Math.max(0, MIN - R.n),
      acc: R.n ? R.g / R.n : 0,
      weak: rows.filter(isBad).sort((a, b) => b.cost - a.cost),
      strong: rows.filter(r => r.c >= 8 && r.rate <= 0.12).sort((a, b) => a.rate - b.rate || b.c - a.c),
      rows,
      weeks: Array.from({ length: 8 }, (_, i) => {
        const d = new Date(now + 'T12:00:00Z');
        d.setUTCDate(d.getUTCDate() - 7 * (7 - i));
        const k = d.toISOString().slice(0, 10),
          w = M.w[k];
        return { k, n: w ? w.n : 0, acc: w && w.n ? w.g / w.n : 0 };
      })
    };
  }

  /* ---------- Was die Bots wissen ----------
     h Hände zusammen, f Gefühl -12..12, t letzter Tag, you/bot große Pots, last wer zuletzt gewann, big größter Pot, k = [Hände, gespielt, vor Einsatz gestanden, ausgestiegen, Züge, erhöht] */
  function bot(M, id) {
    const b = M.b[id] || (M.b[id] = {});
    if (b.f === undefined) Object.assign(b, { h: b.h || 0, f: 0, k: b.k || [0, 0, 0, 0, 0, 0] });
    return b;
  }
  const add = (b, x) => {
    b.f = Math.round(Math.max(-12, Math.min(12, b.f + x)) * 100) / 100;
  };
  function seen(M, ids, a) {
    // dein Zug vor ihren Augen: {toCall, type}
    ids.forEach(id => {
      const k = bot(M, id).k;
      if (a.toCall) {
        k[2]++;
        if (a.type === 'fold') k[3]++;
      }
      if (a.type !== 'fold') {
        k[4]++;
        if (a.type === 'raise') k[5]++;
      }
    });
  }
  const TEMPER = { warm: 0.4, cocky: 1.1, cool: 0.7, clever: 0.7, royal: 0.9 };
  /* Nach jeder Hand: {day, played, pot, bb, winner: 'du' | id | '', losers: [ids mit viel im Pot], me: ich hatte viel im Pot, hand}. Gibt neue Beziehungsstufen zurück */
  function hand(M, ids, r, info, arch) {
    const old = {},
      big = r.pot >= r.bb * 12;
    ids.forEach(id => {
      const b = bot(M, id),
        k = b.k;
      old[id] = stage(b);
      b.h++;
      b.t = r.day;
      k[0]++;
      if (r.played) k[1]++;
      add(b, 0.03);
      if (k[0] >= 160) b.k = k.map(x => Math.round(x / 2)); // Älteres verblasst, damit du dich ändern kannst
      if (!big) return;
      const mine = r.winner === 'du' && r.losers.includes(id),
        his = r.winner === id && r.me,
        t = TEMPER[arch(id)] || 0.7;
      if (mine) {
        b.you = (b.you || 0) + 1;
        b.last = 'l';
        add(b, -0.75 * t);
      }
      if (his) {
        b.bot = (b.bot || 0) + 1;
        b.last = 'w';
        add(b, 0.3);
      }
      if ((mine || his) && (!b.big || r.pot > b.big[1])) b.big = [mine ? 'du' : 'er', r.pot, r.hand || '', r.day];
      if (r.winner === 'du' && info[id]) {
        if (r.losers.includes(info[id].rival)) add(b, 0.5);
        if (r.losers.includes(info[id].friend)) add(b, -0.3);
      }
    });
    return ids
      .filter(id => {
        const n = stage(bot(M, id));
        return n !== old[id] && n && Math.abs(n) >= Math.abs(old[id]);
      })
      .map(id => ({ id, stage: stage(bot(M, id)) }));
  }
  function mood(M, ids, kind, day) {
    ids.forEach(id => {
      const b = bot(M, id);
      if (!b.e || b.e[0] !== day) b.e = [day, 0];
      if (b.e[1]++ < 5) add(b, kind === 'nice' ? 0.3 : kind === 'mean' ? -0.45 : 0);
    });
  }
  const stage = b => (!b ? 0 : b.f >= 7 ? 2 : b.f >= 3 ? 1 : b.f <= -7 ? -2 : b.f <= -3 ? -1 : 0);
  const STAGE = { 2: 'Freund', 1: 'Kumpel', 0: 'Bekanntschaft', '-1': 'Rivale', '-2': 'Erzrivale' };
  const SMART = { 1: 0, 2: 0.3, 3: 0.55, 4: 0.85, 5: 1 };
  function know(M, id, level) {
    // was er gelernt hat; w = wie sehr er danach spielt (0..1)
    const b = M.b[id],
      k = b && b.k;
    if (!k) return null;
    const sure = Math.min(1, k[2] / 40);
    return {
      n: k[0],
      sure,
      w: Math.round(sure * (SMART[level] || 0) * 100) / 100,
      fold: k[2] ? k[3] / k[2] : 0.45,
      raise: k[4] ? k[5] / k[4] : 0.25,
      vpip: k[0] ? k[1] / k[0] : 0.3,
      feel: stage(b)
    };
  }
  // Der Schatten hat allen über die Schulter geschaut: was alle Bots zusammen über dich wissen
  function alles(M) {
    const k = Object.values(M.b).reduce((a, b) => (b && b.k ? a.map((x, i) => x + (b.k[i] || 0)) : a), [0, 0, 0, 0, 0, 0]);
    return k[0] ? know({ b: { x: { k, f: 0 } } }, 'x', 5) : null;
  }
  // Woran sie sich halten: die auffälligste Eigenschaft
  const trait = k =>
    !k || k.sure < 0.35 ? '' : k.fold > 0.62 ? 'fold' : k.fold < 0.36 ? 'call' : k.raise > 0.42 ? 'raise' : k.raise < 0.13 ? 'quiet' : 'even';
  const SEES = {
    fold: ['Du steigst oft aus, wenn jemand setzt.', 'Blufft öfter gegen dich.'],
    call: ['Du gehst fast immer mit.', 'Blufft kaum noch gegen dich, setzt gute Hände dafür größer.'],
    raise: ['Du setzt und erhöhst sehr viel.', 'Glaubt dir weniger und geht öfter mit.'],
    quiet: ['Du erhöhst fast nie. Wenn doch, hast du etwas.', 'Steigt aus, sobald du erhöhst.'],
    even: ['Du bist schwer zu lesen.', 'Findet keine Schwäche bei dir.']
  };
  const forTable = (M, list) => Object.fromEntries(list.map(b => [b.id, know(M, b.id, b.level)]).filter(x => x[1] && (x[1].w || x[1].feel)));

  /* Sprüche aus dem Gedächtnis: {n} du, {x} Bot, {p} Pot, {h} Hand, {d} Tage */
  const LINES = {
    warm: {
      pal: '{n}! Ich hab dir einen Platz freigehalten!/Da ist ja mein Lieblingsmensch!',
      foe: 'Oh nein, {n}. Bitte heute etwas netter!/{n}, ich hab das letzte Mal nicht vergessen.',
      back: '{n}! {d} Tage warst du weg! Alles gut bei dir?',
      won: 'Weißt du noch, {n}? {p} Chips hast du mir mal abgenommen. Das tat weh!',
      lost: '{n}, den Pot mit {p} Chips von damals hab ich eingerahmt!',
      fold: 'Du gibst aber schnell auf, {n}. Da trau ich mich ja fast zu bluffen!',
      call: 'Du gehst ja sowieso mit, {n}. Dann bluff ich lieber nicht.',
      raise: 'Du setzt so oft, {n}. Das glaub ich dir nicht mehr!',
      quiet: 'Wenn du mal erhöhst, {n}, renne ich weg!',
      tip: 'Psst, {n}: {x}'
    },
    cocky: {
      pal: '{n}, mein Partner! Heute gehört uns der Laden!/Endlich {n}! Ohne dich war es öde!',
      foe: '{n}! Mit dir hab ich noch eine Rechnung offen!/Du traust dich echt nochmal her, {n}?',
      back: '{d} Tage gekniffen, {n}? Hattest wohl Angst!',
      won: '{p} Chips, {n}! Die hol ich mir heute zurück!',
      lost: 'Na {n}, träumst du noch von den {p} Chips, die ich dir abgeknöpft hab?',
      fold: 'Einmal pusten und {n} fällt um. Hab ich mir gemerkt!',
      call: '{n} zahlt immer! Dann gibt es heute nur noch echte Ware.',
      raise: 'Dein Dauerfeuer kenn ich jetzt, {n}. Ich geh mit!',
      quiet: 'Wenn {n} erhöht, brennt die Hütte. Kenn ich schon!',
      tip: 'Hey {n}, Tipp vom Meister: {x}'
    },
    cool: {
      pal: '{n}. Gut, dass du da bist.',
      foe: '{n}. Heute wird abgerechnet.',
      back: '{d} Tage, {n}. Lange.',
      won: '{p} Chips, {n}. Ich hab nichts vergessen.',
      lost: '{p} Chips. Schöne Erinnerung, {n}.',
      fold: 'Du weichst aus, {n}. Immer.',
      call: 'Du gehst mit, {n}. Immer. Notiert.',
      raise: 'Viel Druck, {n}. Wenig dahinter.',
      quiet: 'Du erhöhst nie ohne Grund, {n}.',
      tip: '{n}. Unter uns: {x}'
    },
    clever: {
      pal: '{n}! Mit dir macht das Denken Spaß./Ah, {n}. Der Abend ist gerettet.',
      foe: '{n}. Ich habe mich auf dich vorbereitet./{n}, ich kenne deine Fehler inzwischen besser als du.',
      back: '{d} Tage Pause, {n}. Mal sehen, ob du eingerostet bist.',
      won: 'Der Pot über {p} Chips, {n}: Ich habe ihn mehrmals nachgerechnet.',
      lost: '{p} Chips, {n}. Deine teuerste Lektion bei mir.',
      fold: 'Du steigst zu oft aus, {n}. Das nutze ich ab jetzt.',
      call: 'Bluffen lohnt sich bei dir nicht, {n}. Ich stelle um.',
      raise: 'Du erhöhst öfter, als gute Hände kommen, {n}. Ich gehe öfter mit.',
      quiet: 'Deine Erhöhungen sind ehrlich, {n}. Zu ehrlich.',
      tip: 'Eine Beobachtung für dich, {n}: {x}'
    },
    royal: {
      pal: '{n}. Setz dich zu mir, du bist hier gern gesehen.',
      foe: '{n}. Man erzählt sich, du willst meinen Platz.',
      back: '{d} Tage, {n}. Man lässt mich nicht warten.',
      won: '{p} Chips, {n}. Ich betrachte sie als geliehen.',
      lost: 'Deine {p} Chips haben sich gut bei mir eingelebt, {n}.',
      fold: 'Du gibst nach, {n}, sobald ich die Stimme hebe.',
      call: 'Du folgst jedem Einsatz, {n}. Dann soll er sich lohnen.',
      raise: 'So viel Lärm, {n}. Ich höre nicht mehr hin.',
      quiet: 'Du erhöhst selten, {n}. Dann trete ich zurück.',
      tip: 'Ein Wort im Vertrauen, {n}: {x}'
    }
  };
  const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => (o[k] === undefined ? '' : o[k])),
    line = (arch, kind, o) => {
      const l = ((LINES[arch] || LINES.warm)[kind] || '').split('/');
      return fill(l[Math.floor(Math.random() * l.length)], o);
    };
  // Begrüßung mit Erinnerung; null, wenn es nichts zu erinnern gibt
  function hello(M, id, day, seenLast) {
    const b = M.b[id];
    if (!b || !b.h) return null;
    const d = seenLast ? days(seenLast, day) : 0,
      s = stage(b),
      out = [];
    if (d >= 5) out.push(['back', { d }]);
    if (s > 0) out.push(['pal', {}]);
    if (s < 0) out.push(['foe', {}]);
    if (b.big) out.push([b.big[0] === 'du' ? 'won' : 'lost', { p: b.big[1].toLocaleString('de-DE') }]);
    return out.length ? out[d >= 5 ? 0 : Math.floor(Math.random() * out.length)] : null;
  }
  // Ein Freund verrät dir etwas Wahres über einen anderen am Tisch
  const secret = b =>
    b.sticky > 0.62
      ? `${b.name} geht fast immer mit. Da lohnt kein Bluff.`
      : b.bluff > 0.28
        ? `${b.name} blufft gern und viel.`
        : b.vpip < 0.2
          ? `Wenn ${b.name} mitspielt, ist da auch was.`
          : b.sticky < 0.32
            ? `${b.name} steigt schnell aus, wenn man drückt.`
            : '';
  const api = {
    week,
    rec,
    record,
    cups,
    progress,
    heat,
    heatName,
    own,
    ownHand,
    card,
    read,
    mates,
    FOE,
    LEAKS,
    leak,
    fresh,
    learn,
    report,
    bot,
    seen,
    hand,
    mood,
    stage,
    STAGE,
    know,
    alles,
    trait,
    SEES,
    forTable,
    line,
    hello,
    secret,
    monday,
    days,
    MIN
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Memory = api;
})(typeof window === 'undefined' ? globalThis : window);
