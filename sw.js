const VERSION = '2026.12.29-3';
const CACHE = 'app-defter-' + VERSION, T = 'https://cdn.jsdelivr.net/npm/three@0.147.0/';
const KABUK = ['./', './index.html', './ofis.js', './veri.json', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const CDN = ['build/three.min.js', 'examples/js/controls/OrbitControls.js', 'examples/js/environments/RoomEnvironment.js', 'examples/js/geometries/RoundedBoxGeometry.js'].map(x => T + x);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(async c => { await c.addAll(KABUK.map(u => new Request(u, { cache: 'reload' }))); await Promise.allSettled(CDN.map(u => c.add(u))); })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('app-defter-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const sakla = (r, y) => { if (y.ok) { const k = y.clone(); caches.open(CACHE).then(c => c.put(r, k)); } return y; };
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  const ayni = u.origin === location.origin;
  if (ayni && (r.mode === 'navigate' || /\.(html|json|js)$/.test(u.pathname))) e.respondWith(fetch(r, r.mode === 'navigate' ? {} : { cache: 'no-cache' }).then(y => sakla(r, y)).catch(async () => (await caches.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
  else if (ayni || u.host === 'cdn.jsdelivr.net' || u.host.startsWith('fonts.')) e.respondWith(caches.match(r).then(y => y || fetch(r).then(z => sakla(r, z))));
});
