/* Hintergrundmusik. Mitgelieferte Stücke liegen in musik/. Eigene Lieder wählt jeder auf seinem Gerät aus;
   sie liegen nur dort im Browserspeicher (IndexedDB) und werden nirgends hochgeladen.
   Reihenfolge: gemischter Stapel je Auswahl, den sich das Gerät merkt. Erst wenn alle dran waren, wird neu gemischt. */
(function (root) {
  'use strict';
  // Jazz von Kevin MacLeod, CC BY 4.0: Nennung unter Einstellungen > Musik > Quellen und in musik/QUELLEN.md
  const JAZZ = {
    'airport-lounge.m4a': 'Airport Lounge',
    'apero-hour.m4a': 'Apero Hour',
    'as-i-figure.m4a': 'As I Figure',
    'backbay-lounge.m4a': 'Backbay Lounge',
    'bossa-antigua.m4a': 'Bossa Antigua',
    'backed-vibes-clean.m4a': 'Backed Vibes (clean)',
    'bass-walker.m4a': 'Bass Walker',
    'george-street-shuffle.m4a': 'George Street Shuffle',
    'lobby-time.m4a': 'Lobby Time',
    'long-stroll.m4a': 'Long Stroll',
    'shades-of-spring.m4a': 'Shades of Spring',
    'deuces.m4a': 'Deuces',
    'hard-boiled.m4a': 'Hard Boiled',
    'sidewalk-shade.m4a': 'Sidewalk Shade',
    'acid-trumpet.m4a': 'Acid Trumpet',
    'deadly-roulette.m4a': 'Deadly Roulette',
    'fast-talkin.m4a': 'Fast Talkin',
    'faster-does-it.m4a': 'Faster Does It',
    'hep-cats.m4a': 'Hep Cats',
    'mining-by-moonlight.m4a': 'Mining by Moonlight',
    'no-good-layabout.m4a': 'No Good Layabout',
    'on-hold-for-you.m4a': 'On Hold for You',
    'poppers-and-prosecco.m4a': 'Poppers and Prosecco',
    'rollin-at-5.m4a': 'Rollin at 5',
    'samba-isobel.m4a': 'Samba Isobel',
    'spy-glass.m4a': 'Spy Glass',
    'vibing-over-venus.m4a': 'Vibing Over Venus'
  };
  // Gesang von Free Music Archive (Pierce Murphy CC BY 4.0, Dazie Mae und Here's How CC BY-NC-SA): Nennung unter Einstellungen > Musik > Quellen
  const VOX = {
    'v-heart-like-a-wave.m4a': ['Heart Like A Wave', 'Pierce Murphy'],
    'v-devil-in-a-falling-sky.m4a': ['Devil In A Falling Sky', 'Pierce Murphy'],
    'v-bad-way.m4a': ['Bad Way', 'Pierce Murphy'],
    'v-life-is-a-fine-line.m4a': ['Life Is A Fine Line', 'Pierce Murphy'],
    'v-solitaire.m4a': ['Solitaire', 'Pierce Murphy'],
    'v-ikaros.m4a': ['Ikaros', 'Pierce Murphy'],
    'v-centerpiece.m4a': ['Centerpiece', 'Pierce Murphy'],
    'v-delphi.m4a': ['Delphi', 'Pierce Murphy'],
    'v-same-old.m4a': ['Same Old', 'Pierce Murphy'],
    'v-turn-to-rome.m4a': ['Turn To Rome', 'Pierce Murphy'],
    'v-sparkling-impermanence.m4a': ['Sparkling Impermanence', 'Pierce Murphy'],
    'v-any-single-thing.m4a': ['Any Single Thing', 'Pierce Murphy'],
    'v-athens.m4a': ['Athens', 'Pierce Murphy'],
    'v-among-the-stars.m4a': ['Among The Stars', 'Pierce Murphy'],
    'v-ashes-of-paradise.m4a': ['Ashes Of Paradise', 'Pierce Murphy'],
    'v-caldera-blue.m4a': ['Caldera Blue', 'Pierce Murphy'],
    'v-if-you-won-t-choose-me.m4a': ["If You Won't Choose Me", 'Pierce Murphy'],
    'v-try-to-be-nice.m4a': ['Try To Be Nice', 'Pierce Murphy'],
    'v-just-give-it-time.m4a': ['Just Give It Time', 'Pierce Murphy'],
    'v-will-you-whisper.m4a': ['Will You Whisper', 'Pierce Murphy'],
    'v-sofa.m4a': ['Sofa', 'Dazie Mae'],
    'v-at-the-begining-of-love.m4a': ['At the Begining of Love', 'Dazie Mae'],
    'v-two-timing-lady.m4a': ['Two-Timing Lady', 'Dazie Mae'],
    'v-the-miss-the-man.m4a': ['The Miss & the Man', 'Dazie Mae'],
    'v-a-far-point.m4a': ['A Far Point', 'Dazie Mae'],
    'v-i-loved-another.m4a': ['I Loved Another', 'Dazie Mae'],
    'v-grey-roses.m4a': ['Grey Roses', 'Dazie Mae'],
    'v-paris-to-london-back.m4a': ['Paris To London & Back', 'Dazie Mae'],
    'v-the-business-of-breaking-men-s-hearts.m4a': ["The Business Of Breaking Men's Hearts", 'Dazie Mae'],
    'v-move-on.m4a': ['Move On', 'Dazie Mae'],
    'v-the-very-opposite-of-my-husband.m4a': ['The Very Opposite Of My Husband', 'Dazie Mae'],
    'v-call-me-dazie-mae.m4a': ['Call me Dazie Mae', 'Dazie Mae'],
    'v-a-new-love-affair.m4a': ['A New Love Affair', 'Dazie Mae'],
    'v-when-paris-is-singing.m4a': ['When Paris is Singing', 'Dazie Mae'],
    'v-sum-of-my-fears.m4a': ['Sum of My Fears', 'Dazie Mae'],
    'v-late-late-show.m4a': ['Late Late Show', "Here's How"],
    'v-my-heart-beats-like-a-hammer.m4a': ['My Heart Beats Like A Hammer', "Here's How"],
    'v-from-this-moment-on.m4a': ['From This Moment On', "Here's How"],
    'v-you-showed-me-the-way.m4a': ['You Showed Me The Way', "Here's How"],
    'v-ain-t-no-use.m4a': ["Ain't No Use", "Here's How"]
  };
  // Jeder Bildschirm hat eigene Stücke: ruhig im Menü, leicht und freundlich beim Lernen, mit Schwung am Tisch
  const SCENES = {
    menu: [
      'airport-lounge.m4a',
      'backbay-lounge.m4a',
      'backed-vibes-clean.m4a',
      'lobby-time.m4a',
      'shades-of-spring.m4a',
      'sidewalk-shade.m4a',
      'vibing-over-venus.m4a',
      'bossa-antigua.m4a',
      'long-stroll.m4a'
    ],
    lernen: ['apero-hour.m4a', 'poppers-and-prosecco.m4a', 'samba-isobel.m4a', 'on-hold-for-you.m4a', 'rollin-at-5.m4a'],
    tisch: [
      'as-i-figure.m4a',
      'bass-walker.m4a',
      'deuces.m4a',
      'george-street-shuffle.m4a',
      'hard-boiled.m4a',
      'acid-trumpet.m4a',
      'deadly-roulette.m4a',
      'faster-does-it.m4a',
      'hep-cats.m4a',
      'mining-by-moonlight.m4a',
      'no-good-layabout.m4a',
      'spy-glass.m4a',
      'fast-talkin.m4a'
    ]
  };
  const LIST = { ruhig: Object.keys(JAZZ), stimme: Object.keys(VOX), beides: [] },
    KEY = 'pokertisch.musik',
    RISE = 15;
  let dk = null,
    dkTo = 1,
    scene = 'menu',
    tok = 0,
    soft = 0,
    kind = 'aus',
    vol = 40,
    ac = null,
    gain = null,
    el = null,
    own = [],
    cur = null,
    url = '',
    pause = 0,
    misses = 0,
    busy = null,
    fresh = true,
    want = false,
    bags = {};
  try {
    bags = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {}
  const loud = v => Math.pow(v / 100, 1.6) * 1.4;

  // ---- Speicher für eigene Lieder
  let dbp = null;
  const db = () =>
    (dbp =
      dbp
      || new Promise((ok, no) => {
        const r = indexedDB.open('pokertisch-musik', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('lieder', { keyPath: 'id', autoIncrement: true });
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error);
      }));
  const tx = async (mode, fn) => {
    const t = (await db()).transaction('lieder', mode),
      q = fn(t.objectStore('lieder'));
    return new Promise((ok, no) => {
      t.oncomplete = () => ok(q && q.result);
      t.onerror = t.onabort = () => no(t.error);
    });
  };
  const ready = (async () => {
    try {
      await tx('readonly', s => {
        const c = s.openCursor();
        c.onsuccess = () => {
          const x = c.result;
          if (x) {
            own.push({ id: x.value.id, kind: x.value.kind, name: x.value.name });
            x.continue();
          }
        };
      });
    } catch (e) {
      own = [];
    }
  })();

  const group = k => {
    const o = own.filter(x => x.kind === k).map(x => x.id);
    return o.length ? o : k === 'ruhig' ? SCENES[scene] : LIST[k];
  }; // eigene Lieder ersetzen die mitgelieferten
  const tracks = () => (kind === 'beides' ? group('ruhig').concat(group('stimme')) : kind === 'aus' ? [] : group(kind));
  let likes = new Set();
  // Beides: ein Lied mit Gesang, eins ohne, immer im Wechsel (gemerkt auch über das Schließen hinweg)
  function next() {
    if (kind !== 'beides') return ziehe(kind);
    const k = (bags.wechsel || {}).last === 'stimme' ? 'ruhig' : 'stimme';
    bags.wechsel = { bag: [], last: k };
    return ziehe(k);
  }
  function ziehe(k) {
    const all = k === 'aus' ? [] : group(k);
    if (!all.length) return null;
    const bk = k === 'stimme' || own.some(x => x.kind === 'ruhig') ? k : k + '/' + scene,
      old = bags[bk] || {};
    let bag = (old.bag || []).filter(x => all.includes(x));
    if (!bag.length) {
      // gemochte Lieder liegen dreimal im Stapel, kommen also öfter
      bag = all.concat(...all.filter(x => likes.has(x)).map(x => [x, x]));
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      for (let i = 1; i < bag.length; i++)
        if (bag[i] === bag[i - 1]) {
          const j = bag.findIndex((x, k) => k > i && x !== bag[i] && bag[k - 1] !== bag[i] && bag[k + 1] !== bag[i]);
          if (j > 0) [bag[i], bag[j]] = [bag[j], bag[i]];
        }
      if (bag.length > 1 && bag[0] === old.last) bag.push(bag.shift());
    }
    const id = bag.shift();
    bags[bk] = { bag, last: id };
    try {
      localStorage.setItem(KEY, JSON.stringify(bags));
    } catch (e) {}
    return id;
  }
  async function pick() {
    // nächstes Lied bereitlegen
    const id = next();
    if (id === null) return;
    let src = 'musik/' + id;
    if (typeof id === 'number') {
      let r = null;
      try {
        r = await tx('readonly', s => s.get(id));
      } catch (e) {}
      if (!r) {
        own = own.filter(x => x.id !== id);
        return pick();
      }
      if (url) URL.revokeObjectURL(url);
      src = url = URL.createObjectURL(r.blob);
    }
    cur = id;
    el.src = src;
  }
  const load = () =>
    (busy =
      busy
      || pick().finally(() => {
        busy = null;
      }));
  function ramp(sec) {
    const g = gain.gain,
      t = ac.currentTime,
      to = Math.max(0.0002, loud(vol)),
      from = Math.max(to * 0.012, Math.min(g.value, to * 4));
    g.cancelScheduledValues(t);
    g.setValueAtTime(from, t);
    g.exponentialRampToValueAtTime(to, t + sec);
  }
  const go = () => {
    const p = el.play(),
      up = fresh ? RISE : soft || 2.5;
    soft = 0;
    if (p)
      p.then(
        () => {
          misses = 0;
          if (kind === 'aus' || !vol || document.hidden) return el.pause();
          if (want) {
            want = false;
            fresh = false;
            ramp(up);
          }
        },
        () => {}
      );
  };
  ready.then(() => {
    // Player und erstes Lied liegen schon vor der ersten Berührung bereit
    el = new Audio();
    el.preload = 'auto';
    el.onended = () => load().then(go);
    el.onerror = () => {
      if (cur !== null && ++misses < 5 && kind !== 'aus')
        setTimeout(() => {
          if (kind !== 'aus') load().then(go);
        }, 3000);
    };
    if (kind !== 'aus') load();
  });
  // tap: kommt von einer Berührung. Ohne sie nur starten, wenn der Browser Ton schon erlaubt (installierte App)
  function start(ctx, tap) {
    if (!ctx || kind === 'aus' || !vol || document.hidden) return;
    if (!el) {
      ready.then(() => start(ctx, tap));
      return;
    }
    if (!gain) {
      ac = ctx;
      gain = ac.createGain();
      gain.gain.value = 0;
      dk = ac.createGain();
      dk.gain.value = dkTo;
      ac.createMediaElementSource(el).connect(gain).connect(dk).connect(ac.destination);
      ac.addEventListener('statechange', () => {
        if (ac.state === 'running') start(ac);
      });
    } // über den Regler, weil iPhones el.volume ignorieren
    if (!tap && ac.state !== 'running') return;
    clearTimeout(pause);
    pause = 0;
    if (!el.paused) return;
    if (!want) {
      want = true;
      gain.gain.cancelScheduledValues(ac.currentTime);
      gain.gain.setValueAtTime(0, ac.currentTime);
    }
    if (misses >= 5) misses = 0;
    if (cur === null || !tracks().includes(cur)) load().then(go);
    else go();
  }
  function rest() {
    if (!gain) return;
    const g = gain.gain,
      t = ac.currentTime,
      v = g.value;
    g.cancelScheduledValues(t);
    g.setValueAtTime(v, t);
    g.linearRampToValueAtTime(0, t + 0.4);
    clearTimeout(pause);
    pause = setTimeout(() => {
      pause = 0;
      el.pause();
    }, 450);
  }
  function set(k, v) {
    const same = vol === v;
    kind = LIST[k] ? k : 'aus';
    vol = Math.max(0, Math.min(100, v));
    try {
      if (navigator.audioSession) navigator.audioSession.type = kind !== 'aus' && vol ? 'playback' : 'auto';
    } catch (e) {}
    /* iPhone: Spieltöne verschwinden sonst bei stummem Schalter, sobald kein Lied läuft */ if (!el) return;
    if (kind === 'aus' || !vol) return rest();
    const fits = tracks().includes(cur);
    if (pause) {
      clearTimeout(pause);
      pause = 0;
    }
    if (!gain || el.paused) {
      if (!fits) load();
      return;
    }
    if (!fits) load().then(go);
    if (!same || gain.gain.value < 0.001) ramp(0.4); // passt das laufende Lied auch zur neuen Auswahl, läuft es weiter
  }
  // Bildschirm gewechselt: passt das laufende Lied nicht mehr, sanft aus- und das nächste passende einblenden
  function place(s) {
    if (!SCENES[s] || s === scene) return;
    scene = s;
    if (!el || kind === 'aus' || tracks().includes(cur)) return;
    if (!gain || el.paused || !vol) {
      load();
      return;
    }
    const my = ++tok,
      g = gain.gain,
      t = ac.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + 1.5);
    setTimeout(() => {
      if (my !== tok || kind === 'aus' || el.paused) return;
      load().then(() => {
        if (my !== tok) return;
        want = true;
        soft = 4;
        go();
      });
    }, 1600);
  }
  // leiser, solange Lisa erklärt oder spricht (1 = normal)
  function duck(x, sec = 0.5) {
    if (dkTo === x) return;
    dkTo = x;
    if (!dk) return;
    const g = dk.gain,
      t = ac.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(x, t + sec);
  }
  const skip = () => {
    if (el && kind !== 'aus')
      load().then(() => {
        if (gain) {
          want = want || el.paused;
          go();
        }
      });
  };

  // ---- Eigene Lieder: einzelne Musikdateien oder ein ZIP mit Musik
  const TYPE = { mp3: 'audio/mpeg', m4a: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', opus: 'audio/ogg', wav: 'audio/wav', flac: 'audio/flac' },
    ext = n => n.split('.').pop().toLowerCase();
  async function unzip(f) {
    const tail = new DataView(await f.slice(Math.max(0, f.size - 66000)).arrayBuffer());
    let e = tail.byteLength - 22;
    while (e >= 0 && tail.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) return [];
    const count = tail.getUint16(e + 10, true),
      at = tail.getUint32(e + 16, true),
      size = tail.getUint32(e + 12, true),
      d = new DataView(await f.slice(at, at + size).arrayBuffer()),
      out = [];
    let p = 0;
    for (let i = 0; i < count && p + 46 <= d.byteLength; i++) {
      const how = d.getUint16(p + 10, true),
        len = d.getUint32(p + 20, true),
        n = d.getUint16(p + 28, true),
        skipTo = p + 46 + n + d.getUint16(p + 30, true) + d.getUint16(p + 32, true),
        off = d.getUint32(p + 42, true),
        name = new TextDecoder()
          .decode(new Uint8Array(d.buffer, p + 46, n))
          .split('/')
          .pop();
      p = skipTo;
      if (!TYPE[ext(name)] || name.startsWith('.')) continue;
      const head = new DataView(await f.slice(off, off + 30).arrayBuffer()),
        from = off + 30 + head.getUint16(26, true) + head.getUint16(28, true);
      let body = f.slice(from, from + len);
      if (how === 8 && root.DecompressionStream) body = await new Response(body.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
      else if (how) continue;
      out.push({ name, blob: body });
    }
    return out;
  }
  async function add(files, k, tell = () => {}) {
    // gibt die Zahl der neuen Lieder zurück
    let list = [];
    for (const f of files) {
      if (ext(f.name) === 'zip' || /zip/.test(f.type)) list.push(...(await unzip(f)));
      else if (TYPE[ext(f.name)] || f.type.startsWith('audio/')) list.push({ name: f.name, blob: f });
    }
    let n = 0;
    for (const x of list) {
      const name = x.name.replace(/\.[^.]+$/, '');
      if (own.some(o => o.kind === k && o.name === name)) continue;
      const blob = new Blob([await x.blob.arrayBuffer()], { type: TYPE[ext(x.name)] || x.blob.type || 'audio/mpeg' }),
        id = await tx('readwrite', s => s.add({ kind: k, name, blob }));
      own.push({ id, kind: k, name });
      tell(++n, list.length);
    }
    if (n) {
      bags = {};
      if (kind !== 'aus' && !tracks().includes(cur)) skip();
    }
    return n;
  }
  async function clear(k) {
    const ids = own.filter(x => x.kind === k).map(x => x.id);
    await tx('readwrite', s => {
      ids.forEach(i => s.delete(i));
    });
    own = own.filter(x => x.kind !== k);
    bags = {};
    if (kind !== 'aus' && !tracks().includes(cur)) skip();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (el) {
        clearTimeout(pause);
        pause = 0;
        el.pause();
      }
    } else start(ac);
  }); // App im Hintergrund: Ruhe
  root.Music = {
    like: a => {
      likes = new Set((a || []).map(String));
      for (const k in bags) bags[k].bag = [];
    },
    get cur() {
      return typeof cur === 'number' ? null : cur;
    },
    LIST,
    JAZZ,
    VOX,
    SCENES,
    place,
    duck,
    get title() {
      const o = own.find(x => x.id === cur);
      return !el || el.paused ? '' : o ? o.name : JAZZ[cur] ? JAZZ[cur] + ', Kevin MacLeod' : VOX[cur] ? VOX[cur].join(', ') : '';
    },
    set,
    start,
    skip,
    add,
    clear,
    ready,
    count: k => own.filter(x => x.kind === k).length,
    get state() {
      const o = own.find(x => x.id === cur);
      return {
        kind,
        scene,
        vol,
        playing: !!el && !el.paused,
        file: o ? o.name : cur,
        at: el ? el.currentTime : 0,
        gain: gain ? gain.gain.value : 0,
        full: loud(vol)
      };
    }
  };
})(globalThis);
