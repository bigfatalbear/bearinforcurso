const CACHE_PREFIX = "bearinforcurso-static-";
const CACHE_VERSION = `${CACHE_PREFIX}0.1.14`;
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./offline.html",
  "./manifest.json",
  "./robots.txt",
  "./sitemap.xml",
  "./css/tokens.css",
  "./css/base.css",
  "./css/layout.css",
  "./css/components.css",
  "./css/responsive.css",
  "./css/accessibility.css",
  "./assets/icons/bearinforcurso-mark.png",
  "./assets/images/bearinforcurso-brand.jpg",
  "./assets/images/keyboard-demo.svg",
  "./assets/images/pix-qr.svg",
  "./js/app.js",
  "./js/config.js",
  "./js/public-config.js",
  "./js/course-data.js",
  "./js/auth.js",
  "./js/auth-callback.js",
  "./js/supabase.js",
  "./js/state.js",
  "./js/storage.js",
  "./js/router.js",
  "./js/lesson-engine.js",
  "./js/payments.js",
  "./js/offline.js",
  "./js/ui/dom.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(
    PRECACHE_URLS.map((url) => new Request(new URL(url, self.registration.scope), { cache: "reload" })),
  )));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_VERSION).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(async () => (await caches.match(new URL("./offline.html", self.registration.scope))) ?? Response.error()));
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && ["style", "script", "image", "font"].includes(request.destination)) {
        const cache = await caches.open(CACHE_VERSION);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      return (await caches.match(new URL("./offline.html", self.registration.scope))) ?? Response.error();
    }
  })());
});
