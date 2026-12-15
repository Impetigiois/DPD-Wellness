/* DPD Wellness service worker — bump CACHE_VERSION after any change */
const CACHE_VERSION = "dpdw-v3";
const ASSETS = [
  "./", "./index.html", "./styles.css", "./config.js", "./data.js", "./pillars.js", "./app.js", "./manifest.json",
  "./icons/favicon.png", "./icons/icon-maskable-512.png",
  "./icons/logo-silver.webp", "./icons/logo-navy.webp", "./icons/logo-white.webp", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for the page & config (fresh content when online), cache-first for everything else.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const networkFirst = req.mode === "navigate" || req.url.endsWith("config.js");
  if (networkFirst) {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); return res;
      }).catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
    );
  } else {
    e.respondWith(caches.match(req).then((r) => r || fetch(req)));
  }
});
