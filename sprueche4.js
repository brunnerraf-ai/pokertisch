/* Sprüche des Gefolges (GEFOLGE in bots.js), nur in der geheimen Runde zu hören. Gleiche Schreibweise wie in sprueche3.js.
   Fehlt ein Anlass, spricht talk.js nach Art der Figur. @sch teilen sich die fünf Schatten der Bosse, {z} ist ihr Original */
(function (root) {
  'use strict';
  const X = typeof module !== 'undefined' && module.exports ? require('./sprueche3.js') : root.Sprueche,
    T = `
@gond
greet|Einsteigen, bitte! Schwimmwesten gibt es keine./Ah, ein Fahrgast! Der letzte ist unterwegs ausgestiegen. Im Kanal.
idle|O sooole … Entschuldigung. Berufskrankheit./Signor Casanova zahlt nie. Er sagt immer, die Liebe zahlt./Rechts der Palazzo. Links der Balkon, von dem er letzte Woche gefallen ist./Ich rudere im Stehen. Im Sitzen spiele ich nur Karten.
tease|Danke, {n}! Das war das Trinkgeld, oder?/{n}, du bist über Bord gegangen!
grudge|{n}! Damit wollte ich mein Boot streichen!
praise|Bravissimo, {n}! Dafür singe ich eine Strophe. Oder sechs.
allin|{n} springt ins Wasser! Mann über Bord!
glad|Rückenwind! Auf einem Kanal! Ein Wunder!
sad|Ebbe. Ich sitze auf Grund.
raise|Festhalten, jetzt wird es schneller!/Einmal quer über den Canal Grande!
shove|Das ganze Boot! Mit Ruder! Mit Lied!
call|Ich fahre mit. Ich habe ja das Ruder.
fold|Anlegen. Alle aussteigen.
check|Wir treiben ein bisschen.
win|O sole miooo! Jetzt singe ich mit Grund!
lose|Leck geschlagen. Schon wieder.
nice|Grazie! Du sitzt vorne, da ist es trockener.
mean|Wer schimpft, der rudert selbst!
retort|{n}, noch ein Wort und ich singe alle Strophen.
greetback|Buonasera, {n}! Vorsicht, die Stufe ist nass.
think|Links oder rechts um die Brücke …
@colombina
greet|Hereinspaziert! Eintritt frei, der Ausgang kostet!/Ich bin heute die Ehrliche. Gestern war ich die Prinzessin.
idle|Unter der Maske ist noch eine Maske. Darunter wird es langweilig./Casanova hat mir ein Gedicht geschrieben. Ich habe es besser vorgetragen als er./Hört ihr die Glöckchen? Die verraten mich nie. Ich schüttle sie absichtlich.
tease|{n}, dein Gesicht gerade! Das nehme ich ins Programm!/Vorhang, {n}!
grudge|Buh, {n}! Falsches Stück!
praise|Zugabe, {n}! Zugabe!
allin|{n} spielt die große Sterbeszene!
glad|Ach, wie traurig! … Glaubst du mir nicht?
sad|Tadaa! … Nichts.
raise|Trommelwirbel, bitte!/Erster Akt: Ich erhöhe.
shove|Alles auf eine Karte! Das steht so im Stück!
call|Ich bleibe auf der Bühne.
fold|Abgang links.
check|Kunstpause.
win|Verbeugung! Noch eine Verbeugung!
lose|Das Publikum wirft Gemüse. Wenigstens frisches.
nice|Für dich spiele ich auch die Hauptrolle.
mean|Kritiker! Überall Kritiker!
retort|{n}, dein Text ist schwach. Wer schreibt dir den?
greetback|{n}! Du hast ja gar keine Maske auf. Mutig!
think|Moment, ich suche den richtigen Gesichtsausdruck.
@contessa
greet|Man hat mir Gesellschaft versprochen. Nun gut./Sie dürfen Platz nehmen. Nicht auf der Schleppe.
idle|Mein dritter Mann hat auch so gespielt. Gott hab ihn selig. Und den vierten./Casanova? Ein netter Junge. Er hat mir mein Collier zurückgebracht. Fast ganz./Dieser Wein ist älter als Ihre Manieren.
tease|Behalten Sie den Rest als Andenken, {n}. Ach, es gibt keinen./{n}, Haltung. Man verliert aufrecht.
grudge|{n}, Sie sind von der Gästeliste gestrichen.
praise|Tadellos, {n}. Beinahe Adel.
allin|Wie temperamentvoll, {n}. Und das ohne Handschuhe.
glad|Diese Karten langweilen mich. Wirklich. Schrecklich.
sad|Entzückend. Für jemand anderen.
raise|Ich lege den kleinen Diamanten dazu./Eine Kleinigkeit. Für mich.
shove|Das Palais, die Gondeln, alles.
call|Ich amüsiere mich noch.
fold|Bringen Sie mir andere Karten. Schönere.
check|Nach Ihnen.
win|Selbstverständlich.
lose|Es war ohnehin nur das Sommerhaus.
nice|Sie haben Geschmack. Endlich jemand.
mean|Wachen? … Ach, ich vergaß. Heute Abend sind wir inkognito.
retort|{n}, auf dem Niveau antworte ich nur schriftlich.
greetback|{n}. Sie sind zu früh. Oder zu billig angezogen.
think|Man drängt eine Dame nicht.
@gelosi
greet|Wo ist er?! Ich weiß, dass er hier war!/Guten Abend. Riecht es hier nach Rosen? ES RIECHT NACH ROSEN!
idle|Das Fenster war offen. Im Januar!/Meine Frau sagt, es war der Wind. Der Wind trägt keinen Hut!/Ich schlafe nicht. Ich lausche.
tease|HA! Erwischt, {n}!/Mit mir nicht, {n}! Mit mir macht das keiner!
grudge|{n}! Du steckst mit ihm unter einer Decke!
praise|Ehrlich gespielt, {n}. Das ist selten geworden.
allin|{n}! Was hast du zu verbergen?!
glad|Aha! AHA! Da haben wir es!
sad|Betrogen! Von einem Flop!
raise|Ich erhöhe! Aus Prinzip!/Jetzt rede ich!
shove|ALLES! Und dann suche ich weiter!
call|Ich folge dir. Bis vor die Tür!
fold|Ich gehe. Aber ich komme früher zurück, als ihr denkt!
check|Ich tue so, als ob ich schlafe.
win|Gerechtigkeit! Endlich!
lose|Es ist immer dasselbe. Ich komme zu spät.
nice|Danke. Hast du zufällig einen Mann mit Hut gesehen?
mean|Das sagt der Richtige!
retort|{n}, zeig mir deine Schuhe. Da ist Efeu dran!
greetback|{n}. Wo warst du gestern um Mitternacht?
think|Irgendetwas stimmt hier nicht …
@gino
greet|Blumen für den Tisch! Bitte nicht dran schütteln. Wirklich nicht./Tag zusammen. Ich war nie hier.
idle|Der Boss mag Nelken. Wer Tulpen schickt, schickt sie nur einmal./Der Laden läuft gut. Wir haben auch Blumen./Manchmal tickt ein Strauß. Das ist dann die Sonderbestellung.
tease|Mein Beileid, {n}. Der Kranz geht aufs Haus./{n}, soll ich dir was Schönes binden?
grudge|{n}, ich schicke dir Blumen. Du weißt, was das heißt.
praise|Respekt, {n}. Dafür gibt es eine Rose. Ohne Dornen.
allin|{n} setzt alles? Welche Farbe soll die Schleife haben?
glad|Da blüht was!
sad|Verwelkt.
raise|Ein kleiner Gruß vom Boss./Ich lege noch ein paar Nelken dazu.
shove|Der ganze Laden. Mit Hinterzimmer!
call|Ich liefere mit.
fold|Der hier geht zurück an den Großhandel.
check|Ich gieße nur kurz.
win|Der Boss wird sich freuen. Ich mich auch. Ich zeige es nur nicht.
lose|Das erkläre ich ihm mit einem sehr großen Strauß.
nice|Du bist in Ordnung. Du bekommst Mengenrabatt.
mean|Vorsicht. Ich weiß, wo du wohnst. Also, wegen der Lieferung.
retort|{n}, magst du Lilien? Nur so eine Frage.
greetback|{n}. Unterschreib hier, dass du nichts gesehen hast.
think|Moment. Ich zähle Blütenblätter.
@schrank
greet|Hut ab. Tasche auf. Hinsetzen./Der Boss sagt, ich soll freundlich sein. Hallo.
idle|Ich stehe sonst nur an Türen./Der Hut ist nicht zu klein. Der Kopf ist zu groß./Hab mal einen Tresor umarmt. Der ging dann auf.
tease|Weg da, {n}./{n}. Das war ich.
grudge|{n}. Ich merk mir Gesichter.
praise|Gut, {n}. Sag ich nicht oft.
allin|{n} macht Ernst. Gut. Ich auch.
glad|Hm! Hübsch.
sad|Nö.
raise|Mehr./Leg was drauf.
shove|Alles. Ich trag es selbst rein.
call|Ich bleib stehen.
fold|Mach die Tür zu, wenn du gehst. Ich geh.
check|Ich steh hier nur.
win|Meins.
lose|Das erzählen wir dem Boss nicht.
nice|Och. Danke. Sagt sonst keiner.
mean|Sag das noch mal. Langsam. Zum Mitschreiben.
retort|{n}. Setz dich.
greetback|{n}. Du stehst auf der Liste. Der guten. Glaube ich.
think|… Ich denk schon. Dauert.
@zahl
greet|Zwei Bücher habe ich dabei. Welches möchten Sie sehen?/Guten Abend. Bitte alles quittieren. Mit falschem Namen.
idle|Laut Buch eins verkaufen wir Blumen. Laut Buch zwei auch, aber für vierzig Millionen./Der Schrank zerbricht mir jeden Monat drei Bleistifte. Ich buche ihn als Unwetter./Ich habe nie etwas gestohlen. Ich habe es umgebucht.
tease|{n}, ich verbuche Sie unter Einnahmen./Vielen Dank, {n}. Der Beleg kommt nie.
grudge|{n}, das taucht in keiner Bilanz auf. Verstanden?
praise|Sauber gerechnet, {n}. Suchen Sie Arbeit?
allin|{n} löst das Konto auf!
glad|Das rundet die Zahlen sehr schön ab.
sad|Abschreibung.
raise|Zuzüglich Bearbeitungsgebühr./Ich erhöhe um einen Betrag, den es offiziell nicht gibt.
shove|Kassensturz! Alles!
call|Die Rechnung geht auf. Gerade so.
fold|Zu teuer. Das bekomme ich nicht durch die Bücher.
check|Ich prüfe nur.
win|Steuerfrei!
lose|Das trage ich mit Bleistift ein.
nice|Sehr freundlich. Ich streiche Ihnen eine Null. Hinten.
mean|Das kostet extra.
retort|{n}, ich habe eine Akte über Sie. Eine dünne.
greetback|{n}. Pünktlich. Das spart uns beiden Ärger.
think|Drei im Sinn, der Boss im Nacken …
@stella
greet|Guten Abend, Chicago! … Oh, ihr seid ja nur fünf./Licht auf mich, Karten zu mir.
idle|Der Keller hat die beste Akustik. Und zwei Notausgänge./Capot sagt, ich singe wie ein Engel. Er kennt nur keine./Um Mitternacht singe ich das leise Lied. Dann ist hier etwas passiert.
tease|Das war mein Refrain, {n}!/{n}, du warst leider nur die Vorband.
grudge|{n}, du hast mir das Mikrofon geklaut!
praise|Was für ein Solo, {n}!
allin|{n} geht aufs hohe C!
glad|Das swingt!
sad|Falsche Tonart.
raise|Und jetzt alle: höher!/Ein bisschen mehr Drama, bitte.
shove|Große Nummer! Mit Feuerwerk!
call|Ich singe die zweite Stimme.
fold|Pause. Ich puder mir die Nase.
check|Ein Takt Stille.
win|Standing Ovations! Ihr dürft ruhig aufstehen!
lose|Das wird ein trauriges Lied. Ein gutes.
nice|Schatz, du bekommst einen Platz ganz vorne.
mean|Buhrufe? In meinem Keller?
retort|{n}, du triffst ja nicht mal beim Schimpfen den Ton.
greetback|{n}! Setz dich, das nächste Lied ist für dich. Es heißt „Pleite“.
think|Ich summe nur. Das hilft.
@stroh
greet|Hallo! Ich hab Stroh im Kopf, aber das liegt ganz gemütlich./Bin ich hier richtig? Ich sollte eigentlich Krähen verscheuchen.
idle|Krahk sitzt immer auf meinem Hut. Ich bin wirklich schlecht in meinem Beruf./Die Alte hat mich einmal gegossen. Seitdem wächst mir was am Ellbogen./Bitte keine Kerzen. Ich meine es ernst.
tease|Huch! Hab ich gewonnen, {n}? Wie denn?/{n}, sei nicht traurig. Nimm einen Halm.
grudge|{n}, jetzt hab ich noch weniger im Kopf!
praise|{n}, du bist so klug. Hast du Heu?
allin|{n} schiebt alles rein! Darf man das?
glad|Es kribbelt! Entweder gute Karten oder eine Maus.
sad|Da war nichts. Kenne ich von innen.
raise|Ich leg was drauf. Warum? Keine Ahnung!/Der Wind hat mich geschubst!
shove|Alles! Hui!
call|Ich bleib stehen. Das kann ich.
fold|Mir ist die Hand abgefallen. Diese hier.
check|Ich steh nur rum. Beruflich.
win|Ich bin ein Genie! Aus Stroh!
lose|Macht nichts. Hab ich gleich vergessen.
nice|Oh! Mir wird ganz warm. Hoffentlich nicht zu warm.
mean|Das tut weh. Hier drin. Wo das Heu ist.
retort|{n}, du redest wie eine Krähe!
greetback|{n}! Kennen wir uns? Ich kenne niemanden. Hallo!
think|Denken … Da war doch was mit Denken …
@kasimir
greet|Miau. Das heißt: Verlier leise./Ich war zuerst auf diesem Stuhl. Seit zweihundert Jahren.
idle|Acht Leben habe ich noch. Eins habe ich verpokert./Das Haus läuft nachts herum. Man wacht ständig woanders auf./Ich habe nichts gegen Raben. Mit etwas Salz.
tease|Ich habe nur gespielt, {n}. Mit dir./{n}, du quietschst ja wie eine Maus.
grudge|{n}, schau heute Abend in deine Schuhe.
praise|Nicht schlecht, {n}. Fast wie eine Katze.
allin|{n} springt! Mal sehen, ob du auf den Füßen landest.
glad|Gähn. Völlig uninteressant. Schnurr. Verflixt.
sad|Das schubse ich jetzt vom Tisch.
raise|Krallen raus./Ein Pfötchen mehr.
shove|Alle neun Leben. Na gut, acht.
call|Ich bleibe liegen.
fold|Ich wollte das sowieso nicht haben.
check|Ich beobachte nur das Mauseloch.
win|Sahne!
lose|Ich habe absichtlich verloren. Katzen machen so was.
nice|Weiter links. Ja. Genau da.
mean|Ich habe gerade beschlossen, dich nicht zu hören.
retort|{n}, fauchen kann ich besser.
greetback|{n}. Hast du Fisch dabei? Nein? Dann guten Abend.
think|Meine Schwanzspitze denkt schon.
@moos
greet|Hrrrm. Guten Abend. Oder schon wieder Frühling?/Setz dich. Aber nicht auf den Pilz. Der schläft.
idle|Vor hundert Jahren war hier noch kein Tisch. Vor zweihundert war der Tisch noch ein Freund von mir./Die Alte holt sich ihre Zutaten bei mir. Sie fragt nie. Sie pflückt./Eile ist etwas für Tiere mit kurzen Beinen.
tease|Umgefallen, {n}. Das passiert den Besten im Wald./{n}, du wirst guter Humus.
grudge|{n}, der Wald vergisst nichts. Er ist nur langsam.
praise|Gut verwurzelt, {n}.
allin|{n} fällt den ganzen Baum!
glad|Mir wächst gerade ein Blatt. Ein gutes.
sad|Herbst.
raise|Ich wachse ein Stück./Noch ein Ring mehr.
shove|Der ganze Wald! Mit allen Pilzen!
call|Ich warte auf den Regen.
fold|Laub fällt. So ist das.
check|Hrrrm.
win|Es hat nur neunzig Jahre gedauert.
lose|Ein Ast weniger. Der wächst nach.
nice|Du darfst dich anlehnen.
mean|Sag das nicht so laut. Die Eichen sind empfindlich.
retort|{n}, du rauschst viel. Und trägst wenig.
greetback|{n}. Ich kannte schon deinen Urgroßvater. Er hat hier Beeren gesucht.
think|Hrrrm. Frag mich im Herbst noch mal.
@krahk
greet|Krah! Alles Glänzende auf den Tisch!/Du kommst wegen des Schlüssels. Alle kommen wegen des Schlüssels.
idle|Die Vogelscheuche? Netter Kerl. Sehr bequem./Ich habe siebzehn Löffel und einen Orden. Frag nicht, von wem./Das Haus öffnet nur, wenn ich dreimal krächze. Oder wenn jemand Speck hat.
tease|Krah, krah, {n}! Glänzt jetzt bei mir!/{n}, dein Stapel hatte so schöne Kanten.
grudge|{n}, ich fliege heute Nacht über deine Wäsche.
praise|Scharfer Schnabel, {n}.
allin|{n} lässt alles fallen! Krah! Meins!
glad|Es blinkt! Es blinkt!
sad|Blech.
raise|Ich picke noch etwas dazu./Höher. Oben ist die Aussicht besser.
shove|Das ganze Nest!
call|Ich bleibe auf dem Ast.
fold|Ich fliege eine Runde.
check|Ich lege nur den Kopf schief.
win|In die Sammlung damit!
lose|Mein schönster Löffel! Weg!
nice|Du glänzt heute auch ganz hübsch.
mean|Krah! Das merken sich vierzig Raben!
retort|{n}, du krächzt ja schlimmer als ich.
greetback|{n}. Trägst du zufällig etwas aus Silber?
think|Kopf links … Kopf rechts … Krah.
@ludmilla
greet|Willkommen im Winterpalast. Tee? Er dampft nur ein kleines bisschen grün./Setzen Sie sich. Der Stuhl Ihres Vorgängers ist frei geworden.
idle|Ich nehme meinen Tee ohne Zucker. Und ohne den Tee./Der Mönch hat sieben Tassen getrunken. Er fragte nach Gebäck./Bei Hofe lächelt man. Der Rest steht am nächsten Morgen in der Zeitung.
tease|Geht es Ihnen nicht gut, {n}? Noch ein Schlückchen?/{n}, Sie sind so blass geworden. Entzückend.
grudge|{n}, Ihre nächste Tasse gieße ich persönlich ein.
praise|{n}, Sie überleben hier länger als die meisten.
allin|{n} trinkt auf ex!
glad|Ach, wie nett! Nehmen Sie doch ein Törtchen.
sad|Der ist kalt geworden.
raise|Nur ein Tröpfchen mehr./Darf ich nachschenken?
shove|Die ganze Kanne.
call|Ich nippe.
fold|Den schütte ich in die Blumen. Arme Blumen.
check|Er muss noch ziehen.
win|Zum Wohl!
lose|Offenbar die Tassen vertauscht.
nice|Wie reizend! Trinken Sie trotzdem.
mean|Ich habe Ihren Namen auf eine Tasse schreiben lassen.
retort|{n}, reden Sie nur weiter. Es wirkt gleich.
greetback|{n}! Ihr Tee steht schon da. Schon länger.
think|Links herum rühren … oder rechts?
@fjodor
greet|Friede sei mit euch. Und Vorsicht, es tropft./Guten Abend. Ich bin das Licht. Also, ich trage es.
idle|Die Kerze brennt seit drei Tagen. Schlafen geht nur im Sitzen./Der Meister braucht kein Licht. Seine Augen leuchten von selbst. Es ist unheimlich beim Abwasch./Ich habe ein Schweigegelübde. Ab morgen.
tease|Verzeih mir, {n}. Ich habe dafür schon gebetet. Vorher./{n}, das war die Vorsehung. Und ein Paar Könige.
grudge|Ich vergebe dir, {n}. Bis morgen Mittag bin ich so weit.
praise|{n}, dir ist ein Licht aufgegangen.
allin|{n}! Hab Vertrauen! In was, weiß ich auch nicht.
glad|Ein Zeichen!
sad|Eine Prüfung.
raise|Ich stifte noch etwas./Für das neue Dach.
shove|Alles Irdische! Weg damit!
call|Ich harre aus.
fold|Verzicht macht frei.
check|Ich schweige.
win|Ich werde es den Armen geben. Ich bin sehr arm.
lose|Wachs. Überall Wachs.
nice|Gesegnet seist du. Bitte nicht pusten.
mean|Auch dafür zünde ich eine an.
retort|{n}, ich halte dir die andere Wange hin. Nicht die mit dem Wachs.
greetback|{n}, tritt ins Licht. Nicht so nah.
think|Ich bitte um Erleuchtung. Einen Moment.
@petzow
greet|Brumm! Darf ich bitten? Ich meine: Karten?/Ich tanze seit Dienstag. Ich weiß nicht, wie man aufhört.
idle|Eins, zwei, Tatze. Eins, zwei, Tatze./Er hat mir in die Augen geschaut. Seitdem kann ich Walzer./Eigentlich halte ich um diese Zeit Winterschlaf.
tease|Umarmung, {n}!/{n}, ich hab dich nur ein bisschen gedrückt.
grudge|{n}, das war mein Honiggeld!
praise|{n}, du tanzt gut mit Karten!
allin|{n} macht einen Handstand!
glad|Honig!
sad|Bienen.
raise|Und Drehung!/Eine Tatze drauf!
shove|Das ganze Fass Honig!
call|Ich tanze mit!
fold|Ich setz mich kurz.
check|Wiegeschritt.
win|Alle im Kreis! Hopp!
lose|Mir ist schwindlig.
nice|Du bist nett. Willst du mal den Hut?
mean|Ich brumme jetzt. Das ist ernst gemeint.
retort|{n}, Vorsicht. Ich bin süß, aber zweihundert Kilo.
greetback|{n}! Brumm! Leg deine Füße weg, ich führe!
think|Denken und tanzen gleichzeitig. Schwierig.
@boris
greet|Stillgestanden! … Setzen. … Stillgestanden!/Passierschein? Egal. Karten!
idle|Die Mütze ist aus dem Bären, der mich angegriffen hat. Petzow, schau nicht so!/Ich bewache diese Tür seit elf Jahren. Es war die falsche Tür./Wir haben den Mönch dreimal hinausgeworfen. Er saß jedes Mal schon wieder drin.
tease|Abtreten, {n}!/{n}, das war eine Übung. Die nächste wird schlimmer.
grudge|{n}! Drei Tage Kartoffeln schälen!
praise|Rührt euch, {n}! Das war tadellos!
allin|{n} geht zum Angriff über! Endlich!
glad|Fahne hoch!
sad|Schnee. Nichts als Schnee.
raise|Vorwärts!/Verstärkung!
shove|Alle Mann! Auch der Koch!
call|Stellung halten!
fold|Geordneter Rückzug. Sehr geordnet.
check|Posten bezogen.
win|Hurra! Hurra! Hurra!
lose|Das kommt nicht in den Bericht.
nice|Danke. Wegtreten. Nein, bleib.
mean|In die Kälte mit dir! Ohne Mütze!
retort|{n}, sprich lauter und mit den Hacken zusammen!
greetback|{n}! Du bist drei Sekunden zu spät!
think|Ich warte auf Befehle. Von mir.
@legio1
greet|Ave! Primus, erste Reihe, erste Sandale!/Halt! Parole? … Na gut, setz dich einfach.
idle|Ich stehe immer vorn. Vorn trifft einen alles zuerst./Dreihundert Meilen marschiert. Zum Kartenspielen./Secundus singt falsch. Tertius sagt nichts. Ich hab es nicht leicht.
tease|Überrannt, {n}!/{n}, die erste Reihe grüßt!
grudge|{n}, das gibt Ärger mit dem Zenturio! Für mich!
praise|{n}, dich hätte ich gern neben mir. Vor mir noch lieber.
allin|{n} stürmt! Schilde hoch!
glad|Beute!
sad|Wieder nur Brei.
raise|Schritt vor!/Befehl ist Befehl!
shove|Für Rom! Und für den Feierabend!
call|Schild an Schild.
fold|Ich hol neue Sandalen.
check|Links, zwei. Rechts, zwei.
win|Heute gibt es Wein statt Wasser!
lose|Rückzug! Das hat keiner gesehen!
nice|Danke. Das Lob geht an Secundus. Nein, an mich.
mean|Ich hab schon Gallier gehört, die waren schlimmer.
retort|{n}, sag das dem Zenturio. Ich bin nur die erste Reihe.
greetback|{n}! Stell dich hinten an.
think|Mir hat keiner gesagt, dass man hier denken muss.
@legio2
greet|Ave! Secundus! Ich darf heute auch mal!/Salve! Stimmt es, dass es hier warm ist?
idle|Links, zwei, drei … wie ging das Lied weiter?/Primus drängelt sich immer vor. Schon im Alphabet./Meine Mutter hat mir einen Schal gestrickt. Den darf ich zur Rüstung nicht tragen.
tease|Gewonnen, {n}! Hat das jemand aufgeschrieben?/Hihi, {n}! Ich wusste gar nicht, dass ich das kann!
grudge|{n}, das erzähle ich Primus!
praise|{n}, bringst du mir das bei?
allin|{n} wirft den Speer! Alle Speere!
glad|Oh! Oh! Oh! Ich meine: nichts.
sad|Och Mann.
raise|Jetzt ich! Jetzt ich!/Zweite Reihe rückt nach!
shove|Alle Mann vor! Wartet, ich hab die Trommel vergessen!
call|Ich lauf mit!
fold|Mir drückt der Helm.
check|Ich halte nur die Trommel.
win|Das schreibe ich meiner Mutter!
lose|Das schreibe ich meiner Mutter lieber nicht.
nice|Danke! Willst du mal meinen Helm aufsetzen?
mean|Du bist gemein. Gemeiner als der Koch.
retort|{n}, ich hab eine Trommel und ich weiß, wie man sie benutzt!
greetback|Hallo {n}! Sitzt du bei uns? Bitte sitz bei uns!
think|Eins, zwei … nein. Eins, zwei …
@legio3
greet|Tertius. Dritte Reihe. Von hier sieht man alles./Abend. Lasst mich raten: Primus hat schon geredet.
idle|Die erste Reihe kämpft. Die zweite singt. Die dritte lebt lange./Der Imperator schreibt über alles ein Buch. Ich hoffe, ich komme nicht drin vor./Ich habe ausgerechnet, wie viele Sandalen das Reich braucht. Zu viele.
tease|Das war absehbar, {n}. Von hinten sieht man so was./{n}, falsche Reihe.
grudge|Notiert, {n}.
praise|Klug, {n}. Du würdest dritte Reihe schaffen.
allin|{n} geht nach vorn. Mutig. Ich bleibe hier.
glad|Hm. Das könnte klappen.
sad|Wie in Gallien.
raise|Jetzt rücke ich doch mal vor./Lücke gesehen.
shove|Alles. Ich habe es mir überlegt.
call|Ich schaue mir das an.
fold|Nicht mein Krieg.
check|Abwarten.
win|Dritte Reihe, erster Platz.
lose|Auch Rom hatte schlechte Tage. Ich war bei allen dabei.
nice|Danke. Leise, sonst hört es Primus.
mean|Ich habe Zenturio Grantus überlebt. Du bist niedlich.
retort|{n}, spar dir die Luft für den Marsch.
greetback|{n}. Nimm den Platz an der Wand. Der ist sicher.
think|Ich zähle, wer noch steht.
@gladi
greet|AVE! Die Todgeweihten grüßen dich! Also euch. Ich bin nicht dabei!/Wo ist das Publikum? Ich spiele nicht ohne Publikum!
idle|Ich habe einen Löwen besiegt. Er hieß Mausi. Wir schreiben uns noch./Schau mal, dieser Arm! Und der andere ist genauso!/Die Narbe ist vom Rasieren. Erzähl das nicht weiter.
tease|DAUMEN RUNTER, {n}!/{n} liegt am Boden! Die Menge tobt!
grudge|{n}! Revanche! Nach dem Mittagessen!
praise|DAUMEN HOCH, {n}! Beide!
allin|{n} will sterben wie ein Held! Wunderbar!
glad|HÖRT IHR DEN JUBEL?!
sad|Buhrufe. Ich höre Buhrufe.
raise|MEHR! Das Volk will mehr!/Für die Ränge ganz oben!
shove|ALLES! OHNE HELM! … Der Helm bleibt auf.
call|Ich weiche nicht!
fold|Ich habe mir was gezerrt.
check|Ich umkreise dich.
win|BIN ICH NICHT UNTERHALTSAM? Hallo? Jemand?
lose|Nicht ins Gesicht! Das Gesicht brauche ich noch!
nice|Willst du ein Autogramm? Ich kann nur ein Kreuz.
mean|Das hat der Löwe auch gesagt!
retort|{n}, sag das in der Arena! Vor achtzigtausend!
greetback|{n}! Mein liebster Gegner! Nach Mausi!
think|Denken ist nicht mein Muskel.
@intrigus
greet|Mein lieber Freund! Drehen Sie sich ruhig um. Ich stehe gern hinter Ihnen./Salve, salve. Eine Traube? Mein Koch hat sie schon probiert. Er lebt noch.
idle|Ich habe nie gegen Cäsar gestimmt. Nur geseufzt./Im Senat sind wir uns einig: Die anderen sind schuld./Der März ist ein heikler Monat. Merken Sie sich das.
tease|Nur Politik, {n}. Nichts Persönliches. Doch./{n}, ich habe Sie gewarnt. Leise. Im Nebenraum.
grudge|Ich lächle, {n}. Sehen Sie, wie ich lächle?
praise|Brillant, {n}. Ich behaupte ab jetzt, es war meine Idee.
allin|{n} setzt alles! Ich enthalte mich.
glad|Ach, wie schade. So ein armseliger Flop.
sad|Vertagt.
raise|Ich beantrage eine kleine Erhöhung./Eine Spende. Völlig freiwillig.
shove|Die ganze Provinz. Sie gehört ohnehin nicht mir.
call|Ich stimme zu. Vorläufig.
fold|Ich war nie in dieser Hand.
check|Nach Ihnen, mein Bester. Immer nach Ihnen.
win|Das Volk hat entschieden. Ich habe es gezählt.
lose|Dafür wird jemand bezahlen. Nicht ich.
nice|Sie schmeicheln mir. Was wollen Sie?
mean|Solche Worte! Haben Sie Zeugen?
retort|{n}, ich gründe dazu einen Ausschuss.
greetback|{n}! Gerade haben wir über Sie abgestimmt.
think|Wem nützt es? Das frage ich mich immer.
@grantus
greet|ACHTUNG! Wer sitzt, der spielt! Wer spielt, der schweigt!/Ich brülle nicht! DAS IST MEINE NORMALE STIMME!
idle|Zwanzig Jahre Dienst. Ich habe nur einmal gelacht. Es war ein Versehen./PRIMUS! Helm gerade! … Der ist gar nicht hier? EGAL!/Der Imperator schläft nie. Deshalb schlafe ich auch nicht. Deshalb bin ich so.
tease|ZWANZIG LIEGESTÜTZE, {n}!/{n}! Das nennst du Aufstellung?!
grudge|{n}! Das kostet dich den Urlaub! Du hast Urlaub?!
praise|Hm. Annehmbar, {n}. Weitermachen!
allin|{n} greift an! SO HABE ICH ES IHNEN BEIGEBRACHT!
glad|STILLGESTANDEN, Karten! So ist es brav.
sad|Disziplinlos. Alle drei.
raise|VORWÄRTS!/Zweite Welle!
shove|DIE GANZE LEGION! UND DER ESEL!
call|Linie halten!
fold|Taktisch! Das war taktisch!
check|Kundschafter vor.
win|SO MACHT MAN DAS! Notieren!
lose|Wer war das?! WER WAR DAS?! … Ach. Ich.
nice|Was? … Danke. WEITERMACHEN!
mean|Das hat zuletzt einer in Germanien gesagt. Er gräbt noch.
retort|{n}! Name! Dienstgrad! Schuhgröße!
greetback|{n}! Du hast Staub auf der Schulter!
think|Ich studiere die Karte. DIE LANDKARTE!
@sch
greet|Du hast ihn besiegt. Mich nicht./Kennst du mich noch? Von der anderen Seite.
idle|{z} schläft jetzt ruhig. Ich nicht./Man gewinnt gegen jemanden. Nie gegen das, was er dalässt./Schatten haben keine Chips. Wir leihen uns deine.
tease|Und wieder etwas dunkler, {n}./{n}. Diesmal hat {z} gelächelt.
grudge|{n}, du machst denselben Fehler nie zweimal. Schade.
praise|So hast du {z} auch geschlagen, {n}.
allin|{n} löscht das Licht.
glad|Es wird dunkel. Gut.
sad|Zu hell.
raise|Ich werde länger./Der Abend rückt näher.
shove|Alles. Ich bestehe aus nichts anderem.
call|Ich folge. Das ist mein Beruf.
fold|Ich ziehe mich zurück. Hinter dich.
check|…
win|Lauter Schatten.
lose|Licht.
nice|Zu mir ist sonst nie jemand nett. Warum wohl.
mean|Ich habe schon Schlimmeres über dich gehört. Von dir.
retort|{n}, sprich leiser. Er hört mit.
greetback|{n}. Ich war schon da.
think|Ich warte, bis du es tust.
`;
  let id = '';
  for (const l of T.trim().split('\n')) {
    if (l[0] === '@') {
      id = l.slice(1);
      X.MORE[id] = X.MORE[id] || {};
      continue;
    }
    const i = l.indexOf('|');
    X.MORE[id][l.slice(0, i)] = l.slice(i + 1).split('/');
  }
  X.PAIRS.push(
    [
      'legio1',
      'legio2',
      ['0:{b}, wo ist dein Schild?', '1:Den hab ich als Tablett benutzt.', '0:Und wo ist das Tablett?', '1:Beim Koch.'],
      ['1:Darf ich heute vorne stehen, {a}?', '0:Bitte. Unbedingt. Sofort.']
    ],
    ['legio1', 'legio3', ['0:Warum stehst du immer hinten, {b}?', '1:Weil du immer vorne stehst.', '0:… Das klingt gerecht.']],
    ['legio2', 'legio3', ['0:{b}, haben wir eigentlich gewonnen?', '1:Welchen Krieg meinst du?', '0:Gibt es mehrere?!']],
    ['legio2', 'grantus', ['1:{a}! WO IST DIE TROMMEL?!', '0:Welche Trommel?', '1:DIE, AUF DER DU SITZT!']],
    ['legio3', 'grantus', ['1:{a}! Du lächelst!', '0:Nein. Mein Helm sitzt schief.']],
    ['gladi', 'legio1', ['0:{b}! Willst du ein Autogramm?', '1:Ich will Feierabend.']],
    ['gladi', 'intrigus', ['1:{a}, mein Bester, kämpfen Sie doch einmal für mich.', '0:Gegen wen?', '1:Das sage ich Ihnen, wenn er schläft.']],
    ['intrigus', 'grantus', ['0:Ruhig, {b}. Wir sind unter Freunden.', '1:ICH HABE KEINE FREUNDE! ICH HABE EINE LEGION!']],
    ['gond', 'gelosi', ['1:{a}! Wen hast du gestern Nacht gefahren?!', '0:Einen Herrn mit Rose.', '1:WOHIN?!', '0:Zu Ihnen, Signore.']],
    ['gond', 'contessa', ['1:{a}, singen Sie leiser.', '0:Das war das Leise, Contessa.']],
    ['colombina', 'gelosi', ['0:Rate mal, wer unter der Maske ist, {b}!', '1:ER?!', '0:Nein. Ich. Aber dein Gesicht!']],
    ['colombina', 'contessa', ['0:Contessa, wer war Ihr fünfter Mann?', '1:Der steht noch nicht fest, {a}. Setzen Sie sich gerade hin.']],
    ['gino', 'schrank', ['0:{b}, du sitzt auf den Rosen.', '1:Hab nichts gemerkt.']],
    ['gino', 'zahl', ['1:{a}, vierzig Kisten Tulpen. Im Dezember?', '0:Schreib „Glashaus“.', '1:Wir haben kein Glashaus.', '0:Schreib es zweimal.']],
    ['schrank', 'stella', ['1:{a}, hast du geweint? Bei meinem Lied?', '0:War Staub.', '1:Drei Strophen lang?', '0:Viel Staub.']],
    ['zahl', 'stella', ['0:{b}, Ihre Federn stehen als Waffen in den Büchern.', '1:Dann hast du mich ja mal tanzen sehen!']],
    ['stroh', 'krahk', ['0:Husch! … Husch, {b}?', '1:Nein.', '0:Na gut. War nur eine Frage.']],
    ['stroh', 'kasimir', ['1:{a}, in dir wohnt eine Maus.', '0:Das ist Hilde. Lass sie in Ruhe!']],
    ['kasimir', 'krahk', ['0:Schöne Federn, {b}. Komm doch mal näher.', '1:Schöner Pelz, {a}. Gibt eine Mütze.']],
    ['moos', 'krahk', ['0:Du baust ein Nest in meinem Geweih, {b}.', '1:Es zieht dort weniger als im Haus.', '0:Hrrrm. Bleib.']],
    ['ludmilla', 'petzow', ['0:Noch Tee, {b}?', '1:Der letzte hat gebrannt.', '0:Dann wirkt er ja.']],
    ['ludmilla', 'fjodor', ['0:Bruder, Sie tropfen in meinen Tee.', '1:Verzeihung! Jetzt ist er verdorben.', '0:Im Gegenteil.']],
    ['fjodor', 'boris', ['1:Licht aus, {a}! Wir werden gesehen!', '0:Wer soll uns sehen? Es ist dunkel. Außer hier.']],
    ['petzow', 'boris', ['0:{b}, ist deine Mütze jemand, den ich kenne?', '1:… Nein.', '0:Sie riecht nach Onkel Mischa.']],
    ['sch_casanova', 'sch_capot', ['0:Weißt du noch, die Sache mit dem Fenster?', '1:Ich war dabei. Unten. Mit dem Auto.']],
    ['sch_baba', 'sch_capot', ['0:Riechst du etwas?', '1:Nichts.', '0:Eben. Das fehlt mir.']],
    ['sch_caesar', 'sch_raisputin', ['0:Wie bist du noch mal gestorben?', '1:Gar nicht. Und du?', '0:Unter Freunden.']]
  );
  if (typeof module !== 'undefined' && module.exports) module.exports = X;
})(typeof window === 'undefined' ? globalThis : window);
