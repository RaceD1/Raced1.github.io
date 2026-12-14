// Service worker de la pantalla de Marta: guarda SOLO ficheros estáticos de la propia pantalla (HTML, JS, CSS, tipos de letra, imágenes). Nunca datos:
// no toca nada que no sea del propio origen ni nada que no sea un GET de un fichero estático (ni la función de entrada, ni la API, ni el token).
const VERSION = "entrada-2-icono";
const ESTATICOS = ["./", "index.html", "main.js", "config.js", "acceso.js", "manifest.webmanifest", "aspecto/tema.css", "aspecto/textos.js", "../comun/entrada.css", "../comun/entrada.js", "../comun/entrada-flujo.js", "../comun/entrada-vista.js", "../comun/entrada-dom.js", "../comun/region.mjs", "boceto-marco.js", "activos/DejaVuSans.ttf", "activos/DejaVuSans-Bold.ttf", "activos/logo-ibiza-modular.jpg", "activos/icono-pestana-16.png", "activos/icono-pestana-32.png", "activos/icono-app-180.png"];
const EXT = /\.(?:html|js|mjs|css|ttf|jpg|png|webmanifest)$/;

self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ESTATICOS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  const estatico = e.request.method === "GET" && u.origin === self.location.origin && (EXT.test(u.pathname) || u.pathname.endsWith("/"));
  if (!estatico) return;   // lo demás va a la red sin que el service worker lo vea ni lo guarde
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copia)); } return r; }).catch(() => caches.match(e.request)));
});
