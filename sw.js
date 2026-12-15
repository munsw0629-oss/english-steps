/* English Steps service worker — makes the app work fully offline.
   On first visit it downloads every file. After that the app always opens from the phone's
   saved copy (instant, no internet needed) and quietly checks for newer files when online.
   When you change any file, raise the version number below so phones download the new files. */
const CACHE = 'english-steps-v1.1.1';
const ASSETS = ['./', './index.html', './core.js', './grammar-check.js', './modules.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './content/roots.js', './content/vocab.js', './content/grammar.js', './content/reading.js', './content/writing.js', './content/speaking.js', './content/listening.js', './content/topics.js', './content/smalltalk.js'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(ASSETS.map(x => new Request(x, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('english-steps-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => {
  if (e.data === 'offline-status') e.waitUntil((async () => {
    const c = await caches.open(CACHE), have = [];
    for (const a of ASSETS) if (await c.match(a, {ignoreSearch: true})) have.push(a);
    e.source.postMessage({type: 'offline-status', version: CACHE, have: have.length, total: ASSETS.length});
  })());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const key = e.request.mode === 'navigate' ? './index.html' : e.request;
    const hit = await c.match(key, {ignoreSearch: true});
    const refresh = fetch(e.request).then(r => { if (r.ok && e.request.mode !== 'navigate') c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(refresh); return hit; }
    return (await refresh) || (await c.match('./index.html')) || Response.error();
  })());
});
