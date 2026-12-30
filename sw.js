// Take01 Studio: funciona sin conexión. Cambia VERSION al publicar una versión nueva.
const VERSION = 'tomauno-v343';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './maskable-192.png', './maskable-512.png', './apple-touch-icon.png'];
const EXTRA = ['https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    await c.addAll(SHELL);
    try { await c.add('./legal.html'); } catch (_) {}
    for (const u of EXTRA) { try { await c.add(new Request(u, { mode: 'cors' })); } catch (_) {} }
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // La propia app: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (url.origin === location.origin) {
    // Comprobación de versión nueva: siempre a la red, sin guardar copia.
    if (url.searchParams.has('build')) { e.respondWith(fetch(url.href, { cache: 'no-store' })); return; }
    // Plugins para descargar: siempre la última versión, nunca la copia guardada.
    if (url.pathname.includes('/plugins/')) { e.respondWith(fetch(url.href, { cache: 'no-store' })); return; }
    const doc = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html');
    // Solo la propia app se guarda como index.html; otras páginas (p. ej. legal.html) con su nombre.
    const app = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    const key = app ? './index.html' : req;
    const fresh = doc || url.pathname.endsWith('.webmanifest')
      ? fetch(url.href, { cache: 'no-store', credentials: 'same-origin' })
      : fetch(req);
    e.respondWith(fresh.then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(key, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
    return;
  }
  // Fuentes, generador de PDF y librería de la nube: primero la copia guardada.
  // (Las llamadas a la propia nube, supabase.co, no pasan por aquí: siempre van a la red.)
  if (/fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net/.test(url.hostname)) {
    e.respondWith(caches.match(req, { ignoreVary: true }).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res;
    })));
  }
});
