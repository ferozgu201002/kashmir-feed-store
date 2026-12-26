// Network-only Service Worker
// Keeps the website installable as a PWA on phones, while always fetching
// live data directly from the server and Google Sheets (requires internet).

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // Clear any old caches from previous versions
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  // Always bypass cache and go straight to the network
  event.respondWith(
    fetch(event.request, { cache: "no-store" })
  );
});
