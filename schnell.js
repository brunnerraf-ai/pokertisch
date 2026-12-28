/* Schnellsprüche für den Online-Tisch. Freien Text gibt es nicht: Das Handy schickt nur die Kennung, der Server sucht den Satz hier heraus (server.js, say).
   Lagen: lobby (noch nicht am Tisch), warten (ein anderer überlegt), moment (du überlegst), zocken (mitten im Spiel), danach (Hand oder Spiel vorbei), kurz (Antworten).
   Je Lage 6 Sprüche, bei kurz 9: mehr findet man nicht auf einen Blick. Jeder Spruch behält seinen Platz und seine Kennung für immer, damit man ihn blind trifft
   und alte Handys nichts Falsches schicken. Neue Sprüche brauchen auch eine neue Server-Fassung.
   {n} = wer gerade dran ist (nur echte Mitspieler). mit/ohne: nur mit oder nur ohne Partner */
(function (root) {
  'use strict';
  const LAGEN = { warten: 'Warten', zocken: 'Zocken', danach: 'Danach', kurz: 'Kurz' };
  const LISTE = {
    beide: {
      lobby: [
        ['l1', 'Servus!'],
        ['l2', 'Wer fehlt noch?'],
        ['l3', 'Geht’s bald los?'],
        ['l4', 'Noch zwei Minuten!'],
        ['l5', 'Von mir aus los!'],
        ['l6', 'Meine Chips werden nervös!']
      ]
    },
    poker: {
      warten: [
        ['pw1', '{n}, schläfst du?'],
        ['pw2', 'Chips oder ein Stück Holz!'],
        ['pw3', 'Die Karten werden kalt!'],
        ['pw4', 'Mein Bier wird warm!'],
        ['pw5', 'Das ist Poker, kein Schach!'],
        ['pw6', 'Schwere Geburt, was?']
      ],
      moment: [
        ['pm1', 'Moment, ich rechne noch.'],
        ['pm2', 'Hetzt mich nicht!'],
        ['pm3', 'Ich lass euch zappeln.'],
        ['pm4', 'Wo ist mein Pokerface?'],
        ['pm5', 'Gut Ding will Weile haben.'],
        ['pm6', 'Kurz weg. Nicht schummeln!']
      ],
      zocken: [
        ['pz1', 'Ich hab nix, ehrlich!'],
        ['pz2', 'Das riecht nach Bluff!'],
        ['pz3', 'Wer sehen will, zahlt!'],
        ['pz4', 'Das wird teuer für dich!'],
        ['pz5', 'All-in oder ab ins Bett!'],
        ['pz6', 'Heute ist mein Abend!']
      ],
      danach: [
        ['pd1', 'Schöne Hand!'],
        ['pd2', 'Schöner Bluff!'],
        ['pd3', 'Immer dieser River!'],
        ['pd4', 'Danke für die Chips!'],
        ['pd5', 'Zeig mal her!'],
        ['pd6', 'Wer hat da gemischt?']
      ],
      kurz: [
        ['pk1', 'Ja!'],
        ['pk2', 'Nein!'],
        ['pk3', 'Haha!'],
        ['pk4', 'Danke!'],
        ['pk5', 'Sorry!'],
        ['pk6', 'Servus!'],
        ['pk7', 'Viel Glück!'],
        ['pk8', 'Gut gespielt!'],
        ['pk9', 'Bin gleich da!']
      ]
    },
    watten: {
      warten: [
        ['ww1', '{n}, schläfst du?'],
        ['ww2', 'Karte oder ein Stück Holz!'],
        ['ww3', 'Geh weida, leg was hin!'],
        ['ww4', 'Mei Bier wird warm!'],
        ['ww5', 'Auf geht’s beim Schichtl!'],
        ['ww6', 'Des wird a schwere Geburt!']
      ],
      moment: [
        ['wm1', 'I überleg ja scho!'],
        ['wm2', 'Nur ned hudeln!'],
        ['wm3', 'Schau ma moi!'],
        ['wm4', 'Lass mi halt schaun!'],
        ['wm5', 'Gut Ding braucht Weile.'],
        ['wm6', 'Kurz weg. Ned schummeln!']
      ],
      zocken: [
        ['wz1', 'Wir ham nix, ehrlich!', 'mit'],
        ['wz1a', 'I hab nix, ehrlich!', 'ohne'],
        ['wz2', 'Des is doch a Bluff!'],
        ['wz3', 'Pack ma’s, Partner!', 'mit'],
        ['wz3a', 'Pack ma’s!', 'ohne'],
        ['wz4', 'Jetzt scheppert’s!'],
        ['wz5', 'Zieht’s euch warm an!'],
        ['wz6', 'Heut is unser Tag!', 'mit'],
        ['wz6a', 'Heut is mei Tag!', 'ohne']
      ],
      danach: [
        ['wd1', 'Sauber gspuit!'],
        ['wd2', 'Hund seids ihr scho!', 'mit'],
        ['wd2a', 'A Hund bist du scho!', 'ohne'],
        ['wd3', 'So a Massl!'],
        ['wd4', 'Stark, Partner!', 'mit'],
        ['wd4a', 'Wer hat da gmischt?', 'ohne'],
        ['wd5', 'Nur Mist auf der Hand!'],
        ['wd6', 'Revanche!']
      ],
      kurz: [
        ['wk1', 'Ja!'],
        ['wk2', 'Naa!'],
        ['wk3', 'Haha!'],
        ['wk4', 'Merci!'],
        ['wk5', 'Sorry!'],
        ['wk6', 'Servus!'],
        ['wk7', 'Gut Blatt!'],
        ['wk8', 'Passt scho!'],
        ['wk9', 'Bin glei da!']
      ]
    }
  };
  const NACH = {};
  for (const s of Object.values(LISTE)) for (const l of Object.values(s)) for (const x of l) NACH[x[0]] = x;
  /* Die Sprüche einer Lage. partner: spielt jemand mit dir zusammen? */
  function liste(watt, lage, partner) {
    const l = LISTE.beide[lage] || LISTE[watt ? 'watten' : 'poker'][lage] || [];
    return l.filter(x => !x[2] || (x[2] === 'mit') === !!partner).map(x => x[0]);
  }
  const kennt = id => typeof id === 'string' && Object.prototype.hasOwnProperty.call(NACH, id);
  function text(id, name) {
    if (!kennt(id)) return '';
    const t = NACH[id][1];
    return name ? t.replace('{n}', name) : t.replace(/^\{n\}, (.)/, (_, a) => a.toUpperCase());
  }
  const mitName = id => kennt(id) && NACH[id][1].includes('{n}');
  const api = { LAGEN, LISTE, liste, kennt, text, mitName };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Schnell = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
