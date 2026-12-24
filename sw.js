/* Erst das Netz (immer die neueste Version), ohne Netz die gespeicherte Kopie */
const BOX = 'pokertisch-1798080514', FILES = ['./', 'index.html', 'engine.js', 'rooms.js', 'sound.js', 'music.js', 'bots.js', 'figuren.js', 'faces.js', 'mimik.js', 'leben.js', 'foyer.js', 'backs.js', 'effekte.js', 'auftritt.js', 'festraeume.js', 'feste.js', 'coach.js', 'lessons.js', 'glossar.js', 'sprueche.js', 'persona.js', 'talk.js', 'memory.js', 'stats.js', 'check.js', 'money.js', 'career.js', 'daily.js', 'story.js', 'supabase.js', 'net.js', 'install.js', 'schrift-500.woff2', 'schrift-600.woff2', 'schrift-700.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(BOX).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== BOX).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.includes('/musik/')) return; // Musik direkt laden, sie kommt in Stücken
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(BOX).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
