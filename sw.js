// Güvenlik Maaş Hesaplama — çevrimdışı önbellek (otomatik üretildi)
const CACHE = 'maas-9483d6442470';
const FILES = [
  "./",
  "fonts/Inter-Bold.woff",
  "fonts/Inter-Medium.woff",
  "fonts/Inter-Regular.woff",
  "fonts/Inter-SemiBold.woff",
  "fonts/InterDisplay-Bold.woff",
  "fonts/OFL-Inter.txt",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "index.html",
  "logo.png",
  "manifest.webmanifest"
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match('./'))));
});
