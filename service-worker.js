const CACHE_NAME = "mathgame-v14-2026-12-09";
const APP_FILES = ["./", "./index.html", "./manifest.webmanifest", "./fonts/arabic-500.woff2", "./fonts/arabic-700.woff2", "./fonts/arabic-800.woff2", "./fonts/latin-500.woff2", "./fonts/latin-700.woff2", "./fonts/latin-800.woff2", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./img/6/q2.webp", "./img/6/q23.webp", "./img/6/q24.webp", "./img/6/q25a.webp", "./img/6/q25b.webp", "./img/6/q25c.webp", "./img/6/q25d.webp", "./img/6/q26a.webp", "./img/6/q26b.webp", "./img/6/q26c.webp", "./img/6/q26d.webp", "./img/6/q27.webp", "./img/6/q28.webp", "./img/6/q29.webp", "./img/6/q30.webp", "./img/6/q31.webp", "./img/6/q4.webp", "./img/6/q5.webp", "./img/6/q6.webp", "./img/7/q12.webp", "./img/7/q13.webp", "./img/7/q14.webp", "./img/7/q16.webp", "./img/7/q17.webp", "./img/7/q18.webp", "./img/7/q20.webp", "./img/7/q21.webp", "./img/7/q22.webp", "./img/7/q23.webp", "./img/7/q35.webp", "./img/7/q37.webp", "./img/7/q39.webp", "./img/7/q40.webp", "./img/7/q41a.webp", "./img/7/q41b.webp", "./img/7/q41c.webp", "./img/7/q41d.webp", "./img/7/q42.webp", "./img/7/q44.webp", "./img/7/q46.webp", "./img/7/q9.webp", "./img/8/q14.webp", "./img/8/q21.webp", "./img/8/q21a.webp", "./img/8/q21b.webp", "./img/8/q21c.webp", "./img/8/q21d.webp", "./img/8/q23.webp", "./img/8/q24.webp", "./img/8/q25a.webp", "./img/8/q25b.webp", "./img/8/q25c.webp", "./img/8/q25d.webp", "./img/8/q26.webp", "./img/8/q27.webp", "./img/8/q31.webp", "./img/8/q35.webp", "./img/8/q7.webp", "./img/8/q8.webp", "./img/9/q22.webp", "./img/9/q23.webp", "./img/9/q43.webp", "./img/9/q44.webp", "./img/9/q46.webp", "./img/9/q48.webp", "./img/badge.webp"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => Promise.all(APP_FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("mathgame-") && x !== CACHE_NAME).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE_NAME).then(x => x.put(r, c)).catch(() => {})); }
    return res;
  }).catch(() => caches.open(CACHE_NAME).then(async c => (await c.match(r)) || (r.mode === "navigate" ? await c.match("./index.html") : null) || new Response("Offline", {status:503}))));
});
