/* Dad English service worker — makes the app work fully offline.
   On first visit it downloads every file. After that the app always opens from the phone's
   saved copy (instant, no internet needed) and quietly checks for newer files when online.
   When you change any file, raise the version number below so phones download the new files. */
const CACHE = 'english-steps-v1.26.0';
const TRC = 'english-steps-dict-tr2';   // word translations: change this name when tr/ changes
const LIBC = 'english-steps-lib-3';   // Word Library files: change this name when lib/*.json change
const ASSETS = ['./', './index.html', './es-ui.js', './ko-ui.js', './core.js', './tips.js', './marks.js', './es-mode.js', './dictionary.js', './translate.js', './speech-device.js', './asr-worker.js', './vendor/transformers.min.js', './grammar-check.js', './quizgen.js', './install.js', './exams.js', './wordlib.js', './reminder.js', './placement.js', './modules.js', './quizpick.js', './medals.js', './voices.js', './daily.js', './grammar2.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon.png', './dad.png', './icon-maskable-192.png', './icon-maskable-512.png',
  './content/roots.js', './content/vocab.js', './content/grammar.js', './content/reading.js', './content/reading-pd.js', './content/writing.js', './content/speaking.js', './content/listening.js', './content/topics.js', './content/phrasal.js', './content/smalltalk.js', './content/smalltalk-tricky.js', './content/expert.js', './content/placement-reading.js', './content/grammar-plus-b.js', './content/grammar-plus-i.js', './content/grammar-plus-f.js', './content/es-vocab.js', './content/es-grammar.js', './content/es-more.js', './content/es-falsefriends.js', './content/ko-grammar.js', './content/ko-more.js', './content/ko-konglish.js', './content/reading-more.js', './content/daily/B.json', './content/daily/I.json', './content/daily/F.json'];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(ASSETS.map(x => new Request(x, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('english-steps-') && !/^english-steps-(dict|status)/.test(k) && k !== LIBC && k !== CACHE) await caches.delete(k);
  // Translations saved before 1.25 used the old word order: drop them so the new ones download
  const old = await caches.open('english-steps-dict-wn31'); for (const r of await old.keys()) if (/\/tr\//.test(new URL(r.url).pathname)) await old.delete(r);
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
  // Word Library levels: their own cache too (change the name if the word files change).
  const libFile = /\/lib\/L\d+\.json$/.test(u.pathname);
  if (libFile || /\/dict\/[a-z]\.json$/.test(u.pathname) || /\/tr\/[a-z]+\/[a-z]\.json$/.test(u.pathname)) {
    e.respondWith((async () => {
      const c = await caches.open(libFile ? LIBC : /\/tr\//.test(u.pathname) ? TRC : 'english-steps-dict-wn31'), hit = await c.match(e.request, {ignoreSearch: true});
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

// ---------- Daily reminder (Android, installed app) ----------
// The app keeps a tiny status note in the 'english-steps-status' cache. A few times a day Android may
// wake this worker ('periodicsync'). If reminders are on, the reminder time has passed, and there has
// been no practice today, it shows one notification.
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
async function streakCheck() {
  const c = await caches.open('english-steps-status'), r = await c.match('./__status');
  if (!r) return;
  const s = await r.json(), now = new Date(), k = dayKey(now), [h, m] = String(s.time || '19:00').split(':').map(Number);
  if (!s.on || s.done === k || s.told === k || now.getHours() * 60 + now.getMinutes() < h * 60 + m) return;
  await self.registration.showNotification('🔥 Keep your streak!', {
    body: s.streak ? `Your ${s.streak}-day streak ends at midnight. A few minutes of English keeps it going.` : 'A few minutes of English practice today?',
    icon: 'icon-192.png', badge: 'icon-192.png', tag: 'streak', data: {url: s.url || './'}});
  s.told = k; await c.put('./__status', new Response(JSON.stringify(s), {headers: {'Content-Type': 'application/json'}}));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'streak') e.waitUntil(streakCheck()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({type: 'window', includeUncontrolled: true});
    if (list.length) return list[0].focus();
    return self.clients.openWindow((e.notification.data || {}).url || './');
  })());
});
