// Service worker: guarda una copia de la app para usarla sin internet.
// Con internet siempre busca la versión más nueva primero,
// así los cambios que subas a GitHub llegan solos.
const CACHE = "kanji-app";
const FILES = ["./", "index.html", "style.css", "app.js", "kanji-data.js", "words-data.js","manifest.json", "icon-180.png", "icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
