// Newest version when online, saved copy when offline.
const NAME = 'bubble-bath-v3';
const FILES = ['./', 'index.html', 'topics.txt', 'fredoka.woff2', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'oj-maestro-logo-light.png', 'oj-maestro-logo-dark.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
// Only tidy this app's own caches: other apps can share the same github.io address.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bubble-bath-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(NAME);
    const url = new URL(e.request.url); url.search = ''; url.hash = ''; // class links share one saved copy
    const net = fetch(url.href, { cache: 'no-cache' }).then(r => { if (r.ok) cache.put(url.href, r.clone()); return r; });
    net.catch(() => {});
    const saved = await cache.match(url.href);
    if (!saved) return net;
    const slow = new Promise(r => setTimeout(() => r(saved), 3000));
    return Promise.race([net.then(r => r.ok ? r : saved, () => saved), slow]);
  })());
});
