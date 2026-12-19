/* Dad English service worker — makes the app work fully offline.
   On first visit it downloads every file. After that the app always opens from the phone's
   saved copy (instant, no internet needed) and quietly checks for newer files when online.
   When you change any file, raise the version number below so phones download the new files. */
const CACHE = 'english-steps-v1.12.0';
const ASSETS = ['./', './index.html', './es-ui.js', './core.js', './tips.js', './marks.js', './es-mode.js', './dictionary.js', './speech-device.js', './asr-worker.js', './vendor/transformers.min.js', './grammar-check.js', './quizgen.js', './install.js', './exams.js', './placement.js', './modules.js', './manifest.webmanifest', './icon-192.png', './icon-512.png',
  './content/roots.js', './content/vocab.js', './content/grammar.js', './content/reading.js', './content/reading-pd.js', './content/writing.js', './content/speaking.js', './content/listening.js', './content/topics.js', './content/smalltalk.js', './content/smalltalk-tricky.js', './content/es-vocab.js', './content/es-grammar.js', './content/es-more.js', './content/es-falsefriends.js'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(ASSETS.map(x => new Request(x, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('english-steps-') && !k.startsWith('english-steps-dict') && k !== CACHE) await caches.delete(k);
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
  // The 14 MB speech engine (.wasm) is saved by the on-phone checker itself, only for people who turn it on.
  if (u.pathname.endsWith('.wasm')) return;
  // Dictionary letters: kept in their own cache, so app updates don't download them again.
  if (/\/dict\/[a-z]\.json$/.test(u.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open('english-steps-dict-wn31'), hit = await c.match(e.request, {ignoreSearch: true});
      if (hit) return hit;
      const r = await fetch(e.request); if (r.ok) await c.put(e.request, r.clone()); return r;
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const key = e.request.mode === 'navigate' ? './index.html' : e.request;
    const hit = await c.match(key, {ignoreSearch: true});
    const refresh = fetch(e.request).then(r => { if (r.ok && e.request.mode !== 'navigate') c.put(e.request, r.clone()); return r; }).catch(() => null);
    if (hit) { e.waitUntil(refresh); return hit; }
    return (await refresh) || (await c.match('./index.html')) || Response.error();
  })());
});
