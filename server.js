/* Anfragen an den Online-Tisch. Datenbank und Anmeldung kommen als db herein, damit derselbe Code im Test und auf dem Server läuft. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports,
    O = node ? require('./online.js') : root.Online,
    M = node ? require('./money.js') : root.Money,
    WO = node ? require('./wattonline.js') : root.WattOnline;
  const T = r => (r && r.watt ? WO : O); // Watten-Tische haben ihre eigene Logik mit denselben Aufrufen
  const no = t => {
    const e = new Error(t);
    e.user = true;
    throw e;
  };
  /* ---------- Chat am Tisch ----------
     r.chat = [{n: laufende Nummer, k: Platzschlüssel, w: Name, t: Text, at, to: [Schlüssel], p: 1 = nur für den Partner}]
     Lesen kann ihn nur, wer beim Schreiben am Tisch saß (to). Er steht nur im Stand des Tisches und verschwindet mit ihm */
  const LANG = 140,
    MERKT = 40;
  const alle = r => (r.seats || []).concat(r.queue || []).filter(x => x && x.uid),
    sauber = t =>
      [
        ...String(t || '')
          .slice(0, 600)
          .normalize('NFC')
          .replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]+/g, ' ') // Umbrüche
          .replace(/[\u200b\u200e\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '') // unsichtbare Zeichen, die Text umdrehen
          .replace(/(\p{M}{2})\p{M}+/gu, '$1') // übereinandergestapelte Akzente
          .replace(/\s+/g, ' ')
          .trim()
      ]
        .slice(0, LANG)
        .join('')
        .trim();
  function say(r, uid, text, nur, now) {
    const l = alle(r),
      ich = l.find(x => x.uid === uid);
    if (!ich) no('Du sitzt nicht an diesem Tisch');
    const t = sauber(text);
    if (!t) return false;
    const alt = r.chat || [],
      mein = alt.filter(m => m.k === ich.key && now - m.at < 15000);
    if (mein.length >= 6 || (mein.length && now - mein[mein.length - 1].at < 700)) no('Einen Moment noch');
    const m = { n: (r.chatN = (r.chatN || 0) + 1), k: ich.key, w: ich.name, t, at: now, to: l.map(x => x.key) };
    if (nur && r.watt) {
      if (!r.rules.deuten) no('An diesem Tisch wird nicht gedeutet, also auch nicht getuschelt');
      const p = WO.partner(r, uid);
      if (!p.length) no('Dein Partner ist ein Bot, er liest nicht mit');
      if (typeof nur === 'string' && !l.some(x => p.includes(x.key) && x.name === nur)) no('Dein Partner hat gerade gewechselt'); // zu dritt nach jedem Spiel
      m.p = 1;
      m.to = [ich.key, ...p];
    }
    r.chat = alt.concat(m).slice(-MERKT);
  }
  // Was ein Handy vom Tisch sieht: das Bild aus online.js oder wattonline.js, dazu der Chat
  function bild(r, uid, now) {
    const v = T(r).view(r, uid, now),
      ich = v && alle(r).find(x => x.uid === uid);
    if (ich && r.chat)
      v.chat = r.chat
        .filter(m => m.to.includes(ich.key))
        .map(m => Object.assign({ n: m.n, w: m.w, t: m.t, at: m.at }, m.p && { p: 1 }, m.k === ich.key && { ich: 1 }));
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
        return T(r).join(r, u);
      },
      leave: r => T(r).leave(r, me.id, now),
      start: r => T(r).start(r, me.id, now),
      act: r => T(r).act(r, me.id, b.a, b.n, now),
      tick: r => T(r).tick(r, now),
      ready: r => T(r).ready(r, me.id, now),
      rebuy: r => T(r).rebuy(r, me.id, now, b.buy),
      mood: r => T(r).mood(r, me.id, b.e),
      dress: r => T(r).dress(r, u),
      help: r => T(r).help(r, me.id),
      sign: r => (r.watt ? WO.sign(r, me.id) : false),
      tell: r => (r.watt ? WO.tell(r, me.id, b) : false),
      chat: r => say(r, me.id, b.t, b.p, now),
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
