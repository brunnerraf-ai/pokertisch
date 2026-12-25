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
    for (const uid of T(r).members(r)) views[uid] = T(r).view(r, uid, now);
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
    const done = r => ({ view: T(r).view(r, me.id, now), t: now });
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
      join: r => T(r).join(r, u),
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
