/* Was die Figuren beim Watten sagen. Erst die eigenen Sätze der Figur, sonst die ihrer Art (warm, cocky, cool, clever, royal). {n} = Name, {s} = Schlag, {f} = Farbe, {p} = Punkte.
   clean() holt die alten Sätze aus dem Pokerspiel herüber und lässt weg, was nur dort Sinn ergibt. */
(function (root) {
  'use strict';
  const T = {
    start: {
      warm: 'Servus miteinander!/Schön, dass ihr da seid. Wer gibt?/Heut wird gemütlich gewattet, gell?/Setzt euch, es ist noch warm.',
      cocky: 'So, wer zahlt heut die Runde?/Endlich leichte Gegner./Ich hoff, ihr habt Kleingeld dabei./Heut gibt es was zu lernen für euch.',
      cool: 'Spielen wir./Servus./Karten her./Red nicht, gib.',
      clever:
        '32 Karten. Das ist überschaubar./Ich habe mir die Regeln noch einmal angesehen./Dann schauen wir, was die Karten hergeben./Aufgepasst, ich zähle mit.',
      royal: 'Man darf beginnen./Ein Wirtshaus. Wie charmant./Ich spiele nur mit sauberen Karten./Nun denn, möge der Bessere gewinnen.'
    },
    schlag: {
      warm: '{s}, wenn’s recht ist!/Ich sag {s}!/{s}, mein Glücksschlag!',
      cocky: '{s}! Und zwar sofort./{s}! Schreibt’s euch auf./{s}, da werdet ihr schauen.',
      cool: '{s}./{s}. Fertig./{s}. Weiter.',
      clever: '{s}. Statistisch vernünftig./{s}, wohlüberlegt./Ich entscheide mich für {s}.',
      royal: '{s}, so sei es./Wir wünschen {s}./{s}. Selbstverständlich.'
    },
    farbe: {
      warm: 'Und {f} dazu!/{f}, die mag ich./{f} soll’s sein!',
      cocky: '{f}! Zieht euch warm an./{f}, was sonst?/{f}! Viel Spaß damit.',
      cool: '{f}./{f}. Los./Trumpf ist {f}.',
      clever: '{f} ist Trumpf. Bitte merken./{f}, das passt./{f}. Begründung folgt nach dem Spiel.',
      royal: '{f}, wie es sich gehört./{f}. Bitte sehr./Wir nehmen {f}.'
    },
    geh: {
      warm: '{g} Sonst um {p}!/Ich trau mich: {p}!/{g} Wir hätten gern {p}.',
      cocky: '{g} {p}!/{p}! Oder habt’s Angst?/Raus mit euch! {p}!/Jetzt scheppert’s: {p}!',
      cool: '{p}./{g} {p}./{p}. Eure Entscheidung.',
      clever: '{p}. Die Rechnung ist eindeutig./Ich erhöhe auf {p}./{p}, mit gutem Grund.',
      royal: 'Wir verlangen {p}./{p}. Man darf gerne gehen./Erlauben Sie: {p}.'
    },
    halt: {
      warm: 'Na gut, schau ma halt./Ich halt! Hoffentlich passt das./Gspuit is gspuit!',
      cocky: 'Schau ma! Zeig her!/Gehalten! War das alles?/Halt ma locker./Da lach ich ja. Weiter!',
      cool: 'Wir bleiben./Gehalten./Zeig./Weiter.',
      clever: 'Halten. Das lohnt sich./Gehalten, knapp, aber richtig./Wir bleiben, ich habe nachgerechnet.',
      royal: 'Wir weichen nicht./Gehalten, natürlich./Spielen Sie weiter.'
    },
    fort: {
      warm: 'Na, da gehn ma lieber./Nehmt’s, ich gönn’s euch./Des is ma zu heiß./Mit den Karten? Na.',
      cocky: 'Geschenkt. Nur diesmal./Geht’s ruhig, ich hol mir’s zurück./Na schön, ein Almosen für euch.',
      cool: 'Wir gehen./Eure./Nächstes./Geschenkt.',
      clever: 'Das wäre nicht vernünftig. Wir gehen./Zu geringe Chance, eure Punkte./Verlust begrenzen. Nächstes Spiel.',
      royal: 'Wir verzichten./Behalten Sie es./Nicht der Mühe wert.'
    },
    stich: {
      warm: 'Oh, der ist ja meiner!/Den nimm ich mit!/Ui, das hat gereicht.',
      cocky: 'Meiner!/Zack, meiner!/Und tschüss!/Den hab ich euch gezeigt.',
      cool: 'Meiner./Nehm ich./Danke.',
      clever: 'Wie berechnet./Der musste an uns gehen./Notiert: unser Stich.',
      royal: 'Selbstverständlich meiner./Man reiche mir den Stich./Bitte her damit.'
    },
    maxi: {
      warm: 'Der Maxi! Schaut’s, wie schön!/Da kommt der Maxi!',
      cocky: 'MAXI! Verbeugt euch!/Maxi drauf, aus die Maus!',
      cool: 'Maxi./Maxi. Ende.',
      clever: 'Der Maxi. Höher geht es nicht./Herz-König. Unschlagbar.',
      royal: 'Der König persönlich./Maxi, einer von uns.'
    },
    krit: {
      warm: 'Schaut, was ich da hab!/Ein Kritischer, juhu!',
      cocky: 'Kritisch! Da schaut ihr, was?/Den habt’s nicht kommen sehen!',
      cool: 'Kritisch./Der sitzt.',
      clever: 'Ein Kritischer zur rechten Zeit./Den habe ich aufgehoben.',
      royal: 'Kritisch, meine Herrschaften./Wir haben da noch etwas.'
    },
    lob: {
      warm: 'Super gemacht, {n}!/Du bist der beste Partner!/{n}, dafür kriegst ein Stück Kuchen!',
      cocky: 'Von mir gelernt, {n}!/Schau, {n} kann’s ja doch!/Fast so gut wie ich, {n}.',
      cool: 'Sauber, {n}./Gut./Passt.',
      clever: 'Genau richtig gespielt, {n}./Gut mitgezählt, {n}!/Saubere Arbeit, {n}.',
      royal: 'Vorzüglich, {n}./{n}, Sie überraschen mich./Ein würdiger Partner.'
    },
    grant: {
      warm: '{n}, der war doch schon unserer!/Ach, {n}, ich hätt den gehabt./Macht nix, {n}. Fast nix.',
      cocky: '{n}! Des war MEIN Stich!/Schläfst du, {n}?/{n}, wir spielen zusammen, falls du’s vergessen hast.',
      cool: 'Der war unser, {n}./{n}. Nein./Muss das sein?',
      clever: '{n}, der Stich lag schon bei uns./Das war eine Karte zu viel, {n}./{n}, zähl bitte mit.',
      royal: '{n}, ich bin entsetzt./War das nötig, {n}?/Man sticht seinen Partner nicht, {n}.'
    },
    gwonnen: {
      warm: 'Juhu, gewonnen!/Des hat Spaß gemacht!/Schön war’s!',
      cocky: 'Zu einfach!/Schreibt’s auf den Deckel!/Und das war noch mit links.',
      cool: 'Passt./Punkte./Nächstes.',
      clever: 'Wie erwartet./Drei Stiche, saubere Sache./Das ging auf.',
      royal: 'Wie es sich gehört./Notieren Sie das./Standesgemäß.'
    },
    verloren: {
      warm: 'Schad, aber knapp war’s!/Macht nix, nächstes Spiel./Gratuliere euch!',
      cocky: 'Glück gehabt, nix als Glück!/Die Karten waren schuld./Des zählt nicht. Doch? Na gut.',
      cool: 'Passiert./Weiter./Merk ich mir.',
      clever: 'Ein Rechenfehler. Nicht meiner./Interessant. Ich lerne./Die Karten lagen ungünstig.',
      royal: 'Ein Versehen./Das vergessen wir gleich wieder./Unerhört.'
    },
    partie: {
      warm: 'Gewonnen! Ich geb trotzdem eine Runde Brezn aus!/Des war die schönste Partie seit langem!',
      cocky: 'Resi! Die Runde geht auf die da drüben!/Bummerl für euch! Mit Schleife!',
      cool: 'Partie. Zahlt./Das war’s.',
      clever: 'Partie gewonnen. Die Runde bitte./Ergebnis bestätigt: Wir sind besser.',
      royal: 'Man bringe mir ein Getränk. Auf deren Rechnung./Der Sieg war nie gefährdet.'
    },
    bummerl: {
      warm: 'Na gut, dann zahl ich halt. Prost!/Ein Bummerl, mei, das gehört dazu.',
      cocky: 'Revanche! Sofort!/Des Bummerl gilt nur bis morgen!',
      cool: 'Ich zahl./Bummerl. Gut.',
      clever: 'Verloren. Ich zahle und analysiere./Ein Bummerl. Statistisch war es fällig.',
      royal: 'Meine Leute zahlen das./Ein Bummerl? Was ist das für ein Wort?'
    },
    gspannt: {
      warm: 'Uiui, wir sind gespannt!/Zwei Punkte noch, ich bin ganz aufgeregt!',
      cocky: 'Gespannt! Gleich ist’s vorbei mit euch!/Zwei Punkte noch. Bestellt schon mal.',
      cool: 'Gespannt./Noch zwei.',
      clever: 'Gespannt. Ab jetzt zählt jedes Spiel drei./Zwei Punkte fehlen. Vorsicht.',
      royal: 'Wir sind gespannt. Sie hoffentlich auch./Noch zwei. Man lege die Musik bereit.'
    },
    maschine: {
      warm: 'Maschine! Ich glaub, ich träum!',
      cocky: 'MASCHINE! Schaut’s her, ihr Zwerge!',
      cool: 'Maschine.',
      clever: 'Maschine! Die kommt nur alle 124 Spiele vor.',
      royal: 'Maschine. Erheben Sie sich.'
    },
    boah: {
      warm: 'Um Himmels willen, die Maschine!/Sowas hab ich noch nie gesehen!',
      cocky: 'Des gibt’s doch nicht!/Wer hat da gemischt?!',
      cool: 'Respekt./Hm.',
      clever: 'Alle drei Kritischen. Bemerkenswert./Unwahrscheinlich, aber wahr.',
      royal: 'Skandal!/Das hätte mir zugestanden.'
    },
    hin: {
      warm: 'Huch, der Tisch!/Pass auf mein Bier auf!',
      cocky: 'Der Tisch kann nix dafür!/Des kann ich lauter!',
      cool: 'Beeindruckend. Nicht./Laut.',
      clever: 'Mehr Kraft macht die Karte nicht höher./Erschütterung: deutlich messbar.',
      royal: 'Contenance!/Mein Glas, Sie Rüpel!'
    }
  };
  const OWN = {
    heidi: {
      geh: 'Auf der Kanonenkugel hab ich schon um {p} gespielt! {g}',
      stich: 'Diesen Stich habe ich einst dem Sultan abgenommen!',
      verloren: 'Ich habe absichtlich verloren. Ehrenwort eines Barons!',
      start: 'Ich wattete schon auf dem Mond, meine Lieben!',
      maschine: 'Maschine! Und diesmal lüge ich nicht!'
    },
    max: {
      start: 'Guten Abend. Ich bleibe nur bis zum Sonnenaufgang.',
      geh: '{p}. Ich habe Zeit. Sehr viel Zeit.',
      stich: 'Mein. Auf ewig.',
      farbe: '{f}. Rot hätte mir besser gefallen./{f}, sehr zum Anbeißen.',
      halt: 'Ich halte. Seit 600 Jahren.'
    },
    ben: {
      schlag: 'BERECHNUNG FERTIG: {s}.',
      farbe: 'TRUMPF GESETZT: {f}.',
      geh: 'ERHÖHE AUF {p}. PIEP.',
      halt: 'HALTEN. AKKU REICHT NOCH.',
      fort: 'ABBRUCH. ENERGIE SPAREN.',
      stich: 'STICH EMPFANGEN.',
      verloren: 'FEHLER 404: PUNKTE NICHT GEFUNDEN.',
      gwonnen: 'ZIEL ERREICHT. PIEP PIEP.',
      maschine: 'MASCHINE ERKANNT. ENDLICH FAMILIE.'
    },
    emma: {
      start: 'Auf Blorx spielen wir das mit vier Armen!',
      geh: 'Mein Fühler sagt: {p}!',
      stich: 'Stich ist gut? Auf Blorx tut Stich weh.',
      maxi: 'Dieser König hat nur zwei Augen. Trotzdem stark!',
      verloren: 'Ich melde das meinem Mutterschiff.'
    },
    sophia: {
      start: 'Am Nil gab es besseres Bier.',
      maxi: 'Ein König. Ich hatte schon wichtigere.',
      geh: '{p}. Dafür habe ich schon Reiche verschenkt.',
      stich: 'Der Nil nimmt, was ihm gehört.'
    },
    ines: {
      geh: 'Bei meinem Blitz: {p}!',
      halt: 'Der Olymp hält!',
      stich: 'Vom Himmel herab: meiner!',
      verloren: 'Das Orakel hat gelogen!',
      hin: 'Das nennst du Donner?'
    },
    clara: {
      start: 'Ahoi, ihr Landratten!',
      geh: 'Volle Breitseite: {p}!',
      stich: 'Der kommt in meine Schatzkiste!',
      fort: 'Wir streichen die Segel.',
      verloren: 'Über die Planke mit diesen Karten!',
      gwonnen: 'Beute gemacht, Mannschaft!'
    },
    viktor: {
      start: 'Sie haben heute schon einmal gewattet. Ihre Finger verraten es.',
      geh: '{p}. Elementar.',
      stich: 'Kombiniere: Der Stich gehört uns.',
      fort: 'Die Spur führt ins Leere. Wir gehen.',
      verloren: 'Ein Rätsel, das ich noch lösen werde.'
    },
    yuki: {
      geh: 'sudo erhöhen {p}',
      stich: 'Gehackt. Meiner.',
      verloren: 'Bug im Kartenstapel. Eindeutig.',
      start: 'Karten aus Papier? Wie retro.',
      halt: 'Zugriff verweigert. Wir halten.'
    },
    aylin: { geh: '{p}. Schau mir ruhig in die Augen.', stich: 'Versteinert, was?', halt: 'Steinhart gehalten.', maxi: 'Selbst der König erstarrt.' },
    karl: {
      geh: '{p}! Es steckt Strom drin!',
      stich: 'ES LEBT! Und es ist meiner.',
      verloren: 'Mir ist gerade eine Naht gerissen.',
      start: 'Meine linke Hand kann watten. Die rechte lernt noch.'
    },
    paul: {
      geh: 'Jekyll sagt nein. Hyde sagt {p}!',
      fort: 'Diesmal hat Jekyll gewonnen. Wir gehen.',
      stich: 'Der andere in mir jubelt.',
      verloren: 'Einer von uns beiden ist schuld. Ich verrate nicht, wer.'
    },
    igor: {
      geh: '{p}. Der Berg bewegt sich.',
      halt: 'Der Bambus biegt sich, er bricht nicht.',
      stich: 'Ein Schlag. Ein Stich.',
      verloren: 'Auch der Affe fällt einmal vom Baum.'
    },
    kern: {
      geh: '{p}. Der Grenznutzen stimmt.',
      fort: 'Versunkene Kosten sind versunken. Wir gehen.',
      start: 'Heute üben wir Spieltheorie, praktischer Teil.',
      verloren: 'Das war ein Marktversagen.',
      lob: 'Sehr gute Kooperation, {n}. Kein Trittbrettfahren.'
    },
    falk: {
      geh: '{p}. Das ist statistisch signifikant.',
      fort: 'Der p-Wert reicht nicht. Wir gehen.',
      start: 'Stichprobe von fünf Karten, das muss genügen.',
      verloren: 'Ein Ausreißer. Den nehme ich aus dem Datensatz.',
      maschine: 'Maschine! Das ist kein Zufall mehr. Doch, eigentlich schon.'
    },
    jonas: { geh: '{p}! Mit Hebel!', verloren: 'Buchverlust. Nur ein Buchverlust.', stich: 'Rendite!', fort: 'Position geschlossen.' },
    susi: {
      start: 'Keine Fotos bitte. Na gut, eins.',
      geh: '{p}! Das gibt Schlagzeilen!',
      stich: 'Und der Preis geht an: mich!',
      verloren: 'Mein Manager klärt das.'
    },
    leo: {
      start: 'Ein Wirtshaus, vier Fremde, ein Stapel Karten. So fängt es immer an.',
      geh: 'Kapitel {p}: Es wird ernst.',
      stich: 'Der Mörder war der Gärtner. Der Stich ist meiner.',
      verloren: 'Eine Wendung, die ich nicht kommen sah.'
    },
    gerda: {
      start: 'Ich hab Kuchen dabei. Wer verliert, spült ab.',
      geh: 'Kinder, {p}! Traut ihr euch?',
      maxi: 'Der fesche König! Mein Liebling.',
      verloren: 'Ich hab die Brille nicht auf gehabt.'
    },
    otto: {
      start: 'Es wird doch nicht um viel gehen, oder?',
      geh: 'Ich trau mich. {p}. Oje.',
      fort: 'Mir wird ganz anders. Wir gehen.',
      halt: 'Ich halte. Bitte schau keiner auf meine Hände.'
    },
    kalle: {
      start: 'Mein Stuhl, mein Krug, mein Spiel.',
      geh: '{p}! So wird das hier seit dreißig Jahren gemacht!',
      halt: 'Kalle geht nie. Nie!',
      bummerl: 'Dreißig Jahre, und dann kommst du daher. Prost.'
    },
    sina: { geh: '{p}. Ihr habt drei Sekunden.', halt: 'Einkalkuliert. Gehalten.', verloren: 'Das korrigiere ich.' },
    aurelio: {
      start: 'Amore, heute gewinnen wir zusammen.',
      geh: '{p}! Mit Leidenschaft!',
      lob: 'Blanche, sieh nur, wie {n} spielt!',
      verloren: 'Mein Herz bricht. Mein Geldbeutel auch.'
    },
    blanche: { geh: '{p}. Es zieht kalt herein, nicht wahr?', stich: 'Eisig, aber meiner.', verloren: 'Ich friere gerade innerlich.' },
    magnus: {
      start: 'Der Wattkönig hat Platz genommen.',
      geh: '{p}. Kniet nieder.',
      maxi: 'Der Maxi trägt mein Gesicht. Natürlich.',
      bummerl: 'Die Krone wackelt. Sie fällt aber nicht.'
    }
  };
  const RESI = {
    sieg: [
      'So, eine Runde für die Sieger! Zahlt wird da drüben.',
      'Vier Halbe, frisch gezapft. Sauber gspuit!',
      'Prost, die Herrschaften! Die Rechnung kriegen die anderen.'
    ],
    pech: ['Die Runde geht auf euch, gell? Macht nix.', 'Bummerl! Da hilft nur eine Brezn.', 'Ich schreib’s an. Nächstes Mal gewinnt ihr.']
  };
  /* Absprache: was einer seinem Partner klar sagt. z: {w: Stiche, r: Rat, f: Frage} wie in watten.js */
  const WORT = {
      nix: 'Ich habe nichts.',
      viell: 'Vielleicht mache ich einen Stich.',
      eins: 'Einen Stich mache ich sicher.',
      zwei: 'Ich mache zwei Stiche!'
    },
    RAT = { geh: 'Gehen wir lieber.', bleib: 'Bleiben wir!', auf: 'Erhöhen wir!' };
  const sag = z => (z.f ? 'Was hast du?' : [WORT[z.w], RAT[z.r]].filter(Boolean).join(' '));
  const last = {},
    pick = (k, l) => {
      let i = Math.floor(Math.random() * l.length);
      if (l.length > 1 && i === last[k]) i = (i + 1) % l.length;
      last[k] = i;
      return l[i];
    };
  const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => (o && o[k] !== undefined ? o[k] : '')),
    cap = t => (t ? t[0].toUpperCase() + t.slice(1) : t);
  function line(id, kind, o) {
    const own = OWN[id] && OWN[id][kind],
      a = (T[kind] || {})[(root.Talk && root.Talk.ARCH[id]) || 'warm'],
      l = own && Math.random() < 0.6 ? own.split('/') : a ? a.split('/') : own ? own.split('/') : null;
    return l ? cap(fill(pick(id + kind, l), o)).trim() : null;
  }
  const BAD =
    /poker|pot\b|pots\b|flop|turn\b|river|blind|fold|raise|\bcall|check|all-?in|\bass\b|\basse|pärchen|\bpaar\b|flush|straße|drilling|vierling|full house|showdown|\bhand\b|hände spiel|\bpik\b|karo\b|kreuz|dame\b|damen\b|bube|bluff|outs\b|odds|dealer|tilt|einkauf|gemeinschaftskarten/i;
  const clean = t => (t && !BAD.test(t) ? t : null); // Satz aus dem Pokerspiel, der auch hier passt
  const social = (id, kind, o) => {
    if (!root.Talk) return null;
    for (let k = 0; k < 6; k++) {
      const t = clean(root.Talk.social(id, kind, o));
      if (t) return t;
    }
    return null;
  };
  const resi = k => pick('resi' + k, RESI[k]);
  root.Watttalk = { sag, line, social, clean, resi, T, OWN };
})(typeof globalThis !== 'undefined' ? globalThis : this);
