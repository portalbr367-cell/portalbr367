/* Portal BR-367 rollback emergencial v14 (25/12/2026)
   Troca a copia travada, limpa caches velhos e nao recarrega
   a pagina no meio do uso. Sem precache da pagina. */
const CACHE = "portal-br367-v14-rollback";

self.addEventListener("install", () => { self.skipWaiting(); });

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
      .catch(() => {})
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "PORTAL_SKIP_WAITING") self.skipWaiting();
});

function fallbackPage() {
  return new Response(
    "<!doctype html><html lang='pt-BR'><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Portal BR-367</title><body style='font-family:sans-serif;padding:32px 20px;text-align:center'>" +
    "<h1>Portal BR-367</h1><p>Sem internet e sem copia salva. Abra uma vez com internet.</p>" +
    "<p><a href='/'>Tentar de novo</a></p></body></html>",
    { headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

function neverCache(url) {
  return url.hostname.endsWith("supabase.co") ||
    url.hostname.includes("open-meteo") ||
    url.hostname.includes("infinitepay") ||
    url.hostname === "wa.me" ||
    url.pathname === "/sw.js" ||
    /auth|token|password|senha|checkout|payment|pagamento/i.test(url.pathname + url.search);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || neverCache(url)) return;

  if (req.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const hit = await cache.match("/");
      const network = fetch(req, { cache: "no-store", credentials: "same-origin" })
        .then(async (res) => {
          if (res && res.ok && (url.pathname === "/" || url.pathname === "/index.html")) {
            await cache.put("/", res.clone()).catch(() => {});
          }
          return res;
        });
      if (!hit) {
        try { return await network; } catch (e) { return fallbackPage(); }
      }
      const prazo = new Promise((resolve) => setTimeout(() => resolve(hit), 2500));
      try { return await Promise.race([network, prazo]); }
      catch (e) { return hit; }
    })());
    return;
  }

  const cacheable = ["style", "script", "font", "image", ""].includes(req.destination);
  if (!cacheable) return;
  event.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && (res.ok || res.type === "opaque")) {
        const cache = await caches.open(CACHE);
        await cache.put(req, res.clone()).catch(() => {});
      }
      return res;
    } catch (e) {
      return new Response("", { status: 504 });
    }
  })());
});
