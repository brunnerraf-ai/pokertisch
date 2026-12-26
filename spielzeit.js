/* Spielzeit seit Beginn des Spiels. Kennt keine Anzeige. Z = {v: geschätzte Sekunden aus der Zeit vor dem Zählen, s: gezählte Sekunden, ab: Tag, seit dem gezählt wird, d: letzter Tag, h: Sekunden an diesem Tag} */
(function (root) {
  'use strict';
  const HAND = 40, // Sekunden: so lange dauert eine Hand mit fünf Gegnern im Schnitt (gemessen, sicht/handzeit.py)
    LEVEL = 240,
    LEKTION = 180,
    PAUSE = 180; // so lange ohne Antippen zählt noch als Spielen
  const ganz = n => Math.max(0, Math.floor(+n || 0));
  // Wer schon vorher gespielt hat, fängt nicht bei null an: x = {hands, watt, levels, lessons}
  const schaetz = x => ganz(x.hands) * HAND + ganz(x.watt) * HAND + ganz(x.levels) * LEVEL + ganz(x.lessons) * LEKTION;
  const start = (x, tag) => ({ v: schaetz(x), s: 0, ab: tag, d: tag, h: 0 });
  function dazu(Z, sek, tag) {
    if (Z.d !== tag) {
      Z.d = tag;
      Z.h = 0;
    }
    Z.s += sek;
    Z.h += sek;
    return Z;
  }
  const gesamt = Z => ganz(Z.v) + ganz(Z.s),
    heute = (Z, tag) => (Z.d === tag ? ganz(Z.h) : 0);
  // 45 → „unter 1 Min“, 2040 → „34 Min“, 45240 → „12 Std 34 Min“
  function text(sek) {
    const m = Math.floor(ganz(sek) / 60),
      h = Math.floor(m / 60);
    if (!m) return 'unter 1 Min';
    return [h ? h.toLocaleString('de-DE') + ' Std' : '', m % 60 ? (m % 60) + ' Min' : ''].filter(Boolean).join(' ');
  }
  const api = { HAND, LEVEL, LEKTION, PAUSE, schaetz, start, dazu, gesamt, heute, text };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Spielzeit = api;
})(typeof window !== 'undefined' ? window : globalThis);
