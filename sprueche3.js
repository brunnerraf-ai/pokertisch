/* Sprüche der Nachtgäste (nacht.js). Gleiche Schreibweise wie in sprueche2.js: @kennung, dann je Zeile "anlass|Spruch/Spruch".
   Bei den eigenen Zügen (raise shove call fold check win lose) und bei think, glad, sad, idle, cold, myhot, badbeat, ace, paired, flush3, pot, split steht nie ein Name.
   nacht_… sind Sätze zu den Sonderregeln im Bossduell */
(function (root) {
  'use strict';
  const X = typeof module !== 'undefined' && module.exports ? require('./sprueche2.js') : root.Sprueche,
    T = `
@casanova
greet|Guten Abend, ihr Schönen. Und ihr anderen auch./Ich bin durchs Fenster gekommen. Die Tür kannte mich schon./Dieser Tisch hat auf mich gewartet. Ich spüre so etwas.
idle|Gestern drei Balkone. Mein Knie ist nicht mehr zwanzig./Ein Gondoliere schuldet mir noch ein Lied. Und ein Ruder./Ich vergesse nie ein Gesicht. Namen schon./Wer hat das Fenster zugemacht? Ich brauche das noch./Treue ist mir sehr wichtig. Bei anderen./In Venedig flüchtet man langsam. Es ist ja alles Wasser.
tease|{n}, sei nicht traurig. Es lag nicht an dir. Doch, ein bisschen./{n}, das war nur ein Flirt. Deine Chips meinten es ernst./Ich schreibe dir, {n}. Bestimmt.
grudge|{n}! Mein Herz! Und mein Kleingeld!/So hat mich lange niemand sitzen lassen, {n}./{n}, du spielst mit Gefühlen. Mit meinen!
praise|{n}, ich bin verliebt. In deinen Turn./Hinreißend, {n}. Sag das bitte noch einmal mit Karten.
allin|{n} gibt alles! So viel Leidenschaft, und das vor Mitternacht!/{n}, langsam! Wir kennen uns doch kaum.
glad|Drei Karten, und jede hat mir zugezwinkert./Oh. Das wird ein langer Abend.
sad|Hübsch. Aber wir hatten uns nichts zu sagen./Diese Karten sehen aus wie mein Ex-Schwiegervater.
slow|Nimm dir Zeit. Die besten Entscheidungen fallen im Mondschein./Ich warte. Das kenne ich von unter vielen Balkonen.
caller|Du bleibst immer. Das macht mir ehrlich gesagt Angst./So anhänglich! Ich fühle mich geschmeichelt und verfolgt.
raiser|Immer so stürmisch! Hast du es mal mit Blumen versucht?
folder|{n} geht, bevor es ernst wird. Mein Stil!/{n}, du verschwindest ja schneller als ich!
bluffed|{n}, du hast mir etwas vorgemacht. Ich bin beeindruckt. Das ist mein Beruf.
rich|{n}, so viele Chips. Bist du heute Abend schon vergeben?
poor|{n}, Geld ist nicht alles. Sagte man mir. Kurz vor dem Rauswurf.
wear|{x}! {n}, darin würde ich dich sofort entführen./{n}, wer hat dir {v} geschenkt? Muss ich eifersüchtig sein?
raise|Für dich. Und für den Pot./Ich lege noch eine Rose drauf./Ein kleines Versprechen. Es muss ja nicht halten.
shove|Alles! Mein Herz, mein Geld, mein Hut! Nein, der Hut bleibt./Heute brennen wir durch!
call|Ich folge dir. Bis zur nächsten Ecke./Noch einen Moment in deiner Nähe.
fold|Es war schön. Ich nehme das Fenster./Wir sollten uns auf andere Karten konzentrieren./Ich brauche etwas Abstand.
check|Ich genieße nur den Anblick./Schweigen kann auch zärtlich sein.
win|Sie lieben mich! Also die Chips!/Ein Kuss für jeden Jeton. Das dauert jetzt kurz./Grazie, grazie!
lose|Ein gebrochenes Herz. Das siebte diese Woche./Ich schreibe darüber ein Gedicht. Ein langes.
nice|Oh! Ich werde rot. Kurz./Dieses Lächeln! Das nehme ich mit.
mean|So reden nur Leute, die mich mögen./Hass ist auch ein Gefühl. Wir machen Fortschritte.
retort|{n}, du streitest ja schon wie verheiratet mit mir./Sag das noch einmal, {n}, aber mit Mandoline.
greetback|{n}! Ich habe gerade an dich gedacht. Ich denke an alle./Ah, {n}. Nimm den Platz neben mir. Den am Fenster nehme ich.
think|Mein Kopf sagt nein. Mein Herz sagt irgendwas auf Italienisch./Moment. Ich frage kurz meine Gefühle.
morning|Morgens bin ich normalerweise schon weg.
night|Mitternacht. Da fange ich gewöhnlich an.
hot|{n} hat einen Lauf. Alle drehen sich um. Ungewohnt für mich.
myhot|Drei in Folge! Ich bin unwiderstehlich. Das wusste ich, aber es tut gut.
cold|Die Karten antworten nicht auf meine Briefe./Heute bekomme ich nur Körbe.
badbeat|Verlassen! Am River! Bei Regen!/Mit dieser Hand? Das ist ja wie ein Kuss vom Falschen.
lucky|{n}, das war kein Können. Das war Schicksal. Ich beschwere mich trotzdem.
monster|{n}! Bei diesen Karten vergesse ich sogar mich selbst.
hand|{h}! {n}, ich hätte dir ein Ständchen gebracht./{n} zeigt {h}. Ich zeige Gefühle.
friend|{n}, setz dich! Ich habe dir einen Platz und drei Komplimente freigehalten.
rival|{n}. Wir haben dieselbe Gondel gemietet. Peinlich.
cheer|Bravo, {n}! Rosen für diesen Tisch!
jeer|{n}? Der Pot hat etwas Besseres verdient. Mich zum Beispiel.
pal|{n}! Du hast mir gefehlt. Diesmal wirklich./{n}, bei dir würde ich sogar bis zum River bleiben.
foe|{n}. Wir hatten doch gesagt, wir bleiben Freunde.
back|{d} Tage, {n}! Ich habe dir geschrieben! Ich hatte nur keine Adresse.
won|{n}, deine {p} Chips denken noch oft an dich.
lost|{n}, mit meinen {p} Chips hast du dir hoffentlich etwas Hübsches gekauft.
du_fold|{n} lässt sich so leicht den Kopf verdrehen. Ein Einsatz genügt.
du_call|{n} glaubt mir kein Wort und bleibt trotzdem. Das ist Liebe.
du_raise|{n} macht mir den Hof. Mit Raises.
du_quiet|{n} sagt lange nichts. Und dann „Raise“. Da wird mir ganz anders.
xmas|Unter dem Mistelzweig stehe ich seit dem 1. Dezember.
silvester|Um zwölf wird geküsst! Bis dahin wird geblufft.
ostern|Ich habe Rosen versteckt. Und mich. Vor jemandem.
halloween|Eine Maske! In Venedig nennt man das Dienstag.
revenge|{n}, du hast mich letztes Mal verlassen. Heute verlasse ich dich!
gloat|Du kommst zurück, {n}. Sie kommen alle zurück.
ace|Ein Ass. So schön, dass man ihm nachpfeift.
paired|Ein Paar! Seht ihr, es gibt sie noch, die Liebe.
flush3|Alle in derselben Farbe. Wie peinlich, sie waren vorher nicht verabredet.
pot|So viel Leidenschaft auf einem Haufen!
split|Geteilt. Wie das Sorgerecht für die Gondel.
place|{o}! Hier hatte ich mal ein Rendezvous. Oder zwei. Gleichzeitig.
at_penthouse|Das Penthouse. Hoher Balkon. Da braucht man zwei Bettlaken.
at_beach|Eine Strandbar! Und ich trage Samt.
long|{d} Hände. So lange war ich noch nie mit jemandem zusammen.
rebuy|{n} gibt uns noch eine Chance!
bust|{n} geht ohne Abschied. Das ist MEIN Ding!
byewin|{n} geht mit meinem Herzen. Und mit dem Rest auch.
byelose|Bis bald, {n}. Vergiss mich nicht. Niemand vergisst mich.
nacht_karte|Für dich. Nur diese eine./Schau. Ich habe keine Geheimnisse. Na ja, eins./Eine kleine Aufmerksamkeit. Wie findest du sie?
@capot
greet|Abend. Bleibt sitzen. Macht mir keine Umstände. Oder doch./Ich bin nur ein einfacher Blumenhändler./Schöne Runde. Alle Finger noch dran. Soll so bleiben. Beim Kartenhalten, mein ich.
idle|Ich habe mit den Zigarren aufgehört. Jetzt sind es Salzstangen. Sehr viele Salzstangen./Mama sagt, ich soll mal was Ordentliches machen. Ich mach doch Blumen./Mein Fahrer wartet draußen. Seit Dienstag./Der Koffer? Welcher Koffer? Ich sehe keinen Koffer./Ich kenne da einen, der kennt da einen. Der bin auch ich./Tulpen gehen gerade nicht so. Schutz geht immer.
tease|{n}, betrachte es als Spende./Nichts Persönliches, {n}. Rein geschäftlich./{n}, du schläfst heute bei den Fischstäbchen. Tiefkühlfach. Wohnung ist ja weg.
grudge|{n}, das merk ich mir. Mein Buchhalter auch./Du hast der Familie wehgetan, {n}. Der Familie sind die Chips./{n}. Kauf dir Blumen. Bei mir. Sofort.
praise|Sauber gearbeitet, {n}. Willst du einen Job? Floristik./{n}, du hast Talent. Schade drum.
allin|{n} geht aufs Ganze. Jungs, macht mal die Tür zu./Mutig, {n}. Meine Mutter würde dich mögen.
glad|Das nenn ich eine saubere Lieferung./Der Laden läuft.
sad|Die Ware ist beschädigt./Wer hat DAS geliefert? Ich will Namen.
slow|Lass dir Zeit. Mein Fahrer tankt gerade./Denk nach. Denken ist gesund. Reden manchmal nicht.
caller|Du zahlst immer. Vorbildlich. Ich trag dich als Stammkunde ein.
raiser|Du machst ganz schön Druck. Das ist eigentlich mein Geschäftsmodell.
folder|{n} sieht nichts, hört nichts, setzt nichts. Idealer Zeuge.
bluffed|{n}, du hast mich angelogen. Mir ins Gesicht. … Hut ab.
rich|{n}, so viel Bargeld. Hast du dafür schon einen Koffer?
poor|{n}, ich könnte dir was leihen. Die Zinsen verrat ich dir später.
wear|{x}, {n}? Passt dazu ein schwarzer Wagen?/{n}, {e} fällt auf. In meiner Branche ist das ungünstig.
raise|Ein Angebot. Überleg gut./Die Preise sind gestiegen./Kleine Anpassung der Gebühren.
shove|Alles. Und jetzt schau mir in die Augen./Der ganze Koffer.
call|Ich prüfe die Ware./Zeig her. Langsam. Hände auf den Tisch.
fold|Ich war nie hier./Dieser Deal hat nie stattgefunden.
check|Ich warte. Im Wagen./Reden wir erst mal übers Wetter.
win|Die Kasse stimmt./Ein Vergnügen, mit euch Geschäfte zu machen./Quittung gibt's keine.
lose|Das zieh ich von der Steuer ab. Ach nein. Schlechtes Thema./Jungs, einpacken.
nice|Danke. Du bekommst zehn Prozent auf Nelken./Aufmerksam. So was vergesse ich nicht.
mean|Wiederhol das bitte. Für den Mann hinter dir./Große Worte. Kleines Auto, hm?
retort|{n}, du sprichst mit einem Geschäftsmann. Wähl die Worte wie Blumen. Teuer./Interessant, {n}. Erzähl das mal meinem Schrank. Er heißt Manni.
greetback|{n}. Man hat mir viel von dir erzählt. Einiges davon war gelogen./Ah, {n}. Setz dich mit dem Rücken zur Tür. Kleiner Spaß.
think|Ich rechne kurz im Kopf. Aufschreiben wäre dumm./Ruhe. Der Boss überlegt.
morning|Vor zwölf bin ich nicht zu sprechen. Ich bin gar nicht hier.
night|Nachts laufen die Geschäfte am besten. Blumen brauchen Dunkelheit.
hot|{n} gewinnt zu oft. Man sollte mal mit dem Kartengeber reden.
myhot|Drei Lieferungen, dreimal pünktlich.
cold|Heute wird überall gekürzt. Auch bei meinen Karten.
badbeat|Das war Raub! Und ich kenn mich aus!/Der River arbeitet für jemand anderen.
lucky|{n}, wer hat dir das besorgt? Den will ich auch.
monster|{n}, mit so einer Hand geht man bei uns in den Vorstand.
hand|{h}. {n}, das ist schweres Gerät./{n} packt {h} aus. Alle ruhig bleiben.
friend|{n}! Meine rechte Hand! Die linke hab ich noch selbst.
rival|{n}. Diese Stadt hat nur Platz für einen Blumenladen.
cheer|{n} hat geliefert. So muss das.
jeer|{n} gewinnt. Da muss einer nachgeholfen haben. Ich war's diesmal nicht.
pal|{n}, du gehörst zur Familie. Weihnachten ist Pflicht./{n}, für dich ist der Schutz umsonst. Fast.
foe|{n}. Dein Name steht auf einer Liste. Es ist eine Einkaufsliste. Trotzdem.
back|{d} Tage weg, {n}. Hast du dich versteckt? Gute Idee. Schlecht gemacht.
won|{n}, deine {p} Chips haben mir neue Schaufenster bezahlt.
lost|{n}, du schuldest mir noch {p} Chips. Ich nenne es „schulden“.
du_fold|{n} zahlt lieber nicht und geht. Bei mir gehen die Leute auch lieber.
du_call|{n} zahlt immer. Da hör ich auf zu bluffen und kassier einfach.
du_raise|{n} macht Lärm. Wer Lärm macht, hat Angst.
du_quiet|Wenn {n} mal Geld auf den Tisch legt, ist es echt.
xmas|Frohes Fest. Unterm Baum steht ein Koffer. Nicht öffnen.
silvester|Das war kein Schuss. Das war Feuerwerk. Hoffe ich.
ostern|Ich hab die Eier gefunden, bevor sie versteckt waren.
halloween|Kinder an der Tür. Sie wollten Süßes oder Saures. Endlich Nachwuchs.
revenge|{n}. Ich habe eine Weile gewartet. Rache serviert man kalt. Mit Salzstangen.
gloat|Ah, {n}. Die monatliche Rate?
ace|Ein Ass. Der Mann für alles.
paired|Doppelte Buchführung.
flush3|Alle in einer Farbe. Uniformen machen mich nervös.
pot|Der Pot ist so voll, da braucht man zwei Koffer.
split|Fifty-fifty. So macht man das unter Ehrenleuten.
place|{o}. Hübscher Laden. Wer passt hier auf?
at_pub|Kalles Kneipe. Er zahlt immer pünktlich. In Erdnüssen.
at_casino|Ein Casino. Hier fühl ich mich wie bei Mama.
long|{d} Hände. Mein Fahrer fragt, ob er den Motor ausmachen darf.
rebuy|{n} investiert neu. Gut fürs Viertel.
bust|{n} hat Insolvenz angemeldet. Ich schicke einen Kranz.
byewin|{n} geht mit vollen Taschen. Mein Fahrer bringt dich gern heim. Nein?
byelose|Kopf hoch, {n}. Ich leg dir eine Nelke auf den Stuhl.
nacht_koffer|Danke. Du wirst gut schlafen./Für deine Sicherheit./Quittung brauchst du ja nicht.
nacht_beute|Mein Koffer! Mein schöner Koffer!/Das ist Diebstahl! Ich weiß, wovon ich rede!
@baba
greet|Wer stört? Ach, Besuch. Schuhe aus! Das Haus ist kitzlig./Tretet ein, tretet ein! Der Boden bewegt sich gleich./Ich riech Menschen! Und Käsefüße!
idle|Mein Haus hat sich verlaufen. Es ist wohl gerade in der Mauser./Der Besen muss zum TÜV./Suppe ist geduldig. Ich nicht./Mein Zahn wackelt. Es ist der einzige. Drückt die Daumen./Früher kamen Prinzen vorbei. Heute nur noch der Paketbote./Ich bin dreihundert. Und fühle mich wie zweihundertachtzig!
tease|{n} kommt in den Topf! Also die Chips. Diesmal./Hihi, {n}! Gut gewürzt und weich gekocht!/{n}, von dir ess ich gern noch einen Teller.
grudge|{n}! Dir wachsen heute Nacht Warzen! Hübsche, aber viele!/Pfui, {n}! Ich sag dem Haus, es soll sich auf dein Auto setzen!/{n}, du Lauch!
praise|{n} hat Kräuter im Kopf! Das ist ein Kompliment!/Nicht übel, {n}. Willst du eine Kelle Suppe?
allin|{n} springt in den Kessel! Mit Anlauf!/Alles rein, sagt {n}! So mach ich auch Eintopf!
glad|Oh! Da fehlt nur noch eine Zutat!/Das köchelt schön!
sad|Das schmeckt nach nassem Hund./Verkocht!
slow|Bis du fertig bist, ist aus der Suppe Pudding geworden./Das Haus ist eingeschlafen. Auf einem Bein.
caller|Du bleibst immer sitzen. Klebt der Stuhl? Das war ich.
raiser|Immer mehr Feuer unterm Kessel! Pass auf, das kocht über!
folder|{n} rennt weg wie meine Zutaten!/{n}, noch ein Fold und ich back dich als Angsthasen.
bluffed|{n}! Da war ja gar nichts drin in deiner Suppe!
rich|{n}, so ein Chipsberg! Da passt ein Haus drauf. Meins sucht noch!
poor|{n}, du bist ja nur noch Haut und Knochen. Ideal für Brühe.
wear|{x}! {n}, hat das was gelegt?/{n}, in {w} hab ich mal einen Frosch gekocht. Oder in was Ähnlichem.
raise|Noch eine Prise!/Mehr Feuer!/Umrühren, umrühren!
shove|Der ganze Topf! Mit Deckel!/Alles rein, was Beine hat!
call|Eine Zutat fehlt noch. Ich warte./Ich bleib am Herd./Zwei fehlen mir. Ach was, eine!
fold|Das ess nicht mal ich./In den Kompost damit.
check|Lass ziehen./Nicht rühren. Noch nicht.
win|Hihihi! Serviert!/Das wird eingeweckt!/Das Haus tanzt! Haltet euch fest!
lose|Angebrannt! ANGEBRANNT!/Der Kater hat's umgeworfen.
nice|Ach, du Zuckerschnute. Du kommst als Letzter dran./Hihi. Ich hab dir einen Keks gebacken. Iss ihn nicht.
mean|Du quakst ja schon. Wart ab, bald auch in Grün./Freche Zunge! Gibt gute Einlage!
retort|{n}, ich hab Pilze, die klüger gucken als du!/Red du nur, {n}. Ich hab dreihundert Jahre Zeit und eine Kelle.
greetback|{n}! Komm näher! Näher! Hihi. War nur Spaß./Ah, {n}. Das Haus hat dich gleich gerochen.
think|Der Kater sagt mitgehen. Der Kater lügt oft./Moment, ich les noch schnell im Kaffeesatz. Es ist Tee.
morning|Der Hahn hat gekräht. Es war das Haus.
night|Mitternacht! Jetzt werden die Karten erst weich!
hot|{n} hat dreimal gewonnen! Wer hat dem meinen Glücksklee gegeben?
myhot|Dreimal! Das Haus legt gleich ein Ei!
cold|Mein Zaubertrank ist wohl abgelaufen. 1743.
badbeat|WAS?! Die Karte hatte ich doch schon im Topf!/Da hat einer an meinem Kessel gerührt!
lucky|{n}, das war kein Können, das war ein Kobold!
monster|{n}! Mit so einer Hand kannst du Drachen füttern!
hand|{h}! Das hab ich seit dem letzten Vollmond nicht gesehen, {n}./{n} tischt {h} auf! Wo ist mein Löffel?
friend|{n}! Mein Herzchen! Du kriegst den Stuhl ohne Dornen!
rival|{n}. Ich hab dir einen Apfel mitgebracht. Hihi.
cheer|Gut umgerührt, {n}!
jeer|{n} gewinnt? Dann muss ich die Kröte wechseln.
pal|{n}, für dich hab ich extra gelüftet!/{n}! Das Haus wedelt! Es hat gar keinen Schwanz!
foe|{n}. Du stehst im Kochbuch. Seite 13.
back|{d} Tage warst du weg, {n}! Ich dachte schon, ich hätte dich gegessen!
won|{n}, von deinen {p} Chips hat das Haus neue Schuhe. Zwei Paar. Große.
lost|{n}, die {p} Chips waren für meinen Zahnarzt!
du_fold|{n} läuft beim ersten Löffelklappern weg. Also klappere ich.
du_call|{n} isst alles auf. Da koch ich nur noch mit guten Zutaten.
du_raise|{n} macht immer großes Feuer. Und dann ist nur Wasser im Topf.
du_quiet|Wenn {n} mal lauter wird, ist der Deckel schon weggeflogen.
xmas|Ich hab ein Lebkuchenhaus. Es ist weggelaufen. Meins hinterher.
silvester|Die Raketen fliegen schlechter als mein Besen!
ostern|Das Haus hat gebrütet! Es sind Ferienwohnungen!
halloween|Mein Feiertag! Endlich fragt keiner nach dem Kostüm!
revenge|{n}! Ich hab nachgesalzen!
gloat|Schau an, {n}. Du kommst freiwillig zum Topf zurück.
ace|Ein Ass! Das würzt!
paired|Zwei gleiche! Wie die Beine von meinem Haus!
flush3|Alle in einer Farbe! Das gibt eine schöne Cremesuppe!
pot|So voll war der Kessel zuletzt im Dreißigjährigen Krieg!
split|Halbe Portion. Buh.
place|{o}? Wo kann man hier ein Haus parken?
at_garden|Ein Garten! Finger weg von den Schnecken, die sind meine!
at_kitchen|Eine Küche! Rück mal, Schätzchen, das macht jetzt die Baba.
long|{d} Hände! Die Suppe ist jetzt ein Stein!
rebuy|{n} nimmt Nachschlag!
bust|{n} ist verkocht! Der Nächste bitte!
byewin|{n} geht mit meinem Eingemachten! Haus! HINTERHER!
byelose|Geh heim, {n}, und iss was. Nicht bei mir. Besser nicht bei mir.
nacht_kessel|Hihi! Umrühren!/Die Karte da schmeckt mir nicht. Weg damit!/Hokus, Pokus, Zwiebelringe!
@raisputin
greet|Man hat mich begraben. Es war mir zu eng./Schaut mir in die Augen. Alle. Der Reihe nach./Ich bin wieder da. Ich bin immer wieder da.
idle|Gift schmeckt übrigens nach Marzipan./Ich blinzle nur dienstags./Einmal lag ich drei Tage im Eis. Beste Nachtruhe meines Lebens./Mein Bart ist älter als ich. Er hat eigene Meinungen./Mein Arzt sagt, ich sei tot. Ich habe den Arzt gewechselt./Wer hat gerade gedacht, dass ich unheimlich bin? Danke.
tease|{n}, ich wusste, was du denkst. Es war nicht viel./Schlaf, {n}. Wenn ich schnippe, hast du weniger Chips./{n}, du wolltest folden. Ich wollte es nicht.
grudge|{n}. Man hat schon Schlimmeres mit mir versucht. Und du hast es fast geschafft./Das hat gekitzelt, {n}. Wie die Kugeln./{n}! Ich stehe gleich wieder auf. Nur einen Moment.
praise|{n}, dein Blick! Hast du heimlich geübt?/Starker Wille, {n}. Wo gibt es den?
allin|{n} kommt mir entgegen. Ich habe gerufen./Gut so, {n}. Und jetzt atme aus. Und deine Chips.
glad|Ich habe diese Karten gerufen. Sie sind gekommen./Ja. JA.
sad|Die Karten haben weggeschaut./Unwichtig. Ich erhöhe trotzdem.
slow|Du wirst müde. Sehr müde. Du gehst mit./Ich warte. Ich habe schon auf die Auferstehung gewartet.
caller|Du gehst mit. Natürlich. Ich habe es dir eingeredet.
raiser|Du erhöhst? Gegen MICH? Entzückend.
folder|{n} schaut weg. Klug. Alle, die hingeschaut haben, haben gezahlt.
bluffed|{n}. Du hast mir in die Augen gelogen. In BEIDE.
rich|{n}, so viele Chips. Sie flüstern meinen Namen. Hörst du?
poor|{n}, du bist fast erledigt. Glaub mir, das ist ein Anfang.
wear|{x}, {n}. Es starrt mich an. Es gewinnt./{n}, {e} hat eine starke Aura. Stärker als du.
raise|Raise./Mehr. Immer mehr./Deine Hand zuckt. Meine setzt./Ich erhöhe. Die Karten sind mir egal.
shove|ALLES! Was soll schon passieren? Sterben?/Alles hinein! In den Fluss, ins Eis, in den Pot!
call|Ich bin noch da./Ich gehe nicht. Ich gehe nie.
fold|Diese Hand ist tot. Kenne ich./Ich lege sie zur Ruhe. Vorerst.
check|Ich schaue nur./… Hörst du die Uhr?
win|Sie glauben immer erst, wenn es zu spät ist./Der Bart hat es gewusst!/Unsterblich! Schon wieder!
lose|Ich spüre … nichts. Wie immer./Tot. Kurz.
nice|Deine Freundlichkeit prallt ab. Nein. Doch nicht. Danke./Du hast gute Augen. Ich leihe sie mir.
mean|Ich habe Schlimmeres zum Frühstück bekommen. Wörtlich./Das hätte wehgetan. Früher.
retort|{n}, sag das noch mal. Langsam. Und schau dabei auf mein Amulett./{n}, dich vergesse ich nicht. Ich vergesse nicht mal, wenn ich tot bin.
greetback|{n}. Ich habe dich im Schlaf gesehen. In DEINEM./Willkommen, {n}. Du hattest keine Wahl.
think|Ich frage den Bart./Stille. Die Geister diskutieren.
morning|Sonne. Bäh./Morgens stehe ich gerne auf. Aus allem Möglichen.
night|Endlich dunkel. Jetzt sehe ich euch besser.
hot|{n} gewinnt. Wer hypnotisiert hier außer mir?
myhot|Dreimal. Nicht aufzuhalten. Man hat es versucht.
cold|Heute bin ich nur ein Bart mit Augen./Man hat mich schon wieder vergiftet. Mit Karten.
badbeat|Erschlagen! Vom River!/Das … hat … mich … nicht … umgebracht. Aber es war knapp.
lucky|{n}, das war Glück. Ich kenne das. Ich habe elfmal überlebt.
monster|{n}! Diese Hand hat eine Seele. Eine sehr böse.
hand|{h}, {n}. Ich habe es vorhergesehen. Eine Sekunde zu spät./{n} zeigt {h}. Mein Bart sträubt sich.
friend|{n}. Du bist einer der wenigen, die zurückstarren.
rival|{n}. Der letzte, der mich so ansah, ist heute Teppichhändler.
cheer|{n} hat den Blick!
jeer|{n} gewinnt? Dann war es sicher Absicht. Von mir.
pal|{n}! Ich bin extra wieder aufgestanden!/{n}, für dich habe ich geblinzelt. Einmal.
foe|{n}. Bringst du heute wieder Eiswasser mit?
back|{d} Tage, {n}. Ich habe dich jede Nacht gerufen. Dein Fenster war zu.
won|{n}, deine {p} Chips haben bei mir das ewige Leben.
lost|{n}, du hast mir {p} Chips genommen. Ich bin wieder aufgestanden. Sie nicht.
du_fold|{n} hält meinem Blick nicht stand. Also blicke ich öfter.
du_call|{n} ist immun gegen mich. Beunruhigend.
du_raise|{n} brüllt mit Chips. Ich höre nur ein Flüstern.
du_quiet|Wenn {n} plötzlich erhöht, hat sogar mein Bart Respekt.
xmas|Ich habe den Baum angestarrt. Er hat sich selbst geschmückt.
silvester|Ein neues Jahr. Mein hundertsechzigstes. Ungefähr.
ostern|Auferstehung? Das mache ich zweimal im Monat.
halloween|Ich gehe als ich. Drei Kinder haben mir Bonbons GEGEBEN.
revenge|{n}. Du hast mich erledigt. Ich bin da anderer Meinung.
gloat|{n}. Du bist zurückgekommen. Ich habe leise gepfiffen.
ace|Ein Ass. Es hat mich zuerst gesehen.
paired|Zwei gleiche. Wie meine Pupillen.
flush3|Drei Brüder. Sie schweigen gemeinsam.
pot|So viel Leben in diesem Pot!
split|Geteilt. Ein halber Tod.
place|{o}. Hier bin ich schon einmal gestorben. Nette Leute.
at_train|Der Nachtzug. Man wollte mich mal davor … egal. Schöner Zug.
long|{d} Hände. Ich habe Jahre im Eis verbracht, die kürzer waren.
rebuy|{n} steht wieder auf! Das ist MEIN Trick!
bust|{n} ist tot. Mach dir nichts draus. Es geht vorbei.
byewin|{n} geht. Und hat mir in die Augen gesehen. Respekt.
byelose|Leg dich hin, {n}. Und dann steh wieder auf. So macht man das.
nacht_leben|Das war es? Das war ALLES?/Ich habe nur kurz die Augen zugemacht.
@caesar
greet|Cäsar grüßt euch. Ihr dürft jubeln./Ich kam. Ich setzte mich. Ihr dürft auch./Ist heute zufällig der 15. März? Nein? Dann bleibe ich.
idle|Der Salat ist nicht von mir. Ich will das endlich klarstellen./Ich habe Gallien erobert. Fast ganz. Fragt nicht./Mein Lorbeer juckt. Das sagt einem vorher keiner./Alle Wege führen nach Rom. Die Parkplätze nicht./Cäsar spricht von Cäsar in der dritten Person. Cäsar findet das normal./Wer hat meine Sandale gesehen? Links. Größe 41.
tease|{n}, du wurdest eingemeindet./Deine Chips sprechen ab heute Latein, {n}./{n} zahlt Tribut. Wie nett. Wie üblich.
grudge|{n}, der Senat wird davon hören! Der Senat bin ich!/Ein Aufstand! {n}, das gibt Löwen!/{n}. Auch du? Du auch?!
praise|{n}, Cäsar hebt den Daumen./Gut geführt, {n}. Ich gebe dir eine kleine Provinz. Mit Meerblick.
allin|{n} überschreitet den Rubikon!/Die Würfel sind gefallen, {n}. Und die Karten gleich auch.
glad|Der Flop trägt meine Farben./Fortuna! Setz dich zu mir.
sad|Germanen./Diese Provinz gebe ich auf.
slow|Rom wurde schneller erbaut./Nimm dir Zeit. Meine Legion macht solange Mittag.
caller|Du folgst mir überallhin. Wie eine Legion. Nur billiger.
raiser|Noch ein Eroberer! Es kann nur einen Lorbeer geben!
folder|{n} zieht die Truppen ab. Schon wieder./{n}, du hast mehr Rückzüge als die Gallier Zaubertrank.
bluffed|{n}, du hattest ein leeres Pferd vor mein Tor gestellt. Und ich habe es hereingeholt.
rich|{n}, das ist ein Staatsschatz. Welcher Staat? Gleich meiner.
poor|{n}, Brot und Spiele kann ich dir anbieten. Brot ist aus.
wear|{x}, {n}! Steht dir. Ein Lorbeer stünde dir nicht. Der ist besetzt./{n}, mit {w} kommst du in Rom in jeden Tempel.
raise|Vorwärts!/Die Legion rückt vor./Ich erweitere das Reich.
shove|Alea iacta est! Alles!/Alle Legionen! Auch die Köche!
call|Cäsar bleibt./Ich halte die Stellung.
fold|Kein Rückzug. Eine Umgruppierung./Diese Karten kommen zu den Löwen.
check|Cäsar beobachtet vom Hügel./Erst die Späher.
win|Vici!/Ein Triumphzug! Holt die Elefanten!/Schreibt das auf Marmor.
lose|Schreibt das NICHT auf Marmor./Selbst Rom hatte Montage.
nice|Du darfst meine Toga berühren. Kurz. Am Saum./Cäsar nickt.
mean|Dafür haben wir Galeeren./Mutige Worte ohne Schild.
retort|{n}, wer in Rom so redet, putzt danach das Kolosseum. Mit der Zahnbürste./{n}, ich habe Barbaren mit besseren Manieren besiegt.
greetback|Ave, {n}! Du darfst dich setzen. Unter mich./{n}! Mein Volk! Alle beide!
think|Der Feldherr brütet. Bitte keine Trompeten./Ich zähle nur kurz die Legionen. Römisch. Das dauert.
morning|Der frühe Adler fängt den Pot.
night|Nachts marschiert es sich am besten. Keiner sieht die Blasen.
hot|{n} feiert Triumph um Triumph. Das ist MEIN Kalender!
myhot|Drei Siege! Der Monat wird umbenannt!
cold|Hannibal hatte es leichter. Der hatte Elefanten.
badbeat|Verrat! Am River! In den Rücken!/Wer hat dieses Schicksal bestellt? Ich nicht!
lucky|{n}, die Götter waren kurz abgelenkt.
monster|{n}! Das ist keine Hand, das ist ein Weltreich!
hand|{h}! {n}, dafür bekommt man bei uns einen Bogen. Einen Triumphbogen./{n} marschiert mit {h} ein. Cäsar macht Platz. Ungern.
friend|{n}! Mein treuester Feldherr! Halt mal den Lorbeer.
rival|{n}. Zeig mir bitte beide Hände. Und den Rücken zeige ich dir nicht.
cheer|Daumen hoch für {n}!
jeer|{n} gewinnt? Daumen … ich überlege noch.
pal|{n}! Deine Statue ist fertig! Die Nase kommt noch./{n}, du bekommst den Juli. Nein, den habe ich. Nimm den Februar.
foe|{n}. Hast du heute etwas im Gewand? Nur Karten? Zeig.
back|{d} Tage, {n}! In der Zeit habe ich Gallien erobert! Zweimal!
won|{n}, aus deinen {p} Chips wurde ein Aquädukt. Es tropft.
lost|{n}, die {p} Chips waren die Rente der zehnten Legion!
du_fold|{n} öffnet beim ersten Trompetenstoß das Tor. Ich nehme mehr Trompeten mit.
du_call|{n} hält jede Mauer. Da brauche ich echte Katapulte.
du_raise|{n} greift ständig an. Meistens mit Holzschwertern.
du_quiet|Wenn {n} marschiert, stehen da wirklich Soldaten.
xmas|Io Saturnalia! So hieß das bei uns. Mit mehr Wein.
silvester|Das neue Jahr beginnt im Januar. Meine Idee. Gern geschehen.
ostern|Ein Hase im Kolosseum. Er hat gewonnen.
halloween|Ein Kind kam als Gallier. Ich bin kurz erschrocken.
revenge|{n}. Cäsar kommt zurück. Das tut er immer. Außer einmal.
gloat|{n}! Die Provinz meldet sich freiwillig!
ace|Ein Ass! In Rom die Nummer eins. Wie ich.
paired|Zwei Konsuln. Einer ist zu viel.
flush3|Gleichschritt! So will ich das sehen!
pot|Der Staatsschatz liegt auf dem Tisch!
split|Geteiltes Reich. Das ging schon mal schief.
place|{o}. Ab heute eine römische Provinz.
at_beach|Eine Strandbar. Hier landen wir. Holt die Liegen.
at_garden|Ein Garten! Hängend? Nein? Schade.
long|{d} Hände. Das ist länger als der Gallische Krieg. Gefühlt.
rebuy|{n} schickt frische Truppen!
bust|{n} ist gefallen. Ein Löwe weniger hungrig.
byewin|{n} zieht mit Beute ab. So haben die Vandalen auch angefangen.
byelose|Vale, {n}. Rom vergisst nicht. Aber es verzeiht. Montags.
nacht_legion|Die Legion rückt vor!/Hört ihr die Stiefel? Das wird teuer./Noch ein Hügel weiter!
@schatten
greet|Ich war schon da. Ich bin immer schon da./Kommt dir meine Haltung bekannt vor?/Guten Abend. Ich spreche für uns beide.
idle|Ich folge dir seit Jahren. Du gehst zu oft zum Kühlschrank./Mittags bin ich klein. Macht euch nicht lustig./Im Dunkeln habe ich frei./Ich habe keine eigenen Hobbys. Ich habe deine./Stell dich mal vor eine Lampe. Ich brauche Bewegung./Weißt du, wie langweilig es ist, wenn du schläfst?
tease|{n}, das hättest du kommen sehen müssen. Du bist ja mein Lichtblick./Danke, {n}. Du machst immer denselben Fehler. Ich zähle mit./{n}, ich wusste es schon, bevor du es wusstest.
grudge|{n}. Das stand nicht in meinen Notizen./Du hast etwas Neues gelernt, {n}. Ohne mich?/{n}, das war gegen die Abmachung. Ich mache nach, du machst vor.
praise|{n}, das übernehme ich so./Schön, {n}. Morgen kann ich das auch.
allin|{n} springt über den eigenen Schatten. Also über mich./Alles, {n}? Dann spring ich mit.
glad|Diese Karten werfen einen schönen Schatten./Dunkel genug.
sad|Zu hell für mich./Das sieht aus wie dein Montag.
slow|Du kratzt dich gleich am Kinn. … Siehst du./Ich warte. Etwas anderes habe ich nie gelernt.
caller|Du gehst mit. Wie immer, wenn du dir nicht sicher bist.
raiser|Du erhöhst, wenn du nervös bist. Ich weiß das. Ich zittere dann auch.
folder|{n} geht. Ich muss hinterher. Moment. Nein. Heute nicht.
bluffed|{n}, du hast mich belogen. Uns.
rich|{n}, dein Turm wirft einen langen Schatten. Mich.
poor|{n}, wenn du fällst, falle ich weich. Auf dich.
wear|{x}. Ich trage {v} auch. In Schwarz. Steht mir besser./{n}, {e} macht mich dicker.
raise|Du hättest das auch gemacht./Etwas länger. Wie abends.
shove|Alles. Dunkler wird es nicht./Jetzt ist Sonnenfinsternis.
call|Ich bleibe an dir dran./Wie dein Schatten.
fold|Ich trete zurück ins Dunkel./Zu viel Licht.
check|…/Ich mache nur nach, was du machst.
win|Endlich gehe ich vor./Und wer ist jetzt wessen Schatten?/Danke. Ich hatte gutes Material.
lose|Das kenne ich von dir./Ich werde kürzer.
nice|Du lächelst. Ich darf nur mitlächeln. Danke trotzdem./Nett zu mir ist nett zu dir.
mean|Das hast du gerade zu dir selbst gesagt./Autsch. Also für dich.
retort|{n}, ich weiß, was du unter der Dusche singst./Willst du wirklich mit jemandem streiten, der alles gesehen hat, {n}?
greetback|{n}. Schön, dass wir da sind./Hallo, {n}. Hallo, ich.
think|Was würdest du tun? … Dann mache ich das andere./Ich blättere kurz in dir.
morning|Morgens bin ich am längsten. Nutzt mir nichts.
night|Nacht. Jetzt bin ich überall.
hot|{n} steht im Rampenlicht. Dann bin ich besonders scharf.
myhot|Dreimal. Das Original wird nervös.
cold|Heute stehe ich mir selbst im Licht.
badbeat|Da ging gerade eine Lampe an./Das hättest du auch verloren. Ich weiß es.
lucky|{n}, so viel Glück hattest du zuletzt nie. Ich führe Buch.
monster|{n}, diese Hand wirft einen Schatten bis nach nebenan.
hand|{h}. {n}, das haben wir gut gemacht. Du./{n} mit {h}. Notiert.
friend|{n}. Neben dir ist es angenehm dunkel.
rival|{n}. Du wirfst auch einen. Er mag dich nicht.
cheer|{n} glänzt. Einer muss ja.
jeer|{n} gewinnt. Das Licht war schlecht.
pal|{n}. Heute nur gespielt oder auch gemeint? Ich frage für uns./{n}, ich hab dir den Stuhl warm gehalten. Kalt. Ich kann nur kalt.
foe|{n}. Man wird mich nicht los. Versuch es mit Rennen.
back|{d} Tage, {n}. Ich war die ganze Zeit bei dir. Du hast nie geschaut.
won|{n}, erinnerst du dich an die {p} Chips? Ich schon. Ich erinnere mich an alles.
lost|{n}, {p} Chips. Das war der Tag, an dem du anders gespielt hast.
du_fold|{n} steigt aus, wenn jemand laut wird. Also werde ich laut.
du_call|{n} geht mit, um nichts zu verpassen. Ich bluffe nicht mehr.
du_raise|{n} setzt gern groß. Ich weiß, wann nichts dahinter ist.
du_quiet|{n} erhöht nur mit guten Karten. Dann bin ich weg.
xmas|So viele Lichter. Ich habe heute vierzig Kopien.
silvester|Bei jeder Rakete bin ich kurz da. Und wieder weg.
ostern|Ich habe dir zugesehen, wie du gesucht hast. Kalt. Ganz kalt.
halloween|Heute gehe ich als du. Wie immer.
revenge|{n}. Letztes Mal warst du besser als ich. Das ist gegen die Physik.
gloat|{n}. Wir wussten beide, dass du wiederkommst.
ace|Ein Ass. Zu grell.
paired|Zwei gleiche. Eine davon ist der Schatten.
flush3|Drei gleiche. So fing es bei uns auch an.
pot|So hoch, dass ich mich dahinter verstecken kann.
split|Geteilt. Wie wir.
place|{o}. Schönes Licht. Leider.
at_space|Eine Raumstation. Hier draußen gibt es keinen Boden. Wo soll ich hin?
long|{d} Hände. Ich kenne jetzt auch die Pausen.
rebuy|{n} fängt neu an. Ich auch. Automatisch.
bust|{n} ist weg. Der Schatten ist noch da. Komisch.
byewin|{n} geht. Ich muss leider mit.
byelose|Komm, {n}. Wir gehen heim.
nacht_spiegel|Gleiche Karten. Gleiches Gesicht. Und jetzt?/Schau genau hin. Das hast du auch./Spiegelhand. Wer zuerst blinzelt.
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
  X.PAIRS.push(
    [
      'caesar',
      'sophia',
      ['0:{b}! Du bist wieder aus dem Teppich!', '1:Und du bist wieder aus dem Senat, {a}.', '0:Zu früh.'],
      ['1:{a}, dein Lorbeer sitzt schief.', '0:Das ist Mode in Rom!', '1:Seit wann?', '0:Seit jetzt.']
    ],
    ['caesar', 'ines', ['0:{b}, bei uns heißt du Jupiter.', '1:WAS?! Ihr habt mich UMBENANNT?!', '0:Es klang italienischer.']],
    ['caesar', 'bruno', ['1:{a}! Der Salat! War der von dir?!', '0:Zum letzten Mal: NEIN!', '1:Zu viel Knoblauch! ICH LIEBE IHN!']],
    ['caesar', 'magnus', ['0:{b}, ein König? Ich bin Imperator.', '1:Ich habe einen geheizten Stuhl.', '0:… Erzähl mir mehr.']],
    [
      'capot',
      'kalle',
      ['0:{b}, schöner Tresen. Wäre doch schade drum.', '1:Hier sind die Erdnüsse, {a}! Wie jeden Freitag!', '0:Die gesalzenen?', '1:Die gesalzenen!']
    ],
    ['capot', 'sina', ['1:{a}, dein Koffer hat gerade geklickt.', '0:Welcher Koffer?', '1:Der, der jetzt offen ist.']],
    ['capot', 'gerda', ['1:Junger Mann, der Hut kommt am Tisch ab!', '0:Jawohl, Madame.', '1:Na also. Kuchen?', '0:… Zwei Stück.']],
    [
      'capot',
      'viktor',
      ['1:{a}, Sie haben Erde an den Schuhen.', '0:Ich bin Blumenhändler, {b}.', '1:Um drei Uhr nachts?', '0:Nachtschattengewächse.']
    ],
    [
      'baba',
      'gerda',
      ['0:{b}, was tust du in deinen Kuchen?', '1:Pflaumen, {a}. Und du in deine Suppe?', '0:Fragen, die mir keiner stellen sollte.']
    ],
    [
      'baba',
      'bruno',
      ['1:{a}! In die Suppe gehört BASILIKUM!', '0:Da ist schon einer drin, der Basil hieß.', '1:… Ich geh mal eine rauchen. Ich rauche nicht.']
    ],
    [
      'baba',
      'heidi',
      ['1:{a}, ich bin auf Kanonenkugeln geritten!', '0:Ich reite auf einem Mörser, {b}. Mit Rückwärtsgang.', '1:Das glaube ich nicht!']
    ],
    ['baba', 'ben', ['0:{b}, du Blechtopf! Hast du einen Deckel?', '1:Ich bin kein Kochgeschirr. Ich wiederhole: kein Kochgeschirr.']],
    ['raisputin', 'igor', ['0:Schau mir in die Augen, {b}.', '1:Ich schaue in mich.', '0:Und? Bin ich da auch?', '1:Leider, {a}.']],
    [
      'raisputin',
      'max',
      [
        '1:{a}, wie oft bist du gestorben?',
        '0:Viermal.',
        '1:Anfänger.',
        '0:Und wie oft bist du aufgestanden, {b}?',
        '1:Jeden Abend. Es ist ermüdend.'
      ]
    ],
    ['raisputin', 'aylin', ['0:Schau mich an!', '1:Schau DU mich an, {a}!', '0:…', '1:…', '0:Unentschieden?', '1:Unentschieden.']],
    [
      'raisputin',
      'otto',
      ['1:{a}, sind Sie eigentlich versichert?', '0:Wogegen?', '1:Gegen … alles, was Ihnen passiert ist!', '0:Die Akte ist Ihnen zu dick, {b}.']
    ],
    [
      'casanova',
      'sophia',
      ['0:{b}, ich habe dir ein Gedicht geschrieben.', '1:Drei Kaiser haben mir Länder geschrieben, {a}.', '0:Es reimt sich aber.']
    ],
    ['casanova', 'vera', ['0:{b}, wohin gehst du, wenn der Abend endet?', '1:Durch dein Fenster.', '0:Das ist mein Satz!']],
    ['casanova', 'blanche', ['0:Madame, dieser Handschuh!', '1:Es ist nur einer.', '0:Den anderen habe ich seit Paris!', '1:… DU warst das.']],
    ['casanova', 'susi', ['0:{b}, du bist die Schönste hier!', '1:Kannst du das noch mal sagen, {a}? Ich hatte die Kamera falsch rum.']],
    ['schatten', 'paul', ['0:{b}, ihr seid zu zweit. Das kenne ich.', '1:Es ist entsetzlich! ES IST HERRLICH!', '0:Ja. So ungefähr.']],
    ['schatten', 'vera', ['0:…', '1:…', '0:Gut, dass wir geredet haben, {b}.']],
    [
      'schatten',
      'lisa',
      ['1:{a}, willst du einen Keks?', '0:Ich kann nur den Schatten vom Keks essen.', '1:Und wie schmeckt der?', '0:Nach Zimt. Leise.']
    ],
    ['schatten', 'yuki', ['1:Du bist eine Kopie ohne Quelle.', '0:Und du ein Fehler mit Haarfarbe.', '1:Hey! Der war gut.']],
    ['capot', 'casanova', ['0:{b}, meine Schwester fragt nach dir.', '1:Wie reizend! Was sagt sie?', '0:Nichts. Mein Fahrer fragt.']],
    ['baba', 'raisputin', ['0:{b}, du siehst blass aus. Suppe?', '1:Ist sie vergiftet?', '0:Natürlich.', '1:Dann zwei Teller.']],
    ['caesar', 'schatten', ['0:Wer steht da hinter mir?!', '1:Ich, {a}. Nur ich.', '0:Das sagen sie alle!']]
  );
  if (typeof module !== 'undefined' && module.exports) module.exports = X;
})(typeof window === 'undefined' ? globalThis : window);
