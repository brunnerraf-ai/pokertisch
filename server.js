/* Anfragen an den Online-Tisch. Datenbank und Anmeldung kommen als db herein, damit derselbe Code im Test und auf dem Server läuft. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    O = node ? require('./online.js') : root.Online,
    M = node ? require('./money.js') : root.Money,
    WO = node ? require('./wattonline.js') : root.WattOnline,
    Schnell = node ? require('./schnell.js') : root.Schnell;
  const T = r => (r && r.watt ? WO : O); // Watten-Tische haben ihre eigene Logik mit denselben Aufrufen
  const no = t => {
    const e = new Error(t);
    e.user = true;
    throw e;
  };
  /* ---------- Schnellsprüche am Tisch ----------
     Freien Text nimmt der Server nicht an, nur Kennungen aus schnell.js und Emojis aus dem Shop. So kann niemand etwas Eigenes schreiben, auch nicht mit einem umgebauten Handy.
     r.chat = [{n: laufende Nummer, k: Platzschlüssel, w: Name, s: Kennung, an: Name im Spruch, at, to: [Schlüssel]}], verschwindet mit dem Tisch */
  const MERKT = 8;
  const EMO = new Set(M.ITEMS.filter(i => i.slot === 'emote').map(i => i.x.split(' ')[0]));
  const alle = r => (r.seats || []).concat(r.queue || []).filter(x => x && x.uid);
  function say(r, uid, id, an, now) {
    const l = alle(r),
      ich = l.find(x => x.uid === uid);
    if (!ich) no('Du sitzt nicht an diesem Tisch');
    if (!Schnell.kennt(id)) no('Diesen Spruch gibt es nicht. Lad das Spiel bitte einmal neu, dann hast du die neuen');
    const alt = (r.chat || []).filter(m => m.s), // ohne die freien Nachrichten von vor dem 28.12.2026
      mein = alt.filter(m => m.k === ich.key && now - m.at < 15000);
    if (mein.length >= 5 || (mein.length && now - mein[mein.length - 1].at < 1000)) no('Einen Moment noch');
    const m = { n: (r.chatN = (r.chatN || 0) + 1), k: ich.key, w: ich.name, s: id, at: now, to: l.map(x => x.key) };
    if (Schnell.mitName(id) && l.some(x => x !== ich && x.name === an)) m.an = an; // nur wer wirklich am Tisch sitzt
    r.chat = alt.concat(m).slice(-MERKT);
  }
  // Was ein Handy vom Tisch sieht: das Bild aus online.js oder wattonline.js, dazu die Sprüche
  function bild(r, uid, now) {
    const v = T(r).view(r, uid, now),
      ich = v && alle(r).find(x => x.uid === uid);
    if (ich && r.chat)
      v.chat = r.chat
        .filter(m => m.s && m.to.includes(ich.key))
        .map(m => Object.assign({ n: m.n, w: m.w, s: m.s, t: Schnell.text(m.s, m.an), at: m.at }, m.k === ich.key && { ich: 1 }));
    return v;
  }
  // Stand laden, ändern, in einem Zug speichern. War jemand schneller, noch einmal von vorn.
  async function change(db, code, now, f) {
    for (let k = 0; k < 14; k++) {
      if (k) await new Promise(ok => setTimeout(ok, 15 + Math.random() * 45 * Math.min(k, 6))); // kurz warten, jeder verschieden lang: sonst rennen acht Handys immer wieder gleichzeitig los
      const x = await db.load(code);
      if (!x) no('Diesen Tisch gibt es nicht (mehr)');
      const r = x.state,
        res = f(r);
      if (res === false) return r;
      if (await save(db, r, x.version, now)) return r;
    }
    no('Gerade ist viel los, versuch es noch einmal');
  }
  async function save(db, r, version, now) {
    const out = r.out;
    r.out = [];
    const views = {};
    for (const uid of T(r).members(r)) views[uid] = bild(r, uid, now);
    const ok = await db.commit(r.code, version, r, views, out);
    if (!ok) r.out = out;
    return ok;
  }
  async function handle(db, b, token, now) {
    b = b || {};
    const op = String(b.op || '');
    if (op === 'signup') {
      const name = M.nick(b.name),
        pass = String(b.pass || '');
      if (name.length < 2) no('Der Name braucht 2 bis 12 Zeichen');
      if (pass.length < 6 || pass.length > 72) no('Das Passwort braucht mindestens 6 Zeichen');
      if (!(await db.invite(String(b.code || '').slice(0, 20)))) no('Der Einladungscode stimmt nicht oder ist aufgebraucht');
      try {
        await db.createUser(name, pass);
      } catch (e) {
        await db.uninvite(String(b.code).slice(0, 20));
        throw e;
      }
      return { name };
    }
    if (op === 'ping') {
      // Wachhalter: hält die Datenbank wach und löst verlassene Tische auf
      const codes = await db.idle(now - 3 * 36e5);
      for (const c of codes) await change(db, c, now, r => T(r).close(r, now));
      return { ok: true, closed: codes.length };
    }
    const me = await db.user(token);
    if (!me) no('Bitte neu anmelden');
    const u = { uid: me.id, name: me.name, look: b.look, wear: b.wear, lvl: b.lvl, buy: b.buy },
      code = String(b.room || '')
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 5);
    const done = r => ({ view: bild(r, me.id, now), t: now });
    if (op === 'create' || op === 'join') {
      const at = (await db.roomsOf(me.id)).filter(c => c !== code);
      if (at.length) no('Du sitzt noch an Tisch ' + at[0] + '. Verlass ihn zuerst.');
    }
    if (op === 'create') {
      for (let k = 0; k < 5; k++) {
        const r = T(b.table).create(b.table || {}, u);
        if (await save(db, r, 0, now)) return done(r);
      }
      no('Tisch konnte nicht eröffnet werden');
    }
    if (op === 'peek') {
      const x = await db.load(code);
      if (!x) no('Diesen Tisch gibt es nicht (mehr)');
      return { table: T(x.state).peek(x.state, me.id), t: now };
    }
    const F = {
      join: r => {
        if (r.watt && r.rules.wechsel && !(b.av >= 2)) no('Lad das Spiel bitte einmal neu, an diesem Tisch gelten neue Regeln');
        if (r.art && !(b.av >= 3)) no('Lad das Spiel bitte einmal neu, an diesem Tisch wird ein neues Spiel gespielt');
        return T(r).join(r, u);
      },
      leave: r => T(r).leave(r, me.id, now),
      start: r => T(r).start(r, me.id, now),
      act: r => T(r).act(r, me.id, b.a, b.n, now),
      tick: r => T(r).tick(r, now),
      ready: r => T(r).ready(r, me.id, now),
      rebuy: r => T(r).rebuy(r, me.id, now, b.buy),
      mood: r => (EMO.has(b.e) ? T(r).mood(r, me.id, b.e) : false),
      dress: r => T(r).dress(r, u),
      lauf: r => (r.watt ? false : O.lauf(r, me.id, b.k, now)),
      help: r => T(r).help(r, me.id),
      sign: r => (r.watt ? WO.sign(r, me.id) : false),
      tell: r => (r.watt ? WO.tell(r, me.id, b) : false),
      chat: r => say(r, me.id, b.s, b.an, now),
      seat: r => (r.watt ? WO.seat(r, me.id, b.k) : false),
      bot: r => (r.watt ? WO.bot(r, me.id, b.k, typeof b.id === 'string' ? b.id : '') : false),
      view: () => false
    }[op];
    if (!F) no('Unbekannte Anfrage');
    return done(await change(db, code, now, F));
  }
  const api = { handle };
  if (node) module.exports = api;
  else root.PokerServer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
