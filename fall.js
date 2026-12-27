/* Die Spur: ein Rätsel in zwölf Stationen von Bot zu Bot, solange die geheime Runde noch zu ist. Kennt keine Anzeige (die steht in ui/19_fall.js).
   An jeder Station gibt es ein Rätsel. Wer es löst, weiß, wen er am Tisch fragen muss. Der Richtige erzählt etwas, gibt ein Stück von einem zerrissenen Bild und das nächste Rätsel.
   Regel: Was am Ende herauskommt, erfährt man nur hier und nur Stück für Stück. Namen der Gäste von unten fallen nie. Die beiden echten Dozenten wissen von nichts.
   Stand: life.fall = { n: gelöste Stationen, f: falsche Fragen an dieser Station, t: Tag, an dem sie begann, b: 1 Bedingung gehört, 2 erfüllt, z: Ende gesehen } */
(function (root) {
  'use strict';
  /* wer: diese Figur muss gefragt werden. raetsel, tipp: wie man auf sie kommt. frage: dein Spruch in der Leiste.
     bed: sieg = erst eine Hand gewinnen, dunkel = nur abends und nachts. erst: was sie sagt, solange das nicht erfüllt ist */
  const STATION = [
    {
      wer: 'lisa',
      raetsel: 'Frag die, die immer mitgeht. Sie war morgens als Erste da.',
      tipp: ['Sie arbeitet im Café um die Ecke.', 'Vier Buchstaben, und sie steigt fast nie aus.'],
      frage: 'Woher kommt die Rose?',
      antwort: [
        'Die Rose? Die lag morgens auf meinem Platz. Ohne Karte. Dabei war über Nacht abgeschlossen!',
        'Den Zettel unter deinen Karten hab ich geschrieben. Laut fragen trau ich mich nicht.',
        'Geh zu dem, der früher jede Nacht auf einem Turm saß. Er schläft immer noch nicht. Er redet nur nicht gern.'
      ],
      notiz: 'Morgens lag eine Rose im Club. Über Nacht war abgeschlossen.'
    },
    {
      wer: 'rolf',
      raetsel: 'Er saß früher jede Nacht auf einem Turm. Und er redet nicht gern.',
      tipp: ['Er war Leuchtturmwärter.', 'Am Tisch sagt er meistens nur ein Wort.'],
      frage: 'Was hörst du nachts?',
      antwort: ['Schritte.', 'Unten.', 'Der Vogel weiß mehr.'],
      notiz: 'Nachts sind Schritte zu hören. Von unten.'
    },
    {
      wer: 'clara',
      raetsel: 'Der Vogel weiß mehr. Aber wem gehört er?',
      tipp: ['Der Vogel führt ein Logbuch und lügt wie gedruckt.', 'Auf Schiffen sitzt so ein Vogel gern auf der Schulter.'],
      frage: 'Was plappert dein Papagei da?',
      antwort: [
        'Seit Tagen schreit er eine Zahl! DREISSIG! DREISSIG! Von mir hat er das nicht, Landratte!',
        'Und dann flüstert er: „Noch eine Treppe.“ Da stellen sich mir die Barthaare auf. Und ich hab gar keine!',
        'Zahlen sind nichts für mich. Frag die, die ausrechnet, welche Kasse im Supermarkt am schnellsten ist.'
      ],
      notiz: 'Der Papagei sagt: „Dreißig. Noch eine Treppe.“'
    },
    {
      wer: 'nina',
      raetsel: 'Sie rechnet aus, welche Kasse im Supermarkt am schnellsten ist.',
      tipp: ['Sie studiert Informatik.', 'Bei ihr ist jeder Call eine Rechnung.'],
      frage: 'Was bedeutet die Dreißig?',
      antwort: [
        'Dreißig Stufen hat unsere Treppe. So steht es auf dem Plan an der Wand.',
        'Ich habe nachgezählt. Es sind sechzig. Die zweite Hälfte geht nach unten, und niemand spricht darüber.',
        'Den echten Bauplan bekommst du nur von jemandem, für den unser Club schon Geschichte ist.'
      ],
      notiz: 'Die Treppe hat nicht dreißig Stufen, sondern sechzig.'
    },
    {
      wer: 'yuki',
      raetsel: 'Für sie ist unser Club schon Geschichte.',
      tipp: ['Sie findet Türklinken romantisch.', 'Sie kommt aus dem Jahr 2184.'],
      frage: 'Kommst du an den alten Bauplan?',
      antwort: [
        'Schon passiert. Bauplan von damals: ein Keller. Abrissplan aus meiner Zeit: ZWEI Keller.',
        'Der untere ist rot übermalt. Nur ein Wort kann man noch lesen: „Mitternacht“.',
        'Das Rot ist seltsam. Frag jemanden, der sich mit Rot auskennt. Seit 583 Jahren.'
      ],
      notiz: 'Es gibt zwei Keller. Der untere ist auf dem Plan rot übermalt.'
    },
    {
      wer: 'max',
      raetsel: 'Er kennt sich mit Rot aus. Seit 583 Jahren.',
      tipp: ['Inzwischen trinkt er Tomatensaft.', 'Er wurde noch nie fotografiert und schläft in einer Kiste.'],
      frage: 'Was ist das für ein Rot?',
      bed: 'dunkel',
      erst: 'Bei Tageslicht spreche ich nicht über so etwas. Frag mich nach 18 Uhr noch einmal.',
      antwort: [
        'Kerzenwachs, mein Freund. Und es ist frisch. Dort unten brennt jede Nacht Licht.',
        'Ich stand einmal vor der Tür. Dahinter hat jemand gelacht. Da bin ich wieder gegangen. ICH.',
        'Einer von uns war drin. Und einer von uns nicht. Es ist derselbe.'
      ],
      notiz: 'Unten brennt jede Nacht Licht. Selbst der Graf geht nicht hinein.'
    },
    {
      wer: 'paul',
      raetsel: 'Einer war drin, einer nicht, und es ist derselbe.',
      tipp: ['Sie teilen sich einen Stuhl.', 'Ein vornehmer Arzt mit einem kleinen Laborunfall.'],
      frage: 'Wer von euch war da unten?',
      antwort: [
        'Ich war niemals dort! … ICH WAR DORT!',
        'Ein Tisch. Sechs Stühle. Auf jedem liegt etwas, damit sich keiner falsch hinsetzt. Rose, Koffer, Kelle, Kerze, Kranz.',
        'DEN SECHSTEN STUHL SCHAU ICH NICHT AN! Frag die, die sonst keiner anschaut.'
      ],
      notiz: 'Unten steht ein Tisch mit sechs Stühlen. Auf jedem liegt etwas.'
    },
    {
      wer: 'aylin',
      raetsel: 'Sie schaut sonst keiner an. Aus gutem Grund.',
      tipp: ['Wer es doch tut, steht danach in ihrem Garten.', 'Ihre Frisur hat Namen. Nur Gisela hört nicht.'],
      frage: 'Was liegt auf dem sechsten Stuhl?',
      bed: 'sieg',
      erst: 'Erst will ich sehen, ob du es wert bist. Gewinn eine Hand, dann frag noch einmal.',
      antwort: [
        'Ein Spiegel. Deshalb habe ich mich nicht hingesetzt.',
        'Wer hineinsieht, weiß, wer dort Platz nimmt. Mehr sage ich nicht.',
        'Fünf Dinge und ein Spiegel. Such dir jemanden, der aus so etwas Schlüsse zieht. Er weiß auch, was du gefrühstückt hast.'
      ],
      notiz: 'Auf dem sechsten Stuhl liegt ein Spiegel.'
    },
    {
      wer: 'viktor',
      raetsel: 'Er zieht aus allem Schlüsse. Sogar aus deinem Frühstück.',
      tipp: ['Das macht er beruflich.', 'Er wohnt in der Baker Street.'],
      frage: 'Was schließen Sie daraus?',
      antwort: [
        'Sechs Dinge, sechs Besitzer. Keiner von ihnen steht auf unserer Gästeliste. Sie kommen, wenn oben das Licht ausgeht.',
        'Der Zettel war übrigens von Lisa. Den Kakaofleck erkenne ich überall.',
        'Fehlt nur der Schlüssel. Den versteckt man am besten bei jemandem, dem niemand ein Wort glaubt.'
      ],
      notiz: 'Sechs Gäste, die auf keiner Liste stehen. Sie kommen, wenn oben das Licht ausgeht.'
    },
    {
      wer: 'heidi',
      raetsel: 'Ihm glaubt niemand ein Wort.',
      tipp: ['Er nennt sich den ehrlichsten Mann der Welt.', 'Er ist auf einer Kanonenkugel geritten.'],
      frage: 'Haben Sie den Schlüssel?',
      antwort: [
        'Auf dem Mond! Gleich neben meiner Axt! … Sie glauben mir nicht. Klug.',
        'Gut, einmal im Leben die Wahrheit: Es gibt keinen Schlüssel. Die Tür geht auf, wenn oben keiner mehr übrig ist, der Sie schlägt.',
        'Das weiß ich von einer Dame, die jede Woche einen anderen Beruf hat. Letzte Woche war sie Floristin.'
      ],
      notiz: 'Es gibt keinen Schlüssel. Die Tür geht auf, wenn oben keiner mehr übrig ist.'
    },
    {
      wer: 'vera',
      raetsel: 'Sie hat jede Woche einen anderen Beruf. Letzte Woche verkaufte sie Blumen.',
      tipp: ['Wer sie fragt, bekommt jedes Mal eine andere Antwort.', 'Eiskalt, und ihre Lieblingshand verrät sie nicht.'],
      frage: 'Die Rose war von dir, oder?',
      bed: 'sieg',
      erst: 'Hier hören zu viele zu. Gewinn eine Hand. Dann schauen alle auf dich und keiner auf mich.',
      antwort: [
        'Du hast lange gebraucht. Ja. Ich habe sie von unten mitgebracht. Als Beweis.',
        'Ich habe dort gespielt. Einen Abend. Frag nicht, gegen wen. Und frag nicht, wie viel.',
        'Danach hat jemand die Treppe zugemauert. Er sitzt seit 1974 hier und tut so, als wüsste er von nichts.'
      ],
      notiz: 'Vera war unten und hat verloren. Danach wurde die Treppe zugemauert.'
    },
    {
      wer: 'hans',
      raetsel: 'Er sitzt seit 1974 hier und tut so, als wüsste er von nichts.',
      tipp: ['Er hat dir alles beigebracht, was du kannst.', 'Ein alter Fuchs.'],
      frage: 'Warum hast du die Treppe zugemauert?',
      antwort: [
        'So. Du hast also alle Stücke. Das hat vor dir noch keiner geschafft.',
        'Ja. Unter unserem Club ist noch einer. Da sitzen die, gegen die ich dich nicht spielen lassen wollte. Noch nicht.',
        'Schlag oben alle. Auch den mit den Diamanten, und auch die, die danach kommen. Dann reiße ich die Mauer selbst ein.',
        'Und jetzt kein Wort zu den anderen. Hier, die Mütze hast du dir verdient.'
      ],
      notiz: 'Unter dem Club ist noch einer. Schlag ich oben alle, reißt Hans die Mauer ein.',
      // Wer erst nach dem Umbau fertig wird, kennt das Ergebnis schon
      spaet: [
        'So. Du hast also alle Stücke. Und das, obwohl du längst selbst unten warst!',
        'Ja, ich hab sie zugemauert. Ich wollte nicht, dass du gegen die da unten spielst. Hat ja prima geklappt.',
        'Und jetzt kein Wort zu den anderen. Hier, die Mütze hast du dir verdient.'
      ],
      spaetNotiz: 'Hans hat die Treppe zugemauert, damit ich nicht gegen die da unten spiele.'
    }
  ];
  const PREIS = 'spuernase',
    FRACK = 'frack', // gibt es nur hier, für alle zwölf Stücke
    TRUHEN = 2;
  // Hans übergibt den Frack, auch nachträglich an alle, die schon fertig waren
  const UEBERGABE = [
    'Warte. Eins hab ich dir noch nicht gegeben.',
    'Den Frack hier. Den trug ich in der Nacht, als ich die Treppe zugemauert habe. Im Frack, ja. Stil muss sein.',
    'Mir geht er nicht mehr zu. Dir steht er sicher besser. Und schau an die Uhrkette, da hängt noch was für dich.'
  ];
  // Der Falsche gefragt: Ausreden nach Art der Figur (Talk.ARCH). {f} ist nie nötig, die Sätze passen auf jede Frage
  const AUSREDE = {
    warm: [
      'Davon weiß ich nichts. Willst du dafür was Süßes?',
      'Ich? Nein! Frag lieber jemand anderen.',
      'Oh, das klingt spannend! Erzählst du es mir, wenn du es weißt?'
    ],
    cocky: ['Seh ich aus wie die Auskunft?', 'Keine Ahnung. Und wenn, würde es dich was kosten!', 'Falsche Adresse. Richtiger Stuhl zum Verlieren.'],
    cool: ['Nein.', 'Falsche Person.', 'Ich war es nicht.'],
    clever: [
      'Eine gute Frage. Nur an den Falschen gestellt.',
      'Denk noch einmal über den Hinweis nach.',
      'Dazu fehlen mir die Fakten. Dir offenbar auch.'
    ],
    royal: ['Man fragt nicht. Man lässt fragen.', 'Damit beschäftigt sich mein Personal.', 'Wie kommst du ausgerechnet auf mich?'],
    falk: ['Stichprobe: null. Dazu sage ich nichts.', 'Meine Nullhypothese: Ich weiß von nichts.'],
    kern: ['Dafür fehlt mir die Kontrollgruppe.', 'Korrelation! Vielleicht. Fragen Sie jemand anderen.']
  };
  const an = (life, tag) => life.fall || (life.fall = { n: 0, f: 0, t: tag });
  const fertig = f => !!f && f.n >= STATION.length;
  const station = f => (f && !fertig(f) ? STATION[f.n] : null);
  // Tipps gibt es nach falschen Fragen und wenn der Tag gewechselt hat
  function tipps(f, tag) {
    const s = station(f);
    if (!s) return [];
    const tage = Math.max(0, Math.round((Date.parse(tag) - Date.parse(f.t || tag)) / 864e5));
    return s.tipp.slice(0, Math.min(2, (f.f >= 3 ? 2 : f.f >= 1 ? 1 : 0) + tage));
  }
  const dunkel = std => std >= 18 || std < 7;
  /* Du fragst id. Liefert { art: 'richtig', s, neu } | { art: 'erst', text } | { art: 'falsch', text } und schreibt den Stand fort */
  function frag(life, id, { tag, std, typ }, r = Math.random) {
    const f = life.fall,
      s = station(f);
    if (!s) return null;
    if (id !== s.wer) {
      f.f = (f.f || 0) + 1;
      const l = AUSREDE[id] || AUSREDE[typ] || AUSREDE.warm;
      return { art: 'falsch', text: l[Math.floor(r() * l.length)] };
    }
    if ((s.bed === 'dunkel' && !dunkel(std)) || (s.bed === 'sieg' && f.b !== 2)) {
      f.b = f.b || 1;
      return { art: 'erst', text: s.erst };
    }
    f.n++;
    f.f = 0;
    f.t = tag;
    delete f.b;
    return { art: 'richtig', s, neu: f.n - 1, ende: fertig(f) };
  }
  // Nach jeder Hand: Hast du gewonnen, während die richtige Figur dabeisaß und schon gefragt wurde?
  function sieg(life, ids) {
    const f = life.fall,
      s = station(f);
    if (!s || s.bed !== 'sieg' || f.b !== 1 || !ids.includes(s.wer)) return false;
    f.b = 2;
    return true;
  }
  // Ab wann das Notizbuch auftaucht: Level 15 oder zwei besiegte Bosse der Story. Wer schon ein Stück gefunden hat, behält es
  const AB = { level: 15, bosse: 2 },
    reif = (level, bosse, f) => level >= AB.level || bosse >= AB.bosse || !!(f && f.n > 0);
  const api = { AB, reif, STATION, AUSREDE, PREIS, FRACK, TRUHEN, UEBERGABE, an, fertig, station, tipps, frag, sieg, dunkel };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Fall = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
