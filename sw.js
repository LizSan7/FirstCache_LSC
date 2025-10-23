const STATIC_CACHE = 'app-shell-v1';
const DYNAMIC_CACHE = 'dynamic-cache-v1';

const APP_SHELL = [
  '/FirstCache_LSC',
  '/FirstCache_LSC/index.html',
  '/FirstCache_LSC/estilos.css',
  '/FirstCache_LSC/main.js',
  '/FirstCache_LSC/pages/calendar.html',
  '/FirstCache_LSC/pages/formulario.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(cache => {
      return cache.addAll(APP_SHELL);
    })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== STATIC_CACHE && k !== DYNAMIC_CACHE)
          .map(k => caches.delete(k))
    ))
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  if (req.url.includes('/assets/')) {
    event.respondWith(
      caches.match(req)
        .then(response => {
          if (response) {
            console.log(`[Cache] Devolviendo ${req.url}`);
            return response;
          }

          console.log(`[Red] Buscando en la red ${req.url}`);
          return fetch(req)
            .then(networkResponse => {
              const responseToCache = networkResponse.clone();
              caches.open(DYNAMIC_CACHE)
                .then(cache => cache.put(req, responseToCache));
              return networkResponse;
            })
            .catch(() => {
              console.error(`[Error] Falló la caché y la red para ${req.url}`);
            });
        })
    );
    return;
  }

  if (APP_SHELL.includes(url.pathname) || req.mode === 'navigate') {
    event.respondWith(
      caches.match(req).then(cached => cached || fetch(req).catch(() => caches.match('/FirstCache_LSC/index.html')))
    );
    return;
  }

  event.respondWith(caches.match(req).then(r => r || fetch(req)));
});
