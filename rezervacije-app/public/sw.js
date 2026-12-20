/*
 * Service worker aplikacije za osoblje.
 *
 * - Fajlovi sa hešom u imenu (rezervacije/assets/*) i ikone: iz keša, pa mreža.
 * - Stranica aplikacije: prvo mreža, a bez interneta poslednja sačuvana verzija.
 * - /api/* i forma za goste (/rezervacije/) se ne diraju.
 *
 * Push notifikacije dolaze u koraku 7.
 */
const VERSION = "v1";
const SHELL = `kb-shell-${VERSION}`;
const ASSETS = `kb-assets-${VERSION}`;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((c) => c.addAll(["/", "/manifest.webmanifest", "/icons/icon-192.png"])));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== ASSETS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;

  const isHashedAsset = url.pathname.startsWith("/rezervacije/assets/") || url.pathname.startsWith("/icons/");
  if (isHashedAsset) {
    event.respondWith(
      caches.open(ASSETS).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      }),
    );
    return;
  }

  // Forma za goste ima svoj service worker.
  if (url.pathname.startsWith("/rezervacije")) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL).then((c) => c.put("/", copy));
          return res;
        })
        .catch(() => caches.match("/")),
    );
  }
});
