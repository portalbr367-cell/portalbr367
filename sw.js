/* Portal BR-367 - app atualizado so na versao nova (v39).
   Ao ativar apaga cache de pagina velha, assume as abas e
   avisa pra recarregar UMA vez. Conta, cidade e login
   salvos no aparelho (localStorage) nao sao tocados.
   Login, dados e pagamento: sempre rede, nunca cache. */
const CACHE = "portal-br367-v43";
const CORE = ["/", "/logo-portal.webp", "/logo-portal.jpg",
  "/og-image.jpg", "/apple-touch-icon.png", "/icon-192.png", "/icon-512.png",
  "/icon-maskable-512.png", "/badge-96.png", "/favicon-32.png", "/manifest.webmanifest", "/bolo-fuba.jpg",
  "/receita-mandioca.jpg", "/receita-angu.jpg", "/receita-feijao-tropeiro.jpg",
  "/receita-canjiquinha.jpg", "/receita-biscoito.jpg", "/receita-frango-quiabo.jpg"];

self.addEventListener("install", () => {
  /* ativa na hora, sem esperar aba fechar nem precache terminar */
  self.skipWaiting();
});

self.addEventListener("message", (event) => {
  if (!event.data) return;
  if (event.data.type === "PORTAL_SKIP_WAITING") self.skipWaiting();
  if (event.data.type === "PORTAL_LIMPAR_CACHE") {
    event.waitUntil(limparTudo().then(() => avisarNovaVersao()).catch(() => {}));
  }
});

async function limparTudo() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k !== CACHE)
    .map((k) => caches.delete(k)));
}

async function guardarEssencial() {
  const c = await caches.open(CACHE);
  const base = (self.registration && self.registration.scope) ||
    (self.location && self.location.href) || "/";
  await Promise.all(CORE.map((u) =>
    c.add(new Request(new URL(u, base).href, { cache: "reload" })).catch(() => {})));
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    limparTudo()
      .then(() => self.clients.claim())
      .then(() => avisarNovaVersao())
      .then(() => guardarEssencial())
      .catch(() => {})
  );
});

function fallbackPage() {
  const html = "<!doctype html><html lang='pt-BR'><meta charset='utf-8'>" +
    "<meta name='viewport' content='width=device-width,initial-scale=1'>" +
    "<title>Portal BR-367</title>" +
    "<body style='font-family:sans-serif;background:#F5F4EF;color:#203A55;padding:32px 20px;text-align:center'>" +
    "<h1 style='color:#A94F36'>Portal BR-367</h1>" +
    "<p>Você está offline e ainda não há uma cópia do Portal salva neste aparelho. " +
    "Abra uma vez com internet e depois ele funciona sem internet.</p>" +
    "<p><a href='/' style='display:inline-block;background:#A94F36;color:#fff;padding:14px 22px;border-radius:14px;text-decoration:none;font-weight:bold'>Tentar abrir de novo</a></p>" +
    "</body></html>";
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

function neverCache(url) {
  return url.hostname.endsWith("supabase.co") ||
    url.hostname.includes("open-meteo") ||
    url.hostname.includes("infinitepay") ||
    url.hostname === "wa.me" ||
    url.pathname === "/sw.js" ||
    url.pathname.startsWith("/rest/") ||
    /auth|token|password|senha|checkout|payment|pagamento/i.test(url.pathname + url.search);
}

async function avisarNovaVersao() {
  const clients = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
  clients.forEach((c) => c.postMessage({ type: "PORTAL_NOVA_VERSAO", versao: 43 }));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (neverCache(url)) return;

  if (req.mode === "navigate") {
    /* Igual a versao de ontem: pagina direto da rede, sempre,
       com fura-cache; a copia salva so entra se a rede falhar. */
    const sep = url.search ? "&" : "?";
    const fresco = url.origin + url.pathname + url.search +
      sep + "portal-v39=" + Date.now();
    const network = fetch(fresco, { cache: "no-store", credentials: "same-origin" })
      .then(async (res) => {
        if (res && res.ok &&
            (url.pathname === "/" || url.pathname === "/index.html")) {
          const cache = await caches.open(CACHE);
          await cache.put("/", res.clone()).catch(() => {});
        }
        return res;
      });
    /* VAGAS-ABERTURA-30-12: com internet, espera a pagina nova
       (ate 12s) em vez de abrir a copia velha depois de 4s;
       sem internet, a copia salva abre na hora. */
    const esperaMs = (self.navigator && self.navigator.onLine === false)
      ? 0 : 12000;
    const esperaLimite = new Promise((resolve) =>
      setTimeout(() => resolve(null), esperaMs));
    let serviuCopia = false;
    event.respondWith(Promise.race([network, esperaLimite])
      .then((res) => { if (!res) serviuCopia = true; return res || caches.match("/")
        .then((hit) => hit || caches.match("/index.html"))
        .then((hit) => hit || network); })
      .catch(() => caches.match("/")
        .then((hit) => hit || caches.match("/index.html"))
        .then((hit) => hit || fallbackPage())));
    event.waitUntil(network.then(() => {
      if (serviuCopia) return avisarNovaVersao();
    }).catch(() => {}));
    return;
  }

  const cacheableDest = ["style", "script", "font", "image", ""].includes(req.destination);
  if (!cacheableDest) return;
  const network = fetch(req, { cache: "no-cache" }).then((res) => {
    if (res && (res.ok || res.type === "opaque")) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
    }
    return res;
  });
  event.respondWith(network.catch(() =>
    caches.match(req).then((hit) => hit || new Response("", { status: 504 }))));
  event.waitUntil(network.catch(() => {}));
});
