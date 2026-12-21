// Service worker de Suivi de stage : l'application marche aussi sans internet.
// La page est toujours prise sur internet en premier (pour avoir la dernière version),
// et la copie gardée sert seulement quand il n'y a pas de connexion.
// « no-cache » oblige le navigateur à vérifier auprès de GitHub au lieu de réutiliser sa copie.
const CACHE = "suivi-stage-v4";
const PREFIXE = "suivi-stage-v"; // on efface seulement nos anciennes copies, pas celles des autres applications du même site
const FILES = ["./", "./index.html", "./entreprises.csv", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png", "./favicon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIXE) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const page = req.mode === "navigate" || (url.origin === location.origin && /\/(index\.html)?$/.test(url.pathname));
  if (page) {
    e.respondWith(
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put("./", copy)); }
        return res;
      }).catch(() => caches.match("./").then(r => r || caches.match("./index.html")))
    );
    return;
  }
  // La liste d'entreprises : toujours la version la plus récente, la copie sert sans internet
  if (url.origin === location.origin && /\/entreprises(-[a-z]+)?\.csv$/.test(url.pathname)) {
    e.respondWith(
      fetch(req.url, { cache: "no-cache" }).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.pathname, copy)); }
        return res;
      }).catch(() => caches.match(url.pathname))
    );
    return;
  }
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  // Polices Google : on garde une copie pour le mode hors ligne
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
