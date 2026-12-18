/* Spielchips, Einsatzstufen, Shop und Belohnungen. Kennt keine Anzeige. Nie Echtgeld.
   Konto: {v, chips, own: [ids], wear: {hat, glasses, chain, suit, aura}, paid: {Lektion: 1}, day, got} */
(function (root) {
  'use strict';
  const START = 25000, LESSON = 10000, EXAM = 50000, PRACTICE = 300, PRACTICE_DAY = 20000;
  // min: ab dieser Stärke spielen die Bots dort mit
  const STAKES = [['Bronze', 100, 1, '#cd7f32'], ['Silber', 1000, 1, '#c8ccd4'], ['Gold', 10000, 2, '#f2c14e'], ['Platin', 100000, 3, '#9fdcf5'], ['Diamant', 1000000, 4, '#c79bff']].map(([name, bb, min, color], id) => ({ id, name, bb, sb: bb / 2, buy: bb * 100, min, color }));
  const TIERS = ['Günstig', 'Mittel', 'Luxus', 'Legendär'];
  const SLOTS = { hat: 'Kopf', glasses: 'Brille', chain: 'Kette', suit: 'Anzug', aura: 'Aura', emote: 'Emotes' };
  const I = (id, slot, tier, price, name, x) => ({ id, slot, tier, price, name, x });
  const ITEMS = [
    I('cap_black', 'hat', 0, 2500, 'Street Cap'), I('cap_red', 'hat', 0, 6000, 'Snapback Rot'), I('fedora', 'hat', 1, 45000, 'Fedora Classic'), I('cap_mono', 'hat', 1, 180000, 'Cap „Valdoré“'), I('tophat', 'hat', 2, 900000, 'Zylinder Noir'), I('cap_gold', 'hat', 2, 4000000, 'Goldene Valdoré-Cap'), I('crown_gold', 'hat', 3, 35000000, 'Königskrone'), I('crown_diamond', 'hat', 3, 250000000, 'Diamantkrone'),
    I('shades', 'glasses', 0, 4000, 'Sonnenbrille'), I('round', 'glasses', 0, 12000, 'Retro Rund'), I('aviator', 'glasses', 1, 350000, 'Gold-Pilotenbrille'), I('visor', 'glasses', 2, 3500000, 'Neon-Visor'), I('glasses_diamond', 'glasses', 3, 60000000, 'Diamantbrille'), I('pro', 'glasses', 2, 0, 'Profi-Brille', 'prize'),
    I('chain_silver', 'chain', 0, 9000, 'Silberkette'), I('chain_gold', 'chain', 1, 450000, 'Goldkette'), I('chain_spade', 'chain', 2, 8000000, 'Pik-Ass-Anhänger'), I('chain_diamond', 'chain', 3, 120000000, 'Iced-Out-Kette'),
    I('suit_black', 'suit', 0, 20000, 'Schwarzer Anzug'), I('suit_grey', 'suit', 1, 75000, 'Business Grau'), I('suit_white', 'suit', 1, 220000, 'Weißer Sommeranzug'), I('suit_velvet', 'suit', 2, 2500000, 'Samt-Smoking Bordeaux'), I('suit_royal', 'suit', 2, 9000000, 'Smoking Royalblau'), I('suit_gold', 'suit', 3, 40000000, 'Goldener Anzug'), I('suit_diamond', 'suit', 3, 400000000, 'Diamantanzug'),
    I('aura_spark', 'aura', 1, 150000, 'Glitzer-Aura'), I('aura_fire', 'aura', 2, 5000000, 'Feuer-Aura'), I('aura_gold', 'aura', 3, 75000000, 'Gold-Aura'), I('aura_money', 'aura', 3, 500000000, 'Millionärs-Aura'),
    I('foil', 'hat', 0, 0, 'Alufolien-Hut', 'junk'), I('paper', 'hat', 0, 0, 'Zeitungshut', 'junk'), I('pot', 'hat', 0, 0, 'Kochtopf', 'junk'), I('tape', 'glasses', 0, 0, 'Geklebte Brille', 'junk'), I('card3d', 'glasses', 0, 0, 'Papp-3D-Brille', 'junk'), I('clips', 'chain', 0, 0, 'Büroklammer-Kette', 'junk'), I('robe', 'suit', 0, 0, 'Bademantel', 'junk'),
    I('bucket', 'hat', 0, 0, 'Putzeimer', 'junk'), I('cone', 'hat', 0, 0, 'Pylone', 'junk'), I('shower', 'hat', 0, 0, 'Duschhaube', 'junk'), I('party', 'hat', 0, 0, 'Partyhütchen', 'junk'), I('sieve', 'hat', 0, 0, 'Nudelsieb', 'junk'), I('dive', 'glasses', 0, 0, 'Taucherbrille', 'junk'), I('sleep', 'glasses', 0, 0, 'Schlafmaske', 'junk'), I('cucumber', 'glasses', 0, 0, 'Gurkenscheiben', 'junk'), I('noodle', 'chain', 0, 0, 'Nudelkette', 'junk'), I('roll', 'chain', 0, 0, 'Klopapier-Schal', 'junk'), I('bag', 'suit', 0, 0, 'Müllsack', 'junk'), I('box', 'suit', 0, 0, 'Umzugskarton', 'junk'), I('pyjama', 'suit', 0, 0, 'Schlafanzug', 'junk'), I('knit', 'suit', 0, 0, 'Omas Strickpulli', 'junk'), I('vest', 'suit', 0, 0, 'Warnweste', 'junk'),
    I('viking', 'hat', 2, 0, 'Wikingerhelm', 'rare'), I('pixel', 'glasses', 2, 0, 'Pixel-Brille', 'rare'), I('dice', 'chain', 2, 0, 'Plüschwürfel', 'rare'), I('hawaii', 'suit', 2, 0, 'Hawaiihemd', 'rare'), I('space', 'suit', 2, 0, 'Raumanzug', 'rare'),
    I('boss_chain', 'chain', 1, 0, 'Kalles Kronkorken', 'boss'), I('boss_mask', 'glasses', 2, 0, 'Silbermaske', 'boss'), I('boss_hat', 'hat', 2, 0, 'Goldener Cowboyhut', 'boss'), I('boss_suit', 'suit', 3, 0, 'Platin-Frack', 'boss'), I('boss_aura', 'aura', 3, 0, 'Königsflammen', 'boss'),
    I('e_wave', 'emote', 0, 0, 'Winken', '👋'), I('e_laugh', 'emote', 0, 3000, 'Lachen', '😂'), I('e_cool', 'emote', 0, 8000, 'Cool bleiben', '😎'), I('e_cheer', 'emote', 1, 30000, 'Jubeln', '🙌'), I('e_dance', 'emote', 1, 120000, 'Tanzen', '🕺'), I('e_party', 'emote', 2, 3000000, 'Party', '🪩 confetti'), I('e_rain', 'emote', 3, 25000000, 'Geldregen', '💸 rain'), I('e_fire', 'emote', 3, 150000000, 'Feuerwerk', '🎆 fireworks'), I('e_king', 'emote', 3, 600000000, 'Königsauftritt', '👑 king')
  ];
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const fresh = () => ({ v: 1, chips: START, own: ['e_wave'], wear: {}, paid: {}, day: '', got: 0, look: null, name: '', sat: {}, cred: [] }); // sat: Einkauf je Online-Platz, cred: schon gutgeschriebene Auszahlungen
  // Spielername: Buchstaben, Ziffern, Leerzeichen und . _ - , höchstens 12 Zeichen
  const nick = t => [...String(t || '').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, 12).join('').trim();
  function load(d) { // unbekannte oder kaputte Daten abfangen
    const w = fresh(); if (!d || d.v !== 1) return w;
    if (Number.isFinite(d.chips) && d.chips >= 0) w.chips = Math.floor(d.chips);
    w.own = [...new Set(['e_wave', ...(d.own || []).filter(id => byId[id])])];
    for (const k in d.wear || {}) if (byId[d.wear[k]] && w.own.includes(d.wear[k])) w.wear[k] = d.wear[k];
    w.paid = d.paid || {}; w.day = d.day || ''; w.got = d.got || 0; w.look = d.look || null; w.name = nick(d.name);
    if (d.sat) for (const k of Object.keys(d.sat).slice(-20)) w.sat[k] = +d.sat[k] || 0; w.cred = (d.cred || []).slice(-60).map(String); return w;
  }
  const owns = (w, id) => w.own.includes(id);
  function buy(w, id) { const i = byId[id]; if (!i || ['prize', 'boss', 'junk', 'rare'].includes(i.x) || owns(w, id) || w.chips < i.price) return false; w.chips -= i.price; w.own.push(id); if (i.slot !== 'emote') w.wear[i.slot] = id; return true; }
  function wear(w, id) { const i = byId[id]; if (!i || !owns(w, id) || i.slot === 'emote') return; if (w.wear[i.slot] === id) delete w.wear[i.slot]; else w.wear[i.slot] = id; }
  // Wie beeindruckend ist das Outfit? Jedes Teil zählt nach Preisklasse
  const STYLES = [[0, 'Basic'], [1, 'Aufsteiger'], [5, 'Stilvoll'], [10, 'High Roller'], [16, 'Legende']];
  function style(w) { const p = Object.values(w.wear).reduce((a, id) => a + byId[id].tier + 1, 0); let i = 0; STYLES.forEach((s, k) => { if (p >= s[0]) i = k; }); return { points: p, name: STYLES[i][1], step: i, next: STYLES[i + 1] ? STYLES[i + 1][0] - p : 0 }; }
  const worth = id => Math.floor(byId[id].price / 2);
  function pawn(w, id) { if (!owns(w, id) || !byId[id].price) return 0; const v = worth(id); w.own = w.own.filter(x => x !== id); if (w.wear[byId[id].slot] === id) delete w.wear[byId[id].slot]; w.chips += v; return v; }
  // Tisch: Einkauf und Auszahlung
  // Einkauf: jeder wählt 20, 50, 100 oder 200 Big Blinds
  const LOTS = [20, 50, 100, 200], lots = stake => LOTS.map(n => n * STAKES[stake].bb), least = stake => lots(stake)[0];
  const lot = (stake, n, def = STAKES[stake].buy) => lots(stake).includes(+n) ? +n : def;
  // Größter bezahlbarer Einkauf, der nicht über dem Wunsch (in Big Blinds) liegt
  const fit = (stake, wish, chips) => lots(stake).filter((x, i) => x <= chips && (LOTS[i] <= wish || !i)).pop() || 0;
  function sit(w, stake, n) { const b = lot(stake, n); if (w.chips < b) return false; w.chips -= b; return true; }
  const cash = (w, n) => { w.chips += Math.max(0, Math.floor(n)); };
  const broke = w => w.chips < least(0);
  // Lernen: jede Lektion einmal, Prüfung einmal, auch nachträglich
  function study(w, know, f = 1) { // f: Staffelung nach Level
    const round = n => Math.round(n * f / 100) * 100;
    let sum = 0; for (const id in know.done) if (know.done[id] && !w.paid[id]) { w.paid[id] = 1; sum += round(LESSON); }
    if (know.exam && !w.paid.exam) { w.paid.exam = 1; sum += round(EXAM); if (!owns(w, 'pro')) w.own.push('pro'); }
    w.chips += sum; return sum;
  }
  function practice(w, today, f = 1) { if (w.day !== today) { w.day = today; w.got = 0; } const n = Math.min(Math.round(PRACTICE * f / 10) * 10, Math.round(PRACTICE_DAY * f / 100) * 100 - w.got); if (n <= 0) return 0; w.got += n; w.chips += n; return n; }
  const api = { nick, START, LESSON, EXAM, PRACTICE, PRACTICE_DAY, STAKES, TIERS, SLOTS, ITEMS, byId, fresh, load, owns, buy, wear, style, worth, pawn, LOTS, lots, least, lot, fit, sit, cash, broke, study, practice, QUIZ: 10000, DUEL: { loan: 3000, win: 15000, lose: 5000 } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Money = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
