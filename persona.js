/* Wer die Bots sind: Steckbrief und eigene Sprüche je Figur.
   Steckbrief: Geschichte | Lieblingshand | Woran man ihn erkennt | Lebensmotto | Freund | Rivale
   Eigene Sprüche der 14 besonderen Figuren und viele weitere stehen in sprueche.js. Sprüche: begrüßt | plaudert | stichelt | ärgert sich über {n} | lobt {n} | sieht All-in von {n} | Flop gefällt | Flop gefällt nicht | du überlegst lange | du gehst dauernd mit | du erhöhst dauernd */
(function (root) {
  'use strict';
  const WHO = {
    lisa: [
      'Kellnerin im Café um die Ecke. Hat Poker beim Warten auf den Bus gelernt und kennt nur die Hälfte der Regeln.',
      '7-2, weil keiner sie mag',
      'Sagt ehrlich, was sie denkt',
      'Dabei sein macht am meisten Spaß.',
      'otto',
      'nina',
      'Hallo ihr Süßen! Ich hab Kekse dabei!/Endlich Feierabend, jetzt wird gespielt!|Mein Bus kam heute zwölf Minuten zu spät. Zwölf!/Will jemand einen Keks? Sind mit Zimt./Was war nochmal höher, Flush oder Straße?/Heute hat mir einer 20 Euro Trinkgeld gegeben!|Upsi, {n}! Willst du einen Keks als Trost?/Ich wusste gar nicht, dass ich vorne bin, {n}!|{n}, du kriegst keinen Keks mehr!/Menno, {n}! Ich hatte doch zwei Karten!|{n}, du bist ja ein richtiger Profi!|{n}, das ist doch ganz viel Geld!|Oh, da ist was für mich dabei!|Hä, das passt ja zu gar nichts.|Lass dir Zeit, ich ess solange einen Keks.|Du gehst ja so oft mit wie ich! Freunde?|Du erhöhst ja ständig. Hast du immer so gute Karten?'
    ],
    emma: [
      'Kam für einen Kurzurlaub vom Planeten Blorx und sucht seitdem sein Raumschiff auf dem Parkplatz. Hat drei Augen und versteht die Regeln trotzdem nur halb.',
      'Zwei gleiche Farben, „wie zu Hause“',
      'Die Fühler wackeln bei zwei gleichen Farben',
      'Andere Planeten haben auch schöne Karten.',
      'lisa',
      'kern'
    ],
    otto: [
      'Arbeitet in einer Versicherung und hat selbst elf davon. Trägt auch im Sommer eine Regenjacke.',
      'Zwei Asse, und selbst da ist ihm nicht wohl',
      'Wird still, wenn er etwas Gutes hat',
      'Sicher ist sicher.',
      'lisa',
      'bruno',
      'H-hallo. Ist hier noch ein Platz nah am Ausgang?/Ich bleib nur kurz. Wirklich nur ganz kurz.|Habt ihr die Notausgänge gesehen?/Ich hab gelesen, dass Sitzen ungesund ist./Hoffentlich hab ich den Herd ausgemacht./Meine Chips liegen alphabetisch. Fragt nicht.|Entschuldige, {n}! Das war keine Absicht!/Bitte sei nicht böse, {n}!|Ich hab es geahnt, {n}. Ich ahne immer alles./{n}, dagegen bin ich nicht versichert!|Du bist so mutig, {n}!|{n}, denk doch an deine Rente!|Oh. Oh! Ich sag nichts.|Ich hab gleich gewusst, dass das nichts wird.|Dein Zögern macht mich ganz nervös!|Hast du denn vor gar nichts Angst?|Bitte nicht schon wieder erhöhen. Mein Herz!'
    ],
    toni: [
      'DJ, der nie einen Plan hat und trotzdem immer irgendwo ankommt. Einmal auf der falschen Hochzeit aufgelegt, wurde super.',
      'Was gerade kommt',
      'Ist bei allem gleich begeistert, also verrät er nichts',
      'Plan B? Ich hatte nie Plan A.',
      'chris',
      'nina',
      "Yooo! Wer hat die Musik so leise gemacht?/Leute, ich hab drei Stunden geschlafen. Los geht's!|Ich hab mal auf der falschen Hochzeit aufgelegt. Beste Nacht ever!/Stellt euch vor, Karten hätten einen Bass!/Ist heute Dienstag? Oder schon Freitag?/Ich hab meine Schuhe verloren. Egal!|{n}, das war der Drop!/Bumm! Und weg waren die Chips von {n}!|{n}, du killst die Stimmung!/Skip! Nächster Track, {n}!|{n}, das war ein Banger!|{n} dreht den Regler ganz auf!|Oh, der Flop hat Rhythmus!|Der Flop ist wie Fahrstuhlmusik.|Brauchst du Musik zum Nachdenken?|Du bist ja bei jeder Party dabei!|Alter, du gibst ja mehr Gas als ich!"
    ],
    gerda: [
      'Oma von sieben Enkeln und Siegerin von 23 Kirmes-Kartenturnieren. Backt den besten Pflaumenkuchen der Stadt.',
      'König und Dame, das alte Ehepaar',
      'Schmunzelt, wenn ein Bild auf dem Tisch liegt',
      'Mit Kuchen lässt sich alles regeln.',
      'kalle',
      'ines',
      'Na, habt ihr auch alle was gegessen?/Grüß euch, Kinderchen. Oma ist da.|Mein Enkel wohnt jetzt in Berlin. Er ruft nie an./Früher haben wir um Knöpfe gespielt!/Zieht euch was über, es zieht hier./Der Pflaumenkuchen ist gleich fertig.|Nicht traurig sein, {n}. Es gibt Kuchen./Oma hat das schon gemacht, {n}, da warst du noch nicht geboren.|{n}, für dich gibt es heute das kleine Stück!/So einen Lümmel wie dich, {n}, hatte ich auch zu Hause.|Fein gemacht, {n}! Wie mein Enkel!|{n}, hast du dir das auch gut überlegt, Schätzchen?|Ach, schau an, hoher Besuch!|Lauter kleines Gemüse.|Überleg nur, Kindchen. Oma hat Zeit.|Du sagst ja nie Nein. Ein liebes Kind.|Nicht so wild, sonst gibt es Schluckauf!'
    ],
    ben: [
      'Sollte Schrauben sortieren, hat aber beim Update das Pokern gelernt. Läuft im Sparmodus und setzt deshalb nur Kleinstbeträge.',
      '1 und 0. Zur Not 10-9',
      'Setzt immer gleich wenig, egal was er hat',
      'Haben Sie es schon mit Aus- und Einschalten versucht?',
      'nina',
      'bruno'
    ],
    paul: [
      'Vornehmer Arzt mit einem kleinen Laborunfall. Links sitzt Dr. Jekyll, rechts Mr. Hyde. Sie teilen sich einen Stuhl, einen Hut und jedes Paar.',
      'Jedes Paar. ZWEI SIND BESSER ALS EINER!',
      'Reibt sich die Hände, sobald ein Paar da ist',
      'Ich bin nie allein. LEIDER!',
      'karl',
      'igor'
    ],
    heidi: [
      'Der ehrlichste Mann der Welt, sagt er. Ist auf Kanonenkugeln geritten, hat den Mond bestiegen und kennt jedes Ass persönlich.',
      'Ass und irgendwas, „ich hatte schon zwölf auf einmal“',
      'Setzt sich kerzengerade hin, wenn ein Ass fällt',
      'Die Wahrheit ist nur eine schlecht erzählte Geschichte.',
      'chris',
      'viktor'
    ],
    rolf: [
      'Leuchtturmwärter im Ruhestand. Hat einmal elf Wochen kein Wort gesprochen und es nicht gemerkt.',
      'Asse',
      'Wenn er einsteigt, hat er was',
      'Warten.',
      'yuki',
      'toni',
      'Moin./Da.|Ruhige See./Wind kommt auf./Früher war es stiller./Hm.|Ebbe, {n}./So.|Sturm zieht auf, {n}./Merk ich mir.|Guter Kurs, {n}.|Mann über Bord: {n}.|Land in Sicht.|Nebel.|Ich hab Zeit.|Du treibst nur mit.|Viel Wellen. Wenig Wasser.'
    ],
    bruno: [
      'Koch mit eigener Pizzeria und sehr kurzer Zündschnur. Hat sich schon mit einem Parkautomaten gestritten.',
      'Zwei Könige, „weil ICH hier der Chef bin“',
      'Wird nach Niederlagen laut und spielt dann fast alles',
      'Wer schreit, hat recht!',
      'willi',
      'igor',
      'So, ich bin da! Und ich hab schlechte Laune!/Wehe, einer lacht!|Heute hat einer Ananas bestellt. ANANAS!/Der Parkautomat und ich sind geschiedene Leute!/Wer hat den Käse geschnitten? Zu dick!/Ich bin GANZ ruhig.|Schmeckt dir das, {n}? HA!/Frisch aus dem Ofen, {n}!|{n}! Raus aus meiner Küche!/{n}, dir mach ich Ananas auf die Pizza!|Na gut, {n}. NA GUT! War gut.|{n}, spinnst du jetzt komplett?!|HA! Das ist mein Flop!|Was soll DAS denn sein?!|WIRD DAS HEUTE NOCH WAS?|Lass endlich mal los, Mensch!|Hör auf zu erhöhen, das ist MEIN Job!'
    ],
    susi: [
      'War einmal Platz 1, dann kam die Sache mit der Torte. Plant ihr sechstes Comeback und filmt alles mit.',
      'Alles, was Quote bringt',
      'Sagt offen, ob ihr der Flop gefällt',
      'Schlechte Presse gibt es nicht. Nur schlechtes Licht.',
      'jonas',
      'blanche'
    ],
    chris: [
      'Verkauft Sportwagen, fährt aber mit dem Bus. Behauptet, einmal in Las Vegas gewonnen zu haben. Es war ein Kugelschreiber.',
      'Ass-König, „wie ich“',
      'Je größer der Einsatz, desto lauter der Spruch',
      'Klotzen, nicht kleckern.',
      'toni',
      'max',
      'Bitte keine Autogramme, Leute./Der Star ist da. Ihr könnt anfangen.|In Vegas nennen sie mich „den Hammer“./Meine Uhr ist wasserdicht. Bis zwei Meter. Glaub ich./Ich hab gestern 400 Liegestütze gemacht. Fast./Mein Wagen steht… woanders.|{n}, willst du ein Foto mit mir?/Kostenlose Lektion, {n}. Gern geschehen.|{n}, ich hab dich gewinnen lassen!/Das zählt nicht, {n}, ich hatte die Sonne im Gesicht.|Nicht schlecht, {n}. Hast du von mir.|{n} macht einen auf Chris!|Genau so hab ich das bestellt!|Den Flop nehm ich nicht ernst.|Beeindruckt von mir, oder?|Du willst nur sehen, wie ich gewinne.|Hey, kopier nicht meinen Stil!'
    ],
    karl: [
      'Aus elf Leuten zusammengenäht und trotzdem der Netteste am Tisch. Lädt sich bei Gewitter auf.',
      'Zwei Damen. „Frank mag Damen“',
      'Seine Glühbirne leuchtet, wenn er etwas Gutes hat',
      'Frank gut. Feuer schlecht.',
      'gerda',
      'ines'
    ],
    nina: [
      'Studiert Informatik im siebten Semester. Hat ausgerechnet, welche Kasse im Supermarkt am schnellsten ist.',
      'Ass-König in einer Farbe: 67 % gegen eine Zufallshand',
      'Steigt aus, sobald die Zahlen nicht stimmen',
      'Zeig mir die Daten.',
      'yuki',
      'toni',
      'Hi. Mein Laptop darf nicht mit an den Tisch, oder?/Wahrscheinlichkeit für einen guten Abend: 71 Prozent.|An der Kasse immer links. Ist im Schnitt 40 Sekunden schneller./52 Karten, mehr Reihenfolgen als Atome auf der Erde./Ich hab geträumt, ich wäre eine Schleife. Endlos./Kaffee in Code umwandeln, das ist mein Beruf.|{n}, das war negativer Erwartungswert./Fehler 404: Chips von {n} nicht gefunden.|{n}, das passiert nur in 9 Prozent der Fälle!/Ausreißer, {n}. Statistischer Ausreißer.|Optimal gespielt, {n}.|{n} geht aufs Maximum!|Die Zahlen gefallen mir.|Trefferquote niedrig. War zu erwarten.|Rechnest du? Outs mal zwei!|Deine Mitgeh-Quote ist auffällig hoch.|So oft kannst du gar nichts haben. Rein rechnerisch.'
    ],
    jonas: [
      'Gründer einer Firma, die Luft im Abo verkauft. Milliarden wert, sagt er. Die Prüfer sagen etwas anderes.',
      '7-6 in einer Farbe, „unterbewertet“',
      'Grinst, wenn er blufft. Und auch, wenn nicht',
      'Fremdes Geld, eigener Mut!',
      'susi',
      'hans'
    ],
    fatima: [
      'Uhrmacherin mit der Geduld einer Spinne. Spielt Schach per Post und hat eine Partie, die seit 2019 läuft.',
      'Drilling, still und heimlich',
      'Checkt starke Hände und jammert dabei',
      'Wer wartet, bekommt alles.',
      'hans',
      'susi',
      'Guten Abend. Ich habe Zeit mitgebracht./Hallo. Lasst euch nicht stören.|Tick. Tack./Meine Schachpartie per Post läuft seit 2019./Ein Uhrwerk verzeiht keine Eile./Ich sage heute lieber wenig.|Die Zeit war reif, {n}./Du bist genau dahin gelaufen, wo ich dich wollte, {n}.|{n}, du bist aus der Reihe getanzt./Ich ziehe das Uhrwerk neu auf, {n}.|Gutes Timing, {n}.|{n} hat es aber eilig.|Hm. Da liegt ja gar nichts.|Oh, wie schön. Wirklich schön.|Tick. Tack. Kein Druck.|Du gehst überall mit. Das merke ich mir.|Wer so oft schlägt, wird müde.'
    ],
    igor: [
      'Hat vierzig Jahre lang schweigend einen Steingarten geharkt. Trinkt grünen Tee, während andere tilten.',
      'Zwei Zehnen, „im Gleichgewicht“',
      'Verneigt sich vor starken Gegnern',
      'Der Fluss kämpft nicht gegen den Stein.',
      'yuki',
      'bruno',
      'Ich grüße diesen Tisch und alle, die an ihm sitzen./Der Tee ist heiß. Der Geist ist still.|Ein Blatt fällt. Es fragt nicht, warum./Wer die Hand ballt, kann nichts empfangen./Heute habe ich drei Steine bewegt. Ein guter Tag./Atme. Dann setze.|Du hast den Stein getreten, {n}, nicht den Weg./Eile war dein Gegner, {n}. Nicht ich.|{n}, du hast mir etwas gezeigt./Der Bambus biegt sich, {n}. Er bricht nicht.|Ich verneige mich, {n}.|{n} geht über die schmale Brücke.|Die Kirschblüte öffnet sich.|Leere. Auch das ist eine Antwort.|Gut. Wer atmet, sieht klarer.|Wasser folgt jedem Weg. Du auch.|Viel Feuer. Wer hält es am Brennen?'
    ],
    clara: [
      'Schrecken der sieben Meere, Seepferdchen in Bronze. Der Papagei führt das Logbuch und lügt wie gedruckt.',
      "Ass-Bube, „Käpt'n und Schiffsjunge“",
      'Verlässt das Schiff immer als Letzte',
      "Ein Käpt'n geht nicht. Ein Käpt'n sinkt.",
      'rolf',
      'sina'
    ],
    willi: [
      'Behauptet, aus Texas zu sein. Kommt aus Bottrop. Sein Pferd heißt Blinder Passagier und ist ein Fahrrad.',
      'Ass-Acht, „mit Respekt vor Wild Bill“',
      'Setzt so oft, dass er gar nicht immer etwas haben kann',
      'Erst ziehen, dann fragen.',
      'jonas',
      'sina',
      'Howdy, Partner! Ist der Stuhl hier noch frei?/Der Saloon ist offen, Leute!|Mein Fahrrad hat wieder einen Platten. Ich mein, mein Pferd!/In Texas ist alles größer. Sogar Bottrop./Riecht ihr das? Prärie. Oder Pommes./Ein Mann, ein Hut, ein Stack.|Zu langsam gezogen, {n}!/Staub fressen, {n}!|{n}, diese Stadt ist zu klein für uns zwei!/Du hast mein Pferd erschreckt, {n}!|Guter Schuss, {n}!|{n} zieht den Colt! Alle runter!|Gold im Fluss, Partner!|Nur Steppengras.|High Noon ist vorbei, Partner!|Du folgst mir wie ein Kojote!|Hier darf nur einer so schießen, und das bin ich!'
    ],
    max: [
      'Graf, 583 Jahre alt, seit einiger Zeit auf Tomatensaft umgestiegen. Schläft im Sarg, duscht im Dunkeln und wurde noch nie fotografiert.',
      'König-Dame in Herz, „mein Lieblingsorgan“',
      'Gibt nach, wenn man ihm Paroli bietet. Oder Knoblauch',
      'Ich hatte 500 Jahre Zeit zum Üben.',
      'aylin',
      'bruno'
    ],
    yuki: [
      'Hackerin aus dem Jahr 2184, auf Klassenfahrt in der Vergangenheit hängen geblieben. Findet Türklinken romantisch.',
      'König-Bube in einer Farbe, „saubere Daten“',
      'Gar nicht. Ihr Gesicht läuft mit Verzögerung',
      'Nichts ist sicher. Schon gar nicht dein Passwort.',
      'ben',
      'falk'
    ],
    hans: [
      'Spielt seit 1974 und hat in jeder Kneipe der Stadt einmal gewonnen und einmal Hausverbot bekommen. Dein Lehrer in der Story.',
      'Zwei Asse, „und dann schön langsam“',
      'Tut schwach, wenn er stark ist, und umgekehrt',
      'Karten kommen und gehen, Geduld bleibt.',
      'fatima',
      'jonas',
      'Na, ihr jungen Hüpfer. Ist der Kaffee noch warm?/1974 saß ich an genau so einem Tisch.|Früher hat man hier noch geraucht. Man sah die Karten kaum./Mein Knie sagt Regen voraus./Wer viel redet, hat wenig. Merkt euch das./Ich habe mal ein Auto gewonnen. Ohne Motor.|Lehrgeld, {n}. Hab ich auch bezahlt./Der Fuchs war schon im Stall, {n}.|Sapperlot, {n}! Wer hat dir das beigebracht? Ach ja, ich./{n}, du wirst mir langsam zu gut.|So spielt man das, {n}. Ich bin stolz.|{n}, das hab ich 1981 auch mal gemacht. Einmal.|Ach herrje, lauter fremde Karten.|Na, das wärmt mein altes Herz.|Richtig so. Denken kostet nichts.|Mitgehen ist wie Suppe: zu viel davon macht müde.|Junger Freund, wer immer brüllt, den hört keiner mehr.'
    ],
    ines: [
      'Göttervater im Ruhestand, der sich nicht an den Ruhestand hält. Donnert aus Langeweile und hat ungefähr alle Kinder der Antike.',
      'Zwei Buben, „linker und rechter Blitz“',
      'Hört nie von selbst auf zu donnern',
      'Erst der Blitz, dann die Frage.',
      'willi',
      'sophia'
    ],
    falk: [
      'Statistik-Dozent an der LMU. Am Tisch glaubt er an nichts, was nicht mit einem Konfidenzintervall kommt.',
      'Zwei Sechsen, „Symmetrie ist etwas Schönes“',
      'Setzt groß, sobald etwas signifikant aussieht',
      'Ein p-Wert ersetzt kein Nachdenken.',
      'kern',
      'nina',
      'Guten Abend. Die Stichprobe ist klein, aber motiviert./Willkommen zum Zufallsexperiment.|Der Median dieses Tisches ist erstaunlich gut gelaunt./Ein Bluff ist auch nur ein Fehler zweiter Art./Bitte die Karten unabhängig und identisch verteilen./n gleich eins. Daraus schließen wir heute mal nichts.|{n}, Sie lagen im Ablehnungsbereich./Die Nullhypothese „{n} hat etwas“ ist verworfen.|Ein Ausreißer, {n}! Den nehme ich aus dem Datensatz./{n}, das war Fehler erster Art. Meiner.|Statistisch signifikant gut, {n}.|{n} setzt auf den Rand der Verteilung!|Die bedingte Wahrscheinlichkeit steigt!|Kein Effekt nachweisbar.|Nehmen Sie sich Zeit. Bis zur Klausur sind es noch Wochen.|Ihre Call-Häufigkeit liegt mehrere Standardabweichungen über dem Mittel.|Bei Ihnen ist Erhöhen offenbar das sichere Ereignis.'
    ],
    vera: [
      'Niemand weiß, was sie beruflich macht. Wer fragt, bekommt eine andere Antwort. Letzte Woche war es Floristin.',
      'Verrät sie nicht',
      'Gar nicht. Das ist ja das Problem.',
      'Gefühle sind Informationen für andere.',
      'magnus',
      'clara',
      'Setzt euch./Ich war schon da.|Ich weiß, was ihr gestern gegessen habt./Heute bin ich Pilotin./Rosen welken in neun Tagen. Bluffs schneller./Interessant, wo du hinschaust.|Das war dein dritter Fehler, {n}./Du hast geblinzelt, {n}.|{n}. Das war nicht vorgesehen./Einmal, {n}.|Akzeptabel, {n}.|{n} will gesehen werden.|Gut.|Gut.|Du suchst etwas. Hier ist es nicht.|Du kannst nicht loslassen. Verstanden.|Laut. Leere Dosen sind auch laut.'
    ],
    viktor: [
      'Beratender Detektiv aus der Baker Street. Weiß, was du gefrühstückt hast, und nimmt es dir übel.',
      'Pik-Ass und Pik-Bube, „Opfer und Täter“',
      'Wenn er groß setzt, ist der Fall meistens gelöst',
      'Wer das Unmögliche streicht, behält die Asse.',
      'leo',
      'heidi'
    ],
    aylin: [
      'Wer ihr zu lange in die Augen sieht, steht danach in ihrem Garten. Die Schlangen haben Namen, nur Gisela hört nicht.',
      'Verrät sie nicht. Die Schlangen auch nicht',
      'Schaut dich an, nie die Karten. Das ist ja das Problem',
      'Blick geradeaus. Das ist mein Rat und meine Drohung.',
      'max',
      'ines'
    ],
    kern: [
      'VWL-Professor an der LMU. Glaubt an Kausalität, Kontrollgruppen und den richtigen Preis für einen Call.',
      'Ass-König, „gutes Instrument, hohe Relevanz“',
      'Spielt nur, was sich im Schnitt lohnt',
      'Korrelation ist kein Motiv zum Mitgehen.',
      'falk',
      'leo',
      'Guten Abend. Legen wir die Kontrollgruppe fest./Schön, dass Sie zur Vorlesung gekommen sind.|Kein Pot ohne Opportunitätskosten./Gäbe es zwei identische Tische, wüssten wir mehr./Die Störgröße sitzt heute links von mir./Alles andere gleich: Ich würde trotzdem folden.|Omitted Variable, {n}: Sie haben meine Hand vergessen./Der Markt hat Sie bepreist, {n}.|{n}, das war reiner Zufall. Wenigstens sauber randomisiert./Endogenes Glück, {n}!|Rationale Entscheidung, {n}. Volle Punktzahl.|{n} maximiert die Varianz, nicht den Nutzen.|Ein starkes Instrument auf dem Tisch!|Schwache Instrumente. Sehr schwache.|Der Grenznutzen des Nachdenkens sinkt bereits.|Ihre Zahlungsbereitschaft ist bemerkenswert.|Wenn jeder Einsatz groß ist, enthält er keine Information.'
    ],
    leo: [
      'Krimiautor mit Schreibblockade. Kam zur Recherche, blieb wegen der Leute. In Kapitel 12 stirbt jemand, der dir ähnlich sieht.',
      'Ass-Acht, „die Hand des toten Mannes“',
      'Riskiert gern zu viel, solange die Geschichte gut ist',
      'Jeder hat etwas zu verbergen.',
      'vera',
      'kern',
      'Guten Abend, Verdächtige./Es war eine dunkle, stürmische Nacht. Na gut, es nieselt.|In Kapitel 12 brauche ich noch eine Leiche. Freiwillige?/Mein Verlag ruft an. Ich bin nicht da./Wer von euch hat ein Alibi für gestern?/Es ist nie der Gärtner. Außer in Band vier.|Das Motiv war Gier, {n}./Fall abgeschlossen, {n}. Handschellen bitte.|{n}, du stirbst in Kapitel 12. Langsam./Ein falsches Indiz, {n}! Gut gelegt.|Perfektes Verbrechen, {n}.|{n} gesteht alles auf einmal!|Eine heiße Spur!|Eine Sackgasse. Kommt in jedem guten Krimi vor.|Diese Pause schreibe ich genau so auf.|Du verfolgst jede Spur. Auch die falschen.|Zu viel Action. Das glaubt mir kein Leser.'
    ],
    sophia: [
      'Königin vom Nil. Kam eingerollt in einem Teppich zum Turnier und besitzt seitdem den Tisch. Ihre Katze hat ein eigenes Gefolge.',
      'Zwei Damen, natürlich',
      'Lächelt immer gleich, ob Bluff oder Monster',
      'Reiche vergehen. Haltung bleibt.',
      'blanche',
      'magnus'
    ],
    kalle: [
      'Ihm gehört die Kneipe. An der Wand hängt sein Bild, darunter steht „Mitarbeiter des Monats“, seit 19 Jahren.',
      'Zwei Neunen, „eine Runde für alle“',
      'Freut sich laut, wenn ihm der Flop gefällt',
      'Der Letzte zahlt.',
      'gerda',
      'sina',
      'Reinkommen, hinsetzen, Bier steht!/Mein Laden, meine Regeln, mein Pot!|Die Zapfanlage zickt wieder. Wie meine Schwester./Mitarbeiter des Monats! Seit 19 Jahren!/Wer hat die Erdnüsse leer gemacht?/Letzte Bestellung ist, wenn ich pleite bin!|Deckel ist voll, {n}!/Das geht auf deine Rechnung, {n}!|{n}, du hast Lokalverbot! Bis gleich./Schnaps auf den Schreck, {n}!|Dir spendier ich einen, {n}!|{n} schmeißt eine Lokalrunde!|Prost, das passt!|Schal wie Bier von gestern.|Küche schließt gleich, Freundchen!|Du bestellst ja alles auf der Karte!|Nicht so wild, das Mobiliar ist alt!'
    ],
    sina: [
      'Früher Meisterdiebin, heute offiziell im Ruhestand. Deine Uhr hast du noch? Schau lieber nach.',
      'Zwei Vieren, „klein und unauffällig“',
      'Redet ihre guten Karten klein und die schlechten schön',
      'Nimm nie mehr, als du tragen kannst.',
      'fatima',
      'willi',
      'Hallo, mein Lieber. Schöne Uhr hast du da./Ich bin durchs Fenster gekommen. Alte Gewohnheit.|Drei Schlösser, vierzig Sekunden. Früher waren es dreißig./Museen sind nachts am schönsten./Zähl ruhig deine Chips. Zähl sie zweimal./Füchse schlafen mit einem offenen Auge.|Deine Chips lagen so offen da, {n}./Du hast mich nicht einmal gehört, {n}.|Erwischt, {n}. Das passiert mir selten./{n}, das hole ich mir im Dunkeln zurück.|Leise Finger, {n}. Gefällt mir.|{n} macht so viel Lärm, da wacht der Hund auf.|Ach, nur Kleinkram.|Oh, was glitzert denn da?|Die Alarmanlage läuft, mein Lieber.|Du öffnest jede Tür. Eine davon ist meine.|So laut stiehlt man nichts.'
    ],
    aurelio: [
      'Sammelt Gold: Münzen, Ringe, einen Wasserhahn. Beißt aus Gewohnheit auf jeden Chip.',
      'Ass-König in Karo, „die glänzen“',
      'Blufft gern, wenn der Pot schön glänzt',
      'Alles, was glänzt, gehört mir.',
      'magnus',
      'sina',
      'Willkommen. Bitte nichts anfassen, alles echt./Ah, neue Goldadern am Tisch!|Mein Wasserhahn ist aus Gold. Er tropft trotzdem./Silber ist Gold, das aufgegeben hat./Ich habe heute Morgen auf 40 Münzen gebissen./24 Karat, meine Freunde. Wie meine Laune.|Eingeschmolzen, {n}!/Danke für die Spende an mein Museum, {n}.|{n}, das war mein Lieblingsbarren!/Falschgold, {n}! Alles Falschgold!|Du hast den Midas-Griff, {n}.|{n} leert die Schatzkammer!|Es glänzt! Es glänzt!|Blech. Reines Blech.|Gold rostet nicht. Ich habe Zeit.|Du zahlst jeden Preis. Wunderbarer Kunde!|Du wirfst mit Gold, als wäre es Kies!'
    ],
    blanche: [
      'Führte früher ein Modehaus in Paris. Hat noch nie zweimal denselben Handschuh getragen.',
      'Dame-Bube in einer Farbe, „ein schönes Paar Schuhe“',
      'Gibt bei echtem Gegendruck eher auf',
      'Stil verliert man nie beim Kartenspiel.',
      'sophia',
      'aurelio',
      'Bonsoir, mes amis./Wer hat diese Vorhänge ausgesucht? Mon Dieu.|In Paris würde man das nicht tragen./Ein Handschuh pro Abend. Mehr braucht es nicht./Champagner löst keine Probleme. Wasser aber auch nicht./Grün steht diesem Tisch. Den meisten Menschen nicht.|Aus der Mode, {n}./Das war letzte Saison, {n}.|{n}, das war geschmacklos. Und wirksam./Ein Riss in der Naht, {n}. Mehr nicht.|Haute Couture, {n}!|{n} trägt heute alles auf einmal.|Très chic!|Polyester. Reines Polyester.|Eleganz braucht Zeit, chéri.|Du kaufst alles, was im Schaufenster steht.|Weniger ist mehr, chéri. Coco wusste das.'
    ],
    magnus: [
      'Der Diamantkönig. Ihm gehört das Weltfinale, der Saal und vermutlich dein Stuhl. Gähnt nur bei All-ins.',
      'Zwei Asse in Rot',
      'Man sagt, er habe keine Schwäche. Man hat ihn nicht oft gefragt.',
      'Druck macht Diamanten.',
      'vera',
      'sophia',
      'Du stehst auf meinem Teppich. Bleib ruhig./Noch ein Herausforderer. Wie erfrischend.|Ich habe einen Diamanten nach mir benannt. Er ist etwas kleiner als ich./Langeweile ist der Preis der Krone./Mein Butler hat heute frei. Ich musste selbst gähnen./Kohle, Druck, Zeit. Mehr ist kein Geheimnis.|Geschliffen, {n}./Du bist noch Kohle, {n}. Übe weiter.|{n}. Ein Kratzer. Ich lasse ihn polieren./Das hat seit Jahren niemand gewagt, {n}.|Du funkelst ja, {n}.|{n} zerspringt oder glänzt. Sehen wir nach.|Lupenrein.|Glas.|Druck. Spürst du ihn?|Du hältst viel aus. Wie Kohle.|Viel Funkeln. Zeig mir die Härte.'
    ],
    casanova: [
      'Venezianer, Dichter und Fluchtkünstler. Hat schon jedes Fenster der Stadt von außen gesehen. Meistens nachts, meistens in Eile.',
      'Dame-König in Herz, „ein glückliches Paar“',
      'Setzt beim Flop immer. Beim Turn nur, wenn er es ernst meint',
      'Ich verspreche nur, was ich beim Flop schon weiß.',
      'susi',
      'capot'
    ],
    capot: [
      'Führt den größten Blumenladen von Chicago. Seltsam nur, dass er nachts geöffnet hat. Seit er nicht mehr raucht, knabbert er Salzstangen.',
      'Zwei Könige, „ich und meine Mutter“',
      'Setzt er klein, hat er nichts Rechtes',
      'Nichts Persönliches. Rein geschäftlich.',
      'gerda',
      'sina'
    ],
    baba: [
      'Wohnt in einem Haus auf Hühnerbeinen, das gern ohne sie losläuft. Kocht seit dreihundert Jahren an derselben Suppe.',
      'Neun-Acht in einer Farbe, „da fehlt nur noch was“',
      'Wird still, solange noch eine Karte fehlt. Und laut, wenn sie da ist',
      'Gut Ding will Weile. Und Zwiebeln.',
      'gerda',
      'heidi'
    ],
    raisputin: [
      'Wandermönch mit einem Blick, der Türen öffnet. Wurde vergiftet, erschossen und ins Eis geworfen. Kam danach zum Kartenspielen.',
      'Egal. Hauptsache Raise',
      'Erhöht mit allem. Seine Augen glühen immer gleich',
      'Totgesagte erhöhen länger.',
      'max',
      'aylin'
    ],
    caesar: [
      'Feldherr, Schriftsteller, Imperator. Hat ganz Gallien erobert, bis auf eine Kleinigkeit, über die er nicht spricht.',
      'Ass-König, „Roma und ich“',
      'Hört nie auf zu setzen, auch wenn die Legion leer ist',
      'Veni, vidi, all-in.',
      'magnus',
      'sophia'
    ],
    schatten: [
      'Er war bei jeder deiner Hände dabei. Er redet leise, vergisst nichts und sieht aus wie du. Nur dunkler.',
      'Deine',
      'Er spiegelt dich. Spielst du anders, stolpert er',
      'Wo du bist, bin ich auch.',
      'vera',
      'lisa'
    ],
    // Das Gefolge der Bosse, nur in der geheimen Runde
    gond: [
      'Rudert seit dreißig Jahren verliebte Paare durch Venedig. Hat dabei jedes Mal selbst geweint.',
      'Bube-Zehn in einer Farbe, „zwei Ruder“',
      'Setzt er leise, ohne zu singen, wird es ernst',
      'Der Weg ist das Lied.',
      'colombina',
      'gelosi'
    ],
    colombina: [
      'Spielt seit ihrem siebten Lebensjahr Theater. Seitdem hat niemand mehr erfahren, was sie wirklich denkt.',
      'Dame-Bube, „ich und meine zweite Rolle“',
      'Klingeln die Glöckchen, blufft sie. Oder sie will, dass du das denkst',
      'Das Gesicht ist auch nur ein Kostüm.',
      'gond',
      'contessa'
    ],
    contessa: [
      'Vier Mal verwitwet, jedes Mal reicher. Empfängt nur noch maskiert, aus Rücksicht auf die Gäste.',
      'Zwei Damen',
      'Gähnt, wenn sie gewinnt',
      'Haltung ist alles. Der Rest ist Schmuck.',
      'ludmilla',
      'gelosi'
    ],
    gelosi: [
      'Kaufmann, Ehemann, schlechter Schläfer. Sucht seit drei Jahren einen Herrn mit Rose und schnellem Schritt.',
      'König-Dame. Und kein Bube weit und breit',
      'Wird laut, wenn er unsicher ist. Also immer',
      'Ich habe Schritte gehört!',
      'schrank',
      'gond'
    ],
    gino: [
      'Botenjunge des größten Blumenladens von Chicago. Seine Sträuße sind schwer. Manche haben einen Griff.',
      'Ass-Fünf, „eine Nelke mit Stiel“',
      'Zupft an der Blüte, wenn er lügt',
      'Sag es mit Blumen. Dann war es niemand.',
      'stella',
      'zahl'
    ],
    schrank: [
      'Passt auf den Boss auf, seit er zwölf ist. Damals war er schon so groß.',
      'Zwei Zehnen. „Sieht stabil aus“',
      'Er hat keine Miene, die sich verziehen könnte',
      'Rein kommt jeder. Einmal.',
      'stella',
      'kasimir'
    ],
    zahl: [
      'Zwei Bücher, vier Bleistifte, kein Vorname. Kennt jede Zahl der Stadt und verrät keine.',
      'Ass-König, „das geht glatt auf“',
      'Rechnet mit den Lippen. Bei einem Monster stehen sie still',
      'Was nicht im Buch steht, gibt es nicht.',
      'gino',
      'schrank'
    ],
    stella: [
      'Die Stimme des Kellers. Wenn sie das leise Lied singt, gehen alle schnell nach Hause.',
      'Dame-Zehn in Herz',
      'Summt sie, hat sie etwas',
      'Der letzte Ton gehört mir.',
      'schrank',
      'contessa'
    ],
    stroh: [
      'Steht seit vierzig Jahren im selben Feld und hat noch nie eine Krähe verscheucht. Dafür kennt er sie alle beim Namen.',
      'Irgendwelche. „Hauptsache zwei“',
      'Er weiß selbst nicht, was er hat',
      'Kopf voll Stroh, Herz auch.',
      'krahk',
      'kasimir'
    ],
    kasimir: [
      'Schwarzer Kater, zweihundert Jahre alt, acht Leben übrig. Das neunte ging bei einem Bluff drauf.',
      'Sieben-Sechs in Pik, „schwarz auf schwarz“',
      'Zuckt die Schwanzspitze, kommt gleich die Kralle',
      'Ich verliere nicht. Ich lasse gewinnen.',
      'schrank',
      'stroh'
    ],
    moos: [
      'War schon da, bevor der Wald da war. Spricht selten, wächst viel.',
      'Vier-Fünf in einer Farbe, „da kann noch was wachsen“',
      'Fehlt ihm noch eine Karte, wird er sehr geduldig',
      'Gut Ding will Wurzeln.',
      'stroh',
      'ludmilla'
    ],
    krahk: [
      'Sammelt Löffel, Orden und Schlüssel. Einer davon passt in die Tür des Hauses, und er sagt nicht, welcher.',
      'Zwei Könige. „Sie glänzen“',
      'Legt den Kopf schief, wenn er zuschnappt',
      'Was glänzt, ist meins.',
      'stroh',
      'kasimir'
    ],
    ludmilla: [
      'Schenkt im Winterpalast den Tee aus. Von ihren Gästen hat sich noch nie einer beschwert. Hinterher.',
      'Pik-Dame, der Rest ist ihr gleich',
      'Sie lächelt immer. Bei guten Karten lächelt sie mehr',
      'Noch ein Schlückchen?',
      'contessa',
      'boris'
    ],
    fjodor: [
      'Trägt das einzige Licht im Palast auf dem Kopf. Hat ein Schweigegelübde abgelegt, es beginnt morgen.',
      'Zwei Asse, „das Licht und sein Spiegel“',
      'Flackert die Kerze, atmet er schneller',
      'Wer glaubt, der callt.',
      'petzow',
      'ludmilla'
    ],
    petzow: [
      'Tanzte früher freiwillig. Seit er dem falschen Mönch in die Augen sah, kann er nicht mehr aufhören.',
      'Acht-Acht, „zwei Honigtöpfe“',
      'Tanzt er schneller, hat er was',
      'Brumm heißt ja.',
      'fjodor',
      'boris'
    ],
    boris: [
      'Elf Jahre Leibgarde, elf Jahre dieselbe Tür. Er nimmt seinen Beruf ernst, der Beruf ihn nicht.',
      'König-Bube, „Zar und Leibwache“',
      'Schlägt die Hacken zusammen, bevor er blufft',
      'Vorwärts! Wohin, sehen wir dann.',
      'grantus',
      'petzow'
    ],
    legio1: [
      'Erste Reihe, erste Kohorte, erstes Loch in der Sandale. Hat ganz Gallien von vorn gesehen.',
      'Ass-Zehn. „X, wie wir Römer sagen“',
      'Seufzt, bevor er den Befehl ausführt',
      'Einer muss ja vorne stehen.',
      'legio2',
      'gladi'
    ],
    legio2: [
      'Trommler der zweiten Reihe. Schreibt jeden Tag seiner Mutter und lässt die Schlachten weg.',
      'Zwei Zweien, „das bin ja ich!“',
      'Er strahlt. Man sieht es bis Karthago',
      'Wartet auf mich!',
      'legio1',
      'grantus'
    ],
    legio3: [
      'Dritte Reihe, dreiunddreißig Dienstjahre, keine Schramme. Man sollte ihn öfter fragen, wie er das macht.',
      'Neun-Acht in einer Farbe, von hinten kommend',
      'Sagt er mehr als drei Wörter, ist es ein Bluff',
      'Wer hinten steht, lacht zuletzt.',
      'legio2',
      'intrigus'
    ],
    gladi: [
      'Achtundsechzig Siege, ein Löwe namens Mausi, null gelesene Bücher. Der Liebling der oberen Ränge.',
      'Zwei Asse. „Links und rechts“, er zeigt auf seine Arme',
      'Lässt die Muskeln spielen, wenn er nichts hat',
      'Daumen hoch oder gar nicht!',
      'legio2',
      'intrigus'
    ],
    intrigus: [
      'Sitzt seit zwanzig Jahren im Senat, immer eine Reihe hinter dem, der gerade fällt.',
      'Dame-Bube, „die reden wenigstens miteinander“',
      'Je freundlicher er wird, desto schlimmer für dich',
      'Ich war immer dagegen. Leise.',
      'contessa',
      'grantus'
    ],
    grantus: [
      'Zenturio. Hat eine Stimme, vor der sich Alpenpässe öffnen, und ein weiches Herz, das niemand sehen darf.',
      'König-Dame, „der Feldherr und seine Verstärkung“',
      'Flüstert er plötzlich, hat er ein Monster',
      'RUHE IN DEN REIHEN!',
      'boris',
      'legio2'
    ]
  };
  const KINDS = ['greet', 'idle', 'tease', 'grudge', 'praise', 'allin', 'glad', 'sad', 'slow', 'caller', 'raiser'];
  const X = typeof module !== 'undefined' && module.exports ? require('./sprueche4.js') : root.Sprueche || { NEW: {}, MORE: {} };
  const INFO = {},
    OWN = {};
  for (const id in WHO) {
    const w = WHO[id];
    INFO[id] = { bio: w[0], hand: w[1], tell: w[2], motto: w[3], friend: w[4], rival: w[5] };
    OWN[id] = {};
    if (w[6]) {
      const p = w[6].split('|');
      KINDS.forEach((k, i) => (OWN[id][k] = (p[i] || '').split('/')));
    }
    for (const M of [X.NEW[id], X.MORE[id]]) for (const k in M || {}) OWN[id][k] = (OWN[id][k] || []).concat(M[k]);
  }
  OWN.dg = X.MORE.dg || {}; // alle Doppelgänger teilen sich diese Sprüche, {z} = ihr Vorbild
  // Die Schatten der fünf Bosse: ein Steckbrief, eine Stimme, {z} ist das Original
  const BOSS = { casanova: 'Casanova', capot: 'Al Capot', baba: 'Baba Jaga', raisputin: 'Raisputin', caesar: 'Cäsar' };
  for (const id in BOSS) {
    OWN['sch_' + id] = X.MORE.sch || {};
    INFO['sch_' + id] = Object.assign({}, INFO[id], {
      bio: `Was von ${BOSS[id]} übrig blieb, als du gewonnen hast. Er kennt den Abend noch genau. Du auch?`,
      motto: 'Das Licht geht. Ich bleibe.',
      friend: 'schatten',
      rival: id
    });
  }
  const DG = /^dg_/,
    SCH = /^sch_/,
    self = id => (DG.test(id) ? 'dg' : id);
  /* Zeigt eine Figur am Flop ihre echte Laune? open: ehrlich, fake: genau andersherum, mask: sagt irgendwas */
  const FACE = {};
  'lisa emma otto gerda paul heidi susi clara karl kalle ben bruno'.split(' ').forEach(id => (FACE[id] = 'open'));
  'fatima hans sina'.split(' ').forEach(id => (FACE[id] = 'swap'));
  const face = (id, strong) => {
    const f = FACE[id];
    return f === 'open' ? (strong ? 'glad' : 'sad') : f === 'swap' ? (strong ? 'glad' : 'sad') : Math.random() < 0.5 ? 'glad' : 'sad';
  };
  /* Jeder Spruch kommt erst wieder dran, wenn alle anderen seiner Art einmal dran waren */
  const bag = {};
  function draw(key, l) {
    let b = bag[key];
    if (!b || !b.length) {
      const old = b && b.last;
      b = bag[key] = l.map((_, i) => i).sort(() => Math.random() - 0.5);
      if (b.length > 1 && b[b.length - 1] === old) b.unshift(b.pop());
    }
    const i = b.pop();
    b.last = i;
    return l[i];
  }
  const fill = (t, o) =>
    t.replace(/(^|[.!?„] )?\{(\w)\}/g, (_, a, k, at) => {
      const v = String(o[k] === undefined || o[k] === '' ? (k === 'n' ? 'du' : '') : o[k]);
      return (a || '') + (a || at === 0 ? (v[0] ? v[0].toUpperCase() + v.slice(1) : '') : v);
    }); // am Satzanfang groß
  const has = (id, kind) => {
    id = self(id);
    return !!(OWN[id] && OWN[id][kind] && OWN[id][kind][0]);
  };
  // o: Name oder {n, x, h, p, d}
  function own(id, kind, o) {
    if (DG.test(id)) {
      o = Object.assign({ z: id.slice(3) }, typeof o === 'object' && o ? o : { n: o });
      id = 'dg';
    }
    if (SCH.test(id)) o = Object.assign({ z: BOSS[id.slice(4)] }, typeof o === 'object' && o ? o : { n: o });
    return has(id, kind)
      ? fill(
          draw(id + kind, OWN[id][kind]),
          typeof o === 'object' && o ? (o.item ? Object.assign({}, o, X.cloth(o.item, X.FORMAL.includes(id))) : o) : { n: o }
        )
      : null;
  }
  const api = { INFO, OWN, KINDS, face, own, has, draw, fill };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Persona = api;
})(typeof window === 'undefined' ? globalThis : window);
