/* Portal BR-367 - service worker v5 (CLIMA-SEM-CAIXA-19-12).
   App instalado abre sem internet com a ultima versao guardada.
   Navegacao: rede com prazo curto; passou dele, abre a copia salva
   (nunca tela congelada) e atualiza atras. Conteudo ja carregado
   fica no aparelho pela pagina. Login, dados e pagamento: sempre
   rede, nunca cache. */
const CACHE = "portal-br367-v5";
const CORE = ["/", "/og-image.jpg", "/apple-touch-icon.png", "/bolo-fuba.jpg",
  "/receita-mandioca.jpg", "/receita-angu.jpg", "/receita-feijao-tropeiro.jpg",
  "/receita-canjiquinha.jpg", "/receita-biscoito.jpg", "/receita-frango-quiabo.jpg"];
const NAV_TIMEOUT_MS = 2500;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => Promise.all(CORE.map((u) => c.add(u).catch(() => {}))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function fallbackPage() {
  const html = "<!doctype html><html lang='pt-BR'><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Portal BR-367</title>" +
    "<body style='font-family:sans-serif;background:#fff7ed;color:#431407;padding:32px 20px;text-align:center'>" +
    "<h1 style='color:#c2410c'>Portal BR-367</h1>" +
    "<p>Você está offline e ainda não há uma cópia do Portal salva neste aparelho. " +
    "Abra uma vez com internet e depois ele funciona sem internet.</p>" +
    "<p><a href='/' style='display:inline-block;background:#c2410c;color:#fff;padding:14px 22px;border-radius:14px;text-decoration:none;font-weight:bold'>Tentar abrir de novo</a></p>" +
    "</body></html>";
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

function neverCache(url) {
  return url.hostname.endsWith("supabase.co") ||
    url.hostname.includes("open-meteo") ||
    url.hostname.includes("infinitepay") ||
    url.hostname === "wa.me" ||
    url.pathname.startsWith("/rest/") ||
    /auth|token|password|senha|checkout|payment|pagamento/i.test(url.pathname + url.search);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (neverCache(url)) return;

  if (req.mode === "navigate") {
    const network = fetch(req).then((res) => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put("/", copy)).catch(() => {});
      }
      return res;
    });
    const timed = new Promise((resolve) => {
      let done = false;
      const fromCache = () =>
        caches.match("/").then((hit) => hit || caches.match("/index.html"))
          .then((hit) => resolve(hit || fallbackPage()));
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        fromCache();
      }, NAV_TIMEOUT_MS);
      network.then((res) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        resolve(res);
      }).catch(() => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        fromCache();
      });
    });
    event.respondWith(timed);
    event.waitUntil(network.catch(() => {}));
    return;
  }

  const cacheableDest = ["style", "script", "font", "image", ""].includes(req.destination);
  if (!cacheableDest) return;
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req).then((res) => {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
      if (hit) {
        event.waitUntil(network.catch(() => {}));
        return hit;
      }
      return network.catch(() => new Response("", { status: 504 }));
    })
  );
});
