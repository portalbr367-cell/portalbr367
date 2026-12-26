
    /* SEGURANCA-SEO-16-12: aviso amigável sem conexão + app instalável */
    (function () {
      function banner(show) {
        var el = document.getElementById("portal-offline-banner");
        if (show && !el) {
          el = document.createElement("div");
          el.id = "portal-offline-banner";
          el.setAttribute("role", "status");
          el.className = "bg-charcoal-900 text-white text-sm font-bold rounded-2xl px-4 py-3 shadow-2xl text-center";
          el.textContent = "Você está offline, mostrando o que já estava salvo. Postar, pagar e entrar em conta nova precisam de internet."; /* OFFLINE-17-12 */
          document.body.appendChild(el);
        } else if (!show && el) { el.remove(); }
      }
      window.addEventListener("offline", function () { banner(true); });
      window.addEventListener("online", function () { banner(false); if (window.showToast) showToast("Conexão de volta!"); });
      if (!navigator.onLine) banner(true);
      /* ATUALIZACAO-AUTOMATICA-19-12: quem entra ja esta na
         versao nova. Busca atualizacao ao abrir, ao voltar pra
         aba e quando a internet volta; versao nova recarrega
         UMA vez so (trava na sessao, sem loop) e sem apagar
         cadastro nem cidade salvos no aparelho. */
      window.portalRecarregarNovaVersao = function () {
        try {
          var ultimo = Number(sessionStorage.getItem("PORTAL_BR367_AUTO_RELOAD_AT") || 0);
          if (ultimo && Date.now() - ultimo < 15000) return false;
          sessionStorage.setItem("PORTAL_BR367_AUTO_RELOAD_AT", String(Date.now()));
        } catch (e) {}
        try { window.location.reload(); } catch (e) {}
        return true;
      };
      if ("serviceWorker" in navigator) {
        var hadController = !!navigator.serviceWorker.controller;
        /* CORRECAO-CARREGAMENTO-25-12: versao nova entra na
           proxima abertura, sem recarregar no meio do uso
           (recarregar travava o celular da Adellia). */
        window.addEventListener("load", function () {
          navigator.serviceWorker.register("/sw.js?v=13", { updateViaCache: "none" })
            .then(function (reg) {
              function buscarNova() { reg.update().catch(function () {}); }
              if (reg.waiting && navigator.serviceWorker.controller)
                reg.waiting.postMessage({ type: "PORTAL_SKIP_WAITING" });
              reg.addEventListener("updatefound", function () {
                var novo = reg.installing;
                if (!novo) return;
                novo.addEventListener("statechange", function () {
                  if (novo.state === "installed" && navigator.serviceWorker.controller)
                    novo.postMessage({ type: "PORTAL_SKIP_WAITING" });
                });
              });
              buscarNova();
              setInterval(buscarNova, 900000);
              document.addEventListener("visibilitychange", function () {
                if (!document.hidden) buscarNova();
              });
              window.addEventListener("online", buscarNova);
            }).catch(function () {});
        });
      }
    })();
  
;

    /* NUVENS-ATRAS-BARRA-FIXA-16-12: barrinha fixa ao rolar.
       Aparece so depois que o topo grande sai da tela e mostra
       a cidade selecionada + a secao que a pessoa esta vendo. */
    (function () {
      var LABELS = {
        "hero-portal": "Início",
        "versiculo-topo": "Versículo do dia",
        "stories-bar": "Stories ao Vivo",
        "cidade-monumento-card": "Igreja Matriz",
        "conheca-turmalina": "Conheça a cidade",
        "conheca-cidade": "Conheça a cidade",
        "artesanato-vale": "Artesanato do Vale",
        "receita-versiculo": "Receita do dia",
        "portal-banners-slot": "Destaques",
        "categorias-classificados": "Classificados",
        "agenda-eventos": "O que tá tendo na cidade",
        "onde-comer": "Onde Comer & Sair",
        "mobilidade-socorro": "Uber/Táxi & Socorro",
        "guia-turismo": "Empresas & Profissionais",
        "rankings-melhor-mes": "Rankings & XP",
        "premio-br367": "Prêmio Portal BR-367",
        "anuncie-aqui": "Evento e valores",
        "central-ajuda": "Central de Ajuda",
        "institucional-lgpd": "Institucional & LGPD"
      };
      var bar, label, header, ticking = false;
      function cityName() {
        var el = document.querySelector("#portal-city-hero-name .city-hero-label");
        return el ? el.textContent.trim().replace(/^MG \u00B7 /, "").replace(/ \u00B7 MG$/, "") + "-MG" : "Turmalina-MG";
      }
      function currentSection() {
        var ids = Object.keys(LABELS), found = "hero-portal";
        for (var i = 0; i < ids.length; i++) {
          var el = document.getElementById(ids[i]);
          if (!el || el.offsetHeight === 0) continue;
          if (el.getBoundingClientRect().top <= 120) found = ids[i];
        }
        return found;
      }
      function update() {
        ticking = false;
        if (!bar || !header) return;
        bar.classList.toggle("is-visible", header.getBoundingClientRect().bottom <= 8);
        var id = currentSection();
        var text = LABELS[id];
        if (label.textContent !== text) label.textContent = text;
      }
      function requestUpdate() {
        if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
      }
      function init() {
        bar = document.getElementById("portal-mini-bar");
        label = document.getElementById("portal-mini-section");
        header = document.querySelector("header.portal-main-header");
        if (!bar || !label || !header) return;
        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate);
        window.addEventListener("hashchange", requestUpdate);
        update();
      }
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
      } else { init(); }
    })();
  
;

    /* CEU-NOTURNO-ESCURO-16-12: fase de verdade da lua, pela data.
       Adellia: "E conforme a lua esta". Conta os dias desde uma lua
       nova conhecida (06/01/2000) no ciclo de 29,53 dias e desenha a
       parte iluminada; muda sozinha dia a dia, sem internet. */
    (function () {
      var SYNODIC = 29.530588853;
      var KNOWN_NEW = Date.UTC(2000, 0, 6, 18, 14);
      function moonPhase(now) {
        var days = ((now || new Date()).getTime() - KNOWN_NEW) / 86400000;
        var age = ((days % SYNODIC) + SYNODIC) % SYNODIC;
        var p = age / SYNODIC;
        var illum = (1 - Math.cos(2 * Math.PI * p)) / 2;
        var name = illum < 0.03 ? "nova"
          : p < 0.22 ? "crescente"
          : p < 0.28 ? "quarto-crescente"
          : p < 0.47 ? "crescente-gibosa"
          : p < 0.53 ? "cheia"
          : p < 0.72 ? "minguante-gibosa"
          : p < 0.78 ? "quarto-minguante"
          : "minguante";
        var label = { "nova": "Lua nova", "crescente": "Lua crescente",
          "quarto-crescente": "Quarto crescente", "crescente-gibosa": "Lua crescente",
          "cheia": "Lua cheia", "minguante-gibosa": "Lua minguante",
          "quarto-minguante": "Quarto minguante", "minguante": "Lua minguante" }[name];
        return { age: age, p: p, illum: illum, name: name, label: label, waxing: p < 0.5 };
      }
      function applyMoon() {
        var header = document.querySelector("header.portal-main-header");
        var moon = document.querySelector(".portal-sky-fx .fx-moon");
        if (!header || !moon) return;
        var m = moonPhase(new Date());
        header.setAttribute("data-moon-phase", m.name);
        var size = moon.clientWidth || 76;
        /* hemisferio sul: crescente acende do lado esquerdo,
           minguante do direito. A sombra interna dourada cresce
           conforme a parte iluminada: nova = so contorno, cheia = disco. */
        var off = Math.round(size * (0.10 + 0.95 * m.illum));
        var x = m.waxing ? off : -off;
        var y = Math.round(size * 0.16);
        moon.style.background = "transparent";
        moon.style.boxShadow = "inset " + x + "px " + y + "px 0 0 #F6C453";
        moon.style.border = m.illum < 0.03
          ? "1.5px solid rgba(246,196,83,.45)" : "1.5px solid transparent";
        moon.style.filter = "drop-shadow(0 0 " + Math.round(6 + 14 * m.illum) +
          "px rgba(246,196,83," + (0.35 + 0.5 * m.illum).toFixed(2) + "))";
        moon.setAttribute("title", m.label);
        moon.setAttribute("aria-label", m.label);
      }
      window.portalMoonPhase = moonPhase;
      window.applyPortalMoon = applyMoon;
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", applyMoon);
      } else { applyMoon(); }
      setInterval(applyMoon, 3600000);
    })();
  
;

    /* ABAS-FECHAM-AO-SAIR-17-12: aba aberta fica aberta enquanto a
       pessoa esta na parte; rolou pra longe (pra cima ou pra baixo),
       fecha sozinha. Sem pulo da pagina ao fechar fora da tela. */
    (function () {
      var MARGEM = 500; /* px de folga alem da tela antes de fechar */
      var observadas = new WeakSet();
      function secaoDe(d) {
        return d.closest("section[id]") || d.parentElement;
      }
      function fecharSecao(sec) {
        /* CHAPADA-CLICA-20-12: Conheca a cidade so fecha no
           clique de novo, nunca sozinho ao rolar pra longe. */
        var abertas = Array.prototype.filter.call(
          sec.querySelectorAll("details[open]"),
          function (d) { return !d.closest("#conheca-cidade, #conheca-turmalina"); });
        if (!abertas.length) return;
        var acima = sec.getBoundingClientRect().bottom < 0;
        var antes = sec.offsetHeight;
        var raiz = document.documentElement;
        var ancoraAntes = raiz.style.overflowAnchor;
        raiz.style.overflowAnchor = "none";
        abertas.forEach(function (d) { d.open = false; });
        if (acima) {
          /* encolheu acima da tela: compensa pra nao dar pulo */
          var delta = antes - sec.offsetHeight;
          if (delta > 0) window.scrollBy(0, -delta);
        }
        requestAnimationFrame(function () {
          raiz.style.overflowAnchor = ancoraAntes;
        });
      }
      var io = ("IntersectionObserver" in window) ? new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (e) {
            if (!e.isIntersecting) fecharSecao(e.target);
          });
        }, { rootMargin: MARGEM + "px 0px " + MARGEM + "px 0px" }) : null;
      function registrar() {
        if (!io) return;
        document.querySelectorAll("details").forEach(function (d) {
          var sec = secaoDe(d);
          if (sec && !observadas.has(sec)) {
            observadas.add(sec);
            io.observe(sec);
          }
        });
      }
      var agendado = false;
      function iniciar() {
        registrar();
        if (!document.body) return;
        new MutationObserver(function () {
          if (agendado) return;
          agendado = true;
          requestAnimationFrame(function () { agendado = false; registrar(); });
        }).observe(document.body, { childList: true, subtree: true });
      }
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar);
      } else { iniciar(); }
    })();
  
;

    /* FUNCIONA-SEM-CDN-17-12: vigia da abertura */
    setTimeout(function () {
      if (window.__portalMainReady) return;
      var b = document.createElement("button");
      b.textContent = "A página demorou pra abrir. Toque aqui pra recarregar.";
      b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;padding:14px;border-radius:14px;border:0;background:#9E422B;color:#fff;font-weight:700;font-size:15px";
      b.onclick = function () { location.reload(); };
      document.body.appendChild(b);
    }, 9000);
  
;

    /* REACOES-PEDIDO-17-12: reação com emoji (uma por pessoa, pode trocar) + pedido profissional */
    (function () {
      var EMOJIS = ["❤️", "👍", "😍", "👏", "🔥", "😮"];
      function uid() {
        try { if (typeof state !== "undefined" && state.currentParticipant) return state.currentParticipant.id; } catch (e) {}
        var id = localStorage.getItem("portalbr367_guest_id");
        if (!id) { id = "guest-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8); localStorage.setItem("portalbr367_guest_id", id); }
        return id;
      }
      function reactionsOf(item) {
        if (!item.reactions || typeof item.reactions !== "object") item.reactions = {};
        (Array.isArray(item.likes) ? item.likes : []).forEach(function (u) { if (!item.reactions[u]) item.reactions[u] = "❤️"; });
        return item.reactions;
      }
      window.portalReactionTotal = function (item) { return Object.keys(reactionsOf(item)).length; };
      function counts(item) {
        var r = reactionsOf(item), c = {};
        Object.keys(r).forEach(function (u) { c[r[u]] = (c[r[u]] || 0) + 1; });
        return c;
      }
      window.portalReactionBarHTML = function (item, kind) {
        var mine = reactionsOf(item)[uid()], c = counts(item);
        return '<span class="portal-reaction-bar" role="group" aria-label="Reagir com emoji">' + EMOJIS.map(function (e) {
          return '<button type="button" class="portal-reaction-btn' + (mine === e ? " mine" : "") + '" aria-pressed="' + (mine === e) + '" title="Reagir ' + e + '" onclick="event.stopPropagation();portalReact(\'' + kind + '\',\'' + item.id + '\',\'' + e + '\')">' + e + (c[e] ? "<small>" + c[e] + "</small>" : "") + "</button>";
        }).join("") + "</span>";
      };
      function findItem(kind, id) {
        try {
          if (kind === "story") return (state.stories || []).find(function (s) { return s.id === id; });
          return (state.ads || []).find(function (a) { return a.id === id; });
        } catch (e) { return null; }
      }
      window.portalReact = function (kind, id, emoji) {
        var item = findItem(kind, id); if (!item) return;
        var r = reactionsOf(item), me = uid();
        if (r[me] === emoji) delete r[me]; else r[me] = emoji;
        item.likes = Object.keys(r);
        try { saveState(); } catch (e) {}
        try {
          if (typeof supabaseAds === "function") supabaseAds("POST", { id: "react-" + id + "-" + me, data: { _type: "portal_reaction", id: "react-" + id + "-" + me, targetKind: kind, targetId: id, userId: me, emoji: r[me] || "", updatedAt: Date.now() } });
        } catch (e) {}
        if (kind === "story") { window.portalRenderStoryReactions(item); var el = document.getElementById("story-viewer-likes"); if (el) el.textContent = window.portalReactionTotal(item); }
        else if (typeof renderAdsSection === "function") renderAdsSection();
      };
      window.portalRenderStoryReactions = function (story) {
        var bar = document.getElementById("story-reaction-bar");
        if (bar && story) bar.innerHTML = window.portalReactionBarHTML(story, "story");
      };
      window.applyPortalStoryContacts = function (all) {
        (all || []).filter(function (a) { return a._type === "portal_story_contact" && a.storyId; }).forEach(function (a) {
          var st = (state.stories || []).find(function (x) { return x.id === a.storyId; });
          if (st) { st.protectedPhone = a.protectedPhone || st.protectedPhone; st.authorId = a.authorId || st.authorId; st.authorUsername = a.authorUsername || st.authorUsername; }
        });
      };
      if (window.__portalLastAdsAll) window.applyPortalStoryContacts(window.__portalLastAdsAll);
      window.applyPortalReactions = function (all) {
        (all || []).filter(function (a) { return a._type === "portal_reaction" && a.targetId && a.userId; })
          .sort(function (a, b) { return Number(a.updatedAt || 0) - Number(b.updatedAt || 0); })
          .forEach(function (a) {
            var item = findItem(a.targetKind, a.targetId); if (!item) return;
            var r = reactionsOf(item);
            if (a.emoji) r[a.userId] = a.emoji; else delete r[a.userId];
            item.likes = Object.keys(r);
          });
      };
      function openOrder(phone, msg) {
        var d = String(phone || "").replace(/\D/g, "");
        if (!d) { if (typeof showToast === "function") showToast("Contato indisponível no momento.", "error"); return; }
        if (!d.startsWith("55")) d = "55" + d;
        window.open("https://wa.me/" + d + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      }
      function requireLogin() {
        try {
          if (typeof state !== "undefined" && state.currentParticipant) return true;
        } catch (e) {}
        if (typeof showToast === "function") showToast("Faça seu cadastro ou login antes de fazer o pedido.", "error");
        if (typeof openParticipantGate === "function") openParticipantGate();
        return false;
      }
      window.portalOrderAd = function (adId, tipo) {
        if (!requireLogin()) return;
        var ad = null;
        try { ad = (state.ads || []).find(function (a) { return a.id === adId; }) || (state.mobilityDrivers || []).find(function (a) { return a.id === adId; }) || (state.emergencyProviders || []).find(function (a) { return a.id === adId; }); } catch (e) {}
        if (!ad) return;
        if (ad.concludedStatus) { showToast("Isso já foi vendido ou encerrado e não está mais disponível.", "error"); return; } /* PRAZOS-19-12 */
        var owner = null;
        try { owner = (state.participants || []).find(function (p) { return p.id === ad.authorId; }); } catch (e) {}
        var phone = (owner && owner.whatsapp) || ad.protectedPhone || "";
        /* PEDIDO-SEM-LINK-19-12: sem link na mensagem, so
           Vim pelo Portal BR-367 + anuncio/cidade. */
        var msg = tipo === "disponivel"
          ? "Olá! Vim pelo Portal BR-367. Vi seu anúncio \"" + ad.title + "\" (" + (ad.city || "") + "). Esse item ainda está disponível?"
          : "Olá! Vim pelo Portal BR-367. Esse item ainda está disponível? Quero fazer um pedido: \"" + ad.title + "\" (" + (ad.city || "") + ").";
        try { pushNotification("Novo pedido", "Pedido em \"" + ad.title + "\"", state.currentParticipant.firstName + " quer fazer um pedido.", ad.authorId); } catch (e) {}
        openOrder(phone, msg);
      };
      window.portalOrderStory = function (tipo) {
        if (!requireLogin()) return;
        var story = null;
        try { story = getActiveCityStories()[activeStoryIndex]; } catch (e) {}
        if (!story) return;
        var owner = null;
        try { owner = (state.participants || []).find(function (p) { return p.id === story.authorId; }); } catch (e) {}
        var phone = (owner && owner.whatsapp) || story.protectedPhone || "";
        var item = story.caption || ("story de " + (story.authorName || ""));
        var msg = tipo === "disponivel"
          ? "Olá! Vim pelo Portal BR-367. Vi seu story (" + (story.city || "") + "): \"" + item + "\". Esse item ainda está disponível?"
          : "Olá! Vim pelo Portal BR-367. Esse item ainda está disponível? Quero fazer um pedido: \"" + item + "\" (" + (story.city || "") + ").";
        openOrder(phone, msg);
      };
    })();
  
;

    /* AVISO-ENTRADA-17-12 */
    (function () {
      var closedThisEntry = {};   /* X: fecha so nesta entrada */
      var current = null, lastFocus = null, adminImage = "", shownId = "";

      function cfg() {
        var c = null;
        try {
          var all = window.__portalLastAdsAll || [];
          all.filter(function (a) { return a && a._type === "portal_entry_notice"; })
            .sort(function (a, b) { return Number(a.updatedAt || 0) - Number(b.updatedAt || 0); })
            .forEach(function (a) { c = a; });
        } catch (e) {}
        if (!c) { try { c = (state.settings && state.settings.entryNotice) || null; } catch (e) {} }
        return c || { enabled: true };
      }
      function eventDate(ev) {
        var raw = [ev.eventDate, ev.startDate, ev.date, ev.data, ev.openTime,
          ev.specificInfo, ev.description].join(" ");
        var m = raw.match(/(\d{4})-(\d{2})-(\d{2})/);
        if (m) return new Date(+m[1], +m[2] - 1, +m[3]).getTime();
        m = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
        if (m) return new Date(+m[3], +m[2] - 1, +m[1]).getTime();
        return 0;
      }
      function ticketUrl(x) {
        var u = String((x && (x.ticketUrl || x.ticketsUrl || x.ingressosUrl ||
          x.linkIngressos || x.buyUrl)) || "").trim();
        return /^https?:\/\//i.test(u) ? u : "";
      }
      function notice() {
        var c = cfg();
        if (c.enabled === false) return null;
        /* Aviso pago fixado: aparece em TODA entrada ate a data
           acabar ou a administracao desligar. X fecha so na hora. */
        var ends = Number(c.endsAt || 0);
        if (ends && Date.now() > ends) c = { enabled: true };
        var city = state.selectedCity;
        var cityOk = !c.city || c.city === "ALL" ||
          normalizeCity(c.city) === normalizeCity(city);
        if (cityOk && (c.title || c.text || c.imageUrl || c.pinnedEventId)) {
          var pinned = c.pinnedEventId ? (state.events || []).find(function (e) {
            return e.id === c.pinnedEventId && e.status === "aprovado"; }) : null;
          var pinnedMoment = pinned ? window.portalEventMoment(pinned) : null;
          var pinnedEnded = pinnedMoment && ["encerrado", "cancelado"].indexOf(pinnedMoment.key) >= 0;
          if (!pinnedEnded && (pinned || c.title || c.text || c.imageUrl)) {
            return {
              id: "aviso-" + (c.updatedAt || "fixo") + "-" + (c.pinnedEventId || c.title || "admin"),
              title: c.title || (pinned && pinned.title) || "Destaque da cidade",
              text: c.text || (pinned && pinned.description) || "",
              image: c.imageUrl || (pinned && pinned.photos && pinned.photos[0]) || "",
              meta: [pinned && pinned.openTime, pinned && pinned.address, city]
                .filter(Boolean).join(" • "),
              ticket: ticketUrl(c) || ticketUrl(pinned), event: pinned || null, city: city,
              badge: pinnedMoment ? pinnedMoment.label : "" 
            };
          }
        }
        var today = new Date(); today.setHours(0, 0, 0, 0);
        var list = (state.events || []).filter(function (e) {
          if (!e || e.status !== "aprovado" || !window.portalItemInSelectedCity(e)) return false;
          return ["encerrado", "cancelado"].indexOf(window.portalEventMoment(e).key) === -1;
        }).sort(function (a, b) {
          var ma = window.portalEventMoment(a), mb = window.portalEventMoment(b);
          if (ma.rank !== mb.rank) return ma.rank - mb.rank;
          if (ma.startsAt && mb.startsAt) return ma.startsAt - mb.startsAt;
          return Number(b.createdAt || 0) - Number(a.createdAt || 0);
        });
        var ev = list[0];
        if (!ev) return null; /* sem destaque real: nao inventa festa */
        return { id: "evento-" + ev.id, title: ev.title || "Destaque da cidade",
          text: ev.description || "", image: (ev.photos && ev.photos[0]) || ev.imageUrl || "",
          meta: [ev.openTime, ev.address, city].filter(Boolean).join(" • "),
          ticket: ticketUrl(ev), event: ev, city: city,
          badge: window.portalEventMoment(ev).label,
          price: Number(ev.price) > 0 ? ev.price : 0 };
      }
      function cardHTML(n, fixed) {
        return (n.image ? '<img loading="lazy" decoding="async" class="portal-entry-img" src="' + escapeHTML(n.image) +
            '" alt="Panfleto: ' + escapeHTML(n.title) + '">' : "") +
          '<div class="portal-entry-body">' +
          '<p class="portal-entry-kicker">🎉 O que vai ter em ' + escapeHTML(n.city) + '</p>' +
          '<h2 class="portal-entry-title" ' + (fixed ? "" : 'id="portal-entry-title"') + '>' +
            escapeHTML(n.title) + '</h2>' +
          (n.badge ? '<span class="portal-entry-badge' +
            (n.badge.indexOf("Acontecendo") >= 0 ? " is-live" : "") + '">' +
            escapeHTML(n.badge) + '</span>' : "") +
          (n.meta ? '<p class="portal-entry-meta">' + escapeHTML(n.meta) + '</p>' : "") +
          (n.price ? '<p class="portal-entry-meta">R$ ' +
            Number(n.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 }) + '</p>' : "") +
          (n.text ? '<p class="portal-entry-text">' + escapeHTML(n.text) + '</p>' : "") +
          '<div class="portal-entry-actions">' +
          (n.ticket ? '<a class="portal-entry-btn" href="' + escapeHTML(n.ticket) +
            '" target="_blank" rel="noopener">🎟️ Comprar ingressos</a>' : "") +
          '<button type="button" class="portal-entry-btn is-soft" ' +
            'onclick="portalEntryNoticeGoEvents()">Ver na Agenda de Eventos</button>' +
          '</div>' +
          (fixed ? "" :
            '<p class="portal-entry-bell">Quer ser avisada das novidades? Ative o sininho 🔔 no topo do Portal.</p>') +
          '</div>';
      }
      /* DESTAQUE-VAZIO-17-12: sem evento real, nao inventa festa;
         o espaco convida a pessoa a colocar o evento dela. */
      function emptyHTML() {
        var city = state.selectedCity || "";
        return '<div class="portal-entry-body portal-entry-empty">' +
          '<div class="portal-entry-empty-icon" aria-hidden="true">🎉</div>' +
          '<p class="portal-entry-kicker">Destaque da cidade em ' + escapeHTML(city) + '</p>' +
          '<h3 class="portal-entry-title">Adicione aqui o seu evento</h3>' +
          '<p class="portal-entry-text">Seu evento como um dos principais da cidade, ' +
          'aparecendo na entrada do Portal pra todo mundo que entrar.</p>' +
          '<div class="portal-entry-actions">' +
          '<button type="button" class="portal-entry-btn" ' +
          'onclick="openPublishModal(\'evento\')">Anunciar meu evento' +
          '<span class="portal-pago-selo">Pago</span></button>' +
          '</div></div>';
      }
      function ensureDom() {
        if (!document.getElementById("portal-entry-notice")) {
          var d = document.createElement("div");
          d.id = "portal-entry-notice";
          d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
          d.setAttribute("aria-labelledby", "portal-entry-title");
          d.innerHTML = '<div class="portal-entry-card">' +
            '<button type="button" class="portal-entry-close" aria-label="Fechar aviso" ' +
            'onclick="portalEntryNoticeClose()">×</button><div id="portal-entry-content"></div></div>';
          document.body.appendChild(d);
        }
        if (!document.getElementById("portal-entry-highlight")) {
          var sec = document.createElement("section");
          sec.id = "portal-entry-highlight";
          sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 hidden";
          sec.setAttribute("aria-label", "Destaque do momento na cidade");
          sec.innerHTML = '<h2 class="font-display text-2xl sm:text-3xl font-extrabold ' +
            'text-charcoal-900 mb-4">🎉 Destaque do momento</h2>' +
            '<div class="portal-entry-card" id="portal-entry-highlight-card"></div>';
          var agenda = document.getElementById("agenda-eventos");
          if (agenda && agenda.parentNode) agenda.parentNode.insertBefore(sec, agenda);
          else document.body.appendChild(sec);
        }
      }
      function modalOpen() {
        return Array.prototype.some.call(document.querySelectorAll(".fixed.inset-0"),
          function (el) { return el.id !== "portal-entry-notice" &&
            !el.classList.contains("hidden"); });
      }
      window.portalEntryNoticeRefresh = function (tryOpen) {
        try {
          ensureDom();
          current = notice();
          var sec = document.getElementById("portal-entry-highlight");
          var card = document.getElementById("portal-entry-highlight-card");
          if (current) {
            card.classList.remove("is-empty");
            card.innerHTML = cardHTML(current, true); sec.classList.remove("hidden");
          } else if (cfg().enabled !== false) {
            card.classList.add("is-empty");
            card.innerHTML = emptyHTML(); sec.classList.remove("hidden");
          } else {
            card.classList.remove("is-empty");
            card.innerHTML = ""; sec.classList.add("hidden");
          }
          var _box = document.getElementById("portal-entry-notice");
          if (!current) { if (_box) _box.classList.remove("is-open"); return; }
          if (!tryOpen) {
            if (_box && _box.classList.contains("is-open") && shownId !== current.id) {
              shownId = current.id;
              document.getElementById("portal-entry-content").innerHTML = cardHTML(current, false);
            }
            return;
          }
          if (closedThisEntry[current.id]) return;
          if (modalOpen()) { setTimeout(function () {
            window.portalEntryNoticeRefresh(true); }, 1200); return; }
          document.getElementById("portal-entry-content").innerHTML = cardHTML(current, false);
          var box = document.getElementById("portal-entry-notice");
          shownId = current.id;
          if (!box.classList.contains("is-open")) {
            lastFocus = document.activeElement;
            box.classList.add("is-open");
            var x = box.querySelector(".portal-entry-close");
            if (x) x.focus();
          }
        } catch (e) { console.warn(e); }
      };
      window.portalEntryNoticeClose = function () {
        if (current) closedThisEntry[current.id] = true; /* volta na proxima entrada */
        var box = document.getElementById("portal-entry-notice");
        if (box) box.classList.remove("is-open");
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      };
      window.portalEntryNoticeGoEvents = function () {
        window.portalEntryNoticeClose();
        var el = document.getElementById("agenda-eventos");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      document.addEventListener("keydown", function (e) {
        var box = document.getElementById("portal-entry-notice");
        if (e.key === "Escape" && box && box.classList.contains("is-open"))
          window.portalEntryNoticeClose();
      });

      /* Admin: escolher/fixar aviso, panfleto, ingressos e desligar.
         Fica em Configuracoes Globais e sincroniza pra todo mundo. */
      function adminForm() {
        if (state.activeAdminModule !== "configuracoes") return;
        var ws = document.getElementById("admin-central-workspace");
        if (!ws || document.getElementById("admin-entry-notice-form")) return;
        var c = cfg();
        var events = (state.events || []).filter(function (e) { return e.status === "aprovado"; });
        var div = document.createElement("div");
        div.id = "admin-entry-notice-form";
        div.className = "bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl mt-4";
        div.innerHTML =
          '<h3 class="font-display font-bold text-sm">🎉 Aviso de entrada — destaque da cidade</h3>' +
          '<p class="text-[11px] text-charcoal-800/70">Aviso pago fixado aparece em toda entrada, até a data final acabar ou você desligar. Aparece ao abrir o Portal e fica fixo na seção Destaque do momento. Sem aviso fixado, entra sozinho o próximo evento aprovado da cidade. Sem evento real, o espaço mostra o convite “Adicione aqui o seu evento”.</p>' +
          '<label class="flex items-center gap-2 font-bold"><input autocomplete="off" type="checkbox" id="adm-entry-enabled" ' +
            (c.enabled === false ? "" : "checked") + '><span>Aviso de entrada ligado</span></label>' +
          '<div><label class="font-bold block mb-1">Cidade do aviso fixado</label>' +
          '<select autocomplete="off" id="adm-entry-city" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">' +
          '<option value="ALL">Todas as cidades</option>' +
          ALL_55_CITY_NAMES.map(function (n) {
            return '<option value="' + escapeHTML(n) + '"' +
              (c.city === n ? " selected" : "") + '>' + escapeHTML(n) + '</option>'; }).join("") +
          '</select></div>' +
          '<div><label class="font-bold block mb-1">Evento fixado (opcional)</label>' +
          '<select autocomplete="off" id="adm-entry-event" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">' +
          '<option value="">Automático: próximo evento aprovado da cidade</option>' +
          events.map(function (e) {
            return '<option value="' + escapeHTML(e.id) + '"' +
              (c.pinnedEventId === e.id ? " selected" : "") + '>' +
              escapeHTML(e.title) + ' — ' + escapeHTML(e.city || "") + '</option>'; }).join("") +
          '</select></div>' +
          '<div><label class="font-bold block mb-1">Título (opcional, troca o do evento)</label>' +
          '<input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="text" id="adm-entry-title" value="' + escapeHTML(c.title || "") +
          '" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl"></div>' +
          '<div><label class="font-bold block mb-1">Texto (opcional)</label>' +
          '<textarea data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" id="adm-entry-text" rows="3" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">' +
          escapeHTML(c.text || "") + '</textarea></div>' +
          '<div><label class="font-bold block mb-1">Panfleto/foto (opcional)</label>' +
          '<input autocomplete="off" type="file" accept="image/*" id="adm-entry-image" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl">' +
          (c.imageUrl ? '<img loading="lazy" decoding="async" src="' + escapeHTML(c.imageUrl) + '" alt="Panfleto atual" class="mt-2 w-32 rounded-xl border border-sand-300">' : "") +
          '</div>' +
          '<div><label class="font-bold block mb-1">Mostrar até (data final do aviso pago)</label>' +
          '<input autocomplete="off" type="date" id="adm-entry-ends" value="' +
          (c.endsAt ? new Date(Number(c.endsAt)).toISOString().slice(0,10) : "") +
          '" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl"></div>' +
          '<div><label class="font-bold block mb-1">Link para comprar ingressos (opcional)</label>' +
          '<input data-lpignore="true" data-1p-ignore="" data-form-type="other" autocomplete="off" type="url" id="adm-entry-ticket" value="' + escapeHTML(c.ticketUrl || "") +
          '" placeholder="https://..." class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl"></div>' +
          '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="adminSaveEntryNotice()" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar aviso</button>' +
          '<button type="button" onclick="adminDisableEntryNotice()" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white font-bold">Desligar aviso</button>' +
          '</div>';
        ws.appendChild(div);
        adminImage = c.imageUrl || "";
        var input = document.getElementById("adm-entry-image");
        if (input) input.addEventListener("change", function () {
          if (!input.files || !input.files.length) return;
          readFilesAsCompressedDataURLs(input.files, 1).then(function (r) {
            if (r && r[0] && r[0].url) adminImage = r[0].url;
          });
        });
      }
      function saveCfg(c) {
        c.updatedAt = Date.now();
        try { state.settings.entryNotice = c; saveState(); } catch (e) {}
        try { supabaseAds("POST", { id: "entry-notice-config",
          data: Object.assign({ _type: "portal_entry_notice", id: "entry-notice-config" }, c) }); }
        catch (e) {}
        if (window.logAdminAction) logAdminAction("Aviso de entrada",
          c.enabled === false ? "Desligado" : "Salvo: " + (c.title || c.pinnedEventId || "automático"));
        window.portalEntryNoticeRefresh(false);
      }
      window.adminSaveEntryNotice = function () {
        if (!state.isAdmin) return;
        saveCfg({
          enabled: document.getElementById("adm-entry-enabled").checked,
          city: document.getElementById("adm-entry-city").value,
          pinnedEventId: document.getElementById("adm-entry-event").value,
          title: document.getElementById("adm-entry-title").value.trim(),
          text: document.getElementById("adm-entry-text").value.trim(),
          imageUrl: adminImage || "",
          ticketUrl: document.getElementById("adm-entry-ticket").value.trim(),
          endsAt: (function () { var v = document.getElementById("adm-entry-ends").value;
            return v ? new Date(v + "T23:59:59").getTime() : 0; })()
        });
        showToast("Aviso de entrada salvo!");
      };
      window.adminDisableEntryNotice = function () {
        if (!state.isAdmin) return;
        var c = cfg(); c.enabled = false; saveCfg(c);
        renderAdminCentralModule();
        showToast("Aviso de entrada desligado.");
      };

      var prevRender = renderAdminCentralModule;
      renderAdminCentralModule = function () { prevRender(); adminForm(); };
      var prevCity = window.changeSelectedCity;
      window.changeSelectedCity = function (city) {
        prevCity(city);
        setTimeout(function () { window.portalEntryNoticeRefresh(true); }, 350);
      };
      function start() {
        window.portalEntryNoticeRefresh(true);
        setInterval(function () {
          var box = document.getElementById("portal-entry-notice");
          var wasOpen = box && box.classList.contains("is-open");
          window.portalEntryNoticeRefresh(false);
          if (wasOpen && box) {
            if (!current) box.classList.remove("is-open");
            else if (shownId !== current.id) {
              shownId = current.id;
              document.getElementById("portal-entry-content").innerHTML = cardHTML(current, false);
            }
          }
          if (typeof renderEventsSection === "function") renderEventsSection();
        }, 60000);
        /* eventos/config chegam da sincronizacao depois da abertura */
        [900, 2200, 5000].forEach(function (ms) {
          setTimeout(function () { window.portalEntryNoticeRefresh(true); }, ms); });
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* OFFLINE-17-12: sem internet, o Portal abre com a ultima versao
       e o conteudo ja carregado, guardados no aparelho. Postar, pagar
       e login/cadastro novos precisam de internet, sem perder o que
       a pessoa preencheu (rascunho sem senha/CPF/cartao). */
    (function () {
      var SNAP_KEY = "PORTAL_BR367_OFFLINE_CONTENT_V1";
      var DRAFT_KEY = "PORTAL_BR367_FORM_DRAFTS_V1";
      var offlineKnown = !navigator.onLine;
      function getState() { try { return state; } catch (e) { return null; } }
      var originalFetch = window.fetch ? window.fetch.bind(window) : null;

      function banner(show) {
        var el = document.getElementById("portal-offline-banner");
        if (show) {
          if (!el) {
            el = document.createElement("div");
            el.id = "portal-offline-banner";
            el.setAttribute("role", "status");
            el.className = "bg-charcoal-900 text-white text-sm font-bold rounded-2xl px-4 py-3 shadow-2xl text-center";
            document.body.appendChild(el);
          }
          el.textContent = "Você está offline, mostrando o que já estava salvo. Postar, pagar e entrar em conta nova precisam de internet.";
        } else if (el) { el.remove(); }
      }
      function setOffline(v, announceOnline) {
        var was = offlineKnown;
        offlineKnown = !!v;
        banner(offlineKnown);
        if (was && !offlineKnown) {
          if (announceOnline !== false && window.showToast)
            showToast("Internet voltou! Atualizando o Portal…");
          try { if (window.loadSupabaseAds) loadSupabaseAds(); } catch (e) {}
          try { if (window.loadSupabaseStories) loadSupabaseStories(); } catch (e) {}
          try {
            var st = getState();
            if (window.loadPortalWeather && st)
              loadPortalWeather(st.selectedCity);
          } catch (e) {}
          saveSnapshotSoon();
        }
      }
      window.portalIsOffline = function () {
        return offlineKnown || !navigator.onLine;
      };

      /* Detecta "sem dados" mesmo quando o aparelho acha que esta online. */
      function probe() {
        if (!navigator.onLine) { setOffline(true, false); return; }
        if (!originalFetch) return;
        var done = false;
        var ctrl = null;
        try { ctrl = new AbortController(); } catch (e) {}
        var timer = setTimeout(function () {
          if (done) return; done = true;
          if (ctrl) { try { ctrl.abort(); } catch (e) {} }
          setOffline(true, false);
        }, 4000);
        var opts = { method: "HEAD", cache: "no-store", credentials: "same-origin" };
        if (ctrl) opts.signal = ctrl.signal;
        originalFetch("/?portal-ping=" + Date.now(), opts).then(function () {
          if (done) return; done = true; clearTimeout(timer);
          setOffline(false);
        }).catch(function () {
          if (done) return; done = true; clearTimeout(timer);
          setOffline(true, false);
        });
      }
      window.addEventListener("offline", function () { setOffline(true, false); });
      window.addEventListener("online", function () { probe(); });
      document.addEventListener("visibilitychange", function () {
        if (!document.hidden && offlineKnown) probe();
      });
      setInterval(function () { if (offlineKnown && !document.hidden) probe(); }, 45000);

      /* Falha/sucesso real nas buscas de conteudo tambem manda no aviso. */
      if (originalFetch && !window.__portalOfflineFetchWrapped) {
        window.__portalOfflineFetchWrapped = true;
        window.fetch = function (input, init) {
          var url = "";
          try { url = typeof input === "string" ? input : (input && input.url) || ""; } catch (e) {}
          var method = String((init && init.method) || (input && input.method) || "GET").toUpperCase();
          var isContent = url.indexOf("supabase.co") >= 0 && method === "GET";
          var p = originalFetch(input, init);
          if (isContent && p && p.then) {
            p.then(function (res) {
              if (res && res.ok && navigator.onLine) setOffline(false, false);
            }).catch(function () { setOffline(true, false); });
          }
          return p;
        };
      }

      /* ---- conteudo publico salvo no aparelho (sem senha/pagamento) ---- */
      var SENSITIVE = /password|senha|cpf|card|cartao|pixkey|token|secret|protectedphone/i;
      function sanitize(value, depth) {
        if (value == null || depth > 6) return value == null ? value : undefined;
        if (typeof value === "string") return value;
        if (typeof value !== "object") return value;
        if (Array.isArray(value)) {
          var out = [];
          for (var i = 0; i < value.length && i < 120; i++) {
            var v = sanitize(value[i], depth + 1);
            if (v !== undefined) out.push(v);
          }
          return out;
        }
        var obj = {};
        for (var k in value) {
          if (!Object.prototype.hasOwnProperty.call(value, k)) continue;
          if (SENSITIVE.test(k)) continue;
          var sv = sanitize(value[k], depth + 1);
          if (sv !== undefined) obj[k] = sv;
        }
        return obj;
      }
      function stripBigData(value) {
        if (typeof value === "string")
          return value.indexOf("data:") === 0 && value.length > 30000 ? "" : value;
        if (Array.isArray(value)) return value.map(stripBigData);
        if (value && typeof value === "object") {
          var o = {};
          for (var k in value) o[k] = stripBigData(value[k]);
          return o;
        }
        return value;
      }
      var snapTimer = null;
      function saveSnapshot() {
        try {
          var st = getState();
          if (!st) return;
          var snap = sanitize({
            savedAt: Date.now(),
            selectedCity: st.selectedCity,
            ads: st.ads, events: st.events, stories: st.stories,
            foodPlaces: st.foodPlaces, mobilityDrivers: st.mobilityDrivers,
            emergencyProviders: st.emergencyProviders,
            directoryItems: st.directoryItems, banners: st.banners
          }, 0);
          var txt = JSON.stringify(snap);
          if (txt.length > 2500000) txt = JSON.stringify(stripBigData(snap));
          if (txt.length <= 3500000) localStorage.setItem(SNAP_KEY, txt);
        } catch (e) {}
      }
      function saveSnapshotSoon() {
        if (snapTimer) clearTimeout(snapTimer);
        snapTimer = setTimeout(saveSnapshot, 800);
      }
      window.portalSaveOfflineSnapshot = saveSnapshot;
      if (typeof window.saveState === "function" && !window.__portalOfflineSaveWrapped) {
        window.__portalOfflineSaveWrapped = true;
        var prevSave = window.saveState;
        window.saveState = function () {
          var r = prevSave.apply(this, arguments);
          saveSnapshotSoon();
          return r;
        };
      }
      function restoreSnapshot() {
        try {
          var st = getState();
          if (!st) return;
          var snap = JSON.parse(localStorage.getItem(SNAP_KEY) || "null");
          if (!snap) return;
          var keys = ["ads", "events", "stories", "foodPlaces", "mobilityDrivers",
            "emergencyProviders", "directoryItems", "banners"];
          var changed = false;
          keys.forEach(function (k) {
            if ((!st[k] || !st[k].length) && Array.isArray(snap[k]) && snap[k].length) {
              st[k] = snap[k]; changed = true;
            }
          });
          if (changed && typeof window.renderAllPortalSections === "function")
            renderAllPortalSections();
        } catch (e) {}
      }

      /* ---- rascunho do que a pessoa preencheu (nunca senha/CPF/cartao) ---- */
      function drafts() {
        try { return JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}") || {}; }
        catch (e) { return {}; }
      }
      function fieldKey(el) {
        if (el.id) return "id:" + el.id;
        var form = el.form;
        var formId = form ? (form.id || form.getAttribute("onsubmit") || "form") : "sem-form";
        var fields = form ? form.querySelectorAll("input,select,textarea") : [];
        var idx = 0;
        for (var i = 0; i < fields.length; i++) if (fields[i] === el) idx = i;
        return formId + ":" + (el.name || el.type || "campo") + ":" + idx;
      }
      function draftable(el) {
        if (!el || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) return false;
        var type = String(el.type || "").toLowerCase();
        if (type === "password" || type === "file" || type === "hidden") return false;
        /* CIDADE-RESTAURADA-SEM-REPETIR-19-12: busca de cidade nao e
           rascunho: nao salva nem restaura (senao volta preenchida e
           repete a cidade do seletor ao atualizar a pagina). */
        if (el.classList && el.classList.contains("portal-city-search")) return false;
        /* SEM-HISTORICO-CAMPOS-19-12: story nao guarda rascunho:
           o que a pessoa escreveu no story nao fica salvo no
           aparelho nem volta preenchido. */
        if (/^story-/.test(el.id || "")) return false;
        var ident = (el.id || "") + " " + (el.name || "") + " " +
          (el.getAttribute("autocomplete") || "");
        return !SENSITIVE.test(ident);
      }
      function saveDraft(el) {
        if (!draftable(el)) return;
        try {
          var d = drafts(), key = fieldKey(el);
          var value = (el.type === "checkbox" || el.type === "radio")
            ? (el.checked ? "1" : "") : String(el.value || "");
          if (value) d[key] = value; else delete d[key];
          localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
        } catch (e) {}
      }
      function restoreDrafts() {
        try {
          var d = drafts();
          /* SEM-HISTORICO-CAMPOS-19-12: apaga rascunho velho do story */
          Object.keys(d).forEach(function (k) {
            if (k.indexOf("id:story-") === 0) delete d[k];
          });
          var fields = document.querySelectorAll("input,select,textarea");
          for (var i = 0; i < fields.length; i++) {
            var el = fields[i];
            if (el.classList && el.classList.contains("portal-city-search")) {
              /* CIDADE-RESTAURADA-SEM-REPETIR-19-12: apaga rascunho velho
                 da busca e deixa limpa (sem mexer se esta digitando) */
              delete d[fieldKey(el)];
              if (document.activeElement !== el && el.value) el.value = "";
              continue;
            }
            if (!draftable(el) || document.activeElement === el) continue;
            var value = d[fieldKey(el)];
            if (value == null || value === "") continue;
            if (el.type === "checkbox" || el.type === "radio") {
              if (!el.checked) el.checked = value === "1";
            } else if (!el.value) {
              el.value = value;
            }
          }
          localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); /* CIDADE-RESTAURADA-SEM-REPETIR-19-12 */
        } catch (e) {}
      }
      document.addEventListener("input", function (e) { saveDraft(e.target); }, true);
      document.addEventListener("change", function (e) { saveDraft(e.target); }, true);
      function clearDrafts() {
        try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
      }

      /* ---- postar/pagar/login novo: so com internet, sem perder o texto ---- */
      function blocked(what) {
        banner(true);
        if (window.showToast)
          showToast("Você está offline. " + what + " precisa de internet — o que você preencheu ficou salvo aqui.", "error");
        return false;
      }
      function contentCount() {
        var st = getState();
        if (!st) return 0;
        return ["ads", "events", "stories", "foodPlaces", "mobilityDrivers",
          "emergencyProviders"].reduce(function (n, k) {
            return n + ((st[k] && st[k].length) || 0);
          }, 0);
      }
      function guard(name, what, clearOnSuccess) {
        var original = window[name];
        if (typeof original !== "function" || original.__portalOfflineGuard) return;
        var wrapped = function () {
          if (window.portalIsOffline()) {
            var fields = document.querySelectorAll("input,select,textarea");
            for (var i = 0; i < fields.length; i++) saveDraft(fields[i]);
            if (arguments[0] && arguments[0].preventDefault) arguments[0].preventDefault();
            return blocked(what);
          }
          var before = contentCount();
          var result = original.apply(this, arguments);
          if (clearOnSuccess) {
            var check = function () { if (contentCount() > before) clearDrafts(); };
            if (result && result.then) result.then(check).catch(function () {});
            else setTimeout(check, 300);
          }
          return result;
        };
        wrapped.__portalOfflineGuard = true;
        window[name] = wrapped;
      }
      guard("handleUniversalPublish", "Postar", true);
      guard("handleQuickSellingPublish", "Postar", true);
      guard("handleCreateStory", "Postar story", true);
      guard("submitAdComment", "Comentar", false);
      guard("submitSupportTicket", "Enviar chamado", false);
      guard("handleParticipantRegister", "Criar conta nova", false);
      guard("handleParticipantLogin", "Entrar na conta", false);
      guard("handleAdminLogin", "Entrar no admin", false);
      document.addEventListener("click", function (e) {
        var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var href = a.getAttribute("href") || "";
        if (/infinitepay|checkout/i.test(href) && window.portalIsOffline()) {
          e.preventDefault();
          blocked("Pagar");
        }
      }, true);

      function start() {
        restoreSnapshot();
        restoreDrafts();
        setTimeout(restoreDrafts, 600);
        setTimeout(restoreDrafts, 1800);
        banner(offlineKnown);
        setTimeout(probe, 800);
        setTimeout(saveSnapshot, 3500);
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* SELETOR-CIDADE-17-12: a lista nativa de varias cidades abria
       quebrada no celular, cortada e tampando o texto. Vira caixinhas
       rolaveis, legiveis, com a cidade marcada bem clara. O select
       original fica escondido e sincronizado, entao o resto do
       Portal continua lendo do mesmo lugar. */
    (function () {
      var COMPANY_ROLES_PCP = ["loja_empresa", "profissional_autonomo", "prestador_servicos", "corretor_imobiliaria", "loja_veiculos", "parceiro"];
      function summary(box, sel) {
        /* SELECIONE-CIDADE-19-12 */
        var marked = Array.from(sel.selectedOptions || []).map(function (o) { return o.value; });
        var el = box.querySelector(".pcp-summary");
        var company = false;
        try {
          if (sel.id === "reg-service-cities") {
            var role = document.getElementById("reg-role");
            company = !!(role && COMPANY_ROLES_PCP.indexOf(role.value) !== -1);
          } else if (window.portalIsCompanyAccount && typeof state !== "undefined" && state.currentParticipant) {
            company = !!window.portalIsCompanyAccount(state.currentParticipant);
          }
        } catch (e) {}
        var title = sel.id === "ev-share-city-list" ? "Selecione as cidades de divulgação"
          : company ? "Selecione as cidades onde atende" : "Selecione uma cidade";
        el.textContent = marked.length
          ? title + " — " + (marked.length === 1 ? "marcada: " : "marcadas: ") + marked.join(", ")
          : title + ". Toque nas caixinhas para marcar.";
      }
      function render(box, sel) {
        var list = box.querySelector(".pcp-list");
        list.innerHTML = "";
        Array.from(sel.options).forEach(function (opt) {
          var label = document.createElement("label");
          var cb = document.createElement("input");
          cb.type = "checkbox"; cb.value = opt.value; cb.checked = !!opt.selected;
          cb.setAttribute("autocomplete", "off"); /* SEM-HISTORICO-CAMPOS-19-12 */
          cb.addEventListener("change", function () {
            opt.selected = cb.checked;
            summary(box, sel);
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          });
          label.appendChild(cb);
          label.appendChild(document.createTextNode(opt.textContent || opt.value));
          list.appendChild(label);
        });
        summary(box, sel);
      }
      function enhance(sel) {
        if (!sel || sel.dataset.portalCityPicker) return;
        sel.dataset.portalCityPicker = "1";
        sel.style.display = "none";
        sel.setAttribute("aria-hidden", "true");
        var box = document.createElement("div");
        box.className = "portal-city-picker";
        box.innerHTML = '<div class="pcp-summary" role="status"></div><div class="pcp-list"></div>';
        sel.parentNode.insertBefore(box, sel.nextSibling);
        sel._portalCityBox = box;
        render(box, sel);
        new MutationObserver(function () { render(box, sel); })
          .observe(sel, { childList: true });
      }
      function enhanceAll() {
        document.querySelectorAll("select[multiple]").forEach(enhance);
      }
      /* portalSetSelectedCities marca as opcoes por codigo: redesenha. */
      var tries = 0;
      (function wrapSet() {
        if (window.portalSetSelectedCities && !window.portalSetSelectedCities._pcp) {
          var orig = window.portalSetSelectedCities;
          var wrapped = function (id, cities) {
            orig(id, cities);
            var sel = document.getElementById(id);
            if (sel && sel._portalCityBox) render(sel._portalCityBox, sel);
          };
          wrapped._pcp = true;
          window.portalSetSelectedCities = wrapped;
        } else if (++tries < 40) setTimeout(wrapSet, 250);
      })();

      /* Sugestoes de local da festa, com Parque de Exposicoes. */
      var PLACES = ["Parque de Exposições", "Praça da Matriz", "Praça Central",
                    "Salão de Festas", "Campo de Futebol", "Quadra da Escola"];
      function placeSuggestions() {
        var input = document.getElementById("pub-address");
        if (!input || document.getElementById("pub-place-suggestions")) return;
        var box = document.createElement("div");
        box.id = "pub-place-suggestions";
        box.className = "portal-place-suggestions";
        PLACES.forEach(function (place) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = "+ " + place;
          b.addEventListener("click", function () {
            input.value = place;
            input.dispatchEvent(new Event("input", { bubbles: true }));
            input.focus();
          });
          box.appendChild(b);
        });
        input.parentNode.insertBefore(box, input.nextSibling);
      }
      function togglePlaces() {
        var box = document.getElementById("pub-place-suggestions");
        var type = document.getElementById("pub-type");
        if (box) box.style.display = (type && type.value === "evento") ? "" : "none";
      }
      var wrapTries = 0;
      (function wrapOpen() {
        if (window.openPublishModal && !window.openPublishModal._pcp) {
          var origOpen = window.openPublishModal;
          var wrappedOpen = function () {
            var r = origOpen.apply(this, arguments);
            enhanceAll(); placeSuggestions(); togglePlaces();
            return r;
          };
          wrappedOpen._pcp = true;
          window.openPublishModal = wrappedOpen;
        } else if (++wrapTries < 40) setTimeout(wrapOpen, 250);
      })();

      function start() {
        enhanceAll(); placeSuggestions(); togglePlaces();
        var pendSel = false; /* MANTER-LUGAR-19-12: observador com respiro, sem travar a lista */
        new MutationObserver(function () {
          if (pendSel) return;
          pendSel = true;
          setTimeout(function () { pendSel = false; enhanceAll(); placeSuggestions(); }, 80);
        }).observe(document.body, { childList: true, subtree: true });
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* BAIRRO-CADASTRO-18-12: bairro/comunidade no cadastro pra todas as
       cidades. Turmalina usa a lista que ja existe no Portal. Outra
       cidade: a pessoa escreve o bairro, comunidade rural, distrito ou
       povoado dela. Sugestao so com conteudo confirmado da cidade --
       nada inventado. Campo opcional: nao trava cadastro antigo. */
    (function () {
      var TURMALINA = [
        ["Bairros de Turmalina", ["Alphavile", "Centro", "Campo", "Vila Nova",
          "Caxambu", "Saudade", "Rosário", "São João Batista", "COHAB I",
          "COHAB II – Ademar Gonçalves de Macedo", "GranVille", "Prosperidade",
          "Progresso (Distrito Industrial)", "Renascer", "Manga da Roda",
          "Cruzeiro Azul", "Nova Turmalina", "Paraíso", "Villa Conceição",
          "Pau D'Óleo"]],
        ["Distritos e povoados", ["Campo Buriti", "Caçaratiba", "Novo Peixe Cru"]],
        ["Comunidades rurais e quilombolas", ["Grilo", "São João",
          "Morro Redondo", "Boa Vista", "Alto Boa Vista", "Imburanal",
          "São Miguel", "Leão", "Vargem Grande", "Alto Lourenço", "Lourenço",
          "Ponte do Funil", "Olaria", "Gentio", "Córrego dos Gomes",
          "Campo Alegre", "José Silva", "Córrego do Rocha", "Porto Servano",
          "Porto dos Alves", "Batieiro", "Poções", "Córrego da Misericórdia",
          "Córrego do Cuba", "Córrego de Santa Rita", "Faceira",
          "Córrego das Almas", "Curralinho", "Córrego Maria Pinto"]]
      ];
      /* COMUNIDADES-IBGE-19-12: distritos fora da sede, fonte IBGE
         (servicodados.ibge.gov.br/api/v1/localidades/estados/31/distritos).
         Cidade que nao esta aqui so tem o distrito-sede no IBGE:
         fica o campo livre pra escrever qualquer comunidade. */
      var DISTRITOS_IBGE = {
        "Diamantina-MG": [
                "Conselheiro Mata",
                "Desembargador Otoni",
                "Extração",
                "Guinda",
                "Inhaí",
                "Mendanha",
                "Planalto de Minas",
                "São João da Chapada",
                "Senador Mourão",
                "Sopa"
        ],
        "Capelinha-MG": [
                "Bom Jesus do Galego",
                "Chapadinha do Ipê",
                "Ponte Nova de Capelinha",
                "São Caetano da Serra"
        ],
        "Araçuaí-MG": [
                "Engenheiro Schnoor",
                "Itira"
        ],
        "Almenara-MG": [
                "Pedra Grande"
        ],
        "Jequitinhonha-MG": [
                "Guaranilândia",
                "São Pedro do Jequitinhonha"
        ],
        "Pedra Azul-MG": [
                "Araçaji de Minas"
        ],
        "Medina-MG": [
                "Tuparecê"
        ],
        "Minas Novas-MG": [
                "Baixa Quente",
                "Cruzinha",
                "Lagoa Grande de Minas Novas",
                "Ribeirão da Folha"
        ],
        "Itamarandiba-MG": [
                "Contrato",
                "Dom Serafim",
                "Padre João Afonso",
                "Penha de França",
                "Santa Joana",
                "Santa Luzia de Minas",
                "Várzea de Santo Antônio"
        ],
        "Serro-MG": [
                "Deputado Augusto Clementino",
                "Milho Verde",
                "Pedro Lessa",
                "São Gonçalo do Rio das Pedras",
                "Três Barras da Estrada Real"
        ],
        "Virgem da Lapa-MG": [
                "São João do Vacaria"
        ],
        "Berilo-MG": [
                "Lelivéldia"
        ],
        "Chapada do Norte-MG": [
                "Cachoeira do Norte",
                "Granjas do Norte",
                "Santa Rita do Araçuaí",
                "São Sebastião da Boa Vista"
        ],
        "Francisco Badaró-MG": [
                "Tocoiós de Minas"
        ],
        "Leme do Prado-MG": [
                "Acauã de Minas",
                "Posses"
        ],
        "Veredinha-MG": [
                "Mendonça"
        ],
        "Carbonita-MG": [
                "Abadia de Carbonita",
                "Santana de Carbonita",
                "Monte Belo de Carbonita",
                "Mercadinho"
        ],
        "Água Boa-MG": [
                "Palmeira de Resplendor",
                "Novo Bonfim",
                "Catequeses"
        ],
        "Setubinha-MG": [
                "Palmeiras do Vale"
        ],
        "Malacacheta-MG": [
                "Jaguaritira",
                "Junco de Minas",
                "Santo Antônio do Mucuri"
        ],
        "Novo Cruzeiro-MG": [
                "Lufa",
                "Novilhona",
                "Queixada"
        ],
        "Caraí-MG": [
                "Marambainha",
                "Maranhão",
                "Ponto do Marambaia",
                "Queixadinha",
                "Santa Luiza dos Corujas",
                "Ribeirão de Santana"
        ],
        "Ladainha-MG": [
                "Concórdia do Mucuri"
        ],
        "Poté-MG": [
                "Sucanga",
                "Valão"
        ],
        "Coronel Murta-MG": [
                "Barra do Salinas",
                "Freire Cardoso"
        ],
        "Rubelita-MG": [
                "Amparo do Sítio",
                "Lagoa de Baixo"
        ],
        "Salinas-MG": [
                "Ferreirópolis",
                "Nova Matrona",
                "Nova Fátima de Salinas"
        ],
        "Taiobeiras-MG": [
                "Mirandópolis"
        ],
        "Grão Mogol-MG": [
                "Barrocão",
                "Vale das Cancelas",
                "Vila Sítio"
        ],
        "Botumirim-MG": [
                "Adão Colares",
                "Santa Cruz de Botumirim",
                "Canta Galo de Botumirim"
        ],
        "Itacambira-MG": [
                "São José do Rio Preto de Minas"
        ],
        "Jacinto-MG": [
                "Avaí do Jacinto",
                "Jaguarão"
        ],
        "Jordânia-MG": [
                "Estrela de Jordânia"
        ],
        "Santo Antônio do Jacinto-MG": [
                "Catajás"
        ],
        "Rubim-MG": [
                "Itapiru"
        ],
        "Palmópolis-MG": [
                "Dois de Abril"
        ],
        "Rio do Prado-MG": [
                "Vila Formosa de Minas"
        ],
        "Joaíma-MG": [
                "Giru"
        ],
        "Cachoeira de Pajeú-MG": [
                "Águas Altas",
                "Tancredo Neves",
                "Cateriangongo"
        ],
        "Comercinho-MG": [
                "Água Branca de Minas",
                "Taboa"
        ]
};
      function clean(v) {
        v = String(v || "").replace(/\s+/g, " ").trim().slice(0, 80);
        return v === "Não moro em Turmalina" ? "" : v;
      }
      window.portalCleanNeighborhood = clean;
      function confirmedList(city) {
        if (city === "Turmalina-MG") {
          return TURMALINA.reduce(function (a, g) { return a.concat(g[1]); }, []);
        }
        if (DISTRITOS_IBGE[city]) return DISTRITOS_IBGE[city].slice(); /* COMUNIDADES-IBGE-19-12 */
        try {
          var page = (typeof CITY_PAGES_DATA !== "undefined" && CITY_PAGES_DATA[city]) || null;
          var blocks = (page && page.blocks) || {};
          var out = [];
          ["bairros", "distritos", "comunidadesRurais", "comunidadesQuilombolas"]
            .forEach(function (k) {
              (Array.isArray(blocks[k]) ? blocks[k] : []).forEach(function (item) {
                var name = typeof item === "string" ? item : (item && item.titulo) || "";
                name = clean(name);
                if (name && out.indexOf(name) < 0) out.push(name);
              });
            });
          return out;
        } catch (e) { return []; }
      }
      function els(prefix) {
        return {
          wrap: document.getElementById(prefix + "-neighborhood-wrap"),
          city: document.getElementById(prefix + "-city"),
          sel: document.getElementById(prefix + "-neighborhood"),
          other: document.getElementById(prefix + "-neighborhood-other"),
          help: document.getElementById(prefix + "-neighborhood-help"),
          list: document.getElementById(prefix + "-neighborhood-suggestions")
        };
      }
      function fillSuggestions(e, names) {
        if (!e.list) return;
        e.list.innerHTML = "";
        names.forEach(function (n) {
          var o = document.createElement("option");
          o.value = n;
          e.list.appendChild(o);
        });
      }
      function setup(prefix, keepValue) {
        var e = els(prefix);
        if (!e.wrap || !e.sel || !e.other) return;
        var city = e.city ? e.city.value : "";
        var current = keepValue !== undefined ? clean(keepValue)
          : clean(e.other.value || (e.sel.value !== "__outro__" ? e.sel.value : ""));
        e.wrap.dataset.ready = "1";
        e.wrap.dataset.city = city;
        var confirmed = confirmedList(city);
        fillSuggestions(e, confirmed);
        var grupos = city === "Turmalina-MG" ? TURMALINA
          : (DISTRITOS_IBGE[city]
              ? [["Distritos de " + city.replace(/-MG$/, "") + " (IBGE)", DISTRITOS_IBGE[city]]]
              : null); /* COMUNIDADES-IBGE-19-12 */
        if (grupos) {
          e.sel.innerHTML = "";
          var first = document.createElement("option");
          first.value = "";
          first.textContent = "Escolha seu bairro, distrito ou comunidade (opcional)";
          e.sel.appendChild(first);
          grupos.forEach(function (g) {
            var og = document.createElement("optgroup");
            og.label = g[0];
            g[1].forEach(function (n) {
              var o = document.createElement("option");
              o.value = n; o.textContent = n;
              og.appendChild(o);
            });
            e.sel.appendChild(og);
          });
          var outro = document.createElement("option");
          outro.value = "__outro__";
          outro.textContent = "Outra comunidade (escrever a minha)"; /* COMUNIDADES-IBGE-19-12 */
          e.sel.appendChild(outro);
          e.sel.classList.remove("hidden");
          if (current && confirmed.indexOf(current) >= 0) {
            e.sel.value = current;
            e.other.value = "";
            e.other.classList.add("hidden");
          } else if (current) {
            e.sel.value = "__outro__";
            e.other.value = current;
            e.other.classList.remove("hidden");
          } else {
            e.sel.value = "";
            e.other.value = "";
            e.other.classList.add("hidden");
          }
          if (e.help) e.help.textContent = city === "Turmalina-MG"
            ? "Escolha na lista de Turmalina. Se a sua comunidade não estiver aí, escolha Outra comunidade e escreva o nome dela."
            : "Distritos confirmados pelo IBGE. Seu bairro ou comunidade não está aí? Escolha Outra comunidade e escreva o nome dela — aceita qualquer comunidade."; /* COMUNIDADES-IBGE-19-12 */
        } else {
          e.sel.innerHTML = "";
          e.sel.classList.add("hidden");
          e.other.classList.remove("hidden");
          e.other.value = current;
          e.other.placeholder = "Ex.: Centro, comunidade rural, distrito ou povoado";
          if (e.help) e.help.textContent = city
            ? "Escreva seu bairro ou comunidade em " + city + ". Aceita qualquer comunidade: é só escrever o nome dela do seu jeito." /* COMUNIDADES-IBGE-19-12 */
            : "Escolha primeiro a cidade onde você mora.";
        }
      }
      function value(prefix) {
        var e = els(prefix);
        if (!e.sel || !e.other) return "";
        if (!e.sel.classList.contains("hidden") && e.sel.value && e.sel.value !== "__outro__")
          return clean(e.sel.value);
        return clean(e.other.value);
      }
      window.portalRegistrationNeighborhood = function () { return value("reg"); };
      window.portalConfigNeighborhood = function () { return value("cfg"); };
      window.portalAdNeighborhood = function (ad) {
        var v = clean(ad && ad.authorNeighborhood);
        if (v) return v;
        try {
          var p = (state.participants || []).find(function (u) {
            return ad && u.id === ad.authorId;
          });
          return clean(p && p.neighborhood);
        } catch (err) { return ""; }
      };
      document.addEventListener("change", function (ev) {
        var id = ev.target && ev.target.id;
        if (id === "reg-city") setup("reg", "");
        else if (id === "cfg-city") setup("cfg", "");
        else if (id === "reg-neighborhood" || id === "cfg-neighborhood") {
          var e = els(id === "reg-neighborhood" ? "reg" : "cfg");
          if (e.other) {
            var show = e.sel.value === "__outro__";
            e.other.classList.toggle("hidden", !show);
            if (show) e.other.focus();
          }
        }
      });
      function start() {
        setup("reg");
        var cfg = document.getElementById("cfg-neighborhood-wrap");
        if (cfg && !cfg.dataset.ready) setup("cfg");
        var regCity = document.getElementById("reg-city");
        if (regCity && !regCity.dataset.bairroObs) {
          regCity.dataset.bairroObs = "1";
          new MutationObserver(function () {
            var wrap = document.getElementById("reg-neighborhood-wrap");
            if (!wrap || wrap.dataset.city !== regCity.value) setup("reg");
          }).observe(regCity, { childList: true });
        }
        new MutationObserver(function () {
          var c = document.getElementById("cfg-neighborhood-wrap");
          if (c && !c.dataset.ready) setup("cfg");
        }).observe(document.body, { childList: true, subtree: true });
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

(function(){
  var caixa=document.getElementById("portal-foto-grande");
  if(!caixa)return;
  var img=caixa.querySelector("img");
  function fechar(){caixa.classList.remove("aberta");img.removeAttribute("src");}
  caixa.addEventListener("click",function(e){if(e.target!==img)fechar();});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")fechar();});
  document.addEventListener("click",function(e){
    var alvo=e.target;
    if(alvo&&alvo.classList&&alvo.classList.contains("portal-abrir-foto")){
      img.src=alvo.currentSrc||alvo.src;
      img.alt=alvo.alt||"Foto aberta em tela cheia";
      caixa.classList.add("aberta");
    }
  });
})();

;

    /* BUSCAR-CIDADE-19-12: digitou "tu", ja aparece Turmalina.
       Busca sem acento e sem maiuscula/minuscula. Nao mexe nas
       caixinhas, no resumo de marcadas nem no valor dos seletores:
       so filtra/mostra a referencia pra pessoa tocar. */
    (function () {
      function norm(s) {
        return String(s || "").normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
      }
      window.portalCitySearchNormalize = norm;

      var searchSeq = 0;
      function makeSearch(placeholder) {
        /* BUSCA-SEM-PREENCHER-19-12: o celular preenchia a busca de
           cidade com o telefone da pessoa. Campo nasce limpo, sem
           preenchimento automatico: nome sem sentido, autocomplete
           desligado e travado pra leitura ate a pessoa tocar. */
        var input = document.createElement("input");
        input.type = "search";
        input.className = "portal-city-search";
        input.placeholder = placeholder;
        input.setAttribute("aria-label", placeholder);
        searchSeq++;
        input.name = "portal-busca-cidade-" + searchSeq + "-" +
          Math.random().toString(36).slice(2, 8);
        input.setAttribute("autocomplete", "off");
        input.setAttribute("autocorrect", "off");
        input.setAttribute("autocapitalize", "none");
        input.setAttribute("spellcheck", "false");
        input.setAttribute("data-lpignore", "true");
        input.setAttribute("data-1p-ignore", "");
        input.setAttribute("data-form-type", "other");
        input.value = "";
        input.readOnly = true;
        function unlock() {
          input.readOnly = false;
          if (/^[\d\s()+.-]+$/.test(input.value)) input.value = "";
        }
        input.addEventListener("touchstart", unlock);
        input.addEventListener("mousedown", unlock);
        input.addEventListener("focus", unlock);
        input.addEventListener("blur", function () { input.readOnly = true; });
        /* cidade nao tem numero: se entrar so numero (telefone que o
           celular jogou), limpa na hora */
        input.addEventListener("input", function () {
          if (/^[\d\s()+.-]+$/.test(input.value)) input.value = "";
        });
        return input;
      }

      /* --- listas de caixinhas (cidades onde atende) --- */
      function filterPicker(box) {
        var input = box.querySelector(".pcp-search");
        var q = norm(input ? input.value : "");
        var shown = 0;
        box.querySelectorAll(".pcp-list label").forEach(function (label) {
          var hit = !q || norm(label.textContent).indexOf(q) !== -1;
          var wantDisplay = hit ? "" : "none"; /* MANTER-LUGAR-19-12 */
          if (label.style.display !== wantDisplay) label.style.display = wantDisplay;
          if (hit) shown++;
        });
        var none = box.querySelector(".pcp-none");
        if (none) {
          var wantNone = shown ? "none" : "block"; /* MANTER-LUGAR-19-12 */
          if (none.style.display !== wantNone) none.style.display = wantNone;
          if (!shown) none.textContent = "Nenhuma cidade com esse nome. Apague e tente de novo.";
        }
      }
      function enhancePicker(box) {
        if (!box || box.dataset.portalCitySearch) return;
        box.dataset.portalCitySearch = "1";
        var input = makeSearch("🔎 Buscar cidade");
        input.className += " pcp-search";
        var none = document.createElement("div");
        none.className = "pcp-none";
        box.insertBefore(input, box.firstChild);
        box.appendChild(none);
        input.addEventListener("input", function () { filterPicker(box); });
        /* a lista e redesenhada quando as opcoes mudam: refiltra */
        var list = box.querySelector(".pcp-list");
        if (list) new MutationObserver(function () { filterPicker(box); })
          .observe(list, { childList: true });
      }

      /* --- seletores de uma cidade dos formularios --- */
      var SINGLE_IDS = ["reg-city", "pub-city", "story-city", "rk-filter-city",
                        "cfg-city", "aw-ins-city", "adm-entry-city"];
      function enhanceSingle(sel) {
        if (!sel || sel.dataset.portalCitySearch || sel.multiple) return;
        if (SINGLE_IDS.indexOf(sel.id) === -1) return;
        sel.dataset.portalCitySearch = "1";
        /* BUSCAR-CIDADE-DENTRO-19-12: a cidade escolhida fica
           dentro do proprio Buscar cidade, sem campo de cidade
           repetido embaixo. O select original fica escondido e
           sincronizado (o resto do Portal le dele). Tocou no
           buscar: aparecem todas as cidades; digitou, filtra
           pesquisando; tocou na cidade, ela fica no buscar. */
        var input = makeSearch("🔎 Buscar cidade");
        input.dataset.portalCityFor = sel.id;
        var sugg = document.createElement("div");
        sugg.className = "portal-city-suggestions";
        sugg.style.cssText = "max-height:240px;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;";
        sel.parentNode.insertBefore(input, sel);
        sel.parentNode.insertBefore(sugg, sel);
        if (sel.required) { input.required = true; sel.required = false; }
        sel.style.display = "none";
        sel.setAttribute("aria-hidden", "true");
        function cidadeAtual() {
          var opt = sel.options[sel.selectedIndex];
          return opt && opt.value ? (opt.textContent || opt.value) : "";
        }
        function sync() {
          if (document.activeElement !== input) {
            var atual = cidadeAtual();
            if (input.value !== atual) input.value = atual;
          }
          if (input.disabled !== !!sel.disabled) input.disabled = !!sel.disabled;
        }
        sel._portalCitySync = sync;
        function hide() { sugg.innerHTML = ""; sugg.style.display = "none"; }
        function show(todas) {
          var q = todas ? "" : norm(input.value);
          if (!todas && q && norm(cidadeAtual()) === q) q = "";
          sugg.innerHTML = "";
          var hits = Array.from(sel.options).filter(function (o) {
            return o.value && (!q || norm(o.textContent || o.value).indexOf(q) !== -1);
          });
          if (!hits.length) {
            var span = document.createElement("span");
            span.textContent = "Nenhuma cidade com esse nome.";
            span.style.cssText = "display:block;font-size:12px;font-weight:700;color:#7c3f21;padding:6px 2px;";
            sugg.appendChild(span);
          }
          hits.forEach(function (opt) {
            var b = document.createElement("button");
            b.type = "button";
            b.textContent = opt.textContent || opt.value;
            b.style.cssText = "display:block;width:100%;text-align:left;margin:0 0 4px;";
            if (opt.value === sel.value) b.style.background = "#f7e8dc";
            b.addEventListener("click", function () {
              sel.value = opt.value;
              input.value = opt.textContent || opt.value;
              hide();
              sel.dispatchEvent(new Event("input", { bubbles: true }));
              sel.dispatchEvent(new Event("change", { bubbles: true }));
            });
            sugg.appendChild(b);
          });
          sugg.style.display = "block";
        }
        input.addEventListener("focus", function () { show(true); });
        input.addEventListener("click", function () { show(true); });
        input.addEventListener("input", function () { show(false); });
        input.addEventListener("blur", function () {
          setTimeout(function () { hide(); sync(); }, 180);
        });
        input.addEventListener("keydown", function (e) {
          if (e.key === "Escape") { hide(); sync(); }
        });
        sel.addEventListener("change", sync);
        sync();
      }

      function enhanceAll() {
        document.querySelectorAll(".portal-city-picker").forEach(enhancePicker);
        SINGLE_IDS.forEach(function (id) {
          var sel = document.getElementById(id);
          enhanceSingle(sel);
          if (sel && sel._portalCitySync) sel._portalCitySync();
        });
      }
      function start() {
        enhanceAll();
        var pendBusca = false; /* MANTER-LUGAR-19-12: observador com respiro, sem travar a lista */
        new MutationObserver(function () {
          if (pendBusca) return;
          pendBusca = true;
          setTimeout(function () { pendBusca = false; enhanceAll(); }, 80);
        }).observe(document.body, { childList: true, subtree: true });
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* UMA-CIDADE-19-12: pessoa comum marca so uma cidade, a dela.
       Empresa/comercio pode marcar 2 ou mais cidades onde atende.
       A trava da tela acompanha o tipo de conta; na hora de salvar,
       o cadastro e a edicao conferem de novo. Conta antiga nao trava. */
    (function () {
      var COMPANY_ROLES = ["loja_empresa", "profissional_autonomo",
        "prestador_servicos", "corretor_imobiliaria", "loja_veiculos",
        "parceiro"];
      window.portalRoleIsCompany = function (role) {
        return COMPANY_ROLES.indexOf(role) !== -1;
      };
      function setText(el, text) {
        if (el && el.textContent !== text) el.textContent = text;
      }
      /* onlyCity: cidade unica travada. null: liberado (empresa). */
      function applyPicker(sel, onlyCity) {
        if (!sel) return;
        var changed = false;
        Array.from(sel.options).forEach(function (opt) {
          var want = onlyCity ? opt.value === onlyCity : opt.selected;
          if (onlyCity && opt.selected !== want) { opt.selected = want; changed = true; }
        });
        var box = sel._portalCityBox;
        if (box) {
          box.querySelectorAll(".pcp-list input[type=checkbox]").forEach(function (cb) {
            var wantChecked = onlyCity ? cb.value === onlyCity : cb.checked;
            if (cb.checked !== wantChecked) cb.checked = wantChecked;
            var wantDisabled = false; /* TROCAR-CIDADE-19-12: tocar na outra cidade troca a marcada */
            if (cb.disabled !== wantDisabled) cb.disabled = wantDisabled;
            var label = cb.closest ? cb.closest("label") : null;
            if (label) {
              var op = ""; /* letra forte mesmo travada (19-12) */
              if (label.style.opacity !== op) label.style.opacity = op;
            }
          });
          var marked = Array.from(sel.selectedOptions || []).map(function (o) { return o.value; });
          var summary = box.querySelector(".pcp-summary");
          var companyTitle = false; /* SELECIONE-CIDADE-19-12 */
          if (sel.id === "reg-service-cities") {
            var roleEl2 = document.getElementById("reg-role");
            companyTitle = !!(roleEl2 && COMPANY_ROLES.indexOf(roleEl2.value) !== -1);
          } else {
            companyTitle = currentIsCompany();
          }
          var cityTitle = companyTitle ? "Selecione as cidades onde atende" : "Selecione uma cidade";
          setText(summary, marked.length
            ? cityTitle + " — " + (marked.length === 1 ? "marcada: " : "marcadas: ") + marked.join(", ")
            : cityTitle + ". Toque nas caixinhas para marcar.");
        }
        if (changed) sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      function applyRegister() {
        var roleEl = document.getElementById("reg-role");
        var cityEl = document.getElementById("reg-city");
        var sel = document.getElementById("reg-service-cities");
        if (!roleEl || !sel) return;
        var company = window.portalRoleIsCompany(roleEl.value);
        var label = document.getElementById("reg-service-cities-label");
        var help = document.getElementById("reg-service-cities-help");
        if (company) {
          setText(label, "Cidades onde atende (empresa/comércio: pode marcar 2 ou mais)");
          setText(help, "Marque as cidades onde sua empresa/comércio atende. O alcance só vale com sua autorização ao publicar.");
          applyPicker(sel, null);
        } else {
          setText(label, "Sua cidade (pessoa comum marca só uma)");
          setText(help, "Pessoa comum marca só uma cidade, a sua. Empresa/comércio pode marcar 2 ou mais cidades onde atende.");
          applyPicker(sel, cityEl && cityEl.value ? cityEl.value : null);
        }
      }
      function currentIsCompany() {
        try {
          var p = (typeof state !== "undefined" && state.currentParticipant) || null;
          return !!(p && window.portalIsCompanyAccount && window.portalIsCompanyAccount(p));
        } catch (e) { return false; }
      }
      function applyConfig() {
        var sel = document.getElementById("cfg-service-cities");
        if (!sel) return;
        var cityEl = document.getElementById("cfg-city");
        var p = null;
        try { p = (typeof state !== "undefined" && state.currentParticipant) || null; } catch (e) {}
        var label = document.getElementById("cfg-service-cities-label");
        var help = document.getElementById("cfg-service-cities-help");
        if (currentIsCompany()) {
          setText(label, "Cidades onde atende (empresa/comércio: pode marcar 2 ou mais)");
          setText(help, "Marque as cidades onde sua empresa/comércio atende.");
          applyPicker(sel, null);
        } else {
          setText(label, "Sua cidade (pessoa comum marca só uma)");
          setText(help, "Pessoa comum marca só uma cidade, a sua. Empresa/comércio pode marcar 2 ou mais cidades onde atende.");
          applyPicker(sel, (cityEl && cityEl.value) || (p && p.city) || null);
        }
      }
      function applyPublish() {
        var sel = document.getElementById("pub-service-cities");
        if (!sel) return;
        var p = null;
        try { p = (typeof state !== "undefined" && state.currentParticipant) || null; } catch (e) {}
        if (!p) return;
        var label = document.getElementById("pub-service-cities-label");
        if (currentIsCompany()) {
          setText(label, "Cidades onde atende (empresa/comércio: pode marcar 2 ou mais)");
          applyPicker(sel, null);
        } else {
          setText(label, "Sua cidade (pessoa comum marca só uma)");
          /* SELECIONAR-CIDADE-19-12: a cidade que a pessoa tocou
             fica marcada; so volta pra cidade da conta quando
             nao tem nenhuma marcada (ou tem mais de uma). Antes
             o observador desfazia o toque na hora e nao dava
             pra selecionar outra cidade no formulario. */
          var markedPub = Array.from(sel.selectedOptions || []).map(function (o) { return o.value; });
          applyPicker(sel, markedPub.length === 1 ? markedPub[0] : (p.city || null));
        }
      }
      function applyAll() { applyRegister(); applyConfig(); applyPublish(); }
      window.portalApplyOneCityRule = applyAll;
      document.addEventListener("change", function (ev) {
        var id = ev.target && ev.target.id;
        if (id === "reg-role" || id === "reg-city" || id === "cfg-city") applyAll();
      });
      function start() {
        applyAll();
        var pending = false;
        new MutationObserver(function () {
          if (pending) return;
          pending = true;
          setTimeout(function () { pending = false; applyAll(); }, 60);
        }).observe(document.body, { childList: true, subtree: true });
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* TROCAR-CIDADE-19-12:script pessoa comum troca de cidade
       tocando direto na outra cidade na lista/busca; a marcada
       troca sozinha e a cidade de origem acompanha. Empresa
       continua marcando 2 ou mais. */
    (function () {
      var COMPANY_ROLES_TC = ["loja_empresa", "profissional_autonomo",
        "prestador_servicos", "corretor_imobiliaria", "loja_veiculos",
        "parceiro"];
      function singleContext(sel) {
        if (!sel) return false;
        if (sel.id === "reg-service-cities") {
          var role = document.getElementById("reg-role");
          return !(role && COMPANY_ROLES_TC.indexOf(role.value) !== -1);
        }
        if (sel.id === "cfg-service-cities" || sel.id === "pub-service-cities") {
          var p = null;
          try { p = (typeof state !== "undefined" && state.currentParticipant) || null; } catch (e) {}
          if (!p) return false;
          return !(window.portalIsCompanyAccount && window.portalIsCompanyAccount(p));
        }
        return false;
      }
      document.addEventListener("change", function (e) {
        var cb = e.target;
        if (!cb || cb.type !== "checkbox" || !cb.closest) return;
        var box = cb.closest(".portal-city-picker");
        if (!box) return;
        var sel = box.previousElementSibling;
        if (!sel || sel.tagName !== "SELECT" || !sel.multiple) return;
        if (!singleContext(sel)) return;
        if (!cb.checked) {
          /* pessoa comum fica sempre com uma cidade marcada */
          cb.checked = true;
          Array.from(sel.options).forEach(function (o) { o.selected = o.value === cb.value; });
          return;
        }
        box.querySelectorAll(".pcp-list input[type=checkbox]").forEach(function (other) {
          if (other !== cb) other.checked = false;
        });
        Array.from(sel.options).forEach(function (o) { o.selected = o.value === cb.value; });
        var originId = sel.id === "reg-service-cities" ? "reg-city"
          : sel.id === "cfg-service-cities" ? "cfg-city"
          : sel.id === "pub-service-cities" ? "pub-city" : ""; /* SELECIONAR-CIDADE-19-12 */
        var origin = originId ? document.getElementById(originId) : null;
        if (origin && origin.value !== cb.value) {
          origin.value = cb.value;
          origin.dispatchEvent(new Event("change", { bubbles: true }));
        }
        var summary = box.querySelector(".pcp-summary");
        if (summary) summary.textContent = "Selecione uma cidade — marcada: " + cb.value; /* SELECIONE-CIDADE-19-12 */
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      });
    })();
  
;

    /* MANTER-LUGAR-19-12:script atualizar a pagina nao volta pra
       pagina inicial: cadastro aberto continua aberto, com o que
       ja preencheu (nunca senha, CPF nem numero de parceria), e a
       rolagem volta pra onde estava. Vale por 2 horas. */
    (function () {
      var KEY = "PORTAL_BR367_MANTER_LUGAR_V1";
      var FIELDS = ["reg-first-name", "reg-last-name", "reg-username",
        "reg-whatsapp", "reg-city", "reg-role", "reg-neighborhood",
        "reg-neighborhood-other", "reg-gender", "reg-company-name",
        "reg-company-address", "reg-referral-code",
        "login-whatsapp", "recover-whatsapp"];
      var CHECKS = ["reg-terms-accept", "reg-whatsapp-optin", "login-remember"];
      var restoring = true;
      function modal() { return document.getElementById("participant-auth-modal"); }
      function mode() {
        var forms = [["register", "participant-register-form"],
          ["login", "participant-login-form"],
          ["recover", "participant-recover-form"]];
        for (var i = 0; i < forms.length; i++) {
          var f = document.getElementById(forms[i][1]);
          if (f && !f.classList.contains("hidden")) return forms[i][0];
        }
        return "register";
      }
      function save() {
        if (restoring) return;
        if (window.__portalCadastroLimpoAte && Date.now() < window.__portalCadastroLimpoAte) {
          try { localStorage.removeItem(KEY); } catch (e) {}
          return;
        } /* LIMPA-CADASTRO-19-12 */
        try {
          var m = modal();
          var fields = {};
          FIELDS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) fields[id] = String(el.value || "");
          });
          var checks = {};
          CHECKS.forEach(function (id) {
            var el = document.getElementById(id);
            if (el) checks[id] = !!el.checked;
          });
          var sel = document.getElementById("reg-service-cities");
          var cities = sel ? Array.from(sel.selectedOptions || []).map(function (o) { return o.value; }) : [];
          localStorage.setItem(KEY, JSON.stringify({
            at: Date.now(),
            authOpen: !!(m && !m.classList.contains("hidden")),
            authMode: mode(),
            fields: fields, checks: checks, cities: cities,
            scrollY: window.scrollY || 0,
            modalScroll: m ? m.scrollTop || 0 : 0
          }));
        } catch (e) {}
      }
      var saveTimer = null;
      function saveSoon() {
        if (saveTimer) return;
        saveTimer = setTimeout(function () { saveTimer = null; save(); }, 250);
      }
      function restore() {
        var data = null;
        try { data = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
        if (!data || !data.at || Date.now() - data.at > 2 * 60 * 60 * 1000) {
          restoring = false;
          return;
        }
        var fields = data.fields || {};
        FIELDS.forEach(function (id) {
          var el = document.getElementById(id);
          if (el && fields[id] != null && fields[id] !== "") el.value = fields[id];
        });
        var checks = data.checks || {};
        CHECKS.forEach(function (id) {
          var el = document.getElementById(id);
          if (el && typeof checks[id] === "boolean") el.checked = checks[id];
        });
        var role = document.getElementById("reg-role");
        if (role) role.dispatchEvent(new Event("change", { bubbles: true }));
        var city = document.getElementById("reg-city");
        if (city) city.dispatchEvent(new Event("change", { bubbles: true }));
        ["reg-neighborhood", "reg-neighborhood-other"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el && fields[id]) el.value = fields[id];
        });
        if (Array.isArray(data.cities) && data.cities.length &&
            window.portalSetSelectedCities) {
          window.portalSetSelectedCities("reg-service-cities", data.cities);
        }
        if (data.authOpen) {
          if (typeof openModal === "function") openModal("participant-auth-modal");
          if (window.switchAuthMode) window.switchAuthMode(data.authMode || "register");
          var m = modal();
          if (m && data.modalScroll) m.scrollTop = data.modalScroll;
        } else if (!location.hash && !/[?&]evento=/.test(location.search)) {
          /* ABRIR-TOPO-21-12: entrar abre na primeira tela */
          window.scrollTo(0, 0);
        }
        restoring = false;
        save();
      }
      try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
      document.addEventListener("input", saveSoon, true);
      document.addEventListener("change", saveSoon, true);
      document.addEventListener("click", function () { setTimeout(save, 60); }, true);
      window.addEventListener("scroll", saveSoon, { passive: true });
      window.addEventListener("beforeunload", function () { restoring = false; save(); });
      document.addEventListener("visibilitychange", function () {
        if (document.hidden) { restoring = false; save(); }
      });
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", function () { setTimeout(restore, 350); });
      else setTimeout(restore, 350);
      setTimeout(function () { if (restoring) restore(); }, 1500);
    })();
  
;

    /* NUMERO-PARCERIA-19-12: parceiro so entra com o numero de
       parceria que a administracao fornece. So a conferencia (hash
       com sal, igual senha) fica guardada e sincronizada; o numero
       aberto nao aparece na tela do visitante nem no codigo. */
    (function () {
      function norm(v) {
        return String(v || "").trim().toUpperCase().replace(/[\s-]/g, "");
      }
      function cfg() {
        var c = null;
        try {
          (window.__portalLastAdsAll || [])
            .filter(function (a) { return a && a._type === "portal_partnership" && a.hash; })
            .sort(function (a, b) { return Number(a.updatedAt || 0) - Number(b.updatedAt || 0); })
            .forEach(function (a) { c = a; });
        } catch (e) {}
        if (!c) { try { c = (state.settings && state.settings.partnership) || null; } catch (e) {} }
        return c && c.hash ? c : null;
      }
      window.portalPartnershipConfigured = function () { return !!cfg(); };
      function tries(key) {
        try { return JSON.parse(localStorage.getItem("PORTAL_BR367_PARCERIA_TRIES") || "{}"); }
        catch (e) { return {}; }
      }
      window.portalCheckPartnershipNumber = async function (value) {
        var num = norm(value);
        if (!num) return { ok: false, msg: "Parceiro só entra com o número de parceria. Coloque aqui seu número de parceria, o que a administração do Portal te passou." };
        var d = tries();
        if (d.until && Date.now() < d.until) {
          return { ok: false, msg: "Muitas tentativas do número de parceria. Aguarde " + Math.ceil((d.until - Date.now()) / 60000) + " min e tente de novo." };
        }
        var c = cfg();
        if (!c && typeof loadSupabaseAds === "function") {
          try { await loadSupabaseAds(); } catch (e) {}
          c = cfg();
        }
        if (!c) return { ok: false, msg: "A parceria ainda não está aberta no Portal. Fale com a administração ou escolha outro tipo de conta." };
        var ok = false;
        try { ok = await portalVerifyPassword(num, { passwordHash: c }); } catch (e) {}
        if (!ok) {
          d.n = (d.n || 0) + 1;
          if (d.n >= 5) { d.until = Date.now() + 15 * 60000; d.n = 0; }
          try { localStorage.setItem("PORTAL_BR367_PARCERIA_TRIES", JSON.stringify(d)); } catch (e) {}
          return { ok: false, msg: "Número de parceria errado. Confira o número que a administração do Portal te passou." };
        }
        try { localStorage.removeItem("PORTAL_BR367_PARCERIA_TRIES"); } catch (e) {}
        return { ok: true, msg: "" };
      };
      /* Campo Parceria aparece so quando escolhe Parceiro. */
      function toggleField() {
        var role = document.getElementById("reg-role");
        var wrap = document.getElementById("reg-partnership-wrap");
        if (!role || !wrap) return;
        wrap.classList.toggle("hidden", role.value !== "parceiro");
      }
      document.addEventListener("change", function (e) {
        if (e.target && e.target.id === "reg-role") toggleField();
      });
      /* EMPRESA-SEM-ARROBA-19-12:toggle empresa ve nome da empresa
         (obrigatorio) e nao ve @; pessoa comum ve @ obrigatorio. */
      var COMPANY_ROLES_ESA = ["loja_empresa", "profissional_autonomo", "prestador_servicos", "corretor_imobiliaria", "loja_veiculos", "parceiro"];
      function toggleCompanyFields() {
        var role = document.getElementById("reg-role");
        var userWrap = document.getElementById("reg-username-wrap");
        var userInput = document.getElementById("reg-username");
        var nameWrap = document.getElementById("reg-company-name-wrap");
        var nameInput = document.getElementById("reg-company-name");
        if (!role) return;
        var company = COMPANY_ROLES_ESA.indexOf(role.value) !== -1;
        if (userWrap) userWrap.classList.toggle("hidden", company);
        if (userInput) { userInput.required = !company; userInput.disabled = company; }
        if (nameWrap) nameWrap.classList.toggle("hidden", !company);
        if (nameInput) { nameInput.required = company; nameInput.disabled = !company; }
      }
      window.portalToggleCompanyFields = toggleCompanyFields;
      document.addEventListener("change", function (e) {
        if (e.target && e.target.id === "reg-role") toggleCompanyFields();
      });
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", toggleCompanyFields);
      else toggleCompanyFields();
      /* Admin: gerar/trocar o numero, em Configuracoes Globais. */
      function adminForm() {
        if (typeof state === "undefined" || state.activeAdminModule !== "configuracoes") return;
        var ws = document.getElementById("admin-central-workspace");
        if (!ws || document.getElementById("admin-partnership-form")) return;
        var c = cfg();
        var div = document.createElement("div");
        div.id = "admin-partnership-form";
        div.className = "bg-white border border-sand-300 rounded-2xl p-4 space-y-3 max-w-2xl mt-4";
        div.innerHTML =
          '<h3 class="font-display font-bold text-sm">🤝 Parceria — número de parceria</h3>' +
          '<p class="text-[11px] text-charcoal-800/70">Quem escolher Parceiro no cadastro só entra colocando este número. Passe o número só pra quem for parceiro de verdade. O número aparece só na hora de gerar: guarde ele. Se perder ou vazar, gere outro — o antigo para de valer na hora.</p>' +
          '<p class="text-[11px] font-bold">' + (c
            ? "Número de parceria criado" + (c.updatedAt ? " em " + new Date(Number(c.updatedAt)).toLocaleString("pt-BR") : "") + ". Por segurança ele não fica aberto aqui."
            : "Nenhum número de parceria criado ainda. Enquanto não criar, ninguém entra como parceiro.") + '</p>' +
          '<div><label class="font-bold block mb-1">Número de parceria (novo)</label>' +
          '<input data-lpignore="true" data-1p-ignore="" data-form-type="other" type="text" id="adm-partnership-number" autocomplete="off" placeholder="Gere um número ou escreva o seu (mínimo 6 caracteres)" class="w-full px-3 py-2 bg-sand-50 border border-sand-300 rounded-xl font-semibold"></div>' +
          '<div class="flex flex-wrap gap-2">' +
          '<button type="button" onclick="adminGeneratePartnershipNumber()" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white font-bold">Gerar número</button>' +
          '<button type="button" onclick="adminSavePartnershipNumber()" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Salvar número de parceria</button>' +
          '</div>';
        ws.appendChild(div);
      }
      window.adminGeneratePartnershipNumber = function () {
        if (!state.isAdmin) return;
        var bytes = crypto.getRandomValues(new Uint8Array(4));
        var num = Array.prototype.map.call(bytes, function (b) {
          return ("0" + (b % 100)).slice(-2);
        }).join("");
        var el = document.getElementById("adm-partnership-number");
        if (el) { el.value = num.slice(0, 4) + "-" + num.slice(4); el.focus(); el.select(); }
        showToast("Número gerado. Guarde ele e toque em Salvar número de parceria.");
      };
      window.adminSavePartnershipNumber = async function () {
        if (!state.isAdmin) return;
        var el = document.getElementById("adm-partnership-number");
        var num = norm(el ? el.value : "");
        if (num.length < 6) { showToast("Escreva ou gere um número de parceria com pelo menos 6 caracteres.", "error"); return; }
        var hashed = await portalHashPassword(num);
        var c = { salt: hashed.salt, hash: hashed.hash, iterations: hashed.iterations, updatedAt: Date.now() };
        try { state.settings.partnership = c; saveState(); } catch (e) {}
        try {
          supabaseAds("POST", { id: "partnership-config",
            data: Object.assign({ _type: "portal_partnership", id: "partnership-config" }, c) });
        } catch (e) {}
        if (window.logAdminAction) logAdminAction("Parceria", "Número de parceria criado/trocado");
        if (el) el.value = "";
        renderAdminCentralModule();
        showToast("Número de parceria salvo! Só entra como parceiro quem tiver esse número.");
      };
      var prevRender = renderAdminCentralModule;
      renderAdminCentralModule = function () { prevRender(); adminForm(); };
      function start() { toggleField(); }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* EXCLUIR-APROVACAO-19-12: excluir conta vira pedido que cai
       pra administracao aprovar no admin. Nao apaga direto: so
       apaga depois que a Adellia aprovar em Moderacao & Denuncias.
       Pedido sincronizado como os outros registros do Portal
       (portal_delete_request na tabela ads). CEO/Equipe fora. */
    (function () {
      function esc(v) {
        return typeof escapeHTML === "function" ? escapeHTML(String(v == null ? "" : v)) : String(v == null ? "" : v);
      }
      function requests() {
        var byId = {};
        try {
          (window.__portalLastAdsAll || []).forEach(function (a) {
            if (a && a._type === "portal_delete_request" && a.id) byId[a.id] = a;
          });
        } catch (e) {}
        try {
          (state.deleteRequests || []).forEach(function (r) {
            if (!r || !r.id) return;
            var atual = byId[r.id];
            if (!atual || Number(r.updatedAt || r.createdAt || 0) >= Number(atual.updatedAt || atual.createdAt || 0)) byId[r.id] = r;
          });
        } catch (e) {}
        var list = Object.keys(byId).map(function (k) {
          var r = Object.assign({}, byId[k]);
          delete r._type; delete r._rowId;
          return r;
        }).sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
        try { state.deleteRequests = list; } catch (e) {}
        return list;
      }
      function saveRequest(req) {
        req.updatedAt = Date.now();
        var list = requests().filter(function (r) { return r.id !== req.id; });
        list.unshift(req);
        try { state.deleteRequests = list; saveState(); } catch (e) {}
        try {
          supabaseAds("POST", { id: req.id,
            data: Object.assign({ _type: "portal_delete_request" }, req) });
        } catch (e) {}
        return req;
      }
      function myRequest(p) {
        if (!p) return null;
        var found = null;
        requests().forEach(function (r) { if (r.participantId === p.id) found = r; });
        return found;
      }
      window.portalDeleteRequests = requests;

      /* Pessoa pede: nao apaga, manda o pedido pra aprovacao. */
      window.deleteMyAccount = async function () {
        var p = state.currentParticipant;
        if (!p) { showToast("Entre na sua conta para excluir.", "error"); return; }
        if (p.isCEO || p.role === "ceo_equipe") {
          showToast("A conta CEO/Equipe não é excluída por aqui.", "error");
          return;
        }
        var existente = myRequest(p);
        if (existente && existente.status === "pendente") {
          showToast("Seu pedido de exclusão já foi enviado e está esperando a administração do Portal aprovar. Sua conta continua ativa até lá.");
          return;
        }
        if (!confirm("Pedir a exclusão da sua conta e dos seus dados do Portal BR-367? O pedido cai pra administração do Portal aprovar. Sua conta, seus anúncios e stories só saem do ar depois da aprovação.")) return;
        var typed = prompt("Para confirmar o pedido, digite EXCLUIR:");
        if ((typed || "").trim().toUpperCase() !== "EXCLUIR") {
          showToast("Pedido de exclusão cancelado.", "error");
          return;
        }
        saveRequest({
          id: "delreq-" + p.id,
          participantId: p.id,
          name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "",
          username: p.username || "",
          city: p.city || p.originCity || "",
          whatsapp: p.whatsapp || p.phoneDigits || "",
          status: "pendente",
          createdAt: Date.now()
        });
        showToast("Pedido de exclusão enviado! A administração do Portal vai conferir e aprovar. Sua conta continua ativa até a aprovação.");
      };

      /* Aviso pra pessoa ao abrir Minha Conta: pendente ou recusado. */
      if (typeof window.openParticipantDashboard === "function") {
        var prevDash = window.openParticipantDashboard;
        window.openParticipantDashboard = function (tab) {
          var r = prevDash(tab);
          try {
            var p = state.currentParticipant;
            var req = p && !p.isCEO ? myRequest(p) : null;
            if (req && req.status === "pendente") {
              var k1 = "PORTAL_BR367_DELREQ_PEND_" + req.id + "_" + req.createdAt;
              if (!sessionStorage.getItem(k1)) {
                sessionStorage.setItem(k1, "1");
                showToast("Seu pedido de exclusão está esperando a administração do Portal aprovar. Sua conta continua ativa até lá.");
              }
            } else if (req && req.status === "recusado") {
              var k2 = "PORTAL_BR367_DELREQ_REC_" + req.id + "_" + (req.decidedAt || req.updatedAt || "");
              if (!localStorage.getItem(k2)) {
                localStorage.setItem(k2, "1");
                showToast("Seu pedido de exclusão não foi aprovado e sua conta continua ativa. Se quiser, peça de novo ou fale com a gente na Central de Ajuda.");
              }
            }
          } catch (e) {}
          return r;
        };
      }

      /* Admin aprova: ai sim apaga conta, anuncios, stories e empresa. */
      window.adminApproveDeleteRequest = async function (id) {
        if (!state.isAdmin) return;
        var req = null;
        requests().forEach(function (r) { if (r.id === id) req = r; });
        if (!req || req.status !== "pendente") return;
        var quem = req.name || ("@" + (req.username || ""));
        if (!confirm("Aprovar e excluir a conta de " + quem + "? Os anúncios e stories dela também saem do ar. Isso não tem volta.")) return;
        var pid = req.participantId;
        try {
          (state.ads || []).filter(function (a) { return a.authorId === pid; }).forEach(function (a) {
            if (window.deleteAdFromSupabase) deleteAdFromSupabase(a.id);
          });
          state.ads = (state.ads || []).filter(function (a) { return a.authorId !== pid; });
          (state.stories || []).filter(function (x) { return x.authorId === pid; }).forEach(function (x) {
            try { supabaseStories("DELETE", null, "?id=eq." + encodeURIComponent(x.id)); } catch (e) {}
          });
          state.stories = (state.stories || []).filter(function (x) { return x.authorId !== pid; });
          if (window.deletePortalItem) deletePortalItem("company-" + pid);
          await supabaseParticipants("DELETE", null, "?id=eq." + encodeURIComponent(pid));
        } catch (e) {}
        state.participants = (state.participants || []).filter(function (u) { return u.id !== pid; });
        if (state.currentParticipant && state.currentParticipant.id === pid) {
          state.currentParticipant = null;
          try {
            localStorage.removeItem("PORTAL_BR367_USER_ID");
            sessionStorage.removeItem("PORTAL_BR367_USER_ID");
          } catch (e) {}
          if (typeof updateParticipantTopbarUI === "function") updateParticipantTopbarUI();
        }
        req.status = "aprovado";
        req.decidedAt = Date.now();
        saveRequest(req);
        if (window.logAdminAction) logAdminAction("Excluir conta", "Pedido aprovado e conta excluída: " + quem + " (@" + (req.username || "sem-@") + ")");
        try { saveState(); } catch (e) {}
        if (typeof renderAllPortalSections === "function") renderAllPortalSections();
        renderAdminCentralModule();
        showToast("Conta de " + quem + " excluída, como ela pediu.");
      };

      /* Admin recusa: conta continua ativa, pessoa pode pedir de novo. */
      window.adminRejectDeleteRequest = function (id) {
        if (!state.isAdmin) return;
        var req = null;
        requests().forEach(function (r) { if (r.id === id) req = r; });
        if (!req || req.status !== "pendente") return;
        var quem = req.name || ("@" + (req.username || ""));
        if (!confirm("Recusar o pedido de exclusão de " + quem + "? A conta dela continua ativa.")) return;
        req.status = "recusado";
        req.decidedAt = Date.now();
        saveRequest(req);
        if (window.logAdminAction) logAdminAction("Excluir conta", "Pedido recusado, conta continua ativa: " + quem + " (@" + (req.username || "sem-@") + ")");
        renderAdminCentralModule();
        showToast("Pedido recusado. A conta de " + quem + " continua ativa.");
      };

      /* Caixa no admin: Moderação & Denúncias, aviso na Visão Geral. */
      function adminBox() {
        if (typeof state === "undefined" || !state.isAdmin) return;
        var mod = state.activeAdminModule;
        if (mod !== "moderacao" && mod !== "relatorios") return;
        var ws = document.getElementById("admin-central-workspace");
        if (!ws || document.getElementById("admin-delete-requests")) return;
        var list = requests();
        var pendentes = list.filter(function (r) { return r.status === "pendente"; });
        if (mod === "relatorios" && !pendentes.length) return;
        var div = document.createElement("div");
        div.id = "admin-delete-requests";
        div.className = "bg-white border border-red-200 rounded-2xl p-4 space-y-3 mb-4";
        var html = '<h3 class="font-display font-bold text-sm">🗑️ Pedidos de exclusão de conta (' + pendentes.length + " esperando sua aprovação)</h3>" +
          '<p class="text-[11px] text-charcoal-800/70">Quando a pessoa pede pra excluir a conta, o pedido cai aqui pra você aprovar. A conta só é excluída depois que você aprovar.</p>';
        if (mod === "relatorios") {
          html += '<button type="button" onclick="selectAdminModule(\'moderacao\')" class="px-4 py-2 rounded-xl bg-terracotta-500 text-white font-bold">Ver pedidos e aprovar</button>';
        } else {
          if (!pendentes.length) html += '<p class="text-[11px] font-bold">Nenhum pedido esperando aprovação agora.</p>';
          pendentes.forEach(function (r) {
            html += '<div class="border border-sand-200 rounded-xl p-3 space-y-2">' +
              '<p class="font-bold">' + esc(r.name || "Sem nome") + (r.username ? " (@" + esc(r.username) + ")" : "") + "</p>" +
              '<p class="text-[11px] text-charcoal-800/70">' + esc(r.city || "") +
              (r.whatsapp ? " • WhatsApp " + esc(r.whatsapp) : "") +
              (r.createdAt ? " • pediu em " + new Date(Number(r.createdAt)).toLocaleString("pt-BR") : "") + "</p>" +
              '<div class="flex flex-wrap gap-2">' +
              '<button type="button" onclick="adminApproveDeleteRequest(\'' + esc(r.id) + '\')" class="px-4 py-2 rounded-xl bg-red-600 text-white font-bold">Aprovar exclusão</button>' +
              '<button type="button" onclick="adminRejectDeleteRequest(\'' + esc(r.id) + '\')" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white font-bold">Recusar</button>' +
              "</div></div>";
          });
          var decididos = list.filter(function (r) { return r.status !== "pendente"; }).slice(0, 5);
          if (decididos.length) {
            html += '<p class="text-[11px] font-bold">Últimos pedidos decididos:</p>' + decididos.map(function (r) {
              return '<p class="text-[11px] text-charcoal-800/70">' + esc(r.name || "") +
                (r.username ? " (@" + esc(r.username) + ")" : "") + " — " +
                (r.status === "aprovado" ? "exclusão aprovada" : "pedido recusado, conta ativa") +
                (r.decidedAt ? " em " + new Date(Number(r.decidedAt)).toLocaleString("pt-BR") : "") + "</p>";
            }).join("");
          }
        }
        div.innerHTML = html;
        ws.insertBefore(div, ws.firstChild);
      }
      var prevRender = renderAdminCentralModule;
      renderAdminCentralModule = function () { prevRender(); adminBox(); };
    })();
  
;

    /* LIMPA-CADASTRO-19-12: depois que cria a conta, os dados nao
       continuam no formulario: limpa todos os campos do cadastro e
       apaga o rascunho salvo (atualizar a pagina nao traz de volta).
       Se der erro no cadastro, nada e limpo: fica preenchido pra
       pessoa corrigir. */
    (function () {
      function apagarRascunhos() {
        try {
          var d = JSON.parse(localStorage.getItem("PORTAL_BR367_FORM_DRAFTS_V1") || "{}") || {};
          Object.keys(d).forEach(function (k) {
            if (k.indexOf("id:reg-") === 0) delete d[k];
          });
          if (Object.keys(d).length)
            localStorage.setItem("PORTAL_BR367_FORM_DRAFTS_V1", JSON.stringify(d));
          else localStorage.removeItem("PORTAL_BR367_FORM_DRAFTS_V1");
        } catch (e) {}
        try { localStorage.removeItem("PORTAL_BR367_MANTER_LUGAR_V1"); } catch (e) {}
      }
      window.portalLimparCadastro = function () {
        window.__portalCadastroLimpoAte = Date.now() + 4000;
        var form = document.getElementById("participant-register-form");
        if (form) {
          try { form.reset(); } catch (e) {}
          var fields = form.querySelectorAll("input,select,textarea");
          for (var i = 0; i < fields.length; i++) {
            var el = fields[i], type = String(el.type || "").toLowerCase();
            if (type === "checkbox" || type === "radio") el.checked = false;
            else if (type !== "hidden") el.value = "";
          }
          var city = document.getElementById("reg-city");
          var want = "";
          try { want = (typeof state !== "undefined" && state.selectedCity) || ""; } catch (e) {}
          if (city && want) city.value = want;
          if (window.portalSetSelectedCities && city && city.value)
            window.portalSetSelectedCities("reg-service-cities", [city.value]);
          var fb = document.getElementById("reg-username-feedback");
          if (fb) fb.textContent = "";
          ["reg-role", "reg-city"].forEach(function (id) {
            var el2 = document.getElementById(id);
            if (el2) el2.dispatchEvent(new Event("change", { bubbles: true }));
          });
        }
        apagarRascunhos();
        setTimeout(apagarRascunhos, 600);
      };
    })();
  
;

    /* RECEITA-ADORO-19-12: Eu adoro / Eu nao gosto na Receita do dia.
       Um voto por pessoa por receita, pode trocar; contagem
       sincronizada (portal_recipe_vote na tabela ads), igual as
       reacoes. Sem conta, conta pelo aparelho. */
    (function () {
      var KEY = "PORTAL_BR367_RECEITA_VOTOS_V1";
      function uid() {
        try { if (typeof state !== "undefined" && state.currentParticipant) return state.currentParticipant.id; } catch (e) {}
        var id = localStorage.getItem("portalbr367_guest_id");
        if (!id) { id = "guest-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8); localStorage.setItem("portalbr367_guest_id", id); }
        return id;
      }
      function slug() {
        var t = document.getElementById("receita-dia-titulo");
        var nome = t ? String(t.textContent || "").trim() : "";
        if (!nome) return "";
        return nome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
          .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      }
      function load() {
        try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; }
      }
      function save(votos) {
        try { localStorage.setItem(KEY, JSON.stringify(votos)); } catch (e) {}
      }
      function render() {
        var s = slug(); if (!s) return;
        var votos = (load()[s] || {}), me = uid();
        var nAdoro = 0, nNao = 0;
        Object.keys(votos).forEach(function (u) {
          if (votos[u] === "adoro") nAdoro++;
          else if (votos[u] === "nao-gosto") nNao++;
        });
        [["adoro", nAdoro], ["nao-gosto", nNao]].forEach(function (par) {
          var btn = document.getElementById("receita-voto-" + par[0]);
          var num = document.getElementById("receita-voto-" + par[0] + "-n");
          if (num) num.textContent = par[1];
          if (btn) {
            var mine = votos[me] === par[0];
            btn.classList.toggle("mine", mine);
            btn.setAttribute("aria-pressed", mine ? "true" : "false");
          }
        });
      }
      window.portalVotarReceita = function (voto, ev) {
        /* RECEITA-SEM-PULAR-19-12: marca sem a pagina pular */
        if (ev && ev.preventDefault) ev.preventDefault();
        var y = window.scrollY || window.pageYOffset || 0;
        var segurar = function () {
          if (Math.abs((window.scrollY || window.pageYOffset || 0) - y) > 1)
            window.scrollTo(0, y);
        };
        var s = slug(); if (!s) return;
        var todos = load(), votos = todos[s] || {}, me = uid();
        if (votos[me] === voto) delete votos[me]; else votos[me] = voto;
        todos[s] = votos; save(todos); render();
        try {
          if (typeof supabaseAds === "function") supabaseAds("POST", {
            id: "receita-voto-" + s + "-" + me,
            data: { _type: "portal_recipe_vote", id: "receita-voto-" + s + "-" + me,
              recipe: s, userId: me, vote: votos[me] || "", updatedAt: Date.now() }
          });
        } catch (e) {}
        try {
          if (typeof showToast === "function")
            showToast(votos[me] === "adoro" ? "Você marcou: Eu adoro 😍"
              : votos[me] === "nao-gosto" ? "Você marcou: Eu não gosto 👎"
              : "Voto retirado.");
        } catch (e) {}
        segurar();
        if (window.requestAnimationFrame) requestAnimationFrame(segurar);
        setTimeout(segurar, 60);
      };
      window.applyPortalRecipeVotes = function (all) {
        var todos = load(), mudou = false;
        (all || []).filter(function (a) { return a && a._type === "portal_recipe_vote" && a.recipe && a.userId; })
          .sort(function (a, b) { return Number(a.updatedAt || 0) - Number(b.updatedAt || 0); })
          .forEach(function (a) {
            if (!todos[a.recipe]) todos[a.recipe] = {};
            if (a.vote) todos[a.recipe][a.userId] = a.vote;
            else delete todos[a.recipe][a.userId];
            mudou = true;
          });
        if (mudou) { save(todos); render(); }
      };
      if (window.__portalLastAdsAll) window.applyPortalRecipeVotes(window.__portalLastAdsAll);
      render();
      /* receita do dia pode ser escrita depois; confere algumas vezes */
      var tentativas = 0;
      var timer = setInterval(function () {
        render();
        if (++tentativas >= 5) clearInterval(timer);
      }, 1000);
    })();
  
;

/* CADASTRAR-EVENTO-19-12: pagina individual, compartilhar no
   WhatsApp, editar no admin e filtro de cidade da Agenda do Vale.
   Contato do organizador so aparece com autorizacao dele. */
(function () {
  function evById(id) {
    return (state.events || []).find(function (e) { return e.id === id; }) || null;
  }
  function evLink(ev) {
    return location.origin + location.pathname + "?evento=" +
      encodeURIComponent(ev.id) + "&cidade=" + encodeURIComponent(ev.city || "");
  }
  window.portalEventFormSync = function () {
    var multi = (document.querySelector('input[name="ev-multi"]:checked') || {}).value === "sim";
    var entrada = (document.querySelector('input[name="ev-entry"]:checked') || {}).value || "gratuita";
    var w1 = document.getElementById("ev-end-date-wrap");
    var w2 = document.getElementById("ev-ticket-price-wrap");
    var w3 = document.getElementById("ev-free-until-wrap");
    if (w1) w1.classList.toggle("hidden", !multi);
    if (w2) w2.classList.toggle("hidden", entrada !== "paga" && entrada !== "gratuita-ate");
    if (w3) w3.classList.toggle("hidden", entrada !== "gratuita-ate");
    var _div = (document.querySelector('input[name="ev-share-cities"]:checked') || {}).value === "sim";
    var w4 = document.getElementById("ev-share-cities-box");
    if (w4) w4.classList.toggle("hidden", !_div); /* EVENTOS-LISTA-SERVICOS-VISIVEL-19-12 */
    if (entrada === "gratuita" || entrada === "consultar") {
      var preco = document.getElementById("ev-ticket-price");
      if (preco) preco.value = "";
    }
  };
  /* CADASTRO-EVENTO-COMPLETO-19-12: previa das imagens escolhidas */
  window.portalEventPhotoPreview = function (input) {
    var box = document.getElementById("pub-photos-preview");
    if (!box) return;
    box.innerHTML = "";
    var files = Array.from((input && input.files) || []).slice(0, 4);
    box.classList.toggle("hidden", !files.length);
    files.forEach(function (f) {
      var img = document.createElement("img");
      img.alt = "Prévia da imagem do evento";
      img.className = "w-16 h-16 rounded-xl object-cover border border-sand-300";
      try {
        var reader = new FileReader();
        reader.onload = function () { img.src = reader.result; };
        reader.readAsDataURL(f);
      } catch (e) {}
      box.appendChild(img);
    });
  };
  window.shareEventWhatsApp = function (id) {
    var ev = evById(id); if (!ev) return;
    var m = window.portalEventMoment(ev);
    var texto = "🎉 " + (ev.title || "Evento") + "\n" +
      (m.dateLabel ? "🗓️ " + m.dateLabel + (m.endDateLabel && m.endDateLabel !== m.dateLabel ? " a " + m.endDateLabel : "") +
        (m.startLabel ? " às " + m.startLabel : "") + "\n" : "") +
      "📍 " + [ev.address, ev.neighborhood, ev.city].filter(Boolean).join(" • ") + "\n" +
      "Veja no Portal BR-367: " + evLink(ev);
    window.open("https://wa.me/?text=" + encodeURIComponent(texto), "_blank", "noopener");
  };
  window.openEventDetail = function (id) {
    var ev = evById(id); if (!ev) return;
    var m = window.portalEventMoment(ev);
    var foto = ev.photos && ev.photos[0];
    var contato = "";
    if (ev.showContact && (ev.organizerWhatsapp || ev.protectedPhone)) {
      var dig = String(ev.organizerWhatsapp || ev.protectedPhone).replace(/\D/g, "");
      if (dig.length === 11) dig = "55" + dig;
      contato += '<a href="https://wa.me/' + dig + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Falar com o organizador no WhatsApp</a>';
    }
    if (ev.organizerFacebook) {
      var fb = String(ev.organizerFacebook).trim();
      var fbUrl = /^https?:\/\//i.test(fb) ? fb : "https://facebook.com/" + fb.replace(/^@/, "").replace(/^facebook\.com\//i, "");
      contato += ' <a href="' + escapeHTML(fbUrl) + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">Facebook</a>';
    }
    if (ev.organizerWebsite) {
      contato += ' <a href="' + escapeHTML(ev.organizerWebsite) + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">Site oficial</a>';
    }
    if (ev.showContact && ev.organizerInstagram) {
      var ig = String(ev.organizerInstagram).replace(/^@/, "");
      contato += ' <a href="https://instagram.com/' + encodeURIComponent(ig) + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">Instagram @' + escapeHTML(ig) + "</a>";
    }
    document.getElementById("event-detail-body").innerHTML =
      (foto ? '<img loading="lazy" decoding="async" src="' + escapeHTML(foto) + '" alt="Foto: ' + escapeHTML(ev.title) + '" class="w-full h-52 object-cover rounded-2xl portal-abrir-foto" />' +
        (ev.photoCredit ? '<p class="portal-photo-credit">' + escapeHTML(ev.photoCredit) + "</p>" : "") : "") +
      '<span class="inline-block px-2.5 py-0.5 rounded-full ' + (m.key === "acontecendo" ? "bg-red-600" : "bg-terracotta-500") + ' text-white text-[10px] font-bold uppercase">' + escapeHTML(m.label) + "</span>" +
      (ev.eventCategory ? ' <span class="inline-block px-2.5 py-0.5 rounded-full bg-sand-100 border border-sand-300 text-[10px] font-bold">' + escapeHTML(ev.eventCategory) + "</span>" : "") +
      '<h3 class="font-display font-extrabold text-lg text-charcoal-900">' + escapeHTML(ev.title) + "</h3>" +
      (ev.cancelled ? '<p class="rounded-2xl border border-red-300 bg-red-50 px-3.5 py-2.5 font-extrabold text-red-800">❌ Evento cancelado pela organização.</p>' : "") +
      '<p class="text-charcoal-800/85">' + escapeHTML(ev.description || "") + "</p>" +
      '<p class="font-bold">🗓️ ' + escapeHTML(m.dateLabel || ev.openTime || "") +
        (m.endDateLabel && m.endDateLabel !== m.dateLabel ? " a " + escapeHTML(m.endDateLabel) : "") +
        (m.startLabel ? " • começa às " + escapeHTML(m.startLabel) : "") +
        (m.endLabel ? " • termina às " + escapeHTML(m.endLabel) : "") + "</p>" +
      '<p class="font-bold">📍 ' + escapeHTML([ev.address, ev.neighborhood, ev.city].filter(Boolean).join(" • ")) + "</p>" +
      (ev.entryType === "gratuita" ? '<p class="font-extrabold text-emerald-700">Entrada gratuita</p>'
        : ev.entryType === "consultar" ? '<p class="font-extrabold">Entrada: consultar informações</p>'
        : ev.entryType === "gratuita-ate" ? '<p class="font-extrabold text-emerald-700">Entrada gratuita até ' + escapeHTML(ev.freeUntilTime || "") +
          (Number(ev.ticketPrice || ev.price) > 0 ? " • depois R$ " + Number(ev.ticketPrice || ev.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 }) : "") + "</p>"
        : Number(ev.ticketPrice || ev.price) > 0 ? '<p class="font-extrabold text-terracotta-600">Ingresso: R$ ' +
          Number(ev.ticketPrice || ev.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 }) + "</p>" : "") +
      (ev.program ? '<p class="font-extrabold pt-1">Programação</p><p class="whitespace-pre-line text-charcoal-800/85">' + escapeHTML(ev.program) + "</p>" : "") +
      (ev.ageRating ? "<p>Classificação: " + escapeHTML(ev.ageRating) + "</p>" : "") +
      (ev.needsRegistration ? "<p>Precisa de inscrição.</p>" : "") +
      (ev.organizerName ? "<p>Organizador: <strong>" + escapeHTML(ev.organizerName) + "</strong>" +
        (ev.organizerOrg ? " • " + escapeHTML(ev.organizerOrg) : "") + "</p>" : "") +
      '<div class="flex flex-wrap gap-1.5 pt-1">' +
      '<button type="button" onclick="shareEventWhatsApp(\'' + ev.id + '\')" class="portal-event-btn px-3 py-2 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Compartilhar no WhatsApp</button>' +
      (!ev.cancelled && ev.ticketLink ? ' <a href="' + escapeHTML(ev.ticketLink) + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-charcoal-900 text-white text-[11px] font-bold">' +
        (ev.needsRegistration ? "Fazer inscrição" : "Comprar ingresso") + "</a>" : "") +
      (ev.mapsLink ? ' <a href="' + escapeHTML(ev.mapsLink) + '" target="_blank" rel="noopener" class="portal-event-btn px-3 py-2 rounded-lg bg-sand-100 border border-sand-300 text-[11px] font-bold">📍 Abrir no mapa</a>' : "") +
      (contato ? " " + contato : "") + "</div>" +
      (state.isAdmin ? '<div class="rounded-2xl border border-sand-300 bg-sand-50 p-3 space-y-1">' +
        '<p class="font-extrabold">Conferência da administração</p>' +
        "<p>Divulgar nas cidades da região: <strong>" + (ev.authorizeRegion || ev.shareOtherCities ? "Sim" : "Não") + "</strong>" + ((ev.shareCitiesList || []).length ? " — " + escapeHTML(ev.shareCitiesList.join(", ")) : (ev.authorizeRegion || ev.shareOtherCities ? " — todas as cidades do Vale" : "")) + "</p>" +
        "<p>Confirmação marcada: <strong>" + (ev.truthConfirmed ? "Sim" : "Não") + "</strong></p>" +
        "<p>Contato: <strong>" + escapeHTML(ev.organizerWhatsapp || ev.protectedPhone || "") + "</strong>" +
        (ev.showContact ? " (aparece no evento)" : " (não aparece pro público)") + "</p>" +
        (ev.organizerInstagram ? "<p>Instagram: " + escapeHTML(ev.organizerInstagram) + "</p>" : "") +
        (ev.organizerFacebook ? "<p>Facebook: " + escapeHTML(ev.organizerFacebook) + "</p>" : "") +
        (ev.organizerWebsite ? "<p>Site: " + escapeHTML(ev.organizerWebsite) + "</p>" : "") +
        (ev.mapsLink ? "<p>Mapa: " + escapeHTML(ev.mapsLink) + "</p>" : "") +
        "</div>" : "");
    openModal("event-detail-modal");
  };
  window.adminEditEvent = function (id) {
    var ev = evById(id); if (!ev) return;
    var eu = state.currentParticipant;
    if (!(state.isAdmin || (eu && (eu.isCEO || ev.authorId === eu.id)))) {
      showToast("Só quem publicou ou a administração edita este evento.", "error"); return;
    }
    openPublishModal("evento");
    var set = function (elId, v) { var el = document.getElementById(elId); if (el) el.value = v == null ? "" : v; };
    var radio = function (name, v) {
      document.querySelectorAll('input[name="' + name + '"]').forEach(function (r) { r.checked = r.value === v; });
    };
    set("pub-edit-id", ev.id);
    set("pub-city", ev.city || state.selectedCity);
    set("pub-title", ev.title); set("pub-description", ev.description);
    set("pub-address", ev.address);
    set("pub-whatsapp", ev.organizerWhatsapp || ev.protectedPhone || "");
    set("pub-photo-credit", ev.photoCredit);
    var auth = document.getElementById("pub-photo-authorized");
    if (auth) auth.checked = !!ev.photoAuthorized;
    set("ev-category", ev.eventCategory); set("ev-neighborhood", ev.neighborhood);
    set("ev-start-date", ev.startDate || ev.eventDate); set("ev-start-time", ev.startTime);
    radio("ev-multi", ev.multiDay ? "sim" : "nao");
    set("ev-end-date", ev.endDate); set("ev-end-time", ev.endTime);
    radio("ev-entry", ev.entryType || "gratuita");
    set("ev-free-until", ev.freeUntilTime);
    set("ev-program", ev.program);
    set("ev-ticket-price", ev.ticketPrice || ev.price || "");
    set("ev-age", ev.ageRating || "Livre");
    radio("ev-registration", ev.needsRegistration ? "sim" : "nao");
    set("ev-ticket-link", ev.ticketLink);
    set("ev-organizer", ev.organizerName); set("ev-org", ev.organizerOrg);
    set("ev-instagram", ev.organizerInstagram);
    set("ev-facebook", ev.organizerFacebook);
    set("ev-website", ev.organizerWebsite);
    set("ev-maps-link", ev.mapsLink);
    var sc = document.getElementById("ev-show-contact");
    if (sc) sc.checked = !!ev.showContact;
    radio("ev-share-cities", ev.shareOtherCities ? "sim" : "nao");
    window.portalSetSelectedCities("ev-share-city-list",
      (ev.shareCitiesList && ev.shareCitiesList.length) ? ev.shareCitiesList
      : (ev.shareOtherCities && (ev.serviceCities || []).length && ev.serviceCities.length < (state.settings.cities || []).length ? ev.serviceCities : []));
    if (window.portalEventFormSync) window.portalEventFormSync();
    radio("ev-share-social", ev.shareSocial ? "sim" : "nao");
    radio("ev-stories", ev.wantStories ? "sim" : "nao");
    var ct = document.getElementById("ev-confirm-truth"); if (ct) ct.checked = !!ev.truthConfirmed;
    var ca = document.getElementById("ev-confirm-auth"); if (ca) ca.checked = !!ev.publishAuthorized;
    document.querySelectorAll('input[name="pub-reach"]').forEach(function (r) {
      r.checked = r.value === (ev.reachAuthorized ? "autorizado" : "origem");
    });
    if (window.portalSetSelectedCities) window.portalSetSelectedCities("pub-service-cities", ev.serviceCities || []);
    document.getElementById("publish-modal-title").textContent = "Editar Evento";
    document.getElementById("pub-submit-btn").textContent = "Salvar evento";
    window.portalEventFormSync();
  };
  /* filtro de cidade da agenda: as 55, sem mexer na cidade selecionada */
  var tentativas = 0;
  var timer = setInterval(function () {
    tentativas++;
    var sel = document.getElementById("event-city-filter");
    var fonte = document.getElementById("pub-city");
    if (sel && fonte && fonte.options.length > 1 && sel.options.length < 2) {
      Array.from(fonte.options).forEach(function (o) {
        var op = document.createElement("option");
        op.value = o.value; op.textContent = o.textContent;
        sel.appendChild(op);
      });
    }
    if ((sel && sel.options.length > 1) || tentativas > 20) clearInterval(timer);
  }, 500);
  /* link direto do evento (?evento=id) abre a pagina dele */
  try {
    var alvo = new URLSearchParams(location.search).get("evento");
    if (alvo) {
      var vezes = 0;
      var abrir = setInterval(function () {
        vezes++;
        var ev = evById(alvo);
        if (ev && ev.status === "aprovado") { clearInterval(abrir); window.openEventDetail(alvo); }
        else if (vezes > 6) clearInterval(abrir);
      }, 800);
    }
  } catch (e) {}
})();

;

/* CADASTRO-EMAIL-19-12: confirmacao clara depois de criar a conta */
(function () {
  window.portalCadastroConfirmacao = function (user) {
    if (!user) return;
    var nome = user.commercialName ||
      ((user.firstName || "") + " " + (user.lastName || "")).trim();
    var body = document.getElementById("register-success-body");
    if (!body) return;
    body.innerHTML =
      '<p class="text-sm">Deu certo, <strong>' + escapeHTML(nome) + "</strong>! " +
      "Sua conta no Portal BR-367 está pronta e você já entrou.</p>" +
      '<p class="text-charcoal-800/80">' +
      (user.username ? "Seu nome de usuário: <strong>@" + escapeHTML(user.username) + "</strong><br>" : "") +
      (user.email ? "Seu e-mail ficou guardado pra entrar na conta e não aparece pra ninguém.<br>" : "") +
      "Sua cidade: <strong>" + escapeHTML(user.city || "") + "</strong><br>" +
      "Você ganhou <strong>" + Number(user.welcomeCreditsAmount || 0) +
      " créditos de boas-vindas</strong> pra cadastrar evento (sem crédito: evento R$ 89,90 por evento).</p>" +
      '<p class="text-charcoal-800/80">Da próxima vez, entre com seu e-mail, ' +
      "nome de usuário ou WhatsApp, junto com sua senha.</p>" +
      '<div class="flex flex-wrap justify-center gap-2 pt-1">' +
      '<button type="button" onclick="closeModal(\'register-success-modal\'); openParticipantDashboard(\'perfil\')" ' +
      'class="portal-event-btn px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Ver meu perfil</button>' +
      '<button type="button" onclick="closeModal(\'register-success-modal\')" ' +
      'class="portal-event-btn px-4 py-2.5 rounded-xl bg-sand-100 border border-sand-300 font-bold">Continuar no Portal</button>' +
      "</div>";
    openModal("register-success-modal");
  };
})();

;

/* DESATIVAR-CONTA-19-12: desativar some com perfil e pausa as
   publicacoes; entrar de novo oferece reativar e volta tudo.
   Excluir continua caindo pra aprovacao da Adellia. CEO fora.
   Marcador sincronizado (portal_account_state na tabela ads)
   pra conta desativada sumir tambem nos outros aparelhos. */
(function () {
  window.portalDeactivatedIds = window.portalDeactivatedIds || {};
  window.portalContaDesativada = function (authorId) {
    if (!authorId) return false;
    if (window.portalDeactivatedIds[authorId]) return true;
    try {
      var p = (state.participants || []).find(function (u) { return u.id === authorId; });
      return Boolean(p && (p.deactivated || p.status === "desativado"));
    } catch (e) { return false; }
  };
  window.applyPortalDeactivated = function (all) {
    var latest = {};
    (all || []).filter(function (a) { return a && a._type === "portal_account_state" && a.participantId; })
      .forEach(function (a) {
        var cur = latest[a.participantId];
        if (!cur || Number(a.updatedAt || 0) >= Number(cur.updatedAt || 0)) latest[a.participantId] = a;
      });
    Object.keys(latest).forEach(function (pid) {
      if (latest[pid].deactivated) window.portalDeactivatedIds[pid] = true;
      else delete window.portalDeactivatedIds[pid];
      var p = (state.participants || []).find(function (u) { return u.id === pid; });
      if (p && latest[pid].deactivated && !p.deactivated) {
        p.deactivated = true; p.status = "desativado";
      }
    });
    try {
      var eu = state.currentParticipant;
      if (eu && window.portalDeactivatedIds[eu.id] && !eu.deactivated) {
        eu.deactivated = true; eu.status = "desativado";
        state.currentParticipant = null;
        localStorage.removeItem("PORTAL_BR367_USER_ID");
        sessionStorage.removeItem("PORTAL_BR367_USER_ID");
        if (typeof updateParticipantTopbarUI === "function") updateParticipantTopbarUI();
        showToast("Sua conta está desativada. Pra voltar, entre de novo e reative.");
      }
    } catch (e) {}
    if (typeof renderStoriesBar === "function") renderStoriesBar();
  };
  function marcador(p, desativada) {
    if (desativada) window.portalDeactivatedIds[p.id] = true;
    else delete window.portalDeactivatedIds[p.id];
    try {
      supabaseAds("POST", { id: "account-state-" + p.id,
        data: { _type: "portal_account_state", id: "account-state-" + p.id,
          participantId: p.id, deactivated: Boolean(desativada), updatedAt: Date.now() } });
    } catch (e) {}
  }
  function pausarPublicacoes(p, pausar) {
    var listas = [["anuncio", state.ads], ["evento", state.events],
      ["gastronomia", state.foodPlaces], ["mobilidade", state.mobilityDrivers],
      ["socorro", state.emergencyProviders]];
    listas.forEach(function (par) {
      (par[1] || []).filter(function (i) { return i.authorId === p.id; }).forEach(function (i) {
        if (pausar && !i.paused) {
          i.paused = true; i.pausedByDeactivation = true;
        } else if (!pausar && i.pausedByDeactivation) {
          i.paused = false; delete i.pausedByDeactivation;
        } else return;
        try {
          if (par[0] === "anuncio") { if (window.syncAdToSupabase) syncAdToSupabase(i); }
          else if (window.syncPortalItem) syncPortalItem(par[0], i);
        } catch (e) {}
      });
    });
  }
  function renderTudo() {
    try { if (typeof renderAllPortalSections === "function") renderAllPortalSections(); } catch (e) {}
    try { if (typeof renderStoriesBar === "function") renderStoriesBar(); } catch (e) {}
    try { if (typeof renderPublicRankings === "function") renderPublicRankings(); } catch (e) {}
  }
  window.deactivateMyAccount = function () {
    var p = state.currentParticipant;
    if (!p) { showToast("Entre na sua conta para desativar.", "error"); return; }
    if (p.isCEO || p.role === "ceo_equipe") {
      showToast("A conta CEO/Equipe não é desativada por aqui.", "error");
      return;
    }
    if (!confirm("Desativar sua conta? Seu perfil some do Portal e suas publicações (anúncios, eventos e stories) pausam. Você não perde nada: pra voltar, é só entrar de novo e reativar.")) return;
    p.deactivated = true;
    p.deactivatedAt = Date.now();
    p.status = "desativado";
    pausarPublicacoes(p, true);
    marcador(p, true);
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (window.syncCompanyProfile) syncCompanyProfile(p);
    try {
      window.portalCompanyProfiles = (window.portalCompanyProfiles || [])
        .filter(function (c) { return c.participantId !== p.id; });
    } catch (e) {}
    try { saveState(); } catch (e) {}
    state.currentParticipant = null;
    try {
      localStorage.removeItem("PORTAL_BR367_USER_ID");
      sessionStorage.removeItem("PORTAL_BR367_USER_ID");
    } catch (e) {}
    if (typeof closeModal === "function") closeModal("participant-dashboard-modal");
    if (typeof updateParticipantTopbarUI === "function") updateParticipantTopbarUI();
    renderTudo();
    showToast("Conta desativada. Seu perfil e suas publicações sumiram do Portal. Pra voltar, entre de novo e reative.");
  };
  window.portalReativarConta = function (p) {
    if (!p) return false;
    p.deactivated = false;
    p.deactivatedAt = null;
    p.reactivatedAt = Date.now();
    if (p.status === "desativado") p.status = "ativo";
    pausarPublicacoes(p, false);
    marcador(p, false);
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (window.syncCompanyProfile) syncCompanyProfile(p);
    try { saveState(); } catch (e) {}
    renderTudo();
    showToast("Conta reativada! Seu perfil e suas publicações voltaram.");
    return true;
  };
  /* Botao some pra CEO/Equipe; perfil publico de desativada nao abre */
  if (typeof window.openParticipantDashboard === "function") {
    var prevDash = window.openParticipantDashboard;
    window.openParticipantDashboard = function (tab) {
      var r = prevDash(tab);
      try {
        var btn = document.getElementById("btn-desativar-conta");
        var p = state.currentParticipant;
        if (btn) btn.style.display = (p && (p.isCEO || p.role === "ceo_equipe")) ? "none" : "";
      } catch (e) {}
      return r;
    };
  }
  if (typeof window.openPublicProfileModal === "function") {
    var prevProfile = window.openPublicProfileModal;
    window.openPublicProfileModal = function (pid) {
      var eu = state.currentParticipant;
      if (pid && window.portalContaDesativada(pid) && !state.isAdmin &&
          !(eu && eu.id === pid)) {
        showToast("Essa conta está desativada.");
        return;
      }
      return prevProfile(pid);
    };
  }
  /* Sessao lembrada de conta desativada nao fica logada */
  function conferirSessao() {
    try {
      var p = state.currentParticipant;
      if (p && (p.deactivated || p.status === "desativado") && !p.isCEO) {
        state.currentParticipant = null;
        localStorage.removeItem("PORTAL_BR367_USER_ID");
        sessionStorage.removeItem("PORTAL_BR367_USER_ID");
        if (typeof updateParticipantTopbarUI === "function") updateParticipantTopbarUI();
        renderTudo();
      }
    } catch (e) {}
  }
  conferirSessao();
  setTimeout(conferirSessao, 1500);
})();

;

    /* CLASSIFICADOS-AJUSTES-19-12: denuncia com motivo, sem
       repetir, nao apaga sozinho; historico e aviso de
       vencimento; admin remove o conteudo denunciado. */
    (function () {
      var MOTIVOS = ["Foto inadequada", "Produto proibido", "Golpe ou fraude",
        "Informação falsa", "Conteúdo ofensivo", "Outro motivo"];
      var pendente = null;
      function reporter() {
        try {
          if (typeof state !== "undefined" && state.currentParticipant) {
            var p = state.currentParticipant;
            return { id: p.id, name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "" };
          }
        } catch (e) {}
        var id = localStorage.getItem("portalbr367_guest_id");
        if (!id) { id = "guest-" + Date.now(); localStorage.setItem("portalbr367_guest_id", id); }
        return { id: id, name: "Visitante" };
      }
      window.portalAdHistory = function (ad, action) {
        if (!ad) return;
        if (!Array.isArray(ad.history)) ad.history = [];
        var by = "";
        try { by = state.isAdmin ? "Administração" : (state.currentParticipant ? ((state.currentParticipant.firstName || "") + " " + (state.currentParticipant.lastName || "")).trim() : ""); } catch (e) {}
        ad.history.push({ at: Date.now(), action: action, by: by });
        if (ad.history.length > 30) ad.history = ad.history.slice(-30);
      };
      window.portalAdExpiringSoon = function (ad) {
        try {
          var exp = adExpiresAt(ad);
          if (!exp) return false;
          var left = exp - Date.now();
          return left > 0 && left <= 3 * 864e5;
        } catch (e) { return false; }
      };
      window.portalOpenReport = function (targetType, adId, commentId) {
        var ad = (state.ads || []).find(function (a) { return a.id === adId; });
        if (!ad) return;
        pendente = { targetType: targetType, adId: adId, commentId: commentId || "" };
        var old = document.getElementById("portal-report-modal");
        if (old) old.remove();
        var box = document.createElement("div");
        box.id = "portal-report-modal";
        box.setAttribute("role", "dialog");
        box.className = "fixed inset-0 z-[95] bg-charcoal-900/70 flex items-center justify-center p-4";
        box.innerHTML = '<div class="bg-white w-full max-w-sm rounded-3xl border border-sand-300 shadow-2xl p-5 space-y-3">'
          + '<h3 class="font-display font-extrabold text-base text-charcoal-900">Denunciar ' + (targetType === "Comentário" ? "comentário" : "publicação") + '</h3>'
          + '<p class="text-xs text-charcoal-800/80">Qual é o problema? A denúncia vai pra administração analisar. Nada é apagado sozinho.</p>'
          + MOTIVOS.map(function (m) {
              return '<button type="button" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-sm font-bold" onclick="portalSubmitReport(\'' + m + '\')">' + m + '</button>';
            }).join("")
          + '<button type="button" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand-300 text-sm font-bold" onclick="document.getElementById(\'portal-report-modal\').remove()">Cancelar</button>'
          + '</div>';
        document.body.appendChild(box);
      };
      window.portalSubmitReport = function (reason) {
        var modal = document.getElementById("portal-report-modal");
        if (modal) modal.remove();
        if (!pendente) return;
        var ad = (state.ads || []).find(function (a) { return a.id === pendente.adId; });
        if (!ad) { pendente = null; return; }
        var rep = reporter();
        var targetId = pendente.targetType === "Comentário" ? pendente.commentId : ad.id;
        var jaTem = (state.reports || []).some(function (r) {
          return r.status === "pendente" && r.targetType === pendente.targetType
            && String(r.targetId) === String(targetId) && r.reporterId === rep.id;
        });
        if (jaTem) { showToast("Você já denunciou isso. A administração vai analisar."); pendente = null; return; }
        var cmt = pendente.commentId ? (ad.comments || []).find(function (c) { return c.id === pendente.commentId; }) : null;
        state.reports.unshift({
          id: "rep-" + Date.now(),
          targetType: pendente.targetType,
          targetId: targetId,
          adId: ad.id,
          city: ad.city,
          reason: reason,
          reporterId: rep.id,
          reporterName: rep.name,
          title: pendente.targetType === "Comentário"
            ? 'Comentário denunciado: "' + (cmt ? cmt.text : "") + '"'
            : 'Anúncio denunciado: "' + ad.title + '"',
          status: "pendente",
          createdAt: Date.now()
        });
        saveState();
        if (window.syncPortalItem) syncPortalItem("denuncia", state.reports[0]);
        showToast("Denúncia enviada para a administração analisar.");
        pendente = null;
      };
      window.adminRemoveReportedContent = function (reportId) {
        if (!state.isAdmin) return;
        var r = (state.reports || []).find(function (x) { return x.id === reportId; });
        if (!r) return;
        if (!confirm("Remover o conteúdo denunciado?")) return;
        if (r.targetType === "Comentário") {
          var ad = (state.ads || []).find(function (a) { return a.id === (r.adId || r.targetId); })
            || (state.ads || []).find(function (a) { return (a.comments || []).some(function (c) { return c.id === r.targetId; }); });
          if (ad) {
            ad.comments = (ad.comments || []).filter(function (c) { return c.id !== r.targetId; });
            if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
          }
        } else {
          state.ads = (state.ads || []).filter(function (a) { return a.id !== r.targetId; });
          if (typeof deleteAdFromSupabase === "function") deleteAdFromSupabase(r.targetId);
        }
        r.status = "resolvido";
        saveState();
        if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
        if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
        showToast("Conteúdo removido.");
      };
    })();
  
;

    /* TESTAR-DENUNCIA-19-12: denuncia de story com motivo, sem
       repetir, sincronizada pro admin, sem apagar sozinho;
       admin remover conteudo remove o story de verdade;
       apagar proprio anuncio com confirmacao clara; marcar
       vendido fica com VENDIDO ate os 30 dias e pode apagar
       antes se a pessoa quiser. */
    (function () {
      var MOTIVOS = ["Foto inadequada", "Produto proibido", "Golpe ou fraude",
        "Informação falsa", "Conteúdo ofensivo", "Outro motivo"];
      function reporter() {
        try {
          if (typeof state !== "undefined" && state.currentParticipant) {
            var p = state.currentParticipant;
            return { id: p.id, name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "" };
          }
        } catch (e) {}
        var id = localStorage.getItem("portalbr367_guest_id");
        if (!id) { id = "guest-" + Date.now(); localStorage.setItem("portalbr367_guest_id", id); }
        return { id: id, name: "Visitante" };
      }
      /* CREDITO-SO-EVENTO-19-12: so evento paga credito.
         Produto, vaga, story e o resto gratis, mesmo se a
         configuracao salva no aparelho disser outra coisa. */
      try {
        if (state.settings && state.settings.publicationCreditCosts) {
          ["anuncio", "gastronomia", "mobilidade", "socorro", "story", "quick", "boost"]
            .forEach(function (k) { state.settings.publicationCreditCosts[k] = 0; });
          if (!(Number(state.settings.publicationCreditCosts.evento) > 0))
            state.settings.publicationCreditCosts.evento = 0; /* VALORES-XP-19-12 */
        }
      } catch (e) {}
      var prevCost = window.portalPublicationCost;
      window.portalPublicationCost = function (type) { return 0; }; /* VALORES-XP-19-12 sem credito */
      var prevCharge = window.portalChargePublicationCredits;
      window.portalChargePublicationCredits = function (type, label, refId) { return { ok: true, exempt: true, cost: 0 }; }; /* VALORES-XP-19-12 */
      /* Renovar anuncio: gratis, +30 dias (vendido nao renova) */
      window.renewMyAd = function (id) {
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (!ad) return;
        if (!window.portalPodeApagarAd(ad)) {
          showToast("Só o dono do anúncio ou a administração pode fazer isso.", "error"); return;
        }
        if (ad.concludedStatus) {
          showToast("Anúncio concluído não renova. Crie um anúncio novo.", "error"); return;
        }
        if (ad.status === "rejeitado") {
          showToast("Anúncio recusado não renova. Edite e envie de novo ou fale na Central de Ajuda.", "error"); return;
        }
        /* PRAZOS-19-12: coisa do dia nao renova por 30 dias */
        if (window.portalAdEhDoDia && window.portalAdEhDoDia(ad)) {
          showToast(window.portalAdEhOfertaDia && window.portalAdEhOfertaDia(ad) ? "Oferta do dia vale 24 horas ou até acabar o estoque e não renova. Publique de novo, grátis." : "Isso é coisa do dia e acaba hoje. Amanhã publique de novo, grátis.", "error"); return;
        }
        if (!confirm('Renovar "' + ad.title + '" por mais 30 dias? É grátis.')) return;
        var base = Math.max(Date.now(), Number(ad.expiresAt) || 0);
        ad.expiresAt = base + 30 * 864e5;
        ad.duration = "30";
        ad.paused = false;
        ad.renewedAt = Date.now();
        if (window.portalAdHistory) window.portalAdHistory(ad, "Renovado grátis por mais 30 dias");
        saveState();
        if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
        if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
        var dash = document.getElementById("participant-dashboard-modal");
        if (dash && !dash.classList.contains("hidden") && typeof switchParticipantTab === "function")
          switchParticipantTab("anuncios");
        showToast("Anúncio renovado grátis por mais 30 dias!");
      };
      /* Stories no perfil publico do autor: bolinha, tocar abre */
      var profileStoryId = null;
      try {
        var prevGetStories = getActiveCityStories;
        getActiveCityStories = function () {
          var list = prevGetStories();
          if (profileStoryId && !list.some(function (s) { return s.id === profileStoryId; })) {
            var st = (state.stories || []).find(function (s) { return s.id === profileStoryId; });
            if (st) list = [st].concat(list);
          }
          return list;
        };
      } catch (e) {}
      window.portalOpenProfileStory = function (id) {
        profileStoryId = id;
        var list = getActiveCityStories();
        var idx = list.findIndex(function (s) { return s.id === id; });
        if (idx < 0) { profileStoryId = null; return; }
        if (typeof closeModal === "function") closeModal("public-profile-modal");
        openStoryViewer(idx);
      };
      var prevCloseStory = window.closeStoryViewer;
      window.closeStoryViewer = function () {
        profileStoryId = null;
        if (prevCloseStory) return prevCloseStory();
      };
      var prevPublicProfile = window.openPublicProfileModal;
      window.openPublicProfileModal = function (pid) {
        var r = prevPublicProfile ? prevPublicProfile(pid) : undefined;
        try {
          var p = (state.participants || []).find(function (u) { return u.id === pid; });
          var box = document.getElementById("public-profile-content");
          if (!p || !box || document.getElementById("portal-profile-stories")) return r;
          var expMs = 24 /* PRAZOS-19-12 story 24h */ * 3600 * 1e3;
          var stories = (state.stories || []).filter(function (st) {
            return st.status === "aprovado" && Date.now() - Number(st.createdAt || 0) < expMs
              && (st.authorId === p.id || (p.username && st.authorUsername === p.username));
          }).sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
          var sec = document.createElement("div");
          sec.id = "portal-profile-stories";
          sec.className = "px-6 pb-6 space-y-2 text-xs";
          sec.innerHTML = "<strong>Stories no ar (" + stories.length + ")</strong>"
            + (stories.length
              ? '<div class="flex flex-wrap gap-3 pt-1">' + stories.map(function (st) {
                  var foto = st.mediaUrl && !String(st.mediaType || "").startsWith("video")
                    ? '<img loading="lazy" decoding="async" src="' + escapeHTML(st.mediaUrl) + '" alt="Story de ' + escapeHTML(st.authorName || "") + '" class="w-16 h-16 rounded-full object-cover ring-2 ring-terracotta-500 p-0.5 bg-white" />'
                    : '<span class="w-16 h-16 rounded-full bg-sand-200 ring-2 ring-terracotta-500 flex items-center justify-center text-xl">🎬</span>';
                  return '<button type="button" onclick="portalOpenProfileStory(\'' + st.id + '\')" class="flex flex-col items-center gap-1 w-20 text-center">'
                    + foto + '<span class="text-[10px] font-bold break-words leading-tight">' + escapeHTML(st.caption || "Story") + "</span></button>";
                }).join("") + "</div>"
              : '<p class="text-charcoal-800/70">Nenhum story no ar agora.</p>');
          box.appendChild(sec);
        } catch (e) {}
        return r;
      };
      /* Botao Denunciar no visualizador do story */
      var delBtn = document.querySelector('button[onclick="deleteCurrentStory()"]');
      if (delBtn && !document.getElementById("portal-story-report-btn")) {
        var rb = document.createElement("button");
        rb.type = "button";
        rb.id = "portal-story-report-btn";
        rb.className = "px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 font-bold transition";
        rb.title = "Denunciar Story";
        rb.innerHTML = '<i class="fa-solid fa-flag"></i>';
        rb.setAttribute("onclick", "reportCurrentStory()");
        delBtn.parentNode.insertBefore(rb, delBtn);
      }
      var storyPendente = null;
      window.reportCurrentStory = function () {
        var story = null;
        try { story = getActiveCityStories()[activeStoryIndex]; } catch (e) {}
        if (!story) return;
        if (state.currentParticipant && story.authorId === state.currentParticipant.id) {
          showToast("Esse story é seu."); return;
        }
        storyPendente = story;
        var old = document.getElementById("portal-story-report-modal");
        if (old) old.remove();
        var box = document.createElement("div");
        box.id = "portal-story-report-modal";
        box.setAttribute("role", "dialog");
        box.className = "fixed inset-0 z-[96] bg-charcoal-900/70 flex items-center justify-center p-4";
        box.innerHTML = '<div class="bg-white w-full max-w-sm rounded-3xl border border-sand-300 shadow-2xl p-5 space-y-3">'
          + '<h3 class="font-display font-extrabold text-base text-charcoal-900">Denunciar story</h3>'
          + '<p class="text-xs text-charcoal-800/80">Qual é o problema? A denúncia vai pra administração analisar. Nada é apagado sozinho.</p>'
          + MOTIVOS.map(function (m) {
              return '<button type="button" class="w-full text-left px-3.5 py-2.5 rounded-xl bg-sand-50 border border-sand-300 text-sm font-bold" onclick="portalSubmitStoryReport(\'' + m + '\')">' + m + '</button>';
            }).join("")
          + '<button type="button" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand-300 text-sm font-bold" onclick="document.getElementById(\'portal-story-report-modal\').remove()">Cancelar</button>'
          + '</div>';
        document.body.appendChild(box);
      };
      window.portalSubmitStoryReport = function (reason) {
        var modal = document.getElementById("portal-story-report-modal");
        if (modal) modal.remove();
        var story = storyPendente;
        storyPendente = null;
        if (!story) return;
        var rep = reporter();
        var jaTem = (state.reports || []).some(function (r) {
          return r.status === "pendente" && r.targetType === "Story"
            && String(r.targetId) === String(story.id) && r.reporterId === rep.id;
        });
        if (jaTem) { showToast("Você já denunciou isso. A administração vai analisar."); return; }
        state.reports.unshift({
          id: "rep-" + Date.now(),
          targetType: "Story",
          targetId: story.id,
          city: story.city,
          reason: reason,
          reporterId: rep.id,
          reporterName: rep.name,
          title: 'Story denunciado de ' + (story.authorName || "") + ': "' + (story.caption || "") + '"',
          status: "pendente",
          createdAt: Date.now()
        });
        saveState();
        if (window.syncPortalItem) syncPortalItem("denuncia", state.reports[0]);
        showToast("Denúncia enviada para a administração analisar.");
      };
      /* Admin: remover conteudo denunciado remove story tambem */
      var prevRemove = window.adminRemoveReportedContent;
      window.adminRemoveReportedContent = function (reportId) {
        var r = (state.reports || []).find(function (x) { return x.id === reportId; });
        if (!r || r.targetType !== "Story") {
          if (prevRemove) return prevRemove(reportId);
          return;
        }
        if (!state.isAdmin) return;
        if (!confirm("Remover o conteúdo denunciado?")) return;
        state.stories = (state.stories || []).filter(function (x) { return x.id !== r.targetId; });
        try { if (typeof supabaseStories === "function") supabaseStories("DELETE", null, "?id=eq." + encodeURIComponent(r.targetId)); } catch (e) {}
        r.status = "resolvido";
        saveState();
        if (typeof renderStoriesBar === "function") renderStoriesBar();
        if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
        showToast("Conteúdo removido.");
      };
      /* Marcar vendido: fica com VENDIDO ate os 30 dias */
      window.concludeMyAd = function (id, val) {
        if (!val) return;
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (!ad) return;
        if (!window.portalPodeApagarAd(ad)) {
          showToast("Só o dono do anúncio ou a administração pode fazer isso.", "error"); return;
        }
        if (val === "Vendido" && !confirm('Marcar "' + ad.title + '" como vendido? Ele continua aparecendo com VENDIDO em cima até completar os 30 dias. Se quiser, você apaga antes.')) return;
        ad.concludedStatus = val;
        if (window.portalAdHistory) window.portalAdHistory(ad, "Concluído como " + val);
        saveState();
        if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
        if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
        var dash = document.getElementById("participant-dashboard-modal");
        if (dash && !dash.classList.contains("hidden") && typeof switchParticipantTab === "function")
          switchParticipantTab("anuncios");
        showToast(val === "Vendido" ? "Marcado como vendido! Fica com VENDIDO até completar os 30 dias." : "Anúncio concluído como " + val + ".");
      };
      /* Apagar o proprio comentario (dono do anuncio nao apaga
         comentario dos outros; admin pode) */
      window.deleteAdComment = function (adId, commentId) {
        var ad = (state.ads || []).find(function (a) { return a.id === adId; });
        if (!ad) return;
        var cmt = (ad.comments || []).find(function (c) { return c.id === commentId; });
        if (!cmt) return;
        if (!(state.isAdmin || (state.currentParticipant && state.currentParticipant.id === cmt.authorId))) {
          showToast("Só quem escreveu o comentário ou a administração pode apagar.", "error"); return;
        }
        if (!confirm('Apagar seu comentário "' + cmt.text + '"?')) return;
        ad.comments = (ad.comments || []).filter(function (c) { return c.id !== commentId; });
        saveState();
        if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
        if (typeof renderAdsSection === "function") renderAdsSection();
        if (state.isAdmin && typeof renderAdminCentralModule === "function") renderAdminCentralModule();
        showToast("Comentário apagado.");
      };
      /* Apagar o proprio anuncio: confirmacao clara, vale tambem
         pro vendido antes dos 30 dias */
      window.deleteMyAd = function (id) {
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (!ad || !window.portalPodeApagarAd(ad)) {
          showToast("Só o dono do anúncio ou a administração pode fazer isso.", "error"); return;
        }
        if (!confirm('Apagar seu anúncio "' + ad.title + '"? Não tem volta.')) return;
        if (typeof deleteAdFromSupabase === "function") deleteAdFromSupabase(id);
        state.ads = state.ads.filter(function (a) { return a.id !== id; });
        saveState();
        if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
        var dash = document.getElementById("participant-dashboard-modal");
        if (dash && !dash.classList.contains("hidden") && typeof switchParticipantTab === "function")
          switchParticipantTab("anuncios");
        if (window.portalRenderCommunityRecipes) window.portalRenderCommunityRecipes();
        showToast("Anúncio apagado.");
      };
    })();
  