/* Der Pokertisch-Kurier: jeden Tag eine Ausgabe. Alles hängt nur am Datum und an den eigenen Zahlen, darum lesen alle am selben Tag dieselben Anzeigen und Horoskope.
   Kennt keine Anzeige. NEUES: was sich im Spiel getan hat, das Neueste zuerst (hier eintragen, dann sehen es auch die Freunde) */
(function (root) {
  'use strict';
  const NEUES = [
    [
      '2027-01-02',
      'Blattgold hat jetzt Zug',
      'Den Hebel ziehst du jetzt von Hand. Neu sind Jokerregen, Goldmünzen und eine große Show ab dem zehnfachen Einsatz.'
    ],
    [
      '2027-01-02',
      'Blackjack ist eröffnet',
      'Näher an 21 als die Bank. Verdoppelte Karten deckst du selbst auf, und jede Bank geht auf ihre eigene Art unter.'
    ],
    [
      '2027-01-01',
      'Blattgold steht im Spielesaal',
      'Unser erster Automat. Das wertvollste Symbol ist dein eigenes Gesicht, fünf Goldkarten ergeben ein Pokerblatt.'
    ],
    [
      '2027-01-01',
      'Doppelt oder nichts',
      'Chips aus Boxen und vom Automaten kannst du jetzt verdoppeln. Oder verlieren. Rot oder Schwarz, Chance genau 50 zu 50.'
    ],
    [
      '2026-12-31',
      'Der Spielesaal ist offen',
      'Rechts im Club auf „Spiele“ tippen: Omaha, Kreuzpoker, Stirnpoker und fünf weitere. Allein oder online mit Freunden.'
    ],
    [
      '2026-12-31',
      'Zweimal laufen lassen',
      'Alles drin? Dann such dir aus, ob der Rest der Karten einmal, zweimal oder viermal kommt. Jeder Lauf zählt seinen Teil.'
    ],
    [
      '2026-12-30',
      'Du in der Zeitung',
      'Großer Pot oder neues Level? Dann steht es morgen hier, mit Honorar für dich. Oben wartet jeden Tag eine Wette.'
    ],
    ['2026-12-30', 'Kleider zu Chips', 'Im Kleiderschrank hat jedes Teil ein Preisschild. Tipp darauf und mach es zu Chips.'],
    [
      '2026-12-29',
      'Wie gut spielst du wirklich?',
      'Die Analyse sagt es dir jetzt in einem Satz, mit Gründen. Zu finden unter Lernen, Analyse, Verlauf.'
    ],
    ['2026-12-28', 'Mehr für die Besten', 'Die Preise der Wochen-Rangliste wachsen jetzt kräftig mit deinem Level. Dazu gibt es Level-Truhen.'],
    [
      '2026-12-28',
      'Sprüche statt Chat',
      'Tipp online auf die blaue Sprechblase: 33 fertige Sprüche je Spiel, passend zur Lage. Frei schreiben geht nicht mehr.'
    ],
    [
      '2026-12-27',
      'Lisa erklärt mit Stimme',
      'Jede Erklärung wird jetzt vorgelesen. Zu laut oder schon bekannt? Der Lautsprecher in der Blase schaltet sie stumm.'
    ],
    [
      '2026-12-27',
      'Watten wie im Wirtshaus',
      '„Geht’s ihr?“ „Wir gehen!“ Mit „Absprache“ sagt ihr euch, wie viele Stiche ihr macht. Neu ist auch der Schlagwechsel.'
    ],
    [
      '2026-12-27',
      'Neue Stimmen in der Story',
      'Kalle, Vera, Zeus, Graf Dracula und alle anderen sprechen jetzt richtig. Am besten den Ton anmachen.'
    ],
    [
      '2026-12-27',
      'Kleiderschrank und Frisur',
      'Im Kleiderschrank siehst du jetzt, wie selten ein Teil ist. Und der Mittelscheitel fällt endlich ins Gesicht.'
    ],
    ['2026-12-27', 'Von Kopf bis Fuß', 'Tipp auf einen Gegner oder Freund: Du siehst jetzt die ganze Figur, mit Kleidung bis zu den Schuhen.'],
    ['2026-12-26', 'Ein Frack für Meisterdetektive', 'Wer alle zwölf Stücke im Notizbuch hat, bekommt von Hans etwas, das es in keinem Shop gibt.'],
    ['2026-12-26', 'Ruhiger und flüssiger', 'Der Hintergrund steht jetzt still, Tische ruckeln weniger, und online hilft ein Funkloch-Schutz.'],
    ['2026-12-26', 'Wer hat den größten Pot?', 'Neuer Reiter in der Rangliste. Den größten Pot siehst du auch auf der Karte jedes Spielers.'],
    ['2026-12-26', 'Deine Spielzeit', 'Auf dem Schild unter deiner Figur steht jetzt, wie lange du schon spielst. Mehr unter Trophäen.'],
    ['2026-12-26', 'Online ohne Warten', 'Dein Zug steht jetzt sofort auf dem Tisch. Auch volle Tische laufen deutlich flüssiger.'],
    ['2026-12-26', 'Augen auf am Tisch', 'Manchmal liegt unter deinen Karten mehr als nur Karten. Dann lohnt sich ein Blick auf 🙂.'],
    ['2026-12-25', 'Hans hat eine neue Stimme', 'Er klingt jetzt wie der alte Kartenfuchs, der er ist. Anhören: Lernen, Story, „So geht’s“.'],
    ['2026-12-25', 'Siegeffekte', 'Dein Siegeffekt läuft jetzt nur noch bei großen Gewinnen, ab 10 Big Blinds.'],
    [
      '2026-12-25',
      'Überall spielen',
      'Auch am PC, Laptop und iPad: <nobr>brunnerraf-ai.github.io/pokertisch</nobr> öffnen und mit deinem Namen anmelden.'
    ],
    [
      '2026-12-25',
      'Filme zu jedem Level',
      'Unklar, was im Level zählt? Tipp beim Ziel auf „So geht’s“, dann zeigt Hans es dir. Level 13 zählt jetzt richtig.'
    ],
    ['2026-12-25', 'Musik mit Gesang', 'Ab jetzt laufen Lieder mit und ohne Gesang im Wechsel. Umstellen kannst du das in den Optionen unter Musik.'],
    [
      '2026-12-25',
      'Erklärungen aus',
      'Du kennst dich schon aus? Tipp bei Lisa auf „Nie mehr zeigen“ oder schalte sie oben rechts in den Optionen ab.'
    ],
    ['2026-12-25', 'Watten', '„Geht’s ihr?“ geht jetzt jederzeit, auch wenn ein anderer dran ist. Online sucht ihr euch die Bots selbst aus.'],
    ['2026-12-25', 'Farben für jedes Handy', 'Karten sind jetzt immer weiß und alle Farben stimmen, auch wenn dein Browser im Dunkelmodus läuft.'],
    ['2026-12-25', 'Story mit Pause', 'App zu, mitten im Level? Kein Problem, unter Lernen spielst du genau dort weiter.'],
    ['2026-12-25', 'Alle Truhen auf einmal', 'Mehrere Boxen gesammelt? Mit „Alle aufmachen“ geht es ruckzuck.'],
    ['2026-12-24', 'Bescherung', 'Vom 24. bis 26. Dezember liegt im Club jeden Tag ein Geschenk für dich.'],
    ['2026-12-24', 'Bayerische Gewinneffekte', 'Beim Watten feiern jetzt Brezen, Freibier und ein Krake mit Hut. Anschauen: Shop, Siege.'],
    ['2026-12-24', 'Kassenbon', 'Wer den Tisch verlässt, bekommt eine Abrechnung mit Stempel.'],
    ['2026-12-24', 'Watten', 'Rechts im Club geht es rüber ins Wirtshaus. Fachwörter kannst du antippen.']
  ];
  const START = Date.UTC(2026, 11, 17); // erste Ausgabe
  // [Kennung des Bots, Überschrift, Text]. Nur erfundene Figuren, keine echten Menschen
  const KLATSCH = [
    [
      'karl',
      'Frank Stein verlegt wieder ein Ohr',
      'Das Fundbüro des Clubs bittet um Mithilfe. Es ist das linke, leicht grünlich, und hört auf den Namen Frank. Hinweise nimmt jeder Tisch entgegen.'
    ],
    [
      'emma',
      'Zorp plant Poker auf dem Mars',
      'Die Schwerkraft sei ideal, heißt es: Chips fliegen dort dreimal so weit. Wer mitkommt, soll einen Pulli und eigene Luft mitbringen.'
    ],
    [
      'lisa',
      'Lisa geht weiter mit',
      'Auch gestern ging sie bei fast jeder Hand mit. „Irgendwann kommt bestimmt was“, sagt sie. Statistiker haben um eine Pause gebeten.'
    ],
    [
      'max',
      'Graf Dracula verlässt früh den Tisch',
      'Er habe vor Sonnenaufgang noch einen Termin, sagt er, in einer Kiste. Sein Chipstapel sah da schon auffällig blass aus.'
    ],
    [
      'vera',
      'Vera schweigt zu allem',
      'Unser Reporter stellte ihr zwölf Fragen. Sie hob einmal die Augenbraue. Die Redaktion wertet das als Rekord.'
    ],
    ['ines', 'Zeus lässt es donnern', 'Nach einem verlorenen Pot flackerte im ganzen Club das Licht. Der Elektriker bittet um ruhigere Karten.'],
    [
      'magnus',
      'Magnus verlangt roten Teppich',
      'Für den Weg vom Tisch zur Theke. Es sind vier Meter. Der Antrag wurde vertagt, der Teppich ist schon bestellt.'
    ],
    [
      'viktor',
      'Sherlock Holmes löst den Keks-Fall',
      'Krümel am Ärmel, Schokolade am Stuhl: Für ihn war alles klar. Der Keks bleibt trotzdem verschwunden. Zorp schweigt.'
    ],
    [
      'willi',
      'Willi kündigt Bluff an',
      'Er wolle „demnächst mal was riskieren“. Seit der Ankündigung steigen alle aus. Willi hält den Plan für aufgegangen.'
    ],
    ['heidi', 'Münchhausen ritt auf einem Ass', 'Vom Flop bis nach Hamburg, wird versichert. Zeugen gibt es keine. Man war ja oben.'],
    [
      'gerda',
      'Gerda backt für die Verlierer',
      'Wer drei Hände am Stück verliert, bekommt ein Plätzchen. Seitdem ist auffällig, wie oft Willi aussteigt.'
    ],
    ['aylin', 'Medusa braucht neue Spiegel', 'Drei Gegner sitzen seit gestern sehr still am Tisch. Der Club prüft, ob das noch ein Pokerface ist.'],
    ['ben', 'BEN-7 hat gelacht', 'Der Roboter lachte gestern 1,2 Sekunden lang. Techniker prüfen, ob es Absicht war.'],
    ['clara', 'Käpt’n Rubina sticht in See', 'Weit kam das Schiff nicht, es steht im Hinterhof. Die Mannschaft meutert seit dem Abendessen.'],
    [
      'otto',
      'Otto erzählt wieder von 1974',
      'Es ging um zwei Paare in einem Zug nach Rosenheim. Die Geschichte dauert vierzig Minuten. Am Ende gewinnt er.'
    ],
    [
      'paul',
      'Jekyll & Hyde bitten um getrennte Rechnungen',
      'Der eine gibt Trinkgeld, der andere nimmt es wieder mit. Das Personal sucht das Gespräch, mit beiden.'
    ],
    ['toni', 'Toni färbt die Haare um', 'Grün sei zu ruhig geworden. Der Club schließt vorsorglich die Fenster.'],
    ['sophia', 'Kleopatra badet in Chips', 'Geplant war Milch, aber die war aus. Der Abfluss ist seitdem ein Fall für Rolf.'],
    ['nina', 'Nina gewinnt gegen den Automaten', 'Der Kaffeeautomat gab ihr zwei Becher für einen. Sie nennt es Value.'],
    ['igor', 'Meister Takeo wartet', 'Seit zwei Stunden schaut er auf denselben Chip. Der Chip hat inzwischen aufgegeben.'],
    [
      'rolf',
      'Rolf repariert den Stuhl',
      'Er wackelt jetzt nach links statt nach rechts. Wer links sitzt, sieht seitdem die Karten des Nachbarn. Rolf nennt das einen Zufall.'
    ],
    [
      'yuki',
      'Glitch gewinnt schon vor dem Spiel',
      'Die Anzeige meldete den Sieg um 19 Uhr, gespielt wurde um 20 Uhr. Die Technik spricht von einem Einzelfall, zum achten Mal.'
    ],
    [
      'jonas',
      'Rico Rendite rät zum Kauf',
      'Empfohlen werden rote Chips, grüne seien überbewertet. Wer nachfragt, bekommt eine Visitenkarte und keine Antwort.'
    ],
    ['susi', 'Roxy Skandal bestreitet alles', 'Auch das, was noch niemand behauptet hat. Unsere Redaktion bestreitet, davon gewusst zu haben.']
  ];
  // Nur für alle, die den Nachtgast schon an ihrem Tisch haben
  const NACHTKLATSCH = [
    [
      'casanova',
      'Casanova verlässt das Haus',
      'Wie immer durchs Fenster. Diesmal war es das Erdgeschoss, er war sichtlich enttäuscht. Die Rosen lagen schon vor der Tür.'
    ],
    [
      'capot',
      'Al Capot spendet dem Tierheim',
      'Einen Koffer, ungeöffnet. Das Tierheim möchte ihn auch nicht öffnen. Eine Quittung hat niemand verlangt.'
    ],
    [
      'baba',
      'Baba Jaga parkt falsch',
      'Ihr Haus stand quer über zwei Plätzen und scharrte. Der Strafzettel wurde gefressen. Die Suppe war trotzdem sehr gut.'
    ],
    [
      'raisputin',
      'Raisputin wieder gesund',
      'Vergiftet, eisgekühlt, ausgestiegen: Er kam zum Frühstück und bat um Nachschlag. Die Ärzte haben gekündigt.'
    ],
    [
      'caesar',
      'Cäsar führt eigene Zeitrechnung ein',
      'Der Juli dauert jetzt bis zu seinem nächsten Sieg. Der Senat stimmte einstimmig zu, er war auch allein im Raum.'
    ],
    [
      'schatten',
      'Schatten gibt erstes Interview',
      'Er antwortete auf jede Frage genau das, was unser Reporter gerade dachte. Das Gespräch wurde nach zwei Minuten abgebrochen.'
    ]
  ];
  const ZEICHEN = [
    ['♠', 'Pik'],
    ['♥', 'Herz'],
    ['♦', 'Karo'],
    ['♣', 'Kreuz']
  ];
  const STERNE = [
    'Heute nicht bluffen. Außer jemand schaut weg.',
    'Ein Paar kommt selten allein. Heute schon.',
    'Die Sterne sagen: aussteigen. Die Sterne spielen aber auch nicht mit.',
    'Jemand am Tisch denkt an dich. Vermutlich an deine Chips.',
    'Ein König klopft an. Lass ihn nicht draußen stehen.',
    'Geduld zahlt sich aus. Ungeduld zahlt den Pot.',
    'Dein Glück kommt am River. Bring ein Handtuch mit.',
    'Vermeide heute Streit, Zugluft und Sieben-Zwei.',
    'Eine alte Bekannte kehrt zurück: die Herz-Dame.',
    'Du bist heute schwer zu lesen. Auch für dich selbst.',
    'Venus steht auf dem Button. Greif an.',
    'Trink etwas, bevor du All-in gehst. Wasser reicht.',
    'Ein Freund braucht deinen Rat. Sag ihm: Fold.',
    'Heute gewinnt, wer zuletzt lacht. Üb schon mal.',
    'Große Pläne, kleine Karten. Tausch die Reihenfolge.',
    'Der Mond ist rund wie ein Chip. Mehr sehen wir gerade nicht.'
  ];
  const ANZEIGEN = [
    'Suche Watt-Partner. Kann nicht deuten, aber schön schauen. Chiffre: Spitz.',
    'Verschenke Pechsträhne, kaum gebraucht. Nur an Selbstabholer.',
    'Tausche zwei Asse gegen eine Umarmung. Nur ernst gemeinte Angebote.',
    'Verloren: Pokerface, mittelgroß. Der ehrliche Finder schweigt bitte.',
    'Biete Nachhilfe im Aussteigen. Erste Stunde: gar nicht erst anfangen.',
    'Schwarze Sonnenbrille gesucht. Sehe zu viel. V.',
    'Gebrauchter Bluff, einmal aufgeflogen, günstig abzugeben.',
    'Wirtshaus sucht Bedienung für sechs Krüge auf einmal. Tentakel von Vorteil.',
    'Wer hat am Freitag meinen Dealer-Knopf gegessen? Es war kein Keks.',
    'Verkaufe Raumschiff, Garagenwagen, neun Monde gelaufen. Zorp.',
    'Suche jemanden, der mir sagt, dass der Call richtig war.',
    'Chor der Verlierer probt mittwochs. Es werden noch hohe Stimmen gesucht.',
    'Biete Glücksbringer mit Garantie. Garantie ohne Glück.',
    'Maßgeschneiderte Fracks für alle, die gleich alles gewinnen. Reinigung bei Tränen gratis.'
  ];
  const WETTER = [
    'Schnee bis zum Flop, danach einzelne Asse.',
    'Heiter bis All-in. Am Abend zieht ein Bluff auf.',
    'Dichter Nebel über den Karten. Sicht: zwei Stück.',
    'Im Wirtshaus trocken, von innen feucht.',
    'Hochdruck am Button, Tiefdruck im Small Blind.',
    'Vereinzelt Straßen, im Süden glatt.',
    'Chipregen, örtlich begrenzt auf den Nachbartisch.',
    'Mild. Ideal zum Aussteigen.',
    'Gewitter am River. Bitte Fenster und Hände schließen.'
  ];
  const TIPPS = [
    'Zwei Karten einer Farbe werden bis zum River nur in rund 6 % der Fälle ein Flush. Die Farbe allein ist kein Grund zum Mitgehen.',
    'Mit einem Paar auf der Hand triffst du am Flop in rund 12 % der Fälle einen Drilling, also etwa jedes achte Mal.',
    'Vier Karten zum Flush nach dem Flop: In rund 35 % der Fälle kommt die fünfte bis zum River.',
    'Eine Straße, die an beiden Enden offen ist, kommt nach dem Flop in rund 31 % der Fälle noch an.',
    'Ass und König treffen bis zum River in knapp der Hälfte der Fälle mindestens ein Paar.',
    'Kostet der Call 50 und liegen 150 im Pot, reichen dir 25 % Gewinnchance.',
    'Wer zuletzt dran ist, sieht erst, was alle anderen tun. Darum lohnen sich auf dem Button mehr Hände.',
    'Setz mit starken Händen selbst. Wer nur mitgeht, gewinnt kleine Pots mit großen Karten.',
    'Beim Watten sind Maxi, Belli und Spitz die drei höchsten Karten, egal was Trumpf ist.',
    'Ein Bluff über die Hälfte des Pots muss nur in jedem dritten Fall klappen, um sich zu lohnen.'
  ];
  const zahl = n => Math.round(n).toLocaleString('de-DE');
  // Zufall, der nur vom Tag abhängt
  function wuerfel(nr) {
    let s = (nr * 2654435761) >>> 0 || 1;
    return n => {
      s ^= s << 13;
      s >>>= 0;
      s ^= s >>> 17;
      s ^= s << 5;
      s >>>= 0;
      return s % n;
    };
  }
  const nehmen = (l, n, w) => {
    const a = l.slice(),
      o = [];
    while (n-- && a.length) o.push(a.splice(w(a.length), 1)[0]);
    return o;
  };
  const nummer = tag => Math.floor((Date.parse(tag + 'T00:00:00Z') - START) / 864e5) + 1;
  /* x: {tag, name, rec: Rekorde aus memory.js, watt: Werte aus wattspiel.js, woche: [{name, p, ich}] nach Punkten, spur: Andeutungen aus spuren.js oder nichts, nacht: Kennungen der freigeschalteten Nachtgäste} */
  function ausgabe(x) {
    const nr = Math.max(1, nummer(x.tag)),
      w = wuerfel(nr),
      n = x.name || 'Unbekannt',
      R = x.rec || {},
      T = x.watt || {},
      alt = d => (d ? Math.round((Date.parse(x.tag) - Date.parse(d)) / 864e5) : 99),
      frisch = (R.best || []).filter(b => alt(b.d) < 2).sort((a, b) => b.s - a.s)[0];
    // Aufmacher: das Wichtigste, was über dich zu berichten ist
    const M = [];
    if (frisch && frisch.s >> 20 > 3)
      M.push({
        titel: `${n} zeigt ${frisch.n}!`,
        text: `Als die Karten aufgingen, wurde es still. ${zahl(frisch.p)} Chips lagen in der Mitte${frisch.foe ? `, ${frisch.foe} hatte bis zuletzt mitgehalten` : ''}. „So etwas sieht man nicht alle Tage“, sagt ein Zuschauer, der es fast alle Tage sieht.`,
        karten: frisch.c
      });
    if ((R.h || 0) >= 50 && R.net > 0)
      M.push({
        titel: `${n} macht Kasse`,
        text: `Nach ${zahl(R.h)} Händen steht ein Plus von ${zahl(R.net)} Chips in den Büchern, dazu ${zahl(R.w)} gewonnene Pots. Der größte: ${zahl(R.pot)}. Die Bank hat vorsorglich neue Türme bestellt.`
      });
    if ((R.h || 0) >= 50 && R.net <= 0)
      M.push({
        titel: `${n}: „Das Glück ist nur kurz draußen“`,
        text: `${zahl(R.h)} Hände, ${zahl(R.w)} gewonnene Pots, der größte über ${zahl(R.pot)} Chips. Unterm Strich fehlt noch etwas. Fachleute rechnen mit einer Wende, sobald die nächste gute Hand kommt.`
      });
    if ((T.p || 0) >= 3)
      M.push({
        titel: T.w * 2 >= T.p ? `Im Wirtshaus zittern sie vor ${n}` : `${n} zahlt die nächste Runde`,
        text: `${zahl(T.p)} Partien Watten, ${zahl(T.w)} davon gewonnen${T.mach ? `, dazu ${T.mach === 1 ? 'eine Maschine' : zahl(T.mach) + ' Maschinen'}` : ''}. ${T.w * 2 >= T.p ? 'Der Wirt überlegt, die Bierdeckel einzurahmen.' : 'Der Wirt lächelt und schreibt an.'}`
      });
    if (!M.length)
      M.push({
        titel: R.h ? `${n} mischt den Club auf` : `Neues Gesicht im Club: ${n}`,
        text: R.h
          ? `Erst ${zahl(R.h)} ${R.h === 1 ? 'Hand' : 'Hände'} gespielt, und schon kennt jeder den Namen. Die Stammgäste rücken zusammen, einer hat sogar seinen Platz am Fenster angeboten.`
          : 'Die Stammgäste haben den Stuhl schon abgewischt. Gespielt wird um Chips und Ehre, wobei die Chips leichter zu bekommen sind.'
      });
    const L = (x.woche || []).filter(p => p.p > 0),
      ich = L.findIndex(p => p.ich);
    let woche = null;
    if (L.length > 1)
      woche = {
        titel: ich === 0 ? `Niemand kommt an ${n} vorbei` : `${L[0].name} führt die Woche an`,
        text: `${L.slice(0, 3)
          .map((p, i) => `${i + 1}. ${p.name} (${zahl(p.p)})`)
          .join(
            ', '
          )}.${ich > 2 ? ` ${n} folgt auf Platz ${ich + 1}.` : ich === 0 ? ` Der Vorsprung: ${zahl(L[0].p - L[1].p)} Punkte.` : ich > 0 ? ` Zur Spitze fehlen ${n} noch ${zahl(L[0].p - L[ich].p)} Punkte.` : ''} Gezählt wird bis Sonntag.`
      };
    const neu = NEUES.filter(e => alt(e[0]) >= 0 && alt(e[0]) < 15).slice(0, 4),
      spur = x.spur ? x.spur(nr) : {},
      nk = NACHTKLATSCH.filter(k => (x.nacht || []).includes(k[0]));
    let sterne = nehmen(STERNE, 4, w);
    if (spur.mond) sterne = spur.mond;
    const anzeigen = nehmen(ANZEIGEN, 3, w).slice(0, woche ? 2 : 3); // immer gleich viele ziehen, sonst wird das Wetter bei jedem anders
    if (spur.anzeige) anzeigen[anzeigen.length - 1] = spur.anzeige;
    return {
      nr,
      haupt: frisch && frisch.s >> 20 > 3 ? M[0] : M[(nr + 1) % M.length], // eine frische Traumhand steht immer vorn
      klatsch: nk.length && nr % 3 === 0 ? nk[(nr / 3) % nk.length] : KLATSCH[nr % KLATSCH.length],
      meldung: spur.meldung || null,
      woche,
      neu,
      horoskop: ZEICHEN.map((z, i) => [z[0], z[1], sterne[i]]),
      anzeigen,
      wetter: WETTER[w(WETTER.length)],
      tipp: TIPPS[nr % TIPPS.length]
    };
  }
  const api = { NEUES, KLATSCH, NACHTKLATSCH, ausgabe, nummer };
  root.Kurier = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(globalThis);
