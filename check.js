/* Analyse-Seite: baut nur HTML aus dem Bericht von stats.js. c = Helfer und Daten aus index.html */
(function (root) {
  'use strict';
  const TABS = ['Überblick', 'Schwächen', 'Meine Fehler', 'Vergleich', 'Starthände', 'Verlauf'];
  const de = (x, k = 1) => (Math.round(x * 10 ** k) / 10 ** k).toLocaleString('de-DE'),
    sg = (x, k = 0) => (x > 0 ? '+' : x < 0 ? '−' : '') + de(Math.abs(x), k),
    pct = x => Math.round(x * 100) + ' %';
  const BB = 'Big Blinds',
    date = d => `${+d.slice(8, 10)}.${+d.slice(5, 7)}.`,
    ARW = { besser: 'wird besser', schlechter: 'wird schlechter', gleich: 'bleibt gleich' };
  const note = t => `<p class="fine">${t}</p>`,
    box = (h, body, cls = '') => `<section class="pan ${cls}">${h ? `<h3>${h}</h3>` : ''}${body}</section>`;
  const meter = (n, v, c, extra = '') =>
    `<div class="ln"><span>${n}</span><i><u style="width:${c < 10 ? 0 : v * 100}%"></u></i><b>${c < 10 ? '–' : Math.round(v * 100)}</b>${extra}</div>`;
  const ring = v => {
    const L = 2 * Math.PI * 42;
    return `<svg class="ring" viewBox="0 0 100 100" role="img" aria-label="Score ${Math.round(v * 100)} von 100"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c98a22"/><stop offset="1" stop-color="#ffe08a"/></linearGradient></defs><circle cx="50" cy="50" r="42" fill="none" stroke="#ffffff1c" stroke-width="9"/><circle cx="50" cy="50" r="42" fill="none" stroke="url(#rg)" stroke-width="9" stroke-linecap="round" class="draw" style="--l:${(L * v).toFixed(1)}" stroke-dasharray="${L * v} ${L}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle">${Math.round(v * 100)}</text></svg>`;
  };
  const who = (f, c) => (f.bot ? c.name(f.bot) : c.esc(f.name));

  // Das Fünfeck: weiter außen = besser. Der Rand ist 100, die Mitte 40, damit man Unterschiede sieht
  function radar(A) {
    const n = A.length,
      cx = 100,
      cy = 78,
      R0 = 52,
      at = (i, k) => {
        const w = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        return [cx + Math.cos(w) * R0 * k, cy + Math.sin(w) * R0 * k];
      },
      k = v => Math.max(0.06, (v - 0.4) / 0.6),
      poly = f =>
        A.map((a, i) =>
          at(i, f(a))
            .map(x => x.toFixed(1))
            .join(',')
        ).join(' ');
    return `<svg class="radar" viewBox="-12 0 224 146" role="img" aria-label="Dein Profil: ${A.map(a => a.n + ' ' + (a.c < 8 ? 'noch offen' : Math.round(a.v * 100))).join(', ')}">${[1, 2 / 3, 1 / 3].map(q => `<polygon points="${poly(() => q)}" fill="${q === 1 ? '#ffffff0a' : 'none'}" stroke="#ffffff26" stroke-width=".8"/>`).join('')}${A.map(
      (a, i) => {
        const [x, y] = at(i, 1);
        return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#ffffff1c" stroke-width=".8"/>`;
      }
    ).join('')}<g class="grow" style="transform-origin:${cx}px ${cy}px"><polygon points="${A.map((a, i) =>
      a.c < 8
        ? ''
        : at(i, k(a.v))
            .map(x => x.toFixed(1))
            .join(',')
    )
      .filter(Boolean)
      .join(' ')}" fill="#e9b84a55" stroke="#f3c75c" stroke-width="2" stroke-linejoin="round"/>${A.map((a, i) => {
      if (a.c < 8) return '';
      const [x, y] = at(i, k(a.v));
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#fff" stroke="#8a6014" stroke-width="1"/>`;
    }).join('')}</g>${A.map((a, i) => {
      const [x, y] = at(i, 1.17),
        mid = Math.abs(x - cx) < 6,
        top = y < cy - 30;
      return `<text x="${x.toFixed(1)}" y="${(y + (top ? -8 : y > cy + 20 ? 7 : -3)).toFixed(1)}" text-anchor="${mid ? 'middle' : x > cx ? 'start' : 'end'}">${a.n
        .split(' ')
        .map((q, z) => `<tspan class="rn" x="${x.toFixed(1)}" dy="${z ? 9 : a.n.includes(' ') ? -5 : 0}">${q}</tspan>`)
        .join('')}<tspan class="rv" x="${x.toFixed(1)}" dy="10">${a.c < 8 ? '–' : Math.round(a.v * 100)}</tspan></text>`;
    }).join('')}</svg>`;
  }
  // Score je Woche als Linie, senkrecht von 50 bis 100
  function weekly(W) {
    const L = W.filter(w => w.n),
      n = W.length,
      X = i => (n < 2 ? 150 : 18 + (i * 264) / (n - 1)),
      Y = v => 78 - Math.max(0, Math.min(1, (v - 0.5) / 0.5)) * 62,
      pts = W.map((w, i) => ({ w, i, x: X(i), y: Y(w.v) })).filter(p => p.w.n);
    return `<svg class="weekly" viewBox="0 0 300 100" role="img" aria-label="Score je Woche: ${L.map(w => `${date(w.k)} ${Math.round(w.v * 100)}`).join(', ')}">${[0.5, 0.75, 1].map(v => `<line x1="10" x2="290" y1="${Y(v)}" y2="${Y(v)}" stroke="#ffffff1c"/>`).join('')}${pts.length > 1 ? `<path d="M${pts[0].x} 78 ${pts.map(p => `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')} L${pts[pts.length - 1].x.toFixed(1)} 78Z" fill="#e9b84a26"/><polyline points="${pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')}" fill="none" stroke="#e9b84a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : ''}${pts.map(p => `<g ${p.w.n < 10 ? 'opacity=".5"' : ''}><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="#fff" stroke="#8a6014"/><text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" text-anchor="middle" class="wv">${Math.round(p.w.v * 100)}</text></g>`).join('')}${W.map((w, i) => `<text x="${X(i).toFixed(1)}" y="95" text-anchor="middle" class="wd">${i === n - 1 ? 'jetzt' : date(w.k)}</text>`).join('')}</svg>`;
  }
  const ICON = {
    bad: '<svg viewBox="0 0 20 20"><path d="M10 4v8m0 3.2v.3" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>',
    good: '<svg viewBox="0 0 20 20"><path d="M5 10.5l3.4 3.4L15 6.8" stroke="#06210f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    info: '<svg viewBox="0 0 20 20"><path d="M10 9v6M10 5v.3" stroke="#fff" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>'
  };

  function overview(c) {
    const r = c.r,
      p = c.plan,
      G = c.goal;
    const tips =
      r.tips
        .map(
          t =>
            `<button class="tipp ${t.kind}" data-go="${t.go}"><i>${ICON[t.kind]}</i><b>${t.head}</b><span>${typeof t.text === 'string' ? t.text : who(t.text.foe, c) + t.text.t}</span></button>`
        )
        .join('') || note('Noch nichts Auffälliges. Je mehr Hände du spielst, desto mehr findet die Analyse.');
    const task = (on, t, btn) => `<div class="task ${on ? 'on' : ''}"><i>${on ? '✓' : ''}</i><span>${t}</span>${btn && !on ? btn : ''}</div>`;
    const open = c.open(p && p.id).length || c.open().length,
      done = p ? (p.l >= 1) + (p.d >= p.g) + (p.h >= G.h) : 0;
    const plan = p
      ? `<p><b>Schwerpunkt:</b> ${c.leak[p.id].h}</p>${task(p.l >= 1, `Lektion ${c.leak[p.id].lesson} schaffen`, `<button class="mini go" data-l="${c.leak[p.id].lesson}">Los</button>`)}${task(p.d >= p.g, p.g ? `Eigene Fehler lösen: ${Math.min(p.d, p.g)} von ${p.g}` : 'Keine Fehler offen', open ? '<button class="mini go" data-drill="' + p.id + '">Üben</button>' : '')}${task(p.h >= G.h, `Hände spielen: ${Math.min(p.h, G.h)} von ${G.h}`, '<button class="mini go" data-play="1">Spielen</button>')}<p class="rule"><b>Deine Regel:</b> ${c.leak[p.id].tip}</p>${p.ok ? note('Geschafft. Am Montag kommt ein neuer Plan.') : note(`${done} von 3 erledigt. Wenn alles abgehakt ist, bekommst du eine Level-Truhe.`)}`
      : note('Sobald eine klare Schwäche gefunden ist, steht hier dein Plan für die Woche.');
    const wk = r.weeks.slice(
        Math.max(
          0,
          Math.min(
            r.weeks.findIndex(w => w.n),
            3
          )
        )
      ),
      A = r.axes.filter(a => a.c >= 8).sort((a, b) => b.v - a.v),
      hi = A[0],
      lo = A.slice().sort((a, b) => b.loss - a.loss || a.v - b.v)[0];
    const ladder = `<div class="steps">${r.steps.map((s, i) => `<i class="${i < r.level ? 'was' : i === r.level ? 'now' : ''}"></i>`).join('')}</div>`;
    return `<div class="an top">${box('', `<div class="sc">${ring(r.score)}<div><small>Dein Score</small><b>${r.grade}</b>${ladder}<span>${r.next ? `Noch ${r.next.miss} ${r.next.miss === 1 ? 'Punkt' : 'Punkte'} bis „${r.next.name}“` : 'Höchste Stufe erreicht'}</span>${r.trend === null ? '' : `<span class="${r.trend > 0 ? 'besser' : r.trend < 0 ? 'schlechter' : ''}">${r.trend === 0 ? 'Gleich wie zuletzt' : `${sg(r.trend)} zu den Wochen davor`}</span>`}</div></div>${r.cost === null ? '' : `<p class="big">Deine Fehler kosten dich etwa <b>${de(r.cost, r.cost < 20 ? 1 : 0)} ${BB}</b> je 100 Hände.</p><p class="fine">An deinem Tisch (${c.stake}) sind das rund ${c.full(+(r.cost * c.bb).toPrecision(2))} Chips.</p>`}${note(`Der Score zeigt, wie oft du richtig liegst. Die Kosten zeigen, wie schlimm die Fehler waren. Aus ${c.full(r.n)} Entscheidungen der letzten vier Wochen.`)}`, 'hero')}
      ${box('Dein Profil', A.length < 3 ? note('Das Profil kommt nach ein paar mehr Händen.') : `${radar(r.axes)}<div class="best"><p><small>Das kannst du am besten</small><b>${hi.n}</b> ${Math.round(hi.v * 100)}</p><p><small>Hier verlierst du am meisten</small><b>${lo.n}</b> ${Math.round(lo.v * 100)}</p></div>`, 'prof5')}</div>
      ${box('Was auffällt', `<div class="tips">${tips}</div>`)}
      <div class="an two">${box('Dein Plan für diese Woche', plan, 'plan')}${box('Score je Woche', weekly(wk) + '<h3 class="sub">Score je Spielphase</h3>' + r.streets.map(s => meter(s.n, s.v, s.c)).join(''))}</div>`;
  }

  function leaks(c) {
    const r = c.r,
      card = (x, i) => {
        const n = c.open(x.id).length;
        return `<div class="leak"><b><i class="no1">${i + 1}</i>${x.l.h}</b>${x.bb !== null && x.loss ? `<em class="cost">${de(x.bb, x.bb < 20 ? 1 : 0)} ${BB} je 100 Hände</em>` : x.trend ? `<em class="${x.trend}">${ARW[x.trend]}</em>` : ''}${x.share ? `<div class="share"><div><i style="width:${Math.max(2, x.share * 100)}%"></i></div><span>${pct(x.share)} deiner Fehlerkosten${x.trend ? `, ${ARW[x.trend]}` : ''}</span></div>` : ''}<p>${x.l.t(x.m, x.c)}</p><p class="q">${x.l.tip}</p><div class="btn2">${n ? `<button class="set gold" data-drill="${x.id}"><b>Fehler üben</b><small>${n} eigene ${n === 1 ? 'Hand' : 'Hände'}</small></button>` : ''}<button class="set" data-l="${x.l.lesson}"><b>Lektion ${x.l.lesson}</b><small>${c.L(x.l.lesson).title}</small></button></div></div>`;
      };
    return `<div class="an two wideL"><section class="col">${r.weak.length ? r.weak.map(card).join('') : box('Keine klare Schwäche gefunden', '<p>Stark. In den letzten vier Wochen machst du nirgends auffällig viele Fehler.</p>')}</section>
      <section class="col">${box(
        'Alle Bereiche',
        `<div class="rows1">${r.rows
          .slice()
          .sort((a, b) => (a.c < 8) - (b.c < 8) || b.rate - a.rate)
          .map(
            x =>
              `<div><span>${x.l.good}</span>${x.c < 8 ? '<small>noch offen</small>' : `<i class="mb"><u class="${x.rate >= 0.2 ? 'm' : 'p'}" style="width:${(1 - x.rate) * 100}%"></u></i><em class="${x.rate >= 0.2 ? 'schlechter' : 'besser'}">${pct(1 - x.rate)}</em>`}</div>`
          )
          .join('')}</div>${note('So oft hast du dich dort richtig entschieden, das Schwächste steht oben. Letzte vier Wochen.')}`
      )}
      ${box('Wie die Kosten entstehen', `<p>Bei jeder Entscheidung vergleicht der Trainer deine Wahl mit der besten. Der Unterschied sind die Kosten.</p>${note('Geeicht an 160.000 nachgespielten Entscheidungen gegen genau diese Bots. Die Reihenfolge deiner Fehler stimmt, die echten Verluste sind meist noch etwas höher.')}`)}</section></div>`;
  }

  const actText = e => `${{ preflop: 'Vor dem Flop', flop: 'Flop', turn: 'Turn', river: 'River' }[e.r.street]}: ${e.r.did}`;
  function errors(c) {
    const L = c.errs.slice().sort((a, b) => (a.ok ? 1 : 0) - (b.ok ? 1 : 0) || b.r.loss - a.r.loss),
      open = c.open().length;
    if (!L.length)
      return box(
        'Meine Fehler',
        '<p>Hier landen deine teuersten Fehler von selbst. Du kannst jede Hand noch einmal spielen, bis du sie richtig löst.</p>'
          + note('Bisher ist nichts dabei. Spiel ein paar Hände.')
      );
    return `<div class="bar2"><div><b>${open ? `${open} ${open === 1 ? 'Fehler' : 'Fehler'} offen` : 'Alles gelöst'}</b><span>Du bekommst genau die Situation von damals und entscheidest neu.</span></div>${open ? '<button class="act go" data-drill="">Fehler üben</button>' : ''}</div>
      <div class="errs">${L.map(e => `<button data-e="${e.id}" class="${e.ok ? 'done' : ''}"><span class="five">${e.s.players[0].hole.map(x => c.card(x)).join('')}</span><span><b>${actText(e)}</b><small>${e.ok ? 'Gelöst ✓' : `besser: ${e.r.best}`}, ${date(e.d)}</small></span><em>${e.r.loss ? '−' + de(e.r.loss) : ''}<small>${BB}</small></em></button>`).join('')}</div>${note('Die 40 wichtigsten Fehler bleiben auf diesem Gerät gespeichert.')}`;
  }

  function pro(c) {
    const T = { high: 'zu oft', low: 'zu selten', ok: 'passt', '': 'noch offen' },
      W = { high: 'sehr hoch', low: 'niedrig', ok: 'passt', '': 'noch offen' },
      lines = c.r.lines,
      sel = lines.find(x => x.l.id === c.line) || lines.find(x => x.state === 'high' || x.state === 'low') || lines[0],
      l = sel.l,
      word = x => (/wsd|wwsf/.test(x.l.id) ? W : T)[x.state];
    const track = x =>
      `<i class="zone"><s style="left:${x.lo * 100}%;width:${(x.hi - x.lo) * 100}%"></s>${x.n ? `<u style="left:${Math.min(98, Math.max(2, x.v * 100))}%"></u>` : ''}</i>`;
    return `<div class="an two wideL"><section class="pan pro">${lines.map(x => `<button data-line="${x.l.id}" aria-pressed="${x === sel}"><span>${x.l.n}</span>${track(x)}<b>${x.n ? pct(x.v) : '–'}</b><em class="s-${x.state || 'none'}">${word(x)}</em></button>`).join('')}</section>
      <section class="pan"><h3>${l.n}</h3><p>${l.what}</p><div class="vs3"><div><b>${sel.n ? pct(sel.v) : '–'}</b>du</div>${sel.ref === null ? '' : `<div><b>${sel.n ? pct(sel.ref) : '–'}</b>Trainer</div>`}<div><b>${Math.round(sel.lo * 100)}–${Math.round(sel.hi * 100)} %</b>gut</div></div><p>${sel.state === 'high' ? l.high : sel.state === 'low' ? l.low : sel.state === 'ok' ? 'Das passt so.' : `Noch zu wenig Hände: ${sel.n} von ${l.min}.`}</p>${note(`${sel.ref === null ? 'Gut heißt: so spielt der Trainer an diesen Tischen.' : 'Der Trainer hatte dieselben Karten und dieselben Situationen wie du.'} Profis nennen den Wert ${l.en}. An echten Tischen mit 6 Leuten sind ${l.pro} üblich, hier wird aber viel öfter mitgegangen.`)}${note(`Punkt: du. Grün: guter Bereich. Berechnet aus ${sel.n} Situationen.`)}</section></div>`;
  }

  const R = 'AKQJT98765432';
  // Rot für Verlust, Blau für Gewinn, Grau in der Mitte; Farbe wird mit dem Betrag kräftiger
  const mix = (a, b, t) =>
    '#'
    + [1, 3, 5]
      .map(i =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, '0')
      )
      .join('');
  function hands(c) {
    const S = c.r.sh,
      mode = c.heat,
      val = k => S[k] || [0, 0, 0, 0, 0],
      top = Math.max(
        8,
        ...Object.values(S)
          .map(e => Math.abs(e[2]))
          .sort((a, b) => b - a)
          .slice(4, 5)
      );
    const cell = (i, j) => {
      const k = i === j ? R[i] + R[i] : i < j ? R[i] + R[j] + 's' : R[j] + R[i] + 'o',
        e = val(k);
      let bg = '';
      if (e[0])
        bg =
          mode === 'net'
            ? e[1]
              ? mix('#4a4f52', e[2] >= 0 ? '#3987e5' : '#e05a50', Math.min(1, Math.sqrt(Math.abs(e[2]) / top)))
              : '#2b3033'
            : mix('#2b3033', '#e9b84a', mode === 'play' ? e[1] / e[0] : e[4] / e[0]);
      return `<button data-k="${k}" aria-pressed="${k === c.cell}" ${bg ? `style="background:${bg}"` : 'class="no"'}>${k.slice(0, 2)}</button>`;
    };
    const e = c.cell && S[c.cell],
      kind = c.cell ? (c.cell.length === 2 ? 'Paar' : c.cell[2] === 's' ? 'gleiche Farbe' : 'verschiedene Farben') : '';
    const info = !c.cell
      ? '<p>Tippe auf eine Hand. Oben rechts sind zwei Karten gleicher Farbe, unten links verschiedene Farben, in der Mitte die Paare.</p>'
      : `<div class="kh"><b>${c.cell.slice(0, 2)}</b><span>${kind}</span></div>`
        + (e
          ? `<div class="vs3"><div><b>${e[0]}</b>bekommen</div><div><b>${e[1]}</b>gespielt</div><div><b>${sg(e[2])}</b>${BB}</div></div><p>${e[4] / e[0] > 0.6 ? 'Der Trainer spielt sie meistens.' : e[4] / e[0] < 0.25 ? 'Der Trainer wirft sie fast immer weg.' : 'Der Trainer spielt sie je nach Platz.'}</p>`
          : '<p>Diese Hand hattest du noch nicht.</p>');
    const P = c.r.pos,
      mx = Math.max(1, ...P.map(p => Math.abs(p.bb)));
    return `<div class="an hm"><section class="pan"><div class="seg" id="hseg">${[
      ['net', 'Gewinn'],
      ['play', 'Gespielt'],
      ['ref', 'Trainer']
    ]
      .map(([k, n]) => `<button data-heat="${k}" aria-pressed="${k === mode}">${n}</button>`)
      .join(
        ''
      )}</div><div class="hx">${[...R].map((_, i) => [...R].map((_, j) => cell(i, j)).join('')).join('')}</div>${note(mode === 'net' ? 'Blau: Gewinn. Rot: Verlust. Grau: weggeworfen oder null. Alle Hände seit Beginn.' : mode === 'play' ? 'Je goldener, desto öfter hast du die Hand gespielt.' : 'Je goldener, desto öfter hätte der Trainer die Hand gespielt.')}</section>
      <section class="col">${box('', info, 'kinfo')}${box('Dein Platz am Tisch', P.length ? `<div class="pos"><div class="hd"><span></span><small>je 100 Hände</small><small>gespielt</small></div>${P.map(p => `<div class="${p.sure ? '' : 'faint'}"><span>${p.name}</span><i class="bal"><u class="${p.bb >= 0 ? 'p' : 'm'}" style="${p.bb >= 0 ? 'left:50%' : 'right:50%'};width:${(Math.abs(p.bb) / mx) * 48}%"></u></i><b>${sg(p.bb)}</b><small>${pct(p.vpip)}</small></div>`).join('')}</div>${note('In den Blinds verliert fast jeder etwas, weil man dort zahlen muss. Am Button sollte am meisten stehen.' + (c.r.total < 300 ? ' Bei so wenigen Händen schwankt das noch stark.' : '') + (P.some(p => !p.sure) ? ' Blass heißt: Das kann noch Zufall sein.' : ''))}` : note('Kommt nach der ersten echten Hand.'))}</section></div>`;
  }

  const LINE = [
    ['net', 'Ergebnis', '#e9b84a', ''],
    ['sd', 'Mit Aufdecken', '#3987e5', ''],
    ['ns', 'Ohne Aufdecken', '#199e70', ''],
    ['fair', 'Bei normalem Glück', '#e8ece9', '5 4']
  ];
  // Das Urteil in Alltagssprache mit den Gründen, direkt unter der Kurve
  function verdict(u, c) {
    const kachel = x => {
      const t = x.go ? 'button' : 'div';
      return `<${t} class="tipp ${x.kind}" ${x.go ? `data-go="${x.go}"` : ''}><i>${ICON[x.kind]}</i><b>${x.head}</b><span>${x.text}</span></${t}>`;
    };
    return `<section class="pan urt ${u.art}"><div class="uh"><h3>Was heißt das?</h3><strong>${u.kopf}</strong><p>${u.satz}</p>${u.tipp ? `<p class="q"><b>Das hilft dir am meisten:</b> ${u.tipp.text}</p><button class="mini go" data-l="${u.tipp.lesson}">Lektion ${u.tipp.lesson} üben</button>` : ''}</div><div class="uw"><h3>Warum?</h3><div class="tips">${u.warum.map(kachel).join('')}</div></div></section>`;
  }
  // Was die vier Linien bedeuten und wie sie bei dir aussehen
  function lines(r, u) {
    const je = x => `${sg(x)} je 100 Hände`,
      L = [
        [
          'net',
          'Alles zusammen. Steigt die Linie, gewinnst du.',
          u.v > 15 ? ['besser', 'Du bist im Plus.'] : u.v < -15 ? ['schlechter', 'Du bist im Minus.'] : ['', 'Ungefähr null.']
        ],
        [
          'sd',
          'Nur Hände, in denen am Ende die Karten gezeigt wurden. Die Linie sollte steigen.',
          u.sd > 20
            ? ['besser', `Gut: ${je(u.sd)}.`]
            : u.sd < -20
              ? ['schlechter', `Zu oft mitgegangen: ${je(u.sd)}.`]
              : ['', `Geht so: ${je(u.sd)}.`]
        ],
        [
          'ns',
          'Nur Hände, in denen vorher alle bis auf einen ausgestiegen sind. Ein kleines Minus ist normal, weil die Blinds Geld kosten.',
          u.ns < -75 ? ['schlechter', `Zu viel: ${je(u.ns)}, normal sind etwa ${sg(-Urteil.BLINDS)}.`] : ['besser', `Normal: ${je(u.ns)}.`]
        ],
        [
          'fair',
          'So stündest du, wenn jedes All-in genau nach deiner Chance ausgegangen wäre.',
          Math.abs(r.luck) < 5
            ? ['', 'Fast gleich wie Gold: weder Glück noch Pech.']
            : r.luck > 0
              ? ['', `Gold liegt ${sg(r.luck).slice(1)} darüber: Du hattest Glück.`]
              : ['', `Gold liegt ${sg(r.luck).slice(1)} darunter: Du hattest Pech.`]
        ]
      ];
    return `<div class="erk li">${L.map(([k, t, [cl, b]]) => {
      const [, n, col, d] = LINE.find(l => l[0] === k);
      return `<div>${strich(col, d)}<p><b>${n}:</b> ${t} <em class="${cl}">${b}</em></p></div>`;
    }).join('')}</div>`;
  }
  function course(c) {
    const r = c.r,
      C = r.curve,
      u = Urteil.from(r);
    let chart = note('Die Kurve kommt nach den ersten echten Händen.');
    if (C.length > 2) {
      const all = C.flatMap(p => LINE.map(l => p[l[0]])),
        hi = Math.max(5, ...all),
        lo = Math.min(-5, ...all),
        X = h => (h / r.total) * 300,
        Y = v => 4 + ((hi - v) / (hi - lo)) * 102;
      chart = `<div class="cv" id="cv"><svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">${u.fall ? `<rect x="${X(u.fall.a).toFixed(1)}" y="0" width="${(X(u.fall.b) - X(u.fall.a)).toFixed(1)}" height="110" fill="#e0564c" opacity=".38"/>` : ''}<line x1="0" x2="300" y1="${Y(0)}" y2="${Y(0)}" stroke="#ffffff40" vector-effect="non-scaling-stroke"/><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b84a" stop-opacity=".34"/><stop offset="1" stop-color="#e9b84a" stop-opacity=".03"/></linearGradient></defs><polygon points="0,${Y(0).toFixed(1)} ${C.map(p => X(p.h).toFixed(1) + ',' + Y(p.net).toFixed(1)).join(' ')} 300,${Y(0).toFixed(1)}" fill="url(#cg)"/>${LINE.slice()
        .reverse()
        .map(
          ([k, , col, dash]) =>
            `<polyline points="${C.map(p => X(p.h).toFixed(1) + ',' + Y(p[k]).toFixed(1)).join(' ')}" fill="none" stroke="${col}" stroke-width="${k === 'net' ? 3.2 : 1.6}" ${k === 'net' ? '' : 'opacity=".85"'} stroke-linejoin="round" ${dash ? `stroke-dasharray="${dash}"` : ''} vector-effect="non-scaling-stroke"/>`
        )
        .join(
          ''
        )}</svg><span class="ax" style="top:0">${sg(hi)}</span><span class="ax" style="bottom:0">${sg(lo)}</span><u id="cross" hidden></u></div><div class="lg" id="lg">${legend(C[C.length - 1])}</div>`;
    }
    const strip = (L, min) =>
      L.some(x => x.c >= min) ? L.map(x => meter(x.n, x.v, x.c >= min ? x.c : 0)).join('') : note('Braucht noch mehr Hände.');
    return `${box(`Deine Kurve${r.total ? ` über ${c.full(r.total)} Hände` : ''}`, chart + (C.length > 2 ? note('Alles in Big Blinds. Tippe auf die Kurve, dann siehst du die Werte an dieser Stelle.') : ''))}${verdict(u, c)}<div class="an two wideL"><section class="col">${C.length > 2 ? box('Was die Linien sagen', lines(r, u)) : ''}
      ${box(
        'Letzte Sitzungen',
        r.ses.length
          ? `<div class="sess"><div class="hd"><small>Tag</small><small>Hände</small><small>Ergebnis</small><small>Score</small></div>${r.ses
              .slice(0, 6)
              .map(
                s =>
                  `<div><span>${date(s.d)}</span><span>${s.h || '–'}</span><b class="${s.net > 0 ? 'besser' : s.net < 0 ? 'schlechter' : ''}">${s.h ? sg(s.net) + ' ' + BB : 'nur geübt'}</b><span>${s.n >= 5 ? Math.round((s.sc / s.n) * 100) : '–'}</span></div>`
              )
              .join('')}</div>`
          : note('Noch keine Sitzung.')
      )}</section>
      <section class="col">${box('Glück oder Können?', chance(r.rate, c) + '<h3 class="sub">Glück bei All-ins</h3>' + (Math.abs(r.luck) < 1 ? '<p>Bei All-ins lief es bisher genau im Schnitt.</p>' : `<p class="big">Bei All-ins hattest du <b>${r.luck > 0 ? 'Glück' : 'Pech'}: ${sg(r.luck)} ${BB}</b></p>${note('Verglichen wird, was du nach deinen Chancen hättest bekommen müssen und was du bekommen hast.')}`))}
      ${box('Score nach Dauer', strip(r.len, 20))}${box('Score nach Uhrzeit', strip(r.hours, 20))}
      ${box('Gegen wen du gewinnst', r.foes.length ? `<div class="foes">${(r.foes.length > 6 ? r.foes.slice(0, 3).concat(r.foes.slice(-3)) : r.foes).map(f => `<div>${f.bot ? `<span class="ava">${c.face(f.bot)}</span>` : '<span class="ava"></span>'}<span>${who(f, c)}</span><b class="${f.z >= 0 ? 'besser' : 'schlechter'}">${sg(f.z)}</b></div>`).join('')}</div>${note('Zusammen in Big Blinds, ab 10 gemeinsamen Händen.')}` : note('Kommt ab 10 gemeinsamen Händen.'))}</section></div>`;
  }
  const strich = (col, d) => `<i style="${d ? `background:repeating-linear-gradient(90deg,${col} 0 4px,#0000 4px 7px)` : `background:${col}`}"></i>`;
  const legend = p =>
    LINE.map(([k, n, col, d]) => `<span>${strich(col, d)}${n} <b>${sg(p[k])}</b></span>`).join('') + `<span>nach Hand <b>${p.h}</b></span>`;

  // Durchschnitt je 100 Hände mit 95-%-Bereich, jedes Zeichen im Bild wird darunter erklärt
  function chance(q, c) {
    if (!q || q.n < 30) return note('Ob dein Ergebnis Können ist, zeigt sich nach etwa 100 Händen.');
    const a = Math.min(q.lo, 0),
      b = Math.max(q.hi, 0),
      w = (b - a) * 1.24 || 1,
      X = v => +(((v - a) / w) * 100 + 9.7).toFixed(1),
      f = x => sg(x),
      k = Urteil.noch(q),
      minus = q.v < 0,
      seite = minus ? 'links' : 'rechts',
      chips = +(Math.abs(q.v) * c.bb).toPrecision(2);
    const fazit =
      q.n < 100
        ? 'Für ein Urteil sind es noch zu wenige Hände. Ab 100 Händen siehst du hier mehr.'
        : q.sure
          ? `Der ganze Balken liegt ${seite} von der 0. Dein ${minus ? 'Verlust' : 'Gewinn'} ist also <b class="${minus ? 'schlechter' : 'besser'}">statistisch signifikant</b>: Das ist kaum noch ${minus ? 'Pech' : 'Glück'}.`
          : `Die 0 liegt noch im Balken. Dein ${minus ? 'Verlust' : 'Gewinn'} kann also <b>noch Zufall</b> sein.${k ? ` Spielst du so weiter, weißt du es nach insgesamt etwa ${c.full(k)} Händen.` : ''}`;
    return `<p class="big">Im Durchschnitt <b>${f(q.v)} ${BB}</b> je 100 Hände</p>${note(`An deinem Tisch (${c.stake}) sind das rund ${c.full(chips)} Chips ${minus ? 'Verlust' : 'Gewinn'}.`)}<div class="ci" role="img" aria-label="Durchschnitt ${f(q.v)}, möglicher Bereich von ${f(q.lo)} bis ${f(q.hi)}"><em class="m" style="width:${X(0)}%">Verlust</em><em class="p" style="left:${X(0)}%">Gewinn</em><i class="${q.sure ? (minus ? 'm' : 'p') : ''}" style="left:${X(q.lo)}%;width:${(((q.hi - q.lo) / w) * 100).toFixed(1)}%"></i><s style="left:${X(0)}%"></s><u style="left:${X(q.v)}%"></u><small style="left:${X(0)}%">0</small></div><div class="erk ce"><div><u></u><p><b>Der Punkt</b> bist du: ${f(q.v)}.</p></div><div><i></i><p><b>Der Balken</b> zeigt, wie weit Glück und Pech dein Ergebnis noch verschieben können: von ${f(q.lo)} bis ${f(q.hi)}.</p></div><div><s></s><p><b>Die 0</b> ist die Grenze. Links davon verlierst du auf Dauer, rechts davon gewinnst du.</p></div></div><p class="q"><b>Bei dir:</b> ${fazit}</p>${note(`95-%-Bereich aus ${c.full(q.n)} Händen. Je mehr Hände, desto kürzer wird der Balken. Dein Score hängt nicht am Glück, denn er bewertet jede Entscheidung einzeln.`)}`;
  }

  function wait(c) {
    const r = c.r,
      n = c.need;
    return `<div class="wait"><h3>Deine Spielanalyse</h3><p>Das Spiel bewertet jede deiner Entscheidungen. Daraus entstehen dein Score, deine Schwächen, deine teuersten Fehler zum Nachspielen und ein Plan für die Woche.</p><p><b>${r.n} von ${n} Entscheidungen</b></p><div class="mtr"><i style="width:${(r.n / n) * 100}%"></i></div><p>Entscheidungen mit Tipp zählen nicht.</p><button class="act go" data-play="1">Jetzt spielen</button></div>`;
  }
  const page = c =>
    c.r.need
      ? wait(c)
      : `<div class="seg six" id="anseg">${TABS.map((t, i) => `<button data-tab="${i}" aria-pressed="${i === c.tab}">${t}${i === 2 && c.open().length ? ` <small>${c.open().length}</small>` : ''}</button>`).join('')}<button id="anwhy" aria-label="Diese Seite erklären">?</button></div>`
        + [overview, leaks, errors, pro, hands, course][c.tab](c);
  root.Check = { page, legend, TABS, de, sg };
})(window);
