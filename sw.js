const CACHE = 'table-b04af68357';
const FILES = ["./", "index.html", "manifest.webmanifest", "icons/apple-180.png", "icons/favicon-64.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "fonts/inter-latin-400-normal.woff2", "fonts/inter-latin-500-normal.woff2", "fonts/inter-latin-600-normal.woff2", "fonts/outfit-latin-500-normal.woff2", "fonts/outfit-latin-600-normal.woff2", "fonts/outfit-latin-700-normal.woff2", "img/r1.jpg", "img/r10.jpg", "img/r11.jpg", "img/r12.jpg", "img/r13.jpg", "img/r14.jpg", "img/r15.jpg", "img/r16.jpg", "img/r17.jpg", "img/r18.jpg", "img/r19.jpg", "img/r2.jpg", "img/r20.jpg", "img/r21.jpg", "img/r22.jpg", "img/r23.jpg", "img/r24.jpg", "img/r25.jpg", "img/r26.jpg", "img/r27.jpg", "img/r28.jpg", "img/r29.jpg", "img/r3.jpg", "img/r30.jpg", "img/r31.jpg", "img/r32.jpg", "img/r33.jpg", "img/r34.jpg", "img/r35.jpg", "img/r36.jpg", "img/r37.jpg", "img/r38.jpg", "img/r39.jpg", "img/r4.jpg", "img/r40.jpg", "img/r41.jpg", "img/r42.jpg", "img/r43.jpg", "img/r44.jpg", "img/r45.jpg", "img/r46.jpg", "img/r47.jpg", "img/r48.jpg", "img/r49.jpg", "img/r5.jpg", "img/r50.jpg", "img/r51.jpg", "img/r52.jpg", "img/r53.jpg", "img/r54.jpg", "img/r55.jpg", "img/r56.jpg", "img/r57.jpg", "img/r58.jpg", "img/r59.jpg", "img/r6.jpg", "img/r60.jpg", "img/r7.jpg", "img/r8.jpg", "img/r9.jpg"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { const cp = n.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return n; })));
});
