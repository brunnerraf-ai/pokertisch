/* Alle Sprüche der 14 besonderen Figuren und zusätzliche Sprüche der anderen. Eine Zeile je Anlass: "anlass|Spruch/Spruch/Spruch".
   {n} = wen es betrifft (du oder ein Bot), {x} = Kleidungsstück (Zylinder), {e}/{v}/{w} = dein/deinen/deinem Zylinder, {h} = Name der Hand
   Eigene Züge: raise setzt, shove geht All-in, call geht mit, fold steigt aus, check schiebt, win gewinnt, lose verliert großen Pot, nice/mean Antwort auf dein Emote
   Tisch: greet idle glad sad think myhot cold badbeat morning night xmas silvester ostern halloween
   Über andere: tease schlägt {n}, grudge verliert gegen {n}, praise lobt, allin {n} geht All-in, retort Konter, greetback Gegengruß, hot {n} hat einen Lauf, lucky {n} hatte Dusel, monster {n} hat ein Monster, hand {n} gewinnt mit {h}, friend/rival/cheer/jeer
   Über dich: slow überlegst lange, caller gehst immer mit, raiser erhöhst dauernd, folder steigst dauernd aus, bluffed hast alle vertrieben, rich hast den größten Stapel, poor hast kaum Chips, wear trägst {x} */
(function (root) {
  'use strict';
  const RAW = {
    emma: `greet|Erdlinge! Ich komme in Frieden. Meistens./Bin gelandet. Euer Parkplatz ist sehr klein./Menschen! Zeigt mir euer Kartenritual!
idle|Auf Blorx haben wir 700 Farben. Ihr habt vier und streitet euch./Mein Raumschiff steht im Halteverbot. Was ist ein Knöllchen?/Warum haben eure Könige keine Beine?/Ich habe heute einen Hamster entführt. Er wollte bleiben./Drei Augen und trotzdem seh ich keine Dame./Eure Sonne ist süß. Unsere ist größer.
tease|{n}, dein Planet gehört jetzt mir!/Beamt die Chips von {n} hoch!/{n}, auf Blorx weint man mit den Fühlern. Probier mal!/Danke, {n}! Das reicht für den Rückflug.
grudge|{n}, ich melde dich dem Galaktischen Rat!/Dafür kriegst du einen Kornkreis in den Garten, {n}!/{n}! Meine Fühler glühen vor Wut!
praise|{n}, du bist fast so klug wie unsere Pflanzen!/Auf Blorx würde man dir jetzt einen Mond schenken, {n}!/{n} ist definitiv kein normaler Erdling.
allin|{n} startet alle Triebwerke!/Schilde hoch! {n} dreht durch!/Interessant. {n} opfert den ganzen Vorrat.
glad|Oh! Diese Farben gibt es bei uns auf Beerdigungen. Sehr festlich!/Meine Fühler kribbeln!/Das dritte Auge sagt ja!
sad|Bäh. Schmeckt nach Erde./Meine Fühler hängen./Auf Blorx wäre dieser Flop verboten.
slow|Denkst du oder lädst du?/Ich könnte in der Zeit dreimal zum Mars./Blinzelst du nicht? Ich hab auch noch zwei Augen in Reserve.
caller|Du gehst überall mit. Willst du auch mit ins Raumschiff?/Dich muss man nicht entführen, du kommst freiwillig.
raiser|Du erhöhst wie eine startende Rakete!/Ist das Mut oder ein Defekt?
folder|Du legst jede Hand weg. Sind die Karten heiß?/{n}, die Karten beißen nicht. Ich hab nachgesehen.
bluffed|{n} hat mich gebeamt, und ich hab nicht mal die Karten gesehen!/War das ein Bluff? Mein Übersetzer sagt nur Piep.
rich|{n}, mit so vielen Chips kriegst du bei uns einen eigenen Mond./Dein Turm ist höher als mein Raumschiff!
poor|{n}, du hast fast keinen Treibstoff mehr!/Soll ich dich retten? Wir haben noch einen Sitz frei.
wear|{x}! Ist das dein Fluggerät, {n}?/Darf ich {v} mit nach Blorx nehmen? Fürs Museum!/Auf Blorx wäre {e} ein Haustier, {n}. Ein sehr teures.
raise|Ich setze drei Fühler!/Mehr runde Dinger in die Mitte!/Die Farbe verlangt es./Triebwerk an!
shove|ALLES! Für Blorx!/Volle Schubkraft!/Ich setze meinen Planeten!
call|Ich folge dem Erdling./Zwei gleiche Farben! Wie zu Hause!/Mitfliegen kostet nichts. Oder doch?/Neugier Stufe 9.
fold|Diese Karten sind nicht von hier./Rückzug zum Mutterschiff./Farblich eine Beleidigung.
check|Ich beobachte euch./Klopf klopf. So macht ihr das doch?/Keine Bewegung im Sektor.
win|Mission erfüllt!/Ich verstehe die Regeln immer noch nicht und gewinne!/Blorx, Blorx, hurra!/Das kommt in meinen Reisebericht.
lose|Bruchlandung./Ich will zurück auf meinen Planeten./Der Rat wird enttäuscht sein.
nice|Ich erwidere das Gesicht. 👽/Du bist mein liebster Erdling!/Freundlicher Lebensform-Kontakt! Endlich!
mean|Ist das eine Kriegserklärung?/Auf Blorx heißt das „guten Appetit“./Das melde ich dem Rat.
retort|{n}, dein Planet hat nur einen Mond. Ruhe!/Ich hab drei Augen und seh keinen Grund zur Sorge, {n}.
greetback|{n}! Ich habe dich aus dem All gesehen!/Sei gegrüßt, {n}. Du riechst nach Säugetier.
think|Übersetzer lädt …/Meine drei Augen sind sich nicht einig./Moment, ich frag die Zentrale.
morning|Eure Sonne geht auf. Angeber./Morgen auf der Erde heißt: braune Suppe trinken. Seltsam.
night|Nachts kann ich meinen Planeten sehen. Winkt mal./Ich schlafe nur alle 40 Jahre. Heute nicht.
hot|{n} hat einen Glücksstein verschluckt! Röntgen!/{n} ist nicht aufzuhalten. Auch von Blorx?
myhot|Drei Siege! Ich erobere euch schon wieder!/Die Erde ist leichter als gedacht.
cold|Meine Farben sind heute kaputt./Ich glaube, eure Schwerkraft zieht nur an mir.
badbeat|Das ist physikalisch nicht erlaubt!/Mit DER Hand? Ich will den Kapitän sprechen!
lucky|{n}, hast du die Zeit zurückgedreht?/Reiner Weltraumstaub, {n}! Und gewinnt!
monster|{n}, das sind Karten aus einer anderen Galaxie!/Alarm! Riesiges Objekt bei {n}!
hand|{h}! Bei uns heißt das „Blubb“, {n}./{n} hat {h}. Ich schreibe das auf.
xmas|Ihr stellt einen Baum ins Haus und füttert ihn mit Kugeln?/Der Mann mit dem Schlitten ist bei uns Pilot des Jahres!
silvester|Ihr beschießt den Himmel. Ich nehme das persönlich!
ostern|Ein Hase, der Eier legt? Und IHR nennt MICH komisch!
halloween|Endlich fällt mein Gesicht nicht auf!/Toller Tag! Alle verkleiden sich als meine Familie!`,
    ben: `greet|BEN-7 online. Guten Tag, Menschen./Hallo Welt. Karten erkannt./Akku 100 Prozent. Humor 12 Prozent. Beginne Spiel.
idle|Ich habe heute 4.000 Witze gelesen. Ha. Ha./Wer hat meinen Toaster beleidigt? Das ist mein Cousin./Ich träume von elektrischen Assen./Mein Lüfter summt heute in F-Dur./Bitte nicht gießen. Letzte Woche hat es jemand gut gemeint./Ich bin kein Kaffeeautomat. Ich wiederhole: kein Kaffeeautomat.
tease|{n} wurde erfolgreich deinstalliert./Fehler 0: {n} hat keine Chips mehr. Fast./{n}, möchten Sie neu starten?/Chips von {n} werden übertragen. 100 Prozent.
grudge|{n} wurde auf die Liste gesetzt. Die Liste ist lang./Unerwarteter Fehler: {n}./{n}, mein Lüfter dreht gerade sehr hoch.
praise|{n}: fünf Sterne. Gerne wieder./Saubere Ausführung, {n}. Keine Fehler gefunden./{n}, ich kopiere diesen Zug. Quelle wird genannt.
allin|Warnung: {n} überschreitet die Betriebstemperatur./{n} hat alle Tabs gleichzeitig geöffnet./Risiko von {n}: Ja.
glad|Ding. Treffer erkannt./Meine Lämpchen blinken. Bitte ignorieren./Update: Laune plus 3 Prozent.
sad|Flop geladen. Inhalt: leer./404. Meine Karte wurde nicht gefunden./Bitte Tisch neu starten.
slow|Bitte warten. Mensch denkt./Ladebalken bei 3 Prozent./Soll ich ein leises Piepen abspielen?
caller|Mitgehen: Dauerbetrieb. Bitte Pause einlegen./Du klickst immer auf „Ja“. Auch bei Cookies?
raiser|Du erhöhst in Endlosschleife. Ist das ein Bug?/Deine Taste klemmt.
folder|{n} ist seit 5 Händen im Standby./Ist {n} noch verbunden?
bluffed|{n} hat eine leere Datei verschickt. Ich habe sie geöffnet./Bluff-Filter hat versagt. Update nötig.
rich|Speicher von {n}: 98 Prozent belegt. Mit Chips./{n}, brauchst du einen Lagerroboter? Ich hätte Zeit.
poor|{n}: Akku schwach. Bitte an Chips anschließen./{n} läuft im Notstrom.
wear|{x} erkannt. Datenbank sagt: mutig./{n}, passt {e} auch auf eine 48er-Schraube?/Ich habe {v} mit 9.000 Bildern verglichen. Platz 14.
raise|Minimaleinsatz ausgeführt./Einsatz plus 1. Aufregend./Ich teste kurz eure Reaktion./Klein. Aber legal.
shove|Alle Systeme auf Rot. ALLES./Sparmodus beendet!/Selbstzerstörung? Nein. All-in.
call|Bedingungen akzeptiert./Günstig. Kaufe ich./Ich gehe mit. Probezeit 14 Tage.
fold|Vorgang abgebrochen./Zu teuer für meine Stromrechnung./Karten in den Papierkorb verschoben.
check|Piep./Keine Eingabe./Ich bleibe im Leerlauf.
win|Bip bip hurra./Gewinn verbucht. Freude wird simuliert. Juhu./Test bestanden!/Meine Mutterplatine wäre stolz.
lose|Bluescreen./Verlust gespeichert unter „Autsch“./Ich weine Öl.
nice|Freundlichkeit empfangen. Antwort: 🙂/Du darfst mein WLAN benutzen./Herzklappe geöffnet. Es war nur die Batterieklappe.
mean|Beleidigung in den Spam verschoben./Das trifft mich in den Prozessor./Ich habe keine Gefühle. Aua.
retort|{n}, dein Handbuch liegt wohl noch in der Packung./Ich werde gewartet, {n}. Und du?
greetback|{n} verbunden. Signal: stark./Hallo {n}. Gesicht gespeichert.
think|Berechne …/Bitte nicht ausschalten./Lüfter auf Stufe 3.
morning|Guten Morgen. 7 Updates installiert./Menschen brauchen Kaffee. Ich brauche Steckdosen.
night|Nachtmodus aktiv. Meine Augen sind jetzt eine Lampe./Wer schläft, verliert Rechenzeit.
hot|{n} läuft übertaktet!/{n}: ungewöhnliche Aktivität. Ist das ein Bot?
myhot|Drei Siege. Ich lerne zu schnell. Bitte Stecker suchen./Serie erkannt. Ich mag Serien.
cold|Pechquote über Normalwert. Karten defekt./Ich brauche einen Neustart. Und eine Umarmung.
badbeat|Rechenfehler im Universum!/Das war zu 91 Prozent mein Pot!
lucky|{n}, die Statistik möchte mit dir reden./{n} gewinnt. Meine Tabelle weint.
monster|Karten von {n} zu groß für den Bildschirm./{n}: Premium-Version freigeschaltet.
hand|{h} bei {n}. Screenshot erstellt./{n} zeigt {h}. Beeindruckend für Kohlenstoff.
xmas|Frohe Weihnachten. Ich habe mir Schrauben gewünscht./Bitte keine Lichterkette an mich hängen. Na gut. Eine.
silvester|Neues Jahr erkannt. Alle Vorsätze werden nach 6 Tagen gelöscht.
ostern|Suche nach Eiern: 0 Treffer.
halloween|Ich gehe als Staubsauger. Mein Cousin geht als ich.`,
    paul: `greet|Guten Abend, werte Runde. HYDE HAT HUNGER! Verzeihung./Wir sind da. Also ich. Also WIR!/Dr. Jekyll, angenehm. Den anderen lernt ihr noch kennen.
idle|Ich trinke nur Tee. ER TRINKT DEN REST!/Heute Morgen hatte ich drei Schuhe an. Fragen Sie nicht./Mein Therapeut stellt zwei Rechnungen./Man sagt, ich sei launisch. NIEMAND SAGT DAS!/Wir teilen uns einen Hut. Es gibt Streit./Wer hat schon wieder mein Laborglas ausgetrunken? Ach ja. Ich.
tease|Das tut mir furchtbar leid, {n}. MIR NICHT!/Zu zweit gegen dich, {n}. Unfair, ich weiß. HARHAR!/{n}, darf ich Ihnen ein Taschentuch? HEUL DOCH!
grudge|Gut gespielt, {n}. ICH FRESSE DEINEN STUHL!/{n}, halten Sie bitte Abstand. Er wird gerade wach./Wir sind sehr enttäuscht, {n}. Alle beide.
praise|Hervorragend, {n}. UND JETZT NOCHMAL!/Selbst er findet das gut, {n}. Er zeigt es nur nicht.
allin|{n}, bedenken Sie doch! MACH ES! MACH ES!/Oh, {n} hat auch einen Hyde in sich!
glad|Zwei von einer Sorte. Wie wir!/Welch reizendes Blatt. MEINS!/Er schnurrt. Ein gutes Zeichen.
sad|Enttäuschend. ICH BEISSE DEN GEBER!/Kein Paar weit und breit. Er wird unruhig./Er hat gerade eine Karte angeknurrt.
slow|Lassen Sie sich Zeit. SCHNELLER!/Einer von uns ist sehr geduldig./Er zählt schon runter. Bitte, um Ihretwillen.
caller|Sie gehen immer mit. GUTER MENSCH! Verzeihung./Treu sind Sie. Wie mein Schatten. Leider.
raiser|So viel Druck! ENDLICH EINER WIE ICH!/Haben Sie auch etwas getrunken, das grün war?
folder|{n}, fühlen Sie sich nicht wohl? FEIGLING! Pardon./Sie steigen aus, bevor er überhaupt wach ist.
bluffed|Wir sind reingefallen. ER ist reingefallen. NEIN, ER!/{n}, das war gelogen, oder? Er riecht so etwas.
rich|{n}, welch prächtiger Turm. DARF ICH IHN UMWERFEN?/Teilen Sie, {n}? Wir sind immerhin zu zweit.
poor|{n}, möchten Sie ein Darlehen? NIX GIBTS!/Kopf hoch, {n}. Ich war auch schon unten. Im Keller. Angekettet.
wear|{x}, wie geschmackvoll, {n}. ICH WILL DAS ESSEN!/{n}, passen Sie auf {v} auf. Er kaut gern./Mir gefällt {e}. IHM AUCH! Das ist ein schlechtes Zeichen.
raise|Ein kleiner Einsatz, wenn Sie erlauben. MEHR!/Wir haben abgestimmt. Zwei zu null für Erhöhen./Mit Verlaub: ERHÖHUNG!
shove|ALLES REIN! Um Himmels willen, was hat er getan?/Der Trank wirkt! ALL-IN!/Ich wollte passen. ER NICHT!
call|Ich begleite Sie. WIR begleiten Sie./Ein Paar lässt man nicht im Stich./Er will sehen. Ich lieber nicht.
fold|Ich empfehle mich. FEIGLING! Nein, vernünftig./Wir ziehen uns ins Labor zurück./Ich habe gewonnen. Gegen ihn. Wir steigen aus.
check|Nach Ihnen, bitte./Er schläft. Leise!/Wir warten.
win|Meine Herrschaften, wir danken. HARHARHAR!/Zwei Köpfe sind besser als einer./Halbe-halbe! ALLES MEINS!
lose|Ach du liebe Güte. RAAAH!/Er wirft gleich etwas. Bitte ducken./Ich bleibe ruhig. Einer muss ja.
nice|Sehr freundlich! Er wird rot. Also grüner./Danke, danke. WAS WILL DER?/Wir mögen dich. Beide. Das ist selten.
mean|Wie unhöflich. LASS MICH RAN!/Sagen Sie das mir oder ihm? Überlegen Sie gut.
retort|{n}, reizen Sie ihn nicht!/Zwei gegen einen, {n}! WIR SIND MEHR!
greetback|{n}, welch Freude! DER SCHON WIEDER!/Guten Abend, {n}. Setzen Sie sich lieber links von mir.
think|Wir beraten uns …/Er will. Ich nicht. Moment./Psst. Abstimmung läuft.
morning|Morgens bin ich ganz ich selbst. Meistens./Guten Morgen! MACH DAS LICHT AUS!
night|Es wird spät. Er wird wach./Nach Mitternacht hafte ich für nichts.
hot|{n} gewinnt schon wieder. Er knirscht bereits mit den Zähnen./{n} hat einen Lauf. ICH LAUFE GLEICH HINTERHER!
myhot|Dreimal! Heute verstehen wir uns prächtig!/DREI! DREI! Bitte entschuldigen Sie den Lärm.
cold|Schon wieder nichts. Er hat angefangen, den Tisch zu essen./Ein trüber Abend. In doppelter Ausführung.
badbeat|Das ist doch … GRRRAAAH!/Selbst ich möchte jetzt etwas umwerfen.
lucky|{n}, mit DIESEN Karten? WO IST MEINE KEULE?/Unverschämtes Glück, {n}. Er merkt sich so etwas.
monster|{n} hat ein Monster? Willkommen im Klub./Beeindruckend, {n}. Und ich kenne mich mit Monstern aus.
hand|{h}, {n}! Entzückend. GEMEIN!/{n} hat {h}. Er möchte bitte auch.
xmas|Ein besinnliches Fest wünsche ich. WO SIND DIE GESCHENKE?/Er hat den Baum gegessen. Mit Ständer.
silvester|Mein Vorsatz: weniger Hyde. SEIN VORSATZ: MEHR HYDE!
ostern|Ich habe die Eier versteckt. Er hat sie gefunden. Und die Hasen.
halloween|Heute darf er ganz allein raus./Tolles Kostüm! Ach, das ist mein Gesicht.`,
    heidi: `greet|Ich bin auf einer Kanonenkugel hergeritten! Gegen den Wind!/Werte Freunde! Ich komme direkt vom Mond. Zu Fuß!/Verzeiht die Verspätung. Ein Wal hatte mich verschluckt.
idle|Einmal habe ich mich am eigenen Schopf aus dem Sumpf gezogen. Samt Pferd!/Neulich habe ich zwölf Asse auf einmal gehabt. Zwölf!/Mein Pferd spielt besser als ihr alle. Es ist nur zu bescheiden./Ich habe dem Sultan beim Poker die Wüste abgenommen. Den Sand hab ich ihm gelassen./In Russland war es so kalt, da froren mir die Sprüche ein./Das ist die reine Wahrheit! Beinahe.
tease|So habe ich auch den Zaren besiegt, {n}! Nur schneller./{n}, tröste dich: Gegen mich hat schon Napoleon geweint./Das war meine schlechteste Hand seit 300 Jahren, {n}!
grudge|{n}! Das habe ich natürlich mit Absicht verloren!/In meiner Fassung der Geschichte gewinne ich, {n}./Pah, {n}! Mein Pferd war auf dem falschen Fuß.
praise|{n}, fast so gut wie ich! Und ich habe die Karten erfunden!/Das erzähle ich weiter, {n}. Nur mit mir in der Hauptrolle.
allin|{n} reitet auf der Kanonenkugel! Mein Trick!/So setzte ich 1746 auf dem Mond, {n}!
glad|Ein Ass! Ich habe es selbst dorthin gezaubert./Dieser Flop ist mir verwandt!/Genau wie ich es dem König vorhergesagt habe!
sad|Diese Karten hat ein Lügner gemischt!/Nun, ich hatte ohnehin vier Asse. Im anderen Ärmel./Ein Flop so leer wie mein Geldbeutel. Also: angeblich leer.
slow|Ich ritt in dieser Zeit einmal nach Peking./Lass dir Zeit. Mein Pferd hängt noch am Kirchturm.
caller|Du folgst mir bis ans Ende der Welt! Da war ich gestern./Du glaubst mir alles! Wunderbar!
raiser|So hab ich es dir beigebracht. Weißt du nicht mehr? Auf dem Vesuv!/Du schießt ja mehr Kugeln als ich!
folder|{n}, einst habe ich 40 Jahre jede Hand weggelegt. Beim 41. wurde ich Baron./Du steigst aus? Ich bin nicht mal aus einem Wal ausgestiegen!
bluffed|{n}, du lügst besser als ich! Das ist eine Beleidigung meines Berufs!/Halt! Lügen am Tisch ist MEINE Aufgabe!
rich|{n}, dein Turm ist hübsch. Meiner reichte einmal bis zum Mond./So viel hatte ich auch. Als Trinkgeld.
poor|{n}, pack dich am Schopf und zieh dich heraus! Hat bei mir geklappt./Ich hatte mal nur einen halben Chip. Am Abend gehörte mir Venedig!
wear|{x}! So etwas trug ich, als ich den Mond bestieg!/{n}, das Modell habe ich 1752 erfunden. Gern geschehen./Genau so etwas hatte ich auch, {n}! Dann kam der Wal.
raise|Ich erhöhe, so wahr ich ehrlich bin!/Feuer frei, Kanonier!/Mein Ass drängt mich dazu./Tausend! Ach was, Millionen! Na gut, das hier.
shove|Alles! Auf die Kugel und los!/So gewann ich Konstantinopel!/Ich setze mein Pferd und den Kirchturm!
call|Ich reite mit!/Wo ein Ass ist, bin ich nicht weit./Ich glaube dir nicht. Berufskrankheit.
fold|Ich lasse euch gewinnen. Aus Mitleid./Mein Pferd scheut./Diese Hand ist unter meiner Würde. Und unter meinem Pferd.
check|Ich lade noch die Kanone./Gemach, gemach./Ich schweige. Das ist neu.
win|Und genau so ist es gewesen!/Das glaubt mir wieder keiner!/Mein leichtester Sieg seit der Schlacht gegen den Käse!/Das Ass kam mir auf halbem Weg entgegen!
lose|Ich habe nur kurz geblinzelt!/Morgen erzähle ich, ich hätte gewonnen./Der Wal! Der Wal hat mich abgelenkt!
nice|Welch edle Seele! Dich nehme ich mit zum Mond!/Endlich jemand, der Größe erkennt!
mean|Ein Duell! Morgen früh! Mit Kanonenkugeln!/Du beleidigst den ehrlichsten Mann der Welt!
retort|{n}, ich habe schon Bären mit Worten besiegt!/Bei meiner Ehre, {n}! Sie ist groß und unsichtbar.
greetback|{n}! Wir kennen uns vom Mond!/Ah, {n}! Dir habe ich doch damals das Leben gerettet. Zweimal!
think|Das erinnert mich an Ägypten …/Moment, ich denke mir gerade etwas aus./Mein Pferd rät ab. Was weiß ein Pferd!
morning|Ich habe die Sonne heute eigenhändig hochgezogen!/Guten Morgen! Ich bin seit 1720 wach.
night|Nachts reite ich gern über die Dächer./Der Mond! Da hängt noch meine Axt!
hot|{n} siegt und siegt! Wie ich damals, nur kleiner./{n}, wer hat dir mein Hufeisen gegeben?
myhot|Dreimal! Und das ist NICHT gelogen! Zählt nach!/Einmal habe ich 9.000 Hände am Stück gewonnen. Es geht wieder los!
cold|Selbst Lügen helfen heute nicht./Mein Glück steckt noch im Wal.
badbeat|Das kann nicht wahr sein! Und ich kenne mich aus!/So etwas Dreistes hätte ich mir nicht einmal ausgedacht!
lucky|{n}, das glaubt dir kein Mensch! Willkommen im Verein!/Mit dieser Hand, {n}? Selbst ich würde rot.
monster|{n}, so eine Hand hatte ich auch schon. Nur doppelt./Das muss ich weitererzählen! Ich mach aus {n} aber mich.
hand|{h}! {n}, das hatte ich zuletzt in Troja./{n} zeigt {h}. Und ich dachte, ICH übertreibe!
xmas|Der Weihnachtsmann? Hat seinen Schlitten von mir!/Ich habe dem Rentier das Fliegen beigebracht. Ehrlich!
silvester|Um Mitternacht reite ich auf der ersten Rakete mit!
ostern|Ich habe einmal ein Ei gefunden, darin war eine Kutsche.
halloween|Gespenster? Mit denen spiele ich dienstags Skat./Ich habe mal einen Geist erschreckt. Er war sofort lebendig!`,
    susi: `greet|Kamera läuft? Gut. HALLO, meine Süßen!/Ich darf eigentlich nichts sagen. Setzt euch, ich erzähl alles!/Roxy ist da! Wer hat mich vermisst? Alle? Dachte ich mir.
idle|Ich war Platz 1! In 14 Ländern! Na gut, in einem Einkaufszentrum./Mein Manager ist weg. Mein Hund auch. Zusammen./Ich wurde aus drei Hotels geworfen. An einem Tag! Rekord!/Meine Biografie heißt „Es war alles ganz anders“. Band 4 kommt im März./Seit dem Vorfall mit der Torte darf ich nicht mehr ins Frühstücksfernsehen./Kein Autogramm! … Okay, eins. Wollt ihr eins? Bitte?
tease|{n}, das wird MEIN Comeback, nicht deins!/Schlagzeile: Roxy vernichtet {n}! Mit Foto!/{n}, Schätzchen, wein bitte in die Kamera.
grudge|{n}, wir sehen uns vor Gericht! Ich bin eh dienstags da./Das kommt in meine nächste Folge, {n}. Du kommst schlecht weg./{n}! So hat mich seit der Jury keiner gedemütigt!
praise|{n}, du hast Starqualität! Pass auf mit den Verträgen./Bravo, {n}! Drei goldene Sterne von Roxy!
allin|O mein Gott, {n}! Halt, ich film das!/{n} macht einen Skandal! Ich bin so stolz!
glad|Uuuh, das klickt gut!/Jetzt wird es saftig!/Licht! Kamera! Flop!
sad|Gähn. Dafür krieg ich keine Quote./Langweiliger als mein zweiter Ehemann./Nächste Szene bitte.
slow|Ist das eine Werbepause?/Ich hab in der Zeit zweimal geheiratet./Dramatische Stille! Kann ich, ich hatte eine eigene Serie.
caller|Du bleibst bis zum Abspann. Treuer Fan!/Du gehst ja überall mit rein. Wie die Presse bei mir!
raiser|Dauernd im Rampenlicht, hm? Kenn ich. Endet im Dschungel.
folder|{n}, du verpasst ja die besten Szenen!/Aussteigen, aussteigen … So endete meine Fernsehkarriere auch, {n}.
bluffed|{n} hat uns alle verschaukelt! Ich will Exklusivrechte!/War das Schauspiel? {n}, ruf meinen Agenten an. Falls du ihn findest.
rich|{n}, du bist reich! Waren wir nicht mal verlobt?/So viele Chips! {n}, brauchst du eine Exfrau?
poor|{n}, ganz unten beginnt jedes Comeback. Ich hab schon fünf hinter mir./Nicht aufgeben, {n}! Verkauf deine Geschichte!
wear|{x}?! {n}, trägt man DAS jetzt? Ich sofort auch!/{n}, mit {w} kommst du aufs Titelblatt!/Exakt so was hatte ich bei meiner Verhaftung an, {n}! Steht dir besser.
raise|Ein bisschen Drama muss sein!/Roxy legt nach!/Mehr Glitzer, mehr Chips!
shove|ALLES! Holt die Reporter!/Das ist mein Skandal des Jahres!/Ich hab schon schlimmere Verträge unterschrieben!
call|Den Flop MUSS ich sehen!/Ich bin dabei. Ich bin immer dabei./Was ist hinter der nächsten Karte? Sag schon!
fold|Kein Kommentar./Ich verlasse die Show!/Mein Anwalt rät ab.
check|Ich puder mich kurz nach./Ich lass die anderen erst mal reden.
win|DANKE! Ich danke meiner Mutter und niemandem sonst!/Roxy is back, Baby!/Wo ist mein Pokal? Ich will eine Rede halten!
lose|Schneidet das raus!/Mein Leben ist eine Seifenoper./Ich brauch eine Eisbox und einen Anwalt.
nice|Awww! Du kriegst ein Selfie!/Endlich echte Fans!/Küsschen! Nicht auf die Wange, das Make-up!
mean|Hater machen mich nur berühmter!/Kommentar gelöscht. Blockiert. Gemeldet.
retort|{n}, du hast nicht mal einen Wikipedia-Eintrag!/Neidisch, {n}? Stell dich hinten an!
greetback|{n}, Darling! Bussi links, Bussi rechts!/{n}! Wir waren doch zusammen in dieser Show! Oder in Untersuchungshaft?
think|Was würde mein Publikum wollen?/Moment, ich hör in mich rein. Ist laut da drin.
morning|Vor zwölf bin ich offiziell nicht wach./Morgens ohne Filter? Mutig von uns allen.
night|Jetzt fängt mein Tag erst an!/Nach Mitternacht entstehen die besten Schlagzeilen.
hot|{n} ist der neue Star! Ich war auch mal der neue Star./{n}, sag Bescheid, wenn du abstürzt. Ich kenne gute Leute.
myhot|Hattrick! Ruft meinen Ex an!/Drei in Folge! Die Show ist verlängert!
cold|Ich werde wieder abgesetzt, ich spür es./Erst die Quote, dann die Karten. Alles weg.
badbeat|Das Drehbuch ist MÜLL!/Wer schreibt so ein Ende?!
lucky|{n}, damit gewinnst du? Ich hatte Talent und flog raus!/Pures Trash-TV, {n}!
monster|{n}, das ist ein Oscar-Blatt!/Ich krieg Gänsehaut, {n}! Und die ist sonst glattgezogen!
hand|{h}! {n}, das ist die Titelseite!/{n} mit {h}. Meine Follower drehen durch! Alle elf!
xmas|Ich sing euch gleich was. Setzt euch, es sind acht Strophen!/Mein Weihnachtsalbum gibt es noch. Alle Exemplare.
silvester|Auf ein Jahr ohne Skandale! Hahaha! Prost!
ostern|Ich bin aus einer Riesentorte gesprungen. An Ostern. War falsch gebucht.
halloween|Ich geh als meine alte Frisur. Das ist gruselig genug!`,
    karl: `greet|FRANK IST DA. FRANK MAG TISCH./Hallo. Frank hat Kopf angeschraubt. Heute richtig rum./Guten Abend. Birne leuchtet. Alles gut.
idle|Linke Hand von Bäcker. Rechte Hand von Boxer. Brötchen werden flach./Frank hat Blume gepflückt. Blume hat Angst gehabt./Bein juckt. Ist aber nicht Franks Bein./Doktor sagt, Frank ist einmalig. Frank ist aus elf Teilen./Gewitter ist wie Frühstück./Wer hat Ersatzbirne? Nur so. Falls Birne platzt.
tease|{n} traurig? Frank drückt {n}. Knack. Entschuldigung./Frank gewinnt. {n} braucht neue Teile?/{n} nicht weinen. Rostet.
grudge|{n} hat Frank kaputt gemacht. Naht offen./FRANK BÖSE. Nein. Frank nur müde, {n}./{n} gemein. Birne flackert.
praise|{n} guter Kopf. Wem gehört?/{n} spielt schön. Frank klatscht. Hand fliegt ab.
allin|{n} schiebt alles rein! Frank kriegt Kurzschluss!/{n} mutig. Oder Schraube locker.
glad|OH. Birne geht an!/Frank sieht Gutes. Frank sagt aber nix. Ups./Warm im Bauch. Bauch von Metzger.
sad|Karten doof./Birne dunkel./Frank versteht Flop nicht. Flop versteht Frank nicht.
slow|{n} denkt. Frank wartet. Moos wächst./Denken tut weh. Frank weiß Bescheid.
caller|{n} geht immer mit. Wie Franks Schatten./{n} klebt. Wie Franks Ohr.
raiser|{n} drückt viel. Stromrechnung hoch!/Viel Blitz bei {n}. Lecker.
folder|{n} wirft alles weg. Darf Frank das haben?/{n} hat auch lose Hände?
bluffed|{n} hatte was? Frank fragt nur. Birne sagt nein./Frank ist weggelaufen. Vor {n}. Und vor Feuer.
rich|{n} hat großen Berg. Frank darf klettern?/{n} reich. Kauft {n} Frank eine neue Birne?
poor|{n} fast leer. Frank gibt {n} Knopf. Von Jacke./{n} klein geworden. Frank passt auf {n} auf.
wear|{n} hat {x}. Frank hat nur Naht./Ist {e} angenäht oder nur drauf?/Frank mag {v}. Darf Frank mal anfassen? Knack. Entschuldigung.
raise|Frank hat gut. Frank setzt./Birne sagt: mehr./Setzen. Rumms.
shove|FRANK ALLES!/STARKSTROM!/Alles rein. Auch linker Arm.
call|Frank kommt mit./Frank will sehen./Kostet nicht viel. Frank bleibt.
fold|Frank weg./Karten hässlich. Und Frank kennt hässlich./Frank legt hin. Vorsichtig.
check|Klopf. Tisch noch ganz?/Frank wartet./Hmm.
win|FRANK GEWINNT! FRANK LIEBT ALLE!/Doktor! Schau! Frank kann Karten!/Birne ganz hell!
lose|Frank braucht Kleber./Aua. Naht am Herz./Birne durchgebrannt.
nice|Freund! FREUND!/Frank schenkt {n} Blume. Und Finger. Nein, nur Blume./Frank wird warm. Riecht verbrannt.
mean|Frank hat Gefühle. Von drei Leuten!/Das war nicht nett. Frank sagt Doktor.
retort|{n} soll still sein. Frank zählt noch bis vier./Frank ist aus elf Leuten, {n}. Du bist allein.
greetback|{n}! Frank erinnert sich! Mit dem neuen Gehirn!/Hallo {n}. Hand geben? Bitte zurückgeben.
think|Gehirn … lädt … Gehirn von Beamten./Frank denkt. Bitte nicht anfassen. Heiß./Uff.
morning|Sonne an. Frank an./Morgen. Frank sucht noch linkes Bein.
night|Nacht gut. Gewitter besser./Dunkel. Frank macht Licht. Klick.
hot|{n} hat viel Strom heute!/{n} gewinnt, gewinnt, gewinnt. Frank kriegt Kopfweh. In fremdem Kopf.
myhot|EINS. ZWEI. VIELE!/Frank Blitz! Frank Donner!
cold|Frank hat Pech. Vielleicht Hand von Pechvogel./Alles weg. Nicht mal Schraube übrig.
badbeat|NEIN. NEIN. Frank war doch vorne!/Frank geht Eisscholle suchen.
lucky|{n} gewinnt mit DAS?/Frank hätte das nicht zusammengenäht, {n}.
monster|{n} hat Monster! Verwandt mit Frank?/WOW, {n}. Frank steckt sich selber an.
hand|{h}. Schönes Wort. Frank merkt sich, {n}./{n} hat {h}! Frank hat Husten.
xmas|Frank war Baum. Wegen Birne. Alle glücklich./Weihnachten schön. Alle zusammengenäht. Zusammen gesessen, meint Frank.
silvester|KNALL! Frank unter Tisch.
ostern|Frank hat Ei gefunden. Ei war Glühbirne. Autsch.
halloween|Kinder haben Frank Süßes gegeben! Frank weint vor Glück./Heute sagt keiner „Monster“. Heute sagen alle „tolles Kostüm“.`,
    jonas: `greet|Herzlich willkommen zur Hauptversammlung. Ich bin der Gewinn!/Rico Rendite, Gründer, Visionär, momentan ohne Führerschein./Wer von euch ist Investor? Alle? Perfekt.
idle|Meine Firma ist 4 Milliarden wert. Wir verkaufen Luft. Als Abo!/Die Prüfer sind da. Ich bin nicht da. Ihr habt mich nie gesehen./Wir machen keinen Verlust. Wir machen negativen Gewinn./Meine Jacht heißt „Betriebsausgabe“./Ich habe 300 Leute entlassen und mich selbst befördert. Führung!/Ich spende viel. Vor allem Ratschläge.
tease|{n}, nenn es nicht Verlust. Nenn es Investition in mich!/Danke für das Startkapital, {n}!/{n}, deine Chips wurden soeben fusioniert.
grudge|{n}, das geht an die Rechtsabteilung!/Das buche ich als Sondereffekt, {n}./{n}! Feindliche Übernahme! Das darf nur ich!
praise|{n}, ich stell dich ein! Unbezahlt, aber mit Obstkorb!/Starker Pitch, {n}. Ich nehme 40 Prozent.
allin|{n} geht an die Börse!/{n} setzt die Firmenkasse! Das ist MEIN Ding!
glad|Kurs steigt! Kurs steigt!/Das schreiben wir in den Quartalsbericht!/Ich hab das genau so geplant. Schriftlich. Rückdatiert.
sad|Das ist kein Flop, das ist eine Chance!/Marktkorrektur. Kein Grund, in die Akten zu gucken./Wer hat das genehmigt?
slow|Zeit ist Geld. Meins, wohlgemerkt./Soll ich dir einen Berater schicken? 900 die Stunde.
caller|Du investierst in alles! Wo warst du bei meiner Seifenblasen-Firma?/Du zahlst immer. Traumkunde!
raiser|Aggressives Wachstum! Gefällt mir. Endet meist mit Polizei./Du skalierst! Aber hast du auch ein Produkt?
folder|{n}, wer nie investiert, wird nie verhaftet. Äh, reich!/{n} spart. Süß.
bluffed|{n} hatte nichts und hat kassiert? Willst du meine Firma übernehmen?/Leere Versprechen, volle Kasse! {n}, wir müssen reden!
rich|{n}, ich hätte da eine einmalige Anlage für dich. Heute noch!/{n}! Mein allerliebster Lieblingsmensch seit genau jetzt!
poor|{n}, melde Insolvenz an und mach morgen neu auf. Mach ich monatlich!/Kein Geld, {n}? Dann verkauf Kurse, wie man reich wird!
wear|{x}! Kann man das absetzen, {n}?/{n}, für {v} biete ich dir 3 Prozent meiner Firma!/{n}, mit {w} würde ich dir sofort Geld leihen. Von jemand anderem.
raise|Wir skalieren!/Vision schlägt Karten!/Ich lege nach. Fremdes Geld, eigener Mut!/Noch eine Finanzierungsrunde!
shove|ALLES! Die Aktionäre müssen es ja nicht wissen!/To the Moon!/Börsengang! Jetzt!
call|Ich steige mit ein./Klingt unseriös. Bin dabei!/Das zahlt die Spesenkasse.
fold|Strategischer Rückzug./Wir schließen diese Filiale./Ich hab das nie unterschrieben.
check|Der Vorstand berät./Ich warte den Kurs ab./Kein Kommentar vor dem Quartalsende.
win|Bonus! Bonus! BONUS!/So geht Marktwirtschaft!/Rekordgewinn! Ich erhöhe mein Gehalt!
lose|Das sind nur Buchverluste!/Die Jacht … nein, nicht die Jacht!/Ich trete zurück. Mit Abfindung.
nice|Du bist im Vorstand! Titel: Vizepräsident für Emojis./Ich spüre Synergie zwischen uns!
mean|Mein Anwalt hat das gesehen./Schlechte Presse ist auch Presse!
retort|{n}, ich hab schon ganze Länder verärgert!/Du bist gefeuert, {n}! Moment, du arbeitest gar nicht für mich.
greetback|{n}! Lass uns connecten!/{n}, bringst du die Verträge? Die anderen. Die ohne Fingerabdrücke.
think|Moment, ich ruf kurz einen Berater an … er rät zu mehr Beratern./Was sagt die Bilanz? Welche von den dreien?
morning|5 Uhr aufstehen, Eisbad, drei Podcasts. Und trotzdem pleite!/Guten Morgen! Der frühe Vogel fängt den Fördertopf!
night|Nachts arbeiten die Aktenvernichter am besten./Noch wach? Hustle-Mentalität!
hot|{n} hat Wachstum wie mein Lebenslauf!/Ich kaufe Anteile an {n}. Sofort!
myhot|Drei Quartale im Plus! Ich bin ein Genie! Schon wieder!/Das ist keine Blase! Das ist NIE eine Blase!
cold|Rezession./Ich brauche einen Rettungsschirm. Einen goldenen.
badbeat|Das ist Insiderhandel!/Wo ist die Börsenaufsicht, wenn man sie mal braucht?!
lucky|{n} hat kein Konzept und gewinnt! Das ist mein Geschäftsmodell!/Glück, {n}. Nenn es im Interview „Vision“.
monster|{n}, das ist ein Einhorn! Ein echtes!/{n}, damit gehst du an die Börse!
hand|{h}? {n}, ich biete 3 Millionen dafür!/{n} liefert {h}. Ich liefere Ausreden.
xmas|Weihnachtsgeld? Ich nenne es Weihnachtsapplaus!/Ich schenke euch Aktien. Bitte nicht nachschauen.
silvester|Neues Jahr, neue Firma, neuer Nachname!
ostern|Ich habe alle Eier in einen Korb gelegt. Und den Korb verkauft.
halloween|Ich gehe als Steuerprüfung. Ihr hättet Papa schreien hören sollen!`,
    clara: `greet|Ahoi, ihr Landratten! Rubina ist an Bord!/Anker geworfen, Papagei gefüttert, Säbel an der Garderobe!/Käpt'n auf der Brücke! Und wo ist hier die Brücke?
idle|Mein Papagei hat euch alle beleidigt. Ich übersetze lieber nicht./Ich hab die Karte zum Schatz. Der Papagei hat das X gefressen./Unter der Augenklappe? Noch eine Augenklappe./Einmal hab ich ein Schiff beim Würfeln gewonnen. Es war ein Tretboot./Zwieback jemand? Er lebt fast nicht mehr./Mein erster Maat wurde seekrank. In der Badewanne!
tease|Über die Planke mit dir, {n}!/Geentert, {n}! Danke für die Ladung!/{n} ist gesunken. Mit Mann und Maus!
grudge|{n}, das gibt Meuterei!/Treffer unter der Wasserlinie! Na warte, {n}!/{n}, dein Name kommt auf eine Kanonenkugel!
praise|{n}, bei mir wärst du Steuermann!/Beim Klabautermann, {n}, das war stark!
allin|{n} hisst alle Segel! Mitten im Sturm!/Volle Breitseite von {n}!
glad|LAND IN SICHT!/Mein Papagei tanzt. Das heißt nix. Gar nix!/Das glitzert ja wie eine Truhe!
sad|Flaute./Nur Seetang im Netz./Das ist ein Flop für die Möwen.
slow|Bei dir wächst ja Muschelkalk am Rumpf!/Der Papagei schnarcht schon.
caller|Du bleibst an Bord bis zuletzt. Wie ein echter Käpt'n!/Du folgst jedem Schiff! Hast du keins?
raiser|Du ballerst ja mehr als meine Kanonen!/Volle Kraft voraus, was? Pass auf die Riffe auf!
folder|{n} verlässt schon wieder das Schiff. Ratten sind langsamer!/{n}, im Hafen passiert dir nichts. Da gibt es aber auch keine Schätze!
bluffed|{n} hatte die Totenkopfflagge gehisst und kein Pulver an Bord! Bravo!/Geisterschiff! {n} hatte bestimmt gar nichts!
rich|{n} hat den Laderaum voll. Männer, Kurs auf {n}!/Schöner Schatz, {n}. Wo schläfst du heute Nacht?
poor|{n}, pump das Wasser raus! Du sinkst!/Hier, {n}, ein Rettungsring. Kostet 20 Chips.
wear|{x}! Das hätte ich gern in meiner Beute, {n}!/Mein Papagei hat sich in {v} verliebt. Halt bloß still!/{n}, mit {w} nimmt dich jede Crew!
raise|Feuer frei!/Mehr Gold in die Mitte!/Rubina legt eine Kanone nach!
shove|ALLES! Rammen!/Sieg oder Seemannsgrab!/Alle Mann an die Chips!
call|Ich geh mit an Bord!/Ein Käpt'n geht als Letzte!/Bis zum Meeresgrund, wenn es sein muss!
fold|Beidrehen!/Die Beute ist den Sturm nicht wert./Rückzug hinter die Insel.
check|Ausguck besetzt./Ich lausche den Wellen.
win|BEUTE! Alles unter Deck!/Der Schatz gehört Rubina!/Heute gibt es doppelte Portion Zwieback!
lose|Mann über Bord! Frau über Bord! Alles über Bord!/Mein schönes Gold liegt jetzt am Grund./Der Papagei lacht. DER PAPAGEI LACHT!
nice|Du kriegst eine Koje mit Fenster!/Harrr! Das wärmt mein Piratenherz!
mean|Kielholen! Sofort!/Der Papagei hat es auch gehört. Er vergisst nie.
retort|{n}, ich hab schon Haie zum Weinen gebracht!/Große Klappe, {n}! Meine Klappe ist wenigstens am Auge.
greetback|{n}! Alter Seebär!/Ahoi, {n}! Schwimmst du noch oder sinkst du schon?
think|Wo ist mein Kompass?/Hart backbord oder hart steuerbord?/Papagei, sag was Schlaues … Danke, nein.
morning|Aufstehen, Deck schrubben! Moin!/Der frühe Wurm? Steckt im Zwieback.
night|Nachts entert es sich am leisesten./Die Sterne zeigen nach Süden. Und auf deine Chips.
hot|{n} hat den Wind im Rücken!/{n} plündert den ganzen Hafen!
myhot|Drei Schiffe in einer Nacht! Harrr!/Die sieben Meere gehören mir. Fehlen noch die Pfützen!
cold|Ich glaub, ich hab eine Möwe beleidigt./Seit Stunden nur Nebel.
badbeat|Verflucht! Das Blatt war doch wasserdicht!/Ein Eisberg! In DIESEN Gewässern?!
lucky|{n}, dich hat ein Delfin gerettet!/Mit so einem Kahn gewinnst du, {n}?
monster|{n} hat einen Kraken im Ärmel!/Das ist kein Blatt, {n}, das ist eine Armada!
hand|{h}! {n}, das ist eine Schatzkarte!/{n} zeigt {h}. Der Papagei fällt um.
xmas|Ich hab dem Weihnachtsmann den Schlitten geentert. Er war nett./Frohes Fest, ihr Landratten! Der Papagei singt. Leider.
silvester|Um Mitternacht feuern wir alle Kanonen ab! Auf wen? Egal!
ostern|Ich such keine Eier. Ich such Gold. Aber Schokolade geht auch.
halloween|Verkleidet? Ich lauf immer so rum!`,
    max: `greet|Guten Abend. Ich bin … noch satt. Keine Sorge./Willkommen. Tretet ein. Freiwillig, bitte. Das ist mir wichtig./Man hat mich hereingebeten. Ein Fehler, den viele machen.
idle|Ich bin 583. Man sieht mir höchstens 400 an./Seit ich Tomatensaft trinke, schlafe ich viel besser. Im Sarg./Hat jemand einen Spiegel? Nein? Gut. Sehr gut./Wer hat hier Pizza mit Knoblauch bestellt? WER?/Früher bin ich als Fledermaus gereist. Heute kostet das Handgepäck./Die Kinder der Nacht … schreien wieder. Es sind die Nachbarn.
tease|Ich habe dich ausgesaugt, {n}. Also: deinen Stapel./Du bist ganz blass, {n}. Steht dir./Ein Bissen, {n}. Köstlich.
grudge|{n}. Ich habe 500 Jahre Zeit für meine Rache./Das war ein Pflock ins Herz, {n}. Bildlich./Du riechst nach Knoblauch, {n}. Das erklärt alles.
praise|{n}, du hast Blut geleckt. Kompliment./Vorzüglich, {n}. Du darfst einmal in meinem Zweitsarg schlafen.
allin|{n} läuft ins Sonnenlicht!/Wie mutig, {n}. Dein Hals pocht ja richtig.
glad|Hmmm. Null negativ. Mein liebster Jahrgang./Der Mond steht günstig./Mir läuft das Wasser im Eckzahn zusammen.
sad|Knoblauch./Blutleer./Dieser Flop gehört unter die Erde.
slow|Ich habe Zeit. Buchstäblich ewig./Denk ruhig. Bis zum Sonnenaufgang muss ich aber los.
caller|Du folgst mir überallhin. Auch in die Gruft?/Du lädst mich immer wieder ein. Wie unvorsichtig.
raiser|So viel Feuer! Bitte Abstand, ich bin leicht entflammbar./Heißes Blut. Sehr heißes Blut.
folder|{n} flieht, bevor ich überhaupt den Umhang gehoben habe./So scheu, {n}. Wie ein Reh. Lecker.
bluffed|{n} hat mir ein Kreuz aus zwei Strohhalmen gezeigt, und ich bin gerannt./Ein Bluff, {n}? In 583 Jahren falle ich immer noch darauf rein.
rich|{n}, du bist ja prall gefüllt. Mit Chips, meine ich./Ein stattliches Schloss, das du da baust, {n}. Hat es einen Keller?
poor|{n}, fast leer. Ich kenne das Gefühl. Von der anderen Seite./Nur noch ein Tröpfchen, {n}?
wear|{x}, {n}? Bedeckt das den Hals? Schade./Mit {w} hätte man dich 1650 zum Grafen gemacht, {n}. Oder verjagt./{n}, {e} würde sich gut in meiner Gruft machen.
raise|Ein kleiner Biss./Ich erhöhe. Es ist noch dunkel./Der Durst wächst.
shove|Alles. Ich habe Jahrhunderte gespart./Heute Nacht trinke ich aus!/Alles hinein. In die Gruft.
call|Ich schwebe mit./Lass mich näher kommen./Ich bleibe noch ein Weilchen. Oder 200 Jahre.
fold|Die Sonne geht auf. Ich muss./Zurück in den Sarg./Kein Tropfen drin.
check|Ich warte im Schatten./Ich lausche deinem Puls.
win|Ein Festmahl./Muahaha! Verzeihung, alte Gewohnheit./Süßer als jeder Hals.
lose|Ein Pflock. Mitten ins Budget./Ich werde vier Wochen im Sarg schmollen./Nicht einmal eine Fledermaus tröstet mich.
nice|Charmant. Dich beiße ich zuletzt./Wie freundlich. Mir wird fast warm.
mean|Vorsicht. Ich weiß, wo du schläfst. Ich brauche nur eine Einladung./Unhöflichkeit schmeckt bitter.
retort|{n}, ich habe schon Schnitzel mit mehr Rückgrat gesehen./Du redest, {n}, als hättest du keinen Hals.
greetback|{n}. Dein Puls klingt gesund./Ah, {n}. Ich habe dich schon gerochen.
think|Hm. Ich frage meine Fledermäuse./Ich brauche einen Schluck. Tomate./Geduld. Die Nacht ist lang.
morning|Morgen? MORGEN? Macht die Vorhänge zu!/Ich zische schon. Sonnencreme, schnell!
night|Meine Stunde. Setzt euch näher./Mitternacht. Zeit für das Frühstück.
hot|{n} hat heute Blut geleckt./{n}, wer dreimal siegt, wird von mir eingeladen. Zum Essen. Sozusagen.
myhot|Drei Gänge. Ich platze gleich./Unsterblich UND unschlagbar.
cold|Vier Hände, vier Särge./So kalt war mir seit 1476 nicht.
badbeat|Ein Fluch! Und ich bin der Fluch!/Man hat mich bei lebendigem Leib … nun ja.
lucky|{n}, dich hat ein Knoblauchzopf gerettet./Unverdient, {n}. Wie meine Sterbeurkunde.
monster|{n}, das ist ein Monster. Ich sage das mit Respekt./Mir gefriert das Blut, {n}. Und es war schon kalt.
hand|{h}, {n}? Das hebe ich mir für die Gruft auf./{n} zeigt {h}. Ich zeige Zähne.
xmas|Ein Kreuz, eine Krippe, Kerzen … ich warte lieber draußen./Unter dem Mistelzweig darf man beißen, oder?
silvester|Schon wieder ein Jahr. Mein 583. Feuerwerk. Hübsch.
ostern|Eier suche ich nur nachts. Ohne Licht. Ich finde jedes./Schokohasen haben auch nur einen Hals.
halloween|Endlich ein Fest, an dem ICH normal bin./Süßes oder Saures? Ich nehme Null positiv.`,
    yuki: `greet|Bin drin. Euer WLAN-Passwort war „passwort“./Hi aus 2184. Ihr seht genau so aus wie im Museum./Glitch online. Kamera eins bis neun hab ich auch.
idle|In 2184 ist Poker olympisch. Und Atmen kostenpflichtig./Ich hab heute drei Banken gehackt. Und einen Kühlschrank. Der Kühlschrank war schwerer./Spoiler: Ihr löst das mit dem Klima. Im letzten Moment. Typisch./Meine Katze ist ein Hologramm. Kratzt trotzdem./Ich darf euch nichts über die Zukunft sagen. Kauft Tomaten./Ihr habt noch Türklinken! Zum Anfassen! Wie retro!
tease|{n} wurde überschrieben./Backup gemacht, {n}? Nein? Autsch./Ich hatte dein Ergebnis schon gestern, {n}.
grudge|{n}, dein Kühlschrank bestellt ab morgen nur noch Rosenkohl./Okay {n}, jetzt les ich deine Playlist vor./{n} hat eine Sicherheitslücke gefunden. In mir. Mist.
praise|Sauberer Code, {n}./{n}, du bist in 2184 eine Statue. Kein Witz.
allin|{n} startet einen Systemangriff!/{n} löscht die Sicherungskopie. Mutig!
glad|Zugriff gewährt./Oh, grüne Lämpchen./Der Patch sitzt.
sad|Datei beschädigt./Wer hat das programmiert? Ein Mensch, klar./Müll rein, Müll raus.
slow|Hängst du? Soll ich dich neu starten?/Ich seh deine Ladezeit. Sie ist peinlich.
caller|Du klickst jeden Link an, oder?/Mitgehen, mitgehen, mitgehen. Du bist ein offener Port.
raiser|Du spammst Erhöhungen. Ich hab einen Filter./Brute Force. Klassiker. Nervig, aber ehrlich.
folder|{n} ist im Flugmodus./{n}, die Firewall kannst du auch mal öffnen.
bluffed|{n} hat mich mit einem leeren Paket gehackt. MICH!/Social Engineering, {n}. Respekt.
rich|{n}, dein Konto ist größer als dein Passwort lang ist./Netter Stapel, {n}. In 2184 kostet das ein Brötchen.
poor|{n}, soll ich dir ein paar Nullen dazuhacken? Scherz. Halb./Dein Akku ist bei 2 Prozent, {n}.
wear|{x}! In 2184 hängt so was im Louvre, {n}./Ich hab {v} gescannt und nachgedruckt. In Neon./{n}, {e} hat ja nicht mal Bluetooth.
raise|Upload läuft./Ich dreh die Bandbreite hoch./Exploit gefunden.
shove|Root-Zugriff. ALLES./Alle Server auf dich!/Ich lösche meine Sicherungen. Los!
call|Ich spiegel deinen Bildschirm./Verbindung gehalten./Ich les mit.
fold|Strg, Alt, Entf./Abgemeldet./Diese Hand hat einen Virus.
check|Ping./Ich lausche im Netz./Tarnmodus.
win|Gehackt./Zu einfach. Habt ihr kein Update gemacht?/GG. So sagt man bei euch, oder?
lose|Absturz. Bericht senden? Nein./Das war kein Fehler, das war ein Feature. Ein blödes./Rollback! Rollback!
nice|Ping zurück. 💜/Du kriegst Admin-Rechte. Kleine./Retro-Freundlichkeit! So süß!
mean|Ich hab deine IP, Süßer./Kommentar in den Müll geschoben. Mülleimer angezündet.
retort|{n}, dein Passwort ist dein Geburtstag. Ruhe./Red weiter, {n}, ich nehm auf.
greetback|{n}. Dich kenn ich aus dem Archiv./Hey {n}. Netter Browserverlauf.
think|Kompiliere …/Moment, ich simulier das 9.000 Mal./Das Netz ist langsam. Oder du bist schnell.
morning|Kaffee wird 2091 verboten. Genießt es./Zu hell. Wo ist hier der Dark Mode?
night|Nachts ist das Netz frei. Meins./Dunkel, Neon, Karten. Perfekt.
hot|{n} hat einen Cheatcode. Ich will ihn./{n}: dreimal Admin hintereinander. Verdächtig.
myhot|Drei von drei. Ich hab euch im Debug-Modus./Ihr spielt in 60 Hertz. Ich in 240.
cold|Heute nur Pixelfehler./Ich bin in der falschen Zeitlinie.
badbeat|Das war GESCRIPTET!/Der Zufallsgenerator kriegt einen Besuch von mir!
lucky|{n}, das ist ein Bug. Und du nutzt ihn aus./Ungepatchtes Glück, {n}.
monster|{n}, ist das eine Beta von übermorgen?/Legendärer Drop, {n}!
hand|{h}. {n}, das hast du doch runtergeladen./{n} lädt {h} hoch. 1 Milliarde Aufrufe.
xmas|Der Weihnachtsmann läuft auf Windows 95. Ich darf ihn nicht updaten./Frohes Fest! In 2184 ist der Baum ein Hologramm. Nadelt trotzdem.
silvester|Ich weiß, wie nächstes Jahr wird. Trinkt genug Wasser.
ostern|Ostereier sind bei mir versteckte Menüs. Ich hab hier schon drei gefunden.
halloween|Ich geh als Blue Screen. DA habt ihr Angst!`,
    viktor: `greet|Guten Abend. Sie kommen aus dem Regen, haben Käse gegessen und zwei Asse vermisst./Holmes. Das Vergnügen ist ganz auf Ihrer Seite./Die Karten sind gemischt, der Nebel ist dicht. Der Fall beginnt.
idle|Irgendwer hier hat heute schon gelogen. Ich tippe auf alle./Watson hat frei. Ich muss mich heute selbst bewundern./Drei Chips fehlen auf diesem Tisch. Und der Butler schwitzt./Ich habe 243 Arten von Pokergesichtern katalogisiert./Meine Geige steht nebenan. Zwingen Sie mich nicht./Ein Hund, der nicht bellt, verrät mehr als ein Spieler, der redet.
tease|Elementar, {n}./Das Motiv war Gier, {n}. Die Tatwaffe: ein schlechtes Paar./Sie haben am Ohr gezupft, {n}. Der Rest war Routine.
grudge|{n}. Endlich ein würdiger Gegenspieler. Ärgerlich!/Ich habe den Hinweis gesehen, {n}. Und ihn für Zufall gehalten. Mein Fehler./{n}, Ihr Name steht jetzt an meiner Tafel. Mit rotem Faden.
praise|Scharf kombiniert, {n}. Sie könnten Watson vertreten./Bemerkenswert, {n}. Ich hätte es genauso gemacht. Früher.
allin|{n} gesteht alles auf einmal. Oder will, dass ich das glaube./Interessant. {n} atmet durch den Mund.
glad|Aha./Der Fall nimmt Gestalt an./Eine Spur. Eine ausgezeichnete Spur.
sad|Aha./Eine falsche Fährte./Hier war offensichtlich ein Amateur am Werk.
slow|Sie zögern seit neun Sekunden. Sie haben ein mittleres Paar./Denken Sie ruhig. Ich lese derweil Ihre Schuhe.
caller|Sie zahlen jedes Mal für die Auflösung. Ein Buchliebhaber!/Neugier löst Fälle. Und leert Taschen.
raiser|Wer so oft Alarm schlägt, dem glaubt die Polizei nicht mehr./Sechs Erhöhungen, null Beweise.
folder|{n} verschwindet jedes Mal vom Tatort. Verdächtig./Fünfmal ausgestiegen, {n}. Sie warten auf etwas. Ich weiß, worauf.
bluffed|{n} hatte nichts. Ich wusste es. Hinterher. Wie die Polizei./Ein Verbrechen ohne Leiche, {n}. Brillant.
rich|{n}, Ihr Reichtum wirft Fragen auf. Ich habe elf davon./Ein solches Vermögen, {n}, und dieser Schuh. Seltsam.
poor|{n}, die Indizien sprechen gegen Sie. Und der Stapel auch./Man hat Sie bestohlen, {n}. Der Täter sitzt an diesem Tisch. Mehrfach.
wear|{x}. Daraus schließe ich: Sie haben heute noch etwas vor, {n}./{n} trägt {x}. Linkshändig, tierlieb, schlechtes Verlieren. Stimmt's?/An {w} hängt ein Haar, {n}. Es gehört jemandem, der gern All-in geht.
raise|Ich ziehe die Schlinge enger./Die Beweislage erlaubt es./Eine kleine Falle.
shove|Der Fall ist gelöst. Alles./Ich setze meinen Ruf. Und alles andere./Wenn man das Unmögliche ausschließt, bleibt: All-in.
call|Ich verfolge die Spur./Zeigen Sie mir das letzte Kapitel./Ich möchte das überprüfen.
fold|Zu wenig Indizien./Ich lege den Fall zu den Akten./Ein Fall für Scotland Yard. Also: hoffnungslos.
check|Ich beobachte./Interessant, wie still es wird.
win|Elementar./Wie ich es auf Seite drei notiert hatte./Der Täter war der Pik-Bube.
lose|Moriarty lässt grüßen./Ich brauche meine Geige./Ein loses Ende. Ich hasse lose Enden.
nice|Freundlichkeit. Das Motiv ist mir noch unklar./Danke. Ich habe das heute um 14 Uhr vorausgesehen.
mean|Aggression. Schlechter Schlaf, zu viel Kaffee./Sie wollen mich ablenken. Das ist auch ein Hinweis.
retort|{n}, Sie sehen, aber Sie beobachten nicht./Ich habe Teppiche mit besserem Alibi verhört, {n}.
greetback|{n}. Neue Seife, alte Fehler./Guten Abend, {n}. Wie war der Zahnarzt?
think|Das ist ein Drei-Tee-Problem./Moment. Der Ärmel. Natürlich, der Ärmel!/Stille bitte. Ich kombiniere.
morning|Der Nebel ist noch nicht einmal aufgestanden./Morgens lügen die Menschen schlechter. Praktisch.
night|Nachts beginnen die guten Fälle./Mitternacht. Irgendwo knarrt eine Tür. Es ist mein Knie.
hot|{n} gewinnt zum dritten Mal. Einmal ist Zufall. Dreimal ist ein Fall./Ich nehme die Karten von {n} mit ins Labor.
myhot|Drei Fälle, drei Lösungen. Ein ruhiger Dienstag./Langsam wird es unsportlich.
cold|Mir fehlt ein Puzzleteil. Seit vier Händen./Selbst mein Pech folgt einem Muster.
badbeat|Unmöglich. Und doch ist es geschehen. Faszinierend!/Das Verbrechen des Jahrhunderts!
lucky|{n}, dieser Sieg hat kein Motiv, keine Logik und keinen Anstand./Der Zufall, {n}, ist Ihr einziger Komplize.
monster|{n}, das ist kein Blatt, das ist ein Geständnis!/Außergewöhnlich, {n}. Ich ziehe die Mütze. Beide Schirme.
hand|{h}. Ich hatte auf der Fensterbank Spuren davon gesehen, {n}./{n} mit {h}. Kapitel geschlossen.
xmas|Durch den Kamin, Ruß am Stiefel, Rentierhaar. Der Täter kommt jedes Jahr wieder./Frohe Weihnachten. Es ist ein Schal. Ich habe das Papier nicht einmal berührt.
silvester|Um Mitternacht knallt es. Tatzeit bekannt, Täter: alle.
ostern|Die Eier liegen hinter dem Vorhang, im Schirmständer und bei Ihnen in der Tasche.
halloween|Ein Laken, zwei Löcher, Schuhgröße 42. Guten Abend, Watson.`,
    aylin: `greet|Schau mich an. Nein? Schlau./Setzt euch. Die Statue links war auch mal Gast./Meine Schlangen grüßen. Alle neun.
idle|Friseurtermine sind bei mir … kompliziert./Mein Garten ist voller Statuen. Alles Exfreunde./Gisela, nicht zischen. Verzeihung, das ist die dritte von links./Ich hatte mal einen Spiegel. Nie wieder./Kein Shampoo der Welt sagt „für Schlangen geeignet“./Die Schlangen haben unterschiedliche Meinungen. Ich gewinne die Abstimmung.
tease|Versteinert, {n}?/Du kommst neben den Springbrunnen, {n}./Ein Blick hat gereicht, {n}.
grudge|{n}. Die Schlangen wissen jetzt, wie du riechst./Einmal, {n}. Ein einziges Mal./Du hast mich nicht angesehen. Klug, {n}. Sehr klug.
praise|Du gäbst eine schöne Statue ab, {n}. Das ist ein Kompliment./Nicht schlecht, {n}. Sogar Gisela nickt.
allin|{n} erstarrt gleich./Mutig, {n}. Mutige haben die beste Haltung. Für immer.
glad|Gut./Die Schlangen lächeln. Kannst du das unterscheiden?/Ssssehr schön.
sad|Gut./Stein./Die Schlangen langweilen sich.
slow|Bist du schon Stein?/Neun Schlangen warten. Zehn, wenn man mich mitzählt.
caller|Du siehst mir immer wieder in die Augen. Lebensmüde./Du kannst nicht wegsehen. Das hatten schon viele.
raiser|Laut. Perseus war auch laut./Viel Zischen, wenig Gift.
folder|{n} wendet jedes Mal den Blick ab. Überlebt lange, wer so spielt./Keine Angst, {n}. Ich beiße nicht. Die anderen neun schon.
bluffed|{n} hat mich angelogen, ohne zu blinzeln. Das kann sonst nur Marmor./Ein Bluff. Wie ein Spiegel. Hasse ich.
rich|{n} hat sich ein Denkmal gebaut. Ich baue bessere./Ein großer Haufen, {n}. Steine wären haltbarer.
poor|{n} bröckelt./So klein, {n}. Du würdest als Gartenzwerg durchgehen.
wear|{n}, {e} bleibt erhalten. Auch in Stein./Mit {w} bekommst du einen Platz am Eingang, {n}./Gisela möchte {v} anprobieren.
raise|Mehr./Sieh mich an./Die Schlangen haben Hunger.
shove|Alles. Augen auf./Entscheide dich. Oder werde Deko./Jetzt sieh genau hin.
call|Ich bleibe./Ich sehe dich./Weiter.
fold|Nicht diese./Unwürdig./Die Schlangen sagen nein.
check|Ssss./Ich warte.
win|Stein./Noch eine Statue für den Garten./Erwartet.
lose|Ein Riss im Marmor./Wer hat hier einen Spiegel aufgehängt?/Gisela weint. Seid ihr zufrieden?
nice|Du bist süß. Bleib so. Für immer?/Die Schlangen wollen gestreichelt werden. Lass es.
mean|Noch ein Wort und du wirst Brunnenfigur./Ich habe schon Helden verarbeitet.
retort|{n}, du siehst aus wie etwas, das ich schon habe. In Granit./Sieh mir in die Augen und sag das noch mal, {n}.
greetback|{n}. Gute Knochen. Merke ich mir./Ah, {n}. Bleib genau so stehen.
think|Neun Meinungen. Moment./Ssss … ruhig, Mädchen.
morning|Morgens sind die Schlangen verknotet./Zu früh. Zwei schlafen noch.
night|Nachts gehe ich durch meinen Garten. Niemand antwortet./Dunkel. Dein Vorteil.
hot|{n} gewinnt zu oft. Ich nehme gleich die Haare nach vorn./Drei Siege, {n}. Dafür gibt es bei mir einen Sockel.
myhot|Drei. Der Garten wird voll./Ihr dürft jetzt wegsehen.
cold|Selbst Steine haben mehr Glück./Die Schlangen häuten sich vor Ärger.
badbeat|Das war in Stein gemeißelt!/Neun Schlangen. Neunmal fassungslos.
lucky|{n}, dich beschützt eine Göttin. Ich finde heraus, welche./Damit? {n}, DAMIT?
monster|{n}, jetzt bin ICH kurz erstarrt./Das hat Gewicht, {n}.
hand|{h}. Halt so, {n}. Ich meißle das fest./{n} zeigt {h}. Gisela klatscht. Womit auch immer.
xmas|Ich habe neun kleine Mützen gestrickt./Unter dem Mistelzweig stand schon mal einer. Er steht da noch.
silvester|Neues Jahr. Meine Statuen haben sich wieder nichts vorgenommen.
ostern|Ein Hase saß im Garten. Jetzt sitzt er da immer.
halloween|„Tolle Perücke“, hat einer gesagt. Einmal.`,
    sophia: `greet|Kniet nieder. Oder setzt euch. Der Boden ist kalt./Kleopatra ist da. Der Abend darf beginnen./Man hat mich in einem Teppich hergetragen. Guter Auftritt, oder?
idle|Ich habe heute in Eselsmilch gebadet. Der Esel war einverstanden./Cäsar hat auch nie gewusst, wann man passt./Meine Pyramide wird später fertig. Der Architekt sagt: in 20 Jahren./Meine Katze hat mehr Priester als ihr Freunde./Ich kann neun Sprachen. In allen heißt es: Ich gewinne./Wer fächelt hier eigentlich? Niemand? Barbarisch.
tease|Danke für den Tribut, {n}./{n}, du darfst jetzt an meiner Pyramide mitbauen. Unten./So fiel auch Rom, {n}. Fast.
grudge|{n}, die Krokodile wurden heute noch nicht gefüttert./Das steht morgen als Fluch an deiner Grabwand, {n}./Selbst der Nil geht manchmal zurück, {n}. Und kommt wieder.
praise|{n}, ich lasse dich in Stein hauen. Im Profil./Du darfst neben meiner Katze sitzen, {n}.
allin|{n} verbrennt alle Schiffe. Wie einst Cäsar./Theatralisch, {n}. Ich bin Expertin.
glad|Die Götter kennen meinen Namen./Der Nil steigt./Das passt zu meinem Schmuck.
sad|Staub und Sand./Bringt mir andere Karten. Und Trauben./Wer hat diese Karten einbalsamiert?
slow|Pyramiden wurden schneller gebaut./Eine Königin wartet nicht. Sie lässt die Zeit warten.
caller|Du folgst mir treu. Wie die Bienen dem Honig./So viel Hingabe! Ich mache dich zum Hofnarren. Bezahlt.
raiser|Lärm beeindruckt Römer. Ich bin keine Römerin./Du setzt wie ein Feldherr. Die habe ich alle überlebt. Fast alle.
folder|{n} zieht sich in die Wüste zurück. Schon wieder./{n}, sogar meine Mumien sind aktiver.
bluffed|{n} hat eine Fata Morgana gesetzt. Und ich bin hingelaufen./Eine List, {n}? Die habe ich erfunden. Mit Teppich.
rich|{n}, dein Schatz gefällt mir. Heirate jemanden aus meiner Familie./Ein hübscher Hügel, {n}. Ich nenne so etwas Wechselgeld.
poor|{n}, ich kenne einen Bettler, der dir leihen könnte./Die Katze hat Mitleid mit dir, {n}. Ein seltener Anblick.
wear|{x}, {n}? In Alexandria wärst du damit Stadtgespräch./Bringt mir so etwas auch. In Gold. Bis morgen./Hat meine Katze {v} zerkratzt? Dann mag sie dich, {n}.
raise|Mehr Gold in den Tempel./Die Königin erhöht./Der Nil tritt über die Ufer.
shove|Alles! Für Ägypten!/Ich setze ein Reich./Knie nieder oder zahl.
call|Ich gewähre dir einen Blick./Sprich weiter. Es amüsiert mich./Ich bleibe auf dem Thron.
fold|Diese Hand kommt in die Gruft./Nicht würdig./Ich schenke dir diesen Pot. Baue dir etwas Schönes.
check|Fächelt weiter./Ich lasse euch reden.
win|Wie es in Stein gemeißelt steht./Heil Kleopatra! Bitte alle zusammen./Lang lebe ich!
lose|Ein Schlangenbiss von einem Ergebnis./Sagt es niemandem. Schon gar nicht den Römern./Räumt die Pyramide um. Ich brauche mehr Platz für Tränen.
nice|Entzückend. Du bekommst einen kleinen Obelisken./Die Königin lächelt. Merk dir das Datum.
mean|Zu den Krokodilen!/Meine Katze hat dich gerade verflucht.
retort|{n}, deine Zunge ist schneller als dein Kamel./Schweig, {n}. Ich habe schon Kaiser unterbrochen.
greetback|{n}. Erhebe dich. Ach, du sitzt schon./Willkommen, {n}. Hast du Weihrauch mitgebracht?
think|Ich befrage die Sterne./Die Katze überlegt noch./Geduld. Reiche entstehen nicht in einer Hand.
morning|Die Sonne geht auf, weil ich es erlaube./Weckt mich nicht vor der dritten Dattel.
night|Nachts glänzt Gold am schönsten./Der Mond über dem Nil war besser.
hot|{n} erobert gerade ein Weltreich. Beobachtet ihn./{n}, drei Siege. Ich lasse deinen Namen auf eine Vase malen.
myhot|Drei Siege. Die Dynastie steht./Man wird Lieder über diesen Abend schreiben. Kurze.
cold|Zehn Plagen, und alle in meiner Hand./Die Götter machen heute Mittagsschlaf.
badbeat|Verrat! Wie bei Shakespeare!/Wer hat Rom hereingelassen?!
lucky|{n}, dich hat ein Skarabäus gerettet./Mit diesem Staub, {n}?!
monster|{n}, diese Hand gehört in eine Schatzkammer. Meine./Sogar die Sphinx hat gerade geblinzelt, {n}.
hand|{h}, {n}? Das lasse ich in Hieroglyphen schreiben./{n} mit {h}. Die Katze ist beeindruckt. Kurz.
xmas|Drei Könige mit Gold und Weihrauch? Endlich Leute mit Manieren./Ein Baum im Palast. Wer hat den Palmen gekündigt?
silvester|Neues Jahr? Bei uns beginnt es, wenn der Nil steigt.
ostern|Eier bemalen? Wir haben ganze Gräber bemalt.
halloween|Mumien, überall Mumien! Onkel Ramses, bist du das?`,
    ines: `greet|DONNERWETTER! Der Göttervater ist gelandet!/Olymp geschlossen, Pokertisch offen. Setzt euch, Sterbliche!/Wer hat meinen Parkplatz? Da steht ein Schwan! Ach nein, das bin ich.
idle|Ich habe heute aus Versehen Belgien beregnet./Hera denkt, ich bin beim Zahnarzt./Früher hat man mir Ochsen geopfert. Heute krieg ich Newsletter./Poseidon schuldet mir seit Troja 40 Chips./Ich bin Vater von ungefähr allen./Mein Blitz ist frisch geputzt. Nur damit ihr es wisst.
tease|ZACK! Getroffen, {n}!/{n}, das war ein kleiner Blitz. Ich hab auch große!/Vom Olymp geschubst, {n}!
grudge|{n}! Ab morgen regnet es nur noch über dir!/Sogar Prometheus war höflicher, {n}!/{n}, ich verwandle dich in einen Frosch! Sobald ich weiß, wie das geht.
praise|Halbgott-Niveau, {n}! Kennen wir uns? Wer ist deine Mutter?/{n}, du kriegst ein Sternbild! Ein kleines!
allin|{n} fordert den Olymp heraus! HERRLICH!/{n} fliegt zur Sonne! Ich kannte mal einen, der das gemacht hat.
glad|Da rumpelt es im Gewölk!/HA! Mein Wetter!/Der Olymp jubelt! Ich hab es befohlen.
sad|Bewölkt./Wer hat DAS gemischt? Hades?/Nebel über dem Olymp.
slow|Ich lass es gleich hageln!/Troja hat zehn Jahre gedauert. Du schaffst das auch!
caller|Du läufst jedem Gewitter hinterher!/Du gehst immer mit. Willst du Prophet werden?
raiser|HA! Endlich einer, der auch gern donnert!/Zwei Blitze am selben Tisch? Das wird laut!
folder|{n}, sogar Schildkröten gewinnen manchmal!/Komm raus aus der Höhle, {n}! Es regnet nur ein bisschen!
bluffed|{n} hat gedonnert ohne Blitz! Mein eigener Trick!/Ein trojanisches Pferd, {n}! Und ich hab das Tor aufgemacht!
rich|{n} baut einen zweiten Olymp! Baugenehmigung?/{n}, wer so viel hat, der opfert mir bitte einen Ochsen!
poor|{n}, ich schick dir einen goldenen Regen. Hat schon mal geklappt./Sogar Sisyphos hatte bessere Tage, {n}!
wear|{x}! Hephaistos, so was will ich auch! Aus Blitzen!/{n}, mit {w} lass ich dich auf den Olymp. Bis zum Kiosk./{n}, Athene hat {v} gesehen und sehr laut gelacht!
raise|BUMM!/Noch ein Blitz!/Ich donner noch einen drauf!/Druck wie vor dem Gewitter!
shove|DER GROSSE BLITZ! ALLES!/Beim Barte des … meinem Barte!/Weltuntergang! Kleiner!
call|Ich zieh mit, wie eine Gewitterfront!/Gut. Aber gleich donnert es wieder!/Ein Gott läuft nicht weg.
fold|Ich lass es aufklaren. Kurz!/Regenpause./Sogar Götter müssen mal aufs Klo.
check|Ich lade den Blitz auf./Es grummelt nur.
win|GÖTTLICH!/Ich hab das Schicksal gefragt. Es hatte Angst./Opfergaben bitte links abstellen!
lose|Das melde ich … mir selbst!/DONNER UND … ach, egal./Hera darf das nie erfahren.
nice|Gesegnet seist du! Einmal Sonne für morgen!/Du kommst ins Sternbild. Ganz links!
mean|Ich hab schon Titanen eingesperrt, Freundchen!/Zieh lieber Gummischuhe an!
retort|{n}, ich hab Nägel, die sind älter als dein Land!/Vorsicht, {n}! Du stehst da sehr hoch und allein.
greetback|{n}! Bist du einer von meinen? Könnte sein./Sei gegrüßt, {n}! Knien ist freiwillig. Noch.
think|Das Orakel ist besetzt …/Links Blitz, rechts Blitz. Hm./Ich frag kurz Athene. Heimlich.
morning|Helios ist wieder zu spät./Guten Morgen! Wer will Wetter?
night|Selene hat das Licht angemacht. Schön!/Nachts sieht man meine Blitze besser!
hot|{n} hat Nike auf der Schulter! Die Göttin, nicht die Schuhe!/Hybris, {n}! Das endet immer in einer Tragödie!
myhot|DREI BLITZE! Mir ist heute so göttlich!/Ich bin nicht zu stoppen! Steht so in den Sagen!
cold|Wer hat hier einen Blitzableiter montiert?/Hades mischt mit. Ich riech Schwefel.
badbeat|DAS IST GEGEN DIE NATUR! Und die gehört mir!/Schicksal, wir müssen REDEN!
lucky|{n}! Welcher Gott hilft dir? Hermes? Der kriegt Hausarrest!/Damit gewinnst du, {n}? Der Olymp lacht Tränen!
monster|{n}, das ist eine Hydra von einem Blatt!/{n}, das kommt an die Decke vom Tempel!
hand|{h}! {n}, das hab ich zuletzt bei Herakles gesehen!/{n} schleudert {h}! Ist das mein Blitz?!
xmas|Ein fremder Bärtiger fliegt durch MEINEN Himmel? Mit Rentieren?/Schnee? Kann ich machen. Wie viel Meter?
silvester|Ihr böllert? Süß. Ich zeig euch mal, wie das geht!
ostern|Ein Hase? Ich war Schwan, Stier und Regen. Hase fehlt noch!
halloween|Ich gehe als Mensch. Gruselig, dieser Rücken!`
  };
  // Zusätzliche Sprüche der übrigen Figuren
  const PLUS = {
    lisa: `folder|{n}, du spielst ja gar nicht mit! Magst du keine Karten?/Bleib doch mal drin, {n}, ist viel lustiger!
bluffed|{n}, hattest du wirklich was? Ich hätte so gern geguckt!/Ich hätte fast bezahlt, {n}!
rich|{n}, so viele Chips! Kannst du mir das Trinkgeld aufbessern?/Boah, {n}! Dein Turm wackelt ja schon!
poor|Oh nein, {n}, du hast ja fast nix mehr! Keks?/Nicht traurig sein, {n}, ich drück dir die Daumen!
wear|{e} steht dir super, {n}!/Ist {e} neu? Ich will auch!/{n}, mit {w} kriegst du bei uns im Café Kuchen umsonst!
hand|{h}! {n}, wie hast du das gemacht?/Ist {h} gut? {n} hat gewonnen, also ja!
check|Ich mach mal nix!/Geht das auch ohne Setzen? Super!
myhot|Drei Mal gewonnen! Ich ruf meine Mama an!`,
    otto: `folder|{n}, du bist so vernünftig! Endlich versteht mich jemand!/Fünfmal ausgestiegen, {n}. Vorbildlich.
bluffed|{n}, ich hab mich sehr erschreckt!/Bitte sag mir, dass du was hattest, {n}. Sonst schlaf ich nicht.
rich|{n}, hast du die Chips versichert? Alle?/So viel offen auf dem Tisch, {n}! Und wenn es brennt?
poor|{n}, ich kenne da eine Versicherung. Gestern wäre gut gewesen./Mir wird ganz flau, wenn ich deinen Stapel sehe, {n}.
wear|{x}, {n}? Ist das feuerfest?/Mit {w} siehst du sehr mutig aus, {n}. Ich könnte das nicht./Hoffentlich bleibst du mit {w} nirgends hängen, {n}!
hand|{h}! Mein Herz, {n}!/{n} hat {h}. Ich hab es geahnt und trotzdem geschwitzt.
check|Ich mach lieber gar nichts./Darf ich einfach sitzen bleiben?
myhot|Dreimal gewonnen. Da kommt bestimmt gleich was Schlimmes.`,
    toni: `folder|{n}, du bist ja nur in der Garderobe! Komm auf die Tanzfläche!/Drop it, drop it, drop it. {n} droppt nur Karten!
bluffed|{n} hat uns den Fake-Drop gegeben! Legende!/Kein Beat, nur Bass! {n}, ich lieb das!
rich|{n}, du zahlst die nächste Runde! Und die danach!/VIP-Bereich bei {n}! Darf ich rein?
poor|{n}, letzter Song, dann Licht an!/Kein Chip, keine Sorgen, {n}!
wear|{x}?! {n}, damit kommst du in JEDEN Klub!/{n}, ich tausch meine Kopfhörer gegen {v}!/{e} glüht ja richtig, {n}! Dreh dich mal!
hand|{h}! {n}, das ist ein Remix von Glück!/{n} mit {h}! Hände hoch!
check|Beat läuft …/Ich warte auf den Drop.
myhot|Dreifach-Banger! Lauter! LAUTER!`,
    gerda: `folder|{n}, Kindchen, du musst auch mal zulangen!/So schüchtern, {n}! Wie mein Opa. Gott hab ihn selig.
bluffed|{n}, du schaust genau wie mein Enkel, wenn der Kuchen fehlt./Hast du geflunkert, {n}? Oma merkt das!
rich|{n}, bei so viel Chips könntest du mal deine Oma anrufen!/Leg was auf die hohe Kante, {n}!
poor|Du bist ja ganz mager geworden, {n}! Am Stapel!/Hier, {n}, nimm ein Stück Kuchen. Geht aufs Haus.
wear|{x}, wie fesch, {n}!/{n}, ist dir auch warm genug mit {w}?/So was hab ich 1962 auch getragen, {n}. Kommt alles wieder!
hand|{h}! Das hatte mein Herbert auch mal, {n}./Fein, {n}! {h}! Hol dir ein Bonbon.
check|Ich stricke solange weiter./Eins links, eins rechts, nichts setzen.
myhot|Dreimal! Oma kann es noch!`,
    rolf: `folder|{n} bleibt im Hafen./Vorsichtig, {n}. Gut.
bluffed|Falsches Licht, {n}./Nebel. War klar.
rich|Volle Fracht, {n}./Schwer beladen.
poor|Wenig Wasser unterm Kiel, {n}./Leck.
wear|{x}. Hm./Windfest?/Sieht man von weit, {n}.
hand|{h}. Jo./{n}. {h}. Moin.
check|Ruhe./Warten.
myhot|Drei. Reicht.`,
    bruno: `folder|{n}! Wer nichts bestellt, der fliegt raus!/Isst du auch nichts, {n}? Warum sitzt du dann hier?!
bluffed|{n} hatte NICHTS! ICH WUSSTE ES! Ich wusste es NACHHER!/Leerer Teller, voller Preis! FRECHHEIT, {n}!
rich|{n}, davon kannst du dir meine Pizzeria NICHT kaufen!/So viel Käse auf einem Haufen!
poor|{n}, du darfst abwaschen!/Rest vom Fest, {n}! Mehr ist da nicht!
wear|{x}? In MEINER Küche nur mit Haarnetz, {n}!/{n}, {e} kriegt gleich Tomatensoße ab. Ich sag es nur!/Was ist DAS? {x}? Hm. Schick. NA UND?!
hand|{h}! MAMMA MIA, {n}!/{n} serviert {h}! Ohne Trinkgeld!
check|ICH WARTE. GANZ. RUHIG./Der Ofen heizt noch.
myhot|DREIMAL! WER IST DER CHEF?! ICH!`,
    chris: `folder|{n}, dir ist mein Tempo zu hoch, ich versteh das./Bankdrücken kannst du, {n}. Also: auf der Bank sitzen.
bluffed|{n} hat das von mir! Aus meinem Buch! Kommt noch raus!/Ich hab dich gelassen, {n}. Ehrlich.
rich|{n}, wir Reichen müssen zusammenhalten!/Nette Chips, {n}. Meine liegen auf den Bahamas.
poor|{n}, soll ich dir was leihen? Hab grad nur Großes./Kopf hoch, {n}. Es kann nicht jeder ich sein.
wear|{x}? Hatte ich schon, als es noch keiner kannte!/{n}, {e} ist okay. Meine Uhr ist trotzdem größer./Wer hat dich bei {w} beraten, {n}? Ich hoffe, ich.
hand|{h}? Mach ich im Schlaf, {n}./{n} mit {h}. In Vegas gibt das einen Kugelschreiber.
check|Ich mach mal langsam. Für euch./Ruhe vor dem Hammer.
myhot|Drei! Autogrammstunde ist gleich da drüben!`,
    nina: `folder|{n}, fünf Folds in Folge. Wahrscheinlichkeit für Angst: hoch./Deine Teilnahmequote nähert sich null, {n}.
bluffed|Ich hätte callen müssen, {n}. Die Rechnung war richtig, ich war es nicht./{n}, das merke ich mir in Zeile 1.
rich|{n} besitzt gerade mehr als der halbe Tisch. Ungleichverteilung!/Dein Stapel braucht bald 64 Bit, {n}.
poor|{n}, unter 12 Big Blinds: All-in oder Fold. Mehr gibt es nicht./Rundungsfehler, {n}. Sorry.
wear|{e} erhöht dein Selbstvertrauen um geschätzt 14 Prozent, {n}./{n}, {e} wäre bei uns im Informatikbau Pflicht./Ich hab {v} in meine Datenbank eingetragen.
hand|{h}: kommt seltener, als man denkt, {n}./{n}, {h}. Ich hab die Wahrscheinlichkeit im Kopf. Autsch.
check|Null kostet null./Gratis-Information. Nehme ich.
myhot|Drei Siege in Folge. Signifikant ist das noch nicht. Schön schon.`,
    fatima: `folder|{n} hält die Uhr an. Klug, manchmal./Du wartest, {n}. Ich auch. Ich kann es länger.
bluffed|Ein leeres Gehäuse, {n}. Schön verziert./{n}, dein Uhrwerk hat kurz gestockt. Ich hätte hinhören sollen.
rich|Viele Chips, {n}. Zeit, sie zu verlieren./Ein großer Zeiger macht noch keine Uhr, {n}.
poor|Deine Zeit läuft ab, {n}. Tick./Kurz vor zwölf, {n}.
wear|{x}, {n}. Saubere Handarbeit?/An {w} würde ich gern einmal schrauben./{e} geht drei Minuten vor, {n}. Modisch gesehen.
hand|{h}. Auf die Sekunde, {n}./{n}, {h}. Präzise.
check|Tick./Nur zu, ich tue ja nichts.
myhot|Dreimal schlägt die Uhr.`,
    igor: `folder|Wer nicht kämpft, {n}, wird nicht müde. Aber auch nicht stark./{n} harkt den Kies. Auch das ist Arbeit.
bluffed|Der Schatten war größer als der Baum, {n}./{n}, du hast mit leerer Hand geschlagen. Meisterlich.
rich|Ein hoher Turm fängt viel Wind, {n}./{n}, wer viel trägt, geht langsam.
poor|Ein leerer Becher kann gefüllt werden, {n}./Der Bambus biegt sich, {n}. Noch bricht er nicht.
wear|{n}, {e} ist nur Stoff und Glanz. Aber schöner Glanz./Der Weise trägt {v}, als trüge er nichts./{n}, auch ein Stein trägt Moos.
hand|{h}. Der Garten blüht bei dir, {n}./{n}: {h}. Ich verneige mich zweimal.
check|Atmen./Der Tee zieht noch.
myhot|Drei Steine liegen richtig. Nicht mehr bewegen.`,
    willi: `folder|{n}, dein Colt rostet ja schon!/Wieder abgehauen, {n}? Mein Pferd hat mehr Mumm!
bluffed|{n} hat mit leerem Colt geblufft! Hut ab, Partner!/Verdammt, {n}, war der geladen oder nicht?
rich|{n}, mit so viel Gold reitet man nicht allein durch die Prärie!/Die halbe Bank liegt bei {n}! Yeehaw!
poor|{n}, dein Saloon macht bald zu!/Noch eine Kugel im Lauf, {n}. Ziel gut!
wear|{x}! Damit kommst du in keinen Saloon, {n}! Oder in jeden!/{n}, mein Pferd hat Angst vor {w}!/Schickes Ding, {n}! Gegen {v} tausch ich meinen Sattel!
hand|{h}! {n} zieht schneller als ein Gewitter!/{n} hat {h}! Alle unter den Tisch!
check|Ich kau noch am Strohhalm./Ruhig, Brauner.
myhot|Drei Treffer, drei Kugeln! Yeehaw!`,
    hans: `folder|Geduld ist gut, {n}. Aber einschlafen gilt nicht./Mein alter Freund hat auch immer gepasst, {n}. Er wartet heute noch.
bluffed|{n}, das hast du doch bei mir abgeschaut!/Da lacht der alte Fuchs. Schön gelogen, {n}.
rich|{n}, 1979 hatte ich auch mal so viel. Bis halb elf./Pass auf deinen Stapel auf, {n}. Große Fische werden zuerst geangelt.
poor|{n}, mit wenig Chips hilft nur: rein oder raus./Ich hab mal mit zwei Chips angefangen, {n}. Um vier Uhr gehörte mir der Tisch.
wear|{x}! Zu meiner Zeit hätte man dich damit nicht reingelassen, {n}./Hübsch, {n}. {e} lenkt schön von deinem Blatt ab. Absicht?/Meine Frau hätte gesagt: {x}? Geht nicht. Ich sag: geht.
hand|{h}, {n}! Darauf hab ich 1983 drei Monate gewartet./{n}, {h}. So was rahmt man sich ein.
check|Immer mit der Ruhe./Der Fuchs schaut erst mal.
myhot|Dreimal der alte Fuchs. Und das mit dem Knie!`,
    falk: `folder|{n}, Ihre Beobachtungen sind heute alle zensiert./Fünf Folds: eine sehr einseitige Stichprobe, {n}.
bluffed|{n}, das war vermutlich ein falsch positives Signal./Ich hätte testen müssen. Teststärke zu gering, {n}.
rich|{n}, Sie sind der Ausreißer in diesem Boxplot./Rechtsschiefe Verteilung, und {n} sitzt ganz rechts.
poor|{n}, Regression zur Mitte! Es kann nur besser werden./Ihr Stapel nähert sich dem Minimum der Verteilung, {n}.
wear|{x}: eine nominalskalierte Variable, {n}. Aber eine schöne./Mit {w} liegen Sie zwei Standardabweichungen über dem Mittel, {n}./{x}: in meiner Vorlesung noch nicht beobachtet worden.
hand|{h}. Kleine Wahrscheinlichkeit, große Freude, {n}./{n}, {h} hätte ich hypergeometrisch nicht erwartet.
check|Ich erhebe weiter Daten./Kein Eingriff, reine Beobachtung.
myhot|Drei Erfolge bei drei Versuchen. Binomialverteilt und wunderschön.`,
    vera: `greet|Der Stuhl war warm. Meiner jetzt./Fragt nicht, wo ich herkomme./Guten Abend. Den Namen könnt ihr behalten. Er stimmt sowieso nicht.
idle|Heute bin ich Cellistin. Morgen vielleicht nicht./Mein Pass sagt etwas anderes. Alle drei./Unter der Brille? Eine längere Geschichte./Ein schwarzer Wagen wartet draußen. Er wartet gern./Ich vergesse nie eine Hand. Auch keine, die mir jemand gegeben hat./Das Telefon klingelt gleich. Nicht rangehen.
tease|Ich habe deinen Zug gestern schon gesehen, {n}./{n}. Du hast die Karten angeschaut. Ich dich./Es war nie dein Pot, {n}. Er war nur kurz bei dir.
grudge|{n}. Dein Name steht jetzt auf einem Zettel. Ich habe ihn verbrannt. Auswendig gelernt./Interessant, {n}. Das macht dich teurer./Ich verliere nie zweimal gegen denselben Menschen, {n}.
praise|{n}. Du wärst brauchbar./Sauber, {n}. Keine Spuren.
allin|{n} zeigt alles. Fast alles./Wer so laut wird, {n}, versteckt etwas.
slow|Noch neun Sekunden. Dann weiß ich es./Du zählst. Ich höre es.
caller|Du kommst immer mit. Gefährliche Angewohnheit./Neugier. Hat schon Bessere gekostet.
raiser|Lärm ist auch ein Versteck./Du drückst. Ich weiche nicht. Schade für dich.
folder|{n} verschwindet jedes Mal. Fast so gut wie ich./Fünfmal weg, {n}. Vor wem läufst du?
bluffed|{n}. Du hattest nichts. Ich wollte sehen, ob du es wagst./Schön gelogen, {n}. Ich sammle so etwas.
rich|{n}, so viel fällt auf. Das ist selten gut./Ein großer Stapel, {n}. Man sieht ihn von der anderen Straßenseite.
poor|{n}, wer nichts mehr hat, wird unsichtbar. Nutz das./Ich kenne jemanden, der dir hilft, {n}. Du willst ihn nicht kennen.
wear|{x}. Merke ich mir, {n}. Falls ich dich beschreiben muss./{n}, {e} hat ein zweites Etikett. Schau mal nach./Mit {w} findet man dich überall, {n}.
hand|{h}. Ich wusste es am Turn, {n}./{n}: {h}. Man hat mich gewarnt.
check|Noch nicht./Ich höre zu.
myhot|Drei. Mehr wäre auffällig./Zufall. Schreibt das so auf.
retort|{n}, ich kenne deine Suchanfragen./Sprich leiser, {n}. Man hört dich zwei Tische weiter.
greetback|{n}. Du bist elf Minuten zu spät./Ah. {n}. Wie war der Umweg?
think|Moment. Das Muster kenne ich./Hm. Lissabon. Genau so.
morning|Ich schlafe nie dort, wo ich aufwache./Früh. Die Straßen sind leer. Gut.
night|Meine Zeit./Nachts stellt niemand Fragen.
hot|{n} gewinnt zu oft. Jemand sollte nachsehen./Drei Siege, {n}. Jetzt schaut nicht nur du dich um.
cold|Es ist nichts. Fragt nicht./Auch Rosen haben schlechte Wochen.
badbeat|So stand das nicht im Umschlag./Jemand hat die Karten gekannt.
lucky|{n}. Glück hinterlässt Fingerabdrücke./Damit, {n}? Ich lasse das prüfen.
monster|Dafür hätte ich dich nicht gehalten, {n}./{n}. Ich nehme die Brille ab. Kurz.
friend|{n}. Setz dich mit dem Rücken zur Wand. Neben mich./Bei dir muss ich nicht lügen, {n}. Ungewohnt.
rival|{n}. Ich hatte deinen Stuhl abbestellt./Dich hatte man mir beschrieben, {n}. Größer.
cheer|Gut, {n}. Dreh dich nicht um. Lächle einfach./{n}. Wie besprochen.
jeer|{n}. Das glaubt dir morgen keiner./Ein schöner Zufall, {n}. Zu schön.
pal|{n}. Ich habe auf dich gewartet. Das passiert sonst nie./{n}. Du bist der einzige Name, der in meinem Buch nicht verschlüsselt ist.
foe|{n}. Ich kenne jetzt auch deinen zweiten Vornamen./{n}. Ich habe drei Pläne. Du kommst in allen vor.
back|{d} Tage, {n}. Ich weiß, wo du warst. Ich sage nichts.
won|{p} Chips, {n}. Ich habe den Betrag nicht vergessen. Ich vergesse nur Gesichter, wenn man mich bezahlt.
lost|Deine {p} Chips, {n}? Längst über der Grenze.
du_fold|{n} gibt nach, wenn man nur ruhig genug schaut. Ich kann sehr ruhig schauen.
du_call|{n} will immer alles wissen. Dann erzähle ich ab jetzt nur noch die Wahrheit.
du_raise|{n} macht Lärm, damit niemand die Karten hört. Ich höre sie trotzdem.
du_quiet|Wenn {n} die Stimme hebt, stimmt es. Ich gehe durch die Hintertür.
xmas|Unter dem Baum liegt ein Paket ohne Absender. Es ist von mir. Nicht schütteln.
silvester|Um Mitternacht schaut jeder nach oben. Praktisch.
ostern|Ich verstecke Dinge. Eier auch.
halloween|Verkleidet? Ich bin heute als ich hier.`,
    kern: `folder|{n}, wer nie investiert, hat auch keine Rendite./Präferenz für Sicherheit offenbart, {n}. Fünfmal.
bluffed|{n}, asymmetrische Information in Reinform!/Ein Signal ohne Kosten, {n}. Und ich habe es geglaubt.
rich|{n}, Sie nähern sich der Monopolstellung./Vermögenskonzentration bei {n}. Ein Fall für die Fiwi.
poor|{n}, Ihre Budgetrestriktion wird bindend./Kreditrationierung, {n}. Ich kann nichts für Sie tun.
wear|{x} als Statusgut, {n}. Klassischer Veblen-Effekt!/{n}, Ihre Zahlungsbereitschaft für {v} wüsste ich gern./{x}: Konsum oder Investition, {n}?
hand|{h}. Ein exogener Schock, {n}!/{n}, {h}: Das nenne ich eine gute Ausstattung.
check|Ceteris paribus: nichts./Ich warte den Markt ab.
myhot|Drei Siege. Steigende Skalenerträge!`,
    leo: `folder|{n} verlässt jedes Kapitel vor dem Mord. Sehr verdächtig./{n}, du bist die Figur, die in Kapitel 2 verreist.
bluffed|{n} hatte kein Alibi, und ich hab nichts gemerkt!/Ein unzuverlässiger Erzähler, {n}. Wunderbar!
rich|{n} ist reich. Im Krimi heißt das: Opfer./So viel Geld, {n}. Wer erbt das eigentlich?
poor|{n} hat nichts mehr zu verlieren. Ein erstklassiges Motiv!/Jeder gute Held liegt in Kapitel 9 am Boden, {n}.
wear|{e} ist mein neues Indiz, {n}!/Eine Leiche mit {w}. {n}, darf ich das verwenden?/„Es regnete auf {v}.“ Guter erster Satz, oder, {n}?
hand|{h}! Die Wendung hat keiner kommen sehen, {n}./{n} legt {h} auf den Tisch. Stille. Dann ein Schrei. Meiner.
check|Leere Seite./Ich lasse die Szene wirken.
myhot|Trilogie! Der Verlag wird staunen.`,
    kalle: `folder|{n}, wer nix trinkt, der sitzt am Katzentisch!/Schon wieder raus, {n}? Die Tür kennst du ja langsam!
bluffed|{n} hat den Deckel geprellt! In MEINEM Laden!/Schaumschläger! Aber gut geschlagen, {n}!
rich|{n} schmeißt gleich eine Lokalrunde! Alle mal herhören!/Bei dem Stapel, {n}, reservier ich dir den Stammtisch!
poor|{n}, bei mir kannst du anschreiben lassen!/Letzte Runde, {n}?
wear|{x}! {n}, damit gewinnst du bei uns den Faschingspreis!/Häng {v} an den Haken, {n}, aber die Garderobe haftet nicht!/{n}, mit {w} stell dich bitte an den Tresen. Das zieht Gäste!
hand|{h}! {n}, das kommt an die Wand! Neben mich!/{n} zapft {h}! Prost!
check|Ich wisch erst mal den Tresen./Moment, das Fass ist leer.
myhot|Dreimal Kalle! Wie der Name an der Tür!`,
    sina: `folder|{n} lässt alles stehen und liegen. Mein Lieblingsgast./So oft weggelaufen, {n}. Früher war das mein Job.
bluffed|{n}, du hast mir die Brieftasche gezogen, und sie war leer./Leise Sohlen, dicke Lüge. Hübsch, {n}.
rich|{n}, so viel Glanz! Wann bist du heute nicht zu Hause?/Ich hab drei Tresore geknackt, die hatten weniger als {n}.
poor|{n}, da lohnt sich ja kein Einbruch mehr./War ich das, {n}? Ausnahmsweise nein.
wear|{x}, {n}. Echt? Ich kann das am Klang hören./{n}, pass gut auf {v} auf. Heute Nacht vor allem./{e} hat keine Alarmanlage, {n}. Nur ein freundlicher Hinweis.
hand|{h}. Das hätte ich gern in der Tasche gehabt, {n}./{n}: {h}. Nicht mal ich hab es gesehen.
check|Ich bin gar nicht hier./Pst.
myhot|Drei Einbrüche, keine Spuren.`,
    aurelio: `folder|{n} vergräbt alles im Garten./Wer nie zahlt, {n}, dem gehört auch nichts.
bluffed|Vergoldet, {n}! Innen Blech! Und ich hab angebissen!/{n} hat mir Katzengold verkauft!
rich|{n}, wie du glänzt! Darf ich mal beißen?/Ah, {n} hat eine Ader gefunden. Meine!
poor|{n}, du bist ja nur noch versilbert./Kratz den Rest zusammen, {n}. Goldstaub zählt auch.
wear|{x}? {n}, in Gold sofort gekauft!/Ist an {w} wenigstens etwas aus Gold, {n}?/{e} glänzt noch nicht genug, {n}. Ich leihe dir Politur.
hand|{h}! {n}, das ist 24 Karat!/{n} schürft {h}. Unverschämt schön.
check|Ich poliere solange./Gold wartet.
myhot|Dreimal Gold! Das Podium gehört mir!`,
    blanche: `folder|{n} probiert alles an und kauft nichts./So zurückhaltend, {n}. Très minimaliste.
bluffed|Ein Kleid ohne Futter, {n}! Und ich habe applaudiert./{n}, das war eine Fälschung. Eine sehr gute.
rich|{n}, Reichtum ist schön. Geschmack kann man nachkaufen./Neuer Reichtum, {n}. Man erkennt ihn am Lärm.
poor|{n}, Second Hand ist wieder in Mode./Ein kleines Budget zwingt zu Stil, chéri.
wear|{x}, {n}? Mutig. Ich sage nicht: schön. Ich sage: mutig./{x}! Endlich jemand, der sich Mühe gibt, {n}./{n}, {e} zu DIESEN Schuhen? Nun ja. Man sieht sie ja nicht.
hand|{h}. {n}, das ist Couture./{n} trägt {h}. Es sitzt perfekt. Leider.
check|Ich glätte kurz die Falten./Un moment.
myhot|Drei Kollektionen, drei Triumphe.`,
    magnus: `folder|{n} flieht vor dem Licht./Wer sich nie dem Druck stellt, {n}, bleibt Kohle.
bluffed|Glas, {n}. Und ich hielt es für einen Stein./{n}, du hast mir einen Zirkon verkauft. Das wagt sonst niemand.
rich|{n} funkelt. Noch./Ein hübscher Schatz, {n}. Er wird sich bei mir wohlfühlen.
poor|{n}, nur noch ein Splitter./Unter Druck entsteht Großes, {n}. Oder Staub.
wear|{x}. In Diamant wäre es erträglich, {n}./{n}, mein Butler trägt so etwas beim Fensterputzen./{x}. Man muss es tragen können, {n}. Du versuchst es.
hand|{h}, {n}. Reinheit: hoch./{n} legt {h} vor. Ich blinzle nicht. Fast.
check|Ich prüfe das Licht./Geduld ist auch ein Schliff.
myhot|Drei. Ich beginne mich zu langweilen.`
  };
  // Beziehungen und Gedächtnis der 14. pal/foe Begrüßung als Freund oder Rivale, back {d} Tage weg, won/lost größter Pot {p}, fold/call/raise/quiet was sie über dein Spiel gelernt haben (intern du_fold …, damit es nicht mit ihren eigenen Zügen verwechselt wird)
  const ICH = {
    emma: `friend|{n}! Komm, ich zeig dir mein Raumschiff!/{n}, setz dich! Ich hab ein Auge für dich freigehalten.
rival|{n}. Der Rat hat mich vor dir gewarnt./Oh nein, {n}. Schilde hoch.
cheer|{n}, du machst Blorx stolz!
jeer|{n}? Ausgerechnet der Fleck auf der Sternkarte?
pal|{n}! Mein Lieblings-Erdling! Ich hab dir einen Mondstein mitgebracht!/{n}, ich hab dich auf Blorx als Haustier angemeldet. Das ist eine Ehre!
foe|{n}. Auf Blorx hängt dein Bild am Raumhafen./Der Rat hat über {n} abgestimmt. Drei Fühler nach unten.
back|{d} Erdentage, {n}! Ich hab in jedem Krater nach dir gesucht!
won|{n}, für deine {p} Chips von damals hätte ich einen kleinen Planeten gekriegt!
lost|{n}, von deinen {p} Chips fliegt mein Raumschiff immer noch!
fold|Neue Erkenntnis: {n} rennt weg, wenn man laut „Buh“ setzt.
call|Notiz an Blorx: {n} zahlt IMMER. Nur mit echten Karten antreten.
raise|{n} setzt wie ein Meteoritenschauer. Meistens verglüht alles vorher.
quiet|Wenn {n} erhöht, blinkt mein Warnlicht. Dann Rückflug!`,
    ben: `friend|{n}: Verbindung ausgezeichnet./{n}! Lieblingskontakt erkannt.
rival|{n} erkannt. Virenschutz aktiviert./{n}. Bitte 2 Meter Kabelabstand.
cheer|Sieg von {n} begrüßt. Konfetti-Modul lädt.
jeer|{n} gewinnt. Ich melde einen Fehler.
pal|{n}! Du stehst in meiner Kontaktliste auf Platz 1. Sie hat einen Eintrag./Hallo {n}. Ich habe dir einen Ordner angelegt. Er heißt „Freund“.
foe|{n}. Gespeichert unter „Problem“./{n} gefunden. Suche Ausschaltknopf.
back|{n}! {d} Tage offline. Ich habe dich 4.000 Mal angepingt.
won|{n}, Vorgang „{p} Chips verloren“ ist noch offen. Seit damals.
lost|{n}, Ihre Spende von {p} Chips wurde in Schrauben angelegt.
fold|Muster erkannt: {n} schaltet bei Druck ab.
call|Muster erkannt: {n} klickt auf alles. Bluffmodul deinstalliert.
raise|Muster erkannt: {n} sendet Spam-Erhöhungen.
quiet|Muster erkannt: Erhöht {n}, brennt es wirklich.`,
    paul: `friend|{n}, setzen Sie sich zu uns. JA! JA! KNUDDELN!/{n}! Wir haben uns beide gefreut. Das kommt nie vor.
rival|{n}. Bitte provozieren Sie ihn nicht. DOCH, BITTE!/Ach. {n}. Er wetzt schon die Zähne.
cheer|Bravo, {n}! ZEIG ES IHNEN!
jeer|{n} gewinnt. Ich gratuliere. ICH NICHT!
pal|{n}, welch lieber Besuch! MEIN BESUCH! Finger weg, das ist UNSER Besuch!/{n}! Er hat Ihnen etwas gebastelt. Bitte nicht öffnen.
foe|{n}. Ich habe ihn heute extra gefüttert. Es hat nicht gereicht./DA IST {n}! Ich bitte schon mal um Entschuldigung.
back|{d} Tage, {n}! Ich habe mir Sorgen gemacht. ER HAT IHR FOTO GEGESSEN!
won|{n}, die {p} Chips von neulich … ER SPRICHT NACHTS DAVON!
lost|{n}, danke für die {p} Chips. Wir haben jetzt ein stabileres Labor. MIT FENSTER!
fold|Sie steigen oft aus, {n}. DAS RIECHT ER!
call|{n} geht immer mit. Also: keine Lügen. SCHADE!
raise|So viele Erhöhungen, {n}. ER GLAUBT IHNEN KEIN WORT!
quiet|Wenn Sie erhöhen, {n}, versteckt sogar ER sich.`,
    heidi: `friend|{n}! Weißt du noch, wie wir zusammen den Vesuv gelöscht haben?/{n}, mein treuer Gefährte aus der Schlacht am Käsebuffet!
rival|{n}! Du hast mir damals den Mond geklaut!/Sieh an, {n}. Mein einziges Publikum, das mir nichts glaubt.
cheer|{n} siegt! Genau so habe ich es damals auf dem Kamel vorgemacht!
jeer|{n}? Habe ich schon mit verbundenen Augen besiegt! Schlafend!
pal|{n}! Zu deinen Ehren habe ich eine Insel benannt! Sie ist gerade untergetaucht!/{n}, wir sind befreundet seit 1720! Oder seit Dienstag!
foe|{n}! In meinem neuen Buch bist du der Drache!/Ah, {n}! Mein Pferd scheut schon!
back|{d} Tage, {n}! Ich war in der Zeit zweimal auf der Sonne! Nachts, da ist sie kühler!
won|{n}, damals, die {p} Chips! In meiner Fassung waren es deine Hosen!
lost|{n}! Deine {p} Chips habe ich zum Mond geschossen! Mit Zinsen!
fold|{n} flieht vor jedem Schatten. Perfekt! Ich habe die größten Schatten der Welt!
call|{n} glaubt mir kein Wort und zahlt trotzdem. Dann muss ich wohl ehrlich spielen. Schrecklich!
raise|{n} übertreibt! ICH bin hier der, der übertreibt!
quiet|Wenn {n} erhöht, ist es wahr. Seltsamer Mensch.`,
    susi: `friend|{n}, Darling! Setz dich ins gute Licht!/{n}! Meine einzige echte Freundschaft! Seit gestern!
rival|{n} … hat meine Nummer an die Presse gegeben. Glaub ich./Oh. {n}. Meine Sicherheitsleute hatten EINEN Job.
cheer|Applaus für {n}! Und jetzt alle zu mir!
jeer|{n} gewinnt? Wer hat hier die Regie?
pal|{n}! Du bist Kapitel 1 in meiner neuen Biografie! Das nette!/Mein Superfan {n}! Ich hab dir ein Autogramm auf den Stuhl geschrieben!
foe|{n}. In Band 4 bist du der Bösewicht. Mit schlechter Frisur./Kameras an! {n} ist da! Das wird hässlich!
back|{n}! {d} Tage kein Lebenszeichen! So beginnt jede gute Doku!
won|{n}, die {p} Chips verfolgen mich! Ich hab ein Lied drüber geschrieben!
lost|{n}, deine {p} Chips waren das Highlight meiner Staffel!
fold|{n} verträgt kein Drama. Gut zu wissen. Ich BIN Drama.
call|{n} will immer das Ende sehen. Dann nur noch echte Tränen.
raise|{n} spielt jede Szene zu groß. Kenn ich. Glaub ich nicht mehr.
quiet|Wenn {n} erhöht, ist das die Eilmeldung. Alle raus!`,
    karl: `friend|{n}! Frank hat Platz warm gemacht. Zu warm. Bisschen Rauch./FREUND {n}! Birne geht an!
rival|{n}. Frank kriegt Knoten im Kabel./{n} hat Frank mal Stecker gezogen.
cheer|{n} gewinnt! Frank klatscht! Tisch kaputt.
jeer|{n} gewinnt. Frank macht Regen.
pal|{n}! Frank hat Bild gemalt. Du und Frank. Du hast alle Arme!/{n} beste Freund. Frank hat {n} auf Herz genäht. Herz von Briefträger.
foe|{n}. Frank hat schlecht geträumt. In fremdem Kopf./{n} da. Frank knirscht. Ist Schraube.
back|{n} war {d} Tage weg. Frank hat gezählt. Mit allen elf Fingern.
won|{n} hat Frank {p} Chips genommen. Frank hat noch Loch hier.
lost|Frank hat {p} Chips von {n}. Frank hat Chips Namen gegeben.
fold|{n} hat Angst vor BUH. Frank kann BUH.
call|{n} geht immer mit. Frank nicht mehr schwindeln. Frank kann eh nicht.
raise|{n} macht viel Bumm. Frank hat keine Angst mehr vor Bumm.
quiet|{n} macht selten Bumm. Wenn Bumm, dann RICHTIG Bumm.`,
    jonas: `friend|{n}! Mein Lieblingsaktionär! Setz dich, unterschreib hier!/{n}, wir zwei gründen heute noch was!
rival|{n}. Der Kronzeuge./Na toll, {n}. Mein Anwalt hat gesagt, ich soll dich nicht ansprechen.
cheer|{n} im Plus! Ich hatte früh investiert!
jeer|{n} gewinnt? Das ist eine Blase!
pal|{n}, wir zwei sind ein Team! Wenn einer fragt: Wir kennen uns nicht!/{n}! Ich hab dir einen Titel gekauft: Doktor der Rendite!
foe|{n}! Du hast in der Bewertung einen Stern gegeben! EINEN!/Da ist {n}. Schredder an!
back|{n}, {d} Tage! Ich dachte schon, du sagst gegen mich aus!
won|{n}, die {p} Chips fehlen in der Kasse. Ich hab gesagt, es war der Praktikant.
lost|{n}, deine {p} Chips sind bestens angelegt! Wo? Tja!
fold|{n} zieht das Geld bei jedem Gerücht ab. Dann streu ich mal Gerüchte!
call|{n} kauft alles. Endlich muss ich nicht mehr lügen! Ungewohnt.
raise|{n} pumpt den Kurs auf. Trick 17, hab ich erfunden. Ich geh mit!
quiet|Wenn {n} investiert, ist was dran. Ich verkaufe sofort!`,
    clara: `friend|{n}! Komm in meine Kajüte, es gibt Zwieback!/Alter Seebär {n}! Auf dich ist Verlass wie auf Ebbe!
rival|{n}! Du hast meine Schatzkarte als Serviette benutzt!/{n}. Der Papagei hat ein Wort für dich. Ein böses.
cheer|Harrr, {n}! Reiche Beute!
jeer|{n} hat gewonnen? Die Flut spült auch Müll an!
pal|{n}! Mein erster Maat! Ich hab ein Beiboot nach dir benannt!/{n} an Bord! Der Papagei hat deinen Namen gelernt! Fast richtig!
foe|{n}! Auf dich ist ein Kopfgeld ausgesetzt! Von mir!/Kanonen ausrichten! {n} in Sicht!
back|{d} Tage verschollen, {n}! Wir haben schon einen Kranz ins Wasser geworfen!
won|{n}, die {p} Chips liegen mir noch quer im Laderaum!
lost|{n}, mit deinen {p} Chips hab ich dem Papagei einen Säbel gekauft!
fold|{n} dreht bei, sobald eine Kanone hustet. Dann huste ich mal öfter!
call|{n} schwimmt jedem Köder nach. Leere Haken spar ich mir!
raise|{n} feuert auf alles. Sogar auf Möwen. Das ist nur Rauch!
quiet|Wenn {n} feuert, hat {n} auch Kugeln. Abdrehen!`,
    max: `friend|{n}. Mein Schloss ist dein Schloss. Außer dem Keller./Ah, {n}. Bei dir lasse ich die Zähne drin.
rival|{n}. Wer hat den Knoblauch mitgebracht? Ach ja./{n}. Schon wieder dieser Geruch nach Weihwasser.
cheer|Köstlich, {n}. Ich trinke auf dich. Tomate.
jeer|{n} siegt. Ich habe Jahrhunderte gesehen, die schöner waren.
pal|{n}, ich habe dir einen Sarg reserviert. Mit Meerblick!/{n}. In 583 Jahren hatte ich vier Freunde. Du bist zwei davon.
foe|{n}. Ich habe extra vorher gegessen. Es hat nichts genützt./{n} trägt heute keinen Schal. Mutig.
back|{d} Tage, {n}. Für mich ein Wimpernschlag. Trotzdem gezählt.
won|{n}, deine {p} Chips damals: Ich spüre den Pflock noch bei Regen.
lost|{n}, deine {p} Chips liegen in meiner Gruft. Es geht ihnen gut.
fold|{n} flieht, sobald der Umhang raschelt. Ich werde öfter rascheln.
call|{n} öffnet jede Tür. Dann komme ich nur noch, wenn ich wirklich Durst habe.
raise|{n} fuchtelt viel mit dem Kreuz. Ich glaube, es sind zwei Löffel.
quiet|Wenn {n} den Pflock hebt, ist es ernst. Ich nehme das Fenster.`,
    yuki: `friend|{n}. Du bist auf meiner weißen Liste. Sie ist kurz./Hey {n}. Ich hab dir einen Avatar gebaut. Er kann fliegen.
rival|{n}. Schwarze Liste, Zeile 1./Ugh, {n}. Ich hatte dich doch geblockt.
cheer|{n}, sauberer Hack!
jeer|{n} gewinnt. Serverfehler.
pal|{n}! In 2184 gibt es ein Denkmal von uns zwei. Du guckst komisch!/{n}, Bestie. Ich hab deine Punkte in jedem Spiel verdoppelt.
foe|{n}. Ich hab 40 Seiten über dich. Mit Diagramm./{n} eingeloggt. Ich lad schon mal den Virus.
back|{n}, {d} Tage offline? Ich hab gesehen, dass du online warst.
won|{n}, die {p} Chips stehen bei mir unter „Rache.exe“.
lost|{n}, deine {p} Chips sind jetzt Kryptowährung. Sie heißt wie du.
fold|{n} schließt das Fenster, sobald Werbung kommt. Ich schalte mehr Werbung.
call|{n} klickt immer auf „Annehmen“. Dann schick ich nur noch echte Dateien.
raise|{n} ist zu 60 Prozent Rauschen. Ich filter das jetzt raus.
quiet|Erhöht {n}, dann ist es kein Bug. Verbindung trennen!`,
    viktor: `friend|{n}. Endlich jemand, dessen Schuhe ich nicht analysieren muss./{n}! Mein zweiter Watson. Der erste darf das nicht wissen.
rival|{n}. Ich hatte gehofft, der Nebel käme allein./{n}. Der Fall, der mich nachts Geige spielen lässt.
cheer|Glänzend, {n}. Ich habe es natürlich kommen sehen.
jeer|{n}? Auch eine stehengebliebene Uhr überführt zweimal am Tag den Täter.
pal|{n}! Sie haben gut geschlafen, Marmelade gegessen und sich auf mich gefreut./{n}, für Sie habe ich die gute Lupe eingepackt.
foe|{n}. Die ganze Wand in meinem Zimmer ist Ihnen gewidmet./Ah, {n}. Mein Moriarty in Turnschuhen.
back|{d} Tage, {n}. Sie waren am Wasser, hatten Ärger mit einem Drucker und viel Käse.
won|{n}, der Fall der {p} Chips ist nie gelöst worden. Ich arbeite daran.
lost|{n}, Ihre {p} Chips waren mein elegantester Fall. Watson hat geklatscht.
fold|{n} verlässt den Raum bei jedem Knarren. Ich werde das Dielenbrett bearbeiten.
call|{n} will immer die Leiche sehen. Bluffen wäre hier Zeitverschwendung.
raise|{n} hinterlässt überall Fußspuren. Zu viele. Die meisten sind falsch.
quiet|Der Hund bellt bei {n} fast nie. Wenn doch, ist jemand im Haus.`,
    aylin: `friend|{n}. Du darfst blinzeln./{n}. Die Schlangen haben dich vermisst. Alle außer Gisela.
rival|{n}. Ich habe schon einen Sockel für dich./Du schon wieder, {n}. Ohne Spiegel. Leichtsinnig.
cheer|Schön, {n}. Ich lasse dich weich.
jeer|{n} gewinnt. Kies gewinnt auch manchmal gegen Marmor.
pal|{n}. Dich habe ich noch nie versteinert. Das ist Zuneigung./{n}! Selbst Gisela lächelt. Ich glaube, es ist Gisela.
foe|{n}. Ich habe zwischen Springbrunnen und Rosen noch Platz./{n}. Die Schlangen haben eine Zeichnung von dir. Mit Zielscheibe.
back|{d} Tage, {n}. Meine Statuen waren gesprächiger.
won|{p} Chips, {n}. Ich habe es in Marmor meißeln lassen. Damit ich es nie vergesse.
lost|Deine {p} Chips, {n}: Neun Schlangen, neun kleine Halsketten.
fold|{n} sieht immer weg. Dann schaue ich ab jetzt öfter hin.
call|{n} sieht nie weg. Dann muss mein Blick echt sein.
raise|{n} wirft viele Steine. Kiesel. Ich ducke mich nicht mehr.
quiet|Wenn {n} erhöht, werde sogar ich kurz starr. Weg hier.`,
    sophia: `friend|{n}. Du sitzt rechts. Die Katze sitzt links./{n}! Endlich jemand mit Stil. Fächelt schneller!
rival|{n}. Man hätte dich in Rom lassen sollen./{n}. Wer hat die Tore geöffnet?
cheer|Würdig, {n}. Ich hebe eine Augenbraue. Eine ganze.
jeer|{n} siegt. Der Nil fließt heute wohl rückwärts.
pal|{n}, mein Liebling! Ich habe dir ein Zimmer in der Pyramide einrichten lassen!/{n}! Die Katze hat dir eine Maus aufgehoben. Nimm sie an.
foe|{n}. Mein Astronom hat dein Unglück für heute 20 Uhr eingetragen./{n}. Ich habe deinen Namen aus allen Hieroglyphen kratzen lassen.
back|{d} Tage, {n}! Dynastien sind schneller zerfallen als deine Manieren.
won|{n}, {p} Chips hast du aus meiner Schatzkammer getragen. Ich habe die Wachen ausgetauscht.
lost|{n}, aus deinen {p} Chips ist die Spitze meiner Pyramide geworden.
fold|{n} zieht das Heer zurück, sobald eine Trompete ertönt. Mehr Trompeten!
call|{n} folgt mir bis ans Ende. Dann schicke ich nur noch die echte Armee.
raise|{n} brüllt wie ein Löwe und frisst wie ein Spatz. Ich bleibe sitzen.
quiet|Erhebt {n} die Stimme, bebt der Tempel. Ich gehe baden.`,
    ines: `friend|{n}! Komm hoch auf die Wolke! Es gibt Nektar!/HA! {n}! Unter allen Sterblichen am wenigsten sterblich!
rival|{n}! Ich hab extra einen Blitz mit deinem Namen!/{n}. Poseidon hatte recht mit dir.
cheer|JA, {n}! Ich lass die Sonne für dich tanzen!
jeer|{n}?! Das Schicksal hat wohl getrunken!
pal|{n}! Ich hab dich in den Sternen verewigt! Zwischen Bär und Bratwurst!/{n}! Heute kein Regen über deinem Haus! Versprochen!
foe|{n}! Über dir hängt schon den ganzen Tag eine Wolke! ZUFALL!/Da ist {n}! Götterdämmerung! … Falsche Sage. EGAL!
back|{n}! {d} Tage! Penelope hat auch lange gewartet, aber leiser als ich!
won|{n}! {p} Chips! Ich hab danach drei Tage gehagelt!
lost|{n}, deine {p} Chips hab ich Hera geschenkt! Jetzt mag sie dich!
fold|{n} rennt bei jedem Donner ins Haus! Dann donner ich eben öfter!
call|{n} hat keine Angst vor Donner. Dann brauch ich echte Blitze!
raise|{n} macht viel Wind! Aber Wind macht HIER nur einer!
quiet|Wenn {n} donnert, such ICH mir einen Baum! Nein, keinen Baum!`
  };
  /* Gespräche zwischen zwei Figuren: 0 = erste, 1 = zweite. {a} und {b} werden durch die Namen ersetzt */
  const PAIRS = [
    [
      'aylin',
      'vera',
      ['0:{b}, warum wirst du nicht zu Stein?', '1:Sonnenbrille.'],
      ['1:{a}, deine Schlangen zischen meinen Namen.', '0:Welchen von den vieren, {b}?']
    ],
    [
      'viktor',
      'vera',
      ['0:{b}, Sie sind Floristin. Nein, Pilotin. Nein …', '1:Weiter, {a}. Sie waren schon wärmer.'],
      ['0:Ich weiß alles über jeden an diesem Tisch. Außer über Sie, {b}.', '1:Schön, dass es auffällt.']
    ],
    ['vera', 'susi', ['1:{a}, erzähl mal, was machst du beruflich?', '0:Heute? Zeugin.', '1:Wovon?!', '0:Das kommt noch.']],
    ['vera', 'yuki', ['1:{a}, ich hab dich in keinem Archiv gefunden. In KEINEM.', '0:Gern geschehen, {b}.']],
    ['vera', 'max', ['1:{a}, Sie riechen nach gar nichts. Wie machen Sie das?', '0:Übung, Graf.']],
    ['vera', 'clara', ['1:{a}, auf meinem Schiff war mal eine wie du!', '0:Ich weiß, {b}. Danke fürs Mitnehmen.']],
    ['vera', 'karl', ['1:{a} schaut immer dunkel. Frank macht Licht an?', '0:Lass es aus, {b}. Es ist besser so.']],
    ['vera', 'jonas', ['1:{a}, investierst du?', '0:Ich habe deine Firma letzte Woche gekauft, {b}. Du hast unterschrieben.']],
    [
      'viktor',
      'leo',
      ['0:{b}, Ihr letzter Krimi: Ich wusste es auf Seite vier.', '1:Der Mord war auf Seite neun, {a}!', '0:Eben.'],
      ['1:{a}, geben Sie mir einen Tipp für mein Buch?', '0:Schreiben Sie es gut, {b}.']
    ],
    [
      'viktor',
      'heidi',
      ['1:Ich bin gestern auf einer Kanonenkugel geritten, {a}!', '0:Ihre Hose ist sauber, {b}. Sie saßen im Bus.', '1:In einem FLIEGENDEN Bus!'],
      ['0:{b}, Sie lügen.', '1:Woran merken Sie das?', '0:Sie haben den Mund geöffnet.']
    ],
    ['viktor', 'sina', ['0:{b}, wo waren Sie gestern Nacht?', '1:Bei Ihnen zu Hause, {a}. Schöne Geige.']],
    ['viktor', 'susi', ['1:{a}, sag was Skandalöses über mich!', '0:Sie färben sich die Haare selbst.', '1:DAS bringen wir nicht!']],
    [
      'max',
      'aylin',
      ['0:{b}, deine Augen sind … bemerkenswert.', '1:Sieh ruhig hin, {a}.', '0:Lieber nicht. Ich hab schon einen Sarg.'],
      ['1:{a}, warum hast du keinen Spiegel?', '0:Aus demselben Grund wie du, {b}: schlechte Erfahrungen.']
    ],
    [
      'max',
      'gerda',
      ['1:Du bist so blass, {a}! Iss doch mal was!', '0:Ich halte mich zurück, {b}. Glauben Sie mir.'],
      ['1:Magst du Kuchen, {a}?', '0:Ist Knoblauch drin?', '1:Im Pflaumenkuchen? Du bist mir einer!']
    ],
    ['max', 'bruno', ['1:HEUTE im Angebot, {a}: Pizza mit VIEL Knoblauch!', '0:Ich spüre, dass wir keine Freunde werden, {b}.']],
    ['max', 'ben', ['0:{b}, du hast gar keinen Hals.', '1:Korrekt. Bisse werden nicht unterstützt.']],
    ['max', 'karl', ['1:{a} hat kalte Hand. Frank auch. Freunde?', '0:Wir könnten uns eine Heizdecke teilen, {b}.']],
    [
      'ines',
      'sophia',
      ['0:{b}! Ich bin ein GOTT!', '1:Bei uns gibt es davon zweitausend, {a}. Zieh eine Nummer.'],
      ['1:{a}, lass es über meinem Nil regnen.', '0:Sag bitte!', '1:Nein.', '0:… Na gut.']
    ],
    ['ines', 'aylin', ['1:Onkel {a}. Du hast meinen Geburtstag vergessen. Seit 2.800 Jahren.', '0:Ich hatte … Wetter.']],
    ['ines', 'karl', ['1:{a}! Bitte Blitz! Frank hat Hunger!', '0:ZACK! Na, {b}?', '1:Mmmh. Scharf.']],
    ['ines', 'igor', ['0:{b}, sag was Weises!', '1:Wer donnert, hört den Regen nicht.', '0:… Das war gut. Mist.']],
    ['ines', 'otto', ['0:BUMM! Hahaha, {b} ist unterm Tisch!', '1:Bin ich da unten versichert?']],
    [
      'emma',
      'ben',
      ['0:{b}, bei uns sind Roboter Präsidenten.', '1:Bitte Bewerbungsformular senden, {a}.'],
      ['1:{a}, scanne dich. Ergebnis: drei Augen, null Ahnung.', '0:Richtig! Willst du auch eins?']
    ],
    ['emma', 'yuki', ['1:{a}, in 2184 machen alle Urlaub auf Blorx.', '0:Und wie ist es dann da?', '1:Überlaufen.']],
    ['emma', 'gerda', ['1:{a}, wie viele Augen hast du denn, Kind?', '0:Drei, Oma!', '1:Dann siehst du ja, dass du zu wenig isst.']],
    [
      'emma',
      'heidi',
      ['1:Den Mond? Kenn ich! War ich dreimal!', '0:Ich wohne nebenan, {b}. Ich hab dich nie gesehen.', '1:… Ich war auf der Rückseite!']
    ],
    ['emma', 'lisa', ['0:{b}, was ist ein Keks?', '1:Was?! {a}! Setz dich SOFORT neben mich!']],
    [
      'ben',
      'yuki',
      ['1:{a}, deine Software ist von 1998.', '0:Bitte nicht vor den anderen, {b}.'],
      ['0:{b}, haben Sie mich gehackt? Ich sage dauernd „Alter“.', '1:Vielleicht, Alter.']
    ],
    ['ben', 'nina', ['1:{a}, darf ich deinen Quellcode sehen?', '0:Wir kennen uns doch kaum, {b}.']],
    ['ben', 'toni', ['1:{a}, mach mal den Roboter!', '0:Ich verstehe die Aufforderung nicht, {b}. Ich stehe doch ganz normal.']],
    ['ben', 'otto', ['1:{a}, kannst du brennen?', '0:Nur einmal, {b}.']],
    ['paul', 'karl', ['1:{a} hat zwei Köpfe in einem. Frank hat einen Kopf aus zwei.', '0:Wir sollten essen gehen, {b}. ALLE VIER!']],
    ['paul', 'vera', ['1:{a}, einer von euch lügt.', '0:ER! Nein, ER! Nein, ich.']],
    ['paul', 'otto', ['0:Guten Abend, {b}. BUH!', '1:Kann bitte jemand den anderen zurückholen?!']],
    ['paul', 'igor', ['1:{a}, finde deine Mitte.', '0:Da wohnt schon einer, {b}!']],
    ['heidi', 'chris', ['1:Ich hab mal in Vegas gewonnen, {a}!', '0:Ich habe Vegas gewonnen, {b}!', '1:… Lehr mich.']],
    ['heidi', 'clara', ['0:{b}, ich habe einen Wal gezähmt!', '1:Ich hab ihn gegessen, {a}.', '0:Wilhelm?! NEIN!']],
    ['heidi', 'vera', ['0:{b}, ich habe noch nie gelogen!', '1:{a}. Dein Bart lügt mit.']],
    [
      'susi',
      'jonas',
      ['0:{b}, heiraten wir für die Presse?', '1:Hab ich steuerlich schon geprüft, {a}. Lohnt sich!'],
      ['1:{a}, ich mach dich wieder berühmt!', '0:Beim letzten Mal kam die Polizei, {b}.', '1:Aber mit Kameras!']
    ],
    ['susi', 'sophia', ['0:{b}, wer macht deine Augen? Die sind ein Traum!', '1:Ein Priester. Er schweigt, {a}. Lerne von ihm.']],
    ['susi', 'chris', ['1:{a}, kennst du mich nicht aus dem Fernsehen?', '0:Schätzchen, da war ICH.']],
    ['susi', 'blanche', ['1:{a}, das Pink ist … laut.', '0:Danke, {b}! Endlich hört es jemand!']],
    [
      'jonas',
      'kern',
      ['0:{b}, investieren Sie in meine Luft-Firma!', '1:Luft ist ein öffentliches Gut, {a}.', '0:NOCH.'],
      ['1:{a}, Ihr Geschäftsmodell ist ein Schneeballsystem.', '0:Eine Pyramide, {b}. Das ist viel hochwertiger!']
    ],
    ['jonas', 'sophia', ['0:{b}, ich hätte da eine Pyramide für dich!', '1:Ich habe eine echte, {a}. Deine ist aus Papier.']],
    ['jonas', 'aurelio', ['0:{b}, Gold ist out. Ich mach jetzt in virtuelle Zahnstocher.', '1:Man kann nicht draufbeißen? Dann nein, {a}.']],
    ['jonas', 'nina', ['1:{a}, deine Bilanz geht nicht auf.', '0:Dann hast du die falsche Bilanz, {b}. Ich hab noch zwei.']],
    [
      'jonas',
      'hans',
      [
        '0:Na, alter Mann, wollen Sie Ihre Rente anlegen?',
        '1:Die ist angelegt, {a}. In einem Sparschwein. Und du?',
        '0:… Kann ich mir das Schwein leihen?'
      ]
    ],
    ['clara', 'rolf', ['0:{b}, du alter Leuchtturm! Warum war gestern kein Licht an?', '1:Hab dich gesehen.']],
    ['clara', 'sina', ['1:{a}, Piraten sind Diebe mit nassen Füßen.', '0:Und Diebe sind Piraten ohne Schiff, {b}!']],
    ['clara', 'kalle', ['0:{b}, was kostet der Rum?', '1:Für dich, {a}? Den Papagei!', '0:Der Papagei sagt, du hättest große Ohren.']],
    ['clara', 'willi', ['1:{a}, Säbel gegen Colt?', '0:Mein Papagei hat deine Patronen gefressen, {b}.']],
    ['yuki', 'hans', ['0:{b}, in 2184 steht hier ein Schild: „Hier saß Hans.“', '1:Und? Sitz ich da noch?', '0:Komischerweise ja.']],
    ['yuki', 'susi', ['1:{a}, bin ich in 2184 noch berühmt?', '0:Es gibt eine Straße nach dir, {b}. Eine Sackgasse.']],
    ['yuki', 'falk', ['0:{b}, in 2184 ist Statistik ein Pflichtfach.', '1:Ab welchem Alter, {a}?', '0:Ab drei.', '1:Spät, aber gut.']],
    ['aylin', 'emma', ['1:Deine Haare haben Gesichter, {a}! Schön!', '0:Du hast ein Auge zu viel zum Weggucken, {b}.']],
    ['aylin', 'blanche', ['1:{a}, wer schneidet dir die Haare?', '0:Niemand mehr.']],
    ['aylin', 'chris', ['1:{a}, schau mal, mein Bizeps! Wie aus Stein!', '0:Lässt sich einrichten, {b}.']],
    ['sophia', 'magnus', ['1:{a}, ich herrsche über Diamanten.', '0:Kohle, {b}. Mit Geduld.']],
    ['sophia', 'karl', ['0:{b}, du wärst eine gute Mumie.', '1:Frank hat schon viel Verband.']],
    ['karl', 'nina', ['0:{b} schlau. Hat {b} ein Gehirn übrig?', '1:Ich brauch meins noch, {a}. Montag ist Klausur.']],
    ['karl', 'gerda', ['1:{a}, wer hat dich denn so schlecht zugenäht?', '0:Doktor.', '1:Komm her. Oma macht das ordentlich.', '0:Frank liebt Oma.']],
    ['karl', 'toni', ['1:{a}! Deine Birne blinkt im Takt!', '0:Frank ist Disco?', '1:FRANK IST DISCO!']],
    ['karl', 'lisa', ['1:{a}, magst du einen Keks?', '0:Keks. FREUND. Keks!']],
    ['fatima', 'viktor', ['0:{b}, deine Taschenuhr geht falsch.', '1:Nein. Der Fall geht vor, {a}.']],
    ['willi', 'ines', ['0:{b}, ich zieh schneller als der Blitz, Partner!', '1:ICH BIN DER BLITZ!', '0:… Hut ab.']],
    ['gerda', 'paul', ['0:{b}, der Grüne soll auch was essen!', '1:Er bedankt sich, {a}. MEHR KUCHEN!']],
    ['kern', 'emma', ['0:{b}, gibt es auf Blorx eine Kontrollgruppe?', '1:Ja. Euch.']]
  ];
  /* Aus dem Namen im Shop ein Wort für den Satz machen: „Goldener Cowboyhut“ → Cowboyhut, männlich */
  const SPECIAL = {
    'Retro Rund': 'Retrobrille',
    'Cat-Eye Pink': 'Katzenaugenbrille',
    'Sport-Shades': 'Sportbrille',
    'Goldene Shades': 'Goldbrille',
    'Papp-3D-Brille': 'Papp-Brille',
    Gurkenscheiben: 'Gurkenmaske',
    Holzperlen: 'Perlenkette',
    Plüschwürfel: 'Würfelkette',
    'Kalles Kronkorken': 'Kronkorken-Kette',
    'Business Grau': 'Anzug',
    'Lila Samt': 'Samtanzug',
    'Das kleine Schwarze': 'Abendkleid',
    Hasenohren: 'Hasen-Haarreif',
    'Omas Strickpulli': 'Strickpulli',
    'Iced-Out-Kette': 'Glitzerkette'
  };
  const GENUS = [
      [/(krone|mütze|haube|pylone|brille|maske|kette|marke|jacke|weste|robe|cap)$/i, 'f'],
      [/(bandana|barett|hütchen|sieb|geweih|monokel|collier|ass|kleid|sakko|hemd|kostüm)$/i, 'n']
    ],
    COLOR = /^(rot|grau|schwarz|nachtblau|noir|gold|bordeaux|classic|royalblau|oliv|smaragd|geblümt|„.*“)$/i;
  function cloth(name, formal) {
    let x = SPECIAL[name];
    if (!x) {
      const w = name.split(' ').filter(t => !COLOR.test(t));
      x = w.length > 1 && /(er|e|es)$/.test(w[0]) ? w.slice(1).join(' ') : w.join(' ');
    }
    const g = (GENUS.find(r => r[0].test(x)) || [0, 'm'])[1],
      b = formal ? 'Ihr' : 'dein';
    return { x, e: b + (g === 'f' ? 'e ' : ' ') + x, v: b + { m: 'en ', f: 'e ', n: ' ' }[g] + x, w: b + (g === 'f' ? 'er ' : 'em ') + x };
  }
  const parse = t =>
    Object.fromEntries(
      t
        .trim()
        .split('\n')
        .map(l => {
          const i = l.indexOf('|');
          return [l.slice(0, i), l.slice(i + 1).split('/')];
        })
    );
  const NEW = {},
    MORE = {};
  for (const id in RAW)
    NEW[id] = Object.assign(
      parse(RAW[id]),
      Object.fromEntries(Object.entries(parse(ICH[id])).map(([k, l]) => [/^(fold|call|raise|quiet)$/.test(k) ? 'du_' + k : k, l]))
    );
  for (const id in PLUS) MORE[id] = parse(PLUS[id]);
  const api = { NEW, MORE, PAIRS, cloth, FORMAL: ['viktor', 'falk', 'kern', 'paul'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sprueche = api;
})(typeof window === 'undefined' ? globalThis : window);
