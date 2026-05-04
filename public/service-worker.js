// This is a simple service worker that caches the app shell and runtime assets.
// For a more advanced setup, consider using Workbox or vite-plugin-pwa when compatible.

const CACHE_NAME = 'baby-lang-learner-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  // Add the built assets that Vite generates (we'll update this list after build if needed)
  // For now, we'll rely on runtime caching.
];

// Install event - cache the app shell
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    })
    .then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached response if found
        if (response) {
          return response;
        }
        // Otherwise, fetch from network
        return fetch(event.request).then(
          networkResponse => {
            // Optionally, cache the network response for future use
            // (Be cautious with what you cache; here we cache GET requests)
            if (event.request.method === 'GET') {
              return caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, networkResponse.clone());
                return networkResponse;
              });
            }
            return networkResponse;
          }
        );
      })
      .catch(() => {
        // If both cache and network fail, show a fallback page (could be offline.html)
        // For simplicity, we return a basic offline message.
        return new Response('Offline', {status: 503, statusText: 'Service Unavailable'});
      })
  );
});