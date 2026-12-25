/* Kurze Filme zu den Level-Zielen: Was muss ich tun, damit es „1 von 7“ heißt? Nur Daten und Ablauf, keine Anzeige (die steht in ui/17_lernfilm.js).
   Alle Hände sind echte Stellen aus dem Spiel (werkzeug/filmspot.js). tests/test_storyfilm.js prüft, dass der Trainer sie mit „Richtig“ bewertet und dass sie zählen.
   Szene: h eigene Karten, b Tisch, pot (mit allen Einsätzen), zahl was der Call kostet, geg [[Bot, letzter Zug, Einsatz]], zug [Art, Betrag], eq und need Chance und Preis in %.
   t: Schritte [Was wird gezeigt, Text]. karten | hand | outs | gegner | preis | groesse | knopf (Finger tippt), danach kommt von selbst „zählt“.
   Die Texte sind gesprochen (stimme/story/sprechen.py film): Wer einen Text ändert, muss ihn neu sprechen lassen. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports;
  const karten = t => (t ? t.split(' ').map(x => ('23456789TJQKA'.indexOf(x[0]) << 2) | 'shdc'.indexOf(x[1])) : []);
  const S = (h, b, pot, zahl, geg, zug, eq, need, t, o) => Object.assign({ h, b, pot, zahl, geg, zug, eq, need, t }, o);
  const FLUSS = 'Am River kommt keine Karte mehr. Dort hast du keine Outs, also zählt es nicht. Vor dem Flop auch nicht.';

  const FILME = {
    pots: {
      was: 'Pots gewinnen',
      szenen: [
        S('Qs Kh', '5s Qd 2s', 600, 0, [['lisa', 'Check', 0]], ['raise', 360], 86, null, [
          ['karten', 'Der Pot ist alles, was in der Mitte liegt. Den willst du dreimal gewinnen.'],
          ['hand', 'Du hast eine Dame, auf dem Tisch liegt auch eine. Das ist ein gutes Paar.'],
          ['gegner', 'Lisa checkt. Deine Hand ist stark, also setzt du.'],
          ['knopf', 'Lisa steigt aus. Der Pot gehört dir, und der Zähler springt hoch.']
        ])
      ],
      nicht: ['4d 9s', '', 'Mit schlechten Karten steigst du einfach aus. Das kostet fast nichts, der Zähler bleibt nur stehen.', { tat: 'Fold' }]
    },
    start: {
      was: 'Entscheidungen vor dem Flop',
      szenen: [
        S(
          'Kh Ad',
          '',
          150,
          100,
          [
            ['lisa', '', 0],
            ['gerda', 'Small Blind', 50],
            ['ben', 'Big Blind', 100]
          ],
          ['raise', 300],
          40,
          null,
          [
            ['karten', 'Noch liegt nichts auf dem Tisch. Du entscheidest nur mit deinen zwei Karten.'],
            ['hand', 'Ass und König gehören zu den besten Händen überhaupt. Damit erhöhst du.'],
            ['knopf', 'Richtig! Das war die erste Entscheidung, die zählt.']
          ]
        ),
        S(
          '4d 9s',
          '',
          150,
          100,
          [
            ['lisa', '', 0],
            ['gerda', 'Small Blind', 50],
            ['ben', 'Big Blind', 100]
          ],
          ['fold'],
          17,
          null,
          [
            ['karten', 'Vier und Neun passen nicht zusammen. Also weg damit.'],
            ['knopf', 'Auch Aussteigen zählt, wenn es richtig ist.']
          ]
        )
      ],
      nicht: ['Kh Ad', '7c Ks 2d', 'Sobald Karten auf dem Tisch liegen, bleibt der Zähler hier stehen.']
    },
    wert: {
      was: 'Einsätze nach dem Flop',
      szenen: [
        S('Kh 9h', 'Ts Kc 5s', 700, 0, [['lisa', '', 0]], ['raise', 420], 81, null, [
          ['karten', 'Drei Karten liegen da. Ab jetzt zählen deine Einsätze.'],
          ['hand', 'Du hast ein Paar Könige. Das ist hier oft die beste Hand.'],
          ['gegner', 'Lisa geht fast immer mit. Also setz und lass sie bezahlen.'],
          ['knopf', 'Richtig! Dieser Einsatz zählt.']
        ]),
        S('Kh Kd', '9c 2c 3s 4h', 1540, 0, [['lisa', 'Check', 0]], ['raise', 924], 85, null, [
          ['karten', 'Eine Karte später, und du bist immer noch vorn.'],
          ['knopf', 'Also gleich noch einmal setzen. Jede Runde zählt.']
        ])
      ],
      nicht: [
        '8d 7h',
        'Ts Kc 2s',
        'Mit einer schwachen Hand checkst du. Das ist richtig, zählt hier aber nicht. Verpasst du einen guten Einsatz, ist das ein Fehler.',
        { tat: 'Check' }
      ]
    },
    preis: {
      was: 'Antworten auf Einsätze',
      szenen: [
        S('7c Kc', '2c Jh Qh 2d', 1150, 450, [['rolf', 'Bet', 450]], ['fold'], 8, 28, [
          ['karten', 'Hier zählt nur deine Antwort, wenn ein Gegner setzt.'],
          ['gegner', 'Rolf setzt 450. Jetzt bist du dran.'],
          ['preis', 'Deine Chance ist 8 %. Der Preis verlangt 28 %. Das ist zu teuer.'],
          ['knopf', 'Aussteigen war richtig, und es zählt.']
        ]),
        S('Jh Ac', '5s 4h 8h Ad', 17250, 2800, [['chris', 'All-in', 2800]], ['call'], 66, 14, [
          ['karten', 'Zweites Beispiel. Du hast ein Paar Asse.'],
          ['gegner', 'Chris setzt alles, was er noch hat.'],
          ['preis', 'Deine Chance ist 66 %, nötig sind nur 14 %.'],
          ['knopf', 'Also gehst du mit. Wieder eine richtige Antwort.']
        ])
      ],
      nicht: ['Jh Ac', '5s 4h 8h', 'Setzt niemand, gibt es nichts zu beantworten. Dann bleibt der Zähler stehen.', { geg: [['chris', 'Check', 0]] }]
    },
    duell: {
      was: 'Das Duell gewinnen',
      szenen: [
        S('Jc Jh', 'Qc 9d 4d', 1050, 450, [['kalle', 'Bet', 450]], ['call'], 59, 30, [
          ['karten', 'Im Duell zählt kein einzelner Zug. Es zählt, wer am Ende mehr Chips hat.'],
          ['gegner', 'Dein Gegner setzt 450. Du hast ein Paar Buben.'],
          ['preis', 'Deine Chance ist 59 %, nötig sind 30 %. Da gehst du mit.'],
          ['knopf', 'So nimmst du ihm Stück für Stück die Chips ab.']
        ]),
        S('5s 4d', 'Js Tc Kd', 450, 250, [['kalle', 'Bet', 250]], ['fold'], 9, 36, [
          ['karten', 'Hier hast du gar nichts getroffen.'],
          ['knopf', 'Steig aus und warte auf eine bessere Hand. Du hast genug Zeit.']
        ])
      ]
    },
    platz: {
      was: 'Entscheidungen vor dem Flop',
      szenen: [
        S(
          'Kd 8h',
          '',
          150,
          100,
          [
            ['paul', '', 0],
            ['heidi', '', 0],
            ['susi', '', 0],
            ['karl', 'Small Blind', 50],
            ['ben', 'Big Blind', 100]
          ],
          ['fold'],
          18,
          null,
          [
            ['karten', 'Hier geht es darum, wo du sitzt. Es zählt nur, was du vor dem Flop machst.'],
            ['gegner', 'Du bist als Erster dran. Fünf Spieler kommen noch nach dir.'],
            ['knopf', 'König und Acht sind dafür zu schwach. Aussteigen ist richtig und zählt.']
          ]
        ),
        S(
          '9s Kc',
          '',
          150,
          100,
          [
            ['paul', 'Small Blind', 50],
            ['heidi', 'Big Blind', 100],
            ['susi', 'Fold', 0],
            ['karl', 'Fold', 0],
            ['ben', 'Fold', 0]
          ],
          ['raise', 300],
          41,
          null,
          [
            ['karten', 'Fast die gleiche Hand. Aber jetzt sind schon drei ausgestiegen.'],
            ['knopf', 'Du sitzt auf dem besten Platz. Da darfst du erhöhen.']
          ]
        )
      ],
      nicht: ['9s Kc', '7c Ks 2d', 'Sobald Karten auf dem Tisch liegen, bleibt der Zähler hier stehen.']
    },
    outs: {
      was: 'Entscheidungen mit Outs',
      szenen: [
        S('2d Kd', '9d 5d As', 900, 300, [['paul', 'Bet', 300]], ['call'], 41, 25, [
          ['karten', 'Outs sind Karten, die deine Hand besser machen. Schau auf das Karo.'],
          ['hand', 'Vier Karo siehst du schon. Eines fehlt dir zum Flush.'],
          ['outs', 'Neun Karo sind noch im Deck. Dazu sechs Karten für ein Paar. Das sind fünfzehn Outs.'],
          ['gegner', 'Jekyll setzt 300.'],
          ['preis', 'Deine Chance ist 41 %, nötig sind 25 %. Also mitgehen.'],
          ['knopf', 'Richtig! Du hattest Outs, darum zählt es.']
        ]),
        S('Qc 9c', '7h 3c Ac', 650, 0, [['paul', 'Check', 0]], ['raise', 390], 63, null, [
          ['karten', 'Wieder ein Flush-Draw, diesmal mit Kreuz. Jekyll checkt.'],
          ['knopf', 'Mit so vielen Outs darfst du auch selbst setzen. Das zählt genauso.']
        ])
      ],
      nicht: ['2d Kd', '9d 5d As 7c 8s', FLUSS]
    },
    zahlen: {
      was: 'Entscheidungen gegen einen Einsatz',
      szenen: [
        S('Th Qs', 'Td Js 4c', 900, 300, [['bruno', 'Bet', 300]], ['call'], 59, 25, [
          ['karten', 'Hier zählt jede Entscheidung, die dich Chips kosten würde.'],
          ['gegner', 'Bruno setzt 300. Im Pot liegen jetzt 900.'],
          ['preis', 'Der Preis ist 300 geteilt durch 1.200, also 25 %. Deine Chance ist 59 %.'],
          ['knopf', 'Die Chance ist höher als der Preis. Mitgehen ist richtig.']
        ]),
        S('Ad Jc', '9d 7s 5h Kh 3c', 2050, 700, [['clara', 'Bet', 700]], ['fold'], 11, 25, [
          ['karten', 'Jetzt hast du nichts getroffen, und Rubina setzt 700.'],
          ['preis', 'Der Preis ist wieder 25 %, deine Chance aber nur 11 %.'],
          ['knopf', 'Das ist zu teuer. Auch der Fold zählt.']
        ])
      ],
      nicht: [
        'Th Qs',
        'Td Js 4c',
        'Kannst du umsonst checken, kostet es nichts. Dann zählt es hier nicht.',
        { geg: [['bruno', 'Check', 0]], tat: 'Check' }
      ]
    },
    post: {
      was: 'Entscheidungen nach dem Flop',
      szenen: [
        S('Jd As', '7c 9h Ah', 700, 0, [['lisa', '', 0]], ['raise', 420], 82, null, [
          ['karten', 'Sobald drei Karten daliegen, zählt jede deiner Entscheidungen.'],
          ['hand', 'Du hast ein Paar Asse. Das ist stark, also setzt du.'],
          ['knopf', 'Richtig! Das war die erste.']
        ]),
        S('Ks 9d', '2d 4h Th 3h', 700, 0, [['lisa', 'Check', 0]], ['check'], 34, null, [
          ['karten', 'Hier hast du nichts getroffen, und Lisa geht gern mit.'],
          ['knopf', 'Dann ist Checken richtig. Auch das zählt.']
        ])
      ],
      nicht: ['Jd As', '', 'Vor dem Flop zählt hier noch nichts. Erst wenn drei Karten auf dem Tisch liegen.']
    },
    frei: {
      was: 'Setzen oder checken',
      szenen: [
        S('3d Qd', 'Td As 7s', 200, 0, [['susi', '', 0]], ['raise', 120], 39, null, [
          ['karten', 'Niemand hat gesetzt. Du darfst frei wählen: setzen oder checken.'],
          ['hand', 'Du hast noch nichts. Aber Roxy steigt schnell aus.'],
          ['knopf', 'Ein kleiner Bluff reicht oft. Richtig, das zählt.']
        ]),
        S('9h Th', '4c 6s Qd Ac', 1320, 0, [['susi', '', 0]], ['check'], 27, null, [
          ['karten', 'Hier ist Roxy schon mitgegangen. Dann hat sie meistens etwas.'],
          ['knopf', 'Jetzt lohnt sich kein Bluff mehr. Der Check ist richtig und zählt auch.']
        ])
      ],
      nicht: ['9h Th', '4c 6s Qd', 'Setzt Roxy zuerst, ist es keine freie Wahl mehr. Dann bleibt der Zähler stehen.', { geg: [['susi', 'Bet', 150]] }]
    },
    semi: {
      was: 'Entscheidungen mit Outs',
      szenen: [
        S('7s Qs', '6c 3s As', 650, 0, [['susi', 'Check', 0]], ['raise', 390], 65, null, [
          ['karten', 'Outs sind Karten, die deine Hand besser machen. Schau auf das Pik.'],
          ['hand', 'Vier Pik siehst du schon. Eines fehlt dir zum Flush.'],
          ['outs', 'Neun Pik sind noch im Deck. Dazu sechs Karten für ein Paar. Das sind fünfzehn Outs.'],
          ['gegner', 'Roxy checkt. Jetzt setzt du selbst, obwohl du noch nichts hast.'],
          ['knopf', 'Das ist der Semi-Bluff. Steigt sie aus, gewinnst du sofort. Sonst hast du noch deine Outs.']
        ]),
        S('7h 9h', 'Kc 6d 8d', 1000, 350, [['jonas', 'Bet', 350]], ['call'], 38, 26, [
          ['hand', 'Zweiter Weg: Dir fehlt eine Fünf oder eine Zehn zur Straße.'],
          ['gegner', 'Rico setzt 350.'],
          ['preis', 'Deine Chance ist 38 %, nötig sind 26 %.'],
          ['knopf', 'Also gehst du mit. Auch das zählt, denn du hattest Outs.']
        ])
      ],
      nicht: ['7s Qs', '6c 3s As Kd 2h', FLUSS]
    },
    groesse: {
      was: 'Einsätze in guter Größe',
      szenen: [
        S('Ad Jc', 'Ah 3d 8h', 700, 0, [['paul', '', 0]], ['raise', 420], 84, null, [
          ['karten', 'Du hast ein Paar Asse und willst setzen. Aber wie viel?'],
          ['groesse', 'Im Pot liegen 700. Gut ist etwa der halbe bis ganze Pot.'],
          ['knopf', '420 sind 60 % vom Pot. Das passt und zählt voll.']
        ]),
        S('6d 6h', 'Jd 3c 6c', 600, 0, [['nina', '', 0]], ['raise', 360], 94, null, [
          ['karten', 'Drei Sechser! Im Pot liegen 600.'],
          ['knopf', 'Wieder etwas mehr als der halbe Pot. Nur 100 wären zu wenig, dafür gäbe es höchstens einen halben Punkt.']
        ])
      ],
      nicht: ['8d 7h', 'Ts Kc 2s', 'Checkst du eine schwache Hand, ist das richtig, zählt hier aber nicht.', { tat: 'Check' }]
    },
    hoeher: {
      was: 'Antworten auf Erhöhungen',
      szenen: [
        S('8d 8s', '', 400, 150, [['max', 'Raise', 250]], ['call'], 55, 27, [
          ['karten', 'Dracula hat vor dem Flop erhöht. Deine Antwort darauf zählt.'],
          ['preis', 'Zwei Achter: Deine Chance ist 55 %, nötig sind 27 %.'],
          ['knopf', 'Also gehst du mit. Richtig!']
        ]),
        S(
          'Ad Ac',
          '',
          600,
          450,
          [
            ['willi', 'Small Blind', 50],
            ['toni', 'Big Blind', 100],
            ['falk', 'Raise', 450]
          ],
          ['raise', 1350],
          62,
          null,
          [
            ['karten', 'Mit zwei Assen willst du mehr Chips in der Mitte.'],
            ['knopf', 'Du erhöhst noch einmal. Auch das zählt.']
          ]
        ),
        S(
          '6d Ad',
          '',
          600,
          450,
          [
            ['willi', 'Small Blind', 50],
            ['toni', 'Big Blind', 100],
            ['falk', 'Raise', 450]
          ],
          ['fold'],
          28,
          43,
          [
            ['karten', 'Ass und Sechs sehen gut aus. Gegen so eine Erhöhung reicht das aber nicht.'],
            ['knopf', 'Aussteigen ist richtig und zählt genauso.']
          ]
        )
      ],
      nicht: ['8d 8s', '', 'Hat vor dir noch niemand erhöht, zählt es nicht.']
    },
    river: {
      was: 'Entscheidungen am River',
      szenen: [
        S('Kh Tc', '8c 9d Ks Kd 2s', 2900, 0, [['yuki', '', 0]], ['raise', 1740], 95, null, [
          ['karten', 'Alle fünf Karten liegen da. Das ist der River, und nur hier wird gezählt.'],
          ['hand', 'Du hast drei Könige. Das ist fast immer die beste Hand.'],
          ['knopf', 'Also setzen, damit Glitch noch bezahlt. Richtig!']
        ]),
        S('Jh Ks', 'Qs 4d 2d 5c Qc', 950, 350, [['clara', 'Bet', 350]], ['fold'], 12, 27, [
          ['karten', 'Hier hast du nichts getroffen, und Rubina setzt 350.'],
          ['preis', 'Deine Chance ist 12 %, nötig sind 27 %.'],
          ['knopf', 'Also aussteigen. Auch das zählt.']
        ])
      ],
      nicht: ['Kh Tc', '8c 9d Ks', 'Flop und Turn zählen hier nicht. Bleib mit guten Händen dabei, damit du den River siehst.']
    },
    kurz: {
      was: 'Entscheidungen vor dem Flop',
      szenen: [
        S(
          'As 8h',
          '',
          150,
          100,
          [
            ['ines', 'Small Blind', 50],
            ['max', 'Big Blind', 100],
            ['hans', 'Fold', 0]
          ],
          ['raise', 1000],
          41,
          null,
          [
            ['karten', 'Du hast kaum noch Chips. Dann gibt es nur zwei gute Züge: alles oder nichts.'],
            ['hand', 'Ein Ass auf dem besten Platz, das reicht.'],
            ['knopf', 'All-in! Richtig, das zählt.']
          ]
        ),
        S(
          '2d 3d',
          '',
          150,
          100,
          [
            ['ines', '', 0],
            ['max', 'Small Blind', 50],
            ['hans', 'Big Blind', 100]
          ],
          ['fold'],
          19,
          null,
          [
            ['karten', 'Zwei und Drei sind dafür zu schwach.'],
            ['knopf', 'Also aussteigen. Auch das zählt.']
          ]
        )
      ],
      nicht: ['As 8h', '', 'Erhöhst du nur ein bisschen, gibt es höchstens einen halben Punkt.', { halb: true, tat: 'Raise 200' }]
    },
    alle: {
      was: 'Alle Entscheidungen',
      szenen: [
        S(
          'Ac Kc',
          '',
          150,
          100,
          [
            ['lisa', '', 0],
            ['gerda', 'Small Blind', 50],
            ['ben', 'Big Blind', 100]
          ],
          ['raise', 300],
          41,
          null,
          [
            ['karten', 'Hier zählt jeder Zug, vor dem Flop und danach.'],
            ['knopf', 'Eine starke Hand erhöhst du. Das war die erste.']
          ]
        ),
        S('Ad Jc', '9d 7s 5h Kh 3c', 2050, 700, [['clara', 'Bet', 700]], ['fold'], 11, 25, [
          ['karten', 'Hier hast du nichts, und Rubina setzt 700.'],
          ['knopf', 'Aussteigen ist richtig und zählt genauso wie ein Einsatz.']
        ])
      ]
    }
  };
  // Welcher Film gehört zu welchem Level?
  const WELCHER = { 1: 'pots', 6: 'platz', 7: 'outs', 13: 'semi', 19: 'kurz', 29: 'kurz' },
    ART = {
      pre: 'start',
      bets: 'wert',
      price: 'preis',
      draw: 'outs',
      pay: 'zahlen',
      post: 'post',
      free: 'frei',
      raised: 'hoeher',
      river: 'river',
      sized: 'groesse'
    };
  const name = l => (l.dark ? '' : WELCHER[l.id] || (l.goal.duel ? 'duell' : l.goal.count ? ART[l.count] || 'alle' : ''));
  /* Welche Karten machen die Hand aus? Paar oder Drilling mit eigener Karte, sonst vier von einer Farbe, sonst vier in Folge, sonst die eigenen */
  function wichtig(sz) {
    const h = karten(sz.h),
      b = karten(sz.b),
      a = [...h, ...b],
      paar = a.filter(c => h.some(x => x >> 2 === c >> 2) && a.filter(x => x >> 2 === c >> 2).length > 1);
    if (paar.length) return paar;
    const farbe = a.filter(c => h.some(x => (x & 3) === (c & 3)) && a.filter(x => (x & 3) === (c & 3)).length > 3);
    if (farbe.length) return farbe;
    for (let r = 9; r >= 0; r--) {
      const f = a.filter(c => c >> 2 >= r && c >> 2 < r + 4);
      if (new Set(f.map(c => c >> 2)).size === 4 && f.some(c => h.includes(c))) return f;
    }
    return h;
  }
  // So viele dürfen ganz falsch sein
  const luft = l => {
    let k = 0;
    while (k < l.goal.count && (l.goal.count - k - 1) / l.goal.count >= l.pass - 1e-9) k++;
    return k;
  };
  const regel = l => {
    if (l.goal.pots) return 'Du hast 25 Hände Zeit. Warte in Ruhe auf gute Karten.';
    if (l.goal.duel) return `Nach ${l.goal.duel} Händen gewinnt, wer mehr Chips hat. Spielst du stark und hast nur Pech, gilt es auch.`;
    const k = luft(l);
    return `Nötig sind ${Math.round(l.pass * 100)} %. Von ${l.goal.count} ${k === 1 ? 'darf eine' : `dürfen ${k}`} falsch sein. Knapp daneben zählt halb.`;
  };
  /* Alle Schritte des Films für ein Level: {art, text, sz: Szene, nr, neu: neue Szene, plus: zählt danach} */
  function schritte(l) {
    const n = name(l),
      f = FILME[n];
    if (!f) return null;
    const z = [];
    f.szenen.forEach((s, nr) =>
      s.t.forEach(([art, text], i) => z.push({ art, text, sz: s, nr, neu: !i, plus: art === 'knopf' && (n === 'pots' ? !nr : n !== 'duell') }))
    );
    if (f.nicht) {
      const [h, b, text, o] = f.nicht;
      z.push({ art: 'nicht', text, sz: Object.assign({ h, b, pot: 0, zahl: 0, geg: [] }, o), nr: f.szenen.length, neu: true });
    }
    z.push({ art: 'regel', text: regel(l), sz: null, nr: f.szenen.length + 1, neu: true });
    return z;
  }
  const alleTexte = levels => [...new Set(levels.flatMap(l => (schritte(l) || []).map(x => x.text)))];
  const api = { FILME, name, wichtig, luft, regel, schritte, karten, alleTexte };
  if (node) module.exports = api;
  else root.Storyfilm = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
