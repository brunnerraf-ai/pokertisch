/* Trinkpausen: Bei einem bestimmten Konto erinnern die Bots ab und zu ans Wassertrinken. Alle anderen Spieler hören davon nichts.
   Der Name steht hier absichtlich nicht im Klartext, nur seine Prüfsumme (KONTO). Kennt keine Anzeige, die ist in 20_wasser.js.
   Stand st = {at: ab wann der nächste Satz fällig ist, wer: [wer zuletzt dran war]}. {n} = Spielerin, {a} = wer gerade erinnert hat */
(function (root) {
  'use strict';
  const KONTO = [2155711388],
    VON = 7 * 6e4, // Abstand: 7 bis 12 Minuten Spielzeit
    BIS = 12 * 6e4,
    ANFANG = 2 * 6e4; // nach dem Öffnen erst einmal in Ruhe ankommen
  const summe = t => {
    let h = 2166136261;
    for (const c of String(t || '')
      .trim()
      .toLowerCase())
      h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
    return h;
  };
  const gilt = name => KONTO.includes(summe(name));
  const SATZ = {
    lisa: 'Ich stell dir ein Glas Wasser hin, {n}. Geht aufs Haus./{n}, dein Wasserglas ist noch ganz voll. Ich seh das!/Vier Teller kann ich tragen. Und für dich noch ein Wasser.',
    emma: 'Ihr Menschen besteht zum Großteil aus Wasser. Bitte nachfüllen, {n}!/Auf Blorx trinken wir Wasser durch die Ohren. Du darfst den Mund nehmen, {n}./Meine Messung sagt: {n} braucht Wasser. Das Messgerät ist ein Toaster.',
    karl: '{n} Wasser trinken. Frank auch. Frank rostet dann, aber egal./Feuer schlecht. Wasser gut. {n} nimmt Wasser./Frank hat Wasser für {n} geholt. Glas kaputt. Frank holt neues.',
    gerda:
      'Kindchen, trinkst du auch genug? Wasser, meine ich, {n}./{n}, erst ein Glas Wasser. Dann gibt es Pflaumenkuchen./Weißt du, was jung hält, {n}? Wasser und gute Gesellschaft.',
    kalle: 'Bier haben wir drei Sorten. Für {n} erst mal ein Wasser./Leitungswasser ist gratis, {n}. Da bin ich großzügig.',
    otto: '{n}, hast du heute schon Wasser getrunken? Ich mach mir da Sorgen./Zu wenig Wasser macht Kopfweh. Hab ich gelesen. Dreimal. Trink was, {n}!/Wasser, {n}! Aber kleine Schlucke. Man kann sich verschlucken!',
    chris:
      'Ich trinke Wasser wie ein Profi. Mach’s mir nach, {n}./Weltmeister im Wassertrinken, 2019. Jetzt du, {n}!/Was trinken Sieger, {n}? Wasser. Ich muss es ja wissen.',
    toni: 'Kurze Durchsage vom DJ: {n}, trink mal was!/Achtung, {n}, gleich kommt der Drop! Also ein Wassertropfen. Trink!/Ich hab Kaffee ins Müsli gekippt. Nimm du lieber Wasser, {n}.',
    jonas:
      'Wasser trinken ist die beste Anlage, {n}. Null Risiko!/Mein Tipp des Tages, {n}: In Wasser investieren. Glas auf, Wasser rein!/Sonst verkaufe ich Wasser nur im Abo. Für {n} heute gratis.',
    willi:
      'Sogar mein Pferd trinkt mehr als du, {n}. Und das ist ein Fahrrad./In der Wüste zählt nur eins, {n}: Wasser!/Howdy, {n}! Feldflasche auf, Wasser rein, Prost!',
    bruno:
      '{n}! TRINK! WASSER! … Bitte./Ich reg mich nicht auf! Ich will nur, dass {n} was TRINKT!/Wasser kühlt runter, sagen mir alle. Nimm auch eins, {n}!',
    ines: 'Ich habe den Regen erfunden, {n}. Jetzt trink auch was davon!/Beim Olymp, {n}! Ein Glas Wasser, sonst donnert es!/Poseidon lässt grüßen. Du sollst mehr Wasser trinken, {n}.',
    susi: 'Schlagzeile des Tages: {n} trinkt zu wenig Wasser!/Schatz, ohne Wasser kein Auftritt. Trink was, {n}!/Mein neuester Skandal: Ich trinke stilles Wasser. Du auch, {n}?',
    clara:
      'Wasser, so weit das Auge reicht, und {n} trinkt keins? Meuterei!/Rum ist für Piraten, {n}. Du nimmst Wasser. Befehl vom Käpt’n!/Der Papagei ruft seit heute früh nur „Wasser“. Er meint dich, {n}.',
    heidi:
      'Ich trank einst einen ganzen See leer. Dir reicht ein Glas Wasser, {n}./Auf meiner Kanonenkugel gab es kein Wasser. Hier schon, {n}!/Mit diesem Strohhalm trank ich die Donau aus. Nimm ihn für dein Wasser, {n}.',
    rolf: 'Wasser, {n}./Ebbe im Glas, {n}?/Vierzig Jahre am Wasser. Trink welches, {n}.',
    vera: 'Dein Wasserglas ist noch voll, {n}. Das ist kein Kompliment./Rosen brauchen Wasser. Du auch, {n}./Ich sage es nur einmal, {n}. Trink etwas.',
    igor: 'Ein volles Glas löscht keinen Durst, {n}. Trink./Der Fluss fragt nicht, ob er Durst hat. Trink, {n}./Atme. Trink einen Schluck Wasser. Dann spiel, {n}.',
    ben: 'Erinnerung für {n}: Wasser nachfüllen. Wiederholung folgt./Ich darf kein Wasser. Kurzschluss. Trink bitte für mich mit, {n}./Füllstand von {n}: unbekannt. Vorschlag: ein Glas Wasser.',
    aylin:
      'Hilde und Gisela sind sich endlich einig: {n} soll Wasser trinken./Trink einen Schluck, {n}. Ich schaue auch nicht hin./Meine Schlangen zischen schon. Das heißt: Wasser für {n}.',
    nina: 'Ich hab’s durchgerechnet, {n}: Ein Glas Wasser lohnt sich immer./Ein Glas Wasser ist unendlich viel mehr als keins, {n}. Also los!/Gleichung des Tages: {n} plus Wasser gleich besser.',
    viktor:
      'Das Glas ist unberührt, {n}. Der Fall ist klar: Du trinkst zu wenig./Wer scharf denkt, muss auch trinken, {n}. Wasser, versteht sich./Kein einziger Abdruck am Wasserglas. Sehr verdächtig, {n}.',
    fatima:
      'Mein Uhrwerk sagt: Zeit für ein Glas Wasser, {n}./Tick, tack, {n}. Wann war dein letzter Schluck Wasser?/Das ist ausnahmsweise keine Falle, {n}. Nur ein Glas Wasser.',
    hans: 'Mein Arzt sagt, ich soll mehr trinken. Er meint Wasser. Du auch, {n}!/Früher mussten wir zum Brunnen, {n}. Du hast einen Wasserhahn. Nutz ihn!/Auf dein Wohl, {n}! Mit Wasser, versteht sich.',
    leo: 'Kapitel eins: {n} greift endlich zum Wasserglas. Spannend!/Das Wasser ist sauber, {n}. Ehrenwort. Ich schreibe nur über Gift./Die Heldin trinkt jetzt einen Schluck Wasser. Die Heldin bist du, {n}.',
    falk: 'Die Stichprobe ist klein, {n}. Das Wasserglas hoffentlich nicht./Nullhypothese: {n} hat genug Wasser getrunken. Ich würde das gern testen./Ein Glas Wasser, {n}? Das Konfidenzintervall sagt: ein bis zwei.',
    kern: 'Leitungswasser kostet fast nichts, {n}. Da lohnt sich die Nachfrage./Der Grenznutzen vom ersten Glas Wasser ist enorm, {n}./Alles andere gleich, {n}: Mit Wasser denkt es sich besser.',
    yuki: 'Ihr habt Wasser aus der WAND! Einfach so! Trink das, {n}!/In 2184 gibt es ein Denkmal fürs Wassertrinken. Mit deinem Namen, {n}!/Update verfügbar für {n}: ein Glas Wasser. Jetzt installieren?',
    paul: 'Ein Glas Wasser, {n}? … SOFORT! … Verzeihung./Wir sind uns selten einig. Aber {n} soll Wasser trinken. JAWOHL!/Heute kein Trank aus dem Labor, {n}. Nur Wasser. LEIDER!',
    sophia:
      'Der Nil hat genug für alle, {n}. Nimm einen Schluck./Gebadet wird in Milch, {n}. Getrunken wird Wasser./Mir bringt man das Wasser. Du darfst selbst gehen, {n}.',
    sina: 'Ich habe dir ein Glas Wasser besorgt, {n}. Frag nicht, woher./Das Einzige, was ich nie stehle, ist Wasser. Nimm dir welches, {n}.',
    aurelio: 'Ich hab’s versucht: Gold kann man nicht trinken. Nimm Wasser, {n}./Wasser, {n}! Glänzt auch. Und schmeckt besser als Münzen.',
    blanche: 'Champagner kann jeder, {n}. Wasser hat Klasse./Ein Glas Wasser, {n}. Mit Haltung, bitte.',
    magnus: 'Mein Butler bringt dir ein Wasser, {n}. Gewöhn dich nicht daran./Man kann alles kaufen, {n}. Trinken musst du dein Wasser selbst.',
    max: 'Ich bevorzuge Tomatensaft. Dir empfehle ich Wasser, {n}./Ich bin 583, {n}. Regelmäßig trinken hilft. Bei dir bitte Wasser.',
    caesar: 'Cäsar baute Aquädukte. Damit {n} Wasser trinkt!/Cäsar kam, sah und trank ein Glas Wasser. Jetzt {n}!',
    capot: 'Mama sagt: Erst Wasser, dann Geschäfte. Hör auf Mama, {n}./Blumen ohne Wasser lassen den Kopf hängen, {n}. Also trink was.',
    casanova: 'Für dich, {n}: frisches Quellwasser. Champagner kann jeder!/In Venedig ist überall Wasser, {n}. Getrunken wird es aus dem Glas.',
    baba: 'Im Kessel ist heute nur Wasser, {n}. Großes Hexenehrenwort!/Ich bin dreihundert, {n}. Weißt du, warum? Quellwasser!',
    raisputin: 'Trink, {n}. Es ist Wasser. Diesmal wirklich./Ich blinzle erst wieder, wenn du Wasser getrunken hast, {n}.',
    dg: 'Das Original würde jetzt sagen: Trink ein Glas Wasser, {n}!/Ich bin nur ein Doppelgänger. Aber dein Wasser ist echt, {n}. Trink!/Ich soll dir ausrichten, {n}: genug Wasser trinken!'
  };
  // Wer keine eigenen Sätze hat, spricht nach Art der Figur (ARCH in talk.js)
  const ART = {
    warm: 'Trinkst du auch genug Wasser, {n}?/Komm, {n}, ein Schluck Wasser geht immer.',
    cocky: 'Wer gewinnen will, trinkt Wasser. Hörst du, {n}?/{n}, mein Glas Wasser ist schon leer. Und deins?',
    cool: 'Wasser nicht vergessen, {n}./Trink einen Schluck Wasser, {n}.',
    clever: 'Kluge Köpfe trinken Wasser, {n}./Ohne Wasser denkt es sich schlecht, {n}.',
    royal: 'Ein Glas Wasser für {n}, wenn ich bitten darf./{n}, man trinke Wasser. Und zwar jetzt.'
  };
  // Manchmal stimmt ein zweiter zu
  const ECHO = 'Hör auf {a}, {n}!/Da hat {a} recht, {n}. Prost!/Ich trink eins mit, {n}. Prost, Wasser!/Stimmt. Ich hol mir auch gleich eins.'.split(
    '/'
  );
  // Schatten sagen nichts: Das nähme ihnen das Unheimliche
  const stumm = id => /^sch_|^schatten$/.test(id);
  const saetze = (id, art) => (/^dg_/.test(id) ? SATZ.dg : SATZ[id] || ART[art] || ART.warm).split('/');
  const danach = (now, rnd) => now + VON + rnd() * (BIS - VON);
  /* Ist jemand dran? ids: Bots am Tisch, art: id -> Sprechweise. Ändert st. Liefert {id, text, echo: id oder ''} oder nichts */
  function dran(st, now, ids, art, rnd = Math.random) {
    if (!st.at) st.at = now + ANFANG;
    const l = ids.filter(id => !stumm(id));
    if (now < st.at || !l.length) return null;
    const wer = st.wer || [],
      frei = l.filter(id => !wer.includes(id)),
      id = frei.length ? frei[Math.floor(rnd() * frei.length)] : l.slice().sort((a, b) => wer.indexOf(a) - wer.indexOf(b))[0], // sonst der, bei dem es am längsten her ist
      s = saetze(id, art(id)),
      alt = (st.satz || {})[id],
      k = s.length < 2 ? 0 : alt === undefined ? Math.floor(rnd() * s.length) : (alt + 1) % s.length,
      rest = l.filter(x => x !== id);
    st.wer = wer
      .filter(x => x !== id)
      .concat(id)
      .slice(-40);
    st.satz = Object.assign({}, st.satz, { [id]: k });
    st.at = danach(now, rnd);
    return {
      id,
      text: s[k],
      echo: rest.length && rnd() < 0.3 ? rest[Math.floor(rnd() * rest.length)] : '',
      antwort: ECHO[Math.floor(rnd() * ECHO.length)]
    };
  }
  // Beim Öffnen: Was in der Pause fällig wurde, kommt nicht sofort
  const oeffnen = (st, now) => Object.assign({}, st, { at: Math.min(Math.max((st && st.at) || 0, now + ANFANG), now + BIS) });
  const fuell = (t, n, a) => t.replace(/\{n\}/g, n || 'du').replace(/\{a\}/g, a || '');
  const api = { gilt, summe, dran, oeffnen, fuell, saetze, SATZ, ART, ECHO, VON, BIS, ANFANG };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Wasser = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
