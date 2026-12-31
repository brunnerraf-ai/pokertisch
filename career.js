/* Karriere: Erfahrung, Level, Bot-Album, Bosse, Tagesaufgaben, Truhen. Kennt keine Anzeige. Nie Echtgeld.
   Stand: {v, xp, stickers: {botId: Anzahl}, boss: {Stufe: 1}, day, tasks: [{id, n, done}], bonus, chests, back, felt, learned: {}} */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    M = node ? require('./money.js') : root.Money,
    B = node ? require('./bots.js') : root.Bots,
    P = node ? require('./engine.js') : root.Poker;
  const MAX = 50;
  const TITLES = [
    [1, 'Anfänger'],
    [3, 'Kartenfreund'],
    [5, 'Stammgast'],
    [8, 'Tischkenner'],
    [12, 'Rechner'],
    [16, 'Stratege'],
    [20, 'Taktiker'],
    [25, 'Kartenhai'],
    [30, 'Profi'],
    [35, 'Champion'],
    [42, 'Großmeister'],
    [50, 'Legende']
  ];
  const BACKS = [
    ['red', 1, 'Klassisch Rot'],
    ['blue', 2, 'Nachtblau'],
    ['green', 6, 'Smaragd'],
    ['noir', 12, 'Schwarz-Gold'],
    ['galaxy', 20, 'Galaxie'],
    ['diamond', 35, 'Diamant']
  ].map(([id, level, name]) => ({ id, level, name }));
  const FELTS = [
    ['green', 1, 'Passend zum Raum'],
    ['blue', 4, 'Ozean'],
    ['wine', 9, 'Bordeaux'],
    ['violet', 15, 'Violett'],
    ['black', 24, 'Mitternacht'],
    ['gold', 40, 'Goldsaal']
  ].map(([id, level, name]) => ({ id, level, name }));
  const BOSS = [
    ['kalle', 'boss_chain', 3],
    ['sina', 'boss_mask', 8],
    ['aurelio', 'boss_hat', 13],
    ['blanche', 'boss_suit', 18],
    ['magnus', 'boss_aura', 24]
  ].map(([id, item, need], stake) => ({ id, item, need, stake }));
  // ev: Ereignis, das zählt (siehe hand() und track()). Erste Zahl: 1 leicht, 2 mittel, 3 schwer
  const TASKS = [
    [1, 'play', 15, 'Spiele 15 Hände'],
    [1, 'win', 4, 'Gewinne 4 Hände'],
    [1, 'flop', 6, 'Sieh dir 6 Flops an'],
    [1, 'pre', 10, 'Triff 10 richtige Entscheidungen vor dem Flop'],
    [1, 'foldgood', 6, 'Steige 6-mal richtig aus'],
    [1, 'quiz', 5, 'Löse 5 Aufgaben unter Lernen'],
    [1, 'box', 2, 'Öffne 2 Boxen'],
    [1, 'hdt', 1, 'Spiele die Hand des Tages'],
    [2, 'good', 20, 'Triff 20 richtige Entscheidungen'],
    [2, 'show', 2, 'Gewinne 2 Hände im Showdown'],
    [2, 'steal', 2, 'Gewinne 2 Hände, ohne deine Karten zu zeigen'],
    [2, 'value', 3, 'Mache 3 richtige Einsätze nach dem Flop'],
    [2, 'callgood', 3, 'Gehe 3-mal richtig mit'],
    [2, 'train', 10, 'Triff 10 richtige Entscheidungen im Übungsmodus'],
    [2, 'clean', 5, 'Spiele 5 Hände ohne falsche Entscheidung'],
    [2, 'river', 3, 'Spiele 3 Hände bis zum River'],
    [2, 'dealer', 1, 'Gewinne eine Hand als Dealer'],
    [3, 'strong', 1, 'Gewinne mit einem Drilling oder besser'],
    [3, 'bust', 1, 'Nimm einem Gegner alle Chips ab'],
    [3, 'foldpair', 1, 'Folde ein Paar, wenn es richtig ist'],
    [3, 'big', 1, 'Gewinne einen Pot ab 40 Big Blinds'],
    [3, 'allin', 1, 'Gewinne ein All-in'],
    [3, 'story', 1, 'Schaffe ein Story-Level']
  ].map(([hard, ev, goal, text]) => ({ id: ev, ev, goal, text, hard }));
  const MIX = [1, 2, 1, 2, 3]; // fünf Aufgaben je Tag: zwei leichte, zwei mittlere, eine schwere
  // Wochenziele: das erste steht immer fest, zwei weitere wechseln. Neu jeden Montag.
  const WEEKS = [
    ['days', 4, 'Spiele an 4 verschiedenen Tagen'],
    ['play', 120, 'Spiele 120 Hände'],
    ['task', 12, 'Schaffe 12 Tagesaufgaben'],
    ['good', 150, 'Triff 150 richtige Entscheidungen'],
    ['win', 30, 'Gewinne 30 Hände'],
    ['hdt', 4, 'Spiele 4-mal die Hand des Tages'],
    ['show', 12, 'Gewinne 12 Hände im Showdown'],
    ['train', 50, 'Triff 50 richtige Entscheidungen im Übungsmodus']
  ].map(([ev, goal, text]) => ({ id: ev, ev, goal, text }));
  const weekById = Object.fromEntries(WEEKS.map(t => [t.id, t]));
  // Tages-Serie: Belohnung je Tag [Chips, Tagesboxen, Level-Truhen], nach sieben Tagen von vorn
  const RUN = [
    [6000, 0, 0],
    [7000, 1, 0],
    [8000, 0, 0],
    [10000, 1, 0],
    [12000, 0, 0],
    [15000, 2, 0],
    [25000, 0, 1]
  ];
  const taskById = Object.fromEntries(TASKS.map(t => [t.id, t]));
  // Grundbeträge für Level 1. Ausgezahlt wird über pay(), also mit dem Level gestaffelt.
  const REWARD = {
    task: [0, 7000, 10000, 16000],
    taskXp: [0, 30, 40, 70],
    all: 15000,
    five: 20000,
    week: 30000,
    weekXp: 100,
    hdt: 12000,
    hdtXp: 40,
    level: 2500,
    sticker: 5000
  };
  // Chancen je Preisklasse in Prozent. Nichts doppelt: Ist eine Klasse leer, gibt es Chips.
  /* Gratis-Boxen: meistens Chips, Kleidung sehr selten. [Name, Chance in %, von, bis]; die Beträge wachsen mit dem Level.
     Wer kauft, bekommt immer mindestens 80 % des Preises zurück (auch zur Kleidung gibt es diese Chips), im Schnitt deutlich mehr als bezahlt.
     Kein Beinahe-Gewinn. Nach 100 Boxen ohne Kleidung ist sicher ein Teil dabei (fällt genau dann ein Jackpot, kommt es in der nächsten). */
  const BOXES = {
    daily: {
      name: 'Tagesbox',
      rows: [
        ['Kleine Chips', 55.8, 4000, 5000],
        ['Gute Chips', 31, 5500, 8000],
        ['Viele Chips', 11, 10000, 18700],
        ['Jackpot', 1, 100000, 100000],
        ['Trash-Kleidung', 1],
        ['Seltene Kleidung', 0.2]
      ]
    },
    level: {
      name: 'Level-Truhe',
      rows: [
        ['Kleine Chips', 51.5, 6400, 7600],
        ['Gute Chips', 33, 7800, 11000],
        ['Viele Chips', 11, 13000, 26000],
        ['Jackpot', 2, 80000, 80000],
        ['Trash-Kleidung', 2],
        ['Seltene Kleidung', 0.5]
      ]
    }
  };
  const PER_DAY = 3,
    STASH = 30,
    SURE = 100;
  /* Pechschutz: So viele Boxen in Folge ohne gutes Teil, dann steigt die Chance in Stufen. Ein gutes Teil setzt den Zähler auf null.
     Gut heißt: Jackpot oder seltene Kleidung (Gratis-Boxen), Luxus (Holztruhe), Legendär (Goldtruhe). Trash-Kleidung zählt nicht.
     [ab so vielen, Prozentpunkte mehr Jackpot, mehr seltene Kleidung, mehr für die gute Klasse der Truhen]; ab LUCK_SURE ist es sicher. */
  const LUCK = [
      [50, 1.5, 1.5],
      [60, 2, 3],
      [70, 3, 5],
      [80, 4, 8],
      [90, 6, 14]
    ],
    LUCK_CHEST = { 50: 5, 60: 10, 70: 15, 80: 25, 90: 40 },
    LUCK_SURE = 100,
    GOOD = { wood: 2, gold: 3 };
  const luck = n => LUCK.reduce((a, s) => (n >= s[0] ? s : a), null);
  // Chancen einer Box nach n Boxen ohne gutes Teil; was oben dazukommt, geht bei der häufigsten Klasse weg
  function oddsNow(kind, n) {
    const K = CHESTS[kind],
      o = K ? K.odds.slice() : BOXES[kind].rows.map(r => r[1]),
      s = luck(n),
      most = o.indexOf(Math.max(...o));
    if (!s) return o;
    if (K) {
      o[GOOD[kind]] += LUCK_CHEST[s[0]];
      o[most] -= LUCK_CHEST[s[0]];
    } else {
      o[3] += s[1];
      o[5] += s[2];
      o[most] -= s[1] + s[2];
    }
    return o;
  }
  // Nachkaufen mit Spielchips: lohnt sich im Schnitt, darum je Tag begrenzt. Der Preis wächst mit dem Level wie der Inhalt.
  const SHOP = { daily: { price: 5000, max: 5 }, level: { price: 8000, max: 2 } }; // Level-Truhe: Inhalt und Preis mal Level (Level 2: 16.000, Level 10: 80.000)
  const CHESTS = {
    wood: { name: 'Holztruhe', price: 50000, odds: [62, 33, 5, 0] },
    gold: { name: 'Goldtruhe', price: 2000000, odds: [0, 58, 38, 4] }
  };
  /* Kartenrücken und Siegeffekte als seltener Fund: So viel Prozent der Teile aus Holz- und Goldtruhe sind so etwas statt Kleidung, in derselben Preisklasse.
     In der Level-Truhe steckt es im seltenen Teil, dort nur aus den Klassen Günstig und Mittel. Die Tagesbox hat keine. */
  const DECO_ODDS = 5,
    DECO_LEVEL = 50,
    deco = i => M.DECO.includes(i.slot);
  const INSTEAD = [3000, 25000, 200000, 2000000];

  const fresh = () => ({
    v: 1,
    xp: 0,
    stickers: {},
    boss: {},
    day: '',
    tasks: [],
    bonus: false,
    five: false,
    swap: '',
    week: '',
    goals: [],
    run: { n: 0, best: 0, last: '', free: '' },
    hdt: null,
    chests: 0,
    boxes: 0,
    boxDay: '',
    bought: {},
    dry: 0,
    cold: { box: 0, wood: 0, gold: 0 },
    back: 'red',
    felt: 'green',
    deck: 'classic',
    desk: 'room',
    learned: {}
  });
  function load(d) {
    const c = fresh();
    if (!d || d.v !== 1) return c;
    Object.assign(c, d);
    c.xp = Math.max(0, Math.floor(+d.xp || 0));
    c.top = Number.isFinite(+d.top) && d.top > 0 ? Math.floor(+d.top) : oldLevel(c.xp);
    /* schon erreichte Level geben keine Truhe ein zweites Mal */ for (const k of ['chests', 'boxes', 'dry'])
      c[k] = Math.max(0, Math.floor(+d[k] || 0));
    c.bought = Object.assign({}, d.bought);
    c.cold = d.cold ? { box: 0, wood: 0, gold: 0 } : { box: Math.min(c.dry, LUCK_SURE - 1), wood: 0, gold: 0 };
    if (d.cold) for (const k in c.cold) c.cold[k] = Math.max(0, Math.floor(+d.cold[k] || 0));
    c.tasks = (d.tasks || []).filter(t => taskById[t.id]);
    c.goals = (d.goals || []).filter(t => weekById[t.id]);
    c.run = Object.assign(fresh().run, d.run);
    return c;
  }
  const step = l => 80 + 25 * (l - 1) + 4 * Math.max(0, l - 5) ** 2; // Erfahrung von Level l zu l + 1, ab Level 6 wächst der Abstand immer schneller
  const oldStep = l => 80 + 25 * (l - 1),
    oldLevel = xp => {
      let l = 1;
      while (l < MAX && xp >= oldStep(l)) {
        xp -= oldStep(l);
        l++;
      }
      return l;
    };
  function level(xp) {
    let l = 1;
    while (l < MAX && xp >= step(l)) {
      xp -= step(l);
      l++;
    }
    return { level: l, have: l === MAX ? 0 : xp, need: l === MAX ? 0 : step(l) };
  }
  const title = l => TITLES.filter(t => l >= t[0]).pop()[1];
  // Staffelung: Jedes Level macht alle Belohnungen, Boxen und Boxpreise 15 % vom Grundwert größer (Level 10: 2,35-fach, Level 50: 8,35-fach)
  const bonusFactor = xp => 1 + (level(xp).level - 1) * 0.15,
    pay = (c, n) => Math.round((n * bonusFactor(c.xp)) / 100) * 100,
    /* Tägliches (Serie, Aufgaben, Hand des Tages, Woche) wächst viel schneller: Level 1: 1,5-fach, jedes Level +0,5 */ dayFactor = xp =>
      1 + level(xp).level * 0.5,
    DAY_PLUS = 1.08,
    dayPay = (c, n) => Math.round((n * DAY_PLUS * dayFactor(c.xp)) / 100) * 100,
    /* Wochen-Rangliste, Platz 0 bis 2: der größte Preis der Woche, darum wächst er mit dem Quadrat des Levels. Level 1: 60.000, Level 14: 1,23 Mio., Level 50: 15 Mio.
       Das ist so viel, wie alle Tagesaufgaben an einem Tag (Level 10) bis fünf Tagen (Level 50) bringen. Dazu 3, 2 oder 1 Level-Truhe */ weekPay = (
      c,
      i
    ) => {
      const n = (54000 + 6000 * level(c.xp).level ** 2) / 2 ** i,
        auf = n < 1e5 ? 1000 : 10000;
      return { chips: Math.round(n / auf) * auf, chests: 3 - i };
    },
    times = (c, kind) => (kind === 'level' ? level(c.xp).level : bonusFactor(c.xp)),
    payBox = (c, kind, n) => Math.round((n * times(c, kind)) / 100) * 100,
    de = n => n.toLocaleString('de-DE');
  // Erfahrung gutschreiben. Besseres Outfit bringt bis zu 20 % mehr.
  function gain(c, w, n) {
    const a = level(c.xp).level,
      add = Math.round(n * (1 + M.style(w).step * 0.05));
    c.xp += add;
    const b = level(c.xp).level,
      news = [];
    c.top = Math.max(c.top || 0, a);
    for (let l = c.top + 1; l <= b; l++) {
      c.chests++;
      const n = REWARD.level * l;
      w.chips += n;
      news.push(`Level ${l}${title(l) !== title(l - 1) ? ': ' + title(l) : ''}! +${de(n)} Chips und eine Level-Truhe`);
      for (const x of BACKS) if (x.level === l) news.push('Neuer Kartenrücken: ' + x.name);
      for (const x of FELTS) if (x.level === l) news.push('Neue Tischfarbe: ' + x.name);
    }
    c.top = Math.max(c.top, b);
    return { add, news };
  }
  // Aufgaben und Wochenziele kommen aus dem Datum. Was offen blieb, verfällt ohne Nachteil.
  function pick(text) {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
    return n => {
      h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
      h = (h ^ (h >>> 13)) >>> 0;
      return h % n;
    };
  }
  const num = day => {
      const t = Date.parse(day + 'T12:00:00Z');
      return Number.isFinite(t) ? Math.floor(t / 864e5) : null;
    },
    monday = day => {
      const n = num(day);
      return n === null ? day : new Date((n - ((n + 3) % 7)) * 864e5).toISOString().slice(0, 10);
    };
  const task = t => ({ id: t.id, n: 0, done: false });
  function today(c, day) {
    const w = monday(day);
    if (c.week !== w) {
      c.week = w;
      const r = pick('w' + w),
        pool = WEEKS.slice(1),
        out = [WEEKS[0]];
      while (out.length < 3) out.push(pool.splice(r(pool.length), 1)[0]);
      c.goals = out.map(task);
    }
    const same = c.day === day,
      have = same ? c.tasks.filter(t => taskById[t.id]) : [];
    if (same && have.length === MIX.length && have.length === c.tasks.length) return;
    if (!same) {
      c.bonus = false;
      c.five = false;
      c.swap = '';
    }
    c.day = day;
    const r = pick(day),
      out = have; // am Tag der Umstellung bleiben die alten Aufgaben, neue kommen dazu
    while (out.length < MIX.length) {
      const pool = TASKS.filter(t => t.hard === MIX[out.length] && !out.some(o => o.id === t.id));
      out.push(task(pool[r(pool.length)]));
    }
    c.tasks = out;
  }
  function swap(c, i, day) {
    // einmal am Tag eine offene Aufgabe gegen eine gleich schwere tauschen
    today(c, day);
    const t = c.tasks[i];
    if (!t || t.done || c.swap === day) return false;
    c.swap = day;
    const pool = TASKS.filter(x => x.hard === taskById[t.id].hard && !c.tasks.some(o => o.id === x.id));
    c.tasks[i] = task(pool[pick(day + t.id)(pool.length)]);
    return true;
  }
  // Stand der Serie: today = heute schon gespielt, n = Tage (offen: so viele wären es mit heute), lost = die alte Serie ist gerissen
  function series(c, day) {
    const R = c.run,
      a = num(R.last),
      b = num(day),
      gap = a === null || b === null ? 99 : b - a,
      week = monday(day);
    if (R.last === day || gap < 0) return { today: true, n: R.n, best: R.best, free: R.free !== week };
    const free = R.free !== week,
      joker = gap === 2 && free && R.n > 0,
      on = gap === 1 || joker;
    return { today: false, n: on ? R.n + 1 : 1, best: R.best, joker, free: free && !joker, lost: !on && R.n > 1 };
  }
  function alive(c, w, day) {
    // erste Aktion des Tages: Serie weiterzählen und Tagesbelohnung geben
    const s = series(c, day);
    if (s.today) return [];
    const [chips, boxes, chests] = RUN[(s.n - 1) % RUN.length],
      n = dayPay(c, chips);
    if (s.joker) c.run.free = monday(day);
    c.run.n = s.n;
    c.run.best = Math.max(c.run.best, s.n);
    c.run.last = day;
    w.chips += n;
    c.boxes += boxes;
    c.chests += chests;
    return [
      `Tag ${s.n} deiner Serie: +${de(n)} Chips${boxes ? (boxes > 1 ? `, ${boxes} Tagesboxen` : ' und eine Tagesbox') : chests ? ' und eine Level-Truhe' : ''}`
    ];
  }
  function weekly(c, w, ev) {
    const news = [];
    for (const t of c.goals) {
      const T = weekById[t.id],
        k = (T && ev[T.ev]) || 0;
      if (!k || t.done) continue;
      t.n = Math.min(T.goal, t.n + k);
      if (t.n >= T.goal) {
        t.done = true;
        const n = dayPay(c, REWARD.week);
        w.chips += n;
        c.chests++;
        news.push(`Wochenziel geschafft: +${de(n)} Chips und eine Level-Truhe`, ...gain(c, w, REWARD.weekXp).news);
      }
    }
    return news;
  }
  function track(c, w, day, ev) {
    // ev: {play: 1, win: 1, ...}
    today(c, day);
    const first = !ev.box || Object.keys(ev).length > 1,
      news = first ? alive(c, w, day) : [],
      got = Object.assign({}, ev, { task: 0, days: news.length ? 1 : 0 }); // nur Boxen öffnen zählt nicht als Spieltag
    for (const t of c.tasks) {
      const T = taskById[t.id],
        k = ev[T.ev] || 0;
      if (!k || t.done) continue;
      t.n = Math.min(T.goal, t.n + k);
      if (t.n >= T.goal) {
        t.done = true;
        got.task++;
        const n = dayPay(c, REWARD.task[T.hard]);
        w.chips += n;
        c.boxes++;
        news.push(`Aufgabe geschafft: +${de(n)} Chips und eine Box`);
        news.push(...gain(c, w, REWARD.taskXp[T.hard]).news);
      }
    }
    const done = c.tasks.filter(t => t.done).length;
    if (!c.bonus && done >= 3) {
      c.bonus = true;
      c.chests++;
      const n = dayPay(c, REWARD.all);
      w.chips += n;
      news.push(`3 Aufgaben geschafft: +${de(n)} Chips und eine Level-Truhe`);
    }
    if (!c.five && done >= MIX.length) {
      c.five = true;
      c.boxes += 2;
      const n = dayPay(c, REWARD.five);
      w.chips += n;
      news.push(`Alle 5 Aufgaben geschafft: +${de(n)} Chips und 2 Tagesboxen`);
    }
    return news.concat(weekly(c, w, got));
  }
  // Hand des Tages fertig: r = {bb, ok, of, tr, moves}. Belohnung nur beim ersten Mal am Tag.
  function dayHand(c, w, day, r, now) {
    // now: heutiges Datum, falls die Hand über Mitternacht lief
    if (c.hdt && c.hdt.d === day && c.hdt.done) return [];
    c.hdt = Object.assign({ d: day, done: true }, r);
    const n = dayPay(c, REWARD.hdt),
      extra = r.of > 0 && !r.bad;
    w.chips += n;
    c.boxes += extra ? 2 : 1;
    return [
      `Hand des Tages: +${de(n)} Chips und ${extra ? '2 Tagesboxen' : 'eine Tagesbox'}`,
      ...gain(c, w, REWARD.hdtXp).news,
      ...track(c, w, now || day, { hdt: 1 })
    ];
  }
  /* Nach einer Hand im echten Spiel. verdicts: Liste {v, type, street, pair} der eigenen Entscheidungen */
  function hand(c, w, day, s, verdicts) {
    const me = s.players[0],
      mine = s.result.winners.find(x => x.seat === 0),
      count = f => verdicts.filter(f).length;
    let xp = verdicts.length ? 5 : 2;
    for (const v of verdicts) xp += v.v === 'good' ? (v.type === 'fold' && v.street === 'preflop' ? 1 : 4) : v.v === 'close' ? 1 : 0;
    if (mine) xp += 4;
    const ev = {
      play: 1,
      good: count(v => v.v === 'good'),
      win: mine ? 1 : 0,
      show: mine && s.result.shown ? 1 : 0,
      steal: mine && !s.result.shown && verdicts.some(v => v.type === 'raise') ? 1 : 0,
      value: count(v => v.v === 'good' && v.type === 'raise' && v.street !== 'preflop'),
      foldpair: count(v => v.v === 'good' && v.type === 'fold' && v.pair),
      strong: mine && s.result.shown && mine.category >= 3 ? 1 : 0,
      clean: verdicts.length && !count(v => v.v === 'bad') ? 1 : 0,
      flop: (!me.folded && s.board.length >= 3) || verdicts.some(v => v.street && v.street !== 'preflop') ? 1 : 0,
      river: !me.folded && s.street === 'river' ? 1 : 0,
      pre: count(v => v.v === 'good' && v.street === 'preflop'),
      foldgood: count(v => v.v === 'good' && v.type === 'fold'),
      callgood: count(v => v.v === 'good' && v.type === 'call'),
      dealer: mine && s.button === 0 ? 1 : 0,
      big: mine && mine.amount >= s.bb * 40 ? 1 : 0,
      allin: mine && s.result.shown && s.players.some(p => !p.folded && p.allIn) && me.total >= s.bb * 5 ? 1 : 0,
      bust: 0
    };
    const news = [],
      got = [];
    if (mine && !s.duel)
      s.players.forEach((p, i) => {
        if (!i || !B.BOTS.some(b => b.id === p.id) || s.result.winners.some(x => x.seat === i)) return;
        if (p.total > 0 && p.stack === 0) ev.bust++;
        if (p.total >= s.bb * 15) {
          /* Sticker: ihm in einer Hand mindestens 15 Big Blinds abgenommen */ if (!c.stickers[p.id]) {
            got.push(p.id);
            xp += 40;
          }
          c.stickers[p.id] = (c.stickers[p.id] || 0) + 1;
        }
      });
    for (const id of got) {
      const n = pay(c, REWARD.sticker);
      w.chips += n;
      news.push(`Neuer Sticker: ${B.byId[id].name} (${Object.keys(c.stickers).length} von 30), +${de(n)} Chips`);
    }
    const g = gain(c, w, xp);
    news.push(...g.news, ...track(c, w, day, ev));
    return { xp: g.add, news };
  }
  const album = c => Object.keys(c.stickers).length;
  function beat(c, w, stake) {
    const b = BOSS[stake],
      first = !c.boss[stake];
    c.boss[stake] = (c.boss[stake] || 0) + 1;
    const prize = first ? M.STAKES[stake].buy : M.STAKES[stake].buy / 5,
      news = [`Siegprämie: +${de(prize)} Chips`];
    w.chips += prize;
    if (first) {
      if (!w.own.includes(b.item)) w.own.push(b.item);
      news.push(`Neu im Bot-Album: ${B.byId[b.id].name}`);
      news.push(...gain(c, w, 200).news);
    }
    return { first, item: b.item, news };
  }
  function learned(c, w, know) {
    let xp = 0;
    for (const id in know.done)
      if (know.done[id] && !c.learned[id]) {
        c.learned[id] = 1;
        xp += 50;
        c.boxes++;
      }
    if (know.exam && !c.learned.exam) {
      c.learned.exam = 1;
      xp += 150;
      c.chests++;
    }
    return xp ? gain(c, w, xp) : { add: 0, news: [] };
  }
  // Box für eine starke Kombi am Ende der Hand. Nur wenn die eigenen Karten mehr daraus machen als der Tisch allein.
  const COMBO = { 5: ['Flush', 'boxes', 1], 6: ['Full House', 'boxes', 1], 7: ['Vierling', 'chests', 1], 8: ['Straight Flush', 'chests', 3] };
  const royal = cards => [0, 1, 2, 3].some(u => [10, 11, 12, 13, 14].every(r => cards.some(x => (x >> 2) + 2 === r && (x & 3) === u)));
  function combo(c, s, w) {
    const me = s.players[0];
    if (me.folded || s.board.length < 3) return [];
    const out = more(s, me, w);
    return out.concat(combo0(c, s));
  }
  function more(s, me, w) {
    // Seltene Hände schalten Auras frei, die man nicht kaufen kann
    if (!w || P.category(P.evaluate([...me.hole, ...s.board])) !== 8 || (s.board.length === 5 && P.category(P.evaluate(s.board)) === 8)) return [];
    const out = [],
      give = (id, t) => {
        if (!w.own.includes(id)) {
          w.own.push(id);
          out.push(t);
        }
      };
    give('aura_storm', 'Blitz-Aura freigeschaltet!');
    if (royal([...me.hole, ...s.board])) give('aura_royal', 'Royal Flush! Royal-Aura freigeschaltet!');
    return out;
  }
  function combo0(c, s) {
    const me = s.players[0];
    const cat = P.category(P.evaluate([...me.hole, ...s.board])),
      X = COMBO[cat];
    if (!X || (s.board.length === 5 && P.category(P.evaluate(s.board)) >= cat)) return [];
    c[X[1]] += X[2];
    return [`${X[0]}! Dafür gibt es ${X[1] === 'boxes' ? 'eine Box' : X[2] > 1 ? X[2] + ' Level-Truhen' : 'eine Level-Truhe'}`];
  }
  const price = (c, kind) => payBox(c, kind, SHOP[kind].price),
    left = (c, kind) => Math.max(0, SHOP[kind].max - (c.bought[kind] || 0));
  function buyBox(c, w, kind) {
    const p = price(c, kind);
    if (!left(c, kind) || w.chips < p) return false;
    w.chips -= p;
    c.bought[kind] = (c.bought[kind] || 0) + 1;
    c[kind === 'daily' ? 'boxes' : 'chests']++;
    return true;
  }
  // Jeden Tag drei neue Boxen, solange nicht schon 30 herumstehen.
  function refill(c, day) {
    if (c.boxDay === day) return 0;
    c.boxDay = day;
    c.bought = {};
    const n = Math.max(0, Math.min(PER_DAY, STASH - c.boxes));
    c.boxes += n;
    return n;
  }
  function openBox(c, w, kind) {
    const key = kind === 'daily' ? 'boxes' : 'chests';
    if (!c[key]) return null;
    c[key]--;
    const rows = BOXES[kind].rows,
      n = c.cold.box++,
      odds = oddsNow(kind, n);
    let r = P.rnd() * 100,
      rank = 0;
    while (rank < 5 && r >= odds[rank]) r -= odds[rank++];
    if (n + 1 >= LUCK_SURE && rank !== 3) rank = 5;
    const mine = i => w.own.includes(i.id),
      rest = f => M.ITEMS.filter(i => f(i) && i.x !== 'fest' && !mine(i)),
      gem = kind === 'level' ? rest(i => deco(i) && i.tier < 2) : [],
      cloth = rest(i => i.x === 'rare'),
      rare = gem.length && (!cloth.length || P.rnd() * 100 < DECO_LEVEL) ? gem : cloth,
      sure = ++c.dry >= SURE;
    if (rank === 5 && !rare.length) rank = 3; // alle seltenen Teile da: Jackpot
    if (rank === 3 || rank === 5) c.cold.box = 0;
    if (sure && rank < 3) rank = 4;
    if (rank >= 4) {
      c.dry = 0;
      const pool = rank === 5 ? rare : [rest(i => i.x === 'junk'), rest(i => i.tier === 0 && i.price && !deco(i)), rare].find(x => x.length);
      if (pool) {
        const item = pool[Math.floor(P.rnd() * pool.length)];
        w.own.push(item.id);
        const chips = payBox(c, kind, rows[0][2]);
        w.chips += chips;
        return { rank, item: item.id, chips };
      }
      rank = 2; // wirklich alles da: viele Chips
    }
    const [, , a, b] = rows[rank],
      chips = payBox(c, kind, a + P.rnd() * (b - a));
    w.chips += chips;
    return { rank, chips };
  }
  function open(c, w, kind) {
    const K = CHESTS[kind];
    if (w.chips < K.price) return null;
    w.chips -= K.price;
    const n = c.cold[kind]++,
      odds = oddsNow(kind, n);
    let r = P.rnd() * 100,
      tier = 0;
    while (tier < 3 && r >= odds[tier]) r -= odds[tier++];
    if (n + 1 >= LUCK_SURE && tier < GOOD[kind]) tier = GOOD[kind];
    if (tier >= GOOD[kind]) c.cold[kind] = 0;
    const free = M.ITEMS.filter(i => i.tier === tier && i.price && i.x !== 'fest' && !w.own.includes(i.id)),
      gems = free.filter(deco),
      left = gems.length && P.rnd() * 100 < DECO_ODDS ? gems : free.filter(i => !deco(i));
    const floor = K.price * 0.8; // Ist das Teil weniger wert als 80 % des Preises, kommt der Rest in Chips dazu
    if (!left.length) {
      const chips = Math.max(floor, INSTEAD[tier]);
      w.chips += chips;
      return { tier, chips };
    }
    const item = left[Math.floor(P.rnd() * left.length)],
      chips = Math.max(0, floor - item.price);
    w.own.push(item.id);
    (w.kiste || (w.kiste = {}))[item.id] = floor; // beim Verkauf gibt es höchstens so viel, siehe Money.worth
    w.chips += chips;
    return { tier, item: item.id, chips };
  }
  // Was am Tisch dazugekommen ist: Stand beim Hinsetzen merken, beim Zurückkommen vergleichen
  const mark = c => ({ xp: c.xp, boxes: c.boxes, chests: c.chests, stickers: Object.keys(c.stickers).length });
  function since(c, m) {
    const a = level(m.xp).level,
      b = level(c.xp).level,
      more = k => Math.max(0, c[k] - m[k]);
    let chips = 0;
    for (let l = a + 1; l <= b; l++) chips += REWARD.level * l;
    return {
      from: a,
      to: b,
      up: b - a,
      chips,
      boxes: more('boxes'),
      chests: more('chests'),
      stickers: Math.max(0, Object.keys(c.stickers).length - m.stickers)
    };
  }
  // Mittlerer Inhalt einer Box im Verhältnis zum Preis
  const value = kind => BOXES[kind].rows.reduce((a, [, o, x, y]) => a + (o / 100) * (x ? (x + y) / 2 : BOXES[kind].rows[0][2]), 0) / SHOP[kind].price;
  const api = {
    payBox: (c, kind, n) => payBox(c, kind, n),
    mark,
    since,
    pay,
    dayPay,
    dayFactor,
    weekPay,
    value,
    MAX,
    BACKS,
    FELTS,
    BOSS,
    TASKS,
    taskById,
    weekById,
    RUN,
    MIX,
    REWARD,
    swap,
    series,
    monday,
    dayHand,
    CHESTS,
    DECO_ODDS,
    DECO_LEVEL,
    fresh,
    load,
    step,
    level,
    title,
    gain,
    today,
    track,
    hand,
    album,
    beat,
    learned,
    open,
    openBox,
    buyBox,
    price,
    left,
    combo,
    refill,
    bonusFactor,
    SHOP,
    BOXES,
    oddsNow
  };
  if (node) module.exports = api;
  else root.Career = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
