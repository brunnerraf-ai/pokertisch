/* Die Nachtgäste: sechs Bosse der geheimen Runde, jeder mit einer eigenen Regel im Duell. Kennt keine Anzeige.
   Wer einen besiegt, darf ihn danach als normalen Bot an den Tisch holen (dort gelten die Sonderregeln nicht, nur seine Spielweise aus bots.js).
   Stand im Spiel: s.nacht = { id, koffer, leben, voll, stufe, sb, bb, offen, spiegel }. Platz 0 bist du, Platz 1 der Boss.
   Reihenfolge je Hand: vorHand, startHand, nachGeben, nach jeder neuen Straße nachStrasse, am Ende nachHand. Jede Funktion liefert, was passiert ist, oder null */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  const REGEL = {
    casanova: ['Das Versprechen', 'Beim Flop zeigt er dir eine seiner Karten. Ganz freiwillig.'],
    capot: ['Schutzgeld', 'Vor jeder Hand legst du einen halben Big Blind in seinen Koffer. Gewinnst du beim Aufdecken, gehört der Koffer dir.'],
    baba: ['Der Hexenkessel', 'In jeder dritten Hand rührt sie um: Eine Karte aus dem Flop verwandelt sich in eine andere.'],
    raisputin: ['Zwei Leben', 'Nimmst du ihm alles ab, steht er noch einmal auf. Mit halbem Stapel.'],
    caesar: ['Die Legion rückt vor', 'Nach je fünf Händen steigen die Blinds.'],
    schatten: ['Die Spiegelhand', 'In jeder fünften Hand habt ihr beide das gleiche Blatt, nur in anderen Farben. Dann zählen nur die Nerven.']
  };
  const STUFEN = [1, 1.5, 2, 3, 4, 6, 8, 12],
    KESSEL = 3,
    SPIEGEL = 5,
    LEGION = 5;
  function start(s, id) {
    s.nacht = { id, sb: s.sb, bb: s.bb, stufe: 0, voll: s.players[1].stack, koffer: 0, leben: id === 'raisputin' ? 2 : 1, offen: -1, spiegel: 0 };
    return s;
  }
  function vorHand(s) {
    const n = s.nacht;
    if (!n) return null;
    n.offen = -1;
    if (n.id === 'capot') {
      const me = s.players[0],
        pay = Math.min(Math.round(s.bb / 2), Math.max(0, me.stack - s.bb));
      if (pay <= 0) return null;
      me.stack -= pay;
      n.koffer += pay;
      return { art: 'koffer', plus: pay, koffer: n.koffer };
    }
    if (n.id === 'caesar' && s.handNo && s.handNo % LEGION === 0 && n.stufe < STUFEN.length - 1) {
      n.stufe++;
      s.sb = Math.round((n.sb * STUFEN[n.stufe]) / 5) * 5;
      s.bb = s.sb * 2;
      return { art: 'legion', sb: s.sb, bb: s.bb, stufe: n.stufe };
    }
    return null;
  }
  // gleiche Werte, andere Farben: der Boss bekommt dein Blatt gespiegelt
  function nachGeben(s) {
    const n = s.nacht;
    if (!n || n.id !== 'schatten' || s.handNo % SPIEGEL) return null;
    const [a, b] = s.players[0].hole,
      foe = s.players[1],
      gleich = (a & 3) === (b & 3),
      frei = [];
    for (let q = 0; q < 4; q++)
      for (let r = 0; r < 4; r++) {
        const x = (a & ~3) | q,
          y = (b & ~3) | r;
        if (x !== y && ![a, b].includes(x) && ![a, b].includes(y) && gleich === (q === r)) frei.push([x, y]);
      }
    const neu = frei[Math.floor(P.rnd() * frei.length)],
      alt = foe.hole.filter(c => !neu.includes(c));
    s.deck = s.deck.map(c => (neu.includes(c) ? alt.pop() : c)).filter(c => c !== undefined);
    foe.hole = neu;
    n.spiegel = s.handNo;
    return { art: 'spiegel' };
  }
  // had: so viele Karten lagen vorher
  function nachStrasse(s, had) {
    const n = s.nacht;
    if (!n || had || s.board.length !== 3 || s.players.some(p => p.folded)) return null;
    if (n.id === 'casanova' && !s.reveal) {
      n.offen = Math.floor(P.rnd() * 2);
      return { art: 'karte', i: n.offen, karte: s.players[1].hole[n.offen] };
    }
    if (n.id === 'baba' && s.handNo % KESSEL === 0) {
      const i = Math.floor(P.rnd() * 3),
        k = Math.floor(P.rnd() * Math.max(1, s.deck.length - 6)), // aus dem unteren Teil des Stapels, Turn und River bleiben, wie sie sind
        alt = s.board[i],
        neu = s.deck[k];
      s.board[i] = neu;
      s.deck[k] = alt;
      return { art: 'kessel', i, alt, neu };
    }
    return null;
  }
  function nachHand(s) {
    const n = s.nacht,
      r = s.result;
    if (!n || !r || n.fertig === s.handNo) return null;
    n.fertig = s.handNo;
    const [me, foe] = s.players;
    if (n.id === 'capot' && n.koffer && r.shown && r.winners.every(w => !w.seat)) {
      const k = n.koffer;
      me.stack += k;
      n.koffer = 0;
      return { art: 'beute', koffer: k };
    }
    if (n.id === 'raisputin' && foe.stack <= 0 && n.leben > 1) {
      n.leben--;
      foe.stack = Math.round(n.voll / 2 / s.sb) * s.sb;
      return { art: 'auferstehung', stack: foe.stack };
    }
    return null;
  }
  // Der Koffer zählt am Ende zu seinen Chips
  const extra = s => (s.nacht && s.players[1].stack > 0 ? s.nacht.koffer : 0);
  const IDS = Object.keys(REGEL),
    // unlock: life.nacht = { id: Datum }
    frei = (life, id) => !!(life && life.nacht && life.nacht[id]),
    freie = life => IDS.filter(id => frei(life, id));
  const api = { REGEL, IDS, start, vorHand, nachGeben, nachStrasse, nachHand, extra, frei, freie, SPIEGEL, KESSEL, LEGION };
  if (node) module.exports = api;
  else root.Nacht = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
