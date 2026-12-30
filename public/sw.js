// Offline support. Pages: network first, then the saved copy. Built files and images: saved copy first.
const C = "india2026-v2";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add("./")).catch(() => {})); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url); if (r.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/audio/")) return;
  const save = x => { if (x.ok) { const y = x.clone(); caches.open(C).then(c => c.put(r, y)); } return x; };
  if (/\/(_next\/static|fonts)\//.test(u.pathname)) e.respondWith(caches.match(r).then(h => h || fetch(r).then(save)));
  else e.respondWith(fetch(r).then(save).catch(() => caches.match(r).then(h => h || (r.mode === "navigate" ? caches.match("./") : Response.error()))));
});
