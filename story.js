/* Lern-Story: 30 Level vom Anfänger bis zum Profi. Kennt keine Anzeige.
   Level: foes Gegner, stack in Big Blinds, deal passende Karten, seat eigener Platz, count welche Entscheidungen zählen,
   goal {count: n} | {pots: n} | {duel: Hände}, pass nötige Genauigkeit, help 'tipp' | 'after' | 'end' */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker,
    B = node ? require('./bots.js') : root.Bots,
    C = node ? require('./coach.js') : root.Coach,
    N = node ? require('./nacht.js') : root.Nacht;
  const CHAPTERS = [
    ['Am Küchentisch', 'Anfänger'],
    ['Die Kneipenliga', 'Leicht'],
    ['Das Stadtturnier', 'Mittel'],
    ['Im Casino', 'Stark'],
    ['Das Weltfinale', 'Profi'],
    ['Die Akademie', 'Meister']
  ].map(([name, rank], i) => ({ id: i, name, rank }));
  const post = r => r.street !== 'preflop',
    pre = r => r.street === 'preflop',
    all = () => true;
  const COUNT = {
    all,
    pre,
    post,
    bets: r => post(r) && (r.type === 'raise' || r.want === 'raise'),
    price: r => post(r) && r.toCall > 0,
    draw: r => post(r) && r.street !== 'river' && r.outs >= 4,
    pay: r => r.toCall > 0,
    free: r => post(r) && !r.toCall,
    raised: r => pre(r) && !r.open,
    river: r => r.street === 'river',
    sized: r => post(r) && (r.type === 'raise' || r.want === 'raise')
  };
  const flopEq = (h, b, n) => P.equity(h, b.slice(0, 3), n || 1, 120);
  const DEAL = {
    any: all,
    start: (h, b, o) => (o.coin ? B.percentile(h) < 0.25 : true),
    strong: (h, b) => B.percentile(h) < 0.45 && flopEq(h, b) > 0.78,
    weak: (h, b) => {
      const e = flopEq(h, b);
      return B.percentile(h) < 0.4 && e > 0.2 && e < 0.6;
    },
    draw: (h, b) => {
      const f = b.slice(0, 3);
      return B.percentile(h) < 0.45 && P.category(P.evaluate(h.concat(f))) === 0 && C.outs(h, f).length >= 8;
    },
    mixed: (h, b) => B.percentile(h) < 0.4,
    air: (h, b) => B.percentile(h) < 0.5 && flopEq(h, b) < 0.42,
    premium: (h, b, o) => B.percentile(h) < (o.coin ? 0.05 : 0.16),
    defend: h => B.percentile(h) < 0.6,
    river: (h, b) => {
      const c = P.category(P.evaluate(h.concat(b)));
      return B.percentile(h) < 0.4 && c >= 1 && c <= 3;
    },
    reraise: (h, b, o) => {
      const p = B.percentile(h);
      return o.coin ? p < 0.06 : p > 0.06 && p < 0.3;
    },
    shove: (h, b, o) => {
      const p = B.percentile(h);
      return o.coin ? p < 0.35 : p > 0.25 && p < 0.8;
    }
  };
  const L = (title, who, talk, rule, o) =>
    Object.assign({ title, who, talk, rule, stack: 100, deal: 'any', count: 'all', pass: 0.6, help: 'tipp' }, o);
  const LEVELS = [
    // Kapitel 1
    L(
      'Der erste Abend',
      'lisa',
      [
        ['lisa', 'Schön, dass du da bist! Wir spielen nur um Chips und Knabberzeug.'],
        ['chris', 'Na, traust du dich? Letzte Woche habe ich hier alle abgezockt.'],
        ['hans', 'Ich bin Hans. Hör nicht auf ihn. Spiel ein paar Hände, ich schaue dir zu.']
      ],
      'Gute Hand: mitspielen. Schlechte Hand: aussteigen. Die beste Fünferhand gewinnt.',
      { foes: ['lisa'], goal: { pots: 3 }, pass: 0.4, deal: 'start' }
    ),
    L(
      'Weniger ist mehr',
      'hans',
      [
        ['hans', 'Dein größter Fehler? Du willst überall dabei sein.'],
        ['hans', 'Profis werfen die meisten Hände sofort weg. Warte auf hohe Karten, Paare und gleiche Farben.']
      ],
      'Spiel wenige Hände. Und wenn du spielst, dann erhöhe.',
      { foes: ['lisa', 'gerda', 'ben'], goal: { count: 8 }, count: 'pre', deal: 'start', pass: 0.6 }
    ),
    L(
      'Lass sie bezahlen',
      'hans',
      [
        ['gerda', 'Ich gehe immer mit, Schätzchen. Man weiß ja nie!'],
        ['hans', 'Hörst du das? Gegen Gerda und Lisa musst du nicht bluffen.'],
        ['hans', 'Hast du etwas Gutes, dann setz. Jede Runde, ruhig den halben Pot oder mehr.']
      ],
      'Starke Hand: setzen, damit schlechtere Hände bezahlen. Das heißt Value Bet.',
      { foes: ['lisa', 'gerda'], goal: { count: 7 }, count: 'bets', deal: 'strong', pass: 0.6 }
    ),
    L(
      'Loslassen können',
      'rolf',
      [
        ['rolf', '…'],
        ['hans', 'Das ist Rolf. Er sagt nichts und setzt nur, wenn er etwas hat.'],
        ['hans', 'Auch ein Paar kann zu wenig sein. Wer rechtzeitig aussteigt, spart mehr, als er mit Glück gewinnt.']
      ],
      'Vergleiche deine Chance mit dem Preis. Ist sie kleiner: Fold.',
      { foes: ['rolf', 'karl', 'igor'], goal: { count: 6 }, count: 'price', deal: 'weak', pass: 0.6 }
    ),
    L(
      'Duell mit dem Angeber',
      'chris',
      [
        ['chris', 'Du schon wieder? Gut, nur wir beide. Ich setze groß, das halten die wenigsten aus.'],
        ['hans', 'Große Einsätze heißen nicht große Karten. Warte auf ein ordentliches Paar und bezahl ihn.']
      ],
      'Gegen Angeber: Geduld, dann mitgehen.',
      {
        foes: ['chris'],
        goal: { duel: 25 },
        stack: 30,
        pass: 0.5,
        win: [
          ['chris', 'Reines Glück! … Na gut. Nicht schlecht.'],
          ['hans', 'Komm morgen in die Kneipe. Da spielt die Liga.']
        ]
      }
    ),
    // Kapitel 2
    L(
      'Der beste Platz',
      'hans',
      [
        ['hans', 'Siehst du den Knopf mit dem D? Wer dort sitzt, ist nach dem Flop als Letzter dran.'],
        ['hans', 'Spät dran heißt: mehr wissen, mehr Hände spielen. Früh dran heißt: nur die guten.']
      ],
      'Späte Position: mehr Hände. Frühe Position: wenige.',
      { foes: ['paul', 'heidi', 'susi', 'karl', 'ben'], goal: { count: 10 }, count: 'pre', deal: 'start', pass: 0.65 }
    ),
    L(
      'Karten zählen',
      'nina',
      [
        ['nina', 'Vier Herz hast du, dreizehn gibt es. Bleiben neun. Das sind deine Outs.'],
        ['nina', 'Outs mal zwei, und du kennst deine Chance für die nächste Karte in Prozent.']
      ],
      'Outs × 2 = Chance in Prozent für die nächste Karte.',
      { foes: ['nina', 'paul'], goal: { count: 6 }, count: 'draw', deal: 'draw', pass: 0.75 }
    ),
    L(
      'Was kostet der Spaß?',
      'nina',
      [
        ['nina', 'Jetzt der zweite Teil. Was kostet dich der Call, und wie groß wird der Pot?'],
        ['nina', 'Preis geteilt durch den ganzen Pot. Ist deine Chance höher, gehst du mit. So einfach.']
      ],
      'Call ÷ (Pot + Call) = nötige Chance.',
      { foes: ['nina', 'clara', 'bruno'], goal: { count: 8 }, count: 'pay', deal: 'mixed', pass: 0.65 }
    ),
    L(
      'Jeder ist anders',
      'otto',
      [
        ['otto', 'Oh, so viel? Nein, nein, da bin ich raus.'],
        ['lisa', 'Ich will sehen, was du hast!'],
        ['hans', 'Zwei Spieler, zwei Pläne. Otto vertreibst du mit einem Einsatz, Lisa nie.']
      ],
      'Ängstliche bluffen, Neugierige nur mit guten Händen angreifen.',
      { foes: ['otto', 'lisa'], goal: { count: 9 }, count: 'post', deal: 'mixed', pass: 0.72 }
    ),
    L(
      'Der König der Kneipe',
      'kalle',
      [
        ['kalle', 'Hier gewinnt seit zehn Jahren nur einer. Und der steht vor dir.'],
        ['hans', 'Kalle setzt gern zu groß. Lass ihn. Du weißt, was zu tun ist.']
      ],
      'Wenig riskieren, bis du eine gute Hand hast.',
      {
        foes: ['kalle'],
        goal: { duel: 25 },
        stack: 35,
        pass: 0.55,
        win: [
          ['kalle', 'Donnerwetter. Die nächste Runde geht auf mich.'],
          ['chris', 'Moment, du hast Kalle geschlagen?!'],
          ['hans', 'Zeit für das Stadtturnier.']
        ]
      }
    ),
    // Kapitel 3
    L(
      'Volles Haus',
      'sina',
      [
        ['sina', 'Neu hier? Pass auf, am vollen Tisch trifft immer jemand.'],
        ['hans', 'Gegen einen Gegner reicht ein Paar oft. Gegen vier selten. Werde vorsichtiger.']
      ],
      'Je mehr Gegner, desto stärker muss deine Hand sein.',
      { foes: ['clara', 'lisa', 'paul', 'jonas'], goal: { count: 9 }, count: 'post', deal: 'weak', pass: 0.75, help: 'after' }
    ),
    L(
      'Die Kunst der Lüge',
      'hans',
      [
        ['hans', 'Bluffen ist kein Mut, sondern Rechnen.'],
        ['hans', 'Halber Pot: Der Bluff muss in einem von drei Fällen klappen. Frag dich, ob dieser Gegner so oft aussteigt.'],
        ['hans', 'Und manchmal ist ein Check die beste Antwort.']
      ],
      'Einsatz ÷ (Pot + Einsatz) = so oft muss der Bluff klappen.',
      { foes: ['susi'], goal: { count: 9 }, count: 'free', deal: 'air', pass: 0.65, help: 'after' }
    ),
    L(
      'Zwei Wege zum Sieg',
      'jonas',
      [
        ['jonas', 'Ich setze, obwohl ich noch nichts habe. So läuft auch meine Firma!'],
        ['hans', 'Gar nicht. Steigen alle aus, gewinnt er sofort. Wenn nicht, hat er noch seine Outs. Das heißt Semi-Bluff.']
      ],
      'Mit vielen Outs darfst du öfter angreifen.',
      { foes: ['jonas', 'susi'], goal: { count: 7 }, count: 'draw', deal: 'draw', pass: 0.78, help: 'after' }
    ),
    L(
      'Die richtige Größe',
      'nina',
      [
        ['nina', 'Zu klein, und jeder Draw zahlt gern. Zu groß, und nur bessere Hände bleiben.'],
        ['nina', 'Zwischen halbem und ganzem Pot liegst du selten falsch.']
      ],
      'Setz meistens zwischen 40 und 110 % des Pots.',
      { foes: ['nina', 'karl', 'paul'], goal: { count: 7 }, count: 'sized', deal: 'strong', pass: 0.65, help: 'after' }
    ),
    L(
      'Die Silberfüchsin',
      'sina',
      [
        ['sina', 'Wie schön, das Finale. Ich checke … vielleicht.'],
        ['hans', 'Vorsicht: Erhöht sie, nachdem sie gecheckt hat, ist sie stark.']
      ],
      'Check und dann Erhöhung bedeutet meistens Stärke.',
      {
        foes: ['sina'],
        goal: { duel: 25 },
        stack: 40,
        pass: 0.6,
        help: 'after',
        win: [
          ['sina', 'Durchschaut. Das passiert mir selten.'],
          ['aurelio', 'Interessant. Besuch mich doch in meinem Casino.']
        ]
      }
    ),
    // Kapitel 4
    L(
      'Dein Big Blind',
      'max',
      [
        ['max', 'Im Big Blind hast du schon einen Tropfen gelassen. Und nun wollen wir alle davon trinken.'],
        ['hans', 'Du bekommst einen Rabatt, also darfst du mehr Hände verteidigen. Aber nicht jede.']
      ],
      'Im Big Blind ist der Preis niedriger. Rechne ihn jedes Mal nach.',
      { foes: ['max', 'willi', 'ines'], goal: { count: 8 }, count: 'raised', deal: 'defend', seat: 'bb', pass: 0.75, help: 'after' }
    ),
    L(
      'Gegenangriff',
      'willi',
      [
        ['willi', 'Yeehaw! Ich erhöhe. Was machst du jetzt, Grünschnabel?'],
        ['hans', 'Mit Spitzenhänden gehst du nicht mit, du erhöhst noch einmal. Das nennt man 3-Bet.']
      ],
      'Spitzenhand gegen Erhöhung: noch einmal erhöhen, etwa auf das Dreifache.',
      { foes: ['willi', 'toni', 'falk'], goal: { count: 8 }, count: 'raised', deal: 'premium', pass: 0.65, help: 'after' }
    ),
    L(
      'Die letzte Karte',
      'yuki',
      [
        ['yuki', 'River heißt: keine Updates mehr. Nur noch die Frage: vorn oder hinten?'],
        ['hans', 'Setz, wenn schlechtere Hände bezahlen. Geh mit, wenn der Preis stimmt. Sonst lass los.']
      ],
      'Am River zählen nur noch Value, Bluff und Preis.',
      { foes: ['yuki', 'clara'], goal: { count: 7 }, count: 'river', deal: 'river', pass: 0.65, help: 'after' }
    ),
    L(
      'Mit dem Rücken zur Wand',
      'ines',
      [
        ['ines', 'Nur noch zehn Big Blinds? HA! Da reicht ein einziger Blitz!'],
        ['hans', 'Mit so wenig Chips gibt es vor dem Flop nur zwei Knöpfe: All-in oder Fold. Alles dazwischen verschenkt Chips.']
      ],
      'Bis etwa 12 Big Blinds: All-in oder Fold.',
      { foes: ['ines', 'max', 'hans'], goal: { count: 9 }, count: 'pre', deal: 'start', stack: 10, pass: 0.7, help: 'after' }
    ),
    L(
      'Der Herr des Goldes',
      'aurelio',
      [
        ['aurelio', 'In diesem Haus gewinne ich. Immer.'],
        ['hans', 'Er blufft gern einmal zu viel. Bleib ruhig, rechne, und hab keine Angst.']
      ],
      'Vertrau deinen Zahlen, nicht seiner Show.',
      {
        foes: ['aurelio'],
        goal: { duel: 30 },
        stack: 45,
        pass: 0.65,
        help: 'after',
        win: [
          ['aurelio', 'Unglaublich. Du hast dir deinen Platz im Weltfinale verdient.'],
          ['chris', 'Kann ich ein Autogramm haben?']
        ]
      }
    ),
    // Kapitel 5
    L(
      'Ohne Netz',
      'kern',
      [
        ['kern', 'Willkommen im Finale. Hier hilft dir niemand mehr.'],
        ['hans', 'Ab jetzt schweige ich während der Hände. Wir reden danach.']
      ],
      'Jede Entscheidung: Position, Chance, Preis, Gegner.',
      { foes: ['kern', 'viktor', 'aylin'], goal: { count: 12 }, deal: 'mixed', pass: 0.7, help: 'end' }
    ),
    L(
      'Neun gegen dich',
      'sophia',
      [
        ['sophia', 'Zehn Spieler, ein Platz im Halbfinale. Ich habe zwanzig Jahre auf eine Pyramide gewartet. Und du?'],
        ['hans', 'Am vollen Tisch gewinnt, wer wegwerfen kann.']
      ],
      'Zu zehnt: nur starke Hände, spät etwas mehr.',
      {
        foes: ['sophia', 'leo', 'vera', 'viktor', 'aylin', 'kern', 'yuki', 'max', 'hans'],
        goal: { count: 12 },
        deal: 'start',
        pass: 0.7,
        help: 'end'
      }
    ),
    L(
      'Tiefes Wasser',
      'leo',
      [
        ['leo', 'Jeder hat 250 Big Blinds. Ein Fehler, und alles ist weg.'],
        ['hans', 'Mit tiefen Stapeln kosten schwache Paare am meisten. Große Pots nur mit großen Händen.']
      ],
      'Großer Pot braucht große Hand.',
      { foes: ['leo', 'vera'], goal: { count: 12 }, count: 'post', deal: 'mixed', stack: 250, pass: 0.7, help: 'end' }
    ),
    L(
      'Auge in Auge',
      'vera',
      [
        ['vera', 'Nur wir zwei. Ich sehe alles.'],
        ['hans', 'Zu zweit spielst du mehr als die Hälfte deiner Hände. Wer wartet, verliert.']
      ],
      'Zu zweit: viele Hände, viel Druck.',
      { foes: ['vera'], goal: { count: 14 }, pass: 0.7, help: 'end' }
    ),
    L(
      'Der Diamantkönig',
      'magnus',
      [
        ['magnus', 'Sieh an. Vom Küchentisch bis zu mir.'],
        ['lisa', 'Wir sitzen alle vor dem Fernseher! Du schaffst das!'],
        ['hans', 'Ich habe dir nichts mehr beizubringen. Spiel dein Spiel.']
      ],
      'Du kannst alles, was du brauchst.',
      {
        foes: ['magnus'],
        goal: { duel: 35 },
        stack: 50,
        pass: 0.7,
        help: 'end',
        win: [
          ['magnus', 'Die Krone gehört dir. Trag sie mit Würde.'],
          ['chris', 'Ich habe dir alles beigebracht, was du weißt!'],
          ['hans', 'Weltmeister. Und morgen üben wir weiter.']
        ]
      }
    ),
    // Kapitel 6
    L(
      'Noch einmal erhöhen',
      'hans',
      [
        ['hans', 'Weltmeister sein ist das eine. Es zu bleiben ist schwerer. Willkommen in meiner Akademie.'],
        ['willi', 'Ich erhöhe hier alles, Partner. Trau dich und halt dagegen!'],
        ['hans', 'Spitzenhand: 3-Bet. Gute Hand: mitgehen, wenn der Preis stimmt. Der Rest fliegt weg.']
      ],
      'Gegen Erhöhungen: 3-Bet mit Spitzenhänden, sonst Preis prüfen.',
      { foes: ['willi', 'ines', 'jonas', 'max'], goal: { count: 10 }, count: 'raised', deal: 'reraise', pass: 0.7, help: 'after' }
    ),
    L(
      'Was hat er wirklich?',
      'aylin',
      [
        ['aylin', 'Du schaust auf deine Karten. Ich schaue auf ihn. Keine Sorge, nicht zu lange.'],
        ['aylin', 'Setzt Rolf, sind es wenige Hände. Setzt Toni, kann es alles sein. Gleicher Einsatz, andere Antwort.']
      ],
      'Frag bei jedem Einsatz: Welche Hände spielt genau dieser Gegner so?',
      { foes: ['rolf', 'toni'], goal: { count: 10 }, count: 'price', deal: 'mixed', pass: 0.75, help: 'after' }
    ),
    L(
      'Nach Maß',
      'fatima',
      [
        ['fatima', 'Drei Gäste, drei Schwächen. Findest du sie?'],
        ['otto', 'Schwächen? Ich? Oh nein, sieht man das?'],
        ['hans', 'Lisa zahlt immer. Otto zahlt nie. Gerda liebt ihre Bildkarten. Spiel gegen den Menschen, nicht gegen die Karten.']
      ],
      'Gegen Lisa und Gerda Value, gegen Otto Druck.',
      { foes: ['lisa', 'otto', 'gerda'], goal: { count: 15 }, count: 'post', deal: 'mixed', pass: 0.82, help: 'after' }
    ),
    L(
      'Acht Blinds',
      'ines',
      [
        ['ines', 'Acht Big Blinds! Es donnert schon, und dein Regenschirm hat Löcher!'],
        ['hans', 'Zwei Knöpfe, mehr nicht: All-in oder Fold. Spät am Tisch mehr Hände, früh weniger.'],
        ['ines', 'Und wenn ICH All-in gehe, rechnest du besser richtig, Sterblicher!']
      ],
      'Bis 12 Big Blinds: All-in oder Fold, spät mehr Hände als früh.',
      { foes: ['ines', 'max', 'yuki', 'clara', 'karl'], goal: { count: 12 }, count: 'pre', deal: 'shove', stack: 8, pass: 0.75, help: 'end' }
    ),
    L(
      'Ruhig bleiben',
      'blanche',
      [
        ['blanche', 'Oh, du hast gerade viele Chips verloren? Quel dommage.'],
        ['bruno', 'Ich würde jetzt ALLES reinstellen!'],
        ['hans', 'Genau das wirst du nicht tun. Du startest mit weniger Chips als sie. Spiel jede Hand so, als wäre nichts passiert.']
      ],
      'Du liegst hinten. Trotzdem zählt nur die nächste richtige Entscheidung.',
      {
        foes: ['blanche'],
        goal: { duel: 35 },
        mine: 40,
        stack: 60,
        pass: 0.7,
        help: 'end',
        win: [
          ['blanche', 'Kein Zittern, kein Zorn. Das hat wirklich Stil.'],
          ['igor', 'Ein ruhiger Geist. Ich verneige mich.'],
          ['hans', 'Jetzt kannst du es wirklich. Ab morgen unterrichtest du.']
        ]
      }
    )
  ].map((l, i) => Object.assign(l, { id: i + 1, chapter: Math.floor(i / 5) }));
  /* Geheime Runde: Level 31 bis 60. Gleiche Themen und Bosse, aber die Gegner haben dazugelernt, es gibt keine Hilfe, mehr Aufgaben, strengere Wertung und im Duell startest du mit weniger Chips */
  const DARK = [
    ['lisa', 'Du schon wieder! Ich hab geübt. Ich geh jetzt nicht mehr bei allem mit. Nur noch bei fast allem.'],
    ['hans', 'Die Regel ist dieselbe wie am ersten Tag. Nur verzeiht dir hier niemand mehr einen Fehler.'],
    ['gerda', 'Oma hat einen Kurs belegt, Schätzchen. So leicht zahl ich dir nichts mehr.'],
    ['rolf', 'Ich habe trainiert.'],
    ['chris', 'Rückrunde! Diesmal ohne Glück für dich. Ich hab sogar ein Buch gelesen. Fast ganz.'],
    ['paul', 'Ich weiß jetzt, dass nicht jedes Paar ein gutes Paar ist. ER WEISS ES NOCH NICHT!'],
    ['nina', 'Ich rechne jetzt doppelt so schnell. Du auch?'],
    ['clara', 'Früher war ich nur auf Kreuzfahrt. Jetzt will ich Beute!'],
    ['otto', 'Ich hab immer noch Angst. Aber ich hab gelernt, sie nicht zu zeigen.'],
    ['kalle', 'Zehn Jahre König, dann kommst du. Das passiert mir kein zweites Mal!'],
    ['jonas', 'Vier gegen einen. Und keiner von uns schenkt dir noch was.'],
    ['susi', 'Bluff mich ruhig, Darling. Diesmal bleibe ich bis zum Abspann.'],
    ['jonas', 'Den Semi-Bluff kennst du jetzt. Ich habe ihn mir patentieren lassen.'],
    ['nina', 'Ich sehe an deiner Einsatzgröße, was du hast. Pass auf, was du mir verrätst.'],
    ['sina', 'Einmal durchschaut zu werden ist Pech. Zweimal wäre peinlich. Für mich.'],
    ['max', 'Dein Big Blind duftet köstlich. Verteidige ihn, wenn du kannst.'],
    ['willi', 'Yeehaw, Partner! Mein Colt ist geölt und ich ziehe jetzt schneller.'],
    ['yuki', 'Ich hab dein letztes Spiel gespeichert, zurückgespult und gepatcht. Heute läuft Version 2.'],
    ['ines', 'Zehn Blinds! Ich habe den Blitz neu geschliffen! Extra für dich!'],
    ['aurelio', 'Du hast mir mein Gold genommen. Heute hole ich es zurück. Mit Zinsen.'],
    ['viktor', 'Ich habe unsere letzte Partie untersucht. Siebzehn Mal. Mit Lupe.'],
    ['sophia', 'Neun gegen dich. Diesmal hat auch die Katze deine Karten studiert.'],
    ['leo', 'Das zweite Kapitel ist immer das gefährlichste. Da stirbt gern mal der Held.'],
    ['vera', 'Ich habe dich erwartet.'],
    ['magnus', 'Die Krone war nur geliehen. Heute fordere ich sie zurück.'],
    ['willi', 'Diesmal hab ich auch was, wenn ich erhöhe. Manchmal. Rate mal, wann.'],
    ['aylin', 'Du liest jetzt Ranges. Gut. Ich lese dich beim Lesen.'],
    ['fatima', 'Die Schwächen von damals? Die haben wir abgestellt. Neue zu finden ist deine Aufgabe.'],
    ['ines', 'Acht Blinds! Und Athene hat allen hier das Rechnen beigebracht!'],
    ['blanche', 'Du hast damals mit Stil gewonnen. Zeig mir, dass es kein Zufall war, chéri.']
  ];
  const DARKWIN = {
    5: [['chris', 'Okay. Okay! Ich sag nie wieder, dass du nur Glück hast.']],
    10: [['kalle', 'Ich häng dein Bild über den Tresen. Neben meins.']],
    15: [['sina', 'Zweimal. Du bist gefährlicher als ich.']],
    20: [['aurelio', 'Behalte das Gold. Du hast es verdient.']],
    25: [['magnus', 'Dann soll sie dir gehören. Diesmal für immer.']],
    30: [
      ['blanche', 'Magnifique. Es war kein Zufall.'],
      ['hans', 'Ich habe viele unterrichtet. Du bist der Erste, der die geheime Runde geschafft hat.'],
      ['lisa', 'Wir sind alle so stolz auf dich!']
    ]
  };
  LEVELS.push(
    ...LEVELS.map((l, i) =>
      Object.assign(
        {},
        l,
        {
          id: l.id + 30,
          dark: true,
          who: DARK[i][0],
          talk: [DARK[i]],
          help: 'end',
          pass: Math.min(0.85, Math.max(0.7, l.pass + 0.08)),
          goal: l.goal.count ? { count: l.goal.count + 4 } : l.goal.pots ? { pots: 5 } : { duel: l.goal.duel + 5 }
        },
        l.goal.duel ? { mine: Math.round((l.mine || l.stack) * 0.8), win: DARKWIN[l.id] } : {}
      )
    )
  );
  /* Die Nachtgäste: Am Ende jedes geheimen Kapitels wartet ein eigener Boss (nacht.js). [Chips in Big Blinds: Boss, du, Hände] */
  const GAST = {
    35: {
      nacht: 'casanova',
      title: 'Rosen beim Flop',
      stark: [40, 36, 20],
      talk: [
        ['casanova', 'Psst. Ich bin durchs Fenster gekommen. Das mache ich immer so.'],
        ['lisa', 'Vorsicht! Mir hat er beim Flop auch alles versprochen.'],
        ['casanova', 'Und ich meinte jedes Wort. Bis zum Turn.']
      ],
      win: [
        ['casanova', 'Du hast mir das Herz gebrochen. Und den Stapel.'],
        ['casanova', 'Ich bleibe. Zum ersten Mal in meinem Leben bleibe ich.']
      ]
    },
    40: {
      nacht: 'capot',
      title: 'Ein Angebot von Al Capot',
      stark: [50, 45, 22],
      talk: [
        ['capot', 'Schöner Tisch. Wäre doch schade, wenn ihm etwas passiert.'],
        ['kalle', 'Dem zahle ich seit Jahren Schutzgeld. In Erdnüssen.'],
        ['capot', 'Jede Hand ein kleiner Beitrag. Für deine Sicherheit. Vor mir.']
      ],
      win: [
        ['capot', 'Du hast Mumm, Kleines. Ich mag das nicht. Aber ich respektiere es.'],
        ['capot', 'Ab heute sitze ich auf deiner Seite vom Tisch. Ruf an. Nicht vor zwölf.']
      ]
    },
    45: {
      nacht: 'baba',
      title: 'Das Haus auf Hühnerbeinen',
      stark: [50, 45, 22],
      talk: [
        ['baba', 'Hereinspaziert! Das Haus beißt nicht. Es tritt nur.'],
        ['gerda', 'Die hat mir mal Salz geliehen. Seitdem widerspricht mir meine Suppe.'],
        ['baba', 'Setz dich ans Feuer. Ich koche heute dein Blatt.']
      ],
      win: [
        ['baba', 'Pfui! Zäh wie ein alter Stiefel, du!'],
        ['baba', 'Na gut. Das Haus mag dich. Es läuft dir ab jetzt hinterher.']
      ]
    },
    50: {
      nacht: 'raisputin',
      title: 'Der Mann, der nicht verliert',
      stark: [40, 40, 25],
      talk: [
        ['raisputin', 'Gift. Eiswasser. Eine sehr lange Treppe. Alles schon versucht worden.'],
        ['igor', 'Sein Geist ist unruhig. Und sehr laut.'],
        ['raisputin', 'Und jetzt kommst du. Mit Karten. Schau mir in die Augen. Du willst mitgehen.']
      ],
      win: [
        ['raisputin', 'Zweimal. Das hat noch niemand geschafft.'],
        ['raisputin', 'Dann bleibe ich eben. Ich habe Zeit. Sehr viel Zeit.']
      ]
    },
    55: {
      nacht: 'caesar',
      title: 'Veni, vidi, Raise',
      stark: [60, 54, 24],
      talk: [
        ['caesar', 'Ich kam. Ich sah deinen Stapel. Den Rest kennst du.'],
        ['sophia', 'Oh nein. Der schon wieder.'],
        ['caesar', 'Kleopatra! Du schuldest mir noch einen Teppich.']
      ],
      win: [
        ['caesar', 'Auch du?!'],
        ['caesar', 'Der Senat hat abgestimmt: Ich sitze künftig an deinem Tisch. Der Senat bin ich.']
      ]
    },
    60: {
      nacht: 'schatten',
      title: 'Du gegen dich',
      stark: [60, 54, 25],
      talk: [
        ['schatten', 'Endlich. Ich sitze schon die ganze Zeit hinter dir.'],
        ['schatten', 'Jede Hand. Jeder Fehler. Ich habe mitgeschrieben.'],
        ['hans', 'Den kannst du nicht durchschauen. Nur überraschen.']
      ],
      win: [
        ['schatten', 'Das … hast du noch nie gemacht.'],
        ['schatten', 'Dann lerne ich eben weiter. Neben dir. Nicht mehr hinter dir.'],
        ['hans', 'Seinen eigenen Schatten schlagen. Das hat hier noch niemand geschafft.'],
        ['lisa', 'Wir sind alle so stolz auf dich!']
      ]
    }
  };
  // Vorboten: Im Kapitel davor ist der Nachtgast schon zu spüren
  const VOR = {
    31: ['lisa', 'Hast du auch so eine Rose vor der Tür gefunden? Ohne Absender?'],
    33: ['gerda', 'Heute Nacht stand jemand auf meinem Balkon. Sehr höflich. Ich wohne im dritten Stock.'],
    36: ['kalle', 'Gestern hat einer mein Schaufenster gelobt. Seitdem hab ich Angst.'],
    38: ['otto', 'Vor der Tür steht ein schwarzes Auto. Es steht da schon seit 1928.'],
    41: ['heidi', 'Ich habe ein Haus gesehen, das rennt! Diesmal ist es sogar wahr.'],
    44: ['otto', 'Riecht ihr das? Suppe. Hier gibt es gar keine Küche.'],
    46: ['willi', 'Mein Pferd geht hier nicht mehr rein. Es sagt, da drin guckt einer.'],
    48: ['yuki', 'Alle Kerzen sind aus. Hier gab es gar keine Kerzen.'],
    51: ['sophia', 'Trompeten. Ich hasse Trompeten.'],
    53: ['leo', 'Vor der Tür stehen achtzig Leute mit Schilden. Das wird kein Krimi mehr.'],
    56: ['vera', 'Dreh dich nicht um. … Zu spät.'],
    58: ['fatima', 'Komisch. Du hast zwei Schatten. Einer davon spielt mit.']
  };
  let nachts = false;
  const nacht = () => {
    // schaltet die sechs neuen Bosse in der geheimen Runde ein
    if (nachts) return;
    nachts = true;
    LEVELS.forEach(l => {
      const g = GAST[l.id];
      if (VOR[l.id]) l.talk = l.talk.concat([VOR[l.id]]);
      if (g)
        Object.assign(l, {
          nacht: g.nacht,
          who: g.nacht,
          foes: [g.nacht],
          title: g.title,
          talk: g.talk,
          win: g.win,
          stack: g.stark[0],
          mine: g.stark[1],
          goal: { duel: g.stark[2] },
          deal: 'any'
        });
    });
  };
  // Geheime Preise: was es ab wie vielen geschafften Leveln gibt
  const SECRETS = [
    { need: 30, kind: 'deck', id: 'midnight', name: 'Mitternachtsdeck' },
    { need: 30, kind: 'back', id: 'shadow', name: 'Nachtschatten' },
    { need: 30, kind: 'table', id: 'stars', name: 'Sternkarte' },
    { need: 40, kind: 'table', id: 'deco', name: 'Goldener Fächer' },
    { need: 45, kind: 'back', id: 'dragon', name: 'Drachenschuppen' },
    { need: 50, kind: 'deck', id: 'antique', name: 'Schatzkarten-Deck' },
    { need: 55, kind: 'table', id: 'dragon', name: 'Drachennest' },
    { need: 60, kind: 'table', id: 'obsidian', name: 'Obsidian' },
    { need: 60, kind: 'aura', id: 'aura_shadow', name: 'Aura „Meister der Schatten“' }
  ];
  const has = (st, x) => !!st.stars[x.need];

  // Passende Lektion je Level: erst die Idee lernen, dann am Tisch anwenden
  const STUDY = {
    1: 1,
    2: 5,
    3: 3,
    4: 2,
    5: 4,
    6: 5,
    7: 2,
    8: 2,
    9: 4,
    11: 9,
    12: 3,
    13: 8,
    14: 7,
    15: 10,
    16: 2,
    17: 12,
    18: 10,
    19: 15,
    21: 6,
    22: 9,
    23: 11,
    24: 5,
    26: 12,
    27: 13,
    28: 14,
    29: 15,
    30: 16
  };
  LEVELS.forEach(l => {
    const k = l.dark ? l.id - 30 : l.id;
    if (STUDY[k]) l.lesson = STUDY[k];
  });

  const future = s => {
    const d = s.deck.slice(),
      b = [];
    for (const n of [3, 1, 1]) {
      d.pop();
      for (let i = 0; i < n; i++) b.push(d.pop());
    }
    return b;
  };
  // Nächste Hand mit Karten, die zum Thema passen. Nur die Auswahl ist gelenkt, die Gegner bekommen zufällige Karten.
  function nextHand(s, l) {
    const keep = JSON.stringify(s),
      coin = P.rnd() < 0.6;
    let t = null;
    for (let k = 0; k < 4000; k++) {
      t = JSON.parse(keep);
      P.startHand(t);
      if (l.seat === 'bb' && t.bbSeat !== 0) {
        const n = t.players.length,
          x = JSON.parse(keep);
        x.button = (n * 2 - 3) % n;
        if (n === 2) x.button = 0;
        t = x;
        P.startHand(t);
        if (t.bbSeat !== 0) continue;
      }
      if (k > 3990 || DEAL[l.deal](t.players[0].hole, future(t), { coin })) break;
    }
    Object.assign(s, t);
    return s;
  }
  function create(l) {
    const bb = 100,
      s = P.createGame(
        [{ id: 'du', name: 'Du', stack: (l.mine || l.stack) * bb }, ...l.foes.map(id => ({ id, name: B.byId[id].name, stack: l.stack * bb }))],
        { sb: bb / 2, bb }
      );
    s.story = l.id;
    if (l.dark) s.hard = true;
    if (l.nacht) N.start(s, l.nacht);
    s.buy = (l.mine || l.stack) * bb;
    return s;
  }
  const value = (l, r) =>
    l.count === 'sized' && r.type === 'raise' && r.v === 'good' && (r.size < 0.33 || r.size > 1.2)
      ? 0.5
      : r.v === 'good'
        ? 1
        : r.v === 'close'
          ? 0.5
          : 0;
  const begin = l => ({ id: l.id, n: 0, sum: 0, pots: 0, hands: 0, bad: [] });
  function note(run, l, r) {
    // eine Entscheidung; gibt zurück, ob sie zählt
    const ok = (l.goal.count ? COUNT[l.count] : all)(r);
    if (!ok) return false;
    const x = value(l, r);
    run.n++;
    run.sum += x;
    if (x < 1) run.bad.push({ x, hand: r.hand, did: r.did, best: r.best, why: r.why, same: r.same });
    return true;
  }
  const accuracy = run => (run.n ? run.sum / run.n : 0);
  // Nach jeder Hand: fertig? {done, win, stars}
  function check(run, l, s) {
    const a = accuracy(run),
      g = l.goal,
      stars = ok => (ok ? (a >= 0.92 ? 3 : a >= (l.pass + 0.92) / 2 ? 2 : 1) : 0);
    if (g.duel) {
      const me = s.players[0].stack,
        foe = s.players[1].stack;
      if (me > 0 && foe > 0 && run.hands < g.duel) return { done: false };
      const win = foe <= 0 || me > foe + (s.nacht ? N.extra(s) : 0),
        unlucky = !win && a >= 0.85 && run.n >= 5;
      return { done: true, win: win || unlucky, unlucky, stars: unlucky ? 1 : stars(win) };
    } // gut gespielt und Pech gehabt zählt auch
    if (g.pots) {
      const win = run.pots >= g.pots;
      return win || run.hands >= 25 ? { done: true, win, stars: stars(win) } : { done: false };
    }
    if (run.n >= g.count || (run.hands >= 60 && run.n >= 3)) return { done: true, win: a >= l.pass, stars: stars(a >= l.pass) };
    return { done: false };
  }
  const goalText = l =>
    l.goal.duel
      ? `Duell gewinnen. Nach ${l.goal.duel} Händen zählt, wer mehr Chips hat. Gut gespielt und nur Pech gilt auch.`
      : l.goal.pots
        ? `Gewinne ${l.goal.pots} Pots.`
        : `${l.goal.count} ${{ pre: 'Entscheidungen vor dem Flop', bets: 'Einsätze nach dem Flop', price: 'Antworten auf Einsätze', draw: 'Entscheidungen mit Outs', pay: 'Entscheidungen gegen einen Einsatz', post: 'Entscheidungen nach dem Flop', free: 'Entscheidungen: setzen oder checken', raised: 'Antworten auf Erhöhungen', river: 'Entscheidungen am River', sized: 'Einsätze in guter Größe' }[l.count] || 'Entscheidungen'}, mindestens ${Math.round(l.pass * 100)} % richtig.`;

  /* Fortschritt: {v, stars: {Level: 1..3}, stats: {Thema: [richtig, gesamt]}} */
  const TOPICS = {
    start: ['Starthände', 2],
    versus: ['Gegen Erhöhung', 17],
    value: ['Selbst setzen', 3],
    price: ['Einsätze bezahlen', 8],
    free: ['Checken', 12]
  };
  const topic = r => (pre(r) ? (r.open ? 'start' : 'versus') : r.type === 'raise' || r.want === 'raise' ? 'value' : r.toCall > 0 ? 'price' : 'free');
  const fresh = () => ({ v: 1, stars: {}, stats: {} });
  const load = d => (d && d.v === 1 ? Object.assign(fresh(), d) : fresh());
  function learn(st, r) {
    const a = (st.stats[topic(r)] = st.stats[topic(r)] || [0, 0]);
    a[0] += r.v === 'good' ? 1 : r.v === 'close' ? 0.5 : 0;
    a[1]++;
    if (a[1] > 60) {
      a[0] *= 60 / a[1];
      a[1] = 60;
    }
  } // ältere Fehler verblassen
  const unlocked = (st, id) => id === 1 || !!st.stars[id - 1];
  // f: Staffelung nach Level. star: für jeden später verbesserten Stern
  const reward = (l, f = 1) => ({
    chips: Math.round((l.dark ? 100 : 50) * (l.chapter + 1) * (l.goal.duel ? 3 : 1) * f) * 100,
    star: Math.round((l.dark ? 40 : 20) * (l.chapter + 1) * f) * 100,
    xp: (30 + 15 * l.chapter + (l.goal.duel ? 60 : 0)) * (l.dark ? 2 : 1)
  });
  const api = {
    nacht,
    SECRETS,
    has,
    CHAPTERS,
    LEVELS,
    TOPICS,
    COUNT,
    create,
    nextHand,
    begin,
    note,
    check,
    accuracy,
    goalText,
    fresh,
    load,
    learn,
    unlocked,
    reward
  };
  if (node) module.exports = api;
  else root.Story = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
