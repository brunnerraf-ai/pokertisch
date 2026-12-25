/* Spuren: kleine Andeutungen auf die Nachtgäste, solange die geheime Runde noch zu ist. Kennt keine Anzeige (die steht in ui/19_spuren.js).
   Regel: Nirgends steht, dass es eine zweite Runde gibt. Jeder Satz darf nur neugierig machen.
   Stand: life.spur = { tag, n: Sätze heute, da: zuletzt gesagt, fund: {kennung: Datum}, f: letzter Fund, s: Schatten zuletzt gesehen, k: zuletzt geklopft } */
(function (root) {
  'use strict';
  // Was ein Bot am Tisch oder im Club fallen lässt. Die beiden echten Dozenten sagen nichts dazu
  const SATZ = {
    lisa: ['Hört ihr auch Musik aus dem Keller? … Haben wir einen Keller?', 'Gestern lag hier eine Rose. Von wem ist die?'],
    emma: ['Auf eurem Mond brennt Licht. Wohnt da jemand?', 'Zorp zählt sechs Herzschläge zu viel im Haus.'],
    otto: ['Hinter dir stand gerade jemand. … Nein. Doch. Nein.', 'Ich gehe immer vor Mitternacht. Fragt nicht, warum.'],
    toni: ['Ich bin mal die ganze Nacht geblieben. Nie wieder!', 'Unten ist mehr los als hier. Hab ich gehört!'],
    gerda: ['Ich lege abends immer ein Plätzchen mehr hin. Morgens ist es weg.', 'Jemand hat meine große Suppenkelle. Die ganz große.'],
    ben: ['Gäste: 30. Stühle: 36. Ergebnis: nicht plausibel.', 'Nachts misst mein Sensor Kerzenlicht. Quelle: unbekannt.'],
    paul: ['Wir sind zwei auf einem Stuhl. Unten sitzt einer mit zwei Leben.'],
    heidi: ['Gestern hat mich ein Haus überholt. Auf Hühnerbeinen! Diesmal stimmt es wirklich.'],
    rolf: ['Hinter dem Regal ist noch eine Tür. Geht uns nichts an.'],
    bruno: ['Wer nimmt hier eigentlich Schutzgeld aus der Kasse?!'],
    susi: ['Es gibt Gäste, die nicht in die Zeitung wollen. Unvorstellbar!'],
    chris: ['Ich hab hier jeden geschlagen! … Also jeden, der tagsüber kommt.'],
    karl: ['Frank hört Klopfen. Von unten.'],
    nina: ['Dreißig Stufen hoch. Runter sind es mehr. Ich hab nachgezählt.'],
    jonas: ['Ein Herr mit hellem Hut hat mir Schutz angeboten. Sehr überzeugend.'],
    fatima: ['Die beste Falle in diesem Haus ist nicht von mir.'],
    igor: ['Wer ganz oben ankommt, sieht erst, wie tief es hinuntergeht.'],
    clara: ['Da singt nachts einer unterm Fenster. Jede Nacht unter einem anderen.'],
    willi: ['Hab mal gegen einen gespielt, der war schon tot. Hat trotzdem erhöht.'],
    max: ['Nach Mitternacht bin ich hier nicht der Unheimlichste.'],
    yuki: ['Im Grundriss vom Club ist ein Raum ohne Namen. Passwortgeschützt.'],
    hans: ['Eines erzähle ich dir erst, wenn du so weit bist.', 'Du bist gut geworden. Bald muss ich dir etwas zeigen.'],
    ines: ['Ein Römer behauptet, er stehe über mir. Er traut sich nur nachts.'],
    vera: ['Es gibt noch eine Tür. … Ich habe nichts gesagt.', 'Dreh dich nicht um.'],
    viktor: ['Warmes Wachs, aber keine Kerze. Hier war jemand. Zweimal.'],
    aylin: ['Der Spiegel im Flur hat zurückgeschaut. Sonst mache ich das.'],
    leo: ['In meinem neuen Buch taucht ein sechster Verdächtiger auf. Er sitzt hinter dir.'],
    sophia: ['Falls ein Römer nach mir fragt: Ich bin nicht da.'],
    kalle: ['Unten brauche ich mehr Gläser als oben. Frag nicht.'],
    sina: ['Ein Schloss in diesem Haus ging nie auf. Es wird von innen geöffnet.'],
    aurelio: ['Im Fundbüro liegt ein Kranz aus echtem Gold. Nicht einmal ich fasse ihn an.'],
    blanche: ['Nach dem letzten Spiel kommt manchmal noch eins, chéri.'],
    magnus: ['Ich bin der Beste hier. Tagsüber.']
  };
  // Zwei Bots, {n} bist du
  const PAAR = [
    ['0:{b}, wem gehört eigentlich der leere Stuhl?', '1:Welcher leere Stuhl?', '0:Ach so. Nichts.'],
    ['0:Sollen wir es {n} sagen?', '1:Psst! Noch nicht.'],
    ['0:{b}, warst du gestern Nacht noch hier?', '1:Nein. Wieso?', '0:Dann hat jemand anderes auf deinem Platz gesessen.'],
    ['0:Wie viele Leute passen hier rein, {b}?', '1:Dreißig.', '0:Und wem gehören dann die sechs Mäntel?']
  ];
  // Aus dem Haus, eine Meldung im Kurier
  const MELDUNG = [
    [
      'Licht im Club, nachts um drei',
      'Der Hausmeister hat gemischte Karten gehört. Als er aufschloss, war der Tisch noch warm. Gestohlen wurde nichts. Es stand sogar ein Stuhl mehr da.'
    ],
    ['Treppe neu vermessen', 'Laut Plan hat sie dreißig Stufen. Der Handwerker kam dreimal auf mehr. Den Auftrag hat er zurückgegeben.'],
    [
      'Fundbüro',
      'Eine Rose, noch frisch. Eine Suppenkelle, sehr groß. Ein Lorbeerkranz, echtes Gold. Abzuholen an der Theke, aber bitte nicht nach Mitternacht.'
    ],
    ['Berichtigung', 'Gestern stand hier, der Club habe nur einen Eingang. Das stimmt nicht. Mehr dürfen wir dazu nicht drucken.'],
    ['Spiegel im Flur verhängt', 'Eine Besucherin sagt, ihr Spiegelbild sei vor ihr ausgestiegen. Es habe dabei gelächelt.'],
    ['Blumenladen ohne Blumen', 'Nachts gehen dort nur Koffer ein und aus. Der Inhaber, heller Hut, sagt dazu: „Alles Tulpen.“'],
    [
      'Riesenhuhn gesichtet',
      'Drei Zeugen, eine Beschreibung: groß, schnell, und obendrauf ein Haus mit Licht im Fenster. Münchhausen besteht darauf, dass er diesmal nicht dabei war.'
    ],
    [
      'Magnus geht jetzt immer um elf',
      'Warum, will er nicht sagen. „Man muss wissen, wann man nicht mehr der Stärkste im Raum ist.“ Er sah dabei zur Kellertreppe.'
    ]
  ];
  const ANZEIGE = [
    'Vermiete Haus, zwei Zimmer, zwei Beine. Läuft gut. B. J.',
    'Verloren: ein Leben. Habe noch eins, hänge aber daran. R.',
    'Bewahre Ihre Chips auf. Quittung gibt es keine. Der Blumenladen am Eck.',
    'Suche die Dame vom Balkon. Ich hatte wenig Zeit und ein offenes Fenster. C.',
    'Rom sucht Verstärkung. Eigene Sandalen mitbringen. Treffpunkt nach Einbruch der Dunkelheit.',
    'Ich lese diese Zeitung auch gerade. Über deine Schulter.'
  ];
  // Die Anfangsbuchstaben ergeben zusammen ein Wort
  const MOND = [
    'Mut hilft heute. Eine Lampe auch.',
    'Oben ist nicht immer das Ende.',
    'Nachts spielen andere Leute.',
    'Dreißig ist eine schöne Zahl zum Weitermachen.'
  ];
  // Dinge, die im Club liegen bleiben
  const FUND = {
    rose: 'Eine Rose, noch frisch. Am Stiel hängt ein Zettel: „Bis heute Nacht.“',
    koffer: 'Ein Koffer. Er ist abgeschlossen, und jemand hat „Blumen“ daraufgeschrieben.',
    kelle: 'Eine Suppenkelle, so lang wie dein Arm. Sie ist noch warm.',
    kerze: 'Eine Kerze. Du pustest sie aus. Sie geht wieder an.',
    kranz: 'Ein goldener Lorbeerzweig. Eingeritzt steht darauf: XXX, und dahinter ein Pfeil.',
    spiegel: 'Ein Stück Spiegel. Dein Spiegelbild blinzelt einen Moment zu spät.'
  };
  const GANZ = 'Sechs Dinge hast du jetzt. Sie gehören sechs verschiedenen Leuten.',
    FLUESTERN = ['Noch nicht.', 'Du hast nichts gesehen.', 'Bald.', 'Dreh dich wieder um.'];
  const pick = (l, r) => l[Math.floor(r() * l.length)];
  // Wer die ersten 30 Level fast geschafft hat, hört mehr
  const stufe = sterne => Math.min(3, Math.floor(Object.keys(sterne || {}).filter(k => +k <= 30).length / 8));
  const stand = (life, tag) => {
    const s = life.spur || (life.spur = {});
    if (s.tag !== tag) Object.assign(s, { tag, n: 0 });
    return s;
  };
  /* Darf jetzt ein Satz fallen? Höchstens 2 am Tag, für Fortgeschrittene bis 4 */
  function darf(life, tag, sterne, nachts, r = Math.random) {
    const k = stufe(sterne);
    return stand(life, tag).n < 2 + Math.min(2, k) && r() < (0.03 + k * 0.012) * (nachts ? 2 : 1);
  }
  /* ids: wer da ist. Liefert {a, b, lines} wie Talk.dialog oder {id, text} und zählt mit */
  function satz(life, tag, ids, r = Math.random) {
    const s = stand(life, tag),
      l = ids.filter(id => SATZ[id]);
    if (l.length > 1 && r() < 0.25) {
      const a = pick(l, r),
        b = pick(
          l.filter(x => x !== a),
          r
        );
      s.n++;
      return { a, b, lines: pick(PAAR, r).map(z => ({ who: z[0] === '0' ? a : b, text: z.slice(2) })) };
    }
    const frei = l.flatMap(id => SATZ[id].map(text => ({ id, text }))).filter(x => x.text !== s.da);
    if (!frei.length) return null;
    const x = pick(frei, r);
    s.n++;
    s.da = x.text;
    return x;
  }
  /* Kurier: art wechselt mit der Ausgabe, damit nicht jeden Tag etwas dasteht */
  function zeitung(nr) {
    const k = nr % 5,
      q = Math.floor(nr / 5);
    return k === 1 || k === 4
      ? { meldung: MELDUNG[(q * 2 + (k === 4 ? 1 : 0)) % MELDUNG.length] }
      : k === 2
        ? { anzeige: ANZEIGE[q % ANZEIGE.length] }
        : k === 3
          ? { mond: MOND }
          : {};
  }
  /* Was heute im Club liegt: jeden Tag etwas anderes, bis alles gefunden ist */
  function fundHeute(life, tag) {
    const s = stand(life, tag),
      offen = Object.keys(FUND).filter(k => !(s.fund || {})[k]);
    return s.f === tag || !offen.length ? null : offen[Math.floor(Date.parse(tag) / 864e5) % offen.length];
  }
  function gefunden(life, tag, k) {
    const s = stand(life, tag);
    s.fund = Object.assign({}, s.fund, { [k]: tag });
    s.f = tag;
    return Object.keys(s.fund).length;
  }
  const api = { SATZ, PAAR, MELDUNG, ANZEIGE, MOND, FUND, GANZ, FLUESTERN, stufe, stand, darf, satz, zeitung, fundHeute, gefunden };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Spuren = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
