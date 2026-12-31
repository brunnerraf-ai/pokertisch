/* Verbindung zum Server: Anmeldung, Spielstand im Konto, Online-Tisch. Kennt keine Anzeige.
   Im Test (window.FAKE) spricht es mit dem nachgebauten Server. */
(function () {
  'use strict';
  const URL0 = 'https://etxvmgtwhfkrvuuvrbsz.supabase.co',
    KEY0 = 'sb_publishable_8wQnBxwHCeV_-44UQThTVw_IF5FG9-M',
    FAKE = window.FAKE;
  const KEYS = [
      'pokertisch.v1',
      'pokertisch.geld.v1',
      'pokertisch.lern.v1',
      'pokertisch.karriere.v1',
      'pokertisch.story.v1',
      'pokertisch.gedaechtnis.v1',
      'pokertisch.watten.v1'
    ],
    META = 'pokertisch.konto.v1';
  const get = k => {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    put = (k, v) => {
      try {
        v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
      } catch (e) {}
    };
  let meta = null;
  try {
    meta = JSON.parse(get(META));
  } catch (e) {} // {name, id, rev, sent}
  const keep = () => put(META, meta ? JSON.stringify(meta) : null);
  const bad = t => {
    const e = new Error(t);
    e.user = true;
    return e;
  };
  // Kennung dieses Geräts: daran erkennt sync(), ob der Stand im Konto von hier stammt
  let me0 = get('pokertisch.geraet');
  if (!me0) put('pokertisch.geraet', (me0 = Math.random().toString(36).slice(2, 12)));
  const pack = () =>
    Object.fromEntries(
      KEYS.map(k => [k, get(k)])
        .filter(x => x[1])
        .concat([['von', me0]])
    );
  const hash = t => {
    let h = 5381;
    for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0;
    return h.toString(36) + t.length;
  };
  const mail = async name => {
    const b = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(name.toLowerCase())));
    return (
      Array.from(b, x => x.toString(16).padStart(2, '0'))
        .join('')
        .slice(0, 40) + '@spieler.pokertisch.invalid'
    );
  };
  const sb = FAKE
    ? null
    : supabase.createClient(URL0, KEY0, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pokertisch.login' } });
  const fake = async (w, d, signal) => {
    const r = await fetch('/fake/' + w, {
      method: 'POST',
      signal,
      headers: { authorization: get('pokertisch.login') || '' },
      body: JSON.stringify(d || {})
    });
    if (r.status === 401) throw bad('Bitte neu anmelden');
    return r.json();
  };
  const slow = (p, ms = 12000) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(bad('Keine Verbindung zum Server')), ms))]);
  /* Bleibt eine Anfrage im Funkloch hängen, kommt nie eine Antwort. Züge und die Uhr dürfen beliebig oft ankommen (der Server nimmt jeden Zug
     nur einmal an), deshalb wird dort schon nach 4,5 Sekunden abgebrochen und neu gesendet. Der Server braucht sonst höchstens gut 2 */
  const EILIG = { act: 4500, tick: 4500 };
  async function call(op, d, ms = EILIG[op] || 12000) {
    let r;
    const halt = new AbortController();
    try {
      r = await slow(
        (async () => {
          if (FAKE) return fake('fn', Object.assign({ op, av: 3 }, d), halt.signal);
          const { data } = await sb.auth.getSession(),
            q = await fetch(URL0 + '/functions/v1/poker', {
              method: 'POST',
              signal: halt.signal,
              headers: {
                'content-type': 'application/json',
                apikey: KEY0,
                authorization: 'Bearer ' + (data.session ? data.session.access_token : '')
              },
              body: JSON.stringify(Object.assign({ op, av: 3 }, d)) // av: ab 2 kennt dieses Handy den Schlagwechsel
            });
          return q.json();
        })(),
        ms
      );
    } catch (e) {
      halt.abort();
      throw e.user ? e : bad('Keine Verbindung zum Server');
    }
    if (!r || r.error) throw bad(r && typeof r.error === 'string' ? r.error : 'Das hat nicht geklappt');
    if (r.t) skew = Math.min(skew, Date.now() - r.t);
    if (r.view) seen(r.view);
    return r;
  }
  /* Weckt den Server, sobald jemand die Online-Seite öffnet. Nach einer Pause braucht er sonst beim ersten Tippen ein bis drei Sekunden */
  let wach = 0;
  const warm = () => {
    if (FAKE || !meta || Date.now() - wach < 240000) return;
    wach = Date.now();
    call('warm').catch(() => {});
  };
  /* ---------- Konto ---------- */
  const profile = async () => {
    if (FAKE) return fake('profile');
    const { data, error } = await slow(sb.from('profiles').select('id,name,save,rev').maybeSingle());
    if (error) throw bad('Keine Verbindung zum Server');
    return data;
  };
  async function login(name, pass) {
    name = Money.nick(name);
    let ok;
    if (FAKE) {
      const r = await fake('login', { name, pass });
      ok = !r.error;
      if (ok) put('pokertisch.login', r.token);
    } else {
      const { error } = await slow(sb.auth.signInWithPassword({ email: await mail(name), password: pass }));
      if (error && !/invalid|credential/i.test(error.message)) throw bad('Keine Verbindung zum Server');
      ok = !error;
    }
    if (!ok) throw bad('Name oder Passwort stimmt nicht');
    const p = await profile();
    if (!p) throw bad('Zu diesem Namen gibt es kein Konto');
    const other = meta && meta.id !== p.id,
      guest = !meta;
    // Auf diesem Gerät als Gast gespielt und das Konto hat auch einen Stand: erst fragen, welcher bleibt
    if (p.save && guest && played() && (p.save['pokertisch.karriere.v1'] || '') !== (get('pokertisch.karriere.v1') || '')) {
      wait = p;
      return 'wahl';
    }
    meta = { name: p.name, id: p.id, rev: p.rev, sent: '' };
    keep();
    if (p.save) {
      apply(p.save);
      return 'geladen';
    } // Konto hat schon einen Spielstand
    if (other) KEYS.concat('pokertisch.fehler.v1', 'pokertisch.freunde.v1', 'pokertisch.takt').forEach(k => put(k, null));
    else await upload();
    return 'neu';
  }
  let wait = null; // Konto, bei dem die Wahl noch aussteht
  const played = () => {
    try {
      return (JSON.parse(get('pokertisch.karriere.v1') || '{}').xp || 0) > 0;
    } catch (e) {
      return false;
    }
  };
  function choice() {
    return wait && { konto: wait.save, hier: pack() };
  }
  async function choose(k) {
    // 'konto': Stand aus dem Konto holen, 'hier': Stand dieses Geräts ins Konto
    const p = wait;
    if (!p) return;
    wait = null;
    meta = { name: p.name, id: p.id, rev: p.rev, sent: '' };
    keep();
    if (k === 'konto') apply(p.save);
    else await upload();
  }
  /* Spielstand als Code: für Geräte ohne Konto (z. B. vom Browser in die App auf dem iPhone) */
  function code() {
    const d = pack();
    delete d.von;
    return 'PT1-' + btoa(unescape(encodeURIComponent(JSON.stringify(d))));
  }
  function read(t) {
    const m = String(t || '')
      .replace(/\s+/g, '')
      .match(/PT1-([A-Za-z0-9+/=]+)/);
    if (!m) throw bad('Das ist kein Spielstand-Code');
    let d;
    try {
      d = JSON.parse(decodeURIComponent(escape(atob(m[1]))));
    } catch (e) {
      throw bad('Der Code ist unvollständig. Bitte nochmal kopieren.');
    }
    if (!d['pokertisch.geld.v1']) throw bad('Das ist kein Spielstand-Code');
    KEYS.forEach(k => put(k, typeof d[k] === 'string' ? d[k] : null));
    if (meta) {
      meta.sent = '';
      keep();
    }
  }
  const signup = (name, pass, code) => call('signup', { name, pass, code });
  async function logout() {
    try {
      await upload();
    } catch (e) {}
    if (FAKE) put('pokertisch.login', null);
    else await sb.auth.signOut({ scope: 'local' }).catch(() => {});
    meta = null;
    keep();
    KEYS.concat('pokertisch.fehler.v1', 'pokertisch.freunde.v1', 'pokertisch.takt').forEach(k => put(k, null));
  }
  function apply(save) {
    KEYS.forEach(k => put(k, typeof save[k] === 'string' ? save[k] : null));
    meta.sent = hash(JSON.stringify(pack()));
    keep();
  }
  let busy = null,
    stop = false;
  function upload() {
    // Spielstand ins Konto, wenn sich etwas geändert hat
    if (!meta || stop) return Promise.resolve(false);
    if (busy) return busy.then(upload, upload); // danach den neuesten Stand hinterher
    return (busy = (async () => {
      const save = pack(),
        h = hash(JSON.stringify(save));
      if (h === meta.sent) return false;
      const rev = meta.rev;
      let ok;
      if (FAKE) ok = (await fake('save', { rev, save })).ok;
      else {
        const { data, error } = await slow(
          sb
            .from('profiles')
            .update({ save, rev: rev + 1, saved_at: new Date().toISOString() })
            .eq('id', meta.id)
            .eq('rev', rev)
            .select('rev')
        );
        if (error) throw bad('Nicht gespeichert');
        ok = data.length > 0;
      }
      if (ok) {
        meta.rev = rev + 1;
        meta.sent = h;
        keep();
        return true;
      }
      await sync();
      return false;
    })().finally(() => {
      busy = null;
    }));
  }
  async function sync() {
    // auf einem anderen Handy weitergespielt? Dann dessen Stand holen
    if (!meta) return false;
    const p = await profile();
    if (!p) return false;
    if (p.rev > meta.rev && p.save && p.save.von === me0) {
      meta.rev = p.rev;
      meta.sent = '';
      keep();
      return false;
    } // kam von hier, nur die Antwort ging verloren: hiesiger Stand ist neuer
    if (p.rev > meta.rev && p.save) {
      stop = true;
      meta.rev = p.rev;
      apply(p.save);
      put('pokertisch.sitz', null); // der Stand kommt von einem anderen Handy, dort sitzt man gerade
      location.reload();
      return true;
    }
    return false;
  }
  /* ---------- Tisch ---------- */
  let last = null,
    hear = null,
    chan = null,
    poll = 0,
    fresh = 0,
    stamp = 0,
    skew = Infinity; // stamp: Zeitstempel der zuletzt geladenen Sicht. skew: wie weit die eigene Uhr vor der Serveruhr geht
  function seen(v) {
    if (last && last.code === v.code && (v.n < last.n || (v.n === last.n && v.now < last.now))) return;
    fresh = Date.now();
    if (last && last.code === v.code && last.now === v.now) return;
    skew = Math.min(skew, fresh - v.now);
    last = v;
    if (hear) hear(v);
  }
  const rows = async () => {
    if (FAKE) return fake('views');
    const { data, error } = await slow(sb.from('views').select('data,updated_at'));
    if (error) throw bad('Keine Verbindung zum Server');
    stamp = data[0] ? +new Date(data[0].updated_at) : 0;
    return data.map(x => x.data);
  };
  async function look() {
    try {
      const l = await rows();
      if (l[0]) seen(l[0]);
      else if (last && Date.now() - fresh > 1500) {
        last = null;
        if (hear) hear(null);
      }
      return l[0] || null;
    } catch (e) {
      return undefined;
    }
  }
  /* Zur Sicherheit nachsehen: fragt nur nach dem Zeitstempel (ein paar Byte) und lädt den Tisch erst, wenn sich etwas geändert hat */
  async function check() {
    if (FAKE) return look();
    try {
      const { data, error } = await slow(sb.from('views').select('updated_at'));
      if (error) return;
      if (data[0] ? last && +new Date(data[0].updated_at) === stamp : !last) {
        fresh = Date.now();
        return;
      }
    } catch (e) {
      return;
    }
    return look();
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && hear && last) check();
  }); // zurück in der App: sofort den Stand holen, nicht erst nach ein paar Sekunden
  function watch(f) {
    // Live-Verbindung, dazu am Tisch alle 5 Sekunden, sonst alle 30, zur Sicherheit nachsehen
    unwatch();
    hear = f;
    poll = setInterval(
      () => {
        if (!document.hidden && Date.now() - fresh > (FAKE ? 315 : last ? 4500 : 27000)) check();
      },
      FAKE ? 350 : 5000
    );
    if (!FAKE)
      sb.auth.getSession().then(({ data }) => {
        if (!data.session || hear !== f) return;
        sb.realtime.setAuth(data.session.access_token);
        chan = sb
          .channel('tisch-' + meta.id)
          .on('postgres_changes', { event: '*', schema: 'public', table: 'views', filter: 'uid=eq.' + meta.id }, m => {
            if (m.new && m.new.data) {
              stamp = +new Date(m.new.updated_at);
              seen(m.new.data);
            } else look();
          })
          .subscribe();
      });
  }
  function unwatch() {
    hear = null;
    clearInterval(poll);
    if (chan) {
      sb.removeChannel(chan);
      chan = null;
    }
  }
  /* Live-Leitung für Nachrichten unter Freunden: meldet nur, dass etwas da ist. Fällt sie aus, bringt das Lebenszeichen die Post spätestens nach 20 Sekunden */
  let brief = null;
  function post(f) {
    if (FAKE || !meta || brief) return;
    const ich = (brief = {});
    sb.auth
      .getSession()
      .then(({ data }) => {
        if (brief !== ich) return;
        if (!data.session) return void (brief = null);
        sb.realtime.setAuth(data.session.access_token);
        ich.k = sb
          .channel('post-' + meta.id)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: 'an=eq.' + meta.id }, () => f())
          .subscribe();
      })
      .catch(() => (brief = null));
  }
  function postZu() {
    if (brief && brief.k) sb.removeChannel(brief.k);
    brief = null;
  }
  const credits = async () => {
    if (FAKE) return fake('credits');
    const { data, error } = await slow(sb.from('credits').select('id,seat,amount'));
    if (error) throw bad('Keine Verbindung');
    return data;
  };
  const ack = id => (FAKE ? fake('ack', { id }) : sb.from('credits').delete().eq('id', id));
  if (meta) {
    setInterval(() => upload().catch(() => {}), 15000);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) upload().catch(() => {});
      else sync().catch(() => {});
    });
  }
  /* Freunde, wer gerade online ist, Einladungen an den Tisch: Datenbank-Funktionen mit Anmeldung */
  async function rpc(fn, args) {
    if (FAKE || (!meta && fn !== 'online_count')) return null;
    const { data, error } = await slow(sb.rpc(fn, args || {}));
    if (error) throw bad(/JWT|auth/i.test(error.message) ? 'Bitte neu anmelden' : error.message);
    return data;
  }
  window.Net = {
    rpc,
    call,
    warm,
    login,
    choice,
    choose,
    code,
    read,
    played,
    signup,
    logout,
    upload,
    sync,
    watch,
    unwatch,
    post,
    postZu,
    look,
    credits,
    ack,
    get stopped() {
      return stop;
    },
    get me() {
      return meta;
    },
    get view() {
      return last;
    },
    now: () => Date.now() - (skew === Infinity ? 0 : skew),
    forget() {
      last = null;
    }
  };
})();
