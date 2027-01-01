/* Meldungen über die Spieler für die Clubzeitung. Reine Regeln, die Anzeige ist in ui/20_presse.js.
   Jeder Spieler führt selbst Buch (life.pr, kommt mit dem Spielstand ins Konto, world_board() gibt es weiter): [Tag, Art, Wert, Zusatz]. Nie freier Text, nur Kennungen und Zahlen.
   Die Zeitung erscheint morgens: Gezählt wird, was gestern war. Darum haben alle dieselben Schlagzeilen, und wer drinsteht, bekommt ein Honorar.
   Von der geheimen Runde darf hier nie etwas stehen: Duelle nur bis Level 25. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    M = node ? require('./money.js') : root.Money,
    C = node ? require('./career.js') : root.Career;
  const TAGE = 8,
    zahl = n => Math.round(n).toLocaleString('de-DE'),
    ganz = (x, bis) => Number.isFinite(+x) && +x > 0 && Math.floor(+x) <= bis,
    tagNr = t => Date.parse(t + 'T12:00:00Z') / 864e5,
    BLATT = { 6: 'ein Full House', 7: 'einen Vierling', 8: 'einen Straight Flush', 9: 'einen Royal Flush' };
  /* Arten: gut(Wert, Zusatz) prüft, was von fremden Handys kommt, p = Punkte (ab HONORAR_AB gibt es Geld), plus = am selben Tag zusammenzählen */
  const ARTEN = {
    pot: { gut: (a, b) => ganz(a, 1e15) && ganz(b, 5000), p: (a, b) => 22 + Math.min(58, b / 5) },
    blatt: { gut: a => !!BLATT[a], p: a => ({ 6: 24, 7: 62, 8: 90, 9: 100 })[a] },
    lv: { gut: a => ganz(a, 500), p: a => (a % 10 === 0 ? 56 : a % 5 === 0 ? 42 : 26) + Math.min(20, a / 5) },
    duell: { gut: a => [5, 10, 15, 20, 25].includes(a), p: a => 40 + a },
    watt: { gut: a => ganz(a, 200), p: a => Math.min(54, 14 + a * 6), plus: 1 },
    mach: { gut: a => ganz(a, 200), p: a => Math.min(80, 48 + a * 4), plus: 1 },
    slot: { gut: a => ganz(a, 9999) && a >= 50, p: a => 30 + Math.min(50, a / 10) },
    jack: { gut: a => ganz(a, 200) && a >= 6, p: a => Math.min(72, 24 + a * 3) }, // Runden in Folge gewonnen
    wette: { gut: a => [30, 40, 100].includes(a), p: a => ({ 30: 36, 40: 52, 100: 80 })[a] }, // Pokerwette
    serie: { gut: a => ganz(a, 5000) && a >= 7, p: a => Math.min(75, 36 + a) },
    kauf: { gut: a => typeof a === 'string' && !!M.byId[a] && M.byId[a].tier > 1, p: a => (M.byId[a].tier === 3 ? 52 : 34) }
  };
  const HONORAR_AB = 30;
  const gueltig = e =>
      Array.isArray(e) && /^20\d\d-\d\d-\d\d$/.test(e[0]) && Object.prototype.hasOwnProperty.call(ARTEN, e[1]) && ARTEN[e[1]].gut(e[2], e[3]),
    punkte = e => ARTEN[e[1]].p(e[2], e[3]);
  // Fremde Meldungen: höchstens 24, nur was die Prüfung besteht
  const sauber = l =>
    Array.isArray(l)
      ? l
          .slice(-24)
          .filter(gueltig)
          .map(e => e.slice(0, 4))
      : [];
  // Eigene Meldung aufschreiben. Von jeder Art zählt am Tag nur die beste, Alte fallen heraus
  function merken(l, tag, art, a, b) {
    const neu = b === undefined ? [tag, art, a] : [tag, art, a, b],
      alt = l.filter(e => tagNr(tag) - tagNr(e[0]) < TAGE),
      i = alt.findIndex(e => e[0] === tag && e[1] === art);
    if (!gueltig(neu)) return alt;
    if (i < 0) alt.push(neu);
    else if (ARTEN[art].plus) alt[i] = [tag, art, Math.min(200, alt[i][2] + a)];
    else if (punkte(neu) > punkte(alt[i])) alt[i] = neu;
    return alt.slice(-24);
  }
  const WOTAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    wann = (e, tag) => {
      const d = tagNr(tag) - tagNr(e);
      return d === 0 ? 'heute' : d === 1 ? 'gestern' : 'am ' + WOTAG[new Date(e + 'T12:00:00Z').getUTCDay()];
    },
    gross = s => s[0].toUpperCase() + s.slice(1);
  // Gerüchte von der Theke. {n} Name, {w} wann, {W} am Satzanfang, {x} {y} Werte. Kein „er“ oder „sie“, wir kennen nur Namen
  const TEXTE = {
    pot: [
      [
        '{n} räumt {x} Chips ab',
        'Wie man hört, lag {w} so viel auf dem Tisch, dass jemand zweimal zählen musste. {y} Big Blinds in einer einzigen Hand!'
      ],
      [
        'Riesenpot für {n}',
        '{x} Chips auf einen Schlag. Zeugen berichten, der Stapel sei {w} beim Einsammeln zweimal umgefallen. Geholfen hat niemand.'
      ],
      [
        '{n} braucht größere Taschen',
        'An der Theke gibt es nur ein Thema: {x} Chips in einer Hand, und das {w}. Die Garderobe hat einen zweiten Haken freigeräumt.'
      ],
      [
        'Und dann schob {n} alles rein',
        '{W}, spät am Tisch: {y} Big Blinds lagen in der Mitte, danach lagen sie woanders. Die Verlierer wollten nicht mit uns reden.'
      ]
    ],
    blatt: [
      ['{n} zeigt {x}!', '{W} gingen die Karten auf, und am Nebentisch fiel ein Glas. Man hat sich erst entschuldigt und dann geklatscht.'],
      ['Ein Raunen im Club: {n} hat {x}', 'Wer {w} dabei war, erzählt es heute jedem. Wer nicht dabei war, auch.'],
      [
        '{n} hält {x} in der Hand',
        'Angeblich ganz ohne eine Miene zu verziehen. Die Redaktion glaubt davon nur die Karten, denn die lagen {w} offen da.'
      ]
    ],
    lv: [
      [
        '{n} ist jetzt Level {x}',
        '{W} klingelte es im Club. Auf der neuen Visitenkarte steht: {y}. Die alten Karten nimmt der Hausmeister als Untersetzer.'
      ],
      ['Level {x}! {n} steigt auf', 'Man grüßt seit {w} etwas förmlicher. Der Titel lautet jetzt {y}, das Trinkgeld soll angepasst werden.'],
      ['{n} klettert auf Level {x}', 'Von dort oben, so hört man, sehen die anderen Stapel ganz klein aus. {y} steht nun an der Tür.']
    ],
    duell: [
      ['{n} schlägt {x}', '{W}, unter vier Augen: Am Ende stand nur noch ein Stuhl gerade. Eine Revanche ist im Gespräch, aber nur auf einer Seite.'],
      ['{x} unterliegt {n}', 'Das Duell war {w} Gesprächsthema bis in die Küche. {x} spricht von Zugluft.'],
      ['Duell entschieden: {n} gewinnt', '{x} habe danach lange aus dem Fenster gesehen, heißt es. Der Club hat gar kein Fenster an dieser Stelle.']
    ],
    watt: [
      ['{n} nimmt das Wirtshaus auseinander', '{y} Watten hat {n} {w} gewonnen. Der Wirt musste den Bierdeckel umdrehen, vorn war kein Platz mehr.'],
      [
        'Beim Watten führt kein Weg an {n} vorbei',
        'Man erzählt sich von {z} an einem Tag. Am Stammtisch wird seitdem leiser geredet und genauer geschaut.'
      ]
    ],
    mach: [
      [
        'Maschine! {n} hat alle drei',
        'Alle drei Kritischen auf einmal, {w} im Wirtshaus. Es wurde geklatscht, geflucht und eine Runde Wasser bestellt.'
      ],
      ['{n} legt eine Maschine hin', 'Der Wirt hat {w} die Uhr angehalten. Wer es nicht glaubt, darf den Krug befragen, der stand daneben.']
    ],
    slot: [
      [
        'Blattgold! {n} räumt den Automaten ab',
        'Das {x}-Fache vom Einsatz, {w} im Club. Der Hausmeister fegt noch immer Goldflocken aus dem Teppich.'
      ],
      [
        '{n} zieht am Hebel, der Automat zahlt',
        'Ein Treffer mit dem {x}-Fachen vom Einsatz. Der Kasten wurde {w} danach erst einmal abgestaubt und getröstet.'
      ]
    ],
    jack: [
      [
        '{x} Siege in Folge: {n} leert die Bank',
        'Blackjack-Tisch, {w}: {x} Runden gespielt, {x} gewonnen. Die Bank hat um eine kurze Pause und ein Glas Wasser gebeten.'
      ],
      [
        '{n} zählt doch nicht etwa mit?',
        '{x} gewonnene Runden hintereinander am Blackjack-Tisch. Die Karten wurden {w} gleich zweimal nachgezählt. Alle da.'
      ]
    ],
    wette: [
      ['Pokerwette geht auf: {n} kassiert {x} zu 1', 'Drei Karten, ein Treffer. Wer {w} am Blackjack-Tisch saß, hat seitdem Ohrensausen vom Jubel.'],
      ['{x} zu 1 für {n}', 'Am Blackjack-Tisch kam {w} genau die richtige dritte Karte. Die Bank hat beim Auszahlen hörbar geseufzt.']
    ],
    serie: [
      ['{n} kommt seit {x} Tagen jeden Tag', 'Kein Tag ohne Karten. Der Stuhl hat inzwischen eine eigene Form und wird von niemandem sonst benutzt.'],
      [
        '{x} Tage am Stück: {n} geht nicht mehr heim',
        'Das ist ein Gerücht. Richtig ist: Es wird jeden Tag gespielt, und der Hausmeister grüßt schon beim Vornamen.'
      ]
    ],
    kauf: [
      ['{n} gönnt sich was', 'Man munkelt von „{x}“, Klasse {y}. Die Redaktion hat {w} nach dem Preis gefragt und sich danach hingesetzt.'],
      ['Neu an {n}: „{x}“', 'Alle haben hingesehen, keiner hat etwas gesagt, bis {w} doch jemand etwas sagte: „Teuer.“ Klasse {y}.']
    ],
    woche: [
      ['{n} hat den Pot der Woche', 'Bisher jedenfalls: {x} Chips in einer Hand, und bis Sonntag ist noch Zeit. Wer mehr holt, steht hier.'],
      ['{x} Chips für {n}', 'Das ist der größte Pot der Woche, von dem man an der Theke weiß. Die anderen rechnen noch nach.']
    ]
  };
  const wuerfel = t => {
    let h = 2166136261;
    for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
    return ((h ^ (h >>> 13)) >>> 0) % 997;
  };
  const figur = (id, x) => (x ? x(id) : id);
  function schreiben(p, e, tag, namen) {
    const [d, art, a, b] = e,
      T = TEXTE[art],
      [t, s] = T[wuerfel(p.name + d + art) % T.length],
      w = wann(d, tag),
      i = art === 'kauf' && M.byId[a],
      W = {
        x: art === 'pot' || art === 'woche' ? zahl(a) : art === 'blatt' ? BLATT[a] : art === 'duell' ? figur(a, namen) : i ? i.name : zahl(a),
        y:
          art === 'pot'
            ? zahl(b)
            : art === 'lv'
              ? C.title(a)
              : i
                ? M.TIERS[i.tier]
                : art === 'watt'
                  ? a === 1
                    ? 'Eine Partie'
                    : zahl(a) + ' Partien'
                  : '',
        z: a === 1 ? 'einem Sieg' : zahl(a) + ' Siegen'
      },
      voll = (q, X) => q.replace(/\{([nwWxyz])\}/g, (_, k) => (k === 'n' ? p.name : k === 'w' ? w : k === 'W' ? gross(w) : k === 'x' ? X : W[k])),
      kurz = typeof a === 'number' && a >= 1e6 ? (a / 1e6).toLocaleString('de-DE', { maximumFractionDigits: 1 }) + ' Mio.' : W.x;
    return { name: p.name, ich: !!p.ich, art, wert: a, bb: b, tag: d, titel: voll(t, kurz), text: voll(s, W.x) };
  }
  const beste = l => l.slice().sort((a, b) => punkte(b) - punkte(a) || (a[1] < b[1] ? -1 : 1))[0];
  /* leute: [{name, ich, pr, wk, montag}] (montag: Beginn dieser Woche). Höchstens drei Schlagzeilen, je Spieler eine.
     Erst gestern (platz 0 bis 2 mit Honorar), dann ältere, dann der größte Pot der Woche für alle, deren Handy noch nichts meldet */
  function blatt(leute, tag, montag, namen) {
    const P = leute.map(p => ({ p, pr: sauber(p.pr) })),
      abst = e => tagNr(tag) - tagNr(e[0]),
      rang = (a, b) => punkte(b.e) - punkte(a.e) || (a.p.name < b.p.name ? -1 : 1),
      wahl = f =>
        P.map(({ p, pr }) => ({ p, e: beste(pr.filter(f)) }))
          .filter(x => x.e)
          .sort(rang);
    const L = wahl(e => abst(e) === 1 && punkte(e) >= 24)
      .slice(0, 3)
      .map((x, i) => Object.assign(schreiben(x.p, x.e, tag, namen), punkte(x.e) >= HONORAR_AB ? { platz: i } : {}));
    const da = n => L.some(x => x.name === n);
    for (const x of wahl(e => abst(e) > 1 && abst(e) < TAGE && punkte(e) >= 24))
      if (L.length < 3 && !da(x.p.name)) L.push(schreiben(x.p, x.e, tag, namen));
    const w = leute.filter(p => p.wk && p.wk.k === montag && ganz(p.wk.t, 1e15) && !da(p.name)).sort((a, b) => b.wk.t - a.wk.t)[0];
    if (L.length < 3 && w) L.push(schreiben(w, [tag, 'woche', Math.floor(+w.wk.t)], tag, namen));
    const eil = wahl(e => abst(e) === 0).find(x => !x.p.ich && punkte(x.e) >= 40);
    return { liste: L, eil: eil ? schreiben(eil.p, eil.e, tag, namen) : null };
  }
  // Die Wette des Tages: den größten gemeldeten Pot eines anderen überbieten, in Big Blinds, damit sie an jedem Tisch zu schaffen ist
  const VON = 40,
    BIS = 150;
  function wette(leute, tag) {
    let b = null;
    for (const p of leute)
      if (!p.ich)
        for (const e of sauber(p.pr)) {
          const d = tagNr(tag) - tagNr(e[0]);
          if (e[1] === 'pot' && d > 0 && d < TAGE && (!b || (d === 1 && b.d > 1) || ((d === 1) === (b.d === 1) && e[3] > b.bb)))
            b = { name: p.name, bb: Math.floor(e[3]), d, wann: wann(e[0], tag) };
        }
    return b ? { z: Math.max(VON, Math.min(BIS, b.bb)), n: b.name, bb: b.bb, wann: b.wann } : { z: 50 };
  }
  // Honorar und Wette wachsen mit dem Level wie der Preis der Wochen-Rangliste, zwei Stellen genau
  const rund = n => {
      const p = 10 ** Math.max(3, Math.floor(Math.log10(n)) - 1);
      return Math.round(n / p) * p;
    },
    honorar = (c, platz) => rund(C.weekPay(c, 0).chips * [0.2, 0.12, 0.08][platz]),
    gewinn = c => rund(C.weekPay(c, 0).chips * 0.15);
  const api = { ARTEN, TEXTE, HONORAR_AB, merken, sauber, punkte, blatt, wette, honorar, gewinn };
  if (node) module.exports = api;
  else root.Presse = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
