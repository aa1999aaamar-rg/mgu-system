// MGU service worker — app shell only. API responses are NEVER cached.
const V = 'mgu-v1-4';
const SHELL = ['./', './index.html', './app.js?v=1.4', './v13.js?v=1.4', './v14.js?v=1.4', './styles.css?v=1.4', './manifest.webmanifest', './fonts/tajawal-regular.woff2', './fonts/tajawal-medium.woff2', './fonts/tajawal-bold.woff2', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request; const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.startsWith('/api/')) return;                 // network only, never cached
  if (url.pathname.startsWith('/s/')) return;                   // v1.3: statement links (PDF) always from the network, never cached
  // v1.2: the activation link (opened from WhatsApp) and the help page always go straight to the network
  if (url.pathname === '/activate' || url.pathname.startsWith('/activate/') || url.pathname === './activate.html') return;
  if (url.pathname === '/help' || url.pathname.startsWith('/help/') || url.pathname === './help.html' || url.pathname === './aux.js' || url.pathname.startsWith('./aux.js')) return;
  if (req.mode === 'navigate') { e.respondWith(fetch(req).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); } return res; })));
});
