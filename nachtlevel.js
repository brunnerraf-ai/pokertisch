/* Die 30 Level der geheimen Runde: sechs Kapitel, jedes gehört einem Boss. Vier Aufgaben mit eigener Regel (nachtregeln.js), dann das Duell (nacht.js).
   Kennt keine Anzeige. fest: Chips bleiben von Hand zu Hand. heim: spielt schon beim Boss zu Hause (sonst erst ab dem dritten Level). blind: Der Trainer kann hier nicht helfen, weil er die Regel nicht kennt.
   goal.max: so viele Hände hast du. goal.gut: bis so viele Hände gibt es 3 und 2 Sterne (bei bleib: so viel Gewinn, bei platz: so viel mal der Anfang) */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    R = node ? require('./nachtregeln.js') : root.Nachtregeln;
  const KAPITEL = [
    // ---------- Casanova ----------
    {
      gast: 'casanova',
      level: [
        {
          title: 'Rosen vor der Tür',
          who: 'lisa',
          regel: 'rosen',
          foes: ['lisa', 'gerda', 'susi'],
          goal: { art: 'pots', n: 7, max: 18, gut: [12, 15] },
          talk: [
            ['lisa', 'Schau mal, eine Rose! Und da noch eine. Und … dreißig?'],
            ['gerda', 'Von Casanova, Schätzchen. Wer eine Rose hat, kann einfach nichts verbergen.'],
            ['susi', 'Ich zeige sowieso gern, was ich habe!']
          ]
        },
        {
          title: 'Der Liebesbrief',
          who: 'clara',
          regel: 'brief',
          foes: ['clara', 'ben', 'lisa'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 40, max: 16, gut: [8, 12] },
          talk: [
            ['clara', 'Flaschenpost! „Mein Engel, hier sind die Karten deines Nachbarn.“ Kein Absender.'],
            ['ben', 'Handschrift erkannt: Casanova. Wahrscheinlichkeit: 100 Prozent.'],
            ['clara', 'Mal kriegt es den einen, mal den anderen. Lies genau, Landratte!']
          ]
        },
        {
          title: 'Herzenssache',
          who: 'susi',
          regel: 'herz',
          foes: ['susi', 'jonas', 'gerda'],
          goal: { art: 'herz', n: 9, max: 22, gut: [12, 17] },
          talk: [
            ['susi', 'Er sammelt Herzen. Wörtlich! Ich hab meins schon abgegeben.'],
            ['jonas', 'Herzen steigen gerade im Kurs. Ich würde sammeln, solange welche auf dem Tisch liegen.']
          ]
        },
        {
          title: 'Aus dem Fenster',
          who: 'bruno',
          regel: 'erwischt',
          foes: ['bruno', 'rolf', 'igor'],
          goal: { art: 'pots', n: 7, max: 24, gut: [13, 17] },
          talk: [
            ['bruno', 'WER WAR AUF MEINEM BALKON?!'],
            ['igor', 'Der Kluge geht, bevor die Tür aufgeht.'],
            ['rolf', '… Fenster.']
          ]
        }
      ],
      boss: {
        title: 'Rosen beim Flop',
        stack: 40,
        mine: 36,
        goal: { duel: 20 },
        talk: [
          ['casanova', 'Psst. Ich bin durchs Fenster gekommen. Das mache ich immer so.'],
          ['lisa', 'Vorsicht! Mir hat er beim Flop auch alles versprochen.'],
          ['casanova', 'Und ich meinte jedes Wort. Bis zum Turn.']
        ],
        win: [
          ['casanova', 'Du hast mir das Herz gebrochen. Und den Stapel.'],
          ['casanova', 'Ich bleibe. Zum ersten Mal in meinem Leben bleibe ich.']
        ]
      }
    },
    // ---------- Al Capot ----------
    {
      gast: 'capot',
      level: [
        {
          title: 'Der Koffer',
          who: 'willi',
          regel: 'kasse',
          foes: ['willi', 'karl', 'bruno'],
          goal: { art: 'koffer', n: 3, max: 22, gut: [11, 16] },
          talk: [
            ['willi', 'Da steht ein Koffer auf dem Tisch, Partner. Gehört einem gewissen Capot.'],
            ['karl', 'Frank legt was rein. Frank hat Angst vor Koffer.'],
            ['willi', 'Jeder zahlt. Aber wer am Ende die besten Karten zeigt, darf reingreifen.']
          ]
        },
        {
          title: 'Ein Angebot',
          who: 'nina',
          regel: 'bluff',
          foes: ['nina', 'otto', 'rolf'],
          goal: { art: 'bluff', n: 8, max: 18, gut: [12, 15] },
          talk: [
            ['otto', 'Capot sagt, er macht uns ein Angebot. Ich nehme es an! Egal, welches!'],
            ['nina', 'Er gewinnt seine meisten Pots, ohne je eine Karte zu zeigen. Statistisch faszinierend.'],
            ['otto', 'Mach du mir bitte kein Angebot. Bitte.']
          ]
        },
        {
          title: 'Kopfgeld',
          who: 'clara',
          regel: 'kopf',
          foes: ['clara', 'willi', 'heidi', 'paul'],
          goal: { art: 'kopf', n: 3, max: 20, gut: [10, 15] },
          talk: [
            ['clara', 'Da hängt ein Steckbrief! Gesucht wird … oh. Das bin ja ich.'],
            ['heidi', 'Auf mich war einmal eine Million ausgesetzt. Von mir selbst!'],
            ['willi', 'Capot zahlt. Hol dir den, auf den er zeigt.']
          ]
        },
        {
          title: 'Zahltag',
          who: 'jonas',
          regel: 'rate',
          foes: ['jonas', 'susi', 'paul'],
          fest: true,
          stack: 60,
          goal: { art: 'bleib', n: 0, max: 15, gut: [30, 12] },
          talk: [
            ['jonas', 'Schlechte Nachricht: Dein Schutzgeld ist nicht steuerlich absetzbar.'],
            ['jonas', 'Schlimmere Nachricht: Es steigt.'],
            ['paul', 'Wir zahlen gern. Ich nicht. Doch!']
          ]
        }
      ],
      boss: {
        title: 'Ein Angebot von Al Capot',
        stack: 50,
        mine: 45,
        goal: { duel: 22 },
        talk: [
          ['capot', 'Schöner Tisch. Wäre doch schade, wenn ihm etwas passiert.'],
          ['kalle', 'Dem zahle ich seit Jahren Schutzgeld. In Erdnüssen.'],
          ['capot', 'Jede Hand ein kleiner Beitrag. Für deine Sicherheit. Vor mir.']
        ],
        win: [
          ['capot', 'Du hast Mumm, Kleines. Ich mag das nicht. Aber ich respektiere es.'],
          ['capot', 'Ab heute sitze ich auf deiner Seite vom Tisch. Ruf an. Nicht vor zwölf.']
        ]
      }
    },
    // ---------- Baba Jaga ----------
    {
      gast: 'baba',
      level: [
        {
          title: 'Es brodelt',
          who: 'gerda',
          regel: 'suppe',
          foes: ['gerda', 'heidi', 'max'],
          goal: { art: 'pots', n: 7, max: 18, gut: [12, 15] },
          talk: [
            ['gerda', 'Riecht ihr das auch? Suppe! Und keiner von uns kocht.'],
            ['max', 'Ich habe den Wald schon gerochen, da war er noch ein Busch. Das ist ihr Kessel.'],
            ['heidi', 'Ich habe einmal einen Buben hineingeworfen, heraus kam ein König! Diesmal ist es wahr.']
          ]
        },
        {
          title: 'Die Suppenkelle',
          who: 'clara',
          regel: 'kelle',
          foes: ['clara', 'jonas', 'karl'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 50, max: 16, gut: [7, 11] },
          talk: [
            ['karl', 'Frank hat Kelle gefunden. Frank gibt dir Kelle.'],
            ['jonas', 'Eine Karte abstoßen, eine neue holen. Das ist aktives Portfoliomanagement.'],
            ['clara', 'Rein mit der faulen Karte! Aber wehe, die neue ist fauler.']
          ]
        },
        {
          title: 'Drei Zutaten',
          who: 'heidi',
          regel: 'zutaten',
          deal: 'zutat',
          foes: ['gerda', 'heidi', 'lisa'],
          goal: { art: 'zutaten', n: 3, max: 24, gut: [12, 17] },
          talk: [
            ['gerda', 'Das Rezept klebte an der Tür. Ein Paar, zwei Paare und etwas Kräftiges.'],
            ['heidi', 'Ich kenne die Suppe! Wer sie isst, bekommt Hühnerbeine.'],
            ['lisa', 'Ich nehme lieber den Kuchen.']
          ]
        },
        {
          title: 'Vollmond',
          who: 'max',
          regel: 'mond',
          foes: ['max', 'igor', 'karl', 'emma'],
          goal: { art: 'mond', n: 4, max: 24, gut: [13, 18] },
          talk: [
            ['max', 'Der Mond geht auf. Da verwandelt sich hier so einiges.'],
            ['emma', 'Auf meinem Heimatplaneten haben wir vier Monde. Dort spielt niemand Poker.'],
            ['igor', 'Was du festhältst, verändert sich. Halte es trotzdem fest.']
          ]
        }
      ],
      boss: {
        title: 'Das Haus auf Hühnerbeinen',
        stack: 50,
        mine: 45,
        goal: { duel: 22 },
        talk: [
          ['baba', 'Hereinspaziert! Das Haus beißt nicht. Es tritt nur.'],
          ['gerda', 'Die hat mir mal Salz geliehen. Seitdem widerspricht mir meine Suppe.'],
          ['baba', 'Setz dich ans Feuer. Ich koche heute dein Blatt.']
        ],
        win: [
          ['baba', 'Pfui! Zäh wie ein alter Stiefel, du!'],
          ['baba', 'Na gut. Das Haus mag dich. Es läuft dir ab jetzt hinterher.']
        ]
      }
    },
    // ---------- Raisputin ----------
    {
      gast: 'raisputin',
      level: [
        {
          title: 'Das Gegengift',
          who: 'viktor',
          regel: 'gift',
          foes: ['viktor', 'max', 'ines'],
          fest: true,
          stack: 25,
          goal: { art: 'plus', n: 25, max: 14, gut: [5, 9] },
          talk: [
            ['viktor', 'Nicht trinken! … Zu spät. Bittermandel. Raisputin nimmt das zum Frühstück.'],
            ['max', 'Ein guter Jahrgang.'],
            ['viktor', 'Das Gegengift kostet doppelt so viel, wie du hast. Beeil dich.']
          ]
        },
        {
          title: 'Nur eine Kerze',
          who: 'igor',
          regel: 'kerze',
          foes: ['igor', 'nina', 'clara'],
          goal: { art: 'pots', n: 6, max: 18, gut: [11, 14] },
          talk: [
            ['nina', 'Der Strom ist weg. Im ganzen Haus brennt genau eine Kerze.'],
            ['igor', 'Eine Karte im Licht, eine im Dunkeln. So ist das ganze Leben.']
          ]
        },
        {
          title: 'Schau mich an',
          who: 'toni',
          regel: 'hypnose',
          foes: ['toni', 'karl', 'jonas'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 40, max: 18, gut: [6, 12] },
          talk: [
            ['toni', 'Da war ein Bild mit zwei Augen. Und jetzt … will ich mitgehen. Immer.'],
            ['karl', 'Frank … geht … mit.'],
            ['jonas', 'Ich investiere. Alles. In alles.']
          ]
        },
        {
          title: 'Drei Leben',
          who: 'willi',
          regel: 'kerzen',
          foes: ['willi', 'ines', 'yuki'],
          fest: true,
          weg: true,
          stack: 12,
          goal: { art: 'sturz', n: 3, max: 40, gut: [14, 22] },
          talk: [
            ['willi', 'Zwölf Blinds für jeden. Kurze Lunte, Partner.'],
            ['yuki', 'Du hast drei Leben. Ich hab nur eins. Das ist ein Bug.'],
            ['ines', 'Ich hatte unendlich viele! Bis gestern!']
          ]
        }
      ],
      boss: {
        title: 'Der Mann, der nicht verliert',
        stack: 40,
        mine: 40,
        goal: { duel: 25 },
        talk: [
          ['raisputin', 'Gift. Eiswasser. Eine sehr lange Treppe. Alles schon versucht worden.'],
          ['igor', 'Sein Geist ist unruhig. Und sehr laut.'],
          ['raisputin', 'Und jetzt kommst du. Mit Karten. Schau mir in die Augen. Du willst mitgehen.']
        ],
        win: [
          ['raisputin', 'Zweimal. Das hat noch niemand geschafft.'],
          ['raisputin', 'Dann bleibe ich eben. Ich habe Zeit. Sehr viel Zeit.']
        ]
      }
    },
    // ---------- Cäsar ----------
    {
      gast: 'caesar',
      level: [
        {
          title: 'Eilmarsch',
          who: 'sophia',
          regel: 'marsch',
          foes: ['sophia', 'viktor', 'hans'],
          fest: true,
          stack: 40,
          goal: { art: 'platz', n: 2, max: 16, gut: [1.8, 1] },
          talk: [
            ['sophia', 'Trompeten. Ich hasse Trompeten.'],
            ['hans', 'Die Legion marschiert, und die Blinds marschieren mit.'],
            ['sophia', 'Wer zu lange wartet, wird überrannt. Frag Gallien.']
          ]
        },
        {
          title: 'Brot und Spiele',
          who: 'leo',
          regel: 'gross',
          foes: ['leo', 'clara', 'heidi'],
          goal: { art: 'gross', n: 3, max: 22, gut: [11, 16] },
          talk: [
            ['leo', 'Achtzigtausend Zuschauer, und jeder will ein großes Finale.'],
            ['clara', 'Bei kleinen Pots werfen die mit Brot!'],
            ['leo', 'Dann schreib ihnen ein Kapitel, das sie nicht vergessen.']
          ]
        },
        {
          title: 'Die Belagerung',
          who: 'willi',
          regel: 'belagert',
          seat: 'bb',
          deal: 'defend',
          foes: ['willi', 'sophia', 'jonas'],
          goal: { art: 'mauer', n: 0, max: 15, gut: [4, 2] },
          talk: [
            ['willi', 'Wir haben dich umstellt, Partner. Von allen Seiten.'],
            ['sophia', 'Eine gute Festung gibt nicht jede Mauer auf. Und hält nicht jede.'],
            ['jonas', 'Belagerungen sind teuer. Vor allem für dich.']
          ]
        },
        {
          title: 'Provinzen',
          who: 'vera',
          regel: 'provinz',
          foes: ['leo', 'vera', 'viktor', 'aylin'],
          goal: { art: 'provinz', n: 4, max: 18, gut: [8, 12] },
          talk: [
            ['vera', 'Vier Provinzen. Vier Köpfe. Kein Bündnis.'],
            ['aylin', 'Er teilt, dann herrscht er. Sieh mich an, wenn ich mit dir rede.'],
            ['viktor', 'Die letzte Provinz ist immer die schwerste. Meistens ist es Vera.']
          ]
        }
      ],
      boss: {
        title: 'Veni, vidi, Raise',
        stack: 60,
        mine: 54,
        goal: { duel: 24 },
        talk: [
          ['caesar', 'Ich kam. Ich sah deinen Stapel. Den Rest kennst du.'],
          ['sophia', 'Oh nein. Der schon wieder.'],
          ['caesar', 'Kleopatra! Du schuldest mir noch einen Teppich.']
        ],
        win: [
          ['caesar', 'Auch du?!'],
          ['caesar', 'Der Senat hat abgestimmt: Ich sitze künftig an deinem Tisch. Der Senat bin ich.']
        ]
      }
    },
    // ---------- Der Schatten ----------
    {
      gast: 'schatten',
      level: [
        {
          title: 'Der Spiegelsaal',
          heim: true,
          who: 'vera',
          regel: 'saal',
          foes: ['vera'],
          goal: { art: 'saal', n: 3, max: 18, gut: [8, 13] },
          talk: [
            ['vera', 'Dreh dich nicht um. … Zu spät.'],
            ['vera', 'Hier haben alle das gleiche Blatt. Es gewinnt, wer länger hinschaut.']
          ]
        },
        {
          title: 'Der Nachahmer',
          who: 'paul',
          regel: 'nach',
          foes: ['paul'],
          fest: true,
          stack: 100,
          goal: { art: 'plus', n: 150, max: 16, gut: [5, 9] },
          talk: [
            ['paul', 'Guten Abend. … Guten Abend!'],
            ['paul', 'Irgendetwas macht mir alles nach. Oder ich ihm. Und jetzt mache ich dir alles nach.'],
            ['hans', 'Wer nur kopiert, merkt nie, wann er besser aufhören sollte.']
          ]
        },
        {
          title: 'Licht aus',
          who: 'yuki',
          regel: 'dunkel',
          foes: ['yuki', 'fatima', 'aylin'],
          goal: { art: 'pots', n: 7, max: 18, gut: [11, 14] },
          talk: [
            ['yuki', 'Irgendwer hat die Anzeige gehackt. Und zwar nicht ich!'],
            ['fatima', 'Komisch. Du hast heute zwei Schatten. Einer davon schaut in deine Karten.'],
            ['aylin', 'Merk dir, was du siehst. Es bleibt nicht lange.']
          ]
        },
        {
          title: 'Nie zweimal',
          who: 'hans',
          regel: 'nie',
          foes: ['hans', 'viktor', 'sophia'],
          goal: { art: 'pots', n: 7, max: 18, gut: [12, 15] },
          talk: [
            ['hans', 'Dein Schatten kennt jede deiner Gewohnheiten. Also gewöhn sie dir ab.'],
            ['viktor', 'Sie checken immer am Turn. Wussten Sie das? Er weiß es.'],
            ['hans', 'Mach nie zweimal das Gleiche. Dann läuft er ins Leere.']
          ]
        }
      ],
      boss: {
        title: 'Du gegen dich',
        stack: 60,
        mine: 54,
        goal: { duel: 25 },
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
    }
  ];
  // Hier passt der Rat des Trainers zur Regel. Überall sonst wäre er falsch
  const RAT = ['kasse', 'rate', 'suppe', 'kelle', 'mond', 'gift', 'marsch', 'dunkel'];
  const LISTE = KAPITEL.flatMap((k, c) =>
    k.level
      .map(l =>
        Object.assign({ stack: 100, deal: 'start', count: 'all', pass: 0.7 }, l, {
          rule: `${R.REGEL[l.regel][0]}. ${R.REGEL[l.regel][1]}`,
          blind: !RAT.includes(l.regel)
        })
      )
      .concat([
        Object.assign({ who: k.gast, foes: [k.gast], nacht: k.gast, deal: 'any', count: 'all', pass: 0.7, rule: 'Gewinn das Duell.' }, k.boss)
      ])
      .map((l, i) => Object.assign(l, { id: 31 + c * 5 + i, chapter: c, dark: true, gast: k.gast, help: 'end' }))
  );
  // Zwischenrufe der Gegner, wenn die Regel zuschlägt. Passen zu jedem
  const RUF = {
    rosen: ['Wo kommt denn die Rose her?', 'Nicht hinschauen!', 'Die Blume hat mich verraten!'],
    brief: ['Warum grinst du so?', 'Was steht da auf dem Zettel?', 'Hat hier jemand Post bekommen?'],
    kasse: ['Schon wieder zahlen?', 'Der Koffer wird immer schwerer.', 'Das war mein Kaffeegeld!'],
    weg: ['Danke, den nehme ich!', 'Oh, ist der schwer!', 'Komm her, mein Koffer!'],
    kopf: ['Warum schauen mich alle an?', 'Das Bild auf dem Steckbrief ist furchtbar.', 'Ich war es nicht!'],
    rate: ['Zum Glück muss ich nicht zahlen.', 'Der Koffer wird schwer.', 'Pünktlich zahlen ist wichtig!'],
    suppe: ['Hat sich die Karte gerade bewegt?', 'Das war vorhin noch eine andere!', 'Ich esse hier nichts mehr.'],
    mond: ['Meine Karte war gerade noch eine andere!', 'Auuuuu! … Entschuldigung.', 'Mir juckt das Fell. Ich habe gar kein Fell.'],
    hypnose: ['Ich … gehe … mit.', 'Meine Hand bewegt sich von allein!', 'Ich wollte doch aussteigen!'],
    marsch: ['Hört ihr die Trommeln?', 'Links, zwei, drei, vier!', 'Das wird mir zu teuer.'],
    saal: ['Wir haben die gleichen Karten. Oder?', 'Der Spiegel hat gezwinkert.'],
    dunkel: ['Wer hat das Licht ausgemacht?', 'Ich seh nichts!', 'Was lag da noch mal?']
  };
  // Die Szene am Anfang der geheimen Runde
  const GRUSS = [
    ['hans', 'Halt. Noch nicht aufstehen. Es gibt da etwas, das ich dir nie erzählt habe.'],
    ['magnus', 'Nachts kommen andere Gäste. Solche, gegen die nicht einmal ich spiele.'],
    ['vera', 'Sechs. Einer davon kennt dich schon sehr lange.'],
    ['schatten', 'Guten Abend. … Dreh dich ruhig nicht um.']
  ];
  const api = { LISTE, RUF, GRUSS };
  if (node) module.exports = api;
  else root.Nachtlevel = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
