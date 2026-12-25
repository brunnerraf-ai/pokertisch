/* Regeln und Ziele der 24 Level in der geheimen Runde. Kennt keine Anzeige. nacht.js ruft sie auf, die Level selbst stehen in nachtlevel.js.
   Stand im Spiel: s.nacht = { id: Boss des Kapitels, regel, bb, los: Chips am Anfang, ... }. Platz 0 bist du.
   Ablauf je Hand: vorHand, startHand, nachGeben, bei jedem Zug zug (Gegner) oder erlaubt und tat (du), nach jeder Straße nachStrasse, am Ende nachHand.
   Jede Funktion liefert, was passiert ist ({art, ...}), oder null */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    P = node ? require('./engine.js') : root.Poker;
  const REGEL = {
    // Casanova: Karten sehen, Herzen, rechtzeitig weg
    rosen: ['Rosen für alle', 'Nach dem Flop zeigt dir jeder Gegner eine seiner Karten.'],
    brief: ['Der Liebesbrief', 'In jeder Hand steckt dir jemand einen Zettel zu: Bei einem Gegner siehst du beide Karten.'],
    herz: ['Herzenssache', 'Gewinnst du einen Pot, gehören dir alle Herzen, die offen liegen: auf dem Tisch und in deiner Hand.'],
    erwischt: ['Der Ehemann kommt', 'Verlierst du beim Aufdecken, hat dich jemand gesehen. Beim dritten Mal ist Schluss. Aussteigen ist erlaubt.'],
    // Al Capot: Koffer, Druck, Kopfgeld
    kasse: ['Der Koffer geht um', 'Vor jeder Hand legt jeder etwas in den Koffer. Wer beim Aufdecken gewinnt, nimmt ihn mit.'],
    bluff: ['Ein gutes Angebot', 'Es zählen nur Pots, bei denen alle anderen aussteigen. Aufdecken bringt nichts.'],
    kopf: [
      'Kopfgeld',
      'Auf einen Gegner ist ein Kopfgeld ausgesetzt. Gewinnst du eine Hand, in der er bezahlt hat, gehört es dir. Dann kommt der Nächste dran.'
    ],
    rate: ['Zahltag', 'Nur du zahlst: vor jeder Hand einen halben Big Blind, ab Hand 6 einen ganzen, ab Hand 11 zwei.'],
    // Baba Jaga: Verwandlung
    suppe: ['Es brodelt', 'Kommt der Turn, verwandelt sich eine Karte vom Flop. In jeder Hand.'],
    kelle: [
      'Die Suppenkelle',
      'Vor deinem ersten Zug darfst du eine deiner Karten in den Kessel werfen und bekommst eine neue. Tipp sie einfach an.'
    ],
    zutaten: ['Drei Zutaten', 'In die Suppe gehören ein Paar, zwei Paare und ein Drilling oder etwas Besseres.'],
    mond: ['Vollmond', 'In jeder zweiten Hand scheint der Mond: Nach dem Flop verwandelt sich bei jedem eine Handkarte, auch bei dir.'],
    // Raisputin: Gift, Kerzen, Hypnose
    gift: ['Das Gegengift', 'Das Gift wirkt nach 14 Händen. Vorher musst du dir das Gegengift leisten können.'],
    kerze: ['Nur eine Kerze', 'Es ist so dunkel, dass du bis zum Flop nur eine deiner beiden Karten erkennst.'],
    hypnose: ['Schau mir in die Augen', 'In jeder dritten Hand sind deine Gegner hypnotisiert: Keiner kann aussteigen.'],
    kerzen: ['Drei Leben', 'Alle haben wenige Chips. Bist du pleite, geht eine Kerze aus und du bekommst neue. Deine Gegner nicht.'],
    // Cäsar: Blinds, große Pots, Provinzen
    marsch: ['Eilmarsch', 'Nach je vier Händen steigen die Blinds.'],
    gross: ['Brot und Spiele', 'Das Volk jubelt nur bei großen Pots, ab 20 Big Blinds.'],
    belagert: ['Die Belagerung', 'Du sitzt immer im Big Blind. Jede verlorene Hand kostet eine Mauer, jede gewonnene baut eine wieder auf.'],
    provinz: ['Teile und herrsche', 'Jeder Gegner ist eine Provinz. Gewinnst du einen Pot, in den er eingezahlt hat, gehört sie dir.'],
    // Der Schatten: Spiegel, Nachahmen, Dunkel
    saal: ['Der Spiegelsaal', 'Ihr habt in jeder Hand das gleiche Blatt. Beim Aufdecken würdet ihr teilen, also muss einer aussteigen.'],
    nach: ['Er macht dir alles nach', 'Was du tust, tut er auch: Checkst du, checkt er. Erhöhst du, erhöht er.'],
    dunkel: ['Licht aus', 'Die Karten auf dem Tisch drehen sich nach kurzer Zeit wieder um. Merk sie dir.'],
    nie: ['Nie zweimal das Gleiche', 'In einer Hand darfst du nie zweimal hintereinander dasselbe tun. Aussteigen geht immer.']
  };
  const HYPNOSE = 3,
    MOND = 2,
    MARSCH = 4,
    STREIFEN = 3,
    MAUERN = 5;
  const zufall = l => l[Math.floor(P.rnd() * l.length)],
    gegner = s => s.players.map((p, i) => i).slice(1),
    da = (s, i) => !s.players[i].folded,
    // eine Karte aus dem unteren Teil des Stapels, damit Turn und River bleiben, wie sie sind
    tief = s => Math.floor(P.rnd() * Math.max(1, s.deck.length - 8));

  const vor = {
    kasse(s, n) {
      let k = 0;
      for (const p of s.players) {
        const a = Math.min(s.bb / 2, Math.max(0, p.stack - s.bb));
        p.stack -= a;
        k += a;
      }
      n.koffer += k;
      return { art: 'kasse', plus: k, koffer: n.koffer };
    },
    rate(s, n) {
      const me = s.players[0],
        a = Math.min((s.bb / 2) * (s.handNo < 5 ? 1 : s.handNo < 10 ? 2 : 4), Math.max(0, me.stack - s.bb));
      me.stack -= a;
      n.koffer += a;
      return a ? { art: 'koffer', plus: a, koffer: n.koffer } : null;
    },
    kopf(s, n) {
      if (n.ziel && s.players[n.ziel].stack > 0) return null;
      n.ziel = zufall(gegner(s).filter(i => i !== n.alt && s.players[i].stack > 0));
      return { art: 'kopf', i: n.ziel };
    },
    brief(s, n) {
      n.brief = zufall(gegner(s).filter(i => s.players[i].stack > 0 && (s.players.length < 3 || i !== n.brief)));
      return null;
    },
    marsch(s, n) {
      if (!s.handNo || s.handNo % MARSCH) return null;
      n.stufe++;
      const x = [1, 1.5, 2, 3, 4, 6, 8, 12][Math.min(7, n.stufe)];
      s.sb = Math.round((n.bb / 2) * x);
      s.bb = s.sb * 2;
      return { art: 'legion', sb: s.sb, bb: s.bb, stufe: n.stufe };
    }
  };
  function nachGeben(s, n, spiegeln) {
    if (n.regel === 'hypnose' && s.handNo % HYPNOSE === 0) {
      n.aktiv = s.handNo;
      return { art: 'hypnose' };
    }
    if (n.regel === 'mond' && s.handNo % MOND === 0) {
      n.aktiv = s.handNo;
      return { art: 'mondauf' };
    }
    if (n.regel === 'saal') return spiegeln(s);
    if (n.regel === 'brief') return { art: 'brief', i: n.brief };
    return null;
  }
  // had: so viele Karten lagen vorher
  function nachStrasse(s, n, had) {
    const flop = !had && s.board.length === 3,
      turn = had === 3 && s.board.length === 4;
    if (s.reveal || !da(s, 0) || s.phase === 'done') return null;
    if (n.regel === 'rosen' && flop) {
      n.zeigt = {};
      gegner(s)
        .filter(i => da(s, i))
        .forEach(i => (n.zeigt[i] = Math.floor(P.rnd() * 2)));
      n.zeigtIn = s.handNo;
      return { art: 'rosen' };
    }
    if (n.regel === 'suppe' && turn) {
      const i = Math.floor(P.rnd() * 3),
        k = tief(s),
        alt = s.board[i];
      s.board[i] = s.deck[k];
      s.deck[k] = alt;
      return { art: 'kessel', i, alt, neu: s.board[i] };
    }
    if (n.regel === 'mond' && flop && n.aktiv === s.handNo) {
      let mein = null;
      s.players.forEach((p, i) => {
        if (p.folded) return;
        const j = Math.floor(P.rnd() * 2),
          k = tief(s),
          alt = p.hole[j];
        p.hole[j] = s.deck[k];
        s.deck[k] = alt;
        if (!i) mein = { art: 'mond', i: j, alt, neu: p.hole[j] };
      });
      return mein;
    }
    return null;
  }
  function nachHand(s, n) {
    const r = s.result,
      me = s.players[0];
    if (n.regel === 'kasse' && r.shown && n.koffer) {
      const w = r.winners.slice().sort((a, b) => b.amount - a.amount)[0].seat,
        k = n.koffer;
      n.koffer = 0;
      if (w) return { art: 'weg', i: w, koffer: k };
      n.knack = s.handNo;
      return { art: 'beute', koffer: k };
    }
    if (n.regel === 'kopf' && n.ziel && s.players[n.ziel].total >= s.bb && r.winners.some(w => !w.seat)) {
      n.dabei = s.handNo;
      n.alt = n.ziel;
      n.ziel = 0;
      return { art: 'kopfgeld', i: n.alt };
    }
    if (n.regel === 'belagert') {
      const alt = n.mauer;
      n.mauer = r.winners.some(w => !w.seat) ? Math.min(MAUERN, alt + 1) : alt - 1;
      return { art: 'mauer', d: n.mauer - alt, mauer: n.mauer };
    }
    if (n.regel === 'kerzen' && me.stack <= 0) {
      n.leben--;
      if (n.leben > 0) me.stack = n.los;
      return { art: 'kerze', leben: n.leben };
    }
    return null;
  }
  /* Der Gegner will a tun. Unter Hypnose steigt keiner aus, der Nachahmer tut, was du zuletzt getan hast */
  function zug(s, n, a) {
    const L = P.legal(s);
    if (n.regel === 'hypnose' && n.aktiv === s.handNo && a.type === 'fold') return L.canCheck ? { type: 'check' } : { type: 'call' };
    if (n.regel === 'nach' && n.tat && n.tatIn === s.handNo) {
      if (n.tat === 'raise' && L.canRaise && n.zurueck !== s.handNo * 10 + s.board.length) {
        n.zurueck = s.handNo * 10 + s.board.length; // einmal je Straße, sonst hört es nie auf
        return { type: 'raise', amount: Math.min(L.maxRaiseTo, L.minRaiseTo) };
      }
      return L.canCheck ? { type: 'check' } : { type: 'call' };
    }
    return a;
  }
  // Was du darfst: gibt gesperrte Züge zurück
  function gesperrt(s, n) {
    if (n.regel !== 'nie' || n.tatIn !== s.handNo) return [];
    const L = P.legal(s);
    if (n.tat === 'raise') return ['raise'];
    // Geht nichts anderes mehr, darf man doch
    return L.canRaise ? [n.tat] : [];
  }
  function tat(s, n, a) {
    n.tat = a.type;
    n.tatIn = s.handNo;
  }
  // Die Suppenkelle: Karte k deiner Hand gegen eine aus dem Kessel
  const kannTauschen = (s, n) =>
    n.regel === 'kelle' && s.phase === 'bet' && s.toAct === 0 && s.street === 'preflop' && !s.players[0].acted && n.getauscht !== s.handNo;
  function tausch(s, n, k) {
    if (!kannTauschen(s, n)) return null;
    const me = s.players[0],
      d = tief(s),
      alt = me.hole[k];
    me.hole[k] = s.deck[d];
    s.deck[d] = alt;
    n.getauscht = s.handNo;
    return { art: 'tausch', i: k, alt, neu: me.hole[k] };
  }
  // Welche Karten eines Gegners du sehen darfst
  function sichtbar(s, n, i) {
    if (n.regel === 'rosen' && n.zeigtIn === s.handNo && n.zeigt[i] !== undefined && s.board.length >= 3) return [n.zeigt[i]];
    if (n.regel === 'brief' && n.brief === i) return [0, 1];
    return [];
  }

  /* ---------- Ziele ---------- 
     goal: { art, n, max: so viele Hände hast du, gut: [bis so viele Hände 3 Sterne, 2 Sterne] }. run.z zählt */
  const BB = n => `${n} Big Blinds`;
  const ZIEL = {
    pots: [n => `Gewinne ${n} Pots`, 'Pots', x => +x.sieg],
    herz: [n => `Sammle ${n} Herzen`, 'Herzen', x => (x.sieg ? x.s.board.concat(x.s.players[0].hole).filter(c => P.suit(c) === 1).length : 0)],
    bluff: [n => `Bring ${n}-mal alle zum Aussteigen`, 'Pots', x => +(x.sieg && !x.s.result.shown)],
    koffer: [n => `Knack den Koffer ${n}-mal`, 'Koffern', x => +(x.n.knack === x.s.handNo)],
    kopf: [n => `Hol dir ${n} Kopfgelder`, 'Kopfgeldern', x => +(x.sieg && x.n.dabei === x.s.handNo)],
    zutaten: [() => 'Gewinne je einen Pot mit einem Paar, mit zwei Paaren und mit einem Drilling oder besser', 'Zutaten', x => zutat(x)],
    mond: [n => `Gewinne ${n} Hände bei Vollmond`, 'Mondhänden', x => +(x.sieg && x.n.aktiv === x.s.handNo)],
    gross: [n => `Gewinne ${n} Pots ab ${BB(20)}`, 'großen Pots', x => +(x.sieg && x.betrag >= 20 * x.n.bb)],
    provinz: [n => `Erobere alle ${n} Provinzen`, 'Provinzen', x => provinz(x)],
    saal: [n => `Gewinne ${n} Spiegelhände`, 'Spiegelhänden', x => +(x.sieg && !x.s.result.shown && x.n.spiegel === x.s.handNo)],
    sturz: [n => `Nimm allen ${n} Gegnern alles ab`, 'Gegnern', x => x.s.players.slice(1).filter(p => p.stack <= 0).length - (x.run.z || 0)],
    plus: [n => `Mach ${BB(n)} Gewinn`, 'Big Blinds', null],
    bleib: [() => 'Hab am Ende mindestens so viele Chips wie am Anfang', '', null],
    mauer: [() => 'Halte die Festung', '', null],
    platz: [() => 'Gehör am Ende zu den zwei Reichsten am Tisch', '', null]
  };
  const SORTE = c => (c === 1 ? 'paar' : c === 2 ? 'zwei' : c > 2 ? 'mehr' : '');
  function zutat(x) {
    if (!x.sieg || x.s.board.length < 3) return 0;
    const k = SORTE(P.category(P.evaluate(x.s.players[0].hole.concat(x.s.board))));
    x.n.topf = x.n.topf || [];
    if (!k || x.n.topf.includes(k)) return 0;
    x.n.topf.push(k);
    return 1;
  }
  function provinz(x) {
    x.n.erobert = x.n.erobert || [];
    if (!x.sieg) return 0;
    const neu = x.s.players.map((p, i) => i).filter(i => i && x.s.players[i].total >= x.s.bb && !x.n.erobert.includes(i));
    x.n.erobert.push(...neu);
    return neu.length;
  }
  // nach jeder Hand, bevor geprüft wird. Liefert, wie viel dazugekommen ist
  function zaehle(run, l, s) {
    const n = s.nacht,
      w = s.result.winners.find(q => !q.seat),
      x = { run, s, n, sieg: !!w, betrag: w ? w.amount : 0 },
      z = ZIEL[l.goal.art][2],
      d = z ? z(x) : 0;
    run.z = (run.z || 0) + d;
    if (n.regel === 'erwischt' && s.result.shown && !s.players[0].folded && !w) run.fehl = (run.fehl || 0) + 1;
    return d;
  }
  const plus = s => (s.players[0].stack - s.nacht.los) / s.nacht.bb;
  /* {done, win, stars, unlucky}. genau: Anteil richtiger Entscheidungen, wenn der Trainer hier etwas sagen kann, sonst null */
  function fertig(run, l, s, genau) {
    const g = l.goal,
      h = run.hands,
      me = s.players[0],
      n = s.nacht,
      sterne = h <= g.gut[0] ? 3 : h <= g.gut[1] ? 2 : 1,
      gewonnen = x => ({ done: true, win: true, stars: x }),
      verloren = () => {
        const pech = genau !== null && genau >= 0.85 && run.n >= 10 && ['plus', 'bleib', 'platz'].includes(g.art);
        return { done: true, win: pech, unlucky: pech, stars: pech ? 1 : 0 };
      };
    if (g.art === 'plus') return plus(s) >= g.n ? gewonnen(sterne) : me.stack <= 0 || h >= g.max ? verloren() : { done: false };
    if (g.art === 'bleib') {
      if (me.stack > 0 && h < g.max) return { done: false };
      return me.stack >= n.los ? gewonnen(plus(s) >= g.gut[0] ? 3 : plus(s) >= g.gut[1] ? 2 : 1) : verloren();
    }
    if (g.art === 'mauer') {
      if (n.mauer <= 0) return verloren();
      return h < g.max ? { done: false } : gewonnen(n.mauer >= g.gut[0] ? 3 : n.mauer >= g.gut[1] ? 2 : 1);
    }
    if (g.art === 'platz') {
      if (me.stack > 0 && h < g.max) return { done: false };
      const vor = s.players.filter(p => p.stack > me.stack).length;
      return me.stack > 0 && vor < 2 ? gewonnen(vor ? 1 : me.stack >= n.los * g.gut[0] ? 3 : 2) : verloren();
    }
    if ((run.z || 0) >= g.n) return gewonnen(sterne);
    if (h >= g.max || (n.regel === 'erwischt' && run.fehl >= STREIFEN) || (n.regel === 'kerzen' && n.leben <= 0)) return verloren();
    return { done: false };
  }
  const zielText = g => {
    const t = ZIEL[g.art][0](g.n);
    return g.art === 'bleib'
      ? `Hab nach ${g.max} Händen mindestens so viele Chips wie am Anfang.`
      : g.art === 'mauer'
        ? `Halte ${g.max} Hände durch, bevor die letzte Mauer fällt.`
        : g.art === 'platz'
          ? `Gehör nach ${g.max} Händen zu den zwei Reichsten am Tisch.`
          : `${t}. Du hast ${g.max} Hände Zeit.`;
  };
  const sterneText = g =>
    !g.gut
      ? ''
      : g.art === 'bleib'
        ? `Drei Sterne ab ${BB(g.gut[0])} Gewinn, zwei ab ${g.gut[1]}`
        : g.art === 'mauer'
          ? `Drei Sterne mit ${g.gut[0]} Mauern am Ende, zwei mit ${g.gut[1]}`
          : g.art === 'platz'
            ? 'Drei Sterne als Reichster mit fast doppelt so vielen Chips wie am Anfang'
            : `Drei Sterne bis Hand ${g.gut[0]}, zwei bis Hand ${g.gut[1]}`;
  // Kurzer Stand für die Zeile unten links und das Schild
  const stand = (run, l, s) => {
    const g = l.goal,
      z = ZIEL[g.art],
      p = Math.floor(plus(s) * 10) / 10;
    if (g.art === 'plus') return `${p > 0 ? '+' : p < 0 ? '−' : ''}${String(Math.abs(p)).replace('.', ',')} von ${g.n} BB`;
    if (g.art === 'bleib') return `${p > 0 ? '+' : p < 0 ? '−' : ''}${String(Math.abs(p)).replace('.', ',')} BB`;
    if (g.art === 'mauer') return `${Math.max(0, s.nacht.mauer)} von ${MAUERN} Mauern`;
    if (g.art === 'platz') return `Platz ${1 + s.players.filter(q => q.stack > s.players[0].stack).length} von ${s.players.length}`;
    return `${Math.min(run.z || 0, g.n)} von ${g.n} ${z[1]}`;
  };
  const api = {
    REGEL,
    ZIEL,
    SORTE,
    HYPNOSE,
    MOND,
    MARSCH,
    MAUERN,
    vor,
    nachGeben,
    nachStrasse,
    nachHand,
    zug,
    gesperrt,
    tat,
    kannTauschen,
    tausch,
    sichtbar,
    zaehle,
    fertig,
    zielText,
    sterneText,
    stand,
    plus
  };
  if (node) module.exports = api;
  else root.Nachtregeln = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
