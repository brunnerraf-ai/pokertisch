/* Wörterbuch fürs Watten: Begriffe antippen und kurz erklärt bekommen. Kennt keine Anzeige.
   Jeder Eintrag: [Schreibweisen im Text, Überschrift, Erklärung, {z: welche Karten dazu gezeigt werden, still: nur in der Liste}]
   z: 'krit' | 'maxi' | 'belli' | 'spitz' | 'schlag' | 'trumpf' | 'rechter' | 'blinde' | 'farben' | 'reihe' | 'stich' | 'zeichen' */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    W = node ? require('./watten.js') : root.Watten;
  if (node) require('./glossar.js');
  const G = node ? globalThis.Glossar : root.Glossar;
  const L = [
    [
      ['Stich', 'Stiche', 'Stichen', 'Stichs'],
      'Stich',
      'Jeder legt eine Karte in die Mitte. Die stärkste gewinnt, das ist ein <b>Stich</b>. Der Gewinner legt als Nächster aus.<br><br>Jeder hat fünf Karten, also gibt es höchstens fünf Stiche. Wer zuerst <b>drei</b> hat, gewinnt das Spiel.',
      { z: 'stich' }
    ],
    [
      ['stechen', 'sticht', 'stichst', 'gestochen'],
      'Stechen',
      'Deine Karte ist stärker als alle, die schon in der Mitte liegen. Bleibt das so, gehört der Stich dir.'
    ],
    [
      ['Schlag', 'Schläge', 'Schlags'],
      'Schlag',
      'Ein <b>Kartenwert</b>, der in diesem Spiel besonders stark ist, zum Beispiel alle vier Zehner. Angesagt wird er vor jedem Spiel vom Spieler nach dem Geber.',
      { z: 'schlag' }
    ],
    [
      ['Trumpf', 'Trümpfe', 'Trümpfen', 'Trumpffarbe', 'Trumpfkarte', 'Trumpfkarten'],
      'Trumpf',
      'Eine <b>Farbe</b>, die in diesem Spiel stärker ist als die anderen, zum Beispiel Herz. Ein Trumpf sticht jede normale Karte, sogar ein Ass.<br><br>Noch stärker sind nur die Blinden, der Rechte und die drei Kritischen.',
      { z: 'trumpf' }
    ],
    [
      ['Trumpf oder Kritisch'],
      'Trumpf oder Kritisch',
      'Liegt gleich als erste Karte des Spiels der Rechte auf dem Tisch, müssen die anderen einen Trumpf oder einen Kritischen dazulegen, wenn sie einen haben. Das gilt, bis ein Kritischer liegt.',
      { z: 'rechter' }
    ],
    [
      ['Farbe', 'Farben', 'Eichel', 'Gras', 'Schellen'],
      'Die vier Farben',
      'Bayerische Karten haben vier Farben: <b>Eichel, Gras, Herz und Schellen</b>. Jede hat acht Karten, zusammen sind das 32.',
      { z: 'farben' }
    ],
    [
      ['Kritische', 'Kritischen', 'Kritischer', 'Kritisch'],
      'Die drei Kritischen',
      'Drei Karten, die <b>immer alles</b> stechen, egal was angesagt ist: zuerst der Maxi, dann der Belli, dann der Spitz.',
      { z: 'krit' }
    ],
    [['Maxi'], 'Maxi', 'Der <b>Herz-König</b>. Er ist die höchste Karte beim Watten. Nichts sticht ihn.', { z: 'maxi' }],
    [['Belli'], 'Belli', 'Die <b>Schellen-Sieben</b>. Sie ist die zweithöchste Karte. Nur der Maxi sticht sie.', { z: 'belli' }],
    [['Spitz'], 'Spitz', 'Die <b>Eichel-Sieben</b>. Sie ist die dritthöchste Karte. Nur Maxi und Belli stechen sie.', { z: 'spitz' }],
    [
      ['Der Rechte', 'der Rechte', 'den Rechten', 'Rechten', 'Rechte', 'Rechter'],
      'Der Rechte',
      'Die eine Karte, die <b>Schlag und Trumpf zugleich</b> ist. Sind Zehner und Herz angesagt, ist es der Herz-Zehner. Nur die drei Kritischen stechen ihn.',
      { z: 'rechter' }
    ],
    [
      ['Blinde', 'Blinden', 'Blinder'],
      'Blinde',
      'Die Karten mit dem angesagten <b>Schlag</b> in den anderen drei Farben. Sie sind alle gleich stark: Wer seinen zuerst legt, sticht.',
      { z: 'blinde' }
    ],
    [
      ['Geht’s ihr?', 'Geht’s ihr', 'Gehst du?', 'Gehn ma'],
      'Geht’s ihr?',
      'Damit <b>erhöhst</b> du. „Wir gehen“ heißt: Ihr bekommt sofort die Punkte von vorher. „Wir bleiben“ heißt: Das Spiel zählt einen Punkt mehr. Sie können auch zurück erhöhen („Vier!“).<br><br>Danach dürfen nur die anderen wieder erhöhen.'
    ],
    [
      ['Wir gehen', 'Ich gehe'],
      'Gehen',
      'Ihr gebt dieses Spiel auf. Die anderen bekommen die Punkte, die bis dahin galten, also meistens 2. Das ist billiger, als ein teures Spiel zu verlieren.'
    ],
    [
      ['Wir bleiben', 'Ich bleibe', 'Halten', 'halten', 'gehalten', 'Gehalten', 'Hält'],
      'Bleiben',
      'Jemand hat „Geht’s ihr?“ gefragt und ihr spielt trotzdem weiter. Das Spiel zählt jetzt einen Punkt mehr. Manche sagen dazu auch halten.'
    ],
    [
      ['Gespannt', 'gespannt'],
      'Gespannt',
      'Euch fehlen höchstens <b>2 Punkte</b> bis zum Ziel. Ab dann dürft ihr nicht mehr erhöhen, und jedes Spiel zählt mindestens 3 Punkte.<br><br>Seid nur ihr gespannt, dürft ihr nach der Ansage aussteigen. Das kostet 2 Punkte statt 3.'
    ],
    [['Bummerl'], 'Bummerl', 'Eine verlorene Partie. Im Wirtshaus zahlt der Verlierer dafür oft eine Runde.'],
    [
      ['Geber', 'Gebers'],
      'Geber',
      'Er teilt die Karten aus. Am Tisch erkennst du ihn am runden <b>G</b>. Zu zweit und zu viert sagt er den Trumpf an. Nach jedem Spiel gibt der Nächste.'
    ],
    [
      ['Ansagen', 'ansagen', 'Ansage', 'angesagt', 'Ansager', 'sagst du an'],
      'Ansagen',
      'Vor jedem Spiel wird laut gesagt, was gilt: zuerst der <b>Schlag</b>, dann der <b>Trumpf</b>.<br><br>Den Schlag sagt der Nächste nach dem Geber an, den Trumpf der Geber. Zu dritt spielt der mit dem Schlag allein gegen die anderen zwei.'
    ],
    [
      ['Abheben', 'abheben', 'Heb ab', 'hebt ab'],
      'Abheben',
      'Vor dem Austeilen teilt ein Spieler den Stapel in zwei Teile. Kommt dabei ein Kritischer nach unten, darf er ihn behalten. Die anderen sehen nur, dass er einen hat, aber nicht, welchen.'
    ],
    [
      ['Schlagwechsel'],
      'Schlagwechsel',
      'Wer den Schlag ansagt, darf dem Geber den Tausch anbieten. Nimmt der an, sagt der <b>Geber</b> den Schlag an und der andere die <b>Farbe</b>. Gut, wenn man für keinen Schlag Karten hat.<br><br>Geht einmal je Spiel, nicht zu dritt.'
    ],
    [
      ['Absprache', 'Absprachen', 'absprechen'],
      'Absprache',
      'Du sagst deinem Partner klar, was du hast: nichts, einen Stich sicher oder zwei Stiche. Du kannst ihn auch fragen, ob ihr gehen sollt.<br><br>Das hört nur er. Die Gegner sehen nur, dass ihr tuschelt.'
    ],
    [
      ['Maschine', 'Maschinen'],
      'Maschine',
      'Maxi, Belli und Spitz <b>auf einer Hand</b>. Damit gewinnst du das Spiel sofort. Bei irgendwem am Vierertisch passiert das etwa in jedem 124. Spiel.',
      { z: 'krit' }
    ],
    [
      ['Deuten', 'deuten', 'deutest', 'deutet', 'gedeutet', 'Zeichen'],
      'Deuten',
      'Du zeigst deinem Partner heimlich mit dem Gesicht, was du hast. Ein Kuss heißt zum Beispiel: Ich habe den Maxi. Beim Watten ist das erlaubt.',
      { z: 'zeichen' }
    ],
    [
      ['Partie', 'Partien'],
      'Partie und Spiel',
      'Ein <b>Spiel</b> sind höchstens fünf Stiche und bringt meistens 2 Punkte. Eine <b>Partie</b> besteht aus vielen Spielen, bis jemand 11 oder 15 Punkte hat.'
    ],
    [
      ['Punkte'],
      'Punkte',
      'Ein gewonnenes Spiel bringt <b>2 Punkte</b>. Fragt jemand „Geht’s ihr?“ und die anderen bleiben, ist es jedes Mal einer mehr. Wer zuerst 11 (oder 15) hat, gewinnt die Partie.',
      { still: true }
    ],
    [
      ['Bierdeckel'],
      'Bierdeckel',
      'Hier steht, wie es steht. Oben die Punkte, jeder <b>Strich</b> ist einer. Die drei Kreise darunter sind die <b>Stiche</b> im laufenden Spiel. Sind drei rot, ist das Spiel gewonnen.',
      { still: true }
    ],
    [['Preiswatten'], 'Preiswatten', 'Ein Turnier mit acht Paaren. Wer verliert, ist draußen. Nach drei gewonnenen Partien seid ihr Sieger.'],
    [['Punktgeld'], 'Punktgeld', 'Ihr spielt um einzelne Punkte: Nach jedem Spiel zahlen die Verlierer den Gewinnern jeden Punkt in Chips.'],
    [
      ['Blatt des Tages'],
      'Blatt des Tages',
      'Fünf Spiele, bei denen heute alle genau dieselben Karten bekommen. So sieht man, wer am meisten daraus macht.'
    ],
    [
      ['Blatt'],
      'Blatt',
      'Die Karten, die du auf der Hand hast. Auch das ganze Kartenspiel heißt so: Das bayerische Blatt hat 32 Karten.',
      { z: 'farben' }
    ],
    [
      ['Ober'],
      'Ober und Unter',
      'Zwei Bildkarten, so wie Dame und Bube beim Poker. Der Ober ist stärker als der Unter. Von hoch nach tief geht es so:',
      { z: 'reihe' }
    ],
    [
      ['Farbe bedienen', 'bedienen'],
      'Farbe bedienen',
      'Dieselbe Farbe legen, die zuerst gespielt wurde. Bei vielen Kartenspielen ist das Pflicht, <b>beim Watten nicht</b>. Du darfst jede Karte legen.'
    ],
    [['zugeben'], 'Zugeben', 'Eine Karte zu einem Stich dazulegen, den schon jemand angefangen hat.'],
    [['Bluff', 'Blufft', 'blufft', 'bluffen'], 'Bluffen', 'Mit schlechten Karten „Geht’s ihr?“ fragen und hoffen, dass die anderen gehen.']
  ];
  /* Karten zum Begriff. r, s: angesagter Schlag und Trumpf, ohne laufendes Spiel Zehner und Herz als Beispiel. Liefert Kartennummern, die stärkste zuerst */
  function karten(z, r = 3, s = 2) {
    if (z === 'krit') return W.KRIT.slice();
    if (z === 'maxi') return [W.MAXI];
    if (z === 'belli') return [W.BELLI];
    if (z === 'spitz') return [W.SPITZ];
    if (z === 'reihe') return [7, 6, 5, 4, 3, 2, 1, 0].map(x => 8 + x);
    if (z === 'stich') return [15, 9, 18, 28]; // Gras-Ass sticht Gras-Acht, Herz-Neun und Schellen-Unter
    const all = Array.from({ length: 32 }, (_, c) => c),
      art = k => all.filter(c => W.kind(c, r, s) === k).sort((a, b) => W.power(b, b, r, s) - W.power(a, a, r, s));
    if (z === 'schlag') return all.filter(c => W.rank(c) === r).sort((a, b) => W.power(b, b, r, s) - W.power(a, a, r, s));
    if (z === 'trumpf') return art('trumpf');
    if (z === 'rechter') return art('haupt');
    if (z === 'blinde') return art('blind');
    return [];
  }
  const api = Object.assign(G.neu(L, 'w'), { karten, LIVE: ['schlag', 'trumpf', 'rechter', 'blinde'] });
  if (node) module.exports = api;
  else root.Wattwort = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
