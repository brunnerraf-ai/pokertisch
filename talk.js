/* Sprüche der Bots am Tisch. Jeder Bot spricht, wie er ist.
   Reihenfolge je Bot: setzt/erhöht | All-in | geht mit | steigt aus | gewinnt | verliert großen Pot | nettes Emote | freches Emote
   Mehrere Sprüche je Fall mit / getrennt. */
(function (root) {
  'use strict';
  const pick = l => l[Math.floor(Math.random() * l.length)];
  const RAW = {
    lisa: 'Ich setz einfach mal was!/Ups, war das zu viel?|Alles rein? Na gut, alles rein!/Ich hab keine Ahnung, aber los!|Ich geh mit, ist doch klar!/Mitgehen macht am meisten Spaß!/Ich will sehen, was kommt!|Oh nein, ich mag nicht mehr./Na gut, diesmal nicht.|Juhu, ich hab gewonnen!/Siehst du, mitgehen lohnt sich!|Och menno. War so schön bis eben./Ich geh trotzdem nächstes Mal wieder mit!|Hihi, hallo zurück! 👋/Du bist ja lieb!|Hey, das war gemein!/Pff, ich geh trotzdem mit!',
    otto: 'Ich setz mal ein bisschen. Ganz vorsichtig./Hoffentlich geht das gut...|Oh Gott, oh Gott, alles rein!/Ich kann nicht hinsehen!|Ist das nicht zu teuer? Na gut.../Mir ist ganz mulmig.|Das ist mir zu heiß!/Lieber weg, bevor es wehtut.|Ich hab gewonnen? Wirklich ich?/Puh! Mein Herz rast!|Ich hab es gewusst. Ich hab es gewusst!/Ich brauch erstmal einen Tee.|Oh, danke! Das beruhigt mich./Hallo! Ich hab ein bisschen Angst.|Bitte nicht! Ich bin eh schon nervös!/Das macht mir Angst!',
    toni: 'Wuhu, mehr Chips in die Mitte!/Warum? Weil ich es kann!|ALLES! Plan? Hab ich nicht!/Yolo! Chips sind zum Ausgeben da!|Klar, ich bin dabei!/Wer weiß, was kommt!|Langweilig. Nächste Hand!/Okay okay, nur diesmal.|Hahaha, Chaos gewinnt!/Ich hatte nichts. Und trotzdem!|Egal! Weiter geht die Party!/War trotzdem lustig!|Party! 🎉/Du bist cool, ey!|Selber, selber, selber!/Ha! Jetzt erst recht!',
    gerda:
      'Ein König im Blatt, da setz ich, Schätzchen./So, Oma erhöht mal.|Ach, ich riskier jetzt alles, Kindchen./Für die Bildkarten mach ich alles!|Eine Dame, da bleib ich dabei./Ich schau mir das noch an.|Nur kleine Karten. Pfui./Das ist mir zu wild, Herzchen.|Na also, wer sagt es denn!/Die Dame hat mich nie im Stich gelassen.|Früher war das Kartenglück besser./Na, mein Kuchen tröstet mich.|Ach, wie reizend von dir!/Du bist ein gutes Kind.|Also wirklich! Wie unhöflich!/Benimm dich, junger Mensch!',
    rolf: 'Jetzt.|Alles.|Mhm.|Nein.|Gut.|Hm.|Ja.|...',
    bruno:
      'Jetzt reicht es mir! Erhöhung!/Ich zeig es euch allen!|ALLES REIN! Ich hab genug!/Jetzt oder nie, verdammt!|Ich lass mich doch nicht rausschmeißen!/Dann zeig mal, was du hast!|Grrr. Nächstes Mal!/Das merk ich mir!|HA! Wer ist jetzt der Chef?/Endlich! Das hat gedauert!|Das kann doch nicht wahr sein!/Ich krieg dich noch!|Hm. Okay. Danke.../Na gut, du bist in Ordnung.|WAS?! Das lass ich mir nicht gefallen!/Komm her, wenn du dich traust!',
    chris:
      'Kleine Einsätze sind was für Anfänger!/Ich spiel hier groß, Leute!|Alles rein! Ich hab mehr Chips als ihr!/Zeig mal, ob du Mut hast!|Ich geh mit, ich kann es mir leisten./Kleingeld für mich.|Ich lass euch mal den Vortritt. Großzügig, oder?/Diese Hand ist unter meinem Niveau.|Wie immer: Profi gewinnt!/Lernt was von mir!|Pures Pech. Kann passieren./Das war nur Aufwärmen.|Ja, ich weiß, ich bin toll./Autogramme gibt es später!|Neid steht dir nicht!/Du kannst halt nicht mithalten.',
    nina: 'Die Zahlen sagen: setzen./Positiver Erwartungswert. Ich erhöhe.|Die Rechnung geht auf. Alles!/Mathematisch zwingend.|Pot Odds stimmen. Call./Exakt der richtige Preis.|Die Zahlen stimmen nicht. Fold./Negativer Erwartungswert. Tschüss.|Hab ich ausgerechnet!/Mathe gewinnt.|Varianz. Langfristig gleicht sich das aus./Statistisch war ich vorn.|Dein Emote hat einen positiven Erwartungswert./Danke! Gerechnet: sehr nett.|Emotional. Irrelevant für die Rechnung./Das ändert meine Wahrscheinlichkeit nicht.',
    fatima:
      'Ich setze mal etwas... nur etwas./Hm, interessant.|Danke für deinen Einsatz. Ich bin alles rein./Du bist in die Falle gelaufen.|Ich schau mir das in Ruhe an./Ich gehe nur mit. Ganz harmlos.|Diesmal nicht./Ich warte auf eine bessere Gelegenheit.|Die Falle hat zugeschnappt./Geduld zahlt sich aus.|Gut gespielt. Diesmal./Das merke ich mir.|Wie freundlich. Ich lächle zurück./Danke dir.|Ich vergesse nichts./Mal sehen, wer zuletzt lacht.',
    igor: 'Der Wind dreht sich. Ich erhöhe./Ein Schlag zur rechten Zeit.|Ich setze alles. Ohne Angst, ohne Zorn./Der Meister zögert nicht.|Ich folge dem Fluss./Geduld.|Wer nicht kämpft, verliert nicht./Rückzug ist auch Kunst.|Der stille Weg führt zum Sieg./Disziplin.|Die Niederlage ist ein Lehrer./Ich verneige mich.|Ich verbeuge mich vor dir. 🙇/Freundlichkeit ist Stärke.|Dein Zorn ist dein Gegner, nicht ich./Ein ruhiger Geist lässt sich nicht reizen.',
    willi:
      'Yeehaw! Rein damit!/Im Westen setzt man groß, Partner!|Alles in den Saloon! All-in!/Zieh, Partner! Alles oder nichts!|Ich bleib im Sattel./Mal sehen, wie schnell du ziehst.|Mein Pferd mag diese Karten nicht./Ich reite für heute weiter.|Der schnellste Colt am Tisch!/Yeehaw! Der Pot gehört mir!|Erwischt wie ein Pferdedieb./Morgen reite ich zurück.|Howdy, Partner! 🤠/Gutes Benehmen, das mag ich.|Pass auf, Fremder!/Diese Stadt ist zu klein für uns zwei!',
    hans: 'Der alte Fuchs hat Hunger./Na, mal sehen, junger Freund.|Jetzt kommt der alte Fuchs aus dem Bau. Alles!/Ich hab schon mehr Hände gespielt, als du zählen kannst.|Ich schau mir das gemütlich an./Nur langsam, nur langsam.|Kenn ich. Lass ich./Das riecht nach Falle.|Erfahrung schlägt Jugend!/Der Fuchs ist schlau.|Na sowas. Gut gemacht, junger Freund./Auch ein Fuchs irrt mal.|Ah, gute Manieren! Selten heute./Danke, danke.|Ach, Jugend von heute.../Ich hab schon Schlimmeres gehört.',
    falk: 'Signifikant! Ich erhöhe./Die Daten sprechen für einen großen Einsatz./Erwartungswert positiv, Varianz egal: mehr!/Mein Konfidenzintervall schließt deinen Bluff aus./Laut Tschebyschev liege ich nicht weit daneben.|All-in. p kleiner als 0,05!/Nullhypothese verworfen: Du hast nichts!/Gesetz der großen Zahlen? Ich brauch nur diese eine Hand!/Maximum Likelihood sagt: alles rein.|Stichprobe zu klein, ich schau mir das an./Ich sammle noch Daten./Ziehen ohne Zurücklegen. Hypergeometrisch. Ich geh mit./Zufallsvariable noch unbekannt. Ich bleib dabei.|Nicht signifikant. Fold./Ausreißer. Den lasse ich weg./Fehler 1. Art vermeiden. Ich bin raus./Die Teststatistik liegt nicht im Ablehnungsbereich.|Hypothese bestätigt!/Bestimmtheitsmaß 1. Perfekt erklärt!/Zentraler Grenzwertsatz: Am Ende gewinne ich./Wie in der Vorlesung vorgerechnet!|Ein Fehler 2. Art. Kommt vor./Varianz! Das gleicht sich aus./Seltene Ereignisse. Poisson lässt grüßen./Unkorreliert heißt nicht unabhängig. Mein Pech hängt an dir!|Schön! Das geht in die Statistik ein./Danke! Sehr gute Stichprobe./Das plotte ich gleich mit ggplot2.|Das ist statistisch nicht relevant./Dazu gibt es keine Daten./Korrelation ist keine Kausalität!/Ich hab das getestet. Ergebnis: frech.',
    vera: 'Ich erhöhe./Mehr.|Alles./Entscheide dich.|Sehen wir./Weiter.|Nächste./Nicht diese.|Erwartet.|Notiert.|Hm.|Das wirkt bei mir nicht.',
    kern: 'Rational betrachtet: Erhöhung./Unter GM1 bis GM4 ist meine Erhöhung BLUE./Mein Schätzer ist unverzerrt. Ich erhöhe./Opportunitätskosten gering. Ich erhöhe.|All-in. Der Treatment-Effekt ist eindeutig!/Alles rein. Randomisiert, ohne Selection Bias!/Das ist kausal, kein Zufall. All-in!|Ich gehe mit, Zero Conditional Mean vorausgesetzt./Angebot und Nachfrage: Ich preise das ein./Ich prüfe erst die Balancing Tests.|Die Kosten übersteigen den Nutzen. Fold./Perfekte Kollinearität. Hier lässt sich nichts schätzen./Omitted Variable Bias. Mir fehlt eine Karte./Ökonomisch nicht vertretbar.|OLS ist BLUE, und ich auch!/Ein effizientes Ergebnis!/Randomisiert und gewonnen. Interne Validität: hoch./Wie im Wooldridge.|Selection Bias! Die Karten waren nicht zufällig./Externe Validität dieser Hand: fraglich./Den Beweis dafür gibt es erst im Master./Ein klassisches Marktversagen.|Positive Externalität! Danke./Das steigert die allgemeine Wohlfahrt./Ein sehr effizienter Gruß.|Irrationales Verhalten. Interessant./Das ist nur ein Residuum. Die Projektionsmatrix macht es weg./Darüber schreibe ich eine Fußnote./Hier fehlt eine Variable: Anstand.',
    leo: 'Jede Wette hat ein Motiv. Meins ist dein Stack./Das kommt ins nächste Kapitel.|Alles. Ein Showdown wie im Finale meines Romans!/Der Mörder ist... alles rein!|Ich verfolge die Spur weiter./Hm, verdächtig. Ich bleib dran.|Zu wenige Beweise. Ich ziehe mich zurück./Der Fall ist mir zu dünn.|Fall gelöst!/Ich hatte dich von Anfang an im Verdacht.|Was für eine Wendung! Notiert./Das klaue ich für mein Buch.|Wie charmant! Du bekommst eine Nebenrolle./Hallo, mein Lieblingsverdächtiger!|Das ist ein klares Motiv./Vorsicht, im Krimi endet so jemand schlecht.',
    kalle:
      'Lokalrunde! Ich erhöhe!/In meiner Kneipe setz ich, was ich will!|Alles! Der Wirt zahlt heute nix!/Prost! All-in!|Ich bleib am Tresen./Mitgehen, wie immer.|Ich hol mir erstmal ein Bier./Nee, lass mal.|Die Runde geht auf mich!/König der Kneipe!|Na gut, die Runde geht an dich./Darauf erstmal einen Schnaps.|Prost! 🍻/Du darfst wiederkommen!|Hausverbot, du Frechdachs!/Na warte!',
    sina: 'Die Silberfüchsin schleicht sich an./Ein bisschen mehr, mein Lieber.|Alles. Silber glänzt am schönsten im Showdown./Jetzt zeig ich die Krallen.|Ich schau mal, was du versteckst./Leise mitgehen.|Diesmal nicht, Schätzchen./Ich verschwinde im Wald.|Erwischt, mein Lieber./Füchse sind schlau.|Gut gemacht. Ich komme wieder./Du hast Glück gehabt.|Charmant, wirklich charmant./Oh, wie nett.|Füchse beißen, mein Lieber./Unhöflich steht dir nicht.',
    aurelio:
      "Gold wird gesetzt, nicht gezählt./Eine kleine Goldmünze mehr.|All-in! Das Gold muss fließen!/Mein ganzer Schatz!|Ich gehe mit. Gold hab ich genug./Ein bisschen Gold geht immer.|Dieses Spiel ist kein Gold wert./Ich bewahre meinen Schatz.|Mehr Gold für meine Kammer!/Gold gewinnt immer.|Ein paar Münzen weniger. Was soll's./Gold kommt wieder.|Goldig von dir!/Du hast ein goldenes Herz.|Das ist billiges Blech!/Nicht mal Bronze wert.",
    blanche:
      "Madame erhöht, natürlich./Mit Stil, mein Lieber.|Alles, mit Eleganz./Platin glänzt am meisten unter Druck.|Ich begleite dich noch etwas./Mais oui.|Ce n'est pas pour moi./Ich verzichte, mit Stil.|Magnifique!/Eleganz gewinnt.|Oh là là. Gut gespielt./Ein kleiner Fleck auf dem Platin.|Merci beaucoup!/Charmant!|Quelle impolitesse!/Wie vulgär.",
    magnus:
      'Der Diamantkönig erhöht./Härter als jeder Diamant.|Alles. Diamanten sind für immer./Mein ganzer Thron steht auf dem Spiel.|Ich prüfe deine Karten wie einen Edelstein./Mitgehen.|Kein Schliff, kein Spiel./Ich lege ab.|Ein Juwel von einem Sieg!/Lang lebe der Diamantkönig!|Ein Kratzer im Diamanten. Selten./Respekt, Herausforderer.|Ein funkelnder Gruß. Angenommen./Danke, Herausforderer.|Diamanten zerkratzt man nicht!/Mutig. Und dumm.'
  };
  // Die 14 besonderen Figuren stehen in sprueche.js, ihr eigenes All-in heißt dort shove
  const KEYS = ['raise', 'allin', 'call', 'fold', 'win', 'lose', 'nice', 'mean'];
  const LINES = {};
  for (const id in RAW) {
    LINES[id] = {};
    RAW[id].split('|').forEach((g, k) => {
      LINES[id][KEYS[k]] = g.split('/');
    });
  }
  // Weitere eigene Züge aus sprueche2.js dazunehmen (dort heißt das eigene All-in shove)
  // die Nachtgäste stehen ganz in sprueche3.js, ihr Gefolge in sprueche4.js
  for (const id of ((root.Bots || {}).NACHT || []).concat((root.Bots || {}).GEFOLGE || []).map(b => b.id)) LINES[id] = LINES[id] || {};
  for (const id in LINES) {
    const M = ((root.Sprueche || {}).MORE || {})[id] || {};
    KEYS.forEach(k => {
      const l = M[k === 'allin' ? 'shove' : k];
      if (l) LINES[id][k] = (LINES[id][k] || []).concat(l);
    });
  }
  const NICE = '👋😂😎🙌🕺🪩🎆👑👍🤔😉😍💪🚀🦄🏆💎',
    MEAN = '👎😭😤🤫😴🤡👀🤯💀🦈👻🤑💸';
  const mood = e => (MEAN.includes(e) ? 'mean' : NICE.includes(e) ? 'nice' : 'nice');
  // Spruch für einen Bot und ein Ereignis, oder null
  function line(id, kind, me) {
    const P = root.Persona,
      k = kind === 'allin' ? 'shove' : kind,
      l = LINES[id] && LINES[id][kind];
    if (l && l.length) return P ? P.fill(P.draw(id + '!' + kind, l), { n: me }) : pick(l);
    return P && P.has(id, k) ? P.own(id, k, me) : null;
  }
  /* Tisch-Leben: Begrüßung, Smalltalk, Sticheleien mit Namen, Reaktionen auf andere. Je nach Typ des Bots. */
  const ARCH = {};
  'lisa emma karl gerda kalle otto'.split(' ').forEach(id => (ARCH[id] = 'warm'));
  'chris toni jonas willi bruno ines susi clara heidi'.split(' ').forEach(id => (ARCH[id] = 'cocky'));
  'rolf vera igor ben aylin'.split(' ').forEach(id => (ARCH[id] = 'cool'));
  'nina viktor fatima hans leo kern falk yuki paul'.split(' ').forEach(id => (ARCH[id] = 'clever'));
  'sophia sina aurelio blanche magnus max caesar capot'.split(' ').forEach(id => (ARCH[id] = 'royal'));
  'casanova baba'.split(' ').forEach(id => (ARCH[id] = 'cocky'));
  'raisputin schatten'.split(' ').forEach(id => (ARCH[id] = 'cool'));
  'gond stroh petzow moos legio2'.split(' ').forEach(id => (ARCH[id] = 'warm'));
  'colombina gelosi stella gladi krahk kasimir legio1 boris grantus'.split(' ').forEach(id => (ARCH[id] = 'cocky'));
  'schrank legio3 sch_casanova sch_capot sch_baba sch_raisputin sch_caesar'.split(' ').forEach(id => (ARCH[id] = 'cool'));
  'zahl gino fjodor'.split(' ').forEach(id => (ARCH[id] = 'clever'));
  'contessa ludmilla intrigus'.split(' ').forEach(id => (ARCH[id] = 'royal'));
  const SOC = {
    warm: {
      greet: 'Hallo zusammen!/Schön, dass ihr da seid!/Auf eine lustige Runde!',
      idle: 'Wer will noch was trinken?/Ich mag diesen Tisch!/Wie war euer Tag so?/Ach, ist das gemütlich hier.',
      tease: 'Sorry, {n}! War nicht böse gemeint./Oh, {n}, tut mir leid!/Hihi, Glück gehabt, {n}!',
      grudge: '{n}, du bist gemein!/Glückwunsch, {n}... grummel./Das nächste Mal krieg ich dich, {n}!',
      allin: 'Uii, {n} geht aufs Ganze!/Oh nein, {n}, bist du sicher?/Jetzt wird es spannend!',
      praise: 'Toll gespielt, {n}!/Bravo, {n}!/Wow, {n}!'
    },
    cocky: {
      greet: 'Na, wer will heute verlieren?/Bereit für eine Lektion?/Macht Platz, der Profi ist da!',
      idle: 'Langweilig! Macht mal Action!/Wer traut sich heute was?/Ich gewinn heute alles.',
      tease: 'Danke für die Chips, {n}!/Zu einfach, {n}!/Geh lieber üben, {n}!',
      grudge: '{n}, das gibt Rache!/Freu dich nicht zu früh, {n}!/Pures Glück, {n}!',
      allin: 'Mutig, {n}! Oder dumm?/Na los, {n}, zeig her!/Haha, {n} dreht durch!',
      praise: 'Glück, {n}. Nur Glück./Okay, das war nicht schlecht, {n}.'
    },
    cool: {
      greet: 'Abend./Fangen wir an./Hallo.',
      idle: 'Konzentration./.../Weiter.',
      tease: 'Danke, {n}./Nächstes Mal, {n}.',
      grudge: 'Gut gespielt, {n}./Merke ich mir, {n}.',
      allin: 'Hm./Interessant, {n}.',
      praise: 'Respekt, {n}./Sauber, {n}.'
    },
    clever: {
      greet: 'Möge die Mathematik mit uns sein./Ich hab mir heute viel vorgenommen./Spannende Runde heute.',
      idle: 'Interessanter Tisch heute./Ich beobachte euch alle./Die Wahrscheinlichkeiten stehen gut.',
      tease: 'Ich hab dich durchschaut, {n}./Das war absehbar, {n}./Lies mal Lektion 2, {n}.',
      grudge: 'Glück gehabt, {n}./Statistisch war ich vorn, {n}!/Das war knapp, {n}.',
      allin: '{n} hat was. Oder blufft./Mal sehen, ob {n} rechnen kann./Gewagt, {n}.',
      praise: 'Gut gelesen, {n}!/Klug gespielt, {n}.'
    },
    royal: {
      greet: 'Willkommen an meinem Tisch./Ihr dürft beginnen./Mögen die Würdigen gewinnen.',
      idle: 'Spielt, meine Gäste./Ich warte auf einen würdigen Gegner./Wie amüsant.',
      tease: 'Verneige dich, {n}./Ein Geschenk für mich? Wie aufmerksam, {n}.',
      grudge: 'Das wirst du bereuen, {n}./Genieße es, solange es dauert, {n}.',
      allin: 'Wie kühn, {n}./Das wird teuer, {n}.',
      praise: 'Nicht übel, {n}./Du hast Talent, {n}.'
    }
  };
  const EMO = {
    warm: { win: '🥳😍🎉', lose: '😭🥺', bluff: '🤭😉' },
    cocky: { win: '😎💪🤑', lose: '😤💀', bluff: '😈🤫' },
    cool: { win: '😌👍', lose: '😐', bluff: '🤫' },
    clever: { win: '🤓🧠', lose: '🤔🤯', bluff: '😉👻' },
    royal: { win: '👑💎', lose: '😒', bluff: '🤫' }
  };
  const MORE = {
    warm: {
      retort: 'Hey {n}, sei nett!/Na warte, {n}!/Pff, {n}, das sag ich deiner Mama!',
      greetback: 'Hallo {n}! Schön dich zu sehen!/Hi {n}! 😊/Ach, {n} ist auch da, toll!',
      think: 'Oh je, was mach ich nur.../Hmm, das ist schwierig.../Uff, so viel...'
    },
    cocky: {
      retort: 'Red nicht, {n}, spiel!/Wart es ab, {n}!/Große Klappe, {n}!',
      greetback: 'Hey {n}, heute bist du fällig!/Na {n}, schon Angst?',
      think: 'Bluffst du etwa?/Mal sehen, ob du Mut hast./Na gut, na gut...'
    },
    cool: { retort: 'Mhm, {n}./Wir werden sehen.', greetback: '{n}./Hallo, {n}.', think: '.../Hm.' },
    clever: {
      retort: 'Du überschätzt dich, {n}./Rechne lieber nach, {n}./Wir sprechen uns beim Showdown, {n}.',
      greetback: 'Ah, {n}. Interessant./Guten Abend, {n}.',
      think: 'Lass mich kurz rechnen.../Pot Odds... Moment./Was hast du da nur?'
    },
    royal: {
      retort: 'Hüte deine Zunge, {n}./Amüsant, {n}.',
      greetback: 'Sei gegrüßt, {n}./Ah, {n}. Du darfst bleiben.',
      think: 'Geduld. Ich überlege./Einen Moment.'
    }
  };
  for (const k in MORE) Object.assign(SOC[k], MORE[k]);
  // Gedächtnis, Tageszeit, Glückssträhnen, Bad Beats: macht die Bots menschlicher, ganz ohne Internet
  const MORE2 = {
    warm: {
      revenge: '{n}! Heute hol ich mir meine Chips zurück!/Na {n}, letztes Mal warst du gemein zu mir!',
      gloat: 'Oh, {n}! Letztes Mal hab ich dich erwischt, hihi./Hallo {n}! Wieder Lust auf eine Runde mit mir?',
      morning: 'Guten Morgen zusammen! ☕/So früh schon Poker? Ich liebe es!',
      night: 'Noch so spät wach, {n}?/Gähn. Eine Runde noch, dann ins Bett!',
      hot: '{n} ist heute nicht zu stoppen!/Wow, {n}, was ist heute mit dir los?',
      cold: 'Heute ist nicht mein Tag.../Die Karten mögen mich heute nicht.',
      badbeat: 'Mit DER Hand verloren? Unfair!/Das tut weh...',
      lucky: 'Mit diesen Karten, {n}? Echt jetzt?!/Glückspilz, {n}!',
      monster: 'Was für eine Hand, {n}!/Oh wow, {n}!'
    },
    cocky: {
      revenge: '{n}, heute gibt es Rache für letztes Mal!/Da ist ja {n}. Diesmal mach ich dich fertig.',
      gloat: 'Na {n}, wieder Chips für mich mitgebracht?/{n}! Mein Lieblingsgegner!',
      morning: 'Morgens gewinnen schmeckt am besten!/Wach werden, Leute! Ich bin schon da.',
      night: 'Nachtschicht! Da bin ich am stärksten.',
      hot: 'Genieß es, {n}. Lange hält das nicht.',
      cold: 'Pfff. Das dreht sich gleich wieder.',
      badbeat: 'WAS?! Das war meine Hand!/Unglaublich! Wer hat diese Karten gemischt?!',
      lucky: 'Mit diesem Müll gewinnst du, {n}?!/Pures Glück, {n}. Nicht mehr.',
      monster: 'Okay, {n}, das war stark.'
    },
    cool: {
      revenge: '{n}. Wir haben noch eine Rechnung offen.',
      gloat: '{n}. Schön.',
      morning: 'Morgen.',
      night: 'Spät.',
      hot: '{n} läuft.',
      cold: 'Varianz.',
      badbeat: 'Hm. Passiert.',
      lucky: 'Glück, {n}.',
      monster: 'Stark, {n}.'
    },
    clever: {
      revenge: 'Ah, {n}. Ich habe deine Spielweise analysiert.',
      gloat: '{n}, ich erinnere mich an dein Muster.',
      morning: 'Morgens ist der Kopf am klarsten.',
      night: 'Müde Spieler machen Fehler. Gut für mich.',
      hot: '{n} hat gerade eine Glückssträhne. Statistisch hält das nicht.',
      cold: 'Kurzfristige Varianz. Kein Grund zur Sorge.',
      badbeat: 'Die Wahrscheinlichkeit dafür war winzig!/Zwei Outs. ZWEI.',
      lucky: 'Du hattest kaum Chancen, {n}.',
      monster: 'Beeindruckende Hand, {n}.'
    },
    royal: {
      revenge: 'Ah, {n}. Ich vergesse nie.',
      gloat: 'Willkommen zurück, {n}. Bringst du wieder Tribut?',
      morning: 'Der Morgen gehört mir.',
      night: 'Die Nacht ist mein Reich.',
      hot: 'Genieße deinen Moment, {n}.',
      cold: 'Selbst ich habe schlechte Tage.',
      badbeat: 'Unerhört!',
      lucky: 'Ein Bettler mit Glück, {n}.',
      monster: 'Eine königliche Hand, {n}.'
    }
  };
  for (const k in MORE2) Object.assign(SOC[k], MORE2[k]);
  // Feiertage (Schlüssel wie in feste.js)
  const FESTL = {
    warm: {
      xmas: 'Frohe Weihnachten, {n}! Ich hab Plätzchen dabei!/Wer hat den schönsten Baum? Meiner nadelt schon.',
      silvester: 'Auf ein gutes neues Jahr, {n}!/Ich hab Berliner mitgebracht. In einem ist Senf!',
      ostern: 'Frohe Ostern, {n}! Hast du schon alle Eier gefunden?/Nehmt euch Schokohasen, es sind genug da!',
      halloween: 'Huch, {n}! Hast du mich erschreckt!/Süßes oder Saures? Ich nehme beides!'
    },
    cocky: {
      xmas: 'Mein Geschenk an euch: Ich spiele mit./Auf meinem Wunschzettel stehen deine Chips, {n}.',
      silvester: 'Mein Vorsatz fürs neue Jahr: noch öfter gewinnen./Das Feuerwerk mach ich heute am Tisch.',
      ostern: 'Deine Chips such ich nicht mal, {n}. Die find ich sofort./Ich leg heute die dicken Eier.',
      halloween: 'Buh! Angst vor mir, {n}?/Mein Kostüm? Gewinner.'
    },
    cool: {
      xmas: 'Frohes Fest./Schnee. Karten. Reicht.',
      silvester: 'Guten Rutsch./Neues Jahr. Gleicher Tisch.',
      ostern: 'Frohe Ostern./Nettes Gras.',
      halloween: 'Schöne Nacht für Bluffs./Gruselig. Weiter.'
    },
    clever: {
      xmas: 'Frohe Weihnachten, {n}. Dein Stapel wäre schön verpackt./Laut Statistik foldet man satt häufiger.',
      silvester: 'Um Mitternacht steigt die Bluffquote. Vermute ich./Vorsätze halten im Schnitt keine drei Wochen, {n}.',
      ostern: 'Das Osterdatum lässt sich ausrechnen. Deine Hand auch, {n}./Ein Ei im Gras, eins im Kragen. Interessant.',
      halloween: 'Geister gibt es nicht. Bluffs schon, {n}./Ein Kürbis besteht zu 90 Prozent aus Wasser.'
    },
    royal: {
      xmas: 'Ein frohes Fest, {n}. Du darfst mir etwas schenken./Der Hof wünscht besinnliche Tage.',
      silvester: 'Das neue Jahr beginnt, wenn ich es sage./Auf mein Wohl, {n}.',
      ostern: 'Meine Eier sind aus Gold, {n}./Ein Fest des Frühlings. Annehmbar.',
      halloween: 'In meinem Schloss spukt es jede Nacht, {n}./Ich verkleide mich nicht. Ich bin prächtig genug.'
    }
  };
  for (const k in FESTL) Object.assign(SOC[k], FESTL[k]);
  /* Gespräche zwischen zwei Bots: erst feste Paare, sonst nach Typ. 0 = erster Bot ({a}), 1 = zweiter ({b}) */
  const PAIRS = [
    [
      'kern',
      'falk',
      ['0:Lieber Kollege {b}, Ihre Einsätze sind nicht signifikant.', '1:Und Ihre Schätzer sind verzerrt, {a}!'],
      ['0:{b}, ist Ihr Glück Korrelation oder Kausalität?', '1:Randomisiert, {a}. Reiner Zufall!'],
      ['1:{a}, wir sollten zusammen ein Paper schreiben.', '0:Nur mit sauberer Identifikationsstrategie, {b}.', '1:Dann eben ohne Sie.'],
      ['0:{b}, wie groß ist Ihre Stichprobe heute?', '1:Groß genug, um Sie zu schlagen, {a}!']
    ],
    ['willi', 'bruno', ['0:Ruhig, Partner {b}, nicht gleich explodieren.', '1:ICH BIN RUHIG, {a}!']],
    ['lisa', 'otto', ['0:{b}, keine Angst, ich geh eh überall mit!', '1:Genau das macht mir ja Angst, {a}.']],
    ['nina', 'toni', ['0:{b}, deine Einsätze ergeben null Sinn.', '1:Genau das ist der Plan, {a}!']],
    ['kalle', 'gerda', ['0:{b}, noch ein Schnäpschen?', '1:Aber nur ein kleines, {a}!']],
    ['leo', 'vera', ['0:{b}, du wärst die perfekte Spionin in meinem Buch.', '1:Welche Seite, {a}?', '0:Zwölf.', '1:Streichen.']],
    ['igor', 'bruno', ['0:{b}, atme. Der Zorn ist dein Gegner.', '1:Mein Gegner bist DU, {a}!']],
    ['aurelio', 'magnus', ['0:Gold ist mehr wert als Diamanten, {b}.', '1:Sagt der, der noch nie einen Diamanten gewonnen hat, {a}.']]
  ].concat((root.Sprueche || {}).PAIRS || []);
  const TALKS = {
    any: [
      ['0:{b}, wie läuft es bei dir?', '1:Frag nicht, {a}. Die Karten hassen mich heute.'],
      ['0:Was für eine Runde!', '1:Sag ich doch, {a}!'],
      ['0:{b}, du hast vorhin geblufft, oder?', '1:Das wirst du nie erfahren, {a}.']
    ],
    'warm-cocky': [['0:{b}, sei heute bitte nett zu mir!', '1:Nett? Ich bin hier zum Gewinnen, {a}!']],
    'cocky-cool': [['0:Na {b}, sagst du heute auch mal was?', '1:Nein.']],
    'clever-cocky': [['0:{b}, du spielst viel zu viele Hände.', '1:Und trotzdem hab ich mehr Chips als du, {a}!']],
    'warm-warm': [['0:{b}, ich hab heute Kuchen gebacken!', '1:Lecker! Gibt es nach der Runde welchen, {a}?']],
    'clever-clever': [['0:{b}, wie hoch schätzt du meine Gewinnchance?', '1:Ehrlich, {a}? Unter 30 Prozent.', '0:Pah.']],
    'cool-warm': [['1:{a}, lächelst du eigentlich nie?', '0:Nur wenn ich gewinne, {b}.']],
    'clever-warm': [['1:{a}, erklärst du mir nochmal Pot Odds?', '0:Gern, {b}. Dein Einsatz geteilt durch den Pot danach.']],
    'royal-any': [['0:Ihr dürft mir eure Chips gern freiwillig geben, {b}.', '1:Träum weiter, {a}!']]
  };
  // zwei Bots am Tisch ins Gespräch bringen: gibt [{who: id, text}] zurück
  function dialog(ids) {
    const has = new Set(ids),
      pairs = PAIRS.filter(p => has.has(p[0]) && has.has(p[1]));
    let a, b, lines;
    if (pairs.length && Math.random() < 0.7) {
      const p = pick(pairs);
      [a, b] = p;
      lines = pick(p.slice(2));
    } else {
      const sh = ids.slice().sort(() => Math.random() - 0.5);
      if (sh.length < 2) return null;
      [a, b] = sh;
      const A = ARCH[a] || 'warm',
        B = ARCH[b] || 'warm',
        keys = [A + '-' + B, B + '-' + A, A + '-any', B + '-any'].filter(k => TALKS[k]);
      let k = keys.length && Math.random() < 0.75 ? pick(keys) : 'any';
      if (k === B + '-' + A || k === B + '-any') [a, b] = [b, a];
      lines = pick(TALKS[k]);
    }
    return { a, b, lines: lines.map(l => ({ who: l[0] === '0' ? a : b, text: l.slice(2) })) };
  }
  const MORE3 = {
    warm: {
      friend: '{n}! Wie schön, setz dich zu mir!/Juhu, {n} ist da!',
      rival: 'Oh. {n} ist auch da. Na gut./{n}, heute sei bitte nett zu mir!',
      cheer: 'Das hast du verdient, {n}!/Ich hab dir die Daumen gedrückt, {n}!',
      jeer: 'Ausgerechnet {n}.../Muss es immer {n} sein?'
    },
    cocky: {
      friend: '{n}, alte Socke! Heute räumen wir ab!/Mein Kumpel {n} ist da!',
      rival: '{n}. Heute fliegst du als Erstes./Na super, {n} ist auch hier.',
      cheer: 'So macht man das, {n}!/{n}, die Hälfte gehört mir!',
      jeer: 'Blindes Huhn, {n}!/{n} gewinnt? Die Karten sind doch gezinkt!'
    },
    cool: { friend: '{n}. Gut./Setz dich, {n}.', rival: '{n}. Natürlich./Du schon wieder, {n}.', cheer: 'Gut, {n}.', jeer: 'Nicht lange, {n}.' },
    clever: {
      friend: '{n}! Endlich jemand mit Niveau./Ah, {n}. Auf dich hab ich gehofft.',
      rival: '{n}. Dann muss ich heute genauer hinsehen./{n}, wir haben noch eine offene Diskussion.',
      cheer: 'Verdient, {n}. Ich hab es kommen sehen./Genau so hätte ich es auch gespielt, {n}.',
      jeer: 'Eine Ausnahme, {n}. Keine Regel./Das war nicht dein Verdienst, {n}.'
    },
    royal: {
      friend: '{n}. Wenigstens du./{n}, dein Platz ist neben mir.',
      rival: '{n}. Man lässt hier wirklich jeden herein./{n}. Wie bedauerlich.',
      cheer: 'Ich hatte nichts anderes erwartet, {n}.',
      jeer: '{n} gewinnt. Der Abend verliert an Glanz.'
    }
  };
  for (const k in MORE3) Object.assign(SOC[k], MORE3[k]);
  // Zuerst die eigenen Sprüche der Figur, sonst die ihres Typs
  const VID = id => (/^dg_/.test(id) ? 'dg' : id);
  ARCH.dg = 'clever';
  function social(id, kind, o) {
    if (VID(id) === 'dg') return root.Persona.own(id, kind, o) || null;
    const Q = root.Persona,
      name = o && typeof o === 'object' ? o.n : o,
      me =
        Q
        && Q.has(id, kind)
        && (((root.Sprueche || {}).NEW || {})[id] || Q.OWN[id][kind].length > 1 || Math.random() < 0.75 || !(SOC[ARCH[id] || 'warm'] || {})[kind])
        && Q.own(id, kind, o);
    if (me) return me;
    const a = SOC[ARCH[id] || 'warm'],
      g = a && a[kind];
    return g ? pick(g.split('/')).replace(/\{n\}/g, name || '') : null;
  }
  function emoji(id, kind) {
    id = VID(id);
    if (kind === 'look') return pick([...'👀😱🤯']);
    if (kind === 'bored') return pick([...'😴🥱']);
    const e = EMO[ARCH[id] || 'warm'][kind];
    return e ? pick([...e]) : null;
  }
  root.Talk = { line, mood, social, emoji, dialog, LINES, ARCH };
})(typeof globalThis !== 'undefined' ? globalThis : this);
