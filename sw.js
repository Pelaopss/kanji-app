// Service worker: guarda una copia de la app para usarla sin internet.
// Con internet siempre busca la versión más nueva primero,
// así los cambios que subas a GitHub llegan solos.
// Al publicar una versión nueva, sube este número y los ?v= de index.html.
const V = "4";
const CACHE = "kanji-app-v" + V;
const FILES = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png",
  ...["style.css", "app.js", "kanji-data.js", "extra-data.js", "parts-data.js", "words-data.js"].map(f => f + "?v=" + V)];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(names => Promise.all(names.filter(n => n.startsWith("kanji-app") && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match(e.request, { ignoreSearch: true })))
  );
});
