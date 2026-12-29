/* Das Urteil in der Analyse: sagt in Alltagssprache, wie gut jemand spielt und warum. Rechnet nur, kennt keine Anzeige (die ist in check.js).
   Vergleichswerte aus werkzeug/urteil_eichen.js, 120.000 nachgespielte Hände gegen diese Bots, Big Blinds je 100 Hände:
   Score 97 bis 100: rund +200 | 90 bis 93: +80 bis +165 | 87: +100 | 83: −30 | 79: −170 | unter 70: tief im Minus.
   Ohne Aufdecken verliert auch der Trainer rund 40, wegen der Blinds. */
(function (root) {
  'use strict';
  const TRAINER = 200,
    BLINDS = 40,
    AB = 100; // ab so vielen echten Händen gibt es ein klares Urteil
  const zahl = x => Math.round(Math.abs(x)).toLocaleString('de-DE'),
    sg = x => (Math.round(x) > 0 ? '+' : Math.round(x) < 0 ? '−' : '') + zahl(x);
  const STUFE = ['Du spielst noch schlecht', 'Du spielst noch zu ungenau', 'Du spielst solide', 'Du spielst stark', 'Du spielst fast wie ein Profi'];

  // Der steilste Verlust in wenigen Händen: {a, b, bb} oder null, wenn kein Abschnitt heraussticht
  function absturz(C) {
    const end = C[C.length - 1];
    if (C.length < 6 || end.net >= 0) return null;
    const breit = Math.max(30, end.h * 0.06),
      alle = C.map(p => p.net),
      spanne = Math.max(...alle) - Math.min(...alle);
    let best = null;
    for (let i = 0; i < C.length; i++)
      for (let j = i + 1; j < C.length && C[j].h - C[i].h <= breit; j++) {
        const bb = C[i].net - C[j].net;
        if (!best || bb > best.bb + 1) best = { a: C[i].h, b: C[j].h, bb };
      }
    return best && best.bb >= 80 && best.bb >= spanne * 0.3 ? best : null;
  }
  // Wie viele Hände es etwa braucht, bis dieser Durchschnitt statistisch signifikant wäre. null = schon so weit oder nicht absehbar
  function noch(q) {
    if (!q || q.sure || Math.abs(q.v) < 5) return null;
    const n = q.n * ((q.hi - q.v) / Math.abs(q.v)) ** 2,
      k = Math.max(AB, Math.ceil(n / 100) * 100);
    return k > 20000 ? null : k;
  }

  /* r = Bericht aus stats.js. Ergebnis: {art: bad|info|good, kopf, satz, warum: [{kind, head, text, go}], tipp: {text, id} | null, fall} */
  function from(r) {
    const s = Math.round(r.score * 100),
      n = r.total,
      v = n ? (r.end.net / n) * 100 : 0,
      sd = n ? (r.end.sd / n) * 100 : 0,
      ns = n ? (r.end.ns / n) * 100 : 0,
      lage = v < -15 ? -1 : v > 15 ? 1 : 0,
      gut = r.level >= 2,
      w = r.weak[0],
      fall = absturz(r.curve),
      warum = [],
      sag = (kind, head, text, go) => warum.push({ kind, head, text, go });
    let kopf, satz, art;
    if (n < AB) {
      kopf = 'Für ein klares Urteil ist es noch zu früh';
      art = 'info';
      satz = `Du hast ${n} echte ${n === 1 ? 'Hand' : 'Hände'} gespielt. So früh entscheidet oft das Glück. Ab ${AB} Händen steht hier, wie gut du spielst.`;
    } else {
      kopf =
        STUFE[r.level]
        + (lage < 0
          ? gut
            ? ', verlierst aber bisher'
            : ' und verlierst deshalb'
          : lage > 0
            ? gut
              ? ' und gewinnst'
              : ', gewinnst aber bisher'
            : ' und stehst ungefähr bei null');
      art = !gut ? 'bad' : lage < 0 ? 'info' : 'good';
      satz =
        (lage ? `Im Durchschnitt sind es ${sg(v)} Big Blinds je 100 Hände.` : 'Du gewinnst und verlierst ungefähr gleich viel.')
        + ` Der Trainer macht gegen diese Bots rund +${TRAINER}.`
        + (lage > 0 && !gut
          ? ' Mit so vielen Fehlern hält ein Plus meistens nicht.'
          : lage < 0 && gut
            ? ' Mit deinem Score sollte auf Dauer mehr drin sein.'
            : '');
    }
    if (s < 82)
      sag(
        'bad',
        `Dein Score ist nur ${s} von 100`,
        'Du entscheidest zu oft falsch. Unter etwa 84 verliert man gegen diese Bots auf Dauer, ab 90 gewinnt man klar.',
        'over'
      );
    else if (s < 90) sag('info', `Dein Score ist ${s} von 100`, 'Du entscheidest meistens richtig. Ab 90 gewinnt man gegen diese Bots klar.', 'over');
    else sag('good', `Dein Score ist ${s} von 100`, 'Du entscheidest fast immer richtig. Damit gewinnt man gegen diese Bots auf Dauer.', 'over');
    if (w)
      sag(
        'bad',
        w.l.h,
        w.l.t(w.m, w.c) + (w.bb !== null && w.loss && w.bb >= 1 ? ` Das kostet dich etwa ${zahl(w.bb)} Big Blinds je 100 Hände.` : ''),
        'leaks'
      );
    if (fall && n >= AB) {
      const rest = r.end.net + fall.bb;
      sag(
        'bad',
        'Ein Absturz hat dich viel gekostet',
        `Von Hand ${fall.a} bis ${fall.b} waren es ${sg(-fall.bb)} Big Blinds, unten rot markiert. Ohne diese Hände ${rest >= 0 ? 'wärst du im Plus' : `stündest du bei ${sg(rest)} statt ${sg(r.end.net)}`}.`
      );
    }
    if (n >= AB) {
      if (sd < -20)
        sag(
          'bad',
          'Beim Aufdecken verlierst du',
          `Zeigt ihr am Ende die Karten, sind es ${sg(sd)} je 100 Hände. Da sollte ein Plus stehen. Steig mit schwachen Karten früher aus.`
        );
      if (ns < -75)
        sag(
          'bad',
          'Du gibst zu viele Pots her',
          `Ohne Aufdecken sind es ${sg(ns)} je 100 Hände. Normal sind etwa ${sg(-BLINDS)}. Setz öfter selbst, statt erst zu zahlen und dann auszusteigen.`
        );
      if (lage < 0 && r.luck >= 15) sag('info', 'Pech ist es nicht', `Bei All-ins hattest du sogar etwas Glück: ${sg(r.luck)} Big Blinds.`);
      else if (lage < 0 && r.luck <= -15)
        sag('info', 'Etwas Pech war dabei', `Bei All-ins hast du ${zahl(r.luck)} Big Blinds weniger bekommen, als dir nach deinen Chancen zustand.`);
      else if (lage > 0 && r.luck >= Math.max(15, r.end.net * 0.4))
        sag('info', 'Ein Teil davon ist Glück', `Bei All-ins kamen ${sg(r.luck)} Big Blinds nur von den Karten.`);
      if (sd > 20)
        sag(
          'good',
          'Beim Aufdecken gewinnst du',
          `Zeigt ihr am Ende die Karten, sind es ${sg(sd)} je 100 Hände. Du gehst also mit den richtigen Händen bis zum Ende.`
        );
    }
    if (r.strong[0]) sag('good', 'Das machst du gut', r.strong[0].l.good + '.', 'leaks');
    // Vier Gründe. Wer gut spielt, sieht erst das Gute; mindestens eine gute Nachricht ist immer dabei, wenn es eine gibt
    const erst = warum[0],
      rang = { bad: gut ? 1 : 0, info: 1, good: gut ? 0 : 2 },
      rest = warum
        .slice(1)
        .map((x, i) => [x, rang[x.kind], i])
        .sort((a, b) => a[1] - b[1] || a[2] - b[2])
        .map(x => x[0]),
      wahl = [erst, ...rest.slice(0, 3)],
      lob = rest.slice(3).find(x => x.kind === 'good');
    if (lob && !wahl.some(x => x.kind === 'good')) wahl[3] = lob;
    return { art, kopf, satz, warum: wahl, tipp: w ? { text: w.l.tip, id: w.id, lesson: w.l.lesson } : null, fall: n >= AB ? fall : null, v, sd, ns };
  }
  const api = { from, absturz, noch, TRAINER, BLINDS, AB };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Urteil = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
