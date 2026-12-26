/* Mimik: zu jedem Emoji ein eigenes Gesicht. Aufbau: Augen Mund Brauen Extra Bewegung (- = nichts) */
(function (root) {
  'use strict';
  const M = {},
    add = t =>
      t
        .trim()
        .split('\n')
        .forEach(l => {
          const [e, eyes, mouth, brow, x, move] = l.trim().split(/\s+/);
          M[e] = [
            ['e', eyes],
            ['m', mouth],
            ['b', brow],
            ['x', x],
            ['a', move]
          ]
            .filter(p => p[1] !== '-')
            .map(p => p.join('-'))
            .join(' ');
        });
  add(`🥳 arc laugh up blush dance
    😱 wide wow up sweat tremble
    😊 arc smile - blush sway
    💖 heart laugh up blush jump
    😭 line wob sad tears shake
    🤭 arc smile up blush tremble
    😌 line smile - - sway
    😰 wide grit sad sweat tremble
    😮 wide wow up - lean
    🤪 wink tongue one - dance
    🙈 line wob sad blush shake
    😜 wink tongue up - tilt
    ☺️ arc smile - blush nod
    😢 down sad sad tears slump
    🍰 arc tongue up blush nod
    😃 - laugh up - jump
    😕 side think sad - tilt
    😏 half smirk one - lean
    😎 half grin flat - nod
    😫 cross wob sad sweat shake
    🎧 line smile up - dance
    😇 line smile up blush sway
    😩 line sad sad - slump
    🌸 arc smile up blush sway
    👍 - grin - - nod
    😑 line flat flat - still
    😴 line flat - - slump
    🔥 angry grin angry - jump
    🤬 angry grit angry vein tremble
    😤 line flat angry steam nod
    🤩 star laugh up - jump
    😅 arc grin up sweat sway
    👀 side flat up - lean
    💪 - grin angry - jump
    😡 angry sad angry vein shake
    🙂 - smile - - nod
    😒 side flat flat - still
    🧐 half flat one - lean
    🤓 - grin up - nod
    🤔 roll think one - tilt
    📈 - smile up - jump
    😁 arc grin up - jump
    😬 wide grit - sweat still
    🏄 arc laugh up - dance
    😯 wide wow up - still
    🤫 half kiss one - lean
    🥋 angry flat angry - nod
    🧘 line smile - - still
    🍵 line smile up - nod
    😄 arc laugh up - jump
    😖 cross wob angry - shake
    💃 arc laugh up blush dance
    🤠 wink grin up - nod
    😾 angry sad angry steam shake
    😶 - flat flat - still
    🧊 half flat flat - still
    😐 - flat - - still
    🌙 line smile - - tilt
    🦊 half grin one - sway
    🤨 half flat one - tilt
    😉 wink smirk up - tilt
    ⚡ wide grin angry - jump
    😣 cross flat angry - shake
    😼 half smirk angry - lean
    📊 - smile one - nod
    🎲 side think up - sway
    💋 wink kiss up blush tilt
    🕶️ half flat flat - still
    ♟️ half smile flat - nod
    🧠 roll smirk up - tilt
    ✨ star smile up - sway
    🙃 - smile up - tilt
    👁️ wide smirk one - lean
    🎓 line smile up - nod
    ☝️ - talk one - nod
    🖋️ side smirk one - sway
    🕵️ half think one - lean
    📚 down smile - - nod
    👸 line smirk up - sway
    💎 star smirk one - still`);
  add(`👋 arc laugh up - tilt
    😂 arc laugh up tears jump
    🙌 arc laugh up - jump
    👎 half sad flat - shake
    🤔 roll think one - tilt
    😍 heart smile up blush sway
    😘 wink kiss up blush tilt
    🤯 wide wow up steam tremble
    💀 cross flat - - slump
    🤑 star tongue up - jump
    🥺 wide sad sad blush sway
    😈 angry smirk angry - lean
    🥱 line wow up - sway
    🤡 wide grin up blush dance
    💸 wide wob sad sweat slump
    🕺 arc laugh up - dance
    🪩 star laugh up - dance
    🎆 star wow up - jump
    👑 half smirk up - sway
    🚀 star laugh up - jump
    🦈 angry grin angry - lean
    👻 wide wow up - sway
    🦄 star smile up blush sway
    🏆 star laugh up - jump
    🍺 arc laugh up blush sway
    🥈 half flat one - still
    😠 angry flat angry vein nod
    ❄️ half flat flat - still
    💅 half smirk up - tilt
    🎉 arc laugh up blush jump
    🛸 star laugh up - dance
    🌍 wide wob up sweat tremble
    👽 half smirk one - lean
    🤖 - grin - - jump
    🔌 cross flat flat - shake
    🔋 arc smile up - nod
    🧪 angry grin angry - jump
    🧟 cross grit angry vein shake
    🎩 arc smile one - nod
    🪶 arc laugh up blush dance
    💥 wide wow up steam tremble
    🤥 side smirk one - tilt
    📸 arc laugh up blush dance
    💔 line wob sad tears shake
    🤳 wink kiss up blush tilt
    💡 star laugh up - jump
    🪫 line sad sad - slump
    🔩 - smile - - nod
    📉 wide grit sad sweat tremble
    🦜 arc laugh up - dance
    ⚓ angry grit angry steam slump
    🗺️ wink smirk up - sway
    🧛 half grin one - lean
    🧄 cross wob sad sweat shake
    🦇 half smirk one - sway
    👾 star grin up - dance
    🐛 angry flat angry vein shake
    💾 wink smirk one - nod
    🔎 half smirk one - lean
    🌫️ down think flat - still
    🎻 line smile up - sway
    🐍 half kiss angry - sway
    🗿 half flat flat - still
    🐈 side flat angry - tilt
    🏺 line smirk up - sway
    🌩️ angry grit angry steam shake
    🦅 half smirk angry - lean
    🌹 wink kiss up blush tilt
    💼 half smirk one - nod
    🧹 arc laugh up - dance
    🍲 arc tongue up blush nod
    🕯️ wide smirk angry - lean
    🏛️ half smirk up - still
    🌑 half flat flat - still
    🎶 line wow up - sway
    🎭 wink grin one - dance
    🥂 half smirk up - lean
    🌷 wink smile one blush tilt
    🎤 line wow up - dance
    👊 angry grit angry - lean
    🧮 down think flat - nod
    😓 line sad sad sweat slump
    🌾 arc smile up blush sway
    😵 cross wob sad sweat tremble
    🐾 half smirk one - lean
    😼 half grin angry - tilt
    🍄 arc smile up - sway
    🍂 down sad sad - slump
    🌳 half rest up - still
    🐦 side smirk one - tilt
    🗝️ wink smirk one - nod
    😟 wide sad sad sweat tremble
    🙏 line smile sad - nod
    🐻 arc laugh up blush dance
    😿 line sad sad tears slump
    💂 half flat angry - still
    🎖️ half smirk up - nod
    🛡️ half flat angry - still
    🥁 star laugh up - dance
    🤗 arc laugh up blush sway
    😣 cross grit sad sweat shake
    ⚔️ angry smirk angry - lean
    🤕 cross wob sad tears slump
    🏟️ star laugh up - jump
    🍇 half smile one - lean
    🗡️ half smirk angry - lean`);
  // Haltung der Hände und Gegenstand je Emoji
  const H = {};
  `🥳 up|😱 cheeks|😊 chest|💖 chest|😭 hold:hanky|🤭 mouth|😌 pray|😰 fists|😮 mouth|🤪 up|🙈 eyes|😜 wave|☺️ pray|😢 hold:hanky|🍰 hold:cake|😃 clap|😕 shrug|😏 chin|😎 thumb|😫 head|🎧 ears|😇 pray|😩 palm|🌸 hold:rose|👍 thumb|😑 cross|😴 -|🔥 fists|🤬 fist|😤 cross|🤩 cheeks|😅 head|👀 chin|💪 flex|😡 fists|🙂 thumb|😒 cross|🧐 hold:lens|🤓 one|🤔 chin|📈 hold:chart|😁 thumb|😬 fists|🏄 up|😯 mouth|🤫 shh|🥋 fists|🧘 pray|🍵 hold:cup|😄 clap|😖 head|💃 up|🤠 hat|😾 cross|😶 cross|🧊 cross|😐 cross|🌙 pray|🦊 drum|🤨 chin|😉 thumb|⚡ hold:bolt|😣 palm|😼 drum|📊 hold:chart|🎲 hold:die|💋 kiss|🕶️ cross|♟️ hold:pawn|🧠 one|✨ wave|🙃 shrug|👁️ one|🎓 one|☝️ one|🖋️ hold:pen|🕵️ hold:lens|📚 read:book|👸 chest|💎 hold:gem|👋 wave|😂 chest|🙌 up|👎 fist|😍 chest|😘 kiss|🤯 head|💀 -|🤑 hold:chip|🥺 pray|😈 drum|🥱 mouth|🤡 wave|💸 head|🕺 up|🪩 up|🎆 up|👑 pray|🚀 fist|🦈 fists|👻 cheeks|🦄 chest|🏆 hold:cup2|🍺 hold:beer|🥈 cross|😠 fists|❄️ cross|💅 chest|🎉 up|🛸 up|🌍 head|👽 one|🤖 up|🔌 head|🔋 hold:oil|🧪 hold:flask|🧟 fists|🎩 hat|🪶 hat|💥 head|🤥 hold:ball|📸 hold:phone|💔 hold:hanky|🤳 hold:phone|💡 up|🪫 palm|🔩 thumb|📉 head|🦜 up|⚓ fist|🗺️ hold:map|🧛 hold:juice|🧄 mouth|🦇 cross|👾 up|🐛 fists|💾 drum|🔎 hold:lens|🌫️ chin|🎻 chin|🐍 hold:mirror|🗿 cross|🐈 palm|🏺 chest|🌩️ fists|🦅 hold:bolt|🌹 hold:rose2|💼 hold:koffer|🧹 hold:besen|🍲 hold:kelle|🕯️ hold:kerze|🏛️ hold:adler`
    .split('|')
    .forEach(t => {
      const [e, h] = t.split(' ');
      const [a, b] = h.split(':');
      H[e] = (a === '-' ? '' : ' h-' + a) + (b ? ' p-' + b : '');
    });
  for (const e in M) M[e] += H[e] || '';
  // Temperament im Ruhezustand: [Ausschlag, Tempo]
  const T = { wild: [2.1, 0.6], leicht: [1.35, 0.85], ruhig: [0.7, 1.2], stein: [0.25, 1.6] },
    WHO = {};
  Object.entries({
    wild: 'baba raisputin toni bruno clara jonas emma kalle ines gelosi colombina petzow gladi grantus legio2',
    leicht: 'gond stella stroh gino boris legio1 casanova lisa susi chris paul heidi willi gerda leo',
    ruhig:
      'contessa zahl kasimir krahk ludmilla fjodor intrigus legio3 capot caesar otto fatima hans nina falk yuki aylin sophia kern sina blanche viktor max',
    stein: 'schrank moos sch_casanova sch_capot sch_baba sch_raisputin sch_caesar schatten rolf karl igor vera magnus ben'
  }).forEach(([k, l]) => l.split(' ').forEach(id => (WHO[id] = T[k])));
  // Zustände ohne Emoji. Je Temperament mehrere Varianten, jeder Bot behält seine
  const kind = id => Object.keys(T).find(k => WHO[id] === T[k]) || 'leicht',
    cls = t =>
      t
        .split(' ')
        .map((v, i) => (v === '-' ? '' : 'embxahg'[i] + '-' + v))
        .filter(Boolean)
        .join(' ');
  const STATE = {
    think: {
      wild: ['side tongue up - dance drum', 'roll think one - sway chin', 'wide think one sweat tilt head'],
      leicht: ['roll think one - tilt chin', 'side think one - lean chin', 'up think up - sway one'],
      ruhig: ['half think one - lean chin', 'down think flat - nod nose', 'side flat one - tilt chin'],
      stein: ['half flat flat - still cross', 'down flat flat - still nose', 'side flat - - still drum']
    },
    wait: {
      wild: ['side smile up - dance drum', 'roll grin - - sway drum', 'arc tongue up - tilt -'],
      leicht: ['side smile - - sway -', '- smile up - tilt drum', 'line smile - - sway pray'],
      ruhig: ['half flat - - lean -', '- rest - - nod -', 'side rest one - - drum'],
      stein: ['half flat - - still cross', '- flat flat - still cross', 'line flat - - still -']
    },
    talk: {
      wild: ['wide talk up - jump up', 'arc talk up - dance wave', 'wide talk angry - shake fist'],
      leicht: ['- talk up - nod shrug', '- talk up - tilt one', 'arc talk up blush sway chest'],
      ruhig: ['half talk one - lean one', '- talk - - nod shrug', 'line talk up - sway pray'],
      stein: ['half talk flat - still cross', '- talk flat - still one', 'side talk flat - still -']
    },
    wow: {
      wild: ['wide wow up steam jump head', 'wide laugh up - dance up', 'wide wob up sweat shake cheeks'],
      leicht: ['wide wow up - lean cheeks', 'wide grit up sweat tremble head', 'wide wow sad blush tilt mouth'],
      ruhig: ['wide flat up - still -', '- wow one - lean mouth', 'wide think one - tilt chin'],
      stein: ['- flat one - still cross', 'half flat one - lean -', 'side flat up - still cross']
    },
    check: {
      wild: ['arc grin up - nod knock'],
      leicht: ['- smile - - nod knock'],
      ruhig: ['half rest - - nod knock'],
      stein: ['half flat flat - still knock']
    },
    allin: {
      wild: ['wide laugh angry - jump push'],
      leicht: ['wide grin up sweat lean push'],
      ruhig: ['half smirk one - lean push'],
      stein: ['half flat angry - still push']
    },
    raise: {
      wild: ['wide grin angry - jump fist', 'angry grin angry - nod fists'],
      leicht: ['half smirk one - lean chin', '- smile up - nod one'],
      ruhig: ['half smirk one - lean drum', 'half flat one - still -'],
      stein: ['half flat flat - still cross', 'half flat angry - still -']
    },
    glad: {
      wild: ['arc grin up - jump thumb'],
      leicht: ['arc smile up blush nod thumb'],
      ruhig: ['arc smile - - nod thumb'],
      stein: ['half smirk - - nod thumb']
    },
    cheer: {
      wild: ['arc laugh up blush dance up'],
      leicht: ['arc laugh up blush dance up'],
      ruhig: ['arc laugh up - sway up'],
      stein: ['arc grin - - nod fist']
    },
    down: {
      wild: ['cross wob angry sweat shake head'],
      leicht: ['down sad sad sweat slump palm'],
      ruhig: ['line sad sad - slump palm'],
      stein: ['half sad flat - still cross']
    },
    hope: {
      wild: ['wide wob sad sweat tremble head'],
      leicht: ['wide wob sad blush sway pray'],
      ruhig: ['line wob sad - still pray'],
      stein: ['half flat sad - still pray']
    },
    fold: {
      wild: ['roll tongue up - tilt shrug'],
      leicht: ['down sad sad - slump shrug'],
      ruhig: ['line flat - - nod -'],
      stein: ['half flat flat - still -']
    }
  };
  // Körpersprache aus dem Steckbrief: so verrät sich, wer sich verrät
  const TELL = {
    otto: ['- flat flat - still', 'Wird ganz still, wenn er etwas Gutes hat'],
    gerda: ['arc smile up blush nod chest', 'Schmunzelt, wenn ein Bild auf dem Tisch liegt'],
    paul: ['arc grin up blush dance ears', 'Reibt sich die Hände, sobald ein Paar da ist'],
    heidi: ['wide smile up - still - tall', 'Setzt sich kerzengerade hin, wenn ein Ass fällt'],
    fatima: ['down sad sad tears slump hold:hanky', 'Jammert, wenn sie stark ist'],
    hans: ['line sad sad - slump palm low', 'Tut schwach, wenn er stark ist'],
    emma: ['star smile up blush jump clap', 'Die Fühler wackeln bei zwei gleichen Farben'],
    igor: ['line flat - - still pray bow', 'Verneigt sich vor starken Gegnern'],
    aylin: ['wide rest one - lean chin', 'Schaut dich an, nie die Karten'],
    jonas: ['arc grin up - sway -', 'Grinst, wenn er blufft. Und auch, wenn nicht'],
    sophia: ['line smirk - - sway -', 'Lächelt immer gleich'],
    karl: ['- rest up - still -', 'Seine Glühbirne leuchtet, wenn er etwas Gutes hat'],
    bruno: ['angry talk angry vein shake fist', 'Wird nach Niederlagen laut']
  };
  const tell = id =>
    TELL[id]
      ? (id === 'karl' ? 't-karl ' : '')
        + cls(TELL[id][0].replace(/:(\w+)/, ''))
        + (/:(\w+)/.test(TELL[id][0]) ? ' p-' + /:(\w+)/.exec(TELL[id][0])[1] : '')
      : '';
  const hash = t => [...String(t)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const face = e => M[e] || M[e + '\uFE0F'] || '',
    state = (id, k) => {
      const l = STATE[k] && STATE[k][kind(id)];
      return l ? cls(l[hash(id + k) % l.length]) : '';
    },
    TAKT = { 0.6: [0, 1.2, 4], 0.85: [1, 1.6, 5.4], 1.2: [3, 2.3, 7.6], 1.6: [4, 3, 10.2] },
    temper = id => {
      const [a, t] = WHO[id] || T.leicht,
        [k, b, h] = TAKT[t] || [2, 1.9, 6.4];
      return `--amp:${a};--t:${t};--lbn:lvB${k};--lbt:${b}s;--lhn:lvH${k};--lht:${h}s`;
    };
  // Blinzeln: ein Taktgeber für alle, statt einer Dauerbewegung je Auge
  if (root.document)
    setInterval(() => {
      if (document.hidden) return;
      const l = document.querySelectorAll('.fg');
      for (let n = Math.ceil(l.length / 14); n--;) {
        const f = l[Math.floor(Math.random() * l.length)];
        if (f) {
          f.classList.add('bl');
          setTimeout(() => f.classList.remove('bl'), 130);
        }
      }
    }, 300);
  const api = { face, state, temper, ALL: M, STATE, TELL, tell };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Mimik = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
