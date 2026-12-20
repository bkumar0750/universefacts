// ─── UNIVERSE FACTS SERVICE WORKER v2.5 (TWA-READY + I18N CACHING) ──────────────
// Network-first for HTML documents so deploys update immediately;
// static hashed assets (including lazy i18n locale bundles) use Stale-While-Revalidate;
// offline navigation falls back cleanly to cached app shell or /offline.html.

const CACHE_NAME = 'universefact-v2.6';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.json',
  '/icons/icon-192x192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((cache) => {
            if (cache !== CACHE_NAME) {
              return caches.delete(cache);
            }
            return Promise.resolve(false);
          }),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (!url.protocol.startsWith('http')) return;

  // Only intercept same-origin HTTP GET requests so external scientific CDNs
  // (NASA, Wikimedia Commons, iNaturalist, Unsplash) load natively without SW CORS/opaque issues.
  if (url.origin !== self.location.origin) return;

  // Never cache dynamic backend API responses, Digital Asset Links, or favicons (so browser tab icons always reflect updates)
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/.well-known/') ||
    url.pathname.startsWith('/favicon') ||
    url.pathname === '/apple-touch-icon.png'
  ) {
    return;
  }

  // Network-first for HTML page navigations so updated index.html loads immediately after deploy
  if (
    event.request.mode === 'navigate' ||
    event.request.destination === 'document' ||
    url.pathname === '/' ||
    url.pathname === '/index.html'
  ) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(async () => {
          return (
            (await caches.match(event.request)) ||
            (await caches.match('/')) ||
            (await caches.match('/offline.html'))
          );
        }),
    );
    return;
  }

  // Only cache same-origin/static hashed build assets, fonts, and images
  if (
    event.request.destination === 'script' ||
    event.request.destination === 'style' ||
    event.request.destination === 'image' ||
    event.request.destination === 'font'
  ) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(event.request);
        const networkFetch = fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              cache.put(event.request, res.clone());
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      }),
    );
  }
});
