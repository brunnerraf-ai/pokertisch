/* Die 30 Level der geheimen Runde: sechs Kapitel, jedes gehört einem Boss. Erst vier Tische gegen sein Gefolge (GEFOLGE in bots.js), jeder mit eigener Regel (nachtregeln.js),
   dann das Duell (nacht.js). Die letzten Gegner vor dem Finale sind die Schatten der fünf besiegten Bosse.
   Kennt keine Anzeige. fest: Chips bleiben von Hand zu Hand. blind: Der Trainer kann hier nicht helfen, weil er die Regel nicht kennt.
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
          who: 'gond',
          regel: 'rosen',
          foes: ['gond', 'colombina', 'contessa'],
          goal: { art: 'pots', n: 7, max: 18, gut: [12, 15] },
          talk: [
            ['gond', 'Willkommen in Venedig! Vorsicht, die Stufe ist nass. Und voller Rosen.'],
            ['colombina', 'Die sind alle von Casanova. Wer eine bekommt, muss eine Karte zeigen. Hausregel!'],
            ['gond', 'Er lässt ausrichten: Erst musst du an uns vorbei.']
          ]
        },
        {
          title: 'Der Liebesbrief',
          who: 'colombina',
          regel: 'brief',
          foes: ['colombina', 'gond', 'contessa'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 35, max: 16, gut: [8, 12] },
          talk: [
            ['colombina', 'Psst! Ein Briefchen. „Mein Engel, hier sind die Karten deines Nachbarn.“ Ohne Absender.'],
            ['contessa', 'Ich erkenne die Handschrift. Mir schreibt er auf besserem Papier.'],
            ['colombina', 'Mal kriegt es den einen, mal den anderen. Lies genau!']
          ]
        },
        {
          title: 'Herzenssache',
          who: 'contessa',
          regel: 'herz',
          foes: ['contessa', 'colombina', 'gelosi'],
          goal: { art: 'herz', n: 9, max: 22, gut: [12, 17] },
          talk: [
            ['contessa', 'Er sammelt Herzen. Meins hat er zweimal genommen und einmal zurückgegeben.'],
            ['gelosi', 'HERZEN?! Wessen Herzen?!'],
            ['contessa', 'Liegt eins auf dem Tisch, nehmen Sie es sich, Kindchen. Bevor er es tut.']
          ]
        },
        {
          title: 'Aus dem Fenster',
          who: 'gelosi',
          regel: 'erwischt',
          foes: ['gelosi', 'gond', 'contessa'],
          goal: { art: 'pots', n: 7, max: 24, gut: [13, 17] },
          talk: [
            ['gelosi', 'WER WAR AUF MEINEM BALKON?!'],
            ['gond', 'Der Kluge geht, bevor die Tür aufgeht, Signore. Meine Gondel wartet unten.'],
            ['gelosi', 'Dreimal lasse ich mich nicht täuschen. Beim dritten Mal erkenne ich dich!']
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
          ['gelosi', 'DA IST ER! HALTET IHN! … Gut. Erst die Karten. Dann ich.'],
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
          who: 'gino',
          regel: 'kasse',
          foes: ['gino', 'stella', 'zahl'],
          goal: { art: 'koffer', n: 3, max: 22, gut: [11, 16] },
          talk: [
            ['gino', 'Chicago, Hinterzimmer. Da steht ein Koffer. Frag nicht, was drin ist.'],
            ['zahl', 'Laut Buch eins: Blumenzwiebeln.'],
            ['gino', 'Jeder legt was rein. Wer am Ende die besten Karten zeigt, darf reingreifen. Sagt der Boss.']
          ]
        },
        {
          title: 'Ein Angebot',
          who: 'stella',
          regel: 'bluff',
          foes: ['stella', 'gino', 'zahl'],
          goal: { art: 'bluff', n: 6, max: 18, gut: [11, 14] },
          talk: [
            ['stella', 'Weißt du, wie Capot verhandelt, Schatz? Er macht ein Angebot, und alle gehen.'],
            ['zahl', 'Neun von zehn Pots gewinnt er, ohne eine Karte zu zeigen. Ich führe darüber Buch. Beide Bücher.'],
            ['stella', 'Mach es ihm nach. Applaus gibt es nur, wenn der Saal leer ist.']
          ]
        },
        {
          title: 'Kopfgeld',
          who: 'schrank',
          regel: 'kopf',
          foes: ['schrank', 'gino', 'stella', 'zahl'],
          goal: { art: 'kopf', n: 3, max: 22, gut: [11, 16] },
          talk: [
            ['schrank', 'Steckbrief. Der Boss setzt was aus. Auf einen von uns.'],
            ['gino', 'Auf uns?! Wir arbeiten für ihn!'],
            ['schrank', 'Eben. Er weiß, was wir kosten. Hol dir den, auf den er zeigt.']
          ]
        },
        {
          title: 'Zahltag',
          who: 'zahl',
          regel: 'rate',
          foes: ['zahl', 'schrank', 'stella'],
          fest: true,
          stack: 60,
          goal: { art: 'bleib', n: 0, max: 15, gut: [30, 12] },
          talk: [
            ['zahl', 'Ihr Schutzgeld ist fällig. Vor jeder Hand. Es ist leider nicht steuerlich absetzbar.'],
            ['schrank', 'Und es steigt.'],
            ['zahl', 'Bleiben Sie im Plus, dann sagen wir dem Boss, Sie wären bereit für ihn.']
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
          ['schrank', 'Boss, das ist der, der den Koffer hat. Und das Kopfgeld. Und meinen Respekt.'],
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
          who: 'stroh',
          regel: 'suppe',
          foes: ['stroh', 'kasimir', 'moos'],
          goal: { art: 'pots', n: 7, max: 18, gut: [12, 15] },
          talk: [
            ['stroh', 'Hallo! Du bist im Wald falsch abgebogen. Das machen alle. Kommt keiner zurück.'],
            ['kasimir', 'Riechst du das? Sie kocht. Dann verwandelt sich hier alles. Gestern war ich kurz ein Teewagen.'],
            ['stroh', 'Pass auf den Flop auf! Da kocht immer eine Karte mit!']
          ]
        },
        {
          title: 'Die Suppenkelle',
          who: 'kasimir',
          regel: 'kelle',
          foes: ['kasimir', 'stroh', 'krahk'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 50, max: 16, gut: [7, 11] },
          talk: [
            ['kasimir', 'Schau, was ich gefunden habe. Ihre Kelle. Sie sucht sie seit Dienstag.'],
            ['krahk', 'Krah! Eine schlechte Karte rein, eine neue raus!'],
            ['kasimir', 'Aber leise. Wenn sie es merkt, war es der Rabe.']
          ]
        },
        {
          title: 'Drei Zutaten',
          who: 'moos',
          regel: 'zutaten',
          deal: 'zutat',
          foes: ['moos', 'krahk', 'stroh'],
          goal: { art: 'zutaten', n: 3, max: 24, gut: [12, 17] },
          talk: [
            ['moos', 'Hrrrm. Das Rezept steht in meiner Rinde. Ein Paar, zwei Paare und etwas Kräftiges.'],
            ['stroh', 'Und was ist mit Salz?'],
            ['moos', 'Salz hat sie. Dir fehlt der Rest. Such.']
          ]
        },
        {
          title: 'Vollmond',
          who: 'krahk',
          regel: 'mond',
          foes: ['krahk', 'kasimir', 'moos', 'stroh'],
          goal: { art: 'mond', n: 4, max: 24, gut: [13, 18] },
          talk: [
            ['krahk', 'Krah! Der Mond geht auf. Jetzt hält hier nichts mehr seine Form.'],
            ['moos', 'Hrrrm. Was du festhältst, verwandelt sich. Halt es trotzdem fest.'],
            ['krahk', 'Der Schlüssel zum Haus gehört mir. Gewinnst du, darfst du dran riechen. Vielleicht aufschließen.']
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
          ['krahk', 'Dreimal gekrächzt, Tür auf. Den Schlüssel will ich zurück! Krah!'],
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
          who: 'ludmilla',
          regel: 'gift',
          foes: ['ludmilla', 'fjodor', 'boris'],
          fest: true,
          stack: 25,
          goal: { art: 'plus', n: 25, max: 14, gut: [5, 9] },
          talk: [
            ['ludmilla', 'Willkommen im Winterpalast! Ein Tässchen Tee? … Oh. Sie haben schon getrunken.'],
            ['fjodor', 'Bittermandel. Der Meister nimmt das zum Frühstück.'],
            ['ludmilla', 'Das Gegengift kostet doppelt so viel, wie Sie dabeihaben. Trinken Sie langsam. Spielen Sie schnell.']
          ]
        },
        {
          title: 'Nur eine Kerze',
          who: 'fjodor',
          regel: 'kerze',
          foes: ['fjodor', 'petzow', 'ludmilla'],
          goal: { art: 'pots', n: 6, max: 18, gut: [11, 14] },
          talk: [
            ['fjodor', 'Der Wind hat alle Lichter ausgeblasen. Bis auf mich.'],
            ['petzow', 'Brumm. Ich sehe nur die Hälfte.'],
            ['fjodor', 'Eine Karte im Licht, eine im Dunkeln. So ist das ganze Leben. Bitte nicht niesen.']
          ]
        },
        {
          title: 'Schau mich an',
          who: 'petzow',
          regel: 'hypnose',
          foes: ['petzow', 'fjodor', 'ludmilla'],
          fest: true,
          stack: 60,
          goal: { art: 'plus', n: 35, max: 18, gut: [6, 12] },
          talk: [
            ['petzow', 'Eins, zwei, Tatze. Er hat mich nur kurz angeschaut. Das war am Dienstag.'],
            ['ludmilla', 'Sehen Sie nicht hin, wenn seine Augen leuchten. Wir … gehen … dann … alle mit.'],
            ['petzow', 'Brumm! Du kannst weggehen. Wir nicht. Nutz das!']
          ]
        },
        {
          title: 'Drei Leben',
          who: 'boris',
          regel: 'kerzen',
          foes: ['boris', 'petzow', 'fjodor'],
          fest: true,
          weg: true,
          stack: 12,
          goal: { art: 'sturz', n: 3, max: 40, gut: [14, 22] },
          talk: [
            ['boris', 'HALT! Hinter dieser Tür sitzt er. Hier kommt keiner durch! Außer durch mich!'],
            ['fjodor', 'Drei Kerzen brennen für dich. Für uns nur je eine. Das ist sehr knapp gerechnet.'],
            ['boris', 'Kurze Stapel, schnelle Entscheidung. So kämpft die Garde!']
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
          ['ludmilla', 'Sieben Tassen, Meister. Sieben! Ich habe langsam kein Geschirr mehr.'],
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
          who: 'legio1',
          regel: 'marsch',
          foes: ['legio1', 'legio2', 'legio3'],
          fest: true,
          stack: 40,
          goal: { art: 'platz', n: 2, max: 16, gut: [1.8, 1] },
          talk: [
            ['legio1', 'Ave! Primus, Secundus, Tertius. Du stehst der Legion im Weg.'],
            ['legio2', 'Ich hab die Trommel! Wenn ich trommle, steigen die Blinds!'],
            ['legio3', 'Alle vier Hände. Wer zu lange wartet, wird überrannt. Frag Gallien.']
          ]
        },
        {
          title: 'Brot und Spiele',
          who: 'gladi',
          regel: 'gross',
          foes: ['gladi', 'legio2', 'legio3'],
          goal: { art: 'gross', n: 3, max: 22, gut: [11, 16] },
          talk: [
            ['gladi', 'WILLKOMMEN IN DER ARENA! Achtzigtausend! Alle wegen mir!'],
            ['legio2', 'Bei kleinen Pots werfen die mit Brot! Hartem Brot!'],
            ['gladi', 'Also gib ihnen einen GROSSEN Pot! Sonst gibt es Daumen runter!']
          ]
        },
        {
          title: 'Die Belagerung',
          who: 'grantus',
          regel: 'belagert',
          seat: 'bb',
          deal: 'defend',
          foes: ['grantus', 'legio1', 'legio3'],
          goal: { art: 'mauer', n: 0, max: 15, gut: [4, 2] },
          talk: [
            ['grantus', 'DU BIST UMSTELLT! VON ALLEN SEITEN! … Wer hat die Leiter vergessen? PRIMUS!'],
            ['legio1', 'Fünf Mauern hast du. Wir haben Zeit. Und leider auch Befehle.'],
            ['grantus', 'Nicht jede Mauer ist es wert! Das sage ich dir als … WARUM HELFE ICH DIR?!']
          ]
        },
        {
          title: 'Provinzen',
          who: 'intrigus',
          regel: 'provinz',
          foes: ['intrigus', 'grantus', 'gladi', 'legio1'],
          goal: { art: 'provinz', n: 4, max: 18, gut: [8, 12] },
          talk: [
            ['intrigus', 'Mein Freund! Vier Provinzen, vier Statthalter. Einer davon bin zufällig ich.'],
            ['grantus', 'TEILE UND HERRSCHE! So steht es im Handbuch!'],
            ['intrigus', 'Nehmen Sie allen etwas ab. Den anderen zuerst, wenn ich bitten darf. Dann bringe ich Sie zu ihm.']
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
          ['grantus', 'IMPERATOR! Die Legion ist … äh … verhindert.'],
          ['caesar', 'Dann mache ich es selbst. Wie immer.']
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
          who: 'sch_casanova',
          regel: 'saal',
          foes: ['sch_casanova'],
          goal: { art: 'saal', n: 3, max: 18, gut: [8, 13] },
          talk: [
            ['sch_casanova', 'Dreh dich nicht um. … Zu spät. Ich bin, was du von Casanova übrig gelassen hast.'],
            ['sch_casanova', 'Hier haben alle das gleiche Blatt. Es gewinnt, wer länger hinschaut.']
          ]
        },
        {
          title: 'Der Nachahmer',
          who: 'sch_raisputin',
          regel: 'nach',
          foes: ['sch_raisputin'],
          fest: true,
          stack: 100,
          goal: { art: 'plus', n: 150, max: 16, gut: [5, 9] },
          talk: [
            ['sch_raisputin', 'Guten Abend. … Guten Abend. Ich übe noch.'],
            ['sch_raisputin', 'Checkst du, checke ich. Erhöhst du, erhöhe ich. Ich war einmal ein Mönch. Jetzt bin ich nur noch das, was du tust.'],
            ['hans', 'Wer nur kopiert, merkt nie, wann er besser aufhören sollte.']
          ]
        },
        {
          title: 'Licht aus',
          who: 'sch_baba',
          regel: 'dunkel',
          foes: ['sch_baba', 'sch_capot', 'sch_casanova'],
          goal: { art: 'pots', n: 6, max: 18, gut: [11, 14] },
          talk: [
            ['sch_baba', 'Das Feuer ist aus. Der Kessel ist kalt. Aber sehen kann ich noch.'],
            ['sch_capot', 'Drei gegen einen, im Dunkeln. Rein geschäftlich.'],
            ['sch_baba', 'Merk dir, was du siehst, Kindchen. Es bleibt nicht lange.']
          ]
        },
        {
          title: 'Nie zweimal',
          who: 'sch_caesar',
          regel: 'nie',
          foes: ['sch_caesar', 'sch_raisputin', 'sch_capot'],
          goal: { art: 'pots', n: 6, max: 18, gut: [12, 15] },
          talk: [
            ['sch_caesar', 'Auch du? Schon wieder du? Dann weiß ich, was du tun wirst. Du tust immer dasselbe.'],
            ['hans', 'Er kennt jede deiner Gewohnheiten. Also gewöhn sie dir ab.'],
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
