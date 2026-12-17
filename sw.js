/* Portal BR-367 — service worker v2 (17/12).
   Correcao do travamento na tela de abertura do aplicativo instalado:
   a navegacao esperava a rede sem limite de tempo; com internet lenta
   ou dados parados, o app ficava preso no icone. Agora a rede tem
   prazo curto: passou dele, abre a copia guardada e atualiza atras.
   Sem copia e sem rede, mostra aviso com caminho pra abrir no navegador.
   Dados, login e pagamento: sempre rede, nunca cache. */
const CACHE = "portal-br367-v2";
const CORE = ["/og-image.jpg", "/apple-touch-icon.png"];
const NAV_TIMEOUT_MS = 3500;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting())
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
    "<p>A internet demorou pra responder. Confira sua conexao e tente de novo.</p>" +
    "<p><a href='/' style='display:inline-block;background:#c2410c;color:#fff;padding:14px 22px;border-radius:14px;text-decoration:none;font-weight:bold'>Tentar abrir de novo</a></p>" +
    "<p>Se continuar, abra no navegador: portalbr367.vercel.app</p></body></html>";
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname.endsWith("supabase.co") || url.hostname.includes("open-meteo") ||
      url.hostname.includes("infinitepay") || url.pathname.startsWith("/rest/")) return;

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
      const timer = setTimeout(() => {
        if (done) return;
        done = true;
        caches.match("/").then((hit) => resolve(hit || network.catch(() => fallbackPage())));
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
        caches.match("/").then((hit) => resolve(hit || fallbackPage()));
      });
    });
    event.respondWith(timed);
    event.waitUntil(network.catch(() => {}));
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }))
    );
  }
});
