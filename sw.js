// Service Worker der Schienen-Werkstatt: App-Dateien offline verfügbar
const CACHE = 'sw-v2';
const PRAEFIX = 'sw-v';
const DATEIEN = ['./', 'index.html', 'manifest.webmanifest', 'schrift.json', 'icons/icon-192.png', 'icons/icon-512.png',
  'vendor/three/three.module.min.js', 'vendor/three/addons/controls/OrbitControls.js', 'vendor/three/addons/exporters/STLExporter.js',
  'vendor/three/addons/utils/BufferGeometryUtils.js', 'vendor/three/addons/modifiers/TessellateModifier.js', 'vendor/three/addons/loaders/FontLoader.js',
  'vendor/polygon-clipping.umd.min.js', 'vendor/jszip.min.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  // nur eigene Caches aufräumen – alle Apps teilen sich blicked37.github.io
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(PRAEFIX) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  const seite = u.origin === location.origin && (e.request.mode === 'navigate' || /\.(html|js|json)$/.test(u.pathname) || u.pathname.endsWith('/'));
  if (seite) {   // netzwerk-zuerst, damit Updates sofort ankommen
    e.respondWith(fetch(e.request, {cache: 'no-cache'}).then(r => { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true})));
  } else {       // Bilder, Schriften (auch Google Fonts): Cache zuerst
    e.respondWith(caches.match(e.request).then(t => t || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })));
  }
});
