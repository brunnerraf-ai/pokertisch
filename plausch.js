/* Nachrichten unter Freunden: Wortfilter, Sticker, Geschenke, geteilte Hände. Kennt keine Anzeige und kein Netz.
   Eine Nachricht hat eine art (text, bild, tisch, hand, chips) und einen kurzen Text t. Was von außen kommt, geht hier durch, bevor es jemand sieht:
   lesen() gibt null zurück, wenn t nicht zur art passt. Der Server (server/chat.sql) prüft Freundschaft, Länge, Tempo und Beträge */
(function (root) {
  'use strict';
  const MAX = 300,
    CHIPS = [1000, 10000, 100000, 1000000],
    SPIELE = ['holdem', 'watten', 'omaha', 'kreuz', 'bombe', 'wild', 'stirn', 'kurz', 'sieben', 'mix'];
  /* Sticker: die eigene Figur mit Gesicht und Spruch. Kennungen bleiben für immer gleich */
  const BILDER = {
    ja: ['🥳', 'Jaaa!'],
    haha: ['😂', 'Haha!'],
    cool: ['😎', 'Easy!'],
    bussi: ['😘', 'Bussi!'],
    komm: ['😈', 'Komm nur!'],
    nein: ['😱', 'Neiiin!'],
    geld: ['😭', 'Mein Geld!'],
    grr: ['😡', 'Grrr!'],
    wo: ['😴', 'Wo bleibst du?'],
    hm: ['🤔', 'Hmmm …']
  };
  /* ---------- Wortfilter ----------
     T: steckt irgendwo im Wort. G: nur als ganzes Wort (sonst träfe es auch harmlose). S: über Wortgrenzen hinweg, ohne Leerzeichen */
  const T =
      'arschloch arschlöch arschgeige arschgesicht hurensohn hurensöhn hurentochter hurenkind wichser wixer wixxer fotze schlampe missgeburt missgeburd ficken ficker fickt fickdich fickfehler drecksau dreckssau drecksack dreckssack dreckschwein drecksschwein drecksvieh scheisskerl vollidiot vollpfosten schwuchtel kanake nigger fuck asshole bitch motherfuck dickhead faggot miststück spasti fettsau hackfresse'.split(
        ' '
      ),
    G =
      'hure huren hurn nutte nutten bastard bastarde spast spasten spacko mongo mongos idiot idioten idiotin fick wixe wichse neger negers nigga niggas kanacke kanacken hitler nazi nazis nazisau cunt slut whore retard kys tranny zigeuner untermensch krüppel arsch'.split(
        ' '
      ),
    S =
      'heilhitler siegheil bringdichum töteich ichtötedich ichbringdichum verreckdoch verreckedoch gehsterben fettesau dummesau duschwein dudreckschwein leckmich'.split(
        ' '
      );
  const LEET = { 0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i', '€': 'e' },
    UML = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };
  // Kleinbuchstaben mit dem Platz jedes Buchstabens im echten Text
  function flach(t) {
    const z = [],
      p = [],
      setz = (s, i) => {
        for (const c of s) {
          z.push(c);
          p.push(i);
        }
      };
    [...t].forEach((c, i, l) => {
      if (c === '!' && !/[\p{L}]/u.test(l[i + 1] || '')) return; // Ausrufezeichen am Ende ist kein i
      const k = c.toLowerCase(),
        n = UML[k] || LEET[k] || k.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      if (/^[a-z]+$/.test(n)) setz(n, i);
    });
    return { w: z.join(''), p };
  }
  // drei und mehr gleiche Buchstaben: einmal oder doppelt gemeint
  const formen = w => (/(.)\1\1/.test(w) ? [w.replace(/(.)\1{2,}/g, '$1'), w.replace(/(.)\1{2,}/g, '$1$1')] : [w]);
  const glatt = l => l.map(x => flach(x).w),
    TT = glatt(T),
    GG = new Set(glatt(G)),
    SS = glatt(S),
    // kein Wort dieser Listen meint jemanden
    GUT = new Set(['idiotensicher', 'hurenkinder']);
  const boese = w => w && !GUT.has(w) && formen(w).some(x => GG.has(x) || TT.some(s => x.includes(s)));
  const KREUZ = '♠♥♦♣';
  function decke(z, von, bis) {
    let k = 0;
    for (let i = von; i <= bis; i++) if (/\S/.test(z[i])) z[i] = KREUZ[k++ % 4];
  }
  function sauber(text) {
    const z = [
      ...String(text === undefined || text === null ? '' : text)
        .normalize('NFC')
        .replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff\u00ad]/g, '')
        .replace(/[\u0300-\u036f]{2,}/g, '')
        .replace(/\s+/g, ' ')
        .trim()
    ].slice(0, MAX);
    // Wörter samt Satzzeichen: „A.r.s.c.h“ ist eins
    const worte = [];
    let a = -1;
    for (let i = 0; i <= z.length; i++) {
      const c = i < z.length && z[i] !== ' ';
      if (c && a < 0) a = i;
      if (!c && a >= 0) {
        worte.push([a, i - 1]);
        a = -1;
      }
    }
    for (const [von, bis] of worte) {
      const s = z.slice(von, bis + 1).join('');
      if (boese(flach(s).w) || s.split(/[-/,.;:]+/).some(x => boese(flach(x).w))) decke(z, von, bis);
    }
    // einzeln geschriebene Buchstaben: „a r s c h“
    for (let i = 0; i < worte.length; i++) {
      let j = i;
      while (j < worte.length && flach(z.slice(worte[j][0], worte[j][1] + 1).join('')).w.length === 1) j++;
      if (j - i >= 4 && boese(flach(z.slice(worte[i][0], worte[j - 1][1] + 1).join('')).w)) decke(z, worte[i][0], worte[j - 1][1]);
      i = Math.max(i, j);
    }
    // ganze Sätze
    const f = flach(z.join(''));
    for (const s of SS)
      for (let k = f.w.indexOf(s); k >= 0; k = f.w.indexOf(s, k + 1)) {
        const von = f.p[k],
          bis = f.p[k + s.length - 1],
          frei = i => i < 0 || i >= z.length || !/[\p{L}]/u.test(z[i]);
        if (/^ \S*[\p{L}\d]/u.test(z.slice(bis + 1).join('')) && s.endsWith('um')) continue; // „bring dich um 8 heim“
        if (frei(von - 1) && frei(bis + 1)) decke(z, von, bis);
      }
    return z.join('');
  }
  /* ---------- Geteilte Hand ---------- h eigene Karten, b Karten in der Mitte, g Gewinn (minus = verloren), a Spiel, n Name der Hand */
  const karten = (l, max) =>
    Array.isArray(l) && l.length <= max && l.every(c => Number.isInteger(c) && c >= 0 && c < 52) && new Set(l).size === l.length;
  function hand(o) {
    if (!o || !karten(o.h, 4) || o.h.length < 2 || !karten(o.b, 9) || !Number.isFinite(o.g)) return null;
    return {
      h: o.h.slice(),
      b: o.b.slice(),
      g: Math.max(-1e15, Math.min(1e15, Math.round(o.g))),
      a: SPIELE.includes(o.a) ? o.a : 'holdem',
      n: sauber(o.n || '').slice(0, 40)
    };
  }
  const json = t => {
    try {
      return JSON.parse(t);
    } catch (e) {
      return null;
    }
  };
  // Prüft und zerlegt, was ankommt
  function lesen(m) {
    if (!m || typeof m.t !== 'string') return null;
    if (m.art === 'text') return { art: 'text', t: sauber(m.t) };
    if (m.art === 'bild')
      return Object.prototype.hasOwnProperty.call(BILDER, m.t) ? { art: 'bild', id: m.t, mimik: BILDER[m.t][0], t: BILDER[m.t][1] } : null;
    if (m.art === 'chips') return CHIPS.includes(+m.t) ? { art: 'chips', n: +m.t } : null;
    if (m.art === 'hand') {
      const h = hand(json(m.t));
      return h && Object.assign({ art: 'hand' }, h);
    }
    if (m.art === 'tisch') {
      const [code, spiel] = m.t.split('|');
      return /^[A-Z0-9]{3,8}$/.test(code) ? { art: 'tisch', code, spiel: SPIELE.includes(spiel) ? spiel : 'holdem' } : null;
    }
    return null;
  }
  const zahl = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
  // Eine Zeile für die Freundesliste und den Hinweis oben
  function kurz(m) {
    const x = lesen(m);
    if (!x) return 'Neue Nachricht';
    const du = m.ich ? 'Du: ' : '';
    if (x.art === 'text') return du + x.t;
    if (x.art === 'bild') return du + x.t;
    if (x.art === 'chips') return m.ich ? `Du hast ${zahl(x.n)} Chips verschenkt` : `Geschenk: ${zahl(x.n)} Chips`;
    if (x.art === 'hand') return m.ich ? 'Du hast eine Hand gezeigt' : 'Schau dir diese Hand an!';
    return m.ich ? 'Du hast eingeladen' : 'Komm an meinen Tisch!';
  }
  // Uhrzeit und Tag immer in der Zeit des eigenen Handys
  const zwei = n => String(n).padStart(2, '0'),
    uhr = t => {
      const d = new Date(t);
      return isNaN(d) ? '' : `${d.getHours()}:${zwei(d.getMinutes())}`;
    },
    tag = (t, now = new Date()) => {
      const d = new Date(t),
        z = x => Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()) / 864e5,
        n = z(now) - z(d);
      return isNaN(d)
        ? ''
        : n <= 0
          ? 'Heute'
          : n === 1
            ? 'Gestern'
            : `${['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][d.getDay()]}, ${d.getDate()}.${d.getMonth() + 1}.`;
    };
  // Reihenfolge der Freunde: Anfragen, dann wer geschrieben hat, dann wer da ist, dann das letzte Gespräch
  const rang = f => (f.state === 'anfrage' ? 0 : f.state !== 'freund' ? 4 : f.n > 0 ? 1 : f.online ? 2 : 3),
    zeit = f => (f.last && +new Date(f.last.at)) || 0,
    sortiert = l => l.slice().sort((a, b) => rang(a) - rang(b) || zeit(b) - zeit(a) || String(a.name).localeCompare(String(b.name)));
  const api = { MAX, CHIPS, BILDER, SPIELE, sauber, hand, lesen, kurz, uhr, tag, sortiert, zahl };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Plausch = api;
})(typeof window !== 'undefined' ? window : globalThis);
