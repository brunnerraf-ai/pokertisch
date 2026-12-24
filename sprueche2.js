/* Die zweite Hälfte der Sprüche (24.12.2026): 95 neue je Figur, dazu Gespräche. Gleiche Schreibweise wie in sprueche.js, jede Figur beginnt mit @kennung.
   Neue Anlässe:  ace Ass im Flop, paired Paar im Flop, flush3 Flop in einer Farbe, pot sehr großer Pot, split geteilter Pot,
                  place neuer Ort ({o} = Name), at_<ort> eigener Spruch für genau diesen Ort (Kennung wie in rooms.js), long viele Hände am Tisch ({d}),
                  rebuy du kaufst nach, bust {n} hat alles verloren, byewin/byelose du verlässt den Tisch mit Gewinn oder Verlust
   Bei den eigenen Zügen (raise shove call fold check win lose) und bei think, glad, sad, idle, cold, myhot, badbeat, ace, paired, flush3, pot, split steht nie ein Name. */
(function (root) {
  'use strict';
  const X = typeof module !== 'undefined' && module.exports ? require('./sprueche.js') : root.Sprueche,
    T = `
@dg
greet|Kommt dir mein Gesicht bekannt vor?/Ich bin {z}. Fast. Nur ohne Hunger zwischendurch./{z} schläft vielleicht. Ich nicht./Guten Abend. Ich vertrete heute {z}./Na, {n}? Ich hab {z} lange genug zugesehen.
idle|Ich habe jede Hand von {z} studiert. Jede. Auch die peinlichen./Mein Spiegelbild und ich haben uns heute gestritten. Wer gewonnen hat, ist unklar./{z} macht manchmal Pausen. Komisches Konzept./Wenn zwei dasselbe tun, ist einer davon ich./Ich lerne nach jeder Hand dazu. Unheimlich, oder?/Bin ich das Original? Frag lieber nicht./Ich hab dieselben Macken wie {z}. Nur mehr Zeit dafür./Links ist bei mir rechts. Sonst ist alles gleich.
tease|{n}, das hätte {z} genauso gemacht!/Danke, {n}! Ich richte es {z} aus./{n}, verloren gegen eine Kopie. Das tut weh, oder?/Das schreibe ich {z} ins Tagebuch, {n}!
grudge|{n}, das erzähle ich {z}!/Das hätte {z} auch verloren. Glaube ich./{n}! Jetzt muss ich {z} etwas erklären./Merk dir das, {n}. Ich merke mir nämlich alles.
praise|{n}, davon mache ich mir auch eine Kopie!/Stark, {n}. Das bringe ich {z} bei./{n}, dich hätte ich gern als Vorlage.
allin|{n} setzt alles! Was würde {z} jetzt tun?/Alles, {n}? Moment, ich blättere kurz im Handbuch.
glad|Oh ja. {z} würde jetzt ganz unauffällig gucken. So wie ich./Diese Karten kenne ich. Die liebt {z}!
sad|{z} würde jetzt seufzen. Also seufze ich./Nicht mein Flop. Und auch nicht der von {z}.
slow|Ich denke genauso lange wie {z}. Du offenbar auch./Soll ich in der Zeit noch eine Kopie von mir machen?
caller|Du gehst oft mit. Das steht jetzt in meinen Notizen./Vorsicht, sonst lerne ich das noch von dir!
raiser|So viel Druck! {z} und ich sind beeindruckt./Du erhöhst ja öfter als das Original!
folder|{n}, spielst du noch mit oder bist du auch nur eine Kopie?/Du steigst oft aus, {n}. Ist das ansteckend?
bluffed|Ich hatte so ein Gefühl, {n}. Kopien haben Gefühle, wusstest du das?/{n}, zeig doch mal! Nur für die Forschung.
rich|{n}, so ein Stapel fehlt noch in meiner Sammlung./Den Turm von {n} kopiere ich als Nächstes.
poor|{n}, Chips kopieren kann ich leider nicht./Halt durch, {n}. {z} kennt das auch.
wear|{x}? Steht dir, {n}. Muss ich {z} zeigen!/{n}, {e}, kann man das kopieren?
retort|Das sag ich {z}!/Kopie, Kopie, Kopie. Langsam trifft es mich./Du redest mit mir, aber du meinst {z}, oder?
greetback|Hallo {n}! Ja, ich bin es. So ungefähr./Tag, {n}. {z} lässt grüßen.
hot|{n} hat einen Lauf. Das muss ich mitschreiben!/Drei in Folge, {n}? Ich brauche mehr Speicher.
lucky|{n}, das war Glück. {z} hätte getobt!/So viel Dusel kann man nicht kopieren, {n}.
monster|{n}! So eine Hand hatte {z} erst einmal!/Wow, {n}. Das lerne ich auswendig.
hand|{h} bei {n}. Notiert!/Mit {h} hätte ich auch gewonnen, {n}.
raise|Hier würde {z} setzen. Also setze ich./Mehr. Das ist genau unser Stil./Original erhöht, Kopie erhöht./Ein kleiner Gruß von {z}!/So steht es im Handbuch.
shove|Alles! Und wenn es schiefgeht, war es {z}!/Keine Kopie ohne Mut. All-in!/{z} würde sich das trauen. Ich auch!
call|Da wäre {z} neugierig. Ich bin es auch./Mitgehen kann ich im Schlaf. Wenn ich schlafen könnte./Einmal sehen, bitte. Für die Statistik./Das bezahlen wir. Also {z} und ich.
fold|Hier steigt {z} aus. Ich folge brav./Weg damit. Das war nie unsere Hand./Nein. Da sind sich Original und Kopie einig./Diesmal nicht.
check|Erst mal gucken. Typisch {z}./Ich klopfe. Zweimal, wegen doppelt./Check. Doppel-Check.
win|Ein Punkt für die Kopie!/Das bekommt {z} heute Abend zu hören!/Gleiche Spielweise, doppelter Spaß!/Und das ganz ohne das Original!
lose|Ich glaube, das war ein Fehler von {z}./Autsch. Das streiche ich aus dem Handbuch./Kopierfehler. Ganz klar Kopierfehler.
think|Was würde {z} tun …/Moment. Ich schlage kurz nach.
myhot|Drei in Folge! Vielleicht bin doch ich das Original!/Ich werde besser als die Vorlage. Bitte nicht verraten!
cold|So eine Pechsträhne hatte {z} auch schon. Da müssen wir durch./Kann mich mal jemand neu starten?
badbeat|Das hat doppelt wehgetan!/So eine Hand, und dann das. {z} würde jetzt aufstehen.
morning|Morgen! {z} schläft bestimmt noch./So früh? Kopien brauchen zum Glück keinen Kaffee.
night|Nachtschicht! {z} träumt schon, ich spiele weiter./So spät noch? Ich leuchte wenigstens im Dunkeln.
xmas|Frohe Weihnachten! Ich habe {z} einen Spiegel geschenkt./Ich hab mir dieses Jahr eine eigene Persönlichkeit gewünscht.
silvester|Guten Rutsch! Nächstes Jahr werde ich noch ähnlicher!/Mein Vorsatz? Derselbe wie der von {z}.
ostern|Frohe Ostern! Ich suche die Eier dort, wo {z} suchen würde.
halloween|Ich gehe heute als {z}. Gruselig, oder?
nice|Danke! Das gebe ich weiter./Nett. Hast du auch einen Doppelgänger? Der ist bestimmt auch nett.
mean|Das hab ich gesehen. {z} erfährt das./Beschwerden bitte an das Original!
ace|Ein Ass. Das gibt es viermal. Mich nur einmal. Hoffe ich./Da liegt ein Ass. {z} hätte jetzt eine Augenbraue gehoben.
paired|Ein Paar! Endlich etwas Doppeltes außer mir!/Zwei gleiche Karten. Wie {z} und ich!
flush3|Drei in einer Farbe. Jetzt wird es ernst, sagt mein Handbuch.
pot|So ein Pot! Davon hätte ich gern eine Kopie./Der Pot ist riesig. Hoffentlich schaut {z} gerade zu.
split|Geteilter Pot. Teilen kenne ich, ich bin ja schon ein Doppel./Halbe-halbe. Fair.
place|{o}? War {z} schon mal hier? Dann finde ich mich zurecht./{o}! Hier gibt es hoffentlich Spiegel.
long|{d} Hände! Ich habe fleißig mitgelernt./{d} Hände schon. {z} hätte längst Hunger.
rebuy|Neue Chips, {n}? Die Kopie freut sich./Zweiter Versuch, {n}. Zweite Versionen sind oft besser. Siehe mich.
bust|{n} ist raus! Das trage ich ein./Schade, {n}. Komm wieder, ich bin immer da.
byewin|Du gehst mit meinen Chips, {n}? Das gibt Ärger mit {z}!/Gut gespielt, {n}. Ich übe weiter.
byelose|Tschüss, {n}! Sag {z}, ich habe alles im Griff!/Bis bald, {n}. Ich laufe nicht weg.
@lisa
greet|Huhu! Ist hier noch frei? Ich hab auch Servietten dabei!/Ich bin direkt von der Schicht, riecht ihr den Kaffee?
idle|Ein Gast wollte heute Milch ohne Kuh. Ich hab sehr lange überlegt./Ich kann vier Teller tragen. Karten halten finde ich schwerer./Mein Horoskop sagt: Heute kommt Geld. Es sagt nur nicht, zu wem!/Warum heißt es Flop, wenn er manchmal gut ist?/Ich hab meinem Chef gesagt, ich hab Zahnarzt. Psst!/Zählt Rosa eigentlich als Rot?
tease|Huch, {n}, jetzt hab ich deins! Willst du die Hälfte vom Keks?/{n}, ich wollte doch nur gucken! Und dann hab ich gewonnen!
grudge|{n}! Das waren meine Trinkgelder von der ganzen Woche!/Ich bring dir nie wieder extra Sahne, {n}!
praise|Wow, {n}! Kannst du mir das mal in Ruhe erklären?/{n}, das sah aus wie im Fernsehen!
allin|{n}, behalt doch wenigstens was für den Bus!/Alles?! {n}, hast du dich verzählt?
glad|Oh! Oh oh oh! … Ich sag nix.
sad|Schade. Die Karten sind hübsch, aber nicht für mich.
slow|Soll ich in der Zeit kurz abräumen?
caller|Endlich jemand, der auch alles sehen will!
raiser|Bei dir geht es ja zu wie an der Kasse am Samstag!
folder|{n}, du bestellst ja nie was! Geht es dir gut?
bluffed|{n}, sag ehrlich! Ich verrate es auch keinem. Nur Otto.
rich|{n}, da passt ja kein Kaffee mehr daneben!
poor|{n}, ich hab noch Pfandflaschen, wenn du magst!
wear|{x}! {n}, meine Kollegin würde ausflippen!
raise|Ich leg mal was drauf. Wie beim Trinkgeld!/Ist mehr besser? Dann mehr!
shove|Alle Kekse in einen Topf!/Meine Mama darf das nicht wissen! Alles!
call|Ich kann ja nicht als Einzige gehen!/Einmal gucken kostet ja fast nix!
fold|Ich räum dann mal ab./Die waren mir irgendwie unsympathisch.
check|Einfach mal klopfen, ja?
win|Was, das zählt?! Das ist ja toll!/Ich spendier allen einen Kakao!
lose|Da geht mein neues Fahrrad hin!/Na ja. Die Karten sahen so nett aus zusammen.
nice|Du kriegst den größten Keks!
mean|Das war aber nicht lieb. Ich hab dir extra zugewunken!
retort|{n}, sei nett, sonst gibt es nur noch Filterkaffee!/Selber, {n}! … Mist, mir fällt immer erst zu Hause was ein.
greetback|{n}! Wie immer, einen Kakao?/Hallihallo, {n}! Du hast da Krümel. Ach nein, das bin ich.
think|Moment, ich zähl kurz an den Fingern …/Wenn ich ja sage, und dann … nee. Oder doch?
morning|Die Brötchen sind noch warm! Wer will?
night|Ich muss um sechs aufschließen. Nur noch zehn Hände!
hot|{n}, bei dir läuft es ja wie bei uns am Muttertag!
cold|Heute klebt mir das Pech an den Fingern. Oder ist das Marmelade?/Seit Ewigkeiten nur Mist. Wer hat mir das bestellt?
badbeat|Hä? Ich war doch vorne! Ich hab extra nachgezählt!/Das ist wie Tablett fallen lassen. Kurz vorm Tisch!
lucky|{n}, damit gewinnt man? Dann hab ich ja ganz viel falsch weggeworfen!/Oh, {n}! Das war ja noch mehr Glück als bei mir!
monster|{n}! Sowas gibt es in echt?/Ich dachte, das steht nur auf der Regelkarte, {n}!
hand|Ich hab nachgeschaut, {n}: {h} ist richtig gut!
friend|{n}! Ich hab dir einen Zimtkeks aufgehoben!/Da bist du ja, {n}! Ohne dich war es viel zu ruhig!
rival|{n}, heute wird bitte nicht gerechnet, ja?/Oh, hallo {n}. Du guckst schon wieder so schlau.
cheer|Jaaa, {n}! Ich hab ganz laut die Daumen gedrückt!
jeer|{n} schon wieder? Na, dann gibt es heute keinen Kuchen.
pal|{n}, mein Lieblingsgast! Dein Platz ist gewischt!/Da ist {n}! Ich hab allen von dir erzählt. Nur Gutes!
foe|Hallo, {n}. Ich hab heute extra keinen Keks für dich. … Na gut, einen halben./{n}. Beim letzten Mal hab ich im Bus geweint. Ein bisschen.
back|{n}, du warst {d} Tage weg! Ich hab deine Tasse nicht gespült, zur Erinnerung!
won|{n}, weißt du noch, die {p} Chips? Ich hatte mir schon Schuhe ausgesucht!
lost|Von deinen {p} Chips hab ich Kuchen für alle gekauft, {n}! Danke!
du_fold|{n} geht immer weg, wenn jemand streng guckt. Ich übe jetzt streng gucken!
du_call|{n} bezahlt alles, wie mein Stammgast Herbert. Dann brauch ich gute Karten!
du_raise|{n} setzt immer so viel. Ich glaub, das ist manchmal nur Spaß!
du_quiet|Wenn {n} mal was setzt, dann ist es ernst. Dann geh ich lieber Kaffee kochen.
xmas|Ich hab 140 Zimtsterne gebacken! 138 sind noch da!
silvester|Ich guck das Feuerwerk immer mit Ohrstöpseln und Kakao!
ostern|Ich hab die Eier so gut versteckt, dass ich sie auch nicht mehr finde!
halloween|Ich bin ein Gespenst! Man erkennt es an der Schürze!
revenge|{n}! Ich hab geübt! Mit dem Koch! Er hat mich gewinnen lassen!
gloat|{n}! Soll ich wieder gewinnen, oder magst du mal?
ace|Ein Ass! Das ist doch das Gute, oder?
paired|Oh, Zwillinge auf dem Tisch!
flush3|Alles eine Farbe! Das sieht ja ordentlich aus!
pot|Das ist mehr, als ich im Monat verdiene! Kann man das essen?
split|Teilen! Wie beim Kuchen! So mag ich das!
place|{o}! Ist das schön hier! Wer macht hier eigentlich sauber?
at_kitchen|Hier fühl ich mich wie auf Arbeit. Darf ich mal an die Kaffeemaschine?
at_xmas|Weihnachtsmarkt! Ich riech gebrannte Mandeln! Bin gleich wieder da!
long|{d} Hände schon! Mein Bus ist weg. Und der danach auch.
rebuy|{n}, schön, dass du bleibst! Nachschlag gibt es bei uns auch immer!
bust|Oh nein, {n} ist raus! Keks auf den Weg?
byewin|Tschüss, {n}! Und so viel Trinkgeld eingesteckt! Komm wieder, ja?
byelose|Nicht traurig sein, {n}! Morgen gibt es frische Kekse!
@otto
greet|Guten Abend. Ich habe mein eigenes Kissen mitgebracht. Aus Gründen./Ist die Lampe über dem Tisch geprüft? Nein? Ich setz mich hierhin.
idle|Wusstet ihr, dass man sich an Spielkarten schneiden kann? An 52 Stück!/Ich habe eine Versicherung gegen Versicherungen./Mein Arzt sagt, ich soll mich nicht aufregen. Ich bin trotzdem hier./Hat jemand das Knacken gehört? Das war nicht ich. Oder?/Ich trage zwei Uhren. Falls eine stehen bleibt./Im Fahrstuhl nehme ich immer die Treppe.
tease|{n}, ich kann dir das gern auf Raten zurückgeben!/Entschuldigung, {n}! Ich wollte eigentlich aussteigen!
grudge|{n}, das muss ich der Schadensstelle melden./Ich hab extra eine Checkliste gehabt, {n}. Da stand das nicht drauf!
praise|{n}, ich hätte dafür erst drei Gutachten gebraucht!/Wie machst du das, {n}? Ohne Helm!
allin|{n}! Hast du das Kleingedruckte gelesen?/Alles, {n}?! Mir wird für dich mit schlecht!
glad|Oh je. Das ist ja fast ZU gut.
sad|Ja. Genau so hab ich mir das ausgemalt.
slow|Ist was passiert? Du sagst ja gar nichts!
caller|Du gehst überall mit rein. Auch in dunkle Keller?
raiser|Könntest du vielleicht etwas leiser setzen?
folder|{n}, wir zwei könnten eine Selbsthilfegruppe gründen!
bluffed|War das ein Bluff, {n}? Dann brauch ich jetzt mein Kissen.
rich|{n}, bitte stapel nicht so hoch. Wenn das umfällt!
poor|{n}, hast du einen Notgroschen? Und einen Notnotgroschen?
wear|Ist {e} geprüft, {n}? Mit Siegel?
raise|Zwei Chips mehr. Oder ist das unhöflich?/Ich erhöhe. Bitte nicht böse sein.
shove|Alles! Oh nein. Kann man das noch zurücknehmen?/Meine Therapeutin hat gesagt, ich soll mal was wagen!
call|Ich geh mit, aber nur bis zur nächsten Karte./Nur, weil alle so gucken.
fold|Nein danke, ich hab ein schlechtes Knie. Und Karten./Ich steig aus, bevor es brennt.
check|Ich warte. Mit geschlossenen Augen.
win|Muss ich das jetzt versteuern?/Darf ich die behalten? Alle? Wirklich?
lose|Genau davor hat mich mein Bauch gewarnt. Und meine Mutter./Es ist nur Spielgeld. Es ist nur Spielgeld.
nice|Das ist nett. Meinst du das auch so?
mean|Bitte nicht so laut, ich hab empfindliche Ohren.
retort|{n}, ich habe eine Rechtsschutzversicherung!/Das war jetzt nicht nötig, {n}. Ich zittere schon.
greetback|H-hallo {n}. Du hast dich angeschlichen!/{n}, gut, dass du da bist. Du sitzt zwischen mir und dem Fenster.
think|Was ist das Schlimmste, was passieren kann? … Oh. Oh nein./Ich mach schnell eine Liste. Dafür, dagegen, Panik.
morning|Ich war schon um vier wach. Der Rauchmelder hat geblinzelt.
night|Ist das spät. Fahren da überhaupt noch sichere Busse?
hot|{n} gewinnt dauernd. Das kann doch nicht gesund sein.
cold|Es geht bergab. Wie auf der Rutsche 1987./Nur Verluste. Ich hab das im Kalender eingetragen, vorab.
badbeat|Das steht in KEINER Police!/Ich war fast sicher. FAST! Das ist das schlimmste Wort der Welt!
lucky|{n}, das war doch höchst gefährlich!/So gewinnt man, {n}? Ohne Plan? Ich muss mich setzen.
monster|{n}, das ist ja ein Großschaden!/So eine Hand, {n}! Ich hätte die sofort zurückgegeben.
hand|{h}, {n}! Gegen so was gibt es gar keinen Tarif!
friend|{n}! Bei dir ist mein Puls gleich zehn Schläge ruhiger./Setz dich, {n}. Ich hab den Stuhl schon gewackelt. Er hält.
rival|Oh nein, {n}. Bitte heute nicht schreien./{n} ist da. Wo waren noch mal die Notausgänge?
cheer|Schön, {n}! Und niemand wurde verletzt!
jeer|{n} gewinnt. Ich zieh vorsichtshalber den Kopf ein.
pal|{n}! Ich hab dich als Notfallkontakt eingetragen!/Mit dir am Tisch, {n}, hab ich nur noch halb so viel Angst. Also mittelviel.
foe|{n}. Ich hab wegen dir jetzt auch nachts den Helm auf./{n}. Meine zwölfte Versicherung ist gegen dich.
back|{d} Tage, {n}! Ich hab in allen Krankenhäusern angerufen!
won|{n}, seit dem Vorfall mit den {p} Chips schlaf ich auf dem Boden. Da fällt man nicht tief.
lost|{n}, deine {p} Chips liegen im Safe. Im Safe im Safe.
du_fold|{n} hat auch Angst. Ich setz jetzt mal. Mit zitternder Hand.
du_call|{n} geht immer mit. Dann setz ich nur noch, wenn es mündelsicher ist.
du_raise|{n} erhöht so oft, dass mein Herz sich schon dran gewöhnt hat.
du_quiet|Wenn {n} setzt, lauf ich. Das ist eine reine Vorsichtsmaßnahme.
xmas|Echte Kerzen am Baum?! Ich setz mich neben den Eimer.
silvester|Um Mitternacht bin ich im Keller. Mit Schutzbrille.
ostern|Hat jemand das Mindesthaltbarkeitsdatum der Eier geprüft?
halloween|Ich brauch kein Kostüm. Ich hab heute meinen Kontoauszug gesehen.
revenge|{n}. Ich hab mich seit letztem Mal nicht rausgetraut. Heute schon. Kurz.
gloat|{n}, wegen letztem Mal: Es tut mir immer noch leid!
ace|Ein Ass. Das hat bestimmt jemand. Bestimmt alle.
paired|Zwei gleiche! Da stimmt doch was nicht.
flush3|Drei von einer Farbe! Das ist mir zu einseitig.
pot|So viel Geld auf einem Haufen! Hat jemand einen Wachdienst gerufen?
split|Geteilt. Das ist mein Lieblingsergebnis. Keiner ist böse.
place|{o}. Hier ist es rutschig. Und zugig. Und schön, ja.
at_train|Ein Nachtzug! Ich sitze in Fahrtrichtung, sonst wird mir anders.
at_space|Eine Raumstation?! Da ist DRAUSSEN keine LUFT!
long|{d} Hände. Man soll ja alle 20 Hände aufstehen und atmen.
rebuy|{n}, noch mal? Ich bewundere das. Von Weitem.
bust|{n} ist weg. Ganz weg. Das kann uns allen passieren!
byewin|Tschüss, {n}. Zähl das Geld bitte nicht auf der Straße!
byelose|Komm gut heim, {n}. Schreib mir, wenn du da bist. Bitte wirklich.
@toni
greet|DJ Toni in the house! Wer hat hier eigentlich das Sagen? Egal!/Hey hey hey! Ich bin zu spät, oder? Oder zu früh?
idle|Ich hab gestern ein Lied aus Toastergeräuschen gemacht. Ein Hit!/Mein Handy ist seit Freitag weg. Ich hab mich noch nie so frei gefühlt./Ich hab mal zehn Stunden am Stück aufgelegt. Neun davon ohne Publikum./Wer tanzt, schwitzt. Wer schwitzt, gewinnt. Glaub ich./Meine Nachbarn klopfen immer im Takt. Tolle Leute!/Was ist eigentlich eine Steuererklärung? Ist das ein Tanz?
tease|{n}, das war dein Track, aber mein Remix!/Ab an die Bar, {n}! Diese Runde geht an mich!
grudge|{n}, du hast den Stecker gezogen!/Alter, {n}, mitten im Refrain!
praise|{n}, Hände hoch! Alle! Für {n}!/Das war Festival-Niveau, {n}!
allin|{n} springt von der Bühne! Fangt {n} auf! Oder nicht!/ALLES?! {n}, ich lieb dich!
glad|Uh! Den Beat kenn ich!
sad|Buuuh. Andere Platte!
slow|Hallo? Ist das ein Standbild?
caller|Du bist bei jedem Song auf der Tanzfläche! Stark!
raiser|Dein Bass ist zu laut! Lass so!
folder|{n}, du bewachst auf Partys immer die Jacken, oder?
bluffed|{n}, das war doch Playback! Gib es zu!
rich|{n}, mit dem Haufen buchen wir ein Festival!
poor|{n}, der Akku ist leer, aber die Laune ist noch voll!
wear|{x}! Wo gibt es das? Ich brauch das in Neon!
raise|Lauter! Mehr! Lauter!/Ich dreh mal an diesem Knopf hier!
shove|BASS! ALLES! JETZT!/Letzter Song! Alles raus!
call|Ich tanz mit!/Bin eh schon hier!
fold|Der Song ist nix. Weiter!/Kurz Luft schnappen.
check|Intro läuft noch.
win|Zugabe! ZUGABE!/Ich hab nicht mal hingeschaut!
lose|Ups. Falsche Kabel gesteckt./Weg ist weg! Wer hat Lust auf Pommes?
nice|Du kommst auf die Gästeliste! Plus eins!
mean|Haha, der war gut! Kann ich den samplen?
retort|{n}, du bist nur neidisch auf meine Kopfhörer!/Red ruhig, {n}, ich hör eh nur Bass!
greetback|{n}! Mein Mensch! Wie hießt du noch mal?/Ey, {n}! Du warst doch neulich auch da! Wo auch immer das war!
think|Kopf oder Zahl? Hat wer eine Münze?/Mein Bauch sagt ja. Mein Bauch sagt immer ja.
morning|Guten Morgen? Für mich ist noch gestern!
night|JETZT wird es erst gemütlich!
hot|{n} ist heute Headliner!
cold|Heute hat mein Glück Stromausfall./Egal, irgendwann kommt der Drop. Kommt immer.
badbeat|Was?! Der war doch schon gewonnen! Spul mal zurück!/Alter, was für ein Plot! Krass! Autsch!
lucky|{n}, du hast einfach auf Zufallswiedergabe gedrückt!/Null Plan, volle Kasse! {n}, du bist wie ich!
monster|{n}, das ist kein Blatt, das ist eine Lasershow!/WOAH, {n}! Nebelmaschine an!
hand|{n} droppt {h}! Ich krieg Gänsehaut!
friend|{n}! Bro! Heute reißen wir ab!/Da ist {n}! Jetzt ist es offiziell eine Party!
rival|{n}, bitte heute keine Formeln, ja?/Oh, {n}. Wer macht auf Partys das Licht an? {n}!
cheer|JAAA, {n}! Ich dreh durch!
jeer|{n} gewinnt? Wer hat das auf die Playlist gesetzt?
pal|{n}! Ich hab einen Song über dich gemacht! Er besteht aus deinem Namen!/{n}, ohne dich war es letztes Mal nur halb so laut!
foe|{n}! Du hast mir letztes Mal die Party gecrasht!/Uuuh, {n}. Ich leg schon mal dramatische Musik auf.
back|{n}! {d} Tage! Ich dachte, du wärst auf Welttournee!
won|{n}, die {p} Chips! Davon wollte ich mir ein Mischpult holen! Oder Schuhe!
lost|{n}, mit deinen {p} Chips hab ich eine Nebelmaschine gekauft! Sie steht im Bad!
du_fold|{n} geht, sobald es laut wird. Also: LAUTER!
du_call|{n} bleibt bis zum letzten Song. Dann spiel ich nur noch Hits!
du_raise|{n} macht dauernd Bass. Ich glaub, da ist oft gar kein Song dahinter!
du_quiet|Wenn {n} mal aufdreht, ist es ernst. Alle in Deckung!
xmas|Ich hab Stille Nacht mit 140 Schlägen gemischt! Keine Ursache!
silvester|Zehn! Neun! … Was, noch nicht? Egal! Acht!
ostern|Ich hab ein Ei gefunden! War in meiner Tasche. Von letztem Jahr.
halloween|Ich geh als Montag. Gruseliger geht nicht.
revenge|{n}! Heute kommt der Remix von letztem Mal! Mit anderem Ende!
gloat|{n}! Das letzte Mal war mein bestes Set!
ace|Ass! Der Star betritt die Bühne!
paired|Doppelt! Das ist ein Loop!
flush3|Alles eine Farbe! Wie meine Wäsche!
pot|Der Pot ist lauter als meine Anlage!
split|Duett! Wie schön!
place|{o}! Hier leg ich auf! Hat wer ein Kabel?
at_beach|Strandbar! Endlich Schuhe egal!
at_silvester|Dachterrasse! Von hier hört mich die ganze Stadt!
long|{d} Hände?! Fühlt sich an wie drei! Oder dreihundert!
rebuy|{n} ist zurück! Zweites Set! Noch besser als das erste!
bust|{n} ist raus! Applaus! Das war ein Abgang!
byewin|{n} geht mit der Kasse! Legendär! Peace!
byelose|Macht nix, {n}! Nächste Party, neues Glück!
@gerda
greet|Ist noch ein Plätzchen frei für eine alte Dame? Danke, Schätzchen./So, Brille auf, Zähne drin, es kann losgehen.
idle|Im Kirchenchor singe ich zweite Stimme. Am Tisch lieber erste./Ich hab noch mit Pfennigen gespielt. Da war der Pot schwerer./Der Dackel vom Nachbarn bellt, wenn ich bluffe. Kluges Tier./Sieben Enkel, und keiner kann Mau-Mau. Eine Schande./Wer von euch hat eigentlich ein Taschentuch dabei? Dacht ich mir./Der Doktor hat mir Aufregung verboten. Da hab ich den Doktor gewechselt.
tease|{n}, Schätzchen, das war Oma-Erfahrung. Die kann man nicht kaufen./Na, {n}? Die Brille ist dick, aber sehen tu ich alles.
grudge|{n}, das erzähl ich deiner Mutter!/Eine alte Frau ausnehmen, {n}! Und dann noch grinsen!
praise|Aus dir wird noch was, {n}! Ich hab ein Auge für so was./{n}, dafür hol ich das gute Porzellan raus!
allin|{n}, Kind! Das ist doch das ganze Haushaltsgeld!/Ach du liebe Zeit, {n}! Mein Blutdruck!
glad|Na, da lacht doch das Omaherz.
sad|Damit kann man höchstens den Ofen anmachen.
slow|Ich hab in der Zeit früher einen Pullover gestrickt.
caller|Du nimmst auch immer nach, was? So ist es recht.
raiser|Sachte, sachte! Der Tisch ist älter als du!
folder|{n}, wer nur zuschaut, wird nicht satt!
bluffed|{n}, ich hab sieben Enkel großgezogen. Ich weiß genau, wann einer schwindelt. Danach.
rich|{n}, kauf dir davon was Ordentliches. Eine Matratze zum Beispiel!
poor|{n}, komm her, ich geb dir fünf Mark. Sag es nicht dem Opa.
wear|{n}, hast du unter {w} auch ein Unterhemd an?
raise|Ein bisschen Zucker obendrauf!/Das leg ich noch in die Kollekte.
shove|Jetzt kommt die gute Dose auf den Tisch! Alles!/Mit 82 hab ich keine Zeit für kleine Pötte!
call|Ich setz mich noch ein Weilchen dazu./Na, dann zeig der Oma mal, was du hast.
fold|Das geb ich den Hühnern./Nein, danke, ich bin satt.
check|Ich such nur schnell meine Brille.
win|Das kommt in die Zuckerdose!/Dreiundzwanzig Kirmesturniere! Und heute das vierundzwanzigste!
lose|Ach, Geld macht nur Staub./Na gut. Dann gibt es Sonntag eben Suppe.
nice|Du bist ein Goldstück! Komm, lass dich in die Backe kneifen!
mean|Mit dem Mund isst du auch? Schäm dich!
retort|{n}, noch so ein Spruch und du trocknest ab!/Junges Gemüse! {n}, ich hatte schon Karten, die waren älter als du!
greetback|{n}! Bist du gewachsen? Komm, setz dich!/Ach, {n}! Hast du auch eine Jacke dabei?
think|Was hat mein Herbert immer gesagt? Weg damit! Oder rein damit?/Lass mich mal nachdenken, das dauert bei Vollmond länger.
morning|Guten Morgen! Fenster geputzt, gebacken, beim Nachbarn die Hecke geschnitten. Er weiß es noch nicht.
night|Ihr gehört alle ins Bett! … Nach dieser Runde.
hot|{n}, du hast ja einen Glückspfennig verschluckt!
cold|Heute will mich keiner, nicht mal die Pik-Sieben./Das Blatt ist wie mein Backofen. Lauwarm.
badbeat|Also so was! Da fällt mir ja das Gebiss raus!/Das ist mir zuletzt auf der Kirmes 1971 passiert!
lucky|{n}, da hat dir aber einer von oben geholfen!/Mehr Glück als Verstand, {n}! Macht nichts, Glück ist auch was.
monster|{n}, Kind! Das müssen wir fotografieren!/So was Schönes, {n}! Das häng ich neben den röhrenden Hirsch!
hand|{n}, {h}! Dafür gibt es das Eckstück mit der Kruste!
friend|{n}, ich hab dir ein Stück Pflaumenkuchen eingepackt!/Da ist ja {n}! Jetzt wird es gemütlich!
rival|{n}. Heute aber ohne Blitz und Gepolter, ja?/Ach, {n}. Du hast letztes Mal meine Tischdecke angesengt.
cheer|Recht so, {n}! Zeig es ihnen!
jeer|{n} gewinnt? Und hat nicht mal aufgegessen!
pal|{n}, mein Schatz! Ich hab dir Socken gestrickt! Beide links!/{n}! Du bist mein achtes Enkelkind! Das einzige, das anruft!
foe|{n}. Für dich gibt es heute Kuchen ohne Pflaumen./{n}, ich hab dein Foto umgedreht. Zur Wand.
back|{d} Tage, {n}! Isst du auch richtig? Du siehst schmal aus!
won|{n}, die {p} Chips von neulich waren für mein Hörgerät! WAS?
lost|{n}, mit deinen {p} Chips hab ich die ganze Straße zum Kaffee eingeladen!
du_fold|{n} ist schüchtern. Da muss die Oma nur mal mit dem Löffel klopfen!
du_call|{n} sagt nie Nein. Da kann Oma alles auf den Teller tun!
du_raise|{n} poltert viel. Mein Herbert auch, und der war lammfromm.
du_quiet|Wenn {n} mal laut wird, ist was dran. Da hört Oma auf zu stricken.
xmas|Wer kein Gedicht aufsagt, kriegt keine Karten!
silvester|Ich stoß um acht an und geh um neun. Bin ja nicht verrückt!
ostern|Ich hab für jeden ein Ei gefärbt. Mit Zwiebelschalen, wie sich das gehört!
halloween|Die Kinder kriegen bei mir Äpfel. Die gucken dann auch gruselig!
revenge|{n}! Oma hat das Hörgerät auf laut gestellt. Heute hör ich dich bluffen!
gloat|{n}, bringst du der Oma wieder Taschengeld mit?
ace|Ein Ass! Mein Herbert hat dann immer gepfiffen.
paired|Ein Pärchen! Die heiraten bestimmt.
flush3|Drei wie aus einem Garten!
pot|Dafür hätte man früher eine Kuh gekriegt. Zwei Kühe!
split|Brüderlich geteilt. So hab ich es euch beigebracht.
place|{o}? Hübsch. Aber gewischt gehört hier mal!
at_garden|Schöner Garten. Die Hortensien brauchen Wasser. Und einen Schnitt!
at_xmas|Ein Weihnachtsmarkt! Zieht euch Mützen auf, ihr holt euch was weg!
long|{d} Hände! Und ich hab die Kartoffeln auf dem Herd!
rebuy|Richtig so, {n}! Hinfallen, aufstehen, Schürze glattziehen!
bust|{n} hat alles verspielt! Armes Ding! Komm, setz dich auf Omas Schoß.
byewin|Tschüss, {n}! Und das Geld kommt aufs Sparbuch, hörst du?
byelose|Komm gut heim, {n}. Und iss was Warmes!
@rolf
greet|Bin da./N'Abend.
idle|Möwe gesehen./Die See schläft./Elf Wochen allein. Gute Zeit./Der Bart juckt. Ostwind./Licht an, Licht aus. Vierzig Jahre./Wellen reden genug.
tease|Gestrandet, {n}./Riff übersehen, {n}.
grudge|Nasse Füße, {n}./Flut kommt wieder, {n}.
praise|Sauber gesteuert, {n}./{n}. Jo.
allin|{n} fährt ohne Lotsen./Volle Fahrt, {n}. Hm.
glad|Leuchtfeuer.
sad|Tang.
slow|Ebbe im Kopf?
caller|Treibholz.
raiser|Kreischt wie eine Möwe.
folder|{n} liegt fest vertäut.
bluffed|Geisterschiff, {n}.
rich|Tiefgang, {n}.
poor|Auf Grund, {n}.
wear|{x}. Bei Sturm weg.
raise|Mehr Dampf./Kurs hart.
shove|Alle Segel./Springflut.
call|Bleib an Bord./Weiter.
fold|Dreh bei./Zu flach.
check|Lausche.
win|Fang drin./Jo. Passt.
lose|Leck./Kalt.
nice|Hm. Danke.
mean|Hab Stürme gehört.
retort|Böen, {n}./Viel Gischt, {n}.
greetback|{n}. Moin./Setz dich, {n}. Leise.
think|Peile noch./Nebel im Kopf.
morning|Früh. Gut.
night|Meine Schicht.
hot|{n} hat Rückenwind.
cold|Flaute./Leeres Netz.
badbeat|Kaventsmann./War schon im Hafen.
lucky|Glück, {n}. Wie ein Korken./Angespült, {n}.
monster|Ein Wal, {n}./Donner, {n}.
hand|{h}. Groß, {n}.
friend|{n}. Gut./{n}. Stuhl ist trocken.
rival|{n}. Laut./Da kommt Lärm. {n}.
cheer|Heimathafen, {n}.
jeer|Auch Quallen treiben oben, {n}.
pal|{n}. Hab Licht für dich angelassen./{n}. Heute rede ich. Drei Sätze.
foe|{n}. Sturmwarnung./{n}. Hab dich im Logbuch.
back|{d} Tage, {n}. Hab Ausschau gehalten.
won|{p} Chips, {n}. Steht im Logbuch.
lost|Deine {p} Chips, {n}. Neue Lampe gekauft.
du_fold|{n} meidet Wellen. Dann mach ich Wellen.
du_call|{n} treibt immer mit. Nur echte Fracht laden.
du_raise|{n} schlägt hohe Wellen. Flaches Wasser.
du_quiet|Wenn {n} hupt, kommt ein Schiff.
xmas|Kerze im Fenster. Reicht.
silvester|Leuchtrakete. Falscher Anlass.
ostern|Möweneier.
halloween|Geister? Drei. Im Turm. Nett.
revenge|{n}. Flut.
gloat|{n}. Ebbe bei dir?
ace|Ass.
paired|Zwei Bojen.
flush3|Eine Farbe. Wie die See.
pot|Viel Ladung.
split|Halb. Fair.
place|{o}. Kein Meer.
at_beach|Meer. Endlich.
at_space|Kein Wind. Seltsam.
long|{d} Hände. Kurz.
rebuy|Wieder flott, {n}.
bust|{n} gesunken.
byewin|Gute Fahrt, {n}. Volle Netze.
byelose|Kopf hoch, {n}. Flut kommt.
@bruno
greet|Platz da! Der Chef ist da! Und die Füße tun ihm weh!/Wer mein Messer verlegt hat, soll sich JETZT melden!
idle|Der neue Lehrling hat Nudeln kalt aufgesetzt. KALT!/Ich schreie nicht. Das ist meine Zimmerlautstärke!/Eine Pizza hat VIER Zutaten! Alles andere ist Dekoration!/Mein Blutdruck ist super. Super HOCH!/Heute hat einer Ketchup verlangt. ZU MEINER Soße!/Ich hab den Müllmann umarmt. Aus Versehen. Er war in Fahrt.
tease|DAS war die Vorspeise, {n}! Jetzt kommt der Hauptgang!/Zu lange im Ofen gewesen, {n}? Du bist ja ganz verbrannt!
grudge|{n}! Ich kenn deinen Tisch! Ab heute gibt es LAUWARME Suppe!/Das ist VERSALZEN, {n}! Alles hier ist versalzen!
praise|Hmpf. {n}, du dürftest bei mir an den Ofen. EINMAL!/Das hatte Feuer, {n}! FEUER!
allin|{n}! Willst du mich UMBRINGEN?!/ALLES auf einen Teller, {n}?! Du isst das AUCH auf!
glad|MAMMA! Das duftet!
sad|Das geht ZURÜCK in die Küche!
slow|Bei mir wärst du schon GEFEUERT!
caller|Du bleibst sitzen wie ein Stammgast! Dann BESTELL auch was!
raiser|Willst du STREIT? Den kannst du HABEN!
folder|{n}! Das ist kein STEHIMBISS! Setz dich und SPIEL!
bluffed|ICH LASS MICH DOCH NICHT VERKOCHEN, {n}! … Doch. Hab ich gerade.
rich|{n}! Mit dem Berg da kannst du ENDLICH mal Trinkgeld geben!
poor|{n}, komm nachher hinten rum. Es gibt Reste. SAG ES KEINEM!
wear|{x}? {n}! Wenn da ein Fleck draufkommt, war ICH das NICHT!
raise|MEHR PFEFFER!/Ich mach die Hitze HÖHER!
shove|DAS GANZE RESTAURANT! ALLES!/JETZT KOCHT ES ÜBER!
call|ICH BLEIB! Wer mich hier wegkriegen will, braucht einen KRAN!/Das will ich SEHEN!
fold|DIE SIND VERGAMMELT!/Weg damit! In die TONNE!
check|Ich schmecke noch ab.
win|DAS ist Handwerk! HANDWERK!/Ich weine nicht! Das sind die ZWIEBELN!
lose|WER HAT DAS GEWÜRZT?!/Teller an die Wand! SOFORT!
nice|Setz dich, ich mach dir Nudeln. Keine WIDERREDE!
mean|SAG DAS NOCHMAL! Aber LAUTER, der Ofen läuft!
retort|{n}, ich hab NUDELHÖLZER, die sind klüger als du!/Schrei mich nicht an, {n}! Hier schreit nur EINER!
greetback|{n}! Hast du RESERVIERT?!/Na, {n}! Hunger? IST MIR EGAL!
think|RUHE! Der Chef überlegt!/Nudeln brauchen neun Minuten. Ich auch!
morning|Ich steh seit VIER in der Küche! Ihr Langschläfer!
night|Feierabend? Was ist FEIERABEND?!
hot|{n} gewinnt schon WIEDER! Wer heizt da nach?!
cold|Seit Stunden nur KALTE KÜCHE!/ICH KRIEG KEINE KARTEN, ICH KRIEG AUSSCHLAG!
badbeat|DAS GIBT ES NICHT! DAS! GIBT! ES! NICHT!/ICH WAR VORNE! DER TELLER WAR SCHON BEZAHLT!
lucky|{n}! Mit SO EINEM Matsch gewinnt man doch nicht!/Glück, {n}! Pures, fettiges GLÜCK!
monster|{n}! Das ist ein Zehn-Gänge-Menü!/Respekt, {n}. RESPEKT, HAB ICH GESAGT!
hand|{n}! {h}! Und das ohne REZEPT?!
friend|{n}! Komm her, du Gauner! ESPRESSO?/Endlich, {n}! Alle anderen machen mich WAHNSINNIG!
rival|{n}. Wenn du heute „atme, Bruno“ sagst, FLIEGT was!/Oh, NEIN. {n}. Mein Blutdruck meldet sich schon.
cheer|SO MUSS DAS, {n}! Die nächste Pizza geht auf mich!
jeer|{n} gewinnt?! Das sind FALSCHE Karten! ALLE!
pal|{n}! Für dich hab ich den Tisch am Fenster frei! Und ich hab KEINEN angeschrien deswegen! Fast!/{n}! Du bist der einzige Mensch, bei dem ich leise werde! ALSO FAST!
foe|DA IST {n}! Wer hat die TÜR offen gelassen?!/{n}! Dein Foto klebt am HACKBLOCK!
back|{d} TAGE, {n}! Deine Pizza ist KALT! Ich hab sie AUFGEHOBEN!
won|{p} Chips, {n}! PRO CHIP hab ich einen Teller geworfen!
lost|{n}! Deine {p} Chips stecken jetzt in einem NEUEN OFEN! Er heißt wie du!
du_fold|{n} hat Angst vor lauten Köchen! HA! ICH BIN SEHR LAUT!
du_call|{n} frisst mir alles aus der Hand! Dann serviere ich nur noch ECHTES Fleisch!
du_raise|{n} macht viel Dampf! Dampf ist WASSER! Ich hab keine Angst vor WASSER!
du_quiet|Wenn {n} setzt, brennt es WIRKLICH! Ofen aus, RAUS hier!
xmas|Gans, Klöße, Rotkohl! Und wer Nudeln bestellt, FLIEGT!
silvester|Ich brauch keine Raketen! ICH BIN die Rakete!
ostern|Lammbraten seit SECHS UHR im Ofen! Und keiner fragt!
halloween|Wer an meiner Tür klingelt, kriegt PASTA! ROHE!
revenge|{n}! Seit letztem Mal hab ich nicht GESCHLAFEN! Und nicht GEBACKEN!
gloat|{n}! Hat es letztes Mal GESCHMECKT? Es gibt NACHSCHLAG!
ace|EIN ASS! Der Küchenchef kommt!
paired|Zweimal das Gleiche! Wie bei schlechten KELLNERN!
flush3|Alles eine Farbe! Da fehlt BASILIKUM!
pot|Dieser Topf ist VOLL! Endlich mal ein ordentlicher TOPF!
split|TEILEN?! Ich teile nicht mal PIZZA!
place|{o}! Und wo ist hier die KÜCHE?!
at_kitchen|Dieses Messer ist STUMPF! Wer kocht hier?! Ein HAMSTER?!
at_xmas|Glühwein für sechs Euro?! Ich mach hier morgen einen Stand auf!
long|{d} Hände! Und ich hab noch KEINEN rausgeworfen! Rekord!
rebuy|{n} bestellt NACH! SO lob ich mir das!
bust|{n} ist raus! KÜCHE GESCHLOSSEN!
byewin|{n} geht mit MEINEM Geld! TÜR ZU, es zieht!
byelose|Kopf hoch, {n}! Morgen kochen wir das NEU auf!
@chris
greet|Ich hätte auch in Monaco sein können. Aber ihr braucht mich ja./Sorry für die Verspätung, meine Fans. Einer. Er wollte die Uhrzeit wissen.
idle|Ich hab heute einen Sportwagen verkauft. Also fast. Er wollte nur aufs Klo./Meine Sonnenbrille kostet mehr als euer Stuhl. Sagt der Mann vom Strand./Ich trainiere nur eine Seite. Die Schokoladenseite./Im Bus nennen mich alle „den Fahrgast“. Mit Respekt./Ich les gerade ein Buch über Bescheidenheit. Bin schon besser als der Autor./Vegas, 2016. Mehr darf ich nicht sagen. Der Kugelschreiber schreibt noch.
tease|{n}, du darfst sagen, dass du mal gegen mich verloren hast. Gern im Lebenslauf./Ich hab nicht mal geschwitzt, {n}. Fühl mal. Okay, ein bisschen.
grudge|{n}, das war mein B-Spiel. Mein A-Spiel ist in der Reinigung./Ich hab auf die Uhr geschaut, {n}. Weil sie so schön ist.
praise|{n}, ich nehm dich ins Team auf. Du darfst meine Tasche tragen./Solide, {n}. Kommt gleich nach mir. Weit nach mir.
allin|{n} will mich beeindrucken. Es klappt ein bisschen./Alles, {n}? So hab ich Vegas verlassen. Zu Fuß.
glad|Wie für mich gemacht. Wie alles.
sad|Der Flop hat wohl nicht gewusst, wer hier sitzt.
slow|Nimm dir Zeit. Mein Profil ist von hier aus eh am besten.
caller|Du bleibst bei jeder Hand. Ich weiß, ich bin fesselnd.
raiser|Du willst auch mal der Star sein? Süß.
folder|{n}, sitzt du auf der Ersatzbank? Ich wink dir mal.
bluffed|{n}, ich hab dir das geschenkt. Schreib das bitte so auf.
rich|{n}, schöne Summe. Bei mir heißt das „Trinkgeldwoche“.
poor|{n}, ich würd dir ja einen Sportwagen verkaufen. Aber na ja.
wear|{e} sitzt gut, {n}. An mir säße es besser.
raise|Einmal groß, bitte./Ich fahr nur auf der Überholspur. Im Bus.
shove|Alles! Der Hammer fällt!/Klotzen! KLOTZEN!
call|Klar geh ich mit. Ihr seid doch wegen mir hier./Ich nehm das kurz mit. Wie ein Autogramm.
fold|Ich mach Platz für den Nachwuchs./Meine Friseurin hat gesagt, keine Aufregung heute.
check|Ich lass euch zappeln.
win|Und das war nur mein Daumen!/Bitte nicht klatschen. Okay, bitte klatschen.
lose|Ich hab das für die Spannung gemacht./Wer mich verlieren sieht, darf sich was wünschen.
nice|Du hast Geschmack. Ich merk mir dein Gesicht. Vielleicht.
mean|Neid muss man sich verdienen. Danke!
retort|{n}, ich hab Pokale, die größer sind als deine Meinung. Zwei sogar./Red weiter, {n}. Ich hör mich gern in deinen Pausen.
greetback|{n}! Setz dich, dann seh ich noch besser aus./Ach, {n}. Autogramm erst nach der Runde.
think|Was würde Chris tun? … Ah ja. Ich bin das ja./Ich denk nicht. Ich posiere.
morning|Um sechs war ich schon joggen. In Gedanken.
night|Nachts bin ich am schärfsten. Und müde. Schärfstens müde.
hot|{n} hat einen Lauf. Ich hab ihn vorher kurz eingelaufen.
cold|Ich spar mir das Glück fürs Finale auf./Pechsträhne steht mir. Mir steht alles.
badbeat|Das kann man doch nicht SENDEN!/Ich war vorne! Alle haben es gesehen! Alle!
lucky|{n}, das hätte sogar ich mir nicht zugetraut. Und ich trau mir alles zu./So ein Dusel, {n}! Bist du mit mir verwandt?
monster|{n}, okay. DAS hätte fast von mir sein können./Wow, {n}. Darf ich so tun, als wär das meine Hand gewesen?
hand|{n} hat {h}. Ich sag nur: Vegas hatte Schlimmeres.
friend|{n}! Zwei Legenden, ein Tisch!/Da ist mein Publikum! Hallo, {n}!
rival|{n}. Du bist wegen mir hier. Gib es zu./Ach, {n}. Meine zweitgrößte Herausforderung nach dem Spiegel.
cheer|{n}, das hast du dir von mir abgeguckt. Bravo!
jeer|{n} gewinnt. Das Publikum wollte eigentlich mich.
pal|{n}! Du bist offiziell in meinem Fanclub. Mitglied Nummer eins. Von einem./{n}, für dich gibt es heute ein Gratis-Autogramm. Mit Herzchen.
foe|{n}. Ich hab extra geübt. Ich mein: Ich hab NICHT geübt./{n}, mein Personal Trainer hat dein Foto auf dem Boxsack.
back|{d} Tage ohne mich, {n}? Das muss hart gewesen sein.
won|{n}, wegen der {p} Chips: Offiziell war das ein Sponsoring.
lost|{n}, mit deinen {p} Chips hab ich mir eine Monatskarte gekauft! Für den, äh, Privatjet.
du_fold|{n} wird schwach, wenn ich lächle. Verständlich.
du_call|{n} klebt an mir. Kann ich verstehen. Ich zeig dann nur noch echte Muskeln.
du_raise|{n} gibt an. Und mit Angeben kenn ich mich aus!
du_quiet|Wenn {n} mal groß setzt, nehm sogar ich die Sonnenbrille ab.
xmas|Ich schenk euch meine Anwesenheit. Mit Schleife.
silvester|Mein Vorsatz: noch mehr ich.
ostern|Ich hab das größte Ei gefunden. Es war ein Ball. Trotzdem.
halloween|Ich geh als mein eigener Doppelgänger. Er sieht fast so gut aus.
revenge|{n}. Letztes Mal war ich krank. Und müde. Und die Sonne! Heute nicht.
gloat|{n}! Du willst also noch eine Unterschrift von mir. Auf deinen Schuldschein.
ace|Ein Ass kommt selten allein. Ich bin ja schon da.
paired|Doppelt schön. Wie ich im Spiegel.
flush3|Eine Farbe. Schlicht. Teuer.
pot|DAS ist endlich ein Pot in meiner Größe!
split|Teilen? Ich bin großzügig. Gezwungenermaßen.
place|{o}. Klein, aber für einen Auftritt reicht es.
at_casino|Das Casino! Hier kennt mich jeder. Fragt bloß keinen.
at_beach|Strandbar! Moment, ich zieh kurz den Bauch ein. Ich mein: aus.
long|{d} Hände. Und die Frisur sitzt.
rebuy|{n} kauft nach! Für ein Ticket in der ersten Reihe zahlt man gern doppelt.
bust|{n} ist raus. Unter meinem Scheinwerfer hält es keiner lange aus.
byewin|{n} geht mit Gewinn! Sag draußen, Chris hat dich trainiert.
byelose|Kopf hoch, {n}. Gegen mich verlieren ist wie gewinnen, nur ohne Chips.
@nina
greet|Hallo. Ich hab nur eine Stunde. Danach lüg ich mir noch eine dazu./Bin da. Prokrastination erfolgreich gestartet.
idle|Ich hab einen Fehler gesucht. Neun Stunden. Es war ein Semikolon./Mischmaschinen brauchen sieben Durchgänge. Von Hand auch./Meine Pflanze heißt Null. Sie ist die erste in der Reihe./Montag ist Abgabe. Heute ist … auch egal./Wenn alle gleichzeitig blinzeln, sieht keiner was. Denkt mal drüber nach./Ich hab ein Programm geschrieben, das mir sagt, wann ich schlafen soll. Ich hab es stummgeschaltet.
tease|{n}, deine Strategie hat eine Endlosschleife./Berechnet war das schon vor zwei Karten, {n}.
grudge|{n}, das war ein Rundungsfehler im Universum./Neun Prozent, {n}. NEUN. Ich drucke das aus.
praise|{n}, das war sogar besser als meine Simulation./Effizient, {n}. Kein überflüssiger Schritt.
allin|{n} testet am lebenden System!/Alles, {n}? Hast du wenigstens ein Backup?
glad|Alle Tests grün.
sad|Kompiliert nicht.
slow|Laufzeit exponentiell, oder?
caller|Du hast den Fold-Knopf auskommentiert, stimmt's?
raiser|Du erhöhst mit fester Schrittweite. Ich hab das Muster fast.
folder|{n}, dein Programm endet immer nach Zeile eins.
bluffed|{n}, du hattest höchstens 20 Prozent! Ich hab dir geglaubt! Unwissenschaftlich!
rich|{n}, die Verteilung hier ist nicht mehr normal.
poor|{n}, du näherst dich null. Von oben, immerhin.
wear|{x} kommt in weniger als einem Prozent aller Outfits vor, {n}.
raise|Parameter angepasst: mehr./Statistik sagt ja. Bauch sagt auch ja. Verdächtig.
shove|Alles auf eine Variable!/Rechnung fertig. Ergebnis: alles.
call|Der Preis passt gerade so./Knapp im Plus. Reicht.
fold|Abbruchbedingung erfüllt./Zu wenig Outs, zu viel Hoffnung.
check|Warteschleife.
win|Quod erat demonstrandum!/Lief beim ersten Mal. Das macht mir Angst.
lose|Im Modell hab ich gewonnen./Erwartet war was anderes. Wörtlich.
nice|Oh. Mit so viel Freundlichkeit hab ich nicht gerechnet. Und ich rechne immer.
mean|Dein Kommentar wirft einen Fehler.
retort|{n}, zeig mir die Rechnung, dann reden wir./Lautstärke ist kein Beweis, {n}.
greetback|{n}! Hast du die Übungsblätter dabei?/Hi {n}. Statistisch kommst du meistens später.
think|Sekunde. Mal zwei, plus eins … ja./Drei Szenarien. Zwei sind schlecht.
morning|Ich war noch gar nicht im Bett. Zählt das als früh?
night|Zwischen zwei und vier Uhr hab ich die besten Ideen. Und die schlechtesten Hände.
hot|{n}: drei in Folge. Bei Münzen wäre das 12,5 Prozent.
cold|Meine Stichprobe von heute ist beleidigend./Im Unendlichen gleicht sich das aus. So lange bleib ich aber nicht.
badbeat|Zwei Outs! Vier Komma fünf Prozent! ICH WILL DAS PROTOKOLL!/Rein rechnerisch hab ich gerade gewonnen. Rein praktisch nicht.
lucky|{n}, dein Glück gehört in eine Fallstudie./Mit SO einer Hand, {n}? Meine Tabelle hat gerade geweint.
monster|{n}, die Wahrscheinlichkeit dafür schreib ich dir mit Nullen auf./Das ist ein Ausreißer, den ich einrahmen würde, {n}.
hand|{h}, {n}! Ich aktualisiere sofort meine Tabelle!
friend|{n}! Endlich jemand, der versteht, warum ich lache./Hi {n}! Ich hab dir die Tabelle geschickt. Die lustige.
rival|{n}. Bitte sag nicht wieder „einfach so“./Oh. {n}. Die Störvariable.
cheer|{n}, alles richtig gemacht! Ich hab mitgerechnet!
jeer|{n} gewinnt ohne Grund. Das macht mich fertig.
pal|{n}! Du hast bei mir eine eigene Variable. Sie heißt „nett“./{n}, ich hab ausgerechnet, dass wir uns zu 96 Prozent verstehen!
foe|{n}. Ich hab ein Modell nur für dich trainiert. Drei Nächte lang./{n}. Laut meinen Daten wird das heute spannend. Für dich.
back|{n}, {d} Tage Datenlücke! Wie soll ich da arbeiten?
won|{n}, {p} Chips. Ich hab die Hand 10.000 Mal simuliert. Ich gewinne 9.100 Mal!
lost|{n}, deine {p} Chips waren im Erwartungswert schon meine.
du_fold|{n} foldet bei Druck zu oft. Meine Bluffrate steigt um zehn Punkte.
du_call|{n} callt fast alles. Bluffen ist hier gleich minus. Also: nur Value.
du_raise|{n} erhöht öfter, als gute Karten vorkommen. Einfache Mathematik.
du_quiet|{n} erhöht fast nie. Wenn doch: Stärke über 95 Prozent. Tschüss.
xmas|Ich hab den kürzesten Weg für den Weihnachtsmann berechnet. Er hat nie geantwortet.
silvester|Das Jahr war eine Schleife mit 365 Durchläufen.
ostern|Bei 12 Eiern und 5 Verstecken liegen irgendwo mindestens drei. Schubfachprinzip!
halloween|Ich geh als nicht dokumentierter Code.
revenge|{n}. Ich hab die letzte Partie ausgewertet. 14 Seiten.
gloat|{n}! Schön. Ich brauch noch Daten.
ace|Ein Ass. Jeder hier tut jetzt so, als hätte er auch eins.
paired|Gepaartes Board. Weniger Treffer für alle.
flush3|Drei gleiche Farben. Wer zwei davon hat, hat jetzt Ruhe.
pot|Bei der Größe zählt jeder Fehler doppelt.
split|Geteilt durch zwei. Meine Lieblingsrechnung.
place|{o}. Kein WLAN. Wie soll man da leben?
at_pub|Kneipe. Die Uhr da geht vor. Sieben Minuten. Absichtlich, für die letzte Bestellung.
at_final|Weltfinale! Ich hab meine Glücksformel dabei. Sie ist sehr lang.
long|{d} Hände. Langsam wird die Stichprobe brauchbar!
rebuy|{n}, neuer Versuch, gleiche Wahrscheinlichkeiten. Richtig so.
bust|{n}: Stack gleich null. Programm beendet.
byewin|Mit Gewinn aufhören, {n}? Die Hand weiß nicht, dass du gehst. Aber clever.
byelose|Eine Sitzung sagt nichts aus, {n}. Wirklich. Ich hab Diagramme.
@fatima
greet|Ich bin pünktlich. Die Uhr da ist es nicht./Guten Abend. Ich setze mich so, dass ich alle Hände sehe.
idle|Ich habe heute ein Zahnrad gefunden, kleiner als ein Sandkorn. Vier Stunden gesucht./Eine Uhr lügt nie. Sie geht nur manchmal falsch./Mein Schachgegner in Island hat geschrieben. Springer nach f6. Seit März warte ich darauf./Wer eilt, hört das Ticken nicht./Spinnen reparieren ihr Netz jede Nacht. Man lernt viel, wenn man zusieht./Ich trage keine Uhr. Ich weiß auch so, wie spät es ist. Für euch.
tease|Du hattest es eilig, {n}. Ich nicht./Vier Hände habe ich darauf gewartet, {n}.
grudge|Ein Sandkorn im Getriebe, {n}. Ich finde es./Gut, {n}. Dann warte ich eben etwas länger.
praise|Fein justiert, {n}./{n}, das war Präzision. Selten geworden.
allin|{n} zieht die Feder bis zum Anschlag auf./So laut schlägt nur eine Uhr, die gleich stehen bleibt, {n}.
glad|Ach. Schon wieder nichts für mich.
sad|Wunderbar. Genau, was ich brauchte.
slow|Lass dir Zeit. Ich sammle sie.
caller|Du kommst jedes Mal mit bis ans Ende. Wie freundlich von dir.
raiser|Wer jede Stunde läutet, den hört man irgendwann nicht mehr.
folder|{n} schleicht davon. Das Netz bleibt gespannt.
bluffed|{n}, ich habe gewartet und du hast gewonnen. Verkehrte Welt.
rich|So ein hoher Stapel, {n}. Ich kann warten, bis er kippt.
poor|{n}, auch eine stehende Uhr stimmt zweimal am Tag.
wear|{x}. Hübsch, {n}. Tickt aber nicht.
raise|Ein Zahn weiter./Nur ein kleiner Schubs.
shove|Zwölf Uhr. Alles./Das Netz zieht sich zu.
call|Ich begleite dich. Mir ist gerade langweilig./Ach, ein Blick schadet nicht.
fold|Nicht heute. Nicht so./Die Zeit ist nicht reif.
check|Ich habe gar nichts. Wirklich.
win|Vier Stunden Geduld, vier Sekunden Ernte./Es war die ganze Zeit da. Du hast nur nicht gefragt.
lose|Eine Feder gebrochen. Ich habe Ersatz./Interessant. Ich notiere mir die Uhrzeit.
nice|Freundlich. Ich merke mir Freundliches fast so gut wie Unfreundliches.
mean|Ich habe Zeit, {n}. Sehr, sehr viel Zeit.
retort|{n}, du redest im Sekundentakt. Und sagst nur Minuten./Sprich ruhig weiter, {n}. Ich zähle mit.
greetback|{n}. Vier Minuten nach mir. Wie immer./Schön, {n}. Setz dich in die Mitte. Ins Netz, sagt man.
think|Tick. Tack. Tick./Ein Zug, drei Folgen. Moment.
morning|Morgens laufen alle Uhren gleich. Die Menschen nicht.
night|Nachts hört man jede Lüge ticken.
hot|{n} läuft heute sehr schnell. Zu schnell geölt.
cold|Die Zeit arbeitet für mich. Heute hat sie frei./Ich warte. Das kann ich.
badbeat|Um eine Sekunde. Um EINE Sekunde!/Ich hatte das Netz gespannt. Und dann kam der Wind.
lucky|{n}, dich hat der Zufall gestellt, nicht der Verstand./Ein Uhrwerk aus Pappe, {n}. Und es läuft.
monster|Ein Meisterstück, {n}. Handsigniert?/{n}, dafür steht sogar meine Uhr kurz still.
hand|{n}. {h}. Und ich habe es nicht ticken hören.
friend|{n}. Mit dir kann man gut schweigen./Ah, {n}. Ich habe deinen Zug schon vorbereitet. Schach, meine ich.
rival|{n}. Mit Kamera. Natürlich./{n}. So viel Lärm um so wenig Zeit.
cheer|Der richtige Moment, {n}. Ich habe leise mitgezählt.
jeer|{n} gewinnt. Auch Kuckucksuhren haben ihren Auftritt.
pal|{n}. Ich habe dir eine Uhr gebaut. Sie geht nur, wenn wir spielen./Schön, {n}. Für dich halte ich die Zeit gern an.
foe|{n}. Ich habe unsere letzte Partie Zug für Zug aufgeschrieben./{n}. Das Netz hat jetzt deinen Namen.
back|{d} Tage, vier Stunden und ein paar Minuten, {n}.
won|{p} Chips, {n}. Ich habe es nicht eilig, sie wiederzuholen. Aber ich werde.
lost|Deine {p} Chips, {n}, liegen neben einer sehr kleinen Schraube. Beides wertvoll.
du_fold|{n} zuckt, wenn es klickt. Dann klicke ich ab und zu.
du_call|{n} kommt immer. Ich muss gar keine Falle mehr verstecken.
du_raise|{n} schlägt zu jeder vollen Stunde. Ich bleibe künftig sitzen.
du_quiet|{n} schlägt selten. Aber dann ist es wirklich Mitternacht.
xmas|Ich habe eine Spieluhr mitgebracht. Sie spielt sehr langsam.
silvester|Mitternacht kommt pünktlich. Das mag ich an ihr.
ostern|Ich verstecke ein Ei und hole es in vier Jahren. Dann ist die Überraschung größer.
halloween|Spinnweben? Die sind bei mir echt.
revenge|{n}. Ich habe seit dem letzten Mal jeden Tag gewartet.
gloat|{n}. Du kommst zurück ins Netz. Freiwillig. Schön.
ace|Ein Ass. Wie laut.
paired|Doppelte Zahnräder. Interessant.
flush3|Drei gleiche. Jetzt bitte nicht bewegen.
pot|Je schwerer das Gewicht, desto länger läuft die Uhr.
split|Halbe-halbe. Eine halbe Stunde für jeden.
place|{o}. Hier hängt keine Uhr. Beunruhigend.
at_silvester|Dachterrasse. Von hier sieht man drei Kirchturmuhren. Eine geht falsch.
at_train|Ein Zug. Abfahrt zwei Minuten zu spät. Ich sage nichts.
long|{d} Hände. Ich habe jede einzelne ticken hören.
rebuy|Neu aufgezogen, {n}? Gut. Ich bin noch nicht fertig.
bust|{n} ist abgelaufen.
byewin|Du gehst zur rechten Zeit, {n}. Das können wenige.
byelose|Bis bald, {n}. Deine Chips laufen dir nicht weg. Mir auch nicht.
@igor
greet|Der Weg hierher war das Schönste. Jetzt bin ich leider angekommen./Drei Schalen Tee für vier Spieler. Einer lernt heute Verzicht.
idle|Ein Schüler fragte mich nach dem Sinn. Ich gab ihm den Besen./Ich habe dreißig Jahre denselben Stein betrachtet. Er wird besser./Wer den Mond fangen will, bekommt nasse Ärmel./Die Schnecke kommt auch an. Und sie hat ihr Haus dabei./Hört ihr das? Nein? Eben. Schön, nicht?/Mein Lehrer schlief beim Unterrichten. Es war seine beste Stunde.
tease|Du hast geschlagen, {n}. Ich war schon woanders./Der volle Becher läuft über, {n}. Danke für den Rest.
grudge|{n}, ich danke dir. Nicht gern. Aber ich danke dir./Ein Windstoß im Kies, {n}. Ich harke neu.
praise|{n}, dein Schweigen war lauter als mein Einsatz./Selbst der alte Baum nickt, {n}.
allin|{n} springt in den Fluss, um den Fisch zu fragen./{n} lässt alles los. Das ist entweder weise oder teuer.
glad|Ein Frosch springt in den Teich. Platsch.
sad|Der Teich ist leer. Man sieht dafür bis auf den Grund.
slow|Der Weise wartet, bis der Tee kühl ist. Aber nicht, bis er verschimmelt.
caller|Der Schatten folgt immer. Hat er je etwas gewonnen?
raiser|Wer ständig die Glocke schlägt, hört den Gast nicht.
folder|{n}, wer jeden Berg umgeht, sieht nur Täler. Auch schön.
bluffed|Der Tiger war aus Papier, {n}. Mein Schreck war echt.
rich|{n}, hinter deinem Turm sehe ich dich kaum. Bist du noch da?
poor|{n}, mit leichtem Gepäck reist es sich leise.
wear|{n}, {e} trägt dich, nicht umgekehrt. Bedenke das.
raise|Ein Stein ins Wasser. Seht die Kreise./Der Bogen spannt sich.
shove|Ich leere die Schale. Ganz./Heute springt der alte Frosch.
call|Ich sitze neben dir am Ufer./Der Weg ist noch nicht zu Ende.
fold|Ich lege den Stein zurück./Ein leerer Korb trägt sich leicht.
check|Der Reiher steht.
win|Ich habe nichts getan. Das war die Kunst./Der Tee schmeckt nach einem Sieg wie vorher. Gut.
lose|Der Mönch lacht, wenn der Krug zerbricht. Ich übe noch./Alles vergeht. Dieser Pot besonders schnell.
nice|Dein Lächeln ist ein Fenster. 🙏
mean|Du wirfst Schlamm in den Fluss. Der Fluss fließt weiter.
retort|{n}, der Bellende hört die Grille nicht./Deine Worte, {n}, sind wie Reis ohne Wasser.
greetback|{n}. Der leere Stuhl hat dich erwartet./Willkommen, {n}. Zieh die Schuhe aus. Innerlich.
think|Frage nicht die Karte. Frage den Tisch./Ich zähle meine Atemzüge. Sieben. Acht.
morning|Der Tau liegt noch auf den Steinen. Auf euch auch.
night|Der Mond braucht keine Lampe.
hot|{n} reitet die Welle. Unten ist auch Meer.
cold|Winter. Auch der Kirschbaum hat Winter./Nichts kommt. Nichts geht. Außer meinen Chips.
badbeat|Der Dachziegel fällt. Ich stand darunter. So ist das./Tief atmen. Noch einmal. Noch siebenmal.
lucky|Der Blinde fand den Fisch, {n}. Der Fisch war überrascht./{n}, auch der Regen fragt nicht, wer ihn verdient.
monster|{n}. Der Berg selbst hat sich hingesetzt./Vor so einer Hand, {n}, schweigt sogar der Bach.
hand|{h}, {n}. Ein seltener Vogel. Verscheuche ihn nicht.
friend|{n}. Heute schweigen wir zu zweit./Der Tee reicht für uns beide, {n}.
rival|{n}. Ich habe extra tief geatmet./Da kommt {n}. Die Vögel fliegen schon auf.
cheer|Schön, {n}. Der Same ist aufgegangen.
jeer|{n} gewinnt. Auch Unkraut blüht.
pal|{n}. Ich habe einen Stein nach dir benannt. Er liegt in der Sonne./{n}. Zwei Schalen, ein Gedanke.
foe|{n}. Du bist mein strengster Lehrer. Leider./{n}. Ich harke jeden Morgen deinen Namen weg.
back|{d} Tage, {n}. Der Garten hat gefragt.
won|{n}, {p} Chips trug der Fluss zu dir. Er macht noch eine Biegung.
lost|Deine {p} Chips, {n}, sind jetzt ein kleiner Wasserfall.
du_fold|{n} weicht jedem Blatt aus, das fällt. Ich schüttle den Baum.
du_call|{n} folgt jedem Pfad. Ich muss nur auf dem echten bleiben.
du_raise|{n} schlägt viel ins Wasser. Es spritzt. Mehr nicht.
du_quiet|{n} spricht selten. Dann höre ich zu. Und gehe.
xmas|Ein Baum im Haus. Endlich sitzt jemand still mit euch.
silvester|Das Jahr geht. Es hat sich nicht umgedreht.
ostern|Das Ei und der Stein sehen gleich aus. Einer davon wartet besser.
halloween|Die Maske, die du jeden Tag trägst, ist die gute.
revenge|{n}. Der Fluss kommt zurück. Als Regen.
gloat|{n}. Der Kies trägt noch deine Spur vom letzten Mal.
ace|Eine Spitze ragt aus dem Nebel.
paired|Zwei Kraniche.
flush3|Drei Blätter vom selben Baum.
pot|Ein voller See. Er spiegelt sehr viele Gesichter.
split|Ein Pfirsich, zwei Hälften. Vollkommen.
place|{o}. Ein guter Ort, um woanders zu sein.
at_garden|Ein Garten. Verzeiht, ich muss diesen Stein kurz drehen.
at_ostern|Eine Wiese voller Eier. Der Hase kennt keine Ordnung. Beneidenswert.
long|{d} Hände. Ein Wimpernschlag für den Stein.
rebuy|{n} füllt den Becher neu. Achte diesmal auf den Rand.
bust|{n} geht mit leeren Händen. Jetzt sind sie frei.
byewin|Geh leicht, {n}, auch wenn die Taschen schwer sind.
byelose|{n}, du lässt nur Chips hier. Den Rest nimmst du mit.
@willi
greet|Willi mein Name. Mein Pferd parkt draußen. Mit Schloss./Der Sheriff ist weg, die Karten sind da. Los geht's!
idle|In Bottrop gibt es eine Halde, die sieht aus wie Arizona. Fast. Wenn man blinzelt./Mein Pferd hat 21 Gänge und eine Klingel./Ich hab mal ein Rodeo gewonnen. Auf dem Kirmesbullen. Vier Sekunden!/Bohnen am Lagerfeuer. Kennt ihr das? Ich auch nur aus der Dose./Mein Lasso liegt in der Reinigung./Ein Cowboy weint nicht. Er hat nur Staub im Auge.
tease|Hände hoch, {n}! Und jetzt die Chips rüberschieben!/Das war der große Zugüberfall, {n}!
grudge|{n}, wir sehen uns um zwölf! Vor dem Getränkemarkt!/Sattel ab, {n}! Das war mein bestes Pferd!
praise|{n}, du kriegst einen Stern an die Weste!/Junge, Junge, {n}! Das war Wildwest vom Feinsten!
allin|{n} setzt Haus, Hof und Büffel!/Zwölf Uhr mittags, {n}! Alle weg vom Fenster!
glad|Da glänzt was in der Pfanne!
sad|Kojotenfutter.
slow|Mein Pferd hat schon zweimal gegähnt!
caller|Du reitest mir hinterher wie die Eisenbahn!
raiser|Bei dir sitzt der Colt aber locker!
folder|{n}, du hängst den Hut ja schneller weg, als ich ihn aufsetz!
bluffed|{n}! Platzpatronen! Ich lieg im Staub wegen PLATZPATRONEN!
rich|{n}, dir gehört ja bald das ganze Tal!
poor|{n}, bleib im Sattel! Der Sattel ist alles, was du noch hast!
wear|{x}, Partner? In Bottrop bist du damit Bürgermeister!
raise|Ich werf noch ein Hufeisen drauf!/Sporen rein!
shove|Ich setz die Ranch! Und das Fahrradschloss!/Letzter Mann im Saloon! Alles!
call|Ich reit mit, Partner!/Zeig mir deine Fährte!
fold|Mein Hintern tut weh. Absteigen!/Nee, das ist Treibsand.
check|Ich polier den Stern.
win|Da reitet er in den Sonnenuntergang! Mit euren Chips!/Bohnen für alle!
lose|Vom Pferd gefallen. Vor Publikum./Das Fahrrad … ich mein, das Pferd ist weg!
nice|Partner, dir kauf ich ein Pferd ab!
mean|So redet man nicht mit einem Mann mit Hut!
retort|{n}, dein Mund ist schneller als dein Colt!/Vorsicht, {n}! Ich bin in Bottrop gefürchtet!
greetback|{n}! Bind dein Pferd neben meins!/Howdy, {n}! Staub abklopfen, hinsetzen!
think|Der Wind steht falsch. Oder richtig? Moment./Ich kau noch kurz drauf rum.
morning|Der Hahn hat gekräht. Das war mein Klingelton.
night|Am Lagerfeuer lügt es sich am schönsten.
hot|{n} hat heute einen goldenen Colt!
cold|Sogar die Geier sind schon weitergeflogen./Trockene Gegend. Kein Tropfen Glück.
badbeat|Von HINTEN! Er hat mich von HINTEN erwischt! Der River!/So was gibt es nicht mal in schlechten Western!
lucky|{n}, deine Kugel ist dreimal abgeprallt!/Das war ein Querschläger, {n}! Und trifft!
monster|{n}, das ist ja eine Stampede!/Heiliger Büffel, {n}!
hand|{n} hat {h} am Gürtel! Ich ergeb mich!
friend|{n}! Blutsbruder! Also, Ketchupbruder!/Da ist mein Partner {n}! Jetzt kann der Zug kommen!
rival|{n}. Mein Sheriffstern ist seit neulich weg. Zufall?/Schau an, {n}. Ich halt meine Satteltasche zu.
cheer|Yeehaw, {n}! Schieß ihnen die Hüte weg!
jeer|{n} gewinnt? Das Kartendeck ist doch vom Pferd getreten!
pal|{n}! Ich hab dir einen Kaktus mitgebracht! Vorsicht, der umarmt gern!/Partner {n}! Mit dir reit ich bis Gelsenkirchen!
foe|{n}! Dein Steckbrief hängt am Bahnhof Bottrop!/{n}. Diese Kneipe ist zu klein für uns zwei. Und das Klo erst!
back|{n}! {d} Tage in der Prärie! Hast du Bohnen übrig?
won|{n}, für die {p} Chips musste ich mein Pferd ohne Klingel reiten!
lost|{n}, mit deinen {p} Chips hab ich meinem Pferd neue Reifen gekauft!
du_fold|{n} reitet weg, wenn ich nur am Hut wackle. Also wackle ich!
du_call|{n} bleibt immer stehen. Da brauch ich echte Kugeln!
du_raise|{n} ballert in die Luft. Zählt mal mit, wer da noch Patronen hat!
du_quiet|{n} zieht selten. Wenn doch, lieg ich schon unterm Tisch!
xmas|Ich hab dem Pferd ein Geweih aufgesetzt. Es klingelt jetzt sogar!
silvester|Feuerwerk? In Texas heißt das „Dienstag“!
ostern|Ich hab die Eier mit dem Lasso gefangen!
halloween|Ich geh als Geisterreiter! Mit Rücklicht!
revenge|{n}! Ich hab seit letztem Mal vor dem Spiegel ziehen geübt! Er war schneller!
gloat|{n}! Hast du die Kugel vom letzten Mal schon raus?
ace|Ein Ass! Da ist der Sheriff!
paired|Zwei gleiche! Zwillingscolts!
flush3|Alles eine Farbe! Wie eine Büffelherde!
pot|DAS ist die Postkutsche, auf die ich warte!
split|Halbe Beute, halbe Strafe!
place|{o}! Gibt es hier einen Balken für mein Pferd?
at_pub|Das ist kein Saloon, das ist besser. Die Tür geht in beide Richtungen auf!
at_train|Ein Zug! Hände hoch! … Alte Gewohnheit. Fahrkarte hab ich.
long|{d} Hände im Sattel! Ich spür meinen Hintern nicht mehr!
rebuy|{n} lädt nach! So kenn ich meinen Partner!
bust|{n} ist erledigt! Hut ab! Und zudecken!
byewin|{n} reitet mit dem Gold davon! Hinterher! … Ach, ich hab ja einen Platten.
byelose|Kopf hoch, {n}! Auch Wild Bill hatte mal einen schlechten Tag!
@hans
greet|Guten Abend allerseits. Mein Platz ist der mit dem Kissen./So, Lesebrille für die Karten, Fernbrille für eure Gesichter.
idle|Ich hatte in elf Kneipen Hausverbot. Neun davon gibt es nicht mehr. Ich schon./Mein Skatbruder Erwin hat nie geblufft. Er hat auch nie gewonnen./Die besten Karten habe ich immer weggeworfen. Sagt mein Gedächtnis./Früher waren die Chips aus Holz. Da hat man Verluste noch gehört./Es gibt drei Sorten Spieler. Die dritte fällt mir gleich ein./Mein Arzt sagt, ich soll weniger sitzen. Beim Poker steht aber keiner.
tease|Den Zug hab ich schon 1977 gespielt, {n}. Da hatte ich noch Haare./Setz dich, {n}. Lektion eins war kostenlos. Das war Lektion zwei.
grudge|Erwischt, {n}. Mein Knie hat mich noch gewarnt./{n}, da hat der Fuchs selbst in der Falle geschlafen.
praise|{n}, wenn das der Erwin noch gesehen hätte!/Saubere Arbeit, {n}. Geduldig und dann zack.
allin|{n} setzt alles. Da hat jemand entweder gute Karten oder keinen Mietvertrag./Langsam, {n}. Man stirbt nur einmal pro Hand.
glad|Ach je. Damit kann ich ja gar nichts anfangen.
sad|Na also. Der alte Motor springt an.
slow|Wer lange überlegt, hat meistens etwas dazwischen.
caller|Ein Rat vom alten Mann: Neugier ist das teuerste Hobby.
raiser|Du trommelst viel. Trommeln sind innen hohl.
folder|{n}, wer nie nass wird, lernt nie schwimmen.
bluffed|{n}, mit so einem Gesicht hättest du 1980 in jeder Kneipe Hausverbot gekriegt. Ein Lob!
rich|Mit so einem Stapel, {n}, wird man gern leichtsinnig. Ich warte darauf.
poor|{n}, ein kleiner Stapel ist wie ein kurzes Streichholz. Zünd es im richtigen Moment.
wear|{n}, mit {w} hätte Erwin dich nicht am Tisch gelassen. Vor Neid.
raise|Na, dann wollen wir mal den Ofen anheizen./Ein alter Mann wird doch noch erhöhen dürfen.
shove|In meinem Alter kauft man keine grünen Bananen. Alles!/Das wird entweder eine Geschichte oder eine Lehre.
call|Ich begleite dich ein Stück, hab ja nichts vor./Zeig mal her, Kindchen.
fold|Diese Karten hab ich schon 1974 nicht gemocht./Man muss auch gehen können.
check|Ich hör erst mal zu.
win|Das Knie hat es gewusst!/Hat jemand mitgeschrieben? Nein? Schade.
lose|Tja. Auch der beste Dachdecker fällt mal vom Dach./Das wird teurer als Erwins Hochzeit.
nice|Gute Kinderstube. Das sieht man heute selten.
mean|Junger Mensch, ich bin schon von Besseren beleidigt worden.
retort|{n}, ich hab Socken, die sind älter als deine Strategie./Red du nur, {n}. Ich hab das Hörgerät leiser gestellt.
greetback|Ah, {n}. Hast du geübt? Man sieht noch nichts./{n}! Setz dich zu mir, da lernst du was.
think|Moment. Das hatte ich schon mal. 1986, glaube ich. Oder war das der Film?/Lass den alten Mann mal in Ruhe rechnen.
morning|Der Kaffee ist stark, das Blatt noch nicht.
night|Früher ging es um diese Zeit erst los. Heute geht mein Rücken los.
hot|{n} läuft wie Erwins alter Diesel. Laut, aber läuft.
cold|Kenn ich. 1991 ging das drei Monate so./Geduld. Nach dem Regen kommen die Schnecken. Und dann die Sonne.
badbeat|Sapperlot! Und ich hatte schon angefangen, sie zu stapeln!/In fünfzig Jahren hab ich das dreimal erlebt. Zweimal davon heute.
lucky|{n}, Glück ist auch ein Talent. Nur keins, auf das man sich verlässt./So was nannte man früher „mehr Dusel als Kaiser“, {n}.
monster|{n}, das hab ich zuletzt gesehen, da war der Euro noch eine Mark!/Vor so einer Hand, {n}, zieh ich die Mütze.
hand|{h}. {n}, erzähl das deinen Enkeln. Und lass das mit dem Glück weg.
friend|{n}. Mit dir kann man noch vernünftig schweigen./Da bist du ja, {n}! Der Stuhl war schon ganz einsam.
rival|{n}. Ich zähl heute nach jeder Hand meine Chips. Und meine Finger./Aha, {n}. Heute aber ohne Prospekte.
cheer|So ist es recht, {n}! Der Alte hat es dir ja gezeigt.
jeer|{n}? Auch ein morscher Ast trägt mal einen Apfel.
pal|{n}, mein bestes Pferd im Stall! Heute zeig ich dir den Trick mit dem Husten./Na, {n}! Ich hab dir Erwins alten Stuhl freigehalten. Das will was heißen.
foe|{n}. Aus dir hab ich einen guten Spieler gemacht. Mein größter Fehler./So, {n}. Heute gibt es keine Tipps vom alten Fuchs.
back|{d} Tage, {n}! In meinem Alter ist das ein Wagnis!
won|{n}, die {p} Chips verbuch ich unter Lehrgeld. Nur war ich der Schüler.
lost|{n}, deine {p} Chips waren teurer Unterricht. Hast du was gelernt?
du_fold|{n} gibt nach, wenn man fest genug schaut. Das hab ich nicht verraten, das hab ich genutzt.
du_call|{n} will jede Karte sehen. Bei so einem Gast zeigt man nur gute Ware.
du_raise|{n} setzt oft und gern. Wer so oft schießt, trifft auch mal daneben.
du_quiet|Wenn {n} mal den Mund aufmacht, hol ich meinen Mantel.
xmas|Unterm Baum haben wir immer um Nüsse gespielt. Ich hatte im Januar noch welche.
silvester|Neunzehnhundertvierundsiebzig war ein guter Jahrgang. Dieses Jahr wird auch noch was.
ostern|Der alte Fuchs und der Osterhase kennen sich. Wir reden nicht drüber.
halloween|Zu meiner Zeit hat man sich nicht verkleidet. Man ist einfach alt geworden.
revenge|{n}! Ein alter Fuchs vergisst drei Dinge. Das letzte Mal gehört nicht dazu.
gloat|{n}. Und, letzte Lektion verdaut?
ace|Ein Ass. Jetzt guckt mal, wer plötzlich gerade sitzt.
paired|Ein Paar auf dem Tisch. Da werden ruhige Leute noch ruhiger.
flush3|Drei von einer Sorte. Da hab ich 1988 ein Auto verloren.
pot|Für so einen Pot hätte Erwin sein Gebiss gesetzt. Hat er auch.
split|Geteilt. So bleibt man befreundet.
place|{o}. Hier hatte ich noch kein Hausverbot. Noch nicht.
at_pub|Die Kneipe! Dritter Balken links, da steht mein Name. Und „raus“.
at_final|Das Weltfinale. Dafür hab ich fünfzig Jahre gebraucht. Und zwei Knie.
long|{d} Hände. Das ist kein Abend mehr, das ist eine Rente.
rebuy|{n} kauft nach. Na gut. Aber diesmal erst denken, dann setzen.
bust|{n} ist raus. Kopf hoch, das war kein Untergang, das war Unterricht.
byewin|{n} geht, solange es schön ist. Das hat mir keiner beigebracht.
byelose|Bis zum nächsten Mal, {n}. Und schreib dir auf, was schiefging. Nur eine Sache.
@falk
greet|Guten Abend. Heute ohne Anwesenheitsliste, aber mit Signifikanzniveau./Setzen Sie sich zufällig hin. Das vermeidet Verzerrungen.
idle|Wer im Mittel gut spielt, kann trotzdem eine grauenhafte Varianz haben./Ein Histogramm mit zu wenigen Klassen verbirgt mehr, als es zeigt./Korrelation von Pech und schlechten Calls: überraschend hoch./Der wahre Parameter ist fest. Nur wir schwanken./Mit genug Daten wird alles signifikant. Auch das Unwichtige./Fragen Sie nie nach der Wahrscheinlichkeit einer einzelnen Hypothese. Außer Sie sind Bayesianer.
tease|{n}, Ihr Schätzer war leider nicht erwartungstreu./Der Test war einseitig, {n}. Zu meinen Gunsten.
grudge|{n}, das liegt außerhalb jedes vernünftigen Intervalls!/Eine Stichprobe vom Umfang eins, {n}. Das beweist gar nichts. Leider kostet es.
praise|Hervorragende Schätzung, {n}. Kleiner Standardfehler!/{n}, das war effizient im Sinne der Statistik. Mehr Lob habe ich nicht.
allin|{n} maximiert die Likelihood! Oder das Risiko./Alles auf einen einzigen Datenpunkt, {n}?
glad|Die Teststatistik wird größer. Sehr erfreulich.
sad|Die Daten widersprechen meiner Hypothese.
slow|Sie dürfen auch die Formelsammlung benutzen.
caller|Sie behalten jede Nullhypothese bei, egal was kommt.
raiser|Ihre Einsätze sind stark autokorreliert.
folder|{n}, fehlende Werte sind auch eine Information.
bluffed|{n}, ich habe eine wahre Alternative verworfen. Oder umgekehrt. Jedenfalls teuer.
rich|{n}, Ihr Stapel verzerrt das arithmetische Mittel. Ich nehme ab jetzt den Median.
poor|{n}, Ihr Konfidenzintervall enthält inzwischen die Null.
wear|{x}, {n}. Bei dieser Ausprägung war die Häufigkeit bisher null.
raise|p-Wert gesunken, Einsatz gestiegen./Ich erhöhe den Stichprobenumfang. An Chips.
shove|Zentraler Grenzwertsatz? Keine Zeit. Alles!/Ich verwerfe mit Nachdruck. All-in!
call|Ich sammle noch eine Beobachtung./Das Ergebnis ist grenzwertig. Ich gehe mit.
fold|Kein Befund. Ich lege ab./Ich breche den Versuch vorzeitig ab.
check|Der Umfang der Stichprobe reicht noch nicht.
win|Was zu schätzen war!/Die Theorie hat funktioniert. Das kommt vor.
lose|Ein Ereignis mit kleiner Wahrscheinlichkeit. Es gibt sie also wirklich./Das war der Standardfehler. Meiner.
nice|Positive Rückmeldung. Ich runde auf.
mean|Ihre Kritik ist zur Kenntnis genommen und als Störterm verbucht.
retort|{n}, Behauptungen ohne Streuungsmaß akzeptiere ich nicht./Haben Sie das getestet, {n}, oder fühlen Sie das nur?
greetback|Guten Abend, {n}. Meine Stichprobe wächst./{n}! Schön. Jetzt sind wir genug für einen Test.
think|Einen Moment. Ich standardisiere kurz./Unter der Nullhypothese … nein. Oder doch.
morning|Guten Morgen. Die Aufmerksamkeit ist um diese Zeit annähernd normalverteilt. Um null.
night|Zu später Stunde wächst die Varianz. Bei allen.
hot|{n} gewinnt in Serie. Ich warte auf die Regression zur Mitte.
cold|Vier Misserfolge. Geometrisch verteilt, praktisch schmerzhaft./Das gleicht sich aus. Asymptotisch.
badbeat|Das war ein Fünf-Sigma-Ereignis!/Bedingt auf alle Informationen hatte ich gewonnen. Unbedingt nicht.
lucky|{n}, das war Zufall. Und Zufall ist mein Beruf./Statistisch bewundernswert falsch gespielt, {n}.
monster|{n}, das liegt am äußersten Rand der Verteilung. Dort ist es offenbar schön./So einen Ausreißer entfernt man nicht, {n}. Den publiziert man.
hand|{h}, {n}. Günstige durch mögliche Fälle: sehr wenig durch sehr viel.
friend|{n}! Mit Ihnen streite ich am liebsten über Kausalität./Lieber {n}, setzen wir uns zusammen. Das erhöht die Teststärke.
rival|{n}. Ich habe Ihre Rechnung nachgeprüft. Zweimal./Ah, {n}. Haben Sie heute die Freiheitsgrade dabei?
cheer|Sehr schön, {n}! Hoch signifikant!
jeer|{n} gewinnt. Ein klarer Fall von Überanpassung.
pal|{n}! Mit Ihnen am Tisch steigt mein Erwartungswert. Zumindest an guter Laune./Schön, {n}. Wir sind positiv korreliert.
foe|{n}. Zu Ihnen habe ich inzwischen eine sehr enge A-priori-Verteilung./{n}. Ich habe Sie geschätzt. Als Parameter.
back|{d} Tage ohne Messwert, {n}. Ich musste interpolieren.
won|{n}, die {p} Chips bleiben im Datensatz. Man löscht keine Ausreißer.
lost|{n}, Ihre {p} Chips haben meine Regressionsgerade deutlich angehoben.
du_fold|{n} steigt bei Druck überzufällig oft aus. Ich nutze das. Signifikant.
du_call|Die Call-Rate von {n} liegt nahe eins. Bluffs haben dort keine Teststärke.
du_raise|Bei {n} ist der Anteil an Rauschen hoch. Ich gewichte die Einsätze herunter.
du_quiet|Erhöht {n}, ist die Trefferquote fast perfekt. Ich verwerfe meine Hand.
xmas|Die Zahl der Geschenke ist Poisson-verteilt. Ich hoffe auf ein großes Lambda.
silvester|Gute Vorsätze: hohe Ausgangswerte, starker negativer Trend.
ostern|Eier suchen ist Ziehen ohne Zurücklegen.
halloween|Nichts ist gruseliger als eine Kurve mit abgeschnittener Achse.
revenge|{n}. Heute wiederhole ich das Experiment. Replikation ist wichtig!
gloat|{n}. Das letzte Ergebnis war robust. Prüfen wir es erneut.
ace|Ein Ass. Bitte aktualisieren Sie Ihre A-posteriori-Wahrscheinlichkeiten.
paired|Ein gepaartes Board. Und kein t-Test in Sicht.
flush3|Drei gleiche Farben. Zufall? Ja. Trotzdem bemerkenswert.
pot|Bei diesem Pot lohnt sich eine Poweranalyse.
split|Ein symmetrisches Ergebnis. Entzückend.
place|{o}. Die Störvariablen sind hier leider unkontrolliert.
at_hall|Das Stadtturnier. Endlich eine ordentliche Grundgesamtheit.
at_casino|Ein Casino. Das Gesetz der großen Zahlen hat hier sogar einen Türsteher.
long|{d} Hände! Ab 30 darf man ja bekanntlich approximieren.
rebuy|{n} zieht mit Zurücklegen. Methodisch sauber.
bust|{n} hat das Minimum des Wertebereichs erreicht.
byewin|Gutes Ergebnis, {n}. Bitte nicht extrapolieren.
byelose|Ein einzelner Abend ist nur ein Datenpunkt, {n}. Kommen Sie wieder.
@kern
greet|Guten Abend. Wir beginnen mit der Annahme, dass alle rational sind. Mal sehen, wie lange./Nehmen Sie Platz. Der Eintritt ist versunkene Kosten.
idle|Warum hält jemand eine schlechte Hand? Ein Fall für die Verhaltensökonomik./Der Geber ist exogen. Hoffe ich./Wenn alle bluffen, blufft keiner. Ein Gleichgewicht in gemischten Strategien./Man müsste diesen Abend zweimal erleben. Einmal mit und einmal ohne Ass./Vertrauen ist gut für das Wachstum. Am Tisch ist es teuer./Regression auf Glück: R-Quadrat fast eins.
tease|{n}, die unsichtbare Hand hat Ihnen in den Stapel gegriffen./Moral Hazard, {n}. Sie haben zu viel riskiert, weil Sie sich sicher fühlten.
grudge|{n}, das war Trittbrettfahren auf meinem Einsatz!/Ein negativer externer Effekt, {n}. Und niemand entschädigt mich.
praise|Pareto-optimal, {n}. Also: für Sie./{n}, das war eine saubere Identifikation meiner Schwäche.
allin|{n} kennt offenbar keine Budgetrestriktion./{n}, Risikofreude ist eine Präferenz. Keine Strategie.
glad|Die Nachfrage nach meiner Hand steigt soeben.
sad|Fehlspezifiziert. Von der ersten Karte an.
slow|Denken Sie an die Opportunitätskosten der Zeit. Unserer Zeit.
caller|Ihre Nachfrage ist vollkommen unelastisch.
raiser|Ein Signal, das jeder senden kann, sagt nichts.
folder|{n}, Sparen ist löblich. Aber wer trägt dann die Konjunktur?
bluffed|{n}, adverse Selektion! Nur die schlechten Hände wurden so teuer verkauft!
rich|{n}, bei dieser Marktmacht müsste man Sie eigentlich regulieren.
poor|{n}, Ihr Kapitalstock ist vollständig abgeschrieben.
wear|{n}, was sagt uns {x}? Offenbarte Präferenz, nehme ich an.
raise|Der Grenznutzen übersteigt die Grenzkosten. Erhöhung./Ich schaffe Anreize.
shove|Alles. Der Effekt ist groß, der Schätzer konsistent!/Eine einmalige Investition mit positivem Kapitalwert!
call|Ich zahle für Information. Der Preis ist angemessen./Marginal lohnend. Ich gehe mit.
fold|Versunkene Kosten ignoriert man. Ich steige aus./Der Kapitalwert ist negativ.
check|Ich beobachte zunächst die Kontrollgruppe.
win|Der Markt hat gesprochen. Zu mir./Ein kausaler Effekt meiner Karten auf Ihren Stapel!
lose|Eine Fehlallokation. Meiner Chips./Das war im Modell nicht vorgesehen. Also ändern wir das Modell.
nice|Ein öffentliches Gut, diese Freundlichkeit. Meist unterversorgt.
mean|Billiges Gerede, sagt die Spieltheorie. Zu Recht.
retort|{n}, Sie verwechseln Ursache und Wirkung./Ein interessantes Argument, {n}. Haben Sie auch Daten?
greetback|Guten Abend, {n}. Angebot trifft Nachfrage./{n}. Schön, dass Ihre Opportunitätskosten heute niedrig sind.
think|Halten wir alles andere konstant …/Was wäre das Kontrafaktische? Ah. Unschön.
morning|Guten Morgen. Wer jetzt schon spielt, hat eine hohe Zeitpräferenz.
night|Mit jeder Stunde sinkt der Grenznutzen des Wachbleibens.
hot|{n} gewinnt in Serie. Ist das Können, oder fehlt mir eine Variable?
cold|Eine Rezession. Mit Aussicht auf Erholung im dritten Quartal./Mein Schock ist offenbar persistent.
badbeat|Ein Schock, den kein Modell der Welt vorhergesehen hätte!/Ex ante richtig. Ex post … ex post schweigen wir.
lucky|{n}, das war ein Windfall Profit./Kein Können, {n}. Aber ein schönes natürliches Experiment.
monster|{n}, diese Ausstattung verletzt jede Verteilungsgerechtigkeit./Ein positiver Angebotsschock, {n}!
hand|{n} mit {h}. Der Wohlfahrtsgewinn ist sehr einseitig verteilt.
friend|{n}! Kommen Sie, wir streiten ein wenig über Schätzer./Geschätzter {n}. Mit Ihnen ist Kooperation eine dominante Strategie.
rival|{n}. Ihre Geschichten sind spannend. Aber sind sie auch identifiziert?/Ah, {n}. Viel Fantasie, keine Kontrollgruppe.
cheer|Verdient, {n}. Und, wichtiger noch, erklärbar.
jeer|{n} gewinnt. Endogenität, wohin man schaut.
pal|{n}! Eine wiederholte Interaktion mit stets positiver Auszahlung./Setzen Sie sich, {n}. Unser Vertrauen ist ein stabiles Gleichgewicht.
foe|{n}. In diesem Spiel ist „Wie du mir, so ich dir“ die beste Antwort./{n}. Ich habe Ihre Reputation eingepreist.
back|{d} Tage Abwesenheit, {n}. Ein klarer Selektionseffekt.
won|{n}, die {p} Chips waren ein Transfer ohne Gegenleistung.
lost|{n}, Ihre {p} Chips haben eine ordentliche Rendite erzielt. Bei mir.
du_fold|{n} ist stark risikoavers. Ich passe die Preise nach oben an.
du_call|{n} zahlt jeden Preis. Dann verkaufe ich nur noch Qualität.
du_raise|Die Signale von {n} sind entwertet. Inflation, würde ich sagen.
du_quiet|{n} sendet selten ein Signal. Aber es ist kostspielig, also glaubwürdig.
xmas|Schenken vernichtet laut Theorie Wohlfahrt. Ich nehme trotzdem gern etwas.
silvester|Vorsätze sind ein Problem der Zeitinkonsistenz.
ostern|Alle Eier in einem Korb? Diversifizieren Sie, bitte.
halloween|Süßes oder Saures. Ein Ultimatumspiel an der Haustür.
revenge|{n}. Ich habe meine Erwartungen seit letztem Mal angepasst. Rational.
gloat|{n}. Sie investieren also erneut. Ich begrüße den Kapitalzufluss.
ace|Ein Ass. Die Information ist nun öffentlich.
paired|Zwei gleiche. Substitute.
flush3|Drei von einer Farbe. Das nenne ich Konzentration am Markt.
pot|Bei diesem Volumen wird die Zentralbank nervös.
split|Eine faire Teilung. In Laborexperimenten häufiger als am Pokertisch.
place|{o}. Der Standort hat sicher einen Effekt. Nur welchen?
at_kitchen|Ein Küchentisch. Haushaltsökonomik im wörtlichen Sinn.
at_xmas|Weihnachtsmarkt. Vollkommener Wettbewerb unter Glühweinständen? Leider nein.
long|{d} Hände. Langsam nähern wir uns dem Steady State.
rebuy|{n} schießt Kapital nach. Hoffentlich keine Eskalation des Commitments.
bust|{n} verlässt den Markt. Schöpferische Zerstörung.
byewin|Sie realisieren Ihre Gewinne, {n}. Lehrbuchhaft.
byelose|Versunkene Kosten, {n}. Schauen Sie nach vorn, nicht zurück.
@leo
greet|Ein Tisch, ein Dutzend Geheimnisse und schlechtes Licht. Perfekt./Henry Vale. Ja, der mit dem Buch. Nein, nicht das. Das andere.
idle|Seite eins ist fertig. Seit vier Jahren./Ich habe heute einen Mann im Zug beobachtet. Er hat nichts getan. SEHR verdächtig./Meine Leserin aus Wien schreibt, der Täter war zu nett. Das war der Trick!/Jeder Mord beginnt mit einem Satz wie: „Ach, einer geht noch.“/Ich trage immer ein Notizbuch bei mir. Es ist leer. Aber es wirkt./Wie buchstabiert man „Strychnin“? Nur aus Interesse. Fürs Buch!
tease|{n}, du hast den Brief unter der Tür übersehen./Kapitel drei, {n}: Das Opfer lächelt noch.
grudge|{n}, ich gebe dir im Buch einen schrecklichen Vornamen./So geht mein Held nicht unter, {n}! Es gibt einen zweiten Band!
praise|{n}, das war ein Schluss, wie ihn sich jeder Lektor wünscht./Spannend bis zur letzten Karte, {n}!
allin|{n} geht allein in den Keller. Warum gehen sie IMMER in den Keller?/{n} setzt alles auf eine Karte. Das ist mein Klappentext!
glad|Aha! Der Schlüssel zum Arbeitszimmer!
sad|Ein loser Faden ohne Pullover.
slow|Der Leser blättert schon vor.
caller|Du willst immer wissen, wer es war. Beste Leser, schlechteste Spieler.
raiser|Drei Explosionen in Kapitel eins. Wohin willst du dich da noch steigern?
folder|{n} war wieder nicht am Tatort. Genau das macht mir Sorgen.
bluffed|{n}, ein falscher Bart! Und ich hab die Nase bewundert!
rich|{n}, so viel Erbe, so viele traurige Verwandte.
poor|{n}, der verarmte Adlige. Der war es bei mir schon zweimal.
wear|„Am Tatort fand man nur {v}.“ Danke, {n}, das ist mein Prolog!
raise|Ich erhöhe die Spannung./Die Handlung braucht Tempo.
shove|Letztes Kapitel! Alles!/Der Vorhang fällt. All-in.
call|Ich blättere noch eine Seite um./Ein guter Detektiv geht mit.
fold|Diese Seite reiße ich raus./Der Plot hat ein Loch.
check|Drei Punkte … und dann nichts.
win|Und da legte er lächelnd die Karten hin. Ende./Mein Verleger würde weinen. Vor Glück!
lose|So habe ich das nicht geschrieben./Der Held stolpert. Das macht ihn sympathisch. Teuer sympathisch.
nice|Du kommst in die Danksagung. Seite 312.
mean|Notiert. Du stirbst schon in Kapitel zwei.
retort|{n}, deine Dialoge sind schwach. Wer schreibt dir die?/Vorsicht, {n}. Ich habe einen Bleistift und keine Skrupel.
greetback|{n}. Der letzte Gast ist eingetroffen. Die Tür fällt ins Schloss./{n}, wo warst du gestern zwischen acht und neun?
think|Wer profitiert davon? Cui bono?/Der Butler … nein. Es ist nie der Butler. Oder?
morning|Autoren stehen um fünf auf und schreiben. Behaupten sie.
night|Nachts klingt jede Treppe schuldig.
hot|{n} ist nicht zu stoppen. So reden sie in Kapitel elf auch.
cold|Schreibblockade. Jetzt auch in den Karten./Die Figuren gehorchen mir nicht mehr.
badbeat|DAS hätte mir jede Lektorin gestrichen!/Eine Leiche, die aufsteht und gewinnt! Billig! Und so teuer!
lucky|{n}, der Zufall als Täter. Das verzeiht kein Leser./Unlogisch, {n}! Völlig unlogisch! Darf ich es verwenden?
monster|{n}, das ist kein Plot-Twist, das ist ein Erdbeben!/Diese Hand, {n}, bekommt ein eigenes Kapitel.
hand|{n} hat {h}. Und die Uhr schlug Mitternacht.
friend|{n}. Ein Rätsel in jeder Zeile. Ich liebe es./Setz dich, {n}. Ich frage nichts. Fast nichts.
rival|{n}. Der Kritiker. In der ersten Reihe./Oh, {n}. Wer jeden Zauber erklärt, hat nie geträumt.
cheer|{n}! Der Liebling der Leser!
jeer|{n} gewinnt. Unglaubwürdiges Ende. Zwei Sterne.
pal|{n}! Du überlebst das ganze Buch! Das habe ich noch niemandem versprochen!/Mein Lieblingscharakter ist da! Setz dich, {n}!
foe|{n}. Ich habe dich im neuen Band vergiftet. Dreimal. Aus Versehen./{n}. Der Schurke betritt den Raum. Die Kerzen flackern.
back|Verschollen seit {d} Tagen, {n}! Ich hatte schon die Suchtrupp-Szene fertig!
won|{n}, wegen der {p} Chips musste mein Held Taxi fahren statt Oldtimer.
lost|{n}, deine {p} Chips finanzieren Kapitel 13. Du wirst darin erwähnt. Kurz.
du_fold|{n} rennt, sobald die Tür knarrt. Ich öle sie ab jetzt nicht mehr.
du_call|{n} liest immer bis zur letzten Seite. Da muss der Schluss stimmen.
du_raise|{n} macht aus jeder Mücke einen Mordfall. Ich glaube kein Wort mehr.
du_quiet|Wenn {n} flüstert, hört die ganze Villa zu. Ich auch.
xmas|Eingeschneit, sechs Gäste, ein Kamin. Fehlt nur die Leiche. Frohes Fest!
silvester|Um Mitternacht hört niemand den Schuss. Nur so eine Idee.
ostern|Ich suche keine Eier. Ich suche Hinweise. Oh, ein Ei!
halloween|Endlich passt die Beleuchtung zu meinem Kontostand.
revenge|{n}. Band zwei heißt: „Die Rückkehr“. Rate, wer zurückkehrt.
gloat|{n}! Das Opfer kehrt immer an den Tatort zurück. Oder war es der Täter?
ace|Ein Ass liegt offen da. Zu offensichtlich.
paired|Zwillinge! Der älteste Trick im Krimi.
flush3|Drei rote Heringe. Oder schwarze. Je nach Licht.
pot|Für diese Summe hat man in Kapitel sechs den Onkel gestoßen.
split|Zwei Täter, ein Motiv. Klassiker.
place|{o}. Hier könnte jemand spurlos verschwinden. Wunderbar!
at_train|Ein Nachtzug, fremde Reisende, Schnee. Mehr braucht ein Krimi nicht!
at_halloween|Ein Geisterhaus! Hier schreibe ich endlich Seite zwei!
long|{d} Hände. Das ist kein Roman mehr, das ist eine Reihe.
rebuy|{n} ist zurück! Im Krimi waren die Totgeglaubten immer die Besten.
bust|{n} ist raus. Kreide, bitte.
byewin|{n} verschwindet in der Nacht. Mit dem Geld. Verdammt, das ist gut!
byelose|Ein offenes Ende, {n}. Die sind die besten.
@vera
greet|Ihr habt die Tür offen gelassen. Danke./Neue Karten? Gut. Die alten kannten mich.
idle|Letzte Woche war ich Zahnärztin. Die Leute reden viel mit offenem Mund./Dieses Glas stand vorhin links./In Prag regnet es gerade. Fragt nicht, woher ich das weiß./Ich habe vier Koffer. Keiner davon gehört mir./Wer keine Fragen stellt, bekommt manchmal eine Antwort.
tease|Schau unter dein Glas, {n}. Da steht, dass ich gewinne./{n}. Dein linker Daumen redet zu viel.
grudge|{n}. Das hat jemand bemerkt. Ich./Ich lösche dich nicht, {n}. Ich archiviere dich.
praise|{n}. Du hast Talent. Sag es niemandem./Unauffällig, {n}. Das ist mein höchstes Lob.
allin|{n}. Bist du sicher, dass das deine Idee war?/Alle Lichter an, {n}. Mutig. Oder müde.
glad|Hm. Wie besprochen.
sad|Hm. Wie besprochen.
slow|Die Antwort steht nicht auf der Karte.
caller|Wer jeder Spur folgt, landet irgendwann bei mir.
raiser|So viele Türen, die du zuschlägst. Welche war offen?
folder|{n} geht, bevor es interessant wird. Kluger Instinkt.
bluffed|{n}. Ich habe es gesehen und dir geglaubt. Das war ein Fehler. Kommt nicht mehr vor.
rich|{n}. Zähl leise. Man hört es bis zur Garderobe.
poor|{n}. Leere Taschen, schnelle Beine. Auch ein Vorteil.
wear|{n}, {e} hat dich verraten. Schon an der Tür.
raise|Höher./Ich kenne den Preis. Ich zahle ihn./Eine Zeile fehlt noch. So.
shove|Alles. Der Wagen wartet./Ich habe nie verloren. Offiziell.
call|Erzähl weiter./Ich will das Ende sehen./Bleib ruhig sitzen.
fold|Falsche Adresse./Zu viele Augen./Verbrannt.
check|Du zuerst./Still.
win|Danke. Ich war nie hier./Wie im Bericht./Das wusste ich vor dir.
lose|Eintrag gelöscht./Gut. Jetzt kenne ich dich./Das bleibt unter uns.
nice|Schöne Geste. Wer hat dich geschickt?/Ich mag dich. Das ist ungünstig.
mean|Man hat mir schon Schlimmeres gesagt. In elf Sprachen./Merk dir diesen Moment. Ich tue es.
retort|{n}, an deiner Stelle würde ich die Jacke wechseln./Du weißt nicht, mit wem du redest, {n}. Gut so.
greetback|{n}. Neuer Name? Steht dir./Setz dich, {n}. Nicht ans Fenster.
think|Drei Ausgänge. Zwei davon sind Karten./Moment. Jemand lügt.
morning|Um diese Zeit wechseln sie die Wachen.
night|Der Mond ist zu hell für ehrliche Leute.
hot|{n}. Einmal Zufall, zweimal Können, dreimal Akte.
myhot|Drei. Ich sollte jetzt verlieren. Ich tue es nicht.
cold|Ein Muster. Es gefällt mir nicht.
badbeat|Das stand in keinem Dossier.
lucky|{n}. Wer dir hilft, will etwas dafür.
monster|{n}. So eine Hand hat man nicht zufällig. Fast nie.
hand|{n}, {h}. Ich hatte einen anderen Umschlag.
friend|{n}. Heute benutze ich meinen echten Lieblingsnamen.
rival|{n}. Der Papagei hat geredet. Ich weiß alles.
cheer|{n}. Gut. Jetzt langsam zum Ausgang.
jeer|{n}. Auch ein schlechtes Schloss geht mal auf.
pal|{n}. Ich habe umgeparkt. Für dich.
foe|{n}. Dein Foto hängt noch. Nur der Dartpfeil ist neu.
back|{n}. {d} Tage. Dein Bart war falsch. Oder gar keiner. Ich habe dich erkannt.
won|{n}. {p} Chips. Es war Absicht. Das sage ich jedes Mal.
lost|{n}. Von deinen {p} Chips lebt jetzt jemand in Lissabon. Sehr gut.
du_fold|{n} geht, wenn ich den Stuhl rücke. Ich rücke öfter.
du_call|{n} lässt sich nicht wegschicken. Dann nur noch echte Papiere.
du_raise|Bei {n} blinkt alles. Das meiste ist Ablenkung.
du_quiet|{n} spricht selten. Dann ist es ein Befehl. Ich gehe.
xmas|Im Schnee sieht man jede Spur. Ich bin geflogen.
silvester|Zwölf Schläge. Nach dem siebten bin ich weg.
ostern|Unter dem dritten Strauch liegt kein Ei. Nicht anfassen.
halloween|Alle tragen Masken. Endlich sind wir ehrlich.
revenge|{n}. Ich habe die Nacht damals noch einmal durchgesehen. Bild für Bild.
gloat|{n}. Du bist zurückgekommen. Das tun nicht viele.
ace|Da ist es. Fragt, wer es dort hingelegt hat.
paired|Zwei gleiche. Einer davon ist falsch.
flush3|Drei Signale. Eines fehlt noch.
pot|Für diese Summe wechseln Leute die Seite.
split|Halb. Wie vereinbart.
place|{o}. Hier war ich nie. Der Tresen kennt mich trotzdem.
at_train|Der Nachtzug. Abteil neun, bitte. Ich war immer in Abteil neun.
at_penthouse|Penthouse. Zwei Kameras, ein Notausgang. Schöne Aussicht.
long|{d} Hände. So lange war ich noch nie dieselbe Person.
rebuy|{n}. Ein zweites Leben. Ich hatte sieben.
bust|{n} ist weg. Niemand hat etwas gesehen.
byewin|Geh jetzt, {n}. Mit Gewinn. Nicht umdrehen.
byelose|{n}. Du verlierst nur Chips. Das ist die gute Art.
@kalle
greet|Moin zusammen! Schuhe abputzen, Handys weg, Karten her!/Kalle ist hinterm Tresen! Also gleich da. Also jetzt da!
idle|Der Flipper ist kaputt, der Koch ist kaputt, ich bin super drauf!/Wir haben drei Sorten Bier: kalt, warm und alle./Meine Schwester sagt, ich soll mal lüften. Das IST gelüftet!/Der Stammtisch streitet seit 2009, wer dran ist mit Zahlen./Ich hab ein Schild gemalt: „Nicht auf dem Tresen tanzen“. Seitdem tanzen alle auf dem Tresen./Erdnüsse sind gratis. Durst kostet.
tease|{n}, der Wirt gewinnt immer! Steht so auf der Karte, ganz klein!/Das macht zwölf fuffzig, {n}! Plus deine Chips!
grudge|{n}, du kriegst ab jetzt nur noch das Glas mit dem Sprung!/Zapfhahn zu für {n}! Für mindestens fünf Minuten!
praise|{n}, dein Bild kommt auch an die Wand! Neben das Klo, aber immerhin!/Mensch, {n}! Da wackelt ja die Theke!
allin|{n} setzt den ganzen Deckel!/Ruhe im Laden! {n} macht ernst!
glad|HOPP! Das läuft ja wie frisch gezapft!
sad|Das ist ja nur Schaum.
slow|Sag Bescheid, ich stell solange die Stühle hoch!
caller|Du bleibst immer bis zum Schluss! So Gäste lob ich mir!
raiser|Du machst mir die Preise kaputt!
folder|{n}, du nippst ja nur!
bluffed|{n}, das war alkoholfrei! Und ich bin besoffen reingefallen!
rich|{n}, da passt ja kein Bierdeckel mehr dazwischen!
poor|{n}, bei Ebbe gibt es bei uns Leitungswasser. Mit Zitrone!
wear|{x}! {n}, damit darfst du sofort hinter den Tresen!
raise|Ich leg noch ein Fässchen drauf!/Einen Doppelten!
shove|Ich setz die Kneipe! Und die Schwester!/Fass auf! Alles raus!
call|Ich trink mit!/Einer geht noch rein!
fold|Das Zeug ist abgestanden./Ich muss eh kurz in den Keller.
check|Ich polier das Glas.
win|FREIBIER! … für mich!/Neunzehn Jahre Mitarbeiter des Monats! Und DARUM!
lose|Das zieh ich mir vom Gehalt ab. Ich bin ja der Chef./Jetzt muss ich die Erdnüsse doch berechnen.
nice|Du kriegst den Hocker, der nicht wackelt!
mean|Da vorne ist die Tür! Sie klemmt, aber da ist sie!
retort|{n}, sonst sitzt du draußen bei den Fahrrädern!/Bei mir wird nicht gemeckert, {n}! Nur gezahlt!
greetback|{n}! Das Übliche? Kommt sofort! Was war noch mal dein Übliches?/Ach, {n}! Deckel von letzter Woche hast du dabei?
think|Moment, ich rechne im Bierdeckel./Da brauch ich erst einen Schluck. Wasser. Ehrlich!
morning|Um die Zeit wische ich sonst. Und ihr spielt. Schön eigentlich!
night|Sperrstunde! Tür zu! Wir spielen weiter!
hot|{n} hat heute Heimspiel! In MEINEM Laden!
myhot|Drei Runden! Der Wirt gibt keinen aus!
cold|Die Kasse klemmt und die Karten auch./So wenig war hier seit Aschermittwoch nicht los.
badbeat|Das ist ja, als ob einem das Tablett umkippt! Mit VOLLEN Gläsern!/Wer hat hier die Karten gepanscht?!
lucky|{n}, der Dusel wird dir extra berechnet!/Mit SO einem Blatt, {n}! Das nimmt nicht mal der Bierdeckelsammler!
monster|{n}, das ist der ganze Schankraum!/Kinder, {n} hat den Hauptgewinn! Und ich hab nur Erdnüsse!
hand|{h}! {n}, da läut ich die Schiffsglocke!
friend|{n}! Dein Eierlikör steht schon kalt!/Da ist {n}! Heute ist die Bude voll genug!
rival|{n}! Ich hab die Löffel gezählt. Heute zähl ich sie wieder./Ach nee, {n}. Mein Sparschwein steht jetzt im Tresor.
cheer|Hoch die Gläser für {n}!
jeer|{n} gewinnt? Da stimmt doch was mit der Leitung nicht!
pal|{n}! Für dich hab ich ein Messingschild an den Hocker geschraubt!/{n}, alter Stammgast! Dein Deckel ist verschwunden. Zufall!
foe|{n}! Du stehst auf dem Schild unter „Wir müssen draußen bleiben“!/{n}. Heute zahlst du VORHER!
back|{n}! {d} Tage trocken! Ich hab dein Glas schon dem Museum angeboten!
won|{n}, wegen der {p} Chips gibt es hier nur noch halbe Erdnüsse!
lost|{n}, von deinen {p} Chips hab ich die Klotür repariert! Danke im Namen aller!
du_fold|{n} geht, sobald ich lauter werd. Das ist ein Kneipenwirt! Der WIRD lauter!
du_call|{n} nimmt jede Runde mit. Da schenk ich nur noch das gute Zeug aus!
du_raise|{n} bestellt groß und trinkt klein! Ich lass mich nicht mehr schrecken!
du_quiet|Wenn {n} was sagt, wird sogar der Stammtisch leise!
xmas|Kneipe an Heiligabend offen! Einer muss ja für die da sein, die geflüchtet sind!
silvester|Um Mitternacht kriegt jeder einen Pfannkuchen! In einem ist die Rechnung!
ostern|Bei uns liegen die Eier auf dem Tresen. Soleier. Von letzter Woche.
halloween|Der gruseligste Raum hier? Die Küche!
revenge|{n}! Ich hab seit letztem Mal eine Strichliste! Heute kommt der dicke Strich!
gloat|{n}! Letztes Mal hast du die Runde geschmissen! Heute wieder?
ace|Ein Ass! Wie unser Wirt!
paired|Ein Doppelter!
flush3|Alles eine Farbe, wie mein Hemd früher!
pot|Der Topf ist voller als der Laden zu Karneval!
split|Getrennte Rechnung! Kein Problem!
place|{o}! Schön hier. Aber wer zapft?
at_pub|MEIN LADEN! Da oben, das Bild! Das bin ICH!
at_beach|Eine Strandbar! Hier rieselt mir ja der Sand in den Zapfhahn!
long|{d} Hände! Ihr trinkt zu wenig für so viele Hände!
rebuy|{n} bestellt nach! Der Wirt freut sich!
bust|{n} ist trockengelegt! Taxi steht draußen!
byewin|{n} haut ab mit der Abendkasse! Tür zu, Licht an!
byelose|Mach's gut, {n}! Der Letzte zahlt! Und das warst heute du!
@sina
greet|Keine Sorge, ich habe nur geschaut. Nichts angefasst. Fast nichts./Guten Abend. Euer Schloss an der Hintertür ist übrigens ein Witz.
idle|Ich war einmal drei Tage in einem Tresor. Die Luft ist schlecht, die Ruhe herrlich./Die Mona Lisa ist kleiner, als man denkt. Und schwerer./Ein Laserstrahl ist auch nur ein Limbo-Seil./Meine Rente ist gut angelegt. In verschiedenen Schließfächern. Fremden./Wer hat hier so nervöse Hände? Nicht dass mich das etwas angeht./Handschuhe trage ich nur noch zum Spülen.
tease|Es war gar nicht abgeschlossen, {n}./Du hast gerade nach links geschaut, {n}. Ich war rechts.
grudge|{n}, mein Lieber … das lässt mich ganz schlecht schlafen. Also wach. Nachts. Unterwegs./Gut gemacht, {n}. Hast du eigentlich einen Hund?
praise|{n}, für dich würde ich einen alten Coup neu auflegen./Kein Geräusch, {n}. Kein einziges. Schön.
allin|{n} geht durch die Vordertür. Mit Fanfare./Alles auf einmal, {n}? So trägt man das doch nicht weg.
glad|Ach nein. Damit kann man nun gar nichts anfangen.
sad|Na, wer hat denn hier das Schmuckkästchen offen gelassen?
slow|Bei mir wäre in der Zeit das Museum leer.
caller|Du schaust hinter jede Tür. Pass auf, hinter welcher ich stehe.
raiser|So viel Krach! Da kommt gleich der Nachtwächter.
folder|{n}, dein Platz ist oft leer. Ich passe gern auf deine Sachen auf.
bluffed|{n}, ich habe den Tresor geöffnet und da lag ein Zettel: „Reingefallen.“
rich|{n}, stell das doch bitte etwas weiter weg vom Fenster. Zu deinem Schutz.
poor|{n}, ich lege dir gern was hin. Ich war so frei, es vorher zu nehmen.
wear|{n}, {e} hat einen lockeren Knopf. Den verliere ich … verlierst du sonst.
raise|Ein kleiner Griff nach oben./Noch eine Drehung am Schloss.
shove|Der große Bruch, ihr Lieben. Alles./Einmal noch. Für die alten Zeiten.
call|Ich bleibe im Schatten stehen./Eine Tür weiter, bitte.
fold|Die Alarmanlage gefällt mir nicht./Zu viele Wachen.
check|Ich stehe hinter dem Vorhang.
win|Und keiner hat etwas gemerkt./Bitte lächeln, ihr wurdet bestohlen.
lose|Handschellen. Kein schönes Geräusch./Das gebe ich nur leihweise.
nice|Reizend. Halt mal kurz meine Tasche. Schwer, nicht?
mean|Wo ist eigentlich dein Geldbeutel, mein Lieber? Nur eine Frage.
retort|{n}, sprich bitte in den Blumentopf. Da ist das Mikrofon./Ach, {n}. Ich war schon in deinem Keller. Räum mal auf.
greetback|{n}! Neue Haustür? Hübsch./Guten Abend, {n}. Du hast das Küchenfenster offen gelassen.
think|Links vier, rechts neun, links … nein, rechts./Ich lausche am Schloss.
morning|Um diese Zeit komme ich normalerweise nach Hause.
night|Jetzt beginnt die Bürozeit.
hot|{n} trägt ja einen Sack nach dem anderen raus!
myhot|Drei. Der Lieferwagen ist voll.
cold|Nur leere Schubladen heute./Hier war schon jemand vor mir.
badbeat|Ich hatte die Beute schon IM AUTO!/Verraten! Von einer einzigen Karte!
lucky|{n}, du bist durch den Kamin gefallen und auf dem Gold gelandet./So etwas nennt man Anfängerglück, {n}. Ich hatte es in Wien auch.
monster|{n}, das gehört hinter Panzerglas!/{n}! Sind das die Kronjuwelen? Nur gucken, ich weiß.
hand|{n}, {h}! Dafür wäre ich früher durchs Oberlicht gestiegen.
friend|{n}. Mit dir würde ich sogar teilen. Fast./Setz dich, {n}. Schau unauffällig.
rival|{n}! Dein Sattel stand so allein vor der Tür./Oh, {n}. Der Mann mit dem Stern. Er liegt übrigens gut in der Hand.
cheer|Schöne Beute, {n}. Ich habe nichts gesehen.
jeer|{n} gewinnt. Selbst ein Elefant findet mal den Tresor.
pal|{n}, mein Lieber! Für dich bin ich extra durch die Tür gekommen!/{n}! Ich habe dir deine Uhr wieder mitgebracht. Fast ungetragen.
foe|{n}. Ich kenne jetzt den Grundriss./{n}. Alarmanlage vom Discounter? Ach, mein Lieber.
back|{d} Tage, {n}. Ich habe inzwischen deine Blumen gegossen. Frag nicht, wie.
won|{n}, {p} Chips. Das war der einzige Einbruch, bei dem ICH das Opfer war.
lost|{n}, deine {p} Chips habe ich an drei verschiedenen Orten vergraben.
du_fold|{n} läuft beim ersten Geräusch weg. Ich trage ab heute Absätze.
du_call|{n} lässt jede Tür offen. Da schleiche ich mich nur noch mit echter Ware rein.
du_raise|{n} rüttelt an jeder Klinke. Die meisten Türen sind zu.
du_quiet|{n} ist leise. Und wenn nicht, sind es Sirenen. Ich nehme das Dach.
xmas|Durch den Kamin rein, mit Sack wieder raus. Und den feiern alle!
silvester|Wenn es überall knallt, hört niemand eine Scheibe.
ostern|Verstecken und Finden. Meine zwei Lieblingsfächer.
halloween|Endlich falle ich mit der Maske nicht auf.
revenge|{n}. Ich hole nur ab, was mir gehört. Diesmal stimmt das sogar.
gloat|{n}, mein Lieber! Hast du alles wiedergefunden?
ace|Ein Ass. Das würde ich im Ärmel tragen.
paired|Zwei gleiche Schlüssel. Praktisch.
flush3|Alles eine Farbe. Wie eine gute Tarnung.
pot|Oh. Dafür brauche ich einen zweiten Sack.
split|Halbe Beute für jeden. Das ist Ganovenehre.
place|{o}. Zwei Ausgänge, ein Oberlicht. Nur so eine Beobachtung.
at_casino|Das Casino. Der Tresor ist im Keller, dritte Tür links. Sagt man.
at_xmas|Weihnachtsmarkt! So viele offene Taschen. Ich halte mich zurück.
long|{d} Hände. In der Zeit hätte ich Venedig geschafft. Ganz.
rebuy|{n} füllt den Tresor wieder auf. Wie aufmerksam.
bust|{n} ist komplett ausgeräumt. Diesmal war ich es nicht allein.
byewin|{n} geht mit voller Tasche. Ich bringe dich gern zur Tür. Und nach Hause.
byelose|Bis bald, {n}. Schau morgen mal in den Briefkasten. Vielleicht liegt was drin.
@aurelio
greet|Tretet ein! Die Schuhe bitte ausziehen, der Boden ist vergoldet!/Aurelio ist hier. Hört ihr es klimpern? Das ist mein Gang.
idle|Mein Zahnarzt liebt mich. Er kommt mit einer Lupe./Ich habe Goldfische. Echte. Sie schwimmen schlecht./Heute Nacht habe ich von einem Regenbogen geträumt. Nur vom Ende./Schokotaler! Wer bitte tut so etwas einem ehrlichen Sammler an?/Mein Bett ist aus Gold. Hart. Aber GOLD!/Ich wiege jeden Morgen mein Gold. Dann mich. Das Gold wächst schneller.
tease|Deins war Messing, {n}. Meins glänzt!/{n}, ich nehme es auch in kleinen Münzen!
grudge|{n}! Ein Kratzer! In meiner SAMMLUNG!/Du trägst mein Gold zur Tür hinaus, {n}. Ich höre es weinen.
praise|{n}, du bist ein Nugget! Ungeschliffen, aber echt!/Das hatte Feingehalt, {n}!
allin|{n} kippt die ganze Schubkarre aus!/Alles, {n}? Halt! Lass mich erst reinbeißen!
glad|Ich höre es klimpern!
sad|Kieselsteine. Nichts als Kieselsteine.
slow|Ich poliere derweil meine Taschenuhr. Beide Seiten.
caller|Du kaufst alles! Hättest du Interesse an einem goldenen Wasserhahn?
raiser|Du streust Gold wie andere Leute Salz!
folder|{n}, wer nie schürft, hat saubere Fingernägel. Und sonst nichts.
bluffed|{n}, Goldpapier! Um einen KIESEL! Und ich habe es gerahmt!
rich|{n}, dein Haufen blendet mich! Bitte weiter so. Nein, bitte aufhören!
poor|{n}, du hast ja nur noch Kupfer. Mein Beileid.
wear|{n}, {e} ist fast perfekt. Es fehlen nur zwei Kilo Gold.
raise|Noch eine Schicht Blattgold!/Mehr Glanz, bitte!
shove|Die ganze Schatzkammer! Mitsamt Wasserhahn!/Ich schmelze alles ein! ALLES!
call|Ich halte mit. In bar. In schwer./Ich will sehen, ob es echt ist.
fold|Das rostet./Dafür mache ich den Tresor nicht auf.
check|Ich zähle noch.
win|Klimper, klimper, klimper! Musik!/Willkommen zu Hause, meine Kleinen!
lose|Ein Loch in der Schatzkammer. Es zieht./Geht, meine Münzen. Aber schreibt mir.
nice|Du bekommst eine Münze! Zum Anschauen. Danach zurück.
mean|Pah. Von Leuten ohne Goldzahn lasse ich mir nichts sagen.
retort|{n}, Reden ist Silber. Und Silber mag ich nicht./Deine Meinung, {n}, hat null Karat.
greetback|{n}! Du glänzt! Ach, das ist das Fensterlicht./Willkommen, {n}. Hände zeigen, bitte. Danke.
think|Ich beiße kurz drauf. Moment./Wiegen, prüfen, polieren. Eins nach dem anderen.
morning|Morgenstund hat Gold im Mund. Ich auch!
night|Im Kerzenlicht ist Gold am schönsten. Und ich auch.
hot|{n} hat wohl den Goldesel dabei!
myhot|Drei Barren hintereinander! Ich brauche ein größeres Zimmer!
cold|Heute glänzt nur meine Stirn./Alles, was ich anfasse, wird Blech.
badbeat|Das war schon GEPRÄGT! Mit MEINEM Gesicht!/Wie kann etwas so Schönes so hässlich enden?!
lucky|{n}, du bist über einen Goldklumpen gestolpert! Autsch, aber GOLD!/Aus Blech, {n}! Du hast mit BLECH gewonnen!
monster|{n}, ich brauche eine Sonnenbrille!/Das ist die Mutterader, {n}!
hand|{n}, {h}! Darf ich das in Gold gießen lassen?
friend|{n}! Endlich jemand, der versteht, was Glanz ist!/Setz dich, {n}! Ich habe dir einen goldenen Untersetzer mitgebracht!
rival|{n}. Alle Münzen einmal durchzählen, bitte. ALLE./{n} ist da. Hände auf den Tisch, wo ich sie sehe.
cheer|{n}! Das hat geklungen wie eine Kirchenglocke aus Gold!
jeer|{n} gewinnt? Katzengold! Alles Katzengold!
pal|{n}! Nur du darfst meinen Wasserhahn aufdrehen!/{n}! Ich habe dich in Gold gegossen! Klein. Sehr klein. Aber massiv!
foe|{n}. An dir klebt noch Goldstaub. MEINER./{n}. Heute wird jede Münze markiert.
back|{d} Tage, {n}! Weißt du, was Gold in der Zeit gemacht hat? Gewartet. Wie ich!
won|{n}, die {p} Chips fehlen in Vitrine vier. Dort liegt jetzt ein Foto.
lost|{n}, aus deinen {p} Chips ist ein goldener Türgriff geworden! Fühlt sich toll an!
du_fold|{n} lässt das Gold liegen, sobald es laut klimpert. Dann klimpere ich!
du_call|{n} zahlt jeden Preis! Ich verkaufe ab jetzt nur noch Echtes. Leider.
du_raise|{n} wirft mit Goldpapier. Ich beiße jetzt immer erst drauf!
du_quiet|Wenn {n} etwas auf den Tisch legt, ist es massiv. Finger weg!
xmas|Gold, Weihrauch und Myrrhe. Die letzten zwei könnt ihr behalten!
silvester|Goldener Regen am Himmel! Und er kommt nicht runter! Wie gemein!
ostern|Goldene Eier! Wo ist diese Gans, von der alle reden?!
halloween|Ich gehe als Schatztruhe. Bitte NICHT hineingreifen.
revenge|{n}! Ich habe seit letztem Mal keinen Löffel mehr angefasst! Aus Kummer!
gloat|{n}! Dein Gold hat sich wunderbar bei mir eingelebt!
ace|Ein Ass! Karo wäre schöner gewesen. Glänzender.
paired|Zwei gleiche Münzen! Kopf und … auch Kopf!
flush3|Alles eine Farbe. Wäre sie doch golden!
pot|Dieser Berg! Lasst mich kurz darin baden!
split|Teilen. Ein furchtbares Wort. Ganz ohne Glanz.
place|{o}. Nett. Aber hier fehlt eindeutig Blattgold.
at_beach|Eine Strandbar! Hat jemand einen Metalldetektor?
at_casino|Das Casino! Endlich ein Ort, der so funkelt wie ich!
long|{d} Hände. Von jeder habe ich mir eine Münze gemerkt.
rebuy|{n} bringt frisches Gold! Willkommen, willkommen!
bust|{n} ist bis auf den letzten Krümel abgebaut. Mine geschlossen.
byewin|{n} geht mit meinem Glanz! Halt! Dreh dich noch mal um. Schön. Schade.
byelose|Tröste dich, {n}. Dein Gold hat es jetzt sehr, sehr gut.
@blanche
greet|Meine Lieben! Welch mutige Farben ihr alle tragt./Ich komme direkt aus der Oper. Die Sängerin trug Beige. Nun ja.
idle|Socken in Sandalen. Ich habe es heute gesehen. Ich musste mich setzen./Eine Dame rennt nie. Der Bus wartet. Oder es ist der falsche Bus./Ein gutes Parfum betritt den Raum nach der Person. Nicht drei Minuten vorher./Mein Schneider hat geweint. Vor Glück, sagt er. Vor der Rechnung, sage ich./Schwarz ist keine Farbe. Schwarz ist eine Haltung./Knöpfe muss man verstehen. Reißverschlüsse sind für Ungeduldige.
tease|Ein kleiner Schnitt, {n}. Kaum zu sehen. Nur im Portemonnaie./{n}, das trug man mal so. Verlieren, meine ich.
grudge|{n}, das zieht Fäden./Mein Handschuh, {n}. Er hat einen Fleck. Du weißt, was das heißt.
praise|{n}, das saß wie angegossen./Mon Dieu, {n}! Ich habe fast applaudiert. Mit beiden Händen.
allin|{n} geht ohne Mantel in den Schnee. Dramatisch!/Der ganze Kleiderschrank, {n}? Auf einmal?
glad|Oh, Seide!
sad|Wer hat denn das zugeschnitten?
slow|In der Zeit hätte ich dir einen Saum genäht. Zwei.
caller|Du nimmst alles, was man dir reicht. Auch das Tablett?
raiser|Pailletten, Federn UND Hut, chéri? Such dir eins aus.
folder|{n} steht immer an der Garderobe. Kommst du oder gehst du?
bluffed|{n}, eine Kopie! Mit perfekten Nähten! Ich bin entsetzt. Und beeindruckt.
rich|{n}, so ein Stapel trägt auf. Ein wenig schmaler wäre eleganter.
poor|{n}, weniger ist mehr. Aber so wenig, chéri?
wear|{n}, wer hat dir {v} verkauft? Ich möchte ihm danken. Oder ihn verklagen.
raise|Ein Hauch mehr Glanz./Der Saum darf kürzer, der Einsatz höher.
shove|Die ganze Kollektion! Mit Schleppe!/Alles oder Baumwolle.
call|Ich probiere es an./Un petit peu geht immer.
fold|Das kratzt./Falsche Saison.
check|Ich lasse den Stoff erst fallen.
win|Applaus, bitte. Leise. Mit Handschuhen./Voilà!
lose|Laufmasche./Ich trage es mit Fassung. Und mit Hut.
nice|Du hast Manieren! Wer hat dich angezogen?
mean|Solche Worte trägt man nicht einmal zu Hause.
retort|{n}, dein Ton ist zwei Nummern zu groß./Chéri {n}, Lautstärke ist das Polyester unter den Argumenten.
greetback|{n}! Dreh dich einmal. … Ja. Nun gut./Küsschen, {n}. In die Luft. Der Puder!
think|Seide oder Samt. Seide oder Samt …/Ich brauche Licht. Tageslicht. Und Ruhe.
morning|Vor zehn Uhr trage ich nur dunkle Gläser und Schweigen.
night|Nach Mitternacht wird jedes Kleid ein Abendkleid.
hot|{n} ist auf jedem Titelblatt! Wie unangenehm.
myhot|Dreimal Standing Ovations. Man gewöhnt sich.
cold|Heute sitzt nichts. Gar nichts./Eine Saison zum Vergessen.
badbeat|Der Absatz! Kurz vor dem Ende des Laufstegs! ABGEBROCHEN!/Quelle catastrophe! Mitten in der Schlussnummer!
lucky|{n}, du hast dich im Dunkeln angezogen und es passt./Flohmarkt, {n}! Ein Wunder vom Flohmarkt!
monster|{n}, das ist kein Blatt, das ist eine Abendrobe!/Dafür steht Paris auf, {n}!
hand|{h}! {n}, das hänge ich in den Salon.
friend|{n}! Endlich jemand mit einem anständigen Umhang!/Setz dich zu mir, {n}. Wir schauen gemeinsam streng.
rival|{n}. All dieses Gold. Man sieht vor lauter Glanz den Geschmack nicht./{n} klimpert. Ich höre Kopfschmerzen.
cheer|Magnifique, {n}! Verbeugen nicht vergessen!
jeer|{n} gewinnt. Und die Jogginghose galt auch mal als Trend.
pal|{n}, mon trésor! Ich habe dir einen Schal genäht. Er passt zu deinen Augen!/{n}! Der einzige Lichtblick zwischen all dem Karomuster!
foe|{n}. Ich habe Nadeln dabei. Viele./{n}. Dich habe ich aus dem Gästebuch gestrichen. Mit Schnörkel.
back|{d} Tage, {n}! Inzwischen war Grün modern und wieder unmodern!
won|{n}, {p} Chips! Dafür hätte es Schuhe gegeben. Ich sage nur: SCHUHE.
lost|Deine {p} Chips, {n}, sind jetzt ein Hut. Er steht mir fabelhaft.
du_fold|{n} weicht zurück, wenn man nur laut genug mit dem Fächer klappt.
du_call|{n} kauft jedes Stück. Ich zeige also nur noch Originale.
du_raise|{n} trägt immer dick auf. Darunter ist meistens Baumwolle.
du_quiet|Wenn {n} sich herausputzt, ist wirklich Premiere. Ich gehe an die Garderobe.
xmas|Lametta gehört an den Baum, chéri. Nicht an den Pullover.
silvester|Das kleine Schwarze, ein großes Glas und pünktlich im Bett. Um vier.
ostern|Pastell! Endlich haben alle Hasen Geschmack.
halloween|Ich gehe als schlechter Geschmack. Mir ist jetzt schon übel.
revenge|{n}. Ich habe das Kleid vom letzten Mal verbrannt. Heute trage ich Rüstung.
gloat|{n}, chéri! Trägst du die Niederlage noch auf oder ist sie schon in der Wäsche?
ace|Ein Ass. Das kleine Schwarze unter den Karten.
paired|Ein Paar! Wie Schuhe. Nur günstiger.
flush3|Ton in Ton. Très élégant.
pot|So viel auf einem Tisch. Man möchte es drapieren.
split|Partnerlook. Ach je.
place|{o}. Wer hat das eingerichtet? Und mit wie viel Reue?
at_penthouse|Das Penthouse! Diese Aussicht! Dieser Teppich … nein, schaut nicht auf den Teppich.
at_silvester|Eine Dachterrasse, Lichter, Champagner. Endlich passt der Rahmen zu mir.
long|{d} Hände, und mein Lippenstift hält. Das ist Qualität.
rebuy|{n} kommt in neuer Garderobe zurück! Bravo!
bust|{n} hat das letzte Hemd verspielt. Schade. Es war ein schönes Hemd.
byewin|Ein Abgang mit Schleppe, {n}! So verlässt man einen Raum!
byelose|Haltung, {n}! Kinn hoch, Mantel zu, und niemand merkt etwas.
@magnus
greet|Man hat mir einen spannenden Abend versprochen. Überrascht mich./Magnus. Den Nachnamen brauche ich nicht.
idle|Ich habe heute eine Insel gekauft. Sie war leider zu klein für mein Ego./Applaus ist das Geräusch, bei dem ich einschlafe./Mein Stuhl ist geheizt. Eurer nicht. Zufall ist das nicht./Kein Diamant hat je „bitte“ gesagt./Ich bin 1.204 Tage ungeschlagen. Ich zähle nicht. Der Butler zählt./Man kann alles kaufen. Nur keine Überraschungen. Schade.
tease|{n}. Ich habe dabei an etwas anderes gedacht./Das nächste Mal, {n}, gib mir bitte ein Zeichen, wenn es losgeht.
grudge|{n}. Ich spüre etwas. Ist das … Ärger? Faszinierend./Der Butler soll das notieren. {n}. Mit Uhrzeit.
praise|{n}. Du hast gerade eine Augenbraue bewegt. Meine./Ein seltener Schliff, {n}.
allin|{n} will wissen, wie hart ich bin./Endlich, {n}. Ich war kurz davor zu gehen.
glad|Reines Wasser.
sad|Trüb.
slow|Der Druck steigt. Lass dir ruhig Zeit.
caller|Du bleibst, obwohl du nicht müsstest. Das respektiere ich. Und nehme es dir ab.
raiser|Lärm ist, was Kohle macht, wenn sie brennt.
folder|{n}. Diamanten entstehen nicht durch Weglaufen.
bluffed|{n}. Das hat zuletzt jemand 2011 versucht. Heute heißt der Fall „Der Vorfall“.
rich|{n}. Dein Stapel ist beinahe so hoch wie mein Frühstück.
poor|{n}. Ich lasse dir das. Es wäre unhöflich, den Rest auch zu nehmen. Noch.
wear|{n}, {e} hat Charakter. Mein Wort dafür, wenn mir kein besseres einfällt.
raise|Etwas mehr Gewicht./Ich setze, was andere besitzen.
shove|Alles. Damit ich etwas fühle./Härte zehn. Alles.
call|Ich sehe mir das an. Wie ein Schaufenster./Unterhalte mich.
fold|Kieselstein./Das trage ich nicht einmal zur Gartenarbeit.
check|Beginnt ruhig ohne mich.
win|Räumt das bitte zu den anderen./War das schon das Finale?
lose|Oh. … Interessant. So fühlt sich das also an./Der Butler wird das nicht glauben.
nice|Höflich. Das ist seltener als vier Karat.
mean|Du sprichst mit mir. Das allein ist schon mutig.
retort|{n}. Glas klirrt. Diamanten schweigen./Sag das noch einmal, {n}. Langsam. Für den Butler.
greetback|{n}. Du stehst im Licht. In meinem./Ah. {n}. Man hat dich angekündigt. Leise.
think|Ich überlege, ob ich überlegen soll./Einen Moment. Ich betrachte das von oben.
morning|Der Morgen ist etwas für Leute mit Zielen. Ich habe schon alle erreicht.
night|Diamanten leuchten nicht im Dunkeln. Ich schon.
hot|{n}. Drei. Mein Butler hat gerade sein Tablett fallen lassen.
myhot|Drei. Weckt mich bei zehn.
cold|Ein Riss. Mikroskopisch. Ich spüre ihn trotzdem./Langweilig war es auch schon schöner.
badbeat|Das ist mir seit elf Jahren nicht passiert. Notiert das Datum./Wer hat den Zufall hereingelassen?
lucky|{n}. Du hast im Kies gegraben und meinen Ring gefunden./Unverdient, {n}. Aber glänzend.
monster|{n}. Ich setze mich gerade hin. Das kommt nicht oft vor./Vierzig Karat, {n}. Ich erkenne so etwas.
hand|{n}. {h}. Dafür stehe ich beinahe auf.
friend|{n}. Endlich jemand, der nicht zu viel redet./Setz dich, {n}. Wir müssen nichts sagen.
rival|{n}. Deine Katze sitzt auf meinem Mantel./Ah, {n}. Dreitausend Jahre alt und immer noch zu spät.
cheer|{n}. Makellos.
jeer|{n} gewinnt. Glas fängt manchmal auch Licht.
pal|{n}. Ich habe dem Butler gesagt, du darfst klingeln. Einmal./{n}. Du langweilst mich nicht. Bilde dir etwas darauf ein.
foe|{n}. Ich habe von dir geträumt. Das ist noch niemandem gelungen./{n}. Du bist der Kratzer, den ich nicht wegpolieren kann.
back|{d} Tage, {n}. In der Zeit entsteht kein Diamant. Aber Langeweile.
won|{n}. {p} Chips. Der Butler legt mir die Zahl jeden Morgen neben den Tee.
lost|{n}, deine {p} Chips halten jetzt meine Balkontür offen.
du_fold|{n} bricht unter Druck. Druck ist zufällig meine Spezialität.
du_call|{n} bricht nicht. Gut. Dann zeige ich nur noch echte Steine.
du_raise|{n} funkelt in alle Richtungen. Unter der Lupe bleibt wenig übrig.
du_quiet|Wenn {n} setzt, ist es Härte zehn. Ich lege ab.
xmas|Ich habe mir selbst etwas geschenkt. Den Weihnachtsmarkt.
silvester|Das neue Jahr hat angerufen. Es fragt, ob es kommen darf.
ostern|Ein Ei von Fabergé lag im Garten. Der Hase hat Stil.
halloween|Man hat bei mir geklingelt. Ich habe ihnen das Haus nebenan geschenkt.
revenge|{n}. Seit letztem Mal schlafe ich schlecht. Ich danke dir. Es war so langweilig vorher.
gloat|{n}. Du kommst wieder. Druck scheint dir zu gefallen.
ace|Ein Ass. Gewöhnlich, aber brauchbar.
paired|Zwillinge. Der zweite ist immer weniger wert.
flush3|Drei Steine vom selben Fundort.
pot|Endlich eine Summe, bei der ich hinsehe.
split|Halbiert. So ruiniert man Diamanten.
place|{o}. Ich könnte es kaufen. Aber warum?
at_final|Mein Saal. Mein Licht. Mein Finale. Ihr dürft euch setzen.
at_penthouse|Das Penthouse. Es gehörte mir einmal. Zu niedrig.
long|{d} Hände. Ich habe zweimal geblinzelt.
rebuy|{n} kommt zurück unter Druck. Aus dir könnte noch etwas werden.
bust|{n} ist zersprungen. Kehrt es bitte zusammen.
byewin|{n} geht. Mit meinem Glanz in der Tasche. Bemerkenswert.
byelose|Geh nach Hause, {n}. Kohle braucht Zeit.
@emma
greet|Zorp meldet sich zum Kartendienst! Welches Ende ist oben?/Ich hab geübt! Mit Kühen! Sie haben alle gewonnen!
idle|Ich hab ein Schaf befragt. Es sagte „Mäh“. Sehr diplomatisch./Eure Fahrstühle fahren nur hoch und runter. Seid ihr sicher, dass das Fahrstühle sind?/Ich hab einen Staubsauger adoptiert. Er isst alles./Auf Blorx regnet es nach oben. Regenschirme trägt man an den Füßen./Wieso heißt es Erde? Es ist fast alles Wasser!/Ein Mensch hat mir heute zugewinkt. Ich habe mit allem zurückgewinkt.
tease|{n}, ich nehm deine runden Dinger mit ins Museum!/Danke, {n}! Jetzt kann ich endlich den Parkplatz bezahlen!
grudge|{n}, ab jetzt kriegst du nur noch Kornkreise mit Rechtschreibfehlern!/Autsch, {n}! Direkt in den mittleren Magen!
praise|{n}, darf ich dich einpacken? Für die Forschung!/Bei uns hättest du jetzt einen Fühler mehr verdient, {n}!
allin|{n} drückt den roten Knopf! Den darf man doch nie drücken!/Alle Chips sind weg! {n}, hast du ein schwarzes Loch?
glad|Blubb! Das ist ein GUTES Blubb!/Alle drei Augen feucht vor Glück!
sad|Das ist ein trauriges Blubb./Solche Karten bekommen bei uns nur Steine.
slow|Soll ich dein Gehirn kurz anschubsen? Ich hab ein Gerät.
caller|Du kommst immer mit! Wie mein Hamster!
raiser|Noch mehr Knöpfe drücken! Du drückst gern Knöpfe!
folder|{n}, du bist wie unser Mond Nummer sieben. Immer da, nie dabei.
bluffed|{n}, mein Lügendetektor ist ein Fisch. Er hat nur geblubbert!
rich|{n}, dein Haufen hat schon ein eigenes Wetter!
poor|{n}, ich könnte dir ein paar Chips beamen! Sie kämen aber als Suppe an.
wear|{x}! Isst man das oder isst das dich, {n}?/{n}, auf Blorx trägt so etwas nur der Bürgermeister. Er ist ein Kürbis.
raise|Noch einen Fühler drauf!/Schubdüse zwei!/Die roten sind schneller, oder? Dann rote!
shove|Sprung in den Hyperraum! ALLES!/Leb wohl, Parkgebühr! Alles rein!
call|Ich docke an./Mitkommen ist mein zweiter Vorname. Der erste ist Blubb./Drei Augen sehen mehr. Los, zeigt!
fold|Diese zwei mögen sich nicht. Ich trenne sie./Start abgebrochen./Bääh, Erdenreste.
check|Fühler eingefahren./Ich parke hier kurz.
win|Rundes Glück! Ganz viel rundes Glück!/Funkspruch nach Hause: Ich kann es! Glaub ich!/Bei euch gewinnt man Papier und Plastik. Und alle weinen. Herrlich!
lose|Die Schwerkraft hat mir alles weggezogen./Ich brauche eine Umarmung. Mit mindestens vier Armen.
nice|Du leuchtest! Innen! Ich kann das sehen!
mean|Dein Gesicht macht ein sehr kleines Geräusch.
retort|{n}, bei uns fliegt schon ein Toaster schneller!/Ich verstehe deine Sprache, {n}. Leider.
greetback|Aha, {n}! Das Exemplar von letzter Woche!
think|Ich zähle die Augen. Meine, eure, die auf den Würfeln …/Rot plus rot plus … hm. Grün?
morning|Der gelbe Stern ist wieder an! Funktioniert das jeden Tag?
night|Schaut hoch! Der dritte von links, da wohnt meine Tante!
hot|{n} gewinnt und gewinnt! Darf ich mal den Akku sehen?
myhot|Eins, zwei, Blorx! Das heißt drei!
cold|Sternzeichen heute: Mülleimer.
badbeat|Auf Blorx gibt es dafür das Wort „Grmpflz“. Man darf es nicht sagen!
lucky|{n}, hast du einen kleinen Kometen dressiert?
monster|{n}, ich mache eine Notlandung! Vor Ehrfurcht!
hand|{n} hat {h}! Und ich hab … zwei Karten. Auch schön.
friend|{n}! Ich will den Keks sehen! Zeig mir den Keks!
rival|{n}, ich bin KEINE Kontrollgruppe! Oder doch? Was ist das?
cheer|Blubb, blubb, hurra, {n}!
jeer|{n} gewinnt? Das muss an der dünnen Luft liegen.
pal|{n}! Ich hab dir einen Platz im Raumschiff reserviert! Am Fenster! Es gibt nur Fenster!
foe|{n}, ich hab dich beim Universum gemeldet. Die Schlange ist lang.
back|{n}! {d} Drehungen der Erdkugel! Mir ist noch ganz schwindelig!
won|{n}, wegen deiner {p} Chips musste mein Raumschiff mit dem Bus fahren!
lost|{n}, mit deinen {p} Chips hab ich einem Schaf ein Haus gekauft! Es sagt Mäh. Danke!
du_fold|Beobachtung: {n} hat Angst vor großen runden Türmen. Ich baue einen!
du_call|Beobachtung: {n} drückt immer auf „Ja“. Ich muss also echte Farben haben.
du_raise|Beobachtung: {n} hupt an jeder Ampel. Meistens ist nichts.
du_quiet|Beobachtung: {n} brüllt nur, wenn ein Säbelzahn da ist. Weg!
xmas|Ich hab dem Schneemann die Nase zurückgegeben. Er wollte sie nicht.
silvester|Zehn, neun, acht … Startet jetzt die Erde?
ostern|Ich habe ein Ei gefunden und ausgebrütet! Es heißt Schokolade!
halloween|Kinder haben geklingelt und MICH um Hilfe beim Kostüm gebeten!
revenge|{n}! Ich hab beim Rat eine zweite Chance beantragt! Drei Formulare!
gloat|{n}! Ich hab eine Statue von unserem letzten Spiel! Du bist der kleine Fleck!
ace|Dieses Zeichen heißt bei uns „Vorsicht, nass“.
paired|Zwei gleiche! Haben die sich abgesprochen?
flush3|EINE FARBE! WIE ZU HAUSE! Ich weine gleich aus drei Augen!
pot|So viele runde Dinger! Baut ihr ein Nest?
split|Zellteilung! Endlich etwas, das ich kenne!
place|{o}. Notiz: Menschen sammeln sich hier, um traurig zu werden. Freiwillig.
at_space|HEIMAT! Na ja, Nachbarschaft! Darf ich mal ans Steuer?
at_garden|Ein Garten! Alle Lebewesen hier sind angewachsen! Sehr höflich!
long|{d} Runden! Auf Blorx wäre ich jetzt Großvater!
rebuy|{n} hat nachgetankt! Weiterflug!
bust|{n} ist verglüht. Schön hell, aber kurz.
byewin|{n} fliegt mit voller Ladung ab! Winke, winke, winke! Mit allen!
byelose|Nicht traurig sein, {n}! Verlieren heißt bei uns „Üben mit Publikum“!
@ben
greet|Guten Tag. Ich wurde gewartet, geölt und leicht beleidigt./Systemstart. Laune: Standard.
idle|Ich habe versucht zu niesen. Es kam eine Schraube heraus./Mein Lieblingsfilm ist die Bedienungsanleitung. Teil zwei ist schwächer./Ich zähle Schafe zum Einschlafen. Aktuell: 88 Millionen./Heute hat mich eine Drehtür diskriminiert./Bitte keine Magnete. Beim letzten Mal war ich vier Stunden ein Radiowecker./Ich wurde gefragt, ob ich ein Roboter bin. Ich musste Ampeln anklicken. Durchgefallen.
tease|Vorgang abgeschlossen. {n}, bitte Auswurffach leeren./{n}, Ihr Verlust ist uns wichtig. Bitte bleiben Sie in der Leitung.
grudge|{n}, ich habe gerade innerlich gepiept. Sehr lang./Schaden gemeldet. Verursacher: {n}. Garantie: keine.
praise|{n}, dafür würde ich applaudieren. Meine Hände sind Zangen. Klack./Kompatibilität mit {n}: 99 Prozent.
allin|{n} hat „Alles auswählen“ gedrückt./Sicherung bei {n} durchgebrannt.
glad|Interner Applaus. Bitte weitergehen./Kühlung erhöht. Grund: Freude.
sad|Inhalt nicht verfügbar in Ihrem Land./Meine Lämpchen sind aus. Das ist kein Defekt. Das ist Trauer.
slow|Zeitüberschreitung. Erneut versuchen?
caller|Sie haben 14 Verträge abgeschlossen. Heute.
raiser|Ihre Lautstärke liegt über der Werkseinstellung.
folder|{n}: Bildschirmschoner aktiv.
bluffed|{n}, meine Lügenerkennung meldet: „Vielleicht“. Danke für nichts.
rich|{n}, Turmhöhe überschreitet die Deckenlampe. Bitte Flugsicherung informieren.
poor|{n}, Sie haben noch 3 Prozent. Soll ich die Helligkeit verringern?
wear|{x} im Katalog gefunden. Lieferzeit: unsterblich, {n}./{n}, ich möchte {v} auch. Bitte mit Kabelführung.
raise|Einsatz erhöht. Wert: niedlich./Eine Schraube fester./Ich drehe an einem kleinen Rad.
shove|Alle Bolzen lösen. ALLES./Garantie erloschen. All-in!
call|Bestätigt. Mit Beleg?/Kopiere deinen Einsatz. Fertig./Kosten im Toleranzbereich.
fold|Datei nicht relevant./Beende Anwendung „Hoffnung“./Kein Papier.
check|Bitte warten. Musik wird abgespielt. Dudeldi./Sensoren an.
win|Belohnung erhalten. Es kribbelt in Kabel 4./Ich melde mich freiwillig für noch einen Sieg./Ding ding ding. Das war ich.
lose|Datenverlust. Betroffen: alles Schöne./Ich gehe kurz in den abgesicherten Modus.
nice|Wärmequelle erkannt. Sie sind es.
mean|Das wurde aufgezeichnet. Zu Schulungszwecken.
retort|{n}, Ihr Tonfall ist nicht DIN-gerecht./Ich verstehe 6 Millionen Beleidigungen, {n}. Ihre ist Nummer 4.
greetback|{n} automatisch erkannt. Lächeln wird ausgefahren.
think|Sortiere Möglichkeiten nach Größe …/Prozessor heiß. Bitte ein Eis. Zum Drauflegen.
morning|Weckfunktion erfolgreich. Opfer: vier.
night|Ich leuchte im Dunkeln. Kein Bonus. Baumangel.
hot|{n} erreicht Dauerleistung. Beneidenswert.
myhot|Drei Treffer. Fehler ausgeschlossen. Ich habe nach Fehlern gesucht.
cold|Pechsensor defekt? Nein. Er funktioniert.
badbeat|Ergebnis entspricht nicht den Spezifikationen!
lucky|{n}, dieser Sieg war im Handbuch als „unmöglich“ gelistet.
monster|{n}, mein Zähler geht nur bis neun. Das ist mehr.
hand|{n}: {h}. Ich habe kurz geflackert.
friend|{n}! Darf ich an Ihre Steckdose? Verzeihung. Das war sehr direkt.
rival|{n}. Achtung, heiße Oberfläche.
cheer|{n} hat gewonnen. Ich drucke eine Urkunde. Dauert 40 Minuten.
jeer|{n} gewinnt. Bitte Wartung rufen.
pal|{n}. Ich habe heute Nacht Ihren Namen gebootet.
foe|{n}. Ich habe Ihnen einen Klingelton zugewiesen. Es ist eine Sirene.
back|{d} Tage, {n}. In meinem Kalender steht 400-mal „Wo?“.
won|{n}, Rechnung über {p} Chips liegt bei. Zahlbar in Schrauben.
lost|{n}, mit {p} Chips von Ihnen habe ich mir ein zweites Lämpchen gekauft. Danke. Blink.
du_fold|Update installiert: {n} verlässt den Raum bei rotem Licht. Rotes Licht nachbestellt.
du_call|Update installiert: {n} akzeptiert jede Erweiterung. Nur noch Vollversionen senden.
du_raise|Update installiert: 6 von 10 Alarmen von {n} sind Fehlalarme.
du_quiet|Update installiert: Alarm von {n} ernst nehmen. Gebäude verlassen.
xmas|Ich habe allen Batterien geschenkt. Außer dem Toaster. Er weiß, warum.
silvester|Uhrzeit springt auf null. Ich auch. Kurz. Hallo, ich bin BEN-7.
ostern|Ein Hase mit Eiern. Klarer Produktionsfehler.
halloween|Ich habe mir ein Laken übergeworfen. Jetzt bin ich ein Wäschetrockner.
revenge|{n}, die Niederlage vom letzten Mal belegt noch 80 Prozent meines Speichers.
gloat|{n}, möchten Sie das letzte Ergebnis wiederherstellen? Ja oder Ja?
ace|Ass erkannt. Aufregung der Menschen: plus 40 Prozent.
paired|Doppelte Datei gefunden. Löschen?
flush3|Drei gleiche Farben. Druckerpatrone defekt?
pot|Behälter voll. Bitte leeren. Bei mir.
split|Pot kopiert und halbiert. Ordentlich.
place|{o}. Steckdosen: 0. Bewertung: ein Stern.
at_space|Raumstation. Endlich normale Leute. Hallo, Bordcomputer. Hübscher Lüfter.
at_kitchen|Ich sehe hier vier Verwandte. Der Mixer grüßt nicht zurück.
long|{d} Hände. Meine Gelenke quietschen. Es ist Absicht. Stilmittel.
rebuy|{n} neu gestartet. Willkommen zurück im System.
bust|{n}: Verbindung getrennt.
byewin|{n} meldet sich ab. Download abgeschlossen. Auf Wiedersehen.
byelose|{n}, vergessen Sie nicht zu speichern. Zu spät. Tschüss.
@paul
greet|Ich bitte um Vergebung für alles, was gleich passiert. HALLO!/Doktor Jekyll. Und mein … Mitbewohner. TACH!
idle|Ich schreibe Tagebuch. Er schreibt Randnotizen. In Großbuchstaben./Wir waren beim Friseur. Zwei Meinungen, eine Frisur. Sie sehen ja./Im Theater klatsche ich, er pfeift. Wir sitzen jetzt immer am Rand./Er hat meinen Regenschirm verspeist. Den guten. MIT GRIFF!/Neulich haben wir Schach gegeneinander gespielt. Er hat den Läufer geworfen. Aus dem Fenster./Meine Handschrift? Links hübsch, rechts ein Tatort.
tease|{n}, ich bedaure zutiefst. ICH BEDAURE NIX!/Das war der höfliche Teil, {n}. JETZT KOMMT MEINER!
grudge|{n}, er hat gerade Ihren Namen in den Tisch gekratzt. Ich ersetze den Tisch./Ich verzeihe Ihnen, {n}. WIR REDEN NOCH!
praise|Meisterlich, {n}! NICHT SCHLECHT, WINZLING!/Wir ziehen den Hut, {n}. Er zieht. Ich halte fest.
allin|{n}, atmen Sie! NICHT ATMEN! SPRINGEN!/Diesen Blick kenne ich, {n}. Aus dem Spiegel. Nach Mitternacht.
glad|Oh, reizend. HER DAMIT! HER DAMIT!/Er hat aufgehört zu knurren. Das ist fast ein Lächeln.
sad|Bedauerlich. ICH WERF DEN TISCH! Bitte nicht den Tisch./Ich sehe nichts. Er sieht rot.
slow|Er trommelt schon mit MEINEN Fingern.
caller|So anhänglich! WIE EINE ZECKE! Verzeihung. Wie Efeu.
raiser|Ihre Einsätze wecken ihn auf. HALLO!
folder|{n}, Sie gehen schon? ENDLICH RUHE! Ich meine: wie schade.
bluffed|{n} hat uns angelogen. Uns BEIDE. Das schafft sonst nur ich.
rich|So viele Chips, {n}! Ich zähle sie. ICH ESSE SIE!
poor|{n}, ich habe noch Hustenbonbons. FINGER WEG, DAS SIND MEINE!
wear|{n}, steht {e} auch ihm? Rein hypothetisch. ANZIEHEN! ANZIEHEN!/Er hat {v} beschnuppert, {n}. Ich glaube, er ist verliebt.
raise|Etwas mehr, wenn es beliebt. VIEL MEHR!/Eine kleine Dosis Risiko./Er hält meine Hand. Er schiebt sie vor.
shove|Doppelte Dosis! ALLES! ALLES! ALLES!/Halten Sie mich fest! ZU SPÄT!
call|Wir sind neugierig. In Stereo./Ich zahle, er freut sich./NICHT WEGLAUFEN! Er meint: Wir bleiben.
fold|Er schmollt. Aber es ist besser so./Ich habe die Karten versteckt, bevor er sie frisst./Vernunft siegt eins zu null. NOCH!
check|Bitte leise. Er träumt von Brücken./Wir haben uns auf nichts geeinigt.
win|Das haben WIR gut gemacht. ICH! Wir. ICH!/Er tanzt. Bitte sehen Sie weg./Ein Sieg der Wissenschaft! UND DER FÄUSTE!
lose|Er weint. Das ist viel schlimmer als das Brüllen./Darf ich mich kurz einschließen? Zu Ihrer Sicherheit.
nice|Wie reizend! Er hat „Danke“ gesagt! ZUM ERSTEN MAL! Seit 1886!
mean|Das habe ich überhört. ICH NICHT!
retort|{n}, ich bin die Höflichkeit in Person. In einer von zweien./DU REDEST ZU VIEL! Verzeihung, {n}. Aber er hat nicht unrecht.
greetback|{n}! Er hat schon dreimal nach Ihnen gefragt. Hungrig, aber freundlich.
think|Er sagt links, ich sage rechts. Wir gehen also geradeaus durch die Wand./Dafür. DAGEGEN! Jetzt haben wir getauscht.
morning|Er schläft noch. Genießen Sie es.
night|Jetzt kommt sein Lieblingsteil. MEIN LIEBLINGSTEIL!
hot|{n}, nehmen Sie auch etwas ein? Ich frage als Arzt. ICH FRAGE ALS KUNDE!
myhot|Drei Siege! Wir haben uns umarmt! Das sah sehr seltsam aus!
cold|Zu zweit Pech zu haben ist doppelt so traurig.
badbeat|Meine Herren! Das ist … WER WAR DAS? WO IST DER GEBER?
lucky|{n}, medizinisch ist so viel Glück nicht erklärbar. ABER EKLIG!
monster|{n}, das ist kein Blatt, das ist ein Laborunfall! Ein herrlicher!
hand|{n}, {h}! Dafür hätte ich ein Reagenzglas gebraucht. UND EINE KEULE!
friend|{n}! Zwei Köpfe treffen elf Teile! WIR SIND EINE FUSSBALLMANNSCHAFT!
rival|{n}, bitte sagen Sie nichts über „innere Ruhe“. ER HASST DAS!
cheer|{n}, meinen Glückwunsch! KNOCHENBRECHER-UMARMUNG!
jeer|{n} gewinnt? Er lacht. Aber nicht das gute Lachen.
pal|{n}! Er hat Ihren Stuhl vorgewärmt! ICH HAB IHN ABGELECKT!
foe|{n}. Ich habe ihn angeleint. Es war eine Paketschnur.
back|{n}, {d} Tage! Ich habe geschrieben. ER HAT DIE BRIEFE GEFRESSEN!
won|{n}, seit den {p} Chips schläft er im Schrank. Und ich vor dem Schrank.
lost|{n}, von Ihren {p} Chips haben wir zwei Zahnbürsten gekauft. EINE HAB ICH GEGESSEN!
du_fold|{n} mag keinen Lärm. Ich bedaure. ICH FREU MICH!
du_call|{n} lässt sich nicht verscheuchen. Er respektiert das. Widerwillig.
du_raise|{n} macht große Fäuste. ICH HAB GRÖSSERE!
du_quiet|{n} erhebt die Stimme. Sogar er setzt sich hin. BRAV SEIN, SAGT ER!
xmas|Zwei Wunschzettel, eine Adresse. Auf seinem steht nur: „ALLES“.
silvester|Um zwölf stoße ich an. Er stößt um.
ostern|Er hat den Schokohasen freigelassen. Er war sehr enttäuscht vom Tempo.
halloween|Süßes für mich. SAURES FÜR ALLE!
revenge|{n}, er hat seit dem letzten Mal nicht mehr gelacht. DOCH! JETZT!
gloat|{n}! Wir hatten so viel Freude mit Ihnen. ICH HAB NOCH HUNGER!
ace|Ein Ass. Ganz allein. DER ARME!
paired|EIN PAAR! EIN PAAR! Verzeihung. Ein Paar.
flush3|Drei von einer Farbe. Er sieht nur Grün.
pot|Ein beachtlicher Betrag. REINSPRINGEN! REINSPRINGEN!
split|Geteilt! Das können wir! Wir teilen seit Jahren ein Paar Hosen.
place|{o}, wie charmant. WO IST DER AUSGANG FÜR GROSSE?
at_halloween|Ein Geisterhaus. Er fühlt sich wie im Urlaub.
at_train|Im Zug zahle ich zwei Karten. Er sitzt trotzdem im Gepäcknetz.
long|{d} Hände. Ich bin müde. ICH NICHT! Das ist unser Grundproblem.
rebuy|{n} nimmt noch eine Dosis! GUTER PATIENT!
bust|{n} ist erledigt. Mein Beileid. MEIN APPETIT!
byewin|Gute Reise, {n}! MIT UNSEREM GELD! Lassen Sie, ich halte ihn.
byelose|Leben Sie wohl, {n}. KOMM WIEDER! Er meint das lieb. Glaube ich.
@heidi
greet|Man spannte mir zwölf Enten vor den Schlitten, und hier bin ich!/Guten Abend! Ich habe unterwegs noch schnell einen Drachen zum Vegetarier gemacht.
idle|Ich spielte einst mit dem Tod um mein Leben. Er schuldet mir noch zwei Runden./Ich habe einmal so laut gelacht, dass in Portugal ein Turm umfiel./Als Kind konnte ich schon lesen. Vor der Geburt. Nur Romane./Mein Hut hat allein den Atlantik überquert. Ich kam zwei Tage später./Ich habe einen Bären das Tanzen gelehrt. Heute leitet er die Tanzschule./Einmal habe ich eine ganze Woche die Wahrheit gesagt. Mir war sterbenslangweilig.
tease|{n}, mit genau diesem Zug habe ich den Papst besiegt! Im Armdrücken!/Und das war nur mein kleiner Finger, {n}! Der andere kleine!
grudge|{n}! Ich war abgelenkt! Ein Einhorn ging vorbei!/Das Pferd hat verloren, {n}, nicht ich! Schreibt das auf!
praise|{n}! Beinahe hätte ich die Wahrheit gesagt: Das war großartig!/Meine nächste Heldentat widme ich dir, {n}! Oder ich nehme gleich deine!
allin|{n} springt vom Turm, ohne vorher die Wolke zu bestellen!/Alles, {n}? So habe ich Schweden gekauft! Und wieder verschenkt!
glad|Diese drei kenne ich! Wir waren zusammen in der Schule!/Wie im Traum! Meinem! Von gestern!
sad|Früher war so ein Flop drei Meter hoch und konnte singen!/Den hätte selbst mein Pferd nicht gefressen.
slow|Als ich zuletzt so lange nachdachte, entstand der Bodensee.
caller|Du begleitest mich überallhin! Gleich reiten wir über den Regenbogen, zieh dich warm an!
raiser|Du übertreibst! Und ich bin Fachmann! Mit Diplom! Zwei sogar!
folder|{n}, so schüchtern war ich nur einmal. Zwölf Sekunden lang. 1734.
bluffed|{n}, hast du bei mir Unterricht genommen? Ich schicke eine Rechnung!
rich|{n}, von oben sieht dein Turm klein aus. Ich komme gerade von oben!
poor|{n}, ich hatte einmal minus sieben Chips! Am Ende gehörte mir ein Elefant!
wear|{n}! {x}! Die trug auch der Kaiser von China! Ich hatte sie ihm geliehen!/{e} hat Geschichte, {n}! Welche, das denke ich mir gleich aus!
raise|Ich lege ein Königreich drauf! Ein kleines!/Höher! Ich habe schon die Wolken gesehen!/Drei Asse! Ach, was sage ich, fünf!
shove|Ich reite mitten hinein! Ohne Pferd! Ohne Hose!/Alles! Der Zar persönlich hat mir dazu geraten!
call|Ich folge dir bis zum Südpol! Links herum!/Ein Baron kneift nicht. Er reitet Umwege./Da muss ich dabei sein, sonst kann ich es nicht ausschmücken!
fold|Ich habe schon gewonnen. In der Fortsetzung./Diese Karten sind mir zu wahr./Ich verschwinde in einer Rauchwolke! … Stellt euch den Rauch bitte vor.
check|Mein Pferd denkt noch nach./Ich hole Luft für die nächste Geschichte.
win|Und am Ende heiratete ich den Pot!/Zeugen! Ich brauche Zeugen! Ausnahmsweise ist es wahr!/In hundert Jahren wird daraus eine Oper!
lose|Das streiche ich aus den Memoiren. Und ersetze es durch einen Löwen./Verloren? ICH? Nein, ich habe das Gold nur woanders geparkt!
nice|Mein Freund! Du bekommst ein Fürstentum! Sobald ich eines finde!
mean|Ich vergebe dir. So wie ich damals dem Vulkan vergab.
retort|{n}, deine Geschichten haben ja nicht einmal ein Pferd!/Schweig, {n}, oder ich erzähle die Wahrheit über dich! Und die denke ich mir aus!
greetback|{n}! Wir haben zusammen den Winter besiegt! Du trugst die Suppe!
think|So stand ich schon einmal vor zwei Türen. Ich nahm das Fenster./Augenblick, die Erinnerung ist noch nicht fertig erfunden.
morning|Ich habe vor dem Frühstück schon drei Riesen besiegt. Einer war ein Baum.
night|Die Sterne? Die habe ich sortiert. Alphabetisch.
hot|{n} siegt am laufenden Band! Das Band habe übrigens ich erfunden!
myhot|Drei! In der Zeitung werden es dreißig sein!
cold|Mein Glück ist auf Reisen. Letzte Karte kam aus Timbuktu.
badbeat|So ein Ende hätte mir mein Verleger um die Ohren gehauen!
lucky|{n}, das war ja glücklicher als mein Sturz in den Heuwagen des Sultans!
monster|{n}! Diese Hand! Gegen die habe ich in Persien einmal gekämpft!
hand|{h}! {n}, ich habe das einmal mit nur zwei Karten geschafft!
friend|{n}! Der zweitgrößte Aufschneider nach mir! Komm an meine Brust!
rival|{n}! Der Mann, der jede Wolke zählt und keine sieht!
cheer|Hurra, {n}! Man spanne die Enten an!
jeer|{n} gewinnt? In meiner Geschichte warst du nur der Stallbursche!
pal|{n}! Ich habe einen Berg nach dir benannt! Er ist sehr flach! Aber lang!
foe|{n}! Neulich habe ich dich im Traum besiegt! Achtmal! Und dann noch in echt, im Traum!
back|{n}! {d} Tage! Ich habe ein Suchheer aus Störchen losgeschickt!
won|{n}! Die {p} Chips! Ich erzähle überall, es sei ein Riese mit drei Armen gewesen!
lost|{n}! Mit deinen {p} Chips habe ich dem Mond einen neuen Anstrich spendiert!
du_fold|{n} glaubt jedes Märchen, wenn es groß genug ist! Herrlich! Ich habe große!
du_call|{n} will Beweise sehen. BEWEISE! Was für eine fantasielose Welt!
du_raise|{n} trägt dicker auf als ich! Das lasse ich nicht auf mir sitzen!
du_quiet|{n} sagt selten etwas. Und dann stimmt es. Unheimlich.
xmas|Ich habe den Weihnachtsbaum mit bloßen Händen gefangen! Er war sehr schnell!
silvester|Einmal hielt ich die Uhr an, da war das ganze Jahr zwei Tage länger!
ostern|Der Osterhase ist mein Patenkind. Ein guter Junge. Etwas hektisch.
halloween|Ich verkleide mich als ehrlicher Mann. Alle schreien!
revenge|{n}! Ich habe die alte Geschichte umgeschrieben! Heute führen wir sie auf!
gloat|{n}! Man singt schon Lieder über unser letztes Duell! Ich singe sie!
ace|Ein Ass! Mein Neffe! Grüß dich, Junge!
paired|Zwillinge! Ich habe einmal elf Zwillinge getroffen! Ja, elf!
flush3|Drei gleiche Farben! Ich habe die Farbe persönlich gemischt!
pot|Für solch einen Berg ritt ich einst rückwärts nach Venedig!
split|Geteilt! Wie damals mein Pferd! Es wurde wieder zusammengenäht!
place|{o}! Hier habe ich einst übernachtet! Auf dem Dach! Mit zwei Löwen!
at_xmas|Dieser Markt wurde für mich gebaut! Der Glühwein ist von meinem Vulkan!
at_final|Das Weltfinale! Das habe ich schon neunmal gewonnen! Leider sah es keiner!
long|{d} Hände! Und in jeder hatte ich vier Asse! Ungefähr!
rebuy|{n} steht wieder auf! So wie ich, nachdem mich der Blitz drei Meter kürzer machte!
bust|{n} ist gefallen! Aber herrlich gefallen! Ich mache es noch höher, wenn ich es erzähle!
byewin|{n} reitet reich davon! Morgen erzähle ich, das sei ich gewesen!
byelose|{n}, erzähl einfach, du hättest gewonnen! So mache ich das seit 300 Jahren!
@susi
greet|Bin ich schon auf Sendung? Ja? HIIII!/Kein Blitzlicht, bitte! … Wieso blitzt denn keiner?
idle|Ich hatte mal einen Schönheitssalon. Er ist abgebrannt. Sah aber toll aus!/Mein Therapeut hat ein Buch über mich geschrieben. Drei Bände!/Ich faste. Seit heute Morgen. Also seit dem dritten Croissant./Mein Parfum heißt „Verhaftet“. Es riecht nach Vanille und Ärger./Ich hab neulich mich selbst in einer Quizshow nicht erkannt./Alle sagen, ich soll was Eigenes machen. Ich mach nur Eigenes! Das ist ja das Problem!
tease|{n}, kleiner Tipp vom Profi: Beim Verlieren Kinn hoch, Tränen links!/Danke, {n}, das bezahlt meine Kaution!
grudge|{n}, du hast gerade meinen Endgegner freigeschaltet! Meine Mutter!/Das schneiden wir so, dass du schuld bist, {n}!
praise|{n}, du brauchst eine eigene Sendung! Ich moderiere!/Standing Ovations, {n}! Ich steh sogar wirklich auf!
allin|{n} springt aus der Torte! OHNE Torte!/{n}, das ist der Cliffhanger! Danach muss Werbung kommen!
glad|Ooooh, das wird mein Durchbruch! Der siebte!/Haltet mein Glas!
sad|Das ist der Teil, wo alle umschalten./Meine Wimpern lösen sich schon vor Kummer.
slow|Sag was! Stille ist tödlich fürs Fernsehen!
caller|Du guckst jede Folge! Bis zum bitteren Ende! Ich lieb dich!
raiser|Mehr Drama, mehr Glitzer, mehr Klagen! Vorsicht, Schätzchen!
folder|{n}, du bist wie mein dritter Mann. Immer schon halb zur Tür raus.
bluffed|{n}, du Schlitzohr! Das ist ein Kompliment! In meiner Branche das höchste!
rich|{n}, Liebling, hast du schon jemanden, der dein Geld verschwendet?
poor|{n}, Pleite ist auch nur ein Look. Trag ihn mit Stolz!
wear|{n}, {e} schreit „Skandal“! Und ich hör so was gern!/In {x} hätte ich drei Ehen gerettet, {n}!
raise|Mehr Pailletten!/Einmal Drama, bitte, extra groß!/Die Quote verlangt Opfer!
shove|Das ist das Finale! Alles! Und SCHNITT!/Wenn schon untergehen, dann live!
call|Ich bleib dran! Wie Kaugummi am roten Teppich!/Ich will wissen, wer mit wem!/Uuuh, das hat Potenzial!
fold|Diese Karten haben mich in der Presse beleidigt./Werbepause!/Das passt nicht zu meiner Marke.
check|Ich tu so, als wär mir das egal./Kurz atmen. Durch die Nase. Die neue.
win|Tränen! Ich brauch echte Tränen! Da, eine! Filmt das!/Comeback Nummer sechs! HEUTE!/Das wird ein Kinofilm! Ich spiel mich selbst! Jünger!
lose|Ich verlange eine Wiederholung! Mit anderem Ende!/So. Jetzt schneid ich mir einen Pony.
nice|Du bist echt! In dieser Branche! Halt mich!
mean|Weißt du, wie viele Leute mich hassen? ALLE! Und alle gucken zu!
retort|{n}, ich hab schon Leute verklagt, die nur geatmet haben!/Schreib es in die Kommentare, {n}! Unter die anderen neuntausend!
greetback|{n}! Haben wir uns nicht mal gegenseitig verklagt? Schön war das!
think|Was sagt mein Bauchgefühl? Hunger. Na toll./Tränen oder Tanz? Tränen oder Tanz?
morning|Wer ist denn bitte MORGENS wach? Die Polizei und wer noch?
night|Um diese Zeit verkauf ich sonst Pfannen im Fernsehen.
hot|{n} ist überall! Ich krieg schon Ausschlag! Vor Freude! Und Neid!
myhot|Dreimal! Ich fordere einen eigenen Stern! Am Himmel!
cold|Mein Horoskop sagt „Bleib liegen“. Hätt ich mal.
badbeat|SCHNITT! SCHNITT! Wo ist der Regisseur?!
lucky|{n}, damit kommst du nicht mal ins Regionalfernsehen! Und gewinnst!
monster|{n}, ich fall in Ohnmacht! Fängt mich jemand? Von links, bitte!
hand|{n} hat {h}! Das wird mein neues Tattoo!
friend|{n}! Hast du an die Fotografen gedacht? Nein? Dann noch mal reinkommen!
rival|{n}! Du hast mein Kleid „laut“ genannt! Im Fernsehen!
cheer|Bühne frei für {n}! Und ich steh direkt daneben im Bild!
jeer|{n} gewinnt? Gekauft! Ich kenn die Preise!
pal|{n}, du bist in meinem Testament! Du erbst die Schulden!
foe|{n}, ich hab einen Song über dich geschrieben! Er heißt „Warum“!
back|{d} Tage, {n}! Ich hab schon ein Interview über unsere Trennung gegeben!
won|{n}, seit den {p} Chips kauf ich Champagner beim Discounter! Weißt du, wie das AUSSIEHT?
lost|{n}, deine {p} Chips haben meine neue Nase bezahlt! Steht dir gut! Äh, mir!
du_fold|{n} geht, sobald es kracht. Schätzchen, bei mir kracht es IMMER!
du_call|{n} bleibt bis zum Abspann. Da muss ich wirklich liefern. Ohne Playback.
du_raise|{n} ist mehr Show als Inhalt! Endlich jemand wie ich!
du_quiet|{n} macht sonst keine Szene. Wenn doch: Evakuieren!
xmas|Ich hab dieses Jahr alle Ex-Männer eingeladen. Es gibt Buffet und Security.
silvester|Um Mitternacht verlieb ich mich immer. Neujahr hab ich Anwaltstermin.
ostern|Ich hab mich als Hase verkleidet. Privat. Einfach so. Schöner Tag!
halloween|Keiner erschrickt vor mir. Ich hab extra nichts abgedeckt!
revenge|{n}! Heute kommt die Fortsetzung! „Roxy schlägt zurück“! Mit Spezialeffekten!
gloat|{n}! Unsere letzte Folge hatte Traumquoten! Weil du so schön geweint hast!
ace|Ein ASS! Wie sein Auftritt! Diese Haltung!
paired|Doppelgängerin! Hatte ich auch! Sie hat meine Interviews gegeben!
flush3|Alles in einem Ton! Das Styling sitzt!
pot|Für die Summe heirate ich dich! Euch! Alle!
split|Teilen?! Wie bei meiner Scheidung!
place|{o}! Ich spür die Kameras! Hier sind doch Kameras?!
at_penthouse|Das Penthouse! Hier bin ich mal in den Pool gefallen! Und es gab gar keinen!
at_hall|Eine echte Halle! Publikum! Endlich! Alle vier!
long|{d} Hände! Das sind ja mehr Folgen als meine Serie hatte!
rebuy|{n} ist wieder da! Comebacks sind MEIN Ding, aber bitte!
bust|{n} wurde aus der Show gewählt! Kurzes Statement in die Kamera?
byewin|{n} geht auf dem Höhepunkt! Das hat bei mir keiner rechtzeitig gesagt!
byelose|Kopf hoch, {n}! Ich bin seit 2009 am Boden, und schau mich an! Ich glitzer!
@karl
greet|Frank hat Schuhe geputzt. Beide linke./ALLE DA? Frank auch da. Ganz da. Nix unterwegs verloren.
idle|Frank hat Ohr von Musiker. Hört immer Tuba./Katze hat Frank gern. Katze schläft auf Frank. Frank warm wie Heizung./Frank war beim Zahnarzt. Zahnarzt hat geweint. Vor Freude, sagt er./Eine Zehe von Tänzerin. Die will immer. Frank nicht./Frank kann nicht lügen. Birne macht dann so. Blink, blink./Schraube im Hals ist praktisch. Man kann Mantel dran hängen.
tease|{n}, Frank nimmt Chips. Frank passt gut auf. Versprochen./Frank hat {n} plattgemacht. War keine Absicht. Frank ist schwer.
grudge|{n}, Frank zählt bis zehn. Eins. Zwei. … Was kommt dann?/Das hat wehgetan, {n}. In Bein. In fremdem Bein.
praise|{n} ist klug. Frank auch gern klug. Dienstag vielleicht./Gut gemacht, {n}! Frank stampft! Entschuldigung, Boden!
allin|{n} gibt ALLES her? Auch Arm? Nein? Nur Chips. Gut./{n} knallt! Frank hält sich Ohren zu. Alle drei!
glad|Hihi. Hihihi. Nix. Frank hat gar nix. Hihi./Herz macht bumm. Herz von Trommler.
sad|Frank macht Augen zu. Vielleicht andere Karten, wenn auf./Alles nass. Naht nass. Karten nass.
slow|Frank kennt das. Gedanke ist drin, kommt nicht raus.
caller|{n} geht mit, Frank geht mit. Wer geht vor?
raiser|{n} macht Turm. Frank hat Angst. Turm fällt immer um, wenn Frank guckt.
folder|{n} schläft? Frank deckt {n} zu. Mit Tischdecke.
bluffed|{n} hat geschwindelt? Frank hat geglaubt. Frank glaubt auch an Hosenknöpfe.
rich|{n} hat so viele! Frank kann nur bis {n} zählen.
poor|{n}, Frank hat noch Finger übrig. Kann man tauschen?
wear|{x} schön. Doktor hat Frank nur Schrauben gegeben./Frank hält {v} ganz vorsichtig. Knack. Oh. War nur Frank.
raise|Frank legt drauf. Vorsicht, schwer./Birne gelb. Gelb heißt: bisschen mehr./Zwei Damen haben Frank zugenickt.
shove|GEWITTER! ALLES!/Frank schiebt. Tisch rutscht mit. Entschuldigung. ALLES.
call|Frank bleibt. Frank sitzt gerade so gut./Neugierig. Hirn von Nachbarin./Frank hat schon Schuhe an. Frank geht mit.
fold|Tschüss, Karten. Frank war nett zu euch./Nix für Frank. Frank isst Suppe./Karten machen Kopf aua.
check|Frank tippt. Ganz sanft. Rums./Frank hat nix gehört. Ohr abgefallen.
win|Frank tanzt! Alle weg! Frank TANZT!/Das ist für Doktor! Und für alle elf!/Frank glücklich. Kabel summt.
lose|Chips weg. Frank sucht unter Tisch. Nein. Weg./Frank ist jetzt ein bisschen lose.
nice|Frank hat auch Gesicht! Schau! … Moment, war falsch rum. Jetzt!
mean|Frank hat Taschentuch. Von Beerdigung. Vielen Beerdigungen.
retort|{n} hat großen Mund. Frank hat drei Münder in Schublade./Frank ist nicht dumm, {n}. Frank ist nur vom Dachboden.
greetback|Frank hat {n} schon gehört! Mit Ohr Nummer zwei!
think|Eine Hälfte sagt ja. Andere Hälfte ist von Lehrer. Sagt „Setzen, sechs“./Birne flackert. Birne flackert …
morning|Frank hat schlecht geladen heute Nacht. Kein Wetter.
night|Mond schön. Frank macht Wolf nach. Uuuh. Nachbar schimpft.
hot|{n} hat Steckdose gefunden! Darf Frank auch?
myhot|Drei! Frank hat drei! Frank kennt Zahl jetzt!
cold|Birne nur noch wie Kerze.
badbeat|Frank hatte schon gelacht! Lachen muss jetzt zurück in Bauch!
lucky|{n} hat Glück. Frank hatte mal Glück. War in linker Hand. Hand ist weg.
monster|{n} hat RIESE! Frank kennt Riese! Frank ist Riese!
hand|{n} hat {h}! Frank sagt Wort dreimal. {h}. {h}. {h}. Schön.
friend|Oma {n} da! Frank hat extra Naht gewaschen!
rival|{n}. Letztes Mal Blitz. Frank hat drei Tage nach Toast gerochen.
cheer|{n}! {n}! {n}! Frank hat Fahne gemacht! Aus Hemd!
jeer|{n} gewinnt? Frank guckt weg. Kopf zu weit gedreht. Hilfe.
pal|{n}! Frank hat {n} vermisst. Mit ganzem Herz und zwei halben.
foe|{n}. Frank hat Mistgabel gesehen. War es {n}? Frank fragt nur.
back|{d} Tage ohne {n}. Frank hat Stein {n} genannt. Stein war auch nett.
won|{n} hat {p} Chips. Waren in Franks Bein versteckt. Bein ist jetzt leichter.
lost|Frank hat von {p} Chips von {n} Blume gekauft. Blume heißt {n}.
du_fold|{n} läuft weg, wenn Frank aufsteht. Alle laufen weg. Frank steht jetzt öfter auf.
du_call|{n} bleibt immer. {n} hat keine Angst vor Frank. Schön. Aber teuer.
du_raise|{n} macht RUMMS und Frank schaut nach. Kein Schrank umgefallen. Nur {n}.
du_quiet|{n} sagt nie was. Wenn doch, ist Feuer. FEUER SCHLECHT.
xmas|Frank hat allen Socken geschenkt. Frank hat immer eine übrig.
silvester|Rakete! Feuer schlecht. Aber … schön. Hm. Frank verwirrt.
ostern|Hase ist weggelaufen. Frank wollte nur streicheln.
halloween|Frau hat gesagt: „Tolle Maske!“ Frank hat gezogen. War keine Maske.
revenge|{n}! Frank hat neues Teil! Pokerdaumen! Heute besser!
gloat|{n}! Frank hat letztes Mal gewonnen. Frank wollte es nur noch mal sagen. Gewonnen.
ace|Großes A. A wie Arm. Hat jemand Arm?
paired|Zwei gleiche! Wie Franks Augen! Fast!
flush3|Alles gleiche Farbe. Bei Frank ist jeder Finger anders.
pot|So hoch! Frank hält Pot fest, sonst fällt er um.
split|Halb für dich, halb für Frank. Frank kennt halb.
place|{o} schön. Tür klein. Frank war erst zu groß. Dann ging es. Tür kaputt.
at_halloween|Haus gruselig. Frank zu Hause!
at_garden|Blumen! Frank riecht dran. Blumen riechen auch an Frank. Blumen traurig.
long|{d} Hände! Frank hat nur zwei. Und eine in Tasche.
rebuy|{n} hat neue Chips! Wie Frank neue Teile! Geht immer weiter!
bust|{n} ist leer. Frank kann {n} wieder zusammennähen! Nein? Gut.
byewin|{n} geht. Mit viel. Frank winkt. Hand winkt noch, wenn {n} weg ist.
byelose|{n} geht. Traurig. Frank schenkt Knopf. Knopf hilft immer.
@jonas
greet|Willkommen beim Investorentreffen! Mitnehmen dürft ihr: nichts!/Rico Rendite! Wer meinen Vortrag kennt, weiß: Er ist gleich!
idle|Ich habe heute ein Start-up gegründet, verkauft und verklagt. Vor dem Mittagessen!/Mein Büro ist die Cloud. Wörtlich. Ich habe die Miete nicht bezahlt./Unser neues Produkt: Wasser. Aber in der App!/Ich sage nie „Schulden“. Ich sage „Zukunft“./Im Obstkorb ist nur noch der Korb. Wachstumsschmerzen!/Meine Lebensgeschichte gibt es als Kurs. 999 Chips. Ohne Rückgabe.
tease|{n}, du bist jetzt offiziell Business Angel. Meiner!/Kein Grund zur Panik, {n}! Es ist nur dein ganzes Geld!
grudge|{n}, das wird in der Pressemitteilung „Umstrukturierung“ heißen!/Ich habe dich als Risiko markiert, {n}! Rot! Fett!
praise|{n}, das hatte Vision! Ich schreib es unter meinem Namen!/Du gehst direkt in meine Präsentation, {n}! Folie zwei!
allin|{n} verbrennt Kapital! Und ich steh hier ohne Würstchen!/Alles, {n}? Ohne Prospekt? Ich weine vor Stolz!
glad|Einhorn! Ich rieche ein Einhorn!/Bitte alle Anleger kurz jubeln!
sad|Wir nennen das „Lernphase“./Die Folie überspringen wir.
slow|Während du denkst, habe ich drei Firmen gegründet. Zwei sind schon weg.
caller|Du unterschreibst alles! Lies das bitte weiter nicht!
raiser|Mehr Tempo als Bremsen! Ich erkenne mich wieder!
folder|{n}, wer nur beobachtet, ist kein Investor. Der ist die Aufsicht!
bluffed|{n}, eine Scheinfirma! Bei MIR! Das ist so, als würde man einen Koch bekochen!
rich|{n}! Setz dich! Kaffee? Vertrag? Kaffee?
poor|{n}, unter uns: Mit zwei Chips und einer guten Schriftart sammelst du Millionen!
wear|{n}, {e} wirkt seriös! Kann ich mir das für die Gerichtsverhandlung leihen?/{x}! {n}, das schreiben wir als Dienstkleidung ab!
raise|Noch ein paar Nullen dranhängen!/Das Wachstum muss sichtbar sein!/Wer bremst, wird geprüft!
shove|Die Portokasse! Die Kaffeekasse! ALLES!/Der große Pitch! Alles auf Rico!
call|Ich nehm Anteile./Ich bin schon mit Schlimmerem mitgegangen. In Handschellen./Klar. Das zahlt der nächste Investor!
fold|Wir trennen uns von diesem Geschäftsbereich./Das war ein Pilotprojekt./Die Zahlen geb ich euch nächste Woche.
check|Ich lass die Anwälte lesen./Marktbeobachtung.
win|Dividende! Für MICH!/Das hab ich kommen sehen! Rückwirkend!/Skaliert! Skaliert! SKALIERT!
lose|Das Geld ist nicht weg. Es hat jetzt nur ein anderer Gründer./Ich gründe sofort eine Stiftung. Für mich.
nice|Du bekommst Aktien! Vom Papier her schön!
mean|Das ist Rufmord! Wobei, da war nicht mehr viel.
retort|{n}, ich habe Mahnungen, die sind netter als du!/Kritik nehme ich nur per Einschreiben, {n}. An die alte Adresse.
greetback|{n}! Ich hab dich in meine Verteilerliste gesetzt! Raus kommst du da nicht mehr!
think|Was würde ein Milliardär tun? Und was tun die Zellennachbarn?/Lass mich kurz so tun, als würde ich rechnen.
morning|Ich habe um vier Uhr meditiert. Beim Verhör.
night|Um diese Zeit unterschreibt man die besten Verträge. Und liest die schlechtesten.
hot|{n} läuft heißer als mein Drucker am Prüfungstag!
myhot|Dreimal Rekord! Wo ist die Titelseite?!
cold|Meine Zahlen sind heute sehr … modern.
badbeat|Das storniere ich! Wo storniert man das?!
lucky|{n}, kein Plan, kein Produkt, voller Erfolg! Lehr mich!
monster|{n}, dafür gründe ich sofort eine Religion! Steuerfrei!
hand|{h}! {n}, wir gehen damit morgen früh an die Presse!
friend|{n}! Lass uns heute was Verbotenes tun! Eine echte Rechnung schreiben!
rival|{n}! Du hast mein Seminar mit „Quatsch“ bewertet! Es hieß aber „Quark“!
cheer|{n}! Ich wusste es! Ich hab dich nur nie erwähnt!
jeer|{n} gewinnt? Künstlich aufgeblasen! Ich erkenn so was!
pal|{n}! Du bist der einzige Kontakt, der nicht von einem Anwalt kommt!
foe|{n}! Du stehst in meinem Geschäftsbericht unter „Höhere Gewalt“!
back|{n}! {d} Tage! Hast du für mich ausgesagt? Gut, gut!
won|{n}, wegen der {p} Chips mussten wir den Obstkorb leasen!
lost|{n}! Aus deinen {p} Chips wurden über Nacht {p} Visitenkarten!
du_fold|{n} zieht sich bei der kleinsten Schlagzeile zurück. Ich bestelle Schlagzeilen!
du_call|{n} investiert blind. Jetzt brauch ich plötzlich ein echtes Produkt. Schock!
du_raise|{n} ist ein Hype! Ich kenn Hypes! Ich BIN einer!
du_quiet|Wenn {n} einsteigt, war das Insiderwissen. Raus, raus, raus!
xmas|Ich habe dem Christkind ein Rebranding verkauft! „Kriss“! Mit zwei S!
silvester|Jahresabschluss! Welches Jahr? Ich nehm 2019, das war sauber!
ostern|Ich verkaufe Eier-Anteile! Das Ei selbst sehen Sie nie!
halloween|Kinder an der Tür! Ich hab ihnen Aktien gegeben. Sie haben geweint.
revenge|{n}! Heute machen wir eine Nachfinanzierung! Du zahlst!
gloat|{n}! Mein größter Einzelinvestor! Wieder dabei?
ace|Ein Ass! Der Leitindex schießt hoch!
paired|Verdopplung! In nur einer Karte! Schreibt das auf!
flush3|Einheitliches Markenbild! Sehr gut!
pot|Diese Summe klingt nach einer Insel! Ohne Auslieferung!
split|Joint Venture! Klingt besser als „halb verloren“!
place|{o}! Ich sehe hier Potenzial für 400 Eigentumswohnungen!
at_penthouse|Das Penthouse! Hier hab ich gewohnt! Bis die Schlösser getauscht wurden!
at_silvester|Dachterrasse! Von hier kann ich meine alten Firmen sehen! Und die Absperrbänder!
long|{d} Hände! Und noch keine einzige Hausdurchsuchung! Läuft!
rebuy|{n} bucht frisches Kapital! SO sieht Vertrauen aus!
bust|{n} ist insolvent! Willkommen im Club! Wir haben Jacken!
byewin|{n} steigt auf dem Hoch aus! Frechheit! Das wollte ich machen!
byelose|{n}, nenn es „Exit“! Klingt sofort nach Erfolg!
@clara
greet|Rubina geht vor Anker! Wer sitzt auf meinem Fass?/Der Papagei sagt Hallo. Er meint es nicht so.
idle|Ich hab einen Hai gezähmt. Er kann „Sitz“. Mehr trau ich mich nicht./Mein Säbel ist stumpf. Ich hab ihn als Pfannenwender benutzt./Seekrank wird man nur an Land!/Der Papagei führt das Logbuch. Laut ihm bin ich 2,40 groß und er ist Käpt'n./Ich hab mal eine Insel entdeckt. Sie hieß Rügen. War schon besetzt./Mein Holzbein? Hab ich nicht. Das ist ein Stuhl.
tease|{n}, du bist leer wie ein Rumfass am Sonntag!/Die Flagge runter, {n}! Und die Chips rüber!
grudge|{n}! Ich salz dir die Hängematte!/Dafür lass ich dich drei Wochen Kartoffeln schälen, {n}!
praise|{n}, der Papagei hat salutiert! Mit dem falschen Flügel, aber immerhin!/Du riechst nach Sieg, {n}! Und ein bisschen nach Fisch!
allin|{n} springt ins Wasser, ohne nach Haien zu schauen!/Alles über Bord! {n} ist verrückt! Ich mag das!
glad|Harrr! Das X auf der Karte!/Der Papagei hat die Augen aufgerissen. Alle beide! Verflixt, verrät der mich?
sad|Rum ist alle, Karten sind Murks./Ein Netz voller alter Stiefel.
slow|Da wächst ja schon Moos an deinem Anker!
caller|Du springst auf jedes Deck! Schau vorher, ob ein Schiff drunter ist!
raiser|Schon wieder Kanonen! Denk an die armen Möwen!
folder|{n}, du bist ja öfter im Beiboot als an Bord!
bluffed|{n}, das Seeungeheuer war ein Baumstamm! Und ich hab geschrien!
rich|{n}, dein Schiff liegt so tief, da kommen die Fische rein!
poor|{n}, du schwimmst auf einer Planke! Mach Platz, ich setz mich dazu!
wear|{n}! {x}! Beim dreizehnten Entern hätt ich dafür gemeutert!/{e} würde meinem Papagei auch stehen, {n}! Er probiert es schon!
raise|Lade nach! Doppelte Ladung!/Hisst das Großsegel!/Mehr Wind, mehr Gold!
shove|Die Planke läuft heut jemand! ALLES!/Schiff, Säbel, Papagei! Alles! … Der Papagei protestiert!
call|Ich häng mich mit dem Enterhaken ran!/Neugierig wie eine Möwe am Fischbrötchen!/Aye, ich bleib an Deck!
fold|Riff voraus! Abdrehen!/Diese Karten haben Skorbut./Rettungsboot!
check|Ich halt das Fernrohr falsch rum. Moment./Leinen locker.
win|Goldregen auf dem Achterdeck!/Der Papagei kriegt einen Keks! Ich krieg den Rest!/Kerbe in den Säbel! Schon wieder!
lose|Das Logbuch sagt: „Selber schuld.“ Danke, Papagei./Die See gibt, die See nimmt. Heut nimmt sie wie verrückt.
nice|Aye! Dich lass ich auch mal ans Steuer! Im Hafen!
mean|Wasch dir den Mund mit Seewasser!
retort|{n}, sogar mein Zwieback hat mehr Biss!/Du hast eine Zunge wie ein Tau, {n}! Lang und ausgefranst!
greetback|{n}! Dich hat ja die Flut wieder hergespült!
think|Der Wind dreht … oder dreh ich mich?/Karte sagt links. Papagei sagt „Blödmann“.
morning|Wer als Letzter aufsteht, schrubbt! … Oh. Ich.
night|Der Klabautermann klopft. Oder das ist mein Bein.
hot|{n} hat Neptun auf der Gehaltsliste!
myhot|Drei Volltreffer! Der Papagei sagt „Angeber“! Stimmt!
cold|Das Glück ist über Bord. Ohne Rettungsring.
badbeat|Der Schatz war schon IM BOOT! Und das Boot hatte ein LOCH!
lucky|{n}, du bist gegen eine Schatzinsel getrieben! Rückwärts!
monster|{n}, das ist der Weiße Wal unter den Händen!
hand|{h}! {n}, das tätowier ich mir! Auf den Papagei!
friend|{n}! Du warst schon immer mein liebster Leuchtturm!
rival|{n}! Mein Ohrring ist weg! Und DU sitzt da und lächelst!
cheer|Drei Hoch auf {n}! Hoch! Hoch! … Papagei, HOCH!
jeer|{n} gewinnt? Ein Fass schwimmt auch, wenn es leer ist!
pal|{n}! Ich hab dir die Hälfte vom Schatz zurückgelegt! Na gut, ein Viertel! Der Papagei weiß, wo!
foe|{n}! Deinetwegen hab ich eine Planke frisch gehobelt!
back|{n}! {d} Tage auf See? Und kein Sonnenbrand? Wo warst du WIRKLICH?
won|{n}, für die {p} Chips musste ich einen Anker verpfänden! Weißt du, wie peinlich Treiben ist?
lost|{n}, deine {p} Chips haben ein Eigenleben! Ich hör sie nachts klimpern! Herrlich!
du_fold|{n} hat Angst vor schwarzen Flaggen! Ich hab noch drei im Schrank!
du_call|{n} geht mit jedem Schiff unter! Dann nur noch mit dem guten Kahn raus!
du_raise|{n} macht viel Pulverdampf! Dahinter steht oft nur ein Ruderboot!
du_quiet|{n} schießt selten, aber mit Eisen! Köpfe runter!
xmas|Statt Baum hab ich einen Mast geschmückt! Der Papagei ist die Spitze!
silvester|Ein neues Jahr, ein neues Loch im Rumpf! Prost!
ostern|Ich hab die Eier vergraben und eine Karte gemalt! Der Papagei hat sie gegessen. Schon wieder!
halloween|Alle Kinder waren als Pirat da! Ich hab sieben neue Matrosen!
revenge|{n}! Ich hab seit letztem Mal den Kompass auf DICH eingestellt!
gloat|{n}! Willkommen zurück auf der Planke! Du kennst ja den Weg!
ace|Ein Ass! Der Käpt'n steht an Deck!
paired|Zwei Säbel! Gekreuzt!
flush3|Alles eine Flagge! Freund oder Feind?
pot|Das ist kein Pot, das ist eine Galeone!
split|Halbe Beute! Der Papagei verlangt trotzdem seinen Anteil!
place|{o}! Kein Hafen, kein Rum, aber gemütlich! Hier geh ich an Land!
at_beach|SAND! MEER! Hier hab ich mal was vergraben! Bitte alle aufstehen!
at_pub|Eine Hafenkneipe! Ohne Hafen! Egal!
long|{d} Hände! Länger war nur die Fahrt ums Kap! Mit weniger Zwieback!
rebuy|{n} hat das Leck geflickt! Volle Fahrt!
bust|{n} geht unter! Mütze ab! Papagei, sei EINMAL still!
byewin|{n} segelt mit vollem Laderaum davon! Verfolgung! … Ach, Wind ist weg.
byelose|{n}, jeder gute Pirat war mal schiffbrüchig! Ich siebenmal!
@max
greet|Guten Abend. Ich bin zu Fuß gekommen. Das Fliegen macht der Rücken nicht mehr mit./Verzeiht, dass ich nicht im Spiegel an der Bar erscheine. Ich bin wirklich hier.
idle|Ich habe drei Pestwellen und einen Umzug überlebt. Der Umzug war schlimmer./Mein Diener bringt mir jeden Abend Tomatensaft. Er zittert immer noch dabei./Schloss mit 80 Zimmern. Und dann schläft man im Keller./Im Fitnessstudio heißt es „Komm ans Licht“. Ich habe gekündigt./Ein Fledermaus-Kostüm im Angebot? So nennt ihr das also./Ich kannte Mozart. Er hatte einen schönen Hals.
tease|Nur ein kleiner Stich, {n}. Du spürst ihn erst morgen./Ich danke für die Einladung, {n}. In deinen Stapel.
grudge|{n}. Ich habe schon ganze Adelshäuser für weniger überdauert./Silberbesteck, {n}? Sehr witzig.
praise|{n}, du hast das Zeug zum Unsterblichen. Sag Bescheid./Vortrefflich, {n}. Mein Herz hätte beinahe geschlagen.
allin|{n} zieht den Vorhang auf! Am hellen Tag!/Alles, {n}? Mit so viel warmem Leichtsinn!
glad|Ein Bukett von Erde, Eisen und Triumph./Hmm. Vollmundig.
sad|Schal. Verdünnt. Abgestanden./Weihwasser mit Kohlensäure.
slow|Ich habe einmal 90 Jahre auf eine Antwort gewartet. Es war „Nein“.
caller|Du klopfst an jede Gruft. Eines Tages macht einer auf.
raiser|So viel Fackelschein. Hast du auch das Dorf mitgebracht?
folder|{n} schließt schon wieder das Fenster. Ich stehe hier draußen im Regen.
bluffed|{n}, das war Rote Bete. ROTE BETE. Und ich habe die Zähne schon draußen gehabt.
rich|{n}, so üppig. Man möchte dich fast … beglückwünschen.
poor|{n}, du wirkst anämisch. Ich kenne mich da aus.
wear|{n}, {e} hätte bei der Beerdigung meines Großonkels Eindruck gemacht. Er auch./{x}. Trägt man das heute? Ich habe sechs Moden verpasst.
raise|Ich trete einen Schritt näher./Ein Schluck mehr./Der Umhang weht. Es ist gar kein Wind.
shove|Die ganze Ahnengalerie. Alles./Für eine Nacht wie diese lebt man ewig.
call|Ich folge lautlos./Nur ein Blick. Ich beiße nicht. Statistisch selten./Wer ewig lebt, hat Zeit für Neugier.
fold|Zu viel Sonne auf diesem Blatt./Das überlasse ich den Sterblichen./Ich löse mich in Nebel auf. Kurz.
check|Ich hänge ein wenig von der Decke./Still. Ich höre den Keller.
win|Ich bin ganz gerührt. Und nicht geschüttelt. Nur gesättigt./Darauf einen Tomatensaft. Mit Pfeffer!/583 Jahre Übung. Endlich.
lose|Das war ein Sonnenaufgang von einer Hand./Ich ziehe mich zurück. In mich. Und in Holz.
nice|Du bist zu freundlich. Komm nie allein in mein Schloss.
mean|Das hätte sich 1490 niemand zweimal getraut.
retort|{n}, ich habe Spinnen, die netzwerken besser./Leise, {n}. Du weckst die Verwandtschaft.
greetback|{n}. Du trägst heute ein anderes Shampoo. Schade.
think|Vor 200 Jahren hätte ich gezögert. Vor 300 auch. Moment./Soll ich fliegen oder klopfen?
morning|Ist das … LICHT? Unter dem Türspalt?
night|Die Nacht ist jung. Im Gegensatz zu mir.
hot|{n} blüht ja richtig auf. Diese Wangen. Diese Farbe.
myhot|Dreimal satt. Das hatte ich zuletzt beim Wiener Kongress.
cold|Selbst meine Fledermäuse fliegen gegen die Wand.
badbeat|Ein Holzpflock! Mit Schleife!
lucky|{n}, dich hat eine Wolke gerettet. Vor der Sonne. Mich nie.
monster|{n}, vor so etwas läuten bei uns im Dorf die Glocken.
hand|{n}. {h}. Ich verneige mich. Es knackt ein wenig.
friend|{n}. Keine Spiegel, keine Fragen. Ein Traum von einem Sitznachbarn.
rival|{n}. Ich rieche deine Pizza bis nach Siebenbürgen.
cheer|Bravo, {n}! Ich klatsche lautlos. Handschuhe.
jeer|{n} gewinnt. Auch Mücken nennen sich Blutsauger.
pal|{n}. Ich habe mir deinen Geburtstag gemerkt. In Stein. Mit Platz für das andere Datum.
foe|{n}. Ich träume von dir. Kopfüber.
back|{d} Tage, {n}. Ich habe in der Zeit einmal geblinzelt und die Gruft gefegt.
won|{n}, {p} Chips. Das war mein Umhang-Budget für dieses Jahrhundert.
lost|{n}, mit deinen {p} Chips habe ich den Sarg neu gepolstert. Samt. Danke.
du_fold|{n} flüchtet, bevor es dunkel wird. Ich mache das Licht früher aus.
du_call|{n} hat keinerlei Respekt vor alten Schlössern. Ich brauche echte Gespenster.
du_raise|{n} rasselt mit fremden Ketten. Ich kenne den Klang von echten.
du_quiet|Hebt {n} die Fackel, brennt es. Ich nehme den Geheimgang.
xmas|Ich habe einen Schneemann gebaut. Blass, kalt, still. Fast Familie.
silvester|Euer Feuerwerk ist hübsch. 1683 war lauter.
ostern|Auferstehung? Mache ich jeden Abend.
halloween|Ein Kind trug meine Zähne aus Plastik. Ich bin sehr gerührt.
revenge|{n}. Ich habe über unser letztes Treffen geschlafen. In der Kiste. Schlecht.
gloat|{n}. Du kommst freiwillig zurück. Sie kommen immer freiwillig zurück.
ace|Ein Ass. Es glänzt. Hoffentlich kein Silber.
paired|Zwei nebeneinander. Wie ein Biss.
flush3|Drei Tropfen aus derselben Flasche.
pot|Dieser Kelch ist voll. Randvoll.
split|Geteilt. Wie ein Zahn nach einer Halskrause.
place|{o}. Hübsch. Aber wo sind die Kerzen?
at_halloween|Ein Geisterhaus! Das ist mein Ferienhaus. Schuhe aus, bitte.
at_garden|Ein Gartenabend. Wehe, einer wirft Knoblauch auf den Grill.
long|{d} Hände. Für euch ein Abend. Für mich ein Räuspern.
rebuy|{n} hat nachgefüllt. Wie zuvorkommend.
bust|{n} ist leer. Bis auf den letzten Tropfen. Ich war es nicht allein.
byewin|Du gehst, {n}? Satt und reich? Nimm nicht den Weg durch den Wald.
byelose|Leb wohl, {n}. Verloren hast du nur Chips. Ich habe drei Weltreiche verloren.
@yuki
greet|Login erfolgreich. Ihr habt noch eine TÜR? Zum Aufmachen? Süß./Hi. Ich bin die in Neon. Euer Bild ruckelt.
idle|Ich hab heute eine Telefonzelle gesehen. Ich hab geweint./In 2184 gibt es keine Staus. Nur sehr volle Himmel./Ich hab meinem Toaster das Rauchen abgewöhnt./Euer Museum in 2184 hat einen Raum nur für Ladekabel. Riesig./Ich hab das Lied im Radio gehackt. Es ist jetzt gut./Münzen! Ihr bezahlt mit METALL! Ich liebe euch.
tease|{n}: Kontostand aktualisiert. Nach unten./Dein Schutzschild war aus Papier, {n}. Mit Muster.
grudge|{n}, ich hab deine Weckzeit auf 4:04 gestellt./Okay {n}, dein Bildschirmhintergrund ist jetzt mein Gesicht.
praise|{n}, das war Speedrun-Niveau./Ich speichere das, {n}. In Farbe.
allin|{n} zieht den Stecker und hält ihn hoch!/Volle Übertaktung bei {n}. Riecht schon komisch.
glad|Grün, grün, grün./Der Code läuft beim ersten Mal. Gruselig.
sad|Pixelbrei./Das Level ist kaputt.
slow|Der kleine Kreis dreht sich. Und dreht sich.
caller|Du akzeptierst alle Bedingungen, ohne zu scrollen.
raiser|Du hältst die Taste gedrückt, oder?
folder|{n}: letzte Aktivität vor sehr langer Zeit.
bluffed|{n}, das war eine Phishing-Mail. Und ich hab geklickt. ICH.
rich|{n}, dein Inventar ist voll. Willst du was fallen lassen? Hier? Bei mir?
poor|{n}, du spielst ja im Hardcore-Modus.
wear|{n}, {e} ist in 2184 verboten. Zu schön./Ist {x} ein Skin? Gibt es den auch in Glow?
raise|Mehr Rechenleistung./Ich öffne einen zweiten Tab./Level up.
shove|Alles auf eine Kopie. Ohne Kopie./Overload. JETZT.
call|Ich zieh mit. Latenz null./Download gestartet./Zeig mal deinen Quellcode.
fold|Prozess beendet./Alt F4./Diese Karten sind Alpha-Version.
check|Hintergrundmodus./Ich schau nur durch die Kamera.
win|Highscore./Admin-Rechte bestätigt./Zu leicht. Ich schalt mal auf „schwer“.
lose|Game over. Münze einwerfen./Wer hat meinen Speicherstand gelöscht?
nice|Aww. Analoge Gefühle!
mean|Ich hab gerade deinen Kühlschrank auf 30 Grad gestellt.
retort|{n}, du hast WLAN, aber keine Verbindung./Stummgeschaltet, {n}. Deine Lippen sind lustig.
greetback|{n}! Dein Avatar hat mehr Haare.
think|Ich frag kurz mein Zukunfts-Ich. Es lacht./Sekunde. Drei Zeitlinien offen.
morning|Sonnenlicht ohne Abo! Wahnsinn!
night|Jetzt sind alle Kameras mein.
hot|{n} hat Gott-Modus an. Wo ist der Schalter?
myhot|Drei! Ihr könnt jetzt „Hacks!“ rufen. Machen alle.
cold|Glück: 404.
badbeat|Das war kein River, das war ein Exploit!
lucky|{n}, du bist durch die Wand gelaufen und im Tresorraum gelandet.
monster|{n}, sowas gibt es erst ab Level 90!
hand|{n}: {h}. Screenshot. Rahmen. Wand.
friend|{n}! Ich hab dir ein Update gestrickt. Mit Liebe und ohne Neustart.
rival|{n}, meine Signifikanz ist größer als deine. Und sie leuchtet.
cheer|{n}! Konfetti-Skript ausgeführt!
jeer|{n} gewinnt. Bitte Server neu starten. Alle.
pal|{n}! Ich hab die Zukunft geändert, damit wir wieder zusammen sitzen!
foe|{n}. In 40 Zeitlinien verlierst du heute. In einer nicht. Hoffentlich nicht diese.
back|{n}! {d} Tage! Ich hab deinen Status alle vier Sekunden neu geladen!
won|{n}, wegen der {p} Chips läuft bei mir nur noch die Gratisversion von allem.
lost|{n}, deine {p} Chips sind jetzt ein Hologramm-Hund. Er heißt Beute.
du_fold|{n} schließt beim ersten Pop-up alles. Ich programmier mal eins.
du_call|{n} hat keinen Spam-Filter. Dann schick ich nur noch Wichtiges.
du_raise|{n} schreibt alles in Großbuchstaben. Ich les das jetzt klein.
du_quiet|{n} sendet nie. Wenn doch: Notruf. Ausloggen!
xmas|Ich hab die Lichterkette der ganzen Straße gehackt. Sie morst jetzt Witze.
silvester|Drei, zwei, eins … Neustart!
ostern|Ich hab allen Eiern eine Seriennummer gegeben. Eins fehlt.
halloween|In 2184 ist das gruseligste Kostüm: Akku leer.
revenge|{n}. Ich hab unsere letzte Runde gepatcht. Version 2.0 ist gemein.
gloat|{n}! Dein letzter Spielstand lädt noch bei mir. Er weint.
ace|Ass geladen. Alle checken ihre Taschen.
paired|Strg C, Strg V.
flush3|Farbfilter aktiv.
pot|Der Pot braucht bald einen eigenen Server.
split|Datei geteilt. Bearbeiten dürfen beide.
place|{o}. Dreimal hier eingecheckt. In drei Jahrhunderten.
at_space|Raumstation! Oh, das alte Modell! Wie süß! Mit KABELN!
at_train|Ein Zug auf SCHIENEN! Der kann ja nicht mal abbiegen!
long|{d} Hände. Dein Gerät möchte jetzt eine Pause. Ich nicht.
rebuy|{n} hat ein Extraleben eingelöst. Pling!
bust|{n} hat die Verbindung zum Glück verloren.
byewin|{n} loggt sich mit Beute aus. Klassischer Pro-Move.
byelose|{n}, das war nur das Tutorial. Komm wieder.
@viktor
greet|Guten Abend. Drei von Ihnen haben heute gelogen. Einer beim Bäcker./Bitte bleiben Sie sitzen. Der Tatort darf nicht verändert werden.
idle|Ich habe 140 Sorten Zigarrenasche bestimmt. Und wieder nicht geschlafen./Der Stuhl dort knarrt in b-Moll. Er wurde kürzlich verrückt./Man unterschätzt Briefträger. Niemand sieht sie, alle öffnen./Mein Bruder ist klüger als ich. Er ist nur zu faul zum Aufstehen./Langeweile ist mein gefährlichster Gegner. Sie sind der zweite./Ein Regenschirm, trocken, bei diesem Wetter. Jemand kam durch den Keller.
tease|Die Lösung stand auf Ihrer Stirn, {n}. In Druckbuchstaben./Sie haben den falschen Verdächtigen geschützt, {n}: Ihr Paar.
grudge|{n}. Ein blinder Fleck. Meiner. Ich werde ihn untersuchen./Bemerkenswert unverschämt, {n}. Ich bin beinahe erfreut.
praise|{n}, eine lückenlose Beweiskette. Chapeau./Endlich, {n}! Jemand, der zwei Dinge gleichzeitig bemerkt.
allin|{n} hat die Hand gehoben, bevor die Frage kam. Aufschlussreich./Kein Zittern, {n}. Entweder Unschuld oder sehr viel Übung.
glad|Ah. Der Hund hat gebellt./Die Fußspur führt genau zu mir. Reizend.
sad|Schlamm. Falscher Bezirk./Dieser Flop hat ein Alibi.
slow|Ihr linkes Knie wippt. Es hat sich bereits entschieden.
caller|Sie öffnen jeden Brief. Auch die mit dem Totenkopf.
raiser|Viel Rauch, {n}? Dann suche ich jetzt nach dem Feuer. Und finde keines.
folder|{n} sitzt sehr still. So sitzen Zeugen. Oder Täter.
bluffed|{n}, die Leiche ist aufgestanden und gegangen. Mit meinen Chips.
rich|{n}, zehn Türme, alle gleich hoch. Sie waren ein ordentliches Kind.
poor|{n}, zwei Chips, einer davon angeknabbert. Eine traurige Geschichte.
wear|{n}, {e} wurde geschenkt, nicht gekauft. Man sieht es am Stolz./{x}, neu, Etikett noch dran, linke Seite. Guten Appetit übrigens, {n}.
raise|Ich drehe die Lampe etwas näher./Das nächste Indiz kostet mehr./Folgen Sie mir. Leise.
shove|Meine Herrschaften, bitte in den Salon. Alles./Der Täter ist in diesem Raum. All-in.
call|Ich hebe das kurz auf. Mit der Pinzette./Fahren Sie fort. Sie belasten sich gerade./Ein letzter Blick unter den Teppich.
fold|Fall Nummer 212: langweilig./Ich überlasse das der Presse./Falscher Zug, falscher Bahnhof.
check|Ich lese die Fingerabdrücke auf Ihren Chips./Sprechen Sie ruhig. Ich warte auf den Widerspruch.
win|Neun Minuten. Ich werde alt./Watson wird es wieder viel zu romantisch aufschreiben./Und nun: Tee.
lose|Ich habe gesehen, aber nicht beobachtet. Unverzeihlich./Der Fall geht weiter. Der Stapel leider nicht.
nice|Sie mögen mich. Das grenzt die Zahl der Verdächtigen ein.
mean|Faszinierend. Sie sind heute zu früh aufgestanden. Und ungern.
retort|{n}, Ihre Drohung hat drei Rechtschreibfehler./Lautstärke, {n}, ist das Versteck der Ahnungslosen.
greetback|{n}. Neuer Weg zur Arbeit, alter Mantel. Schön, Sie zu sehen.
think|Zwei Verdächtige, ein Motiv … Nein. Andersherum!/Bitte nicht atmen. Ich höre gerade zu.
morning|Der Milchmann war heute vier Minuten zu spät. Es hat begonnen.
night|Bei Nacht sind alle Katzen grau. Und alle Alibis schwach.
hot|{n} hinterlässt überall Siege. Aber keine Fingerabdrücke. Hm!
myhot|Drei gelöste Fälle vor dem Tee. Schicken Sie mir etwas Schwierigeres.
cold|Alle Spuren enden heute an derselben Mauer. Sie besteht aus Zweien und Siebenen.
badbeat|Der River! Natürlich! Es ist IMMER der Fluss!
lucky|{n}, Sie sind in die Lösung hineingestolpert und haben sie dann verkauft.
monster|{n}. Ich lege die Lupe weg. So etwas sieht man auch ohne.
hand|{n} mit {h}. Der Puls: ruhig. Der Blick: Unschuld. Bravo.
friend|{n}! Bringen Sie Papier mit? Ich gedenke, brillant zu sein.
rival|{n}. Ihre Geschichte hat elf Löcher. Ich beginne mit dem Pferd.
cheer|{n}! Der einzige logische Ausgang!
jeer|{n} gewinnt. Selbst der Zufall braucht offenbar Freunde.
pal|{n}. Der Sessel am Kamin ist frei. Ich habe Scotland Yard daraus verjagt.
foe|{n}. Ich kenne inzwischen jeden Ihrer Schritte. Außer dem letzten.
back|{n}. {d} Tage, neue Sohlen, Sand im Saum. Und? War sie nett, die Küste?
won|{n}, {p} Chips. Ich habe den Tatort versiegelt und betrachte ihn sonntags.
lost|{n}, Ihre {p} Chips liegen in der Asservatenkammer. Meiner.
du_fold|{n} meidet Konfrontationen. Ein strenger Blick genügt als Haftbefehl.
du_call|{n} verlangt immer die Beweise. Ich lege also nur noch echte vor.
du_raise|{n} ruft bei jedem Geräusch die Polizei. Ich komme jetzt später.
du_quiet|{n} schweigt vier Kapitel lang. Und dann fällt der Name. Man sollte hinhören.
xmas|Das Geschenk ist ein Buch, 312 Seiten, und Sie haben es selbst nicht gelesen.
silvester|Gute Vorsätze sind Geständnisse mit Datum.
ostern|Hasen legen keine Eier. Also hat der Hase einen Komplizen.
halloween|Der Geist im Flur hatte Husten. Es war der Vermieter.
revenge|{n}. Die Akte vom letzten Mal ist wieder geöffnet.
gloat|{n}. Täter und Opfer treffen sich erneut. Raten Sie, wer wer ist.
ace|Ein Ass. Vier Personen am Tisch haben gerade geschluckt.
paired|Zwei gleiche Karten. Zwillinge haben immer ein Motiv.
flush3|Drei von einer Farbe. Jemand hat einen Eimer umgestoßen.
pot|Für diese Summe hat Professor Moriarty schon Kleineres geplant.
split|Zwei Täter. Ich hatte es geahnt. Eigentlich hatte ich drei.
place|{o}. Zwei Türen, ein Fenster, und der Wirt hinkt. Beginnen wir.
at_train|Ein Nachtzug. Verschlossene Abteile, fremde Koffer. Ich fühle mich sehr wohl.
at_halloween|Ein Spukhaus. Der Geist trägt Schuhgröße 44 und raucht.
long|{d} Hände. Ich kenne jetzt Ihre Gewohnheiten, Ihre Ängste und Ihren Friseur.
rebuy|{n} meldet sich als Zeuge zurück. Gut. Ich hatte noch Fragen.
bust|{n} wurde soeben ausgeraubt. Vor sechs Zeugen. Keiner hat geholfen.
byewin|{n} verlässt den Tatort mit der Beute. Und ich halte noch die Tür auf.
byelose|{n}, ein ungelöster Fall ist keine Schande. Kommen Sie wieder.
@aylin
greet|Neun Schlangen, ein Stuhl. Rutscht ein Stück./Ihr dürft mich ansehen. Kurz. Mit Haftpflicht.
idle|Ich habe eine Sonnenbrille. Für euch. Ihr müsst nur fragen./Hilde und Gisela reden wieder nicht miteinander. Ich sitze dazwischen. Wörtlich./Passbilder sind schwierig. Der Fotograf steht jetzt im Vorgarten./Ich mag Tauben. Sie setzen sich so gern auf meine Bekannten./Wind ist schrecklich. Alle neun beschweren sich gleichzeitig./Date Nummer eins war nett. Date Nummer zwei steht am Teich.
tease|Du bewegst dich ja noch, {n}. Das ändern wir./{n}, so schön still warst du noch nie.
grudge|{n}. Ich blinzle jetzt absichtlich nicht mehr./Neunmal Zischen, {n}. Das war einstimmig. Selten.
praise|Haltung, {n}. Genau so. Nein, wirklich: genau so. Bleib./{n}, für dich würde ich den guten Marmor nehmen.
allin|{n} geht ohne Schild in die Höhle./Alles, {n}? Das Gesicht dabei möchte ich konservieren.
glad|Hilde summt. Hilde summt sonst nie./Glatt. Kühl. Schwer. Schön.
sad|Kies./Selbst Gisela hat sich weggedreht.
slow|Ist das Konzentration oder hat es schon angefangen?
caller|So treu. Wie Moos.
raiser|Viel Lärm. Presslufthammer beeindrucken mich beruflich nicht.
folder|{n} schaut auf den Boden. Hübscher Boden. Den habe ich gemacht.
bluffed|{n}. Pappmaché. Und ich habe es für Marmor gehalten.
rich|{n}, das wird langsam ein Mausoleum.
poor|{n}, nur noch Geröll.
wear|{n}, {e} ist der Grund, warum ich noch nicht hingesehen habe./{x}. Wird schwierig zu meißeln, {n}. Reizt mich.
raise|Näher./Ein Blick kostet extra./Hilde will mehr.
shove|Brille ab. Alles./Neun zu null Stimmen. Alles.
call|Ich weiche keinem Blick aus./Zeig./Wir bleiben. Alle zehn.
fold|Zu weich./Nicht mein Material./Wir ziehen uns ins Warme zurück.
check|Pssst. Sie schlafen gerade./Ich poliere.
win|Hält ewig./Neunfacher Applaus. Klingt wie Regen./So. Und jetzt alle stillhalten.
lose|Ich brauche einen neuen Hammer./Ein Stück Nase abgebrochen. Bildlich.
nice|Das war mutig. Und nett. Meistens überlebt man nur eins davon.
mean|Die Fensterbank ist noch frei. Du hättest Südseite.
retort|{n}, du redest wie jemand, der noch Gelenke hat./Vorsicht, {n}. Hilde ist heute nicht gefüttert.
greetback|{n}. Du schaust auf meine Schuhe. Kluger Mensch.
think|Hilde sagt ja. Gisela sagt Schnitzel./Ich sehe das jetzt so lange an, bis es nachgibt.
morning|Neun Mal Bettfrisur. Fragt nicht.
night|Im Mondlicht sieht mein Garten fast lebendig aus.
hot|{n} hat heute einen Glanz. Ich hole den Sockel mit der Drehscheibe.
myhot|Drei. Und ich habe noch nicht einmal richtig geschaut.
cold|Selbst die Schlangen tragen heute Pech.
badbeat|Zersprungen! In der letzten Minute! Mit Ansage!
lucky|{n}. Perseus hatte auch nur Glück. Und einen Spiegel.
monster|{n}. Die Schlangen applaudieren stehend. Sie stehen immer. Trotzdem.
hand|{n}. {h}. Das bekommt eine Plakette.
friend|{n}. Keine Spiegel bei dir, keine bei mir. Es passt einfach.
rival|Onkel {n}. Es ist kein Gewitter. Du bist nur laut.
cheer|{n}. Gut. Du darfst dich bewegen.
jeer|{n} gewinnt. Bröselt bestimmt bald.
pal|{n}. Ich habe Hilde gesagt, dass du kommst. Sie hat sich extra gehäutet.
foe|{n}. Dein Platz am Teich ist fertig. Mit Seerosen.
back|{n}. {d} Tage. Ich habe eine Statue mit deinem Gesicht angefangen. Aus Sehnsucht. Schau nicht so.
won|{n}, seit den {p} Chips trage ich Trauer. In Granit.
lost|{n}, aus deinen {p} Chips wurde ein Springbrunnen. Er plätschert schadenfroh.
du_fold|{n} dreht sich weg, sobald ich den Kopf hebe. Ich hebe ihn jetzt öfter.
du_call|{n} starrt zurück. Das hält sonst keiner aus. Dann brauche ich echte Steine.
du_raise|{n} wirft mit Kieseln und nennt es Lawine.
du_quiet|Wenn {n} sich rührt, rutscht der ganze Hang. Beiseite.
xmas|Neun Strümpfe am Kamin. Und einer für Gisela extra, sonst weint sie.
silvester|Raketen erschrecken die Schlangen. Wehe dem, der zündet.
ostern|Ich habe die Eier selbst bemalt. Sie sind sehr schwer. Und für immer.
halloween|Kinder schreien, wenn ich öffne. Endlich mal an einem passenden Tag.
revenge|{n}. Ich habe den Meißel geschärft.
gloat|{n}. Du bist wieder da. Dein alter Abdruck passt noch.
ace|Eine Spitze. Vorsicht, Schlangen.
paired|Symmetrie. Endlich.
flush3|Aus einem Block gehauen.
pot|Das ist kein Pot. Das ist ein Steinbruch.
split|Halbiert. Mit sauberer Kante.
place|{o}. Hier fehlt eine Statue. Freiwillige?
at_garden|Ein Garten. Ganz ohne Figuren. Das lässt sich ändern.
at_beach|Sand. Das waren alles mal Leute, die zu viel geredet haben.
long|{d} Hände. Andere sind nach einer schon erstarrt.
rebuy|{n}. Neu aus dem Steinbruch. Schön.
bust|{n}. Staub.
byewin|Geh, {n}. Und schau dich nicht um. Wirklich nicht.
byelose|{n}. Risse gehören dazu. Sie machen die besten Stücke aus.
@sophia
greet|Ich bin angekommen. Man möge die Trompeten nachholen./Rückt den Tisch in die Sonne. Oder die Sonne an den Tisch.
idle|Man hat mir heute einen Kuchen gebacken. In Form von mir. Köstlich./Alexandria hatte 400.000 Schriftrollen. Und keine einzige über Geduld mit Gästen./Meine Katze hat ein Dekret erlassen. Es betrifft Fisch./Ich heirate nur Männer mit Schiffen. Ein Fehler, wie sich zeigte./Ein Krokodil weint nie. Das ist Propaganda./Gold am Hals, Perlen im Haar, Sand in den Schuhen. Das ist Herrschaft.
tease|{n}, dein Beitrag zum Tempelbau wird nicht vergessen. Doch, wird er./Meine Schreiber haben deinen Verlust schon in Stein, {n}.
grudge|{n}. Ich kenne eine Pyramide mit einem Eingang und null Ausgängen./Dieses Lächeln, {n}. Mein Hofmaler wird es dir wegmalen.
praise|Kaiserlich, {n}. Fast schon pharaonisch!/{n}, die Katze hat dich angeschaut. FREIWILLIG.
allin|{n} opfert sich der Sonne. Wie passend, sie heißt wie ich: göttlich./Alles, {n}? So wirbt man um eine Königin. Oder verliert ein Land.
glad|Weihrauch! Musik! Ein guter Tag für mich!/Die Sphinx schuldet mir ab jetzt etwas.
sad|Heuschrecken./Nicht einmal als Grabbeigabe brauchbar.
slow|Während du nachdenkst, hat meine Katze drei Nachfolger ernannt.
caller|Du würdest mir auch in ein Labyrinth folgen. Ich besitze zwei.
raiser|Trommeln, Trommeln, Trommeln. Kommt da noch ein Heer?
folder|{n}, sogar Papyrus knickt später ein.
bluffed|{n}, ein leerer Sarkophag. Und ich habe schon Blumen bestellt!
rich|{n}, dein Reichtum rührt mich. Er steht nur am falschen Ort. Nicht bei mir.
poor|{n}, ich könnte dich als Fächerträger einstellen. Mit Aufstiegschancen. Zum Sonnenschirm.
wear|{n}, für {v} bekämst du bei mir ein kleines Dorf. Ohne Brunnen./{x}! Endlich gibt sich hier jemand Mühe, {n}. Verneige dich ruhig damit.
raise|Noch ein Stockwerk auf die Pyramide./Mein Hofstaat verlangt mehr./Glanz verpflichtet.
shove|Alle Schiffe in den Hafen! ALLES!/Ich habe für weniger ganze Flotten versenkt.
call|Man reiche mir das Ende dieser Geschichte./Ich gestatte es. Einmal./Kommt näher, Karten. Verbeugt euch.
fold|Bringt das den Krokodilen./Die Königin hat bereits gegessen./Dieses Blatt trägt Sandalen mit Socken.
check|Mehr Trauben./Ich warte, bis jemand sich blamiert.
win|Schickt Boten in alle Provinzen!/Man möge mich kurz bewundern. Danke. Weiter bewundern./Und wieder ein Volk erobert.
lose|Ich verbiete dieses Ergebnis./Holt mir ein Bad. Und den Schuldigen.
nice|Reizend. Du darfst meinen Schatten berühren.
mean|Wer war das? Die Katze merkt sich Gesichter.
retort|{n}, ich hatte Hofnarren mit mehr Witz. Und besseren Schuhen./Dein Mut ist groß, {n}. Dein Stapel klein.
greetback|{n}. Man hat dich nicht durchsucht? Nachlässig.
think|Isis sagt ja, Osiris sagt nein. Die beiden sind verheiratet./Ich denke. Haltet solange die Sonne an.
morning|Man darf mich ansehen, sobald die Augen gemalt sind.
night|Nachts gehört der Nil den Nilpferden. Und mir.
hot|{n} wird gleich vergöttlicht. Die Formulare liegen beim Priester.
myhot|Drei Reiche. Ich lasse die Weltkarte neu zeichnen.
cold|Sieben magere Jahre. Und alle heute.
badbeat|Ein Orakelspruch mit Kleingedrucktem!
lucky|{n}, du bist über den Nil gelaufen, weil gerade Ebbe war!
monster|{n}, vor dieser Hand kniet sogar mein Friseur!
hand|{n}, {h}! Meine Bildhauer sollen sofort aufhören mit mir. Kurz.
friend|{n}! Du trägst Weiß wie eine Göttin! Ich trage es wie zwei!
rival|{n}. Dein Butler hat meine Katze gesiezt. Das war das Mindeste.
cheer|Heil {n}! Bitte einmal jubeln. Genug.
jeer|{n} gewinnt. Auch Kamele finden manchmal Wasser.
pal|{n}! Für dich habe ich eine Palme pflanzen lassen! Sie heißt wie ich!
foe|{n}. Ich habe dem Nil befohlen, dich nass zu machen. Hab Geduld.
back|{n}, {d} Tage! Die Katze trug Schwarz! Sie ist schwarz. Aber trotzdem!
won|{n}, {p} Chips! Man hat für weniger schon Obelisken gestohlen!
lost|{n}, deine {p} Chips glänzen jetzt am Halsband meiner Katze.
du_fold|{n} ergibt sich, sobald ein Elefant hustet. Ich habe noch vier Elefanten.
du_call|{n} öffnet jede Grabkammer. Nur echte Schätze hineinlegen, bitte.
du_raise|{n} lässt ständig Fanfaren blasen. Dahinter reitet meistens niemand.
du_quiet|{n} schweigt wie die Sphinx. Wenn sie spricht, stürzen Reiche. Rückzug.
xmas|Ein Stern über einem Stall. Bei mir waren es immer mindestens drei.
silvester|Ein Feuerwerk zu meinen Ehren! … Nicht? Nun, jetzt schon.
ostern|Die Katze hat den Hasen verbannt. Schokolade darf bleiben.
halloween|Jemand kam als Kleopatra. Ich habe Punkte vergeben. Vier.
revenge|{n}. Ich habe seit letztem Mal nur bittere Trauben gegessen. Heute nicht.
gloat|{n}. Bringst du wieder Tribut? Stell ihn neben die anderen.
ace|Ein Ass. Es darf vor mir liegen bleiben.
paired|Zwei gleiche Wachen. Ordentlich.
flush3|Ein ganzer Hofstaat in einer Farbe.
pot|Dafür bekäme man früher einen Hafen. Mit Leuchtturm.
split|Teilen? Fragt Antonius, wie das ausging.
place|{o}. Klein. Ich nehme es trotzdem in mein Reich auf.
at_beach|Eine Strandbar. Sand ohne Pyramide. Verschwendung.
at_final|Das Weltfinale. Endlich ein Saal in meiner Größe.
long|{d} Hände. So lange hat keine meiner Ehen gehalten.
rebuy|{n} kehrt aus der Verbannung zurück. Gestattet.
bust|{n} ist im Sand versunken. Man lege eine Dattel nieder.
byewin|{n} entführt mein Gold aus Ägypten! Und so elegant!
byelose|Geh erhobenen Hauptes, {n}. Auch ich verlor einmal ein Reich. Man redet noch darüber.
@ines
greet|ICH BIN DA! Und mein Bart auch! Er kam vor mir an!/Wer hat hier das Licht gedimmt? ZACK! Bitte sehr!
idle|Ich hab Atlas gebeten, kurz loszulassen. Kleiner Scherz. War kein guter./Mein Adler hat Flugangst. Fragt nicht!/Hermes ist jetzt bei einem Paketdienst. Er klingelt NIE!/Ich war mal Goldregen. War schön. Hinterher Schnupfen./Der Olymp hat neun Stockwerke und KEINEN Fahrstuhl!/Kronos hat mich als Kind fast gegessen! Familie, sag ich euch!
tease|KRACH! Das war die Wolke mit deinem Namen, {n}!/{n}, frag mal die Titanen! Die sitzen auch noch!
grudge|{n}! Gleich fallen Frösche! Ich muss nur den Hebel finden!/Das wird eine Sage, {n}! Und du bist darin der BUSCH!
praise|{n}! Komm hoch, es gibt Ambrosia! Ist wie Pudding, nur ewig!/DONNERSCHLAG, {n}! Ich mein das als Lob!
allin|{n} klaut mir das Feuer! Dafür gab es früher einen ADLER!/ALLES! {n} spricht meine Sprache! LAUT!
glad|Meine Augenbrauen knistern!/HAHAAA! Tja! Was soll ich sagen! NICHTS sag ich!
sad|Nieselregen! NIESELREGEN! Ich!/Das hat Hades mit links gemischt!
slow|Ich zähl bis drei, dann kommt HAGEL! Eins! Zwei! Zweieinhalb!
caller|Du rennst immer mit! Bist du ein Zentaur? Zeig mal die Beine!
raiser|DU DONNERST JA AUCH! Endlich Nachwuchs!
folder|{n}! Sogar Tantalos hat öfter zugegriffen!
bluffed|{n}! Donner aus der Dose! Und ich hab mich GEDUCKT! Ich!
rich|{n}! Wer so hoch baut, kriegt es mit MIR zu tun! Fragt mal den Turm in Babel! Anderer Chef, egal!
poor|{n}, ich dreh dir ein bisschen die Sonne auf! Besser?
wear|{x}! DAS hätt ich mal beim Schwan tragen sollen, {n}!/{n}! Aphrodite will {v} haben! Gib ihr das bloß NICHT!
raise|WOLKE AUF WOLKE!/Ich leg einen Hagel drauf!/Einer geht noch! Einer DONNERT noch!
shove|OLYMP, HALT DICH FEST!/Alle Blitze auf einmal! Sicherung? Welche Sicherung?!
call|Ich komm runter! Aufpassen, wo ihr steht!/Neugier hat Pandora auch gehabt! Ging doch gut!/Na, dann zeig mir dein kleines Wetter!
fold|Ich hab das Bügeleisen angelassen. Auf dem Olymp!/Windstill. Pah./Das schieb ich Poseidon in die Schuhe. Nass genug sind sie.
check|Ich such noch den passenden Blitz./Grummel. Grummel. Grummel.
win|OPFERT WAS! IRGENDWAS! Kuchen geht auch!/HAHAHA! Hört ihr das Echo? Das applaudiert!/So gewinnt ein GOTT! Mit Bart!
lose|Ein Gott verliert nicht! Er lässt VERLIEREN! … Wartet. Nein./Regen. Einfach nur noch Regen.
nice|Komm an meine Brust! Vorsicht, die knistert!
mean|WEISST DU, WER ICH BIN?! Sag schnell, ich vergess es manchmal!
retort|{n}, ich hab Donnerbalken, die klingen klüger als du!/Red nur, {n}! Ich notier alles! Auf einer GEWITTERWOLKE!
greetback|{n}! Bei allen Göttern! Also bei MIR!
think|Kopf Blitz, Zahl Donner. Mist, beides laut!/Psst! Die Schicksalsgöttinnen stricken gerade!
morning|Apollon fährt schon wieder ohne Licht!
night|Ich seh von hier alle, die heimlich noch spielen! EUCH!
hot|{n}! Drei! Ikarus hatte auch einen Lauf! Kurz!
myhot|ZACK, ZACK, ZACK! Bitte abheften unter „Wunder“!
cold|Mein Blitz macht nur noch „pffft“.
badbeat|POSEIDON! ICH WEISS, DASS DU DAS WARST! DER RIVER GEHÖRT DIR!
lucky|{n}! Du hast den Olymp durch die Hundeklappe betreten!
monster|{n}! Davon wachen die Titanen auf! PSSST!
hand|{n}! {h}! Dafür gab es früher einen Tempel! Mit Parkplatz!
friend|{n}! Schwing dich vom Pferd! Oder ist das … ein Fahrrad?
rival|{n}! Zweitausend Götter hast du?! Ich reiche für DREITAUSEND!
cheer|{n}! TROMPETEN! Wo sind die Trompeten?!
jeer|{n} gewinnt?! Da hat der Blitz den FALSCHEN getroffen!
pal|{n}! Mein Lieblingsmensch! Ich hab extra NICHT gedonnert, als du geparkt hast!
foe|{n}! Ich hab dir Hera auf den Hals gehetzt! Viel Glück! Ich hatte nie welches!
back|{n}! {d} Tage! Odysseus hat länger gebraucht, aber der hatte AUSREDEN!
won|{n}! {p} Chips! Davon wollte ich den Olymp STREICHEN lassen!
lost|{n}! Deine {p} Chips wurden zu GOLDREGEN! Irgendwo freut sich gerade ein Dorf!
du_fold|{n} geht bei jedem Grollen in Deckung! Ich hab IMMER ein Grollen übrig!
du_call|{n} bleibt im Regen stehen! Bravo! Und Mist! Da hilft nur echter Hagel!
du_raise|{n} donnert öfter als ICH! Das kann nicht alles Gewitter sein!
du_quiet|{n} donnert nie! Und wenn doch, zieh ich meine Sandalen an und LAUF!
xmas|Der Stern über Bethlehem? War ich nicht! Aber SCHÖN!
silvester|Wer hat MEINEN Himmel in bunt bestellt?! Mehr davon!
ostern|Ich hab dem Hasen einen Blitz geliehen! Jetzt gibt es Rührei!
halloween|Ein Kind sagte „Süßes, sonst gibt's Saures“. Zu MIR! Das Kind hat Zukunft!
revenge|{n}! SEIT LETZTEM MAL HAT ES IN FÜNF LÄNDERN GEHAGELT!
gloat|{n}! Mein Lieblingsopfer! Diesmal ohne Ochse?
ace|EIN ASS! So nenn ich meine Söhne!
paired|ZWILLINGE! Castor! Pollux! Kommt runter vom Tisch!
flush3|Drei von einem Himmel!
pot|So ein Haufen! Der kratzt ja an meiner WOLKE!
split|TEILEN?! Ich hab die Welt schon mal geteilt! Mit zwei Brüdern! NIE WIEDER!
place|{o}! Kein Tempel, keine Säulen, aber das LICHT ist gut! Ich hab es gemacht!
at_silvester|Dachterrasse! Endlich mal auf Augenhöhe mit mir!
at_garden|Ein Gartenabend! Soll ich gießen? Ich kann in zehn Sekunden GIESSEN!
long|{d} Hände! Troja war schneller vorbei! Nein. War es nicht.
rebuy|{n} kommt aus der Unterwelt zurück! Dreh dich bloß nicht um!
bust|{n} ist im Tartaros! Grüß Onkel Kronos!
byewin|{n} geht mit Götterlohn! Ich hab dir einen Regenbogen als Treppe hingestellt!
byelose|{n}! Herakles hat auch mal einen Montag gehabt! Komm wieder!
`;
  let id = '';
  for (const l of T.trim().split('\n')) {
    if (l[0] === '@') {
      id = l.slice(1);
      X.MORE[id] = X.MORE[id] || {};
      continue;
    }
    const i = l.indexOf('|'),
      k = l.slice(0, i);
    X.MORE[id][k] = (X.MORE[id][k] || []).concat(l.slice(i + 1).split('/'));
  }
  // Neue Gespräche; gibt es das Paar schon, kommen sie dazu
  const P = [
    [
      'chris',
      'toni',
      ['0:{b}, wir zwei sind die Einzigen hier mit Stil.', '1:Ich hab heute zwei verschiedene Schuhe an!', '0:Genau das mein ich.'],
      ['1:{a}, erzähl noch mal von Vegas!', '0:Also. Es war heiß.', '1:Und dann?', '0:Dann hatte ich den Kugelschreiber.']
    ],
    [
      'chris',
      'max',
      ['0:{b}, schau mir in die Augen, Kleiner.', '1:Das sage normalerweise ich, {a}.'],
      ['0:Ich seh in jedem Spiegel super aus!', '1:Ich beneide dich, {a}. Um den Spiegel.']
    ],
    ['chris', 'bruno', ['0:{b}, einmal das Steak. Blutig. Wie ich spiele.', '1:Du kriegst KARTOFFELBREI, {a}!']],
    ['chris', 'hans', ['0:Na, Opa {b}, soll ich dir zeigen, wie man das heute macht?', '1:Zeig ruhig, {a}. Ich verdien gern dazu.']],
    ['chris', 'nina', ['1:{a}, du gewinnst 31 Prozent deiner Hände.', '0:Und sehe in 100 Prozent gut aus. Rechne DAS mal aus, {b}!']],
    [
      'lisa',
      'nina',
      ['1:{a}, 7-2 ist die schlechteste Hand im Spiel.', '0:Deswegen braucht sie ja jemanden, der sie mag!'],
      ['0:{b}, was machst du da immer?', '1:Pot Odds ausrechnen.', '0:Ich zähl die Krümel. Auch schön!']
    ],
    ['lisa', 'bruno', ['0:{b}, bei uns im Café sagt man bitte!', '1:BITTE! GIB! MIR! DIE! ERDNÜSSE!', '0:Siehst du? Geht doch!']],
    ['lisa', 'gerda', ['0:{b}, tauschen wir? Keks gegen Kuchen?', '1:Kind, das ist kein Tausch, das ist ein Frühstück!']],
    ['lisa', 'kern', ['0:Herr Professor, warum geh ich eigentlich immer mit?', '1:Neugier hat einen Preis, {a}. Sie zahlen ihn jede Hand.']],
    ['otto', 'bruno', ['1:{a}! WARUM ZITTERST DU?!', '0:W-weil du schreist, {b}!', '1:ICH SCHREIE NICHT!']],
    ['otto', 'gerda', ['1:{a}, warum trägst du denn eine Regenjacke? Wir sind drinnen!', '0:Und wenn das Dach undicht wird, {b}?']],
    ['otto', 'clara', ['0:{b}, ist Ihr Säbel gesichert?', '1:Klar, {a}! Mit einem Korken! Wo ist der Korken?']],
    ['otto', 'falk', ['0:Herr Doktor, wie wahrscheinlich ist es, dass hier etwas passiert?', '1:Irgendetwas, {a}? Eins.', '0:Ich wusste es.']],
    ['otto', 'max', ['1:Guten Abend, {a}. Hübscher Schal. Sehr … hoch gewickelt.', '0:Ich bin auch gegen Fledermäuse versichert, {b}.']],
    [
      'gerda',
      'ines',
      ['0:{b}! Hör auf zu donnern, die Milch wird sauer!', '1:ICH BIN DER GÖTTERVATER!', '0:Und ich bin die Oma. Setzen!', '1:… Ja, {a}.']
    ],
    ['gerda', 'chris', ['0:{b}, zieh den Bauch wieder raus, das ist ungesund!', '1:Welchen Bauch, {a}?!']],
    [
      'gerda',
      'yuki',
      [
        '1:{a}, in 2184 gibt es dein Kuchenrezept noch. Streng geheim.',
        '0:Und, macht ihr genug Butter rein?',
        '1:Butter ist da eine Währung.',
        '0:Recht so.'
      ]
    ],
    ['rolf', 'toni', ['1:{a}, was hörst du so für Musik?', '0:Nebelhorn.', '1:… Hast du davon einen Remix?']],
    ['rolf', 'yuki', ['1:{a}, dein Leuchtturm läuft in 2184 immer noch.', '0:Wer macht das Licht?', '1:Du. Als Hologramm.', '0:Gut.']],
    ['rolf', 'igor', ['0:…', '1:…', '0:Schönes Gespräch, {b}.']],
    ['rolf', 'heidi', ['1:{a}, ich habe einmal einen Leuchtturm geritten!', '0:Meiner steht.', '1:JETZT wieder!']],
    ['bruno', 'nina', ['1:{a}, deine Wut kostet dich 14 Prozent Gewinn.', '0:DANN BIN ICH EBEN 14 PROZENT WÜTENDER!']],
    ['bruno', 'blanche', ['1:{a}, diese Schürze …', '0:WAS IST MIT DER SCHÜRZE?!', '1:Sie ist das Ehrlichste an diesem Tisch.', '0:… Danke. DANKE!']],
    ['bruno', 'ben', ['0:{b}! Du BLINKST! Ist das eine BELEIDIGUNG?!', '1:Nein, {a}. Das ist die Betriebsanzeige.']],
    ['bruno', 'kalle', ['0:{b}, deine Frikadellen sind KRIMINELL!', '1:Und deine Preise, {a}! Prost!']],
    ['nina', 'yuki', ['0:{b}, mit was programmiert ihr in 2184?', '1:Mit Höflichkeit. Der Computer macht es nur, wenn man nett fragt.']],
    [
      'nina',
      'falk',
      ['0:Herr Doktor, ich hab nachgerechnet. Folie 38.', '1:Und, {a}?', '0:Ein Vorzeichen.', '1:Das war Absicht. Zur Übung.'],
      ['1:{a}, Sie haben in der Klausur sehr schön gerundet.', '0:Hoch oder runter?', '1:Mutig.']
    ],
    [
      'nina',
      'kern',
      ['0:Herr Professor, Korrelation ist nicht Kausalität!', '1:{a}, Sie glauben nicht, wie oft ich das höre. Und wie selten es hilft.']
    ],
    [
      'fatima',
      'hans',
      ['0:Dein Zug, {b}. Seit 1998.', '1:Nur keine Hektik, {a}. Ich hab den Turm fast in der Hand.'],
      ['1:{a}, wie lange braucht eine gute Falle?', '0:So lange, bis man sie vergisst.', '1:Ich hab meine vergessen.']
    ],
    [
      'fatima',
      'susi',
      ['1:{a}, sag mal was in die Kamera!', '0:Nein.', '1:Das war super! Noch mal!'],
      ['1:Ich war Platz 1, {a}!', '0:Wie lange?', '1:Elf Tage!', '0:Ein Sekundenzeiger also.']
    ],
    ['fatima', 'igor', ['0:{b}, wie spät ist es?', '1:Jetzt.', '0:Zwei Minuten vor jetzt. Aber gut.']],
    ['igor', 'yuki', ['1:{a}, ich hab deinen Steingarten gescannt. Perfekt symmetrisch.', '0:Dann muss ich ihn ändern.']],
    ['igor', 'karl', ['1:{a} so ruhig. Hat {a} auch Ausschalter?', '0:Ja, {b}. Ich nenne ihn Atem.']],
    ['igor', 'chris', ['0:{b}, was siehst du im Spiegel?', '1:Einen Gewinner!', '0:Und dahinter?', '1:… Einen zweiten Spiegel?']],
    [
      'willi',
      'jonas',
      ['1:{a}, ich mach dein Pferd zur Marke!', '0:Das hat aber schon eine Marke. Baujahr 1994.'],
      ['0:{b}, in Texas hätte man dich geteert!', '1:In Texas, {a}? Oder in Bottrop?', '0:In Bottrop zweimal!']
    ],
    ['willi', 'sina', ['0:{b}! Wo ist mein Stern?!', '1:Welcher, {a}? Der hier?', '0:… Danke.', '1:Und deine Uhr. Und deine Brieftasche.']],
    ['willi', 'max', ['0:{b}, ich hab Silberkugeln!', '1:Das ist Schokolade, {a}. Ich rieche Haselnuss.']],
    ['willi', 'hans', ['1:{a}, reitest du wirklich?', '0:Klar! Jeden Tag! Dritter Gang!']],
    [
      'hans',
      'gerda',
      ['0:{b}, kennen wir uns nicht von der Kirmes 1971?', '1:Du hast mir damals den Teddy weggespielt, {a}!', '0:Der sitzt noch bei mir im Schrank.']
    ],
    ['hans', 'kalle', ['1:{a}, du hast bei mir noch Hausverbot. Von 2006.', '0:Ich weiß, {b}. Ich saß doch gestern da.']],
    ['falk', 'viktor', ['1:{a}, wenn man das Unmögliche ausschließt …', '0:… bleibt immer noch ein Restfehler von fünf Prozent, {b}.']],
    ['falk', 'heidi', ['1:Ich hatte zwölf Asse auf einmal!', '0:{b}, das übersteigt den Wertebereich.', '1:NUR den Wertebereich!']],
    ['falk', 'chris', ['1:Ich bin einer unter einer Million, {a}!', '0:Dann gibt es allein in Deutschland rund achtzig von Ihnen.']],
    [
      'kern',
      'leo',
      ['0:{b}, Ihr Roman hat ein Identifikationsproblem.', '1:Ja! Niemand weiß, wer der Mörder ist! Das ist der SINN, {a}!'],
      ['1:{a}, was wäre für Sie das perfekte Verbrechen?', '0:Eine Regression ohne Kontrollvariablen.']
    ],
    ['kern', 'gerda', ['1:Herr Professor, essen Sie auch genug?', '0:Der Grenznutzen des dritten Kuchenstücks ist noch deutlich positiv, {b}.']],
    ['kern', 'heidi', ['1:Ich habe den Zufall abgeschafft! 1761!', '0:{b}, dann hätte ich gern Ihre Daten.', '1:Die hat der Wal gefressen.']],
    ['kern', 'aurelio', ['0:{b}, Gold wirft keine Zinsen ab.', '1:Aber es wirft Licht ab, Professor! LICHT!']],
    [
      'vera',
      'magnus',
      ['0:{b}.', '1:{a}.', '0:Wie immer, ein schönes Gespräch.'],
      ['1:{a}, wer sind Sie wirklich?', '0:Die Frau, die gestern dein Klavier gestimmt hat.', '1:Ich habe kein Klavier.', '0:Eben.']
    ],
    ['vera', 'otto', ['1:{a}, sind Sie gefährlich?', '0:Nicht dienstags.', '1:Was ist heute für ein Tag?!']],
    ['vera', 'gerda', ['1:Kindchen, was machst du denn nun beruflich?', '0:Heute bin ich Enkelin, {b}.', '1:Dann iss was!']],
    ['vera', 'sina', ['1:{a}, warst du 2003 in Genf?', '0:Du warst die andere auf dem Dach.', '1:Schöne Nacht.', '0:Kalt.']],
    ['viktor', 'nina', ['0:{b}, Sie haben drei Nächte nicht geschlafen, und es war ein Komma.', '1:SEMIKOLON!']],
    ['viktor', 'paul', ['0:{b}, ich höre zwei Atemzüge und sehe nur eine Nase.', '1:Wie peinlich. ER HAT UNS ERWISCHT!']],
    [
      'viktor',
      'emma',
      ['0:{b}, Sie sind nicht von hier.', '1:Woran hast du das gemerkt?!', '0:Die Schuhe.', '1:Und die drei Augen?', '0:Welche … oh.']
    ],
    ['kalle', 'sina', ['0:{b}, wo ist mein Flaschenöffner?', '1:Wo ist dein Türschloss, {a}?', '0:… MEIN TÜRSCHLOSS!']],
    ['kalle', 'magnus', ['0:{b}, ein Pils?', '1:Haben Sie etwas mit Diamantstaub?', '0:Erdnüsse mit Salz. Glitzert auch.', '1:… Nehme ich.']],
    ['kalle', 'toni', ['1:{a}, darf ich hier auflegen?', '0:Du darfst AUFPASSEN, {b}! Auf die Gläser!']],
    [
      'sina',
      'fatima',
      ['1:{a}, deine Hand ist in meiner Tasche.', '0:Ach, {b}. Nur zum Aufwärmen.', '1:Links ist nichts. Rechts ist die Mausefalle.', '0:… Au.']
    ],
    ['sina', 'aurelio', ['0:{b}, dein Tresor hat einen schönen Klang.', '1:Woher weißt du das?!', '0:Vom Hörensagen.']],
    ['aurelio', 'blanche', ['0:{b}, ich schenke dir einen goldenen Hut!', '1:Er wiegt neun Kilo, {a}.', '0:JA! Ist er nicht herrlich?!']],
    ['aurelio', 'emma', ['1:{a}, bei uns ist Gold das, was man vom Schuh kratzt.', '0:Wo genau liegt dieses Blorx?']],
    [
      'blanche',
      'sophia',
      ['0:{b}, chérie, dieses Gold zu diesem Lidstrich!', '1:Du verstehst mich, {a}. Die anderen verstehen nur Karten.'],
      ['1:{a}, was trägt man in Paris zur Krönung?', '0:Haltung. Und flache Schuhe.']
    ],
    [
      'blanche',
      'karl',
      ['0:{b}, diese Nähte! Wer hat das gemacht?', '1:Doktor. Mit Bindfaden.', '0:Ich habe schon Schlimmeres auf Laufstegen gesehen.']
    ],
    ['magnus', 'ines', ['1:{a}! Ich kann Berge versetzen!', '0:Versetzen Sie bitte diesen. Er steht vor meinem Balkon.']],
    ['magnus', 'lisa', ['1:{a}, möchten Sie einen Keks?', '0:Man bietet mir sonst Länder an.', '1:Der ist mit Zimt!', '0:… Geben Sie her.']],
    ['max', 'sophia', ['0:{b}, ich kannte jemanden, der dich kannte.', '1:Alle kannten jemanden, der mich kannte, {a}.']],
    ['max', 'igor', ['0:{b}, was ist Ewigkeit?', '1:Warten, bis der Tee kühl ist.', '0:Dann hatte ich davon schon mehrere.']],
    ['karl', 'ines', ['0:{b} gibt Strom gratis?', '1:Einmal ZACK pro Tag, {a}! Sonst wird Hera böse!', '0:Frank nimmt Monatskarte.']],
    ['karl', 'emma', ['1:{a}, wie viele Menschen bist du?', '0:Elf.', '1:Praktisch! Auf Blorx braucht man für Skat auch drei!']],
    ['ben', 'karl', ['0:{b}, Ihre Schraube sitzt locker.', '1:Alle sagen das.', '0:Nein. Die am Hals. Ich habe einen Schlüssel.', '1:FREUND!']],
    ['ben', 'bruno', ['0:{b}, Ihre Temperatur beträgt 41 Grad.', '1:DAS IST LEIDENSCHAFT!', '0:Die Datenbank sagt: Fieber.']],
    [
      'susi',
      'max',
      ['0:{b}, ich will auch 583 werden und so eine Haut haben!', '1:Kein Tageslicht, {a}. Seit 1512.', '0:Kein Tageslicht? Hab ich seit 2003!']
    ],
    ['susi', 'gerda', ['1:Mädel, zieh dir was über, du holst dir ja den Tod!', '0:{b}, das IST mein Wintermantel!']],
    ['jonas', 'viktor', ['1:{a}, Ihre Firma hat weder Büro noch Produkt noch Kunden.', '0:Schlanke Struktur, {b}! SEHR schlank!']],
    [
      'clara',
      'ines',
      ['0:{b}, mach mal Wind! Ich will nach Hause!', '1:Dafür ist POSEIDON zuständig!', '0:Der geht nie ran!', '1:NIE! Sag ich doch!']
    ],
    ['clara', 'gerda', ['1:Der Vogel braucht einen Pullover!', '0:Der Papagei sagt … Moment. Er sagt DANKE? Das hat er noch NIE gesagt!']],
    ['toni', 'yuki', ['0:{b}, was läuft in 2184 so in den Klubs?', '1:Stille. Mit Eintritt.', '0:Alter. Genial.']],
    ['heidi', 'yuki', ['0:Ich war schon im Jahr 3000, {b}!', '1:Und, wie war es?', '0:Ähnlich! Nur mit größeren Hüten!', '1:… Das stimmt sogar.']],
    ['leo', 'susi', ['1:{a}, schreib ein Buch über mich!', '0:Das glaubt mir keiner, {b}. Zu viele Wendungen.']],
    ['leo', 'max', ['0:{b}, wie schreibt man eigentlich einen guten Vampir?', '1:Höflich, {a}. Und bitte ohne Glitzer.']]
  ];
  for (const p of P) {
    const old = X.PAIRS.find(q => q[0] === p[0] && q[1] === p[1]);
    if (old) old.push(...p.slice(2));
    else X.PAIRS.push(p);
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = X;
})(typeof window === 'undefined' ? globalThis : window);
