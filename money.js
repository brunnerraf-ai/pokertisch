/* Spielchips, Einsatzstufen, Shop und Belohnungen. Kennt keine Anzeige. Nie Echtgeld.
   Konto: {v, chips, own: [ids], wear: {hat, glasses, chain, suit, aura}, paid: {Lektion: 1}, day, got} */
(function (root) {
  'use strict';
  const START = 25000,
    LESSON = 10000,
    EXAM = 50000,
    PRACTICE = 300,
    PRACTICE_DAY = 20000;
  // min: ab dieser Stärke spielen die Bots dort mit
  const STAKES = [
    ['Bronze', 100, 1, '#cd7f32'],
    ['Silber', 1000, 1, '#c8ccd4'],
    ['Gold', 10000, 2, '#f2c14e'],
    ['Platin', 100000, 3, '#9fdcf5'],
    ['Diamant', 1000000, 4, '#c79bff']
  ].map(([name, bb, min, color], id) => ({ id, name, bb, sb: bb / 2, buy: bb * 100, min, color }));
  const TIERS = ['Günstig', 'Mittel', 'Luxus', 'Legendär'];
  const SLOTS = {
      hat: 'Kopf',
      glasses: 'Brille',
      chain: 'Kette',
      suit: 'Outfit',
      aura: 'Aura',
      back: 'Kartenrücken',
      win: 'Siegeffekte',
      emote: 'Emotes'
    },
    DECO = ['back', 'win']; // DECO: Kartenrücken und Siegeffekte. Zählen nicht zum Stil, in Truhen selten (DECO_ODDS in career.js)
  const I = (id, slot, tier, price, name, x) => ({ id, slot, tier, price, name, x });
  const ITEMS = [
    I('bk_wave', 'back', 0, 25000, 'Seegang'),
    I('bk_race', 'back', 0, 40000, 'Zielflagge'),
    I('bk_pizza', 'back', 0, 60000, 'Pizza'),
    I('bk_paw', 'back', 1, 150000, 'Katzenpfoten'),
    I('bk_circuit', 'back', 1, 300000, 'Platine'),
    I('bk_rose', 'back', 1, 500000, 'Rosen'),
    I('bk_me', 'back', 2, 1000000, 'Dein Porträt'),
    I('bk_koi', 'back', 2, 1500000, 'Koi-Teich'),
    I('bk_lion', 'back', 2, 2500000, 'Löwenwappen'),
    I('bk_neon', 'back', 2, 4000000, 'Neonstadt'),
    I('bk_aurora', 'back', 3, 10000000, 'Polarlicht'),
    I('bk_phoenix', 'back', 3, 30000000, 'Phönix'),
    I('bk_holo', 'back', 3, 90000000, 'Hologramm'),
    I('fx_confetti', 'win', 0, 20000, 'Konfettikanone'),
    I('fx_hearts', 'win', 0, 75000, 'Herzen'),
    I('fx_coins', 'win', 1, 250000, 'Münzregen'),
    I('fx_cards', 'win', 1, 600000, 'Kartenwirbel'),
    I('fx_bolt', 'win', 2, 1500000, 'Blitzschlag'),
    I('fx_firework', 'win', 2, 3000000, 'Feuerwerk'),
    I('fx_gold', 'win', 2, 6000000, 'Goldregen'),
    I('fx_train', 'win', 2, 10000000, 'Goldexpress'),
    I('fx_ufo', 'win', 3, 15000000, 'Ufo'),
    I('fx_slash', 'win', 3, 25000000, 'Klingenschnitt'),
    I('fx_dragon', 'win', 3, 40000000, 'Drache'),
    I('fx_kraken', 'win', 3, 60000000, 'Krake'),
    I('fx_phoenix', 'win', 3, 90000000, 'Phönix'),
    I('fx_hole', 'win', 3, 150000000, 'Schwarzes Loch'),
    I('cap_black', 'hat', 0, 2500, 'Street Cap'),
    I('cap_red', 'hat', 0, 6000, 'Snapback Rot'),
    I('fedora', 'hat', 1, 45000, 'Fedora Classic'),
    I('cap_mono', 'hat', 1, 180000, 'Cap „Valdoré“'),
    I('tophat', 'hat', 2, 900000, 'Zylinder Noir'),
    I('cap_gold', 'hat', 2, 4000000, 'Goldene Valdoré-Cap'),
    I('crown_gold', 'hat', 3, 35000000, 'Königskrone'),
    I('crown_diamond', 'hat', 3, 250000000, 'Diamantkrone'),
    I('shades', 'glasses', 0, 4000, 'Sonnenbrille'),
    I('round', 'glasses', 0, 12000, 'Retro Rund'),
    I('aviator', 'glasses', 1, 350000, 'Gold-Pilotenbrille'),
    I('visor', 'glasses', 2, 3500000, 'Neon-Visor'),
    I('glasses_diamond', 'glasses', 3, 60000000, 'Diamantbrille'),
    I('pro', 'glasses', 2, 0, 'Profi-Brille', 'prize'),
    I('chain_silver', 'chain', 0, 9000, 'Silberkette'),
    I('chain_gold', 'chain', 1, 450000, 'Goldkette'),
    I('chain_spade', 'chain', 2, 8000000, 'Pik-Ass-Anhänger'),
    I('chain_diamond', 'chain', 3, 120000000, 'Iced-Out-Kette'),
    I('suit_black', 'suit', 0, 20000, 'Schwarzer Anzug'),
    I('suit_grey', 'suit', 1, 75000, 'Business Grau'),
    I('suit_white', 'suit', 1, 220000, 'Weißer Sommeranzug'),
    I('suit_velvet', 'suit', 2, 2500000, 'Samt-Smoking Bordeaux'),
    I('suit_royal', 'suit', 2, 9000000, 'Smoking Royalblau'),
    I('suit_gold', 'suit', 3, 40000000, 'Goldener Anzug'),
    I('suit_diamond', 'suit', 3, 400000000, 'Diamantanzug'),
    I('aura_spark', 'aura', 1, 150000, 'Glitzer-Aura'),
    I('aura_fire', 'aura', 2, 5000000, 'Feuer-Aura'),
    I('aura_gold', 'aura', 3, 75000000, 'Gold-Aura'),
    I('aura_money', 'aura', 3, 500000000, 'Millionärs-Aura'),
    I('beanie_grey', 'hat', 0, 3500, 'Mütze Grau'),
    I('bandana', 'hat', 0, 8000, 'Bandana Rot'),
    I('beret', 'hat', 1, 60000, 'Barett Schwarz'),
    I('cap_blue', 'hat', 1, 120000, 'Cap Nachtblau'),
    I('cowboy', 'hat', 1, 300000, 'Cowboyhut'),
    I('panama', 'hat', 2, 1500000, 'Panamahut'),
    I('fedora_red', 'hat', 2, 6000000, 'Fedora Bordeaux'),
    I('tophat_gold', 'hat', 2, 15000000, 'Zylinder Gold'),
    I('crown_ruby', 'hat', 3, 90000000, 'Rubinkrone'),
    I('halo', 'hat', 3, 180000000, 'Heiligenschein'),
    I('nerd', 'glasses', 0, 6000, 'Nerd-Brille'),
    I('cateye', 'glasses', 0, 15000, 'Cat-Eye Pink'),
    I('heart', 'glasses', 1, 90000, 'Herzbrille'),
    I('sport', 'glasses', 1, 200000, 'Sport-Shades'),
    I('monocle', 'glasses', 1, 500000, 'Monokel'),
    I('star', 'glasses', 2, 1800000, 'Sternbrille'),
    I('mirror', 'glasses', 2, 6000000, 'Spiegelbrille'),
    I('laser', 'glasses', 2, 20000000, 'Laser-Visor'),
    I('glasses_ruby', 'glasses', 3, 80000000, 'Rubinbrille'),
    I('shades_gold', 'glasses', 3, 200000000, 'Goldene Shades'),
    I('chain_bead', 'chain', 0, 4000, 'Holzperlen'),
    I('chain_rope', 'chain', 0, 14000, 'Seil-Kette'),
    I('chain_dog', 'chain', 1, 70000, 'Hundemarke'),
    I('chain_coin', 'chain', 1, 160000, 'Münzkette'),
    I('chain_heart', 'chain', 1, 600000, 'Herzanhänger'),
    I('chain_chip', 'chain', 2, 2000000, 'Pokerchip-Kette'),
    I('chain_dollar', 'chain', 2, 5000000, 'Dollar-Kette'),
    I('chain_crown', 'chain', 2, 15000000, 'Kronen-Anhänger'),
    I('chain_ruby', 'chain', 3, 70000000, 'Rubin-Collier'),
    I('chain_ace', 'chain', 3, 220000000, 'Diamant-Ass'),
    I('suit_navy', 'suit', 0, 9000, 'Marine-Blazer'),
    I('suit_brown', 'suit', 0, 15000, 'Cord-Sakko'),
    I('suit_check', 'suit', 1, 110000, 'Karo-Anzug'),
    I('suit_green', 'suit', 1, 260000, 'Smaragd-Anzug'),
    I('suit_pink', 'suit', 1, 600000, 'Pinker Anzug'),
    I('suit_purple', 'suit', 2, 2000000, 'Lila Samt'),
    I('suit_tux', 'suit', 2, 6000000, 'Weißer Smoking'),
    I('suit_noir', 'suit', 2, 18000000, 'Schwarz-Gold-Smoking'),
    I('suit_ruby', 'suit', 3, 85000000, 'Rubin-Anzug'),
    I('suit_galaxy', 'suit', 3, 300000000, 'Galaxie-Anzug'),
    I('aura_ice', 'aura', 1, 400000, 'Eis-Aura'),
    I('aura_jade', 'aura', 2, 2000000, 'Smaragd-Aura'),
    I('aura_neon', 'aura', 2, 12000000, 'Neon-Aura'),
    I('aura_void', 'aura', 3, 120000000, 'Schatten-Aura'),
    I('aura_rainbow', 'aura', 3, 300000000, 'Regenbogen-Aura'),
    I('track', 'suit', 0, 10000, 'Trainingsanzug'),
    I('dress_red', 'suit', 0, 12000, 'Rotes Cocktailkleid'),
    I('denim', 'suit', 0, 18000, 'Jeansjacke'),
    I('dress_flower', 'suit', 0, 25000, 'Sommerkleid geblümt'),
    I('bomber', 'suit', 1, 70000, 'Bomberjacke Oliv'),
    I('dress_black', 'suit', 1, 90000, 'Das kleine Schwarze'),
    I('leather', 'suit', 1, 150000, 'Lederjacke'),
    I('varsity', 'suit', 1, 240000, 'College-Jacke'),
    I('trench', 'suit', 2, 1500000, 'Trenchcoat'),
    I('dress_sequin', 'suit', 2, 3000000, 'Paillettenkleid Gold'),
    I('kimono', 'suit', 2, 4500000, 'Seiden-Kimono'),
    I('dress_gown', 'suit', 2, 9000000, 'Abendkleid Smaragd'),
    I('chrome', 'suit', 3, 30000000, 'Chrom-Jacke'),
    I('dress_diamond', 'suit', 3, 80000000, 'Diamant-Robe'),
    I('aura_storm', 'aura', 2, 0, 'Blitz-Aura', 'earn'),
    I('aura_royal', 'aura', 3, 0, 'Royal-Aura', 'earn'),
    I('aura_legend', 'aura', 3, 0, 'Legenden-Aura', 'earn'),
    I('aura_shadow', 'aura', 3, 0, 'Meister der Schatten', 'earn'),
    I('spuernase', 'hat', 2, 0, 'Spürnase', 'earn'),
    I('frack', 'suit', 3, 0, 'Mitternachtsfrack', 'earn'),
    I('foil', 'hat', 0, 0, 'Alufolien-Hut', 'junk'),
    I('paper', 'hat', 0, 0, 'Zeitungshut', 'junk'),
    I('pot', 'hat', 0, 0, 'Kochtopf', 'junk'),
    I('tape', 'glasses', 0, 0, 'Geklebte Brille', 'junk'),
    I('card3d', 'glasses', 0, 0, 'Papp-3D-Brille', 'junk'),
    I('clips', 'chain', 0, 0, 'Büroklammer-Kette', 'junk'),
    I('robe', 'suit', 0, 0, 'Bademantel', 'junk'),
    I('bucket', 'hat', 0, 0, 'Putzeimer', 'junk'),
    I('cone', 'hat', 0, 0, 'Pylone', 'junk'),
    I('shower', 'hat', 0, 0, 'Duschhaube', 'junk'),
    I('party', 'hat', 0, 0, 'Partyhütchen', 'junk'),
    I('sieve', 'hat', 0, 0, 'Nudelsieb', 'junk'),
    I('dive', 'glasses', 0, 0, 'Taucherbrille', 'junk'),
    I('sleep', 'glasses', 0, 0, 'Schlafmaske', 'junk'),
    I('cucumber', 'glasses', 0, 0, 'Gurkenscheiben', 'junk'),
    I('noodle', 'chain', 0, 0, 'Nudelkette', 'junk'),
    I('roll', 'chain', 0, 0, 'Klopapier-Schal', 'junk'),
    I('bag', 'suit', 0, 0, 'Müllsack', 'junk'),
    I('box', 'suit', 0, 0, 'Umzugskarton', 'junk'),
    I('pyjama', 'suit', 0, 0, 'Schlafanzug', 'junk'),
    I('knit', 'suit', 0, 0, 'Omas Strickpulli', 'junk'),
    I('vest', 'suit', 0, 0, 'Warnweste', 'junk'),
    I('viking', 'hat', 2, 0, 'Wikingerhelm', 'rare'),
    I('pixel', 'glasses', 2, 0, 'Pixel-Brille', 'rare'),
    I('dice', 'chain', 2, 0, 'Plüschwürfel', 'rare'),
    I('hawaii', 'suit', 2, 0, 'Hawaiihemd', 'rare'),
    I('space', 'suit', 2, 0, 'Raumanzug', 'rare'),
    I('boss_chain', 'chain', 1, 0, 'Kalles Kronkorken', 'boss'),
    I('boss_mask', 'glasses', 2, 0, 'Silbermaske', 'boss'),
    I('boss_hat', 'hat', 2, 0, 'Goldener Cowboyhut', 'boss'),
    I('boss_suit', 'suit', 3, 0, 'Platin-Frack', 'boss'),
    I('boss_aura', 'aura', 3, 0, 'Königsflammen', 'boss'),
    /* Feiertage (feste.js): nur in der Festzeit zu haben, danach behält man sie. Preis 0 = Geschenk für zehn Hände */
    I('santa', 'hat', 1, 0, 'Weihnachtsmütze', 'fest'),
    I('baum', 'hat', 2, 0, 'Christbaum', 'fest'),
    I('antlers', 'hat', 0, 25000, 'Rentiergeweih', 'fest'),
    I('suit_xmas', 'suit', 1, 120000, 'Weihnachtspulli', 'fest'),
    I('bk_xmas', 'back', 1, 250000, 'Geschenkpapier', 'fest'),
    I('fx_xmas', 'win', 2, 1000000, 'Schlittenfahrt', 'fest'),
    I('glitter', 'hat', 1, 0, 'Glitzerhut', 'fest'),
    I('starband', 'hat', 0, 25000, 'Sternen-Haarreif', 'fest'),
    I('suit_party', 'suit', 1, 120000, 'Funkel-Smoking', 'fest'),
    I('bk_midnight', 'back', 1, 250000, 'Mitternacht', 'fest'),
    I('fx_midnight', 'win', 2, 1000000, 'Countdown', 'fest'),
    I('bunny', 'hat', 1, 0, 'Hasenohren', 'fest'),
    I('wreath', 'hat', 0, 25000, 'Blumenkranz', 'fest'),
    I('suit_bunny', 'suit', 1, 120000, 'Hasenkostüm', 'fest'),
    I('bk_eggs', 'back', 1, 250000, 'Bunte Eier', 'fest'),
    I('fx_eggs', 'win', 2, 1000000, 'Kükenparade', 'fest'),
    I('witch', 'hat', 1, 0, 'Hexenhut', 'fest'),
    I('pumpkin', 'hat', 0, 25000, 'Kürbishut', 'fest'),
    I('suit_bones', 'suit', 1, 120000, 'Skelett-Anzug', 'fest'),
    I('bk_web', 'back', 1, 250000, 'Spinnennetz', 'fest'),
    I('fx_ghosts', 'win', 2, 1000000, 'Geisterstunde', 'fest'),
    I('e_wave', 'emote', 0, 0, 'Winken', '👋'),
    I('e_laugh', 'emote', 0, 3000, 'Lachen', '😂'),
    I('e_cool', 'emote', 0, 8000, 'Cool bleiben', '😎'),
    I('e_cheer', 'emote', 1, 30000, 'Jubeln', '🙌'),
    I('e_dance', 'emote', 1, 120000, 'Tanzen', '🕺'),
    I('e_party', 'emote', 2, 3000000, 'Party', '🪩 confetti'),
    I('e_rain', 'emote', 3, 25000000, 'Geldregen', '💸 rain'),
    I('e_fire', 'emote', 3, 150000000, 'Feuerwerk', '🎆 fireworks'),
    I('e_king', 'emote', 3, 600000000, 'Königsauftritt', '👑 king'),
    I('e_thumb', 'emote', 0, 0, 'Daumen hoch', '👍'),
    I('e_down', 'emote', 0, 0, 'Daumen runter', '👎'),
    I('e_think', 'emote', 0, 2500, 'Grübeln', '🤔'),
    I('e_wink', 'emote', 0, 4000, 'Zwinkern', '😉'),
    I('e_cry', 'emote', 0, 5000, 'Heulen', '😭'),
    I('e_angry', 'emote', 0, 6000, 'Schnauben', '😤'),
    I('e_love', 'emote', 0, 10000, 'Verliebt', '😍'),
    I('e_shush', 'emote', 1, 20000, 'Psst', '🤫'),
    I('e_sleep', 'emote', 1, 25000, 'Gähn', '😴'),
    I('e_clown', 'emote', 1, 35000, 'Clown', '🤡'),
    I('e_eyes', 'emote', 1, 50000, 'Ich seh dich', '👀'),
    I('e_muscle', 'emote', 1, 60000, 'Stark', '💪'),
    I('e_mind', 'emote', 1, 80000, 'Kopf explodiert', '🤯'),
    I('e_skull', 'emote', 1, 150000, 'Erledigt', '💀'),
    I('e_rocket', 'emote', 2, 900000, 'Abheben', '🚀'),
    I('e_shark', 'emote', 2, 1500000, 'Hai am Tisch', '🦈'),
    I('e_ghost', 'emote', 2, 2500000, 'Bluff-Geist', '👻'),
    I('e_unicorn', 'emote', 2, 5000000, 'Einhorn', '🦄 confetti'),
    I('e_trophy', 'emote', 2, 8000000, 'Pokal', '🏆 confetti'),
    I('e_money', 'emote', 3, 40000000, 'Geldmaul', '🤑 rain'),
    I('e_diamond', 'emote', 3, 90000000, 'Diamanthände', '💎 fireworks')
  ];
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const BASE = ['e_wave', 'e_thumb', 'e_down']; // Start-Emotes: Hallo, gut, schlecht
  const fresh = () => ({
    v: 1,
    chips: START,
    own: [...BASE],
    emo: [],
    wear: {},
    paid: {},
    day: '',
    got: 0,
    look: null,
    name: '',
    sat: {},
    cred: [],
    kiste: {}
  }); // kiste: Teile aus gekauften Truhen und was sie beim Verkauf höchstens bringen, sat: Einkauf je Online-Platz, cred: schon gutgeschriebene Auszahlungen
  // Spielername: Buchstaben, Ziffern, Leerzeichen und . _ - , höchstens 12 Zeichen
  const nick = t =>
    [
      ...String(t || '')
        .replace(/[^\p{L}\p{N} ._-]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
    ]
      .slice(0, 12)
      .join('')
      .trim();
  function load(d) {
    // unbekannte oder kaputte Daten abfangen
    const w = fresh();
    if (!d || d.v !== 1) return w;
    if (Number.isFinite(d.chips) && d.chips >= 0) w.chips = Math.floor(d.chips);
    w.own = [...new Set([...BASE, ...(d.own || []).filter(id => byId[id])])];
    w.emo = [...new Set((d.emo || []).filter(id => byId[id] && byId[id].slot === 'emote' && w.own.includes(id)))].slice(0, MAXEMO);
    const neu = BASE.filter(id => !(d.own || []).includes(id));
    if (neu.length) {
      w.emo = bar(w).filter(id => !neu.includes(id));
      for (const id of neu) if (w.emo.length < MAXEMO) w.emo.push(id);
    } // neue Start-Emotes gleich in die Leiste
    if (!d.e8 && w.emo.length === 6) for (const id of mine(w)) if (w.emo.length < MAXEMO && !w.emo.includes(id)) w.emo.push(id);
    w.e8 = 1; // früher waren es 6: volle Leisten einmal auffüllen
    for (const k in d.wear || {}) if (byId[d.wear[k]] && w.own.includes(d.wear[k])) w.wear[k] = d.wear[k];
    w.paid = d.paid || {};
    w.day = d.day || '';
    w.got = d.got || 0;
    w.look = d.look || null;
    w.name = nick(d.name);
    if (d.sat) for (const k of Object.keys(d.sat).slice(-20)) w.sat[k] = +d.sat[k] || 0;
    w.cred = (d.cred || []).slice(-60).map(String);
    for (const id in d.kiste || {}) if (byId[id] && w.own.includes(id) && +d.kiste[id] > 0) w.kiste[id] = +d.kiste[id];
    return w;
  }
  const owns = (w, id) => w.own.includes(id);
  /* Emote-Leiste: höchstens 8 (oben 4, unten 4), selbst gewählt; ohne Wahl die ersten eigenen */
  const MAXEMO = 8,
    mine = w => ITEMS.filter(i => i.slot === 'emote' && w.own.includes(i.id)).map(i => i.id);
  const bar = w => (w.emo && w.emo.length ? w.emo.filter(id => w.own.includes(id)) : mine(w)).slice(0, MAXEMO);
  function pick(w, id) {
    // im Kleiderschrank an- oder abwählen
    const i = byId[id];
    if (!i || i.slot !== 'emote' || !owns(w, id)) return false;
    const b = bar(w);
    if (b.includes(id)) {
      if (b.length < 2) return false;
      w.emo = b.filter(x => x !== id);
      return true;
    }
    if (b.length >= MAXEMO) return false;
    w.emo = b.concat(id);
    return true;
  }
  function buy(w, id) {
    const i = byId[id];
    if (
      !i
      || ['prize', 'boss', 'junk', 'rare', 'earn'].includes(i.x)
      || owns(w, id)
      || w.chips < i.price
      || (i.x === 'fest' && !(i.price && root.Feste && root.Feste.open(id)))
    )
      return false;
    w.chips -= i.price;
    w.own.push(id);
    delete w.kiste[id];
    if (i.slot !== 'emote') w.wear[i.slot] = id;
    else {
      const b = bar(w);
      w.emo = b.includes(id) || b.length >= MAXEMO ? b : b.concat(id);
    }
    return true;
  }
  function wear(w, id) {
    const i = byId[id];
    if (!i || !owns(w, id) || i.slot === 'emote') return;
    if (w.wear[i.slot] === id) delete w.wear[i.slot];
    else w.wear[i.slot] = id;
  }
  // Wie beeindruckend ist das Outfit? Jedes Teil zählt nach Preisklasse
  const STYLES = [
    [0, 'Basic'],
    [1, 'Aufsteiger'],
    [5, 'Stilvoll'],
    [10, 'High Roller'],
    [16, 'Legende']
  ];
  function style(w) {
    const p = Object.values(w.wear).reduce((a, id) => a + (DECO.includes(byId[id].slot) ? 0 : byId[id].tier + 1), 0);
    let i = 0;
    STYLES.forEach((s, k) => {
      if (p >= s[0]) i = k;
    });
    return { points: p, name: STYLES[i][1], step: i, next: STYLES[i + 1] ? STYLES[i + 1][0] - p : 0 };
  }
  /* Verkaufen: die Hälfte vom Shop-Preis. Teile aus Holz- und Goldtruhen höchstens 80 % des Truhenpreises, sonst könnte man Truhen kaufen, alles verkaufen und hätte unendlich Chips.
     Was keinen Preis hat (Belohnungen, Funde, Start-Emotes), ist unverkäuflich: 0 */
  const worth = (w, id) => Math.min(Math.floor(byId[id].price / 2), (w.kiste || {})[id] || Infinity),
    goods = w => ITEMS.filter(i => i.price && w.own.includes(i.id)).sort((a, b) => worth(w, b.id) - worth(w, a.id));
  function pawn(w, id) {
    if (!owns(w, id) || !byId[id].price) return 0;
    const v = worth(w, id);
    w.own = w.own.filter(x => x !== id);
    if (w.kiste) delete w.kiste[id];
    if (w.wear[byId[id].slot] === id) delete w.wear[byId[id].slot];
    w.chips += v;
    return v;
  }
  // Tisch: Einkauf und Auszahlung
  // Einkauf: jeder wählt 20, 50, 100 oder 200 Big Blinds
  const LOTS = [20, 50, 100, 200],
    lots = stake => LOTS.map(n => n * STAKES[stake].bb),
    least = stake => lots(stake)[0];
  const lot = (stake, n, def = STAKES[stake].buy) => (lots(stake).includes(+n) ? +n : def);
  // Größter bezahlbarer Einkauf, der nicht über dem Wunsch (in Big Blinds) liegt
  const fit = (stake, wish, chips) =>
    lots(stake)
      .filter((x, i) => x <= chips && (LOTS[i] <= wish || !i))
      .pop() || 0;
  function sit(w, stake, n) {
    const b = lot(stake, n);
    if (w.chips < b) return false;
    w.chips -= b;
    return true;
  }
  const cash = (w, n) => {
    w.chips += Math.max(0, Math.floor(n));
  };
  const broke = w => w.chips < least(0);
  // Lernen: jede Lektion einmal, Prüfung einmal, auch nachträglich
  function study(w, know, f = 1) {
    // f: Staffelung nach Level
    const round = n => Math.round((n * f) / 100) * 100;
    let sum = 0;
    for (const id in know.done)
      if (know.done[id] && !w.paid[id]) {
        w.paid[id] = 1;
        sum += round(LESSON);
      }
    if (know.exam && !w.paid.exam) {
      w.paid.exam = 1;
      sum += round(EXAM);
      if (!owns(w, 'pro')) w.own.push('pro');
    }
    w.chips += sum;
    return sum;
  }
  function practice(w, today, f = 1) {
    if (w.day !== today) {
      w.day = today;
      w.got = 0;
    }
    const n = Math.min(Math.round((PRACTICE * f) / 10) * 10, Math.round((PRACTICE_DAY * f) / 100) * 100 - w.got);
    if (n <= 0) return 0;
    w.got += n;
    w.chips += n;
    return n;
  }
  const api = {
    DECO,
    MAXEMO,
    bar,
    pick,
    nick,
    START,
    LESSON,
    EXAM,
    PRACTICE,
    PRACTICE_DAY,
    STAKES,
    TIERS,
    SLOTS,
    ITEMS,
    byId,
    fresh,
    load,
    owns,
    buy,
    wear,
    style,
    worth,
    goods,
    pawn,
    LOTS,
    lots,
    least,
    lot,
    fit,
    sit,
    cash,
    broke,
    study,
    practice,
    QUIZ: 10000,
    DUEL: { loan: 3000, win: 15000, lose: 5000 }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Money = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
