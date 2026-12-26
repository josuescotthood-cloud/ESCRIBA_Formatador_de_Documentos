const CACHE_NAME = "escriba-formatador-v1.2.5";
const ASSETS = ["./", "./index.html", "./formatador_documentos_v1_2_4.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", (ev) => {
  ev.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener("activate", (ev) => {
  ev.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET" || ev.request.url.includes("/api/")) return;
  ev.respondWith(fetch(ev.request).catch(() => caches.match(ev.request)));
});
