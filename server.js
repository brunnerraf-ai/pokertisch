/* Anfragen an den Online-Tisch. Datenbank und Anmeldung kommen als db herein, damit derselbe Code im Test und auf dem Server läuft. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, O = node ? require('./online.js') : root.Online, M = node ? require('./money.js') : root.Money;
  const no = t => { const e = new Error(t); e.user = true; throw e; };
  // Stand laden, ändern, in einem Zug speichern. War jemand schneller, noch einmal von vorn.
  async function change(db, code, now, f) {
    for (let k = 0; k < 6; k++) {
      const x = await db.load(code); if (!x) no('Diesen Tisch gibt es nicht (mehr)');
      const r = x.state, res = f(r); if (res === false) return r;
      if (await save(db, r, x.version, now)) return r;
    }
    no('Gerade ist viel los, versuch es noch einmal');
  }
  async function save(db, r, version, now) {
    const out = r.out; r.out = []; const views = {}; for (const uid of O.members(r)) views[uid] = O.view(r, uid, now);
    const ok = await db.commit(r.code, version, r, views, out); if (!ok) r.out = out; return ok;
  }
  async function handle(db, b, token, now) {
    b = b || {}; const op = String(b.op || '');
    if (op === 'signup') {
      const name = M.nick(b.name), pass = String(b.pass || ''); if (name.length < 2) no('Der Name braucht 2 bis 12 Zeichen'); if (pass.length < 6 || pass.length > 72) no('Das Passwort braucht mindestens 6 Zeichen');
      if (!(await db.invite(String(b.code || '').slice(0, 20)))) no('Der Einladungscode stimmt nicht oder ist aufgebraucht');
      try { await db.createUser(name, pass); } catch (e) { await db.uninvite(String(b.code).slice(0, 20)); throw e; }
      return { name };
    }
    if (op === 'ping') { // Wachhalter: hält die Datenbank wach und löst verlassene Tische auf
      const codes = await db.idle(now - 3 * 36e5); for (const c of codes) await change(db, c, now, r => O.close(r, now)); return { ok: true, closed: codes.length };
    }
    const me = await db.user(token); if (!me) no('Bitte neu anmelden');
    const u = { uid: me.id, name: me.name, look: b.look, wear: b.wear, lvl: b.lvl, buy: b.buy }, code = String(b.room || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    const done = r => ({ view: O.view(r, me.id, now), t: now });
    if (op === 'create' || op === 'join') { const at = (await db.roomsOf(me.id)).filter(c => c !== code); if (at.length) no('Du sitzt noch an Tisch ' + at[0] + '. Verlass ihn zuerst.'); }
    if (op === 'create') { for (let k = 0; k < 5; k++) { const r = O.create(b.table || {}, u); if (await save(db, r, 0, now)) return done(r); } no('Tisch konnte nicht eröffnet werden'); }
    if (op === 'peek') { const x = await db.load(code); if (!x) no('Diesen Tisch gibt es nicht (mehr)'); return { table: O.peek(x.state, me.id), t: now }; }
    const F = { join: r => O.join(r, u), leave: r => O.leave(r, me.id, now), start: r => O.start(r, me.id, now), act: r => O.act(r, me.id, b.a, b.n, now), tick: r => O.tick(r, now), ready: r => O.ready(r, me.id, now), rebuy: r => O.rebuy(r, me.id, now, b.buy), mood: r => O.mood(r, me.id, b.e), help: r => O.help(r, me.id), view: () => false }[op];
    if (!F) no('Unbekannte Anfrage'); return done(await change(db, code, now, F));
  }
  const api = { handle }; if (node) module.exports = api; else root.PokerServer = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
