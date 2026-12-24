/* Glossar für die Lektionen: Begriffe antippen und kurz erklärt bekommen, auch woher eine Zahl kommt.
   Jeder Eintrag: [Schreibweisen im Text, Überschrift, Erklärung] */
(function (root) {
  'use strict';
  const G = [
    [
      ['Faustregel'],
      'Faustregel',
      'Eine einfache Kopfrechnung, die fast das genaue Ergebnis liefert. Beim Poker: <b>Outs × 2</b> für eine Karte, <b>Outs × 4</b> für zwei Karten.<br><br><b>Woher?</b> Am Flop sind 47 Karten unbekannt. Eine davon ist 1 ÷ 47, also gut 2 %. Jedes Out bringt dir darum etwa 2 %. Bei zwei Karten hast du zwei Versuche, also etwa das Doppelte: 4 % pro Out.'
    ],
    [
      ['Outs × 2', 'Outs × 4', '× 2', '× 4'],
      'Mal 2, mal 4',
      'Jedes Out ist ungefähr <b>2 % pro Karte</b> wert (1 von etwa 47 Karten). Kommt noch eine Karte: Outs × 2. Kommen noch zwei: Outs × 4.<br><br>Bei vielen Outs (ab etwa 9) liegt × 4 etwas zu hoch, weil du nicht doppelt treffen kannst. Dann ein bisschen abziehen.'
    ],
    [
      ['Outs', 'Out'],
      'Outs',
      'Karten, die noch im Stapel sind und dir die Hand bringen, die du willst.<br><br>Beispiel: Du hast 4 Herz. Es gibt 13 Herz, 4 siehst du, also sind noch <b>9 Herz</b> übrig. 9 Outs.'
    ],
    [
      ['unbekannten Karten', 'unbekannten', '47 Karten', '46 unbekannten'],
      'Woher 47 und 46?',
      'Ein Kartenspiel hat <b>52 Karten</b>.<br>Am Flop kennst du 5 davon: deine 2 und die 3 auf dem Tisch. 52 − 5 = <b>47</b>.<br>Am Turn kennst du 6. 52 − 6 = <b>46</b>.<br><br>Die Karten der Gegner kennst du nicht, darum zählen sie zu den unbekannten.'
    ],
    [
      ['13 Herz', 'Farbe', 'Farben'],
      'Farben',
      'Es gibt 4 Farben: Pik ♠, Herz ♥, Karo ♦ und Kreuz ♣. Jede Farbe hat <b>13 Karten</b>: 2 bis 10, Bube, Dame, König, Ass. 4 × 13 = 52 Karten.<br><br>Beim Poker ist keine Farbe mehr wert als eine andere.'
    ],
    [
      ['Pot Odds'],
      'Pot Odds',
      'Der <b>Preis</b> für einen Call in Prozent: Welcher Teil des Pots ist nach deinem Call dein eigenes Geld?<br><br>Rechnung: dein Call ÷ (Pot + Einsatz des Gegners + dein Call).<br>Beispiel: 500 ÷ (1.000 + 500 + 500) = 500 ÷ 2.000 = 25 %.'
    ],
    [
      ['Erwartungswert'],
      'Erwartungswert',
      'Was eine Entscheidung <b>im Schnitt</b> bringt, wenn du sie ganz oft triffst.<br><br>Rechnung: Chance × Gewinn − Gegenchance × Verlust.<br>Ist das Ergebnis positiv, ist die Entscheidung auf Dauer gut, auch wenn du sie einmal verlierst.'
    ],
    [['Pot'], 'Pot', 'Alle Chips, die in dieser Hand schon in der Mitte liegen. Wer am Ende gewinnt, bekommt den ganzen Pot.'],
    [
      ['Kicker', 'Beikarte'],
      'Kicker',
      'Die beste Karte, die nicht zu deinem Paar (oder Drilling) gehört. Haben zwei Spieler dasselbe Paar, entscheidet der Kicker.<br><br>Beispiel: Paar Asse mit König schlägt Paar Asse mit Dame.'
    ],
    [['Flop'], 'Flop', 'Die ersten <b>drei</b> Karten in der Mitte. Sie kommen gleichzeitig, nach der ersten Setzrunde.'],
    [['Turn'], 'Turn', 'Die <b>vierte</b> Karte in der Mitte.'],
    [['River'], 'River', 'Die <b>fünfte und letzte</b> Karte in der Mitte. Danach gibt es nur noch eine Setzrunde.'],
    [
      ['All-in'],
      'All-in',
      'Jemand setzt <b>alle</b> seine Chips. Danach kann er nichts mehr setzen, die restlichen Karten werden einfach aufgedeckt.'
    ],
    [['Call'], 'Call', 'Mitgehen: Du zahlst genau so viel, wie der Gegner gesetzt hat.'],
    [['Fold'], 'Fold', 'Aussteigen: Du legst deine Karten weg und verlierst, was du schon gesetzt hast, aber nicht mehr.'],
    [['Check-Raise'], 'Check-Raise', 'Erst checken, dann, wenn der Gegner setzt, <b>erhöhen</b>. Das zeigt meistens eine starke Hand.'],
    [['Check'], 'Check', 'Schieben, ohne etwas zu setzen. Geht nur, wenn vorher niemand gesetzt hat.'],
    [['Draw', 'Draws'], 'Draw', 'Eine Hand, der noch <b>eine Karte</b> zu einer starken Hand fehlt, zum Beispiel zum Flush oder zur Straße.'],
    [
      ['Flush-Draw'],
      'Flush-Draw',
      'Du hast 4 Karten einer Farbe und brauchst noch eine fünfte.<br><br><b>9 Outs</b>, weil 13 − 4 = 9 Karten dieser Farbe übrig sind.'
    ],
    [
      ['Offene Straße', 'offene Straße'],
      'Offene Straße',
      'Du hast 4 Werte in Folge, zum Beispiel 9-8-7-6. Eine 10 oder eine 5 machen die Straße fertig.<br><br><b>8 Outs</b>: Von jedem Wert gibt es 4 Karten, 2 Werte × 4 = 8.'
    ],
    [
      ['Bauchschuss'],
      'Bauchschuss',
      'Mitten in deiner Straße fehlt genau ein Wert, zum Beispiel 9-8-_-6-5 (die 7 fehlt).<br><br><b>4 Outs</b>, weil es von dem fehlenden Wert 4 Karten gibt.'
    ],
    [
      ['Semi-Bluff'],
      'Semi-Bluff',
      'Setzen mit einem Draw. Du kannst sofort gewinnen, wenn der Gegner aussteigt, oder später, wenn deine Karte kommt.'
    ],
    [['Value Bet'], 'Value Bet', 'Setzen, weil du vorn bist und willst, dass schlechtere Hände bezahlen.'],
    [['Bluff', 'Bluffs', 'bluffen', 'blufft'], 'Bluff', 'Setzen mit einer schwachen Hand, damit bessere Hände aussteigen.'],
    [['Top Pair'], 'Top Pair', 'Ein Paar mit der <b>höchsten</b> Karte auf dem Tisch. Beispiel: Tisch König-8-3, du hast einen König.'],
    [
      ['SPR'],
      'SPR',
      'Stack-zu-Pot-Verhältnis: deine restlichen Chips ÷ Pot.<br><br>Beispiel: 600 Chips, Pot 300: 600 ÷ 300 = 2.<br>Klein (unter 3): Es lohnt sich schnell, alles zu setzen. Groß (über 10): Für ein All-in brauchst du eine sehr starke Hand.'
    ],
    [['Stack'], 'Stack', 'Die Chips, die ein Spieler noch vor sich hat.'],
    [['Blinds'], 'Blinds', 'Pflichteinsätze vor dem Austeilen. Die zwei Spieler links vom Dealer zahlen sie, damit immer etwas im Pot liegt.'],
    [['Dealer'], 'Dealer', 'Der Spieler mit dem weißen Knopf. Er ist nach dem Flop als Letzter dran, das ist die beste Position.'],
    [['tight'], 'Tight', 'Wählerisch: spielt nur wenige, gute Hände (weniger als etwa 25 von 100).'],
    [['loose'], 'Loose', 'Locker: spielt viele Hände, auch schwache (mehr als etwa 30 von 100).'],
    [['aggressiv'], 'Aggressiv', 'Erhöht und setzt gern, statt nur mitzugehen.'],
    [['passiv'], 'Passiv', 'Geht meistens nur mit und erhöht selten.'],
    [
      ['C-Bet', 'Continuation Bet'],
      'Continuation Bet',
      'Wer vor dem Flop erhöht hat, setzt auf dem Flop nochmal. Das klappt oft, weil der Gegner meistens nichts getroffen hat.'
    ],
    [
      ['jedes dritte Mal'],
      'Woher jedes dritte Mal?',
      'Mit zwei verschiedenen Karten (zum Beispiel Ass und König) helfen dir für ein Paar 6 Karten: je 3 übrige Asse und Könige. Auf dem Flop kommen 3 Karten.<br><br>Genau gerechnet triffst du so in etwa <b>32 von 100</b> Fällen ein Paar oder besser. Also ungefähr jedes dritte Mal.'
    ],
    [
      ['0,6 × 0,6'],
      'Warum malnehmen?',
      'Steigt jeder Gegner 6 von 10 Mal aus, steigt der erste in 6 von 10 Fällen aus. Von diesen 6 Fällen steigt der zweite wieder nur in 6 von 10 aus.<br><br>6 von 10 von 6 von 10 ist 0,6 × 0,6 = 0,36. Also etwa 4 von 10 Mal steigen beide aus.'
    ],
    [['Position'], 'Position', 'Wann du in einer Setzrunde dran bist. <b>Spät</b> ist gut: Du siehst vorher, was die anderen tun.'],
    [
      ['3-Bet', '3-Bets'],
      '3-Bet',
      'Vor dem Flop noch einmal erhöhen, nachdem schon jemand erhöht hat. Der Big Blind ist der erste Einsatz, die Erhöhung der zweite, deine der dritte. Daher die 3.'
    ],
    [['4-Bet'], '4-Bet', 'Die Antwort auf eine 3-Bet: noch einmal erhöhen. Zeigt fast immer eine Spitzenhand.'],
    [
      ['Range', 'Ranges'],
      'Range',
      'Alle Hände, die ein Spieler in dieser Situation haben könnte. Ein vorsichtiger Spieler hat eine enge Range (wenige, gute Hände), ein lockerer eine weite.'
    ],
    [
      ['blockt'],
      'Blocker',
      'Eine Karte in deiner Hand, die dem Gegner fehlt. Hast du ein Ass, gibt es nur noch 3 statt 6 Möglichkeiten für zwei Asse.'
    ],
    [['Push'], 'Push', 'Mit allen Chips All-in gehen, meistens vor dem Flop mit wenigen Chips.'],
    [['Button'], 'Button', 'Der Platz mit dem Dealer-Knopf. Nach dem Flop bist du dort als Letzter dran, das ist der beste Platz am Tisch.'],
    [['Tilt'], 'Tilt', 'Wenn Gefühle deine Entscheidungen übernehmen, zum Beispiel Ärger nach einer verlorenen Hand.'],
    [['Bad Beat'], 'Bad Beat', 'Du warst klarer Favorit und verlierst trotzdem. Das passiert jedem und ist kein Fehler.'],
    [
      ['Bankroll-Management'],
      'Bankroll-Management',
      'Nur einen kleinen Teil deiner Chips mit an den Tisch nehmen, höchstens etwa ein Zwanzigstel. So überstehst du auch Pechsträhnen.'
    ],
    [
      ['in Position', 'In Position', 'ohne Position', 'Ohne Position'],
      'In Position',
      'Du bist nach dem Flop nach deinem Gegner dran. Du siehst also zuerst, was er tut. Das ist ein großer Vorteil.'
    ],
    [
      ['Big Blinds', 'Big Blind'],
      'Big Blind',
      'Der große Pflichteinsatz vor dem Austeilen. Chips zählt man oft in Big Blinds: Bei Blinds 50/100 sind 1.000 Chips genau 10 Big Blinds.'
    ],
    [['Preflop', 'vor dem Flop'], 'Vor dem Flop (Preflop)', 'Die erste Setzrunde: Jeder hat seine 2 Karten, in der Mitte liegt noch nichts.'],
    [['Board'], 'Board', 'Die offenen Karten in der Mitte des Tisches. Alle dürfen sie benutzen.'],
    [['Flush'], 'Flush', 'Fünf Karten in <b>derselben Farbe</b>, zum Beispiel fünf Herz. Die Werte sind egal.'],
    [
      ['Straße', 'Straßen'],
      'Straße',
      'Fünf Werte <b>in Folge</b>, zum Beispiel 5-6-7-8-9. Die Farben sind egal. Das Ass darf ganz oben (10-B-D-K-A) oder ganz unten (A-2-3-4-5) stehen.'
    ],
    [['Paar'], 'Paar', 'Zwei Karten mit demselben Wert, zum Beispiel zwei Achten.'],
    [['Drilling'], 'Drilling', 'Drei Karten mit demselben Wert, zum Beispiel drei Siebenen.'],
    [['Full House'], 'Full House', 'Ein Drilling und ein Paar zusammen, zum Beispiel drei Könige und zwei Neunen.'],
    [['Zwei Paare'], 'Zwei Paare', 'Zwei verschiedene Paare, zum Beispiel zwei Buben und zwei Vieren.'],
    [['Vierling'], 'Vierling', 'Alle vier Karten eines Werts, zum Beispiel vier Damen.'],
    [
      ['erhöht', 'erhöhen', 'Erhöhung', 'Erhöhungen'],
      'Erhöhen',
      'Mehr setzen als der Spieler vor dir. Die anderen müssen dann mindestens so viel zahlen oder aussteigen.'
    ],
    [
      ['Einsatz', 'Einsätze'],
      'Einsatz',
      'Chips in den Pot legen, wenn vorher noch niemand gesetzt hat. Die anderen müssen dann mitgehen, erhöhen oder aussteigen.'
    ],
    [['Starthand', 'Starthände'], 'Starthand', 'Die 2 Karten, die du am Anfang bekommst.'],
    [['Steckbrief'], 'Steckbrief', 'Tipp am Tisch auf einen Gegner. Dann siehst du, wie er spielt, was seine Schwäche ist und was gegen ihn hilft.'],
    [['Showdown'], 'Showdown', 'Am Ende werden die Karten aufgedeckt. Die beste Hand gewinnt den Pot.']
  ];
  /* Macht aus einer Liste ein Wörterbuch. pre steht vor jedem Schlüssel, damit sich zwei Wörterbücher nicht in die Quere kommen (Watten: „w“).
     Ein Eintrag darf als viertes Feld Zusatzdaten haben, zum Beispiel Karten zum Zeigen. still: true = steht nur in der Liste, wird im Text nicht markiert */
  function neu(list, pre = '') {
    const BY = {},
      WHO = {},
      FORMS = [];
    list.forEach(([forms, h, text, x], i) => {
      const k = pre + i;
      BY[k] = Object.assign({ k, h, t: text }, x);
      forms.forEach(f => {
        WHO[f] = k;
        if (!(x && x.still)) FORMS.push(f);
      });
    });
    FORMS.sort((a, b) => b.length - a.length);
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      L = 'A-Za-zÄÖÜäöüß',
      RX = new RegExp(`(?<![${L}])(${FORMS.map(esc).join('|')})(?![${L}])`, 'g');
    // Markiert jeden Begriff einmal pro Text (used: Menge schon markierter Einträge)
    function mark(html, used = new Set()) {
      return html
        .split(/(<[^>]+>)/)
        .map((part, i, all) => {
          if (part.startsWith('<')) return part;
          const vor = all.slice(0, i),
            open = vor.filter(x => /^<(b|button|a)\b/.test(x)).length - vor.filter(x => /^<\/(b|button|a)>/.test(x)).length;
          if (
            open > 0
            && vor
              .reverse()
              .find(x => x.startsWith('<'))
              .startsWith('<a')
          )
            return part;
          return part.replace(RX, m => {
            const k = WHO[m];
            if (used.has(k)) return m;
            used.add(k);
            return `<span class="term" data-g="${k}" role="button" tabindex="0">${m}</span>`;
          });
        })
        .join('');
    }
    return { mark, get: k => BY[k], who: f => WHO[f], count: list.length, all: Object.values(BY) };
  }
  root.Glossar = Object.assign(neu(G), { neu });
})(typeof globalThis !== 'undefined' ? globalThis : this);
