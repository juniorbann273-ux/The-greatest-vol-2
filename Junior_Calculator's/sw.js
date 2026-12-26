const CACHE = "calculatrice-v1";
const FICHIERS = [
    "./", "index.html", "calculatrice.css", "calculatrice.js",
    "manifest.json", "icon-192.png", "icon-512.png"
];

self.addEventListener("install", (e) => {
    e.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FICHIERS)));
});

// réseau d'abord, cache si on est hors ligne
self.addEventListener("fetch", (e) => {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});