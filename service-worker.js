
const CACHE_NAME = 'income-tax-act-2023-v14';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './sections.json',
  './pages.json',
  './audit.json',
  './explanations.json',
  './amendments.json',
  './amendment_diffs.json',
  './amendment_review_queue.json',
  './amendment_batch_manifest.json',
  './Income Tax 2023.PDF',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE_ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key =>
          key.startsWith('income-tax-act-2023-') &&
          key !== CACHE_NAME
        )
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  if (url.origin !== self.location.origin) return;

  const isFreshAsset =
    /(^|\/)(index\.html|amendment_diffs\.json|service-worker\.js)$/
      .test(url.pathname);

  event.respondWith((async () => {

    if (isFreshAsset) {
      try {
        const response = await fetch(request, {
          cache: 'no-store'
        });

        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          const cleanUrl = new URL(request.url);
          cleanUrl.search = '';

          await cache.put(
            new Request(cleanUrl.href),
            response.clone()
          );
        }

        return response;

      } catch (error) {
        return (
          await caches.match(request) ||
          await caches.match(
            new URL(request.url).pathname.split('/').pop()
          ) ||
          Response.error()
        );
      }
    }

    const cached = await caches.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }

      return response;

    } catch (error) {
      if (request.mode === 'navigate') {
        return (
          await caches.match('./index.html') ||
          Response.error()
        );
      }

      return Response.error();
    }

  })());
});
