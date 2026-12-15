/* DPD Wellness service worker.
   Network-first for everything on this site, so an update on GitHub Pages
   shows up on the next open. The cache is only a fallback for offline use.
   Bump CACHE_VERSION (and ?v= in index.html) after any change. */
const CACHE_VERSION = "dpdw-v5";
const V = "?v=5";
const ASSETS = [
  "./", "./index.html", "./manifest.json",
  "./styles.css" + V, "./config.js" + V, "./data.js" + V, "./pillars.js" + V, "./app.js" + V,
  "./icons/favicon.png", "./icons/icon-maskable-512.png",
  "./icons/logo-silver.webp", "./icons/logo-navy.webp", "./icons/logo-white.webp", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" skips the browser's HTTP cache so we never store a stale copy.
  e.waitUntil(caches.open(CACHE_VERSION)
    .then((c) => Promise.all(ASSETS.map((u) => fetch(new Request(u, { cache: "reload" })).then((r) => r.ok && c.put(u, r)).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: "no-cache" }).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE_VERSION).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((r) => r || (req.mode === "navigate" ? caches.match("./index.html") : undefined)))
  );
});
