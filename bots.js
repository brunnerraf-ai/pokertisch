/* Die Kennungen (id) bleiben für immer gleich, auch wenn eine Figur ersetzt wird: Server, Sticker und Gedächtnis hängen daran.
   Seit 24.12. sind 14 Plätze neu besetzt (Aussehen in figuren.js), Spielwerte unverändert. Die 30 Bots: Werte, Steckbriefe und Entscheidungen. Kennt keine Anzeige.
   vpip  Anteil der Hände, die der Bot am 6er-Tisch spielt      pfr    davon der Anteil, den er vor dem Flop erhöht
   aggr  wie oft er nach dem Flop setzt oder erhöht             bluff  wie oft er blufft
   sticky wie ungern er aussteigt                               quirk  persönliche Marotten (siehe decide)
   level 1 Anfänger, 2 Leicht, 3 Mittel, 4 Stark, 5 Profi: bestimmt, wie genau er rechnet */
(function (root) {
  'use strict';
  const P = typeof module !== 'undefined' && module.exports ? require('./engine.js') : root.Poker;
  const LEVELS = ['', 'Anfänger', 'Leicht', 'Mittel', 'Stark', 'Profi'];
  const B = (id, name, level, vpip, pfr, aggr, bluff, sticky, quirk, type, flaw, tip, mood) => ({
    id,
    name,
    level,
    vpip,
    pfr,
    aggr,
    bluff,
    sticky,
    quirk: quirk.split(' '),
    type,
    flaw,
    tip,
    mood: mood.split(' ')
  });
  // mood: gewonnen, verloren, ohne Showdown gewonnen
  const BOTS = [
    B(
      'lisa',
      'Lisa',
      1,
      0.62,
      0.1,
      0.15,
      0.02,
      0.95,
      '',
      'Geht fast immer mit',
      'Callt viel zu viel',
      'Nie bluffen. Mit guten Händen groß setzen, sie bezahlt.',
      '🥳 😱 😊'
    ),
    B(
      'emma',
      'Zorp',
      1,
      0.5,
      0.15,
      0.2,
      0.04,
      0.78,
      'suited',
      'Alien vom Planeten Blorx',
      'Spielt jede Hand in einer Farbe',
      'Liegen drei gleiche Farben, wird es ernst. Sonst abkassieren.',
      '🛸 🌍 👽'
    ),
    B(
      'otto',
      'Otto',
      1,
      0.4,
      0.1,
      0.12,
      0.01,
      0.1,
      'scared',
      'Ängstlich',
      'Steigt bei großen Einsätzen aus',
      'Groß setzen, auch ohne Hand. Geht er mit, hat er etwas.',
      '😌 😰 😮'
    ),
    B(
      'toni',
      'Toni',
      1,
      0.82,
      0.55,
      0.8,
      0.45,
      0.75,
      '',
      'Chaot',
      'Setzt ohne Plan',
      'Geduldig auf ein gutes Paar warten und dann mitgehen.',
      '🤪 🙈 😜'
    ),
    B(
      'gerda',
      'Gerda',
      1,
      0.42,
      0.12,
      0.12,
      0.02,
      0.82,
      'paint',
      'Mag Bildkarten',
      'Spielt jede Dame und jeden König',
      'Liegen nur kleine Karten, hat sie meist nichts. Trotzdem nicht bluffen.',
      '☺️ 😢 🍰'
    ),
    B(
      'ben',
      'BEN-7',
      1,
      0.56,
      0.35,
      0.42,
      0.1,
      0.62,
      'small',
      'Roboter im Sparmodus',
      'Setzt immer nur das Minimum',
      'Seine kleinen Einsätze geben dir günstige Karten. Oft mitgehen.',
      '🤖 🔌 🔋'
    ),
    B(
      'paul',
      'Jekyll & Hyde',
      2,
      0.42,
      0.35,
      0.4,
      0.08,
      0.68,
      'pair',
      'Zwei Seelen, ein Stuhl',
      'Gibt kein Paar mehr her',
      'Mit zwei Paaren oder besser bis zum Ende setzen.',
      '🧪 🧟 🎩'
    ),
    B(
      'heidi',
      'Münchhausen',
      2,
      0.32,
      0.25,
      0.28,
      0.04,
      0.62,
      'ace',
      'Der Lügenbaron',
      'Spielt jedes Ass, auch schwache',
      'Liegt ein Ass, aufpassen. Dein Ass mit hoher Beikarte schlägt seines oft.',
      '🪶 💥 🤥'
    ),
    B(
      'rolf',
      'Rolf',
      2,
      0.12,
      0.45,
      0.3,
      0.01,
      0.5,
      '',
      'Der Fels',
      'Spielt fast nie',
      'Seine Blinds angreifen. Erhöht er selbst, sofort aussteigen.',
      '👍 😑 😴'
    ),
    B(
      'bruno',
      'Bruno',
      2,
      0.4,
      0.5,
      0.6,
      0.24,
      0.5,
      'tilt',
      'Hitzkopf',
      'Verliert nach großen Verlusten die Nerven',
      'Nach einem verlorenen Pot spielt er wild. Dann mit guten Händen warten.',
      '🔥 🤬 😤'
    ),
    B(
      'susi',
      'Roxy Skandal',
      2,
      0.52,
      0.15,
      0.25,
      0.08,
      0.22,
      '',
      'Gefallener Fernsehstar',
      'Schaut sich jeden Flop an und gibt dann auf',
      'Nach dem Flop setzen, sie steigt oft aus.',
      '📸 💔 🤳'
    ),
    B(
      'chris',
      'Chris',
      2,
      0.46,
      0.6,
      0.72,
      0.32,
      0.48,
      'big',
      'Angeber',
      'Setzt viel zu groß',
      'Hinter großen Einsätzen steckt oft Luft. Ein gutes Paar reicht zum Mitgehen.',
      '💪 😡 😎'
    ),
    B(
      'karl',
      'Frank Stein',
      3,
      0.24,
      0.5,
      0.45,
      0.06,
      0.48,
      '',
      'Zusammengenähtes Monster',
      'Leicht zu durchschauen',
      'Setzt er, hat er etwas. Checkt er, ist der Pot zu haben.',
      '💡 🪫 🔩'
    ),
    B(
      'nina',
      'Nina',
      3,
      0.24,
      0.6,
      0.5,
      0.1,
      0.36,
      '',
      'Rechnet alles aus',
      'Steigt aus, sobald die Zahlen nicht stimmen',
      'Setz den ganzen Pot. Dann stimmen ihre Pot Odds nicht mehr.',
      '🤓 🤔 📈'
    ),
    B(
      'jonas',
      'Rico Rendite',
      3,
      0.33,
      0.65,
      0.66,
      0.24,
      0.4,
      '',
      'Skandal-Chef',
      'Blufft zu oft',
      'Mit mittleren Paaren öfter mitgehen.',
      '🤑 📉 📈'
    ),
    B(
      'fatima',
      'Fatima',
      3,
      0.22,
      0.45,
      0.42,
      0.06,
      0.42,
      'trap',
      'Stellt Fallen',
      'Verpasst durch Checken viele Chips',
      'Checkt sie und erhöht dann, ist sie stark. Aussteigen.',
      '😌 😯 🤫'
    ),
    B(
      'igor',
      'Meister Takeo',
      3,
      0.17,
      0.75,
      0.66,
      0.1,
      0.45,
      '',
      'Stoischer Kampfkunst-Meister',
      'Zu wenige Hände',
      'Viel stehlen, aber seinen Erhöhungen glauben.',
      '🥋 🧘 🍵'
    ),
    B(
      'clara',
      "Käpt'n Rubina",
      3,
      0.34,
      0.5,
      0.5,
      0.16,
      0.52,
      '',
      'Piratin der sieben Meere',
      'Geht am Ende zu oft mit',
      'Am River mit guten Händen noch einmal setzen.',
      '🦜 ⚓ 🗺️'
    ),
    B(
      'willi',
      'Willi',
      4,
      0.38,
      0.75,
      0.84,
      0.38,
      0.5,
      '',
      'Aggressiver Cowboy',
      'Übertreibt es mit den Bluffs',
      'Nicht einschüchtern lassen. Mit guten Paaren mitgehen statt erhöhen.',
      '🤠 😾 😏'
    ),
    B(
      'max',
      'Graf Dracula',
      4,
      0.25,
      0.75,
      0.62,
      0.16,
      0.38,
      '',
      'Vampir aus Transsilvanien',
      'Gibt gegen Gegenwehr oft nach',
      'Ab und zu seine Einsätze erhöhen.',
      '🧛 🧄 🦇'
    ),
    B(
      'yuki',
      'Glitch',
      4,
      0.21,
      0.8,
      0.6,
      0.14,
      0.35,
      '',
      'Hackerin aus dem Jahr 2184',
      'Spielt wenige Hände',
      'Ihre Blinds stehlen. Bei Widerstand vorsichtig sein.',
      '👾 🐛 💾'
    ),
    B(
      'hans',
      'Hans',
      4,
      0.27,
      0.6,
      0.52,
      0.2,
      0.4,
      'trap',
      'Der alte Fuchs',
      'Spielt starke Hände manchmal zu langsam',
      'Checkt er auf gefährlichen Karten, lieber auch checken.',
      '🦊 🤨 😉'
    ),
    B(
      'ines',
      'Zeus',
      4,
      0.3,
      0.8,
      0.72,
      0.24,
      0.38,
      '',
      'Göttervater',
      'Setzt auch mit schwachen Händen weiter',
      'Starke Hände nur mitgehen und ihn weiter setzen lassen.',
      '⚡ 🌩️ 🦅'
    ),
    B(
      'falk',
      'Dr. Aßenmacher',
      4,
      0.34,
      0.7,
      0.8,
      0.32,
      0.5,
      'big tilt',
      'Statistik-Dozent an der LMU',
      'Liebt große Einsätze',
      'Geduld. Gegen ihn gewinnst du wenige, aber große Pots.',
      '📊 🎲 😎'
    ),
    B(
      'vera',
      'Vera',
      5,
      0.29,
      0.8,
      0.66,
      0.19,
      0.38,
      '',
      'Eiskalt',
      'Kaum Schwächen',
      'Nur gute Hände in guter Position gegen sie spielen.',
      '💋 🕶️ 😏'
    ),
    B(
      'viktor',
      'Sherlock Holmes',
      5,
      0.26,
      0.82,
      0.64,
      0.17,
      0.37,
      '',
      'Meisterdetektiv',
      'Blufft etwas zu selten',
      'Setzt er am River groß, meistens glauben.',
      '🔎 🌫️ 🎻'
    ),
    B(
      'aylin',
      'Medusa',
      5,
      0.32,
      0.8,
      0.7,
      0.22,
      0.38,
      '',
      'Blick aus Stein',
      'Spielt ein paar Hände zu viel',
      'Wechsel oft dein Spiel, sie merkt sich, wie aggressiv du bist.',
      '🐍 💔 🗿'
    ),
    B(
      'kern',
      'Prof. Waldinger',
      5,
      0.26,
      0.75,
      0.6,
      0.16,
      0.36,
      '',
      'VWL-Professor an der LMU',
      'Sehr berechenbar, nur eben richtig',
      'Kleine Pots spielen und auf starke Hände warten.',
      '🎓 📈 ☝️'
    ),
    B(
      'leo',
      'Henry Vale',
      5,
      0.34,
      0.82,
      0.76,
      0.25,
      0.4,
      '',
      'Krimiautor auf Recherche',
      'Riskiert manchmal zu viel',
      'Mit starken Händen in die Falle locken.',
      '🖋️ 🕵️ 📚'
    ),
    B(
      'sophia',
      'Kleopatra',
      5,
      0.3,
      0.8,
      0.68,
      0.2,
      0.38,
      'trap',
      'Königin vom Nil',
      'Fast keine',
      'Die härteste Gegnerin. Vermeide große Pots ohne Spitzenhand.',
      '👸 🐈 🏺'
    )
  ];
  // Fünf Bosse, je Einsatzstufe einer, nur im Duell
  const BOSSES = [
    B(
      'kalle',
      'Kalle',
      3,
      0.42,
      0.55,
      0.6,
      0.2,
      0.55,
      'big',
      'König der Kneipe',
      'Setzt gern zu groß',
      'Geduld. Mit einem guten Paar seine großen Einsätze bezahlen.',
      '🍺 😤 😁'
    ),
    B(
      'sina',
      'Sina',
      4,
      0.34,
      0.75,
      0.66,
      0.2,
      0.4,
      'trap',
      'Die Silberfüchsin',
      'Checkt starke Hände',
      'Erhöht sie nach einem Check, lieber aussteigen.',
      '🥈 😒 🤫'
    ),
    B(
      'aurelio',
      'Aurelio',
      5,
      0.36,
      0.8,
      0.74,
      0.26,
      0.42,
      '',
      'Herr des Goldes',
      'Blufft etwas zu oft',
      'Mittlere Paare nicht zu schnell aufgeben.',
      '🏆 😠 😌'
    ),
    B(
      'blanche',
      'Blanche',
      5,
      0.3,
      0.82,
      0.68,
      0.18,
      0.36,
      '',
      'Madame Platin',
      'Gibt gegen Druck manchmal nach',
      'Ab und zu erhöhen, wenn sie klein setzt.',
      '❄️ 😑 💅'
    ),
    B(
      'magnus',
      'Magnus',
      5,
      0.34,
      0.84,
      0.76,
      0.22,
      0.38,
      'trap',
      'Der Diamantkönig',
      'Man sagt, er habe keine',
      'Kleine Pots spielen und auf die Spitzenhand warten.',
      '💎 😶 👑'
    )
  ];
  /* Die sechs Nachtgäste: Bosse der geheimen Runde. Wer einen besiegt, darf ihn danach selbst an den Tisch holen (nacht.js).
     Jeder hat eigene Züge nach dem Flop, siehe ZUG */
  const NACHT = [
    B(
      'casanova',
      'Casanova',
      5,
      0.44,
      0.72,
      0.72,
      0.3,
      0.3,
      'flirt',
      'Der Herzensbrecher',
      'Beim Turn ist er meistens schon weg',
      'Geh beim Flop mit. Setzt er beim Turn nicht weiter, gehört der Pot dir.',
      '🌹 😘 😏'
    ),
    B(
      'capot',
      'Al Capot',
      5,
      0.36,
      0.8,
      0.8,
      0.3,
      0.4,
      'polar',
      'Boss der Unterwelt',
      'Klein gesetzt heißt schwach',
      'Setzt er klein, dann erhöhe. Riesige Einsätze bezahlst du nur mit zwei Paaren oder besser.',
      '💼 😠 😎'
    ),
    B(
      'baba',
      'Baba Jaga',
      5,
      0.46,
      0.45,
      0.62,
      0.16,
      0.46,
      'hexe',
      'Die Hexe im Hühnerbeinhaus',
      'Zahlt für Straßen und Flushes jeden Preis',
      'Mach es ihr teuer, solange ihr noch eine Karte fehlt. Kommt die Karte an, leg weg.',
      '🧹 😈 🍲'
    ),
    B(
      'raisputin',
      'Raisputin',
      5,
      0.72,
      0.86,
      0.9,
      0.46,
      0.52,
      'irre',
      'Der unsterbliche Mönch',
      'Erhöht mit fast allem',
      'Lass dich nicht wegdrücken. Mit einem guten Paar gehst du einfach mit.',
      '👁️ 😈 🕯️'
    ),
    B(
      'caesar',
      'Cäsar',
      5,
      0.4,
      0.86,
      0.82,
      0.3,
      0.36,
      'legion',
      'Der Imperator',
      'Hört nie auf zu setzen',
      'Er setzt jede Runde weiter, auch ohne etwas. Mit einem ordentlichen Paar bleibst du bis zum Ende dabei.',
      '🏛️ 😠 👑'
    ),
    B(
      'schatten',
      'Der Schatten',
      5,
      0.35,
      0.84,
      0.74,
      0.25,
      0.38,
      'trap spiegel',
      'Dein Spiegelbild',
      'Rechnet mit dem, was du immer machst',
      'Spiel heute anders als sonst. Er kennt nur deine Gewohnheiten.',
      '🌑 😶 😈'
    )
  ];
  NACHT.forEach(b => (b.nacht = true));
  /* Das Gefolge der sechs Bosse: gibt es nur in der geheimen Runde. Jeder spielt oft so wie sein Boss (oft = Anteil der Züge nach dem Flop, siehe ZUG).
     Wer beim Gefolge aufpasst, kennt den Boss schon, bevor er kommt. Mit harden wird hier nichts mehr verändert */
  const G = (id, boss, oft, ...w) => Object.assign(B(id, w[0], 5, ...w.slice(1)), { gefolge: boss, oft });
  const GEFOLGE = [
    // Casanova: Venedig
    G(
      'gond',
      'casanova',
      0.35,
      'Gondoliere Enzo',
      0.38,
      0.6,
      0.55,
      0.12,
      0.56,
      '',
      'Singt, rudert, zahlt',
      'Rudert jeden Pot zu Ende',
      'Blufft man ihn, singt er einfach weiter. Setz deine guten Hände groß.',
      '🎶 😭 😉'
    ),
    G(
      'colombina',
      'casanova',
      0.5,
      'Colombina',
      0.38,
      0.74,
      0.76,
      0.32,
      0.38,
      '',
      'Spielt jede Rolle',
      'Blufft am liebsten am Flop',
      'Am Flop übertreibt sie gern. Bleib mit einem Paar dabei.',
      '🎭 😱 😜'
    ),
    G(
      'contessa',
      'casanova',
      0.3,
      'Contessa Rosalba',
      0.27,
      0.78,
      0.62,
      0.14,
      0.35,
      'trap',
      'Vornehm und gefährlich',
      'Tut gelangweilt, wenn sie stark ist',
      'Checkt sie und zahlt dann, hat sie meistens etwas Gutes.',
      '🥂 😒 😌'
    ),
    G(
      'gelosi',
      'casanova',
      0.25,
      'Signor Gelosi',
      0.35,
      0.84,
      0.86,
      0.28,
      0.48,
      '',
      'Der eifersüchtige Ehemann',
      'Sieht überall Verrat und erhöht dagegen',
      'Er erhöht aus Wut. Mit guten Karten lässt du ihn einfach machen.',
      '😤 🤬 😏'
    ),
    // Al Capot: Chicago
    G(
      'gino',
      'capot',
      0.4,
      'Blumen-Gino',
      0.38,
      0.64,
      0.62,
      0.2,
      0.46,
      '',
      'Liefert Blumen. Und anderes',
      'Kleine Einsätze sind bei ihm fast immer schwach',
      'Setzt er klein, dann erhöhe.',
      '🌷 😰 😏'
    ),
    G(
      'stella',
      'capot',
      0.5,
      'Stella Swing',
      0.34,
      0.78,
      0.74,
      0.3,
      0.38,
      '',
      'Sängerin im Keller',
      'Große Auftritte, manchmal ohne Text',
      'Ihre riesigen Einsätze sind Monster oder gar nichts. Warte auf eine gute Hand.',
      '🎤 😤 💋'
    ),
    G(
      'schrank',
      'capot',
      0.3,
      'Der Schrank',
      0.22,
      0.74,
      0.74,
      0.06,
      0.48,
      '',
      'Leibwächter',
      'Setzt nur, wenn er etwas hat',
      'Setzt er groß, leg weg. Setzt er gar nicht, nimm den Pot.',
      '😐 😑 👊'
    ),
    G(
      'zahl',
      'capot',
      0.45,
      'Zahlen-Ede',
      0.27,
      0.8,
      0.62,
      0.16,
      0.36,
      '',
      'Führt zwei Bücher',
      'Bezahlt nur, was sich rechnet',
      'Setz so viel, dass die Rechnung für ihn nicht mehr aufgeht.',
      '🧮 😓 🤓'
    ),
    // Baba Jaga: der Wald
    G(
      'stroh',
      'baba',
      0.4,
      'Strohkopf',
      0.44,
      0.45,
      0.5,
      0.12,
      0.58,
      '',
      'Vogelscheuche',
      'Hat keinen Kopf für Quoten',
      'Nicht bluffen. Er zahlt, weil er vergessen hat, dass man aussteigen darf.',
      '🌾 😵 😁'
    ),
    G(
      'kasimir',
      'baba',
      0.4,
      'Kater Kasimir',
      0.3,
      0.7,
      0.66,
      0.24,
      0.36,
      'trap',
      'Neun Leben, keine Reue',
      'Spielt gern mit seiner Beute',
      'Wird er ganz ruhig, liegt er auf der Lauer.',
      '🐾 😾 😼'
    ),
    G(
      'moos',
      'baba',
      0.6,
      'Moosbart',
      0.36,
      0.55,
      0.56,
      0.12,
      0.48,
      '',
      'Waldgeist',
      'Wartet geduldig auf jede Straße',
      'Mach es ihm teuer, solange ihm noch eine Karte fehlt.',
      '🍄 🍂 🌳'
    ),
    G(
      'krahk',
      'baba',
      0.4,
      'Krahk der Rabe',
      0.28,
      0.82,
      0.72,
      0.2,
      0.36,
      '',
      'Hütet den Schlüssel zum Haus',
      'Nimmt alles, was glänzt',
      'Er greift nach großen Pots. Gib ihm keinen umsonst.',
      '🐦 😤 🗝️'
    ),
    // Raisputin: der Winterpalast
    G(
      'ludmilla',
      'raisputin',
      0.22,
      'Hofdame Ludmilla',
      0.3,
      0.78,
      0.68,
      0.24,
      0.36,
      'trap',
      'Schenkt den Tee ein',
      'Lächelt, bevor es bitter wird',
      'Ist sie nett zu dir, hat sie etwas in der Hand.',
      '🍵 😒 😇'
    ),
    G(
      'fjodor',
      'raisputin',
      0.22,
      'Bruder Fjodor',
      0.27,
      0.7,
      0.6,
      0.14,
      0.42,
      '',
      'Der Mönch mit der Kerze',
      'Glaubt an gute Karten, nicht an Bluffs',
      'Setzt er zweimal hintereinander, glaub ihm.',
      '🕯️ 😟 🙏'
    ),
    G(
      'petzow',
      'raisputin',
      0.3,
      'Tanzbär Petzow',
      0.46,
      0.58,
      0.62,
      0.2,
      0.56,
      '',
      'Tanzt seit der Hypnose',
      'Geht zu oft mit',
      'Mit guten Karten setzen, setzen, setzen. Bluffs versteht er nicht.',
      '🐻 😿 🕺'
    ),
    G(
      'boris',
      'raisputin',
      0.35,
      'Gardist Boris',
      0.34,
      0.85,
      0.84,
      0.26,
      0.44,
      '',
      'Leibgarde',
      'Kennt nur eine Richtung: vorwärts',
      'Er drückt immer. Such dir eine gute Hand und halt dagegen.',
      '💂 😠 🎖️'
    ),
    // Cäsar: die Legion
    G(
      'legio1',
      'caesar',
      0.45,
      'Legionär Primus',
      0.3,
      0.8,
      0.7,
      0.16,
      0.42,
      '',
      'Erste Reihe',
      'Setzt weiter, weil der Befehl so lautet',
      'Er marschiert jede Runde vorwärts. Mit einem guten Paar bleibst du stehen.',
      '🛡️ 😣 😤'
    ),
    G(
      'legio2',
      'caesar',
      0.45,
      'Legionär Secundus',
      0.36,
      0.74,
      0.68,
      0.22,
      0.46,
      '',
      'Zweite Reihe',
      'Will unbedingt auch mal nach vorn',
      'Er übertreibt gern. Bezahl ihn mit ordentlichen Karten.',
      '🥁 😵 🤗'
    ),
    G(
      'legio3',
      'caesar',
      0.45,
      'Legionär Tertius',
      0.27,
      0.82,
      0.72,
      0.18,
      0.38,
      '',
      'Dritte Reihe, bester Überblick',
      'Hört am River nicht rechtzeitig auf',
      'Checke starke Hände zu ihm, er setzt sie für dich.',
      '⚔️ 😑 😏'
    ),
    G(
      'gladi',
      'caesar',
      0.35,
      'Gladiator Brutalo',
      0.4,
      0.84,
      0.88,
      0.32,
      0.5,
      '',
      'Liebling der Arena',
      'Spielt für das Publikum',
      'Er will große Pots. Gib ihm einen, wenn du gut bist.',
      '💪 🤕 🏟️'
    ),
    G(
      'intrigus',
      'caesar',
      0.35,
      'Senator Intrigus',
      0.27,
      0.78,
      0.64,
      0.22,
      0.35,
      'trap',
      'Lächelt mit Messer',
      'Lässt andere die Arbeit machen',
      'Checkt er freundlich, liegt der Dolch schon bereit.',
      '🍇 😒 🗡️'
    ),
    G(
      'grantus',
      'caesar',
      0.5,
      'Zenturio Grantus',
      0.3,
      0.86,
      0.8,
      0.2,
      0.4,
      '',
      'Brüllt die Befehle',
      'Rückzug kennt er nicht',
      'Er setzt Flop, Turn und River. Warte mit einer guten Hand bis zum Schluss.',
      '🎖️ 😡 🛡️'
    )
  ];
  /* Im letzten Kapitel kommen die fünf Bosse als Schatten zurück: gleiche Werte, aber sie spielen nicht jeden Zug wie das Original */
  const SCHATTEN = {
    casanova: 'Casanovas Schatten',
    capot: 'Capots Schatten',
    baba: 'Babas Schatten',
    raisputin: 'Raisputins Schatten',
    caesar: 'Cäsars Schatten'
  };
  for (const id in SCHATTEN) {
    const v = NACHT.find(b => b.id === id);
    GEFOLGE.push(
      Object.assign({}, v, {
        id: 'sch_' + id,
        name: SCHATTEN[id],
        nacht: false,
        gefolge: id,
        oft: 0.7,
        type: 'Hat dir das Original nie verziehen',
        mood: ['🌑', '😶', '😈']
      })
    );
  }
  const byId = Object.fromEntries(BOTS.concat(BOSSES, NACHT, GEFOLGE).map(b => [b.id, b]));

  /* Starthände von stark nach schwach (Simulation gegen 1 und gegen 4 Gegner) */
  const ORDER =
    'AA KK QQ JJ TT AKs 99 AQs AJs KQs 88 AKo ATs AQo KJs KTs KQo QJs AJo A9s ATo 77 QTs A8s KJo JTs A7s K9s KTo QJo 66 Q9s A6s A4s A9o QTo A5s K8s J9s A3s K9o JTo K7s Q8s T9s A8o A2s 55 K6s A7o J8s K5s Q9o A6o A5o T8s Q7s A4o J9o K4s 98s T9o J7s 44 K3s Q6s A3o K8o K7o Q8o K2s Q5s A2o T7s 97s Q4s 87s J8o J6s Q3s K6o 33 J5s K5o T8o T6s Q2s 86s K4o 96s J4s 98o 76s K3o Q6o Q7o J7o 22 65s 75s T7o J2s 87o J3s T5s 85s 95s Q5o K2o 97o T4s T3s Q4o 54s Q3o T6o J6o 84s 94s 64s T2s J5o Q2o 74s 93s J4o 86o 96o 76o 53s 92s J3o T5o 73s 63s T4o J2o 65o 95o 75o 43s 83s 52s 82s 85o T3o 42s 62s 64o 72s 54o T2o 84o 94o 32s 74o 93o 92o 53o 73o 63o 83o 43o 82o 52o 42o 62o 32o 72o'.split(
      ' '
    );
  const PCT = {};
  let sum = 0;
  for (const h of ORDER) {
    const n = h.length === 2 ? 6 : h[2] === 's' ? 4 : 12;
    PCT[h] = (sum + n / 2) / 1326;
    sum += n;
  }
  const T = '23456789TJQKA';
  function percentile(hole) {
    // 0 = beste, 1 = schlechteste Starthand
    let a = hole[0] >> 2,
      b = hole[1] >> 2;
    if (a < b) [a, b] = [b, a];
    return PCT[T[a] + T[b] + (a === b ? '' : (hole[0] & 3) === (hole[1] & 3) ? 's' : 'o')];
  }
  // Je weniger Spieler, desto mehr Hände sind spielbar
  const WIDTH = [0, 0, 2.1, 1.6, 1.32, 1.14, 1, 0.92, 0.86, 0.8, 0.75];
  const NOISE = [0, 0.13, 0.09, 0.06, 0.04, 0],
    ITER = [0, 50, 90, 150, 250, 700],
    POS = [0, 0, 0, 0.4, 0.7, 1],
    RESPECT = [0, 0, 0.02, 0.045, 0.07, 0.085];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  // Geheime Runde: derselbe Charakter, aber er hat dazugelernt. Die gröbsten Schwächen sind weg, der Stil bleibt erkennbar
  const HARD = {},
    mixIn = (x, y) => Math.round((x * 0.4 + y * 0.6) * 1000) / 1000;
  const harden = b =>
    ((b.nacht || b.gefolge) && b)
    || HARD[b.id]
    || (HARD[b.id] = Object.assign({}, b, {
      level: 5,
      vpip: mixIn(b.vpip, 0.3),
      pfr: mixIn(b.pfr, 0.8),
      aggr: mixIn(b.aggr, 0.7),
      bluff: mixIn(b.bluff, 0.21),
      sticky: mixIn(b.sticky, 0.38),
      quirk: b.quirk.filter(q => q === 'trap')
    }));

  // Fehlt noch eine Karte zu Straße oder Flush, an der die eigenen Karten beteiligt sind?
  function zieht(hole, board) {
    const all = hole.concat(board),
      suits = [0, 0, 0, 0];
    all.forEach(c => suits[c & 3]++);
    if (hole.some(c => suits[c & 3] === 4)) return true;
    if (P.category(P.evaluate(all)) >= 4) return false;
    for (let r = 0; r < 13; r++) {
      const c = [0, 1, 2, 3].map(q => (r << 2) | q).find(x => !all.includes(x));
      if (c !== undefined && P.category(P.evaluate(all.concat(c))) === 4 && !(board.length === 4 && P.category(P.evaluate(board.concat(c))) === 4))
        return true;
    }
    return false;
  }
  /* Eigene Züge der Nachtgäste nach dem Flop. x = {v, s, me, eq, cat, fair, value, odds, river, size, n, r, bet(f), CALL, CHECK, give}. null heißt: spielt wie üblich */
  const ZUG = {
    // Verspricht beim Flop alles, danach bleibt er nur, wenn er wirklich etwas hat
    casanova({ v, eq, value, odds, n, r, bet, CALL, CHECK, give }) {
      const flop = v.street === 'flop',
        echt = eq > value + 0.06;
      if (!v.toCall) return flop ? (r() < (n > 1 ? 0.65 : 0.92) ? bet(0.5 + 0.2 * r()) : CHECK) : echt && r() < 0.82 ? bet(0.65) : CHECK;
      if (eq > value + 0.22 && v.canRaise && r() < 0.6) return bet(0.8);
      return eq >= odds + (flop ? -0.06 : 0.08) ? CALL : give;
    },
    // Riesig mit einem Monster oder mit nichts, klein mit allem dazwischen
    capot({ v, eq, fair, n, r, river, bet, CHECK }) {
      if (!v.toCall) {
        if (eq > 0.8) return r() < 0.86 ? bet(1.4 + 0.7 * r()) : CHECK;
        if (eq < fair * 0.72) return r() < (n > 1 ? 0.12 : 0.36) ? bet(1.4 + 0.7 * r()) : CHECK;
        return r() < 0.42 ? bet(0.28) : CHECK;
      }
      if (eq > 0.87 && v.canRaise) return bet(1.5);
      if (eq < 0.3 && n === 1 && !river && v.canRaise && r() < 0.1) return bet(1.4);
      return null;
    },
    // Wartet auf Straßen und Flushes. Ist die Hand fertig, wird es laut
    baba({ v, cat, r, river, odds, eq, bet, CALL, CHECK, give }) {
      if (cat >= 4) return v.toCall && (!v.canRaise || r() > 0.7) ? CALL : bet(0.95);
      if (river || !zieht(v.hole, v.board)) return null;
      if (!v.toCall) return r() < 0.35 ? bet(0.45) : CHECK;
      return v.toCall < v.chips * 0.5 || eq >= odds || r() < 0.45 ? CALL : give;
    },
    // Druck, Druck, Druck. Nach drei Erhöhungen in einer Hand zählt auch für ihn das Blatt
    raisputin({ v, me, eq, fair, odds, r, n, bet, CALL, CHECK, give }) {
      const wild = (me.hits || 0) < 3 && v.canRaise;
      if (!v.toCall) return wild && r() < (n > 1 ? 0.55 : eq < fair * 0.6 ? 0.55 : 0.82) ? bet(0.5 + 0.5 * r()) : CHECK;
      if (wild && (eq > 0.62 || r() < 0.16)) return bet(0.8);
      return eq >= odds - 0.03 ? CALL : give;
    },
    // Kam, sah, erhöhte: wer nicht gegen ihn setzt, bekommt in jeder Runde den nächsten Einsatz
    caesar({ v, n, r, eq, fair, bet, CHECK }) {
      if (v.toCall) return null;
      const [oft, wieviel] = { flop: [0.85, 0.6], turn: [0.72, 0.7], river: [0.5, 0.8] }[v.street];
      return r() < oft * (n > 1 ? 0.6 : 1) * (eq < fair * 0.5 && v.street === 'river' ? 0.75 : 1) ? bet(wieviel) : CHECK;
    },
    // In einer Spiegelhand haben beide dasselbe Blatt. Er weiß das und spielt auf deine Nerven
    schatten({ s, v, r, size, bet, CALL, CHECK, give }) {
      if (!(s.nacht && s.nacht.spiegel === s.handNo)) return null;
      if (!v.toCall) return r() < 0.6 ? bet(0.9) : CHECK;
      if (v.canRaise && r() < 0.22) return bet(1);
      return size > 1.1 && r() < 0.45 ? give : CALL;
    }
  };

  function decide(s, id) {
    const b0 = byId[id || s.players[s.toAct].id] || byId.karl,
      b = s.hard ? harden(b0) : b0,
      v = P.botView(s),
      r = P.rnd,
      q = k => b.quirk.includes(k);
    const hot = q('tilt') && v.tilt > 0,
      n = Math.max(1, v.nOpp),
      bb = v.bigBlind;
    let aggr = b.aggr,
      bluff = b.bluff,
      sticky = b.sticky,
      vpip = b.vpip;
    if (hot) {
      aggr = Math.min(0.92, aggr + 0.25);
      bluff = Math.min(0.55, bluff + 0.25);
      sticky += 0.25;
      vpip = Math.min(0.8, vpip * 1.7);
    }
    const CHECK = { type: 'check' },
      CALL = { type: 'call' },
      give = v.toCall > 0 ? { type: 'fold' } : CHECK,
      stay = v.toCall > 0 ? CALL : CHECK;
    const raiseTo = t => {
      if (!v.canRaise) return stay;
      const step = Math.max(1, bb / 2);
      t = Math.round(t / step) * step;
      if (q('small')) t = v.minRaiseTo;
      if (t >= v.maxRaiseTo * 0.75) t = v.maxRaiseTo;
      return { type: 'raise', amount: Math.floor(clamp(t, v.minRaiseTo, v.maxRaiseTo)) };
    };
    const potRaise = f => raiseTo(v.currentBet + (v.pot + v.toCall) * f * (q('big') ? 1.7 : 1));
    // Starke Bots merken sich, wer zu viel mitgeht: weniger Bluffs, mehr und größere Einsätze mit guten Händen
    /* Langzeitgedächtnis (s.know aus memory.js): was dieser Bot über dich gelernt hat, solange du in der Hand bist */
    const K = s.know && s.know[b.id],
      me = s.players[0],
      on = K && me && s.toAct !== 0 && !me.folded;
    let paid = 0;
    if (on) {
      const w = K.w / n,
        up = (x, a, z) => clamp((x - a) / (z - a), 0, 1),
        folds = up(K.fold, 0.5, 0.75) * w,
        calls = up(0.42 - K.fold, 0, 0.22) * w;
      bluff = Math.min(0.6, bluff + 0.4 * folds) * (1 - 0.75 * calls);
      paid = calls;
      sticky += 0.16 * up(K.raise, 0.32, 0.55) * w;
      if (v.toCall > 0 && me.bet === s.currentBet && me.aggr > 0) sticky -= 0.2 * up(0.2 - K.raise, 0, 0.12) * w;
      sticky = clamp(sticky, 0.02, 0.98);
      if (K.feel < 0) aggr = Math.min(0.95, aggr + 0.05);
      else if (K.feel > 0) bluff *= 0.85; // Rivalen drücken etwas mehr, Freunde bluffen dich seltener
    }
    const read0 = b.level >= 4 ? clamp((v.oppCalls - 0.22) * 4, 0, 1) * (b.level === 5 ? 1 : 0.4) : 0,
      read = Math.max(read0, paid);
    bluff *= 1 - 0.8 * read0;
    const noise = (r() + r() - 1) * NOISE[b.level];
    /* Andere Spiele (modi.js): gleiche Entscheidungen, aber die Stärke der Hand kommt von dort. Beim Stirnpoker kennt der Bot seine eigenen Karten nicht, hand ist dann irgendetwas Unauffälliges */
    const art = P.art && P.art(s),
      blick = art ? P.blick(s, s.toAct, ITER[b.level]) : null,
      hand = art && art.dunkel ? [17, 30] : v.hole;

    if (v.street === 'preflop') {
      let p = (art ? blick.p : percentile(v.hole)) + noise;
      if (art && art.praemie && Math.max(hand[0] >> 2, hand[1] >> 2) === 5 && Math.min(hand[0] >> 2, hand[1] >> 2) === 0)
        p = Math.min(p, r() < 0.3 + bluff ? 0.06 : 0.3); // Sieben-Zwei lohnt den Bluff
      const plain = p;
      const [x, y] = hand,
        hi = Math.max(x, y) >> 2,
        same = (x & 3) === (y & 3);
      if (q('suited') && same) p -= 0.35;
      if (q('paint') && hi >= 10) p -= 0.3;
      if (q('ace') && hi === 12) p -= 0.3;
      if (q('pair') && x >> 2 === y >> 2) p -= 0.2;
      if (q('hexe')) p -= (same ? 0.16 : 0) + (x >> 2 !== y >> 2 && Math.abs((x >> 2) - (y >> 2)) < 3 ? 0.12 : 0);
      if (q('spiegel') && s.nacht && s.nacht.spiegel === s.handNo) p = Math.min(p, r() < 0.7 ? 0.12 : 0.4);
      const pos = 1 + POS[b.level] * (v.position - 0.5) * 0.7;
      const open = Math.min(0.96, vpip * WIDTH[Math.min(10, v.dealt)] * pos),
        lift = open * b.pfr,
        level = v.currentBet / bb;
      const short = b.level >= 3 && v.chips / bb <= 11;
      if (level <= 1) {
        if (short) return p < open * 0.85 ? raiseTo(v.maxRaiseTo) : give;
        if (plain < lift) return raiseTo(bb * ((q('big') ? 4.5 : b.level >= 4 ? 2.5 : 3) + Math.max(0, (v.pot - 1.5 * bb) / bb)));
        if (p < open) return stay;
        return v.toCall > 0 && v.toCall <= bb / 2 && p < open * 1.35 ? CALL : give;
      }
      // Jemand hat erhöht: je höher, desto besser muss die Hand sein
      const shrink = Math.pow(3 / Math.max(3, level), 0.75 * (1.15 - 0.75 * sticky)),
        keep = open * clamp(0.42 + 0.62 * sticky, 0.3, 0.98) * shrink;
      const again = Math.max(0.012, lift * (0.1 + 0.2 * aggr)) * Math.pow(3 / Math.max(3, level), 0.6);
      const price = v.toCall / (v.pot + v.toCall);
      if (q('scared') && v.toCall > bb * 4 && p > 0.05) return give;
      if (short && p < open * 0.5) return raiseTo(v.maxRaiseTo);
      if (p < again && level < 45) return raiseTo(v.currentBet * (level < 4 ? 3 : 2.4));
      if (q('irre') && level < 14 && p < open && r() < 0.3) return raiseTo(v.currentBet * 2.6);
      if (b.level >= 4 && level <= 4 && n <= 2 && v.position > 0.6 && r() < bluff * 0.15) return raiseTo(v.currentBet * 3);
      if (v.toCall > v.chips * 0.35) return p < Math.max(0.03, keep * 0.8) ? CALL : give;
      if (p < keep || (price < 0.16 && p < open)) return CALL;
      return give;
    }

    /* Nach dem Flop: Gewinnchance gegen zufällige Hände, gute Bots trauen großen Einsätzen mehr zu */
    const cat = art ? (art.dunkel ? 0 : P.category(P.roh(s, P.wert(s, v.hole, v.board)))) : P.category(P.evaluate(v.hole.concat(v.board)));
    let eq = (art ? blick.eq : P.equity(v.hole, v.board, n, ITER[b.level])) + noise * 0.9;
    if (q('pair') && cat >= 1) eq += 0.1;
    const fair = 1 / (n + 1),
      value = fair + (1 - fair) * (0.3 - 0.07 * read),
      odds = v.toCall / (v.pot + v.toCall),
      river = v.street === 'river',
      size = v.toCall / Math.max(1, v.pot - v.toCall);
    if (v.toCall > 0) eq -= RESPECT[b.level] * Math.min(1.6, size + 0.4) * (v.oppAggression > 0.4 ? 0.5 : v.oppAggression < 0.16 ? 1.5 : 1);
    if (!art && (b.nacht || (b.gefolge && r() < b.oft))) {
      const zug = ZUG[b.gefolge || b.id]({
        v,
        s,
        me: s.players[s.toAct],
        eq,
        cat,
        fair,
        value,
        odds,
        river,
        size,
        n,
        r,
        bet: f => raiseTo(v.currentBet + (v.pot + v.toCall) * f),
        CALL,
        CHECK,
        give
      });
      if (zug) return zug;
    }
    if (v.toCall === 0) {
      if (eq > value) {
        if (q('trap') && eq > 0.78 && !river && r() < 0.6) return CHECK;
        return r() < 0.3 + 0.75 * aggr ? potRaise(clamp(0.42 + 0.25 * read + (eq - value) * 0.9, 0.4, 1.1)) : CHECK;
      }
      const many = n === 1 ? 1 : n === 2 ? 0.55 : 0.12;
      if (!river && eq > fair * 0.8 && r() < bluff * 1.1 * Math.max(0.4, many)) return potRaise(0.5); // Semi-Bluff
      return r() < bluff * many * (b.level >= 4 && v.position < 0.5 ? 0.6 : 1) ? potRaise(b.level >= 4 ? 0.6 : 0.5 + r() * 0.5) : CHECK;
    }
    if (q('scared') && size > 0.55 && eq < 0.82) return give;
    if (q('trap') && eq > 0.78 && v.canRaise && r() < 0.75) return potRaise(0.9);
    const spr = v.currentBet > bb * 30 ? 0.1 : 0;
    if (eq > value + 0.2 - aggr * 0.06 + spr && r() < 0.1 + 0.75 * aggr) return potRaise(eq > 0.85 ? 1 : 0.75);
    const margin = 0.1 - sticky * 0.34 + (b.level >= 4 ? 0.03 : 0) - (river ? 0 : 0.025);
    if (eq >= odds + margin) return CALL;
    if (n === 1 && !river && v.chips > v.toCall * 3 && r() < bluff * 0.22) return potRaise(0.8);
    return give;
  }
  const api = { BOTS, BOSSES, NACHT, GEFOLGE, LEVELS, byId, harden, decide, percentile, WIDTH, ORDER };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Bots = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
