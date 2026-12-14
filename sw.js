/* English Steps service worker: caches the app so it opens without internet after the first visit.
   When you change any file, raise the version number below so phones download the new files. */
const CACHE = 'english-steps-v1.0.0';
const ASSETS = ['./', './index.html', './core.js', './modules.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './content/roots.js', './content/vocab.js', './content/grammar.js', './content/reading.js', './content/writing.js', './content/speaking.js', './content/listening.js'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(ASSETS.map(x => new Request(x, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('english-steps-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
// Network first (so updates arrive), falling back to the cached copy when offline.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok) { const c = await caches.open(CACHE); c.put(e.request, r.clone()); }
      return r;
    } catch (err) {
      const hit = await caches.match(e.request, {ignoreSearch: true});
      if (hit) return hit;
      if (e.request.mode === 'navigate') return (await caches.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
