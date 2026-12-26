
(function(){
  "use strict";
  function pronto(fn){ if(document.readyState!=="loading") fn(); else document.addEventListener("DOMContentLoaded",fn); }
  pronto(function(){
    try{
      /* 8 motorista: CNH somente sim/nao, nunca numero */
      var drv=document.getElementById("pub-driver-fields");
      if(drv && !document.getElementById("pub-cnh-sim-nao")){
        var d=document.createElement("div");
        d.innerHTML='<label class="font-bold text-charcoal-800 block mb-1">Possui CNH? *</label>'+
          '<select autocomplete="off" id="pub-cnh-sim-nao" class="w-full px-3 py-2.5 bg-white border border-sand-300 rounded-xl">'+
          '<option value="">Escolha</option><option value="Sim">Sim</option><option value="Não">Não</option></select>'+
          '<p class="text-[10px] text-charcoal-800/70 mt-1">Responda só Sim ou Não. Não informe o número da CNH.</p>';
        var grid=drv.querySelector(".grid"); if(grid) grid.appendChild(d);
      }
      /* 9 quadro: utilidade publica, categorias e identificacao */
      var quadro=document.getElementById("quadro-avisos");
      if(quadro && !quadro.querySelector("[data-auditoria-quadro]")){
        var p=document.createElement("p");
        p.setAttribute("data-auditoria-quadro","1");
        p.className="text-xs sm:text-sm text-charcoal-800/85";
        p.textContent="Avisos de utilidade pública: falta de água ou energia, tempo e estrada, interdição de vias, farmácia de plantão, cursos gratuitos, horários de igrejas, coleta de lixo, achados e perdidos, doações, transporte entre cidades e serviços públicos. Cada aviso mostra cidade, data, horário, validade e quem enviou, com análise da administração. Aviso de morador não é comunicado oficial. O Portal não publica notícias policiais, acidentes ou tragédias.";
        quadro.appendChild(p);
      }
      /* 12 apresentacao profissional */
      var rodape=document.querySelector("footer");
      if(rodape && !rodape.querySelector("[data-auditoria-apresentacao]")){
        var a=document.createElement("p");
        a.setAttribute("data-auditoria-apresentacao","1");
        a.className="text-xs sm:text-sm leading-relaxed";
        a.textContent="Portal BR-367 — Tudo o que movimenta o Vale! Um espaço para conectar as cidades do Vale do Jequitinhonha, aproximando moradores, comércio, profissionais, oportunidades, eventos, serviços, cultura e turismo.";
        rodape.insertBefore(a, rodape.firstChild);
      }
      /* 10 recarga indisponivel: nenhum botao promete recarga */
      document.querySelectorAll("button").forEach(function(b){
        if(/recarregar agora|fazer recarga/i.test(b.textContent||"")){
          b.disabled=true; b.textContent="Recarga indisponível no momento";
        }
      });
      /* 3 formulario: campo de emprego so em emprego (reforco) */
      var cat=document.getElementById("quick-selling-category")||document.querySelector("[id*='quick'][id*='categor']");
      var job=document.getElementById("quick-job-fields");
      if(cat&&job){
        var sync=function(){ var v=(cat.value||"").toLowerCase();
          if(!/emprego|vaga|trabalho/.test(v)) job.classList.add("hidden"); };
        cat.addEventListener("change",sync); sync();
      }
    }catch(e){}
  });
})();

;

(function () {
  "use strict";
  var IDS = ["hero-search-input", "filter-ad-search", "company-filter-search"];
  var usuarioDigitou = false;

  function campos() {
    var lista = [];
    IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && lista.indexOf(el) < 0) lista.push(el);
    });
    document.querySelectorAll(
      'input[id*="search"], input[id^="dia-search-"], ' +
      'input[id="rent-filter-neighborhood"], input[id="company-filter-bairro"]'
    ).forEach(function (el) {
      if (lista.indexOf(el) < 0) lista.push(el);
    });
    return lista;
  }

  function limpar() {
    var tinhaTexto = false;
    campos().forEach(function (el) {
      el.setAttribute("autocomplete", "off");
      el.removeAttribute("name");
      if (el.value) { el.value = ""; tinhaTexto = true; }
    });
    /* se o navegador tinha restaurado um termo e a lista ja
       filtrou por ele, mostra tudo de novo */
    if (tinhaTexto) {
      try { if (typeof renderAdsSection === "function") renderAdsSection(); } catch (e) {}
      try { if (typeof renderDirectorySection === "function") renderDirectorySection(); } catch (e) {}
      try { if (window.portalRenderDiaADia) window.portalRenderDiaADia(); } catch (e) {}
    }
  }

  /* pessoa digitando com a pagina aberta: nao apagar */
  document.addEventListener("input", function (ev) {
    if (ev.target && campos().indexOf(ev.target) >= 0) usuarioDigitou = true;
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.target && campos().indexOf(ev.target) >= 0) usuarioDigitou = true;
  }, true);

  limpar();
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", limpar);
  window.addEventListener("load", limpar);
  /* atualizar ou voltar pra pagina: limpa sempre, mesmo que
     ela tivesse digitado antes de sair */
  window.addEventListener("pageshow", function () {
    usuarioDigitou = false;
    limpar();
  });
  /* navegador as vezes preenche atrasado; confere de novo,
     mas so se ela ainda nao comecou a digitar */
  [60, 250, 700].forEach(function (ms) {
    setTimeout(function () { if (!usuarioDigitou) limpar(); }, ms);
  });
  window.portalLimparBusca = limpar;
})();

;

(function () {
  "use strict";
  /* clima pilula: inline antigo transparente nao vence; reforca */
  function pilulaClima() {
    var el = document.getElementById("portal-weather");
    if (!el) return;
    var s = el.style;
    s.setProperty("display", "inline-flex", "important");
    s.setProperty("background", "rgba(255,255,255,.30)", "important");
    s.setProperty("background-color", "rgba(255,255,255,.30)", "important");
    s.setProperty("border", "1px solid rgba(255,255,255,.38)", "important");
    s.setProperty("border-radius", "999px", "important");
    s.setProperty("padding", ".34rem .72rem", "important");
    s.setProperty("box-shadow", "0 2px 10px rgba(35,22,14,.14)", "important");
    s.setProperty("color", "#FFFFFF", "important");
    s.setProperty("white-space", "nowrap", "important");
  }
  /* busca limpa forcada: restaurar do navegador depois do
     pageshow tambem some; digitar com pagina aberta nao apaga */
  var digitou = false;
  function campos() {
    var lista = [];
    ["hero-search-input", "filter-ad-search", "company-filter-search"]
      .forEach(function (id) {
        var el = document.getElementById(id);
        if (el && lista.indexOf(el) < 0) lista.push(el);
      });
    document.querySelectorAll(
      'input[id*="search"], input[id^="dia-search-"], ' +
      'input[id="rent-filter-neighborhood"], input[id="company-filter-bairro"]'
    ).forEach(function (el) {
      if (lista.indexOf(el) < 0) lista.push(el);
    });
    return lista;
  }
  function limpar() {
    var tinha = false;
    campos().forEach(function (el) {
      el.setAttribute("autocomplete", "off");
      el.removeAttribute("name");
      el.removeAttribute("value");
      if (el.value) { el.value = ""; tinha = true; }
    });
    if (tinha) {
      try { if (typeof renderAdsSection === "function") renderAdsSection(); } catch (e) {}
      try { if (typeof renderDirectorySection === "function") renderDirectorySection(); } catch (e) {}
      try { if (window.portalRenderDiaADia) window.portalRenderDiaADia(); } catch (e) {}
    }
  }
  function limparAtrasado() {
    [0, 60, 250, 700, 1500, 2500].forEach(function (ms) {
      setTimeout(function () { if (!digitou) limpar(); }, ms);
    });
  }
  document.addEventListener("input", function (ev) {
    if (ev.target && campos().indexOf(ev.target) >= 0) digitou = true;
  }, true);
  document.addEventListener("keydown", function (ev) {
    if (ev.target && campos().indexOf(ev.target) >= 0) digitou = true;
  }, true);
  pilulaClima(); limpar(); limparAtrasado();
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", function () {
      pilulaClima(); if (!digitou) limpar();
    });
  window.addEventListener("load", function () {
    pilulaClima(); if (!digitou) limpar(); limparAtrasado();
  });
  window.addEventListener("pageshow", function () {
    digitou = false; pilulaClima(); limpar(); limparAtrasado();
  });
  /* clima chega depois pela rede: mantem pilula */
  [500, 1500, 3000].forEach(function (ms) {
    setTimeout(pilulaClima, ms);
  });
  window.portalIgualExemploLimparBusca = limpar;
})();

;

(function () {
  "use strict";
  /* Busca forte: campo nasce readonly, sem name, escondido ate
     limpar; so libera ao tocar. Restauracao do navegador
     (diarista) e apagada antes de mostrar e nas voltas. */
  var SEL = "#hero-search-input,#filter-ad-search,#company-filter-search," +
    "#rent-filter-search,#portal-vitrine-busca,#adm-ad-busca," +
    "input[id^='dia-search-'],input[placeholder^='Buscar']";
  var digitou = new WeakSet();
  var limpando = false;

  function campos() {
    return Array.prototype.slice.call(document.querySelectorAll(SEL));
  }
  function limparUm(el, forcar) {
    if (!el) return;
    if (!forcar && digitou.has(el)) return;
    if (el.value) {
      limpando = true;
      el.value = "";
      try { el.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {}
      limpando = false;
    }
  }
  function travar(el) {
    el.removeAttribute("name");
    el.setAttribute("autocomplete", "off");
    el.setAttribute("autocorrect", "off");
    el.setAttribute("autocapitalize", "none");
    el.setAttribute("spellcheck", "false");
    el.setAttribute("data-lpignore", "true");
    el.setAttribute("data-form-type", "other");
    el.readOnly = true;
    el.dataset.portalBuscaLimpa = "1";
  }
  function liberar(el) {
    if (!digitou.has(el)) limparUm(el, true);
    el.readOnly = false;
  }
  function preparar(el) {
    if (el.dataset.portalBuscaPreparada) return;
    el.dataset.portalBuscaPreparada = "1";
    travar(el);
    limparUm(el, true);
    ["pointerdown", "touchstart", "mousedown", "click", "focus"].forEach(function (ev) {
      el.addEventListener(ev, function () { liberar(el); }, true);
    });
    el.addEventListener("input", function () {
      if (!limpando && el.value) digitou.add(el);
    });
    el.addEventListener("blur", function () {
      if (!el.value) { digitou.delete(el); travar(el); }
    });
  }
  function limparTudo(forcar) {
    campos().forEach(function (el) {
      preparar(el);
      if (forcar) { digitou.delete(el); travar(el); }
      limparUm(el, forcar);
    });
    document.documentElement.classList.add("portal-busca-pronta");
  }
  limparTudo(true);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { limparTudo(true); });
  }
  window.addEventListener("load", function () { limparTudo(false); });
  window.addEventListener("pageshow", function () { limparTudo(true); });
  window.addEventListener("focus", function () { limparTudo(false); });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) limparTudo(false);
  });
  /* restauracao atrasada do navegador: vigia os primeiros 6s,
     sem apagar o que ela digitar com a pagina aberta */
  var vigia = setInterval(function () { limparTudo(false); }, 200);
  setTimeout(function () { clearInterval(vigia); }, 6000);
  [0, 60, 250, 700, 1500, 3000].forEach(function (ms) {
    setTimeout(function () { limparTudo(false); }, ms);
  });
  window.portalLimparBuscaForte = function () { limparTudo(true); };
})();

;

  /* TEMPO-REALISTA-19-12: le o clima real ja buscado da cidade
     escolhida (cache fresco Open-Meteo) e posiciona sol/lua pela
     hora de Minas. Atualiza ao abrir, a cada 15s, ao voltar pra
     tela e quando o clima/horario do topo muda. Sem dado fresco:
     neutro, sem inventar sol, chuva ou estrela. */
  (function () {
    if (window.__portalTempoRealistaInstalado) return;
    window.__portalTempoRealistaInstalado = true;
    var header = document.querySelector("header.portal-main-header");
    if (!header) return;
    var ultimo = {};
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function numero(v) {
      var n = Number(v);
      return v == null || isNaN(n) ? null : n;
    }
    function cidadeEscolhida() {
      try {
        return localStorage.getItem("PORTAL_BR367_SELECTED_CITY") ||
          window.__portalWeatherCity || "Turmalina-MG";
      } catch (e) { return window.__portalWeatherCity || "Turmalina-MG"; }
    }
    function cacheFresco(cidade) {
      try {
        var nome = String(cidade).replace(/-MG$/, "").trim();
        var c = JSON.parse(localStorage.getItem("PORTAL_WEATHER_V2_" + nome) || "null");
        if (c && c.t && Date.now() - c.t < 45 * 60 * 1000 &&
            (c.kind || c.code != null)) return c;
      } catch (e) {}
      return null;
    }
    function partesSP() {
      if (window.__portalSaoPauloParts) return window.__portalSaoPauloParts(new Date());
      var d = new Date();
      return { minutes: d.getHours() * 60 + d.getMinutes(), date: "" };
    }
    function coberturaPadrao(kind) {
      return { "limpo": 8, "sol-nuvens": 35, "parcialmente-nublado": 65,
        "nublado": 92, "chuva": 96, "tempestade": 100 }[kind];
    }
    function aplicarVar(nome, valor) {
      var texto = String(valor);
      if (ultimo[nome] === texto) return;
      ultimo[nome] = texto;
      header.style.setProperty(nome, texto);
    }
    function atualizar(opcoes) {
      var o = opcoes || {};
      var cidade = o.city || cidadeEscolhida();
      var cache = o.semCache ? null : cacheFresco(cidade);
      var kind = o.weather || (cache && cache.kind) ||
        (window.__portalWeatherCity === cidade ? window.__portalWeatherKind : null) ||
        "sem-dados";
      var cobertura = numero(o.cloudCover);
      if (cobertura == null && cache) cobertura = numero(cache.cloudCover);
      var coberturaConhecida = cobertura != null;
      if (cobertura == null) cobertura = coberturaPadrao(kind);
      if (cobertura == null) cobertura = 42;
      cobertura = clamp(cobertura, 0, 100);

      var partes = partesSP();
      var minutos = numero(o.minutes);
      if (minutos == null) minutos = partes.minutes;
      var data = o.date || partes.date || "";
      var sky = o.sky || header.getAttribute("data-sky") || "dia";
      var isDay = numero(o.isDay);
      if (isDay == null && cache) isDay = numero(cache.isDay);
      if (isDay == null && window.__portalWeatherCity === cidade) {
        isDay = numero(window.__portalWeatherIsDay);
      }
      if (isDay === 0 && (sky === "amanhecer" || sky === "dia" || sky === "entardecer")) {
        sky = minutos < 720 ? "madrugada" : "noite";
      }
      if (isDay === 1 && (sky === "madrugada" || sky === "noite")) {
        sky = minutos < 720 ? "amanhecer" : "entardecer";
      }
      var noite = sky === "noite" || sky === "madrugada";

      var nascer = numero(o.sunriseMin), por = numero(o.sunsetMin);
      if ((nascer == null || por == null) && cache &&
          cache.sunDate === data) {
        nascer = numero(cache.sunriseMin); por = numero(cache.sunsetMin);
      }
      var solSalvo = window.__portalSunTimes;
      if ((nascer == null || por == null) && solSalvo &&
          solSalvo.city === cidade && solSalvo.date === data) {
        nascer = numero(solSalvo.sunriseMin); por = numero(solSalvo.sunsetMin);
      }
      if (nascer == null || por == null || por <= nascer) { nascer = 360; por = 1110; }
      var progressoSol = clamp((minutos - nascer) / (por - nascer), 0, 1);
      var alturaSol = Math.sin(Math.PI * progressoSol);
      var solX = 10 + 80 * progressoSol;
      var solY = 62 - 50 * alturaSol;
      var baseSol = { "limpo": .96, "sol-nuvens": .80,
        "parcialmente-nublado": .54, "nublado": .16,
        "chuva": .05, "tempestade": 0, "sem-dados": 0 }[kind];
      if (baseSol == null) baseSol = 0;
      var opacidadeSol = noite ? 0 :
        baseSol * (0.34 + 0.66 * alturaSol) * (1 - cobertura / 260);
      if (minutos < nascer || minutos > por) opacidadeSol = 0;

      var fatorNuvem = kind === "sem-dados" ? .34 : noite ? .72 : 1;
      function nuvem(limite, maximo) {
        return clamp((cobertura - limite) / (100 - limite), 0, 1) * maximo * fatorNuvem;
      }
      var nuvem1 = Math.max(kind === "sem-dados" ? .14 : 0, nuvem(2, .92));
      var nuvem2 = nuvem(26, .94);
      var nuvem3 = nuvem(54, .90);
      var veu = kind === "sem-dados" ? .08 :
        clamp(cobertura / 100, 0, 1) * (noite ? .34 : .42);
      var chuva = kind === "tempestade" ? .58 : kind === "chuva" ? .40 : 0;
      var estrelas = !noite || chuva > 0 ? 0 :
        kind === "sem-dados" ? .34 :
        clamp(1 - cobertura / 100, 0, 1) * .92;

      var progressoLua = clamp(((minutos - 1110 + 1440) % 1440) / 660, 0, 1);
      var luaX = 14 + 72 * progressoLua;
      var luaY = 58 - 42 * Math.sin(Math.PI * progressoLua);
      var opacidadeLua = !noite ? 0 :
        kind === "tempestade" ? .06 : kind === "chuva" ? .14 :
        kind === "sem-dados" ? .72 :
        clamp(1.02 - cobertura / 125, .18, 1);
      var agora = numero(o.timestamp) || Date.now();
      var ciclo = 29.530588853;
      var idade = (((agora - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % ciclo + ciclo) % ciclo;
      var fase = idade / ciclo;
      var iluminada = (1 - Math.cos(2 * Math.PI * fase)) / 2;
      var sombraLua = (fase < .5 ? 1 : -1) * iluminada * 112;

      var coresSol = sky === "amanhecer" || sky === "entardecer"
        ? ["255,226,170", "244,126,45"]
        : ["255,248,214", "242,179,61"];
      var coresNuvem = kind === "chuva" || kind === "tempestade"
        ? ["226,232,236", "92,108,122"]
        : noite ? ["196,211,226", "54,72,96"]
        : sky === "entardecer" ? ["255,226,190", "154,116,96"]
        : sky === "amanhecer" ? ["255,240,218", "150,158,166"]
        : ["255,252,244", "148,160,170"];

      aplicarVar("--tr-sun-x", solX.toFixed(1) + "%");
      aplicarVar("--tr-sun-y", solY.toFixed(1) + "%");
      aplicarVar("--tr-sun-opacity", opacidadeSol.toFixed(3));
      aplicarVar("--tr-sun-core", coresSol[0]);
      aplicarVar("--tr-sun-mid", coresSol[1]);
      aplicarVar("--tr-cloud-1", nuvem1.toFixed(3));
      aplicarVar("--tr-cloud-2", nuvem2.toFixed(3));
      aplicarVar("--tr-cloud-3", nuvem3.toFixed(3));
      aplicarVar("--tr-cloud-light", coresNuvem[0]);
      aplicarVar("--tr-cloud-dark", coresNuvem[1]);
      aplicarVar("--tr-cloud-veil", veu.toFixed(3));
      aplicarVar("--tr-rain-opacity", chuva.toFixed(3));
      aplicarVar("--tr-star-opacity", estrelas.toFixed(3));
      aplicarVar("--tr-moon-x", luaX.toFixed(1) + "%");
      aplicarVar("--tr-moon-y", luaY.toFixed(1) + "%");
      aplicarVar("--tr-moon-opacity", opacidadeLua.toFixed(3));
      aplicarVar("--tr-moon-shadow-x", sombraLua.toFixed(1) + "%");
      header.setAttribute("data-tempo-realista", kind);
      header.setAttribute("data-cloud-cover",
        coberturaConhecida || kind !== "sem-dados" ? String(Math.round(cobertura)) : "sem-dados");
      header.setAttribute("data-sun-position",
        Math.round(solX) + "," + Math.round(solY));
      return { city: cidade, sky: sky, weather: kind, cloudCover: cobertura,
        cloudKnown: coberturaConhecida, minutes: minutos,
        sunriseMin: nascer, sunsetMin: por, sunX: solX, sunY: solY,
        sunOpacity: opacidadeSol, cloudOpacity: [nuvem1, nuvem2, nuvem3],
        rainOpacity: chuva, starOpacity: estrelas,
        moonX: luaX, moonY: luaY, moonOpacity: opacidadeLua,
        moonIlluminated: iluminada, moonPhase: fase };
    }
    window.portalTempoRealista = { atualizar: atualizar };
    atualizar();
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) atualizar();
    });
    setInterval(function () { if (!document.hidden) atualizar(); }, 15000);
    try {
      new MutationObserver(function () { atualizar(); }).observe(header, {
        attributes: true, attributeFilter: ["data-sky", "data-weather"]
      });
    } catch (e) {}
  })();
  
;

  /* LUA-REAL-19-12: fase e posicao reais.
     Transito da lua: nova ao meio-dia, cheia a meia-noite, cerca de
     50 min mais tarde a cada dia (fase x 24h). Da hora e da fase sai
     onde ela esta no ceu da foto: nasce num lado, sobe, atravessa e
     desce do outro; abaixo do horizonte nao aparece. */
  (function () {
    if (window.__portalLuaRealInstalada) return;
    window.__portalLuaRealInstalada = true;
    var header = document.querySelector("header.portal-main-header");
    if (!header) return;
    /* tira o desenho antigo grudado na lua (fundo/filtro inline)
       e impede o script velho de recolocar no DOMContentLoaded */
    function limparDesenhoLua() {
      try {
        var luaEl = header.querySelector(".portal-sky-fx .fx-moon");
        if (luaEl) {
          luaEl.style.removeProperty("background");
          luaEl.style.removeProperty("box-shadow");
          luaEl.style.removeProperty("filter");
          luaEl.style.removeProperty("border");
        }
      } catch (e) {}
    }
    limparDesenhoLua();
    try { window.applyPortalMoon = limparDesenhoLua; } catch (e) {}
    document.addEventListener("DOMContentLoaded", limparDesenhoLua);

    /* SEGUIDORES-FICA-19-12: numero real nao zera ao atualizar.
       Guarda o ultimo numero confirmado e mostra ele de cara ao
       abrir; so troca quando o servidor confirma de verdade. */
    var SEG_KEY = "PORTAL_BR367_FOLLOWERS_CACHE_V1";
    var servidorConfirmou = false;
    function lerCacheSeguidores() {
      try {
        var c = JSON.parse(localStorage.getItem(SEG_KEY) || "null");
        if (c && typeof c.total === "number") return c;
      } catch (e) {}
      return null;
    }
    function restaurarSeguidores() {
      var c = lerCacheSeguidores();
      if (!c || servidorConfirmou) return false;
      if ((window.portalFollowersTotal || 0) > 0) return false;
      window.portalFollowersTotal = c.total;
      window.portalFollowersByCity = c.byCity || {};
      return true;
    }
    function guardarSeguidores() {
      try {
        localStorage.setItem(SEG_KEY, JSON.stringify({
          total: window.portalFollowersTotal || 0,
          byCity: window.portalFollowersByCity || {},
          at: Date.now()
        }));
      } catch (e) {}
    }
    try {
      restaurarSeguidores();
      if (typeof window.updatePortalTopFollowers === "function" &&
          !window.__portalSeguidoresGuardados) {
        window.__portalSeguidoresGuardados = true;
        var atualizarOriginal = window.updatePortalTopFollowers;
        window.updatePortalTopFollowers = function () {
          restaurarSeguidores();
          atualizarOriginal();
          if (servidorConfirmou || (window.portalFollowersTotal || 0) > 0) {
            guardarSeguidores();
          }
        };
        window.updatePortalTopFollowers();
      }
      if (typeof window.applyPortalFollowers === "function") {
        var aplicarOriginal = window.applyPortalFollowers;
        window.applyPortalFollowers = function (rows) {
          var temRegistro = Array.isArray(rows) && rows.some(function (d) {
            return d && d._type === "portal_follow";
          });
          if (temRegistro) servidorConfirmou = true;
          aplicarOriginal(rows);
          if (!temRegistro) {
            restaurarSeguidores();
            if (typeof window.updatePortalTopFollowers === "function") {
              window.updatePortalTopFollowers();
            }
          }
        };
      }
    } catch (e) {}
    var ultimo = {};
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function numero(v) { var n = Number(v); return v == null || isNaN(n) ? null : n; }
    function aplicarVar(nome, valor) {
      var texto = String(valor);
      if (ultimo[nome] === texto) return;
      ultimo[nome] = texto;
      header.style.setProperty(nome, texto);
    }
    function minutosSP() {
      try {
        if (window.__portalSaoPauloParts) {
          return window.__portalSaoPauloParts(new Date()).minutes;
        }
      } catch (e) {}
      var d = new Date();
      return d.getHours() * 60 + d.getMinutes();
    }
    function atualizar(opcoes) {
      limparDesenhoLua();
      var o = opcoes || {};
      var minutos = numero(o.minutes);
      if (minutos == null) minutos = minutosSP();
      var agora = numero(o.timestamp) || Date.now();
      var sky = o.sky || header.getAttribute("data-sky") || "dia";
      var kind = o.weather || header.getAttribute("data-tempo-realista") ||
        header.getAttribute("data-weather") || "sem-dados";
      var cobertura = numero(o.cloudCover);
      if (cobertura == null) {
        cobertura = numero(header.getAttribute("data-cloud-cover"));
      }
      if (cobertura == null) cobertura = 42;
      cobertura = clamp(cobertura, 0, 100);

      var ciclo = 29.530588853;
      var idade = (((agora - Date.UTC(2000, 0, 6, 18, 14)) / 86400000) % ciclo + ciclo) % ciclo;
      var fase = idade / ciclo;
      var iluminada = (1 - Math.cos(2 * Math.PI * fase)) / 2;

      var transito = (720 + fase * 1440) % 1440;
      var delta = ((minutos - transito + 720) % 1440 + 1440) % 1440 - 720;
      var acima = Math.abs(delta) < 400;
      var altura = acima ? Math.cos(delta / 400 * Math.PI / 2) : 0;
      var x = clamp(50 + delta / 400 * 38, 10, 90);
      var y = 64 - 50 * Math.sin(Math.asin(clamp(altura, 0, 1)));

      var noite = sky === "noite" || sky === "madrugada";
      var crepusculo = sky === "entardecer" || sky === "amanhecer";
      var base = noite ? 1 : crepusculo ? .5 : 0;
      var tempo = kind === "tempestade" ? .06 : kind === "chuva" ? .14 :
        kind === "sem-dados" ? .78 :
        clamp(1.04 - cobertura / 125, .16, 1);
      var opacidade = acima && iluminada > .015 ?
        base * tempo * clamp(.25 + altura, 0, 1) : 0;
      var calor = clamp((1 - altura) * .38, 0, .38);
      /* hemisferio sul: crescente acende do lado esquerdo */
      var sombraX = (fase < .5 ? 1 : -1) * iluminada * 112;
      var sombraEscala = .30 + Math.abs(Math.cos(2 * Math.PI * fase)) * .64;
      var estrelas = !noite || kind === "chuva" || kind === "tempestade" ? 0 :
        kind === "sem-dados" ? .32 :
        clamp(1 - cobertura / 100, 0, 1) * .95 * (1 - iluminada * .35);

      aplicarVar("--lua-real-x", x.toFixed(1) + "%");
      aplicarVar("--lua-real-y", y.toFixed(1) + "%");
      aplicarVar("--lua-real-opacity", opacidade.toFixed(3));
      aplicarVar("--lua-real-sombra-x", sombraX.toFixed(1) + "%");
      aplicarVar("--lua-real-sombra-escala", sombraEscala.toFixed(3));
      aplicarVar("--lua-real-calor", calor.toFixed(3));
      aplicarVar("--lua-real-estrelas", estrelas.toFixed(3));
      header.setAttribute("data-lua-real", acima ? "no-ceu" : "abaixo-horizonte");
      header.setAttribute("data-lua-real-fase", fase.toFixed(3));
      header.setAttribute("data-lua-real-iluminada", iluminada.toFixed(3));
      header.setAttribute("data-lua-real-posicao",
        Math.round(x) + "," + Math.round(y));
      return { minutes: minutos, sky: sky, weather: kind,
        cloudCover: cobertura, phase: fase, illuminated: iluminada,
        transitMin: transito, deltaMin: delta, aboveHorizon: acima,
        altitude: altura, x: x, y: y, opacity: opacidade,
        shadowX: sombraX, shadowScale: sombraEscala, stars: estrelas };
    }
    window.portalLuaReal = { atualizar: atualizar };
    atualizar();
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) atualizar();
    });
    setInterval(function () { if (!document.hidden) atualizar(); }, 15000);
    try {
      new MutationObserver(function () { atualizar(); }).observe(header, {
        attributes: true,
        attributeFilter: ["data-sky", "data-weather", "data-tempo-realista",
          "data-cloud-cover"]
      });
    } catch (e) {}
  })();
  
;

  /* CEU-ESTAVEL-19-12: sol/lua ja posicionados, ceu aparece certo
     de uma vez, sem trocar ao atualizar. */
  (function () {
    var root = document.documentElement;
    root.classList.add("portal-ceu-pronto");
    setTimeout(function () { root.classList.add("portal-ceu-assentado"); }, 2500);
    /* SOL-NOITE-19-12: ceu inicial acompanha o topo quando a
       hora vira (noite -> manha libera o sol, e vice-versa) e
       icone de sol do clima salvo nao fica a noite. */
    try {
      var header = document.querySelector("header.portal-main-header");
      var clima = document.getElementById("portal-weather");
      var sincronizar = function () {
        if (!header) return;
        var sky = header.getAttribute("data-sky");
        if (sky && root.getAttribute("data-portal-initial-sky") !== sky) {
          root.setAttribute("data-portal-initial-sky", sky);
        }
        if ((sky === "noite" || sky === "madrugada") && clima &&
            /^\s*(☀️|🌤️|🌥️)/.test(clima.textContent || "")) {
          clima.textContent = clima.textContent
            .replace(/^\s*(☀️|🌤️|🌥️)/, "🌙");
        }
      };
      sincronizar();
      if (window.MutationObserver && header) {
        new MutationObserver(sincronizar).observe(header, {
          attributes: true, attributeFilter: ["data-sky"]
        });
        if (clima) {
          new MutationObserver(sincronizar).observe(clima, {
            childList: true, characterData: true, subtree: true
          });
        }
      }
    } catch (e) {}
  })();
  
;

  /* ATUALIZA-CERTO-19-12: versao nova de verdade.
     Registra o sw v9, procura atualizacao ao abrir/voltar/online,
     recarrega UMA vez (guarda de 15s, sem loop) e nunca no meio
     de uma digitacao. Conta e cidade nao sao tocadas. Seguidores
     nao zeram: guardado aparece de cara, sem guardado fica "..."
     ate o servidor confirmar o numero real. */
  (function () {
    if (window.__portalAtualizaCerto) return;
    window.__portalAtualizaCerto = true;
    try { document.documentElement.setAttribute("data-portal-versao", "10"); } catch (e) {}

    /* seguidores sem zerar */
    var confirmado = false;
    function cacheSeguidores() {
      try {
        var c = JSON.parse(localStorage.getItem(
          "PORTAL_BR367_FOLLOWERS_CACHE_V1") || "null");
        if (c && typeof c.total === "number") return c;
      } catch (e) {}
      return null;
    }
    function mostrarGuardado() {
      var c = cacheSeguidores();
      var t = document.getElementById("portal-followers-total");
      var n = document.getElementById("city-followers-count");
      var l = document.getElementById("portal-followers-label");
      if (c && c.total > 0) {
        window.portalFollowersTotal = c.total;
        window.portalFollowersByCity = c.byCity || {};
        if (t) t.textContent = c.total.toLocaleString("pt-BR");
        if (l) l.textContent = c.total === 1 ? "seguidor" : "seguidores";
        var cidade = (window.state && window.state.selectedCity) ||
          localStorage.getItem("PORTAL_BR367_SELECTED_CITY") || "";
        var daCidade = c.byCity && c.byCity[cidade];
        if (n) n.textContent = typeof daCidade === "number" ?
          daCidade.toLocaleString("pt-BR") : "\u2026";
      } else if (!confirmado) {
        if (t && t.textContent === "0") t.textContent = "\u2026";
        if (n && n.textContent === "0") n.textContent = "\u2026";
      }
    }
    try {
      if (typeof window.applyPortalFollowers === "function" &&
          !window.__portalSeguidoresV9) {
        window.__portalSeguidoresV9 = true;
        var aplicarAntes = window.applyPortalFollowers;
        window.applyPortalFollowers = function (rows) {
          var tem = Array.isArray(rows) && rows.some(function (d) {
            return d && d._type === "portal_follow";
          });
          if (tem) confirmado = true;
          var r = aplicarAntes(rows);
          if (!tem) mostrarGuardado();
          return r;
        };
      }
      if (typeof window.updatePortalTopFollowers === "function" &&
          !window.__portalSeguidoresV9b) {
        window.__portalSeguidoresV9b = true;
        var atualizarAntes = window.updatePortalTopFollowers;
        window.updatePortalTopFollowers = function () {
          var r = atualizarAntes();
          if (!confirmado && !(window.portalFollowersTotal > 0)) {
            mostrarGuardado();
          }
          return r;
        };
      }
      mostrarGuardado();
    } catch (e) {}

    /* recarregar sem atropelar digitacao (login/formulario) */
    try {
      var recarregarAntes = window.portalRecarregarNovaVersao;
      if (typeof recarregarAntes === "function") {
        var tentativas = 0;
        window.portalRecarregarNovaVersao = function () {
          var el = document.activeElement;
          var digitando = el && (el.tagName === "INPUT" ||
            el.tagName === "TEXTAREA" || el.tagName === "SELECT" ||
            el.isContentEditable);
          if (digitando && tentativas < 30) {
            tentativas++;
            setTimeout(function () {
              window.portalRecarregarNovaVersao();
            }, 4000);
            return false;
          }
          return recarregarAntes();
        };
      }
    } catch (e) {}

    /* procura a versao nova ao abrir, voltar pra aba e online */
    try {
      if ("serviceWorker" in navigator) {
        var procurar = function () {
          navigator.serviceWorker.getRegistration()
            .then(function (reg) {
              if (!reg) return;
              if (reg.waiting && navigator.serviceWorker.controller) {
                reg.waiting.postMessage({ type: "PORTAL_SKIP_WAITING" });
              }
              return reg.update();
            }).catch(function () {});
        };
        if (document.readyState === "complete") procurar();
        else window.addEventListener("load", procurar);
        document.addEventListener("visibilitychange", function () {
          if (!document.hidden) procurar();
        });
        window.addEventListener("online", procurar);
      }
    } catch (e) {}
  })();
  
;

/* EXPLICA-TUDO-19-12: cada secao/categoria com uma linha simples
   do que e e pra que serve (pedido da Adellia: "especifica tudo,
   porque tem gente que nao sabe essas coisas"). Nao duplica onde
   ja tem descricao, nao repete o titulo. */
(function () {
  var EXPLICA = {
    "versiculo do dia": "Uma palavra da Bíblia pra começar o dia bem.",
    "stories ao vivo": "Foto e aviso rápido de quem você segue. Some em 24 horas.",
    "stories": "Foto e aviso rápido de quem você segue. Some em 24 horas.",
    "quadro de avisos": "Aviso útil da cidade com origem certa. Só a Administradora publica direto; morador envia e a Administradora aprova.",
    "receita do dia": "Uma receita pra fazer hoje, com ingredientes e modo de fazer.",
    "receitas da comunidade": "Receita mandada por morador da cidade, com o nome de quem mandou.",
    "conheca": "Lugar, igreja e história da cidade pra você conhecer e visitar.",
    "artesanato de barro": "Peça feita à mão por artesão do Vale. Toque pra ver e comprar de quem faz.",
    "me indique uma serie": "Morador indica filme e série boa pra assistir. Só indicação, sem vídeo pirata.",
    "categorias": "Toque numa categoria pra ver só aquilo: venda, serviço, emprego e mais.",
    "classificados": "Coisa nova e usada pra comprar e vender na cidade.",
    "ofertas achei perdi e carona": "Oferta de hoje, coisa achada ou perdida e carona pra outra cidade.",
    "ofertas do dia": "Promoção da loja que vale 24 horas ou até acabar o estoque.",
    "oferta relampago": "Promoção rápida da loja, por poucos dias.",
    "achei ou perdi": "Achou ou perdeu alguma coisa? Avise aqui pra o dono aparecer.",
    "carona entre cidades": "Quem vai pra outra cidade oferece lugar, ou quem precisa pede carona.",
    "farmacia de plantao": "Farmácia aberta de noite e no fim de semana, quando as outras fecham.",
    "onibus entre cidades": "Horário de ônibus pra ir de uma cidade pra outra.",
    "doacao": "Coisa de graça pra quem precisa. Sem vender e sem pedir dinheiro.",
    "bichos": "Bicho perdido, achado ou pra adoção. Aqui não vende animal.",
    "cursos e aulas gratis": "Aula de graça pra aprender. Se for pago, não entra aqui.",
    "escola do vale": "Aula de graça pra aprender. Quem sabe e quer ensinar cadastra o curso.",
    "igreja e culto": "Horário de missa e culto de quem cadastrou.",
    "esporte": "Jogo, quadra e campeonato da cidade.",
    "tempo e estrada": "Como tá o tempo e a estrada: chuva, buraco e trecho fechado.",
    "aniversariantes do dia": "Quem faz aniversário hoje e escolheu aparecer aqui.",
    "alugar imovel": "Casa, apartamento e kitnet pra alugar, sem mostrar endereço completo.",
    "agenda de eventos": "Festa e evento da cidade, com dia, hora e lugar.",
    "eventos tradicionais": "Festa que acontece todo ano na cidade.",
    "onde comer": "Lugar pra comer e sair na cidade, com WhatsApp pra pedir.",
    "chamar uber": "Motorista que leva você pra onde precisa, combinando no WhatsApp.",
    "mecanicos borracharias": "Socorro pra veículo quebrado: guincho, mecânico, borracheiro e chaveiro.",
    "servicos e empresas": "Loja e profissional da cidade pra você achar e chamar no WhatsApp.",
    "guia da cidade": "Loja e serviço da cidade pra você achar fácil.",
    "guia de empresas": "Loja e serviço da cidade pra você achar fácil.",
    "rankings oficiais": "Quem mais participou no Portal no mês. A equipe do Portal fica fora.",
    "vencedores": "Quem ganhou na edição atual.",
    "premio portal br 367": "Prêmio pra quem mais ajuda a cidade pelo Portal.",
    "gratis pra anunciar": "O que é de graça e o que paga, com valor certo, sem surpresa.",
    "central de ajuda": "Problema ou dúvida? Fale com a administração por aqui.",
    "abrir chamado": "Conte seu problema pra administração resolver.",
    "acompanhamento": "Veja a resposta dos chamados que você abriu.",
    "institucional": "Regras do Portal, privacidade e perguntas frequentes, em palavra simples.",
    "o que voce achou do portal": "Conte se gostou do Portal. Sua opinião ajuda a melhorar.",
    "destaque do momento": "Evento ou aviso importante aparecendo na entrada do Portal.",
    "a cidade inteira num lugar so": "Tudo da cidade num lugar só: aviso, ajuda, roça, loja e cultura.",
    "pra cidade funcionar": "Aviso de água, luz, lixo, rua e documento da cidade.",
    "roca e loja": "Colheita da roça e novidade que chegou na loja.",
    "pra cuidar da familia": "Ajuda com remédio, doações de itens de criança e ida pra consulta.",
    "cultura da cidade": "Foto, receita e história contada por morador.",
    "pra empresa crescer": "Empresa do mês, cupom de desconto e aniversário da loja.",
    "mapa do vale": "Veja as 55 cidades do Vale e como chegar em cada lugar.",
    "a cidade acorda": "Resumo do dia: tempo, oferta, vaga, festa e aviso.",
    "foto do dia": "Foto bonita da cidade escolhida pra hoje.",
    "mora longe": "Quem mora fora segue a cidade e recebe aviso no sininho.",
    "festa chegando": "Festa que tá perto, com a contagem dos dias.",
    "minhas listas": "Suas listas guardadas: compra, casa nova, festa e bebê. Só você vê.",
    "meu dia": "Suas coisas do dia a dia guardadas num lugar só. Só você vê.",
    "lista de compra": "Anote o que falta em casa e marque quando comprar.",
    "conta vencendo": "Lembrete privado das suas contas pra não atrasar.",
    "favoritos guardados": "Loja, oferta e vaga que você guardou pra ver depois.",
    "onibus e carona salvos": "Horário de ônibus e carona que você usa sempre.",
    "calculadora de troco": "Conta o troco e o desconto rapidinho, sem errar.",
    "consulta e compromisso": "Anote dia e hora pra não esquecer. Só você vê.",
    "receitas guardadas": "Receita que você gostou, guardada pra fazer depois.",
    "o que comprei pelo portal": "Histórico do que você comprou pelo Portal.",
    "encomendas da loja": "Anote encomenda da loja e avise quando ficar pronta.",
    "pausa para o cafe": "Todo dia às 15h: curiosidade, receita, pergunta e surpresa do Vale.",
    "programacao do dia": "O que tem no Portal em cada hora do dia.",
    "vitrine do vale": "Tudo que tá no ar agora, do mais novo pro mais antigo.",
    "quanto tempo cada coisa fica": "Quanto tempo cada publicação fica no ar antes de sair.",
    "vagas de emprego": "Trabalho oferecido na cidade. Currículo só no WhatsApp da empresa.",
    "emprego": "Vaga de trabalho grátis na cidade.",
    "fim de semana em casa": "Ideia pra curtir em casa sem gastar muito.",
    "quiz do vale": "Pergunta pra testar o que você sabe do Vale e ganhar XP.",
    "batalha das cidades": "Cidade que mais participa ganha. É brincadeira, sem prêmio inventado.",
    "alerta de oportunidades": "Aviso no celular quando sai oferta, vaga ou festa. Só pra quem marcou o sininho.",
    "quem faz por voce": "Somos o time responsável por cuidar de tudo, com agilidade e atenção do início ao fim. Você pede uma tarefa — buscar remédio, ficar na fila, entregar encomenda — e uma pessoa perto aceita.",
    "ajuda com comercio": "Loja pede ajuda com arte, foto e divulgação pra vender mais.",
    "arte pra loja": "Pessoa faz banner, cardápio e arte pra rede social da loja.",
    "sino da cidade": "Aviso importante no celular: falta de água e luz, estrada e festa. Só recebe quem marcou o sininho.",
    "banco de horas": "Troca de ajuda entre vizinhos: cada hora ajudada vale 1 hora de crédito para pedir outra ajuda depois. Sem dinheiro; a outra pessoa confirma quando a ajuda acontecer.",
    "achados da feira": "Sobrou da feira e vai vender barato no fim do dia.",
    "caravana do vale": "Ônibus pra festa em outra cidade, com lista de quem vai.",
    "aniversario da cidade": "Dia do aniversário da cidade, com contagem pra festa.",
    "foto antiga e foto de hoje": "Foto antiga do lugar do lado da foto de hoje, pra ver como mudou.",
    "antes e hoje": "Foto antiga do lugar do lado da foto de hoje, pra ver como mudou.",
    "jogo da cidade": "Jogo da cidade com placar atualizado por quem cadastrou.",
    "receita com voz": "Receita contada pela voz de quem faz, com o nome de quem mandou.",
    "mural da saudade": "Recado de quem mora longe pra cidade onde nasceu ou morou.",
    "memoria da cidade": "Foto antiga e história da cidade guardadas pra não se perder.",
    "atendimento da cidade": "Lista de interesse de atendimento. Não é senha oficial de posto nem banco.",
    "falta de agua e luz": "Morador avisa que faltou água ou luz no bairro dele.",
    "coleta de lixo": "Dia e bairro da coleta de lixo, cadastrado por quem faz a coleta.",
    "mutirao": "Pessoal se junta pra limpar, plantar e cuidar da cidade.",
    "aviso de rua": "Buraco, lâmpada queimada ou entulho na rua, avisado por morador.",
    "documento": "Documento achado ou perdido, sem mostrar número nenhum.",
    "colheita de hoje": "Produto da roça colhido hoje, com preço de hoje.",
    "feira online da roca": "Produto da roça vendido direto por quem plantou.",
    "cesta da roca": "Cesta semanal de produtos da roça. Quem oferece informa os itens, o preço e os dias de entrega.",
    "chegou hoje": "Novidade que chegou na loja hoje. Vale só hoje.",
    "brecho": "Roupa usada barata, com foto só da peça.",
    "veiculo": "Moto, carro e bicicleta à venda, com a placa escondida.",
    "ajuda com remedio": "Pessoa busca o remédio e entrega pra quem não pode sair.",
    "doacao de bebe": "Fralda, leite e roupa de criança pra doar, sem troca e sem dinheiro.",
    "ida pra consulta": "Carona solidária grátis pra ir à consulta, combinando antes.",
    "concurso de foto": "Foto bonita da cidade mandada por morador.",
    "receita da vovo": "Receita antiga da cidade, com o nome de quem mandou.",
    "empresa do mes": "Loja escolhida pela administração como destaque do mês.",
    "cupom": "Desconto pra quem viu no Portal: fala a palavra do cupom na loja.",
    "aniversario da loja": "Promoção de aniversário da loja, com data pra acabar.",
    "comprar e vender": "Anúncio, oferta, aluguel, brechó e doação.",
    "comer e sair": "Onde comer e receita do dia.",
    "servicos e empresas grupo": "Empresa, prestador, táxi, socorro e quem faz por você.",
    "cidade e avisos": "Aviso da cidade, ônibus, tempo e ajuda entre vizinhos.",
    "festas e esporte": "Agenda de festa, jogo da cidade e caravana.",
    "conheca sua cidade": "Lugar, foto antiga, memória e mapa do Vale.",
    "minha conta": "Seus dados, suas publicações e suas escolhas de aviso."
  };
  function normalizar(t) {
    return String(t || "").toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }
  var CHAVES = Object.keys(EXPLICA).sort(function (a, b) { return b.length - a.length; });
  function explicacaoDe(titulo) {
    var t = normalizar(titulo);
    for (var i = 0; i < CHAVES.length; i++) {
      if (t === CHAVES[i] || t.indexOf(CHAVES[i] + " ") === 0) return EXPLICA[CHAVES[i]];
    }
    return "";
  }
  function jaExplicado(h) {
    var irmao = h.nextElementSibling;
    if (irmao && irmao.classList && irmao.classList.contains("portal-explica")) return true;
    if (irmao && irmao.tagName === "P" && /\/7[05]|\/80/.test(irmao.className || "")) return true;
    var pai = h.parentElement;
    if (pai) {
      var depois = pai.nextElementSibling;
      if (depois && depois.classList && depois.classList.contains("portal-explica")) return true;
      if (depois && depois.tagName === "P" && /\/7[05]|\/80/.test(depois.className || "")) return true;
    }
    return false;
  }
  var aplicando = false;
  function explicar() {
    if (aplicando) return;
    aplicando = true;
    try {
      var titulos = document.querySelectorAll("main h2, main h3");
      titulos.forEach(function (h) {
        if (h.closest("[id*='modal'], [id*='admin'], dialog")) return;
        var texto = explicacaoDe(h.textContent);
        if (!texto || jaExplicado(h)) return;
        var p = document.createElement("p");
        p.className = "portal-explica text-xs sm:text-sm text-charcoal-800/80 mt-1";
        p.textContent = texto;
        /* titulo dentro de faixa flex: explicacao entra depois da faixa */
        var pai = h.parentElement;
        if (pai && /flex/.test(pai.className || "") && pai.parentElement) {
          pai.parentElement.insertBefore(p, pai.nextSibling);
        } else {
          h.parentElement.insertBefore(p, h.nextSibling);
        }
      });
    } catch (e) {}
    aplicando = false;
  }
  window.portalExplicarTudo = explicar;
  explicar();
  setTimeout(explicar, 900);
  setTimeout(explicar, 2600);
  try {
    var alvo = document.querySelector("main");
    if (alvo && window.MutationObserver) {
      var espera = null;
      new MutationObserver(function () {
        if (aplicando) return;
        clearTimeout(espera);
        espera = setTimeout(explicar, 350);
      }).observe(alvo, { childList: true, subtree: true });
    }
  } catch (e) {}
})();

;

/* FOTO-DESLIZA-19-12: anuncio, story e galeria passam pro lado
   com o dedo (pedido da Adellia). */
(function () {
  function fotosDoAnuncio(id) {
    try {
      var ad = ((typeof state !== "undefined" && state.ads) || []).find(function (a) { return String(a.id) === String(id); });
      return ad && Array.isArray(ad.photos) ? ad.photos.filter(Boolean) : [];
    } catch (e) { return []; }
  }
  function faixa(imgs, alt, classeImg) {
    var faixaEl = document.createElement("div");
    faixaEl.className = "portal-foto-desliza w-full h-full";
    imgs.forEach(function (src) {
      var im = document.createElement("img");
      im.loading = "lazy"; im.decoding = "async"; im.src = src;
      im.alt = alt || "Foto"; im.className = classeImg || "w-full h-full object-cover";
      faixaEl.appendChild(im);
    });
    return faixaEl;
  }
  function contador(pai, faixaEl, total) {
    if (total < 2 || pai.querySelector(".portal-foto-conta")) return;
    var c = document.createElement("span");
    c.className = "portal-foto-conta";
    c.textContent = "1/" + total + " · deslize →";
    pai.appendChild(c);
    faixaEl.addEventListener("scroll", function () {
      var i = Math.round(faixaEl.scrollLeft / Math.max(1, faixaEl.clientWidth)) + 1;
      c.textContent = Math.min(total, Math.max(1, i)) + "/" + total + " · deslize →";
    }, { passive: true });
  }
  var aplicando = false;
  function melhorar() {
    if (aplicando) return;
    aplicando = true;
    try {
      /* anuncio: todas as fotos do cartao passam pro lado */
      document.querySelectorAll("article[id^='ad-card-']").forEach(function (cartao) {
        if (cartao.dataset.fotoDesliza) return;
        var fotos = fotosDoAnuncio(cartao.id.replace("ad-card-", ""));
        var img = cartao.querySelector("img");
        if (!img || fotos.length < 2) { cartao.dataset.fotoDesliza = "1"; return; }
        var pai = img.parentElement;
        var faixaEl = faixa(fotos, img.alt, img.className);
        pai.replaceChild(faixaEl, img);
        contador(pai, faixaEl, fotos.length);
        cartao.dataset.fotoDesliza = "1";
      });
      /* galerias em grade (empresa, cafezinho): viram faixa lateral */
      document.querySelectorAll("main .grid, [id*='modal'] .grid").forEach(function (grade) {
        if (grade.dataset.fotoDesliza) return;
        var imgs = Array.prototype.filter.call(grade.children, function (el) { return el.tagName === "IMG"; });
        if (imgs.length < 2 || imgs.length !== grade.children.length) return;
        grade.dataset.fotoDesliza = "1";
        grade.classList.add("portal-foto-desliza");
        grade.classList.remove("grid", "grid-cols-3", "grid-cols-2");
        imgs.forEach(function (im) { im.style.flex = "0 0 82%"; im.style.scrollSnapAlign = "start"; });
      });
    } catch (e) {}
    aplicando = false;
  }
  window.portalFotoDesliza = melhorar;

  /* foto grande: deslizar pro lado troca de foto, com setas */
  var caixa = document.getElementById("portal-foto-grande");
  if (caixa) {
    var imgGrande = caixa.querySelector("img");
    var lista = [], atual = 0;
    var conta = document.createElement("span");
    conta.className = "portal-foto-conta"; conta.style.display = "none";
    caixa.appendChild(conta);
    function mostrar(i) {
      if (!lista.length) return;
      atual = (i + lista.length) % lista.length;
      imgGrande.src = lista[atual];
      conta.textContent = (atual + 1) + "/" + lista.length;
      conta.style.display = lista.length > 1 ? "" : "none";
    }
    ["anterior", "proxima"].forEach(function (lado) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "portal-foto-seta portal-foto-" + lado;
      b.setAttribute("aria-label", lado === "anterior" ? "Foto anterior" : "Próxima foto");
      b.textContent = lado === "anterior" ? "‹" : "›";
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        mostrar(atual + (lado === "anterior" ? -1 : 1));
      });
      caixa.appendChild(b);
    });
    document.addEventListener("click", function (e) {
      var alvo = e.target;
      if (!alvo || alvo.tagName !== "IMG") return;
      var faixaEl = alvo.closest ? alvo.closest(".portal-foto-desliza") : null;
      var cartao = alvo.closest ? alvo.closest("article[id^='ad-card-']") : null;
      if (faixaEl) {
        lista = Array.prototype.map.call(faixaEl.querySelectorAll("img"), function (im) { return im.currentSrc || im.src; });
        atual = Array.prototype.indexOf.call(faixaEl.querySelectorAll("img"), alvo);
      } else if (cartao) {
        lista = fotosDoAnuncio(cartao.id.replace("ad-card-", ""));
        atual = 0;
      } else { lista = [alvo.currentSrc || alvo.src]; atual = 0; }
      if (lista.length > 1 && caixa.classList.contains("aberta")) mostrar(atual);
    }, true);
    var toqueX = null;
    caixa.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
    caixa.addEventListener("touchend", function (e) {
      if (toqueX == null) return;
      var dx = e.changedTouches[0].clientX - toqueX;
      toqueX = null;
      if (Math.abs(dx) > 40) mostrar(atual + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* story: deslizar pro lado avanca ou volta */
  var storyModal = document.getElementById("story-viewer-modal");
  if (storyModal) {
    var sx = null;
    storyModal.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    storyModal.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx;
      sx = null;
      if (Math.abs(dx) <= 45) return;
      if (dx < 0 && window.nextStory) nextStory();
      else if (dx > 0 && window.prevStory) prevStory();
    }, { passive: true });
  }

  melhorar();
  setTimeout(melhorar, 900);
  setTimeout(melhorar, 2600);
  try {
    var alvo = document.querySelector("main");
    if (alvo && window.MutationObserver) {
      var espera = null;
      new MutationObserver(function () {
        if (aplicando) return;
        clearTimeout(espera);
        espera = setTimeout(melhorar, 350);
      }).observe(alvo, { childList: true, subtree: true });
    }
  } catch (e) {}
})();

;

  /* ATUALIZA-NOVO-19-12: atualizar sempre traz a versao nova,
     sem trem antigo. Nao mexe no ceu/tempo. Confere no servidor
     (sem cache) ao abrir, voltar pra aba, voltar a internet,
     voltar do historico e a cada 5 min; se la tiver build/etag
     diferente do que esta aberto, recarrega UMA vez com
     fura-cache, sem atropelar digitacao e sem apagar conta
     nem cidade salvas no aparelho. */
  (function () {
    if (window.__portalAtualizaNovo) return;
    window.__portalAtualizaNovo = true;
    var BUILD = "10";
    var CACHE_ATUAL = "portal-br367-v10";
    try { document.documentElement.setAttribute("data-portal-versao", BUILD); } catch (e) {}

    /* apaga cache de versao velha que tenha ficado no aparelho */
    try {
      if (window.caches && caches.keys) {
        caches.keys().then(function (keys) {
          keys.forEach(function (k) {
            if (k !== CACHE_ATUAL) caches.delete(k).catch(function () {});
          });
        }).catch(function () {});
      }
    } catch (e) {}

    /* garante o sw v10 registrado e procurando atualizacao */
    try {
      if ("serviceWorker" in navigator) {
        var registrar = function () {
          navigator.serviceWorker.register("/sw.js?v=13", { updateViaCache: "none" })
            .then(function (reg) {
              if (reg.waiting && navigator.serviceWorker.controller)
                reg.waiting.postMessage({ type: "PORTAL_SKIP_WAITING" });
              return reg.update();
            }).catch(function () {});
        };
        if (document.readyState === "complete") registrar();
        else window.addEventListener("load", registrar);
      }
    } catch (e) {}

    function digitando() {
      var el = document.activeElement;
      return !!(el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" ||
        el.tagName === "SELECT" || el.isContentEditable));
    }

    function recarregarNovo() {
      if (digitando()) {
        setTimeout(recarregarNovo, 4000);
        return false;
      }
      try {
        var ultimo = Number(sessionStorage.getItem("PORTAL_BR367_AUTO_RELOAD_AT") || 0);
        if (ultimo && Date.now() - ultimo < 15000) {
          setTimeout(recarregarNovo, 16000);
          return false;
        }
        sessionStorage.setItem("PORTAL_BR367_AUTO_RELOAD_AT", String(Date.now()));
      } catch (e) {}
      try {
        var u = new URL(window.location.href);
        u.searchParams.set("portal-novo", String(Date.now()));
        window.location.replace(u.toString());
      } catch (e) {
        try { window.location.reload(); } catch (e2) {}
      }
      return true;
    }
    window.portalRecarregarVersaoNova = recarregarNovo;

    var conferindo = false;
    var primeiraConferencia = true;
    function conferirNova() {
      if (conferindo || !navigator.onLine || !window.fetch) return;
      conferindo = true;
      /* CORRECAO-CARREGAMENTO-25-12: so o cabecalho (HEAD),
         nunca baixar a pagina inteira pra conferir versao. */
      fetch("/?portal-check=" + Date.now(), { method: "HEAD", cache: "no-store", credentials: "same-origin" })
        .then(function (res) {
          if (!res || !res.ok) return null;
          var etag = "";
          try { etag = res.headers.get("etag") || ""; } catch (e) {}
          return { etag: etag, texto: "" };
        })
        .then(function (r) {
          conferindo = false;
          if (!r) return;
          var m = r.texto.match(/name="portal-build" content="([^"]+)"/);
          if (m && m[1] !== BUILD) { recarregarNovo(); return; }
          if (r.etag) {
            var guardado = "";
            try { guardado = localStorage.getItem("PORTAL_BR367_ETAG") || ""; } catch (e) {}
            /* primeira conferencia desta abertura so guarda o etag:
               a pagina acabou de vir da rede pelo sw v10, nao
               recarrega a toa. Nas proximas, etag diferente =
               publicaram versao nova com a pagina aberta. */
            if (!primeiraConferencia && guardado && guardado !== r.etag &&
                m && m[1] === BUILD) {
              /* mesmo build, arquivo novo no servidor: guarda e
                 recarrega uma vez pra pegar o novo */
              try { localStorage.setItem("PORTAL_BR367_ETAG", r.etag); } catch (e) {}
              return; /* nova versao na proxima abertura */
            }
            try { localStorage.setItem("PORTAL_BR367_ETAG", r.etag); } catch (e) {}
          }
          primeiraConferencia = false;
        })
        .catch(function () { conferindo = false; });
    }
    window.portalConferirVersaoNova = conferirNova;

    setTimeout(conferirNova, 2500);
    setInterval(function () { if (!document.hidden) conferirNova(); }, 300000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) conferirNova();
    });
    window.addEventListener("online", conferirNova);
    window.addEventListener("pageshow", function (ev) {
      if (ev && ev.persisted) conferirNova();
    });
  })();
  
;

  /* SININHO-MSG-19-12
     Sininho do topo so liga/desliga o aviso na tela, com
     mensagem simples: "Aviso na tela ligado." / "Aviso na
     tela desligado." Nao abre caixa de WhatsApp nem fala de
     WhatsApp desligado. Seguir fica; so o sininho marca ou
     desmarca, e a escolha continua guardada na conta
     (portalSininhoGuardar). Visitante cadastra primeiro. */
  (function () {
    if (window.__portalSininhoMsg) return;
    window.__portalSininhoMsg = true;

    function pessoa() {
      return (typeof state !== "undefined")
        ? state.currentParticipant : null;
    }
    function norm(s) {
      return String(s || "").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }
    function algumSino(p) {
      return !!(p && Array.isArray(p.notificationFollows)
        && p.notificationFollows.some(function (f) {
          return f && f.bell === true;
        }));
    }
    function copiaAtiva(p) {
      try {
        var c = JSON.parse(localStorage.getItem(
          "PORTAL_BR367_SININHO_" + p.id) || "null");
        return !!(c && c.accountId === p.id && c.ativo);
      } catch (e) { return false; }
    }
    function ativo(p) {
      if (!p) return false;
      return algumSino(p) || copiaAtiva(p)
        || (localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1"
          && localStorage.getItem(
            "PORTAL_BR367_WHATSAPP_ALERT_ACCOUNT") === p.id);
    }
    function desenhar() {
      var btn = document.getElementById("whatsapp-alert-btn");
      if (!btn) return;
      var ligado = ativo(pessoa());
      btn.textContent = "🔔"; /* TOPO-PRINT-20-12 */
      btn.classList.toggle("is-active", ligado);
      btn.setAttribute("aria-pressed", ligado ? "true" : "false");
      btn.setAttribute("aria-label", ligado
        ? "Aviso na tela ligado. Toque para desligar"
        : "Ligar aviso na tela");
      btn.title = ligado
        ? "Aviso na tela ligado — toque para desligar"
        : "Ligar aviso na tela";
    }
    function guardar(p, ligado) {
      try {
        localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT",
          ligado ? "1" : "0");
        localStorage.setItem(
          "PORTAL_BR367_WHATSAPP_ALERT_ACCOUNT", p.id);
      } catch (e) {}
      if (typeof saveState === "function") saveState();
      if (window.portalSininhoGuardar) {
        try { portalSininhoGuardar(); } catch (e) {}
      }
      if (window.portalRenderEscolhaNotificacao) {
        try { portalRenderEscolhaNotificacao(); } catch (e) {}
      }
      desenhar();
    }

    window.renderWhatsAppAlertButton = desenhar;
    window.toggleWhatsAppAlert = function () {
      var p = pessoa();
      if (!p) {
        if (window.portalRequireAccount)
          portalRequireAccount("ligar o aviso na tela");
        return;
      }
      p.notificationFollows = Array.isArray(p.notificationFollows)
        ? p.notificationFollows : [];
      if (ativo(p)) {
        /* Desliga o aviso; o seguir fica. */
        p.notificationFollows.forEach(function (f) {
          if (f) f.bell = false;
        });
        p.whatsappOptIn = false;
        guardar(p, false);
        showToast("Aviso na tela desligado.");
        return;
      }
      /* Liga o aviso da cidade escolhida, sem pedir numero. */
      var cidade = (typeof state !== "undefined"
        && state.selectedCity) || p.city || "";
      if (cidade) {
        var existe = null;
        p.notificationFollows.forEach(function (f) {
          if (f && f.kind === "cidade"
              && norm(f.id) === norm(cidade)) existe = f;
        });
        if (existe) existe.bell = true;
        else p.notificationFollows.push({
          kind: "cidade", id: cidade, name: cidade,
          bell: true, since: Date.now()
        });
        try {
          localStorage.setItem("PORTAL_BR367_FOLLOWING", "1");
        } catch (e) {}
        if (window.renderFollowPortalButton) {
          try { renderFollowPortalButton(); } catch (e) {}
        }
      }
      guardar(p, true);
      /* Permissao do aparelho, sem mensagem extra: negar nao
         desfaz o sininho, o aviso dentro do Portal vale. */
      try {
        if ("Notification" in window
            && Notification.permission === "default") {
          var pedido = Notification.requestPermission();
          if (pedido && pedido.catch) pedido.catch(function () {});
        }
      } catch (e) {}
      showToast("Aviso na tela ligado.");
    };

    desenhar();
    /* Login pode restaurar depois: redesenha nos primeiros
       segundos, sem mensagem nenhuma. */
    var vezes = 0;
    var relogio = setInterval(function () {
      desenhar();
      if (++vezes >= 20) clearInterval(relogio);
    }, 1000);
  })();
  
;

(function () {
  if (window.__admProfissional) return;
  window.__admProfissional = true;

  var AREAS = [
    ["painel", "Painel inicial", "fa-gauge-high"],
    ["usuarios", "Usuários", "fa-users"],
    ["publicacoes", "Publicações", "fa-bullhorn"],
    ["financeiro", "Financeiro", "fa-sack-dollar"],
    ["creditos", "Créditos e planos", "fa-coins"],
    ["cidades", "Cidades e categorias", "fa-city"],
    ["eventos", "Eventos", "fa-calendar-days"],
    ["stories_quadro", "Stories e quadro de avisos", "fa-clapperboard"],
    ["denuncias", "Denúncias e atendimento", "fa-headset"],
    ["relatorios_pro", "Relatórios", "fa-chart-pie"],
    ["seguranca", "Segurança", "fa-shield-halved"],
    ["configuracoes", "Configurações gerais", "fa-sliders"]
  ];
  /* area nova -> modulos antigos que continuam funcionando dentro dela */
  var LEGADO = {
    painel: ["relatorios"],
    usuarios: ["usuarios"],
    publicacoes: ["anuncios"],
    financeiro: ["pagamentos", "carteira_recarga"],
    creditos: [],
    cidades: ["cidades"],
    eventos: [],
    stories_quadro: ["stories"],
    denuncias: ["moderacao", "chamados", "feedback"],
    relatorios_pro: [],
    seguranca: [],
    configuracoes: ["configuracoes", "planos", "institucional_legal", "xp_rankings", "premio"]
  };
  var LEGADO_PARA_AREA = {
    relatorios: "painel", usuarios: "usuarios", cidades: "cidades",
    moderacao: "denuncias", anuncios: "publicacoes", stories: "stories_quadro",
    planos: "configuracoes", pagamentos: "financeiro",
    carteira_recarga: "financeiro", xp_rankings: "configuracoes",
    premio: "configuracoes", chamados: "denuncias", feedback: "denuncias",
    institucional_legal: "configuracoes", configuracoes: "configuracoes"
  };

  function esc(v) {
    return typeof escapeHTML === "function"
      ? escapeHTML(String(v == null ? "" : v))
      : String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
  }
  function lista(k) { return Array.isArray(state[k]) ? state[k] : []; }
  function dinheiro(v) {
    return "R$ " + Number(v || 0).toFixed(2).replace(".", ",");
  }
  function quando(t) {
    var n = Number(t || 0);
    return n ? new Date(n).toLocaleString("pt-BR") : "sem data";
  }
  function ehEmpresa(p) {
    return !!(p && (p.companyProfile || p.commercialName ||
      /empresa|loja|comercio|comércio/i.test(String(p.role || "") + " " + String(p.accountType || ""))));
  }
  function vencido(a) {
    if (typeof isAdExpired === "function") { try { return isAdExpired(a); } catch (e) {} }
    var fim = Number(a && (a.expiresAt || a.validUntil) || 0);
    return !!(fim && fim < Date.now());
  }
  function publicacoes() {
    return lista("ads").concat(lista("events"), lista("stories"),
      lista("foodPlaces"), lista("mobilityDrivers"), lista("emergencyProviders"));
  }
  function pagamentosConfirmados() {
    return lista("payments").filter(function (p) { return p.status === "confirmado"; });
  }
  function somaPagamentos(desde) {
    return pagamentosConfirmados()
      .filter(function (p) { return Number(p.confirmedAt || p.createdAt || 0) >= desde; })
      .reduce(function (s, p) { return s + Number(p.amount || 0); }, 0);
  }
  function card(rotulo, valor, classe) {
    return '<div class="admpro-card ' + (classe || "") + '"><span>' + esc(rotulo) +
      "</span><b>" + esc(valor) + "</b></div>";
  }
  function titulo(n, nome, sub) {
    return '<h3 class="admpro-titulo">' + esc(nome) + '</h3>' +
      '<p class="admpro-sub">' + esc(sub) + "</p>";
  }
  function registrar(acao, detalhe) {
    if (typeof logAdminAction === "function") logAdminAction(acao, detalhe);
  }

  /* ---------- paineis proprios de cada area (numeros reais) ---------- */
  function painelInicial() {
    var agora = new Date();
    var dia = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()).getTime();
    var mes = new Date(agora.getFullYear(), agora.getMonth(), 1).getTime();
    var ano = new Date(agora.getFullYear(), 0, 1).getTime();
    var pubs = publicacoes();
    var ativas = pubs.filter(function (a) {
      return a.status === "aprovado" && !a.concludedStatus && !a.paused && !vencido(a);
    }).length;
    var aguardando = pubs.filter(function (a) { return a.status === "pendente"; }).length;
    var vencidas = pubs.filter(function (a) { return vencido(a); }).length;
    var recebidos = pagamentosConfirmados();
    var pendentes = lista("payments").filter(function (p) { return p.status === "pendente"; });
    var concedidos = lista("creditLedger")
      .filter(function (e) { return Number(e.amount) > 0; })
      .reduce(function (s, e) { return s + Number(e.amount); }, 0);
    return titulo(1, "Painel inicial",
        "Resumo de verdade, dos registros do Portal. Sem número inventado.") +
      '<div class="admpro-cards">' +
      card("Usuários cadastrados", lista("participants").filter(function (p) { return !p.isCEO; }).length) +
      card("Empresas cadastradas", lista("participants").filter(ehEmpresa).length, "verde") +
      card("Publicações ativas", ativas, "verde") +
      card("Aguardando aprovação", aguardando, "terra") +
      card("Publicações vencidas", vencidas, "terra") +
      card("Pagamentos recebidos", recebidos.length + " • " + dinheiro(somaPagamentos(0)), "verde") +
      card("Pagamentos pendentes", pendentes.length, "terra") +
      card("Créditos (pausado)", concedidos + " concedidos") +
      card("Faturamento do dia", dinheiro(somaPagamentos(dia)), "verde") +
      card("Faturamento do mês", dinheiro(somaPagamentos(mes)), "verde") +
      card("Faturamento do ano", dinheiro(somaPagamentos(ano)), "verde") +
      card("Denúncias esperando", lista("reports").filter(function (r) { return r.status === "pendente"; }).length, "terra") +
      "</div>" +
      '<p class="admpro-aviso" style="margin-top:12px">Crédito está pausado por decisão sua: não vende pacote. ' +
      "Evento R$ 89,90, táxi R$ 59,90/mês, socorro R$ 45,90/mês. Anúncio, vaga e story grátis.</p>";
  }

  function painelFinanceiro() {
    if (!Array.isArray(state.settings.adminFinanceEntries)) state.settings.adminFinanceEntries = [];
    var entradas = state.settings.adminFinanceEntries;
    var manualEntra = entradas.filter(function (e) { return e.tipo === "entrada"; })
      .reduce(function (s, e) { return s + Number(e.valor || 0); }, 0);
    var manualSai = entradas.filter(function (e) { return e.tipo === "saida"; })
      .reduce(function (s, e) { return s + Number(e.valor || 0); }, 0);
    var recebido = somaPagamentos(0);
    var estornado = lista("payments").filter(function (p) { return p.status === "estornado"; });
    var agora = Date.now();
    var html = titulo(4, "Financeiro",
        "Pagamentos reais do Portal + entradas e saídas que você lançar aqui.") +
      '<div class="admpro-cards">' +
      card("Recebido confirmado", dinheiro(recebido), "verde") +
      card("Outras entradas lançadas", dinheiro(manualEntra), "verde") +
      card("Despesas lançadas", dinheiro(manualSai), "terra") +
      card("Lucro líquido", dinheiro(recebido + manualEntra - manualSai -
        estornado.reduce(function (s, p) { return s + Number(p.amount || 0); }, 0))) +
      card("Últimos 7 dias", dinheiro(somaPagamentos(agora - 7 * 864e5))) +
      card("Últimos 30 dias", dinheiro(somaPagamentos(agora - 30 * 864e5))) +
      card("Reembolsos (estorno)", estornado.length + " • " +
        dinheiro(estornado.reduce(function (s, p) { return s + Number(p.amount || 0); }, 0)), "terra") +
      card("Pendentes", lista("payments").filter(function (p) { return p.status === "pendente"; }).length, "terra") +
      "</div>" +
      '<div class="admpro-box"><h4>Lançar entrada ou saída</h4>' +
      '<form class="admpro-form" onsubmit="return admProLancarFinanceiro(event)">' +
      '<select id="admpro-fin-tipo" class="admpro-input"><option value="entrada">Entrada (entrou dinheiro)</option>' +
      '<option value="saida">Saída (despesa)</option></select>' +
      '<input id="admpro-fin-valor" type="number" step="0.01" min="0" required placeholder="Valor em R$" class="admpro-input">' +
      '<input id="admpro-fin-desc" type="text" required placeholder="O que foi? Ex.: impressão de panfleto" class="admpro-input">' +
      '<button class="admpro-btn" type="submit">Salvar lançamento</button></form>' +
      '<p class="admpro-sub">Lançamento manual fica salvo neste aparelho e no backup exportado. ' +
      "Pagamento do Portal continua vindo do banco de dados.</p>" +
      entradas.slice().reverse().slice(0, 30).map(function (e) {
        return '<div class="admpro-linha"><span>' + (e.tipo === "entrada" ? "➕" : "➖") + " " +
          esc(e.descricao) + "<br><small>" + quando(e.createdAt) + "</small></span><strong>" +
          dinheiro(e.valor) + "</strong></div>";
      }).join("") + "</div>";
    return html;
  }
  window.admProLancarFinanceiro = function (ev) {
    ev.preventDefault();
    if (!state.isAdmin) return false;
    var tipo = document.getElementById("admpro-fin-tipo").value;
    var valor = Number(document.getElementById("admpro-fin-valor").value || 0);
    var desc = document.getElementById("admpro-fin-desc").value.trim();
    if (!valor || !desc) return false;
    if (!Array.isArray(state.settings.adminFinanceEntries)) state.settings.adminFinanceEntries = [];
    state.settings.adminFinanceEntries.push({
      id: "fin-" + Date.now(), tipo: tipo, valor: valor, descricao: desc, createdAt: Date.now()
    });
    registrar("Financeiro", (tipo === "entrada" ? "Entrada " : "Saída ") + dinheiro(valor) + " — " + desc);
    saveState(); renderAdminCentralModule();
    if (typeof showToast === "function") showToast("Lançamento salvo.");
    return false;
  };

  function painelCreditos() {
    var comSaldo = lista("participants").filter(function (p) { return Number(p.credits || 0) !== 0; });
    return titulo(5, "Créditos e planos",
        "Crédito pausado: sem venda e sem pacote. Aqui é só saldo, histórico e ajuste com motivo.") +
      '<p class="admpro-aviso">Sem crédito por enquanto (decisão sua). Nada aqui vende crédito.</p>' +
      '<div class="admpro-box"><h4>Saldo de cada usuário (' + comSaldo.length + " com saldo)</h4>" +
      (comSaldo.map(function (p) {
        return '<div class="admpro-linha"><span><strong>' +
          esc(p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.username || p.id) +
          "</strong> • " + esc(p.city || "") + "</span><strong>" + Number(p.credits || 0) + " créditos</strong></div>";
      }).join("") || '<p class="admpro-sub">Ninguém com saldo agora.</p>') + "</div>" +
      '<div class="admpro-box"><h4>Adicionar ou retirar crédito (com motivo)</h4>' +
      '<form class="admpro-form" onsubmit="return admProAjustarCredito(event)">' +
      '<select id="admpro-cred-user" class="admpro-input" required>' +
      lista("participants").filter(function (p) { return !p.isCEO; }).map(function (p) {
        return '<option value="' + esc(p.id) + '">' +
          esc(p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.username || p.id) +
          " (" + Number(p.credits || 0) + ")</option>";
      }).join("") + "</select>" +
      '<input id="admpro-cred-qtd" type="number" step="1" required placeholder="Quantidade: positivo soma, negativo tira" class="admpro-input">' +
      '<input id="admpro-cred-motivo" type="text" required placeholder="Motivo do ajuste (obrigatório)" class="admpro-input">' +
      '<button class="admpro-btn marinha" type="submit">Salvar ajuste</button></form></div>' +
      '<div class="admpro-box"><h4>Histórico de movimentações (' + lista("creditLedger").length + ")</h4>" +
      (lista("creditLedger").slice().reverse().slice(0, 40).map(function (e) {
        return '<div class="admpro-linha"><span>' + esc(e.reason || e.type || "Movimentação") +
          "<br><small>" + quando(e.createdAt) + "</small></span><strong>" +
          (Number(e.amount) > 0 ? "+" : "") + Number(e.amount || 0) + "</strong></div>";
      }).join("") || '<p class="admpro-sub">Nenhuma movimentação registrada.</p>') + "</div>";
  }
  window.admProAjustarCredito = function (ev) {
    ev.preventDefault();
    if (!state.isAdmin) return false;
    var id = document.getElementById("admpro-cred-user").value;
    var qtd = Number(document.getElementById("admpro-cred-qtd").value || 0);
    var motivo = document.getElementById("admpro-cred-motivo").value.trim();
    var p = lista("participants").find(function (x) { return x.id === id; });
    if (!p || !qtd || !motivo) return false;
    p.credits = Number(p.credits || 0) + qtd;
    if (!Array.isArray(state.creditLedger)) state.creditLedger = [];
    state.creditLedger.push({
      id: "cred-" + Date.now(), participantId: id, amount: qtd,
      reason: "Ajuste da administração: " + motivo, createdAt: Date.now()
    });
    registrar("Créditos", (qtd > 0 ? "+" : "") + qtd + " para " + (p.username || p.id) + " — " + motivo);
    if (typeof syncParticipantRecord === "function") { try { syncParticipantRecord(p); } catch (e) {} }
    saveState(); renderAdminCentralModule();
    if (typeof showToast === "function") showToast("Crédito ajustado com motivo registrado.");
    return false;
  };

  function painelCategorias() {
    var cats = (state.settings && state.settings.categories) || [];
    return '<div class="admpro-box"><h4>Categorias de anúncio (' + cats.length + ")</h4>" +
      '<p class="admpro-sub">Anúncio em mais de uma cidade só com autorização de quem anuncia (já funciona no cadastro da empresa).</p>' +
      cats.map(function (c) {
        var n = lista("ads").filter(function (a) { return a.category === c; }).length;
        return '<div class="admpro-linha"><span><strong>' + esc(c) + "</strong> • " + n +
          ' anúncio(s)</span><button type="button" class="admpro-btn terra" ' +
          'onclick="admProRemoverCategoria(\'' + esc(c).replace(/'/g, "\\'") + '\')">Desativar</button></div>';
      }).join("") +
      '<form class="admpro-form" style="margin-top:10px" onsubmit="return admProAdicionarCategoria(event)">' +
      '<input id="admpro-cat-nova" type="text" required placeholder="Nome da categoria nova" class="admpro-input">' +
      '<button class="admpro-btn" type="submit">Adicionar categoria</button></form></div>';
  }
  window.admProAdicionarCategoria = function (ev) {
    ev.preventDefault();
    if (!state.isAdmin) return false;
    var nome = document.getElementById("admpro-cat-nova").value.trim();
    if (!nome) return false;
    if (!Array.isArray(state.settings.categories)) state.settings.categories = [];
    if (state.settings.categories.indexOf(nome) >= 0) {
      if (typeof showToast === "function") showToast("Essa categoria já existe.", "error");
      return false;
    }
    state.settings.categories.push(nome);
    registrar("Categorias", "Adicionou " + nome);
    saveState(); renderAdminCentralModule();
    return false;
  };
  window.admProRemoverCategoria = function (nome) {
    if (!state.isAdmin) return;
    if (!confirm('Desativar a categoria "' + nome + '"? Anúncio que já existe continua no ar.')) return;
    state.settings.categories = (state.settings.categories || []).filter(function (c) { return c !== nome; });
    registrar("Categorias", "Desativou " + nome);
    saveState(); renderAdminCentralModule();
  };

  function painelEventos() {
    var evs = lista("events");
    return titulo(7, "Eventos",
        "Aprovar, editar, ver responsável, data e pagamento de cada evento.") +
      '<div class="admpro-cards">' +
      card("Eventos no total", evs.length) +
      card("Esperando aprovação", evs.filter(function (e) { return e.status === "pendente"; }).length, "terra") +
      card("Aprovados", evs.filter(function (e) { return e.status === "aprovado"; }).length, "verde") +
      card("Cancelados", evs.filter(function (e) { return e.cancelled; }).length, "terra") +
      "</div>" +
      '<div class="admpro-box"><h4>Todos os eventos</h4>' +
      (evs.slice().reverse().map(function (e) {
        var pag = lista("payments").filter(function (p) {
          return p.eventId === e.id || p.itemId === e.id;
        });
        return '<div class="admpro-linha"><span><strong>' + esc(e.title || "Evento") + "</strong> • " +
          esc(e.city || "") + " • " + esc(e.status || "") + (e.cancelled ? " • Cancelado" : "") +
          "<br><small>Responsável: " + esc(e.authorName || e.organizerName || "não informado") +
          " • Data: " + esc(e.date || e.startDate || "não informada") +
          (pag.length ? " • Pagamento: " + pag.map(function (p) { return p.status; }).join(", ") : "") +
          '</small></span><span style="display:flex;gap:6px;flex-wrap:wrap">' +
          '<button type="button" class="admpro-btn" onclick="adminSetPortalItemStatus(\'evento\',\'' + esc(e.id) + '\',\'aprovado\')">Aprovar</button>' +
          '<button type="button" class="admpro-btn terra" onclick="adminSetPortalItemStatus(\'evento\',\'' + esc(e.id) + '\',\'rejeitado\')">Recusar</button>' +
          '<button type="button" class="admpro-btn marinha" onclick="adminEditEvent(\'' + esc(e.id) + '\')">Editar</button>' +
          "</span></div>";
      }).join("") || '<p class="admpro-sub">Nenhum evento cadastrado ainda.</p>') + "</div>" +
      '<p class="admpro-aviso">Evento recusado: o valor volta pra pessoa (estorno no aplicativo da InfinitePay, ' +
      "conferindo lá). Inscrição de evento só aparece aqui quando o organizador cadastrar link de inscrição.</p>";
  }

  function painelQuadro() {
    var avisos = lista("ads").filter(function (a) {
      return a.diaADia || /aviso/i.test(String(a.category || ""));
    });
    return '<div class="admpro-box"><h4>Quadro de avisos (' + avisos.length + ")</h4>" +
      '<p class="admpro-sub">Aviso de morador só aparece depois da sua aprovação e nunca como oficial.</p>' +
      (avisos.slice().reverse().slice(0, 40).map(function (a) {
        return '<div class="admpro-linha"><span><strong>' + esc(a.title) + "</strong> • " +
          esc(a.city || "") + " • " + esc(a.status || "") +
          (a.concludedStatus ? " • " + esc(a.concludedStatus) : "") +
          "<br><small>" + quando(a.createdAt) + '</small></span>' +
          '<span style="display:flex;gap:6px;flex-wrap:wrap">' +
          (a.status === "pendente"
            ? '<button type="button" class="admpro-btn" onclick="portalQuadroAprovar(\'' + esc(a.id) + '\')">Aprovar</button>' +
              '<button type="button" class="admpro-btn terra" onclick="portalQuadroRecusar(\'' + esc(a.id) + '\')">Recusar</button>'
            : '<button type="button" class="admpro-btn dourada" onclick="portalQuadroResolver(\'' + esc(a.id) + '\')">Resolvido</button>') +
          "</span></div>";
      }).join("") || '<p class="admpro-sub">Nenhum aviso no quadro ainda.</p>') + "</div>";
  }

  function contarPor(itens, chave) {
    var mapa = {};
    itens.forEach(function (i) {
      var k = String((i && i[chave]) || "Não informado");
      mapa[k] = (mapa[k] || 0) + 1;
    });
    return Object.keys(mapa).map(function (k) { return [k, mapa[k]]; })
      .sort(function (a, b) { return b[1] - a[1]; });
  }
  function painelRelatorios() {
    var agora = Date.now();
    var novos = function (dias) {
      return lista("participants").filter(function (p) {
        return !p.isCEO && Number(p.createdAt || 0) >= agora - dias * 864e5;
      }).length;
    };
    var maisVistos = lista("ads").slice()
      .sort(function (a, b) { return Number(b.views || 0) - Number(a.views || 0); }).slice(0, 10);
    var empresas = lista("participants").filter(ehEmpresa).slice()
      .sort(function (a, b) {
        return Number((b.companyProfile || {}).views || 0) - Number((a.companyProfile || {}).views || 0);
      }).slice(0, 10);
    var fatCat = {};
    pagamentosConfirmados().forEach(function (p) {
      var k = String(p.type || p.service || "Outro");
      fatCat[k] = (fatCat[k] || 0) + Number(p.amount || 0);
    });
    function bloco(tituloBloco, linhas) {
      return '<div class="admpro-box"><h4>' + esc(tituloBloco) + "</h4>" +
        (linhas || '<p class="admpro-sub">Sem registro ainda.</p>') + "</div>";
    }
    function linhasPar(pares, formatar) {
      return pares.slice(0, 10).map(function (par) {
        return '<div class="admpro-linha"><span>' + esc(par[0]) + "</span><strong>" +
          esc(formatar ? formatar(par[1]) : par[1]) + "</strong></div>";
      }).join("");
    }
    return titulo(10, "Relatórios", "Números reais dos registros. Dá pra baixar em planilha (CSV).") +
      '<div class="admpro-cards">' +
      card("Usuários novos (7 dias)", novos(7), "verde") +
      card("Usuários novos (30 dias)", novos(30), "verde") +
      card("Usuários no total", lista("participants").filter(function (p) { return !p.isCEO; }).length) +
      card("Faturamento confirmado", dinheiro(somaPagamentos(0)), "verde") +
      "</div>" +
      '<p style="margin-top:12px"><button type="button" class="admpro-btn marinha" ' +
      'onclick="admProExportarRelatorio()">⬇️ Baixar relatório em planilha (CSV)</button></p>' +
      bloco("Cidades com mais publicações", linhasPar(contarPor(publicacoes(), "city"))) +
      '<p class="admpro-aviso">Cidade com mais acesso: o Portal ainda não mede visita por cidade, ' +
      "então aqui vai publicação por cidade, que é o número de verdade que existe.</p>" +
      bloco("Categorias mais usadas", linhasPar(contarPor(lista("ads"), "category"))) +
      bloco("Anúncios mais visualizados", maisVistos.map(function (a) {
        return '<div class="admpro-linha"><span>' + esc(a.title) + " • " + esc(a.city || "") +
          "</span><strong>" + Number(a.views || 0) + " vistas</strong></div>";
      }).join("")) +
      bloco("Empresas mais acessadas", empresas.map(function (p) {
        return '<div class="admpro-linha"><span>' +
          esc(p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) +
          " • " + esc(p.city || "") + "</span><strong>" +
          Number((p.companyProfile || {}).views || 0) + " acessos</strong></div>";
      }).join("")) +
      bloco("Faturamento por serviço", linhasPar(
        Object.keys(fatCat).map(function (k) { return [k, fatCat[k]]; })
          .sort(function (a, b) { return b[1] - a[1]; }), dinheiro));
  }
  window.admProExportarRelatorio = function () {
    if (!state.isAdmin) return;
    var linhas = [["tipo", "nome", "cidade", "categoria_ou_status", "valor_ou_vistas", "data"]];
    lista("participants").forEach(function (p) {
      linhas.push(["usuario", p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim(),
        p.city || "", p.role || "", Number(p.credits || 0),
        p.createdAt ? new Date(Number(p.createdAt)).toISOString() : ""]);
    });
    lista("ads").forEach(function (a) {
      linhas.push(["anuncio", a.title || "", a.city || "", a.category || "",
        Number(a.views || 0), a.createdAt ? new Date(Number(a.createdAt)).toISOString() : ""]);
    });
    lista("payments").forEach(function (p) {
      linhas.push(["pagamento", p.participantName || "", p.city || "",
        (p.type || "") + " / " + (p.status || ""), Number(p.amount || 0),
        p.createdAt ? new Date(Number(p.createdAt)).toISOString() : ""]);
    });
    var csv = linhas.map(function (l) {
      return l.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(";");
    }).join("\n");
    var blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "portal-br367-relatorio.csv"; a.click();
    URL.revokeObjectURL(url);
    registrar("Relatórios", "Exportou planilha CSV");
    saveState();
  };

  function painelSeguranca() {
    var log = lista("adminAuditLog");
    return titulo(11, "Segurança",
        "Histórico do que foi mexido, backup e permissões preparadas pra equipe.") +
      '<div class="admpro-cards">' +
      card("Ações registradas", log.length) +
      card("Sessão administrativa", state.isAdmin ? "Aberta" : "Fechada", "verde") +
      "</div>" +
      '<div class="admpro-box"><h4>Backup</h4>' +
      '<p class="admpro-sub">Baixa uma cópia dos registros do Portal neste aparelho (sem e-mail).</p>' +
      '<button type="button" class="admpro-btn marinha" onclick="exportFullPortalReport()">⬇️ Baixar backup</button></div>' +
      '<div class="admpro-box"><h4>Permissões preparadas (ainda não ligadas)</h4>' +
      '<div class="admpro-linha"><span><strong>Administradora (você)</strong> — tudo: dinheiro, exclusão, configuração</span><strong>Ativa</strong></div>' +
      '<div class="admpro-linha"><span><strong>Ajudante da cidade</strong> — só aprova aviso e foto da cidade dele</span><strong>Preparada</strong></div>' +
      '<div class="admpro-linha"><span><strong>Atendimento</strong> — só responde chamado, sem dinheiro e sem excluir</span><strong>Preparada</strong></div>' +
      '<p class="admpro-sub">Funcionário novo só entra quando a segurança do servidor estiver fechada. ' +
      "Hoje quem manda é só você.</p></div>" +
      '<div class="admpro-box"><h4>Histórico de ações (' + log.length + ")</h4>" +
      (log.slice().reverse().slice(0, 60).map(function (e) {
        return '<div class="admpro-linha"><span><strong>' + esc(e.action) + "</strong>" +
          (e.detail ? " • " + esc(String(e.detail).replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+/g, "e-mail escondido")) : "") +
          "<br><small>" + quando(e.createdAt) + "</small></span></div>";
      }).join("") || '<p class="admpro-sub">Nenhuma ação registrada ainda.</p>') + "</div>" +
      '<p class="admpro-aviso">Exclusão pede confirmação antes. A senha do painel ainda é conferida ' +
      "no aparelho: fechar a segurança no servidor continua na lista antes do lançamento.</p>";
  }

  function painelConfigResumo() {
    return titulo(12, "Configurações gerais",
        "Valores, prazos, regras, banners e avisos do Portal.") +
      '<div class="admpro-cards">' +
      card("Evento", "R$ 89,90") +
      card("Táxi / Uber / moto-táxi", "R$ 59,90/mês", "verde") +
      card("Socorro de veículo", "R$ 45,90/mês", "verde") +
      card("Anúncio, vaga e story", "Grátis • 30 dias") +
      card("Story", "24 horas") +
      card("Banners cadastrados", lista("banners").length) +
      "</div>" +
      '<p class="admpro-aviso" style="margin-top:12px">Valor do guia de empresas ainda falta você decidir. ' +
      "Mensagem automática no WhatsApp ainda em preparação — o aviso que funciona hoje é na tela do celular.</p>";
  }

  var PROPRIO = {
    painel: painelInicial,
    financeiro: painelFinanceiro,
    creditos: painelCreditos,
    cidades: painelCategorias,
    eventos: painelEventos,
    stories_quadro: painelQuadro,
    relatorios_pro: painelRelatorios,
    seguranca: painelSeguranca,
    configuracoes: painelConfigResumo
  };
  var CABECALHO = {
    usuarios: [2, "Usuários", "Buscar por nome, telefone e cidade; ver perfil, bloquear, excluir com confirmação."],
    publicacoes: [3, "Publicações", "Aprovar, recusar, editar, excluir, ver vencimento e renovar."],
    cidades: [6, "Cidades e categorias", "As 55 cidades, fotos esperando aprovação e as categorias."],
    stories_quadro: [8, "Stories e quadro de avisos", "Moderar story e aviso, controlar validade e histórico."],
    denuncias: [9, "Denúncias e atendimento", "Denúncia, reclamação, chamado e comentário, com histórico."]
  };

  var renderOriginal = renderAdminCentralModule;
  function capturarLegado(modulo) {
    var ws = document.getElementById("admin-central-workspace");
    var atual = state.activeAdminModule;
    state.activeAdminModule = modulo;
    try { renderOriginal(); } catch (e) { console.warn(e); }
    var html = ws ? ws.innerHTML : "";
    state.activeAdminModule = atual;
    return html;
  }

  window.renderAdminCentral = function () {
    if (!state.isAdmin) { openAdminGate(); return; }
    var nav = document.getElementById("admin-sidebar-nav");
    if (nav) {
      nav.innerHTML = AREAS.map(function (a, i) {
        return '<button type="button" data-admpro-area="' + a[0] + '" ' +
          'onclick="selectAdminModule(\'' + a[0] + '\')" ' +
          'class="' + (state.activeAdminModule === a[0] ? "admpro-ativa" : "") + '">' +
          '<i class="fa-solid ' + a[2] + '"></i>' +
          "<span>" + esc(a[1]) + "</span></button>";
      }).join("");
    }
    renderAdminCentralModule();
  };
  window.selectAdminModule = function (modId) {
    if (!state.isAdmin) { openAdminGate(); return; }
    state.activeAdminModule = LEGADO_PARA_AREA[modId] || modId;
    renderAdminCentral();
  };
  window.renderAdminCentralModule = function () {
    var ws = document.getElementById("admin-central-workspace");
    if (!ws || !state.isAdmin) return;
    var mod = state.activeAdminModule;
    if (!LEGADO.hasOwnProperty(mod)) { renderOriginal(); return; }
    var partes = [];
    if (CABECALHO[mod]) partes.push(titulo.apply(null, CABECALHO[mod]));
    if (PROPRIO[mod]) { try { partes.push(PROPRIO[mod]()); } catch (e) { console.warn(e); } }
    LEGADO[mod].forEach(function (legado) {
      partes.push('<div class="admpro-legado" data-admpro-legado="' + legado + '">' +
        capturarLegado(legado) + "</div>");
    });
    ws.innerHTML = partes.join("");
    if (typeof applyAdminPagination === "function") {
      try { applyAdminPagination(); } catch (e) {}
    }
  };
  /* renderAdminCentralModule e declarada com function: a chamada
     interna antiga continua valendo pelo nome global. */
  renderAdminCentralModule = window.renderAdminCentralModule;

  if (!LEGADO.hasOwnProperty(state.activeAdminModule)) {
    state.activeAdminModule = LEGADO_PARA_AREA[state.activeAdminModule] || "painel";
  }
})();

;

(function () {
  function enxugarVazias() {
    try {
      document.querySelectorAll("main > section").forEach(function (sec) {
        var txt = (sec.textContent || "").trim();
        if (txt.length > 0 && txt.length < 260 && !sec.classList.contains("hidden") && ["versiculo-topo","lista-compras-abaixo-receita"].indexOf(sec.id) < 0) {
          sec.classList.add("portal-secao-vazia-enxuta");
        } else {
          sec.classList.remove("portal-secao-vazia-enxuta");
        }
      });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", enxugarVazias);
  else enxugarVazias();
  setTimeout(enxugarVazias, 1600);
  setTimeout(enxugarVazias, 4000);
})();

;

/* AUDITORIA-CONHECA-CIDADE-20-12: Adellia em Chapada do Norte
   abriu "Conheca sua cidade" e caiu em Turmalina vazio
   (print 13:41). Causas achadas na auditoria executada:
   1) seletor/localStorage numa cidade e state.selectedCity
      noutra (escolher a mesma cidade na lista nao disparava
      change, entao nunca corrigia);
   2) tela propria movia a secao do jeito que estava, ate
      escondida (display:none da secao Ofertas, esvaziada
      quando os blocos foram pros grupos).
   Correcao: cidade escolhida manda antes de abrir qualquer
   tela; secao da tela sempre visivel; Ofertas traz os blocos
   de verdade e devolve no Voltar; botao so-icone ganha nome. */
(function () {
  if (window.__portalAuditoriaConheca) return;
  window.__portalAuditoriaConheca = true;
  function $(id) { return document.getElementById(id); }
  function cidadesValidas() {
    var s = $("global-city-selector"), lista = [];
    if (s) for (var i = 0; i < s.options.length; i++)
      lista.push(s.options[i].value);
    return lista;
  }
  function cidadeDoTopo() {
    var el = document.querySelector(
      "#portal-city-hero-name .city-hero-label");
    if (!el) return "";
    var t = el.textContent.trim()
      .replace(/^MG\s*·\s*/, "").replace(/\s*·\s*MG$/, "");
    return t ? t + "-MG" : "";
  }
  function sincronizarCidade() {
    try {
      if (typeof state === "undefined" ||
          typeof window.changeSelectedCity !== "function") return;
      var validas = cidadesValidas();
      if (!validas.length) return;
      var sel = $("global-city-selector");
      var doSeletor = sel ? sel.value : "";
      var salva = "";
      try {
        salva = localStorage.getItem("PORTAL_BR367_SELECTED_CITY") || "";
      } catch (e) {}
      var doTopo = cidadeDoTopo();
      var escolhida = "";
      /* Seletor confirmado por salva ou pelo topo manda. */
      if (validas.indexOf(doSeletor) >= 0 &&
          (salva === doSeletor || doTopo === doSeletor))
        escolhida = doSeletor;
      else if (validas.indexOf(salva) >= 0 && doTopo === salva)
        escolhida = salva;
      if (escolhida && escolhida !== state.selectedCity)
        window.changeSelectedCity(escolhida);
    } catch (e) {}
  }
  window.portalSincronizarCidadeEscolhida = sincronizarCidade;

  /* Tocar numa cidade da lista troca de verdade, mesmo se o
     seletor ja mostrava ela (state podia estar noutra). */
  document.addEventListener("click", function (ev) {
    var b = ev.target && ev.target.closest
      ? ev.target.closest(".portal-cidades-item") : null;
    if (!b) return;
    var cidade = b.getAttribute("data-cidade");
    setTimeout(function () {
      try {
        if (cidade && typeof state !== "undefined" &&
            state.selectedCity !== cidade &&
            typeof window.changeSelectedCity === "function")
          window.changeSelectedCity(cidade);
      } catch (e) {}
    }, 60);
  }, true);

  /* Ofertas: blocos moram nos grupos; a tela traz eles. */
  var blocosOfertas = [];
  var displayAntesOfertas = null;
  function blocoDe(gridId) {
    var grid = $(gridId);
    if (!grid) return null;
    var el = grid;
    while (el.parentElement &&
           !/^grupo-.*-itens$/.test(el.parentElement.id || ""))
      el = el.parentElement;
    return el.parentElement ? el : null;
  }
  function trazerOfertas() {
    var corpo = $("portal-tela-propria-corpo");
    if (!corpo || blocosOfertas.length) return;
    ["dia-grid-oferta", "dia-grid-achei", "dia-grid-carona",
     "dia-grid-farmacia", "dia-grid-doacao", "dia-grid-bicho"]
      .forEach(function (id) {
        var bloco = blocoDe(id);
        if (!bloco || corpo.contains(bloco)) return;
        var marca = document.createComment("auditoria-ofertas-volta");
        bloco.parentNode.insertBefore(marca, bloco);
        blocosOfertas.push({ no: bloco, marca: marca });
        corpo.appendChild(bloco);
      });
  }
  function devolverOfertas() {
    blocosOfertas.forEach(function (r) {
      if (r.marca.parentNode) {
        r.marca.parentNode.insertBefore(r.no, r.marca);
        r.marca.remove();
      }
    });
    var tinhaBlocos = blocosOfertas.length > 0;
    blocosOfertas = [];
    var sec = $("ofertas-achei-carona");
    if (sec && tinhaBlocos) {
      /* Casca vazia volta escondida pra pagina. */
      sec.style.display = "none";
      displayAntesOfertas = null;
    }
  }

  function envolverTelas() {
    if (typeof window.portalAbrirTelaPropria !== "function" ||
        window.__portalAuditoriaTela) return false;
    window.__portalAuditoriaTela = true;
    var abrirAntes = window.portalAbrirTelaPropria;
    var fecharAntes = window.portalFecharTelaPropria;
    window.portalFecharTelaPropria = function () {
      devolverOfertas();
      if (typeof fecharAntes === "function") fecharAntes();
    };
    window.portalAbrirTelaPropria = function (tipo) {
      sincronizarCidade();
      if (tipo === "conheca" &&
          typeof window.renderCityPage === "function") {
        try { window.renderCityPage(); } catch (e) {}
      }
      var secOfertas = $("ofertas-achei-carona");
      if (tipo === "ofertas" && secOfertas)
        displayAntesOfertas = secOfertas.style.display || "";
      abrirAntes(tipo);
      var corpo = $("portal-tela-propria-corpo");
      if (!corpo) return;
      /* Secao da tela nunca escondida/vazia. */
      Array.prototype.forEach.call(corpo.children, function (sec) {
        sec.classList.remove("hidden");
        if (sec.style.display === "none") sec.style.display = "";
      });
      if (tipo === "ofertas") trazerOfertas();
      if (tipo === "conheca" &&
          corpo.textContent.trim().length < 80 &&
          typeof window.renderCityPage === "function") {
        /* Conteudo nao veio: renderiza e traz a secao certa. */
        try { window.renderCityPage(); } catch (e) {}
        var cidade = (typeof state !== "undefined")
          ? state.selectedCity : "";
        var certa = cidade === "Turmalina-MG"
          ? $("conheca-turmalina") : $("conheca-cidade");
        if (certa && !corpo.contains(certa)) {
          corpo.innerHTML = "";
          certa.classList.remove("hidden");
          certa.style.display = "";
          corpo.appendChild(certa);
        }
      }
      var titulo = $("portal-tela-propria-titulo");
      if (titulo && typeof state !== "undefined" &&
          titulo.textContent.indexOf("—") >= 0)
        titulo.textContent = titulo.textContent.replace(
          /—.*$/, "— " + state.selectedCity);
      var tela = $("portal-tela-propria");
      if (tela) tela.scrollTop = 0;
    };
    return true;
  }

  /* Botao so com icone ganha nome (fechar/pausar). */
  function nomearBotoes() {
    document.querySelectorAll("button").forEach(function (b) {
      if (b.textContent.trim() || b.getAttribute("aria-label") ||
          b.title) return;
      var oc = b.getAttribute("onclick") || "";
      b.setAttribute("aria-label",
        /pause/i.test(oc) ? "Pausar" : "Fechar");
    });
  }

  function iniciar() {
    sincronizarCidade();
    envolverTelas();
    nomearBotoes();
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
  [400, 1400, 3200].forEach(function (ms) {
    setTimeout(iniciar, ms);
  });
})();

;

/* FOTOS-LADO-20-12: arrasto do dedo/setas do carrossel de
   fotos da cidade. Horizontal move a trilha; vertical
   continua rolando a pagina (touch-action:pan-y). */
(function () {
  if (window.__portalFotoLado) return;
  window.__portalFotoLado = true;
  function passo(raiz) {
    var janela = raiz.querySelector("[data-foto-janela]");
    var slide = raiz.querySelector("[data-foto-trilha] > figure");
    var largura = (janela && janela.clientWidth) ||
      Math.max(260, Math.min(window.innerWidth || 390, 430) - 48);
    var slideLargura = (slide && slide.offsetWidth) ||
      Math.min(420, largura * 0.86);
    return slideLargura + 12;
  }
  function mostrar(raiz, indice, arrasto) {
    if (!raiz) return 0;
    var total = parseInt(raiz.getAttribute("data-total"), 10) || 1;
    indice = Math.max(0, Math.min(total - 1, indice || 0));
    raiz.setAttribute("data-indice", String(indice));
    window.__portalCidadeFotoIndice = indice;
    var trilha = raiz.querySelector("[data-foto-trilha]");
    if (trilha) {
      var semMovimento = window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      trilha.style.transition = (arrasto || semMovimento)
        ? "none" : "transform .32s ease";
      trilha.style.transform = "translate3d(" +
        (-indice * passo(raiz) + (arrasto || 0)) + "px,0,0)";
    }
    var conta = raiz.querySelector("[data-foto-contador]");
    if (conta) conta.textContent = (indice + 1) + "/" + total;
    raiz.querySelectorAll("[data-foto-seta]").forEach(function (b) {
      var delta = parseInt(b.getAttribute("data-foto-seta"), 10);
      var desligada = (delta < 0 && indice === 0) ||
        (delta > 0 && indice === total - 1);
      b.disabled = desligada;
      b.style.opacity = desligada ? ".35" : "1";
    });
    return indice;
  }
  window.portalCidadeFotoMostrar = mostrar;
  window.portalCidadeFotoMover = function (botao, delta) {
    var raiz = botao && botao.closest
      ? botao.closest("[data-foto-lado]") : null;
    if (!raiz) return;
    mostrar(raiz,
      (parseInt(raiz.getAttribute("data-indice"), 10) || 0) + delta);
  };
  function aplicarTodos() {
    document.querySelectorAll("[data-foto-lado]").forEach(function (raiz) {
      mostrar(raiz,
        parseInt(raiz.getAttribute("data-indice"), 10) || 0);
    });
  }

  var gesto = null, suprimirCliqueAte = 0;
  function comecar(origem, id, x, y, alvo) {
    if (gesto || !alvo || !alvo.closest) return;
    if (alvo.closest("[data-foto-seta]")) return;
    var janela = alvo.closest("[data-foto-janela]");
    if (!janela) return;
    var raiz = janela.closest("[data-foto-lado]");
    if (!raiz) return;
    gesto = { origem: origem, id: id, x: x, y: y, dx: 0,
      horizontal: false, raiz: raiz,
      indice: parseInt(raiz.getAttribute("data-indice"), 10) || 0 };
  }
  function mover(origem, id, x, y, ev) {
    if (!gesto || gesto.origem !== origem || gesto.id !== id) return;
    var dx = x - gesto.x, dy = y - gesto.y;
    if (!gesto.horizontal && Math.abs(dx) > 8 &&
        Math.abs(dx) > Math.abs(dy)) gesto.horizontal = true;
    if (!gesto.horizontal) return;
    if (ev && ev.preventDefault) ev.preventDefault();
    gesto.dx = dx;
    mostrar(gesto.raiz, gesto.indice, dx);
  }
  function terminar(origem, id, x) {
    if (!gesto || gesto.origem !== origem || gesto.id !== id) return;
    var g = gesto; gesto = null;
    if (!g.horizontal) return;
    var dx = (typeof x === "number" ? x - g.x : g.dx);
    var limiar = Math.min(70, Math.max(36, passo(g.raiz) * 0.18));
    var destino = g.indice + (dx <= -limiar ? 1 : dx >= limiar ? -1 : 0);
    mostrar(g.raiz, destino);
    if (Math.abs(dx) > 10) suprimirCliqueAte = Date.now() + 450;
  }
  document.addEventListener("pointerdown", function (ev) {
    comecar("pointer", ev.pointerId, ev.clientX, ev.clientY, ev.target);
  }, { passive: true });
  document.addEventListener("pointermove", function (ev) {
    mover("pointer", ev.pointerId, ev.clientX, ev.clientY, ev);
  }, { passive: false });
  document.addEventListener("pointerup", function (ev) {
    terminar("pointer", ev.pointerId, ev.clientX);
  }, { passive: true });
  document.addEventListener("pointercancel", function (ev) {
    terminar("pointer", ev.pointerId);
  }, { passive: true });
  /* Toque sem Pointer Events (e simulacao): gesto ja aberto
     pelo pointer faz o toque ser ignorado, sem passar 2x. */
  document.addEventListener("touchstart", function (ev) {
    var t = ev.touches && ev.touches[0];
    if (t) comecar("touch", t.identifier, t.clientX, t.clientY, ev.target);
  }, { passive: true });
  document.addEventListener("touchmove", function (ev) {
    var t = ev.touches && ev.touches[0];
    if (t) mover("touch", t.identifier, t.clientX, t.clientY, ev);
  }, { passive: false });
  document.addEventListener("touchend", function (ev) {
    var t = ev.changedTouches && ev.changedTouches[0];
    if (t) terminar("touch", t.identifier, t.clientX);
  }, { passive: true });
  document.addEventListener("touchcancel", function (ev) {
    var t = ev.changedTouches && ev.changedTouches[0];
    if (t) terminar("touch", t.identifier);
  }, { passive: true });
  /* Arrastar nao abre a foto grande no soltar. */
  document.addEventListener("click", function (ev) {
    if (Date.now() < suprimirCliqueAte && ev.target &&
        ev.target.closest && ev.target.closest("[data-foto-janela]")) {
      ev.preventDefault(); ev.stopPropagation();
    }
  }, true);

  aplicarTodos();
  [300, 1200, 3000].forEach(function (ms) {
    setTimeout(aplicarTodos, ms);
  });
  window.addEventListener("resize", aplicarTodos);
  try {
    var espera = null;
    new MutationObserver(function () {
      clearTimeout(espera);
      espera = setTimeout(aplicarTodos, 120);
    }).observe(document.body, { childList: true, subtree: true });
  } catch (e) {}
})();

;

/* REVISAO-TEXTOS-20-12: painel admin tranca sozinho depois
   de 30 min sem uso; sessao antiga do aparelho apagada. */
(function () {
  if (window.__portalRevisaoAdmin) return;
  window.__portalRevisaoAdmin = true;
  try {
    localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION");
    localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION_AT");
  } catch (e) {}
  var LIMITE = 30 * 60 * 1000;
  var ultimoUso = 0;
  function adminAberto() {
    try { return typeof state !== "undefined" && !!state.isAdmin; }
    catch (e) { return false; }
  }
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      if (adminAberto()) ultimoUso = Date.now();
    }, { passive: true });
  });
  var entrarAntes = window.handleAdminLogin;
  if (typeof entrarAntes === "function") {
    window.handleAdminLogin = async function (e) {
      var r = await entrarAntes(e);
      if (adminAberto()) ultimoUso = Date.now();
      else {
        var campo = document.getElementById("admin-pass-input");
        if (campo) campo.value = "";
      }
      return r;
    };
  }
  setInterval(function () {
    if (adminAberto() && ultimoUso &&
        Date.now() - ultimoUso > LIMITE &&
        typeof window.logoutAdmin === "function") {
      ultimoUso = 0;
      window.logoutAdmin();
      if (typeof showToast === "function")
        showToast("Painel trancado por segurança. Entre de novo com a senha.");
    }
  }, 30000);
})();

;

(function () {
  "use strict";
  var aplicando = false;
  function limpaTexto(t) {
    if (!t) return t;
    var n = t;
    n = n.replace(/\s*\(não é foto de prato da cidade\)/gi, "");
    n = n.replace(/não é foto de prato da cidade/gi, "");
    n = n.replace(/\s*Muda todo dia\.?/gi, "");
    n = n.replace(/Agora pelo horário de Brasília:?\s*[^·]*·?\s*troca sozinho, todo dia/gi, "");
    n = n.replace(/pela InfinitePay/gi, "no Portal");
    n = n.replace(/InfinitePay/gi, "Portal");
    n = n.replace(/receita com voz de quem faz/gi, "receita");
    n = n.replace(/receita com voz/gi, "receita");
    n = n.replace(/receita com sua voz/gi, "receita");
    n = n.replace(/Pra onde ir/gi, "Onde comer");
    /* palavra gratis fora dos textos, sem quebrar o sentido/preco */
    n = n.replace(/Evento e valores/g, "Evento e valores");
    n = n.replace(/Anunciar, evento e prestador com valor certo/g,
                  "Anunciar, evento e prestador com valor certo");
    n = n.replace(/✅\s*Grátis pra todo mundo/g, "✅ Sem pagar pra todo mundo");
    n = n.replace(/O que não paga e o que é pago/gi, "O que não paga e o que é pago");
    n = n.replace(/\bsão grátis\b/gi, "não pagam");
    n = n.replace(/\bé grátis\b/gi, "não paga");
    n = n.replace(/\brenovação é grátis\b/gi, "renovação não paga");
    n = n.replace(/\brenovação grátis\b/gi, "renovação sem pagar");
    n = n.replace(/\bgrátis por\b/gi, "por");
    n = n.replace(/\bgrátis\b/gi, "");
    n = n.replace(/\bgratis\b/gi, "");
    n = n.replace(/[ \t]{2,}/g, " ").replace(/\s+([.,;:!?])/g, "$1");
    return n;
  }
  function some(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function aplicar() {
    if (aplicando || !document.body) return;
    aplicando = true;
    try {
      document.documentElement.classList.remove("portal-natal");
      try { localStorage.setItem("PORTAL_BR367_NATAL", "off"); } catch (e) {}
      /* Natal: botao e enfeites */
      some(document.getElementById("portal-natal-btn"));
      document.querySelectorAll('[class*="santa-hat"], .portal-natal-msg, .portal-natal-luzes, .portal-natal-neve')
        .forEach(some);
      /* frase vermelha do horario */
      var fh = document.getElementById("food-period-hours");
      if (fh) some(fh.closest("p") || fh);
      /* receita: frase vermelha de origem fora, so o nome fica */
      some(document.getElementById("receita-dia-origem"));
      /* aba/cartao de pagamentos e InfinitePay visivel fora.
         Os botoes Pagar evento/taxi/socorro e as funcoes internas ficam. */
      document.querySelectorAll("#anuncie-aqui h4").forEach(function (h) {
        if (/Pagamentos do Portal|InfinitePay|Recarga de Celular/i.test(h.textContent || "")) {
          var cartao = h.closest("div.bg-sand-50") || h.parentElement;
          some(cartao);
        }
      });
      /* Pra onde ir e receita com voz: botoes/cartoes/opcoes fora */
      document.querySelectorAll("a, button, option, [role='tab']").forEach(function (el) {
        var t = (el.textContent || "").trim();
        if (/^(🧭\s*)?Pra onde ir\b/i.test(t)) some(el);
        else if (/receita com (sua )?voz/i.test(t) && t.length < 80) some(el);
        else if (/^(🎄\s*)?(Tirar|Pôr|Por) Natal\b/i.test(t)) some(el);
      });
      /* textos visiveis: limpa termos removidos */
      var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p || /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName)) return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest("#contribuir-portal")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nos = [];
      while (walker.nextNode()) nos.push(walker.currentNode);
      nos.forEach(function (node) {
        var novo = limpaTexto(node.nodeValue);
        if (novo !== node.nodeValue) node.nodeValue = novo;
      });
      document.querySelectorAll("[placeholder], [title], [aria-label]").forEach(function (el) {
        ["placeholder", "title", "aria-label"].forEach(function (attr) {
          var v = el.getAttribute(attr);
          if (v) { var nv = limpaTexto(v); if (nv !== v) el.setAttribute(attr, nv); }
        });
      });
      /* selo solto que ficou vazio depois de tirar a palavra */
      document.querySelectorAll(".portal-pago-selo").forEach(function (el) {
        if (!(el.textContent || "").trim()) some(el);
      });
    } catch (e) {}
    aplicando = false;
  }
  var agendado = null;
  function ligar() {
    aplicar();
    [500, 1500, 3000].forEach(function (ms) { setTimeout(aplicar, ms); });
    try {
      var obs = new MutationObserver(function (muts) {
        if (aplicando || agendado) return;
        var novo = muts.some(function (m) { return m.addedNodes && m.addedNodes.length; });
        if (!novo) return;
        agendado = setTimeout(function () { agendado = null; aplicar(); }, 350);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ligar);
  else ligar();
})();

;

(function () {
  function montar() {
    var main = document.querySelector("main");
    if (!main) return;
    /* rankings, premio e serie/filme viram filhos do main,
       mesmos elementos, ids e botoes de sempre */
    ["rankings-melhor-mes", "premio-br367", "fim-semana-casa"]
      .forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.parentNode !== main) main.appendChild(el);
      });
    if (document.getElementById("reorg-menu-areas")) return;
    var menu = document.createElement("section");
    menu.id = "reorg-menu-areas";
    menu.setAttribute("aria-label", "Areas do Portal");
    menu.innerHTML = '<div class="reorg-linha">'
      + '<button type="button" data-reorg-alvo="grupo-emprego">TRABALHO E RENDA</button>'
      + '<button type="button" data-reorg-alvo="reorg-urgentes">UTILIDADE PÚBLICA</button>'
      + '<button type="button" data-reorg-alvo="stories-bar">AGENDA E COMUNIDADE</button>'
      + '<button type="button" data-reorg-alvo="grupo-conheca">CONHEÇA O VALE</button>'
      + '<button type="button" data-reorg-alvo="programacao-dia-entrada">VIVA O PORTAL</button>'
      + "</div>";
    main.appendChild(menu);
    var urg = document.createElement("section");
    urg.id = "reorg-urgentes";
    urg.setAttribute("aria-label", "Utilidade urgente");
    urg.innerHTML = "<h2>Utilidade urgente</h2>"
      + "<p>Água, luz, farmácia, transporte, estrada, socorro e doação, num toque só.</p>"
      + '<div class="reorg-linha">'
      + '<a href="tel:115">💧 Água · Copasa 115</a>'
      + '<a href="tel:116">💡 Luz · Cemig 116</a>'
      + '<button type="button" data-reorg-acao="farmacia">💊 Farmácia</button>'
      + '<button type="button" data-reorg-acao="transporte">🚌 Transporte</button>'
      + '<button type="button" data-reorg-acao="estrada">🛣️ Estrada</button>'
      + '<button type="button" data-reorg-acao="socorro">🪝 Socorro</button>'
      + '<button type="button" data-reorg-acao="doacao">🤲 Doações</button>'
      + "</div>";
    main.appendChild(urg);
    menu.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-reorg-alvo]");
      if (!b) return;
      var alvo = document.getElementById(b.getAttribute("data-reorg-alvo"));
      if (alvo) alvo.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    urg.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-reorg-acao]");
      if (!b) return;
      var acao = b.getAttribute("data-reorg-acao");
      if (acao === "farmacia" && window.portalQuickSearch)
        window.portalQuickSearch("farmacia");
      else if (acao === "transporte" && window.portalQuickSearch)
        window.portalQuickSearch("taxi");
      else if (acao === "socorro" && window.portalQuickSearch)
        window.portalQuickSearch("guincho");
      else if (acao === "estrada" && window.portalOpenDiaForm)
        window.portalOpenDiaForm("estrada");
      else if (acao === "doacao" && window.portalOpenDiaForm)
        window.portalOpenDiaForm("doacao");
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", montar);
  else montar();
  window.addEventListener("load", montar);
  setTimeout(montar, 1200);
})();

;

(function(){
  "use strict";
  var CATS=[
    ["comerciante_mes","Comerciante do Mês","🏪"],["empresa_mes","Empresa do Mês","🏢"],
    ["servico_mes","Serviço do Mês","🛠️"],["pessoa_destaque_mes","Pessoa Destaque do Mês","⭐"],
    ["cidade_mes","Cidade do Mês","📍"],["evento_mes","Evento do Mês","🎉"],
    ["foto_mes","Foto do Mês","📷"],["receita_mes","Receita do Mês","🍲"]];
  window.PORTAL_MELHOR_MES_CATEGORIAS=CATS.map(function(c){return{key:c[0],title:c[1],icon:c[2]};});
  window.PORTAL_XP_REGRAS_21_12={mensagem:5,compra:20,grupo:50,grupoPorDia:5,status:100,instagram:500,statusPorDia:1,cadastroIndicado:100,brincadeira:15,avaliar:25,ajudar:15,publicar:40,inatividadeDias:15,inatividadePerde:500};
  function esc(v){return typeof escapeHTML==="function"?escapeHTML(v):String(v==null?"":v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function hoje(){var d=new Date();d.setHours(0,0,0,0);return d.getTime();}
  function diaChave(ts){var d=new Date(ts||Date.now());return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
  function elegivel(p){return !!p&&!p.isCEO&&p.role!=="ceo_equipe"&&!p.naoQuerXp&&!p.emLuto&&!p.deactivated&&p.status!=="desativado";}
  function nome(p){return ((p&&(p.commercialName||(((p.firstName||"")+" "+(p.lastName||"")).trim()||("@"+(p.username||"")))))||"Participante");}
  function historicoHoje(p,prefixo){return (p&&p.xpHistory||[]).filter(function(h){return Number(h.timestamp)>=hoje()&&String(h.reason||"").indexOf(prefixo)===0;}).length;}
  function salvar(p){try{if(typeof saveState==="function")saveState();}catch(e){}try{if(p&&window.syncParticipantRecord)syncParticipantRecord(p);}catch(e){}}
  function avisarAdmin(titulo,detalhe,ref){
    try{
      if(typeof state==="undefined"||!Array.isArray(state.notifications))return;
      if(ref&&state.notifications.some(function(n){return n.adminRef===ref;}))return;
      var n={id:"admin-"+Date.now()+"-"+Math.floor(Math.random()*99999),eventType:"Aviso para administração",title:titulo,detail:detalhe,targetUserId:"admin",adminRef:ref||"",link:{sectionId:"rankings-melhor-mes"},read:false,createdAt:Date.now(),updatedAt:Date.now()};
      state.notifications.unshift(n);salvar(null);
      if(window.syncPortalItem)syncPortalItem("notificacao",n);
      if(window.updateNotificationBadge)updateNotificationBadge();
    }catch(e){}
  }
  window.portalAdminNotice21=avisarAdmin;
  function tirarXp(p,pontos,motivo,ref){
    if(!elegivel(p)||pontos<=0)return 0;
    if(!Array.isArray(p.xpHistory))p.xpHistory=[];
    if(ref&&p.xpHistory.some(function(h){return h.refId===ref;}))return 0;
    var tirar=Math.min(Number(p.xp||0),Number(pontos));
    p.xp=Math.max(0,Number(p.xp||0)-tirar);
    p.xpHistory.unshift({points:-tirar,reason:motivo,timestamp:Date.now(),refId:ref||""});
    try{if(typeof pushNotification==="function")pushNotification("XP retirado","-"+tirar+" XP",motivo,p.id,{sectionId:"rankings-melhor-mes"});}catch(e){}
    salvar(p);return tirar;
  }
  window.portalDeductXp21=tirarXp;
  function ganhar(p,pontos,motivo,ref){
    if(!elegivel(p))return 0;
    var g=0;
    if(typeof awardLegitimateXP==="function")g=awardLegitimateXP(p,pontos,motivo,ref?{refId:ref}:undefined);
    if(g)salvar(p);
    return g;
  }
  window.portalAwardXp21=ganhar;

  /* Album de figurinhas por cidade */
  function figurinhas(p){return Array.isArray(p&&p.portalStickers)?p.portalStickers:[];}
  function albumCompleto(p){
    var porCidade={};
    figurinhas(p).forEach(function(f){if(!porCidade[f.city])porCidade[f.city]={};porCidade[f.city][f.category]=true;});
    return Object.keys(porCidade).filter(function(cidade){return CATS.every(function(c){return porCidade[cidade][c[0]];});});
  }
  window.portalAlbumCompleto21=albumCompleto;
  window.portalAlbumHTML=function(p){
    if(!p||p.isCEO||p.role==="ceo_equipe")return "";
    var cidade=p.originCity||p.city||state.selectedCity||"Turmalina-MG";
    var minhas=figurinhas(p).filter(function(f){return f.city===cidade;});
    var completas=albumCompleto(p);
    return '<div class="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-3">'
      +'<p class="font-display font-extrabold text-sm text-charcoal-900">🏅 Meu álbum de figurinhas — '+esc(cidade)+'</p>'
      +'<p class="text-[11px] text-charcoal-800/80">Quem vence no Melhor do Mês ganha a figurinha da categoria no perfil e vai colecionando. Completou as 8 figurinhas da cidade, vira Destaque do Portal.</p>'
      +(completas.length?'<p class="text-xs font-extrabold text-emerald-700">⭐ Destaque do Portal — álbum completo de '+esc(completas.join(", "))+'</p>':"")
      +'<div class="portal-album-grid">'+CATS.map(function(c){
          var tem=minhas.find(function(f){return f.category===c[0];});
          return '<div class="portal-figurinha'+(tem?" tem":"")+'"><span class="block text-2xl">'+c[2]+'</span><strong class="block text-[11px]">'+esc(c[1])+'</strong><span class="block text-[10px]">'+(tem?esc(tem.month||"conquistada"):"ainda falta")+'</span></div>';
        }).join("")+'</div></div>';
  };

  /* Acoes de XP em Minha Conta */
  window.portalXpAcoesBoxHTML=function(p){
    if(!elegivel(p))return "";
    var grupos=historicoHoje(p,"Compartilhou em grupo");
    return '<div class="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-3">'
      +'<p class="font-display font-extrabold text-sm text-charcoal-900">⭐ Ganhar XP participando</p>'
      +'<p class="text-[11px] text-charcoal-800/80">Só quem tem cadastro ganha XP. Mensagem 5 XP, compra 20 XP, grupo 50 XP, status 100 XP, cadastro indicado 100 XP e brincadeira 15 XP. Publicar, avaliar e ajudar também contam. Mentira, spam ou fraude perde XP.</p>'
      +'<div class="space-y-2"><label class="text-[11px] font-bold block" for="xp-grupo-nome">Compartilhou em grupo do WhatsApp? Escreva o nome do grupo. Vale 50 XP, até 5 grupos por dia, sem repetir grupo. Hoje: '+grupos+'/5.</label>'
      +'<div class="flex flex-wrap gap-2"><input id="xp-grupo-nome" autocomplete="off" maxlength="80" placeholder="Nome do grupo" class="flex-1 min-w-48 px-3 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs" />'
      +'<button type="button" onclick="portalConfirmGroupShare21()" class="px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Compartilhei no grupo</button></div>'
      +'<p class="text-[10px] text-charcoal-800/70">O Portal não consegue ver o WhatsApp: você confirma aqui. Grupo repetido não conta.</p></div>'
      +'<div class="space-y-2"><label class="text-[11px] font-bold block" for="xp-compra-item">Comprou pelo Portal? Escreva o que comprou. Vale 20 XP, 1 vez por dia.</label>'
      +'<div class="flex flex-wrap gap-2"><input id="xp-compra-item" autocomplete="off" maxlength="100" placeholder="O que você comprou" class="flex-1 min-w-48 px-3 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs" />'
      +'<button type="button" onclick="portalConfirmPurchaseXp21()" class="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-600 text-emerald-700 text-xs font-extrabold">Comprei pelo Portal</button></div></div>'
      +'<div class="space-y-2"><label class="text-[11px] font-bold block" for="xp-ajuda-texto">Ajudou alguém pelo Portal? Conte rapidinho. Vale 15 XP, 1 vez por dia.</label>'
      +'<div class="flex flex-wrap gap-2"><input id="xp-ajuda-texto" autocomplete="off" maxlength="120" placeholder="Como você ajudou" class="flex-1 min-w-48 px-3 py-2.5 bg-white border border-emerald-300 rounded-xl text-xs" />'
      +'<button type="button" onclick="portalConfirmHelpXp21()" class="px-3.5 py-2.5 rounded-xl bg-white border border-emerald-600 text-emerald-700 text-xs font-extrabold">Ajudei alguém</button></div></div>'
      +'<label class="flex items-start gap-2.5 cursor-pointer"><input type="checkbox" id="xp-whatsapp-autorizado" '+(p.whatsappOptIn?"checked":"")+' onchange="portalToggleWhatsAppQueue21(this)" class="mt-0.5 w-5 h-5" />'
      +'<span class="text-[11px] leading-snug"><strong>Quero receber aviso no WhatsApp quando estiver pronto.</strong><span class="block text-charcoal-800/75">Estamos preparando. Por enquanto, o aviso continua na tela do Portal; não prometemos envio no WhatsApp ainda. Você pode desmarcar quando quiser.</span></span></label>'
      +'</div>';
  };
  function atual(){var p=state.currentParticipant;if(!p){if(window.openParticipantGate)openParticipantGate();return null;}if(!elegivel(p)){showToast("Conta CEO/Equipe ou quem marcou sem XP não ganha XP.","error");return null;}return p;}
  function reabrir(){if(window.openParticipantDashboard)openParticipantDashboard("resumo");if(window.renderPublicRankings)renderPublicRankings();}
  window.portalConfirmGroupShare21=function(){
    var p=atual();if(!p)return;
    var campo=document.getElementById("xp-grupo-nome"),grupo=String(campo?campo.value:"").trim();
    if(grupo.length<2){showToast("Escreva o nome do grupo.","error");return;}
    var chave=grupo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
    if((p.xpHistory||[]).some(function(h){return h.refId==="grupo:"+chave;})){showToast("Esse grupo já contou. Grupo repetido não dá XP de novo.","error");return;}
    if(historicoHoje(p,"Compartilhou em grupo")>=5){showToast("Hoje já foram 5 grupos. Amanhã tem de novo!");return;}
    if(!confirm("Você compartilhou o Portal no grupo “"+grupo+"” do WhatsApp?"))return;
    if(ganhar(p,50,"Compartilhou em grupo do WhatsApp: "+grupo,"grupo:"+chave)){showToast("Parabéns! +50 XP pelo grupo. 🎉");reabrir();}
  };
  window.portalConfirmPurchaseXp21=function(){
    var p=atual();if(!p)return;
    var campo=document.getElementById("xp-compra-item"),item=String(campo?campo.value:"").trim();
    if(item.length<2){showToast("Escreva o que você comprou.","error");return;}
    if(historicoHoje(p,"Compra pelo Portal")>=1){showToast("A compra de hoje já contou XP.");return;}
    if(!confirm("Você comprou “"+item+"” pelo Portal?"))return;
    if(ganhar(p,20,"Compra pelo Portal: "+item,"compra:"+diaChave())){avisarAdmin("Compra confirmada para XP",nome(p)+" confirmou compra pelo Portal: "+item,"compra-xp:"+p.id+":"+diaChave());showToast("Parabéns! +20 XP pela compra. 🎉");reabrir();}
  };
  window.portalConfirmHelpXp21=function(){
    var p=atual();if(!p)return;
    var campo=document.getElementById("xp-ajuda-texto"),texto=String(campo?campo.value:"").trim();
    if(texto.length<3){showToast("Conte rapidinho como ajudou.","error");return;}
    if(historicoHoje(p,"Ajudou alguém")>=1){showToast("A ajuda de hoje já contou XP.");return;}
    if(!confirm("Você ajudou alguém pelo Portal?"))return;
    if(ganhar(p,15,"Ajudou alguém pelo Portal: "+texto,"ajuda:"+diaChave())){avisarAdmin("Ajuda confirmada para XP",nome(p)+": "+texto,"ajuda-xp:"+p.id+":"+diaChave());showToast("Obrigado por ajudar! +15 XP. 💛");reabrir();}
  };
  window.portalToggleWhatsAppQueue21=function(caixa){
    var p=state.currentParticipant;if(!p)return;
    p.whatsappOptIn=!!(caixa&&caixa.checked);p.whatsappOptInAt=p.whatsappOptIn?Date.now():null;salvar(p);
    try{if(typeof supabaseAds==="function")supabaseAds("POST",{id:"whatsapp-fila-"+p.id,data:{_type:"portal_whatsapp_queue",id:"whatsapp-fila-"+p.id,participantId:p.id,city:p.originCity||p.city||state.selectedCity,authorized:p.whatsappOptIn,status:p.whatsappOptIn?"aguardando_envio_automatico":"cancelado",updatedAt:Date.now()}});}catch(e){}
    avisarAdmin("WhatsApp autorizado",nome(p)+(p.whatsappOptIn?" autorizou aviso no WhatsApp quando estiver pronto.":" cancelou o aviso no WhatsApp."),"whatsapp-optin:"+p.id+":"+Date.now());
    showToast(p.whatsappOptIn?"Autorizado. Estamos preparando o aviso no WhatsApp.":"Aviso no WhatsApp desmarcado.");
  };

  /* Mensagem para anunciante: 5 XP, sem contar a propria publicacao */
  document.addEventListener("click",function(ev){
    var b=ev.target&&ev.target.closest?ev.target.closest("button[onclick]"):null;if(!b)return;
    var oc=b.getAttribute("onclick")||"";
    if(!/portalOrderAd|portalOrderStory|portalDiaContact|portalRentalContact|portalSonhoContact|portalBocaContact|initiateProtectedAdvertiserContact/.test(oc))return;
    var p=state.currentParticipant;if(!elegivel(p))return;
    var m=oc.match(/['"]([^'"]+)['"]/);var adId=m?m[1]:"contato";
    var ad=(state.ads||[]).find(function(a){return a.id===adId;});
    if(ad&&ad.authorId===p.id)return;
    ganhar(p,5,"Mensagem para anunciante"+(ad&&ad.title?": "+ad.title:""),"mensagem:"+adId+":"+diaChave());
  },true);

  /* Avaliar empresa: 25 XP na primeira avaliacao daquela empresa */
  function ligarAvaliacao(){
    if(!window.portalRateCompany||window.portalRateCompany._xp21)return;
    var original=window.portalRateCompany;
    window.portalRateCompany=function(companyId,stars){
      var p=state.currentParticipant;
      var ja=(window.portalRatings||[]).some(function(r){return r.companyId===companyId&&p&&r.userId===p.id&&r.stars>0;});
      var r=original.apply(this,arguments);
      if(p&&!ja&&elegivel(p))ganhar(p,25,"Avaliação válida de empresa","avaliacao:"+companyId);
      return r;
    };window.portalRateCompany._xp21=true;
  }

  /* 15 dias sem logar perde 500 XP por periodo completo */
  window.portalApplyInactivityXp21=function(p,agora){
    if(!elegivel(p))return 0;
    agora=Number(agora||Date.now());
    var base=Number(p.lastXpInactivityPenaltyAt||p.lastLoginAt||p.createdAt||0);
    if(!base){p.lastLoginAt=agora;return 0;}
    var periodos=Math.floor((agora-base)/(15*864e5));
    if(periodos<1)return 0;
    var fim=base+periodos*15*864e5;
    var tirou=tirarXp(p,500*periodos,"15 dias sem entrar no Portal","inatividade:"+fim);
    p.lastXpInactivityPenaltyAt=fim;salvar(p);
    avisarAdmin("XP por inatividade",nome(p)+" ficou 15 dias ou mais sem entrar e perdeu "+tirou+" XP.","inatividade:"+p.id+":"+fim);
    return tirou;
  };
  function registrarEntrada(){
    var p=state.currentParticipant;if(!p)return;
    window.portalApplyInactivityXp21(p,Date.now());
    p.lastLoginAt=Date.now();salvar(p);
  }

  /* Aniversario e tudo que acontece: aviso interno para administracao */
  function conferirAniversarios(){
    var hojeMMDD=diaChave().slice(5),ano=new Date().getFullYear();
    (state.participants||[]).forEach(function(p){
      if(p.birthdayDayMonth===hojeMMDD&&!p.emLuto)
        avisarAdmin("Aniversário hoje 🎂",nome(p)+" faz aniversário hoje ("+hojeMMDD.split("-").reverse().join("/")+") — "+(p.originCity||p.city||"")+".","aniversario:"+ano+":"+p.id);
    });
  }
  window.portalCheckBirthdaysAdmin21=conferirAniversarios;
  function ligarAvisosAdmin(){
    if(typeof pushNotification!=="function"||pushNotification._admin21)return;
    var original=pushNotification;
    window.pushNotification=function(tipo,titulo,detalhe,alvo,link){
      var r=original.apply(this,arguments);
      if(alvo!=="admin")avisarAdmin(titulo||tipo||"Aconteceu no Portal",(tipo?tipo+" — ":"")+(detalhe||""),"aconteceu:"+(tipo||"")+":"+(titulo||"")+":"+diaChave()+":"+Math.floor(Date.now()/60000));
      return r;
    };window.pushNotification._admin21=true;
  }

  /* Como funciona o XP, com as regras novas */
  window.renderXpHowItWorks=function(){
    var box=document.getElementById("xp-how-it-works");if(!box)return;
    var linhas=[["Mensagem para anunciante",5],["Compra pelo Portal (1 por dia)",20],["Compartilhar em grupo do WhatsApp (até 5 por dia, sem repetir grupo)",50],["Compartilhar no status do WhatsApp (1 por dia)",100],["Compartilhar no Instagram marcando @portalbr367 (confirma no Portal, Administradora confere)",500],["Pessoa se cadastrou pelo seu link",100],["Brincadeira, quiz ou desafio",15],["Publicar anúncio ou evento aprovado",40],["Avaliar empresa",25],["Ajudar alguém pelo Portal (1 por dia)",15]];
    box.innerHTML='<div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-3 text-xs"><h4 class="font-display font-bold text-sm text-charcoal-900">Como funciona o XP</h4>'
      +'<p>Só quem tem cadastro ganha XP. Conta CEO/Equipe e quem marcou “Não quero ganhar XP” ficam fora do ranking. Curtir não dá XP.</p>'
      +'<ul class="space-y-1">'+linhas.map(function(l){return '<li class="flex justify-between gap-2"><span>'+esc(l[0])+'</span><strong class="text-terracotta-600">+'+l[1]+' XP</strong></li>';}).join("")+'</ul>'
      +'<p class="text-[11px] text-charcoal-800/75">O Portal não consegue ver grupo nem status do WhatsApp: a pessoa confirma em Minha Conta. Grupo repetido não conta. Mentira, spam ou fraude perde XP. Ficar 15 dias sem entrar perde 500 XP, e perde de novo a cada novo período de 15 dias sem entrar.</p>'
      +'<p><button type="button" onclick="switchRankingsModuleTab(\'regulamento_xp\');document.getElementById(\'rankings-melhor-mes\').scrollIntoView({behavior:\'smooth\',block:\'start\'})" class="px-3 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Ler o Regulamento do XP</button></p>'
      +'<p class="text-[11px] text-charcoal-800/75">Melhor do Mês: Comerciante, Empresa, Serviço, Pessoa Destaque, Cidade, Evento, Foto e Receita. Quem vence ganha figurinha no perfil, coleciona no álbum da cidade e, completando o álbum, vira Destaque do Portal.</p></div>';
  };

  /* Admin: avisos, aniversario, tirar XP e vencedor/figurinha */
  function opcoesParticipantes(){
    return (state.participants||[]).filter(function(p){return !p.isCEO&&p.role!=="ceo_equipe";}).map(function(p){return '<option value="'+esc(p.id)+'">'+esc(nome(p))+' — '+esc(p.originCity||p.city||"")+'</option>';}).join("");
  }
  function caixaAdmin(){
    var avisos=(state.notifications||[]).filter(function(n){return n.targetUserId==="admin";}).slice(0,20);
    var hojeMMDD=diaChave().slice(5);
    var aniversariantes=(state.participants||[]).filter(function(p){return p.birthdayDayMonth===hojeMMDD&&!p.emLuto;});
    return '<div id="xp-admin-21-12" class="bg-white border border-sand-300 rounded-2xl p-4 space-y-4 mt-4">'
      +'<h3 class="font-display font-bold text-sm">Avisos para você, XP e Melhor do Mês</h3>'
      +'<p class="text-[11px] text-charcoal-800/75">Aniversário e tudo que acontece no Portal cai aqui para a administração. Aviso no WhatsApp está em preparação e só para quem autorizar; ainda não prometemos envio.</p>'
      +'<div><strong>🎂 Aniversariantes de hoje ('+aniversariantes.length+')</strong>'+(aniversariantes.length?aniversariantes.map(function(p){return '<p class="text-[11px]">'+esc(nome(p))+' — '+esc(p.originCity||p.city||"")+'</p>';}).join(""):'<p class="text-[11px] text-charcoal-800/70">Nenhum aniversário informado para hoje.</p>')+'</div>'
      +'<div><strong>🔔 Últimos avisos ('+avisos.length+')</strong>'+(avisos.length?avisos.map(function(n){return '<p class="text-[11px] border-b border-sand-200/70 pb-1"><strong>'+esc(n.title)+'</strong> — '+esc(n.detail)+'<span class="block text-charcoal-800/60">'+new Date(Number(n.createdAt)).toLocaleString("pt-BR")+'</span></p>';}).join(""):'<p class="text-[11px] text-charcoal-800/70">Nenhum aviso novo ainda.</p>')+'</div>'
      +'<div class="space-y-2"><strong>Tirar XP por mentira, spam ou fraude</strong>'
      +'<select id="adm-xp-participante" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">'+opcoesParticipantes()+'</select>'
      +'<div class="grid grid-cols-2 gap-2"><select id="adm-xp-motivo" class="px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl"><option>Mentira</option><option>Spam</option><option>Fraude</option></select>'
      +'<input id="adm-xp-pontos" type="number" min="1" step="1" value="100" class="px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      +'<button type="button" onclick="portalAdminDeductXp21()" class="px-4 py-2 rounded-xl bg-red-600 text-white font-bold">Tirar XP</button></div>'
      +'<div class="space-y-2"><strong>Melhor do Mês: escolher vencedor e dar figurinha</strong>'
      +'<select id="adm-bm-categoria" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">'+CATS.map(function(c){return '<option value="'+c[0]+'">'+c[2]+' '+esc(c[1])+'</option>';}).join("")+'</select>'
      +'<select id="adm-bm-participante" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">'+opcoesParticipantes()+'</select>'
      +'<button type="button" onclick="portalAdminSaveBestWinner21()" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar vencedor e figurinha</button>'
      +'<p class="text-[11px] text-charcoal-800/70">A figurinha entra no álbum da cidade da pessoa. Completando as 8, ela vira Destaque do Portal.</p></div></div>';
  }
  window.portalAdminDeductXp21=function(){
    if(!state.isAdmin)return;
    var id=(document.getElementById("adm-xp-participante")||{}).value;
    var motivo=(document.getElementById("adm-xp-motivo")||{}).value||"Mentira";
    var pontos=Number((document.getElementById("adm-xp-pontos")||{}).value||0);
    var p=(state.participants||[]).find(function(u){return u.id===id;});
    if(!p||pontos<1){showToast("Escolha a pessoa e quantos XP tirar.","error");return;}
    if(!confirm("Tirar "+pontos+" XP de "+nome(p)+" por "+motivo.toLowerCase()+"?"))return;
    var tirou=tirarXp(p,pontos,"Perdeu XP: "+motivo.toLowerCase(),"penalidade:"+Date.now());
    if(window.logAdminAction)logAdminAction("Tirar XP",nome(p)+" perdeu "+tirou+" XP por "+motivo.toLowerCase()+".");
    avisarAdmin("XP retirado",nome(p)+" perdeu "+tirou+" XP por "+motivo.toLowerCase()+".","penalidade-admin:"+Date.now());
    showToast("Tirados "+tirou+" XP de "+nome(p)+".");
    if(window.renderAdminCentralModule)renderAdminCentralModule();
  };
  window.portalAdminSaveBestWinner21=function(){
    if(!state.isAdmin)return;
    var catKey=(document.getElementById("adm-bm-categoria")||{}).value;
    var id=(document.getElementById("adm-bm-participante")||{}).value;
    var cat=CATS.find(function(c){return c[0]===catKey;});
    var p=(state.participants||[]).find(function(u){return u.id===id;});
    if(!cat||!p){showToast("Escolha categoria e pessoa.","error");return;}
    var cidade=p.originCity||p.city||state.selectedCity;
    var mes=(state.bestOfMonth&&state.bestOfMonth.referenceMonth)||"Mês atual";
    if(!state.bestOfMonth)state.bestOfMonth={referenceMonth:mes,winners:{}};
    if(!state.bestOfMonth.winners)state.bestOfMonth.winners={};
    state.bestOfMonth.winners[catKey]={participantId:p.id,participantName:nome(p),city:cidade,month:mes,category:cat[1]};
    if(!Array.isArray(p.portalStickers))p.portalStickers=[];
    if(!p.portalStickers.some(function(f){return f.category===catKey&&f.city===cidade&&f.month===mes;}))
      p.portalStickers.push({category:catKey,title:cat[1],icon:cat[2],city:cidade,month:mes,createdAt:Date.now()});
    var completas=albumCompleto(p);
    if(completas.length){p.portalDestaqueAlbum=completas;avisarAdmin("Álbum completo ⭐",nome(p)+" completou o álbum de "+completas.join(", ")+" e virou Destaque do Portal.","album-completo:"+p.id+":"+completas.join("|"));}
    salvar(p);
    if(window.logAdminAction)logAdminAction("Melhor do Mês",cat[1]+": "+nome(p)+" ("+cidade+"), figurinha entregue.");
    avisarAdmin("Melhor do Mês",cat[1]+" de "+mes+": "+nome(p)+" ("+cidade+").","melhor-mes:"+catKey+":"+mes+":"+p.id);
    if(window.renderBestOfMonthSection)renderBestOfMonthSection();
    if(window.renderAdminCentralModule)renderAdminCentralModule();
    showToast("Vencedor salvo e figurinha entregue para "+nome(p)+".");
  };
  function ligarAdmin(){
    if(typeof renderAdminCentralModule!=="function"||renderAdminCentralModule._xp21)return;
    var original=renderAdminCentralModule;
    window.renderAdminCentralModule=function(){
      var r=original.apply(this,arguments);
      try{
        var ws=document.getElementById("admin-central-workspace");
        if(ws&&state.isAdmin&&!document.getElementById("xp-admin-21-12")){
          var div=document.createElement("div");div.innerHTML=caixaAdmin();ws.appendChild(div.firstChild);
        }
      }catch(e){}
      return r;
    };window.renderAdminCentralModule._xp21=true;
  }

  function iniciar(){
    ligarAvaliacao();ligarAvisosAdmin();ligarAdmin();registrarEntrada();conferirAniversarios();
    try{window.renderXpHowItWorks();}catch(e){}
    try{if(window.renderBestOfMonthSection)renderBestOfMonthSection();}catch(e){}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();
  window.addEventListener("load",iniciar);
  setTimeout(iniciar,1500);
  setInterval(conferirAniversarios,3600000);
})();

;
window.portalConquistarFigurinha=function(nome){var d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(23,43,69,.82);color:#F5EFE6;text-align:center;padding:24px';d.innerHTML='<div style="background:#526B50;border:3px solid #C5A45B;border-radius:24px;padding:28px;max-width:340px"><div style="font-size:54px">🏅</div><h2>Você conquistou!</h2><p>'+nome+'</p><button style="background:#C5A45B;color:#172B45;border:0;border-radius:999px;padding:12px 22px;font-weight:800">Guardar no álbum</button></div>';d.querySelector('button').onclick=function(){d.remove()};document.body.appendChild(d)};
;

/* ADMINISTRADORA-21-12: nome visivel da dona vira Administradora.
   Nao altera razao social/legal, e-mail, login, senha nem pagamento. */
(function () {
  function ajustar(p) {
    if (!p || !(p.isCEO || p.id === "ceo-adellia")) return;
    if (/adellia|adéllia/i.test(String(p.firstName || "") + " " + String(p.lastName || ""))) {
      p.firstName = "Administradora"; p.lastName = "";
    }
    if (!p.commercialName || /adellia|adéllia|CEO Portal/i.test(String(p.commercialName))) {
      p.commercialName = "Administradora";
    }
  }
  function rodar() {
    try {
      var lista = (typeof state !== "undefined" && state.participants) || [];
      lista.forEach(ajustar);
      if (typeof state !== "undefined") ajustar(state.currentParticipant);
    } catch (e) {}
    limparTela(document.body);
  }
  /* Nome antigo vindo de anuncio/story/comentario/aviso ja salvo tambem
     vira Administradora na tela. Fora da parte legal e de campos. */
  var RE_NOME = /\bAdellia Pinheiro Sena\b|\bAdellia Sena\b|\bAdéllia Sena\b|\bAdéllia\b|\bAdellia\b/g;
  function foraDaLimpeza(no) {
    var el = no && (no.nodeType === 1 ? no : no.parentElement);
    return !el || !!el.closest("#institucional-lgpd, #portal-responsavel-rodape, script, style, input, textarea, select, option");
  }
  function limparTexto(v) { return String(v).replace(RE_NOME, "Administradora"); }
  function limparTela(raiz) {
    if (!raiz || foraDaLimpeza(raiz)) return;
    try {
      var walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT);
      var nos = [], no;
      while ((no = walker.nextNode())) nos.push(no);
      nos.forEach(function (n) {
        if (!foraDaLimpeza(n) && /adellia|adéllia/i.test(n.nodeValue)) n.nodeValue = limparTexto(n.nodeValue);
      });
      var els = raiz.querySelectorAll ? raiz.querySelectorAll("[alt],[title],[aria-label]") : [];
      els.forEach(function (el) {
        if (foraDaLimpeza(el)) return;
        ["alt", "title", "aria-label"].forEach(function (a) {
          var v = el.getAttribute(a);
          if (v && /adellia|adéllia/i.test(v)) el.setAttribute(a, limparTexto(v));
        });
      });
    } catch (e) {}
  }
  var observador = null;
  function observar() {
    if (observador || !document.body || !window.MutationObserver) return;
    observador = new MutationObserver(function (muts) {
      observador.disconnect();
      muts.forEach(function (m) {
        if (m.type === "characterData") limparTela(m.target.parentElement || document.body);
        (m.addedNodes || []).forEach(function (n) {
          limparTela(n.nodeType === 1 ? n : (n.parentElement || document.body));
        });
      });
      observador.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
    observador.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  rodar(); observar();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { rodar(); observar(); });
  window.addEventListener("load", function () { rodar(); observar(); });
  setTimeout(rodar, 800); setTimeout(rodar, 2500); setInterval(rodar, 5000);
})();

;

(function () {
  "use strict";
  /* 1) Abrir sempre na primeira tela. Âncora intencional (#secao
        que existe) e ?evento= abrem no lugar certo. Se a pessoa
        já tocou/rolou, não puxa de volta. */
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  var mexeu = false;
  ["pointerdown", "touchstart", "wheel", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { mexeu = true; }, { passive: true, once: true });
  });
  function ancoraIntencional() {
    if (/[?&]evento=/.test(location.search)) return true;
    if (location.hash && location.hash.length > 1) {
      try { return !!document.getElementById(decodeURIComponent(location.hash.slice(1))); }
      catch (e) { return false; }
    }
    return false;
  }
  function abrirCerto() {
    if (mexeu) return;
    var modal = document.getElementById("participant-auth-modal");
    if (modal && !modal.classList.contains("hidden")) return;
    if (ancoraIntencional()) {
      if (location.hash) {
        var alvo = null;
        try { alvo = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) {}
        if (alvo && alvo.scrollIntoView) alvo.scrollIntoView();
      }
      return;
    }
    window.scrollTo(0, 0);
  }
  abrirCerto();
  document.addEventListener("DOMContentLoaded", abrirCerto);
  [350, 900].forEach(function (ms) { setTimeout(abrirCerto, ms); });
  /* apaga a rolagem guardada antiga pra não voltar pro fundo */
  try {
    var k = "PORTAL_BR367_MANTER_LUGAR_V1";
    var d = JSON.parse(localStorage.getItem(k) || "null");
    if (d) { d.scrollY = 0; localStorage.setItem(k, JSON.stringify(d)); }
  } catch (e) {}

  /* 5) âncoras sem alvo ganham destino nas seções que já existem */
  [["grupo-cidade", "quadro-avisos"], ["grupo-festas", "agenda-eventos"],
   ["grupo-conheca", "conheca-cidade"], ["pausa-cafe", "receita-versiculo"]
  ].forEach(function (par) {
    if (!document.getElementById(par[0])) {
      var alvo = document.getElementById(par[1]);
      if (alvo) { var a = document.createElement("span"); a.id = par[0]; alvo.insertBefore(a, alvo.firstChild); }
    }
  });
  /* 5) botão só de ícone ganha nome */
  document.querySelectorAll("button").forEach(function (b) {
    if (b.textContent.trim() || b.getAttribute("aria-label")) return;
    var ic = b.querySelector("i");
    var cls = ic ? ic.className : "";
    b.setAttribute("aria-label",
      /xmark|times/.test(cls) ? "Fechar" :
      /chevron-left|arrow-left/.test(cls) ? "Voltar" :
      /chevron-right|arrow-right/.test(cls) ? "Avançar" :
      /magnifying|search/.test(cls) ? "Buscar" : "Botão");
  });

  /* 4) Lista de compras aberta na página */
  var sec = document.getElementById("lista-compras-abaixo-receita");
  if (sec && !document.getElementById("lista-aberta-21-12")) {
    var caixa = document.createElement("div");
    caixa.id = "lista-aberta-21-12";
    caixa.className = "clay-card border border-sand-300 rounded-3xl p-4 sm:p-6 shadow-sm mt-3";
    caixa.innerHTML =
      '<p class="text-sm font-extrabold">✏️ Sua lista aberta aqui</p>' +
      '<p class="text-xs mt-1">Escreva, marque o que já pegou. Fica guardada neste aparelho, só você vê.</p>' +
      '<div class="flex gap-2 mt-3">' +
      '<input id="lista-aberta-item" type="text" placeholder="Ex.: arroz, feijão, sabão" ' +
      'class="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-sand-300 text-sm" autocomplete="off">' +
      '<button type="button" id="lista-aberta-add" class="px-4 py-2.5 rounded-xl text-white text-sm font-extrabold shrink-0" style="background:#526B50">Adicionar</button></div>' +
      '<ul id="lista-aberta-itens" class="mt-3 space-y-2 text-sm"></ul>' +
      '<p id="lista-aberta-vazia" class="text-xs mt-2">Nada anotado ainda. Escreva o primeiro item aqui em cima.</p>' +
      '<button type="button" id="lista-aberta-salvar" class="mt-3 px-4 py-2.5 rounded-xl text-white text-sm font-extrabold" style="background:#315B47">💾 Salvar minha lista</button>';
    sec.appendChild(caixa);
    var CHAVE = "PORTAL_BR367_LISTA_ABERTA_V1";
    var itens = [];
    try { itens = JSON.parse(localStorage.getItem(CHAVE) || "[]"); } catch (e) {}
    if (!Array.isArray(itens)) itens = [];
    function guardar() {
      try {
        localStorage.setItem(CHAVE, JSON.stringify(itens));
        return true;
      } catch (e) {
        return false;
      }
    }
    function desenhar() {
      var ul = document.getElementById("lista-aberta-itens");
      var vazia = document.getElementById("lista-aberta-vazia");
      ul.innerHTML = "";
      vazia.style.display = itens.length ? "none" : "";
      itens.forEach(function (it, i) {
        var li = document.createElement("li");
        li.className = "flex items-center gap-2";
        var cb = document.createElement("input");
        cb.type = "checkbox"; cb.checked = !!it.feito;
        cb.setAttribute("aria-label", "Marcar " + it.nome);
        cb.onchange = function () { itens[i].feito = cb.checked; guardar(); desenhar(); };
        var span = document.createElement("span");
        span.textContent = it.nome;
        span.className = "flex-1 min-w-0";
        if (it.feito) span.style.textDecoration = "line-through";
        var x = document.createElement("button");
        x.type = "button"; x.textContent = "Tirar";
        x.className = "text-xs font-bold underline shrink-0";
        x.onclick = function () { itens.splice(i, 1); guardar(); desenhar(); };
        li.appendChild(cb); li.appendChild(span); li.appendChild(x);
        ul.appendChild(li);
      });
    }
    function adicionar() {
      var inp = document.getElementById("lista-aberta-item");
      var nome = (inp.value || "").trim();
      if (!nome) return;
      itens.push({ nome: nome.slice(0, 80), feito: false });
      inp.value = ""; guardar(); desenhar();
    }
    document.getElementById("lista-aberta-add").onclick = adicionar;
    document.getElementById("lista-aberta-salvar").onclick = function () {
      if (guardar()) showToast("Sua lista foi salva neste aparelho.");
      else showToast("Não foi possível salvar a lista neste aparelho.", "error");
    };
    document.getElementById("lista-aberta-item").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); adicionar(); }
    });
    desenhar();
  }

  /* 3) Contribuição Pix ou cartão pela cobrança do Portal */
  var valorEscolhido = 0;
  var escolherAntes = window.portalEscolherContribuicao;
  window.portalEscolherContribuicao = function (valor, botao) {
    valorEscolhido = valor;
    var outro = document.getElementById("contribuir-outro-valor");
    if (outro) outro.hidden = valor !== 0;
    if (escolherAntes) escolherAntes(valor, botao);
    var texto = document.getElementById("contribuir-portal-escolha");
    if (texto && valor === 0) texto.textContent = "Outro valor: escreva quanto quer e toque em Contribuir agora — Pix ou cartão.";
  };
  window.portalContribuirAgora = async function () {
    var valor = valorEscolhido;
    if (!valor) {
      var inp = document.getElementById("contribuir-valor-livre");
      valor = inp ? Number(inp.value || 0) : 0;
    }
    if (!valor || valor < 1 || valor > 1000) {
      if (window.showToast) showToast("Escolha um valor de R$ 1 até R$ 1.000 pra contribuir.", "error");
      var outro = document.getElementById("contribuir-outro-valor");
      if (outro) outro.hidden = false;
      return;
    }
    var p = (window.state && state.currentParticipant) || null;
    var pid = (p && p.id) ? String(p.id) : "";
    if (!pid) {
      try {
        pid = localStorage.getItem("PORTAL_BR367_CONVIDADO_ID") || "";
        if (!pid || pid.indexOf("convidado-") !== 0) {
          pid = "convidado-" + ((window.crypto && crypto.randomUUID) ? crypto.randomUUID() : (Date.now() + "-" + Math.random().toString(36).slice(2, 10)));
          localStorage.setItem("PORTAL_BR367_CONVIDADO_ID", pid);
        }
      } catch (e) { pid = "convidado-" + Date.now(); }
    }
    try {
      if (window.showToast) showToast("Abrindo Pix ou cartão pra contribuir...");
      var res = await fetch("https://mqiiveyopiljnknikdgn.supabase.co/functions/v1/portal-criar-cobranca", {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: "sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq", Authorization: "Bearer sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq" },
        body: JSON.stringify({
          area: "contribuicao", valor: valor,
          participantId: pid,
          participantName: (p && p.id) ? ((p.firstName || "") + " " + (p.lastName || "")).trim() : "Visitante",
          city: (window.state && state.selectedCity) || "",
          email: (p && p.id) ? (p.email || "") : "", phone: (p && p.id) ? (p.phoneDigits || "") : ""
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (!res.ok || !data.url) throw new Error(data.error || "sem link");
      location.href = data.url;
    } catch (e) {
      if (window.showToast) showToast("Pix ainda ligando. Use o link de cartão aqui embaixo ou tente de novo em instantes.", "error");
    }
  };
})();

;

/* REGULAMENTO-XP-21-12: terceira aba em Rankings, sem mexer no XP combinado */
(function () {
  function classeBotao(ativo, corAtiva) {
    return "px-4 py-2.5 rounded-xl text-xs font-bold " + (ativo ? corAtiva + " text-white" : "bg-white/15 hover:bg-white/25 text-white transition");
  }
  window.switchRankingsModuleTab = function (tab) {
    var paineis = {
      rankings: document.getElementById("rm-panel-rankings"),
      best_month: document.getElementById("rm-panel-bestmonth"),
      regulamento_xp: document.getElementById("rm-panel-regulamento-xp")
    };
    var botoes = {
      rankings: document.getElementById("rm-subtab-rankings-btn"),
      best_month: document.getElementById("rm-subtab-bestmonth-btn"),
      regulamento_xp: document.getElementById("rm-subtab-regulamento-xp-btn")
    };
    if (!paineis[tab]) tab = "rankings";
    Object.keys(paineis).forEach(function (chave) {
      if (paineis[chave]) paineis[chave].classList.toggle("hidden", chave !== tab);
    });
    if (botoes.rankings) botoes.rankings.className = classeBotao(tab === "rankings", "bg-terracotta-500");
    if (botoes.best_month) botoes.best_month.className = classeBotao(tab === "best_month", "bg-ochre-600");
    if (botoes.regulamento_xp) botoes.regulamento_xp.className = classeBotao(tab === "regulamento_xp", "bg-ochre-600");
  };
  if (window.location.hash === "#regulamento-xp") {
    window.switchRankingsModuleTab("regulamento_xp");
  }
})();

;

/* PORTAL-LOGIN-SEGURO-25-12: Supabase Auth em paralelo ao login antigo.
   Novos cadastros e e-mail usam Auth. @/WhatsApp e contas antigas seguem
   no caminho antigo até o teste/zero de 04/01. Admin só pelo servidor. */
(function(){
"use strict";
var URL_BASE="https://mqiiveyopiljnknikdgn.supabase.co";
var KEY="sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq";
var CEO_EMAIL="portalbr367@gmail.com";
var SESSION_KEY="PORTAL_BR367_AUTH_SESSION_V1";
var COMPANY=["loja_empresa","profissional_autonomo","prestador_servicos","corretor_imobiliaria","loja_veiculos","parceiro"];
function $(id){return document.getElementById(id)}
function toast(m,e){if(window.showToast)showToast(m,e?"error":undefined)}
function emailOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v||"").trim().toLowerCase())}
function digits(v){return String(v||"").replace(/\D/g,"")}
function session(){try{return JSON.parse(localStorage.getItem(SESSION_KEY)||sessionStorage.getItem(SESSION_KEY)||"null")}catch(e){return null}}
function saveSession(s,remember){try{var t=JSON.stringify(s);if(remember===false){sessionStorage.setItem(SESSION_KEY,t);localStorage.removeItem(SESSION_KEY)}else{localStorage.setItem(SESSION_KEY,t);sessionStorage.removeItem(SESSION_KEY)}}catch(e){}}
function clearSession(){try{localStorage.removeItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY)}catch(e){}}
async function req(path,opt){
 opt=opt||{};var s=session();
 var headers=Object.assign({apikey:KEY,"Content-Type":"application/json"},opt.headers||{});
 if(opt.auth&&s&&s.access_token)headers.Authorization="Bearer "+s.access_token;
 var r=await fetch(URL_BASE+path,{method:opt.method||"GET",headers:headers,body:opt.body?JSON.stringify(opt.body):undefined});
 var data=await r.json().catch(function(){return null});
 if(!r.ok){var err=new Error((data&&(data.msg||data.message||data.error_description||data.error))||"Não deu certo agora.");err.status=r.status;err.data=data;throw err}
 return data;
}
async function refreshIfNeeded(){
 var s=session();if(!s||!s.refresh_token)return s;
 if(s.expires_at&&Date.now()<s.expires_at*1000-60000)return s;
 var n=await req("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:s.refresh_token}});
 saveSession(n,!!localStorage.getItem(SESSION_KEY));return n;
}
async function authUser(){await refreshIfNeeded();return req("/auth/v1/user",{auth:true})}
async function edge(action,body,auth){
 return req("/functions/v1/portal-seguranca",{method:"POST",auth:auth!==false,body:Object.assign({action:action},body||{})});
}
function metaOf(user){return (user&&user.user_metadata)||{}}
function profilePayload(user){
 var m=metaOf(user),role=String(m.portal_role||"usuario_comum");
 var company=COMPANY.indexOf(role)>=0;
 return {
  private:{user_id:user.id,email:String(user.email||"").toLowerCase(),whatsapp:digits(m.whatsapp)||null,
   gender:["feminino","masculino","nao_dizer"].indexOf(m.gender)>=0?m.gender:null,
   account_type:company?"empresa":"usuario_comum",status:"ativo"},
  public:{user_id:user.id,display_name:String(m.display_name||m.commercial_name||"Morador do Vale").slice(0,120),
   username:company?null:(String(m.username||"").replace(/^@/,"").toLowerCase()||null),
   city:String(m.city||"Turmalina").slice(0,120),neighborhood:m.neighborhood||null,
   account_type:company?"empresa":"usuario_comum",xp:0,is_public:true}
 };
}
async function ensureProfile(user){
 try{var r=await edge("ensure_profile",{});if(r&&r.profile)return r.profile}catch(e){
  if(e.status===409)throw e;
  /* Edge ainda não publicada: RLS permite criar só o próprio perfil. */
 }
 var p=profilePayload(user);
 await req("/rest/v1/profiles_private?on_conflict=user_id",{method:"POST",auth:true,headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:p.private});
 await req("/rest/v1/profiles_public?on_conflict=user_id",{method:"POST",auth:true,headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:p.public});
 return fetchProfile(user);
}
async function fetchProfile(user){
 var priv=await req("/rest/v1/profiles_private?user_id=eq."+encodeURIComponent(user.id)+"&select=user_id,email,whatsapp,gender,account_type,status",{auth:true});
 var pub=await req("/rest/v1/profiles_public?user_id=eq."+encodeURIComponent(user.id)+"&select=user_id,display_name,username,city,neighborhood,avatar_url,account_type,xp,nao_quer_xp,is_public",{auth:true});
 return {private:Array.isArray(priv)?priv[0]:null,public:Array.isArray(pub)?pub[0]:null};
}
function participantFrom(user,profile){
 var m=metaOf(user),pub=(profile&&profile.public)||{},priv=(profile&&profile.private)||{};
 var roleServer=(user.app_metadata&&user.app_metadata.portal_role)||"usuario";
 var ceo=roleServer==="ceo"||String(user.email||"").toLowerCase()===CEO_EMAIL&&roleServer==="ceo";
 var name=ceo?"Administradora":String(pub.display_name||m.display_name||"Morador do Vale");
 var parts=name.split(/\s+/);
 return {id:user.id,authUserId:user.id,secureAuth:true,firstName:parts[0]||name,lastName:parts.slice(1).join(" "),
  commercialName:ceo?"Administradora":(m.commercial_name||""),username:pub.username||m.username||"",
  email:user.email||priv.email||"",whatsapp:priv.whatsapp||m.whatsapp||"",phoneDigits:digits(priv.whatsapp||m.whatsapp),
  city:pub.city||m.city||state.selectedCity,originCity:pub.city||m.city||state.selectedCity,
  neighborhood:pub.neighborhood||m.neighborhood||"",gender:priv.gender||m.gender||"",
  birthdayDayMonth:m.birthday_day_month||"",birthdayAdult:!!m.birthday_adult,birthdayOptIn:!!m.birthday_optin,
  role:ceo?"ceo_equipe":(m.portal_role||"usuario_comum"),accountType:pub.account_type||priv.account_type||"usuario_comum",
  serviceCities:Array.isArray(m.service_cities)?m.service_cities:[pub.city||m.city||state.selectedCity],
  companyAddress:m.company_address||"",xp:ceo?0:Number(pub.xp||0),xpHistory:[],naoQuerXp:ceo||!!pub.nao_quer_xp,
  credits:0,creditHistory:[],followers:[],avatarUrl:pub.avatar_url||"",verified:ceo,status:priv.status||"ativo",
  isCEO:ceo,portalRole:roleServer,createdAt:Date.parse(user.created_at||"")||Date.now()};
}
function enter(user,profile,admin){
 var p=participantFrom(user,profile);
 if(p.status==="suspenso"||p.status==="desativado")throw new Error("Conta suspensa ou desativada. Fale com a administração.");
 var old=state.participants.findIndex(function(x){return x.id===p.id});
 if(old>=0)state.participants[old]=Object.assign({},state.participants[old],p);else state.participants.push(p);
 state.currentParticipant=p;
 state.isAdmin=!!admin&&["ceo","admin"].indexOf(p.portalRole)>=0;
 if(window.saveState)saveState();
 if(window.updateParticipantTopbarUI)updateParticipantTopbarUI();
 if(window.updateAdminHeaderLabels)updateAdminHeaderLabels();
 if(window.closeModal){closeModal("participant-auth-modal");closeModal("admin-login-modal")}
 if(window.renderAllPortalSections)renderAllPortalSections();
 return p;
}
async function loginEmail(email,password,remember){
 var s=await req("/auth/v1/token?grant_type=password",{method:"POST",body:{email:email,password:password}});
 saveSession(s,remember);
 var user=await authUser();
 var profile=await ensureProfile(user);
 return {user:user,profile:profile,participant:enter(user,profile,false)};
}
function formValue(id){var e=$(id);return e?e.value.trim():""}
async function registerSecure(){
 var first=formValue("reg-first-name"),last=formValue("reg-last-name"),whatsapp=formValue("reg-whatsapp");
 var email=formValue("reg-email").toLowerCase(),password=$("reg-password")?$("reg-password").value:"";
 var city=formValue("reg-city"),role=formValue("reg-role")||"usuario_comum";
 var company=COMPANY.indexOf(role)>=0;
 var username=company?"":(window.portalNormalizeUsername?portalNormalizeUsername(formValue("reg-username")):formValue("reg-username").replace(/^@/,"").toLowerCase());
 var commercial=company?formValue("reg-company-name"):"";
 if(!first||!last||!emailOk(email)||password.length<8||!/[A-Za-zÀ-ÿ]/.test(password)||!/[0-9]/.test(password))
  throw new Error("Confira nome, e-mail e senha com pelo menos 8 caracteres, letra e número.");
 if(window.portalValidWhatsApp&&!portalValidWhatsApp(whatsapp))throw new Error("Informe um WhatsApp válido com DDD.");
 if(!company&&window.portalValidUsername&&!portalValidUsername(username))throw new Error(window.portalUsernameError?portalUsernameError(username):"Confira seu @.");
 if(company&&commercial.length<2)throw new Error("Coloque o nome da empresa.");
 if(role==="parceiro"&&window.portalCheckPartnershipNumber){
  var check=await portalCheckPartnershipNumber(formValue("reg-partnership-number"));
  if(!check.ok)throw new Error(check.msg);
 }
 try{
  var avail=await edge("check_profile_availability",{username:username,whatsapp:digits(whatsapp)},false);
  if(avail&&avail.username_taken)throw new Error("Esse @ já foi cadastrado, escolha outro.");
  if(avail&&avail.whatsapp_taken)throw new Error("Esse WhatsApp já está cadastrado. Entre ou recupere sua conta.");
 }catch(e){if(e.status===409||/cadastrado|escolha outro/.test(e.message))throw e}
 var birthRaw=formValue("reg-birthdate"),birth=window.portalBirthdayFromDate?portalBirthdayFromDate(birthRaw):null;
 var metadata={display_name:(first+" "+last).trim(),commercial_name:commercial,username:username,whatsapp:digits(whatsapp),
  city:city,neighborhood:window.portalRegistrationNeighborhood?portalRegistrationNeighborhood():formValue("reg-neighborhood"),
  gender:formValue("reg-gender")||"nao_dizer",portal_role:role,company_address:company?formValue("reg-company-address"):"",
  service_cities:company&&window.portalSelectedCities?portalSelectedCities("reg-service-cities"):[city],
  birthday_day_month:birth?birth.dayMonth:"",birthday_adult:!!(birth&&birth.adult),
  birthday_optin:!!($("reg-birthday-optin")&&$("reg-birthday-optin").checked&&birth&&birth.adult),
  referral_code:formValue("reg-referral-code"),terms_accepted_at:new Date().toISOString()};
 var data=await req("/auth/v1/signup",{method:"POST",body:{email:email,password:password,data:metadata}});
 if(data&&data.access_token){
  saveSession(data,true);var user=await authUser();var profile=await ensureProfile(user);enter(user,profile,false);
  if(window.portalLimparCadastro)portalLimparCadastro();
  toast("Cadastro concluído, "+first+"!");
 }else{
  toast("Cadastro recebido. Abra seu e-mail e confirme a conta para entrar.");
  if(window.switchAuthMode)switchAuthMode("login");
  var login=$("login-whatsapp");if(login)login.value=email;
 }
}
var oldRegister=window.handleParticipantRegister,oldLogin=window.handleParticipantLogin,oldRecover=window.handleParticipantRecover;
document.addEventListener("submit",function(e){
 var id=e.target&&e.target.id;
 if(id==="participant-register-form"){
  e.preventDefault();e.stopImmediatePropagation();
  registerSecure().catch(function(err){toast(err.message||"Não deu para cadastrar agora.",true)});
 }else if(id==="participant-login-form"){
  var loginId=formValue("login-whatsapp"),password=$("login-password")?$("login-password").value:"";
  if(!emailOk(loginId))return; /* @/WhatsApp: caminho antigo em paralelo */
  e.preventDefault();e.stopImmediatePropagation();
  loginEmail(loginId.toLowerCase(),password,!($("login-remember")&&!$("login-remember").checked))
   .then(function(r){toast("Bem-vindo(a), "+r.participant.firstName+"!")})
   .catch(function(err){
    if(err.status===400&&oldLogin){oldLogin(e);return} /* conta antiga até o zero */
    toast(err.message||"E-mail ou senha não conferem.",true);
   });
 }else if(id==="participant-recover-form"){
  var raw=formValue("recover-whatsapp");
  if(!emailOk(raw))return;
  e.preventDefault();e.stopImmediatePropagation();
  req("/auth/v1/recover",{method:"POST",body:{email:raw.toLowerCase(),redirect_to:location.origin+location.pathname}})
   .then(function(){toast("Se esse e-mail tiver conta, enviamos o link para criar senha nova.")})
   .catch(function(){toast("Não deu para enviar agora. Tente de novo daqui a pouco.",true)});
 }else if(e.target&&String(e.target.getAttribute("onsubmit")||"").indexOf("handleAdminLogin")>=0){
  e.preventDefault();e.stopImmediatePropagation();
  var email=formValue("admin-email-input").toLowerCase(),pass=$("admin-pass-input")?$("admin-pass-input").value:"";
  loginEmail(email,pass,false).then(function(r){
   if(["ceo","admin"].indexOf(r.participant.portalRole)<0)throw new Error("Acesso administrativo restrito.");
   enter(r.user,r.profile,true);
   if($("admin-pass-input"))$("admin-pass-input").value="";
   if(window.openModal)openModal("admin-central-modal");
   if(window.renderAdminCentral)renderAdminCentral();
   toast("Painel Administrativo Central liberado!");
  }).catch(function(err){state.isAdmin=false;if($("admin-pass-input"))$("admin-pass-input").value="";toast(err.message||"Senha incorreta.",true)});
 }
},true);
var oldLogout=window.logoutParticipant;
window.logoutParticipant=function(){
 var had=!!session();clearSession();state.isAdmin=false;
 if(had&&state.currentParticipant&&state.currentParticipant.secureAuth){
  state.currentParticipant=null;
  try{localStorage.removeItem("PORTAL_BR367_USER_ID");sessionStorage.removeItem("PORTAL_BR367_USER_ID")}catch(e){}
  if(window.saveState)saveState();if(window.updateParticipantTopbarUI)updateParticipantTopbarUI();
  if(window.renderAllPortalSections)renderAllPortalSections();toast("Você saiu da conta.");return;
 }
 if(oldLogout)oldLogout();
};
window.portalSecureAwardXp=async function(reason,refId){
 var p=state.currentParticipant;
 if(!p||!p.secureAuth||p.isCEO||p.portalRole==="equipe")return {ok:true,points:0,reason:"sem XP"};
 return edge("award_xp",{reason:reason,refId:refId||"",idempotencyKey:reason+":"+(refId||"")+":"+new Date().toISOString().slice(0,10)+":"+Math.random().toString(36).slice(2,10)});
};
async function handleHash(){
 if(!location.hash||location.hash.indexOf("access_token=")<0)return false;
 var q=new URLSearchParams(location.hash.slice(1));
 var s={access_token:q.get("access_token"),refresh_token:q.get("refresh_token"),expires_in:Number(q.get("expires_in")||3600),
  expires_at:Math.floor(Date.now()/1000)+Number(q.get("expires_in")||3600),token_type:q.get("token_type")||"bearer"};
 if(!s.access_token)return false;
 saveSession(s,true);history.replaceState(null,"",location.pathname+location.search);
 var user=await authUser();
 if(q.get("type")==="recovery"){
  var nova=prompt("Crie sua senha nova, com pelo menos 8 caracteres, letra e número:");
  if(!nova||nova.length<8||!/[A-Za-zÀ-ÿ]/.test(nova)||!/[0-9]/.test(nova)){toast("Senha nova não aceita. Peça outro link de recuperação.",true);return true}
  await req("/auth/v1/user",{method:"PUT",auth:true,body:{password:nova}});
  toast("Senha nova criada.");
 }
 var profile=await ensureProfile(user);enter(user,profile,false);return true;
}
async function restore(){
 try{if(await handleHash())return}catch(e){clearSession();toast("Link vencido ou inválido. Peça outro.",true);return}
 if(!session())return;
 try{var user=await authUser();var profile=await ensureProfile(user);enter(user,profile,false)}
 catch(e){clearSession()}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",restore);else setTimeout(restore,0);
window.portalSecureAuth={loginEmail:loginEmail,register:registerSecure,restore:restore,edge:edge};
})();

