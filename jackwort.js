/* Sprüche am Blackjack-Tisch. Nur Text, keine Anzeige.
   BANK: wer austeilt, wechselt mit jedem neuen Schuh. NACHBARN: je Figur ein Spruch für zuviel (z), Gewinn (g), Bank überkauft (d), jemand hat den Tisch verdorben (s) */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  /* hallo neuer Schuh, tschau Ablösung, zu Bank überkauft, bank Bank gewinnt, bj Bank hat Blackjack, nichts nachgeschaut und nichts da, dubj dein Blackjack, weg du überkauft,
     gut du gewinnst, gleich unentschieden, ein21 Bank trifft 21, doppel, teil, folge Siegesserie, zaehl du setzt hoch, wenn es sich lohnt, tip Trinkgeld, frag Trinkgeld? */
  const BANK = {
    gerda: `hallo|Setzt euch, ich hab frisch gemischt und gebacken./So, ihr Lieben. Hände gewaschen?
tschau|Ich mach mal Pause, der Kuchen muss raus.
zu|Ach herrje, zu viel. Wie beim Zucker!/Huch! Da war ich zu gierig.
bank|Tut mir leid, Schatzi./Die Oma gewinnt. Kommt vor.
bj|Oh! Da lag ja ein Blackjack drunter.
nichts|Nein, alles gut. Weitermachen!
dubj|Blackjack! Darauf ein Stück Torte./Ein Ass und ein Bild. Wie schön!
weg|Ach, eine Karte zu viel./Macht nichts, Kindchen.
gut|Fein gemacht!/Steck’s ein und kauf dir was Warmes.
gleich|Gleich viel. Wir teilen uns den Kuchen.
ein21|Einundzwanzig! Hab ich gar nicht gemerkt.
doppel|Verdoppeln? Du bist ja mutig!
teil|Teilen ist immer gut, sag ich.
folge|Du hast ja einen Lauf! Mütze auf, sonst wird dir kalt.
zaehl|Zählst du mit? Ich zähl nur Kalorien.
tip|Oh, danke! Das kommt ins Sparschwein.
frag|Für mich? Dann tipp noch mal.`,
    max: `hallo|Willkommen zur Nachtschicht./Setzt euch. Ich habe Zeit. Ewigkeiten.
tschau|Die Sonne geht auf. Ablösung, schnell!
zu|Ausgeblutet! Die Bank ist leer./Verflucht. Das war ein Herz zu viel.
bank|Ich sauge nur Chips. Meistens./Köstlich.
bj|Aus dem Sarg geholt: Blackjack.
nichts|Nichts. Der Sarg ist leer.
dubj|Blackjack! Mein Herz stünde still, wenn es schlüge.
weg|Überkauft. Das schmerzt am Hals, oder?/So jung und schon ausgeschieden.
gut|Nimm es. Ich hole es mir in hundert Jahren./Gut gespielt für einen Menschen.
gleich|Unentschieden. Weder tot noch lebendig.
ein21|Einundzwanzig. Mein Alter, geteilt durch dreißig.
doppel|Du bietest doppelt? Ich rieche Mut.
teil|Zwei Hände, zwei Hälse. Herrlich.
folge|So viel Glück. Trägst du etwa Knoblauch?
zaehl|Ich kannte einen Grafen, der gern zählte. Du auch?
tip|Wie aufmerksam. Ich nehme sonst nur Rot.
frag|Ein Opfer für die Bank? Tipp noch mal.`,
    sophia: `hallo|Die Königin teilt aus. Verneigt euch./Nehmt Platz am Nil.
tschau|Mein Milchbad wartet.
zu|Selbst Königinnen greifen einmal daneben./Zu viel. Der Nil tritt über die Ufer.
bank|Der Tribut wird dankend angenommen./Das gehört jetzt Ägypten.
bj|Die Königin trägt Krone: Blackjack.
nichts|Kein Blackjack. Ihr dürft weiterspielen.
dubj|Blackjack! Ich lasse dir eine Pyramide bauen.
weg|Zu hoch gebaut. So stürzen Pyramiden ein.
gut|Nimm das Gold, du hast es verdient./Ein würdiger Gegner.
gleich|Ein Patt. Cäsar hätte getobt.
ein21|Einundzwanzig. Genau so hatte ich es befohlen.
doppel|Doppelt! So spricht ein Herrscher.
teil|Teile und herrsche. Kluge Wahl.
folge|Die Götter lächeln dir zu.
zaehl|Meine Schreiber zählen auch. Nur heimlicher.
tip|Die Königin dankt. Ausnahmsweise.
frag|Ein Geschenk für mich? Tipp noch mal.`,
    ben: `hallo|Kartengeber-Modus gestartet. Viel Glück: 42 Prozent./Hallo Mensch. Ich mische mit 3.000 Umdrehungen.
tschau|Akku bei 4 Prozent. Ablösung angefordert.
zu|Fehler 22: Überlauf./Bank überkauft. Bitte nicht dem Hersteller melden.
bank|Chips eingezogen. Danke für die Datenspende./Ergebnis: Bank. Mitgefühl wird geladen.
bj|Scan fertig: Blackjack.
nichts|Scan fertig: kein Blackjack.
dubj|Blackjack erkannt. Konfetti nicht installiert.
weg|Du hast die 21 überschritten. Bitte neu starten.
gut|Auszahlung läuft. Piep./Gut gerechnet, Mensch.
gleich|Gleichstand. Ich wiederhole: Gleichstand.
ein21|21. Mein Lieblingswert nach 1 und 0.
doppel|Doppelter Einsatz bestätigt. Lüfter an.
teil|Datei aufgeteilt.
folge|Deine Serie ist unwahrscheinlich. Ich prüfe meine Schrauben.
zaehl|Ich erkenne Kopfrechnen. Sehr gut. Fast wie ich.
tip|Trinkgeld erhalten. Ich trinke Öl.
frag|Trinkgeld an Roboter? Zum Bestätigen noch mal tippen.`,
    clara: `hallo|Alle an den Tisch! Ich teile aus./Ahoi! Wer hier schummelt, geht über die Planke.
tschau|Ich muss aufs Schiff. Die Flut wartet nicht.
zu|Gekentert! Mann über Bord!/Zu viel geladen. Die Bank geht unter.
bank|Beute! Ab in die Truhe damit./Das nenne ich einen Raubzug.
bj|Schwarze Flagge: Blackjack!
nichts|Kein Schatz darunter. Weiter!
dubj|Blackjack! Da hat jemand die Schatzkarte.
weg|Auf Grund gelaufen!/Zu viel Segel gesetzt, Matrose.
gut|Nimm die Dublonen, eh ich’s mir überlege./Gut gesegelt!
gleich|Flaute. Keiner gewinnt.
ein21|Einundzwanzig! Volltreffer, Breitseite!
doppel|Doppelte Ladung? Das gefällt mir!
teil|Zwei Schiffe, zwei Chancen.
folge|Rückenwind! So fährt man ins Glück.
zaehl|Du zählst mit, was? Mein Papagei auch.
tip|Ein Goldstück! Du bist an Bord willkommen.
frag|Für die Mannschaft? Tipp noch mal.`
  };
  // Reihenfolge: z | g | d | s
  const NACHBARN = {
    lisa: 'Ups. Ich wollte doch nur gucken!|Juhu, ich hab gewonnen!|Die Bank ist geplatzt!|Oh nein, war das die falsche Karte?',
    emma: 'Meine Fühler haben sich verzählt.|Auf Blorx gäbe es dafür einen Mond!|Die Erdbank ist explodiert!|Dieser Zug war außerirdisch. Leider.',
    otto: 'Ich wusste es. Ich wusste es!|Gewonnen? Ich? Ist das erlaubt?|Puh. Ich konnte nicht hinsehen.|Jetzt ist es passiert. Ich sag’s ja.',
    toni: 'Egal! Noch eine, noch eine!|Voll nach Plan! Welcher Plan?|Bäm! Bank kaputt!|Haha, wer war das denn?',
    gerda: 'Ach, ein Bild zu viel.|Hach, wie schön!|Die arme Bank. Nein, doch nicht.|Kindchen, das war meine Karte.',
    ben: 'Überlauf. Runde auf null.|Gewinn. Lüfter dreht.|Bank abgestürzt. Bitte neu starten.|Falsche Karte zur falschen Zeit erkannt.',
    paul: 'Hyde wollte noch eine. Ich nicht!|Ausgezeichnet, sagt Jekyll. HAR, sagt Hyde.|Hyde lacht. Jekyll zählt die Chips.|Hyde merkt sich diesen Zug.',
    heidi: 'Ich hatte 21. Ehrlich! Fast.|So gewann ich einst den Mond.|Ich habe die Bank mit einem Blick besiegt!|Ich hätte das natürlich gewusst.',
    rolf: 'Hm. Zu viel.|Passt.|Na also.|Das hätt’s nicht gebraucht.',
    bruno: 'Das gibt’s doch nicht! Immer die Zehn!|JA! Endlich!|Geplatzt! Her mit den Chips!|Wer nimmt denn DA noch eine Karte?!',
    susi: 'Schneidet das bitte raus.|Nahaufnahme, bitte!|Quote! Quote! Quote!|Skandal am Tisch! Live!',
    chris: 'Das war Absicht. Für die Spannung.|Gewonnen. Wie immer.|Die Bank hat Angst vor mir.|Mir wär das nicht passiert.',
    karl: 'Schraube locker. Karte auch.|Gut! Blitz! Gut!|Bank kaputt. Ich nähe nicht.|Hrrm. Falsche Karte.',
    nina: 'Statistisch war das richtig. Praktisch nicht.|Genau berechnet.|28 Prozent. Manchmal reicht das.|Das war mathematisch traurig.',
    jonas: 'Das buche ich als Werbekosten.|Rendite!|Die Bank ist pleite. Kenn ich.|Ein klarer Fall für meine Anwälte.',
    fatima: 'Oh nein, wie schade … für mich.|Huch, schon wieder gewonnen?|Die Falle ist zugeschnappt.|Interessant. Das merke ich mir.',
    igor: 'Der Becher war voll.|Geduld trägt Früchte.|Wer zu viel greift, lässt alles fallen.|Der Wind dreht. Auch dagegen.',
    clara: 'Mann über Bord!|Beute!|Die Bank sinkt! Hurra!|Dafür gehst du über die Planke.',
    willi: 'Vom Pferd gefallen. Kommt vor.|Yee-haw!|Die Bank liegt im Staub!|Partner, das war mein Ass.',
    max: 'Aufs Blut verzockt.|Köstlicher Gewinn.|Die Bank ist blutleer.|Dieser Zug war ein Pflock ins Herz.',
    yuki: 'Glitch. Zählt nicht.|Bank gehackt.|System down. Nice.|Wer hat hier Lag?',
    hans: 'Früher war die 22 erlaubt.|Tja, alter Fuchs.|Da hat sie sich verhoben.|Junge, Junge. Lass die Karte liegen.',
    ines: 'Wer wagt es, mir eine Zehn zu geben?|Donnerwetter!|Blitz! Die Bank ist getroffen!|Dafür gibt es Gewitter.',
    falk: 'Pech ist nur Varianz.|Ein Ausreißer nach oben.|Das Gesetz der großen Zahlen grüßt.|Im Mittel gleicht sich auch das aus.',
    vera: 'Hm.|Natürlich.|Erwartet.|Das war unnötig.',
    viktor: 'Ein Rätsel, das ich nicht gelöst habe.|Elementar.|Die Bank hat eine Spur zu viel hinterlassen.|Der Täter sitzt an diesem Tisch.',
    aylin: 'Ich bin versteinert.|Schaut mich ruhig an.|Die Bank ist zu Stein geworden.|Sieh mich an, wenn du so was machst.',
    kern: 'Grenznutzen dieser Karte: negativ.|Effiziente Allokation.|Marktversagen bei der Bank.|Das nennt man einen externen Effekt.',
    leo: 'Kapitel eins: Der Fehler.|Was für ein Ende!|Der Mörder war die Bank selbst.|Wendung in Kapitel zwei. Schlechte Wendung.',
    sophia: 'Das hat der Koch zu verantworten.|Wie es sich gehört.|Die Bank kniet.|Ab mit dieser Karte zu den Krokodilen.'
  };
  const L = {};
  for (const id in BANK) {
    L[id] = {};
    for (const z of BANK[id].split('\n')) {
      const [k, t] = z.split('|');
      L[id][k] = t.split('/');
    }
  }
  const letzte = {},
    eins = l => {
      // nie zweimal hintereinander dasselbe
      const r = l.length > 1 ? l.filter(x => x !== letzte[l[0]]) : l,
        t = r[Math.floor(P.rnd() * r.length)];
      letzte[l[0]] = t;
      return t;
    };
  const bank = (id, k) => (L[id] && L[id][k] ? eins(L[id][k]) : ''),
    nachbar = (id, k) => (NACHBARN[id] || '').split('|')['zgds'.indexOf(k)] || '';
  const api = { BANKEN: Object.keys(BANK), NACHBARN, L, bank, nachbar };
  if (node) module.exports = api;
  else root.Jackwort = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
