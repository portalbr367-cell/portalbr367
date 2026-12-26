
      /* SEM-PISCAR-DIA-NOITE-16-12: ceu certo ja na abertura do topo,
         antes de qualquer conteudo dele ser desenhado. */
      (function () {
        try {
          var part = window.__portalInitialSky;
          if (!part) {
            /* TEMPO-CERTO-18-12: reserva tambem no horario de Minas */
            var agoraTopo = window.__portalSaoPauloParts
              ? window.__portalSaoPauloParts(new Date())
              : { minutes: new Date().getHours() * 60 +
                  new Date().getMinutes() };
            part = window.__portalSkyPartForMinutes
              ? window.__portalSkyPartForMinutes(agoraTopo.minutes, null)
              : "dia";
          }
          var header = document.currentScript.parentElement;
          header.setAttribute("data-sky", part);
          header.setAttribute("data-daypart", part);
          /* SOL-SEM-PISCAR-18-12: clima salvo (ou neutro) desde o
             primeiro desenho, sem sol piscando ao atualizar. */
          header.setAttribute("data-weather",
            window.__portalInitialWeather || "sem-dados");
          /* SOL-NOITE-19-12: variavel do sol ja zerada a noite,
             sem desmanchar na tela ao atualizar */
          if (part === "noite" || part === "madrugada") {
            header.style.setProperty("--tr-sun-opacity", "0");
          }
        } catch (e) {}
      })();
    
;

      /* SEM-PISCAR-DIA-NOITE-16-12: lua ja nasce na fase real (mesma conta
         do fim da pagina), paradinha e sem raios. */
      (function () {
        try {
          var moon = document.querySelector(".portal-sky-fx .fx-moon");
          var header = document.querySelector("header.portal-main-header");
          if (!moon || !header) return;
          var SYNODIC = 29.530588853;
          var days = (Date.now() - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
          var age = ((days % SYNODIC) + SYNODIC) % SYNODIC;
          var p = age / SYNODIC;
          var illum = (1 - Math.cos(2 * Math.PI * p)) / 2;
          var name = illum < 0.03 ? "nova" : p < 0.22 ? "crescente"
            : p < 0.28 ? "quarto-crescente" : p < 0.47 ? "crescente-gibosa"
            : p < 0.53 ? "cheia" : p < 0.72 ? "minguante-gibosa"
            : p < 0.78 ? "quarto-minguante" : "minguante";
          header.setAttribute("data-moon-phase", name);
          var size = moon.clientWidth || 76;
          var off = Math.round(size * (0.10 + 0.95 * illum));
          var x = p < 0.5 ? off : -off;
          moon.style.background = "transparent";
          moon.style.boxShadow = "inset " + x + "px " +
            Math.round(size * 0.16) + "px 0 0 #F6C453";
          moon.style.border = illum < 0.03
            ? "1.5px solid rgba(246,196,83,.45)" : "1.5px solid transparent";
          moon.style.filter = "drop-shadow(0 0 " +
            Math.round(6 + 14 * illum) + "px rgba(246,196,83," +
            (0.35 + 0.5 * illum).toFixed(2) + "))";
        } catch (e) {}
      })();
    
;

              /* SEM-PISCAR-DIA-NOITE-16-12: saudacao ja nasce no horario
                 certo; o nome de quem esta logado entra logo depois. */
              (function () {
                try {
                  var el = document.getElementById("portal-clock");
                  if (!el) return;
                  /* TEMPO-CERTO-18-12: saudacao e relogio de Minas */
                  var now = new Date();
                  var agoraRelogio = window.__portalSaoPauloParts
                    ? window.__portalSaoPauloParts(now)
                    : { minutes: now.getHours() * 60 + now.getMinutes() };
                  var m = agoraRelogio.minutes;
                  var greet = (m >= 1110 || m < 300) ? "Boa noite"
                    : m >= 720 ? "Boa tarde" : "Bom dia";
                  /* TOPO-PRINT-20-12: nome ja na primeira tela e
                     dia da semana com maiuscula ("Bom dia!
                     Domingo, ..."), igual ao que o script
                     principal escreve depois. */
                  var nomeSaud = "";
                  try {
                    var estadoSaud = JSON.parse(localStorage.getItem(
                      "PORTAL_BR367_COMPLETE_STATE_V1") || "null");
                    var pessoaSaud = estadoSaud &&
                      estadoSaud.currentParticipant;
                    var brutoSaud = pessoaSaud
                      ? pessoaSaud.firstName || pessoaSaud.name || ""
                      : "";
                    nomeSaud = String(brutoSaud).trim()
                      .split(/\s+/)[0] || "";
                  } catch (e) {}
                  var dataSaud = now.toLocaleDateString("pt-BR", {
                    weekday: "long", day: "2-digit", month: "long",
                    timeZone: "America/Sao_Paulo" });
                  dataSaud = dataSaud.charAt(0).toUpperCase() +
                    dataSaud.slice(1);
                  el.textContent = greet +
                    (nomeSaud ? ", " + nomeSaud : "") + "! " +
                    dataSaud + " \u2022 " +
                    now.toLocaleTimeString("pt-BR", { hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "America/Sao_Paulo" });
                } catch (e) {}
              })();
            
;

              /* TOPO-PRINT-20-12: clima salvo fresco ja nasce no
                 topo, sem "Clima..." trocando depois. */
              (function () {
                try {
                  var cidadeClima = window.__portalInitialCity ||
                    "Turmalina-MG";
                  var salvoClima = JSON.parse(localStorage.getItem(
                    "PORTAL_WEATHER_V2_" +
                    cidadeClima.replace(/-MG$/, "").trim()) || "null");
                  var elClima = document.getElementById("portal-weather");
                  if (elClima && salvoClima && salvoClima.t &&
                      Date.now() - salvoClima.t < 45 * 60 * 1000 &&
                      salvoClima.txt &&
                      (salvoClima.kind || salvoClima.code != null)) {
                    elClima.textContent = String(salvoClima.txt)
                      .replace(/ em [^-]+-MG$/, "");
                  }
                } catch (e) {}
              })();
            
;

              (function () {
                try {
                  var c = JSON.parse(localStorage.getItem(
                    "PORTAL_BR367_FOLLOWERS_CACHE_V1") || "null");
                  var t = document.getElementById("portal-followers-total");
                  var n = document.getElementById("city-followers-count");
                  var l = document.getElementById("portal-followers-label");
                  var cidade = localStorage.getItem(
                    "PORTAL_BR367_SELECTED_CITY") || "Turmalina-MG";
                  if (c && typeof c.total === "number" && c.total > 0) {
                    if (t) t.textContent = c.total.toLocaleString("pt-BR");
                    if (l) l.textContent = c.total === 1 ? "seguidor" : "seguidores";
                    var daCidade = c.byCity && c.byCity[cidade];
                    if (n && typeof daCidade === "number")
                      n.textContent = daCidade.toLocaleString("pt-BR");
                    else if (n) n.textContent = "\u2026";
                  } else {
                    if (t) t.textContent = "\u2026";
                    if (n) n.textContent = "\u2026";
                  }
                } catch (e) {}
              })();
              
;

        /* CIDADES-LISTA-20-12: lista das 55 cidades solida, sem
           o popup nativo transparente do celular (print 12:06).
           O select continua valendo por baixo; quem recebe o
           toque e a caixinha da cidade. */
        (function () {
          if (window.__portalCidadesLista) return;
          window.__portalCidadesLista = true;
          var fundo = null, itensEl = null, buscaEl = null;
          var rolagemAntes = "";
          function sel() {
            return document.getElementById("global-city-selector");
          }
          function semAcento(s) {
            return String(s || "").normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "").toLowerCase();
          }
          function montar() {
            if (fundo) return;
            fundo = document.createElement("div");
            fundo.id = "portal-cidades-lista";
            fundo.setAttribute("role", "dialog");
            fundo.setAttribute("aria-modal", "true");
            fundo.setAttribute("aria-label", "Escolha sua cidade");
            fundo.innerHTML =
              '<div class="portal-cidades-painel">' +
                '<div class="portal-cidades-cabeca">' +
                  '<div><div class="portal-cidades-titulo">' +
                    "📍 Escolha sua cidade</div>" +
                  '<div class="portal-cidades-sub">' +
                    "55 cidades do Vale do Jequitinhonha</div></div>" +
                  '<button type="button" class="portal-cidades-fechar" ' +
                    'aria-label="Fechar lista de cidades">✕</button>' +
                "</div>" +
                '<input type="search" class="portal-cidades-busca" ' +
                  'placeholder="Buscar cidade..." autocomplete="off" ' +
                  'autocorrect="off" autocapitalize="none" ' +
                  'spellcheck="false" aria-label="Buscar cidade">' +
                '<ul class="portal-cidades-itens" role="listbox" ' +
                  'aria-label="Cidades do Vale"></ul>' +
              "</div>";
            document.body.appendChild(fundo);
            itensEl = fundo.querySelector(".portal-cidades-itens");
            buscaEl = fundo.querySelector(".portal-cidades-busca");
            fundo.addEventListener("click", function (e) {
              if (e.target === fundo) fechar();
            });
            fundo.querySelector(".portal-cidades-fechar")
              .addEventListener("click", fechar);
            buscaEl.addEventListener("input", function () {
              desenhar(buscaEl.value);
            });
            itensEl.addEventListener("click", function (e) {
              var b = e.target.closest
                ? e.target.closest(".portal-cidades-item") : null;
              if (b) escolher(b.getAttribute("data-cidade"));
            });
            document.addEventListener("keydown", function (e) {
              if (!fundo.classList.contains("aberta")) return;
              if (e.key === "Escape") fechar();
            });
          }
          function desenhar(filtro) {
            var s = sel(), atual = s ? s.value : "";
            var termo = semAcento(filtro || "").trim();
            var cidades = [];
            if (s) {
              for (var i = 0; i < s.options.length; i++) {
                cidades.push(s.options[i].value);
              }
            }
            var visiveis = cidades.filter(function (c) {
              return !termo || semAcento(c).indexOf(termo) >= 0;
            });
            if (!visiveis.length) {
              itensEl.innerHTML = '<li class="portal-cidades-vazia">' +
                "Nenhuma cidade com esse nome.</li>";
              return;
            }
            itensEl.innerHTML = visiveis.map(function (c) {
              var marcada = c === atual;
              return '<li><button type="button" role="option" ' +
                'aria-selected="' + (marcada ? "true" : "false") + '" ' +
                'class="portal-cidades-item' +
                (marcada ? " selecionada" : "") + '" data-cidade="' +
                c.replace(/"/g, "&quot;") + '"><span>' + c +
                "</span>" + (marcada ? "<span>✓</span>" : "") +
                "</button></li>";
            }).join("");
          }
          function abrir() {
            montar();
            if (fundo.classList.contains("aberta")) { fechar(); return; }
            buscaEl.value = "";
            desenhar("");
            rolagemAntes = document.body.style.overflow || "";
            document.body.style.overflow = "hidden";
            fundo.classList.add("aberta");
            var s = sel();
            var pill = s && s.closest ? s.closest(".portal-city-pill") : null;
            if (pill) pill.setAttribute("aria-expanded", "true");
            var marcada = itensEl.querySelector(".selecionada");
            if (marcada && marcada.scrollIntoView) {
              try { marcada.scrollIntoView({ block: "center" }); }
              catch (e) { marcada.scrollIntoView(); }
            }
          }
          function fechar() {
            if (!fundo || !fundo.classList.contains("aberta")) return;
            fundo.classList.remove("aberta");
            document.body.style.overflow = rolagemAntes;
            var s = sel();
            var pill = s && s.closest ? s.closest(".portal-city-pill") : null;
            if (pill) pill.setAttribute("aria-expanded", "false");
          }
          function escolher(cidade) {
            var s = sel();
            fechar();
            if (!s || !cidade || s.value === cidade) return;
            s.value = cidade;
            var ev;
            try {
              ev = new Event("change", { bubbles: true });
            } catch (e) {
              ev = document.createEvent("Event");
              ev.initEvent("change", true, false);
            }
            s.dispatchEvent(ev);
          }
          function ligar() {
            var s = sel();
            if (!s) return false;
            var pill = s.closest ? s.closest(".portal-city-pill") : null;
            if (!pill || pill.__portalCidadesLigada) return !!pill;
            pill.__portalCidadesLigada = true;
            pill.setAttribute("role", "button");
            pill.setAttribute("tabindex", "0");
            pill.setAttribute("aria-haspopup", "listbox");
            pill.setAttribute("aria-expanded", "false");
            pill.setAttribute("aria-label",
              "Cidade selecionada. Toque para escolher outra cidade");
            pill.addEventListener("click", function (e) {
              e.preventDefault();
              abrir();
            });
            pill.addEventListener("keydown", function (e) {
              if (e.key === "Enter" || e.key === " " ||
                  e.key === "ArrowDown") {
                e.preventDefault();
                abrir();
              }
            });
            return true;
          }
          if (!ligar()) {
            document.addEventListener("DOMContentLoaded", ligar);
          }
          window.portalAbrirListaCidades = abrir;
          window.portalFecharListaCidades = fechar;
        })();
        
;

            /* SEM-PISCAR-DIA-NOITE-16-12: botao ja nasce almocar de dia
               (5h-17h59) ou lanche/pizza a noite, sem trocar depois. */
            (function () {
              try {
                var el = document.getElementById("nav-almocar-lanche");
                if (!el) return;
                /* TEMPO-CERTO-18-12: almocar/lanche pelo horario de Minas */
                var agoraComida = window.__portalSaoPauloParts
                  ? window.__portalSaoPauloParts(new Date())
                  : { minutes: new Date().getHours() * 60 +
                      new Date().getMinutes() };
                var periodoComida = window.__portalFoodPeriodForMinutes
                  ? window.__portalFoodPeriodForMinutes(agoraComida.minutes)
                  : null;
                if (periodoComida) {
                  el.textContent = periodoComida.nav;
                  el.setAttribute("aria-label", periodoComida.nav + " agora");
                  el.setAttribute("data-food-period", periodoComida.key);
                  el.classList.add("portal-comida-piscando");
                }
              } catch (e) {}
            })();
          
;

    /* BOTOES-VIVOS-17-12: topo vivo assim que nasce, sem esperar o
       script principal (que e grande e pode atrasar ou tropecar num
       estado antigo). Seletor, clima e saudacao preenchidos; botoes
       do topo com reserva; rolagem destravada. O script principal,
       quando chega, assume por cima sem brigar. */
    (function () {
      var CIDADES = ["Turmalina-MG","Diamantina-MG","Capelinha-MG","Araçuaí-MG","Almenara-MG","Itaobim-MG","Jequitinhonha-MG","Pedra Azul-MG","Medina-MG","Minas Novas-MG","Itamarandiba-MG","Serro-MG","Padre Paraíso-MG","Virgem da Lapa-MG","Berilo-MG","Chapada do Norte-MG","Francisco Badaró-MG","Jenipapo de Minas-MG","José Gonçalves de Minas-MG","Leme do Prado-MG","Veredinha-MG","Carbonita-MG","Angelândia-MG","Aricanduva-MG","Água Boa-MG","Setubinha-MG","Malacacheta-MG","Novo Cruzeiro-MG","Caraí-MG","Catuji-MG","Itaipé-MG","Ladainha-MG","Poté-MG","Coronel Murta-MG","Rubelita-MG","Salinas-MG","Taiobeiras-MG","Grão Mogol-MG","Cristália-MG","Botumirim-MG","Itacambira-MG","Jacinto-MG","Jordânia-MG","Salto da Divisa-MG","Santa Maria do Salto-MG","Santo Antônio do Jacinto-MG","Rubim-MG","Palmópolis-MG","Rio do Prado-MG","Felisburgo-MG","Joaíma-MG","Cachoeira de Pajeú-MG","Comercinho-MG","Divisa Alegre-MG","Divisópolis-MG"];
      function cidadeAtual() {
        var c = window.__portalInitialCity || "Turmalina-MG";
        return CIDADES.indexOf(c) >= 0 ? c : "Turmalina-MG";
      }
      function preencherTopo() {
        try {
          var sel = document.getElementById("global-city-selector");
          if (sel && !sel.options.length) {
            CIDADES.slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); })
              .forEach(function (c) {
                var o = document.createElement("option");
                o.value = c; o.textContent = c; sel.appendChild(o);
              });
            sel.value = cidadeAtual();
          }
          var clima = document.getElementById("portal-weather");
          if (clima && !clima.textContent.trim()) {
            clima.textContent = "🌡️ Clima…"; /* CLIMA-SEM-QUADRO-19-12 */
          }
          var relogio = document.getElementById("portal-clock");
          if (relogio && !relogio.textContent.trim()) {
            /* TEMPO-CERTO-18-12: reserva do relogio no horario de Minas */
            var agora = new Date();
            var agoraReserva = window.__portalSaoPauloParts
              ? window.__portalSaoPauloParts(agora)
              : { minutes: agora.getHours() * 60 + agora.getMinutes() };
            var saud = agoraReserva.minutes >= 1110 ||
                agoraReserva.minutes < 300 ? "Boa noite"
              : agoraReserva.minutes >= 720 ? "Boa tarde" : "Bom dia";
            var dataReserva = agora.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", timeZone: "America/Sao_Paulo" });
            relogio.textContent = saud + "! " +
              dataReserva.charAt(0).toUpperCase() + dataReserva.slice(1) +
              " • " + agora.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
          }
        } catch (e) {}
      }
      function destravar() {
        try {
          [document.documentElement, document.body].forEach(function (el) {
            if (!el) return;
            if (el.style.overflow === "hidden" || el.style.overflowY === "hidden") {
              el.style.overflowY = "auto";
            }
            if (el.style.position === "fixed") el.style.position = "";
          });
          /* Camada invisivel por cima capturando o toque: some. */
          document.querySelectorAll("body > div").forEach(function (el) {
            var st = window.getComputedStyle ? getComputedStyle(el) : null;
            if (!st || st.position !== "fixed") return;
            var invisivel = st.visibility === "hidden" || Number(st.opacity) === 0;
            if (invisivel && st.pointerEvents !== "none" && st.display !== "none") {
              el.style.pointerEvents = "none";
            }
          });
        } catch (e) {}
      }
      /* Reservas dos botoes do topo ate o script principal chegar. */
      if (!window.changeSelectedCity) {
        window.changeSelectedCity = function (c) {
          if (CIDADES.indexOf(c) < 0) c = "Turmalina-MG";
          window.__portalInitialCity = c;
          try { localStorage.setItem("PORTAL_BR367_SELECTED_CITY", c); } catch (e) {}
          document.querySelectorAll(".city-name-label").forEach(function (el) { el.textContent = c; });
          if (window.__portalApplyHeroCity) window.__portalApplyHeroCity(c);
          var titulo = document.getElementById("portal-search-title");
          if (titulo) titulo.textContent = "O que você procura em " + c + "?";
          var clima = document.getElementById("portal-weather");
          if (clima) clima.textContent = "🌡️ Clima…"; /* CLIMA-SEM-QUADRO-19-12 */
        };
      }
      if (!window.openParticipantGate) {
        window.openParticipantGate = function () {
          var m = document.getElementById("participant-auth-modal");
          if (m) m.classList.remove("hidden");
        };
      }
      if (!window.openPublishModal) {
        window.openPublishModal = function () {
          var m = document.getElementById("publish-modal");
          if (m) m.classList.remove("hidden");
        };
      }
      if (!window.closeModal) {
        window.closeModal = function (id) {
          var m = document.getElementById(id);
          if (m) m.classList.add("hidden");
        };
      }
      preencherTopo();
      destravar();
      document.addEventListener("DOMContentLoaded", function () {
        preencherTopo(); destravar();
        setTimeout(function () { preencherTopo(); destravar(); }, 2500);
      });
    })();
  
;

            /* BUSCA-RAPIDA-HORARIO-20-12: de dia (manha cedo
               e tarde) Almoco/Sorvete no lugar de Pizza/
               Lanche, ja ao nascer, sem piscar errado. */
            (function () {
              try {
                var periodoRapido = window.__portalFoodPeriodNow
                  ? window.__portalFoodPeriodNow() : null;
                if (!periodoRapido) return;
                periodoRapido.rapidos.forEach(function (r, i) {
                  var b = document.getElementById("quick-comida-" + (i + 1));
                  if (!b) return;
                  b.setAttribute("data-quick", r[0]);
                  b.setAttribute("onclick", "portalQuickSearch('" + r[0] + "')");
                  b.textContent = r[1];
                });
              } catch (e) {}
            })();
          
;

          /* QUATRO-PERIODOS-20-12: faixa ja nasce no periodo certo */
          (function () {
            try {
              var p = window.__portalFoodPeriodNow();
              document.getElementById("food-period-title").textContent = p.titulo;
              document.getElementById("food-period-desc").textContent = p.descricao;
              document.getElementById("food-period-hours").textContent = p.horario;
              document.getElementById("food-period-banner")
                .setAttribute("data-food-period", p.key);
            } catch (e) {}
          })();
        
;

(function () {
  "use strict";
  window.portalEscolherContribuicao = function (valor, botao) {
    var botoes = document.querySelectorAll("#contribuir-portal .contribuir-valor");
    botoes.forEach(function (b) { b.setAttribute("aria-pressed", b === botao ? "true" : "false"); });
    var texto = document.getElementById("contribuir-portal-escolha");
    if (!texto) return;
    texto.textContent = valor > 0
      ? "Você escolheu R$ " + valor + ". Toque em Contribuir agora — Pix ou cartão e confirme esse valor na próxima tela."
      : "Outro valor: toque em Contribuir agora — Pix ou cartão e digite quanto quiser na próxima tela.";
  };
})();

;

const VALE_CITIES_DATA = [
  {"name": "Turmalina-MG", "cep": "39660-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Piedade", "desc": "A Igreja Matriz de Nossa Senhora da Piedade é a igreja da padroeira de Turmalina. A cidade começou ao redor de uma capela feita em homenagem à Virgem da Piedade, por volta de 1750 a 1760."},
  {"name": "Diamantina-MG", "cep": "39100-000", "micro": "Alto Jequitinhonha", "monument": "Casa da Glória", "desc": "A Casa da Glória são dois casarões antigos ligados por uma pontezinha coberta azul por cima da rua, o passadiço. Hoje o lugar é da UFMG e guarda o Centro de Geologia Eschwege, no centro histórico de Diamantina, que é Patrimônio Mundial desde 1999.", "photo": "diamantina-casa-da-gloria.jpg", "photoCredit": "Guilherme Mário da Silva, CC BY-SA 4.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Passadiço_da_Gloria_-_Diamantina_-_MG.jpg"},
  {"name": "Capelinha-MG", "cep": "39680-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Graça", "desc": "A povoação de Capelinha começou em 1812, a partir da capela de Nossa Senhora da Graça, que deu o nome à cidade. A igreja matriz de hoje, em estilo neogótico, fica no centro e se destaca na paisagem."},
  {"name": "Araçuaí-MG", "cep": "39600-000", "micro": "Médio Jequitinhonha", "monument": "Catedral Santuário São José", "desc": "A Catedral Santuário São José é a igreja principal da Diocese de Araçuaí, criada em 1913. Ela fica na Rua Goiás, no Alto Santuário."},
  {"name": "Almenara-MG", "cep": "39900-000", "micro": "Baixo Jequitinhonha", "monument": "Catedral de São João Batista", "desc": "A Catedral de São João Batista é a igreja principal da Diocese de Almenara. A construção começou nos anos 1940, depois que Almenara virou cidade, e ela virou catedral em 1982.", "photo": "almenara-catedral-sao-joao-batista.jpg", "photoCredit": "Túllio F, CC BY-SA 4.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Catedral_de_Almenara.jpg"},
  {"name": "Itaobim-MG", "cep": "39625-000", "micro": "Médio Jequitinhonha", "monument": "Ainda estamos pesquisando o monumento", "desc": "Ainda estamos pesquisando com moradores qual é o monumento certo de Itaobim para mostrar aqui. A cidade nasceu no antigo povoado de São Roque, e os moradores tiveram que mudar de lugar depois da grande cheia do rio Jequitinhonha em 1928."},
  {"name": "Jequitinhonha-MG", "cep": "39960-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de São Miguel e Almas", "desc": "A Igreja Matriz de São Miguel e Almas fica na Praça Virgem da Lapa, no centro de Jequitinhonha, e é um bem tombado da cidade. O povoado nasceu em 1811 e ganhou o nome de São Miguel porque o fundador chegou no dia desse santo.", "photo": "jequitinhonha-igreja-sao-miguel-e-almas.jpg", "photoCredit": "Túllio F, CC BY-SA 4.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Paróquia_São_Miguel_e_Almas_de_Jequitinhonha.jpg"},
  {"name": "Pedra Azul-MG", "cep": "39970-000", "micro": "Baixo Jequitinhonha", "monument": "Centro Histórico de Pedra Azul", "desc": "O centro histórico de Pedra Azul é tombado pelo IEPHA e tem construções do começo do século XX. A igreja matriz da cidade começou a ser construída em 1933 e só ficou pronta nos anos 1960.", "photo": "pedra-azul-centro-historico.jpg", "photoCredit": "Igor Dias Rocha, CC BY 2.5, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Centro_Histórico_de_Pedra_Azul_-_MG_(35).JPG"},
  {"name": "Medina-MG", "cep": "39620-000", "micro": "Médio Jequitinhonha", "monument": "Igreja de Santa Rita de Cássia", "desc": "A igreja principal de Medina é a da padroeira Santa Rita de Cássia, na Praça Santa Rita, no centro. A primeira capela de Santa Rita foi feita em terreno doado por Maria Gonçalves, depois da primeira missa, em 1847."},
  {"name": "Minas Novas-MG", "cep": "39650-000", "micro": "Alto Jequitinhonha", "monument": "Igreja de Nossa Senhora do Rosário dos Homens Pretos", "desc": "A Igreja de Nossa Senhora do Rosário dos Homens Pretos é uma igreja antiga, do século XVIII, protegida pela prefeitura. Conta a tradição que a imagem da santa foi achada no Rio Fanado. A igreja matriz da cidade é a de São Pedro do Fanado.", "photo": "minas-novas-igreja-do-rosario.jpg", "photoCredit": "João André Mendes Santos, CC BY-SA 4.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Fronte,_IGREJA_DO_ROSÁRIO_DOS_HOMENS_PRETOS_DE_MINAS_NOVAS.jpg"},
  {"name": "Itamarandiba-MG", "cep": "39670-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de São João Batista", "desc": "São João Batista é o padroeiro de Itamarandiba, e a capela dele foi construída em 1765. A igreja matriz antiga, com mais de 200 anos, pegou fogo em abril de 1999, e a matriz de hoje foi construída no mesmo lugar."},
  {"name": "Serro-MG", "cep": "39150-000", "micro": "Alto Jequitinhonha", "monument": "Igreja de Santa Rita", "desc": "É o maior símbolo do Serro: fica no alto da cidade, no fim de uma longa escadaria de pedra, com uma torre só e um relógio grande que se vê de quase toda a cidade. É uma das igrejas mais antigas da cidade, do começo do século XVIII.", "photo": "serro-igreja-santa-rita.jpg", "photoCredit": "Ricardo Moraleida, CC BY-SA 2.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:CapelaDeSantaRitaSerro.jpg"},
  {"name": "Padre Paraíso-MG", "cep": "39818-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz Nossa Senhora Mãe da Igreja", "desc": "A igreja matriz de Padre Paraíso é a de Nossa Senhora Mãe da Igreja, bem no centro da cidade. Ainda estamos pesquisando com moradores a história dela."},
  {"name": "Virgem da Lapa-MG", "cep": "39630-000", "micro": "Médio Jequitinhonha", "monument": "Santuário de Nossa Senhora da Lapa", "desc": "O nome da cidade homenageia Nossa Senhora da Lapa, cuja imagem, segundo a tradição, foi achada numa gruta perto da cidade, onde hoje fica o santuário. Em agosto, a Festa de Agosto em honra da santa recebe romeiros de toda a região."},
  {"name": "Berilo-MG", "cep": "39640-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "Igreja antiga de Berilo, do fim do século XVIII ou começo do XIX, protegida pelo IPHAN. Por dentro guarda altares de madeira entalhada dos estilos barroco e rococó."},
  {"name": "Chapada do Norte-MG", "cep": "39648-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de Santa Cruz", "desc": "Fica na praça principal de Chapada do Norte e tem o formato de uma cruz. Foi construída em meados do século XVIII e é protegida pelo estado (IEPHA) desde 1980."},
  {"name": "Francisco Badaró-MG", "cep": "39644-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "A igreja matriz de Francisco Badaró é a de Nossa Senhora da Conceição. A paróquia foi criada em 1858, separada da paróquia de Berilo."},
  {"name": "Jenipapo de Minas-MG", "cep": "39645-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de São Sebastião", "desc": "São Sebastião é o padroeiro de Jenipapo de Minas, e a primeira capela da cidade, construída pelos primeiros moradores, era dedicada a ele. A festa do padroeiro é comemorada todo ano no dia 20 de janeiro."},
  {"name": "José Gonçalves de Minas-MG", "cep": "39642-000", "micro": "Médio Jequitinhonha", "monument": "Ainda estamos pesquisando a igreja principal", "desc": "Ainda estamos pesquisando com moradores qual é a igreja principal de José Gonçalves de Minas e a história dela."},
  {"name": "Leme do Prado-MG", "cep": "39655-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz do Sagrado Coração de Jesus", "desc": "A igreja matriz de Leme do Prado é a do Sagrado Coração de Jesus. Ainda estamos pesquisando com moradores a história dela."},
  {"name": "Veredinha-MG", "cep": "39663-000", "micro": "Alto Jequitinhonha", "monument": "Igreja de Nossa Senhora do Patrocínio", "desc": "A devoção mais antiga de Veredinha é a Nossa Senhora do Patrocínio: a imagem da santa veio da Itália e chegou ao povoado em 1851, trazida no lombo de burro a partir de Diamantina."},
  {"name": "Carbonita-MG", "cep": "39665-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Sagrado Coração de Jesus", "desc": "A praça da matriz de Carbonita fica em frente à Igreja Sagrado Coração de Jesus, no centro da cidade. Ainda estamos pesquisando com moradores a história da igreja."},
  {"name": "Angelândia-MG", "cep": "39685-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora dos Anjos", "desc": "A igreja matriz de Angelândia é a de Nossa Senhora dos Anjos, na Praça da Matriz. O povoado começou como Vila dos Anjos, com uma capela feita nos anos 1930."},
  {"name": "Aricanduva-MG", "cep": "39678-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora do Livramento", "desc": "A Igreja Matriz de Nossa Senhora do Livramento fica na Praça da Matriz, no centro de Aricanduva. A primeira capela foi feita depois de uma epidemia em 1892, e a igreja ficou pronta em 1925.", "photo": "aricanduva-igreja-nossa-senhora-do-livramento.jpg", "photoCredit": "Kanzyo Oliveira, CC BY 3.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Matriz_de_Nossa_Senhora_do_Livramento_em_Aricanduva_-_panoramio.jpg"},
  {"name": "Água Boa-MG", "cep": "39790-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Sant'Ana", "desc": "A Igreja Matriz de Sant'Ana é um dos símbolos de fé de Água Boa. A construção começou em 1958, com a ajuda do povo, e a igreja foi consagrada em 1970."},
  {"name": "Setubinha-MG", "cep": "39688-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Imaculada Conceição", "desc": "A Igreja Imaculada Conceição é a igreja principal de Setubinha. A construção começou em 1900 e a igreja foi inaugurada em 1905."},
  {"name": "Malacacheta-MG", "cep": "39690-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Santa Rita de Cássia", "desc": "A igreja matriz de Malacacheta é a de Santa Rita de Cássia, padroeira da cidade. A capela começou por volta de 1874 e a paróquia foi criada em 1886."},
  {"name": "Novo Cruzeiro-MG", "cep": "39820-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de São Bento", "desc": "A Igreja Matriz de São Bento é a igreja do padroeiro de Novo Cruzeiro. A capela de São Bento foi construída em 1917 e a festa do padroeiro acontece em julho."},
  {"name": "Caraí-MG", "cep": "39810-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de São José", "desc": "A Igreja Matriz de São José é a igreja do padroeiro de Caraí. Em 1894, Joaquim e Vicente Coimbra construíram uma capela em honra a São José, e o povoado cresceu ao redor dela."},
  {"name": "Catuji-MG", "cep": "39816-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de São Miguel Arcanjo", "desc": "A igreja matriz de Catuji é a de São Miguel Arcanjo, padroeiro da cidade. Ainda estamos pesquisando com moradores a história dela."},
  {"name": "Itaipé-MG", "cep": "39815-000", "micro": "Médio Jequitinhonha", "monument": "Pedra do Chifre", "desc": "A Pedra do Chifre é uma pedra alta e famosa da região de Itaipé, com cerca de 1.100 metros de altura. Ainda estamos pesquisando com moradores uma foto livre dela."},
  {"name": "Ladainha-MG", "cep": "39825-000", "micro": "Médio Jequitinhonha", "monument": "Pedra da Marta Rocha", "desc": "A Pedra da Marta Rocha é o símbolo de Ladainha. É uma pedra enorme que se ergue da mata e dá para ver de todos os pontos da cidade. A igreja matriz ainda não tem foto livre aqui.", "photo": "ladainha-pedra-marta-rocha.jpg", "photoCredit": "Keziasilva, CC BY-SA 4.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Pedra_marta_rocha_(cropped).jpg"},
  {"name": "Poté-MG", "cep": "39827-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz do Senhor Bom Jesus", "desc": "A igreja matriz de Poté é a do Senhor Bom Jesus, padroeiro da cidade. No alto do Morro do Cruzeiro fica a cruz do Senhor Bom Jesus, com cerca de 17 metros, que dá para ver de vários lugares do Centro."},
  {"name": "Coronel Murta-MG", "cep": "39635-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora Auxiliadora", "desc": "A igreja matriz de Coronel Murta é dedicada a Nossa Senhora Auxiliadora, padroeira da cidade. A festa dela, em maio, é uma das festas tradicionais do município."},
  {"name": "Rubelita-MG", "cep": "39565-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz do Senhor Bom Jesus", "desc": "A igreja matriz de Rubelita é dedicada ao Senhor Bom Jesus, padroeiro da cidade. No começo, por volta de 1876, o lugar se chamava Bom Jesus de Salinas por causa dessa devoção."},
  {"name": "Salinas-MG", "cep": "39560-000", "micro": "Norte / Vale", "monument": "Igreja Matriz de Santo Antônio", "desc": "A Igreja Matriz de Santo Antônio é a igreja principal de Salinas, e Santo Antônio é o padroeiro da cidade. O dia dele, 13 de junho, é feriado municipal.", "photo": "salinas-igreja-santo-antonio.jpg", "photoCredit": "Tiago Macedo, CC BY-SA 3.0, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Catedral_de_Salinas_-_panoramio.jpg"},
  {"name": "Taiobeiras-MG", "cep": "39550-000", "micro": "Norte / Vale", "monument": "Capela de Nossa Senhora de Fátima (Igrejinha)", "desc": "A Capela de Nossa Senhora de Fátima, chamada de Igrejinha, tem formato raro, de oito lados, e foi inaugurada em 1957 para guardar a imagem da santa trazida de Portugal. Ela fica na Praça da Igrejinha. A igreja matriz da cidade é a de São Sebastião."},
  {"name": "Grão Mogol-MG", "cep": "39570-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Santo Antônio", "desc": "A Igreja Matriz de Santo Antônio, conhecida como igreja de pedra, foi construída no século XIX com pedras da região e madeira, no tempo do garimpo de diamantes. É o cartão-postal de Grão Mogol."},
  {"name": "Cristália-MG", "cep": "39598-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "A igreja matriz de Cristália é dedicada a Nossa Senhora da Conceição, padroeira da cidade. Ainda estamos pesquisando com moradores a história dela."},
  {"name": "Botumirim-MG", "cep": "39596-000", "micro": "Alto Jequitinhonha", "monument": "Serra do Espinhaço", "desc": "Botumirim fica na Serra do Espinhaço, no trecho chamado Serra do Cantagalo, uma região de montanhas reconhecida pela UNESCO como Reserva da Biosfera. A cidade é vizinha do Parque Nacional das Sempre-Vivas."},
  {"name": "Itacambira-MG", "cep": "39594-000", "micro": "Alto Jequitinhonha", "monument": "Igreja Matriz de Santo Antônio", "desc": "A Igreja Matriz de Santo Antônio de Itacambira começou a ser construída na primeira metade do século XVIII e é tombada como patrimônio histórico estadual. Em 2009 o IEPHA-MG entregou a restauração das imagens e de partes do interior dela."},
  {"name": "Jacinto-MG", "cep": "39930-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Santo Antônio de Pádua", "desc": "A igreja matriz de Jacinto é dedicada a Santo Antônio de Pádua e fica na Praça Rogério Guimarães, no centro. Ainda estamos pesquisando com moradores a história dela."},
  {"name": "Jordânia-MG", "cep": "39920-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora do Desterro", "desc": "Na Praça da Matriz de Jordânia fica a Igreja Matriz de Nossa Senhora do Desterro. A cidade começou a partir de um terreno doado a Nossa Senhora do Desterro, na margem do ribeirão do Salto."},
  {"name": "Salto da Divisa-MG", "cep": "39925-000", "micro": "Baixo Jequitinhonha", "monument": "Cachoeiras do Tombo da Fumaça", "desc": "As Cachoeiras do Tombo da Fumaça, no rio Jequitinhonha, deram origem e nome a Salto da Divisa e foram tombadas como patrimônio em 1999. Depois da construção da Usina de Itapebí, as quedas ficaram submersas."},
  {"name": "Santa Maria do Salto-MG", "cep": "39928-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "É a igreja matriz da cidade, dedicada a Nossa Senhora da Conceição, a padroeira. Fica na praça central, ao pé das pedras grandes que cercam Santa Maria do Salto."},
  {"name": "Santo Antônio do Jacinto-MG", "cep": "39935-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Santo Antônio", "desc": "É a igreja matriz da cidade, dedicada a Santo Antônio, na Praça Getúlio Vargas, no centro. A paróquia faz parte da Diocese de Almenara."},
  {"name": "Rubim-MG", "cep": "39950-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz do Senhor Bom Jesus", "desc": "É a igreja matriz de Rubim, dedicada ao Senhor Bom Jesus, padroeiro da cidade, na Praça Cristo Rei. A festa do padroeiro é no dia 6 de agosto."},
  {"name": "Palmópolis-MG", "cep": "39945-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Palmópolis", "desc": "É a igreja matriz de Palmópolis, cidade do Vale do Jequitinhonha, perto da divisa com a Bahia. Palmópolis virou município em 27 de abril de 1992.", "photo": "palmopolis-igreja-matriz.jpg", "photoCredit": "Randal Rnye, Domínio público, via Wikimedia Commons", "photoSource": "https://commons.wikimedia.org/wiki/File:Palmopolis.jpg"},
  {"name": "Rio do Prado-MG", "cep": "39940-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz do Bom Jesus", "desc": "É a igreja matriz de Rio do Prado, dedicada ao Bom Jesus, no centro da cidade. A paróquia faz parte da Diocese de Almenara."},
  {"name": "Felisburgo-MG", "cep": "39895-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora do Rosário", "desc": "É a igreja matriz de Felisburgo, da Paróquia Nossa Senhora do Rosário, na Praça São Sebastião, no centro. A paróquia faz parte da Diocese de Almenara."},
  {"name": "Joaíma-MG", "cep": "39890-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz do Nosso Senhor Bom Jesus", "desc": "É a igreja matriz de Joaíma, dedicada ao Nosso Senhor Bom Jesus, na praça central da cidade. A festa do padroeiro é no dia 6 de agosto."},
  {"name": "Cachoeira de Pajeú-MG", "cep": "39980-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "É a igreja matriz da cidade, dedicada a Nossa Senhora da Conceição, a padroeira. A construção começou em 1863, em terreno doado pelo coronel Ciríaco Xavier, e a cidade nasceu ao redor dela."},
  {"name": "Comercinho-MG", "cep": "39628-000", "micro": "Médio Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Conceição", "desc": "É a igreja matriz de Comercinho, dedicada a Nossa Senhora da Conceição, a padroeira. A paróquia faz parte da Diocese de Araçuaí."},
  {"name": "Divisa Alegre-MG", "cep": "39995-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora do Carmo", "desc": "É a igreja matriz de Divisa Alegre, dedicada a Nossa Senhora do Carmo, padroeira da cidade, que fica na divisa de Minas com a Bahia. A festa da padroeira é feriado no município."},
  {"name": "Divisópolis-MG", "cep": "39912-000", "micro": "Baixo Jequitinhonha", "monument": "Igreja Matriz de Nossa Senhora da Consolação", "desc": "É a igreja matriz de Divisópolis, dedicada a Nossa Senhora da Consolação, padroeira da cidade. Ainda estamos pesquisando com moradores a história dela."}
];
const ALL_55_CITY_NAMES = VALE_CITIES_DATA.map((c) => c.name);
const CITY_PAGE_BLOCKS = [
  ["apresentacao", "\u{1F44B} Apresenta\xE7\xE3o"],
  ["destaque", "\u2B50 Destaque da cidade"],
  ["historia", "\u{1F4DC} Hist\xF3ria e mem\xF3ria"],
  ["cultura", "\u{1F3AD} Cultura, artesanato, culin\xE1ria e festas"],
  ["bairros", "\u{1F3D8}\uFE0F Bairros"],
  ["distritos", "\u{1F4CD} Distritos e povoados"],
  ["comunidadesRurais", "\u{1F331} Comunidades rurais"],
  ["comunidadesQuilombolas", "\u270A Comunidades quilombolas"],
  ["pontos", "\u{1F3DE}\uFE0F Pontos tur\xEDsticos e atrativos"],
  ["natureza", "\u{1F30A} Rios, cachoeiras e natureza"],
  ["educacao", "\u{1F392} Escolas e transporte escolar rural"],
  ["saude", "\u{1F3E5} Hospitais, postos de sa\xFAde e farm\xE1cias"],
  ["telefonesUteis", "\u260E\uFE0F Telefones \xFAteis"],
  ["agenda", "\u{1F5D3}\uFE0F Agenda da cidade"],
  ["comercio", "\u{1F3EA} Mercados, com\xE9rcios, artes\xE3os e f\xE1bricas (an\xFAncio pago)"],
  ["gastronomia", "\u{1F37D}\uFE0F Restaurantes e delivery"],
  ["profissionais", "\u{1F9D1}\u200D\u{1F527} Profissionais e servi\xE7os"],
  ["mobilidade", "\u{1F695} Mobilidade e socorro"],
  ["oportunidades", "\u{1F4BC} Oportunidades, cursos e empregos"],
  ["galeria", "\u{1F4F7} Galeria da cidade"],
  ["curiosidades", "\u{1F4AC} Curiosidades e express\xF5es locais"]
];
let CITY_PAGES_DATA = {};
window.__portalCidadesCarregando = false;
window.__portalCarregarCidades = function () {
  if (window.__portalCidadesCarregando || Object.keys(CITY_PAGES_DATA).length) return;
  window.__portalCidadesCarregando = true;
  var sc = document.createElement("script");
  sc.src = "portal-cidades.js?v=leve1-58a3308";
  sc.onload = function () {
    CITY_PAGES_DATA = window.CITY_PAGES_DATA_LAZY || {};
    try { if (typeof renderCityPage === "function") renderCityPage(); } catch (e) {}
  };
  sc.onerror = function () { window.__portalCidadesCarregando = false; };
  document.head.appendChild(sc);
};
setTimeout(function(){ window.__portalCarregarCidades(); }, 3000);
if ("requestIdleCallback" in window) requestIdleCallback(function(){ window.__portalCarregarCidades(); }, { timeout: 4000 });

function getCityPage(cityName) {
  return CITY_PAGES_DATA[cityName] || { status: "nao-iniciada", updatedAt: "", blocks: {} };
}
function cityPageBlockHtml(key, title, value) {
  const has = Array.isArray(value) ? value.length : String(value || "").trim();
  if (!has) return "";
  let inner = "";
  if (key === "galeria" && Array.isArray(value)) {
    inner = `<p class="text-[11px] font-bold text-charcoal-800/70">Deslize pro lado pra ver as fotos →</p><div class="portal-cidade-galeria-lado flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2">` + value.filter((f) => f && f.url && f.credito).map((f) => `
          <figure class="shrink-0 basis-[86%] sm:basis-[46%] snap-start rounded-2xl border border-sand-300 bg-white overflow-hidden">
            <img loading="lazy" decoding="async" src="${escapeHTML(f.url)}" alt="${escapeHTML(f.descricao || title)}" class="portal-abrir-foto w-full h-48 object-cover" />
            <figcaption class="p-2.5 text-[11px] text-charcoal-800/80">${escapeHTML(f.descricao || "")} <span class="font-bold">Foto: ${escapeHTML(f.credito)}</span></figcaption>
          </figure>`).join("") + `</div>`;
    if (!inner.includes("<figure")) return "";
  } else if (Array.isArray(value)) {
    inner = `<ul class="list-disc pl-4 space-y-1">` + value.map((item) => {
      if (item && typeof item === "object") {
        const extra = [item.organizador, item.periodo, item.local, item.fonte ? "Fonte: " + item.fonte : "", item.confirmadoEm ? "Confirmado em " + item.confirmadoEm : ""].filter(Boolean).join(" \u2022 ");
        return `<li><strong>${escapeHTML(item.titulo || "")}</strong>${item.texto ? " \u2014 " + escapeHTML(item.texto) : ""}${extra ? `<span class="block text-[11px] text-charcoal-800/70">${escapeHTML(extra)}</span>` : ""}</li>`;
      }
      return `<li>${escapeHTML(item)}</li>`;
    }).join("") + `</ul>`;
  } else {
    inner = `<p>${escapeHTML(value)}</p>`;
  }
  /* CHAPADA-CLICA-20-12: nasce fechado; so abre clicando. */
  return `<details data-cidade-bloco="${key}" class="rounded-2xl border border-sand-300 bg-sand-50 p-3"><summary class="text-sm font-extrabold text-charcoal-900 cursor-pointer">${escapeHTML(title)}</summary><div class="mt-2.5 text-xs text-charcoal-800/85 space-y-2">${inner}</div></details>`;
}
/* CHAPADA-VISIVEL-20-12: cartao na entrada com foto da cidade
   escolhida, so quando a cidade tem galeria. Toque leva pra
   secao Conheca, onde historia e fotos abrem no toque. */
function portalConhecaEntrada(cityName, page) {
  const galeria = page && page.blocks && Array.isArray(page.blocks.galeria)
    ? page.blocks.galeria.filter((f) => f && f.url) : [];
  let cartao = document.getElementById("portal-conheca-entrada");
  if (!galeria.length) { if (cartao) cartao.remove(); return; }
  if (!cartao) {
    cartao = document.createElement("section");
    cartao.id = "portal-conheca-entrada";
    cartao.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3";
    const ancora = document.getElementById("cidade-monumento-card");
    if (ancora && ancora.parentNode) ancora.parentNode.insertBefore(cartao, ancora.nextSibling);
    else document.querySelector("main").appendChild(cartao);
  }
  const nome = cityName.replace(/-MG$/, "");
  cartao.innerHTML = `<a href="#conheca-cidade" class="flex items-center gap-3 bg-white rounded-3xl border-2 border-terracotta-500/40 p-3 shadow-sm">
      <img loading="lazy" decoding="async" src="${escapeHTML(galeria[0].url)}" alt="${escapeHTML(galeria[0].descricao || nome)}" class="w-24 h-20 shrink-0 rounded-2xl object-cover" />
      <span class="min-w-0">
        <span class="block font-display text-base font-extrabold text-charcoal-900">\u{1F4CD} Conhe\xE7a ${escapeHTML(nome)}</span>
        <span class="block text-xs font-bold text-charcoal-800/85">Hist\xF3ria e fotos da cidade \u2014 toque pra ver</span>
        <span class="block text-[10px] text-charcoal-800/70">Foto: ${escapeHTML(galeria[0].credito || "")}</span>
      </span>
      <span class="ml-auto text-xl font-extrabold text-terracotta-600">\u203A</span>
    </a>`;
}
/* FOTOS-LADO-20-12: carrossel proprio (arrasto com o dedo
   move a trilha), setas e contador; foto seguinte aparece
   um pedaco. Nao depende da rolagem nativa da faixa. */
function portalCidadeFotosVisiveis(page) {
  const fotos = page && page.blocks && Array.isArray(page.blocks.galeria)
    ? page.blocks.galeria.filter((f) => f && f.url && f.credito) : [];
  if (!fotos.length) return "";
  const indice = Math.min(fotos.length - 1,
    Math.max(0, window.__portalCidadeFotoIndice || 0));
  const seta = "position:absolute;top:38%;z-index:3;width:44px;height:44px;"
    + "border-radius:999px;border:2px solid #F5F4EF;background:rgba(32,58,85,.88);"
    + "color:#F5F4EF;font-size:28px;line-height:1;font-weight:900;cursor:pointer;"
    + "display:flex;align-items:center;justify-content:center;padding:0;"
    + "touch-action:manipulation;-webkit-tap-highlight-color:transparent";
  return `<div data-cidade-fotos-visiveis data-foto-lado data-indice="${indice}" data-total="${fotos.length}" style="position:relative;max-width:100%;min-width:0">`
    + `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">`
    + `<p class="text-[11px] font-bold text-charcoal-800/70">Deslize pro lado ou toque nas setas \u2192</p>`
    + `<span data-foto-contador style="flex:0 0 auto;background:#203A55;color:#F5F4EF;font-size:11px;font-weight:900;padding:3px 10px;border-radius:999px">${indice + 1}/${fotos.length}</span></div>`
    + `<div data-foto-janela style="overflow:hidden;max-width:100%;min-width:0;touch-action:pan-y;overscroll-behavior-x:contain;cursor:grab;border-radius:16px">`
    + `<div data-foto-trilha style="display:flex;gap:12px;will-change:transform;transition:transform .32s ease">`
    + fotos.map((f, i) => `
          <figure style="flex:0 0 86%;max-width:420px;margin:0" class="rounded-2xl border border-sand-300 bg-white overflow-hidden">
            <img draggable="false" loading="${i < 3 ? "eager" : "lazy"}" decoding="async" src="${escapeHTML(f.url)}" alt="${escapeHTML(f.descricao || "Foto da cidade")}" style="-webkit-user-drag:none;user-select:none;-webkit-touch-callout:none" class="portal-abrir-foto w-full h-48 object-cover" />
            <figcaption class="p-2.5 text-[11px] text-charcoal-800/80">${escapeHTML(f.descricao || "")} <span class="font-bold">Foto: ${escapeHTML(f.credito)}</span></figcaption>
          </figure>`).join("")
    + `</div></div>`
    + (fotos.length > 1
      ? `<button type="button" data-foto-seta="-1" aria-label="Foto anterior" onclick="portalCidadeFotoMover(this,-1)"${indice === 0 ? " disabled" : ""} style="${seta};left:6px;opacity:${indice === 0 ? ".35" : "1"}">\u2039</button>`
        + `<button type="button" data-foto-seta="1" aria-label="Pr\u00f3xima foto" onclick="portalCidadeFotoMover(this,1)"${indice === fotos.length - 1 ? " disabled" : ""} style="${seta};right:6px;opacity:${indice === fotos.length - 1 ? ".35" : "1"}">\u203a</button>`
      : "")
    + `</div>`;
}
function renderCityPage() {
  const cityName = state.selectedCity;
  const page = getCityPage(cityName);
  const legacy = document.getElementById("conheca-turmalina");
  const generic = document.getElementById("conheca-cidade");
  const nav = document.getElementById("nav-conheca-turmalina");
  if (nav) {
    nav.textContent = "\u{1F4CD} Conhe\xE7a " + cityName.replace(/-MG$/, "");
    nav.classList.remove("hidden");
    nav.setAttribute("href", page.legacySectionId ? "#conheca-turmalina" : "#conheca-cidade");
  }
  if (page.legacySectionId && legacy) {
    portalConhecaEntrada(cityName, page);
    legacy.classList.remove("hidden");
    if (generic) generic.classList.add("hidden");
    if (window.renderCommunityPlaces) renderCommunityPlaces();
    return;
  }
  if (legacy) legacy.classList.add("hidden");
  if (!generic) return;
  generic.classList.remove("hidden");
  /* CHAPADA-FOTOS-VISIVEIS-20-12: foto nao fica em acordeao
     escondido; galeria sai dos blocos e aparece visivel
     dentro de "Fotos e lugares" (abaixo). */
  const ordemVisivel = ["apresentacao", "historia", "cultura"];
  const blocksHtml = CITY_PAGE_BLOCKS
    .filter(([key]) => key !== "galeria")
    .map(([key, title], i) => [key, title, ordemVisivel.includes(key) ? ordemVisivel.indexOf(key) : 10 + i])
    .sort((a, b) => a[2] - b[2])
    .map(([key, title]) => cityPageBlockHtml(key, title, (page.blocks || {})[key])).join("");
  generic.style.scrollMarginTop = "90px";
  portalConhecaEntrada(cityName, page);
  const box = document.getElementById("conheca-cidade-conteudo");
  if (!box) return;
  /* CHAPADA-CLICA-20-12: sincronizar nao fecha o que a pessoa
     abriu clicando (mesma cidade); trocar de cidade nasce
     tudo fechado de novo. */
  const abertosAntes = box.dataset.cidade === cityName
    ? [...box.querySelectorAll("details[data-cidade-bloco][open]")].map((d) => d.dataset.cidadeBloco)
    : [];
  box.dataset.cidade = cityName;
  box.innerHTML = `
        <div>
          <h2 class="font-display text-2xl font-extrabold text-charcoal-900">\u{1F4CD} Conhe\xE7a ${escapeHTML(cityName)}</h2>
          ${page.credito ? `<p class="text-xs font-bold text-charcoal-800/80 mt-1">Informações enviadas por ${escapeHTML(page.credito)}</p>` : ""}
          ${page.fonteWiki ? `<p class="text-xs text-charcoal-800/70 mt-0.5">Fonte: <a class="font-bold underline" href="${escapeHTML(page.fonteWiki)}" target="_blank" rel="noopener">Wikipédia</a></p>` : ""}
        </div>
        ${blocksHtml ? '<p class="portal-toque-abrir text-[11px] font-bold text-charcoal-800/70">\u{1F447} Toque para abrir</p>' : ""}
        ${blocksHtml}
        <div class="rounded-2xl border border-sand-300 bg-sand-50 p-4 space-y-3">
          <p class="text-sm font-extrabold text-charcoal-900">\u{1F4F7} Fotos e lugares de ${escapeHTML(cityName)}</p>
          ${portalCidadeFotosVisiveis(page)}
          <div id="cidade-lugares-comunidade" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"></div>
          <div class="rounded-2xl border-2 border-dashed border-sand-300 bg-white p-4 text-center space-y-2">
            <p class="text-xs font-bold text-charcoal-800/80">\u{1F4F7} ${(page.blocks && page.blocks.galeria && page.blocks.galeria.length) ? "Conhece outro lugar bonito daqui? Manda a foto e escreve sobre ele." : "Ainda falta foto dos lugares de " + escapeHTML(cityName) + ". Conhece um lugar bonito daqui? Manda a foto e escreve sobre ele."}</p>
            <button type="button" onclick="openPlacePhotoForm('')" class="px-3.5 py-2 rounded-xl bg-terracotta-500 text-white text-xs font-extrabold">Enviar foto e escrever</button>
          </div>
          <p class="text-[11px] text-charcoal-800/70">A foto e o texto s\xF3 aparecem aqui depois que a Administradora aprovar.</p>
        </div>
        <div class="rounded-2xl border border-red-200 bg-red-50 p-4 space-y-2">
          <p class="text-sm font-extrabold text-red-900">\u{1F6A8} Emerg\xEAncia</p>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            <a href="tel:190" class="p-2.5 rounded-2xl bg-white border border-red-200"><span class="block font-display font-extrabold text-base text-red-800">190</span><span class="text-[10px] font-bold text-red-700 uppercase">Pol\xEDcia Militar</span></a>
            <a href="tel:192" class="p-2.5 rounded-2xl bg-white border border-red-200"><span class="block font-display font-extrabold text-base text-red-800">192</span><span class="text-[10px] font-bold text-red-700 uppercase">SAMU</span></a>
            <a href="tel:193" class="p-2.5 rounded-2xl bg-white border border-red-200"><span class="block font-display font-extrabold text-base text-red-800">193</span><span class="text-[10px] font-bold text-red-700 uppercase">Bombeiros</span></a>
            <a href="tel:199" class="p-2.5 rounded-2xl bg-white border border-red-200"><span class="block font-display font-extrabold text-base text-red-800">199</span><span class="text-[10px] font-bold text-red-700 uppercase">Defesa Civil</span></a>
          </div>
          <p class="text-[11px] text-red-900/80">N\xFAmeros oficiais e nacionais.</p>
        </div>
        ${blocksHtml ? "" : `
        <div class="rounded-2xl border border-sand-300 bg-sand-50 p-4 space-y-2">
          <p class="text-sm font-extrabold text-charcoal-900">\u{1F3D7}\uFE0F Em constru\xE7\xE3o</p>
          <p class="text-xs text-charcoal-800/85">Estamos pesquisando com moradores e fontes locais: bairros, distritos e povoados, comunidades rurais e quilombolas, pontos tur\xEDsticos, rios e cachoeiras, escolas e transporte escolar rural, hospitais, postos de sa\xFAde e farm\xE1cias, telefones \xFAteis e a hist\xF3ria da cidade \u2014 sem inventar nada. Mercados, com\xE9rcios, artes\xE3os e f\xE1bricas aparecem como an\xFAncio pago, pelo cadastro. Enquanto isso, os an\xFAncios, empresas, eventos e servi\xE7os aprovados da cidade j\xE1 aparecem nas se\xE7\xF5es do Portal aqui embaixo.</p>
          <p class="text-xs text-charcoal-800/85">Voc\xEA \xE9 daqui e quer ajudar a contar a hist\xF3ria da sua cidade ou revisar as informa\xE7\xF5es? Fale com a gente na <a class="underline font-bold" href="#central-ajuda">Central de Ajuda</a>. Pra mandar foto de um lugar, use o bot\xE3o \u201CEnviar foto e escrever\u201D aqui em cima.</p>
        </div>`}
      `;
  if (abertosAntes.length) {
    box.querySelectorAll("details[data-cidade-bloco]").forEach((d) => {
      if (abertosAntes.includes(d.dataset.cidadeBloco)) d.open = true;
    });
  }
  if (window.renderCommunityPlaces) renderCommunityPlaces();
}
window.renderCityPage = renderCityPage;
const NATIVE_23_CATEGORIES = [
  "Produtos novos e usados",
  "Roupas",
  "Cal\xE7ados",
  "Bolsas e acess\xF3rios",
  "Beleza e cosm\xE9ticos",
  "Beb\xEAs e crian\xE7as",
  "Eletr\xF4nicos",
  "Celulares",
  "Computadores",
  "M\xF3veis",
  "Eletrodom\xE9sticos",
  "Casa e decora\xE7\xE3o",
  "Artesanato de barro do Vale",
  "Ve\xEDculos",
  "Motos",
  "Pe\xE7as e acess\xF3rios",
  "Im\xF3veis",
  "Casas",
  "Terrenos",
  "Aluguel e loca\xE7\xE3o",
  "Ch\xE1caras e s\xEDtios",
  "Servi\xE7os",
  "Profissionais",
  "Empresas e com\xE9rcios",
  "Alimenta\xE7\xE3o e delivery",
  "Restaurantes e lanchonetes",
  "Empregos e vagas",
  "Ofertas e promo\xE7\xF5es",
  "Agro e animais",
  "Esporte e lazer",
  "Sa\xFAde e bem-estar",
  "Educa\xE7\xE3o e cursos",
  "Turismo e hospedagem",
  "Oportunidades",
  "Classificados gerais"
];
/* EVENTOS-4-18-12: pedido da Adellia "deixa festa so
   trabalhador, do divino, Festur e trilhao". Meses ditados por
   ela 18/12: Divino julho, Trilhao maio, Festur setembro,
   Trabalhador 1 de maio. So mes/data ditados, nada inventado.
   FOTO-DIVINO-18-12: ela mandou a foto da Festa do Divino, a
   data "10 a 20 de julho de 2026", o tema e os destaques da
   programacao (texto dela); foto festa-divino.jpg na raiz,
   credito "Foto enviada pela Administradora".
   FOTO-FESTUR-18-12: ela mandou a arte do 38o FESTUR e a data
   (programacao principal 3 a 6 de setembro de 2026, atividades
   ate o dia 7); arte festa-festur.jpg na raiz, credito "Arte
   enviada pela Adellia (Prefeitura de Turmalina)".
   FOTO-TRILHAO-18-12: ela mandou a foto do 21o Trilhao da Balsa,
   22 e 23 de maio de 2026; foto festa-trilhao.jpg na raiz,
   credito "Foto enviada pela Administradora". Nome das festas em
   destaque mais bonito a pedido dela.
   FOTO-TRABALHADOR-18-12: ela mandou a arte da Festa do
   Trabalhador, 1 de maio na Praca da Matriz, com tema e
   programacao transcritos da arte; arte festa-trabalhador.jpg
   na raiz, credito "Arte enviada pela Adellia (Prefeitura de
   Turmalina)". */
const TURMALINA_TRADITIONAL_EVENTS = [
  { title: "Festa do Trabalhador", period: "1 de maio", statusLabel: "Pendente confirma\xE7\xE3o oficial", foto: "festa-trabalhador.jpg?v=20261218", fotoCredito: "Arte enviada pela Administradora (Prefeitura de Turmalina)", fotoFonte: "", descricao: "1 de maio, na Praça da Matriz.", tema: "O trabalho digno constrói um mundo melhor!", destaques: ["08h — Concentração dos cavaleiros e amazonas na nova sede do Pátio Municipal “Zé da Rita”", "Sorteio de brindes dos cavaleiros e amazonas durante a concentração (08h às 11h)", "11h — Saída da cavalgada do trabalhador em direção à Praça da Matriz", "12h — Chegada da cavalgada, almoço e pronunciamentos", "13h30 — Show com “Mistura Sertaneja”", "Sorteio de brindes ao longo da tarde", "17h — Show com o pagode “Chama Nós”", "20h — Show com “Banda Aliança”", "23h — DJ Castro"] },
  { title: "Festa do Divino", period: "10 a 20 de julho", statusLabel: "Pendente confirma\xE7\xE3o oficial", foto: "festa-divino.jpg?v=20261218", fotoCredito: "Foto enviada pela Administradora", fotoFonte: "", tema: "Divino Espírito Santo: O amor que tudo suporta e jamais se acaba", destaques: ["Novena do Divino (10/07 a 18/07, na Igreja da Matriz)", "27º Leilão de Bezerros (12/07, no Clube do Galope)", "Pousos do Divino", "Cortejo", "Alvorada", "Caminhada da Paz", "Almoço comunitário na Praça Horácio Viana (Praça da Matriz)"] },
  { title: "Festur", period: "3 a 7 de setembro", statusLabel: "Pendente confirma\xE7\xE3o oficial", foto: "festa-festur.jpg?v=20261218", fotoCredito: "Arte enviada pela Administradora (Prefeitura de Turmalina)", fotoFonte: "", descricao: "38º Festival da Canção de Turmalina — programação principal de 3 a 6 de setembro, com atividades estendidas até o dia 7." },
  { title: "Trilh\xE3o", period: "22 e 23 de maio", statusLabel: "Pendente confirma\xE7\xE3o oficial", foto: "festa-trilhao.jpg?v=20261218", fotoCredito: "Foto enviada pela Administradora", fotoFonte: "", descricao: "21º Trilhão da Balsa." }
];
const PARTICIPANT_ROLES_CONFIG = {
  usuario_comum: { label: "Usu\xE1rio comum / comprador", canPublishStory: true },
  vendedor_pf: { label: "Vendedor pessoa f\xEDsica", canPublishStory: true },
  loja_empresa: { label: "Loja ou empresa", canPublishStory: true },
  profissional_autonomo: { label: "Profissional aut\xF4nomo", canPublishStory: true },
  prestador_servicos: { label: "Prestador de servi\xE7os", canPublishStory: true },
  parceiro: { label: "Parceiro", canPublishStory: true },
  corretor_imobiliaria: { label: "Corretor ou imobili\xE1ria", canPublishStory: true },
  loja_veiculos: { label: "Loja de ve\xEDculos ou vendedor de ve\xEDculos", canPublishStory: true },
  ceo_equipe: { label: "CEO / Equipe Portal BR-367", canPublishStory: true }
};
const XP_LEVELS_DEFAULT = [
  { name: "Bronze", minXP: 0, color: "text-amber-800 bg-amber-100" },
  { name: "Prata", minXP: 10000, color: "text-slate-700 bg-slate-200" },
  { name: "Ouro", minXP: 50000, color: "text-yellow-800 bg-yellow-100" },
  { name: "Platina", minXP: 150000, color: "text-cyan-800 bg-cyan-100" },
  { name: "Esmeralda", minXP: 300000, color: "text-emerald-800 bg-emerald-100" },
  { name: "Rubi", minXP: 500000, color: "text-white bg-rose-700" },
  { name: "Diamante", minXP: 750000, color: "text-indigo-800 bg-indigo-100" },
  { name: "Lenda do Vale", minXP: 1000000, color: "text-white bg-gradient-to-r from-terracotta-600 to-ochre-600 ring-2 ring-ochre-500" }
];
const BEST_OF_MONTH_CATEGORIES = [
  { key: "comerciante_mes", title: "Comerciante do Mês", criteria: ["Comércio ativo e bem avaliado", "Sem denúncia procedente", "Participação de verdade no Portal"] },
  { key: "empresa_mes", title: "Empresa do Mês", criteria: ["Perfil completo e ativo", "Avaliações reais", "Sem denúncia procedente"] },
  { key: "servico_mes", title: "Serviço do Mês", criteria: ["Serviço claro e bem avaliado", "Atendimento de verdade", "Sem denúncia procedente"] },
  { key: "pessoa_destaque_mes", title: "Pessoa Destaque do Mês", criteria: ["Curte, comenta e participa de verdade", "Ajuda a comunidade", "Sem mentira, spam ou fraude"] },
  { key: "cidade_mes", title: "Cidade do Mês", criteria: ["Cidade com mais participação de verdade", "Comércio, serviço e moradores ativos", "Conteúdo útil para a cidade"] },
  { key: "evento_mes", title: "Evento do Mês", criteria: ["Evento aprovado e bem divulgado", "Informação certa de dia, hora e lugar", "Boa participação"] },
  { key: "foto_mes", title: "Foto do Mês", criteria: ["Foto autorizada de lugar do Vale", "Sem foto de rosto na postagem", "Crédito de quem mandou"] },
  { key: "receita_mes", title: "Receita do Mês", criteria: ["Receita enviada e aprovada", "Explicação simples", "Boa participação"] }
];
const NOTIFICATION_16_EVENTS = [
  "Novo interessado",
  "An\xFAncio aprovado ou recusado",
  "An\xFAncio pr\xF3ximo do vencimento",
  "An\xFAncio expirado",
  "Pagamento confirmado",
  "Cr\xE9dito recebido ou utilizado",
  "Novo seguidor",
  "Curtida",
  "Coment\xE1rio",
  "Novo Story",
  "Resposta de suporte",
  "Conquista de XP",
  "Mudan\xE7a de n\xEDvel",
  "Resultado de ranking",
  "Campanhas",
  "Novidades relevantes da cidade"
];
const ADMIN_AUTHORIZED_EMAIL = "senaadellia0@gmail.com";
const SUPPORT_WHATSAPP = "5538999401269";
const CITY_CHANGE_COOLDOWN_DAYS = 30;
const STORAGE_KEY = "PORTAL_BR367_COMPLETE_STATE_V1";
const state = {
  selectedCity: "Turmalina-MG",
  selectedCategory: "ALL",
  categoriesExpanded: false,
  activeDirectoryTab: "guia",
  activeAwardTab: "categorias",
  activeInstitutionalTab: "sobre",
  isAdmin: false,
  activeAdminModule: "relatorios",
  currentParticipant: null,
  deferredInstallPrompt: null,
  participants: [],
  ads: [],
  events: [],
  stories: [],
  foodPlaces: [],
  mobilityDrivers: [],
  emergencyProviders: [],
  directoryItems: [],
  tickets: [],
  reports: [],
  feedbacks: [], /* FEEDBACK-19-12 */
  payments: [],
  boosts: [],
  notifications: [],
  banners: [],
  creditLedger: [],
  adminAuditLog: [],
  awardData: {
    edition: "1\xAA Edi\xE7\xE3o \u2014 2027",
    votingEnabled: false,
    inscriptionsOpen: false,
    regulations: "Regulamento oficial em defini\xE7\xE3o pela administra\xE7\xE3o do PORTAL BR-367.",
    categories: ["Empresa Destaque", "Profissional Destaque", "Vendedor Destaque", "Cultura & Eventos Tradicionais", "Turismo & Gastronomia", "Destaque Comunit\xE1rio"],
    inscriptions: [],
    jurors: [],
    winners: [],
    history: [{ year: "2027", status: "Estrutura preparada \u2014 regras finais pendentes" }]
  },
  bestOfMonth: {
    referenceMonth: "Janeiro / 2027",
    winners: {}
  },
  legalInfo: {
    brandName: "PORTAL BR-367",
    portalBrandName: "PORTAL BR-367",
    corporateName: "Adellia Pinheiro Sena",
    cnpj: "",
    address: "Turmalina-MG",
    legalRepresentative: "Adellia Pinheiro Sena",
    termsVersion: "v1.0 (05/01/2027)"
  },
  settings: {
    cities: [...ALL_55_CITY_NAMES],
    cityOverrides: {},
    categories: [...NATIVE_23_CATEGORIES],
    storyExpirationHours: 24,
    promoSlotsTotal: 50,
    promoDiscountPercent: 50,
    avulsoPrices: {
      "7": { label: "7 dias", price: 50, note: "Refer\xEAncia inicial" },
      "15": { label: "15 dias", price: 80, note: "" },
      "30": { label: "30 dias", price: 120, note: "" },
      "60": { label: "60 dias", price: 200, note: "Avulso 60 dias" },
      "90": { label: "90 dias", price: 270, note: "Avulso 90 dias" },
      "180": { label: "180 dias", price: 450, note: "Avulso 180 dias" }
    },
    annualPack500: { price: 500, unusedDailyRule: "perde_no_dia", enabled: false }, /* SEM-PLANO500-18-12 */
    annualPack700: { price: 700, eligibilityRule: "todas_categorias" },
    commercialPlans: {
      Gratuito: { priceLabel: "R$ 0,00", benefits: "Perfil b\xE1sico e intera\xE7\xE3o gratuita para compradores. Aparecer no guia de empresas \xE9 pago." },
      B\u00E1sico: { priceLabel: "Consulte valores", benefits: "Mais an\xFAncios ativos, Stories e suporte dedicado." },
      Profissional: { priceLabel: "Consulte valores", benefits: "Maior limite de an\xFAncios, visibilidade regional e m\xE9tricas." },
      Premium: { priceLabel: "Consulte valores", benefits: "Mais an\xFAncios ativos, maior visibilidade, estat\xEDsticas avan\xE7adas, Selo Premium, prioridade em promo\xE7\xF5es, vitrine exclusiva, banners e ferramentas especiais." }
    },
    welcomeCredits: 0, publicationCreditCosts: { anuncio: 0, evento: 0, gastronomia: 0, mobilidade: 0, socorro: 0, story: 0, quick: 0, boost: 0 }, creditPackages: [], /* VALORES-XP-19-12 */
    rechargeConfig: {
      enabled: false,
      providerIntegrated: false,
      providerName: "Pendente integra\xE7\xE3o e testes com fornecedor real",
      operators: ["Vivo", "Claro", "TIM", "Oi (se dispon\xEDvel)", "Algar", "Outras"]
    },
    mercadoPagoConfig: {
      mode: "sandbox",
      webhookConfirmedOnly: true,
      note: "Libera\xE7\xE3o depois da confirma\xE7\xE3o do pagamento."
    },
    xpRules: {
      completeProfile: 50,
      confirmWhatsApp: 30,
      approvedAd: 40,
      legitimateUpdate: 15,
      validReview: 25,
      campaignJoin: 35,
      activeReferral: 100
    },
    xpLevels: JSON.parse(JSON.stringify(XP_LEVELS_DEFAULT))
  }
};
function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      selectedCity: state.selectedCity,
      /* CIDADE-SEM-PISCAR-17-12 */
      participants: state.participants,
      ads: state.ads,
      events: state.events,
      stories: state.stories,
      foodPlaces: state.foodPlaces,
      mobilityDrivers: state.mobilityDrivers,
      emergencyProviders: state.emergencyProviders,
      directoryItems: state.directoryItems,
      tickets: state.tickets,
      reports: state.reports,
      feedbacks: state.feedbacks, /* FEEDBACK-19-12 */
      payments: state.payments,
      boosts: state.boosts,
      notifications: state.notifications,
      banners: state.banners,
      creditLedger: state.creditLedger,
      adminAuditLog: state.adminAuditLog,
      awardData: state.awardData,
      bestOfMonth: state.bestOfMonth,
      legalInfo: state.legalInfo,
      settings: state.settings
    }));
  } catch (e) {
    console.warn("Erro ao salvar no armazenamento local:", e);
  }
}
function loadState() {
  try {
    if (ALL_55_CITY_NAMES.includes(window.__portalInitialCity)) state.selectedCity = window.__portalInitialCity;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    let parsed = null;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      parsed = null;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {
      }
      return;
    }
    const LISTAS = ["participants", "ads", "events", "stories", "foodPlaces", "mobilityDrivers", "emergencyProviders", "directoryItems", "tickets", "reports", "feedbacks", "payments" /* FEEDBACK-19-12 */, "boosts", "notifications", "banners", "creditLedger", "adminAuditLog"];
    LISTAS.forEach((k) => {
      if (Array.isArray(parsed[k])) state[k] = parsed[k].filter((x) => x && typeof x === "object");
    });
    if (parsed.settings && typeof parsed.settings === "object" && !Array.isArray(parsed.settings)) {
      const padrao = state.settings;
      state.settings = { ...padrao, ...parsed.settings };
      ["cities", "categories", "xpLevels"].forEach((k) => {
        if (!Array.isArray(state.settings[k]) || !state.settings[k].length) state.settings[k] = padrao[k];
      });
      if (!state.settings.cityOverrides || typeof state.settings.cityOverrides !== "object") state.settings.cityOverrides = padrao.cityOverrides || {};
      state.settings.annualPack500 = { ...padrao.annualPack500, ...(state.settings.annualPack500 || {}), enabled: false }; /* SEM-PLANO500-18-12 */
    }
    if (parsed.legalInfo && typeof parsed.legalInfo === "object" && !Array.isArray(parsed.legalInfo)) {
      state.legalInfo = { ...state.legalInfo, ...parsed.legalInfo };
    }
    ["awardData", "bestOfMonth"].forEach((k) => {
      if (parsed[k] && typeof parsed[k] === "object" && !Array.isArray(parsed[k])) state[k] = parsed[k];
    });
    if (typeof parsed.selectedCity === "string") state.selectedCity = parsed.selectedCity;
    if (!state.legalInfo.corporateName) state.legalInfo.corporateName = "Adellia Pinheiro Sena";
    if (!state.legalInfo.address) state.legalInfo.address = "Turmalina-MG"; /* RESPONSAVEL-21-12 */
    if (!state.legalInfo.legalRepresentative) state.legalInfo.legalRepresentative = "Adellia Pinheiro Sena"; /* RESPONSAVEL-21-12 */
    if (state.legalInfo.brandName === "SENA CONECTA") state.legalInfo.brandName = "PORTAL BR-367";
    if (window.portalNormalizeXpScale) window.portalNormalizeXpScale();
    if (window.portalCreditConfig) window.portalCreditConfig();
    ["Brechó da cidade", "Veículo à venda", "Artesanato de barro do Vale", "Queijo curado", "Ração a granel", "Brechó infantil", "Gelo pra festa", "Carregador e capinha de celular", "Produto da roça", "Lenha, carvão e ração", "Tempero, pimenta e conserva caseira", "Terra, lote e casa na roça (confira o documento)", "Pinga artesanal e licor (só maior de idade)", "Rede e tapete", "Gado, cavalo e galinha", "Doce, rapadura e requeijão", "Bicicleta, celular e eletro usado"].forEach((c) => {
      if (!state.settings.categories.includes(c)) state.settings.categories.splice(12, 0, c);
    });
    if (window.portalMigrateEventAds) window.portalMigrateEventAds(false); /* EVENTOS-SEPARADO-17-12 */
    if (ALL_55_CITY_NAMES.includes(window.__portalInitialCity)) {
      /* CEU-DINAMICO-17-12: cidade inicial (URL/ultima escolhida)
         manda no estado, no clima e no ceu. */
      state.selectedCity = window.__portalInitialCity;
    } else if (!ALL_55_CITY_NAMES.includes(state.selectedCity)) {
      const salva = localStorage.getItem("PORTAL_BR367_SELECTED_CITY");
      state.selectedCity = ALL_55_CITY_NAMES.includes(salva) ? salva : "Turmalina-MG";
    }
    const uid = localStorage.getItem("PORTAL_BR367_USER_ID") || sessionStorage.getItem("PORTAL_BR367_USER_ID"); /* USUARIO-UNICO-17-12 */
    if (uid) state.currentParticipant = state.participants.find((p) => p.id === uid) || null;
    /* REVISAO-TEXTOS-20-12: admin nasce trancado a cada
       abertura; sessao guardada no aparelho nao destranca
       mais (so a senha certa, na hora). */
    state.isAdmin = false;
    try {
      localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION");
      localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION_AT");
    } catch (e) {}
  } catch (e) {
    console.warn("Erro ao carregar estado:", e);
  }
}

/* EVENTOS-SEPARADO-17-12: Eventos e festas não é categoria de classificado.
   Fica só na Agenda de Eventos. Anúncio antigo nessa categoria migra para
   Eventos com o mesmo id (a linha sincronizada vira portal_event). */
window.portalIsEventCategory = function(cat) {
  return String(cat || "").trim().toLowerCase() === "eventos e festas";
};
window.portalIsRecipeCategory = function(cat) {
  return String(cat || "").trim().toLowerCase() === "receitas";
};
window.portalIsOwnSectionCategory = function(cat) {
  return window.portalIsEventCategory(cat) || window.portalIsRecipeCategory(cat);
};
window.portalRenderCommunityRecipes = function() {
  var box = document.getElementById("receitas-comunidade");
  if (!box) return;
  var list = (state.ads || []).filter(function(a) {
    return a && window.portalIsRecipeCategory(a.category) && a.status === "aprovado" && !a.concludedStatus && !a.paused && !(typeof isAdExpired === "function" && isAdExpired(a)) && window.portalItemInSelectedCity(a);
  }).sort(function(a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
  if (!list.length) { box.innerHTML = ""; box.classList.add("hidden"); return; }
  box.classList.remove("hidden");
  box.innerHTML = '<h3 class="font-display font-extrabold text-base text-charcoal-900 mt-5">Receitas da comunidade — ' + escapeHTML(state.selectedCity) + '</h3>'
    + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">'
    + list.map(function(ad) {
        var foto = ad.photos && ad.photos[0] ? '<img loading="lazy" decoding="async" src="' + escapeHTML(ad.photos[0]) + '" alt="' + escapeHTML(ad.title || "Receita") + '" class="w-full h-36 object-cover rounded-2xl" />' : "";
        var apagar = window.portalPodeApagarAd(ad)
          ? '<button type="button" onclick="deleteMyAd(\'' + escapeHTML(ad.id) + '\')" class="px-3 py-1.5 rounded-lg bg-red-600 text-white text-[11px] font-bold">Apagar receita</button>' : "";
        return '<article class="bg-white border border-sand-300 rounded-3xl overflow-hidden p-4 space-y-2">' + foto
          + '<h4 class="font-display font-bold text-sm text-charcoal-900">' + escapeHTML(ad.title || "Receita") + '</h4>'
          + '<p class="text-xs text-charcoal-800/80">' + escapeHTML(ad.description || "") + '</p>'
          + (ad.specificInfo ? '<p class="text-[11px] text-charcoal-800/75">' + escapeHTML(ad.specificInfo) + '</p>' : "")
          + (ad.authorName ? '<p class="text-[11px] text-charcoal-800/60">' + escapeHTML(ad.authorName) + ' • ' + escapeHTML(window.portalReachLabel(ad)) + '</p>' : "")
          + apagar + '</article>';
      }).join("") + '</div>';
};
window.portalEventFromClassifiedAd = function(ad) {
  var sf = ad.specificFields || {};
  var clean = { ...ad };
  delete clean.category;
  delete clean._rowId;
  var created = Number(ad.createdAt) || 0;
  var expires = Number(ad.expiresAt) || (created ? created + (Number(ad.duration) > 0 ? Number(ad.duration) : 30) * 864e5 : 0);
  var encerrado = Boolean(ad.concludedStatus || ad.paused || (expires && expires < Date.now()));
  return {
    ...clean,
    id: ad.id,
    migratedFromAdId: ad.id,
    migratedFromCategory: "Eventos e festas",
    city: ad.city || ad.originCity || state.selectedCity,
    originCity: ad.originCity || ad.city || state.selectedCity,
    serviceCities: Array.isArray(ad.serviceCities) ? ad.serviceCities : [],
    reachAuthorized: Boolean(ad.reachAuthorized),
    title: ad.title || "Evento",
    description: ad.description || "",
    address: ad.address || sf["Local"] || "",
    openTime: ad.openTime || sf["Data"] || "",
    eventPhase: encerrado ? "Encerrado" : (ad.eventPhase || "Anunciado"),
    photos: Array.isArray(ad.photos) ? ad.photos : [],
    photoCredit: ad.photoCredit || "",
    photoAuthorized: Boolean(ad.photoAuthorized),
    status: ad.status || "pendente",
    createdAt: created || Date.now()
  };
};
window.portalMigrateEventAds = function(syncRemote) {
  if (!state.settings) state.settings = {};
  if (Array.isArray(state.settings.categories)) {
    /* SO-VAGA-19-12: procurando emprego saiu; so vaga oferecida. */
    state.settings.categories = state.settings.categories.filter(function(c) { return !window.portalIsOwnSectionCategory(c) && c !== "Procuro emprego"; });
  }
  if (window.portalIsOwnSectionCategory(state.selectedCategory) || state.selectedCategory === "Procuro emprego") state.selectedCategory = "ALL";
  if (!Array.isArray(state.ads)) state.ads = [];
  if (!Array.isArray(state.events)) state.events = [];
  var antigos = state.ads.filter(function(a) { return a && window.portalIsEventCategory(a.category); });
  if (!antigos.length) return 0;
  state.ads = state.ads.filter(function(a) { return !(a && window.portalIsEventCategory(a.category)); });
  antigos.forEach(function(ad) {
    var ev = window.portalEventFromClassifiedAd(ad);
    var idx = state.events.findIndex(function(e) { return e && e.id === ev.id; });
    if (idx >= 0) {
      state.events[idx] = { ...ev, ...state.events[idx], migratedFromAdId: ev.id, migratedFromCategory: "Eventos e festas" };
      ev = state.events[idx];
    } else {
      state.events.push(ev);
    }
    if (syncRemote && window.syncPortalItem && !(window.portalDeletedIds && window.portalDeletedIds.has(ev.id))) {
      window.syncPortalItem("evento", ev);
    }
  });
  state.events.sort(function(a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
  return antigos.length;
};
function escapeHTML(str) {
  return String(str != null ? str : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
/* FOTO-PERFIL-17-12 */
window.portalInitials = function(name) {
  var parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  return ((parts[0] || "?")[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
};
window.portalAvatarHTML = function(name, url, cls) {
  cls = cls || "w-9 h-9 text-xs";
  if (url) return '<img loading="lazy" decoding="async" src="' + escapeHTML(url) + '" alt="Foto de perfil de ' + escapeHTML(name || "") + '" class="' + cls + ' rounded-full object-cover shrink-0 border border-sand-300" onerror="this.outerHTML=window.portalAvatarHTML(this.alt.replace(/^Foto de perfil de /,\'\'),\'\',\'' + cls + '\')" />';
  return '<span aria-hidden="true" class="' + cls + ' rounded-full shrink-0 inline-flex items-center justify-center font-display font-extrabold text-white" style="background:linear-gradient(135deg,#b4532a,#d97706)">' + escapeHTML(window.portalInitials(name)) + '</span>';
};
window.portalAvatarUrlFor = function(item) {
  if (!item) return "";
  if (item.authorAvatarUrl) return item.authorAvatarUrl;
  if (item.avatarUrl) return item.avatarUrl;
  var id = item.authorId || item.participantId || item.id;
  var person = (state.participants || []).find(function(u) { return u.id === id; });
  if (person && person.avatarUrl) return person.avatarUrl;
  var comp = (window.portalCompanyProfilesAll || window.portalCompanyProfiles || []).find(function(c) { return c.participantId === id || (item.authorName && c.title === item.authorName); });
  return comp ? comp.avatarUrl || "" : "";
};
window.portalAuthorAvatarHTML = function(item, cls) {
  return window.portalAvatarHTML(item && (item.authorName || item.title || item.participantName) || "", window.portalAvatarUrlFor(item), cls);
};
window.portalSyncAvatarEverywhere = function(person) {
  if (!person) return;
  var url = person.avatarUrl || "";
  (state.ads || []).forEach(function(a) { if (a.authorId === person.id) { a.authorAvatarUrl = url; if (window.syncAdToSupabase) syncAdToSupabase(a); } });
  [["evento", state.events], ["gastronomia", state.foodPlaces], ["mobilidade", state.mobilityDrivers], ["socorro", state.emergencyProviders]].forEach(function(pair) {
    (pair[1] || []).forEach(function(x) { if (x.authorId === person.id) { x.authorAvatarUrl = url; if (window.syncPortalItem) syncPortalItem(pair[0], x); } });
  });
  (state.stories || []).forEach(function(x) { if (x.authorId === person.id) x.authorAvatarUrl = url; });
};

/* CREDITOS-BOAS-VINDAS-17-12 */
window.portalFormatXP = function(n) {
  return Math.max(0, Math.floor(Number(n) || 0)).toLocaleString("pt-BR");
};
window.portalXpScale = function() {
  return JSON.parse(JSON.stringify(XP_LEVELS_DEFAULT));
};
window.portalNormalizeXpScale = function() {
  if (!state.settings) state.settings = {};
  state.settings.xpLevels = window.portalXpScale();
  return state.settings.xpLevels;
};
window.portalCreditConfig = function() { /* VALORES-XP-19-12: sem credito por enquanto, mesmo com config antiga salva */
  if (!state.settings) state.settings = {};
  state.settings.welcomeCredits = 0;
  state.settings.publicationCreditCosts = { anuncio: 0, evento: 0, gastronomia: 0, mobilidade: 0, socorro: 0, story: 0, quick: 0, boost: 0 };
  state.settings.creditPackages = [];
  return state.settings;
};
window.portalPublicationCost = function(type) {
  var cfg = window.portalCreditConfig();
  return Math.max(0, Math.floor(Number(cfg.publicationCreditCosts[type] || 0)));
};
window.portalIsCeo = function(p) { return Boolean(p && (p.isCEO || p.role === "ceo_equipe")); };
/* APAGAR-VISIVEL-19-12: quem pode apagar/editar a publicacao:
   admin, CEO/Equipe, dona pelo id, ou mesma pessoa com conta
   refeita (mesmo @ ou mesmo telefone/WhatsApp do anuncio ou
   do cadastro da autora). Outra pessoa nao ve o botao. */
window.portalPodeApagarAd = function(ad) {
  try {
    if (!ad) return false;
    if (state.isAdmin) return true;
    var eu = state.currentParticipant;
    if (!eu) return false;
    if (eu.isCEO || eu.role === "ceo_equipe") return true;
    if (eu.id && ad.authorId && eu.id === ad.authorId) return true;
    var normU = function(v) { return String(v || "").trim().toLowerCase().replace(/^@/, ""); };
    var normP = function(v) { var d = String(v || "").replace(/\D/g, ""); if ((d.length === 12 || d.length === 13) && d.indexOf("55") === 0) d = d.slice(2); return d; };
    var dono = (state.participants || []).find(function(x) { return x.id === ad.authorId; });
    var meuUser = normU(eu.username);
    if (meuUser && [ad.authorUsername, dono && dono.username].map(normU).indexOf(meuUser) >= 0) return true;
    var meuFone = normP(eu.whatsapp || eu.phone);
    if (meuFone.length >= 10) {
      var fones = [ad.protectedPhone, ad.whatsapp, ad.phone, dono && dono.whatsapp, dono && dono.phone].map(normP);
      if (fones.indexOf(meuFone) >= 0) return true;
    }
    return false;
  } catch (e) { return false; }
};
window.portalNaoQuerXp = function(p) { return Boolean(p && p.naoQuerXp); }; /* SEM-XP-19-12 */
window.portalToggleNaoQuerXp = function(el) { /* SEM-XP-19-12 */
  var p = state.currentParticipant;
  if (!p || window.portalIsCeo(p)) return;
  p.naoQuerXp = Boolean(el && el.checked);
  var reg = (state.participants || []).find(function(u) { return u.id === p.id; });
  if (reg && reg !== p) reg.naoQuerXp = p.naoQuerXp;
  if (p.naoQuerXp && typeof computeLevelFromXP === "function")
    p.lastNotifiedXpLevelMin = computeLevelFromXP(Number(p.xp || 0)).minXP;
  if (typeof saveState === "function") saveState();
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  if (typeof renderPublicRankings === "function") renderPublicRankings();
  if (typeof openParticipantDashboard === "function") openParticipantDashboard("resumo");
  if (typeof showToast === "function") showToast(p.naoQuerXp
    ? "Pronto: você não ganha mais XP nem aparece no ranking."
    : "Pronto: você voltou a ganhar XP.");
};
window.portalHasPaidPlan = function(p) { return Boolean(p && p.plan && p.plan !== "Gratuito"); };
window.portalCreditXpBadgeHTML = function(p) {
  if (!p) return "";
  if (window.portalIsCeo(p)) return '<span class="portal-creditos-xp inline-flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold"><span class="px-2 py-0.5 rounded-full bg-ochre-500/25 text-ochre-600">CEO/Equipe</span><span class="px-2 py-0.5 rounded-full bg-sand-100 text-charcoal-800">sem XP</span></span>';
  if (window.portalNaoQuerXp(p)) return '<span class="portal-creditos-xp inline-flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold"><span class="px-2 py-0.5 rounded-full bg-sand-100 text-charcoal-800">sem XP</span></span>'; /* SEM-XP-19-12 */
  var lvl = computeLevelFromXP(Number(p.xp || 0));
  return '<span class="portal-creditos-xp inline-flex flex-wrap items-center gap-1.5 text-[11px] font-extrabold">'
        + '<span data-nivel="' + escapeHTML(lvl.name) + '" class="portal-nivel px-2 py-0.5 rounded-full ' + escapeHTML(lvl.color || "bg-sand-100 text-charcoal-800") + '">' + (lvl.name === "Lenda do Vale" ? '◆ ' : '') + escapeHTML(lvl.name) + ' • ' + window.portalFormatXP(p.xp) + ' XP</span></span>';
};
window.portalXpScaleHTML = function(p) { /* CEO-SEM-XP-19-12 */
  if (p && (window.portalIsCeo(p) || window.portalNaoQuerXp(p))) return ""; /* SEM-XP-19-12 */
  var levels = window.portalXpScale();
  var atual = p && !window.portalIsCeo(p) ? computeLevelFromXP(Number(p.xp || 0)).name : "";
  return '<div class="portal-xp-escala bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-2">'
    + '<h4 class="font-display font-bold text-sm">Escala de XP até 1.000.000</h4>'
    + '<p class="text-[11px] text-charcoal-800/75">O XP é dividido entre os níveis de pedra: Bronze, Prata, Ouro, Platina, Esmeralda, Rubi, Diamante e <strong>Lenda do Vale</strong>.</p>'
    + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">'
    + levels.map(function(l, i) {
        var fim = levels[i + 1] ? window.portalFormatXP(levels[i + 1].minXP - 1) : null;
        var faixa = fim ? window.portalFormatXP(l.minXP) + ' a ' + fim + ' XP' : window.portalFormatXP(l.minXP) + ' XP ou mais';
        var destaque = l.name === "Lenda do Vale" ? ' ring-2 ring-ochre-500 shadow-sm' : '';
        var voce = atual === l.name ? ' <span class="font-extrabold">(você está aqui)</span>' : '';
        return '<div data-nivel="' + escapeHTML(l.name) + '" class="portal-nivel flex items-center justify-between gap-2 rounded-xl px-3 py-2 ' + escapeHTML(l.color || "bg-sand-100 text-charcoal-800") + destaque + '"><strong>' + (l.name === "Lenda do Vale" ? '◆ ' : '') + escapeHTML(l.name) + voce + '</strong><span class="font-bold whitespace-nowrap">' + faixa + '</span></div>';
      }).join("")
    + '</div></div>';
};
window.portalGrantWelcomeCredits = function(p) {
  if (!p || window.portalIsCeo(p) || p.welcomeCreditsGranted) return false;
  var amount = Math.max(0, Math.floor(Number(window.portalCreditConfig().welcomeCredits || 0)));
  p.credits = Math.max(0, Number(p.credits || 0)) + amount;
  p.welcomeCreditsGranted = true;
  p.welcomeCreditsAmount = amount;
  p.welcomeCreditsAt = Date.now();
  if (amount > 0 && typeof addCreditLedgerEntry === "function") addCreditLedgerEntry(p, "boas-vindas", amount, "Créditos de boas-vindas", "ledger-welcome-" + p.id);
  return true;
};
window.portalOpenBuyCredits = function() {
  ["publish-modal", "create-story-modal", "mercadopago-sandbox-modal"].forEach(function(id) { if (typeof closeModal === "function") closeModal(id); });
  if (state.currentParticipant && typeof openParticipantDashboard === "function") openParticipantDashboard("carteira");
  else if (typeof openParticipantGate === "function") openParticipantGate();
  showToast("Evento é R$ 89,90 por evento, sem crédito.", "error");
};
window.portalChargePublicationCredits = function(type, label, refId) {
  var p = state.currentParticipant;
  if (state.isAdmin || window.portalIsCeo(p) || window.portalHasPaidPlan(p) || (type === "story" && p && p.storyPaid)) return { ok: true, exempt: true, cost: 0 };
  if (!p) return { ok: false, cost: window.portalPublicationCost(type) };
  var cost = window.portalPublicationCost(type);
  if (cost <= 0) return { ok: true, exempt: true, cost: 0 };
  var ledgerId = "ledger-publish-" + String(refId || (type + "-" + Date.now()));
  if ((state.creditLedger || []).some(function(e) { return e.id === ledgerId; })) return { ok: true, alreadyCharged: true, cost: cost };
  if (Number(p.credits || 0) < cost) {
    showToast("Você precisa de " + cost + " crédito(s) para cadastrar evento e tem " + Math.max(0, Number(p.credits || 0)) + ". Compre créditos para continuar.", "error");
    return { ok: false, cost: cost, insufficient: true };
  }
  p.credits = Math.max(0, Number(p.credits || 0) - cost);
  if (typeof addCreditLedgerEntry === "function") addCreditLedgerEntry(p, "gasto", -cost, label || "Publicação no Portal", ledgerId);
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  return { ok: true, cost: cost, balance: p.credits };
};
window.portalShowLevelUpNotice = function(levelName) {
  var old = document.getElementById("portal-level-up-notice");
  if (old) old.remove();
  var box = document.createElement("div");
  box.id = "portal-level-up-notice";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-live", "polite");
  box.className = "fixed inset-0 z-[90] bg-charcoal-900/70 flex items-center justify-center p-4";
  box.innerHTML = '<div class="bg-white w-full max-w-sm rounded-3xl border border-sand-300 shadow-2xl p-6 text-center space-y-3">'
    + '<div class="text-4xl" aria-hidden="true">◆</div>'
    + '<h3 class="font-display font-extrabold text-xl text-terracotta-600">Você passou de nível!</h3>'
    + '<p class="text-sm text-charcoal-800">Você está no nível <strong>' + escapeHTML(levelName) + '</strong>.</p>'
    + '<button type="button" class="w-full py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold" onclick="document.getElementById(\'portal-level-up-notice\').remove()">Continuar</button></div>';
  document.body.appendChild(box);
};
window.portalBaselineXpLevel = function(p) {
  if (!p || (window.portalIsCeo(p) || window.portalNaoQuerXp(p))) return;
  if (p.lastNotifiedXpLevelMin === undefined || p.lastNotifiedXpLevelMin === null) {
    p.lastNotifiedXpLevelMin = computeLevelFromXP(Number(p.xp || 0)).minXP;
  }
};
window.portalMaybeAnnounceLevelUp = function(p, beforeXP) {
  if (!p || (window.portalIsCeo(p) || window.portalNaoQuerXp(p))) return false;
  var before = computeLevelFromXP(Number(beforeXP || 0));
  var after = computeLevelFromXP(Number(p.xp || 0));
  var marker = Number(p.lastNotifiedXpLevelMin || 0);
  if (after.minXP > before.minXP && after.minXP > marker) {
    p.lastNotifiedXpLevelMin = after.minXP;
    window.portalShowLevelUpNotice(after.name);
    if (typeof saveState === "function") saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    return true;
  }
  if (p.lastNotifiedXpLevelMin === undefined || p.lastNotifiedXpLevelMin === null) p.lastNotifiedXpLevelMin = after.minXP;
  return false;
};
window.portalCheckLevelUpOnOpen = function(p) {
  if (!p || (window.portalIsCeo(p) || window.portalNaoQuerXp(p))) return;
  if (p.lastNotifiedXpLevelMin === undefined || p.lastNotifiedXpLevelMin === null) { window.portalBaselineXpLevel(p); return; }
  var after = computeLevelFromXP(Number(p.xp || 0));
  if (after.minXP > Number(p.lastNotifiedXpLevelMin || 0)) {
    p.lastNotifiedXpLevelMin = after.minXP;
    window.portalShowLevelUpNotice(after.name);
    if (typeof saveState === "function") saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
  }
};

function normalizeCity(c) {
  return String(c || "").trim().toLowerCase();
}
function showToast(msg, type = "info") {
  const el = document.getElementById("portal-toast");
  if (!el) return;
  el.textContent = msg;
  el.className = `fixed top-5 right-5 z-[100] max-w-sm px-4 py-3 rounded-2xl shadow-2xl border text-xs font-bold ${type === "error" ? "bg-red-800 text-white border-red-400" : "bg-charcoal-900 text-white border-sand-400/30"}`;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 4e3);
}
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}
function copyTextToClipboard(text, label = "Texto") {
  const temp = document.createElement("textarea");
  temp.value = text;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
  showToast(`${label} copiado: ${text}`);
}
function pushNotification(eventType, title, detail, targetUserId = null, link = null) {
  const n = {
    id: "ntf-" + Date.now() + "-" + Math.floor(Math.random() * 99999),
    eventType,
    title,
    detail,
    targetUserId,
    link,
    read: false,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  state.notifications.unshift(n);
  saveState();
  updateNotificationBadge();
  if (window.syncPortalItem) syncPortalItem("notificacao", n);
}
function updateNotificationBadge() {
  const badge = document.getElementById("header-notif-badge");
  if (!badge) return;
  const unread = visibleNotifications().filter((n) => !n.read).length;
  if (unread > 0) {
    badge.textContent = unread;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}
function validateMediaFile(file, maxSizeMB = 15) {
  if (!file) return { ok: false, reason: "Arquivo ausente." };
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/webm"];
  if (!allowed.includes(file.type)) {
    return { ok: false, reason: "Formato n\xE3o aceito. Envie foto JPG, PNG ou WEBP (foto HEIC do iPhone precisa ser convertida antes)." };
  }
  if (file.size > maxSizeMB * 1024 * 1024) {
    return { ok: false, reason: `Arquivo excede o limite de ${maxSizeMB}MB.` };
  }
  return { ok: true };
}
function readFilesAsCompressedDataURLs(fileList, maxFiles = 4) {
  const files = Array.from(fileList || []).slice(0, maxFiles);
  return Promise.all(files.map((file) => new Promise((resolve) => {
    const check = validateMediaFile(file);
    if (!check.ok) {
      showToast(check.reason, "error");
      resolve(null);
      return;
    }
    if (file.type.startsWith("video/")) {
      const reader2 = new FileReader();
      reader2.onload = () => resolve({ type: "video", url: reader2.result, name: file.name });
      reader2.readAsDataURL(file);
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({ type: "image", url: canvas.toDataURL("image/jpeg", 0.78), name: file.name });
      };
      img.onerror = () => {
        showToast("N\xE3o consegui ler essa foto. Tente outra imagem JPG ou PNG.", "error");
        resolve(null);
      };
      img.src = ev.target.result;
    };
    reader.onerror = () => {
      showToast("N\xE3o consegui ler esse arquivo. Tente de novo.", "error");
      resolve(null);
    };
    reader.readAsDataURL(file);
  }))).then((arr) => arr.filter(Boolean));
}
function populateCityDropdowns() {
  if (window.portalMigrateEventAds) window.portalMigrateEventAds(false);
  if (!Array.isArray(state.settings.cities) || !state.settings.cities.length) state.settings.cities = [...ALL_55_CITY_NAMES];
  if (!Array.isArray(state.settings.categories)) state.settings.categories = [];
  if (!state.settings.cityOverrides || typeof state.settings.cityOverrides !== "object") state.settings.cityOverrides = {};
  const activeCities = [...state.settings.cities].sort((a, b) => a.localeCompare(b, "pt-BR")).filter((c) => {
    var _a;
    return ((_a = state.settings.cityOverrides[c]) == null ? void 0 : _a.active) !== false;
  });
  const optionsHTML = activeCities.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
  const globalSel = document.getElementById("global-city-selector");
  if (globalSel) {
    globalSel.innerHTML = optionsHTML;
    globalSel.value = state.selectedCity;
  }
  document.querySelectorAll(".city-dropdown-target").forEach((sel) => {
    const prev = sel.value;
    sel.innerHTML = optionsHTML;
    if (prev && activeCities.includes(prev)) sel.value = prev;
    else sel.value = state.selectedCity;
  });
  const admCitySel = document.getElementById("admin-global-city-filter");
  if (admCitySel) {
    const cur = admCitySel.value || "ALL";
    admCitySel.innerHTML = `<option value="ALL">Todas as ${state.settings.cities.length} Cidades do Vale</option>` + state.settings.cities.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
    admCitySel.value = cur;
  }
  const pubCatSel = document.getElementById("pub-category");
  if (pubCatSel) {
    pubCatSel.innerHTML = state.settings.categories.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
  }
}
window.portalUpdateCitySEO = function(cityName) {
  try {
    const title = `Portal BR-367 em ${cityName} \u2014 Tudo o que movimenta o Vale!`;
    const desc = `Classificados, empregos, eventos, empresas, gastronomia e servi\xE7os em ${cityName}, no Vale do Jequitinhonha. Portal BR-367.`;
    document.title = title;
    const set = (sel, val) => {
      const el = document.querySelector(sel);
      if (el) el.setAttribute("content", val);
    };
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', desc);
    set('meta[name="twitter:title"]', title);
    set('meta[name="twitter:description"]', desc);
    const url = "https://portalbr367.vercel.app/?cidade=" + encodeURIComponent(cityName);
    set('meta[property="og:url"]', url);
    const can = document.querySelector('link[rel="canonical"]');
    if (can) can.setAttribute("href", url);
  } catch (e) {
  }
};
window.changeSelectedCity = function(cityName) {
  if (!ALL_55_CITY_NAMES.includes(cityName)) cityName = "Turmalina-MG";
  state.selectedCity = cityName;
  try {
    localStorage.setItem("PORTAL_BR367_SELECTED_CITY", cityName);
  } catch (e) {
  }
  const globalCitySel = document.getElementById("global-city-selector");
  if (globalCitySel && globalCitySel.value !== cityName) globalCitySel.value = cityName;
  if (window.portalUpdateCitySEO) portalUpdateCitySEO(cityName);
  try {
    const u = new URL(location.href);
    u.searchParams.set("cidade", cityName);
    history.replaceState(null, "", u);
  } catch (e) {
  }
  document.querySelectorAll(".city-name-label").forEach((el) => el.textContent = cityName);
  if (window.__portalApplyHeroCity) window.__portalApplyHeroCity(cityName);
  const searchTitle = document.getElementById("portal-search-title");
  if (searchTitle) searchTitle.textContent = `O que voc\xEA procura em ${cityName}?`;
  document.querySelectorAll(".city-dropdown-target").forEach((sel) => {
    if (sel.id !== "rk-filter-city") sel.value = cityName;
  });
  const rkCity = document.getElementById("rk-filter-city");
  if (rkCity) rkCity.value = cityName;
  try {
    renderAllPortalSections();
  } catch (e) {
    console.warn(e);
  }
  if (window.updatePortalTopFollowers) updatePortalTopFollowers();
  try {
    renderCityPage();
  } catch (e) {
    console.warn(e);
  }
  if (window.updatePortalSky) updatePortalSky();
  if (window.loadPortalWeather) loadPortalWeather(cityName);
};
function getCityFullData(cityName) {
  var _a;
  const base = VALE_CITIES_DATA.find((c) => c.name === cityName) || {
    name: cityName,
    cep: "39600-000",
    micro: "Vale do Jequitinhonha",
    monument: `Pra\xE7a da Matriz \u2014 ${cityName}`,
    desc: "Munic\xEDpio do Vale do Jequitinhonha."
  };
  const cityKey = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s*-\s*mg\s*$/, "").trim();
  const overrides = state.settings.cityOverrides || {};
  const ov = overrides[cityName] || ((_a = Object.entries(overrides).find(([name]) => cityKey(name) === cityKey(cityName))) == null ? void 0 : _a[1]) || {};
  const approvedPhoto = (state.reports || []).filter((r) => {
    const type = String(r.targetType || r._type || "").toLowerCase();
    const status = String(r.status || "").toLowerCase();
    return (type.includes("monumento") || type === "monument_photo") && r.kind !== "lugar" && cityKey(r.city) === cityKey(cityName) && ["aprovado", "aprovada", "publicado", "publicada"].includes(status) && (r.imageUrl || r.url || r.photoUrl);
  }).sort((a, b) => Number(b.createdAt || b.updatedAt || 0) - Number(a.createdAt || a.updatedAt || 0))[0];
  return {
    ...base,
    cep: ov.cep || base.cep,
    monument: ov.monument || base.monument,
    imageUrl: ov.imageUrl || ov.url || ov.photoUrl || (approvedPhoto == null ? void 0 : approvedPhoto.imageUrl) || (approvedPhoto == null ? void 0 : approvedPhoto.url) || (approvedPhoto == null ? void 0 : approvedPhoto.photoUrl) || base.photo || "",
    photoCredit: (ov.imageUrl || ov.url || ov.photoUrl || approvedPhoto) ? "" : (base.photoCredit || ""),
    photoSource: (ov.imageUrl || ov.url || ov.photoUrl || approvedPhoto) ? "" : (base.photoSource || "")
  };
}
function renderCityMonumentCard() {
  const container = document.getElementById("city-monument-container");
  if (!container) return;
  const cityInfo = getCityFullData(state.selectedCity);
  const cityPage = getCityPage(state.selectedCity);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(cityInfo.monument + ", " + cityInfo.name.replace(/-MG$/, " MG"))}`;
  const lugarConfirmado = !/^Ainda estamos pesquisando/.test(cityInfo.monument) && !/\b(rios?|barragens?|ribeir[aã]o)\b/i.test(cityInfo.monument); // SEM-COMO-CHEGAR-RIOS-19-12
  const fallbackSVG = `
        <svg viewBox="0 0 400 220" role="img" aria-label="Ilustra\xE7\xE3o de igreja" class="w-full h-full object-cover bg-gradient-to-br from-sand-200 via-sand-100 to-terracotta-500/20">
          <rect width="400" height="220" fill="#F5EFE6"/>
          <circle cx="330" cy="48" r="22" fill="#D98A2B" opacity="0.35"/>
          <path d="M0 178 Q110 142 220 172 T400 162 L400 220 L0 220 Z" fill="#D6C4A5"/>
          <rect x="132" y="92" width="136" height="90" rx="4" fill="#FAF7F2" stroke="#9E422B" stroke-width="2.5"/>
          <polygon points="124,94 200,48 276,94" fill="#C2593F"/>
          <rect x="178" y="38" width="44" height="62" rx="3" fill="#FAF7F2" stroke="#9E422B" stroke-width="2.5"/>
          <polygon points="172,40 200,16 228,40" fill="#9E422B"/>
          <path d="M200 2 V18 M193 9 H207" stroke="#7D3220" stroke-width="4" stroke-linecap="round"/>
          <circle cx="200" cy="64" r="10" fill="#F3D194" stroke="#9E422B" stroke-width="2"/>
          <path d="M184 182 L184 138 A16 16 0 0 1 216 138 L216 182 Z" fill="#7D3220"/>
          <path d="M146 182 L146 146 A10 10 0 0 1 166 146 L166 182 Z M234 182 L234 146 A10 10 0 0 1 254 146 L254 182 Z" fill="#E8D9BE" stroke="#9E422B" stroke-width="1.6"/>
        </svg>
      `;
  container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <div class="lg:col-span-6 h-64 sm:h-72 relative bg-sand-200 overflow-hidden">
            <button type="button" onclick="openMonumentPhoto()" aria-label="Abrir foto do monumento" class="block w-full h-full cursor-pointer">
            ${cityInfo.imageUrl ? `<img loading="lazy" decoding="async" src="${escapeHTML(cityInfo.imageUrl)}" alt="${escapeHTML(cityInfo.monument)}" class="w-full h-full object-cover" />` : fallbackSVG}
            <span class="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-charcoal-900/85 text-white text-[11px] font-bold">${cityInfo.imageUrl ? "\u{1F50D} Abrir foto" : "Ainda sem foto autorizada do lugar"}</span>
            ${cityInfo.imageUrl ? "" : `<span class="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-sand-50/95 text-charcoal-900 text-[11px] font-bold">Ilustra\xE7\xE3o \u2014 n\xE3o \xE9 foto de ${escapeHTML(cityInfo.name)}</span>`}
            </button>
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold uppercase tracking-wider">
              <i class="fa-solid fa-landmark text-ochre-500 mr-1"></i>${escapeHTML(cityInfo.micro)}
            </span>
          </div>
          <div class="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-widest text-terracotta-600">\u26EA Cart\xE3o da cidade</p>
              <div class="flex flex-wrap items-start justify-between gap-2 mt-1">
                <h2 class="font-display text-2xl sm:text-3xl font-extrabold leading-tight text-charcoal-900">${escapeHTML(cityInfo.monument)}</h2>
                <div class="flex flex-wrap items-center gap-2">
                  <button type="button" onclick="copyTextToClipboard('${escapeHTML(cityInfo.cep)}', 'CEP de ${escapeHTML(cityInfo.name)}')" class="px-3 py-1.5 rounded-xl bg-sand-100 hover:bg-terracotta-500 hover:text-white border border-sand-300 text-xs font-extrabold text-charcoal-900 transition flex items-center gap-1.5">
                    <i class="fa-solid fa-envelopes-bulk text-terracotta-500"></i>
                    <span>CEP: ${escapeHTML(cityInfo.cep)}</span>
                    <i class="fa-regular fa-copy text-[11px]"></i>
                  </button>
                  ${lugarConfirmado ? `<a href="${mapsUrl}" target="_blank" rel="noopener" class="portal-como-chegar px-3.5 py-1.5 rounded-xl bg-charcoal-900 hover:bg-terracotta-600 text-white text-xs font-bold transition"><i class="fa-solid fa-route mr-1.5"></i>Como chegar</a>` : ""}
                </div>
              </div>
              <p class="text-xs sm:text-sm font-bold text-terracotta-700 mt-2">
                <i class="fa-solid fa-church mr-1.5"></i>${escapeHTML(cityInfo.name)}
              </p>
              <p class="text-xs sm:text-sm text-charcoal-800/85 mt-1.5">${escapeHTML(cityInfo.desc)}</p>${cityInfo.photoCredit ? `<p class="text-[11px] text-charcoal-800/70 mt-1.5">Foto: ${escapeHTML(cityInfo.photoCredit)}${cityInfo.photoSource ? ` • <a href="${escapeHTML(cityInfo.photoSource)}" target="_blank" rel="noopener" class="underline font-bold">ver a foto original</a>` : ""}</p>` : ""}${cityPage.status === "nao-iniciada" || cityPage.status === "pesquisando" ? `<p class="text-[11px] text-charcoal-800/70 mt-1.5">Página de ${escapeHTML(cityInfo.name)} em construção: pesquisando com moradores, sem inventar história nem foto.</p>` : ""}
            </div>
            <div class="flex flex-nowrap items-center gap-2 pt-2 border-t border-sand-200">
              <button type="button" onclick="copyTextToClipboard(location.origin + location.pathname + '?cidade=' + encodeURIComponent(state.selectedCity), 'Link de ' + state.selectedCity)" class="px-3.5 py-2 rounded-xl bg-sand-100 hover:bg-sand-200 border border-sand-300 text-charcoal-900 text-xs font-bold transition">\u{1F517} Link desta cidade</button>
              <label class="px-3.5 py-2 rounded-xl bg-sand-100 hover:bg-sand-200 border border-sand-300 text-charcoal-900 text-xs font-bold cursor-pointer transition whitespace-nowrap">
                <i class="fa-solid fa-camera mr-1.5 text-terracotta-500"></i>Enviar Foto do Monumento
                <input autocomplete="off" type="file" accept="image/*" onchange="handleResidentMonumentUpload(event)" class="hidden" />
              </label>
            </div>
          </div>
        </div>
      `;
}
window.openMonumentPhoto = function() {
  const cityInfo = getCityFullData(state.selectedCity);
  if (!cityInfo.imageUrl) {
    showToast("Ainda n\xE3o h\xE1 foto do monumento desta cidade. Envie uma pra gente!");
    return;
  }
  document.getElementById("monument-photo-img").src = cityInfo.imageUrl;
  document.getElementById("monument-photo-caption").textContent = cityInfo.monument + " \u2014 " + cityInfo.name;
  openModal("monument-photo-modal");
};
window.handleResidentMonumentUpload = async function(event) {
  const files = event.target.files;
  if (!files || !files.length) return;
  const compressed = await readFilesAsCompressedDataURLs(files, 1);
  if (!compressed.length) return;
  state.reports.unshift({
    id: "mon-" + Date.now(),
    targetType: "Foto do Monumento",
    city: state.selectedCity,
    title: `Foto enviada para ${state.selectedCity}`,
    senderName: state.currentParticipant ? [state.currentParticipant.firstName, state.currentParticipant.lastName].filter(Boolean).join(" ") : "",
    senderCity: (state.currentParticipant && state.currentParticipant.city) || state.selectedCity,
    imageUrl: compressed[0].url,
    status: "pendente",
    createdAt: Date.now()
  });
  saveState();
  if (window.syncMonumentPhoto) syncMonumentPhoto(state.reports[0]);
  if (state.isAdmin) renderAdminCentralModule();
  showToast("Foto enviada! A Administradora vai conferir e aprovar.");
};
/* ESPACO-FOTO-CIDADES-19-12: lugar + texto, mesmo fluxo de aprovacao */
function portalPlaceKey(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}
function approvedPlacePhotos(cityName) {
  return (state.reports || []).filter((r) => r.kind === "lugar" && portalPlaceKey(r.city) === portalPlaceKey(cityName) && ["aprovado", "aprovada", "publicado", "publicada"].includes(String(r.status || "").toLowerCase()) && r.imageUrl)
    .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
}
function placePhotoCardHtml(r) {
  return `<figure class="rounded-2xl border border-sand-300 bg-white overflow-hidden">
    <img loading="lazy" decoding="async" src="${escapeHTML(r.imageUrl)}" alt="${escapeHTML(r.placeName || "Lugar")} em ${escapeHTML(r.city || "")}" class="portal-abrir-foto w-full h-44 object-cover" />
    <figcaption class="p-2.5 space-y-1">
      <p class="text-xs font-extrabold text-charcoal-900">${escapeHTML(r.placeName || "")}</p>
      <p class="text-[11px] font-bold text-terracotta-700">\u{1F4CD} ${escapeHTML(r.city || "")}</p>
      ${r.placeText ? `<p class="text-[11px] text-charcoal-800/85">${escapeHTML(r.placeText)}</p>` : ""}
      ${r.senderName ? `<p class="text-[11px] text-charcoal-800/70">Foto e texto de <strong>${escapeHTML(r.senderName)}</strong></p>` : ""}
      ${r.placeName && !/\b(rios?|barragens?|ribeir[aã]o)\b/i.test(r.placeName) ? `<a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(r.placeName + ", " + String(r.city || "").replace(/-MG$/, " MG"))}" target="_blank" rel="noopener" class="portal-como-chegar inline-block mt-1 px-3 py-1.5 rounded-xl bg-charcoal-900 text-white text-[11px] font-extrabold">\u{1F9ED} Como chegar</a>` : ""}
    </figcaption>
  </figure>`;
}
window.renderCommunityPlaces = function() {
  const cityName = state.selectedCity;
  const approved = approvedPlacePhotos(cityName);
  const genericBox = document.getElementById("cidade-lugares-comunidade");
  if (genericBox) genericBox.innerHTML = approved.map(placePhotoCardHtml).join("");
  const turmalinaBox = document.getElementById("turmalina-lugares-comunidade");
  if (turmalinaBox) {
    turmalinaBox.innerHTML = portalPlaceKey(cityName) === "turmalina-mg" ? approved.map(placePhotoCardHtml).join("") : "";
    const approvedNames = new Set(approved.map((r) => portalPlaceKey(r.placeName)));
    document.querySelectorAll("#conheca-turmalina [data-place]").forEach((card) => {
      if (card.tagName !== "BUTTON") card.classList.toggle("hidden", approvedNames.has(portalPlaceKey(card.dataset.place)));
    });
  }
};
window.openPlacePhotoForm = function(placeName) {
  const nameInput = document.getElementById("place-photo-name");
  const senderInput = document.getElementById("place-photo-sender");
  if (nameInput) nameInput.value = placeName || "";
  const p = state.currentParticipant;
  if (senderInput && p && !senderInput.value) senderInput.value = [p.firstName, p.lastName].filter(Boolean).join(" ");
  openModal("place-photo-modal");
};
window.previewPlacePhoto = function(event) {
  const file = event.target.files && event.target.files[0];
  const img = document.getElementById("place-photo-preview");
  if (!file || !img) return;
  const reader = new FileReader();
  reader.onload = () => { img.src = reader.result; img.classList.remove("hidden"); };
  reader.readAsDataURL(file);
};
window.submitPlacePhoto = async function() {
  const placeName = (document.getElementById("place-photo-name").value || "").trim();
  const placeText = (document.getElementById("place-photo-text").value || "").trim();
  const senderName = (document.getElementById("place-photo-sender").value || "").trim();
  const files = document.getElementById("place-photo-file").files;
  if (!placeName) { showToast("Escreve o nome do lugar."); return; }
  if (!files || !files.length) { showToast("Escolhe a foto do lugar."); return; }
  const compressed = await readFilesAsCompressedDataURLs(files, 1);
  if (!compressed.length) { showToast("N\xE3o consegui ler essa foto. Tenta outra."); return; }
  state.reports.unshift({
    id: "lugar-" + Date.now(),
    targetType: "Foto do Monumento",
    kind: "lugar",
    city: state.selectedCity,
    placeName,
    placeText,
    senderName,
    senderCity: (state.currentParticipant && state.currentParticipant.city) || state.selectedCity,
    title: `Foto de lugar em ${state.selectedCity}: ${placeName}`,
    imageUrl: compressed[0].url,
    status: "pendente",
    createdAt: Date.now()
  });
  saveState();
  if (window.syncMonumentPhoto) syncMonumentPhoto(state.reports[0]);
  if (state.isAdmin) renderAdminCentralModule();
  closeModal("place-photo-modal");
  showToast("Foto enviada! A Administradora vai conferir e aprovar.");
};
let activeStoryIndex = 0;
let storyPaused = false;
let storyTimer = null;

/* PORTAL-EGRESS-25-12: cache curto + dedupe. Ads/stories ficam 5 min
   na sessao; participants so na memoria (nunca senha salva no aparelho).
   Escrita invalida a tabela. */
window.__portalSupaMem = window.__portalSupaMem || {};
window.__portalSupaInflight = window.__portalSupaInflight || {};
window.portalSupaInvalidate = function(table){
  Object.keys(window.__portalSupaMem).forEach(function(k){ if(k.indexOf(table+'|')===0) delete window.__portalSupaMem[k]; });
  try{ Object.keys(sessionStorage).forEach(function(k){ if(k.indexOf('PORTAL_SUPA_'+table+'_')===0) sessionStorage.removeItem(k); }); }catch(e){}
};
window.portalSupaCached = async function(table, query, loader){
  var key=table+'|'+(query||''), now=Date.now();
  var ttl=table==='participants'?60000:300000;
  var hit=window.__portalSupaMem[key];
  if(hit && now-hit.t<ttl) return JSON.parse(JSON.stringify(hit.rows));
  if(table!=='participants'){
    try{
      var raw=sessionStorage.getItem('PORTAL_SUPA_'+table+'_'+encodeURIComponent(query||''));
      var saved=raw?JSON.parse(raw):null;
      if(saved && now-saved.t<ttl && Array.isArray(saved.rows)){
        window.__portalSupaMem[key]=saved;
        return JSON.parse(JSON.stringify(saved.rows));
      }
    }catch(e){}
  }
  if(window.__portalSupaInflight[key]) return JSON.parse(JSON.stringify(await window.__portalSupaInflight[key]));
  var p=(async function(){ return await loader(); })();
  window.__portalSupaInflight[key]=p;
  try{
    var rows=await p;
    if(Array.isArray(rows)){
      var rec={t:Date.now(),rows:rows};
      window.__portalSupaMem[key]=rec;
      if(table!=='participants'){
        try{ sessionStorage.setItem('PORTAL_SUPA_'+table+'_'+encodeURIComponent(query||''),JSON.stringify(rec)); }catch(e){}
      }
    }
    return rows;
  } finally { delete window.__portalSupaInflight[key]; }
};
const SUPABASE_URL = "https://mqiiveyopiljnknikdgn.supabase.co";
const SUPABASE_KEY = "sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq";
async function supabaseStories(method, body, query) {
  if (method === "GET") return window.portalSupaCached("stories", query, () => supabaseStories("GET_RAW", body, query));
  if (method !== "GET_RAW") window.portalSupaInvalidate("stories");
  try {
    const res = await fetch(SUPABASE_URL + "/rest/v1/stories" + (query || ""), {
      method: method === "GET_RAW" ? "GET" : method,
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: body ? JSON.stringify(body) : void 0
    });
    if ((method === "GET" || method === "GET_RAW") && res.ok) return await res.json();
  } catch (e) {
  }
  return null;
}
async function loadSupabaseStories() {
  const rows = await supabaseStories("GET", null, "?select=id,author_name,city,caption,media_type,media_url,views,likes,created_at&order=created_at.desc&limit=100");
  if (!Array.isArray(rows)) return;
  const remote = rows.map((r) => ({ id: r.id, authorName: r.author_name, city: r.city, caption: r.caption, mediaType: r.media_type, mediaUrl: r.media_url, views: r.views || 0, likes: r.likes || [], status: "aprovado", createdAt: new Date(r.created_at).getTime() }));
  const ids = new Set(remote.map((r) => r.id));
  state.stories = remote.concat((state.stories || []).filter((item) => !ids.has(item.id) && item.status !== "aprovado"));
  saveState();
  renderStoriesBar();
}
try {
  loadSupabaseStories().catch(function() {
  });
} catch (e) {
}
async function supabaseAds(method, body, query) {
  if (method === "GET") return window.portalSupaCached("ads", query, () => supabaseAds("GET_RAW", body, query));
  if (method !== "GET_RAW") window.portalSupaInvalidate("ads");
  try {
    const res = await fetch(SUPABASE_URL + "/rest/v1/ads" + (query || ""), {
      method: method === "GET_RAW" ? "GET" : method,
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal,resolution=merge-duplicates" },
      body: body ? JSON.stringify(body) : void 0
    });
    if ((method === "GET" || method === "GET_RAW") && res.ok) return await res.json();
  } catch (e) {
  }
  return null;
}
window.portalDeletedIds = /* @__PURE__ */ new Set();
window.portalMarkDeleted = function(id) {
  if (!id) return;
  window.portalDeletedIds.add(id);
  supabaseAds("POST", { id: "deleted-" + id, data: { _type: "portal_deleted", id: "deleted-" + id, targetId: id, deletedAt: Date.now() } });
};
window.syncAdToSupabase = function(ad) {
  if (ad && !window.portalDeletedIds.has(ad.id)) supabaseAds("POST", { id: ad.id, data: ad });
};
window.deleteAdFromSupabase = function(id) {
  window.portalMarkDeleted(id);
  supabaseAds("DELETE", null, "?id=eq." + encodeURIComponent(id));
};
window.syncMonumentPhoto = function(r) {
  if (r) supabaseAds("POST", { id: r.id, data: { _type: "monument_photo", ...r } });
};
window.portalCompanyProfiles = [];
window.syncCompanyProfile = function(p) {
  if (!p || p.isCEO || p.role === "ceo_equipe" || !p.commercialName || window.portalDeletedIds.has("company-" + p.id)) return;
  supabaseAds("POST", { id: "company-" + p.id, data: { _type: "company_profile", id: "company-" + p.id, participantId: p.id, title: p.commercialName, category: p.category || "", description: p.bio || "", avatarUrl: p.avatarUrl || "", coverUrl: p.coverUrl || "", city: p.city || "", originCity: window.portalOriginCity ? window.portalOriginCity(p) : p.city || "", serviceCities: p.serviceCities || [], reachAuthorized: !!p.reachAuthorized, companyAddress: p.companyAddress || "", username: p.username || "", neighborhood: p.neighborhood || "", whatsapp: p.publicWhatsapp ? p.phoneDigits || "" : "", companyProfile: p.companyProfile || {}, likes: (p.companyProfile && p.companyProfile.likes) || [], views: (p.companyProfile && p.companyProfile.views) || 0, status: /* SERVICOS-EMPRESAS-19-12 */ p.deactivated ? "desativado" : (p.plan && p.plan !== "Gratuito" || state.isAdmin ? "aprovado" : "pendente"), updatedAt: Date.now() } });
};
const PORTAL_SYNC_KINDS = { evento: "portal_event", gastronomia: "portal_food", mobilidade: "portal_mobility", socorro: "portal_emergency", chamado: "portal_ticket", feedback: "portal_feedback" /* FEEDBACK-19-12 */, denuncia: "portal_report", trilha: "portal_admin_audit", notificacao: "portal_notification", pagamento: "portal_payment", credito: "portal_credit_ledger", cidade: "portal_city_override" };
window.syncPortalItem = function(kind, item) {
  const t = PORTAL_SYNC_KINDS[kind];
  if (t && item && !window.portalDeletedIds.has(item.id)) supabaseAds("POST", { id: item.id, data: { _type: t, ...item } });
};
window.deletePortalItem = function(id) {
  if (id) {
    window.portalMarkDeleted(id);
    supabaseAds("DELETE", null, "?id=eq." + encodeURIComponent(id));
  }
};
window.portalFollowersByCity = {};
window.portalFollowersTotal = 0;
window.updatePortalTopFollowers = function() {
  const c = document.getElementById("city-followers-count");
  if (c) c.textContent = ((window.portalFollowersByCity || {})[state.selectedCity] || 0).toLocaleString("pt-BR");
  const t = document.getElementById("portal-followers-total");
  if (t) t.textContent = (window.portalFollowersTotal || 0).toLocaleString("pt-BR");
  const l = document.getElementById("portal-followers-label");
  if (l) l.textContent = (window.portalFollowersTotal || 0) === 1 ? "seguidor" : "seguidores";
};
window.portalFollowDeviceId = function() {
  let dev = localStorage.getItem("PORTAL_BR367_DEVICE_ID");
  if (!dev) {
    dev = "dev-" + Date.now() + "-" + Math.floor(Math.random() * 1e9);
    localStorage.setItem("PORTAL_BR367_DEVICE_ID", dev);
  }
  return dev;
};
window.portalFollowKey = function() {
  const p = state.currentParticipant;
  return p && p.id ? "conta-" + p.id : "";
};
window.portalFollowRecordKey = function(d) {
  let raw = d.followerKey || d.deviceId || String(d._rowId || d.id || "").replace(/^follow-/, "");
  if (!raw) return "";
  return raw.indexOf("conta-") === 0 || raw.indexOf("aparelho-") === 0 ? raw : "aparelho-" + raw;
};
window.portalFollowSave = function(key, following, city) {
  if (!key || key.indexOf("conta-") !== 0) return Promise.resolve(null);
  return supabaseAds("POST", { id: "follow-" + key, data: { _type: "portal_follow", id: "follow-" + key, followerKey: key, deviceId: window.portalFollowDeviceId(), city: city || state.selectedCity, following: !!following, updatedAt: Date.now() } });
};
function applyPortalFollowers(rows) {
  const by = {};
  let total = 0;
  const latest = /* @__PURE__ */ new Map();
  rows.forEach((d) => {
    if (!d || d._type !== "portal_follow") return;
    const key = window.portalFollowRecordKey(d);
    if (!key) return;
    const prev = latest.get(key);
    if (!prev || (d.updatedAt || 0) >= (prev.updatedAt || 0)) latest.set(key, d);
  });
  latest.forEach((d, key) => {
    if (!d.following || key.indexOf("conta-") !== 0) return;
    total++;
    if (d.city) by[d.city] = (by[d.city] || 0) + 1;
  });
  const mine = latest.get(window.portalFollowKey());
  window.portalFollowMine = mine ? !!mine.following : null;
  if (mine && localStorage.getItem("PORTAL_BR367_FOLLOWING") !== (mine.following ? "1" : "0")) {
    localStorage.setItem("PORTAL_BR367_FOLLOWING", mine.following ? "1" : "0");
  }
  const alerts = /* @__PURE__ */ new Map();
  rows.forEach((d) => {
    if (!d || d._type !== "portal_whatsapp_alert") return;
    const key = window.portalFollowRecordKey(d);
    if (!key) return;
    const prev = alerts.get(key);
    if (!prev || (d.updatedAt || 0) >= (prev.updatedAt || 0)) alerts.set(key, d);
  });
  const myAlert = alerts.get(window.portalFollowKey());
  /* SININHO-FICA-19-12: so aplica o registro do servidor se
     ele for mais novo que a escolha guardada neste aparelho;
     registro velho/inativo nao volta o sininho pro silencioso. */
  if (myAlert && Number(myAlert.updatedAt || 0) >= Number(localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT_AT") || 0)) {
    localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", myAlert.active ? "1" : "0");
    localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT_AT", String(Number(myAlert.updatedAt || 0)));
  }
  window.portalFollowersByCity = by;
  window.portalFollowersTotal = total;
  window.updatePortalTopFollowers();
  if (window.renderFollowPortalButton) window.renderFollowPortalButton();
  if (window.renderWhatsAppAlertButton) window.renderWhatsAppAlertButton();
}
window.portalInstallsTotal = 0;
function applyPortalInstalls(rows) {
  const parent = /* @__PURE__ */ new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    let r = x;
    while (parent.get(r) !== r) r = parent.get(r);
    while (parent.get(x) !== r) {
      const n = parent.get(x);
      parent.set(x, r);
      x = n;
    }
    return r;
  };
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  const nodes = [];
  rows.forEach((d) => {
    if (!d || d._type !== "portal_app_install") return;
    const dev = d.deviceId ? "aparelho-" + d.deviceId : "";
    const conta = d.accountKey || "";
    if (!dev && !conta) return;
    if (dev) nodes.push(dev);
    if (conta) nodes.push(conta);
    if (dev && conta) union(dev, conta);
    else find(dev || conta);
  });
  window.portalInstallsTotal = new Set(nodes.map(find)).size;
}
window.portalRecordAppInstall = function(source) {
  try {
    const deviceId = window.portalFollowDeviceId();
    const accountKey = window.portalFollowKey ? window.portalFollowKey() : "";
    const sig = deviceId + "|" + accountKey;
    const last = JSON.parse(localStorage.getItem("PORTAL_BR367_INSTALL_SENT") || "null");
    if (last && last.sig === sig && Date.now() - last.at < 12 * 3600 * 1e3) return;
    let installedAt = Number(localStorage.getItem("PORTAL_BR367_INSTALLED_AT") || 0);
    if (!installedAt) {
      installedAt = Date.now();
      localStorage.setItem("PORTAL_BR367_INSTALLED_AT", String(installedAt));
    }
    localStorage.setItem("PORTAL_BR367_INSTALL_SENT", JSON.stringify({ sig, at: Date.now() }));
    supabaseAds("POST", { id: "install-" + deviceId, data: { _type: "portal_app_install", id: "install-" + deviceId, deviceId, accountKey, city: state.currentParticipant && state.currentParticipant.city || state.selectedCity, source: source || "", installedAt, updatedAt: Date.now() } });
  } catch (e) {
  }
};
window.updateFoodTimeHighlight = function() {
  const el = document.getElementById("nav-almocar-lanche");
  /* QUATRO-PERIODOS-20-12: periodo pelo horario de Brasilia */
  const periodo = window.__portalFoodPeriodNow
    ? window.__portalFoodPeriodNow() : null;
  if (!periodo) return;
  if (el) {
    if (el.textContent !== periodo.nav) el.textContent = periodo.nav;
    el.setAttribute("aria-label", periodo.nav + " agora");
    el.setAttribute("aria-current", "true");
    el.setAttribute("data-food-period", periodo.key);
    el.title = "Destaque agora pelo hor\xE1rio";
    el.classList.add("portal-horario-destaque");
    /* Todos os quatro periodos piscando suave no seu horario */
    el.classList.add("portal-comida-piscando");
    el.classList.toggle("portal-almocar-piscando",
      periodo.key === "almoco");
  }
  const faixa = document.getElementById("food-period-banner");
  if (faixa) {
    faixa.setAttribute("data-food-period", periodo.key);
    const t = document.getElementById("food-period-title");
    const d = document.getElementById("food-period-desc");
    const h = document.getElementById("food-period-hours");
    if (t && t.textContent !== periodo.titulo) t.textContent = periodo.titulo;
    if (d && d.textContent !== periodo.descricao) d.textContent = periodo.descricao;
    if (h && h.textContent !== periodo.horario) h.textContent = periodo.horario;
  }
  /* Busca rapida: par do periodo, nos mesmos dois botoes */
  periodo.rapidos.forEach(function (r, i) {
    var b = document.getElementById("quick-comida-" + (i + 1));
    if (!b || b.getAttribute("data-quick") === r[0]) return;
    b.setAttribute("data-quick", r[0]);
    b.setAttribute("onclick", "portalQuickSearch('" + r[0] + "')");
    b.setAttribute("aria-pressed", "false");
    b.classList.remove("bg-terracotta-500", "text-white");
    b.classList.add("bg-white");
    b.textContent = r[1];
  });
  /* Virou o periodo com a pagina aberta: locais trocam sozinhos */
  if (window.__portalFoodPeriodKey !== periodo.key) {
    const primeira = !window.__portalFoodPeriodKey;
    window.__portalFoodPeriodKey = periodo.key;
    if (!primeira && typeof renderFoodSection === "function") {
      try { renderFoodSection(); } catch (e) {}
    }
  }
};
try {
  window.updateFoodTimeHighlight();
} catch (e) {
}
async function loadSupabaseAds() {
  var _a;
  const rows = await supabaseAds("GET", null, "?select=id,data&order=created_at.desc&limit=120");
  if (!Array.isArray(rows)) return;
  const rawAll = rows.map((r) => r.data ? { ...r.data, _rowId: r.id } : null).filter(Boolean);
  rawAll.filter((a) => a._type === "portal_deleted" && a.targetId).forEach((a) => window.portalDeletedIds.add(a.targetId));
  const all = rawAll.filter((a) => a._type !== "portal_deleted" && !window.portalDeletedIds.has(a.id));
  const remote = all.filter((a) => !a._type);
  const ids = new Set(remote.map((a) => a.id));
  state.ads = remote.concat((state.ads || []).filter((a) => !ids.has(a.id) && !window.portalDeletedIds.has(a.id)));
  window.portalCompanyProfilesAll = all.filter((a) => a._type === "company_profile");
  window.portalCompanyProfiles = window.portalCompanyProfilesAll.filter((a) => a.status === "aprovado");
  /* RESOLVER-SITE-18-12: cidade pausada/ativada chega de outro aparelho */
  if (!state.settings.cityOverrides || typeof state.settings.cityOverrides !== "object") state.settings.cityOverrides = {};
  const remoteCityOverrides = all.filter((a) => a._type === "portal_city_override" && a.city);
  const remoteCityNames = new Set(remoteCityOverrides.map((a) => a.city));
  remoteCityOverrides.forEach((a) => {
    const local = state.settings.cityOverrides[a.city] || {};
    if (Number(a.updatedAt || 0) >= Number(local.updatedAt || 0)) {
      state.settings.cityOverrides[a.city] = { ...local, active: a.active !== false, updatedAt: Number(a.updatedAt || 0) };
    }
  });
  Object.entries(state.settings.cityOverrides).forEach(([city, ov]) => {
    if (ov && typeof ov.active === "boolean" && !remoteCityNames.has(city) && window.syncPortalItem) {
      const updatedAt = Number(ov.updatedAt || Date.now());
      ov.updatedAt = updatedAt;
      syncPortalItem("cidade", { id: "city-override-" + city, city, active: ov.active, updatedAt });
    }
  });
  if (typeof populateCityDropdowns === "function") populateCityDropdowns();
  const photos = all.filter((a) => a._type === "monument_photo");
  const pids = new Set(photos.map((a) => a.id));
  state.reports = photos.concat((state.reports || []).filter((r) => !pids.has(r.id)));
  applyPortalFollowers(all);
  applyPortalInstalls(all);
  window.__portalLastAdsAll = all;
  if (window.applyPortalReactions) window.applyPortalReactions(all);
  if (window.applyPortalRecipeVotes) window.applyPortalRecipeVotes(all); /* RECEITA-ADORO-19-12 */
  if (window.applyPortalDeactivated) window.applyPortalDeactivated(all); /* DESATIVAR-CONTA-19-12 */
  if (window.applyPortalStoryContacts) window.applyPortalStoryContacts(all);
  window.traditionalEventPhotos = {};
  all.filter((a) => a._type === "traditional_event_photo" && a.title && a.url).forEach((a) => {
    window.traditionalEventPhotos[a.title] = a;
  });
  [["portal_event", "events", "evento"], ["portal_food", "foodPlaces", "gastronomia"], ["portal_mobility", "mobilityDrivers", "mobilidade"], ["portal_emergency", "emergencyProviders", "socorro"]].forEach(([type, key, kind]) => {
    const remoteItems = all.filter((a) => a._type === type).map((a) => {
      const { _type, ...item } = a;
      return item;
    });
    const remoteIds = new Set(remoteItems.map((a) => a.id));
    const localOnly = (state[key] || []).filter((a) => !remoteIds.has(a.id) && !window.portalDeletedIds.has(a.id));
    localOnly.forEach((item) => window.syncPortalItem(kind, item));
    state[key] = remoteItems.concat(localOnly);
  });
  if (window.portalMigrateEventAds) window.portalMigrateEventAds(true); /* EVENTOS-SEPARADO-17-12 */
  if (window.portalRenderCommunityRecipes) window.portalRenderCommunityRecipes();
  if (localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1" && window.portalFollowMine !== true) {
    window.portalFollowSave(window.portalFollowKey(), true, ((_a = state.currentParticipant) == null ? void 0 : _a.city) || state.selectedCity).then(loadSupabaseAds);
  }
  mergePortalTicketsReportsAudit(all);
  saveState();
  renderAdsSection();
  renderCityMonumentCard();
  if (window.renderCityPage) renderCityPage();
  if (window.renderCommunityPlaces) renderCommunityPlaces();
  if (typeof renderDirectorySection === "function") renderDirectorySection();
  if (typeof renderEventsSection === "function") renderEventsSection();
  if (typeof renderFoodSection === "function") renderFoodSection();
  if (typeof renderMobilityAndEmergency === "function") renderMobilityAndEmergency();
  if (typeof renderPublicTickets === "function") renderPublicTickets();
  if (state.isAdmin) renderAdminCentralModule();
}
try {
  loadSupabaseAds().catch(function() {
  });
} catch (e) {
}
window.__portalWeatherKind = window.__portalInitialWeather || null; /* SOL-SEM-PISCAR-18-12 */
function portalSaoPauloParts(now) {
  /* TEMPO-CERTO-18-12: tudo no horario de Minas (America/Sao_Paulo),
     mesmo se o aparelho estiver em outro fuso. */
  if (window.__portalSaoPauloParts) return window.__portalSaoPauloParts(now);
  const d = now || /* @__PURE__ */ new Date();
  return { hour: d.getHours(), minute: d.getMinutes(), minutes: d.getHours() * 60 + d.getMinutes(), date: "" };
}
function portalDayPart(now) {
  const p = portalSaoPauloParts(now || /* @__PURE__ */ new Date());
  /* CEU-ESTAVEL-19-12: congela o sol da abertura */
  if (!window.__portalSunFrozen) {
    window.__portalSunFrozen = true;
    window.__portalSunAtLoad = window.__portalSunTimes || null;
  }
  let sun = window.__portalSunAtLoad || null;
  try {
    if (sun && sun.city && state.selectedCity && sun.city !== state.selectedCity) sun = null;
  } catch (e) {}
  if (window.__portalSkyPartForMinutes) {
    return window.__portalSkyPartForMinutes(p.minutes, sun && sun.date === p.date ? sun : null);
  }
  const m = p.minutes;
  return m < 300 ? "madrugada" : m < 390 ? "amanhecer" : m < 1020 ? "dia" : m < 1110 ? "entardecer" : "noite";
}
function portalGreetingFor(now) {
  const m = portalSaoPauloParts(now || /* @__PURE__ */ new Date()).minutes;
  if (m < 300 || m >= 1110) return "Boa noite";
  if (m >= 720) return "Boa tarde";
  return "Bom dia";
}
function portalFoodIsDay(now) {
  const m = portalSaoPauloParts(now || /* @__PURE__ */ new Date()).minutes;
  return m >= 300 && m < 1080;
}
function portalSkyPeriod(hour) {
  if (hour == null) return portalDayPart();
  const m = hour * 60;
  return window.__portalSkyPartForMinutes ? window.__portalSkyPartForMinutes(m, null)
    : m < 300 ? "madrugada" : m < 390 ? "amanhecer" : m < 1020 ? "dia" : m < 1110 ? "entardecer" : "noite";
}
function portalWeatherKind(code, cloudCover) {
  /* TEMPO-CERTO-18-12: codigo do tempo + cobertura de nuvens de
     verdade, pra nao mostrar sol com ceu fechado nem nublado com
     ceu aberto. */
  if (code == null || isNaN(Number(code))) return null;
  const c = Number(code);
  const nuvem = cloudCover == null || isNaN(Number(cloudCover)) ? null : Number(cloudCover);
  if (c >= 95) return "tempestade";
  if (c >= 51) return "chuva";
  if (c === 45 || c === 48) return "nublado";
  if (c === 3) return nuvem != null && nuvem < 45 ? "parcialmente-nublado" : "nublado";
  if (c === 2) return nuvem != null && nuvem >= 85 ? "nublado" : "parcialmente-nublado";
  if (c === 1) return nuvem != null && nuvem >= 85 ? "nublado" : nuvem != null && nuvem >= 55 ? "parcialmente-nublado" : "sol-nuvens";
  return nuvem != null && nuvem >= 85 ? "nublado" : nuvem != null && nuvem >= 55 ? "parcialmente-nublado" : nuvem != null && nuvem >= 25 ? "sol-nuvens" : "limpo";
}
window.updatePortalSky = function() {
  const header = document.querySelector("header.portal-main-header");
  if (!header) return;
  let part = portalDayPart();
  /* Se o clima real diz que ja escureceu (ou ja clareou), o ceu
     acompanha o clima, nao so o relogio. */
  let cidadeAtual = null;
  try { cidadeAtual = state.selectedCity; } catch (e) {}
  /* CEU-ESTAVEL-19-12: is_day chegando depois nao troca o ceu
     que nasceu certo (era o piscar sol/lua ao atualizar). */
  header.setAttribute("data-sky", part);
  header.setAttribute("data-daypart", part);
  header.setAttribute("data-weather", window.__portalWeatherKind || "sem-dados"); /* CEU-DINAMICO-17-12 */
};
window.portalSkyPeriod = portalSkyPeriod;
window.portalDayPart = portalDayPart;
window.portalGreetingFor = portalGreetingFor;
window.portalFoodIsDay = portalFoodIsDay;
window.portalWeatherKind = portalWeatherKind;
function portalGreetingFirstName() {
  const p = state.currentParticipant;
  const raw = p ? p.firstName || p.name || "" : "";
  const first = String(raw).trim().split(/\s+/)[0] || "";
  return first;
}
function updatePortalClock() {
  const el = document.getElementById("portal-clock");
  const greet = portalGreetingFor();
  const first = portalGreetingFirstName();
  const name = first ? ", " + first : "";
  const now = /* @__PURE__ */ new Date();
  const dataHoje = now.toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long", timeZone: "America/Sao_Paulo" });
  if (el) el.textContent = greet + name + "! " + dataHoje.charAt(0).toUpperCase() + dataHoje.slice(1) + " • " + now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" });
  if (window.updateFoodTimeHighlight) updateFoodTimeHighlight();
  if (window.updatePortalSky) updatePortalSky();
}
window.updatePortalClock = updatePortalClock;
window.loadPortalWeather = function(cityName) {
  const el = document.getElementById("portal-weather");
  if (!el) return;
  const city = cityName || state.selectedCity || "Turmalina-MG";
  /* TEMPO-CERTO-18-12: sem busca duplicada da mesma cidade, mas
     toda abertura/volta pra tela busca o clima de agora. O salvo
     so segura a tela enquanto busca, nunca trava por 30 min. */
  if (window.__portalWeatherLoadingCity === city && Date.now() - (window.__portalWeatherLoadingAt || 0) < 20000) return;
  window.__portalWeatherLoadingCity = city;
  window.__portalWeatherLoadingAt = Date.now();
  const seq = window.__portalWeatherSeq = (window.__portalWeatherSeq || 0) + 1;
  const aindaVale = () => seq === window.__portalWeatherSeq && city === state.selectedCity;
  const terminar = () => {
    if (window.__portalWeatherLoadingCity === city) window.__portalWeatherLoadingCity = null;
  };
  const nome = city.replace(/-MG$/, "").trim();
  const cacheKey = "PORTAL_WEATHER_V2_" + nome;
  let climaCache = null;
  try { climaCache = JSON.parse(localStorage.getItem(cacheKey) || "null"); } catch (e) {}
  const cacheFresco = !!(climaCache && climaCache.t && Date.now() - climaCache.t < 45 * 60 * 1000 && climaCache.txt && (climaCache.kind || climaCache.code != null));
  if (window.__portalSunTimes && window.__portalSunTimes.city !== city) window.__portalSunTimes = null;
  if (climaCache && climaCache.sunDate && climaCache.sunriseMin != null && climaCache.sunsetMin != null) {
    window.__portalSunTimes = { date: climaCache.sunDate, sunriseMin: Number(climaCache.sunriseMin), sunsetMin: Number(climaCache.sunsetMin), city };
  }
  if (cacheFresco) {
    el.textContent = String(climaCache.txt).replace(/ em [^-]+-MG$/, ""); /* CLIMA-SEM-QUADRO-19-12 */
    window.__portalWeatherKind = climaCache.kind || portalWeatherKind(climaCache.code, climaCache.cloudCover);
    window.__portalWeatherCity = city;
    window.__portalWeatherIsDay = climaCache.isDay == null ? null : Number(climaCache.isDay);
    if (window.updatePortalSky) updatePortalSky();
  } else {
    /* Sem clima fresco: neutro, nunca o clima de outra cidade nem
       clima velho fingindo ser o de agora. */
    el.textContent = "🌡️ Clima…"; /* CLIMA-SEM-QUADRO-19-12 */
    window.__portalWeatherKind = null;
    window.__portalWeatherCity = city;
    window.__portalWeatherIsDay = null;
    if (window.updatePortalSky) updatePortalSky();
  }
  const buscarPrevisao = (p) => fetch("https://api.open-meteo.com/v1/forecast?latitude=" + encodeURIComponent(p.latitude) + "&longitude=" + encodeURIComponent(p.longitude) + "&current=temperature_2m,weather_code,is_day,cloud_cover,precipitation,rain,showers&daily=sunrise,sunset&timezone=America%2FSao_Paulo&forecast_days=1").then((r) => {
    if (!r.ok) throw 0;
    return r.json();
  }).then((d) => ({ p, d }));
  let pedido;
  if (climaCache && climaCache.admin1 === "Minas Gerais" && climaCache.latitude != null && climaCache.longitude != null) {
    pedido = buscarPrevisao({ latitude: climaCache.latitude, longitude: climaCache.longitude, admin1: "Minas Gerais" });
  } else {
    /* Cidade certa: so Minas Gerais, nome exato primeiro. Antes o
       1o resultado do Brasil trazia Aricanduva-SP e Agua Boa-MT. */
    pedido = fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + encodeURIComponent(nome) + "&count=20&language=pt&countryCode=BR").then((r) => {
      if (!r.ok) throw 0;
      return r.json();
    }).then((g) => {
      const normalizar = (v) => String(v || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      const resultados = (g.results || []).filter((p) => p.admin1 === "Minas Gerais");
      const p = resultados.find((p) => normalizar(p.name) === normalizar(nome)) || resultados[0];
      if (!p) throw 0;
      return buscarPrevisao(p);
    });
  }
  pedido.then(({ p, d }) => {
    terminar();
    if (!aindaVale()) return;
    if (!d || !d.current || d.current.temperature_2m == null || d.current.weather_code == null) throw 0;
    const c = Number(d.current.weather_code);
    const dia = d.current.is_day === 1;
    const nuvem = d.current.cloud_cover == null ? null : Number(d.current.cloud_cover);
    const kind = portalWeatherKind(c, nuvem);
    const rotulo = kind === "tempestade" ? "⛈️ Tempestade"
      : kind === "chuva" ? "🌧️ Chuva"
      : c === 45 || c === 48 ? "🌫️ Neblina"
      : kind === "nublado" ? "☁️ Nublado"
      : kind === "parcialmente-nublado" ? (dia ? "🌥️ Parcialmente nublado" : "☁️ Parcialmente nublado")
      : kind === "sol-nuvens" ? (dia ? "🌤️ Sol com nuvens" : "🌙 Céu com nuvens")
      : dia ? "☀️ Céu limpo" : "🌙 Céu limpo";
    const txt = rotulo + " · " + Math.round(Number(d.current.temperature_2m)) + "°C"; /* CLIMA-SEM-QUADRO-19-12 */
    el.textContent = txt;
    window.__portalWeatherKind = kind;
    window.__portalWeatherCity = city;
    window.__portalWeatherIsDay = dia ? 1 : 0;
    let sunDate = null, sunriseMin = null, sunsetMin = null;
    try {
      const nascer = d.daily && d.daily.sunrise && d.daily.sunrise[0];
      const por = d.daily && d.daily.sunset && d.daily.sunset[0];
      if (nascer && por) {
        const hm = (v) => {
          const partes = String(v).slice(11, 16).split(":").map(Number);
          return partes[0] * 60 + partes[1];
        };
        sunDate = String(nascer).slice(0, 10);
        sunriseMin = hm(nascer);
        sunsetMin = hm(por);
        window.__portalSunTimes = { date: sunDate, sunriseMin, sunsetMin, city };
      }
    } catch (e) {}
    if (window.updatePortalClock) updatePortalClock();
    else if (window.updatePortalSky) updatePortalSky();
    try {
      localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), txt, code: c, kind, cloudCover: nuvem, isDay: dia ? 1 : 0, latitude: p.latitude, longitude: p.longitude, admin1: p.admin1 || "Minas Gerais", sunDate, sunriseMin, sunsetMin }));
    } catch (e) {}
  }).catch(() => {
    terminar();
    if (!aindaVale()) return;
    if (!cacheFresco) {
      el.textContent = "🌡️ Clima indisponível agora"; /* CLIMA-SEM-QUADRO-19-12 */
      window.__portalWeatherKind = null;
      window.__portalWeatherIsDay = null;
    }
    if (window.updatePortalSky) updatePortalSky();
  });
};
updatePortalClock();
setInterval(updatePortalClock, 15e3);
loadPortalWeather(window.__portalInitialCity || state.selectedCity);
/* CEU-DINAMICO-17-12 + TEMPO-CERTO-18-12: clima real se atualiza
   sozinho a cada 10 min e ao voltar pra tela, sem recarregar. */
setInterval(function() {
  if (!document.hidden && window.loadPortalWeather) loadPortalWeather(state.selectedCity);
}, 6e5);
document.addEventListener("visibilitychange", function() {
  if (!document.hidden && window.loadPortalWeather) loadPortalWeather(state.selectedCity);
});
const PORTAL_RECEITAS_DIA = [
  {
    titulo: "Bolo de fub\xE1 da ro\xE7a",
    foto: "bolo-fuba.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* BOLO-IA-16-12 */
    texto: "Bata 3 ovos, 1 x\xEDcara de a\xE7\xFAcar, 1/2 x\xEDcara de \xF3leo e 1 x\xEDcara de leite. Misture 2 x\xEDcaras de fub\xE1, 1 x\xEDcara de farinha e 1 colher de fermento. Asse em forma untada a 180\xB0C por uns 35 minutos, at\xE9 dourar."
  },
  {
    titulo: "Mandioca cozida com manteiga",
    foto: "receita-mandioca.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITAS-IA-16-12 */
    texto: "Descasque e corte a mandioca, cozinhe em \xE1gua com sal at\xE9 ficar macia. Escorra, passe manteiga por cima e sirva quentinha. Simples e com gosto de casa."
  },
  {
    titulo: "Angu com couve refogada",
    foto: "receita-angu.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITAS-IA-16-12 */
    texto: "Dissolva 1 x\xEDcara de fub\xE1 em \xE1gua fria, junte a 4 x\xEDcaras de \xE1gua fervendo com sal e mexa at\xE9 engrossar. Refogue couve fatiada no alho e sirva por cima do angu."
  },
  {
    titulo: "Feij\xE3o tropeiro simples",
    foto: "receita-feijao-tropeiro.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITAS-IA-16-12 */
    texto: "Cozinhe o feij\xE3o sem desmanchar e escorra. Frite bacon e lingui\xE7a, junte cebola, alho, o feij\xE3o, farinha de mandioca aos poucos e couve fatiada. Acerte o sal e sirva."
  },
  {
    titulo: "Canjiquinha com costelinha",
    foto: "receita-canjiquinha.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITAS-IA-16-12 */
    texto: "Refogue a costelinha at\xE9 dourar, junte cebola, alho e tomate. Acrescente a canjiquinha lavada e \xE1gua quente, cozinhando e mexendo at\xE9 ficar cremosa. Cheiro-verde no final."
  },
  {
    titulo: "Biscoito de polvilho assado",
    foto: "receita-biscoito.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITA-DIA-16-12 */
    texto: "Escalde 2 x\xEDcaras de polvilho com 1/2 x\xEDcara de leite quente com \xF3leo e sal. Junte 1 ovo, amasse, modele palitinhos e asse a 200\xB0C at\xE9 crescer e dourar levemente."
  },
  {
    titulo: "Frango caipira com quiabo",
    foto: "receita-frango-quiabo.jpg",
    credito: "Exemplo do Portal · Foto ilustrativa gerada por IA",
    fonte: "",
    /* RECEITA-DIA-16-12 */
    texto: "Doure o frango temperado, junte cebola, alho e tomate e cozinhe com pouca \xE1gua. No final, coloque o quiabo cortado e deixe s\xF3 murchar, pra n\xE3o babar. Sirva com arroz branco."
  }
];
const PORTAL_VERSICULOS_DIA = [
  { texto: "\u201CEste \xE9 o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele.\u201D", ref: "Salmos 118:24" },
  { texto: "\u201CAs miseric\xF3rdias do Senhor s\xE3o a causa de n\xE3o sermos consumidos; novas s\xE3o cada manh\xE3.\u201D", ref: "Lamenta\xE7\xF5es 3:22-23" },
  { texto: "\u201CN\xE3o temas, porque eu sou contigo; n\xE3o te assombres, porque eu sou teu Deus; eu te fortale\xE7o e te ajudo.\u201D", ref: "Isa\xEDas 41:10" },
  { texto: "\u201CTudo posso naquele que me fortalece.\u201D", ref: "Filipenses 4:13" },
  { texto: "\u201CO Senhor \xE9 o meu pastor, nada me faltar\xE1.\u201D", ref: "Salmos 23:1" },
  { texto: "\u201CConfia no Senhor de todo o teu cora\xE7\xE3o e n\xE3o te apoies no teu pr\xF3prio entendimento.\u201D", ref: "Prov\xE9rbios 3:5" },
  { texto: "\u201CS\xEA forte e corajoso; n\xE3o temas, porque o Senhor teu Deus \xE9 contigo por onde quer que andares.\u201D", ref: "Josu\xE9 1:9" }
];
(function renderReceitaVersiculoDoDia() {
  let dias;
  try {
    const p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date()).split("-").map(Number);
    dias = Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5) + 1;
  } catch (e) {
    const a = /* @__PURE__ */ new Date();
    dias = Math.floor(Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) / 864e5) + 1;
  }
  const r = PORTAL_RECEITAS_DIA[dias % PORTAL_RECEITAS_DIA.length];
  const v = PORTAL_VERSICULOS_DIA[dias % PORTAL_VERSICULOS_DIA.length];
  const rf = document.getElementById("receita-dia-foto");
  const rc = document.getElementById("receita-dia-credito");
  if (rf) {
    if (r.foto) {
      rf.src = r.foto;
      rf.alt = "Foto ilustrativa: " + r.titulo;
      rf.classList.remove("hidden");
    } else {
      rf.removeAttribute("src");
      rf.alt = "";
      rf.classList.add("hidden");
    }
  }
  if (rc) {
    rc.textContent = "";
    if (r.credito) {
      rc.appendChild(document.createTextNode(r.credito + " "));
      if (r.fonte) {
        const a = document.createElement("a");
        a.href = r.fonte;
        a.target = "_blank";
        a.rel = "noopener";
        a.className = "underline font-bold";
        a.textContent = "Ver fonte e licen\xE7a";
        rc.appendChild(a);
      }
    }
  }
  const rt = document.getElementById("receita-dia-titulo"), rx = document.getElementById("receita-dia-texto"), vx = document.getElementById("versiculo-dia-texto"), vr = document.getElementById("versiculo-dia-ref");
  if (rt) rt.textContent = r.titulo;
  if (rx) rx.textContent = r.texto;
  if (vx) vx.textContent = v.texto;
  if (vr) vr.textContent = v.ref;
})();
window.portalRequireAccount = function(acao) {
  if (state.currentParticipant) return true;
  showToast("Pra " + acao + ", crie sua conta gr\xE1tis ou entre com seu cadastro.");
  if (window.switchAuthMode) window.switchAuthMode("register");
  openModal("participant-auth-modal");
  return false;
};
window.renderFollowPortalButton = function() {
  const btn = document.getElementById("follow-portal-btn");
  if (!btn) return;
  const following = !!state.currentParticipant && localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1";
  btn.textContent = following ? "\u2713 Seguindo o Portal" : "+ Seguir o Portal";
  btn.classList.toggle("is-following", following);
  btn.setAttribute("aria-pressed", following ? "true" : "false");
  btn.title = following ? "Voc\xEA segue o Portal. Toque para deixar de seguir." : state.currentParticipant ? "Seguir o Portal BR-367 \xE9 gr\xE1tis" : "Crie sua conta gr\xE1tis pra seguir o Portal";
};
window.toggleFollowPortal = function() {
  var _a;
  if (!window.portalRequireAccount("seguir o Portal")) return;
  if (window.__portalFollowBusy) return;
  window.__portalFollowBusy = true;
  setTimeout(() => {
    window.__portalFollowBusy = false;
  }, 1200);
  const following = localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1";
  localStorage.setItem("PORTAL_BR367_FOLLOWING", following ? "0" : "1");
  window.portalFollowMine = !following;
  const followCity = ((_a = state.currentParticipant) == null ? void 0 : _a.city) || state.selectedCity;
  const delta = following ? -1 : 1;
  window.portalFollowersTotal = Math.max(0, (window.portalFollowersTotal || 0) + delta);
  window.portalFollowersByCity = window.portalFollowersByCity || {};
  if (followCity) window.portalFollowersByCity[followCity] = Math.max(0, (window.portalFollowersByCity[followCity] || 0) + delta);
  if (window.updatePortalTopFollowers) window.updatePortalTopFollowers();
  window.portalFollowSave(window.portalFollowKey(), !following, followCity).then(loadSupabaseAds);
  try {
    window.renderFollowPortalButton();
  } catch (e) {
  }
  showToast(following ? "Voc\xEA deixou de seguir o Portal." : "Agora voc\xEA segue o Portal BR-367!");
  if (!following && localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") !== "1"
      && window.portalMostrarConviteNotificacao) {
    setTimeout(function () {
      window.portalMostrarConviteNotificacao("cidade", followCity, followCity, "whatsapp");
    }, 350);
  }
};
window.renderFollowPortalButton();
window.renderWhatsAppAlertButton = function() {
  const btn = document.getElementById("whatsapp-alert-btn");
  if (!btn) return;
  const active = !!state.currentParticipant && localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
  btn.textContent = active ? "\u{1F514}" : "\u{1F515}";
  btn.classList.toggle("is-active", active);
  btn.setAttribute("aria-pressed", active ? "true" : "false");
  btn.setAttribute("aria-label", active ? "Aviso na tela ligado. Toque para desligar" : "Ligar aviso na tela");
  btn.title = active ? "Aviso na tela ligado \u2014 toque para desligar" : "Ligar aviso na tela";
};
window.portalWhatsAppAlertSave = function(active, digits) {
  var _a;
  const key = window.portalFollowKey();
  if (!key) return;
  supabaseAds("POST", { id: "alert-" + key, data: { _type: "portal_whatsapp_alert", id: "alert-" + key, followerKey: key, city: ((_a = state.currentParticipant) == null ? void 0 : _a.city) || state.selectedCity, active: !!active, whatsappFinal: digits ? digits.slice(-4) : "", consentAt: active ? Date.now() : null, updatedAt: Date.now() } });
  const p = state.currentParticipant;
  if (p && !p.isCEO && p.role !== "ceo_equipe") {
    p.whatsappOptIn = !!active;
    if (window.syncParticipantRecord) window.syncParticipantRecord(p);
  }
};
window.toggleWhatsAppAlert = function() {
  var _a;
  if (!window.portalRequireAccount("ligar o aviso na tela")) return;
  if (localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1") {
    localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", "0");
    window.portalWhatsAppAlertSave(false, localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT_NUMBER") || "");
    try {
      window.renderWhatsAppAlertButton();
    } catch (e) {
    }
    showToast("Aviso na tela desligado.");
    return;
  }
  const input = document.getElementById("whatsapp-alert-number");
  const consent = document.getElementById("whatsapp-alert-consent");
  const known = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT_NUMBER") || ((_a = state.currentParticipant) == null ? void 0 : _a.whatsapp) || "";
  if (input && known) input.value = known;
  if (consent) consent.checked = false;
  openModal("whatsapp-alert-modal");
};
window.confirmWhatsAppAlert = function() {
  if (!window.portalRequireAccount("ligar o aviso na tela")) return;
  const input = document.getElementById("whatsapp-alert-number");
  let digits = String(input ? input.value : "").replace(/\D/g, "");
  if ((digits.length === 12 || digits.length === 13) && digits.indexOf("55") === 0) digits = digits.slice(2);
  const valid = (digits.length === 10 || digits.length === 11) && Number(digits.slice(0, 2)) >= 11 && (digits.length === 10 || digits[2] === "9");
  if (!valid) {
    showToast("Confira o WhatsApp com DDD.", "error");
    return;
  }
  const consent = document.getElementById("whatsapp-alert-consent");
  if (!consent || !consent.checked) {
    showToast("Marque a autoriza\xE7\xE3o pra ativar o aviso.", "error");
    return;
  }
  localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", "1");
  localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT_NUMBER", digits);
  window.portalWhatsAppAlertSave(true, digits);
  closeModal("whatsapp-alert-modal");
  window.renderWhatsAppAlertButton();
  showToast("Aviso na tela ligado.");
};
window.renderWhatsAppAlertButton();
async function supabaseParticipants(method, body, query) {
  if (method === "GET") return window.portalSupaCached("participants", query, () => supabaseParticipants("GET_RAW", body, query));
  if (method !== "GET_RAW") window.portalSupaInvalidate("participants");
  try {
    const res = await fetch(SUPABASE_URL + "/rest/v1/participants" + (query || ""), { method: method === "GET_RAW" ? "GET" : method, headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "resolution=merge-duplicates,return=minimal" }, body: body ? JSON.stringify(body) : void 0 });
    if ((method === "GET" || method === "GET_RAW") && res.ok) return await res.json();
  } catch (e) {
  }
  return null;
}
window.syncParticipantRecord = function(p) {
  if (!p || p.isCEO || p.role === "ceo_equipe") return;
  supabaseParticipants("PATCH", { whatsapp: p.phoneDigits || window.portalNormalizeWhatsApp(p.whatsapp), data: p, blocked: p.status === "suspenso" }, "?id=eq." + encodeURIComponent(p.id));
};
async function portalFetchParticipantById(id) {
  const local = state.participants.find((u) => u.id === id);
  if (local) return local;
  const rows = await supabaseParticipants("GET", null, "?id=eq." + encodeURIComponent(id) + "&select=id,whatsapp,password,data,blocked&limit=1");
  if (Array.isArray(rows) && rows.length && rows[0].data) {
    state.participants.push(rows[0].data);
    return rows[0].data;
  }
  return null;
}
function getActiveCityStories() {
  const expMs = 24 /* PRAZOS-19-12 story 24h */ * 3600 * 1e3;
  const now = Date.now();
  return state.stories.filter(
    (s) => s.status === "aprovado" && !(window.portalContaDesativada && window.portalContaDesativada(s.authorId)) && normalizeCity(s.city) === normalizeCity(state.selectedCity) && now - Number(s.createdAt) < expMs
  );
}
function renderStoriesBar() {
  const carousel = document.getElementById("stories-carousel");
  if (!carousel) return;
  const list = getActiveCityStories();
  const addCard = `
        <button type="button" onclick="openCreateStoryModal()" class="flex flex-col items-center gap-1.5 shrink-0 group">
          <div class="w-16 h-16 rounded-full border-2 border-dashed border-terracotta-500 bg-sand-50 group-hover:bg-terracotta-500/10 flex items-center justify-center text-terracotta-600 transition">
            <i class="fa-solid fa-plus text-lg"></i>
          </div>
          <span class="text-[11px] font-bold text-charcoal-900 max-w-[74px] truncate">Adicionar Story</span><span class="portal-pago-selo">Grátis</span>
        </button>
      `;
  if (!list.length) {
    carousel.innerHTML = addCard + `
          <div class="text-xs text-charcoal-800/75 bg-sand-50 border border-sand-200 rounded-2xl px-4 py-3 flex-1">
            Nenhum Story ativo em <strong>${escapeHTML(state.selectedCity)}</strong>. Vendedores, lojas, profissionais, prestadores, parceiros, imobili\xE1rias e ve\xEDculos podem publicar Stories.
          </div>
        `;
    return;
  }
  carousel.innerHTML = addCard + list.map((s, idx) => `
        <button type="button" onclick="openStoryViewer(${idx})" class="flex flex-col items-center gap-1.5 shrink-0">
          <div class="w-16 h-16 rounded-full story-ring">
            <div class="w-full h-full rounded-full bg-white p-0.5 overflow-hidden">
              ${window.portalAuthorAvatarHTML(s, "w-full h-full text-lg")}
            </div>
          </div>
          <span class="text-[11px] font-bold text-charcoal-900 max-w-[76px] truncate">${escapeHTML(s.authorName)}</span>
          <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold flex items-center gap-1">
            <i class="fa-solid fa-eye text-terracotta-600"></i>${Number(s.views || 0)}
          </span>
        </button>
      `).join("");
}
window.openCreateStoryModal = function() {
  if (!state.currentParticipant) {
    showToast("Fa\xE7a seu cadastro ou login para publicar Stories.", "error");
    openParticipantGate();
    return;
  }
  const roleCfg = PARTICIPANT_ROLES_CONFIG[state.currentParticipant.role];
  const isPaid = state.isAdmin || window.portalIsCeo(state.currentParticipant) || window.portalHasPaidPlan(state.currentParticipant) || state.currentParticipant.storyPaid || Number(state.currentParticipant.credits || 0) >= window.portalPublicationCost("story");
  if (!isPaid) {
    showToast("Story é grátis. Evento R$ 89,90 por evento, táxi R$ 59,90/mês e socorro R$ 45,90/mês, sem crédito.", "error");
    window.portalOpenBuyCredits();
    return;
  }
  if (!roleCfg || !roleCfg.canPublishStory) {
    showToast("Usu\xE1rio comum/comprador pode visualizar, curtir, compartilhar e denunciar Stories, mas n\xE3o publicar.", "error");
    return;
  }
  const _sw = document.getElementById("story-whatsapp"); if (_sw && !_sw.value) _sw.value = state.currentParticipant.whatsapp || "";
  openModal("create-story-modal");
};
window.handleCreateStory = async function(e) {
  e.preventDefault();
  if (!state.currentParticipant || e.target.dataset.portalPosting) return;
  e.target.dataset.portalPosting = "1";
  try {
  const media = await readFilesAsCompressedDataURLs(document.getElementById("story-media-file").files, 1);
  if (!media.length) return;
  const storyId = "st-" + Date.now();
  const charge = window.portalChargePublicationCredits("story", "Publicação de story", storyId);
  if (!charge.ok) { window.portalOpenBuyCredits(); return; }
  const storyWhatsapp = (document.getElementById("story-whatsapp") && document.getElementById("story-whatsapp").value.trim()) || state.currentParticipant.whatsapp || "";
  if (!window.portalValidWhatsApp(storyWhatsapp)) { showToast("Informe seu WhatsApp para pedidos, com DDD, ex.: (38) 99999-9999.", "error"); return; }
  const caption = document.getElementById("story-caption").value.trim();
  const city = document.getElementById("story-city").value || state.selectedCity;
  state.stories.unshift({
    id: storyId,
    authorId: state.currentParticipant.id,
    authorName: state.currentParticipant.commercialName || `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}`,
    authorAvatarUrl: state.currentParticipant.avatarUrl || "",
    authorUsername: state.currentParticipant.username || "",
    protectedPhone: storyWhatsapp,
    city,
    caption,
    mediaType: media[0].type,
    mediaUrl: media[0].url,
    views: 0,
    likes: [],
    status: "aprovado",
    xpAwarded: (state.currentParticipant.isCEO || state.currentParticipant.naoQuerXp) ? 0 : 15, /* SEM-XP-19-12 */
    createdAt: Date.now()
  });
  awardLegitimateXP(state.currentParticipant, state.stories[0].xpAwarded, "Novo Story");
  saveState();
  supabaseStories("POST", { id: state.stories[0].id, author_name: state.stories[0].authorName, city: state.stories[0].city, caption: state.stories[0].caption, media_type: state.stories[0].mediaType, media_url: state.stories[0].mediaUrl, views: 0, likes: [] });
  supabaseAds("POST", { id: "story-contact-" + state.stories[0].id, data: { _type: "portal_story_contact", id: "story-contact-" + state.stories[0].id, storyId: state.stories[0].id, authorId: state.stories[0].authorId, authorUsername: state.stories[0].authorUsername, protectedPhone: state.stories[0].protectedPhone, updatedAt: Date.now() } });
  closeModal("create-story-modal");
  e.target.reset();
  renderStoriesBar();
  pushNotification("Novo Story", `Novo Story em ${city}`, caption);
  showToast(charge.cost ? `Story publicado! ${charge.cost} publicado. Saldo: ${Number(state.currentParticipant.credits || 0)}.` : "Story publicado!");
  } finally { delete e.target.dataset.portalPosting; }
};
window.openStoryViewer = function(index) {
  const list = getActiveCityStories();
  if (!list.length) return;
  activeStoryIndex = Math.max(0, Math.min(index, list.length - 1));
  storyPaused = false;
  openModal("story-viewer-modal");
  renderCurrentStorySlide();
};
function renderCurrentStorySlide() {
  clearTimeout(storyTimer);
  const list = getActiveCityStories();
  const story = list[activeStoryIndex];
  if (!story) {
    closeStoryViewer();
    return;
  }
  const viewedKey = "portalbr367_viewed_stories";
  let viewed = [];
  try {
    viewed = JSON.parse(localStorage.getItem(viewedKey) || "[]");
  } catch (e) {
    viewed = [];
  }
  if (!viewed.includes(story.id)) {
    story.views = Number(story.views || 0) + 1;
    viewed.push(story.id);
    try {
      localStorage.setItem(viewedKey, JSON.stringify(viewed));
    } catch (e) {
    }
  }
  saveState();
  renderStoriesBar();
  document.getElementById("story-progress-bars").innerHTML = list.map((_, i) => `
        <div class="h-1 flex-1 rounded-full ${i <= activeStoryIndex ? "bg-terracotta-500" : "bg-white/30"}"></div>
      `).join("");
  document.getElementById("story-viewer-author").innerHTML = '<span class="inline-flex items-center gap-2">' + window.portalAuthorAvatarHTML(story, "w-8 h-8 text-[11px]") + escapeHTML(story.authorName) + '</span>';
  document.getElementById("story-viewer-meta").textContent = `${story.city} \u2022 ${window.portalStoryTempoPostado ? window.portalStoryTempoPostado(story) : "agora"}`; /* STORY-SEM-COMPARTILHAR-19-12 */
  document.getElementById("story-viewer-caption").textContent = story.caption;
  document.getElementById("story-viewer-top-views").textContent = String(story.views);
  document.getElementById("story-viewer-views").innerHTML = `<i class="fa-solid fa-eye mr-1"></i>${story.views} visualiza\xE7\xF5es`;
  document.getElementById("story-viewer-likes").textContent = window.portalReactionTotal ? window.portalReactionTotal(story) : (Array.isArray(story.likes) ? story.likes.length : 0);
  if (window.portalRenderStoryReactions) window.portalRenderStoryReactions(story);
  const stage = document.getElementById("story-media-stage");
  stage.innerHTML = story.mediaType === "video" ? `<video src="${story.mediaUrl}" autoplay playsinline controls class="w-full h-full object-contain"></video>` : `<img loading="lazy" decoding="async" src="${escapeHTML(story.mediaUrl)}" alt="${escapeHTML(story.caption)}" class="w-full h-full object-contain" />`;
  if (!storyPaused && story.mediaType !== "video") {
    storyTimer = setTimeout(() => nextStory(), 5500);
  }
}
window.nextStory = function() {
  const list = getActiveCityStories();
  if (activeStoryIndex + 1 < list.length) {
    activeStoryIndex++;
    renderCurrentStorySlide();
  } else {
    closeStoryViewer();
  }
};
window.prevStory = function() {
  if (activeStoryIndex > 0) {
    activeStoryIndex--;
    renderCurrentStorySlide();
  }
};
window.toggleStoryPause = function() {
  storyPaused = !storyPaused;
  document.getElementById("story-pause-btn").innerHTML = storyPaused ? `<i class="fa-solid fa-play"></i>` : `<i class="fa-solid fa-pause"></i>`;
  if (storyPaused) clearTimeout(storyTimer);
  else renderCurrentStorySlide();
};
window.closeStoryViewer = function() {
  clearTimeout(storyTimer);
  closeModal("story-viewer-modal");
};
function guestLikeId() {
  let id = localStorage.getItem("portalbr367_guest_id");
  if (!id) {
    id = "guest-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);
    localStorage.setItem("portalbr367_guest_id", id);
  }
  return id;
}
window.likeCurrentStory = function() {
  const story = getActiveCityStories()[activeStoryIndex];
  if (!story) return;
  if (!Array.isArray(story.likes)) story.likes = [];
  const uid = state.currentParticipant ? state.currentParticipant.id : guestLikeId();
  if (story.likes.includes(uid)) story.likes = story.likes.filter((id) => id !== uid);
  else story.likes.push(uid);
  saveState();
  document.getElementById("story-viewer-likes").textContent = story.likes.length;
};
/* STORY-SEM-COMPARTILHAR-19-12: compartilhar de story removido */
window.deleteCurrentStory = function() {
  const story = getActiveCityStories()[activeStoryIndex];
  if (!story) return;
  if (!confirm("Apagar este story?")) return;
  state.stories = (state.stories || []).filter((item) => item.id !== story.id);
  supabaseStories("DELETE", null, "?id=eq." + encodeURIComponent(story.id));
  saveState();
  closeStoryViewer();
  renderStoriesBar();
  showToast("Story apagado!");
};
window.reportCurrentStory = function() {
  const story = getActiveCityStories()[activeStoryIndex];
  if (!story) return;
  state.reports.unshift({
    id: "rep-" + Date.now(),
    targetType: "Story",
    targetId: story.id,
    city: story.city,
    title: `Den\xFAncia em Story de ${story.authorName}: "${story.caption}"`,
    status: "pendente",
    createdAt: Date.now()
  });
  saveState();
  showToast("Den\xFAncia de Story enviada para modera\xE7\xE3o.");
};
/* DESTAQUE-VAZIO-17-12: momento do evento pela data/hora reais.
   Antes: Em breve. No dia/hora: Acontecendo agora. Passou: encerrado
   (sai do aviso e do destaque sozinho). */
window.portalEventMoment = function (ev, nowInput) {
  ev = ev || {};
  var now = nowInput ? new Date(nowInput).getTime() : Date.now();
  var phase = String(ev.eventPhase || "").toLowerCase();
  var rawDate = [ev.eventDate, ev.startDate, ev.date, ev.data, ev.openTime,
    ev.specificInfo].join(" ");
  var y = 0, mo = 0, d = 0, m = rawDate.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (m) { y = +m[1]; mo = +m[2]; d = +m[3]; }
  else { m = rawDate.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; } }
  function timeOf(v) {
    var t = String(v || "").match(/(\d{1,2})[:h](\d{2})?/);
    if (!t) return null;
    var hh = +t[1], mm = +(t[2] || 0);
    return (hh <= 23 && mm <= 59) ? { hh: hh, mm: mm,
      label: String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0") } : null;
  }
  var startT = timeOf(ev.startTime || ev.horarioInicio || ev.openTime);
  var endT = timeOf(ev.endTime || ev.horarioFim || ev.closeTime || ev.eventEnd);
  if (!y) {
    if (ev.cancelled || phase.indexOf("cancelado") >= 0)
      return { key: "cancelado", label: "Cancelado", rank: 2, hasDate: false };
    if (phase.indexOf("encerrado") >= 0)
      return { key: "encerrado", label: "Encerrado", rank: 2, hasDate: false };
    if (phase.indexOf("acontecendo") >= 0)
      return { key: "acontecendo", label: "🔴 Acontecendo agora", rank: 0, hasDate: false };
    return { key: "em-breve", label: "Em breve", rank: 1, hasDate: false,
      hasStart: !!startT, hasEnd: !!endT };
  }
  var starts = new Date(y, mo - 1, d, startT ? startT.hh : 0,
    startT ? startT.mm : 0, 0).getTime();
  var ends = endT ? new Date(y, mo - 1, d, endT.hh, endT.mm, 0).getTime()
    : new Date(y, mo - 1, d, 23, 59, 59).getTime();
  /* CADASTRAR-EVENTO-19-12: encerramento em outro dia */
  var endDateLabel = "";
  var mEnd = String(ev.endDate || ev.dataFim || "").match(/(\d{4})-(\d{2})-(\d{2})/);
  if (mEnd) {
    ends = new Date(+mEnd[1], +mEnd[2] - 1, +mEnd[3],
      endT ? endT.hh : 23, endT ? endT.mm : 59, endT ? 0 : 59).getTime();
    endDateLabel = mEnd[3] + "/" + mEnd[2] + "/" + mEnd[1];
  } else if (endT && ends <= starts) ends += 864e5; /* vira a noite */
  var dateLabel = String(d).padStart(2, "0") + "/" +
    String(mo).padStart(2, "0") + "/" + y;
  var base = { hasDate: true, hasStart: !!startT, hasEnd: !!endT,
    dateLabel: dateLabel, startLabel: startT ? startT.label : "",
    endLabel: endT ? endT.label : "", startsAt: starts, endsAt: ends,
    endDateLabel: endDateLabel,
    isoDate: y + "-" + String(mo).padStart(2, "0") + "-" + String(d).padStart(2, "0") };
  if (ev.cancelled || phase.indexOf("cancelado") >= 0)
    return Object.assign(base, { key: "cancelado", label: "Cancelado", rank: 2 });
  if (now > ends)
    return Object.assign(base, { key: "encerrado", label: "Encerrado", rank: 2 });
  if (now >= starts)
    return Object.assign(base, { key: "acontecendo",
      label: "🔴 Acontecendo agora", rank: 0 });
  return Object.assign(base, { key: "em-breve",
    label: "Em breve • " + dateLabel + (startT ? " às " + startT.label : ""),
    rank: 1 });
};
function renderEventsSection() {
  var _a;
  const grid = document.getElementById("events-grid");
  const tradBox = document.getElementById("turmalina-traditional-events-box");
  const tradGrid = document.getElementById("traditional-events-grid");
  const statusFilter = ((_a = document.getElementById("event-status-filter")) == null ? void 0 : _a.value) || "ALL";
  if (tradBox) tradBox.classList.toggle("hidden", state.selectedCity !== "Turmalina-MG");
  if (tradGrid && state.selectedCity === "Turmalina-MG") {
    tradGrid.innerHTML = TURMALINA_TRADITIONAL_EVENTS.map((ev) => {
      const up = (window.traditionalEventPhotos || {})[ev.title] || {};
      const foto = up.url || ev.foto || "";
      const credito = up.credit || ev.fotoCredito || "";
      const fonte = up.source || ev.fotoFonte || "";
      return `
          <div class="bg-white border border-sand-300 rounded-2xl overflow-hidden">
            ${foto ? `<img loading="lazy" decoding="async" src="${escapeHTML(foto)}" alt="Foto: ${escapeHTML(ev.title)}" title="Toque para abrir a foto" class="w-full h-36 object-cover portal-abrir-foto" />${credito ? `<p class="portal-photo-credit">${escapeHTML(credito)}${fonte ? ` \xB7 <a href="${escapeHTML(fonte)}" target="_blank" rel="noopener">fonte</a>` : ""}</p>` : ""}` : `<div class="portal-event-photo-placeholder"><span class="portal-event-photo-icon" aria-hidden="true">\u{1F4F7}</span><span>Foto de ${escapeHTML(ev.title)}: aguardando foto autorizada</span></div>`}
            <div class="p-4 space-y-1.5">
              <div class="flex items-center justify-between gap-2">
                ${ev.period ? `<span class="px-2 py-0.5 rounded-md bg-terracotta-500/15 text-terracotta-700 text-[10px] font-bold uppercase">${escapeHTML(ev.period)}</span>` : ""}
                <span class="text-[10px] font-bold text-ochre-600">${escapeHTML(ev.statusLabel)}</span>
              </div>
              <h4 class="font-display portal-festa-nome">${escapeHTML(ev.title)}</h4>
              ${ev.descricao ? `<p class="text-xs text-charcoal-800/85">${escapeHTML(ev.descricao)}</p>` : ""}
              ${ev.tema ? `<p class="text-xs text-charcoal-800/85"><strong>Tema:</strong> “${escapeHTML(ev.tema)}”</p>` : ""}
              ${ev.destaques && ev.destaques.length ? `<p class="text-[11px] font-extrabold uppercase text-terracotta-700 pt-1">Destaques da programação</p><ul class="text-xs text-charcoal-800/85 space-y-1 list-disc pl-4">${ev.destaques.map((d) => `<li>${escapeHTML(d)}</li>`).join("")}</ul>` : ""}
              ${state.isAdmin ? `<label class="inline-flex px-3 py-1.5 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold cursor-pointer">\u{1F4F7} ${foto ? "Trocar" : "Enviar"} foto autorizada<input autocomplete="off" type="file" accept="image/*" class="hidden" onchange="uploadTraditionalEventPhoto('${escapeHTML(ev.title)}', this)" /></label>${up.url ? `<button type="button" onclick="removeTraditionalEventPhoto('${escapeHTML(ev.title)}')" class="ml-1.5 px-3 py-1.5 rounded-lg bg-red-600 text-white text-[11px] font-bold">Remover foto</button>` : ""}` : ""}
            </div>
          </div>`;
    }).join("");
  }
  if (!grid) return;
  if (window.portalMigrateEventAds) window.portalMigrateEventAds(false);
  var _evCitySel = (document.getElementById("event-city-filter") || {}).value || "ATUAL";
  let list = state.events.filter((e) => e.status === "aprovado" && !e.paused && !(window.portalContaDesativada && window.portalContaDesativada(e.authorId)) && (_evCitySel === "ATUAL" ? window.portalItemInSelectedCity(e) : (normalizeCity(e.city) === normalizeCity(_evCitySel) || normalizeCity(e.originCity || "") === normalizeCity(_evCitySel) || !!(e.reachAuthorized && Array.isArray(e.serviceCities) && e.serviceCities.some((c) => normalizeCity(c) === normalizeCity(_evCitySel)))))); /* FILTRO-CIDADE-EVENTO-19-12 */
  list.sort((a, b) => { const ma = window.portalEventMoment(a), mb = window.portalEventMoment(b);
    return ma.rank - mb.rank || (ma.startsAt || 0) - (mb.startsAt || 0); });
  /* PRAZOS-19-12: evento fica ate acabar; encerrado sai da lista comum */
  if (statusFilter === "ALL") list = list.filter((e) => {
    const k = window.portalEventMoment(e).key;
    return k !== "encerrado" && k !== "cancelado";
  });
  if (statusFilter !== "ALL") list = list.filter((e) => {
    const k = window.portalEventMoment(e).key;
    return statusFilter === "Acontecendo Agora" ? k === "acontecendo"
      : statusFilter === "Encerrado" ? k === "encerrado"
      : statusFilter === "Próximo" ? k === "em-breve"
      : statusFilter === "Cancelado" ? k === "cancelado"
      : k !== "encerrado" && k !== "cancelado";
  });
  /* CADASTRAR-EVENTO-19-12: filtros por cidade, categoria e data */
  var _evCat = (document.getElementById("event-category-filter") || {}).value || "ALL";
  if (_evCat !== "ALL") list = list.filter((e) => (e.eventCategory || "") === _evCat);
  var _evCity = (document.getElementById("event-city-filter") || {}).value || "ATUAL";
  if (_evCity !== "ATUAL") list = list.filter((e) =>
    normalizeCity(e.city) === normalizeCity(_evCity) ||
    normalizeCity(e.originCity || "") === normalizeCity(_evCity) ||
    !!(e.reachAuthorized && Array.isArray(e.serviceCities) &&
       e.serviceCities.some((c) => normalizeCity(c) === normalizeCity(_evCity))));
  var _evDay = (document.getElementById("event-calendar-day") || {}).value || "";
  if (_evDay) {
    var _d0 = new Date(_evDay + "T00:00:00").getTime();
    list = list.filter((e) => { const m = window.portalEventMoment(e);
      return m.hasDate && m.startsAt < _d0 + 864e5 && m.endsAt >= _d0; });
  }
  var _evDate = (document.getElementById("event-date-filter") || {}).value || "ALL";
  if (_evDate !== "ALL") {
    var _now = new Date(); var _ini = new Date(_now.getFullYear(), _now.getMonth(), _now.getDate()).getTime();
    var _fim = _evDate === "hoje" ? _ini + 864e5
      : _evDate === "semana" ? _ini + 7 * 864e5
      : new Date(_now.getFullYear(), _now.getMonth() + 1, 1).getTime();
    list = list.filter((e) => { const m = window.portalEventMoment(e);
      return m.hasDate && m.startsAt < _fim && m.endsAt >= _ini; });
  }
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full bg-white border border-sand-300 rounded-3xl p-6 text-center text-xs text-charcoal-800/75">Nenhum evento encontrado com esses filtros em <strong>${escapeHTML(state.selectedCity)}</strong>.</div>`;
    return;
  }
  grid.innerHTML = list.map((ev) => {
    var _a2, _b, _c;
    const moment = window.portalEventMoment(ev);
    return `
        <div class="bg-white border border-sand-300 rounded-3xl overflow-hidden shadow-sm">
          ${((_a2 = ev.photos) == null ? void 0 : _a2[0]) ? `<img loading="lazy" decoding="async" src="${escapeHTML(ev.photos[0])}" alt="Foto: ${escapeHTML(ev.title)}" title="Toque para abrir a foto" class="w-full h-44 object-cover portal-abrir-foto" />${ev.photoCredit ? `<p class="portal-photo-credit">${escapeHTML(ev.photoCredit)}</p>` : ""}` : `<div class="portal-event-photo-placeholder"><span class="portal-event-photo-icon" aria-hidden="true">\u{1F4F7}</span><span>Foto de ${escapeHTML(ev.title)}: aguardando foto autorizada</span></div>`}
          <div class="p-5 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-0.5 rounded-full ${moment.key === "acontecendo" ? "bg-red-600" : "bg-terracotta-500"} text-white text-[10px] font-bold uppercase">${escapeHTML(moment.label)}</span>
              <span class="text-[11px] font-bold text-charcoal-800/70">${escapeHTML(ev.openTime || "")}</span>
            </div>
            <h3 class="font-display font-extrabold text-base text-charcoal-900">${escapeHTML(ev.title)}</h3>
            ${ev.eventCategory ? `<span class="inline-block px-2.5 py-0.5 rounded-full bg-sand-100 border border-sand-300 text-[10px] font-bold text-charcoal-800">${escapeHTML(ev.eventCategory)}</span>` : ""}
            <p class="text-xs text-charcoal-800/80">${escapeHTML(ev.description)}</p>
            <p class="text-[11px] font-bold text-charcoal-800/75">📍 ${escapeHTML([ev.address, ev.neighborhood, ev.city].filter(Boolean).join(" • "))}</p>
            ${moment.endDateLabel && moment.endDateLabel !== moment.dateLabel ? `<p class="text-[11px] font-bold text-charcoal-800/75">🗓️ ${escapeHTML(moment.dateLabel)} a ${escapeHTML(moment.endDateLabel)}${moment.startLabel ? " • começa às " + escapeHTML(moment.startLabel) : ""}${moment.endLabel ? " • termina às " + escapeHTML(moment.endLabel) : ""}</p>` : ""}
            ${ev.specificInfo ? `<p class="text-[11px] text-charcoal-800/75">${escapeHTML(ev.specificInfo)}</p>` : ""}
            ${ev.entryType === "gratuita" ? `<p class="text-[11px] font-extrabold text-emerald-700">Entrada gratuita</p>` : ev.entryType === "consultar" ? `<p class="text-[11px] font-extrabold text-charcoal-800">Entrada: consultar informações</p>` : ev.entryType === "gratuita-ate" ? `<p class="text-[11px] font-extrabold text-emerald-700">Entrada gratuita até ${escapeHTML(ev.freeUntilTime || "")}${Number(ev.ticketPrice || ev.price) > 0 ? ` • depois R$ ${Number(ev.ticketPrice || ev.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` : ""}</p>` : Number(ev.ticketPrice || ev.price) > 0 ? `<p class="text-[11px] font-extrabold text-terracotta-600">Ingresso: R$ ${Number(ev.ticketPrice || ev.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>` : ""}
            ${ev.ageRating ? `<p class="text-[11px] text-charcoal-800/75">Classificação: ${escapeHTML(ev.ageRating)}</p>` : ""}
            <div class="flex flex-wrap gap-1.5 pt-1">
              <button type="button" onclick="openEventDetail('${ev.id}')" class="portal-event-btn px-3 py-2 rounded-lg bg-terracotta-500 text-white text-[11px] font-bold">Ver evento</button>
              <button type="button" onclick="shareEventWhatsApp('${ev.id}')" class="portal-event-btn px-3 py-2 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Compartilhar no WhatsApp</button>
              ${ev.showContact && (ev.organizerWhatsapp || ev.protectedPhone) ? `<a href="https://wa.me/${String(ev.organizerWhatsapp || ev.protectedPhone).replace(/\D/g, "").replace(/^(?!55)/, "55")}" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-emerald-700 text-white text-[11px] font-bold">Falar com o organizador no WhatsApp</a>` : ""}
              ${ev.ticketLink ? `<a href="${escapeHTML(ev.ticketLink)}" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-charcoal-900 text-white text-[11px] font-bold">${ev.needsRegistration ? "Fazer inscrição" : "Comprar ingresso"}</a>` : ""}
              ${ev.mapsLink ? `<a href="${escapeHTML(ev.mapsLink)}" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">📍 Abrir no mapa</a>` : ""}
            </div>
            ${ev.authorName ? `<p class="text-[11px] text-charcoal-800/60">${escapeHTML(ev.authorName)} • ${escapeHTML(window.portalReachLabel(ev))}</p>` : ""}
            ${state.isAdmin || ((_b = state.currentParticipant) == null ? void 0 : _b.isCEO) || state.currentParticipant && ev.authorId === state.currentParticipant.id ? `<label class="inline-flex px-3 py-1.5 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold cursor-pointer">\u{1F4F7} ${((_c = ev.photos) == null ? void 0 : _c[0]) ? "Trocar" : "Enviar"} foto do evento<input autocomplete="off" type="file" accept="image/*" class="hidden" onchange="updateEventPhoto('${ev.id}', this)" /></label> <button type="button" onclick="adminEditEvent('${ev.id}')" class="px-3 py-1.5 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">✏️ Editar evento</button> ${ev.cancelled ? "" : `<button type="button" onclick="portalCancelEvent('${ev.id}')" class="px-3 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-bold">Cancelar evento</button>`} <button type="button" onclick="deleteMyEvent('${ev.id}')" class="px-3 py-1.5 rounded-lg bg-red-600 text-white text-[11px] font-bold">\u{1F5D1}\uFE0F Apagar evento</button>` : ""}
          </div>
        </div>
      `;
  }).join("");
}
window.traditionalEventPhotos = window.traditionalEventPhotos || {};
function traditionalEventPhotoId(title) {
  return "trad-photo-" + String(title || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
window.uploadTraditionalEventPhoto = async function(title, input) {
  if (!state.isAdmin) {
    showToast("S\xF3 a administra\xE7\xE3o envia foto das festas tradicionais.", "error");
    return;
  }
  const files = input && input.files;
  if (!files || !files.length) return;
  if (!confirm("Voc\xEA confirma que esta foto de " + title + " \xE9 sua ou autorizada para publicar no Portal?")) {
    input.value = "";
    return;
  }
  const credit = (prompt("Cr\xE9dito da foto (quem tirou / fonte):", "") || "").trim();
  const compressed = await readFilesAsCompressedDataURLs(files, 1);
  if (!compressed.length) return;
  const rec = { _type: "traditional_event_photo", id: traditionalEventPhotoId(title), title, url: compressed[0].url, credit, source: "", city: "Turmalina-MG", updatedAt: Date.now() };
  window.traditionalEventPhotos[title] = rec;
  supabaseAds("POST", { id: rec.id, data: rec });
  renderEventsSection();
  showToast("Foto de " + title + " publicada!");
};
window.removeTraditionalEventPhoto = function(title) {
  if (!state.isAdmin) return;
  if (!confirm("Remover a foto de " + title + "?")) return;
  delete window.traditionalEventPhotos[title];
  supabaseAds("DELETE", null, "?id=eq." + encodeURIComponent(traditionalEventPhotoId(title)));
  renderEventsSection();
  showToast("Foto removida.");
};
window.updateEventPhoto = async function(id, input) {
  var _a, _b;
  const ev = state.events.find((e) => e.id === id);
  if (!ev) return;
  if (!(state.isAdmin || ((_a = state.currentParticipant) == null ? void 0 : _a.isCEO) || ev.authorId === ((_b = state.currentParticipant) == null ? void 0 : _b.id))) {
    showToast("S\xF3 quem publicou ou a administra\xE7\xE3o troca a foto.", "error");
    return;
  }
  const files = input && input.files;
  if (!files || !files.length) return;
  if (!confirm("Voc\xEA confirma que esta foto do evento \xE9 sua ou autorizada para publicar no Portal?")) {
    input.value = "";
    return;
  }
  const credit = (prompt("Cr\xE9dito da foto (quem tirou / fonte):", ev.photoCredit || "") || "").trim();
  const compressed = await readFilesAsCompressedDataURLs(files, 1);
  if (!compressed.length) return;
  ev.photos = [compressed[0].url].concat((ev.photos || []).slice(1));
  ev.photoCredit = credit;
  ev.photoAuthorized = true;
  if (window.syncPortalItem) syncPortalItem("evento", ev);
  saveState();
  renderEventsSection();
  showToast("Foto do evento atualizada!");
};
window.portalCancelEvent = function (id) { /* EVENTOS-LISTA-SERVICOS-VISIVEL-19-12 */
  const ev = state.events.find((e) => e.id === id);
  if (!ev) return;
  const eu = state.currentParticipant;
  if (!(state.isAdmin || (eu && (eu.isCEO || ev.authorId === eu.id)))) {
    showToast("Só quem publicou ou a administração cancela este evento.", "error"); return;
  }
  if (ev.cancelled) { showToast("Este evento já está cancelado."); return; }
  if (!confirm("Cancelar este evento? Ele continua aparecendo na Agenda como Cancelado, pra ninguém ir à toa. Apagar de vez é no botão Apagar.")) return;
  ev.cancelled = true; ev.cancelledAt = Date.now(); ev.eventPhase = "Cancelado";
  ev.updatedAt = Date.now();
  if (window.syncPortalItem) syncPortalItem("evento", ev);
  saveState(); renderEventsSection();
  if (window.openParticipantDashboard && document.getElementById("participant-dashboard-modal") &&
      !document.getElementById("participant-dashboard-modal").classList.contains("hidden"))
    openParticipantDashboard("anuncios");
  showToast("Evento cancelado. Ele aparece na Agenda como Cancelado.");
};
window.portalClearEventFilters = function () { /* EVENTOS-LISTA-SERVICOS-VISIVEL-19-12 */
  ["event-status-filter", "event-category-filter", "event-date-filter"].forEach(function (id) {
    var el = document.getElementById(id); if (el) el.value = "ALL";
  });
  var c = document.getElementById("event-city-filter"); if (c) c.value = "ATUAL";
  var d = document.getElementById("event-calendar-day"); if (d) d.value = "";
  renderEventsSection();
};
window.deleteMyEvent = function(id) {
  var _a, _b;
  const ev = state.events.find((e) => e.id === id);
  if (!ev) return;
  if (!(state.isAdmin || ((_a = state.currentParticipant) == null ? void 0 : _a.isCEO) || ev.authorId === ((_b = state.currentParticipant) == null ? void 0 : _b.id))) {
    showToast("S\xF3 quem publicou ou a administra\xE7\xE3o apaga este evento.", "error");
    return;
  }
  if (!confirm("Apagar este evento de vez?")) return;
  state.events = state.events.filter((e) => e.id !== id);
  if (window.deletePortalItem) deletePortalItem(id);
  saveState();
  renderEventsSection();
  showToast("Evento apagado.");
};
let quickSellingPhotoDataUrl = "";
let quickSellingPhotoFileName = "";
function normalizeSearchText(v) {
  return String(v || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* BUSCA-SINONIMOS-19-12: sinonimos do Vale. "diarista" acha quem
   cadastrou como faxina, faxineira, domestica ou na categoria
   Diarista e limpeza / Limpeza e conservacao. Vale pra busca do
   topo, classificados, guia de empresas e comida. */
window.portalSearchGroups = [
  { label: "Diarista e limpeza", section: "guia-turismo",
    query: ["diarista", "faxina", "faxineira", "faxineiro", "domestica", "empregada domestica", "ajudante do lar", "limpeza de casa", "passadeira"],
    match: ["diarista", "faxina", "faxineira", "faxineiro", "domestica", "ajudante do lar", "limpeza de casa", "limpeza e conservacao", "passadeira", "passar roupa"] },
  { label: "Pedreiros e serventes", section: "guia-turismo",
    query: ["pedreiro", "servente", "reforma", "construcao", "alvenaria"],
    match: ["pedreiro", "servente", "construcao e reformas", "alvenaria", "reboco", "reforma"] },
  { label: "Encanadores", section: "guia-turismo",
    query: ["encanador", "bombeiro hidraulico", "bombeiro", "vazamento", "desentupimento"],
    match: ["encanador", "encanadores", "bombeiro hidraulico", "vazamento", "desentupimento"] },
  { label: "Eletricistas", section: "guia-turismo",
    query: ["eletricista", "instalacao eletrica"],
    match: ["eletricista", "eletricistas", "instalacao eletrica"] },
  { label: "Moto-táxi", section: "mobilidade-socorro", publish: "mobilidade",
    query: ["mototaxi", "moto taxi", "moto-taxi"],
    match: ["mototaxi", "moto taxi", "transporte e entregas"] },
  { label: "Guincho e socorro", section: "mobilidade-socorro", publish: "socorro",
    query: ["guincho", "reboque"],
    match: ["guincho", "reboque", "socorro 24 horas"] },
  { label: "Borracheiro e borracharia", section: "mobilidade-socorro", publish: "socorro",
    query: ["borracheiro", "borracharia", "pneu"],
    match: ["borracheiro", "borracharia", "pneu"] },
  { label: "Chaveiro", section: "mobilidade-socorro", publish: "socorro",
    query: ["chaveiro", "chave codificada", "abrir carro"],
    match: ["chaveiro", "chave codificada", "socorro 24 horas"] },
  { label: "Pizza", section: "onde-comer",
    query: ["pizza", "pizzaria"],
    match: ["pizza", "pizzaria", "pizza da casa"] },
  { label: "Lanche", section: "onde-comer",
    query: ["lanche", "hamburguer", "hamburger", "sanduiche", "lanchonete"],
    match: ["lanche", "lanches", "hamburguer", "lanchonete", "sanduiche", "lanche artesanal"] },
  { label: "Almoço", section: "onde-comer",
    query: ["almoco", "almoço", "restaurante", "marmita", "marmitex"],
    match: ["almoco", "almoco do dia", "restaurante", "marmita", "marmitex", "almoco pra obra", "almoco de domingo", "refeicao"] },
  { label: "Café da manhã", section: "onde-comer",
    query: ["cafe da manha", "café da manhã", "padaria", "cafeteria"],
    match: ["cafe da manha", "padaria", "cafeteria", "lanchonete", "pao de queijo"] },
  { label: "Padaria", section: "onde-comer",
    query: ["padaria", "pao", "pão"],
    match: ["padaria", "pao de queijo", "cafeteria"] },
  { label: "Café da tarde", section: "onde-comer",
    query: ["cafe da tarde", "café da tarde", "salgaderia", "salgado"],
    match: ["cafe da tarde", "salgaderia", "salgado", "padaria", "cafeteria", "confeitaria"] },
  { label: "Sorvete", section: "onde-comer",
    query: ["sorvete", "sorveteria", "acai", "açaí", "picole"],
    match: ["sorvete", "sorveteria", "acai", "picole", "gelato"] },
  { label: "Bolo", section: "guia-turismo",
    query: ["bolo", "boleira", "confeitaria"],
    match: ["bolo", "boleira", "confeitaria"] },
  { label: "Manicure e pedicure", section: "guia-turismo",
    query: ["unha", "manicure", "pedicure"],
    match: ["unha", "manicure", "pedicure"] },
  { label: "Cabeleireiros e barbeiros", section: "guia-turismo",
    query: ["cabelo", "cabeleireira", "cabeleireiro", "barbeiro", "salao de beleza"],
    match: ["cabelo", "cabeleireira", "cabeleireiro", "cabeleireiros e barbeiros", "barbeiro", "salao de beleza", "unha, cabelo e sobrancelha"] },
  { label: "Babá e cuidador", section: "guia-turismo",
    query: ["baba", "cuidador", "cuidadora", "acompanhante de idoso"],
    match: ["baba", "cuidador", "cuidadora", "acompanhante de consulta", "acompanhante de idoso"] }
];
window.portalSearchInfo = function (query) {
  var q = normalizeSearchText(query || "").trim().replace(/\s+/g, " ");
  if (!q) return null;
  var compact = q.replace(/[\s-]/g, "");
  for (var i = 0; i < window.portalSearchGroups.length; i++) {
    var g = window.portalSearchGroups[i];
    for (var j = 0; j < g.query.length; j++) {
      var w = normalizeSearchText(g.query[j]);
      /* palavra inteira, frase, ou parte da palavra (diar, faxin) */
      if (q === w || q.indexOf(w) >= 0 || compact === w.replace(/[\s-]/g, "") ||
          (q.length >= 3 && w.indexOf(q) === 0)) return g;
    }
  }
  return null;
};
window.portalSearchMatch = function (haystack, query) {
  var q = normalizeSearchText(query || "").trim().replace(/\s+/g, " ");
  if (!q) return true;
  var hay = normalizeSearchText(haystack || "");
  if (hay.indexOf(q) >= 0) return true;
  if (hay.replace(/[\s-]/g, "").indexOf(q.replace(/[\s-]/g, "")) >= 0) return true;
  var g = window.portalSearchInfo(q);
  if (g) {
    for (var i = 0; i < g.match.length; i++) {
      if (hay.indexOf(normalizeSearchText(g.match[i])) >= 0) return true;
    }
  }
  /* varias palavras: cada uma precisa aparecer (parte vale) */
  var tokens = q.split(" ").filter(function (t) { return t.length >= 2; });
  return tokens.length > 1 && tokens.every(function (t) { return hay.indexOf(t) >= 0; });
};
window.portalSearchEmptyHTML = function (query, city) {
  var g = window.portalSearchInfo(query);
  var esc = function (v) { return String(v || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  if (!g) return "";
  var botao = g.publish
    ? '<button type="button" onclick="openPublishModal(\'' + g.publish + '\')" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-extrabold">Cadastrar ' + esc(g.label) + "</button>"
    : '<button type="button" onclick="portalOpenCompanyForm()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-extrabold">Cadastrar minha empresa ou serviço</button>';
  return '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-2xl p-6 text-center text-xs text-charcoal-800/80 space-y-3">' +
    "<p>Ainda não tem <strong>" + esc(g.label) + "</strong> cadastrado em <strong>" + esc(city) + "</strong>.</p>" +
    "<p>Você faz esse serviço? Cadastre grátis e apareça pra quem procurar.</p>" + botao + "</div>";
};
function currentSearchTerm() {
  var _a, _b;
  return normalizeSearchText(((_a = document.getElementById("hero-search-input")) == null ? void 0 : _a.value) || ((_b = document.getElementById("filter-ad-search")) == null ? void 0 : _b.value) || "").trim();
}
window.goSearch = function() {
  var _a;
  renderAdsSection();
  renderDirectorySection();
  const term = currentSearchTerm();
  const companyHit = term && ((state.directoryItems || []).some((i) => i.status === "aprovado" && window.portalItemInSelectedCity(i) && window.portalSearchMatch([i.title, i.description, i.category].join(" "), term)) || (state.participants || []).some((u) => !u.isCEO && u.commercialName && window.portalItemInSelectedCity(u) && window.portalSearchMatch([u.commercialName, u.category, u.bio].join(" "), term)));
  const adHit = term && (state.ads || []).some((a) => a.status === "aprovado" && !window.portalIsOwnSectionCategory(a.category) && !a.concludedStatus && !a.paused && !isAdExpired(a) && window.portalItemInSelectedCity(a) && window.portalSearchMatch([a.title, a.description, a.category, a.authorName].join(" "), term));
  const ct = [document.getElementById("conheca-turmalina"), document.getElementById("conheca-cidade")].find((el) => el && !el.classList.contains("hidden"));
  if (term && term.length >= 3 && !companyHit && !adHit && ct && !ct.classList.contains("hidden") && normalizeSearchText(ct.textContent).includes(term)) {
    ct.querySelectorAll("details").forEach((d) => {
      if (normalizeSearchText(d.textContent).includes(term)) d.open = true;
    });
    ct.scrollIntoView({ behavior: "smooth" });
    return;
  }
  var _g = window.portalSearchInfo(term); (_a = document.getElementById(_g ? _g.section : companyHit ? "guia-turismo" : "categorias-classificados")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
};
window.syncHeroSearch = function(val) {
  const inp = document.getElementById("filter-ad-search");
  if (inp) inp.value = val;
  const comp = document.getElementById("company-filter-search");
  if (comp) comp.value = val;
  renderAdsSection();
  renderDirectorySection();
};
window.toggleExpandCategories = function() {
  state.categoriesExpanded = !state.categoriesExpanded;
  const btn = document.getElementById("toggle-expand-categories-btn");
  if (btn) {
    btn.innerHTML = state.categoriesExpanded ? `<i class="fa-solid fa-compress mr-1.5 text-terracotta-500"></i>Recolher categorias` : `<i class="fa-solid fa-layer-group mr-1.5 text-terracotta-500"></i>Ver todas as categorias`;
    btn.setAttribute("aria-expanded", state.categoriesExpanded ? "true" : "false");
  }
  renderCategoriesAndAds();
};
window.portalSyncCategoryForm = function(cat) {
  /* CATEGORIA-FORMULARIO-18-12: rotulo, exemplo, sugestoes e
     campos do formulario sempre na categoria escolhida. */
  const escolhida = cat || state.selectedCategory;
  const rotulo = escolhida === "ALL" ? "Todas as Categorias" : escolhida;
  const el = document.getElementById("active-category-filter-title");
  if (el && el.textContent !== rotulo) el.textContent = rotulo;
  const qLabel = document.getElementById("quick-selling-category-label");
  if (qLabel && qLabel.textContent !== rotulo) qLabel.textContent = rotulo;
  const pubCat = document.getElementById("pub-category");
  if (pubCat) {
    const destino = escolhida !== "ALL" ? escolhida : (state.settings.categories.find((c) => !window.portalIsOwnSectionCategory(c)) || pubCat.value);
    if (destino && pubCat.value !== destino) {
      pubCat.value = destino;
      if (typeof window.renderPubSpecificFields === "function") window.renderPubSpecificFields();
    }
  }
  renderQuickSellingSuggestions();
};
window.selectCategoryFilter = function(cat) {
  if (window.portalIsOwnSectionCategory(cat)) {
    state.selectedCategory = "ALL";
    if (window.portalMigrateEventAds) window.portalMigrateEventAds(false);
    renderCategoriesAndAds();
    const isReceita = window.portalIsRecipeCategory(cat);
    if (isReceita) { if (window.portalRenderCommunityRecipes) window.portalRenderCommunityRecipes(); }
    else if (typeof renderEventsSection === "function") renderEventsSection();
    const sec = document.getElementById(isReceita ? "receita-versiculo" : "agenda-eventos");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
    return;
  }
  state.selectedCategory = cat;
  if (window.portalIsJobCategory(cat)) window.__portalJobFormOpen = false;
  categoryPanelOpen = true; /* ABRE-FECHA-18-12 */
  if (cat !== "ALL") {
    const grp = portalCategoryGroupsWithAll().find((g) => g.categories.includes(cat));
    if (grp) activeCategoryTab = grp.id;
  }
  window.portalSyncCategoryForm(cat);
  renderCategoriesAndAds();
};
/* EMPREGO-CAMPOS-19-12: emprego tem campos proprios, sem
   formulario de produto. VENDIDO-SEM-EDITAR-19-12 idem. */
window.portalIsJobCategory = function(cat) {
  return cat === "Empregos e vagas"; /* SO-VAGA-19-12 */
};
window.portalJobSalaryNumber = function(text) {
  var t = String(text || "").replace(/[^\d.,]/g, "");
  if (!t) return 0;
  if (t.indexOf(",") >= 0) t = t.replace(/\./g, "").replace(",", ".");
  var n = Number(t);
  return isFinite(n) ? n : 0;
};
window.portalAbrirFormEmprego = function() {
  window.__portalJobFormOpen = true;
  window.portalSyncQuickJobPanel();
  var inp = document.getElementById("quick-selling-input");
  if (inp) inp.focus();
};
window.portalSyncQuickJobPanel = function() {
  var cat = state.selectedCategory;
  var job = window.portalIsJobCategory(cat);
  /* EMPREGO-FORM-FECHADO-19-12: formulario de emprego nao ocupa a tela */
  var _box = document.getElementById("quick-selling-box");
  var _btn = document.getElementById("quick-job-open-btn");
  if (_box) _box.classList.toggle("hidden", job && !window.__portalJobFormOpen);
  if (_btn) _btn.classList.toggle("hidden", !(job && !window.__portalJobFormOpen));
  var show = function(id, on) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", !on);
  };
  show("quick-price-mode-wrap", !job);
  show("quick-price-wrap", !job);
  show("quick-photo-wrap", !job);
  show("quick-job-fields", job);
  if (job) show("quick-selling-photo-preview-box", false);
  var label = document.getElementById("quick-selling-title-label");
  if (label) label.textContent = job
    ? "Qual vaga você está oferecendo? (Grátis, sem foto)"
    : "O que você está vendendo / anunciando? (Foto obrigatória)";
  var compLabel = document.getElementById("quick-job-company-label");
  if (compLabel) compLabel.textContent = "Empresa ou pessoa que contrata *";
  var salLabel = document.getElementById("quick-job-salary-label");
  if (salLabel) salLabel.textContent = "Salário (opcional)";
  /* Filtros de produto fora do emprego */
  show("filter-ad-price-mode", !job);
  show("filter-ad-condition", !job);
  show("filter-ad-max-price", !job);
  var busca = document.getElementById("filter-ad-search");
  if (busca) busca.placeholder = job ? "Buscar cargo, empresa ou cidade..." : "Buscar título ou descrição...";
  var esp = document.getElementById("filter-ad-specific");
  if (esp) esp.placeholder = job ? "Cargo, empresa ou cidade..." : "Detalhe específico (Tam, Ano, Quartos...)";
  if (job) {
    var cidade = document.getElementById("quick-job-city");
    if (cidade && (!cidade.value || cidade.value === cidade.dataset.autoCity)) {
      cidade.value = state.selectedCity;
      cidade.dataset.autoCity = state.selectedCity;
    }
    var zap = document.getElementById("quick-job-whatsapp");
    if (zap && !zap.value && state.currentParticipant) zap.value = state.currentParticipant.whatsapp || "";
    var emp = document.getElementById("quick-job-company");
    if (emp && !emp.value && state.currentParticipant)
      emp.value = state.currentParticipant.commercialName ||
        ((state.currentParticipant.firstName || "") + " " + (state.currentParticipant.lastName || "")).trim();
  }
};
window.portalSyncJobForm = function() {
  var typeEl = document.getElementById("pub-type");
  var catEl = document.getElementById("pub-category");
  if (!typeEl || !catEl || typeEl.value !== "anuncio") return;
  var cat = catEl.value;
  var job = window.portalIsJobCategory(cat);
  var show = function(id, on) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", !on);
  };
  /* Sem preco/conservacao/foto de produto no emprego */
  show("pub-price-row", !job);
  show("pub-specific-info-wrap", !job);
  show("pub-media-fields", !job);
  var titulo = document.getElementById("pub-title-label");
  if (titulo) titulo.textContent = job
    ? "Cargo da vaga * (ex: Atendente, Motorista)"
    : "O que você está vendendo / anunciando? (Título) *";
  var desc = document.getElementById("pub-description-label");
  if (desc) desc.textContent = job
    ? "Sobre a vaga * (o que faz, horário, o que precisa)"
    : "Descrição Completa *";
  var zapLabel = document.getElementById("pub-whatsapp-label");
  if (zapLabel) zapLabel.textContent = job ? "Seu WhatsApp para contato *" : "Seu WhatsApp para pedidos *";
  var zapHint = document.getElementById("pub-whatsapp-hint");
  if (zapHint) zapHint.textContent = job
    ? "É para esse número que a pessoa chama no WhatsApp. Não aparece escrito no anúncio."
    : "É para esse número que o cliente chama ao clicar em Fazer pedido. Não aparece escrito no anúncio.";
  var btn = document.getElementById("pub-submit-btn");
  var editId = document.getElementById("pub-edit-id");
  if (btn) btn.textContent = editId && editId.value ? "Salvar alterações"
    : job ? "Publicar vaga grátis" : "Enviar Publicação";
};
function getCategorySellingSuggestions(cat) {
  const map = {
    "Celulares": ["iPhone 13", "Samsung Galaxy", "Xiaomi Redmi", "Carregador / Capa"],
    "Eletr\xF4nicos": ["Smart TV", "Notebook", "Caixa de som", "PlayStation"],
    "Roupas": ["Camiseta", "Vestido", "Cal\xE7a jeans", "Jaqueta"],
    "Cal\xE7ados": ["T\xEAnis", "Sand\xE1lia", "Bota", "Chinelo"],
    "Bolsas e acess\xF3rios": ["Bolsa feminina", "Mochila", "Rel\xF3gio", "\xD3culos"],
    "M\xF3veis": ["Sof\xE1", "Guarda-roupa", "Mesa de jantar", "Cama"],
    "Eletrodom\xE9sticos": ["Geladeira", "M\xE1quina de lavar", "Fog\xE3o", "Micro-ondas"],
    "Ve\xEDculos": ["Carro popular", "Moto", "Picape", "SUV"],
    "Motos": ["Honda CG 160", "Honda Biz", "Yamaha Fazer", "Moto usada"],
    "Im\xF3veis": ["Casa", "Terreno", "Apartamento", "S\xEDtio / Ch\xE1cara"],
    "Casas": ["Casa no Centro", "Casa com quintal", "Casa de 3 quartos", "Casa financiada"],
    "Terrenos": ["Lote urbano", "Terreno murado", "Terreno na BR-367", "Ch\xE1cara"],
    "Aluguel e loca\xE7\xE3o": ["Casa para alugar", "Quarto / Kitnet", "Ponto comercial", "Loca\xE7\xE3o de som"],
    "Servi\xE7os": ["Pedreiro / Reforma", "Eletricista", "Frete / Mudan\xE7a", "Manuten\xE7\xE3o"],
    "Profissionais": ["T\xE9cnico", "Advogado / Contador", "Designer / Fot\xF3grafo", "Instrutor"],
    "Empresas e com\xE9rcios": ["Loja local", "Mercado / Mercearia", "Oficina", "Atendimento delivery"],
    "Alimenta\xE7\xE3o e delivery": ["Marmitex", "Lanches / Hamb\xFArguer", "Salgados / Doces", "Bebidas / Delivery"],
    "Empregos e vagas": ["Vendedor(a)", "Atendente", "Motorista", "Auxiliar", "Jovem aprendiz", "Primeiro emprego"],
    "Ofertas e promo\xE7\xF5es": ["Queima de estoque", "Promo\xE7\xE3o do dia", "Combo especial", "Desconto \xE0 vista"],
    "Oportunidades": ["Sociedade / Parceria", "Ponto comercial", "Repasse", "Oportunidade regional"],
    "Produtos novos e usados": ["Produto usado", "Item seminovo", "Kit completo", "Peça avulsa"],
    "Artesanato de barro do Vale": ["Panela de barro", "Vaso de barro", "Boneca do Vale", "Peça sob encomenda"],
    "Peças e acessórios": ["Peça de moto", "Acessório de carro", "Pneu usado", "Som automotivo"],
    "Chácaras e sítios": ["Chácara com casa", "Sítio com água", "Terreno rural", "Chácara para lazer"],
    "Restaurantes e lanchonetes": ["Almoço do dia", "Lanche artesanal", "Pizza da casa", "Marmita pronta"],
    "Agro e animais": ["Bezerro", "Galinha caipira", "Ração", "Muda de planta"],
    "Esporte e lazer": ["Bicicleta", "Chuteira", "Equipamento de pesca", "Violão"],
    "Saúde e bem-estar": ["Massagem", "Atendimento domiciliar", "Produto natural", "Aula de alongamento"],
    "Educação e cursos": ["Aula particular", "Curso profissionalizante", "Reforço escolar", "Aula de música"],
    "Turismo e hospedagem": ["Pousada familiar", "Quarto para temporada", "Passeio guiado", "Casa para fim de semana"],
    "Classificados gerais": ["Item para vender", "Doação", "Troca", "Achados e perdidos"],
    "Casa e decoração": ["Quadro decorativo", "Tapete", "Cortina", "Enfeite de mesa"],
    "Bebês e crianças": ["Carrinho de bebê", "Berço", "Roupinha infantil", "Brinquedo"],
    "Beleza e cosméticos": ["Kit de maquiagem", "Perfume", "Creme corporal", "Escova de cabelo"],
    "Computadores": ["Notebook usado", "Computador completo", "Monitor", "Teclado e mouse"]
  };
  if (!cat || cat === "ALL") return ["Celular usado", "Moto Honda CG", "Casa para alugar", "Serviço de pedreiro"];
  return map[cat] || [cat + " para anunciar", "Item de " + cat, "Oferta de " + cat, "Novidade de " + cat];
}
function renderQuickSellingSuggestions() {
  const box = document.getElementById("quick-selling-suggestions");
  const mBox = document.getElementById("modal-selling-suggestions");
  const suggestionButtons = (list) => list.map((item) => `
        <button type="button" onclick="applySellingSuggestion('${escapeHTML(item)}')" class="px-2 py-1 rounded-lg bg-sand-100 hover:bg-terracotta-500 hover:text-white border border-sand-200 font-semibold text-charcoal-800 transition">
          + ${escapeHTML(item)}
        </button>
      `).join("");
  const quickList = getCategorySellingSuggestions(state.selectedCategory);
  if (box) box.innerHTML = `<span class="text-charcoal-800/60 font-bold mr-1">Sugestões:</span>` + suggestionButtons(quickList);
  const quickInput = document.getElementById("quick-selling-input");
  if (quickInput) {
    const exemplos = quickList.slice(0, 3);
    quickInput.placeholder = "Ex: " + exemplos.join(", ") + "...";
  }
  const pubTypeEl = document.getElementById("pub-type");
  const pubCatEl = document.getElementById("pub-category");
  const isEvento = pubTypeEl && pubTypeEl.value === "evento";
  const modalList = isEvento ? ["Festa da comunidade", "Show na praça", "Feira local", "Encontro cultural"] : getCategorySellingSuggestions((pubCatEl && pubCatEl.value) || state.selectedCategory);
  if (mBox) mBox.innerHTML = suggestionButtons(modalList);
  const pubTitle = document.getElementById("pub-title");
  if (pubTitle) pubTitle.placeholder = "Ex: " + modalList.slice(0, 3).join(", ") + "...";
  if (window.portalSyncQuickJobPanel) window.portalSyncQuickJobPanel();
}
window.applySellingSuggestion = function(text) {
  const qInp = document.getElementById("quick-selling-input");
  const pInp = document.getElementById("pub-title");
  const sInp = document.getElementById("filter-ad-search");
  if (qInp) qInp.value = text;
  if (pInp) pInp.value = text;
  if (sInp) sInp.value = text;
  renderAdsSection();
};
window.syncQuickSellingToSearch = function(val) {
  const sInp = document.getElementById("filter-ad-search");
  const pInp = document.getElementById("pub-title");
  if (sInp) sInp.value = val;
  if (pInp) pInp.value = val;
  renderAdsSection();
};
window.handleQuickSellingPhotoChange = async function(input) {
  const files = input == null ? void 0 : input.files;
  if (!files || !files.length) return;
  const compressed = await readFilesAsCompressedDataURLs(files, 1);
  if (!compressed.length) return;
  quickSellingPhotoDataUrl = compressed[0].url;
  quickSellingPhotoFileName = compressed[0].name || "foto-anuncio.jpg";
  document.getElementById("quick-selling-photo-preview").src = quickSellingPhotoDataUrl;
  document.getElementById("quick-selling-photo-name").textContent = quickSellingPhotoFileName;
  document.getElementById("quick-selling-photo-preview-box").classList.remove("hidden");
  document.getElementById("quick-photo-btn-label").textContent = "Foto anexada";
  showToast("Foto carregada para o an\xFAncio!");
};
window.clearQuickSellingPhoto = function() {
  quickSellingPhotoDataUrl = "";
  quickSellingPhotoFileName = "";
  const inp = document.getElementById("quick-selling-photo");
  if (inp) inp.value = "";
  document.getElementById("quick-selling-photo-preview-box").classList.add("hidden");
  document.getElementById("quick-photo-btn-label").textContent = "Colocar foto *";
};
window.handleQuickSellingPublish = function() {
  var _a, _b, _c, _d, _e;
  const qInp = document.getElementById("quick-selling-input");
  const title = ((qInp == null ? void 0 : qInp.value) || "").trim();
  if (!title) {
    showToast("Digite o que voc\xEA est\xE1 vendendo ou anunciando.", "error");
    qInp == null ? void 0 : qInp.focus();
    return;
  }
  if (window.portalIsJobCategory(state.selectedCategory)) {
    /* EMPREGO-CAMPOS-19-12: cargo, empresa/pessoa, cidade,
       salario opcional e WhatsApp. Gratis, sem foto. */
    if (!state.currentParticipant && !state.isAdmin) {
      showToast("Faça seu cadastro ou login para publicar.", "error");
      openParticipantGate();
      return;
    }
    var _emp = (document.getElementById("quick-job-company").value || "").trim();
    var _cidade = (document.getElementById("quick-job-city").value || "").trim() || state.selectedCity;
    var _salario = (document.getElementById("quick-job-salary").value || "").trim();
    var _zap = (document.getElementById("quick-job-whatsapp").value || "").trim() ||
      (state.currentParticipant ? state.currentParticipant.whatsapp || "" : "");
    if (!_emp) {
      showToast("Informe a empresa ou pessoa que contrata.", "error");
      document.getElementById("quick-job-company").focus();
      return;
    }
    if (!window.portalValidWhatsApp(_zap)) {
      showToast("Informe seu WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error");
      document.getElementById("quick-job-whatsapp").focus();
      return;
    }
    var _authorId = state.currentParticipant ? state.currentParticipant.id : "admin";
    var _dupJob = state.ads.find((a) => a.authorId === _authorId && !a.concludedStatus && !isAdExpired(a) &&
      a.category === state.selectedCategory && normalizeSearchText(a.title) === normalizeSearchText(title));
    if (_dupJob) {
      showToast("Você já tem uma publicação ativa com esse cargo. Edite a que já existe em Minhas Publicações.", "error");
      return;
    }
    if (window.__portalQuickPosting) return;
    window.__portalQuickPosting = true;
    var _jobId = "ad-" + Date.now();
    var _charge = window.portalChargePublicationCredits("quick", "Publicação de emprego", _jobId);
    if (!_charge.ok) { window.__portalQuickPosting = false; window.portalOpenBuyCredits(); return; }
    var _specific = {};
    _specific["Empresa ou pessoa que contrata"] = _emp;
    _specific["Cidade"] = _cidade;
    if (_salario) _specific["Salário (opcional)"] = _salario;
    state.ads.unshift({
      id: _jobId,
      authorId: _authorId,
      authorName: _emp,
      authorNeighborhood: state.currentParticipant ? (window.portalCleanNeighborhood ? window.portalCleanNeighborhood(state.currentParticipant.neighborhood) : state.currentParticipant.neighborhood || "") : "",
      authorAvatarUrl: state.currentParticipant ? state.currentParticipant.avatarUrl || "" : "",
      protectedPhone: _zap,
      city: state.selectedCity,
      originCity: state.currentParticipant ? window.portalOriginCity(state.currentParticipant) : state.selectedCity,
      serviceCities: [],
      reachAuthorized: false,
      category: state.selectedCategory,
      title,
      description: _emp + " está contratando " + title + " em " + _cidade + "." + (_salario ? " Salário: " + _salario + "." : " Salário a combinar."),
      priceMode: _salario ? "Salário" : "Salário a combinar",
      price: window.portalJobSalaryNumber(_salario),
      condition: "Não aplicável",
      specificFields: _specific,
      specificInfo: composeSpecificInfo(_specific, ""),
      duration: "30",
      expiresAt: Date.now() + 30 * 864e5,
      videoUrl: "",
      photos: [],
      views: 0,
      likes: [],
      comments: [],
      status: "aprovado",
      creditsPaid: 0,
      paymentStatus: "isento",
      history: [{ at: Date.now(), action: "Publicado", by: _emp }],
      createdAt: Date.now()
    });
    syncAdToSupabase(state.ads[0]);
    qInp.value = "";
    document.getElementById("quick-job-salary").value = "";
    var _sInp = document.getElementById("filter-ad-search");
    if (_sInp) _sInp.value = "";
    if (state.currentParticipant) awardLegitimateXP(state.currentParticipant, state.settings.xpRules.approvedAd, "Publicação aprovada");
    saveState();
    if (state.currentParticipant && window.syncParticipantRecord) syncParticipantRecord(state.currentParticipant);
    renderCategoriesAndAds();
    window.__portalQuickPosting = false;
    showToast("Vaga publicada grátis em " + _cidade + "!");
    return;
  }
  if (!quickSellingPhotoDataUrl) {
    showToast("Adicione uma foto do que voc\xEA est\xE1 vendendo antes de publicar.", "error");
    (_a = document.getElementById("quick-selling-photo")) == null ? void 0 : _a.click();
    return;
  }
  if (!state.currentParticipant && !state.isAdmin) {
    showToast("Fa\xE7a seu cadastro ou login para publicar o que est\xE1 vendendo.", "error");
    openParticipantGate();
    return;
  }
  if (window.portalIsOwnSectionCategory(state.selectedCategory)) {
    const eraReceita = window.portalIsRecipeCategory(state.selectedCategory);
    state.selectedCategory = "ALL";
    if (eraReceita) {
      showToast("Receita fica na parte da Receita do dia, separada dos classificados.", "error");
      const secR = document.getElementById("receita-versiculo");
      if (secR) secR.scrollIntoView({ behavior: "smooth" });
    } else {
      showToast("Evento e festa fica na Agenda de Eventos, separado dos classificados.", "error");
      openPublishModal("evento");
    }
    return;
  }
  const quickReach = window.portalIsCompanyAccount(state.currentParticipant) && state.currentParticipant.reachAuthorized;
  const quickService = quickReach ? window.portalServiceCities(state.currentParticipant) : [];
  if (window.__portalQuickPosting) return;
  window.__portalQuickPosting = true;
  const quickId = "ad-" + Date.now();
  const charge = window.portalChargePublicationCredits("quick", "Publicação de anúncio", quickId);
  if (!charge.ok) { window.__portalQuickPosting = false; window.portalOpenBuyCredits(); return; }
  const category = state.selectedCategory !== "ALL" ? state.selectedCategory : state.settings.categories[0];
  const priceMode = ((_b = document.getElementById("quick-selling-price-mode")) == null ? void 0 : _b.value) || "Pre\xE7o fixo";
  const price = priceMode === "Preço fixo" ? Number(((_c = document.getElementById("quick-selling-price")) == null ? void 0 : _c.value) || 0) : 0; /* VALOR-SOME-19-12 */
  const authorId = ((_d = state.currentParticipant) == null ? void 0 : _d.id) || "admin";
  const authorName = state.currentParticipant ? state.currentParticipant.commercialName || `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}` : "Administra\xE7\xE3o PORTAL BR-367";
  const protectedPhone = ((_e = state.currentParticipant) == null ? void 0 : _e.whatsapp) || "";
  if (!window.portalValidWhatsApp(protectedPhone)) { showToast("Complete seu WhatsApp no cadastro para receber pedidos.", "error"); return; }
  state.ads.unshift({
    id: quickId,
    authorId,
    authorName,
    authorNeighborhood: state.currentParticipant ? (window.portalCleanNeighborhood ? window.portalCleanNeighborhood(state.currentParticipant.neighborhood) : state.currentParticipant.neighborhood || "") : "",
    authorAvatarUrl: state.currentParticipant ? state.currentParticipant.avatarUrl || "" : "",
    protectedPhone,
    city: state.selectedCity,
    originCity: state.currentParticipant ? window.portalOriginCity(state.currentParticipant) : state.selectedCity,
    serviceCities: quickService,
    reachAuthorized: quickReach,
    category,
    title,
    description: `${title} dispon\xEDvel em ${state.selectedCity} (${category}).`,
    priceMode,
    price,
    condition: "N\xE3o aplic\xE1vel",
    specificFields: {},
    specificInfo: "",
    duration: "30",
    expiresAt: Date.now() + 30 * 864e5,
    videoUrl: "",
    photos: [quickSellingPhotoDataUrl],
    views: 0,
    likes: [],
    comments: [],
    status: "aprovado",
    createdAt: Date.now()
  });
  syncAdToSupabase(state.ads[0]);
  if (qInp) qInp.value = "";
  const pPrice = document.getElementById("quick-selling-price");
  if (pPrice) pPrice.value = "";
  const sInp = document.getElementById("filter-ad-search");
  if (sInp) sInp.value = "";
  clearQuickSellingPhoto();
  if (state.currentParticipant) awardLegitimateXP(state.currentParticipant, state.settings.xpRules.approvedAd, "Publicação aprovada");
  saveState();
  if (state.currentParticipant && window.syncParticipantRecord) syncParticipantRecord(state.currentParticipant);
  renderCategoriesAndAds();
  window.__portalQuickPosting = false;
  showToast(charge.cost ? `"${title}" publicado em ${state.selectedCity} (${category})! ${charge.cost} publicado.` : `"${title}" publicado em ${state.selectedCity} (${category})!`);
};
window.resetCategoryFilters = function() {
  state.selectedCategory = "ALL";
  activeCategoryTab = "produtos";
  categoryPanelOpen = true; /* ABRE-FECHA-18-12 */
  state.categoriesExpanded = false;
  document.getElementById("filter-ad-search").value = "";
  document.getElementById("quick-selling-input").value = "";
  document.getElementById("filter-ad-price-mode").value = "ALL";
  document.getElementById("filter-ad-condition").value = "ALL";
  document.getElementById("filter-ad-max-price").value = "";
  document.getElementById("filter-ad-specific").value = "";
  window.portalSyncCategoryForm("ALL");
  renderCategoriesAndAds();
};
const PORTAL_CATEGORY_GROUPS = [
  { id: "produtos", label: "\u{1F6CD}\uFE0F Produtos", categories: ["Artesanato de barro do Vale", "Beb\xEAs e crian\xE7as", "Beleza e cosm\xE9ticos", "Bolsas e acess\xF3rios", "Cal\xE7ados", "Casa e decora\xE7\xE3o", "Celulares", "Computadores", "Eletrodom\xE9sticos", "Eletr\xF4nicos", "M\xF3veis", "Produtos novos e usados", "Roupas"] },
  { id: "imoveis", label: "\u{1F3E0} Im\xF3veis", categories: ["Aluguel e loca\xE7\xE3o", "Casas", "Ch\xE1caras e s\xEDtios", "Im\xF3veis", "Terrenos"] },
  { id: "veiculos", label: "\u{1F697} Ve\xEDculos", categories: ["Motos", "Pe\xE7as e acess\xF3rios", "Ve\xEDculos", "Veículo à venda"] },
  { id: "servicos", label: "\u{1F6E0}\uFE0F Servi\xE7os e empresas", categories: ["Alimenta\xE7\xE3o e delivery", "Educa\xE7\xE3o e cursos", "Empresas e com\xE9rcios", "Profissionais", "Restaurantes e lanchonetes", "Sa\xFAde e bem-estar", "Servi\xE7os", "Turismo e hospedagem"] },
  { id: "mais", label: "\u2728 Mais", categories: ["Agro e animais", "Queijo curado", "Ração a granel", "Brechó da cidade", "Brechó infantil", "Gelo pra festa", "Carregador e capinha de celular", "Produto da roça", "Lenha, carvão e ração", "Tempero, pimenta e conserva caseira", "Terra, lote e casa na roça (confira o documento)", "Pinga artesanal e licor (só maior de idade)", "Rede e tapete", "Gado, cavalo e galinha", "Doce, rapadura e requeijão", "Bicicleta, celular e eletro usado", "Classificados gerais", "Esporte e lazer", "Ofertas e promo\xE7\xF5es", "Oportunidades"] }
];
let activeCategoryTab = "produtos";
let categoryPanelOpen = true; /* ABRE-FECHA-18-12: clica abre, clica de novo fecha */
function portalCategoryGroupsWithAll() {
  const known = new Set(PORTAL_CATEGORY_GROUPS.flatMap((g) => g.categories));
  const extras = state.settings.categories.filter((c) => !known.has(c) && !window.portalIsOwnSectionCategory(c) && !window.portalIsJobCategory(c)); /* REVISAO-TEXTOS-20-12: vaga nao e categoria de venda */
  return PORTAL_CATEGORY_GROUPS.map((g) => {
    const cats = (g.id === "mais" ? g.categories.concat(extras) : g.categories.slice()).filter((c) => state.settings.categories.includes(c)).sort((a, b) => a.localeCompare(b, "pt-BR"));
    return { id: g.id, label: g.label, categories: cats };
  });
}
window.selectCategoryTab = function(tabId) {
  /* ABRE-FECHA-18-12: tocou na aba que ja esta aberta, fecha o
     painel; tocou de novo, abre. Fechar nao apaga o filtro. */
  const mesmaAba = activeCategoryTab === tabId && !state.categoriesExpanded;
  activeCategoryTab = tabId;
  state.categoriesExpanded = false;
  categoryPanelOpen = mesmaAba ? !categoryPanelOpen : true;
  const btn = document.getElementById("toggle-expand-categories-btn");
  if (btn) btn.innerHTML = `<i class="fa-solid fa-layer-group mr-1.5 text-terracotta-500"></i>Ver todas as categorias`;
  if (tabId === "todas" && state.selectedCategory !== "ALL" && categoryPanelOpen) {
    selectCategoryFilter("ALL");
    return;
  }
  /* CATEGORIA-FORMULARIO-18-12: abriu aba de outro grupo, o
     formulario vai junto pra categoria da aba na hora. Fechar
     (categoryPanelOpen false) nao muda nada; reabrir mantem a
     subcategoria escolhida se ela for desta aba. */
  if (categoryPanelOpen && tabId !== "todas") {
    const grupo = portalCategoryGroupsWithAll().find((g) => g.id === tabId);
    if (grupo && grupo.categories.length && !grupo.categories.includes(state.selectedCategory)) {
      const padrao = { produtos: "Produtos novos e usados", imoveis: "Imóveis", veiculos: "Veículos", empregos: "Empregos e vagas", servicos: "Serviços", mais: "Classificados gerais" }[tabId];
      const destino = grupo.categories.includes(padrao) ? padrao : grupo.categories[0];
      if (destino) { selectCategoryFilter(destino); return; }
    }
  }
  renderCategoriesAndAds();
};
function renderCategoriesAndAds() {
  /* CATEGORIA-FORMULARIO-18-12: rotulo nunca preso na anterior. */
  const _rotuloCat = state.selectedCategory === "ALL" ? "Todas as Categorias" : state.selectedCategory;
  const _qLabel = document.getElementById("quick-selling-category-label");
  if (_qLabel && _qLabel.textContent !== _rotuloCat) _qLabel.textContent = _rotuloCat;
  const _fTitle = document.getElementById("active-category-filter-title");
  if (_fTitle && _fTitle.textContent !== _rotuloCat) _fTitle.textContent = _rotuloCat;
  renderQuickSellingSuggestions();
  const pillsBox = document.getElementById("categories-pills-container");
  if (pillsBox) {
    const cityAds = state.ads.filter((a) => a.status === "aprovado" && a.category !== "Procuro emprego" && a.category !== "Alugar imóvel" && !(window.portalIsDiaADiaCategory && window.portalIsDiaADiaCategory(a.category)) && !window.portalIsOwnSectionCategory(a.category) && !a.concludedStatus && !a.paused && !isAdExpired(a) && window.portalItemInSelectedCity(a)); /* ALUGAR-IMOVEL-19-12 */
    const groups = portalCategoryGroupsWithAll();
    const subcatBtn = (cat) => {
      const count = cityAds.filter((a) => a.category === cat).length;
      return `<button type="button" onclick="selectCategoryFilter(decodeURIComponent('${encodeURIComponent(cat)}'))" class="portal-subcat ${state.selectedCategory === cat ? "is-active" : ""}">${escapeHTML(cat)}${count ? ` <span class="opacity-75">(${count})</span>` : ""}</button>`;
    };
    const abaAberta = (id) => activeCategoryTab === id && !state.categoriesExpanded && categoryPanelOpen;
    const tabsHtml = `<div class="portal-tab-row" role="tablist"><button type="button" role="tab" aria-expanded="${abaAberta("todas")}" onclick="selectCategoryTab('todas')" class="portal-tab ${abaAberta("todas") ? "is-active" : ""}">Todas${cityAds.length ? ` (${cityAds.length})` : ""}</button>` + groups.map((g) => `<button type="button" role="tab" aria-expanded="${abaAberta(g.id)}" onclick="selectCategoryTab('${g.id}')" class="portal-tab ${abaAberta(g.id) ? "is-active" : ""}">${escapeHTML(g.id === "mais" && abaAberta("mais") ? "\u2728 Menos" : g.label)}</button>`).join("") + `</div>`;
    let panelsHtml;
    if (!state.categoriesExpanded && !categoryPanelOpen) {
      panelsHtml = ""; /* ABRE-FECHA-18-12: fechado de verdade */
    } else if (state.categoriesExpanded) {
      panelsHtml = groups.map((g) => `<div class="portal-tab-panel"><h3>${escapeHTML(g.label)}</h3><div class="portal-subcat-row">${g.categories.map(subcatBtn).join("")}</div></div>`).join("");
    } else if (activeCategoryTab === "todas") {
      const allCats = state.settings.categories.filter((c) => !window.portalIsOwnSectionCategory(c) && !window.portalIsJobCategory(c)).slice().sort((a, b) => a.localeCompare(b, "pt-BR"));
      panelsHtml = `<div class="portal-tab-panel"><div class="portal-subcat-row">${allCats.map(subcatBtn).join("")}</div></div>`;
    } else {
      const group = groups.find((g) => g.id === activeCategoryTab) || groups[0];
      panelsHtml = `<div class="portal-tab-panel"><div class="portal-subcat-row">${group.categories.map(subcatBtn).join("")}</div></div>`;
    }
    pillsBox.innerHTML = tabsHtml + panelsHtml;
  }
  renderAdsSection();
}
const CATEGORY_SPECIFIC_FIELDS = {
  "Ve\xEDculos": ["Ano", "KM rodados", "Combust\xEDvel", "C\xE2mbio"],
  "Motos": ["Ano", "KM rodados", "Cilindrada"],
  "Pe\xE7as e acess\xF3rios": ["Serve para (marca/modelo)", "Ano do ve\xEDculo"],
  "Im\xF3veis": ["Quartos", "Banheiros", "Vagas de garagem", "\xC1rea (m\xB2)"],
  "Casas": ["Quartos", "Banheiros", "Vagas de garagem", "\xC1rea (m\xB2)"],
  "Aluguel e loca\xE7\xE3o": ["Quartos", "Banheiros", "Vagas de garagem", "\xC1rea (m\xB2)", "Mobiliado?"],
  "Terrenos": ["\xC1rea (m\xB2)", "Frente x fundo", "Documenta\xE7\xE3o"],
  "Ch\xE1caras e s\xEDtios": ["\xC1rea", "Quartos", "Tem \xE1gua e luz?"],
  "Roupas": ["Tamanho", "Cor", "Marca"],
  "Cal\xE7ados": ["N\xFAmero", "Cor", "Marca"],
  "Bolsas e acess\xF3rios": ["Marca", "Cor", "Material"],
  "Beleza e cosm\xE9ticos": ["Marca", "Validade"],
  "Beb\xEAs e crian\xE7as": ["Idade indicada", "Tamanho"],
  "Celulares": ["Marca/modelo", "Mem\xF3ria", "Bateria"],
  "Eletr\xF4nicos": ["Marca/modelo", "Garantia"],
  "Computadores": ["Marca/modelo", "Mem\xF3ria RAM", "Armazenamento"],
  "M\xF3veis": ["Medidas", "Material"],
  "Eletrodom\xE9sticos": ["Marca/modelo", "Voltagem"],
  "Casa e decora\xE7\xE3o": ["Medidas", "Material"],
  "Artesanato de barro do Vale": ["Material", "Tamanho/medidas", "Feito sob encomenda?"],
  "Servi\xE7os": ["Tipo de servi\xE7o", "Atende onde", "Hor\xE1rio de atendimento"],
  "Profissionais": ["Tipo de servi\xE7o", "Atende onde", "Hor\xE1rio de atendimento"],
  "Empresas e com\xE9rcios": ["Ramo", "Hor\xE1rio de funcionamento"],
  "Alimenta\xE7\xE3o e delivery": ["Tipo de comida", "Faz entrega?", "Hor\xE1rio"],
  "Restaurantes e lanchonetes": ["Tipo de comida", "Faz entrega?", "Hor\xE1rio"],
  "Empregos e vagas": ["Empresa ou pessoa que contrata", "Regime", "Experi\xEAncia exigida", "Sal\xE1rio (opcional)", "Jovem aprendiz ou primeiro emprego?"],
  "Agro e animais": ["Tipo/ra\xE7a", "Idade", "Quantidade"],
  "Esporte e lazer": ["Tipo", "Tamanho/medida"],
  "Sa\xFAde e bem-estar": ["Tipo de atendimento", "Hor\xE1rio"],
  "Educa\xE7\xE3o e cursos": ["Curso/\xE1rea", "Formato (presencial/online)", "Dura\xE7\xE3o"],
  "Turismo e hospedagem": ["Tipo", "Capacidade de pessoas", "Di\xE1ria inclui?"],
  "Ofertas e promo\xE7\xF5es": ["Validade da oferta", "Condi\xE7\xE3o da oferta"],
  "Oportunidades": ["Bairro/local de retirada"],
  "Classificados gerais": ["Bairro/local de retirada"],
  "Produtos novos e usados": ["Bairro/local de retirada"]
};
window.renderPubSpecificFields = function(values) {
  var _a;
  const box = document.getElementById("pub-specific-fields");
  if (!box) return;
  const cat = ((_a = document.getElementById("pub-category")) == null ? void 0 : _a.value) || "";
  const fields = CATEGORY_SPECIFIC_FIELDS[cat] || ["Bairro/local de retirada"];
  if (values && !values["Sal\xE1rio (opcional)"] && values["Sal\xE1rio/benef\xEDcios"])
    values = Object.assign({}, values, { "Sal\xE1rio (opcional)": values["Sal\xE1rio/benef\xEDcios"] });
  if (window.portalSyncJobForm) window.portalSyncJobForm();
  const _avisoVenda = /veículo|veiculos|motos/i.test(cat)
    ? `<p class="rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[11px] font-bold text-amber-900">🏍️ Placa escondida: nunca coloque a placa no título, na descrição nem na foto. Confira o documento antes de fechar.</p>`
    : /brechó|roupas/i.test(cat)
    ? `<p class="rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[11px] font-bold text-amber-900">👕 Foto só da peça, sem foto de rosto. Conte tamanho e estado da peça.</p>`
    : "";
  box.innerHTML = _avisoVenda + fields.map(
    (label) => `<div><label class="font-bold text-charcoal-800 block mb-1">${escapeHTML(label)}</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" data-specific-label="${escapeHTML(label)}" value="${escapeHTML(values && values[label] || "")}" placeholder="${escapeHTML(label)}" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>`
  ).join("");
};
function collectPubSpecificFields() {
  const out = {};
  document.querySelectorAll("[data-specific-label]").forEach((el) => {
    const v = el.value.trim();
    if (v) out[el.dataset.specificLabel] = v;
  });
  return out;
}
function composeSpecificInfo(specificFields, extra) {
  const parts = Object.entries(specificFields || {}).map(([k, v]) => `${k}: ${v}`);
  if (extra) parts.push(extra);
  return parts.join(" \u2022 ");
}
function adExpiresAt(ad) {
  /* PRAZOS-19-12: coisa do dia acaba no fim do dia da publicacao. */
  const created = Number(ad && ad.createdAt) || 0;
  let exp = ad && Number(ad.expiresAt) > 0 ? Number(ad.expiresAt)
    : created ? created + (Number(ad.duration) > 0 ? Number(ad.duration) : 30) * 864e5 : 0;
  if (!ad || !created) return exp;
  const kind = (ad.diaADia && ad.diaADia.kind) || (ad.sonhoAlto && ad.sonhoAlto.kind)
    || (ad.bocaAberta && ad.bocaAberta.kind) || "";
  const texto = String((ad.title || "") + " " + (ad.description || "")).toLowerCase();
  /* OFERTA-DIA-24H-19-12: 24h da publicacao, mesmo virando o dia;
     validade salva antiga nao encurta nem estica. */
  if (kind === "oferta" || /ofertas? do dia/i.test(ad.category || "")) return created + 864e5;
  const doDia = ["feiraRoca", "chegouHoje", "achadosFeira"].includes(kind)
    || /colheita de hoje|chegou hoje na loja|achados da feira/i.test(ad.category || "")
    || (kind === "aviso" && /rio hoje|fila do caixa|fila caixa/.test(texto));
  if (doDia) {
    let dia = "";
    try { dia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(created)); }
    catch (e) { dia = new Date(created).toISOString().slice(0, 10); }
    const fim = Date.parse(dia + "T23:59:59-03:00");
    if (fim > 0) exp = exp > 0 ? Math.min(exp, fim) : fim;
  }
  return exp;
}
window.portalAdEhOfertaDia = function (ad) {
  if (!ad) return false;
  const kind = (ad.diaADia && ad.diaADia.kind) || "";
  return kind === "oferta" || /ofertas? do dia/i.test(ad.category || "");
};
window.portalAdEhDoDia = function (ad) {
  if (!ad) return false;
  const kind = (ad.diaADia && ad.diaADia.kind) || (ad.sonhoAlto && ad.sonhoAlto.kind)
    || (ad.bocaAberta && ad.bocaAberta.kind) || "";
  const texto = String((ad.title || "") + " " + (ad.description || "")).toLowerCase();
  return ["oferta", "feiraRoca", "chegouHoje", "achadosFeira"].includes(kind)
    || /oferta do dia|colheita de hoje|chegou hoje na loja|achados da feira/i.test(ad.category || "")
    || (kind === "aviso" && /rio hoje|fila do caixa|fila caixa/.test(texto));
};
function isAdExpired(ad) {
  const exp = adExpiresAt(ad);
  return exp > 0 && Date.now() > exp;
}
function adExpiryLabel(ad) {
  const exp = adExpiresAt(ad);
  if (!exp) return "";
  if (Date.now() > exp) return "Expirado";
  const daysLeft = Math.ceil((exp - Date.now()) / 864e5);
  return daysLeft <= 1 ? "Vence hoje" : `Vence em ${daysLeft} dias`;
}
window.editMyAd = function(id) {
  var _a;
  const ad = state.ads.find((a) => a.id === id);
  if (!ad) return;
  /* VENDIDO-SEM-EDITAR-19-12: concluiu/vendeu, nao edita mais;
     apagar antes continua podendo. */
  if (ad.concludedStatus) {
    showToast("Anúncio já concluído (" + ad.concludedStatus + ") não edita mais. Se quiser, apague a publicação.", "error");
    return;
  }
  if (window.portalIsOwnSectionCategory(ad.category)) {
    const eraReceita = window.portalIsRecipeCategory(ad.category);
    window.portalMigrateEventAds(false);
    saveState();
    renderCategoriesAndAds();
    if (eraReceita) { if (window.portalRenderCommunityRecipes) window.portalRenderCommunityRecipes(); }
    else if (typeof renderEventsSection === "function") renderEventsSection();
    const sec = document.getElementById(eraReceita ? "receita-versiculo" : "agenda-eventos");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
    showToast(eraReceita ? "Essa receita agora fica na parte da Receita do dia, separada dos classificados." : "Esse item agora fica na Agenda de Eventos, separado dos classificados.");
    return;
  }
  if (!window.portalPodeApagarAd(ad)) return;
  closeModal("participant-dashboard-modal");
  openPublishModal("anuncio");
  document.getElementById("pub-edit-id").value = ad.id;
  document.getElementById("publish-modal-title").textContent = "Editar an\xFAncio";
  document.getElementById("pub-submit-btn").textContent = "Salvar altera\xE7\xF5es";
  document.getElementById("pub-payment-box").classList.add("hidden");
  document.getElementById("pub-city").value = ad.city || state.selectedCity;
  window.portalSetSelectedCities("pub-service-cities", ad.serviceCities || []);
  document.querySelectorAll('input[name="pub-reach"]').forEach((r) => { r.checked = r.value === (ad.reachAuthorized ? "autorizado" : "origem"); });
  document.getElementById("pub-category").value = ad.category || "";
  renderQuickSellingSuggestions();
  document.getElementById("pub-title").value = ad.title || "";
  document.getElementById("pub-description").value = ad.description || "";
  document.getElementById("pub-price-mode").value = ad.priceMode || "Pre\xE7o fixo";
  document.getElementById("pub-price").value = ad.price || "";
  document.getElementById("pub-condition").value = ad.condition || "N\xE3o aplic\xE1vel";
  document.getElementById("pub-duration").value = String(ad.duration || "30");
  document.getElementById("pub-video-url").value = ad.videoUrl || "";
  const extra = ad.specificFields ? "" : ad.specificInfo || "";
  document.getElementById("pub-specific-info").value = extra;
  renderPubSpecificFields(ad.specificFields || {});
  showToast("Editando seu an\xFAncio \u2014 as fotos atuais ficam se voc\xEA n\xE3o enviar novas.");
};
window.renewMyAd = function(id) {
  var _a;
  const ad = state.ads.find((a) => a.id === id);
  if (!ad) return;
  if (!window.portalPodeApagarAd(ad)) return;
  if (ad.concludedStatus) {
    showToast("An\xFAncio conclu\xEDdo n\xE3o renova. Crie um an\xFAncio novo.", "error");
    return;
  }
  if (ad.status === "rejeitado") {
    showToast("An\xFAncio recusado n\xE3o renova. Edite e envie de novo ou fale na Central de Ajuda.", "error");
    return;
  }
  const days = Number(ad.duration) > 0 ? Number(ad.duration) : 30;
  const _renCost = window.portalPublicationCost ? window.portalPublicationCost("anuncio") : 1;
  if (!confirm("Renovar este an\xFAncio por mais " + days + " dias? A renova\xE7\xE3o \xE9 gr\xE1tis.")) return;
  const _renCharge = window.portalChargePublicationCredits("anuncio", "Renova\xE7\xE3o: " + ad.title, "renovar-" + ad.id + "-" + Date.now());
  if (!_renCharge.ok) { if (window.portalOpenBuyCredits) window.portalOpenBuyCredits(); return; }
  ad.expiresAt = Math.max(Date.now(), adExpiresAt(ad)) + days * 864e5;
  if (window.portalAdHistory) window.portalAdHistory(ad, "Renovado por mais " + days + " dias");
  ad.renewedAt = Date.now();
  ad.paused = false;
  saveState();
  syncAdToSupabase(ad);
  switchParticipantTab("anuncios");
  renderCategoriesAndAds();
  showToast(`An\xFAncio renovado por mais ${days} dias!`);
};
function renderAdsSection() {
  var _a, _b, _c, _d, _e;
  const grid = document.getElementById("ads-grid");
  if (!grid) return;
  const search = (((_a = document.getElementById("filter-ad-search")) == null ? void 0 : _a.value) || "").trim().toLowerCase();
  const _jobCat = window.portalIsJobCategory(state.selectedCategory);
  const priceMode = _jobCat ? "ALL" : ((_b = document.getElementById("filter-ad-price-mode")) == null ? void 0 : _b.value) || "ALL";
  const condition = _jobCat ? "ALL" : ((_c = document.getElementById("filter-ad-condition")) == null ? void 0 : _c.value) || "ALL";
  const maxPrice = _jobCat ? 0 : Number(((_d = document.getElementById("filter-ad-max-price")) == null ? void 0 : _d.value) || 0);
  const specific = (((_e = document.getElementById("filter-ad-specific")) == null ? void 0 : _e.value) || "").trim().toLowerCase();
  let list = state.ads.filter(
    /* TESTAR-DENUNCIA-19-12: vendido sai dos disponiveis e fica no historico do anunciante/admin. */
    (a) => a.status === "aprovado" && a.category !== "Procuro emprego" && a.category !== "Alugar imóvel" && !(window.portalIsDiaADiaCategory && window.portalIsDiaADiaCategory(a.category)) && !window.portalIsOwnSectionCategory(a.category) && (window.portalIsJobCategory(state.selectedCategory) || !window.portalIsJobCategory(a.category)) && !a.concludedStatus && !a.paused && !isAdExpired(a) && window.portalItemInSelectedCity(a) /* EMPREGO-FORA-CLASSIFICADOS-19-12 */
  );
  if (state.selectedCategory !== "ALL") list = list.filter((a) => a.category === state.selectedCategory);
  if (priceMode !== "ALL") list = list.filter((a) => a.priceMode === priceMode);
  if (condition !== "ALL") list = list.filter((a) => a.condition === condition);
  if (maxPrice > 0) list = list.filter((a) => Number(a.price || 0) <= maxPrice);
  if (search) {
    const term = normalizeSearchText(search);
    list = list.filter((a) => window.portalSearchMatch([a.title, a.description, a.category, a.authorName, a.city, a.specificInfo, Object.values(a.specificFields || {}).join(" ")].join(" "), term));
  }
  if (specific) list = list.filter((a) => normalizeSearchText([a.title, a.description, a.category, a.authorName, a.city, a.specificInfo, Object.values(a.specificFields || {}).join(" ")].join(" ")).includes(normalizeSearchText(specific)));
  list.sort((a, b) => (a.concludedStatus ? 1 : 0) - (b.concludedStatus ? 1 : 0) || (b.boosted ? 1 : 0) - (a.boosted ? 1 : 0) || Number(b.createdAt) - Number(a.createdAt));
  if (!list.length) {
    grid.innerHTML = window.portalSearchEmptyHTML(search, state.selectedCity) || `<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-8 text-center text-xs text-charcoal-800/75">Nenhum an\xFAncio ativo neste filtro em <strong>${escapeHTML(state.selectedCity)}</strong>.</div>`;
    return;
  }
  grid.innerHTML = list.map((ad) => {
    var _a2, _b2;
    const viewsCount = Number(ad.views || 0);
    const likesCount = Array.isArray(ad.likes) ? ad.likes.length : 0;
    const comments = Array.isArray(ad.comments) ? ad.comments : [];
    const isJobAd = window.portalIsJobCategory(ad.category);
    const priceText = isJobAd
      ? (ad.price > 0 ? `Sal\xE1rio: R$ ${Number(ad.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` : "Sal\xE1rio a combinar")
      : ad.priceMode === "A combinar" ? "A combinar" : ad.price > 0 ? `R$ ${Number(ad.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}` : ad.priceMode;
    return `
          <article id="ad-card-${ad.id}" onclick="registerAdView('${ad.id}')" class="portal-ad-enxuto ${ad.concludedStatus ? "portal-ad-vendido" : ""} bg-white border ${ad.boosted ? "border-ochre-500 ring-2 ring-ochre-500/20" : "border-sand-300"} rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between cursor-pointer">
            <div>
              <div class="relative ${isJobAd && !(ad.photos && ad.photos[0]) ? "h-24" : "h-48"} bg-sand-200">
                ${((_a2 = ad.photos) == null ? void 0 : _a2[0]) ? `<img loading="lazy" decoding="async" src="${escapeHTML(ad.photos[0])}" alt="${escapeHTML(ad.title)}" class="w-full h-full object-cover" />` : `<div class="w-full h-full flex items-center justify-center text-charcoal-800/40 text-xs font-bold">${isJobAd ? "\u{1F4BC} " + escapeHTML(ad.category) : "Sem imagem"}</div>`}
                <span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold">${escapeHTML(ad.category)}</span>
                ${ad.concludedStatus === "Vendido" ? `<span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold tracking-wide shadow">${isJobAd ? "VAGA PREENCHIDA" : "VENDIDO"}</span>` : ""}
              </div>
              <div class="p-4 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-display font-extrabold text-lg text-terracotta-600">${escapeHTML(priceText)}</span>
                  <span class="portal-ad-preco-modo px-2 py-0.5 rounded-md bg-sand-100 text-charcoal-800 text-[10px] font-bold">${escapeHTML(isJobAd ? "Grátis" : ad.priceMode)}</span>
                </div>
                <h3 class="font-display font-bold text-base text-charcoal-900 break-words leading-snug">${escapeHTML(ad.title)}</h3>
                <p class="portal-ad-desc text-xs text-charcoal-800/80 break-words leading-relaxed">${escapeHTML(ad.description)}</p>
                <div class="portal-ad-chips flex flex-wrap gap-1.5 text-[10px] font-bold">
                  ${ad.condition && ad.condition !== "N\xE3o aplic\xE1vel" ? `<span class="px-2 py-0.5 rounded bg-sand-100">${escapeHTML(ad.condition)}</span>` : ""}
                  ${ad.specificFields && Object.keys(ad.specificFields).length ? Object.entries(ad.specificFields).map(([k, v]) => `<span class="px-2 py-0.5 rounded bg-sand-100">${escapeHTML(k)}: ${escapeHTML(v)}</span>`).join("") : ad.specificInfo ? `<span class="px-2 py-0.5 rounded bg-sand-100">${escapeHTML(ad.specificInfo)}</span>` : ""}
                </div>
                <div class="pt-2 border-t border-sand-100 flex flex-col items-start gap-1 text-[11px]">
                  <button type="button" onclick="event.stopPropagation(); openPublicProfileModal('${ad.authorId}')" class="font-bold text-charcoal-900 hover:text-terracotta-600">
                    <span class="inline-flex items-center gap-1.5">${window.portalAuthorAvatarHTML(ad, "w-7 h-7 text-[10px]")}${escapeHTML(ad.authorName)}</span>
                  </button>
                  <span class="text-charcoal-800/60 break-words">${escapeHTML(window.portalReachLabel(ad))}${window.portalAdNeighborhood && window.portalAdNeighborhood(ad) ? " • " + escapeHTML(window.portalAdNeighborhood(ad)) : ""}</span>
                </div>
              </div>
            </div>

            <div class="p-4 pt-0 space-y-3" onclick="event.stopPropagation()">
              ${ad.concludedStatus ? `<p class="w-full py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-extrabold text-center">${isJobAd ? "Vaga preenchida — sem contato" : "Vendido — não está mais disponível"}</p>` /* PRAZOS-19-12 vendido sem contato */ : isJobAd ? `<button type="button" onclick="initiateProtectedAdvertiserContact('${ad.id}')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-brands fa-whatsapp"></i> Enviar currículo no WhatsApp</button>` : `<div class="grid grid-cols-2 gap-2 portal-order-buttons">
                <button type="button" onclick="portalOrderAd('${ad.id}','pedido')" class="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">
                  <i class="fa-brands fa-whatsapp"></i><span>Fazer pedido no WhatsApp</span>
                </button>
                <button type="button" onclick="portalOrderAd('${ad.id}','disponivel')" class="rounded-xl bg-white border-2 border-emerald-600 text-emerald-700 text-xs font-extrabold transition"><span>Esse item está disponível?</span></button>
              </div>`}
              ${window.portalPodeApagarAd(ad) ? `<button type="button" onclick="deleteMyAd('${ad.id}')" class="portal-apagar-btn portal-apagar-cartao">🗑️ Apagar publicação</button>` : ""}

              <div class="text-xs pt-1 border-t border-sand-100 space-y-2">
                <span class="portal-reaction-slot block" data-kind="ad" data-id="${ad.id}">${window.portalReactionBarHTML ? window.portalReactionBarHTML(ad, "ad") : ""}</span>
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <button type="button" onclick="sharePortalAd('${ad.id}')" class="font-bold text-charcoal-800 hover:text-terracotta-600">
                    <i class="fa-solid fa-share-nodes mr-1"></i>Compartilhar
                  </button>
                  <button type="button" onclick="portalToggleFavorite('${/emprego|vaga/i.test(ad.category || "") ? "vaga" : /oferta/i.test(ad.category || "") ? "oferta" : "anuncio"}','${ad.id}','${String(ad.title || "").replace(/['"]/g, "")}')" class="font-bold text-amber-800 hover:text-amber-600">${window.portalIsFavorite && portalIsFavorite(/emprego|vaga/i.test(ad.category || "") ? "vaga" : /oferta/i.test(ad.category || "") ? "oferta" : "anuncio", ad.id) ? "⭐ Guardado" : "☆ Guardar"}</button>
                <button type="button" onclick="reportAdContent('${ad.id}')" class="text-[11px] text-red-700 hover:underline font-semibold">
                  <i class="fa-solid fa-flag mr-1"></i>Denunciar publicação
                </button>
                ${window.portalPodeApagarAd(ad) ? `${ad.concludedStatus ? "" : `<button type="button" onclick="editMyAd('${ad.id}')" class="text-[11px] text-charcoal-900 font-bold hover:underline"><i class="fa-solid fa-pen mr-1"></i>Editar an\xFAncio</button>`}${ad.concludedStatus ? "" : `<button type="button" onclick="concludeMyAd('${ad.id}', 'Vendido')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>${isJobAd ? "Marcar vaga preenchida" : "Marcar vendido"}</button>`}` : ""}
                </div>
              </div>

              <div class="portal-ad-comentarios bg-sand-50 rounded-2xl p-2.5 space-y-2 text-[11px]">
                <div class="space-y-1 max-h-24 overflow-y-auto">
                  ${comments.map((c) => {
      var _a3;
      return `
                    <div class="flex items-start justify-between gap-2 bg-white p-1.5 rounded-lg border border-sand-200">
                      <div class="flex items-center gap-2">${window.portalAuthorAvatarHTML(c, "w-7 h-7 text-[10px]")}<span class="break-words min-w-0"><strong>${escapeHTML(c.authorName)}:</strong> ${escapeHTML(c.text)}</span></div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <button type="button" onclick="reportComment('${ad.id}', '${c.id}')" class="text-[10px] text-amber-700 hover:underline">Denunciar</button>
                        ${state.isAdmin || ((_a3 = state.currentParticipant) == null ? void 0 : _a3.id) === c.authorId ? `<button type="button" onclick="deleteAdComment('${ad.id}', '${c.id}')" class="text-[10px] text-red-700 font-bold hover:underline"><i class="fa-solid fa-trash mr-0.5"></i>Apagar coment\xE1rio</button>` : ""}
                      </div>
                    </div>
                  `;
    }).join("")}
                </div>
                <form autocomplete="off" onsubmit="submitAdComment(event, '${ad.id}')" class="flex gap-1.5">
                  <input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" name="commentText" placeholder="Comentar (requer cadastro)..." class="flex-1 px-2.5 py-1.5 bg-white border border-sand-300 rounded-lg text-[11px]" />
                  <button type="submit" class="px-2.5 py-1.5 rounded-lg bg-charcoal-900 text-white font-bold">Enviar</button>
                </form>
              </div>
            </div>
          </article>
        `;
  }).join("");
}
window.portalNormalizeWhatsApp = function(value) {
  let d = String(value || "").replace(/\D/g, "");
  if ((d.length === 12 || d.length === 13) && d.startsWith("55")) d = d.slice(2);
  return d;
};
window.portalValidWhatsApp = function(value) {
  const d = window.portalNormalizeWhatsApp(value);
  return (d.length === 10 || d.length === 11) && Number(d.slice(0, 2)) >= 11 && (d.length === 10 || d[2] === "9");
};
window.sharePortalAd = async function(adId) {
  const ad = state.ads.find((a) => a.id === adId);
  if (!ad) return;
  const refU = state.currentParticipant && window.portalReferralUsername ? window.portalReferralUsername(state.currentParticipant) : "";
  const url = location.origin + location.pathname + "?cidade=" + encodeURIComponent(ad.city) + "&anuncio=" + encodeURIComponent(ad.id) + (refU ? "&indicacao=" + encodeURIComponent("@" + refU) : "");
  const text = ad.title + " - " + ad.city + " no PORTAL BR-367" + (refU ? ". Entre pelo meu link e faça seu cadastro!" : "");
  try {
    if (navigator.share) {
      await navigator.share({ title: text, text, url });
      return;
    }
    throw new Error("sem share");
  } catch (e) {
    if (e && e.name === "AbortError") return;
    try {
      await navigator.clipboard.writeText(text + "\n" + url);
      showToast("Link do an\xFAncio copiado!");
    } catch (_) {
      showToast(url);
    }
  }
};
window.portalOpenSharedAdFromUrl = function() {
  const id = new URLSearchParams(location.search).get("anuncio");
  if (!id) return;
  let tries = 0;
  const timer = setInterval(() => {
    const el = document.getElementById("ad-card-" + id);
    if (el) {
      clearInterval(timer);
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.style.outline = "3px solid #c2410c";
      setTimeout(() => {
        el.style.outline = "";
      }, 4e3);
    } else if (++tries > 20) clearInterval(timer);
  }, 500);
};
window.deleteMyAd = function(adId) {
  const _adG = state.ads.find((a) => a.id === adId);
  if (!_adG || !window.portalPodeApagarAd(_adG)) { showToast("S\xF3 o dono do an\xFAncio ou a administra\xE7\xE3o pode fazer isso.", "error"); return; }
  if (!confirm("Apagar esta publica\xE7\xE3o?")) return;
  deleteAdFromSupabase(adId);
  state.ads = state.ads.filter((a) => a.id !== adId);
  saveState();
  renderAdsSection();
  showToast("Publica\xE7\xE3o apagada!");
};
window.registerAdView = function(adId) {
  const ad = state.ads.find((a) => a.id === adId);
  if (!ad) return;
  const viewedAds = JSON.parse(localStorage.getItem("portalbr367_viewed_ads") || "[]");
  if (viewedAds.includes(adId)) return;
  viewedAds.push(adId);
  localStorage.setItem("portalbr367_viewed_ads", JSON.stringify(viewedAds));
  ad.views = Number(ad.views || 0) + 1;
  saveState();
  const el = document.getElementById(`ad-views-count-${adId}`);
  if (el) el.textContent = String(ad.views);
};
window.initiateProtectedAdvertiserContact = function(adId) {
  if (!state.currentParticipant) {
    showToast("Fa\xE7a seu cadastro ou login antes de iniciar o contato com o anunciante.", "error");
    openParticipantGate();
    return;
  }
  const ad = state.ads.find((a) => a.id === adId) || state.mobilityDrivers.find((d) => d.id === adId) || state.emergencyProviders.find((m) => m.id === adId);
  if (!ad) return;
  if (ad.concludedStatus) { showToast("Isso já foi encerrado e não está mais disponível.", "error"); return; } /* PRAZOS-19-12 */
  const owner = state.participants.find((p) => p.id === ad.authorId);
  const rawPhone = ((owner == null ? void 0 : owner.whatsapp) || ad.protectedPhone || "").replace(/\D/g, "");
  if (!rawPhone) {
    showToast("Contato indispon\xEDvel no momento.", "error");
    return;
  }
  const targetPhone = rawPhone.startsWith("55") ? rawPhone : "55" + rawPhone;
  pushNotification("Novo interessado", `Interesse em "${ad.title}"`, `${state.currentParticipant.firstName} iniciou contato.`, ad.authorId);
  const adLink = location.origin + location.pathname + "?cidade=" + encodeURIComponent(ad.city) + "&anuncio=" + encodeURIComponent(ad.id);
  const msg = encodeURIComponent(`Ol\xE1! Vim pelo Portal BR-367. Vi "${ad.title}" em ${ad.city}. An\xFAncio: ${adLink}`);
  window.open(`https://wa.me/${targetPhone}?text=${msg}`, "_blank", "noopener");
};
window.toggleLikeAd = function(adId) {
  const ad = state.ads.find((a) => a.id === adId);
  if (!ad) return;
  if (!Array.isArray(ad.likes)) ad.likes = [];
  const uid = state.currentParticipant ? state.currentParticipant.id : guestLikeId();
  if (ad.likes.includes(uid)) ad.likes = ad.likes.filter((id) => id !== uid);
  else {
    ad.likes.push(uid);
    pushNotification("Curtida", `Nova curtida em "${ad.title}"`, `${state.currentParticipant ? state.currentParticipant.firstName : "Algu\xE9m"} curtiu.`, ad.authorId);
  }
  saveState();
  renderAdsSection();
};
window.submitAdComment = function(e, adId) {
  e.preventDefault();
  if (!state.currentParticipant) {
    showToast("Somente usu\xE1rios cadastrados podem comentar.", "error");
    openParticipantGate();
    return;
  }
  const text = e.target.elements.commentText.value.trim();
  if (!text) return;
  const ad = state.ads.find((a) => a.id === adId);
  if (!ad) return;
  if (!Array.isArray(ad.comments)) ad.comments = [];
  ad.comments.push({
    id: "cmt-" + Date.now(),
    authorId: state.currentParticipant.id,
    authorName: `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}`,
    authorAvatarUrl: state.currentParticipant.avatarUrl || "",
    text,
    createdAt: Date.now()
  });
  e.target.elements.commentText.value = "";
  saveState();
  if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
  renderAdsSection();
  pushNotification("Coment\xE1rio", `Novo coment\xE1rio em "${ad.title}"`, text, ad.authorId);
  showToast("Coment\xE1rio publicado!");
};
window.reportComment = function(adId, commentId) {
  if (window.portalOpenReport) window.portalOpenReport("Coment\xE1rio", adId, commentId);
};
window.deleteAdComment = function(adId, commentId) {
  const ad = state.ads.find((a) => a.id === adId);
  if (!ad) return;
  const cmt = (ad.comments || []).find((c) => c.id === commentId);
  if (!cmt) return;
  if (!(state.isAdmin || (state.currentParticipant && state.currentParticipant.id === cmt.authorId))) {
    showToast("S\xF3 quem escreveu o coment\xE1rio ou a administra\xE7\xE3o pode remover.", "error");
    return;
  }
  ad.comments = (ad.comments || []).filter((c) => c.id !== commentId);
  saveState();
  if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
  renderAdsSection();
  if (state.isAdmin) renderAdminCentralModule();
};
window.reportAdContent = function(adId) {
  if (window.portalOpenReport) window.portalOpenReport("An\xFAncio", adId, "");
};
function isPlaceOpenNow(openStr, closeStr) {
  if (!openStr || !closeStr || !openStr.includes(":") || !closeStr.includes(":")) return true;
  /* TEMPO-CERTO-18-12: aberto agora pelo horario de Minas,
     inclusive lugar que abre a noite e fecha de madrugada. */
  const curMins = window.__portalSaoPauloParts
    ? window.__portalSaoPauloParts(new Date()).minutes
    : new Date().getHours() * 60 + new Date().getMinutes();
  const [oh, om] = openStr.split(":").map(Number);
  const [ch, cm] = closeStr.split(":").map(Number);
  const openMins = oh * 60 + om;
  const closeMins = ch * 60 + cm;
  if (openMins === closeMins) return true;
  if (closeMins < openMins) return curMins >= openMins || curMins <= closeMins;
  return curMins >= openMins && curMins <= closeMins;
}
function renderFoodSection() {
  var _a;
  const grid = document.getElementById("food-places-grid");
  if (!grid) return;
  const onlyOpen = Boolean((_a = document.getElementById("food-open-now-only")) == null ? void 0 : _a.checked);
  let list = state.foodPlaces.filter((f) => f.status === "aprovado" && !f.paused && normalizeCity(f.city) === normalizeCity(state.selectedCity));
  const _foodTerm = currentSearchTerm(); /* IDEIAS-19-12 */
  if (_foodTerm) list = list.filter((f) => window.portalSearchMatch([f.title, f.description, f.category, f.address].join(" "), _foodTerm));
  /* QUATRO-PERIODOS-20-12: estabelecimentos do periodo atual.
     Mesmo local pode entrar em mais de um periodo. Busca com
     termo e "Aberto agora" seguem independentes, sem esse filtro. */
  const _periodo = window.__portalFoodPeriodNow
    ? window.__portalFoodPeriodNow() : null;
  if (_periodo && !_foodTerm && !onlyOpen) {
    const norm = (s) => typeof normalizeSearchText === "function"
      ? normalizeSearchText(s) : String(s || "").toLowerCase();
    list = list.filter((f) => {
      const texto = norm([f.title, f.description, f.category,
        f.subcategory, (f.tags || []).join(" ")].join(" "));
      return _periodo.termos.some((t) => texto.includes(t));
    });
  }
  if (onlyOpen) list = list.filter((f) => isPlaceOpenNow(f.openTime, f.closeTime));
  if (!list.length) {
    grid.innerHTML = `<div class="col-span-full bg-sand-50 border border-sand-200 rounded-2xl p-6 text-center text-xs text-charcoal-800/75">${_periodo && !_foodTerm && !onlyOpen ? "Ainda nenhum local de " + escapeHTML(_periodo.titulo.replace(/^\S+\s/, "").toLowerCase()) + " cadastrado" : "Nenhum local cadastrado nesta condi\xE7\xE3o"} em <strong>${escapeHTML(state.selectedCity)}</strong>.</div>`;
    return;
  }
  grid.innerHTML = list.map((f) => {
    const open = isPlaceOpenNow(f.openTime, f.closeTime);
    const routeUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent((f.address || f.title) + " " + f.city)}`;
    return `
          <div class="bg-sand-50 border border-sand-200 rounded-3xl p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${open ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}">
                ${open ? "Aberto agora" : "Fechado agora"}
              </span>
              <span class="text-[11px] font-bold text-charcoal-800/70">${escapeHTML(f.openTime || "")} - ${escapeHTML(f.closeTime || "")}</span>
            </div>
            <h4 class="font-display font-bold text-base text-charcoal-900">${escapeHTML(f.title)}</h4>
            <p class="text-xs text-charcoal-800/80">${escapeHTML(f.description)}</p>
            <a href="${routeUrl}" target="_blank" rel="noopener" class="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-charcoal-900 hover:bg-terracotta-600 text-white text-xs font-bold transition">
              <i class="fa-solid fa-diamond-turn-right mr-1.5"></i>Tra\xE7ar Rota
            </a>
          </div>
        `;
  }).join("");
}
function maskPlate(plate) {
  const p = String(plate || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  if (p.length < 4) return p ? "***" : "";
  return p.slice(0, 3) + "-***" + p.slice(-1);
}
function driverCardExtra(d) {
  var _a, _b, _c, _d, _e, _f;
  const chips = (d.serviceTypes || []).map((t) => `<span class="px-2 py-0.5 rounded-full bg-sand-100 border border-sand-300 text-[10px] font-bold text-charcoal-800">${escapeHTML(t)}</span>`).join(" ");
  const lines = [];
  if (d.vehicleType || d.vehicleModel) lines.push(`\u{1F697} ${escapeHTML([d.vehicleType, d.vehicleModel].filter(Boolean).join(" \u2022 "))}`);
  if (d.vehiclePlate) lines.push(`Placa ${escapeHTML(maskPlate(d.vehiclePlate))}`);
  if (d.passengers) lines.push(`${escapeHTML(d.passengers)} passageiros`);
  if (d.hasCNH) lines.push(`CNH: ${escapeHTML(d.hasCNH)}`);
  const area = [(_a = d.serviceArea) == null ? void 0 : _a.cities, (_b = d.serviceArea) == null ? void 0 : _b.neighborhoods, (_c = d.serviceArea) == null ? void 0 : _c.communities].filter(Boolean).join(" \u2022 ");
  if (area) lines.push(`\u{1F4CD} ${escapeHTML(area)}`);
  const avail = [(_d = d.availability) == null ? void 0 : _d.days, (_e = d.availability) == null ? void 0 : _e.hours].filter(Boolean).join(" \u2022 ");
  if (avail) lines.push(`\u{1F550} ${escapeHTML(avail)}`);
  if ((_f = d.availability) == null ? void 0 : _f.otherCities) lines.push(`Viagens para outras cidades: ${escapeHTML(d.availability.otherCities)}`);
  if (d.observations) lines.push(escapeHTML(d.observations));
  const photo = d.photos && d.photos[0] ? `<img src="${escapeHTML(d.photos[0])}" alt="Foto do ve\xEDculo" class="w-full h-28 object-cover rounded-xl mb-2" loading="lazy" />` : "";
  return photo + (chips ? `<div class="flex flex-wrap gap-1 mt-1.5">${chips}</div>` : "") + (lines.length ? `<p class="text-[11px] text-charcoal-800/75 mt-1">${lines.join("<br>")}</p>` : "");
}
function renderMobilityAndEmergency() {
  const mobBox = document.getElementById("mobility-list");
  const emgBox = document.getElementById("emergency-mechanics-list");
  if (mobBox) {
    const drivers = state.mobilityDrivers.filter((d) => d.status === "aprovado" && !d.paused && normalizeCity(d.city) === normalizeCity(state.selectedCity));
    mobBox.innerHTML = drivers.length ? drivers.map((d) => `
          <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex items-center justify-between gap-3">
            <div>
              <h4 class="font-bold text-sm text-charcoal-900">${escapeHTML(d.title)}</h4>
              <p class="text-[11px] text-charcoal-800/75">${escapeHTML(d.description)}</p>
              ${driverCardExtra(d)}
            </div>
            <div class="flex flex-col gap-1.5 shrink-0">
              <button type="button" onclick="initiateProtectedAdvertiserContact('${d.id}')" class="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">Chamar</button>
              ${providerCardActions(d, "mobilidade")}
            </div>
          </div>
        `).join("") : `<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200 text-xs text-charcoal-800/75">Nenhum motorista cadastrado em <strong>${escapeHTML(state.selectedCity)}</strong> ainda.</div>`;
  }
  if (emgBox) {
    const mechanics = state.emergencyProviders.filter((m) => m.status === "aprovado" && !m.paused && normalizeCity(m.city) === normalizeCity(state.selectedCity));
    emgBox.innerHTML = mechanics.length ? mechanics.map((m) => `
          <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex items-center justify-between gap-3">
            <div>
              <h4 class="font-bold text-sm text-charcoal-900">${escapeHTML(m.title)}</h4>
              <p class="text-[11px] text-charcoal-800/75">${escapeHTML(m.description)}</p>
              ${driverCardExtra(m)}
            </div>
            <div class="flex flex-col gap-1.5 shrink-0">
              <button type="button" onclick="initiateProtectedAdvertiserContact('${m.id}')" class="px-3 py-2 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Socorro</button>
              ${providerCardActions(m, "socorro")}
            </div>
          </div>
        `).join("") : `<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200 text-xs text-charcoal-800/75">Nenhum mec\xE2nico, borracharia ou guincho cadastrado em <strong>${escapeHTML(state.selectedCity)}</strong> ainda.</div>`;
  }
}
window.switchDirectoryTab = function(tab) {
  state.activeDirectoryTab = tab;
  document.querySelectorAll(".dir-tab-btn").forEach((btn) => {
    btn.className = `dir-tab-btn px-3.5 py-2 rounded-xl ${btn.dataset.dirTab === tab ? "bg-terracotta-500 text-white" : "bg-sand-100 text-charcoal-800"}`;
  });
  renderDirectorySection();
};
function renderDirectorySection() {
  const grid = document.getElementById("directory-grid");
  if (!grid) return;
  const term = currentSearchTerm();
  let items = state.directoryItems.filter(
    (i) => i.status === "aprovado" && window.portalItemInSelectedCity(i) && (term ? window.portalSearchMatch([i.title, i.description, i.category].join(" "), term) : i.dirType === state.activeDirectoryTab)
  );
  if (state.activeDirectoryTab === "guia" || term) {
    (window.portalCompanyProfiles || []).filter((u) => window.portalItemInSelectedCity(u) && (!term || window.portalSearchMatch([u.title, u.description, u.category].join(" "), term))).forEach((u) => items.push(u));
  }
  if (term) {
    (state.participants || []).filter((u) => !u.isCEO && u.role !== "ceo_equipe" && !u.deactivated && u.plan && u.plan !== "Gratuito" && u.commercialName && window.portalItemInSelectedCity(u) && normalizeSearchText(u.commercialName).includes(term) && !(window.portalCompanyProfiles || []).some((c) => c.participantId === u.id)).forEach((u) => items.push({ title: u.commercialName, description: "Empresa cadastrada no Portal BR-367 em " + (u.city || state.selectedCity) + "." }));
  }
  if (!items.length) {
    grid.innerHTML = `<div class="col-span-full bg-sand-50 border border-sand-200 rounded-2xl p-6 text-center text-xs text-charcoal-800/75">Nenhum registro aprovado nesta aba para <strong>${escapeHTML(state.selectedCity)}</strong>.</div>`;
    return;
  }
  grid.innerHTML = items.map((i) => `
        <div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-1.5">
          ${i.coverUrl ? `<img loading="lazy" decoding="async" src="${escapeHTML(i.coverUrl)}" alt="Foto da empresa" class="w-full h-24 object-cover rounded-xl" />` : ""}
          <div class="flex items-center gap-2.5">
            ${window.portalAvatarHTML(i.title, window.portalAvatarUrlFor(i), "w-10 h-10 text-xs")}
            <h4 class="font-display font-bold text-sm text-charcoal-900">${escapeHTML(i.title)}</h4>
          </div>
          ${i.category ? `<p class="text-[11px] font-bold text-terracotta-700">${escapeHTML(i.category)}${i.neighborhood ? " \u2022 " + escapeHTML(i.neighborhood) : ""} \u2022 ${escapeHTML(window.portalReachLabel(i))}${i.companyAddress ? " \u2022 " + escapeHTML(i.companyAddress) : ""}</p>` : ""}
          <p class="text-xs text-charcoal-800/80">${escapeHTML(i.description || "")}</p>
          ${i.whatsapp ? `<a href="https://wa.me/${String(i.whatsapp).replace(/\D/g, "").startsWith("55") ? String(i.whatsapp).replace(/\D/g, "") : "55" + String(i.whatsapp).replace(/\D/g, "")}" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold">Chamar no WhatsApp</a>` : ""}
        </div>
      `).join("");
}
function computeLevelFromXP(xp) {
  const levels = window.portalXpScale ? window.portalXpScale() : [...state.settings.xpLevels].sort((a, b) => a.minXP - b.minXP);
  let current = levels[0];
  let next = null;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].minXP) {
      current = levels[i];
      next = levels[i + 1] || null;
    }
  }
  const progress = next ? Math.min(100, Math.round((xp - current.minXP) / Math.max(1, next.minXP - current.minXP) * 100)) : 100;
  return { ...current, nextLevel: next, progress };
}
function awardLegitimateXP(participant, points, reason, meta) {
  if (!participant || points <= 0 || participant.isCEO || participant.emLuto || participant.role === "ceo_equipe" || participant.naoQuerXp) return 0; /* SEM-XP-19-12 */
  if (!Array.isArray(participant.xpHistory)) participant.xpHistory = [];
  const caps = { "Novo Story": 3, "Perfil completo": 1, "Compartilhou no status do WhatsApp": 1 }; /* STATUS-100XP-21-12 */
  const cap = caps[reason] || (String(reason).startsWith("Indica\xE7\xE3o") ? 10 : 5); /* INDICACAO-100XP-21-12 */
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  if (meta && meta.refId && participant.xpHistory.some((h) => h.refId === meta.refId)) return 0;
  const sameToday = participant.xpHistory.filter((h) => Number(h.timestamp) >= today.getTime() && (h.reason === reason || String(reason).startsWith("Indica\xE7\xE3o") && String(h.reason).startsWith("Indica\xE7\xE3o"))).length;
  if (sameToday >= cap) return 0;
  const xpAntes = Number(participant.xp || 0);
  participant.xp = xpAntes + Number(points);
  participant.xpHistory.unshift({ points, reason, timestamp: Date.now(), ...(meta && meta.refId ? { refId: meta.refId } : {}) });
  if (window.portalMaybeAnnounceLevelUp) window.portalMaybeAnnounceLevelUp(participant, xpAntes);
  pushNotification("Conquista de XP", `+${points} XP conquistados`, reason, participant.id, { sectionId: "rankings-melhor-mes" });
  return points;
}
window.openParticipantGate = function() {
  if (state.currentParticipant) openParticipantDashboard("resumo");
  else openModal("participant-auth-modal");
};
window.switchAuthMode = function(mode) {
  document.getElementById("participant-register-form").classList.toggle("hidden", mode !== "register");
  document.getElementById("participant-login-form").classList.toggle("hidden", mode !== "login");
  document.getElementById("participant-recover-form").classList.toggle("hidden", mode !== "recover");
};
function portalB64(bytes) {
  let s = "";
  bytes.forEach((b) => s += String.fromCharCode(b));
  return btoa(s);
}
function portalUnB64(t) {
  return Uint8Array.from(atob(t), (c) => c.charCodeAt(0));
}
async function portalHashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 21e4, hash: "SHA-256" }, key, 256);
  return { algo: "PBKDF2-SHA256", iterations: 21e4, salt: portalB64(salt), hash: portalB64(new Uint8Array(bits)) };
}
async function portalVerifyPassword(password, p) {
  if (p && p.passwordHash && p.passwordHash.hash) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: portalUnB64(p.passwordHash.salt), iterations: p.passwordHash.iterations || 21e4, hash: "SHA-256" }, key, 256);
    return portalB64(new Uint8Array(bits)) === p.passwordHash.hash;
  }
  return Boolean(p && p.password && p.password === password);
}
async function portalUpgradePassword(p, password) {
  if (!p || p.passwordHash && p.passwordHash.hash) return;
  p.passwordHash = await portalHashPassword(password);
  delete p.password;
  supabaseParticipants("PATCH", { password: "pbkdf2$" + p.passwordHash.salt + "$" + p.passwordHash.hash, data: p }, "?id=eq." + encodeURIComponent(p.id));
}
function portalLoginLock(key) {
  try {
    const d = JSON.parse(localStorage.getItem("PORTAL_BR367_LOGIN_TRIES_" + key) || "{}");
    if (d.until && Date.now() < d.until) return Math.ceil((d.until - Date.now()) / 6e4);
  } catch (e) {
  }
  return 0;
}
function portalLoginFail(key) {
  try {
    const k = "PORTAL_BR367_LOGIN_TRIES_" + key;
    const d = JSON.parse(localStorage.getItem(k) || "{}");
    d.n = (d.n || 0) + 1;
    if (d.n >= 5) {
      d.until = Date.now() + 15 * 6e4;
      d.n = 0;
    }
    localStorage.setItem(k, JSON.stringify(d));
  } catch (e) {
  }
}
function portalLoginOk(key) {
  try {
    localStorage.removeItem("PORTAL_BR367_LOGIN_TRIES_" + key);
  } catch (e) {
  }
}
window.deleteMyAccount = async function() {
  const p = state.currentParticipant;
  if (!p) {
    showToast("Entre na sua conta para excluir.", "error");
    return;
  }
  if (p.isCEO || p.role === "ceo_equipe") {
    showToast("A conta CEO/Equipe n\xE3o \xE9 exclu\xEDda por aqui.", "error");
    return;
  }
  if (!confirm("Excluir sua conta e seus dados do Portal BR-367? Seus an\xFAncios e stories tamb\xE9m saem do ar. Isso n\xE3o tem volta.")) return;
  const typed = prompt("Para confirmar, digite EXCLUIR:");
  if ((typed || "").trim().toUpperCase() !== "EXCLUIR") {
    showToast("Exclus\xE3o cancelada.", "error");
    return;
  }
  try {
    (state.ads || []).filter((a) => a.authorId === p.id).forEach((a) => {
      if (window.deleteAdFromSupabase) deleteAdFromSupabase(a.id);
    });
    state.ads = (state.ads || []).filter((a) => a.authorId !== p.id);
    (state.stories || []).filter((x) => x.authorId === p.id).forEach((x) => {
      try {
        supabaseStories("DELETE", null, "?id=eq." + encodeURIComponent(x.id));
      } catch (e) {
      }
    });
    state.stories = (state.stories || []).filter((x) => x.authorId !== p.id);
    if (window.deletePortalItem) deletePortalItem("company-" + p.id);
    await supabaseParticipants("DELETE", null, "?id=eq." + encodeURIComponent(p.id));
  } catch (e) {
  }
  state.participants = (state.participants || []).filter((u) => u.id !== p.id);
  state.currentParticipant = null;
  try {
    localStorage.removeItem("PORTAL_BR367_USER_ID");
  } catch (e) {
  }
  saveState();
  updateParticipantTopbarUI();
  closeModal("participant-dashboard-modal");
  renderAllPortalSections();
  showToast("Conta exclu\xEDda. Agradecemos por ter feito parte do Portal BR-367.");
};

/* USUARIO-UNICO-17-12 / ORIGEM-ALCANCE-17-12 */
window.portalNormalizeUsername=function(v){return String(v||"").trim().replace(/^@+/,"").toLowerCase();};
/* USUARIO-PONTUACAO-19-12 */
window.portalValidUsername=function(v){var u=window.portalNormalizeUsername(v);return u.length>=3&&u.length<=30&&/^[a-z0-9._-]+$/.test(u)&&/[._-]/.test(u)&&/[a-z0-9]/.test(u);}; /* ARROBA-INSTAGRAM-19-12: pontuacao em qualquer lugar, igual Instagram */
window.portalUsernameError=function(v){var u=window.portalNormalizeUsername(v);if(!u)return "";if(!/[._-]/.test(u))return "Coloque um ponto, underline ou traço no seu @, tipo @maria.silva.";if(!window.portalValidUsername(u))return "No @ use 3 a 30 caracteres: letras, números, ponto, underline ou traço em qualquer lugar, sem espaço."; /* ARROBA-INSTAGRAM-19-12 */return "";};
window.portalValidPersonName=function(v){var s=String(v||"").trim().replace(/\s+/g," ");return s.length>=2&&/^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '’][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/.test(s);};
window.portalSuggestStrongPassword=function(){ /* USUARIO-PONTUACAO-19-12 */var mai="ABCDEFGHJKLMNPQRSTUVWXYZ",min="abcdefghijkmnpqrstuvwxyz",num="23456789",sim="!@#$%*";var todos=mai+min+num+sim;function sorteia(txt){var n;if(window.crypto&&crypto.getRandomValues){var a=new Uint32Array(1);crypto.getRandomValues(a);n=a[0]%txt.length;}else{n=Math.floor(Math.random()*txt.length);}return txt[n];}var chars=[sorteia(mai),sorteia(min),sorteia(num),sorteia(sim)];while(chars.length<14)chars.push(sorteia(todos));for(var i=chars.length-1;i>0;i--){var j;if(window.crypto&&crypto.getRandomValues){var b=new Uint32Array(1);crypto.getRandomValues(b);j=b[0]%(i+1);}else{j=Math.floor(Math.random()*(i+1));}var t=chars[i];chars[i]=chars[j];chars[j]=t;}var el=document.getElementById("reg-password");if(!el)return;el.value=chars.join("");el.type="text";el.focus();try{el.select();}catch(e){}showToast("Senha forte colocada no campo. Guarde ela num lugar seguro. Se quiser, pode trocar por outra.");};
window.portalCpfDigits=function(v){return String(v||"").replace(/\D/g,"");};
window.portalCpfHash=async function(v){const d=window.portalCpfDigits(v);if(!d)return "";if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("portalbr367-cpf:"+d));return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,"0")).join("");}let h1=0x811c9dc5,h2=0x01000193;const t="portalbr367-cpf:"+d;for(let i=0;i<t.length;i++){h1=Math.imul(h1^t.charCodeAt(i),0x01000193)>>>0;h2=Math.imul(h2+t.charCodeAt(i),0x85ebca6b)>>>0;}return "fnv"+h1.toString(16)+h2.toString(16);};
window.portalIsCompanyAccount=function(p){return !!(p&&(p.commercialName||["loja_empresa","profissional_autonomo","prestador_servicos","corretor_imobiliaria","loja_veiculos","parceiro"].includes(p.role)));};
window.portalOriginCity=function(p){return (p&&(p.originCity||p.city))||state.selectedCity;};
window.portalServiceCities=function(p){const list=p&&Array.isArray(p.serviceCities)?p.serviceCities:[];return Array.from(new Set(list.filter(c=>state.settings.cities.includes(c))));};
window.portalItemInSelectedCity=function(item){if(!item)return false;const sel=normalizeCity(state.selectedCity);if(normalizeCity(item.city)===sel||normalizeCity(item.originCity||"")===sel)return true;return !!(item.reachAuthorized&&Array.isArray(item.serviceCities)&&item.serviceCities.some(c=>normalizeCity(c)===sel));};
window.portalReachLabel=function(item){const o=item&&(item.originCity||item.city)||"";const s=item&&item.reachAuthorized&&Array.isArray(item.serviceCities)?item.serviceCities:[];return "Origem: "+o+(s.length?" • Atende: "+s.join(", "):"");};
window.portalSelectedCities=function(id){const el=document.getElementById(id);return el?Array.from(el.selectedOptions||[]).map(o=>o.value).filter(Boolean):[];};
window.portalSetSelectedCities=function(id,cities){const el=document.getElementById(id);if(!el)return;const set=new Set(cities||[]);Array.from(el.options).forEach(o=>o.selected=set.has(o.value));};
window.portalRemoteParticipants=async function(){const rows=await supabaseParticipants("GET",null,"?select=id,data&limit=300");return Array.isArray(rows)?rows.map(r=>r.data||{}).filter(p=>p&&p.id):[];};
window.portalCheckUsernameLive=function(input){ /* ARROBA-PONTUACAO-19-12 */
  if(!input||input._portalUsernameLive)return;input._portalUsernameLive=true;
  var fb=document.getElementById(input.id+"-feedback");
  if(!fb){fb=document.createElement("p");fb.id=input.id+"-feedback";fb.className="text-[11px] font-bold mt-1";fb.setAttribute("aria-live","polite");input.parentNode.appendChild(fb);}
  var timer=null,seq=0;
  function mostra(txt,cor){fb.textContent=txt;fb.style.color=cor;}
  function confere(){
    var meu=++seq;var u=window.portalNormalizeUsername(input.value);
    if(!u){mostra("","");return;}
    var erro=window.portalUsernameError(u);
    if(erro){mostra(erro,"#b3261e");return;}
    var excludeId=(typeof state!=="undefined"&&state.currentParticipant&&input.id==="cfg-username")?state.currentParticipant.id:"";
    window.portalDuplicateAccount(u,"","",excludeId).then(function(dup){
      if(meu!==seq||window.portalNormalizeUsername(input.value)!==u)return;
      if(dup)mostra("Esse nome já foi cadastrado, escolha outro.","#b3261e");
      else mostra("Esse @ está livre.","#1e7d32");
    }).catch(function(){});
  }
  input.addEventListener("input",function(){clearTimeout(timer);timer=setTimeout(confere,600);});
  input.addEventListener("blur",function(){clearTimeout(timer);confere();});
};
document.addEventListener("focusin",function(e){if(e.target&&(e.target.id==="reg-username"||e.target.id==="cfg-username"))window.portalCheckUsernameLive(e.target);});
window.portalDuplicateAccount=async function(username,phoneDigits,cpfHash,excludeId,email){
  const all=[...(state.participants||[])];
  const remote=await window.portalRemoteParticipants();
  remote.forEach(p=>{if(!all.some(x=>x.id===p.id))all.push(p);});
  const emailNorm=String(email||"").trim().toLowerCase(); /* CADASTRO-EMAIL-19-12 */
  return all.find(p=>p.id!==excludeId&&((username&&window.portalNormalizeUsername(p.username)===username)||(phoneDigits&&window.portalNormalizeWhatsApp(p.phoneDigits||p.whatsapp)===phoneDigits)||(cpfHash&&p.cpfHash===cpfHash)||(emailNorm&&String(p.email||"").trim().toLowerCase()===emailNorm)))||null;
};
window.portalRememberSession=function(id,remember){try{if(remember){localStorage.setItem("PORTAL_BR367_USER_ID",id);sessionStorage.removeItem("PORTAL_BR367_USER_ID");}else{sessionStorage.setItem("PORTAL_BR367_USER_ID",id);localStorage.removeItem("PORTAL_BR367_USER_ID");}}catch(e){}};
window.portalEnsureUsername=async function(p){
  if(!p||p.isCEO||p.role==="ceo_equipe"||window.portalNormalizeUsername(p.username))return true; /* USUARIO-PONTUACAO-19-12: @ antigo continua valendo */
  if(window.portalIsCompanyAccount&&window.portalIsCompanyAccount(p))return true; /* EMPRESA-SEM-ARROBA-19-12: empresa nao precisa de @ */
  for(let i=0;i<3;i++){
    const typed=prompt("Escolha seu nome de usuário (@) do Portal BR-367. Ele é exclusivo e fica vinculado à sua conta:","@"+window.portalNormalizeUsername((p.firstName||"")+"." +(p.lastName||"")));
    if(typed===null){showToast("Escolha seu @ em Minha Conta para concluir.","error");return false;}
    const username=window.portalNormalizeUsername(typed);
    if(!window.portalValidUsername(username)){showToast(window.portalUsernameError(username),"error");continue;} /* ARROBA-PONTUACAO-19-12 */
    if(await window.portalDuplicateAccount(username,"","",p.id)){showToast("Esse nome já foi cadastrado, escolha outro.","error");continue;}
    p.username=username;p.usernameSetAt=Date.now();saveState();if(window.syncParticipantRecord)syncParticipantRecord(p);showToast("Seu @ ficou @"+username+".");return true;
  }
  return false;
};
window.adminResetParticipantPassword=async function(id){
  if(!state.isAdmin)return;
  const p=state.participants.find(u=>u.id===id);
  if(!p||p.isCEO||p.role==="ceo_equipe")return;
  if(!confirm("Você conferiu a identidade pelo WhatsApp cadastrado ("+(p.whatsapp||"")+")? Só continue depois dessa conferência."))return;
  const nova=prompt("Digite a nova senha temporária da pessoa (mínimo 8, com letra e número). Você não vê a senha antiga:");
  if(!nova||nova.length<8||!/[A-Za-zÀ-ÿ]/.test(nova)||!/[0-9]/.test(nova)){showToast("Senha temporária inválida.","error");return;}
  p.passwordHash=await portalHashPassword(nova);delete p.password;p.passwordResetAt=Date.now();p.passwordResetBy="ADM";
  await supabaseParticipants("PATCH",{password:"pbkdf2$"+p.passwordHash.salt+"$"+p.passwordHash.hash,data:p},"?id=eq."+encodeURIComponent(p.id));
  saveState();
  if(typeof logAdminAction==="function")logAdminAction("Recuperação de conta","Senha redefinida pelo ADM para @"+(p.username||"sem-@")+" ("+p.id+"), identidade conferida pelo WhatsApp cadastrado.");
  showToast("Conta recuperada: senha redefinida. Passe a senha temporária só pelo WhatsApp cadastrado.");
};

/* INDICACAO-100XP-21-12: compartilhar -> cadastro novo = +100 XP, máx. 10/dia */
window.portalReferralUsername = function(p) {
  if (!p || p.isCEO || p.role === "ceo_equipe") return "";
  return window.portalNormalizeUsername(p.username || "");
};
window.portalReferralLink = function(p) {
  const u = window.portalReferralUsername(p);
  if (!u) return "";
  const cidade = (typeof state !== "undefined" && state.selectedCity) || p.city || "Turmalina-MG";
  return location.origin + location.pathname + "?cidade=" + encodeURIComponent(cidade) + "&indicacao=" + encodeURIComponent("@" + u);
};
window.portalReferralShareText = function(p) {
  return "Conheça o Portal BR-367, o portal do Vale do Jequitinhonha! Entre pelo meu link e faça seu cadastro: " + window.portalReferralLink(p);
};
window.portalShareReferral = async function() {
  const p = state.currentParticipant;
  if (!p) { openParticipantGate(); return; }
  if (!window.portalReferralUsername(p)) { showToast("Conta CEO/Equipe não ganha XP de indicação.", "error"); return; }
  const url = window.portalReferralLink(p);
  const text = "Conheça o Portal BR-367, o portal do Vale do Jequitinhonha! Entre pelo meu link e faça seu cadastro.";
  try {
    if (navigator.share) { await navigator.share({ title: "Portal BR-367", text, url }); return; }
    throw new Error("sem share");
  } catch (e) {
    if (e && e.name === "AbortError") return;
    try { await navigator.clipboard.writeText(text + "\n" + url); showToast("Link de indicação copiado! Quem se cadastrar por ele te dá 100 XP."); }
    catch (_) { copyTextToClipboard(url, "Link de indicação"); }
  }
};
window.portalCopyReferralLink = async function() {
  const p = state.currentParticipant;
  if (!p || !window.portalReferralUsername(p)) { showToast("Entre na sua conta para copiar seu link de indicação.", "error"); return; }
  const url = window.portalReferralLink(p);
  try { await navigator.clipboard.writeText(url); showToast("Link de indicação copiado!"); }
  catch (_) { copyTextToClipboard(url, "Link de indicação"); }
};
window.portalReferralBoxHTML = function(p) {
  if (p && p.naoQuerXp) return ""; /* SEM-XP-19-12 */
  const u = window.portalReferralUsername(p);
  if (!u) return "";
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  const premiadasHoje = (p.xpHistory || []).filter((h) => Number(h.timestamp) >= hoje.getTime() && String(h.reason || "").startsWith("Indicação")).length;
  return `<div class="bg-amber-50 border border-amber-300 rounded-2xl p-4 space-y-2">
    <p class="font-display font-extrabold text-sm text-charcoal-900">🎁 Indique e ganhe 100 XP</p>
    <p class="text-[11px] text-charcoal-800/80">Compartilhe seu link: quando a pessoa entrar e <strong>se cadastrar</strong> por ele, você ganha <strong>100 XP</strong>. Máximo de <strong>10 indicações premiadas por dia</strong> (hoje: ${premiadasHoje}/10). Só compartilhar, sem cadastro, não dá XP.</p>
    <p class="text-[11px] break-all bg-white border border-amber-200 rounded-xl px-3 py-2 font-semibold text-charcoal-800">${escapeHTML(window.portalReferralLink(p))}</p>
    <div class="flex flex-wrap gap-2">
      <button type="button" onclick="portalShareReferral()" class="px-3.5 py-2 rounded-xl bg-terracotta-500 text-white text-xs font-extrabold">Compartilhar meu link</button>
      <button type="button" onclick="portalCopyReferralLink()" class="px-3.5 py-2 rounded-xl bg-white border border-sand-300 text-xs font-extrabold text-charcoal-800">Copiar link</button>
    </div>
  </div>`;
};

/* STATUS-100XP-21-12: 100 XP por compartilhar no status do WhatsApp,
   1 vez por dia. Sem comprovacao inventada: a pessoa confirma. */
window.portalStatusXpHoje = function(p) {
  var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  return (p && p.xpHistory || []).some(function(h) {
    return Number(h.timestamp) >= hoje.getTime() &&
      h.reason === "Compartilhou no status do WhatsApp";
  });
};
window.portalStatusXpBoxHTML = function(p) {
  if (!p || p.isCEO || p.role === "ceo_equipe" || p.naoQuerXp || p.emLuto) return "";
  var feito = window.portalStatusXpHoje(p);
  return '<div class="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-2">'
    + '<p class="font-display font-extrabold text-sm text-charcoal-900">📲 Compartilhe no status e ganhe 100 XP</p>'
    + '<p class="text-[11px] text-charcoal-800/80">Compartilhe um <strong>anúncio</strong>, um <strong>evento</strong> ou o <strong>Portal</strong> no <strong>status do WhatsApp</strong> e ganhe <strong>100 XP</strong>, <strong>uma vez por dia</strong>. O Portal não consegue comprovar o status: depois de postar, confirme no botão abaixo.</p>'
    + '<div class="flex flex-wrap gap-2">'
    + '<button type="button" onclick="portalShareForStatus()" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Compartilhar o Portal</button>'
    + '<button type="button" onclick="portalConfirmStatusShare()" ' + (feito ? 'disabled ' : '')
    + 'class="px-3.5 py-2 rounded-xl ' + (feito ? 'bg-sand-200 text-charcoal-800/60' : 'bg-white border border-emerald-600 text-emerald-700') + ' text-xs font-extrabold">'
    + (feito ? '✅ 100 XP de hoje já ganhos' : 'Compartilhei no status') + '</button>'
    + '</div></div>';
};
window.portalShareForStatus = async function() {
  var p = state.currentParticipant;
  if (!p) { openParticipantGate(); return; }
  var cidade = state.selectedCity || p.city || "Turmalina-MG";
  var url = location.origin + location.pathname + "?cidade=" + encodeURIComponent(cidade);
  var text = "Conheça o Portal BR-367, o portal do Vale do Jequitinhonha! " + url;
  try {
    if (navigator.share) {
      await navigator.share({ title: "Portal BR-367", text: text, url: url });
      showToast("Escolha o WhatsApp e poste no seu status. Depois confirme aqui pra ganhar 100 XP.");
      return;
    }
    throw new Error("sem share");
  } catch (e) {
    if (e && e.name === "AbortError") return;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Texto copiado! Cole no seu status do WhatsApp e depois confirme aqui.");
    } catch (_) { copyTextToClipboard(text, "Texto do Portal"); }
  }
};
window.portalConfirmStatusShare = function() {
  var p = state.currentParticipant;
  if (!p) { openParticipantGate(); return; }
  if (p.isCEO || p.role === "ceo_equipe") { showToast("Conta CEO/Equipe não ganha XP.", "error"); return; }
  if (p.naoQuerXp) { showToast("Você marcou que não quer ganhar XP.", "error"); return; }
  if (window.portalStatusXpHoje(p)) { showToast("Você já ganhou os 100 XP do status hoje. Amanhã tem de novo!"); return; }
  if (!confirm("Você compartilhou um anúncio, um evento ou o Portal no seu status do WhatsApp?")) return;
  var ganhos = awardLegitimateXP(p, 100, "Compartilhou no status do WhatsApp");
  if (!ganhos) { showToast("Você já ganhou os 100 XP do status hoje. Amanhã tem de novo!"); return; }
  var reg = (state.participants || []).find(function(u) { return u.id === p.id; });
  if (reg && reg !== p) { reg.xp = p.xp; reg.xpHistory = p.xpHistory; }
  saveState();
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  if (typeof renderPublicRankings === "function") renderPublicRankings();
  if (typeof openParticipantDashboard === "function") openParticipantDashboard("resumo");
  showToast("Parabéns! +100 XP por compartilhar no status. 🎉");
};
window.portalApplyReferralFromUrl = function() {
  let ref = "";
  try { const q = new URLSearchParams(location.search); ref = q.get("indicacao") || q.get("ref") || ""; } catch (e) {}
  if (ref) { try { localStorage.setItem("PORTAL_BR367_REFERRAL", ref); } catch (e) {} }
  if (!ref) { try { ref = localStorage.getItem("PORTAL_BR367_REFERRAL") || ""; } catch (e) {} }
  if (!ref) return;
  const input = document.getElementById("reg-referral-code");
  if (input && !input.value) input.value = ref;
  if (ref && !state.currentParticipant && new URLSearchParams(location.search).get("indicacao")) {
    openModal("participant-auth-modal"); switchAuthMode("register");
    showToast("Você entrou por indicação! Faça seu cadastro no Portal BR-367.");
  }
};
window.portalAwardReferralForNewUser = async function(user, referralRaw) {
  const raw = String(referralRaw || "").trim();
  if (!raw || !user) return 0;
  const refUsername = window.portalNormalizeUsername(raw);
  const refCode = raw.toUpperCase();
  let ref = (state.participants || []).find((p) => window.portalNormalizeUsername(p.username) === refUsername || String(p.referralCode || "").toUpperCase() === refCode);
  if (!ref && window.portalRemoteParticipants) {
    const remote = await window.portalRemoteParticipants();
    ref = remote.find((p) => window.portalNormalizeUsername(p.username) === refUsername || String(p.referralCode || "").toUpperCase() === refCode);
    if (ref && !(state.participants || []).some((p) => p.id === ref.id)) state.participants.push(ref);
  }
  if (!ref) return 0;
  /* sem autoindicação: mesmo @, WhatsApp ou CPF */
  if (ref.id === user.id || window.portalNormalizeUsername(ref.username) === window.portalNormalizeUsername(user.username)) return 0;
  if (window.portalNormalizeWhatsApp(ref.phoneDigits || ref.whatsapp) === window.portalNormalizeWhatsApp(user.phoneDigits || user.whatsapp)) return 0;
  if (user.cpfHash && ref.cpfHash && user.cpfHash === ref.cpfHash) return 0;
  user.referredById = ref.id;
  user.referredByUsername = window.portalNormalizeUsername(ref.username);
  const nome = ((user.firstName || "") + " " + (user.lastName || "")).trim() || ("@" + user.username);
  const awarded = awardLegitimateXP(ref, 100, "Indicação: " + nome + " se cadastrou pelo seu link", { refId: "referral:" + user.id });
  user.referralXpAwarded = awarded > 0;
  if (awarded > 0 && window.syncParticipantRecord) syncParticipantRecord(ref);
  return awarded;
};
window.handleParticipantRegister = async function(e) {
  e.preventDefault();
  const firstName = document.getElementById("reg-first-name").value.trim().replace(/\s+/g, " ");
  const lastName = document.getElementById("reg-last-name").value.trim().replace(/\s+/g, " ");
  const whatsapp = document.getElementById("reg-whatsapp").value.trim();
  const email = String((document.getElementById("reg-email") || {}).value || "").trim().toLowerCase(); /* CADASTRO-EMAIL-19-12 */
  const phoneDigits = window.portalNormalizeWhatsApp(whatsapp);
  const city = document.getElementById("reg-city").value;
  const role = document.getElementById("reg-role").value;
  const password = document.getElementById("reg-password").value;
  const neighborhood = window.portalRegistrationNeighborhood ? window.portalRegistrationNeighborhood() : document.getElementById("reg-neighborhood").value.trim();
  const genderRaw = (document.getElementById("reg-gender") || {}).value || ""; /* GENERO-CADASTRO-19-12 */
  const gender = ["feminino", "masculino", "nao_dizer"].includes(genderRaw) ? genderRaw : "";
  const referralCode = document.getElementById("reg-referral-code").value.trim();
  const birthRaw = (document.getElementById("reg-birthdate") || {}).value || ""; /* ANIVERSARIO-19-12 */
  const birthOptInWanted = Boolean((document.getElementById("reg-birthday-optin") || {}).checked);
  const birthInfo = window.portalBirthdayFromDate ? window.portalBirthdayFromDate(birthRaw) : null;
  if (birthRaw && !birthInfo) { showToast("Confira a data de nascimento ou deixe o campo vazio.", "error"); return; }
  if (birthOptInWanted && !birthInfo) { showToast("Pra seu aniversário aparecer, informe sua data de nascimento.", "error"); return; }
  const isCompanyRoleEarly = ["loja_empresa", "profissional_autonomo", "prestador_servicos", "corretor_imobiliaria", "loja_veiculos", "parceiro"].includes(role); /* EMPRESA-SEM-ARROBA-19-12 */
  const username = isCompanyRoleEarly ? "" : window.portalNormalizeUsername(document.getElementById("reg-username").value);
  const companyNameEl = document.getElementById("reg-company-name");
  const companyName = isCompanyRoleEarly && companyNameEl ? companyNameEl.value.trim().replace(/\s+/g, " ") : "";
  const cpfRaw = document.getElementById("reg-cpf").value.trim();
  const isCompanyRole = ["loja_empresa", "profissional_autonomo", "prestador_servicos", "corretor_imobiliaria", "loja_veiculos", "parceiro"].includes(role); /* UMA-CIDADE-19-12 */
  const companyAddress = isCompanyRole ? document.getElementById("reg-company-address").value.trim() : "";
  const serviceCities = isCompanyRole ? window.portalSelectedCities("reg-service-cities") : [city];
  const whatsappOptIn = Boolean(document.getElementById("reg-whatsapp-optin").checked);
  if (!window.portalValidPersonName(firstName) || !window.portalValidPersonName(lastName)) { showToast("No nome e no sobrenome use só letras, sem pontuação nem símbolo. Ex.: Maria Silva. Ponto, underline e traço são só no @.", "error"); return; } /* USUARIO-PONTUACAO-19-12 */
  if (!window.portalValidWhatsApp(whatsapp)) {
    showToast("Informe um WhatsApp v\xE1lido com DDD, ex.: (38) 99999-9999.", "error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { /* CADASTRO-EMAIL-19-12 */
    showToast("Informe um e-mail válido. Ele serve pra entrar na conta.", "error");
    var emailEl = document.getElementById("reg-email"); if (emailEl) emailEl.focus();
    return;
  }
  if (!password || password.length < 8 || !/[A-Za-zÀ-ÿ]/.test(password) || !/[0-9]/.test(password)) {
    showToast("Crie uma senha com pelo menos 8 caracteres, com letra e n\xFAmero.", "error");
    return;
  }
  if (isCompanyRoleEarly && companyName.length < 2) { /* EMPRESA-SEM-ARROBA-19-12 */
    showToast("Coloque o nome da empresa. Pra empresa ele é obrigatório.", "error");
    var cnWrap = document.getElementById("reg-company-name-wrap");
    if (cnWrap) cnWrap.classList.remove("hidden");
    if (companyNameEl) companyNameEl.focus();
    return;
  }
  if (!isCompanyRoleEarly && !window.portalValidUsername(username)) { showToast(window.portalUsernameError(username), "error"); return; } /* ARROBA-PONTUACAO-19-12 */
  if (role === "parceiro") { /* NUMERO-PARCERIA-19-12 */
    var parceriaEl = document.getElementById("reg-partnership-number");
    var parceria = await window.portalCheckPartnershipNumber(parceriaEl ? parceriaEl.value : "");
    if (!parceria.ok) {
      showToast(parceria.msg, "error");
      var parceriaWrap = document.getElementById("reg-partnership-wrap");
      if (parceriaWrap) parceriaWrap.classList.remove("hidden");
      if (parceriaEl) parceriaEl.focus();
      return;
    }
  }
  if (cpfRaw && window.portalCpfDigits(cpfRaw).length !== 11) { showToast("Confira o CPF informado ou deixe o campo vazio.", "error"); return; }
  const cpfHash = cpfRaw ? await window.portalCpfHash(cpfRaw) : "";
  const duplicate = await window.portalDuplicateAccount(username, phoneDigits, cpfHash, "", email);
  if (duplicate) { /* USUARIO-PONTUACAO-19-12 */
    const sameEmail = String(duplicate.email || "").trim().toLowerCase() === email; /* CADASTRO-EMAIL-19-12 */
    if (sameEmail) {
      showToast("Esse e-mail já está cadastrado. Entre com ele e sua senha, ou recupere sua conta.", "error");
      const loginEl2 = document.getElementById("login-whatsapp");
      if (loginEl2) loginEl2.value = email;
      switchAuthMode("login");
      return;
    }
    const samePhone = window.portalNormalizeWhatsApp(duplicate.phoneDigits || duplicate.whatsapp) === phoneDigits;
    const samePerson = samePhone || (cpfHash && duplicate.cpfHash === cpfHash);
    if (samePhone) {
      showToast("Esse número já está cadastrado. Deseja recuperar sua conta?", "error");
      const recoverEl = document.getElementById("recover-whatsapp");
      if (recoverEl) recoverEl.value = whatsapp;
      const loginEl = document.getElementById("login-whatsapp");
      if (loginEl) loginEl.value = whatsapp;
      switchAuthMode("recover");
    } else {
      showToast(samePerson ? "Você já possui uma conta no Portal BR-367. Entre na sua conta em vez de criar outra." : "Esse nome já foi cadastrado, escolha outro.", "error"); /* ARROBA-PONTUACAO-19-12 */
      if (samePerson) switchAuthMode("login");
    }
    return;
  }
  const prefs = {};
  NOTIFICATION_16_EVENTS.forEach((ev) => {
    prefs[ev] = { inApp: true, whatsapp: whatsappOptIn };
  });
  const user = {
    id: "usr-" + Date.now(),
    referralCode: "BR367-" + Math.floor(1e3 + Math.random() * 9e3),
    username,
    usernameSetAt: Date.now(),
    cpfHash,
    originCity: city,
    companyAddress,
    serviceCities,
    reachAuthorized: false,
    firstName,
    lastName,
    commercialName: companyName, /* EMPRESA-SEM-ARROBA-19-12 */
    bio: "",
    category: NATIVE_23_CATEGORIES[0],
    whatsapp,
    email, /* CADASTRO-EMAIL-19-12 */
    phoneDigits,
    city,
    neighborhood,
    gender, /* GENERO-CADASTRO-19-12 */
    birthdayDayMonth: birthInfo ? birthInfo.dayMonth : "", /* ANIVERSARIO-19-12: ano nunca guardado */
    birthdayAdult: birthInfo ? birthInfo.adult : false,
    birthdayOptIn: Boolean(birthOptInWanted && birthInfo && birthInfo.adult),
    role,
    passwordHash: await portalHashPassword(password),
    whatsappOptIn,
    notifPrefs: prefs,
    termsAcceptedAt: (/* @__PURE__ */ new Date()).toISOString(),
    termsVersion: state.legalInfo.termsVersion,
    plan: "Gratuito",
    credits: 0,
    creditHistory: [],
    xp: 0,
    xpHistory: [],
    followers: [],
    avatarUrl: "",
    coverUrl: "",
    verified: false,
    status: "ativo",
    createdAt: Date.now()
  };
  if (referralCode && window.portalAwardReferralForNewUser) await window.portalAwardReferralForNewUser(user, referralCode);
  if (window.portalGrantWelcomeCredits) window.portalGrantWelcomeCredits(user);
  if (window.portalBaselineXpLevel) window.portalBaselineXpLevel(user);
  state.participants.push(user);
  supabaseParticipants("POST", { id: user.id, whatsapp: user.phoneDigits, password: "pbkdf2$" + user.passwordHash.salt + "$" + user.passwordHash.hash, data: user, blocked: false });
  state.currentParticipant = user;
  window.portalRememberSession(user.id, true);
  saveState();
  updateParticipantTopbarUI();
  if (window.portalLimparCadastro) window.portalLimparCadastro(); /* LIMPA-CADASTRO-19-12 */
  closeModal("participant-auth-modal");
  renderAllPortalSections();
  try { localStorage.removeItem("PORTAL_BR367_REFERRAL"); } catch (e) {}
  showToast(`Cadastro conclu\xEDdo, ${firstName}! Você ganhou ${Number(user.welcomeCreditsAmount || 0)} créditos de boas-vindas.`);
  if (window.portalCadastroConfirmacao) window.portalCadastroConfirmacao(user); /* CADASTRO-EMAIL-19-12 */
};
window.handleParticipantLogin = async function(e) {
  e.preventDefault();
  const loginId = document.getElementById("login-whatsapp").value.trim();
  const loginEmail = loginId.toLowerCase(); /* CADASTRO-EMAIL-19-12 */
  const loginUsername = window.portalNormalizeUsername(loginId);
  const phoneDigits = window.portalNormalizeWhatsApp(loginId);
  const remember = Boolean(document.getElementById("login-remember") && document.getElementById("login-remember").checked);
  const password = document.getElementById("login-password").value;
  const lockMin = portalLoginLock("user");
  if (lockMin) {
    showToast(`Muitas tentativas. Aguarde ${lockMin} min e tente de novo.`, "error");
    return;
  }
  let found = null;
  const local = state.participants.find((p) => String(p.email || "").trim().toLowerCase() === loginEmail || window.portalNormalizeUsername(p.username) === loginUsername || p.phoneDigits === phoneDigits);
  if (local && await portalVerifyPassword(password, local)) found = local;
  if (!found) {
    const remote = await window.portalRemoteParticipants();
    const cand0 = remote.find((p) => String(p.email || "").trim().toLowerCase() === loginEmail || window.portalNormalizeUsername(p.username) === loginUsername || window.portalNormalizeWhatsApp(p.phoneDigits || p.whatsapp) === phoneDigits);
    const rows = cand0 ? [{ data: cand0, blocked: cand0.status === "suspenso" }] : [];
    if (Array.isArray(rows) && rows.length) {
      if (rows[0].blocked) {
        showToast("Conta bloqueada pela administra\xE7\xE3o.", "error");
        return;
      }
      const cand = rows[0].data;
      if (await portalVerifyPassword(password, cand)) {
        found = cand;
        if (!state.participants.some((p) => p.id === found.id)) state.participants.push(found);
      }
    }
  }
  if (found) {
    await portalUpgradePassword(found, password);
    saveState();
  }
  if (!found) {
    portalLoginFail("user");
    showToast("E-mail, @/WhatsApp ou senha não conferem. Perdeu sua conta? Fale com o ADM que nós recuperamos sua conta pra você.", "error");
    return;
  }
  portalLoginOk("user");
  if (found.status === "suspenso") {
    showToast("Conta suspensa pela administra\xE7\xE3o.", "error");
    return;
  }
  if (found.emLuto) { /* LUTO-19-12: ninguem entra na conta */
    showToast("Este perfil está em luto no Portal. Se você é da família, fale com a administração.", "error");
    return;
  }
  if (found.deactivated || found.status === "desativado") { /* DESATIVAR-CONTA-19-12 */
    if (!confirm("Sua conta está desativada: seu perfil e suas publicações estão escondidos. Quer reativar sua conta agora e voltar tudo?")) {
      showToast("Sua conta continua desativada. Pra voltar, entre de novo e toque em reativar.");
      return;
    }
    if (window.portalReativarConta) window.portalReativarConta(found);
  }
  state.currentParticipant = found;
  window.portalRememberSession(found.id, remember);
  await window.portalEnsureUsername(found);
  updateParticipantTopbarUI();
  closeModal("participant-auth-modal");
  showToast(`Bem-vindo(a), ${found.firstName}!`);
};
window.portalRecoverGoLogin = function() { /* RECUPERAR-ENTRAR-19-12 */
  var raw = document.getElementById("recover-whatsapp").value.trim();
  if (raw) document.getElementById("login-whatsapp").value = raw;
  switchAuthMode("login");
  var senha = document.getElementById("login-password");
  if (senha) senha.focus();
};
window.handleParticipantRecover = function(e) {
  e.preventDefault();
  const raw = document.getElementById("recover-whatsapp").value.trim();
  if (!window.portalValidWhatsApp(raw) && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw) && !/^[a-z0-9._-]{3,30}$/.test(window.portalNormalizeUsername(raw))) { /* CADASTRO-EMAIL-19-12 */
    showToast("Informe seu e-mail, nome de usuário ou WhatsApp cadastrado.", "error");
    return;
  }
  const msg = encodeURIComponent("Olá, ADM! Perdi minha conta do PORTAL BR-367. Meu e-mail, nome de usuário ou WhatsApp cadastrado é " + raw + ". Vocês recuperam minha conta pra mim?");
  window.open("https://wa.me/" + SUPPORT_WHATSAPP + "?text=" + msg, "_blank", "noopener");
  showToast("Fale com o ADM pelo WhatsApp oficial que nós recuperamos sua conta pra você.");
};
window.logoutParticipant = function() {
  state.currentParticipant = null;
  localStorage.removeItem("PORTAL_BR367_USER_ID"); sessionStorage.removeItem("PORTAL_BR367_USER_ID");
  updateParticipantTopbarUI();
  closeModal("participant-dashboard-modal");
  showToast("Sess\xE3o encerrada.");
};
function updateParticipantTopbarUI() {
  const label = document.getElementById("topbar-participant-label");
  if (label) {
    var iconeConta = label.parentElement ? label.parentElement.querySelector("i.fa-user-circle") : null;
    if (state.currentParticipant) {
      var pessoaConta = state.currentParticipant;
      var nomePessoa = ((pessoaConta.firstName || "") + " " + (pessoaConta.lastName || "")).trim() || pessoaConta.commercialName || "Conta";
      var fotoConta = pessoaConta.avatarUrl ? '<img loading="lazy" decoding="async" src="' + escapeHTML(pessoaConta.avatarUrl) + '" alt="" class="w-6 h-6 rounded-full object-cover shrink-0 border border-sand-300" onerror="this.remove()" />' : "";
      label.innerHTML = '<span class="inline-flex items-center gap-1.5 whitespace-nowrap">' + fotoConta + "Minha Conta (" + escapeHTML(pessoaConta.firstName || nomePessoa) + ")" + (window.portalIsCeo && window.portalIsCeo(pessoaConta) ? ' <span class="px-1.5 py-0.5 rounded-full bg-ochre-500 text-white text-[9px] font-extrabold">CEO</span>' : "") + "</span>";
      if (iconeConta) iconeConta.style.display = "none";
    } else {
      label.textContent = "Entrar / Cadastrar";
      if (iconeConta) iconeConta.style.display = "";
    }
  }
  if (typeof updatePortalClock === "function") updatePortalClock();
  if (window.renderFollowPortalButton) window.renderFollowPortalButton();
  if (window.renderWhatsAppAlertButton) window.renderWhatsAppAlertButton();
  if (typeof loadSupabaseAds === "function") loadSupabaseAds();
}
function getCityLockStatus(p) {
  if (!(p == null ? void 0 : p.lastCityChangeAt)) return { locked: false, daysLeft: 0 };
  const diff = Date.now() - Number(p.lastCityChangeAt);
  const cd = CITY_CHANGE_COOLDOWN_DAYS * 86400 * 1e3;
  if (diff >= cd) return { locked: false, daysLeft: 0 };
  return { locked: true, daysLeft: Math.ceil((cd - diff) / (86400 * 1e3)) };
}
window.openParticipantDashboard = function(tab = "resumo") {
  if (!state.currentParticipant) {
    openParticipantGate();
    return;
  }
  const p = state.currentParticipant;
  if (window.portalCheckLevelUpOnOpen) window.portalCheckLevelUpOnOpen(p);
  const roleCfg = PARTICIPANT_ROLES_CONFIG[p.role] || PARTICIPANT_ROLES_CONFIG.usuario_comum;
  document.getElementById("part-dash-role-badge").textContent = `${roleCfg.label} \u2022 ${p.city}`;
  document.getElementById("part-dash-fullname").innerHTML = '<span class="inline-flex flex-wrap items-center gap-2">' + (p.avatarUrl ? '<img loading="lazy" decoding="async" src="' + escapeHTML(p.avatarUrl) + '" alt="" class="w-10 h-10 rounded-full object-cover shrink-0 border border-sand-300" onerror="this.remove()" />' : "") + escapeHTML( /* CEO-SEM-XP-19-12 */p.commercialName || `${p.firstName} ${p.lastName}`) + (p.username ? ` <span class="text-sm text-ochre-500">@${escapeHTML(p.username)}</span>` : "") + window.portalCreditXpBadgeHTML(p) + '</span>';
  var abaResumo = document.querySelector('.part-tab-btn[data-ptab="resumo"]'); /* CEO-SEM-XP-19-12 */
  if (abaResumo) abaResumo.textContent = window.portalIsCeo(p) ? "Resumo" : "XP, N\xEDveis & Selos";
  openModal("participant-dashboard-modal");
  switchParticipantTab(tab);
};
window.switchParticipantTab = function(tab) {
  document.querySelectorAll(".part-tab-btn").forEach((b) => {
    b.className = `part-tab-btn px-3 py-1.5 rounded-xl ${b.dataset.ptab === tab ? "bg-terracotta-500 text-white" : "bg-white text-charcoal-800"}`;
  });
  const body = document.getElementById("participant-dashboard-body");
  const p = state.currentParticipant;
  if (!body || !p) return;
  const lvl = computeLevelFromXP(Number(p.xp || 0));
  const ehCeo = Boolean(window.portalIsCeo && window.portalIsCeo(p)); /* CEO-SEM-XP-19-12 */
  const semXp = Boolean(p.naoQuerXp); /* SEM-XP-19-12 */
  const opcaoXpHTML = ehCeo ? "" : `<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-1.5">
              <label class="flex items-start gap-2.5 cursor-pointer">
                <input autocomplete="off" type="checkbox" id="portal-nao-quer-xp" ${semXp ? "checked" : ""} onchange="portalToggleNaoQuerXp(this)" class="mt-0.5 w-5 h-5 shrink-0" />
                <span><strong class="font-display text-sm text-charcoal-900">Não quero ganhar XP</strong>
                <span class="block text-[11px] text-charcoal-800/75">Marcado: você não ganha XP, não sobe de nível e não aparece no ranking. Desmarcado: você ganha XP normalmente.</span>
                <span class="block text-[11px] font-bold ${semXp ? "text-terracotta-700" : "text-emerald-700"}">${semXp ? "Agora: sem XP." : "Agora: ganhando XP."}</span></span>
              </label>
            </div>`;
  const nivelCardHTML = (ehCeo || semXp) ? "" : /* SEM-XP-19-12 */ `<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><span class="text-[10px] uppercase text-charcoal-800/60">N\xEDvel & XP</span><p class="font-display font-extrabold text-lg text-terracotta-600 mt-1">${escapeHTML(lvl.name)} \u2022 ${window.portalFormatXP(p.xp)} XP</p></div>`;
  const progressoHTML = (ehCeo || semXp) ? "" : /* SEM-XP-19-12 */ `<div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-2">
              <div class="flex justify-between font-bold"><span>Progresso: ${lvl.nextLevel ? lvl.nextLevel.name : "M\xE1ximo"}</span><span>${lvl.progress}%</span></div>
              <div class="w-full h-2.5 bg-sand-200 rounded-full overflow-hidden"><div class="h-full bg-terracotta-500" style="width:${lvl.progress}%"></div></div>
              ${window.portalReferralBoxHTML ? window.portalReferralBoxHTML(p) : ""}
              ${window.portalStatusXpBoxHTML ? window.portalStatusXpBoxHTML(p) : ""} <!-- STATUS-100XP-21-12 --> ${window.portalXpAcoesBoxHTML ? window.portalXpAcoesBoxHTML(p) : ""} ${window.portalAlbumHTML ? window.portalAlbumHTML(p) : ""}
            </div>`;
  const myAds = state.ads.filter((a) => a.authorId === p.id);
  const cityLock = getCityLockStatus(p);
  if (tab === "resumo") {
    body.innerHTML = `
          <div class="space-y-4">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${nivelCardHTML}
              <div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><span class="text-[10px] uppercase text-charcoal-800/60">Plano</span><p class="font-display font-extrabold text-lg mt-1">${escapeHTML(p.plan || "Gratuito")}</p></div>
              <div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><span class="text-[10px] uppercase text-charcoal-800/60">Cr\xE9ditos</span><p class="font-display font-extrabold text-lg text-ochre-600 mt-1">${Number(p.credits || 0)}</p></div>
              <div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><span class="text-[10px] uppercase text-charcoal-800/60">Seguidores</span><p class="font-display font-extrabold text-lg mt-1">${(p.followers || []).length}</p></div>
            </div>
            ${opcaoXpHTML}
            ${progressoHTML}
            ${window.portalXpScaleHTML(p)}
            ${xpStatementHTML(p)}
          </div>
        `;
  } else if (tab === "anuncios") {
    const activeAds = myAds.filter((a) => !a.concludedStatus && !isAdExpired(a));
    const historyAds = myAds.filter((a) => Boolean(a.concludedStatus) || isAdExpired(a));
    body.innerHTML = `
          <div class="space-y-4">
            <div>
              <h4 class="font-display font-extrabold text-base">Minhas Publicações</h4>
              <p class="text-[11px] text-charcoal-800/70">Tudo que você publicou, junto aqui: ${myAds.length} anúncio(s) • ${(state.stories || []).filter((st) => st.authorId === p.id || (p.username && st.authorUsername === p.username)).length} story(s) • ${(state.events || []).filter((ev) => ev.authorId === p.id).length} evento(s).</p>
            </div>
            <div class="flex justify-between items-center">
              <h4 class="font-display font-bold text-sm">Meus An\xFAncios Ativos (${activeAds.length})</h4>
              <button type="button" onclick="closeModal('participant-dashboard-modal'); openPublishModal('anuncio')" class="px-3.5 py-2 rounded-xl bg-terracotta-500 text-white font-bold">+ Novo An\xFAncio</button>
            </div>
            ${activeAds.map((ad) => `
              <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong>${escapeHTML(ad.title)}</strong> <span class="text-[10px] uppercase text-terracotta-600 font-bold">[${escapeHTML(ad.status)}]</span>
                  <span class="block text-[11px] text-charcoal-800/70">${escapeHTML(ad.city)} \u2022 ${escapeHTML(ad.category)} \u2022 ${Number(ad.views || 0)} visualiza\xE7\xF5es${ad.paused ? " \u2022 Pausado" : ""}${adExpiryLabel(ad) ? " \u2022 " + escapeHTML(adExpiryLabel(ad)) : ""}${window.portalAdExpiringSoon && window.portalAdExpiringSoon(ad) ? " \u2022 \u26A0\uFE0F perto de vencer: renove pra n\xE3o sair do ar" : ""}</span>
                </div>
                <div class="flex flex-wrap gap-1.5">
                  <button type="button" onclick="editMyAd('${ad.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">Editar</button>
                  <button type="button" onclick="togglePauseMyAd('${ad.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">${ad.paused ? "Reativar" : "Pausar"}</button>
                  ${window.portalAdEhOfertaDia && window.portalAdEhOfertaDia(ad) ? "" : `<button type="button" onclick="renewMyAd('${ad.id}')" class="px-2.5 py-1.5 rounded-lg bg-terracotta-500 text-white font-bold">Renovar grátis (+30 dias)</button>`}
                  <button type="button" onclick="boostMyAdWithCredits('${ad.id}')" class="px-2.5 py-1.5 rounded-lg bg-ochre-500/20 text-ochre-600 font-bold">Impulsionar gr\xE1tis</button>
                  <select autocomplete="off" onchange="concludeMyAd('${ad.id}', this.value)" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">
                    <option value="">Concluir como...</option>
                    <option value="Vendido">Vendido</option>
                    <option value="Acabou">Acabou o estoque</option>
                    <option value="Alugado">Alugado</option>
                    <option value="Negociado">Negociado</option>
                    <option value="Servi\xE7o conclu\xEDdo">Servi\xE7o conclu\xEDdo</option>
                  </select>
                  <button type="button" onclick="deleteMyAd('${ad.id}')" class="portal-apagar-btn">🗑️ Apagar publicação</button>
                </div>
              </div>
            `).join("") || `<p class="text-charcoal-800/70">Nenhum an\xFAncio ativo.</p>`}

            <div class="border-t border-sand-200 pt-3">
              <h4 class="font-display font-bold text-sm mb-2">Meus Stories (${(state.stories || []).filter((st) => st.authorId === p.id || (p.username && st.authorUsername === p.username)).length})</h4>
              ${(state.stories || []).filter((st) => st.authorId === p.id || (p.username && st.authorUsername === p.username))
                .slice().sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0)).map((st) => `
                <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-wrap items-center gap-3 mb-1.5">
                  ${st.mediaUrl && !String(st.mediaType || "").startsWith("video")
                    ? `<img loading="lazy" decoding="async" src="${escapeHTML(st.mediaUrl)}" alt="Foto do seu story" title="Toque para abrir a foto" class="w-14 h-14 rounded-xl object-cover portal-abrir-foto" />`
                    : `<span class="w-14 h-14 rounded-xl bg-sand-200 flex items-center justify-center text-xl">🎬</span>`}
                  <div class="flex-1 min-w-[160px]">
                    <strong>${escapeHTML(st.caption || "Story sem texto")}</strong>
                    <span class="block text-[11px] text-charcoal-800/70">${escapeHTML(st.city || "")} • ${st.createdAt ? new Date(Number(st.createdAt)).toLocaleString("pt-BR") : ""} • ${Number(st.views || 0)} visualizações • ${(st.likes || []).length} curtida(s)</span>
                    <span class="block text-[11px] font-bold ${st.status === "aprovado" && Date.now() - Number(st.createdAt || 0) < 24 /* PRAZOS-19-12 story 24h */ * 3600000 ? "text-emerald-700" : "text-charcoal-800/60"}">${st.status === "aprovado" && Date.now() - Number(st.createdAt || 0) < 24 /* PRAZOS-19-12 story 24h */ * 3600000 ? "No ar agora" : "Saiu do ar (story dura 24 horas)"}</span>
                  </div>
                </div>`).join("") || `<p class="text-charcoal-800/70">Nenhum story ainda. Story que você publicar aparece aqui.</p>`}
            </div>

            <div class="border-t border-sand-200 pt-3">
              <h4 class="font-display font-bold text-sm mb-2">Meus eventos e outras publicações</h4>
              ${[["🎉 Evento", state.events], ["🍲 Gastronomia", state.foodPlaces], ["🚗 Mobilidade", state.mobilityDrivers], ["🆘 Socorro", state.emergencyProviders]]
                .flatMap(([rotulo, itens]) => (itens || []).filter((i) => i.authorId === p.id).map((i) => `
                <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div>
                    <strong>${escapeHTML(i.title || rotulo)}</strong> <span class="text-[10px] uppercase text-terracotta-600 font-bold">[${i.cancelled ? "Cancelado" : i.status === "pendente" ? "Em análise — esperando a administração aprovar" : i.status === "rejeitado" ? (i.creditRefundedAt ? "Não aceito — valor devolvido (estorno)" : "Não aceito") : escapeHTML(i.status || "")}]</span>
                    <span class="block text-[11px] text-charcoal-800/70">${rotulo} • ${escapeHTML(i.city || "")}${i.openTime ? " • " + escapeHTML(i.openTime) : ""}</span>
                  </div>
                  ${rotulo.includes("Evento") ? `<div class="flex flex-wrap gap-1.5">
                    <button type="button" onclick="openEventDetail('${i.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">Ver</button>
                    <button type="button" onclick="adminEditEvent('${i.id}')" class="px-2.5 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">Editar</button>
                    ${i.cancelled ? "" : `<button type="button" onclick="portalCancelEvent('${i.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-100 border border-amber-300 text-amber-900 font-bold">Cancelar evento</button>`}
                    <button type="button" onclick="deleteMyEvent('${i.id}')" class="portal-apagar-btn">🗑️ Apagar publicação</button>
                  </div>` : ""}
                </div>`)).join("") || `<p class="text-charcoal-800/70">Nenhuma outra publicação ainda. Evento, gastronomia, mobilidade e socorro que você publicar aparecem aqui.</p>`}
            </div>

            <div class="border-t border-sand-200 pt-3">
              <h4 class="font-display font-bold text-sm mb-2">Hist\xF3rico de Conclu\xEDdos (${historyAds.length})</h4>
              ${historyAds.map((ad) => `
                <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex justify-between mb-1.5">
                  <strong>${escapeHTML(ad.title)}</strong>
                  <span class="flex items-center gap-2"><span class="font-bold text-emerald-800">${escapeHTML(ad.concludedStatus || "Vencido")}</span>${ad.concludedStatus || (window.portalAdEhOfertaDia && window.portalAdEhOfertaDia(ad)) ? "" : `<button type="button" onclick="renewMyAd('${ad.id}')" class="px-2.5 py-1 rounded-lg bg-terracotta-500 text-white font-bold">Renovar grátis (+30 dias)</button>`}<button type="button" onclick="deleteMyAd('${ad.id}')" class="portal-apagar-btn">🗑️ Apagar publicação</button></span>
                </div>
              `).join("") || `<p class="text-charcoal-800/60">Sem hist\xF3rico de conclu\xEDdos.</p>`}
            </div>
          </div>
        `;
  } else if (tab === "perfil") {
    body.innerHTML = `
          <div class="space-y-3 max-w-2xl mb-3">
            <div class="flex flex-wrap items-center gap-2"><strong class="font-display text-base">${escapeHTML(p.commercialName || `${p.firstName} ${p.lastName}`)}</strong>${window.portalCreditXpBadgeHTML(p)}</div>
            ${window.portalXpScaleHTML(p)}
          </div>
          <form autocomplete="off" onsubmit="saveParticipantProfileEdits(event)" class="space-y-3 max-w-2xl">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="font-bold block mb-1">Nome Comercial</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="edit-prof-comm" value="${escapeHTML(p.commercialName || "")}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">Categoria</label><select autocomplete="off" id="edit-prof-cat" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">${state.settings.categories.map((c) => `<option value="${escapeHTML(c)}" ${c === p.category ? "selected" : ""}>${escapeHTML(c)}</option>`).join("")}</select></div>
            </div>
            <div><label class="font-bold block mb-1">Descri\xE7\xE3o</label><textarea data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" id="edit-prof-bio" rows="3" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">${escapeHTML(p.bio || "")}</textarea></div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="font-bold block mb-1">Foto de Perfil</label>
                <div class="flex items-center gap-3 mb-2">${p.avatarUrl ? `<img loading="lazy" decoding="async" src="${escapeHTML(p.avatarUrl)}" alt="" class="w-16 h-16 rounded-full object-cover shrink-0 border border-sand-300" onerror="this.remove()" />` : ""}<span class="text-[11px] text-charcoal-800/75">${p.avatarUrl ? "Essa é sua foto atual. Escolha outra pra trocar." : "Sem foto ainda. Escolha uma foto sua ou da empresa."}</span></div>
                <input autocomplete="off" type="file" id="edit-prof-avatar" accept="image/jpeg,image/png,image/webp" class="w-full bg-sand-50 border border-sand-300 rounded-xl p-2" />
                ${p.avatarUrl ? `<label class="flex items-center gap-2 mt-2 cursor-pointer"><input autocomplete="off" type="checkbox" id="edit-prof-avatar-remove" /> <span class="text-xs font-bold text-red-800">Remover minha foto de perfil</span></label>` : ""}
              </div>
              <div><label class="font-bold block mb-1">Foto de Capa</label><input autocomplete="off" type="file" id="edit-prof-cover" accept="image/*" class="w-full bg-sand-50 border border-sand-300 rounded-xl p-2" /></div>
            </div>
            <label class="flex items-start gap-2.5 cursor-pointer">
              <input autocomplete="off" type="checkbox" id="edit-prof-public-whatsapp" ${p.publicWhatsapp ? "checked" : ""} class="mt-0.5" />
              <span class="text-xs">Mostrar meu WhatsApp no perfil p\xFAblico da empresa (pra cliente chamar direto)</span>
            </label>
            <p class="rounded-2xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[11px] font-bold text-charcoal-800"><span class="portal-pago-selo">Pago</span> Aparecer no guia de empresas \xE9 pago. Sem plano pago, seu perfil fica guardado e s\xF3 entra no guia depois do pagamento.</p>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Salvar Perfil</button>
          </form>
        `;
  } else if (tab === "carteira") {
    body.innerHTML = `
          <div class="space-y-4">
            <div class="p-4 rounded-2xl bg-charcoal-900 text-white flex justify-between items-center">
              <div><span class="text-[10px] uppercase text-sand-300">Saldo Atual</span><p class="font-display font-extrabold text-2xl text-ochre-500">${Number(p.credits || 0)} cr\xE9ditos</p></div>
              <span class="text-[11px] text-sand-300">Sem saque ou transfer\xEAncia entre usu\xE1rios</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              ${state.settings.creditPackages.map((cp) => `
                <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-center space-y-2">
                  <strong class="block font-display text-base text-terracotta-600">R$ ${cp.price} = ${cp.credits} cr\xE9d.</strong>
                  <button type="button" onclick="requestCreditPackagePurchase('${cp.id}')" class="w-full py-2 rounded-xl bg-charcoal-900 text-white font-bold">Solicitar</button>
                </div>
              `).join("")}
            </div>
            <p class="text-[11px] text-charcoal-800/75"><strong>Sem crédito por enquanto.</strong> Anúncio de produto, vaga de emprego e story são grátis; anúncio vale 30 dias e a renovação não paga. <strong>Evento é R$ 89,90 por evento; táxi R$ 59,90/mês; socorro R$ 45,90/mês.</strong></p>
            <p class="text-[11px] text-charcoal-800/75">Impulsionar um an\xFAncio \xE9 <strong>gr\xE1tis</strong>: o an\xFAncio ganha destaque e aparece na frente da lista da cidade/categoria enquanto estiver ativo e aprovado, at\xE9 vencer, pausar ou concluir. Destaque pago \xE9 o do evento, na entrada do Portal.</p>
            ${creditStatementHTML(p)}
            ${myPaymentsHTML(p)}
          </div>
        `;
  } else if (tab === "recarga") {
    const rc = state.settings.rechargeConfig;
    body.innerHTML = `
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
            <strong>Recarga de Celular:</strong> ${rechargeReallyActive() ? "Ativa" : "Em breve \u2014 aguardando integra\xE7\xE3o e testes com fornecedor real."}
            <p class="text-[11px]">Operadoras previstas: ${rc.operators.join(", ")}.</p>
          </div>
        `;
  } else if (tab === "config") {
    body.innerHTML = `
          <form autocomplete="off" onsubmit="saveParticipantAccountConfig(event)" class="space-y-4 max-w-xl">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="font-bold block mb-1">Nome</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-first-name" value="${escapeHTML(p.firstName || "")}" required class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">Sobrenome</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-last-name" value="${escapeHTML(p.lastName || "")}" required class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            </div>
            ${(!p.username && window.portalIsCompanyAccount && window.portalIsCompanyAccount(p)) ? "" : `<div><label class="font-bold block mb-1">Nome de usuário (@)</label>
              ${p.username ? `<input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" value="@${escapeHTML(p.username)}" disabled class="w-full px-3 py-2 bg-sand-100 border border-sand-300 rounded-xl font-bold" /><p class="text-[11px] text-charcoal-800/70 mt-1">Vinculado permanentemente à sua conta.</p>` : `<input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-username" placeholder="@seunome" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /><p class="text-[11px] text-charcoal-800/70 mt-1">Escolha seu @ exclusivo.</p>`}
            </div>`} <!-- EMPRESA-SEM-ARROBA-19-12 -->
            <div><label class="font-bold block mb-1">CPF (opcional, nunca público)</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-cpf" inputmode="numeric" placeholder="${p.cpfHash ? "Já informado — deixe vazio pra manter" : "Só se quiser informar"}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            <div id="cfg-neighborhood-wrap"><label id="cfg-neighborhood-label" class="font-bold block mb-1">Bairro, comunidade ou distrito (opcional)</label><select autocomplete="off" id="cfg-neighborhood" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl font-semibold"></select><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-neighborhood-other" maxlength="80" list="cfg-neighborhood-suggestions" value="${escapeHTML(p.neighborhood || "")}" placeholder="Escreva seu bairro, comunidade rural, distrito ou povoado" class="hidden w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /><datalist id="cfg-neighborhood-suggestions"></datalist><p id="cfg-neighborhood-help" class="text-[11px] text-charcoal-800/70 mt-1"></p></div>
            <div><label class="font-bold block mb-1">Gênero</label><select autocomplete="off" id="cfg-gender" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl font-semibold"><option value="feminino" ${p.gender === "feminino" ? "selected" : ""}>Feminino</option><option value="masculino" ${p.gender === "masculino" ? "selected" : ""}>Masculino</option><option value="nao_dizer" ${p.gender !== "feminino" && p.gender !== "masculino" ? "selected" : ""}>Prefiro não dizer</option></select><p class="text-[11px] text-charcoal-800/70 mt-1">Não aparece publicamente.</p></div> <!-- GENERO-CADASTRO-19-12 -->
            <div><label class="font-bold block mb-1">Data de nascimento</label><input autocomplete="off" type="date" id="cfg-birthdate" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl font-semibold" /><p class="text-[11px] text-charcoal-800/70 mt-1">${p.birthdayDayMonth ? "Já informada: guardamos só o dia e o mês (" + escapeHTML(p.birthdayDayMonth.split("-").reverse().join("/")) + "). Informe de novo só se quiser trocar." : "A data inteira não fica guardada nem aparece pra ninguém. Guardamos só o dia e o mês."}</p><label class="flex items-start gap-2.5 mt-2 p-2.5 rounded-2xl bg-sand-50 border border-sand-200 cursor-pointer"><input autocomplete="off" type="checkbox" id="cfg-birthday-optin" ${p.birthdayOptIn ? "checked" : ""} class="mt-0.5" /><span class="text-[11px] leading-snug">Quero que meu aniversário apareça aqui no Portal, só com dia e mês, sem idade.</span></label></div> <!-- ANIVERSARIO-19-12 -->
            <div><label class="font-bold block mb-1">Endereço da empresa</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="cfg-company-address" value="${escapeHTML(p.companyAddress || "")}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            <div><label id="cfg-service-cities-label" class="font-bold block mb-1">Cidades onde atende</label>
              <select autocomplete="off" id="cfg-service-cities" multiple size="4" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">${state.settings.cities.map((c) => `<option value="${escapeHTML(c)}" ${(p.serviceCities || []).includes(c) ? "selected" : ""}>${escapeHTML(c)}</option>`).join("")}</select>
              <p id="cfg-service-cities-help" class="text-[11px] text-charcoal-800/70 mt-1">Pessoa comum marca só uma cidade, a sua. Empresa/comércio pode marcar 2 ou mais cidades onde atende.</p>
            </div>
            <label class="flex items-start gap-2.5 cursor-pointer"><input autocomplete="off" type="checkbox" id="cfg-reach-authorized" ${p.reachAuthorized ? "checked" : ""} class="mt-0.5" /><span>Autorizo minha empresa aparecer nas cidades selecionadas onde atendo, sem anúncio duplicado. Desmarcado: só na cidade de origem.</span></label>
            <div><label class="font-bold block mb-1">WhatsApp</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" inputmode="tel" autocomplete="off" type="tel" id="cfg-whatsapp" value="${escapeHTML(p.whatsapp)}" required class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            <div><label class="font-bold block mb-1">E-mail</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="email" id="cfg-email" value="${escapeHTML(p.email || "")}" placeholder="seu e-mail" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /><p class="text-[11px] text-charcoal-800/70 mt-1">Serve pra entrar na conta. Não aparece publicamente.</p></div> <!-- CADASTRO-EMAIL-19-12 -->
            <div>
              <label class="font-bold block mb-1">Cidade onde mora (origem) ${cityLock.locked ? `(Bloqueada por ${cityLock.daysLeft}d)` : ""}</label>
              <select autocomplete="off" id="cfg-city" ${cityLock.locked ? "disabled" : ""} class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">
                ${state.settings.cities.map((c) => `<option value="${escapeHTML(c)}" ${c === p.city ? "selected" : ""}>${escapeHTML(c)}</option>`).join("")}
              </select>
            </div>
            <label class="flex items-start gap-2.5 p-3 rounded-2xl bg-sand-50 border border-sand-200 cursor-pointer">
              <input autocomplete="off" type="checkbox" id="cfg-optin" ${p.whatsappOptIn ? "checked" : ""} class="mt-0.5" />
              <span>Receber novidades e resumos di\xE1rios relevantes pelo WhatsApp do <strong>PORTAL BR-367</strong> (opcional).</span>
            </label>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Salvar Prefer\xEAncias</button>
          </form>
        `;
  }
};
window.saveParticipantProfileEdits = async function(e) {
  var _a;
  e.preventDefault();
  const p = state.currentParticipant;
  if (!p) return;
  p.commercialName = document.getElementById("edit-prof-comm").value.trim();
  p.category = document.getElementById("edit-prof-cat").value;
  p.bio = document.getElementById("edit-prof-bio").value.trim();
  p.publicWhatsapp = Boolean((_a = document.getElementById("edit-prof-public-whatsapp")) == null ? void 0 : _a.checked);
  const avatarFiles = document.getElementById("edit-prof-avatar").files;
  const av = await readFilesAsCompressedDataURLs(avatarFiles, 1);
  const cv = await readFilesAsCompressedDataURLs(document.getElementById("edit-prof-cover").files, 1);
  var removeAvatar = document.getElementById("edit-prof-avatar-remove");
  if (removeAvatar && removeAvatar.checked) p.avatarUrl = "";
  else if (av[0]) p.avatarUrl = av[0].url;
  else if (avatarFiles && avatarFiles.length) showToast("Essa foto não deu pra usar. Seu perfil foi salvo sem trocar a foto.", "error");
  if (cv[0]) p.coverUrl = cv[0].url;
  if (!p.profileRewarded && p.bio && p.avatarUrl) {
    p.profileRewarded = true;
    awardLegitimateXP(p, state.settings.xpRules.completeProfile, "Perfil completo");
  }
  if (window.portalSyncAvatarEverywhere) window.portalSyncAvatarEverywhere(p);
  saveState();
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  if (window.syncCompanyProfile) syncCompanyProfile(p);
  updateParticipantTopbarUI();
  if (typeof renderStoriesBar === "function") renderStoriesBar();
  if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
  if (typeof renderDirectorySection === "function") renderDirectorySection();
  switchParticipantTab("resumo");
  showToast("Perfil salvo!");
};
window.saveParticipantAccountConfig = async function(e) {
  e.preventDefault();
  const p = state.currentParticipant;
  if (!p) return;
  const birthCfgRaw = (document.getElementById("cfg-birthdate") || {}).value || ""; /* ANIVERSARIO-19-12 */
  const birthCfgOptIn = Boolean((document.getElementById("cfg-birthday-optin") || {}).checked);
  const birthCfgInfo = birthCfgRaw && window.portalBirthdayFromDate ? window.portalBirthdayFromDate(birthCfgRaw) : null;
  if (birthCfgRaw && !birthCfgInfo) { showToast("Confira a data de nascimento ou deixe o campo vazio.", "error"); return; }
  if (birthCfgOptIn && !birthCfgInfo && !p.birthdayDayMonth) { showToast("Pra seu aniversário aparecer, informe sua data de nascimento.", "error"); return; }
  const wpp = document.getElementById("cfg-whatsapp").value.trim();
  const city = document.getElementById("cfg-city").value;
  if (!window.portalValidWhatsApp(wpp)) {
    showToast("Informe um WhatsApp v\xE1lido com DDD, ex.: (38) 99999-9999.", "error");
    return;
  }
  const newDigits = window.portalNormalizeWhatsApp(wpp);
  if (state.participants.some((u) => u.id !== p.id && window.portalNormalizeWhatsApp(u.phoneDigits || u.whatsapp) === newDigits)) {
    showToast("Este WhatsApp j\xE1 est\xE1 em outra conta.", "error");
    return;
  }
  const cfgUsernameEl = document.getElementById("cfg-username");
  if (!p.username && cfgUsernameEl && cfgUsernameEl.value.trim()) {
    const username = window.portalNormalizeUsername(cfgUsernameEl.value);
    if (!window.portalValidUsername(username)) { showToast(window.portalUsernameError(username), "error"); return; } /* ARROBA-PONTUACAO-19-12 */
    if (await window.portalDuplicateAccount(username, "", "", p.id)) { showToast("Esse nome já foi cadastrado, escolha outro.", "error"); return; } /* ARROBA-PONTUACAO-19-12 */
    p.username = username; p.usernameSetAt = Date.now();
  }
  const cfgCpf = document.getElementById("cfg-cpf").value.trim();
  if (cfgCpf) {
    if (window.portalCpfDigits(cfgCpf).length !== 11) { showToast("Confira o CPF ou deixe vazio.", "error"); return; }
    const cpfHash = await window.portalCpfHash(cfgCpf);
    if (await window.portalDuplicateAccount("", "", cpfHash, p.id)) { showToast("Você já possui uma conta no Portal BR-367. Entre na sua conta em vez de criar outra.", "error"); return; }
    p.cpfHash = cpfHash;
  }
  const cfgFirstName = document.getElementById("cfg-first-name").value.trim().replace(/\s+/g, " "); /* USUARIO-PONTUACAO-19-12 */
  const cfgLastName = document.getElementById("cfg-last-name").value.trim().replace(/\s+/g, " ");
  if ((cfgFirstName && cfgFirstName !== p.firstName && !window.portalValidPersonName(cfgFirstName)) || (cfgLastName && cfgLastName !== p.lastName && !window.portalValidPersonName(cfgLastName))) { showToast("No nome e no sobrenome use só letras, sem pontuação nem símbolo. Ex.: Maria Silva. Ponto, underline e traço são só no @.", "error"); return; }
  p.firstName = cfgFirstName || p.firstName;
  p.lastName = cfgLastName || p.lastName;
  p.neighborhood = window.portalConfigNeighborhood ? window.portalConfigNeighborhood() : document.getElementById("cfg-neighborhood").value.trim();
  const cfgGender = (document.getElementById("cfg-gender") || {}).value || ""; /* GENERO-CADASTRO-19-12 */
  p.gender = ["feminino", "masculino", "nao_dizer"].includes(cfgGender) ? cfgGender : (p.gender || "");
  (state.ads || []).forEach((a) => { if (a.authorId === p.id) { a.authorNeighborhood = p.neighborhood; if (window.syncAdToSupabase) syncAdToSupabase(a); } });
  p.companyAddress = document.getElementById("cfg-company-address").value.trim();
  if (window.portalIsCompanyAccount && window.portalIsCompanyAccount(p)) { /* UMA-CIDADE-19-12 */
    p.serviceCities = window.portalSelectedCities("cfg-service-cities");
    p.reachAuthorized = Boolean(document.getElementById("cfg-reach-authorized").checked);
  } else {
    p.serviceCities = [city || p.city];
    p.reachAuthorized = false;
  }
  const cfgEmail = String((document.getElementById("cfg-email") || {}).value || "").trim().toLowerCase(); /* CADASTRO-EMAIL-19-12 */
  if (cfgEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cfgEmail)) {
    showToast("Informe um e-mail válido.", "error"); return;
  }
  if (cfgEmail && cfgEmail !== String(p.email || "").toLowerCase() &&
      await window.portalDuplicateAccount("", "", "", p.id, cfgEmail)) {
    showToast("Esse e-mail já está cadastrado em outra conta.", "error"); return;
  }
  p.email = cfgEmail;
  p.whatsapp = wpp;
  p.phoneDigits = newDigits;
  p.whatsappOptIn = Boolean(document.getElementById("cfg-optin").checked);
  if (birthCfgInfo) { p.birthdayDayMonth = birthCfgInfo.dayMonth; p.birthdayAdult = birthCfgInfo.adult; } /* ANIVERSARIO-19-12 */
  p.birthdayOptIn = Boolean(birthCfgOptIn && p.birthdayDayMonth && p.birthdayAdult);
  if (city && city !== p.city && !getCityLockStatus(p).locked) {
    p.city = city;
    p.originCity = city;
    p.lastCityChangeAt = Date.now();
  }
  saveState();
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  if (window.syncCompanyProfile) syncCompanyProfile(p);
  renderPublicRankings();
  showToast("Configura\xE7\xF5es salvas!");
};
window.togglePauseMyAd = function(id) {
  const ad = state.ads.find((a) => a.id === id);
  if (!ad) return;
  if (!window.portalPodeApagarAd(ad)) { showToast("S\xF3 o dono do an\xFAncio ou a administra\xE7\xE3o pode fazer isso.", "error"); return; }
  ad.paused = !ad.paused;
  saveState();
  syncAdToSupabase(ad);
  switchParticipantTab("anuncios");
  renderCategoriesAndAds();
};
window.concludeMyAd = function(id, val) {
  if (!val) return;
  const ad = state.ads.find((a) => a.id === id);
  if (!ad) return;
  if (!window.portalPodeApagarAd(ad)) { showToast("S\xF3 o dono do an\xFAncio ou a administra\xE7\xE3o pode fazer isso.", "error"); return; }
  ad.concludedStatus = val;
  if (window.portalAdHistory) window.portalAdHistory(ad, "Conclu\xEDdo como " + val);
  saveState();
  syncAdToSupabase(ad);
  switchParticipantTab("anuncios");
  renderCategoriesAndAds();
  openModal("voluntary-tip-modal");
};
window.sendVoluntaryContribution = function(amount) {
  if (!amount || amount <= 0) return;
  state.payments.unshift({
    id: "pay-" + Date.now(),
    type: "Contribui\xE7\xE3o Volunt\xE1ria",
    participantId: state.currentParticipant ? state.currentParticipant.id : null,
    participantName: state.currentParticipant ? `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}` : "Anunciante",
    city: state.selectedCity,
    amount,
    status: "pendente",
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  saveState();
  if (window.syncPaymentRecord) syncPaymentRecord(state.payments[0]);
  closeModal("voluntary-tip-modal");
  openWhatsAppWithSubject(`Outro assunto. Contribui\xE7\xE3o volunt\xE1ria de R$ ${amount},00 ao PORTAL BR-367.`);
};
window.deleteMyAd = function(id) {
  const _adG = state.ads.find((a) => a.id === id);
  if (!_adG || !window.portalPodeApagarAd(_adG)) { showToast("S\xF3 o dono do an\xFAncio ou a administra\xE7\xE3o pode fazer isso.", "error"); return; }
  if (!confirm("Apagar esta publica\xE7\xE3o?")) return;
  deleteAdFromSupabase(id);
  state.ads = state.ads.filter((a) => a.id !== id);
  saveState();
  switchParticipantTab("anuncios");
  renderCategoriesAndAds();
  if (window.portalRenderCommunityRecipes) window.portalRenderCommunityRecipes();
};
window.boostMyAdWithCredits = function(id) {
  const p = state.currentParticipant;
  const ad = state.ads.find((a) => a.id === id);
  if (!p || !ad) return;
  if (!state.isAdmin && p.id !== ad.authorId) { showToast("S\xF3 o dono do an\xFAncio pode impulsionar.", "error"); return; }
  if (ad.boosted) { showToast("Este anúncio já está impulsionado."); return; }
  const boostId = "bst-" + Date.now();
  const charge = window.portalChargePublicationCredits("boost", `Impulsionamento: ${ad.title}`, boostId);
  if (!charge.ok) { window.portalOpenBuyCredits(); return; }
  ad.boosted = true;
  ad.boostedAt = Date.now();
  syncAdToSupabase(ad);
  const boostRec = { id: boostId, adId: ad.id, title: ad.title, city: ad.city, creditsSpent: charge.cost, status: "ativo", participantId: p.id, createdAt: Date.now() };
  state.boosts.unshift(boostRec);
  saveState();
  switchParticipantTab("anuncios");
  renderCategoriesAndAds();
  showToast("An\xFAncio impulsionado!");
};
window.syncPaymentRecord = function(pay) {
  if (pay && window.syncPortalItem) {
    pay.updatedAt = Date.now();
    syncPortalItem("pagamento", pay);
  }
};
window.requestCreditPackagePurchase = function(pkgId) {
  const cp = state.settings.creditPackages.find((x) => x.id === pkgId);
  const p = state.currentParticipant;
  if (!cp || !p) return;
  state.payments.unshift({
    id: "pay-" + Date.now(),
    type: `Cr\xE9ditos (${cp.credits})`,
    participantId: p.id,
    participantName: `${p.firstName} ${p.lastName}`,
    city: p.city,
    amount: cp.price,
    creditsToGrant: cp.credits,
    status: "pendente",
    createdAt: Date.now(),
    updatedAt: Date.now()
  });
  saveState();
  if (window.syncPaymentRecord) syncPaymentRecord(state.payments[0]);
  switchParticipantTab("carteira");
  openWhatsAppWithSubject(`Tenho d\xFAvidas sobre pagamentos. Pacote de ${cp.credits} cr\xE9ditos (R$ ${cp.price}).`);
};
window.openPublicProfileModal = function(pid) {
  const p = state.participants.find((u) => u.id === pid);
  if (!p) return;
  const lvl = computeLevelFromXP(Number(p.xp || 0));
  const userAds = state.ads.filter((a) => a.authorId === p.id && a.status === "aprovado" && !a.concludedStatus && !a.paused && !isAdExpired(a));
  document.getElementById("public-profile-content").innerHTML = `
        <div class="h-32 bg-gradient-to-r from-charcoal-900 to-terracotta-700 relative">
          ${p.coverUrl ? `<img loading="lazy" decoding="async" src="${escapeHTML(p.coverUrl)}" alt="Foto de capa" class="w-full h-full object-cover" />` : ""}
          <button type="button" onclick="closeModal('public-profile-modal')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div class="p-6 space-y-3 text-xs">
          <div class="flex flex-wrap items-center gap-3 -mt-12">${window.portalAvatarHTML(p.commercialName || `${p.firstName} ${p.lastName}`, p.avatarUrl, "w-20 h-20 text-xl ring-4 ring-white bg-white")}<h3 class="font-display font-extrabold text-lg mt-10">${escapeHTML(p.commercialName || `${p.firstName} ${p.lastName}`)}</h3><span class="mt-10">${window.portalCreditXpBadgeHTML(p)}</span></div>
          <p class="text-charcoal-800/75">${escapeHTML(p.originCity || p.city)}${p.neighborhood && p.neighborhood !== "Não moro em Turmalina" ? " • " + escapeHTML(p.neighborhood) : ""} \u2022 ${escapeHTML(p.category || "")}</p>
          <p>${escapeHTML(p.bio || "")}</p>
          <div class="flex flex-wrap gap-2">
            ${p.naoQuerXp ? '<span class="px-3 py-1 rounded-full font-bold bg-sand-100 text-charcoal-800">sem XP</span>' : `<span class="px-3 py-1 rounded-full font-bold ${lvl.color}">${escapeHTML(lvl.name)} (${window.portalFormatXP(p.xp)} XP)</span>`} <!-- SEM-XP-19-12 -->
            <span class="px-3 py-1 rounded-full bg-sand-100 font-bold"><i class="fa-solid fa-lock mr-1 text-terracotta-500"></i>Contato Protegido</span>
          </div>
          ${window.portalXpScaleHTML(p)} ${window.portalAlbumHTML ? window.portalAlbumHTML(p) : ""}
          <div class="pt-2"><strong>An\xFAncios ativos:</strong> ${userAds.length}</div>
        </div>
      `;
  openModal("public-profile-modal");
};
window.openMercadoPagoSandboxModal = function() {
  openModal("mercadopago-sandbox-modal");
};
window.openNotificationsModal = function() {
  const body = document.getElementById("notifications-modal-body");
  const mine = visibleNotifications();
  body.innerHTML = `
        <div class="space-y-2">
          <h4 class="font-display font-bold text-sm">Hist\xF3rico de Notifica\xE7\xF5es</h4>
          ${mine.length ? mine.map((n) => `
            <button type="button" onclick="openNotificationItem('${n.id}')" class="w-full text-left p-3 rounded-xl ${n.read ? "bg-sand-50 border-sand-200" : "bg-terracotta-500/10 border-terracotta-500/40"} border">
              <span class="text-[10px] font-bold uppercase text-terracotta-600">${escapeHTML(n.eventType)}${n.read ? "" : " \u2022 nova"}</span>
              <p class="font-bold">${escapeHTML(n.title)}</p>
              <p class="text-charcoal-800/75">${escapeHTML(n.detail)}</p>
              <span class="text-[10px] text-charcoal-800/60">${new Date(Number(n.createdAt)).toLocaleString("pt-BR")} \u2014 toque para abrir</span>
            </button>
          `).join("") : `<p class="text-charcoal-800/70">Nenhuma notifica\xE7\xE3o registrada ainda.</p>`}
        </div>
        <div class="border-t border-sand-200 pt-3">
          <h4 class="font-display font-bold text-sm mb-2">16 Eventos Monitorados (Interno & WhatsApp Autorizado)</h4>
          <div class="flex flex-wrap gap-1.5">
            ${NOTIFICATION_16_EVENTS.map((ev) => `<span class="px-2.5 py-1 rounded-lg bg-sand-100 border border-sand-200 text-[11px] font-semibold">${escapeHTML(ev)}</span>`).join("")}
          </div>
        </div>
      `;
  openModal("notifications-modal");
};
window.triggerInstallApp = function() {
  if (state.deferredInstallPrompt) {
    const promptEvent = state.deferredInstallPrompt;
    state.deferredInstallPrompt = null;
    promptEvent.prompt();
    if (promptEvent.userChoice) promptEvent.userChoice.then((choice) => {
      if (choice && choice.outcome === "accepted" && window.portalRecordAppInstall) window.portalRecordAppInstall("instalacao-aceita");
    }).catch(() => {
    });
  } else {
    showToast("Para instalar o PORTAL BR-367 no celular, toque em Compartilhar / Menu do navegador e selecione 'Adicionar \xE0 tela inicial'.");
  }
};
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
});
window.addEventListener("appinstalled", () => {
  if (window.portalRecordAppInstall) window.portalRecordAppInstall("instalacao-aceita");
});
if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true) {
  if (window.portalRecordAppInstall) window.portalRecordAppInstall("abertura-instalado");
}
window.openPublishModal = function(type = "anuncio") {
  if (!state.currentParticipant && !state.isAdmin) {
    showToast("Fa\xE7a seu cadastro ou login para publicar.", "error");
    openParticipantGate();
    return;
  }
  document.getElementById("pub-type").value = type;
  document.getElementById("pub-ad-fields").classList.toggle("hidden", type !== "anuncio");
  document.getElementById("pub-category-wrapper").classList.toggle("hidden", type !== "anuncio");
  document.getElementById("pub-place-fields").classList.toggle("hidden", type !== "gastronomia" && type !== "evento");
  const isDriver = type === "mobilidade" || type === "socorro";
  document.getElementById("pub-driver-fields").classList.toggle("hidden", !isDriver);
  const paymentExempt = type !== "evento" || state.isAdmin || Boolean(state.currentParticipant && state.currentParticipant.isCEO); /* CREDITO-SO-EVENTO-19-12 */
  document.getElementById("pub-payment-box").classList.toggle("hidden", paymentExempt);
  document.getElementById("publish-modal-title").textContent = type === "mobilidade" ? "Cadastrar motorista" : type === "socorro" ? "Cadastrar socorro" : "Publicar no PORTAL BR-367";
  document.getElementById("pub-submit-btn").textContent = type === "mobilidade" ? "Cadastrar motorista" : type === "socorro" ? "Cadastrar socorro" : "Enviar Publica\xE7\xE3o";
  document.getElementById("pub-description-label").textContent = isDriver ? "Descri\xE7\xE3o dos servi\xE7os *" : "Descri\xE7\xE3o Completa *";
  document.getElementById("pub-photos-label").textContent = isDriver ? "Foto do ve\xEDculo (opcional, at\xE9 4 imagens)" : type === "evento" ? "Foto do evento * (obrigat\xF3ria \u2014 \xE9 a foto que chama, autorizada, at\xE9 4 imagens)" : "Fotos da Galeria (at\xE9 4 imagens)";
  /* DESTAQUE-VAZIO-17-12: evento com todas as informacoes */
  var _isEv = type === "evento";
  document.getElementById("pub-address-label").textContent = _isEv ? "Endereço / Local do evento *" : "Endereço / Local";
  document.getElementById("pub-open-time-label").textContent = _isEv ? "Data e horário de início *" : "Abre às / Data";
  document.getElementById("pub-close-time-label").textContent = _isEv ? "Horário de término *" : "Fecha às / Status";
  document.getElementById("pub-open-time").placeholder = _isEv ? "Ex: 20/01/2027 às 20:00" : "Ex: 18:00 ou 20/01/2027";
  document.getElementById("pub-close-time").placeholder = _isEv ? "Ex: 23:30" : "Ex: 23:30 ou Anunciado";
  document.getElementById("pub-photo-credit-wrapper").classList.toggle("hidden", type !== "evento");
  /* CADASTRAR-EVENTO-19-12 */
  document.getElementById("pub-event-fields").classList.toggle("hidden", type !== "evento");
  document.getElementById("pub-open-time-wrap").classList.toggle("hidden", _isEv);
  document.getElementById("pub-close-time-wrap").classList.toggle("hidden", _isEv);
  document.getElementById("pub-title-label").textContent = _isEv ? "Nome do evento (nome oficial) *" : "O que você está vendendo / anunciando? (Título) *";
  document.getElementById("pub-whatsapp-label").textContent = _isEv ? "Contato para informações (WhatsApp/telefone) *" : "Seu WhatsApp para pedidos *";
  if (_isEv) {
    document.getElementById("publish-modal-title").textContent = "Cadastrar Evento";
    document.getElementById("pub-submit-btn").textContent = "Enviar evento";
    document.getElementById("pub-description-label").textContent = "Descrição do evento (como será e quais serão as atrações) *";
    document.getElementById("pub-description").placeholder = "Conte como será o evento e quais serão as atrações";
    document.getElementById("pub-title").placeholder = "Nome oficial do evento";
    var _cityLabel = document.getElementById("pub-city-label");
    if (_cityLabel) _cityLabel.textContent = "Cidade onde acontecerá *";
    document.getElementById("pub-photos-label").textContent = "Imagens do evento: cartaz, banner ou fotos de divulgação * (até 4 imagens)";
    document.getElementById("pub-address-label").textContent = "Local do evento (espaço, endereço ou comunidade) *";
    var _org = document.getElementById("ev-organizer");
    if (_org && !_org.value && state.currentParticipant)
      _org.value = state.currentParticipant.commercialName ||
        ((state.currentParticipant.firstName || "") + " " + (state.currentParticipant.lastName || "")).trim();
    if (window.portalEventFormSync) window.portalEventFormSync();
  }
  if (!_isEv) {
    var _cityLabel2 = document.getElementById("pub-city-label");
    if (_cityLabel2) _cityLabel2.textContent = "Cidade *";
  }
  if (isDriver) {
    document.getElementById("pub-driver-fields-title").textContent = type === "mobilidade" ? "Dados do motorista" : "Dados do socorro";
    document.getElementById("pub-service-types-label").textContent = (type === "mobilidade" ? "Tipo de transporte" : "Tipo de servi\xE7o de socorro") + " (pode marcar mais de um) *";
    const serviceOptions = type === "mobilidade" ? ["T\xE1xi", "Uber/Aplicativo", "Moto t\xE1xi"] : ["Mec\xE2nico", "Borracharia", "Guincho", "Chaveiro", "Eletricista de autos", "Socorro 24 horas"];
    document.getElementById("pub-service-types").innerHTML = serviceOptions.map(
      (opt) => `<label class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-sand-300 font-bold cursor-pointer"><input autocomplete="off" type="checkbox" name="pub-service-type" value="${opt}" /> ${opt}</label>`
    ).join("");
  }
  const pubCat = document.getElementById("pub-category");
  if (pubCat && state.selectedCategory !== "ALL") pubCat.value = state.selectedCategory;
  document.getElementById("pub-edit-id").value = "";
  if (type === "anuncio") renderPubSpecificFields();
  document.getElementById("pub-city").value = state.selectedCity;
  const _pw = document.getElementById("pub-whatsapp"); if (_pw && state.currentParticipant && !_pw.value) _pw.value = state.currentParticipant.whatsapp || "";
  const reachP = state.currentParticipant;
  const reachOriginEl = document.getElementById("pub-reach-origin");
  if (reachOriginEl) reachOriginEl.textContent = reachP ? "Cidade de origem: " + window.portalOriginCity(reachP) + " • Cidade selecionada: " + state.selectedCity : "";
  window.portalSetSelectedCities("pub-service-cities", reachP ? window.portalServiceCities(reachP) : []);
  document.querySelectorAll('input[name="pub-reach"]').forEach((r) => { r.checked = r.value === (reachP && reachP.reachAuthorized && window.portalIsCompanyAccount(reachP) ? "autorizado" : "origem"); });
  renderQuickSellingSuggestions();
  openModal("publish-modal");
};
window.handleUniversalPublish = async function(e) {
  var _a, _b, _c, _d, _e, _f, _g;
  e.preventDefault();
  if (e.target.dataset.portalPosting) return;
  e.target.dataset.portalPosting = "1";
  try { await window.__portalUniversalPublishInner(e); } finally { delete e.target.dataset.portalPosting; }
};
window.__portalUniversalPublishInner = async function(e) {
  var _a, _b, _c, _d, _e, _f, _g;
  const type = document.getElementById("pub-type").value;
  const pubP = state.currentParticipant;
  const isCompany = window.portalIsCompanyAccount(pubP);
  const reachChoice = (document.querySelector('input[name="pub-reach"]:checked') || {}).value || "origem";
  const reachAuthorized = Boolean(isCompany && reachChoice === "autorizado");
  const serviceCities = reachAuthorized ? window.portalSelectedCities("pub-service-cities") : [];
  const originCity = pubP && !pubP.isCEO ? window.portalOriginCity(pubP) : document.getElementById("pub-city").value || state.selectedCity;
  if (pubP && !pubP.isCEO && !isCompany && normalizeCity(document.getElementById("pub-city").value) !== normalizeCity(state.selectedCity)) {
    showToast("Você quer publicar em outra cidade? Entre na cidade desejada para anunciar.", "error");
    return;
  }
  if (reachAuthorized && !serviceCities.length) { showToast("Marque pelo menos uma cidade onde sua empresa atende.", "error"); return; }
  if (isCompany && pubP) { pubP.serviceCities = serviceCities.length ? serviceCities : pubP.serviceCities; pubP.reachAuthorized = reachAuthorized; }
  const city = isCompany ? originCity : state.selectedCity;
  const title = document.getElementById("pub-title").value.trim();
  const description = document.getElementById("pub-description").value.trim();
  const photosData = await readFilesAsCompressedDataURLs(document.getElementById("pub-photos").files, 4);
  const photos = photosData.map((p) => p.url);
  const authorId = ((_a = state.currentParticipant) == null ? void 0 : _a.id) || "admin";
  const authorName = state.currentParticipant ? state.currentParticipant.commercialName || `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}` : "Administra\xE7\xE3o PORTAL BR-367";
  const protectedPhone = (document.getElementById("pub-whatsapp") && document.getElementById("pub-whatsapp").value.trim()) || ((_b = state.currentParticipant) == null ? void 0 : _b.whatsapp) || "";
  if (!window.portalValidWhatsApp(protectedPhone)) { showToast("Informe seu WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error"); return; }
  const initialStatus = "aprovado";
  let driverData = null;
  if (type === "mobilidade" || type === "socorro") {
    const vehicleType = document.getElementById("pub-vehicle-type").value;
    const vehicleModel = document.getElementById("pub-vehicle-model").value.trim();
    const vehiclePlate = document.getElementById("pub-vehicle-plate").value.trim().toUpperCase();
    const hasCNH = ((_c = document.querySelector('input[name="pub-has-cnh"]:checked')) == null ? void 0 : _c.value) || "";
    const serviceTypes = Array.from(document.querySelectorAll('input[name="pub-service-type"]:checked')).map((el) => el.value);
    if (!vehicleType || !vehicleModel || !vehiclePlate) {
      showToast("Preencha tipo de ve\xEDculo, marca/modelo e placa.", "error");
      return;
    }
    if (!hasCNH) {
      showToast("Informe se possui CNH (Sim ou N\xE3o).", "error");
      return;
    }
    if (!serviceTypes.length) {
      showToast("Marque pelo menos um tipo de " + (type === "mobilidade" ? "transporte." : "servi\xE7o de socorro."), "error");
      return;
    }
    if (!document.getElementById("pub-accept-terms").checked || !document.getElementById("pub-accept-privacy").checked) {
      showToast("Aceite os Termos de Uso e a Pol\xEDtica de Privacidade para continuar.", "error");
      return;
    }
    driverData = {
      vehicleType,
      vehicleModel,
      vehiclePlate,
      passengers: document.getElementById("pub-passengers").value ? Number(document.getElementById("pub-passengers").value) : null,
      hasCNH,
      serviceTypes,
      serviceArea: {
        cities: document.getElementById("pub-area-cities").value.trim(),
        neighborhoods: document.getElementById("pub-area-neighborhoods").value.trim(),
        communities: document.getElementById("pub-area-communities").value.trim()
      },
      availability: {
        days: document.getElementById("pub-avail-days").value.trim(),
        hours: document.getElementById("pub-avail-hours").value.trim(),
        otherCities: ((_d = document.querySelector('input[name="pub-other-cities"]:checked')) == null ? void 0 : _d.value) || ""
      },
      observations: document.getElementById("pub-observations").value.trim(),
      providerAddress: ((_e = document.getElementById("pub-provider-address")) == null ? void 0 : _e.value.trim()) || "",
      showPhone: Boolean((_f = document.getElementById("pub-show-phone")) == null ? void 0 : _f.checked),
      publicPhone: ((_g = document.getElementById("pub-show-phone")) == null ? void 0 : _g.checked) ? protectedPhone : "",
      termsAcceptedAt: (/* @__PURE__ */ new Date()).toISOString(),
      photos
    };
  }
  const editIdCheck = (type === "anuncio" || type === "evento") ? document.getElementById("pub-edit-id").value : "";
  const editingExisting = type === "anuncio" && editIdCheck ? state.ads.find((a) => a.id === editIdCheck) : null;
  const editingEvent = type === "evento" && editIdCheck ? state.events.find((ev) => ev.id === editIdCheck) : null;
  var portalEventMomentInfo = null;
  var portalEventData = null;
  if (type === "evento") {
    /* DESTAQUE-VAZIO-17-12: foto obrigatoria + todas as informacoes,
       conferido ANTES de cobrar credito. */
    if (!photos.length && !(editingEvent && editingEvent.photos && editingEvent.photos.length)) {
      showToast("Coloque a foto ou cartaz do evento: ela \xE9 obrigat\xF3ria, \xE9 a foto que chama.", "error");
      return;
    }
    if (!document.getElementById("pub-photo-authorized").checked && !(editingEvent && editingEvent.photoAuthorized)) {
      showToast("Confirme que a foto do evento \xE9 sua ou autorizada.", "error");
      return;
    }
    if (!document.getElementById("pub-photo-credit").value.trim() && !(editingEvent && editingEvent.photoCredit)) {
      showToast("Informe o cr\xE9dito da foto do evento (quem tirou / fonte).", "error");
      return;
    }
    if (!document.getElementById("pub-address").value.trim()) {
      showToast("Informe o endere\xE7o / local do evento.", "error");
      return;
    }
    /* CADASTRAR-EVENTO-19-12: conferido ANTES de cobrar credito */
    var _evVal = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
    var _evRadio = function (name) { var el = document.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ""; };
    portalEventData = {
      eventCategory: _evVal("ev-category"),
      neighborhood: _evVal("ev-neighborhood"),
      startDate: _evVal("ev-start-date"),
      startTime: _evVal("ev-start-time"),
      multiDay: _evRadio("ev-multi") === "sim",
      endDate: _evRadio("ev-multi") === "sim" ? _evVal("ev-end-date") : _evVal("ev-start-date"),
      endTime: _evVal("ev-end-time"),
      entryType: _evRadio("ev-entry") || "gratuita",
      freeUntilTime: _evRadio("ev-entry") === "gratuita-ate" ? _evVal("ev-free-until") : "",
      ticketPrice: (_evRadio("ev-entry") === "paga" || _evRadio("ev-entry") === "gratuita-ate") ? Number(_evVal("ev-ticket-price") || 0) : 0,
      program: _evVal("ev-program"),
      ageRating: _evVal("ev-age") || "Livre",
      needsRegistration: _evRadio("ev-registration") === "sim",
      ticketLink: _evVal("ev-ticket-link"),
      organizerName: _evVal("ev-organizer"),
      organizerOrg: _evVal("ev-org"),
      organizerInstagram: _evVal("ev-instagram"),
      organizerFacebook: _evVal("ev-facebook"),
      organizerWebsite: _evVal("ev-website"),
      mapsLink: _evVal("ev-maps-link"),
      showContact: Boolean(document.getElementById("ev-show-contact") && document.getElementById("ev-show-contact").checked),
      shareOtherCities: _evRadio("ev-share-cities") === "sim",
      authorizeRegion: _evRadio("ev-share-cities") === "sim",
      shareCitiesList: _evRadio("ev-share-cities") === "sim" ? window.portalSelectedCities("ev-share-city-list") : [],
      shareSocial: _evRadio("ev-share-social") === "sim",
      wantStories: _evRadio("ev-stories") === "sim",
      truthConfirmed: Boolean(document.getElementById("ev-confirm-truth") && document.getElementById("ev-confirm-truth").checked),
      publishAuthorized: Boolean(document.getElementById("ev-confirm-truth") && document.getElementById("ev-confirm-truth").checked)
    };
    if (!portalEventData.eventCategory) { showToast("Escolha a categoria do evento.", "error"); return; }
    if (!portalEventData.neighborhood) { showToast("Informe o bairro ou comunidade do evento.", "error"); return; }
    if (!portalEventData.startDate || !portalEventData.startTime || !portalEventData.endTime ||
        (portalEventData.multiDay && !portalEventData.endDate)) {
      showToast("Informe a data e o horário de início e de encerramento do evento.", "error"); return;
    }
    if (portalEventData.endDate < portalEventData.startDate) {
      showToast("A data de encerramento não pode ser antes da data de início.", "error"); return;
    }
    if (portalEventData.entryType === "paga" && !(portalEventData.ticketPrice > 0)) {
      showToast("Informe o valor do ingresso, ou marque entrada gratuita.", "error"); return;
    }
    if (portalEventData.entryType === "gratuita-ate" && !portalEventData.freeUntilTime) {
      showToast("Informe até que horas a entrada é gratuita.", "error"); return;
    }
    if (portalEventData.mapsLink && !/^https:\/\/(www\.)?(google\.[a-z.]+\/maps|maps\.google\.[a-z.]+|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(portalEventData.mapsLink)) {
      showToast("Confira o link do Google Maps: abra o local no Maps, toque em Compartilhar e cole o link aqui.", "error"); return;
    }
    if (portalEventData.organizerWebsite && !/^https?:\/\//i.test(portalEventData.organizerWebsite)) {
      showToast("Confira o site oficial: ele começa com https://", "error"); return;
    }
    if (portalEventData.ticketLink && !/^https?:\/\//i.test(portalEventData.ticketLink)) {
      showToast("Confira o link do ingresso ou da inscrição: ele começa com https://", "error"); return;
    }
    if (!portalEventData.organizerName) { showToast("Informe o nome do organizador do evento.", "error"); return; }
    if (!portalEventData.truthConfirmed) { showToast("Marque a confirmação no fim do formulário pra enviar o evento.", "error"); return; }
    portalEventMomentInfo = window.portalEventMoment({
      eventDate: portalEventData.startDate,
      endDate: portalEventData.endDate,
      startTime: portalEventData.startTime,
      endTime: portalEventData.endTime,
      eventPhase: "Anunciado"
    });
    if (!portalEventMomentInfo.hasDate || !portalEventMomentInfo.hasStart || !portalEventMomentInfo.hasEnd) {
      showToast("Informe a data, o horário de início e o de encerramento do evento.", "error");
      return;
    }
    if (portalEventMomentInfo.key === "encerrado") {
      showToast("Essa data/horário já passou. Confira a data do evento.", "error");
      return;
    }
  }
  if (type === "anuncio" && window.portalIsOwnSectionCategory(document.getElementById("pub-category").value)) {
    if (window.portalIsRecipeCategory(document.getElementById("pub-category").value)) {
      showToast("Receita fica na parte da Receita do dia, separada dos classificados.", "error");
      closeModal("publish-modal");
      const secR = document.getElementById("receita-versiculo");
      if (secR) secR.scrollIntoView({ behavior: "smooth" });
    } else {
      showToast("Evento e festa fica na Agenda de Eventos, separado dos classificados.", "error");
      openPublishModal("evento");
    }
    return;
  }
  if (type === "anuncio" && /veículo|veiculos|motos/i.test(document.getElementById("pub-category").value) && /[A-Za-z]{3}[-\s]?\d[A-Za-z0-9]\d{2}/.test(title + " " + description)) {
    showToast("Placa escondida: tire a placa do texto antes de publicar.", "error");
    return;
  }
  if (type === "anuncio" && !editingExisting) {
    const _dup = state.ads.find((a) => a.authorId === authorId && !a.concludedStatus && !isAdExpired(a) && normalizeSearchText(a.title) === normalizeSearchText(title));
    if (_dup) { showToast("Voc\xEA j\xE1 tem um an\xFAncio ativo com esse t\xEDtulo. Edite o que j\xE1 existe em Minhas Publica\xE7\xF5es.", "error"); return; }
  }
  let charge = { ok: true, exempt: true, cost: 0 };
  if (!editingExisting && !editingEvent) {
    charge = window.portalChargePublicationCredits(type, "Publicação: " + title, type + "-" + Date.now() + "-" + authorId);
    if (!charge.ok) { window.portalOpenBuyCredits(); return; }
  }
  if (type === "anuncio") {
    const chosenCat = document.getElementById("pub-category").value;
    const specificFields = collectPubSpecificFields();
    /* EMPREGO-CAMPOS-19-12: salario opcional no lugar do preco,
       sem conservacao e sem foto de produto. */
    const _isJobPub = window.portalIsJobCategory(chosenCat);
    const _salaryText = _isJobPub ? (specificFields["Sal\xE1rio (opcional)"] || "") : "";
    const _pubPriceMode = _isJobPub ? (_salaryText ? "Sal\xE1rio" : "Sal\xE1rio a combinar") : document.getElementById("pub-price-mode").value;
    const _pubPrice = _isJobPub ? window.portalJobSalaryNumber(_salaryText) : (_pubPriceMode === "Preço fixo" ? Number(document.getElementById("pub-price").value || 0) : 0); /* VALOR-SOME-19-12 */
    const _pubCondition = _isJobPub ? "N\xE3o aplic\xE1vel" : document.getElementById("pub-condition").value;
    const specificExtra = document.getElementById("pub-specific-info").value.trim();
    const durationDays = 30; /* CREDITO-SO-EVENTO-19-12: validade 30 dias */
    const editId = document.getElementById("pub-edit-id").value;
    const existing = editId ? state.ads.find((a) => a.id === editId) : null;
    if (existing && existing.concludedStatus) {
      /* VENDIDO-SEM-EDITAR-19-12 */
      showToast("Anúncio já concluído (" + existing.concludedStatus + ") não edita mais. Se quiser, apague a publicação.", "error");
      return;
    }
    if (existing && (state.isAdmin || existing.authorId === authorId)) {
      Object.assign(existing, {
        originCity, serviceCities, reachAuthorized,
        category: chosenCat,
        title,
        description,
        priceMode: _pubPriceMode,
        price: _pubPrice,
        condition: _pubCondition,
        specificFields,
        specificInfo: composeSpecificInfo(specificFields, specificExtra),
        duration: String(durationDays),
        videoUrl: document.getElementById("pub-video-url").value.trim(),
        updatedAt: Date.now()
      });
      if (photos.length && !_isJobPub) existing.photos = photos;
      if (window.portalAdHistory) window.portalAdHistory(existing, "Editado");
      if (!existing.expiresAt) existing.expiresAt = adExpiresAt(existing);
      if (state.currentParticipant) awardLegitimateXP(state.currentParticipant, state.settings.xpRules.legitimateUpdate, "Atualização legítima");
      syncAdToSupabase(existing);
      saveState();
      closeModal("publish-modal");
      e.target.reset();
      document.getElementById("pub-edit-id").value = "";
      renderAllPortalSections();
      showToast("An\xFAncio atualizado!");
      return;
    }
    state.ads.unshift({
      id: "ad-" + Date.now(),
      authorId,
      authorName,
      authorNeighborhood: state.currentParticipant ? (window.portalCleanNeighborhood ? window.portalCleanNeighborhood(state.currentParticipant.neighborhood) : state.currentParticipant.neighborhood || "") : "",
      authorAvatarUrl: state.currentParticipant ? state.currentParticipant.avatarUrl || "" : "",
      protectedPhone,
      city,
      originCity, serviceCities, reachAuthorized,
      category: chosenCat,
      title,
      description,
      priceMode: _pubPriceMode,
      price: _pubPrice,
      condition: _pubCondition,
      specificFields,
      specificInfo: composeSpecificInfo(specificFields, specificExtra),
      duration: String(durationDays),
      expiresAt: Date.now() + durationDays * 864e5,
      videoUrl: _isJobPub ? "" : document.getElementById("pub-video-url").value.trim(),
      photos: _isJobPub ? [] : photos,
      views: 0,
      likes: [],
      comments: [],
      status: initialStatus,
      creditsPaid: charge.cost || 0,
      paymentStatus: charge.exempt ? "isento" : "pago",
      history: [{ at: Date.now(), action: "Publicado", by: authorName }],
      createdAt: Date.now()
    });
    syncAdToSupabase(state.ads[0]);
  } else if (type === "evento") {
    if (photos.length && !document.getElementById("pub-photo-authorized").checked) {
      showToast("Confirme que a foto do evento \xE9 sua ou autorizada.", "error");
      return;
    }
    /* CADASTRAR-EVENTO-19-12: todos os campos da especificacao.
       Pagou o credito, libera automatico (regra da Adellia);
       admin aprova/recusa/edita/exclui na Moderacao. */
    var _evData = Object.assign({}, portalEventData || {}, {
      authorId,
      authorName,
      protectedPhone,
      organizerWhatsapp: protectedPhone,
      city,
      originCity,
      serviceCities: portalEventData && portalEventData.authorizeRegion ? ((portalEventData.shareCitiesList || []).length ? portalEventData.shareCitiesList.slice() : (state.settings.cities || []).slice()) : serviceCities,
      reachAuthorized: portalEventData && portalEventData.authorizeRegion ? true : reachAuthorized,
      title,
      description,
      address: document.getElementById("pub-address").value.trim(),
      eventDate: portalEventMomentInfo ? portalEventMomentInfo.isoDate : "",
      startDate: portalEventData ? portalEventData.startDate : "",
      endDate: portalEventData ? portalEventData.endDate : "",
      startTime: portalEventMomentInfo ? portalEventMomentInfo.startLabel : "",
      endTime: portalEventMomentInfo ? portalEventMomentInfo.endLabel : "",
      openTime: portalEventMomentInfo ? portalEventMomentInfo.dateLabel + " às " + portalEventMomentInfo.startLabel : "",
      closeTime: portalEventMomentInfo ? portalEventMomentInfo.endLabel : "",
      eventPhase: portalEventMomentInfo && portalEventMomentInfo.key === "acontecendo" ? "Acontecendo Agora" : "Próximo",
      price: portalEventData ? portalEventData.ticketPrice : 0,
      photoCredit: document.getElementById("pub-photo-credit").value.trim() || (editingEvent ? editingEvent.photoCredit || "" : ""),
      photoAuthorized: Boolean(document.getElementById("pub-photo-authorized").checked || (editingEvent && editingEvent.photoAuthorized)),
      updatedAt: Date.now()
    });
    if (photos.length) _evData.photos = photos;
    if (editingEvent) {
      Object.assign(editingEvent, _evData);
      editingEvent.cancelled = false; editingEvent.cancelledAt = null;
      /* EVENTO-ESPERA-APROVACAO-19-12: dono editou, volta pra analise */
      if (!state.isAdmin && !(state.currentParticipant && state.currentParticipant.isCEO))
        editingEvent.status = "pendente";
      syncPortalItem("evento", editingEvent);
    } else {
      state.events.unshift(Object.assign({
        id: "ev-" + Date.now(),
        photos,
        /* EVENTO-ESPERA-APROVACAO-19-12: evento espera a Adellia
           aprovar, mesmo pagando credito. Admin/CEO direto. */
        status: (state.isAdmin || (state.currentParticipant && state.currentParticipant.isCEO)) ? "aprovado" : "pendente",
        everApproved: Boolean(state.isAdmin || (state.currentParticipant && state.currentParticipant.isCEO)),
        creditCost: Number(charge.cost || 0),
        creditRefundedAt: null,
        createdAt: Date.now()
      }, _evData));
      syncPortalItem("evento", state.events[0]);
    }
  } else if (type === "gastronomia") {
    state.foodPlaces.unshift({
      id: "fd-" + Date.now(),
      authorId,
      authorName,
      city,
      originCity, serviceCities, reachAuthorized,
      title,
      description,
      address: document.getElementById("pub-address").value.trim(),
      openTime: document.getElementById("pub-open-time").value.trim() || "08:00",
      closeTime: document.getElementById("pub-close-time").value.trim() || "22:00",
      photos,
      status: initialStatus,
      createdAt: Date.now()
    });
    syncPortalItem("gastronomia", state.foodPlaces[0]);
  } else if (type === "mobilidade") {
    state.mobilityDrivers.unshift({
      id: "mob-" + Date.now(),
      authorId,
      authorName,
      authorAvatarUrl: state.currentParticipant ? state.currentParticipant.avatarUrl || "" : "",
      protectedPhone,
      city,
      originCity, serviceCities, reachAuthorized,
      title,
      description,
      ...driverData,
      status: initialStatus,
      createdAt: Date.now()
    });
    syncPortalItem("mobilidade", state.mobilityDrivers[0]);
  } else if (type === "socorro") {
    state.emergencyProviders.unshift({
      id: "emg-" + Date.now(),
      authorId,
      authorName,
      authorAvatarUrl: state.currentParticipant ? state.currentParticipant.avatarUrl || "" : "",
      protectedPhone,
      city,
      originCity, serviceCities, reachAuthorized,
      title,
      description,
      ...driverData,
      status: initialStatus,
      createdAt: Date.now()
    });
    syncPortalItem("socorro", state.emergencyProviders[0]);
  }
  if (!editingExisting && !editingEvent && type !== "evento" && state.currentParticipant) awardLegitimateXP(state.currentParticipant, state.settings.xpRules.approvedAd, "Publicação aprovada");
  saveState();
  if (state.currentParticipant && window.syncParticipantRecord) syncParticipantRecord(state.currentParticipant);
  closeModal("publish-modal");
  e.target.reset();
  renderAllPortalSections();
  showToast(type === "evento" && !editingEvent && !(state.isAdmin || (state.currentParticipant && state.currentParticipant.isCEO))
    ? "Evento enviado e está em análise! A administração do Portal vai conferir. Se não for aceito, o valor volta pra você (estorno)."
    : editingEvent ? "Evento atualizado e em análise de novo!" : charge.cost ? `Publicado! ${charge.cost} publicado. Saldo: ${Number(state.currentParticipant ? state.currentParticipant.credits || 0 : 0)}.` : "Publicado!");
};
function initRankingsAndBestOfMonthUI() {
  const catSel = document.getElementById("rk-filter-category");
  if (catSel) {
    catSel.innerHTML = `<option value="ALL">Todas as ${state.settings.categories.length} Categorias</option>` + state.settings.categories.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("");
  }
  renderPublicRankings();
  renderBestOfMonthSection();
}
window.switchRankingsModuleTab = function(tab) {
  document.getElementById("rm-panel-rankings").classList.toggle("hidden", tab !== "rankings");
  document.getElementById("rm-panel-bestmonth").classList.toggle("hidden", tab !== "best_month");
  document.getElementById("rm-subtab-rankings-btn").className = `px-4 py-2.5 rounded-xl text-xs font-bold ${tab === "rankings" ? "bg-terracotta-500 text-white" : "bg-white/15 text-white"}`;
  document.getElementById("rm-subtab-bestmonth-btn").className = `px-4 py-2.5 rounded-xl text-xs font-bold ${tab === "best_month" ? "bg-ochre-600 text-white" : "bg-white/15 text-white"}`;
};
function renderPublicRankings() {
  var _a, _b, _c, _d, _e;
  const el = document.getElementById("public-rankings-list");
  if (!el) return;
  const scope = ((_a = document.getElementById("rk-filter-scope")) == null ? void 0 : _a.value) || "city";
  const city = ((_b = document.getElementById("rk-filter-city")) == null ? void 0 : _b.value) || state.selectedCity;
  const cat = ((_c = document.getElementById("rk-filter-category")) == null ? void 0 : _c.value) || "ALL";
  const period = ((_d = document.getElementById("rk-filter-period")) == null ? void 0 : _d.value) || "geral";
  const role = ((_e = document.getElementById("rk-filter-role")) == null ? void 0 : _e.value) || "ALL";
  let list = state.participants.filter((p) => !p.isCEO && !p.emLuto && !p.naoQuerXp && p.role !== "ceo_equipe" /* SEM-XP-19-12 */ && !p.suspendedFromRanking && p.status !== "suspenso" && !p.deactivated && p.status !== "desativado");
  if (scope === "city") list = list.filter((p) => normalizeCity(p.city) === normalizeCity(city));
  if (cat !== "ALL") list = list.filter((p) => p.category === cat);
  if (role !== "ALL") list = list.filter((p) => p.role === role);
  const cutoff = period === "mensal" ? 30 * 864e5 : period === "trimestral" ? 90 * 864e5 : period === "anual" ? 365 * 864e5 : 0;
  const ranked = list.map((p) => {
    const pts = cutoff === 0 ? Number(p.xp || 0) : (p.xpHistory || []).filter((h) => Date.now() - Number(h.timestamp) <= cutoff).reduce((acc, h) => acc + Number(h.points || 0), 0);
    return { ...p, pts, lvl: computeLevelFromXP(Number(p.xp || 0)) };
  }).sort((a, b) => b.pts - a.pts);
  if (!ranked.length) {
    el.innerHTML = `<div class="p-6 rounded-2xl bg-sand-50 border border-sand-200 text-center text-xs text-charcoal-800/75">Nenhum participante ranqueado neste filtro.</div>`;
    return;
  }
  el.innerHTML = ranked.slice(0, 20).map((p, i) => `
        <div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="w-9 h-9 rounded-xl bg-charcoal-900 text-white font-display font-extrabold flex items-center justify-center text-xs">#${i + 1}</span>
            ${window.portalAvatarHTML(p.commercialName || `${p.firstName} ${p.lastName}`, p.avatarUrl, "w-10 h-10 text-xs")}
            <div>
              <strong class="text-sm">${escapeHTML(p.commercialName || `${p.firstName} ${p.lastName}`)}</strong>
              <span class="block text-[11px] text-charcoal-800/75">${escapeHTML(p.city)} \u2022 ${escapeHTML(p.lvl.name)}</span>
            </div>
          </div>
          <span class="font-display font-extrabold text-terracotta-600 text-sm">${window.portalFormatXP(p.pts)} XP</span>
        </div>
      `).join("");
}
function renderBestOfMonthSection() {
  const refEl = document.getElementById("bm-current-reference-label");
  if (refEl) refEl.textContent = state.bestOfMonth.referenceMonth;
  const wGrid = document.getElementById("best-of-month-winners-grid");
  const cGrid = document.getElementById("best-of-month-criteria-grid");
  if (wGrid) {
    wGrid.innerHTML = BEST_OF_MONTH_CATEGORIES.map((cat) => {
      var _a;
      const win = (_a = state.bestOfMonth.winners) == null ? void 0 : _a[cat.key];
      return `
            <div class="p-4 rounded-2xl border ${win ? "border-ochre-500 bg-sand-100" : "border-sand-200 bg-sand-50"} space-y-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${win ? "bg-ochre-600 text-white" : "bg-sand-200 text-charcoal-800"}">${win ? "Vencedor" : "Em apura\xE7\xE3o"}</span>
              <h4 class="font-display font-bold text-sm">${escapeHTML(cat.title)}</h4>
              <p class="text-xs font-bold text-terracotta-600">${win ? escapeHTML(win.participantName) : "Aguardando apura\xE7\xE3o"}</p>
            </div>
          `;
    }).join("");
  }
  if (cGrid) {
    cGrid.innerHTML = BEST_OF_MONTH_CATEGORIES.map((cat) => `
          <div class="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-1 text-xs">
            <h5 class="font-display font-bold text-charcoal-900">${escapeHTML(cat.title)}</h5>
            <ul class="list-disc pl-4 space-y-1 text-[11px] text-charcoal-800/80">
              ${cat.criteria.map((c) => `<li>${escapeHTML(c)}</li>`).join("")}
            </ul>
          </div>
        `).join("");
  }
}
window.switchAwardTab = function(tab) {
  state.activeAwardTab = tab;
  document.querySelectorAll(".award-tab-btn").forEach((b) => {
    var _a;
    const isCur = (_a = b.getAttribute("onclick")) == null ? void 0 : _a.includes(`'${tab}'`);
    b.className = `award-tab-btn px-3.5 py-2 rounded-xl ${isCur ? "bg-white text-charcoal-900" : "bg-white/15 text-white"}`;
  });
  renderAwardSection();
};
function renderAwardSection() {
  const box = document.getElementById("award-tab-content");
  if (!box) return;
  const aw = state.awardData;
  if (state.activeAwardTab === "categorias") {
    box.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">${aw.categories.map((c) => `<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><h4 class="font-display font-bold text-sm">${escapeHTML(c)}</h4><p class="text-[11px] text-charcoal-800/75 mt-1">${escapeHTML(aw.edition)}</p></div>`).join("")}</div>`;
  } else if (state.activeAwardTab === "inscricoes" && !awardInscriptionsOpen()) {
    box.innerHTML = `
          <div class="max-w-xl space-y-3 text-xs">
            <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-2">
              <strong class="font-display text-sm">Inscri\xE7\xF5es ainda n\xE3o abertas</strong>
              <p>O regulamento do Pr\xEAmio PORTAL BR-367 ainda est\xE1 em defini\xE7\xE3o (categorias, cronograma, crit\xE9rios, jurados e vota\xE7\xE3o). Enquanto ele n\xE3o for publicado, esta \xE1rea \xE9 s\xF3 apresenta\xE7\xE3o informativa: <strong>nenhuma inscri\xE7\xE3o e nenhum voto s\xE3o coletados</strong>.</p>
              <p>Quando o regulamento final sair, a abertura das inscri\xE7\xF5es ser\xE1 anunciada aqui no Portal.</p>
            </div>
            <p class="text-charcoal-800/75">Categorias previstas: ${aw.categories.map((c) => escapeHTML(c)).join(" \u2022 ")} (${escapeHTML(aw.edition)}).</p>
          </div>
        `;
  } else if (state.activeAwardTab === "inscricoes") {
    box.innerHTML = `
          <form autocomplete="off" onsubmit="submitAwardInscription(event)" class="max-w-xl space-y-3 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="aw-ins-name" required placeholder="Nome ou Empresa *" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />
              <select autocomplete="off" id="aw-ins-city" class="city-dropdown-target px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl font-semibold">${state.settings.cities.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("")}</select>
            </div>
            <select autocomplete="off" id="aw-ins-cat" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl">${aw.categories.map((c) => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join("")}</select>
            <textarea data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" id="aw-ins-case" required rows="3" placeholder="Justificativa / hist\xF3rico..." class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl"></textarea>
            <button type="submit" class="px-5 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Enviar Inscri\xE7\xE3o</button>
          </form>
        `;
  } else if (state.activeAwardTab === "votacao") {
    box.innerHTML = `<div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs"><div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><strong>Vota\xE7\xE3o:</strong> ${aw.votingEnabled ? "Aberta" : "Aguardando abertura oficial"}</div><div class="p-4 rounded-2xl bg-sand-50 border border-sand-200"><strong>Jurados:</strong> ${aw.jurors.length} cadastrados</div></div>`;
  } else if (state.activeAwardTab === "vencedores") {
    box.innerHTML = `<div class="space-y-2 text-xs">${aw.winners.length ? aw.winners.map((w) => `<div class="p-3.5 rounded-2xl bg-sand-100 border border-ochre-500"><strong>${escapeHTML(w.name)}</strong> \u2014 ${escapeHTML(w.category)} (${escapeHTML(w.city)}) \u2022 Certificado: ${escapeHTML(w.certCode)}</div>`).join("") : `<p class="text-charcoal-800/75">Vencedores e certificados ser\xE3o exibidos ap\xF3s a apura\xE7\xE3o.</p>`}</div>`;
  } else {
    box.innerHTML = `<div class="space-y-3 text-xs"><p>${escapeHTML(aw.regulations)}</p><div class="space-y-1.5">${aw.history.map((h) => `<div class="p-3 rounded-xl bg-sand-50 border border-sand-200"><strong>${escapeHTML(h.year)}:</strong> ${escapeHTML(h.status)}</div>`).join("")}</div></div>`;
  }
}
window.submitAwardInscription = function(e) {
  e.preventDefault();
  if (!awardInscriptionsOpen()) {
    showToast("Inscri\xE7\xF5es do Pr\xEAmio ainda n\xE3o abertas \u2014 regulamento em defini\xE7\xE3o.", "error");
    return;
  }
  state.awardData.inscriptions.unshift({
    id: "ins-" + Date.now(),
    name: document.getElementById("aw-ins-name").value.trim(),
    city: document.getElementById("aw-ins-city").value,
    category: document.getElementById("aw-ins-cat").value,
    caseText: document.getElementById("aw-ins-case").value.trim(),
    status: "pendente",
    createdAt: Date.now()
  });
  saveState();
  e.target.reset();
  showToast("Inscri\xE7\xE3o enviada!");
};
function renderPricingAndCommercialSection() { /* VALORES-XP-19-12 */
  var av = document.getElementById("pricing-avulsos-grid");
  if (av) av.innerHTML = '<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-1"><strong>Grátis</strong><p>Anúncio de produto, vaga de emprego e story não pagam. Anúncio vale 30 dias e renovar é grátis.</p></div>'
    + '<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-1"><strong>Evento — R$ 89,90 por evento</strong><p>Fica em análise; se não for aceito, o valor volta (estorno).</p></div>'
    + '<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-1"><strong>Táxi — R$ 59,90/mês</strong><p>Táxi, Uber e moto-táxi que levam pessoa, fixo por mês.</p></div>'
    + '<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-1"><strong>Socorro — R$ 45,90/mês</strong><p>Guincho, mecânico, borracheiro e chaveiro, fixo por mês.</p></div>';
  ["pricing-annual-packs-box", "pricing-commercial-tiers-box"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = id === "pricing-commercial-tiers-box"
      ? '<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 text-xs space-y-1"><strong>Guia de comércios</strong><p>Por enquanto fica sem valor definido. Daqui a 3 meses, o serviço pode passar a ser cobrado para ajudar a pagar a hospedagem do site, com aviso antes e valor divulgado pela administração. Sem crédito por enquanto.</p></div>' : "";
  });
  var cp = document.getElementById("credit-packages-public-grid");
  if (cp && !document.getElementById("portal-valores-explicados")) cp.innerHTML = "";
  renderPricingCompareBox();
}
window.submitSupportTicket = async function(e) {
  var _a, _b;
  e.preventDefault();
  const subject = document.getElementById("ticket-subject").value;
  const requester = document.getElementById("ticket-requester").value.trim();
  const description = document.getElementById("ticket-description").value.trim();
  const files = await readFilesAsCompressedDataURLs(document.getElementById("ticket-image-file").files, 1);
  const ticket = {
    id: "BR367-" + Math.floor(1e4 + Math.random() * 9e4),
    subject,
    requester,
    description,
    attachmentUrl: ((_a = files[0]) == null ? void 0 : _a.url) || "",
    city: state.selectedCity,
    priority: ((_b = document.getElementById("ticket-priority")) == null ? void 0 : _b.value) || "Normal",
    participantId: state.currentParticipant ? state.currentParticipant.id : null,
    status: "Recebido",
    messages: [{ sender: requester, text: description, timestamp: Date.now() }],
    rating: null,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  state.tickets.unshift(ticket);
  rememberMyTicket(ticket.id);
  saveState();
  if (window.syncPortalItem) syncPortalItem("chamado", ticket);
  e.target.reset();
  renderPublicTickets();
  if (state.isAdmin) renderAdminCentralModule();
  showToast(`Chamado ${ticket.id} aberto!`);
};
function renderPublicTickets() {
  const box = document.getElementById("public-tickets-list");
  if (!box) return;
  const mine = visibleTickets();
  if (!mine.length) {
    box.innerHTML = `<div class="p-5 rounded-2xl bg-sand-50 border border-sand-200 text-xs text-charcoal-800/75">Nenhum chamado seu por aqui ainda. Abra um chamado ao lado e acompanhe a resposta nesta lista.</div>`;
    return;
  }
  box.innerHTML = mine.map((t) => ticketCardHTML(t, false)).join("");
}
window.switchInstitutionalTab = function(tab) {
  /* ABRE-FECHA-18-12: tocou na aba aberta, fecha; de novo, abre. */
  const mesma = state.activeInstitutionalTab === tab && window.__portalInstOpen !== false;
  window.__portalInstOpen = mesma ? false : true;
  state.activeInstitutionalTab = tab;
  document.querySelectorAll(".inst-tab-btn").forEach((b) => {
    const ativa = b.dataset.itab === tab && window.__portalInstOpen;
    b.className = `inst-tab-btn px-3 py-2 rounded-xl ${ativa ? "bg-terracotta-500 text-white" : "bg-sand-100 text-charcoal-800"}`;
    b.setAttribute("aria-expanded", ativa ? "true" : "false");
  });
  renderInstitutionalSection();
};
function renderInstitutionalSection() {
  const body = document.getElementById("institutional-tab-body");
  if (!body) return;
  if (window.__portalInstOpen === false) { /* ABRE-FECHA-18-12 */
    body.classList.add("hidden");
    return;
  }
  body.classList.remove("hidden");
  const t = state.activeInstitutionalTab;
  const li = state.legalInfo || {};
  const H = (x) => `<h3 class="font-display font-extrabold text-base text-charcoal-900 pt-2">${x}</h3>`;
  const P = (x) => `<p>${x}</p>`;
  const UL = (items) => `<ul class="list-disc pl-5 space-y-1">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
  if (t === "sobre") {
    body.innerHTML = H("Sobre o Portal BR-367") + P("O <strong>Portal BR-367</strong> conecta as 55 cidades do Vale do Jequitinhonha: classificados, empregos, empresas, eventos, gastronomia, transporte e socorro, tudo organizado por cidade. Sem an\xFAncios fict\xEDcios: o que aparece aqui foi publicado por pessoas e empresas de verdade, ou \xE9 conte\xFAdo p\xFAblico do Portal.") + H("Como funciona") + UL([
      "Ver, curtir, compartilhar e seguir \xE9 <strong>gr\xE1tis</strong>.",
      "Anúncio de produto, vaga de emprego e story são <strong>grátis</strong>; anúncio vale 30 dias e a renovação não paga. <strong>Sem crédito por enquanto.</strong> Evento é <strong>R$ 89,90 por evento</strong> e fica em análise até a administração aprovar; se não for aceito, o valor pago volta (estorno). Táxi/Uber/moto-táxi é <strong>R$ 59,90 por mês</strong> e socorro de veículo é <strong>R$ 45,90 por mês</strong>. A administração intervém em publicação errada, denúncia ou direito autoral.",
      "Pessoa comum publica na cidade selecionada. Empresa pode, com autorização, aparecer nas cidades onde atende, sem anúncio duplicado.",
      "A conta da CEO/Equipe n\xE3o ganha XP e n\xE3o entra no ranking nem no guia de empresas."
    ]) + H("An\xFAncios s\xE3o de terceiros \u2014 negocie com seguran\xE7a") + P("Os an\xFAncios, produtos, servi\xE7os e pre\xE7os s\xE3o de responsabilidade de quem anuncia. O Portal n\xE3o vende os produtos anunciados, n\xE3o recebe o pagamento da negocia\xE7\xE3o entre comprador e vendedor e n\xE3o garante entrega. Para negociar com seguran\xE7a:") + UL([
      "Desconfie de pre\xE7o muito abaixo do normal e de pressa para fechar.",
      "Nunca pague adiantado para desconhecido sem conferir o produto ou servi\xE7o. Prefira encontrar em local movimentado e conferir antes de pagar.",
      "N\xE3o passe c\xF3digo de confirma\xE7\xE3o, senha ou dados do banco para ningu\xE9m. O Portal nunca pede isso.",
      "Confira nome, cidade e reputa\xE7\xE3o de quem anuncia e guarde a conversa.",
      "Viu algo errado ou golpe? Use o bot\xE3o <strong>Denunciar</strong> ou abra um chamado na Central de Ajuda."
    ]) + H("Contato oficial") + P("Fale com o Portal pelo bot\xE3o de WhatsApp oficial do site ou pela Central de Ajuda. Em emerg\xEAncia, ligue direto para os n\xFAmeros oficiais: 190 (Pol\xEDcia Militar), 192 (SAMU), 193 (Bombeiros) e 199 (Defesa Civil). O Portal n\xE3o \xE9 central de emerg\xEAncia.");
  } else if (t === "faq") {
    body.innerHTML = H("Perguntas Frequentes") + P("<strong>Compradores pagam?</strong> N\xE3o. Ver an\xFAncios, curtir, compartilhar e seguir s\xE3o gr\xE1tis.") + P("<strong>H\xE1 comiss\xE3o obrigat\xF3ria na venda?</strong> N\xE3o. Contribui\xE7\xF5es volunt\xE1rias s\xE3o opcionais.") + P("<strong>O que é pago?</strong> Anúncio de produto, vaga de emprego e story são <strong>grátis</strong>; anúncio vale 30 dias e a renovação não paga. <strong>Sem crédito por enquanto.</strong> Evento é <strong>R$ 89,90 por evento</strong> e fica em análise até a administração aprovar; se não for aceito, o valor pago volta (estorno). Táxi/Uber/moto-táxi é <strong>R$ 59,90 por mês</strong> e socorro de veículo é <strong>R$ 45,90 por mês</strong>.") + P("<strong>Posso anunciar em várias cidades?</strong> Pessoa comum publica só na cidade selecionada: você quer publicar em outra cidade? Entre na cidade desejada para anunciar. Empresa cadastra as cidades onde atende e, autorizando, aparece nelas sem anúncio duplicado.") + P("<strong>Como denuncio um an\xFAncio?</strong> Pelo bot\xE3o Denunciar no conte\xFAdo ou pela Central de Ajuda, assunto Den\xFAncia ou modera\xE7\xE3o.") + P("<strong>Como excluo minha conta e meus dados?</strong> Em Minha Conta, bot\xE3o Excluir conta. O pedido cai pra administra\xE7\xE3o do Portal aprovar e a conta s\xF3 \xE9 exclu\xEDda depois da aprova\xE7\xE3o. Tamb\xE9m pode pedir pela Central de Ajuda, assunto Privacidade e LGPD. <strong>Posso desativar minha conta?</strong> Pode: em Minha Conta, botão Desativar conta. Seu perfil some do Portal e suas publicações pausam. Pra voltar, entre de novo com e-mail, usuário ou WhatsApp e senha e reative — volta tudo. <strong>E o evento?</strong> Evento cadastrado fica em análise até a administração aprovar. Se não for aceito, o valor pago volta pra você (estorno).");
  } else if (t === "termos") {
    body.innerHTML = H(`Termos de Uso (${escapeHTML(li.termsVersion || "vers\xE3o atual")})`) + P("Ao criar conta ou publicar no Portal BR-367, voc\xEA aceita estes Termos. Se n\xE3o concordar, n\xE3o use a \xE1rea de publica\xE7\xE3o.") + H("1. O que \xE9 o Portal") + P("O Portal BR-367 \xE9 uma vitrine regional das 55 cidades do Vale do Jequitinhonha. Quem anuncia \xE9 respons\xE1vel pelo que publica, pelo pre\xE7o, pela entrega e pelo atendimento. O Portal n\xE3o \xE9 parte da negocia\xE7\xE3o entre comprador e vendedor.") + H("2. Conta") + UL([
      "Use dados verdadeiros e mantenha sua senha em segredo. A conta \xE9 pessoal.",
      "Pessoa comum publica na cidade selecionada; empresa autorizada aparece nas cidades onde atende. Contas falsas, duplicadas para burlar regras ou usadas para golpe podem ser suspensas ou exclu\xEDdas.",
      "Menores de idade s\xF3 devem usar com conhecimento e autoriza\xE7\xE3o do respons\xE1vel."
    ]) + H("3. O que \xE9 gr\xE1tis e o que \xE9 pago") + P("Ver, curtir, compartilhar e seguir é grátis. Anúncio de produto, vaga de emprego e story são <strong>grátis</strong>; anúncio vale 30 dias e a renovação não paga. <strong>Sem crédito por enquanto.</strong> Evento é <strong>R$ 89,90 por evento</strong> e fica em análise até a administração aprovar; se não for aceito, o valor pago volta (estorno). Táxi/Uber/moto-táxi é <strong>R$ 59,90 por mês</strong> e socorro de veículo é <strong>R$ 45,90 por mês</strong>. Aparecer no guia de empresas é pago à parte. A administração pode intervir em publicação errada, denúncia ou direito autoral.") + H("Regras de Publica\xE7\xE3o") + UL([
      "Proibido: conte\xFAdo il\xEDcito, golpe, spam, duplica\xE7\xE3o abusiva, produto proibido por lei, e exposi\xE7\xE3o p\xFAblica indevida de telefone ou dados de terceiros.",
      "Use foto e texto seus ou com autoriza\xE7\xE3o. N\xE3o copie foto, marca ou texto de outra pessoa sem permiss\xE3o.",
      "Nas postagens (an\xFAncio, story, evento, gastronomia e demais) \xE9 proibido foto de rosto/selfie: s\xF3 foto do produto, do servi\xE7o ou do neg\xF3cio. Foto da pessoa \xE9 s\xF3 na foto de perfil. Postagem com foto de rosto pode ser recusada ou removida na modera\xE7\xE3o.",
      "Pre\xE7o, medida, estado do produto e disponibilidade devem ser verdadeiros e atualizados.",
      "Nada de discurso de \xF3dio, amea\xE7a, ass\xE9dio ou conte\xFAdo sexual envolvendo menores \u2014 isso \xE9 removido e pode ser comunicado \xE0s autoridades.",
      "Transporte e socorro: informe \xE1rea atendida, hor\xE1rio e tipo de servi\xE7o verdadeiros. O Portal n\xE3o \xE9 central de emerg\xEAncia."
    ]) + H("Pol\xEDtica de remo\xE7\xE3o de conte\xFAdo") + P("Conte\xFAdo denunciado ou que quebre estas regras pode ser pausado, removido ou ter a conta suspensa, com registro do motivo na modera\xE7\xE3o. Em caso grave ou ilegal, a remo\xE7\xE3o pode ser imediata, sem aviso pr\xE9vio. Quem teve conte\xFAdo removido pode contestar pela Central de Ajuda, assunto Den\xFAncia ou modera\xE7\xE3o, explicando o caso. Conte\xFAdo removido por decis\xE3o final n\xE3o volta automaticamente; uma nova publica\xE7\xE3o precisa seguir as regras vigentes.") + H("4. Responsabilidades") + P("O Portal trabalha para manter o site no ar e as informa\xE7\xF5es organizadas, mas n\xE3o garante venda, entrega, qualidade de produto ou servi\xE7o de terceiros, nem disponibilidade sem interrup\xE7\xE3o. Negocie com seguran\xE7a, como explicado na aba Sobre.") + H("5. Mudan\xE7as nestes Termos") + P("Estes Termos podem ser atualizados. A vers\xE3o vigente fica nesta aba, e o aceite no cadastro registra vers\xE3o e data. Mudan\xE7a importante ser\xE1 avisada no site.");
  } else if (t === "privacidade") {
    body.innerHTML = H("Pol\xEDtica de Privacidade e LGPD") + P(`<strong>Respons\xE1vel pelo Portal BR-367:</strong> Adellia Pinheiro Sena, de Turmalina-MG. O Portal \xE9 tocado por pessoa f\xEDsica, sem CNPJ. <strong>Encarregada pelos dados</strong> (a pessoa que cuida das informa\xE7\xF5es de quem usa o site): Adellia Pinheiro Sena. Para falar de privacidade, use a <strong>Central de Ajuda</strong> do site, assunto <strong>Privacidade e LGPD</strong>, ou o WhatsApp <strong>(38) 99940-1269</strong>.`) + H("Quais dados coletamos") + UL([
      "Cadastro: nome, WhatsApp, cidade, bairro, gênero (pra saber qual é o maior público, nunca público), tipo de conta e senha guardada com prote\xE7\xE3o (nunca do jeito que voc\xEA digitou).",
      "Perfil e publica\xE7\xF5es: nome comercial, categoria, descri\xE7\xE3o, fotos e o conte\xFAdo que voc\xEA publica.",
      "Uso do site: cidade escolhida, curtidas, seguidores, chamados de ajuda, den\xFAncias e registros de pagamento necess\xE1rios para liberar o que foi contratado.",
      "N\xE3o CPF não pedimos. A data de nascimento pedimos no cadastro, mas a data inteira não fica guardada. Guardamos só o dia e o mês, e seu aniversário só aparece no Portal se você marcar a caixinha pedindo isso, sem idade. Menor de 18 anos não aparece."
    ]) + H("Para que usamos (finalidade e base legal)") + UL([
      "Criar e manter sua conta e mostrar suas publica\xE7\xF5es na sua cidade \u2014 execu\xE7\xE3o do servi\xE7o que voc\xEA contratou ou pediu.",
      "Liberar evento pago e cuidar dos pagamentos \u2014 execu\xE7\xE3o de contrato e obriga\xE7\xE3o legal/fiscal quando houver.",
      "Seguran\xE7a, modera\xE7\xE3o, den\xFAncia e preven\xE7\xE3o de golpe \u2014 interesse leg\xEDtimo e cumprimento de obriga\xE7\xE3o legal.",
      "Mensagens promocionais no WhatsApp \u2014 s\xF3 com o seu consentimento, que voc\xEA pode retirar na sua conta."
    ]) + H("Com quem compartilhamos") + P("Usamos servi\xE7os de terceiros s\xF3 para o Portal funcionar: hospedagem do site (Vercel), banco de dados das publica\xE7\xF5es e contas (Supabase) e meio de pagamento (InfinitePay). Seu WhatsApp s\xF3 aparece publicamente se voc\xEA marcar essa op\xE7\xE3o no perfil, ou quando voc\xEA mesmo inicia contato. N\xE3o vendemos dados pessoais.") + H("Cookies e armazenamento no aparelho") + P("O Portal n\xE3o usa cookie pr\xF3prio de rastreamento. Para funcionar, ele guarda no seu navegador a sua sess\xE3o, a cidade escolhida e prefer\xEAncias (armazenamento local). Apagar os dados do navegador encerra a sess\xE3o neste aparelho. Servi\xE7os externos carregados pela p\xE1gina, como fontes e \xEDcones, podem registrar acesso conforme as pol\xEDticas deles.") + H("Por quanto tempo guardamos (reten\xE7\xE3o e descarte)") + P("Guardamos os dados enquanto a conta estiver ativa e pelo tempo necess\xE1rio para cumprir obriga\xE7\xE3o legal, resolver disputa ou prevenir fraude. Story sai da vitrine ap\xF3s 24 horas e an\xFAncio vale 30 dias, com renova\xE7\xE3o gr\xE1tis \u2014 isso \xE9 vitrine; o registro pode ficar guardado pelo per\xEDodo necess\xE1rio \xE0s finalidades acima. Prazos fechados de reten\xE7\xE3o por tipo de dado ainda est\xE3o em defini\xE7\xE3o pela controladora. Quando o dado n\xE3o for mais necess\xE1rio, ele \xE9 exclu\xEDdo ou anonimizado.") + H("Seus direitos") + P("Pela LGPD, voc\xEA pode pedir: confirma\xE7\xE3o e acesso aos seus dados, corre\xE7\xE3o, exclus\xE3o, anonimiza\xE7\xE3o ou bloqueio de dado desnecess\xE1rio, portabilidade quando aplic\xE1vel, informa\xE7\xE3o sobre compartilhamentos e retirada do consentimento. Para exercer, abra um chamado na Central de Ajuda, assunto Privacidade e LGPD, ou exclua a conta em Minha Conta. Podemos pedir uma confirma\xE7\xE3o simples de identidade para n\xE3o entregar dado \xE0 pessoa errada.") + H("Seguran\xE7a e incidente") + P("Usamos conex\xE3o segura (HTTPS), senha embaralhada e acesso administrativo restrito. Nenhum sistema \xE9 100% seguro: se houver incidente com dados pessoais, a controladora vai identificar, conter, registrar e avaliar o caso, e comunicar as pessoas afetadas e a autoridade quando a lei exigir. Nunca passe senha ou c\xF3digo de confirma\xE7\xE3o para ningu\xE9m \u2014 o Portal n\xE3o pede isso.");
  } else if (t === "tutoriais") {
    body.innerHTML = H("Tutoriais r\xE1pidos") + H("1. Escolher a cidade") + P("Toque no nome da cidade no topo do site e escolha a sua. O conte\xFAdo muda para aquela cidade: an\xFAncios, eventos, empresas e clima.") + H("2. Criar conta") + P("Toque em Entrar / Cadastrar, preencha nome, WhatsApp com DDD, cidade, bairro e uma senha com pelo menos 8 caracteres, com letra e n\xFAmero. Aceite os Termos e confirme. Guarde a senha: ela \xE9 sua chave de entrada.") + H("3. Anunciar") + P("Entre na conta, toque em Anunciar, escolha a categoria, coloque foto, t\xEDtulo, descri\xE7\xE3o e pre\xE7o verdadeiros. An\xFAncio de produto e vaga s\xE3o gr\xE1tis, valem 30 dias e a renova\xE7\xE3o \xE9 gr\xE1tis; cr\xE9dito \xE9 s\xF3 pra evento. Voc\xEA anuncia na sua cidade principal. Depois acompanhe, edite, pause ou renove em Minha Conta, Meus An\xFAncios.") + H("4. Encontrar servi\xE7os") + P("Escolha a cidade, use a busca ou as categorias, e abra Empresas, Gastronomia, Transporte ou Socorro. Confira \xE1rea atendida e hor\xE1rio, e confirme pre\xE7o e disponibilidade direto com o prestador. Em emerg\xEAncia, ligue 190, 192, 193 ou 199.") + H("5. Denunciar") + P("Viu an\xFAncio errado, golpe ou conte\xFAdo proibido? Toque em Denunciar no conte\xFAdo ou abra um chamado na Central de Ajuda, assunto Den\xFAncia ou modera\xE7\xE3o, contando o que aconteceu. A administra\xE7\xE3o analisa e pode pausar ou remover o conte\xFAdo.");
  } else {
    body.innerHTML = H("Contratos & Dados Legais") + P(`<strong>Marca comercial:</strong> ${escapeHTML(li.brandName || "PORTAL BR-367")}`) + P(`<strong>Raz\xE3o social / Controladora:</strong> ${li.corporateName ? escapeHTML(li.corporateName) : "Adellia Pinheiro Sena"}`) + P(`<strong>CNPJ:</strong> ${li.cnpj ? escapeHTML(li.cnpj) : "n\xE3o tem \u2014 o Portal \xE9 tocado por pessoa f\xEDsica"}`) + P(`<strong>Cidade:</strong> ${li.address ? escapeHTML(li.address) : "Turmalina-MG"}`) + P(`<strong>Encarregada pelos dados:</strong> ${li.legalRepresentative ? escapeHTML(li.legalRepresentative) : "Adellia Pinheiro Sena"}`) + P("<strong>Contato:</strong> WhatsApp (38) 99940-1269 ou a Central de Ajuda do site.");
  }
}
window.toggleWhatsAppMenu = function(force) {
  const m = document.getElementById("whatsapp-quick-menu");
  if (!m) return;
  if (typeof force === "boolean") m.classList.toggle("hidden", !force);
  else m.classList.toggle("hidden");
};
window.openWhatsAppMenu = function() {
  toggleWhatsAppMenu(true);
};
window.openWhatsAppWithSubject = function(subjectText) {
  toggleWhatsAppMenu(false);
  const url = `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(subjectText)}`;
  window.open(url, "_blank", "noopener");
};
const ADMIN_SIDEBAR_MODULES = [
  { id: "relatorios", label: "Vis\xE3o Geral & Relat\xF3rios", icon: "fa-chart-pie" },
  { id: "usuarios", label: "Usu\xE1rios & Participantes", icon: "fa-users" },
  { id: "cidades", label: "Cidades & Fotos (55)", icon: "fa-city" },
  { id: "moderacao", label: "Modera\xE7\xE3o & Den\xFAncias", icon: "fa-shield-halved" },
  { id: "anuncios", label: "An\xFAncios, Eventos & Locais", icon: "fa-bullhorn" },
  { id: "stories", label: "Stories & M\xEDdia", icon: "fa-clapperboard" },
  { id: "planos", label: "Valores antigos (fora da vitrine)", icon: "fa-tags" },
  { id: "pagamentos", label: "Pagamentos & InfinitePay", icon: "fa-credit-card" },
  { id: "carteira_recarga", label: "Pagamentos", icon: "fa-wallet" },
  { id: "xp_rankings", label: "XP, Rankings & Melhor do M\xEAs", icon: "fa-trophy" },
  { id: "premio", label: "Pr\xEAmio PORTAL BR-367", icon: "fa-award" },
  { id: "chamados", label: "Central de Ajuda & Chamados", icon: "fa-headset" },
  { id: "feedback", label: "Feedback / Coment\xE1rios", icon: "fa-comments" }, /* FEEDBACK-19-12 */
  { id: "institucional_legal", label: "Institucional, LGPD & Contratos", icon: "fa-file-contract" },
  { id: "configuracoes", label: "Configura\xE7\xF5es Globais", icon: "fa-sliders" }
];
window.openAdminGate = function() {
  if (state.isAdmin) {
    openModal("admin-central-modal");
    renderAdminCentral();
  } else {
    closeModal("admin-central-modal");
    var campoSenha = document.getElementById("admin-pass-input");
    if (campoSenha) campoSenha.value = "";
    openModal("admin-login-modal");
  }
};
window.handleAdminLogin = async function(e) {
  e.preventDefault();
  const email = document.getElementById("admin-email-input").value.trim().toLowerCase();
  const pass = document.getElementById("admin-pass-input").value; /* REVISAO-TEXTOS-20-12: senha do jeito que foi digitada */
  const adminLockMin = portalLoginLock("admin");
  if (adminLockMin) {
    showToast(`Muitas tentativas. Aguarde ${adminLockMin} min e tente de novo.`, "error");
    return;
  }
  if (email !== ADMIN_AUTHORIZED_EMAIL) {
    portalLoginFail("admin");
    showToast("Acesso administrativo restrito.", "error");
    return;
  }
  const hashBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pass));
  const hash = Array.from(new Uint8Array(hashBuf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  if (hash !== "8ab2c69bcb0e77847c9ba741fbcb9b7d4fa0cc4045628ec6c45300b936dea3b6") {
    portalLoginFail("admin");
    document.getElementById("admin-pass-input").value = "";
    showToast("Senha incorreta.", "error");
    return;
  }
  document.getElementById("admin-pass-input").value = "";
  state.isAdmin = true;
  let ceo = state.participants.find((item) => item.isCEO);
  if (!ceo) {
    ceo = { id: "ceo-adellia", firstName: "Administradora", lastName: "", commercialName: "Administradora", city: state.selectedCity, role: "parceiro", plan: "CEO", xp: 0, xpHistory: [], credits: 0, followers: [], verified: true, status: "ativo", isCEO: true, createdAt: Date.now() };
    state.participants.push(ceo);
  }
  state.currentParticipant = ceo;
  saveState();
  updateParticipantTopbarUI();
  /* REVISAO-TEXTOS-20-12: nao guarda sessao destrancada no aparelho */
  try {
    localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION");
    localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION_AT");
  } catch (e) {}
  updateAdminHeaderLabels();
  closeModal("admin-login-modal");
  openModal("admin-central-modal");
  renderAdminCentral();
  showToast("Painel Administrativo Central liberado!");
};
window.logoutAdmin = function() {
  var _a;
  state.isAdmin = false;
  localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION");
  localStorage.removeItem("PORTAL_BR367_ADMIN_SESSION_AT");
  if (((_a = state.currentParticipant) == null ? void 0 : _a.isCEO) && !localStorage.getItem("PORTAL_BR367_USER_ID")) state.currentParticipant = null;
  updateParticipantTopbarUI();
  updateAdminHeaderLabels();
  var wsAdmin = document.getElementById("admin-central-workspace");
  if (wsAdmin) wsAdmin.innerHTML = "";
  var navAdmin = document.getElementById("admin-sidebar-nav");
  if (navAdmin) navAdmin.innerHTML = "";
  closeModal("admin-central-modal");
  showToast("Sess\xE3o administrativa encerrada.");
};
function updateAdminHeaderLabels() {
  const lbl = document.getElementById("header-admin-status-label");
  const topLbl = document.getElementById("topbar-admin-quick-label");
  if (lbl) lbl.textContent = state.isAdmin ? "ADM ativo" : "ADM";
  if (topLbl) topLbl.textContent = state.isAdmin ? "Painel Admin" : "Admin";
}
function renderAdminCentral() {
  if (!state.isAdmin) { openAdminGate(); return; }
  const nav = document.getElementById("admin-sidebar-nav");
  if (nav) {
    nav.innerHTML = ADMIN_SIDEBAR_MODULES.map((m) => `
          <button type="button" onclick="selectAdminModule('${m.id}')" class="w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 whitespace-nowrap transition ${state.activeAdminModule === m.id ? "bg-terracotta-500 text-white shadow" : "bg-sand-50 text-charcoal-900 hover:bg-sand-200"}">
            <i class="fa-solid ${m.icon} w-4 text-center"></i>
            <span>${escapeHTML(m.label)}</span>
          </button>
        `).join("");
  }
  renderAdminCentralModule();
}
window.selectAdminModule = function(modId) {
  if (!state.isAdmin) { openAdminGate(); return; }
  state.activeAdminModule = modId;
  renderAdminCentral();
};
function getAdminFilters() {
  var _a, _b, _c, _d;
  return {
    city: ((_a = document.getElementById("admin-global-city-filter")) == null ? void 0 : _a.value) || "ALL",
    role: ((_b = document.getElementById("admin-global-role-filter")) == null ? void 0 : _b.value) || "ALL",
    status: ((_c = document.getElementById("admin-global-status-filter")) == null ? void 0 : _c.value) || "ALL",
    q: (((_d = document.getElementById("admin-global-search")) == null ? void 0 : _d.value) || "").trim().toLowerCase()
  };
}
function renderAdminCentralModule() {
  const ws = document.getElementById("admin-central-workspace");
  if (!ws || !state.isAdmin) return;
  const f = getAdminFilters();
  const mod = state.activeAdminModule;
  if (mod === "relatorios") {
    const publicoGenero = { feminino: 0, masculino: 0, naoInformado: 0 }; /* GENERO-CADASTRO-19-12 */
    state.participants.forEach((pp) => { if (window.portalIsCeo && window.portalIsCeo(pp)) return; if (pp.gender === "feminino") publicoGenero.feminino++; else if (pp.gender === "masculino") publicoGenero.masculino++; else publicoGenero.naoInformado++; });
    const maiorPublico = publicoGenero.feminino === 0 && publicoGenero.masculino === 0 ? "Ainda ninguém informou o gênero." : publicoGenero.feminino === publicoGenero.masculino ? "Empate: feminino e masculino têm o mesmo tanto." : "Maior público: " + (publicoGenero.feminino > publicoGenero.masculino ? "feminino" : "masculino") + ".";
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg text-charcoal-900">Vis\xE3o Geral \u2014 55 Cidades do Vale</h3>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-4 rounded-2xl bg-white border border-sand-300"><span class="text-[10px] uppercase text-charcoal-800/60">Participantes</span><p class="font-display font-extrabold text-2xl mt-1">${state.participants.length}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-sand-300"><span class="text-[10px] uppercase text-charcoal-800/60">An\xFAncios</span><p class="font-display font-extrabold text-2xl mt-1">${state.ads.length}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-sand-300"><span class="text-[10px] uppercase text-charcoal-800/60">Stories</span><p class="font-display font-extrabold text-2xl mt-1">${state.stories.length}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-sand-300"><span class="text-[10px] uppercase text-charcoal-800/60">Chamados</span><p class="font-display font-extrabold text-2xl mt-1">${state.tickets.length}</p></div>
            <div class="p-4 rounded-2xl bg-white border border-sand-300"><span class="text-[10px] uppercase text-charcoal-800/60">\u{1F4F2} Aplicativo instalado</span><p class="font-display font-extrabold text-2xl mt-1">${(window.portalInstallsTotal || 0).toLocaleString("pt-BR")} <span class="text-sm">${(window.portalInstallsTotal || 0) === 1 ? "pessoa" : "pessoas"}</span></p></div>
          </div>
          <div class="p-4 rounded-2xl bg-white border border-sand-300 mt-3"> <!-- GENERO-CADASTRO-19-12 -->
            <span class="text-[10px] uppercase text-charcoal-800/60">Público por gênero</span>
            <p class="font-bold mt-1">Feminino: ${publicoGenero.feminino} \u2022 Masculino: ${publicoGenero.masculino} \u2022 Não informado: ${publicoGenero.naoInformado}</p>
            <p class="text-[11px] text-charcoal-800/70 mt-1">${maiorPublico} Sem contar a conta CEO/Equipe. Conta antiga e quem preferiu não dizer entram em "Não informado".</p>
          </div>
          <p class="text-[11px] text-charcoal-800/70 mt-2">Aplicativo instalado: contando a partir de 17/12/2026, uma vez por pessoa/aparelho. Quem instalou antes disso entra na conta quando abrir o aplicativo de novo.</p>
        `;
  } else if (mod === "usuarios") {
    let list = [...state.participants];
    if (f.city !== "ALL") list = list.filter((p) => normalizeCity(p.city) === normalizeCity(f.city));
    if (f.role !== "ALL") list = list.filter((p) => p.role === f.role);
    if (f.q) list = list.filter((p) => `${p.firstName} ${p.lastName} @${p.username || ""} ${p.whatsapp} ${p.city}`.toLowerCase().includes(f.q));
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">Usu\xE1rios & Participantes (${list.length})</h3>
          <div class="space-y-2.5">${list.map((p) => {
      var _a;
      return `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong>${escapeHTML(p.firstName)} ${escapeHTML(p.lastName)}</strong>${p.username ? ` <span class="font-bold text-terracotta-600">@${escapeHTML(p.username)}</span>` : ""} \u2022 <span class="text-terracotta-600 font-bold">${escapeHTML(p.originCity || p.city)}</span>
                <span class="block text-[11px] text-charcoal-800/75">${escapeHTML(((_a = PARTICIPANT_ROLES_CONFIG[p.role]) == null ? void 0 : _a.label) || p.role)} \u2022 XP: ${window.portalFormatXP(p.xp)} \u2022 WhatsApp: ${escapeHTML(p.whatsapp)}</span>
              </div>
              <div class="flex gap-1.5">
                <button type="button" onclick="adminResetParticipantPassword('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 font-bold">Recuperar conta</button>
                <button type="button" onclick="adminToggleParticipantSuspend('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-bold">${p.status === "suspenso" ? "Reativar" : "Suspender"}</button>
                <button type="button" onclick="portalAdminToggleLuto('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-charcoal-900 text-white font-bold">${p.emLuto ? "Tirar luto" : "Marcar em luto"}</button><button type="button" onclick="portalAdminToggleHelper('${p.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 font-bold">${p.helperCity ? "Guardião de " + escapeHTML(p.helperCity) : "Nomear guardião da cidade"}</button>
                <button type="button" onclick="adminDeleteParticipant('${p.id}')" class="portal-apagar-btn">🗑️ Apagar publicação</button>
              </div>
            </div>
          `;
    }).join("") || `<p class="text-charcoal-800/70">Nenhum participante encontrado.</p>`}</div>
        `;
  } else if (mod === "cidades") {
    const photos = state.reports.filter((r) => r.targetType === "Foto do Monumento" && r.status === "pendente");
    const cities = VALE_CITIES_DATA.filter((c) => f.city === "ALL" || c.name === f.city);
    ws.innerHTML = `
          <div class="space-y-6">
            <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3">
              <h4 class="font-display font-bold text-sm">\u{1F4F8} Fotos novas esperando aprova\xE7\xE3o (${photos.length}) \u2014 de todas as cidades</h4>
              ${photos.map((ph) => `
                <div class="p-3 rounded-2xl bg-sand-50 border border-sand-200 flex flex-wrap items-center justify-between gap-3">
                  <div class="flex items-center gap-3">
                    <img loading="lazy" decoding="async" src="${escapeHTML(ph.imageUrl)}" alt="Foto enviada" class="w-16 h-16 rounded-xl object-cover border border-sand-300" />
                    <div>
                      <strong>${escapeHTML(ph.city)}</strong> \u2022 <span class="uppercase text-[10px] font-bold text-terracotta-600">${escapeHTML(ph.status)}</span>
                      <p class="text-[11px] text-charcoal-800/75">${escapeHTML(ph.title)}</p>
                      ${ph.placeName ? `<p class="text-[11px] font-bold text-charcoal-900">\u{1F4CD} ${escapeHTML(ph.placeName)}</p>` : ""}
                      ${ph.placeText ? `<p class="text-[11px] text-charcoal-800/85">${escapeHTML(ph.placeText)}</p>` : ""}
                      ${ph.senderName ? `<p class="text-[11px] text-charcoal-800/70">Mandou: <strong>${escapeHTML(ph.senderName)}</strong>${ph.senderCity ? " \u2022 " + escapeHTML(ph.senderCity) : ""}</p>` : ""}
                    </div>
                  </div>
                  <div class="flex gap-1.5">
                    <button type="button" onclick="adminApproveMonumentPhoto('${ph.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar</button>
                    <button type="button" onclick="adminRejectMonumentPhoto('${ph.id}')" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold">Recusar</button>
                    <button type="button" onclick="adminDeleteReport('${ph.id}')" class="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button>
                  </div>
                </div>
              `).join("") || `<p class="text-charcoal-800/70">Nenhuma foto nova esperando. As aprovadas somem daqui.</p>`}
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${cities.map((c) => {
      var _a, _b, _c;
      const info = getCityFullData(c.name);
      return `
                <div class="p-3.5 rounded-2xl bg-white border border-sand-300 space-y-1">
                  <div class="flex justify-between"><strong>${escapeHTML(info.name)}</strong><span class="font-mono text-[11px]">CEP: ${escapeHTML(info.cep)}</span></div>
                  <p class="text-[11px] text-charcoal-800/75">${escapeHTML(info.monument)}</p>
                  <p class="text-[11px] font-bold">\u{1F465} ${(((_a = window.portalFollowersByCity) == null ? void 0 : _a[info.name]) || 0).toLocaleString("pt-BR")} seguindo</p>
                  <button type="button" onclick="adminToggleCityActive('${escapeHTML(info.name)}')" class="px-2.5 py-1.5 rounded-lg ${((_b = state.settings.cityOverrides[info.name]) == null ? void 0 : _b.active) === false ? "bg-emerald-600 text-white" : "bg-amber-100 text-amber-900"} font-bold text-[11px]">${((_c = state.settings.cityOverrides[info.name]) == null ? void 0 : _c.active) === false ? "Ativar cidade" : "Pausar cidade"}</button>
                </div>
              `;
    }).join("")}</div>
          </div>
        `;
  } else if (mod === "moderacao") {
    const reps = state.reports.filter((r) => r.targetType !== "Foto do Monumento");
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">Modera\xE7\xE3o & Den\xFAncias (${reps.length})</h3>
          <div class="space-y-2.5">${reps.map((r) => `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex items-center justify-between gap-2">
              <div>
                <strong>${escapeHTML(r.targetType)}</strong> \u2022 ${escapeHTML(r.city)} \u2022 <span class="uppercase text-[10px] font-bold">${escapeHTML(r.status)}</span>
                <p class="text-[11px]">${escapeHTML(r.title)}${r.reason ? " \u2022 Motivo: " + escapeHTML(r.reason) : ""}${r.reporterName ? " \u2022 Denunciado por " + escapeHTML(r.reporterName) : ""}</p>
              </div>
              <div class="flex gap-1.5">
                <button type="button" onclick="adminRemoveReportedContent('${r.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold">Remover conteúdo</button>
                <button type="button" onclick="adminResolveReport('${r.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar/Manter</button>
                <button type="button" onclick="adminDeleteReport('${r.id}')" class="px-2.5 py-1.5 rounded-lg bg-sand-100 border border-sand-300 font-bold">Excluir denúncia</button>
              </div>
            </div>
          `).join("") || `<p class="text-charcoal-800/70">Nenhuma den\xFAncia pendente.</p>`}</div>
          <h4 class="font-display font-bold text-sm mt-5 mb-2">\u{1F3E2} Empresas & profissionais no guia (${(window.portalCompanyProfilesAll || []).length}) \u2014 de todas as cidades</h4>
          <div class="space-y-2.5">${(window.portalCompanyProfilesAll || []).map((c) => `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong>${escapeHTML(c.title || "")}</strong> \u2022 ${escapeHTML(c.city || "")} \u2022 ${escapeHTML(c.category || "")} \u2022 <span class="uppercase font-bold text-terracotta-600">${escapeHTML(c.status || "")}</span>
                <p class="text-[11px] text-charcoal-800/75">${escapeHTML(c.description || "")}</p>
              </div>
              <div class="flex gap-1.5">
                <button type="button" onclick="portalOpenCompanyProfile('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-sand-100 border border-sand-300 font-bold">Ver perfil</button><button type="button" onclick="portalAdminToggleSelo('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-100 text-emerald-900 font-bold">${c.seloConfianca || (c.companyProfile && c.companyProfile.seloConfianca) ? "Tirar selo" : "Dar selo de confiança"}</button><button type="button" onclick="portalAdminToggleRespondeRapido('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-bold">${c.companyProfile && c.companyProfile.respondeRapido ? "Tirar responde rápido" : "Marcar responde rápido"}</button>
                <button type="button" onclick="portalAdminEditCompany('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-sand-100 border border-sand-300 font-bold">Editar</button>
                <button type="button" onclick="adminSetCompanyStatus('${c.id}', 'aprovado')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar</button>
                <button type="button" onclick="adminSetCompanyStatus('${c.id}', 'pausado')" class="px-2.5 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-bold">Pausar</button>
                <button type="button" onclick="adminSetCompanyStatus('${c.id}', 'rejeitado')" class="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold">Recusar</button>
                <button type="button" onclick="adminDeleteCompany('${c.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button> <!-- SERVICOS-EMPRESAS-19-12 -->
              </div>
            </div>
          `).join("") || `<p class="text-charcoal-800/70">Nenhum perfil de empresa cadastrado ainda.</p>`}</div>
          ${[["evento", "\u{1F389} Eventos", state.events], ["gastronomia", "\u{1F372} Gastronomia", state.foodPlaces], ["mobilidade", "\u{1F697} Mobilidade", state.mobilityDrivers], ["socorro", "\u{1F6E0}\uFE0F Socorro", state.emergencyProviders]].map(([kind, label, items]) => `
            <h4 class="font-display font-bold text-sm mt-5 mb-2">${label} (${items.length}) \u2014 de todas as cidades</h4>
            <div class="space-y-2.5">${items.map((a) => `
              <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <strong>${escapeHTML(a.title)}</strong> \u2022 ${escapeHTML(a.city)} \u2022 <span class="uppercase font-bold text-terracotta-600">${escapeHTML(a.status)}</span>
                  <p class="text-[11px] text-charcoal-800/75">${escapeHTML(a.authorName || "")}${kind === "evento" && a.eventCategory ? " • " + escapeHTML(a.eventCategory) : ""}${kind === "evento" && a.organizerName ? " • Organizador: " + escapeHTML(a.organizerName) : ""}${kind === "evento" && a.wantStories ? " • Quer Stories" : ""}${kind === "evento" && a.shareSocial ? " • Autorizou redes sociais" : ""}</p>
                </div>
                <div class="flex gap-1.5">
                  ${kind === "evento" ? `<button type="button" onclick="adminEditEvent('${a.id}')" class="px-2.5 py-1.5 rounded-lg bg-sand-100 border border-sand-300 font-bold">Editar</button>` : ""}
                  <button type="button" onclick="adminSetPortalItemStatus('${kind}', '${a.id}', 'aprovado')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar</button>
                  <button type="button" onclick="adminSetPortalItemStatus('${kind}', '${a.id}', 'rejeitado')" class="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold">Recusar</button>
                  <button type="button" onclick="adminDeletePortalItem('${kind}', '${a.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button>
                </div>
              </div>
            `).join("") || `<p class="text-charcoal-800/70">Nada cadastrado ainda.</p>`}</div>
          `).join("")}
        `;
  } else if (mod === "anuncios") {
    /* CLASSIFICADOS-AJUSTES-19-12: busca por cidade/categoria/
       titulo/anunciante e filtro de situacao no admin. */
    const _q = String(window.__admAdQ || "").trim().toLowerCase();
    const _sit = String(window.__admAdSit || "todos");
    const _adsAdm = state.ads.filter((a) => {
      if (_q && ![a.title, a.city, a.category, a.authorName].join(" ").toLowerCase().includes(_q)) return false;
      if (_sit === "ativos") return a.status === "aprovado" && !a.concludedStatus && !a.paused && !isAdExpired(a);
      if (_sit === "vencidos") return isAdExpired(a) || Boolean(a.concludedStatus);
      if (_sit === "pendentes") return a.status !== "aprovado" && a.status !== "rejeitado";
      if (_sit === "pagos") return a.paymentStatus === "pago" || Number(a.creditsPaid || 0) > 0;
      return true;
    });
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">An\xFAncios (${_adsAdm.length} de ${state.ads.length})</h3><p class="text-[11px] font-bold text-red-800">Motivo de recusa: foto de rosto/selfie na postagem — só produto, serviço ou negócio. Foto da pessoa é só no perfil.</p>
          <div class="flex flex-wrap gap-2 my-3">
            <input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-ad-busca" value="${escapeHTML(window.__admAdQ || "")}" placeholder="Buscar por cidade, categoria, título ou anunciante" class="flex-1 min-w-[200px] px-3 py-2 bg-white border border-sand-300 rounded-xl text-xs"  readonly />
            <select autocomplete="off" id="adm-ad-sit" class="px-3 py-2 bg-white border border-sand-300 rounded-xl text-xs font-bold">
              ${[["todos", "Todos"], ["ativos", "Ativos"], ["vencidos", "Vencidos/encerrados"], ["pendentes", "Pendentes"], ["pagos", "Pagos"]].map(([v, l]) => `<option value="${v}"${_sit === v ? " selected" : ""}>${l}</option>`).join("")}
            </select>
            <button type="button" onclick="window.__admAdQ=document.getElementById('adm-ad-busca').value;window.__admAdSit=document.getElementById('adm-ad-sit').value;renderAdminCentralModule()" class="px-3.5 py-2 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Buscar</button>
          </div>
          <div class="space-y-2.5">${_adsAdm.map((a) => `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex flex-wrap items-center justify-between gap-2">
              <div class="min-w-0">
                <strong>${escapeHTML(a.title)}</strong> \u2022 ${escapeHTML(a.city)} \u2022 ${escapeHTML(a.category)} \u2022 <span class="uppercase font-bold text-terracotta-600">${escapeHTML(a.status)}</span>
                <p class="text-[11px] text-charcoal-800/75">Anunciante: ${escapeHTML(a.authorName || "")}${adExpiryLabel(a) ? " \u2022 " + escapeHTML(adExpiryLabel(a)) : ""}${a.concludedStatus ? " \u2022 " + escapeHTML(a.concludedStatus) : ""}${a.paused ? " \u2022 Pausado" : ""} \u2022 ${a.paymentStatus === "pago" || Number(a.creditsPaid || 0) > 0 ? "Pago" : a.status === "aprovado" ? "Grátis" : "Pendente"}</p>
                ${(a.history || []).length ? `<p class="text-[10px] text-charcoal-800/60">Histórico: ${(a.history || []).slice(-3).map((h) => escapeHTML(h.action) + " (" + new Date(h.at).toLocaleDateString("pt-BR") + ")").join(" \u2022 ")}</p>` : ""}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${a.concludedStatus ? "" : `<button type="button" onclick="editMyAd('${a.id}')" class="px-2.5 py-1.5 rounded-lg bg-sand-100 border border-sand-300 font-bold">Editar</button>`}
                <button type="button" onclick="adminSetAdStatus('${a.id}', 'aprovado')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar</button>
                <button type="button" onclick="adminSetAdStatus('${a.id}', 'rejeitado')" class="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white font-bold">Recusar</button>
                <button type="button" onclick="adminDeleteAd('${a.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button>
              </div>
            </div>
          `).join("") || `<p class="text-charcoal-800/70">Nenhum an\xFAncio nessa busca.</p>`}</div>
        `;
  } else if (mod === "stories") {
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">Stories (${state.stories.length})</h3><p class="text-[11px] font-bold text-red-800">Motivo de recusa: foto de rosto/selfie no story — só produto, serviço ou negócio. Foto da pessoa é só no perfil.</p>
          <div class="space-y-2.5">${state.stories.map((s) => `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-300 flex items-center justify-between gap-2">
              <div><strong>${escapeHTML(s.authorName)}</strong> (${escapeHTML(s.city)}): ${escapeHTML(s.caption)} \u2014 <span class="font-bold">${Number(s.views || 0)} visualiza\xE7\xF5es</span></div>
              <button type="button" onclick="adminDeleteStory('${s.id}')" class="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button>
            </div>
          `).join("") || `<p class="text-charcoal-800/70">Nenhum Story.</p>`}</div>
        `;
  } else if (mod === "planos") {
    ws.innerHTML = `
          <form autocomplete="off" onsubmit="adminSavePricingConfig(event)" class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl">
            <h3 class="font-display font-bold text-sm">Valores antigos — fora da vitrine (não aparece no site)</h3>
            <div class="grid grid-cols-2 gap-3">
              <div><label class="font-bold block mb-1">Valor antigo pausado</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="number" id="adm-pack-500" value="${state.settings.annualPack500.price}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">Pacote antigo 2 (R$) — fora da vitrine</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="number" id="adm-pack-700" value="${state.settings.annualPack700.price}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            </div>
            <button type="submit" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar Tabela</button>
          </form>
        `;
  } else if (mod === "pagamentos") {
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">Pagamentos & InfinitePay (${state.payments.length})</h3>
          <div class="space-y-2">${state.payments.map((pay) => `
            <div class="p-3 rounded-2xl bg-white border border-sand-300 flex justify-between items-center">
              <div><strong>${escapeHTML(pay.type)}</strong> \u2022 ${escapeHTML(pay.participantName)} \u2022 R$ ${Number(pay.amount).toFixed(2)} \u2022 <span class="uppercase font-bold">${escapeHTML(pay.status)}</span></div>
              <span class="flex gap-1.5 shrink-0">
                ${pay.status === "pendente" ? `<button type="button" onclick="adminConfirmPayment('${pay.id}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Confirmar</button><button type="button" onclick="adminRefusePayment('${pay.id}')" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-900 font-bold">Recusar</button>` : ""}
                ${pay.status === "confirmado" ? `<button type="button" onclick="adminRefundPayment('${pay.id}')" class="px-3 py-1.5 rounded-lg bg-red-100 text-red-800 font-bold">Estornar</button>` : ""}
              </span>
            </div>
          `).join("") || `<p class="text-charcoal-800/70">Nenhum pagamento registrado.</p>`}</div>
        `;
  } else if (mod === "carteira_recarga") {
    const ccfg = window.portalCreditConfig();
    ws.innerHTML = `
          <form autocomplete="off" onsubmit="adminSaveCreditConfig(event)" class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl mb-4">
            <h3 class="font-display font-bold text-sm">Créditos de boas-vindas e custo de postar</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div><label class="font-bold block mb-1">Boas-vindas (conta nova)</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="number" min="0" step="1" id="adm-welcome-credits" value="${Number(ccfg.welcomeCredits || 0)}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              ${[["anuncio","Anúncio"],["evento","Evento"],["gastronomia","Gastronomia"],["mobilidade","Mobilidade"],["socorro","Socorro"],["story","Story"],["quick","Venda rápida"],["boost","Impulsionar"]].map(([k,label]) => `<div><label class="font-bold block mb-1">${label}</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="number" min="0" step="1" id="adm-cost-${k}" value="${Number(ccfg.publicationCreditCosts[k] || 0)}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>`).join("")}
            </div>
            <p class="text-[11px] text-charcoal-800/70">Boas-vindas entram uma única vez na conta nova. Mudar aqui vale para as próximas contas e publicações.</p>
            <button type="submit" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar créditos</button>
          </form>
          <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-xl">
            <h3 class="font-display font-bold text-sm">Recarga de Celular \u2014 Trava de Seguran\xE7a</h3>
            <label class="flex items-center gap-2 font-bold">
              <input autocomplete="off" type="checkbox" id="adm-recharge-enabled" ${state.settings.rechargeConfig.enabled ? "checked" : ""} />
              <span>Habilitar recarga real (somente ap\xF3s integra\xE7\xE3o e testes com fornecedor real)</span>
            </label>
            <button type="button" onclick="adminSaveRechargeConfig()" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white font-bold">Salvar Estado da Recarga</button>
          </div>
        `;
  } else if (mod === "xp_rankings") {
    ws.innerHTML = `
          <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl">
            <h3 class="font-display font-bold text-sm">Melhor do M\xEAs</h3>
            <input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-bm-ref" value="${escapeHTML(state.bestOfMonth.referenceMonth)}" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" />
            <button type="button" onclick="adminSaveBestOfMonthRef()" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Atualizar M\xEAs de Refer\xEAncia</button>
          </div>
          <div class="mt-4">${window.portalXpScaleHTML(null)}</div>
        `;
  } else if (mod === "premio") {
    ws.innerHTML = `
          <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl">
            <h3 class="font-display font-bold text-sm">Pr\xEAmio PORTAL BR-367 \u2014 Regulamento</h3>
            <textarea data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" id="adm-award-reg" rows="4" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">${escapeHTML(state.awardData.regulations)}</textarea>
            <label class="flex items-start gap-2 font-bold cursor-pointer">
              <input autocomplete="off" type="checkbox" id="adm-award-open" ${state.awardData.inscriptionsOpen ? "checked" : ""} class="mt-0.5" />
              <span>Abrir inscri\xE7\xF5es (s\xF3 marque depois que o regulamento final estiver publicado acima)</span>
            </label>
            <button type="button" onclick="adminSaveAwardReg()" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar Regulamento</button>
          </div>
        `;
  } else if (mod === "chamados") {
    ws.innerHTML = `
          <h3 class="font-display font-extrabold text-lg">Chamados de Suporte (${state.tickets.length})</h3>
          <div class="space-y-2.5">${[...state.tickets].sort(ticketQueueSort).map((t) => ticketCardHTML(t, true)).join("") || `<p class="text-charcoal-800/70">Nenhum chamado.</p>`}</div>
        `;
  } else if (mod === "institucional_legal") {
    const li = state.legalInfo;
    ws.innerHTML = `
          <form autocomplete="off" onsubmit="adminSaveLegalInfo(event)" class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl">
            <h3 class="font-display font-bold text-sm">Dados Legais & Contratos (Marca: PORTAL BR-367)</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label class="font-bold block mb-1">Raz\xE3o social</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-leg-corp" value="${escapeHTML(li.corporateName)}" placeholder="Em aberto" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">CNPJ</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-leg-cnpj" value="${escapeHTML(li.cnpj)}" placeholder="Em aberto" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">Endere\xE7o</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-leg-addr" value="${escapeHTML(li.address)}" placeholder="Em aberto" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
              <div><label class="font-bold block mb-1">Representante legal</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-leg-rep" value="${escapeHTML(li.legalRepresentative)}" placeholder="Em aberto" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            </div>
            <button type="submit" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar Dados Legais</button>
          </form>
        `;
  } else {
    ws.innerHTML = `
          <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-xl">
            <h3 class="font-display font-bold text-sm">Configura\xE7\xF5es Globais</h3>
            <div><label class="font-bold block mb-1">Stories duram 24 horas (fixo)</label><input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="number" id="adm-story-exp" value="24" disabled class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl" /></div>
            <button type="button" onclick="adminSaveGlobalSettings()" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white font-bold">Salvar Configura\xE7\xF5es</button>
          </div>
        `;
  }
}
window.adminToggleParticipantSuspend = function(id) {
  const p = state.participants.find((u) => u.id === id);
  if (!p || p.isCEO || p.role === "ceo_equipe") return;
  p.status = p.status === "suspenso" ? "ativo" : "suspenso";
  saveState();
  if (window.syncParticipantRecord) syncParticipantRecord(p);
  renderAdminCentralModule();
  showToast(p.status === "suspenso" ? "Usu\xE1rio suspenso." : "Usu\xE1rio reativado.");
};
window.adminDeleteParticipant = function(id) {
  const p = state.participants.find((u) => u.id === id);
  if (p && (p.isCEO || p.role === "ceo_equipe")) {
    showToast("A conta CEO/Equipe n\xE3o \xE9 exclu\xEDda por aqui.", "error");
    return;
  }
  state.participants = state.participants.filter((u) => u.id !== id);
  supabaseParticipants("DELETE", null, "?id=eq." + encodeURIComponent(id));
  if (window.deletePortalItem) deletePortalItem("company-" + id);
  saveState();
  renderAdminCentralModule();
  showToast("Usu\xE1rio exclu\xEDdo.");
};
window.adminSetCompanyStatus = function(companyId, status) {
  const list = window.portalCompanyProfilesAll || [];
  const c = list.find((x) => x.id === companyId);
  if (!c) return;
  c.status = status;
  c.updatedAt = Date.now();
  supabaseAds("POST", { id: c.id, data: { _type: "company_profile", ...c } });
  window.portalCompanyProfiles = list.filter((x) => x.status === "aprovado");
  if (typeof renderDirectorySection === "function") renderDirectorySection();
  renderAdminCentralModule();
  showToast(status === "aprovado" ? "Empresa aprovada no guia!" : "Empresa recusada.");
};
window.adminDeleteCompany = function(companyId) {
  window.portalCompanyProfilesAll = (window.portalCompanyProfilesAll || []).filter((x) => x.id !== companyId);
  window.portalCompanyProfiles = window.portalCompanyProfilesAll.filter((x) => x.status === "aprovado");
  if (window.deletePortalItem) deletePortalItem(companyId);
  if (typeof renderDirectorySection === "function") renderDirectorySection();
  renderAdminCentralModule();
  showToast("Perfil de empresa exclu\xEDdo.");
};
window.adminToggleCityActive = function(city) {
  const ov = state.settings.cityOverrides[city] || {};
  const updatedAt = Date.now();
  state.settings.cityOverrides[city] = { ...ov, active: ov.active === false, updatedAt };
  /* RESOLVER-SITE-18-12: pausar/ativar vale em todos os aparelhos */
  if (window.syncPortalItem) syncPortalItem("cidade", { id: "city-override-" + city, city, active: state.settings.cityOverrides[city].active, updatedAt });
  saveState();
  populateCityDropdowns();
  renderAdminCentralModule();
  showToast(state.settings.cityOverrides[city].active ? `${city} ativada.` : `${city} pausada.`);
};
window.adminApproveMonumentPhoto = function(id) {
  const r = state.reports.find((x) => x.id === id);
  if (!r) return;
  r.status = "aprovado";
  if (window.syncMonumentPhoto) syncMonumentPhoto(r);
  if (r.kind !== "lugar") state.settings.cityOverrides[r.city] = { ...state.settings.cityOverrides[r.city] || {}, imageUrl: r.imageUrl };
  saveState();
  renderCityMonumentCard();
  if (window.renderCityPage) renderCityPage();
  if (window.renderCommunityPlaces) renderCommunityPlaces();
  renderAdminCentralModule();
  showToast(`Foto aprovada para ${r.city}!`);
};
window.adminRejectMonumentPhoto = function(id) {
  const r = state.reports.find((x) => x.id === id);
  if (!r) return;
  r.status = "rejeitado";
  if (window.syncMonumentPhoto) syncMonumentPhoto(r);
  saveState();
  if (window.renderCommunityPlaces) renderCommunityPlaces();
  renderAdminCentralModule();
};
window.adminResolveReport = function(id) {
  const r = state.reports.find((x) => x.id === id);
  if (!r) return;
  r.status = "resolvido";
  saveState();
  renderAdminCentralModule();
};
window.adminDeleteReport = function(id) {
  state.reports = state.reports.filter((x) => x.id !== id);
  if (window.deleteAdFromSupabase) deleteAdFromSupabase(id);
  saveState();
  renderCityMonumentCard();
  renderAdminCentralModule();
};
window.adminSetAdStatus = function(id, status) {
  const a = state.ads.find((x) => x.id === id);
  if (!a) return;
  a.status = status;
  if (window.portalAdHistory) window.portalAdHistory(a, "Administra\xE7\xE3o: " + status);
  if (window.syncAdToSupabase) syncAdToSupabase(a);
  saveState();
  renderCategoriesAndAds();
  renderAdminCentralModule();
};
window.adminDeleteAd = function(id) {
  state.ads = state.ads.filter((x) => x.id !== id);
  if (window.deleteAdFromSupabase) deleteAdFromSupabase(id);
  saveState();
  renderCategoriesAndAds();
  renderAdminCentralModule();
};
window.adminDeleteStory = function(id) {
  state.stories = state.stories.filter((x) => x.id !== id);
  supabaseStories("DELETE", null, "?id=eq." + encodeURIComponent(id));
  saveState();
  renderStoriesBar();
  renderAdminCentralModule();
};
const PORTAL_KIND_KEYS = { evento: "events", gastronomia: "foodPlaces", mobilidade: "mobilityDrivers", socorro: "emergencyProviders" };
window.adminSetPortalItemStatus = async function(kind, id, status) {
  const key = PORTAL_KIND_KEYS[kind];
  const item = key && (state[key] || []).find((x) => x.id === id);
  if (!item) return;
  const eraStatus = item.status;
  item.status = status;
  /* EVENTO-ESPERA-APROVACAO-19-12: aprovou, XP do dono;
     recusou evento que nunca foi aprovado, credito volta. */
  if (kind === "evento" && status === "aprovado") {
    item.everApproved = true;
    if (eraStatus === "pendente" && !item.xpAwardedOnApproval && item.authorId && item.authorId !== "admin") {
      item.xpAwardedOnApproval = true;
      const dono = await portalFetchParticipantById(item.authorId);
      if (dono && !dono.isCEO) {
        awardLegitimateXP(dono, state.settings.xpRules.approvedAd, "Evento aprovado");
        if (window.syncParticipantRecord) syncParticipantRecord(dono);
      }
    }
    if (item.authorId) pushNotification("Evento aprovado", "Seu evento foi aprovado!", `\u201C${item.title}\u201D já aparece na Agenda do Vale.`, item.authorId, { dashboardTab: "anuncios" });
  }
  if (kind === "evento" && status === "rejeitado" && !item.everApproved &&
      Number(item.creditCost || 0) > 0 && !item.creditRefundedAt && item.authorId) {
    const dono = await portalFetchParticipantById(item.authorId);
    if (dono) {
      dono.credits = Number(dono.credits || 0) + Number(item.creditCost);
      item.creditRefundedAt = Date.now();
      if (typeof addCreditLedgerEntry === "function")
        addCreditLedgerEntry(dono, "estorno", Number(item.creditCost),
          "Estorno: evento não aceito (" + (item.title || "evento") + ")",
          "ledger-refund-event-" + item.id);
      if (window.syncParticipantRecord) syncParticipantRecord(dono);
      pushNotification("Evento não aceito", "Seu evento não foi aceito e o valor pago volta (estorno)",
        `\u201C${item.title}\u201D não foi aceito na análise. O valor pago será estornado. Veja em Minha Conta, Pagamentos.`,
        item.authorId, { dashboardTab: "carteira" });
      showToast("Evento recusado e valor devolvido pra pessoa (estorno).");
    }
  }
  if (window.syncPortalItem) syncPortalItem(kind, item);
  saveState();
  renderEventsSection();
  renderFoodSection();
  renderMobilityAndEmergency();
  renderAdminCentralModule();
};
window.adminDeletePortalItem = function(kind, id) {
  const key = PORTAL_KIND_KEYS[kind];
  if (!key) return;
  state[key] = (state[key] || []).filter((x) => x.id !== id);
  if (window.deletePortalItem) deletePortalItem(id);
  saveState();
  renderEventsSection();
  renderFoodSection();
  renderMobilityAndEmergency();
  renderAdminCentralModule();
};
window.adminSavePricingConfig = function(e) {
  e.preventDefault();
  state.settings.annualPack500.price = Number(document.getElementById("adm-pack-500").value || 500);
  state.settings.annualPack700.price = Number(document.getElementById("adm-pack-700").value || 700);
  saveState();
  renderPricingAndCommercialSection();
  showToast("Valores atuais conferidos.");
};
window.adminConfirmPayment = async function(id) {
  const pay = state.payments.find((p) => p.id === id);
  if (!pay || pay.status === "confirmado") return;
  pay.status = "confirmado";
  pay.confirmedAt = Date.now();
  if (pay.creditsToGrant && pay.participantId && !pay.creditsGranted) {
    const u = await portalFetchParticipantById(pay.participantId);
    if (u) {
      u.credits = Number(u.credits || 0) + Number(pay.creditsToGrant);
      pay.creditsGranted = true;
      const base = Math.min(Number(pay.amount || pay.creditsToGrant), Number(pay.creditsToGrant));
      addCreditLedgerEntry(u, "compra", base, `Compra de cr\xE9ditos (${pay.type})`, "ledger-pay-" + pay.id);
      if (Number(pay.creditsToGrant) > base) addCreditLedgerEntry(u, "bonus", Number(pay.creditsToGrant) - base, `B\xF4nus do pacote (${pay.type})`, "ledger-pay-bonus-" + pay.id);
    }
  }
  if (pay.participantId) pushNotification("Pagamento confirmado", "Pagamento aprovado", `${pay.type} \u2014 R$ ${Number(pay.amount || 0).toFixed(2)}`, pay.participantId, { dashboardTab: "carteira" });
  const credited = pay.participantId ? state.participants.find((x) => x.id === pay.participantId) : null;
  if (credited && window.syncParticipantRecord) syncParticipantRecord(credited);
  if (window.syncPaymentRecord) syncPaymentRecord(pay);
  saveState();
  updateNotificationBadge();
  renderAdminCentralModule();
  showToast("Pagamento confirmado!");
};
window.adminSaveCreditConfig = function(e) {
  e.preventDefault();
  const cfg = window.portalCreditConfig();
  cfg.welcomeCredits = Math.max(0, Math.floor(Number(document.getElementById("adm-welcome-credits").value || 0)));
  ["anuncio","evento","gastronomia","mobilidade","socorro","story","quick","boost"].forEach(function(k) {
    cfg.publicationCreditCosts[k] = Math.max(0, Math.floor(Number(document.getElementById("adm-cost-" + k).value || 0)));
  });
  saveState();
  renderPricingAndCommercialSection();
  showToast("Créditos atualizados!");
};
window.adminSaveRechargeConfig = function() {
  const want = Boolean(document.getElementById("adm-recharge-enabled").checked);
  if (want && !state.settings.rechargeConfig.providerIntegrated) {
    state.settings.rechargeConfig.enabled = false;
    document.getElementById("adm-recharge-enabled").checked = false;
    saveState();
    renderPricingAndCommercialSection();
    showToast("Recarga continua em breve: s\xF3 ativa depois de fornecedor real integrado e testado.", "error");
    return;
  }
  state.settings.rechargeConfig.enabled = want;
  saveState();
  renderPricingAndCommercialSection();
  showToast("Estado da recarga atualizado!");
};
window.adminSaveBestOfMonthRef = function() {
  state.bestOfMonth.referenceMonth = document.getElementById("adm-bm-ref").value.trim() || "Janeiro / 2027";
  saveState();
  renderBestOfMonthSection();
  showToast("M\xEAs de refer\xEAncia atualizado!");
};
window.adminSaveAwardReg = function() {
  var _a;
  state.awardData.regulations = document.getElementById("adm-award-reg").value.trim();
  state.awardData.inscriptionsOpen = Boolean((_a = document.getElementById("adm-award-open")) == null ? void 0 : _a.checked);
  saveState();
  renderAwardSection();
  showToast("Regulamento atualizado!");
};
window.adminUpdateTicketStatus = function(id, status) {
  const t = state.tickets.find((x) => x.id === id);
  if (!t) return;
  t.status = status;
  t.updatedAt = Date.now();
  saveState();
  if (window.syncPortalItem) syncPortalItem("chamado", t);
  if (t.participantId) pushNotification("Resposta de suporte", `Chamado ${t.id}: ${status}`, t.subject, t.participantId, { sectionId: "central-ajuda", ticketId: t.id });
  saveState();
  updateNotificationBadge();
  renderPublicTickets();
  renderAdminCentralModule();
};
window.adminSaveLegalInfo = function(e) {
  e.preventDefault();
  state.legalInfo.corporateName = document.getElementById("adm-leg-corp").value.trim();
  state.legalInfo.cnpj = document.getElementById("adm-leg-cnpj").value.trim();
  state.legalInfo.address = document.getElementById("adm-leg-addr").value.trim();
  state.legalInfo.legalRepresentative = document.getElementById("adm-leg-rep").value.trim();
  saveState();
  renderInstitutionalSection();
  showToast("Dados legais salvos!");
};
window.adminSaveGlobalSettings = function() {
  state.settings.storyExpirationHours = 24; /* PRAZOS-19-12 story 24h fixo */
  saveState();
  renderStoriesBar();
  showToast("Configura\xE7\xF5es globais salvas!");
};
window.exportFullPortalReport = function() {
  const blob = new Blob([JSON.stringify(state, function (k, v) { /* ADM-SEM-EMAIL-19-12 */ if (k === "email" || k === "actor") return undefined; if (typeof v === "string") return v.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "e-mail escondido"); return v; }, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portal-br367-backup.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Backup JSON exportado!");
};
if (!Array.isArray(state.creditLedger)) state.creditLedger = [];
if (!Array.isArray(state.adminAuditLog)) state.adminAuditLog = [];
if (!state.settings.rechargeConfig.providerIntegrated) state.settings.rechargeConfig.enabled = false;
function awardInscriptionsOpen() {
  return Boolean(state.awardData && state.awardData.inscriptionsOpen);
}
function rechargeReallyActive() {
  const rc = state.settings.rechargeConfig || {};
  return Boolean(rc.enabled && rc.providerIntegrated);
}
function mergePortalTicketsReportsAudit(all) {
  const strip = (a) => {
    const { _type, ...item } = a;
    return item;
  };
  const remoteTickets = all.filter((a) => a._type === "portal_ticket").map(strip);
  const tById = new Map(remoteTickets.map((t) => [t.id, t]));
  (state.tickets || []).forEach((t) => {
    const r = tById.get(t.id);
    if (!r) {
      tById.set(t.id, t);
      if (window.syncPortalItem) syncPortalItem("chamado", t);
    } else if (Number(t.updatedAt || t.createdAt || 0) > Number(r.updatedAt || r.createdAt || 0)) {
      tById.set(t.id, t);
      if (window.syncPortalItem) syncPortalItem("chamado", t);
    }
  });
  state.tickets = [...tById.values()].sort((a, b) => Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0));
  const remoteReports = all.filter((a) => a._type === "portal_report").map(strip);
  const rIds = new Set(remoteReports.map((r) => r.id));
  const photoReports = (state.reports || []).filter((r) => r.targetType === "Foto do Monumento");
  const localReports = (state.reports || []).filter((r) => r.targetType !== "Foto do Monumento" && !rIds.has(r.id));
  localReports.forEach((r) => {
    if (window.syncPortalItem) syncPortalItem("denuncia", r);
  });
  state.reports = photoReports.concat(remoteReports, localReports);
  const remoteAudit = all.filter((a) => a._type === "portal_admin_audit").map(strip);
  const aById = new Map(remoteAudit.map((e) => [e.id, e]));
  (state.adminAuditLog || []).forEach((e) => {
    if (!aById.has(e.id)) {
      aById.set(e.id, e);
      if (window.syncPortalItem) syncPortalItem("trilha", e);
    }
  });
  state.adminAuditLog = [...aById.values()].sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0)).slice(0, 300);
  const mergeByUpdated = (key, type, kind) => {
    const byId = new Map(all.filter((a) => a._type === type).map(strip).map((x) => [x.id, x]));
    (state[key] || []).forEach((x) => {
      const r = byId.get(x.id);
      if (!r) {
        byId.set(x.id, x);
        if (window.syncPortalItem) syncPortalItem(kind, x);
      } else if (Number(x.updatedAt || x.createdAt || 0) > Number(r.updatedAt || r.createdAt || 0)) {
        byId.set(x.id, x);
        if (window.syncPortalItem) syncPortalItem(kind, x);
      } else if (key === "notifications" && x.read && !r.read) {
        r.read = true;
        if (window.syncPortalItem) syncPortalItem(kind, r);
      }
    });
    state[key] = [...byId.values()].sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  };
  mergeByUpdated("notifications", "portal_notification", "notificacao");
  mergeByUpdated("payments", "portal_payment", "pagamento");
  mergeByUpdated("feedbacks", "portal_feedback", "feedback"); /* FEEDBACK-19-12 */
  if (window.portalRenderFeedbackPublico) window.portalRenderFeedbackPublico();
  const ledgerById = new Map(all.filter((a) => a._type === "portal_credit_ledger").map(strip).map((x) => [x.id, x]));
  (state.creditLedger || []).forEach((x) => {
    if (!ledgerById.has(x.id)) {
      ledgerById.set(x.id, x);
      if (window.syncPortalItem) syncPortalItem("credito", x);
    }
  });
  state.creditLedger = [...ledgerById.values()].sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  if (typeof updateNotificationBadge === "function") updateNotificationBadge();
}
function providerCardActions(d, kind) {
  var _a, _b, _c;
  const dest = d.providerAddress || ((_a = d.serviceArea) == null ? void 0 : _a.neighborhoods) || ((_b = d.serviceArea) == null ? void 0 : _b.communities) || ((_c = d.serviceArea) == null ? void 0 : _c.cities) || d.city || state.selectedCity;
  const routeUrl = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(dest + " " + (d.city || state.selectedCity));
  const phone = d.showPhone ? String(d.publicPhone || d.protectedPhone || "").replace(/\D/g, "") : "";
  const wa = phone ? phone.startsWith("55") ? phone : "55" + phone : "";
  return `
        ${phone ? `<a href="tel:+${wa}" class="px-3 py-2 rounded-xl bg-white border border-sand-300 text-charcoal-900 text-xs font-bold text-center">\u{1F4DE} ${escapeHTML(d.publicPhone || d.protectedPhone)}</a>
        <a href="https://wa.me/${wa}" target="_blank" rel="noopener" class="px-3 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold text-center">WhatsApp direto</a>` : ""}
        <a href="${routeUrl}" target="_blank" rel="noopener" class="px-3 py-2 rounded-xl bg-charcoal-900 text-white text-xs font-bold text-center">\u{1F9ED} Rota</a>
        <button type="button" onclick="reportProvider('${kind}', '${d.id}')" class="px-3 py-1.5 rounded-xl bg-white border border-red-200 text-red-700 text-[11px] font-bold">Denunciar</button>`;
}
window.reportProvider = function(kind, id) {
  const list = kind === "socorro" ? state.emergencyProviders : state.mobilityDrivers;
  const item = (list || []).find((x) => x.id === id);
  if (!item) return;
  const reason = prompt("Motivo da den\xFAncia (opcional):", "");
  if (reason === null) return;
  state.reports.unshift({
    id: "rep-" + Date.now(),
    targetType: kind === "socorro" ? "Socorro" : "Motorista",
    targetId: item.id,
    city: item.city,
    title: `${kind === "socorro" ? "Socorro" : "Motorista"} denunciado: "${item.title}"${reason.trim() ? " \u2014 " + reason.trim() : ""}`,
    status: "pendente",
    createdAt: Date.now()
  });
  saveState();
  if (window.syncPortalItem) syncPortalItem("denuncia", state.reports[0]);
  showToast("Den\xFAncia enviada para modera\xE7\xE3o.");
};
function renderXpHowItWorks() {
  const box = document.getElementById("xp-how-it-works");
  if (!box) return;
  const r = state.settings.xpRules || {};
  const active = [["Completar o perfil", r.completeProfile], ["Publicar anúncio ou evento aprovado", r.approvedAd], ["Publicar um Story", 15], ["Atualização legítima de anúncio", r.legitimateUpdate], ["Indica\xE7\xE3o: pessoa se cadastrou pelo seu link", 150], ["Compartilhar no status do WhatsApp (1 vez por dia)", 500]]; /* STATUS-100XP-21-12 */
  const planned = [["Confirmar o WhatsApp", r.confirmWhatsApp], ["Avalia\xE7\xE3o v\xE1lida", r.validReview], ["Participar de campanha", r.campaignJoin]];
  const levels = window.portalXpScale();
  box.innerHTML = `
        <div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-3 text-xs">
          <h4 class="font-display font-bold text-sm text-charcoal-900">Como funciona o XP</h4>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <p class="font-bold mb-1">A\xE7\xF5es que j\xE1 pontuam hoje</p>
              <ul class="space-y-1">${active.map(([label, pts]) => `<li class="flex justify-between gap-2"><span>${escapeHTML(label)}</span><strong class="text-terracotta-600">+${Number(pts || 0)} XP</strong></li>`).join("")}</ul>
              <p class="text-[11px] text-charcoal-800/70 mt-2">Vale para usuário comum, vendedor, profissional e empresa. Limite por dia contra repeti\xE7\xE3o: Story at\xE9 3 por dia, publicação at\xE9 5 por dia e indica\xE7\xE3o premiada at\xE9 10 cadastros por dia. Curtir, ver e compartilhar comum n\xE3o d\xE3o XP: a indica\xE7\xE3o só pontua quando a pessoa entra pelo seu link e se cadastra. Exce\xE7\xE3o: compartilhar um an\xFAncio, um evento ou o Portal no status do WhatsApp vale 100 XP, uma vez por dia por pessoa; o Portal n\xE3o consegue comprovar o status, ent\xE3o a pessoa confirma no bot\xE3o \u201CCompartilhei no status\u201D em Minha Conta. Conta CEO/Equipe e quem marcou \u201CN\xE3o quero ganhar XP\u201D n\xE3o ganham e ficam fora do ranking. /* STATUS-100XP-21-12 */</p>
            </div>
            <div>
              <p class="font-bold mb-1">Em breve no Portal</p>
              <ul class="space-y-1">${planned.map(([label, pts]) => `<li class="flex justify-between gap-2"><span>${escapeHTML(label)}</span><span class="font-bold text-charcoal-800/60">em breve</span></li>`).join("")}</ul>
              <p class="text-[11px] text-charcoal-800/70 mt-2">Essas a\xE7\xF5es ainda n\xE3o pontuam: a pontua\xE7\xE3o delas ser\xE1 divulgada pela administra\xE7\xE3o. Intera\xE7\xE3o de verdade (mensagem e compra de verdade) tamb\xE9m ter\xE1 pontua\xE7\xE3o divulgada; funcion\xE1rio interagindo na pr\xF3pria empresa n\xE3o vale, e a empresa tamb\xE9m ganha XP. Quem marcou \u201CN\xE3o quero ganhar XP\u201D n\xE3o ganha nem aparece no ranking. Hoje o XP total n\xE3o expira; no ranking por per\xEDodo contam os \xFAltimos 30, 90 ou 365 dias. Achou erro na sua pontua\xE7\xE3o? Abra um chamado na Central de Ajuda.</p>
            </div>
          </div>
          <div>
            <p class="font-bold mb-1.5">Os 8 n\xEDveis: XP dividido tudinho entre as pedras, at\xE9 1.000.000</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">${levels.map((l, i) => { const fim = levels[i + 1] ? window.portalFormatXP(levels[i + 1].minXP - 1) : null; const faixa = fim ? window.portalFormatXP(l.minXP) + " a " + fim + " XP" : window.portalFormatXP(l.minXP) + " XP ou mais"; return `<div data-nivel="${escapeHTML(l.name)}" class="portal-nivel flex items-center justify-between gap-2 rounded-xl px-3 py-2 ${escapeHTML(l.color || "bg-sand-100 text-charcoal-800")} ${l.name === "Lenda do Vale" ? "ring-2 ring-ochre-500 shadow-sm" : ""}"><strong>${l.name === "Lenda do Vale" ? "\u25C6 " : ""}${escapeHTML(l.name)}</strong><span class="font-bold whitespace-nowrap">${faixa}</span></div>`; }).join("")}</div>
            <p class="text-[11px] text-charcoal-800/70 mt-2">Ao passar de n\xEDvel, aparece um aviso na sua tela: \u201CVoc\xEA passou de n\xEDvel! Voc\xEA est\xE1 no n\xEDvel Esmeralda\u201D, uma vez por n\xEDvel alcan\xE7ado.</p>
          </div>
        </div>`;
}
function xpStatementHTML(p) { /* CEO-SEM-XP-19-12 */
  if (window.portalIsCeo && window.portalIsCeo(p)) return "";
  if (p && p.naoQuerXp) return ""; /* SEM-XP-19-12 */
  const hist = [...p.xpHistory || []].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)).slice(0, 30);
  return `
        <div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-2">
          <h4 class="font-display font-bold text-sm">Extrato de XP (${window.portalFormatXP(p.xp)} XP no total)</h4>
          ${hist.length ? hist.map((h) => `
            <div class="flex justify-between gap-2 text-[11px] border-b border-sand-200/70 pb-1.5">
              <span>${escapeHTML(h.reason)}<span class="block text-charcoal-800/60">${new Date(Number(h.timestamp)).toLocaleString("pt-BR")}</span></span>
              <strong class="text-terracotta-600">${Number(h.points) >= 0 ? "+" : ""}${window.portalFormatXP(h.points)} XP</strong>
            </div>`).join("") : `<p class="text-[11px] text-charcoal-800/70">Nenhum XP registrado ainda. Complete o perfil, indique amigos ou publique um Story para come\xE7ar.</p>`}
        </div>`;
}
function renderPricingCompareBox() {
  const box = document.getElementById("pricing-compare-box");
  if (!box) return;
  const cards = [ /* VALORES-XP-19-12 */
    ["Grátis", "Anúncio de produto, vaga de emprego e story não pagam. O anúncio vale 30 dias e renovar é grátis."],
    ["Evento — R$ 89,90", "Você paga R$ 89,90 por evento. Ele fica em análise esperando a administração aprovar. Se não for aceito, o valor volta (estorno)."],
    ["Táxi — R$ 59,90/mês", "Táxi, Uber e moto-táxi que levam pessoa: R$ 59,90 fixo por mês."],
    ["Socorro — R$ 45,90/mês", "Guincho, mecânico, borracheiro e chaveiro: R$ 45,90 fixo por mês."],
    ["Guia de empresas", "Guia de comércios por enquanto sem valor definido. Daqui a 3 meses, o serviço pode passar a ser cobrado para ajudar a pagar a hospedagem do site, com aviso antes e valor divulgado pela administração."]
  ];
  box.innerHTML = `
        <h3 class="font-display text-lg font-extrabold text-charcoal-900">O que é grátis e o que paga</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          ${cards.map(([title, text]) => `<div class="p-3.5 rounded-2xl bg-sand-50 border border-sand-200 space-y-1"><strong class="font-display text-sm">${escapeHTML(title)}</strong><p class="text-[11px] text-charcoal-800/80">${escapeHTML(text)}</p></div>`).join("")}
        </div>
        <p class="text-[11px] text-charcoal-800/70">O impulsionamento hoje n\xE3o tem prazo pr\xF3prio: vale enquanto o an\xFAncio estiver ativo.</p>`;
}
function addCreditLedgerEntry(p, kind, amount, label, id) {
  if (!p || !amount) return;
  if (!Array.isArray(state.creditLedger)) state.creditLedger = [];
  const entryId = id || "ledger-" + Date.now() + "-" + Math.floor(Math.random() * 9999);
  if (state.creditLedger.some((e) => e.id === entryId)) return;
  const entry = { id: entryId, participantId: p.id, kind, amount: Number(amount), balanceAfter: Number(p.credits || 0), label, createdAt: Date.now() };
  state.creditLedger.unshift(entry);
  if (window.syncPortalItem) syncPortalItem("credito", entry);
}
function ensureCreditLedger(p) {
  if (!Array.isArray(state.creditLedger)) state.creditLedger = [];
  const mine = () => state.creditLedger.filter((e) => e.participantId === p.id);
  (state.payments || []).filter((pay) => pay.participantId === p.id && pay.status === "confirmado" && pay.creditsToGrant).forEach((pay) => {
    const base = Math.min(Number(pay.amount || pay.creditsToGrant), Number(pay.creditsToGrant));
    if (!state.creditLedger.some((e) => e.id === "ledger-pay-" + pay.id))
      state.creditLedger.push({ id: "ledger-pay-" + pay.id, participantId: p.id, kind: "compra", amount: base, balanceAfter: null, label: `Compra de cr\xE9ditos (${pay.type})`, createdAt: Number(pay.confirmedAt || pay.createdAt || Date.now()) });
    if (Number(pay.creditsToGrant) > base && !state.creditLedger.some((e) => e.id === "ledger-pay-bonus-" + pay.id))
      state.creditLedger.push({ id: "ledger-pay-bonus-" + pay.id, participantId: p.id, kind: "bonus", amount: Number(pay.creditsToGrant) - base, balanceAfter: null, label: `B\xF4nus do pacote (${pay.type})`, createdAt: Number(pay.confirmedAt || pay.createdAt || Date.now()) + 1 });
  });
  (state.boosts || []).forEach((b) => {
    const ownerId = b.participantId || (state.ads.find((a) => a.id === b.adId) || {}).authorId;
    if (ownerId !== p.id) return;
    if (!state.creditLedger.some((e) => e.id === "ledger-" + b.id))
      state.creditLedger.push({ id: "ledger-" + b.id, participantId: p.id, kind: "gasto", amount: -Number(b.creditsSpent || 5), balanceAfter: null, label: `Impulsionamento: ${b.title || "an\xFAncio"}`, createdAt: Number(b.createdAt || Date.now()) });
  });
  const sum = mine().reduce((acc, e) => acc + Number(e.amount || 0), 0);
  const balance = Number(p.credits || 0);
  if (sum !== balance && !state.creditLedger.some((e) => e.id === "ledger-opening-" + p.id)) {
    const firstAt = mine().length ? Math.min(...mine().map((e) => Number(e.createdAt || Date.now()))) - 1e3 : Date.now();
    state.creditLedger.push({ id: "ledger-opening-" + p.id, participantId: p.id, kind: "ajuste", amount: balance - sum, balanceAfter: null, label: "Ajuste de abertura (saldo anterior ao extrato)", createdAt: firstAt });
  }
  let running = 0;
  [...mine()].sort((a, b) => Number(a.createdAt) - Number(b.createdAt)).forEach((e) => {
    running += Number(e.amount || 0);
    if (e.balanceAfter === null || e.balanceAfter === void 0) e.balanceAfter = running;
  });
}
function creditStatementHTML(p) {
  ensureCreditLedger(p);
  const labels = { compra: "Compra", bonus: "B\xF4nus", gasto: "Gasto", estorno: "Estorno", ajuste: "Ajuste", "boas-vindas": "Boas-vindas" };
  const entries = state.creditLedger.filter((e) => e.participantId === p.id).sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 50);
  return `
        <div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-2">
          <h4 class="font-display font-bold text-sm">Extrato de cr\xE9ditos</h4>
          ${entries.length ? entries.map((e) => {
    var _a;
    return `
            <div class="flex justify-between gap-2 text-[11px] border-b border-sand-200/70 pb-1.5">
              <span><strong>${escapeHTML(labels[e.kind] || e.kind)}:</strong> ${escapeHTML(e.label)}<span class="block text-charcoal-800/60">${new Date(Number(e.createdAt)).toLocaleString("pt-BR")}</span></span>
              <span class="text-right"><strong class="${Number(e.amount) >= 0 ? "text-emerald-700" : "text-red-700"}">${Number(e.amount) >= 0 ? "+" : ""}${Number(e.amount)} cr\xE9d.</strong><span class="block text-charcoal-800/60">saldo ${Number((_a = e.balanceAfter) != null ? _a : p.credits)}</span></span>
            </div>`;
  }).join("") : `<p class="text-[11px] text-charcoal-800/70">Nenhuma movimenta\xE7\xE3o de cr\xE9ditos ainda.</p>`}
        </div>`;
}
function paymentStatusLabel(status) {
  return { pendente: "Aguardando confirma\xE7\xE3o", confirmado: "Aprovado", recusado: "Recusado", estornado: "Estornado", expirado: "Expirado" }[status] || status;
}
function myPaymentsHTML(p) {
  const mine = (state.payments || []).filter((pay) => pay.participantId === p.id).sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  return `
        <div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-2">
          <h4 class="font-display font-bold text-sm">Meus pagamentos</h4>
          ${mine.length ? mine.map((pay) => `
            <div class="flex justify-between gap-2 text-[11px] border-b border-sand-200/70 pb-1.5">
              <span><strong>${escapeHTML(pay.type)}</strong> \u2022 R$ ${Number(pay.amount || 0).toFixed(2).replace(".", ",")}<span class="block text-charcoal-800/60">${new Date(Number(pay.createdAt || Date.now())).toLocaleString("pt-BR")}</span></span>
              <strong class="uppercase text-terracotta-600">${escapeHTML(paymentStatusLabel(pay.status))}</strong>
            </div>`).join("") : `<p class="text-[11px] text-charcoal-800/70">Nenhum pagamento registrado ainda.</p>`}
          <p class="text-[10px] text-charcoal-800/60">A confirma\xE7\xE3o autom\xE1tica pelo servidor ainda est\xE1 sendo preparada; por enquanto o status muda quando a administra\xE7\xE3o confirma o pagamento.</p>
        </div>`;
}
window.adminRefusePayment = function(id) {
  const pay = state.payments.find((p) => p.id === id);
  if (!pay || pay.status !== "pendente") return;
  if (!confirm(`Recusar o pagamento "${pay.type}" de ${pay.participantName}?`)) return;
  pay.status = "recusado";
  pay.refusedAt = Date.now();
  if (pay.participantId) pushNotification("Pagamento recusado", "Pagamento recusado", `${pay.type} \u2014 fale com a Central de Ajuda se tiver d\xFAvida.`, pay.participantId, { dashboardTab: "carteira" });
  if (window.syncPaymentRecord) syncPaymentRecord(pay);
  saveState();
  updateNotificationBadge();
  renderAdminCentralModule();
  showToast("Pagamento recusado.");
};
window.adminRefundPayment = async function(id) {
  const pay = state.payments.find((p) => p.id === id);
  if (!pay || pay.status !== "confirmado") return;
  if (!confirm(`Estornar o pagamento "${pay.type}" de ${pay.participantName}? Os cr\xE9ditos concedidos ser\xE3o retirados do saldo.`)) return;
  pay.status = "estornado";
  pay.refundedAt = Date.now();
  if (pay.creditsGranted && pay.participantId) {
    const u = await portalFetchParticipantById(pay.participantId);
    if (u) {
      const debit = Math.min(Number(u.credits || 0), Number(pay.creditsToGrant || 0));
      u.credits = Number(u.credits || 0) - debit;
      if (debit > 0) addCreditLedgerEntry(u, "estorno", -debit, `Estorno de cr\xE9ditos (${pay.type})`, "ledger-refund-" + pay.id);
      pay.creditsGranted = false;
    }
  }
  if (pay.participantId) pushNotification("Pagamento estornado", "Pagamento estornado", `${pay.type} \u2014 veja o extrato na sua carteira.`, pay.participantId, { dashboardTab: "carteira" });
  const debited = pay.participantId ? state.participants.find((x) => x.id === pay.participantId) : null;
  if (debited && window.syncParticipantRecord) syncParticipantRecord(debited);
  if (window.syncPaymentRecord) syncPaymentRecord(pay);
  saveState();
  updateNotificationBadge();
  renderAdminCentralModule();
  showToast("Pagamento estornado.");
};
function myTicketIds() {
  try {
    return JSON.parse(localStorage.getItem("PORTAL_MY_TICKETS") || "[]");
  } catch (e) {
    return [];
  }
}
function rememberMyTicket(id) {
  const ids = myTicketIds();
  if (!ids.includes(id)) {
    ids.push(id);
    localStorage.setItem("PORTAL_MY_TICKETS", JSON.stringify(ids.slice(-100)));
  }
}
function visibleTickets() {
  var _a;
  const all = [...state.tickets || []].sort(ticketQueueSort);
  if (state.isAdmin) return all;
  const mine = new Set(myTicketIds());
  const pid = (_a = state.currentParticipant) == null ? void 0 : _a.id;
  return all.filter((t) => mine.has(t.id) || pid && t.participantId === pid);
}
function ticketQueueSort(a, b) {
  var _a, _b;
  const prio = { Urgente: 0, Alta: 1, Normal: 2, Baixa: 3 };
  const openA = ["Resolvido", "Encerrado"].includes(a.status) ? 1 : 0;
  const openB = ["Resolvido", "Encerrado"].includes(b.status) ? 1 : 0;
  return openA - openB || ((_a = prio[a.priority]) != null ? _a : 2) - ((_b = prio[b.priority]) != null ? _b : 2) || Number(b.updatedAt || b.createdAt || 0) - Number(a.updatedAt || a.createdAt || 0);
}
function syncTicket(t) {
  t.updatedAt = Date.now();
  saveState();
  if (window.syncPortalItem) syncPortalItem("chamado", t);
}
function ticketCardHTML(t, isAdminView) {
  const closed = ["Resolvido", "Encerrado"].includes(t.status);
  const replyId = (isAdminView ? "adm-ticket-reply-" : "ticket-reply-") + t.id;
  return `
        <div id="ticket-card-${escapeHTML(t.id)}" class="p-4 rounded-2xl ${isAdminView ? "bg-white border-sand-300" : "bg-sand-50 border-sand-200"} border space-y-2 text-xs">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <strong>#${escapeHTML(t.id)} \u2022 ${escapeHTML(t.subject)}${isAdminView ? ` (${escapeHTML(t.requester)} \u2022 ${escapeHTML(t.city || "")})` : ""}</strong>
            <span class="flex items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-900">${escapeHTML(t.priority || "Normal")}</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-sand-200 text-charcoal-900">${escapeHTML(t.status)}</span>
            </span>
          </div>
          <p>${escapeHTML(t.description)}</p>
          ${t.attachmentUrl ? `<img loading="lazy" decoding="async" src="${escapeHTML(t.attachmentUrl)}" alt="Anexo do chamado" class="h-20 rounded-xl object-cover" />` : ""}
          <div class="space-y-1.5 pt-2 border-t border-sand-200">
            ${(t.messages || []).map((m) => `<p class="text-[11px]"><strong>${escapeHTML(m.sender)}:</strong> ${escapeHTML(m.text)} <span class="text-charcoal-800/50">${new Date(Number(m.timestamp)).toLocaleString("pt-BR")}</span></p>`).join("")}
          </div>
          ${t.rating ? `<p class="text-[11px] font-bold text-ochre-600">Avalia\xE7\xE3o do atendimento: ${"\u2605".repeat(Number(t.rating))}${"\u2606".repeat(5 - Number(t.rating))}</p>` : ""}
          ${isAdminView ? `
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <select autocomplete="off" onchange="adminUpdateTicketStatus('${t.id}', this.value)" class="px-2.5 py-1.5 bg-sand-50 border border-sand-300 rounded-lg font-bold">
                ${["Recebido", "Em andamento", "Aguardando usu\xE1rio", "Resolvido", "Encerrado"].map((s) => `<option value="${s}" ${t.status === s ? "selected" : ""}>${s}</option>`).join("")}
              </select>
            </div>` : ""}
          <div class="flex gap-2 pt-1">
            <input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="${replyId}" placeholder="${isAdminView ? "Responder ao usu\xE1rio..." : "Responder / complementar..."}" class="flex-1 px-3 py-2 bg-white border border-sand-300 rounded-xl" />
            <button type="button" onclick="replyTicket('${t.id}', ${isAdminView ? "true" : "false"})" class="px-3.5 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Enviar</button>
          </div>
          ${!isAdminView ? `
            <div class="flex flex-wrap items-center gap-2">
              ${closed ? `<button type="button" onclick="reopenTicket('${t.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">Reabrir chamado</button>` : `<button type="button" onclick="closeTicket('${t.id}')" class="px-3 py-1.5 rounded-lg bg-white border border-sand-300 font-bold">Encerrar chamado</button>`}
              ${closed && !t.rating ? `
                <select autocomplete="off" id="ticket-rating-${escapeHTML(t.id)}" class="px-2.5 py-1.5 bg-white border border-sand-300 rounded-lg font-bold">
                  <option value="5">\u2605\u2605\u2605\u2605\u2605 \xD3timo</option><option value="4">\u2605\u2605\u2605\u2605 Bom</option><option value="3">\u2605\u2605\u2605 Regular</option><option value="2">\u2605\u2605 Ruim</option><option value="1">\u2605 P\xE9ssimo</option>
                </select>
                <button type="button" onclick="rateTicket('${t.id}')" class="px-3 py-1.5 rounded-lg bg-ochre-500/20 text-ochre-600 font-bold">Avaliar atendimento</button>` : ""}
            </div>` : ""}
        </div>`;
}
window.replyTicket = function(id, isAdminView) {
  const t = state.tickets.find((x) => x.id === id);
  const input = document.getElementById((isAdminView ? "adm-ticket-reply-" : "ticket-reply-") + id);
  const text = input == null ? void 0 : input.value.trim();
  if (!t || !text) return;
  const sender = isAdminView ? "Portal BR-367 (suporte)" : state.currentParticipant ? `${state.currentParticipant.firstName} ${state.currentParticipant.lastName}` : t.requester;
  if (!Array.isArray(t.messages)) t.messages = [];
  t.messages.push({ sender, text, timestamp: Date.now() });
  if (isAdminView && !["Resolvido", "Encerrado"].includes(t.status)) t.status = "Aguardando usu\xE1rio";
  if (!isAdminView && t.status === "Aguardando usu\xE1rio") t.status = "Em andamento";
  if (!isAdminView && ["Resolvido", "Encerrado"].includes(t.status)) t.status = "Em andamento";
  syncTicket(t);
  if (isAdminView && t.participantId) {
    pushNotification("Resposta de suporte", `Resposta no chamado ${t.id}`, text.slice(0, 120), t.participantId, { sectionId: "central-ajuda", ticketId: t.id });
    saveState();
    updateNotificationBadge();
  }
  renderPublicTickets();
  if (state.isAdmin) renderAdminCentralModule();
  showToast("Mensagem enviada no chamado!");
};
window.closeTicket = function(id) {
  const t = state.tickets.find((x) => x.id === id);
  if (!t || !confirm(`Encerrar o chamado ${id}?`)) return;
  t.status = "Encerrado";
  t.closedAt = Date.now();
  syncTicket(t);
  renderPublicTickets();
  showToast("Chamado encerrado. Voc\xEA pode avaliar o atendimento.");
};
window.reopenTicket = function(id) {
  const t = state.tickets.find((x) => x.id === id);
  if (!t) return;
  t.status = "Em andamento";
  t.closedAt = null;
  syncTicket(t);
  renderPublicTickets();
  showToast("Chamado reaberto!");
};
window.rateTicket = function(id) {
  const t = state.tickets.find((x) => x.id === id);
  const sel = document.getElementById("ticket-rating-" + id);
  if (!t || !sel) return;
  t.rating = Number(sel.value);
  syncTicket(t);
  renderPublicTickets();
  showToast("Obrigado pela avalia\xE7\xE3o!");
};
function visibleNotifications() {
  var _a;
  const pid = (_a = state.currentParticipant) == null ? void 0 : _a.id;
  return (state.notifications || []).filter((n) => state.isAdmin || (n.targetUserId !== "admin" && (!n.targetUserId || pid && n.targetUserId === pid)));
}
window.openNotificationItem = function(id) {
  const n = state.notifications.find((x) => x.id === id);
  if (!n) return;
  n.read = true;
  n.updatedAt = Date.now();
  saveState();
  updateNotificationBadge();
  if (window.syncPortalItem) syncPortalItem("notificacao", n);
  closeModal("notifications-modal");
  const link = n.link || {};
  if (link.dashboardTab && state.currentParticipant) {
    openParticipantDashboard(link.dashboardTab);
    return;
  }
  const target = link.ticketId && document.getElementById("ticket-card-" + link.ticketId) || link.sectionId && document.getElementById(link.sectionId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.style.outline = "3px solid #c2410c";
    setTimeout(() => {
      target.style.outline = "";
    }, 2500);
  }
};
function logAdminAction(action, detail) {
  if (!Array.isArray(state.adminAuditLog)) state.adminAuditLog = [];
  const entry = { id: "audit-" + Date.now() + "-" + Math.floor(Math.random() * 9999), actor: "Administração", action, detail: String(detail || ""), createdAt: Date.now() };
  state.adminAuditLog.unshift(entry);
  state.adminAuditLog = state.adminAuditLog.slice(0, 300);
  if (window.syncPortalItem) syncPortalItem("trilha", entry);
}
const ADMIN_ACTION_LABELS = {
  adminToggleParticipantSuspend: "Suspender/reativar usu\xE1rio",
  adminDeleteParticipant: "Excluir usu\xE1rio",
  adminToggleCityActive: "Pausar/ativar cidade",
  adminApproveMonumentPhoto: "Aprovar foto de monumento",
  adminRejectMonumentPhoto: "Recusar foto de monumento",
  adminResolveReport: "Manter/resolver den\xFAncia",
  adminDeleteReport: "Excluir den\xFAncia",
  adminSetAdStatus: "Mudar status de an\xFAncio",
  adminDeleteAd: "Excluir an\xFAncio",
  adminDeleteStory: "Excluir story",
  adminSetPortalItemStatus: "Mudar status de item",
  adminDeletePortalItem: "Excluir item",
  adminSavePricingConfig: "Salvar pre\xE7os de pacotes",
  adminConfirmPayment: "Confirmar pagamento",
  adminRefusePayment: "Recusar pagamento",
  adminRefundPayment: "Estornar pagamento",
  adminSaveRechargeConfig: "Salvar estado da recarga",
  adminSaveBestOfMonthRef: "Salvar m\xEAs Melhor do M\xEAs",
  adminSaveAwardReg: "Salvar regulamento do Pr\xEAmio",
  adminUpdateTicketStatus: "Mudar status de chamado",
  adminSaveLegalInfo: "Salvar dados legais",
  adminSaveGlobalSettings: "Salvar configura\xE7\xF5es globais",
  adminSetCompanyStatus: "Mudar status de empresa",
  adminDeleteCompany: "Excluir empresa"
};
Object.keys(ADMIN_ACTION_LABELS).forEach((name) => {
  const original = window[name];
  if (typeof original !== "function" || original._auditWrapped) return;
  const wrapped = function(...args) {
    if (/Delete/.test(name) && !confirm("Tem certeza? Esta exclus\xE3o vale para todo mundo e n\xE3o tem desfazer.")) return;
    const result = original.apply(this, args);
    logAdminAction(ADMIN_ACTION_LABELS[name], args.filter((a) => typeof a === "string" || typeof a === "number").join(" \u2022 "));
    saveState();
    return result;
  };
  wrapped._auditWrapped = true;
  window[name] = wrapped;
});
const ADMIN_PAGE_SIZE = 12;
window.adminGoPage = function(boxIdx, page) {
  const box = document.querySelector(`[data-admin-page-box="${boxIdx}"]`);
  if (!box) return;
  const totalPages = Math.max(1, Math.ceil(box.children.length / ADMIN_PAGE_SIZE));
  const p = Math.min(Math.max(1, page), totalPages);
  box.dataset.adminPage = p;
  [...box.children].forEach((child, i) => {
    child.style.display = i >= (p - 1) * ADMIN_PAGE_SIZE && i < p * ADMIN_PAGE_SIZE ? "" : "none";
  });
  const label = document.getElementById("admin-page-label-" + boxIdx);
  if (label) label.textContent = `P\xE1gina ${p} de ${totalPages} (${box.children.length} itens)`;
  const prev = document.getElementById("admin-page-prev-" + boxIdx);
  const next = document.getElementById("admin-page-next-" + boxIdx);
  if (prev) prev.disabled = p <= 1;
  if (next) next.disabled = p >= totalPages;
};
function applyAdminPagination() {
  const ws = document.getElementById("admin-central-workspace");
  if (!ws) return;
  let idx = 0;
  ws.querySelectorAll(".space-y-2\\.5, .space-y-2, .grid").forEach((box) => {
    if (box.children.length <= ADMIN_PAGE_SIZE) return;
    if (box.querySelector(":scope > .space-y-2\\.5, :scope > .grid")) return;
    const boxIdx = idx++;
    box.dataset.adminPageBox = boxIdx;
    const controls = document.createElement("div");
    controls.className = "flex items-center justify-between gap-2 pt-2";
    controls.innerHTML = `
          <button type="button" id="admin-page-prev-${boxIdx}" onclick="adminGoPage(${boxIdx}, Number(document.querySelector('[data-admin-page-box=\\"${boxIdx}\\"]').dataset.adminPage || 1) - 1)" class="px-3 py-1.5 rounded-lg bg-white border border-sand-300 font-bold disabled:opacity-40">\u2190 Anterior</button>
          <span id="admin-page-label-${boxIdx}" class="font-bold text-charcoal-800/70"></span>
          <button type="button" id="admin-page-next-${boxIdx}" onclick="adminGoPage(${boxIdx}, Number(document.querySelector('[data-admin-page-box=\\"${boxIdx}\\"]').dataset.adminPage || 1) + 1)" class="px-3 py-1.5 rounded-lg bg-white border border-sand-300 font-bold disabled:opacity-40">Pr\xF3xima \u2192</button>`;
    box.after(controls);
    window.adminGoPage(boxIdx, 1);
  });
}
function appendAdminOverviewExtras() {
  if (state.activeAdminModule !== "relatorios") return;
  const ws = document.getElementById("admin-central-workspace");
  if (!ws || document.getElementById("admin-overview-extras")) return;
  const pendingPayments = (state.payments || []).filter((p) => p.status === "pendente").length;
  const openTickets = (state.tickets || []).filter((t) => !["Resolvido", "Encerrado"].includes(t.status)).length;
  const pendingModeration = (state.ads || []).filter((a) => a.status === "pendente").length + ["events", "foodPlaces", "mobilityDrivers", "emergencyProviders"].reduce((acc, k) => acc + (state[k] || []).filter((i) => i.status === "pendente").length, 0) + (state.reports || []).filter((r) => r.status === "pendente").length;
  const pays = state.payments || [];
  const sumBy = (status) => pays.filter((p) => p.status === status).reduce((acc, p) => acc + Number(p.amount || 0), 0);
  const money = (v) => "R$ " + Number(v || 0).toFixed(2).replace(".", ",");
  const creditsIn = (state.creditLedger || []).filter((e) => Number(e.amount) > 0).reduce((acc, e) => acc + Number(e.amount), 0);
  const creditsOut = (state.creditLedger || []).filter((e) => Number(e.amount) < 0).reduce((acc, e) => acc - Number(e.amount), 0);
  const div = document.createElement("div");
  div.id = "admin-overview-extras";
  div.className = "space-y-4";
  div.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200"><span class="text-[10px] uppercase text-charcoal-800/60">Pagamentos pendentes</span><p class="font-display font-extrabold text-2xl mt-1">${pendingPayments}</p></div>
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200"><span class="text-[10px] uppercase text-charcoal-800/60">Chamados abertos</span><p class="font-display font-extrabold text-2xl mt-1">${openTickets}</p></div>
          <div class="p-4 rounded-2xl bg-amber-50 border border-amber-200"><span class="text-[10px] uppercase text-charcoal-800/60">Modera\xE7\xE3o pendente</span><p class="font-display font-extrabold text-2xl mt-1">${pendingModeration}</p></div>
        </div>
        <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-2">
          <h4 class="font-display font-bold text-sm">Movimenta\xE7\xF5es financeiras registradas no Portal</h4>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
            <p><span class="block text-charcoal-800/60">Confirmado</span><strong class="text-emerald-700">${money(sumBy("confirmado"))}</strong></p>
            <p><span class="block text-charcoal-800/60">Aguardando confirma\xE7\xE3o</span><strong class="text-amber-700">${money(sumBy("pendente"))}</strong></p>
            <p><span class="block text-charcoal-800/60">Recusado</span><strong>${money(sumBy("recusado"))}</strong></p>
            <p><span class="block text-charcoal-800/60">Estornado</span><strong class="text-red-700">${money(sumBy("estornado"))}</strong></p>
            <p><span class="block text-charcoal-800/60">Cr\xE9ditos concedidos</span><strong>${creditsIn} cr\xE9d.</strong></p>
            <p><span class="block text-charcoal-800/60">Cr\xE9ditos usados/estornados</span><strong>${creditsOut} cr\xE9d.</strong></p>
          </div>
          <p class="text-[10px] text-charcoal-800/60">Valores dos registros do Portal (solicita\xE7\xF5es e confirma\xE7\xF5es da administra\xE7\xE3o). A confirma\xE7\xE3o autom\xE1tica da InfinitePay ainda n\xE3o est\xE1 pronta: confira o valor recebido no aplicativo da InfinitePay antes de confirmar.</p>
        </div>
        <div class="bg-white border border-sand-300 rounded-2xl p-4 space-y-2">
          <h4 class="font-display font-bold text-sm">Trilha de a\xE7\xF5es do admin (\xFAltimas ${(state.adminAuditLog || []).slice(0, 30).length})</h4>
          ${(state.adminAuditLog || []).slice(0, 30).map((e) => `<p class="text-[11px] border-b border-sand-200/70 pb-1"><strong>${escapeHTML(e.action)}</strong>${e.detail ? " \u2022 " + escapeHTML(e.detail) : ""}<span class="block text-charcoal-800/60">${escapeHTML(String(e.actor || "").includes("@") ? "Administração" : e.actor)} \u2022 ${new Date(Number(e.createdAt)).toLocaleString("pt-BR")}</span></p>`).join("") || `<p class="text-[11px] text-charcoal-800/70">Nenhuma a\xE7\xE3o registrada ainda nesta vers\xE3o.</p>`}
        </div>`;
  ws.appendChild(div);
}
const _renderAdminCentralModuleOriginal = renderAdminCentralModule;
renderAdminCentralModule = function() {
  _renderAdminCentralModuleOriginal();
  appendAdminOverviewExtras();
  applyAdminPagination();
};
const _renderAllPortalSectionsOriginal = renderAllPortalSections;
renderAllPortalSections = function() {
  _renderAllPortalSectionsOriginal();
  try {
    renderXpHowItWorks();
  } catch (e) {
  }
};
renderXpHowItWorks();
function updateLaunchCountdown() {
  const el = document.getElementById("hero-countdown-badge");
  if (!el) return;
  const target = (/* @__PURE__ */ new Date("2027-01-05T00:00:00-03:00")).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    el.textContent = "Portal no ar \u2022 55 Cidades do Vale";
  } else {
    const days = Math.ceil(diff / 864e5);
    el.textContent = `Faltam ${days} dia(s) para 05/01/2027`;
  }
}
function renderAllPortalSections() {
  const fila = [
    renderCityMonumentCard,
    renderStoriesBar,
    renderCategoriesAndAds,
    renderEventsSection,
    window.portalRenderCommunityRecipes,
    renderFoodSection,
    renderMobilityAndEmergency,
    renderDirectorySection,
    initRankingsAndBestOfMonthUI,
    renderAwardSection,
    renderPricingAndCommercialSection,
    renderPublicTickets,
    renderInstitutionalSection
  ];
  const proxima = () => {
    const fn = fila.shift();
    if (!fn) return;
    try {
      fn();
    } catch (e) {
      console.warn(e);
    }
    if (fila.length) setTimeout(proxima, 30);
  };
  proxima();
}
window.addEventListener("DOMContentLoaded", () => {
  const passo = (fn) => {
    try {
      fn();
    } catch (e) {
      console.warn(e);
    }
  };
  passo(loadState);
  passo(populateCityDropdowns);
  passo(() => {
    if (typeof updatePortalClock === "function") updatePortalClock();
  });
  passo(() => {
    const cidadeUrl = new URLSearchParams(location.search).get("cidade");
    changeSelectedCity(ALL_55_CITY_NAMES.includes(cidadeUrl) ? cidadeUrl : state.selectedCity);
  });
  passo(updateParticipantTopbarUI);
  passo(() => {
    if (typeof updatePortalClock === "function") updatePortalClock();
  });
  passo(updateAdminHeaderLabels);
  passo(updateNotificationBadge);
  passo(updateLaunchCountdown);
  window.__portalMainReady = true;
  passo(renderAllPortalSections);
  passo(() => window.portalOpenSharedAdFromUrl());
  passo(() => { if (window.portalApplyReferralFromUrl) window.portalApplyReferralFromUrl(); });
});
