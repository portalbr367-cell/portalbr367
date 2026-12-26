
    /* SEM-HISTORICO-CAMPOS-19-12: campo criado depois da abertura
       tambem nasce sem preenchimento automatico/historico do
       celular. Login, cadastro e admin preservados (lembrar
       senha continua). Sem observador de pagina: confere ao
       tocar no campo e uma vez na abertura. */
    (function () {
      var PRESERVAR = {
        "login-whatsapp": "username", "login-password": "current-password",
        "admin-email-input": "username", "admin-pass-input": "current-password",
        "reg-username": "username", "reg-email": "email",
        "reg-password": "new-password"
      };
      function aplicar(el) {
        if (!el || !/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName || "")) return;
        var token = PRESERVAR[el.id];
        if (token) {
          if (el.getAttribute("autocomplete") !== token)
            el.setAttribute("autocomplete", token);
          return;
        }
        if (el.getAttribute("autocomplete") !== "off")
          el.setAttribute("autocomplete", "off");
        var tipo = String(el.type || "").toLowerCase();
        if (el.tagName === "TEXTAREA" ||
            ["", "text", "tel", "email", "search", "url", "number"].indexOf(tipo) !== -1) {
          el.setAttribute("data-lpignore", "true");
          el.setAttribute("data-1p-ignore", "");
          el.setAttribute("data-form-type", "other");
          if (tipo === "tel" && !el.getAttribute("inputmode"))
            el.setAttribute("inputmode", "tel");
        }
        var form = el.form;
        if (form && form.id !== "participant-login-form" &&
            form.id !== "participant-register-form" &&
            String(form.getAttribute("onsubmit") || "").indexOf("handleAdminLogin") === -1 &&
            form.getAttribute("autocomplete") !== "off")
          form.setAttribute("autocomplete", "off");
      }
      document.addEventListener("focusin", function (e) { aplicar(e.target); }, true);
      function start() {
        document.querySelectorAll("input,select,textarea").forEach(aplicar);
      }
      if (document.readyState === "loading")
        document.addEventListener("DOMContentLoaded", start);
      else start();
    })();
  
;

    /* STORY-POR-PERFIL-19-12: 1 bolinha por perfil com varios
       stories dentro (tocar abre um depois do outro), tempo
       postado igual Instagram (sem "sumir em 24 horas") e
       segurar nao abre menu de copiar/baixar imagem. */
    (function () {
      function chave(st) {
        return String(st.authorId || st.authorUsername || st.authorName || "")
          .toLowerCase().trim();
      }
      function gruposDe(list) {
        var grupos = [], mapa = {};
        (list || []).forEach(function (st) {
          var k = chave(st);
          if (!mapa[k]) { mapa[k] = []; grupos.push(mapa[k]); }
          mapa[k].push(st);
        });
        grupos.forEach(function (g) {
          g.sort(function (a, b) {
            return Number(a.createdAt || 0) - Number(b.createdAt || 0);
          });
        });
        return grupos;
      }
      function tempoPostado(st) {
        var min = Math.max(0, Math.floor((Date.now() - Number(st.createdAt || Date.now())) / 60000));
        if (min < 1) return "agora";
        if (min < 60) return "há " + min + " min";
        return "há " + Math.floor(min / 60) + " h";
      }
      window.portalStoryTempoPostado = tempoPostado;
      /* Fila do visualizador agrupada por perfil: os stories da
         mesma pessoa ficam juntos, do mais antigo pro mais novo. */
      try {
        var prevGet = getActiveCityStories;
        getActiveCityStories = function () {
          var out = [];
          gruposDe(prevGet()).forEach(function (g) {
            g.forEach(function (st) { out.push(st); });
          });
          return out;
        };
      } catch (e) {}
      /* Barra: 1 bolinha por perfil */
      try {
        renderStoriesBar = function () {
          var carousel = document.getElementById("stories-carousel");
          if (!carousel) return;
          var list = getActiveCityStories();
          var addCard = '<button type="button" onclick="openCreateStoryModal()" class="flex flex-col items-center gap-1.5 shrink-0 group">'
            + '<div class="w-16 h-16 rounded-full border-2 border-dashed border-terracotta-500 bg-sand-50 group-hover:bg-terracotta-500/10 flex items-center justify-center text-terracotta-600 transition"><i class="fa-solid fa-plus text-lg"></i></div>'
            + '<span class="text-[11px] font-bold text-charcoal-900 max-w-[74px] truncate">Adicionar</span></button>';
          if (!list.length) {
            carousel.innerHTML = addCard
              + '<div class="text-xs text-charcoal-800/75 bg-sand-50 border border-sand-200 rounded-2xl px-4 py-3 flex-1">Nenhum Story ativo em <strong>'
              + escapeHTML(state.selectedCity)
              + '</strong>. Vendedores, lojas, profissionais, prestadores, parceiros, imobiliárias e veículos podem publicar Stories.</div>';
            return;
          }
          var idx = 0;
          carousel.innerHTML = addCard + gruposDe(list).map(function (g) {
            var primeiro = idx; idx += g.length;
            var recente = g[g.length - 1];
            return '<button type="button" onclick="openStoryViewer(' + primeiro + ')" class="flex flex-col items-center gap-1.5 shrink-0" aria-label="Stories de '
              + escapeHTML(recente.authorName || "") + '">'
              + '<div class="w-16 h-16 rounded-full story-ring"><div class="w-full h-full rounded-full bg-white p-0.5 overflow-hidden">'
              + window.portalAuthorAvatarHTML(recente, "w-full h-full text-lg")
              + '</div></div>'
              + '<span class="text-[11px] font-bold text-charcoal-900 max-w-[76px] truncate">'
              + escapeHTML(recente.authorName || "") + '</span>'
              + '</button>'; /* STORY-SEM-SELO-19-12 */
          }).join("");
        };
      } catch (e) {}
      /* Visualizador: barrinhas so daquele perfil + tempo postado */
      try {
        var prevSlide = renderCurrentStorySlide;
        renderCurrentStorySlide = function () {
          prevSlide();
          var list = getActiveCityStories();
          var story = list[activeStoryIndex];
          if (!story) return;
          var grupo = list.filter(function (st) { return chave(st) === chave(story); });
          var pos = grupo.indexOf(story);
          var bars = document.getElementById("story-progress-bars");
          if (bars) bars.innerHTML = grupo.map(function (_, i) {
            return '<div class="h-1 flex-1 rounded-full '
              + (i <= pos ? "bg-terracotta-500" : "bg-white/30") + '"></div>';
          }).join("");
          var meta = document.getElementById("story-viewer-meta");
          if (meta) meta.textContent = story.city + " • " + tempoPostado(story); /* STORY-SEM-CONTADOR-19-12 */
          var stage = document.getElementById("story-media-stage");
          if (stage) stage.querySelectorAll("img,video").forEach(function (el) {
            el.setAttribute("draggable", "false");
          });
        };
      } catch (e) {}
      /* Perfil publico do autor: 1 bolinha so, com a quantidade */
      var prevProfile = window.openPublicProfileModal;
      window.openPublicProfileModal = function (pid) {
        var r = prevProfile ? prevProfile(pid) : undefined;
        try {
          var p = (state.participants || []).find(function (u) { return u.id === pid; });
          var sec = document.getElementById("portal-profile-stories");
          if (!p || !sec) return r;
          var expMs = 24 /* PRAZOS-19-12 story 24h */ * 3600 * 1e3;
          var stories = (state.stories || []).filter(function (st) {
            return st.status === "aprovado" && Date.now() - Number(st.createdAt || 0) < expMs
              && (st.authorId === p.id || (p.username && st.authorUsername === p.username));
          }).sort(function (a, b) { return Number(a.createdAt || 0) - Number(b.createdAt || 0); });
          if (stories.length > 1) {
            var recente = stories[stories.length - 1];
            sec.innerHTML = "<strong>Stories no ar (" + stories.length + ")</strong>"
              + '<div class="flex flex-wrap gap-3 pt-1">'
              + '<button type="button" onclick="portalOpenProfileStory(\'' + stories[0].id + '\')" class="flex flex-col items-center gap-1 w-20 text-center">'
              + '<span class="w-16 h-16 rounded-full story-ring block"><span class="w-full h-full rounded-full bg-white p-0.5 overflow-hidden block">'
              + window.portalAuthorAvatarHTML(recente, "w-full h-full text-lg")
              + '</span></span>'
              + '<span class="text-[10px] font-bold break-words leading-tight">'
              + escapeHTML(recente.authorName || "") + '</span>'
              + '</button></div>'; /* STORY-SEM-SELO-19-12 */
          }
        } catch (e) {}
        return r;
      };
      /* Segurar nao abre menu de copiar/baixar imagem */
      var css = document.createElement("style");
      css.textContent = "#stories-carousel,#story-viewer-modal,#portal-profile-stories"
        + "{-webkit-touch-callout:none}"
        + "#stories-carousel button,#stories-carousel img,"
        + "#story-viewer-modal img,#story-viewer-modal video,"
        + "#portal-profile-stories button,#portal-profile-stories img"
        + "{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}";
      document.head.appendChild(css);
      document.addEventListener("contextmenu", function (e) {
        if (e.target && e.target.closest
            && e.target.closest("#stories-carousel,#story-viewer-modal,#portal-profile-stories"))
          e.preventDefault();
      }, true);
      try { renderStoriesBar(); } catch (e) {}
    })();
  
;

    /* ALUGAR-IMOVEL-19-12: lugar proprio do aluguel, separado
       do anuncio comum e da venda. Gratis, 30 dias, renovacao
       gratis. VALOR-SOME-19-12: "Aceita negociacao" ou
       "A combinar" esconde o campo Valor. */
    (function () {
      var CAT = "Alugar imóvel";
      function $(id) { return document.getElementById(id); }
      function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v) : String(v == null ? "" : v); }
      function money(n) {
        return "R$ " + Number(n || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
      }
      function isRental(ad) { return !!ad && ad.category === CAT; }
      window.portalIsRentalAd = isRental;

      /* ---------- VALOR-SOME-19-12 ---------- */
      window.portalSyncPriceValueField = function () {
        var qMode = $("quick-selling-price-mode"), qWrap = $("quick-price-wrap");
        if (qMode && qWrap) {
          var job = window.portalIsJobCategory && window.portalIsJobCategory(state.selectedCategory);
          qWrap.classList.toggle("hidden", !!job || qMode.value !== "Preço fixo");
        }
        var pMode = $("pub-price-mode"), pWrap = $("pub-price-wrap");
        if (pMode && pWrap) pWrap.classList.toggle("hidden", pMode.value !== "Preço fixo");
      };
      var prevQuickSync = window.portalSyncQuickJobPanel;
      if (prevQuickSync) window.portalSyncQuickJobPanel = function () {
        prevQuickSync(); window.portalSyncPriceValueField();
      };
      var prevOpenPublish = window.openPublishModal;
      if (prevOpenPublish) window.openPublishModal = function (type) {
        var r = prevOpenPublish(type); window.portalSyncPriceValueField(); return r;
      };
      var prevEditAd = window.editMyAd;
      if (prevEditAd) window.editMyAd = function (id) {
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (isRental(ad)) { window.portalOpenRentalForm(id); return; }
        var r = prevEditAd(id); window.portalSyncPriceValueField(); return r;
      };

      /* ---------- Alugar Imovel ---------- */
      function fillCitySelect(sel, comAtual) {
        if (!sel) return;
        var cidades = (state.settings && state.settings.cities) || [];
        var atual = sel.value;
        sel.innerHTML = (comAtual ? '<option value="ATUAL">Cidade: a selecionada</option>' : "")
          + cidades.slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); })
            .map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
        if (atual && (atual === "ATUAL" || cidades.indexOf(atual) >= 0)) sel.value = atual;
        else sel.value = comAtual ? "ATUAL" : state.selectedCity;
      }
      window.portalRentalDepositSync = function () {
        var mode = $("rent-deposit-mode"), wrap = $("rent-deposit-wrap");
        if (mode && wrap) wrap.classList.toggle("hidden", mode.value !== "Sim");
      };
      var previewPhotos = [];
      function showPreview(urls) {
        var box = $("rent-photo-preview");
        if (!box) return;
        box.innerHTML = (urls || []).map(function (u) {
          return '<img loading="lazy" decoding="async" src="' + esc(u) + '" alt="Foto do imóvel" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />';
        }).join("");
        box.classList.toggle("hidden", !(urls && urls.length));
      }
      window.portalRentalPhotoPreview = async function (input) {
        var files = input && input.files;
        if (!files || !files.length) { previewPhotos = []; showPreview([]); return; }
        var data = await readFilesAsCompressedDataURLs(files, 8);
        previewPhotos = data.map(function (p) { return p.url; });
        showPreview(previewPhotos);
        if (previewPhotos.length) showToast(previewPhotos.length + " foto(s) pronta(s) para o anúncio.");
      };
      function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }
      function setVal(id, v) { var el = $(id); if (el) el.value = v == null ? "" : v; }

      window.portalOpenRentalForm = function (editId) {
        if (!state.currentParticipant && !state.isAdmin) {
          showToast("Faça seu cadastro ou login para anunciar o aluguel.", "error");
          if (typeof openParticipantGate === "function") openParticipantGate();
          return;
        }
        var ad = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
        if (ad && ad.concludedStatus) {
          showToast("Imóvel já alugado não edita mais. Se quiser, apague a publicação.", "error");
          return;
        }
        if (ad && !(state.isAdmin || (state.currentParticipant && state.currentParticipant.id === ad.authorId))) {
          showToast("Só o dono do anúncio ou a administração pode editar.", "error");
          return;
        }
        var r = (ad && ad.rental) || {};
        fillCitySelect($("rent-city"), false);
        setVal("rent-edit-id", ad ? ad.id : "");
        $("rental-modal-title").textContent = ad ? "Editar imóvel para alugar" : "Anunciar imóvel para alugar";
        $("rent-submit-btn").textContent = ad ? "Salvar alterações" : "Publicar aluguel grátis";
        setVal("rent-type", r.type || "Casa");
        setVal("rent-price", ad ? ad.price : "");
        setVal("rent-title", ad ? ad.title : "");
        setVal("rent-description", ad ? ad.description : "");
        setVal("rent-available", r.availableDate || "");
        setVal("rent-deposit-mode", r.depositMode || "Não");
        setVal("rent-deposit", r.depositValue || "");
        setVal("rent-bedrooms", r.bedrooms == null ? "" : r.bedrooms);
        setVal("rent-bathrooms", r.bathrooms == null ? "" : r.bathrooms);
        setVal("rent-garage", r.garage || "Não");
        setVal("rent-yard", r.yard || "Não");
        setVal("rent-furnished", r.furnished || "Não");
        setVal("rent-pets", r.pets || "Não");
        setVal("rent-bills", r.billsIncluded || "Não");
        setVal("rent-state", r.state || "MG");
        setVal("rent-city", (ad && ad.city) || state.selectedCity);
        setVal("rent-neighborhood", r.neighborhood || "");
        var p = state.currentParticipant;
        setVal("rent-owner", r.ownerName || (p ? (p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) : ""));
        setVal("rent-whatsapp", (ad && ad.protectedPhone) || (p ? p.whatsapp || "" : ""));
        document.querySelectorAll('input[name="rent-show-contact"]').forEach(function (el) {
          el.checked = el.value === (r.showContact ? "sim" : "nao");
        });
        var photos = $("rent-photos"); if (photos) photos.value = "";
        previewPhotos = [];
        showPreview(ad ? (ad.photos || []) : []);
        window.portalRentalDepositSync();
        openModal("rental-modal");
      };

      window.portalSubmitRental = async function (e) {
        e.preventDefault();
        if (e.target.dataset.portalPosting) return;
        e.target.dataset.portalPosting = "1";
        try { await submitRental(); } finally { delete e.target.dataset.portalPosting; }
      };
      async function submitRental() {
        var p = state.currentParticipant;
        if (!p && !state.isAdmin) {
          showToast("Faça seu cadastro ou login para anunciar o aluguel.", "error");
          if (typeof openParticipantGate === "function") openParticipantGate();
          return;
        }
        var editId = val("rent-edit-id");
        var existing = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
        if (existing && existing.concludedStatus) {
          showToast("Imóvel já alugado não edita mais.", "error"); return;
        }
        var title = val("rent-title"), description = val("rent-description");
        var rent = Number(val("rent-price") || 0);
        var neighborhood = val("rent-neighborhood"), owner = val("rent-owner");
        var whatsapp = val("rent-whatsapp"), city = val("rent-city") || state.selectedCity;
        if (!title) { showToast("Coloque o título do anúncio.", "error"); $("rent-title").focus(); return; }
        if (!description) { showToast("Conte como é o imóvel na descrição.", "error"); $("rent-description").focus(); return; }
        if (!(rent > 0)) { showToast("Informe o valor mensal do aluguel.", "error"); $("rent-price").focus(); return; }
        if (!neighborhood) { showToast("Informe o bairro ou comunidade (sem endereço completo).", "error"); $("rent-neighborhood").focus(); return; }
        if (!owner) { showToast("Informe o nome do proprietário ou responsável.", "error"); $("rent-owner").focus(); return; }
        if (!window.portalValidWhatsApp(whatsapp)) {
          showToast("Informe o WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error");
          $("rent-whatsapp").focus(); return;
        }
        /* ALUGUEL-CIDADE-CASA-19-12: mora em Turmalina e a casa e em
           Capelinha? Anuncia daqui e aparece la, na cidade da casa. */
        var photos = previewPhotos.slice();
        if (!photos.length) {
          var input = $("rent-photos");
          if (input && input.files && input.files.length) {
            var data = await readFilesAsCompressedDataURLs(input.files, 8);
            photos = data.map(function (x) { return x.url; });
          }
        }
        if (!photos.length && existing && existing.photos && existing.photos.length)
          photos = existing.photos.slice();
        if (!photos.length) {
          showToast("Coloque pelo menos uma foto do imóvel.", "error");
          if ($("rent-photos")) $("rent-photos").click();
          return;
        }
        var authorId = p ? p.id : "admin";
        if (!existing) {
          var dup = (state.ads || []).find(function (a) {
            return a.authorId === authorId && isRental(a) && !a.concludedStatus &&
              !(typeof isAdExpired === "function" && isAdExpired(a)) &&
              normalizeSearchText(a.title) === normalizeSearchText(title);
          });
          if (dup) {
            showToast("Você já tem um imóvel ativo com esse título. Edite o que já existe.", "error");
            return;
          }
        }
        var depositMode = val("rent-deposit-mode") || "Não";
        var rental = {
          type: val("rent-type") || "Casa",
          depositMode: depositMode,
          depositValue: depositMode === "Sim" ? Number(val("rent-deposit") || 0) : 0,
          bedrooms: val("rent-bedrooms") === "" ? null : Number(val("rent-bedrooms")),
          bathrooms: val("rent-bathrooms") === "" ? null : Number(val("rent-bathrooms")),
          garage: val("rent-garage") || "Não",
          yard: val("rent-yard") || "Não",
          furnished: val("rent-furnished") || "Não",
          pets: val("rent-pets") || "Não",
          billsIncluded: val("rent-bills") || "Não",
          availableDate: val("rent-available"),
          state: val("rent-state") || "MG",
          neighborhood: neighborhood,
          ownerName: owner,
          showContact: (document.querySelector('input[name="rent-show-contact"]:checked') || {}).value === "sim"
        };
        var specific = {};
        specific["Tipo"] = rental.type;
        if (rental.bedrooms != null) specific["Quartos"] = String(rental.bedrooms);
        if (rental.bathrooms != null) specific["Banheiros"] = String(rental.bathrooms);
        specific["Bairro"] = neighborhood;
        var authorName = owner;
        if (existing) {
          if (!(state.isAdmin || existing.authorId === authorId)) {
            showToast("Só o dono do anúncio ou a administração pode editar.", "error"); return;
          }
          Object.assign(existing, {
            title: title, description: description, price: rent,
            priceMode: "Aluguel mensal", condition: "Não aplicável",
            city: city, authorName: authorName, authorNeighborhood: neighborhood,
            protectedPhone: whatsapp, rental: rental, specificFields: specific,
            specificInfo: composeSpecificInfo(specific, ""), photos: photos,
            updatedAt: Date.now()
          });
          if (window.portalAdHistory) window.portalAdHistory(existing, "Editado");
          if (typeof syncAdToSupabase === "function") syncAdToSupabase(existing);
          saveState();
          closeModal("rental-modal");
          window.portalRenderRentals();
          showToast("Imóvel atualizado!");
          return;
        }
        var ad = {
          id: "ad-" + Date.now(),
          authorId: authorId,
          authorName: authorName,
          authorNeighborhood: neighborhood,
          authorAvatarUrl: p ? p.avatarUrl || "" : "",
          protectedPhone: whatsapp,
          city: city,
          originCity: city, /* ALUGUEL-CIDADE-CASA-19-12 */
          serviceCities: [], reachAuthorized: false,
          category: CAT,
          title: title, description: description,
          priceMode: "Aluguel mensal", price: rent,
          condition: "Não aplicável",
          specificFields: specific,
          specificInfo: composeSpecificInfo(specific, ""),
          rental: rental,
          duration: "30", expiresAt: Date.now() + 30 * 864e5,
          videoUrl: "", photos: photos,
          views: 0, likes: [], comments: [],
          status: "aprovado", creditsPaid: 0, paymentStatus: "isento",
          history: [{ at: Date.now(), action: "Publicado", by: authorName }],
          createdAt: Date.now()
        };
        state.ads.unshift(ad);
        if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
        if (p && typeof awardLegitimateXP === "function")
          awardLegitimateXP(p, state.settings.xpRules.approvedAd, "Publicação aprovada");
        saveState();
        if (p && window.syncParticipantRecord) syncParticipantRecord(p);
        closeModal("rental-modal");
        window.portalRenderRentals();
        showToast("Imóvel para alugar publicado grátis! Ele aparece em " + city + ", onde a casa está.");
      }

      window.portalRentalContact = function (id) {
        if (!state.currentParticipant) {
          showToast("Faça seu cadastro ou login antes de chamar o responsável.", "error");
          if (typeof openParticipantGate === "function") openParticipantGate();
          return;
        }
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (!ad) return;
        if (ad.concludedStatus === "Alugado") { showToast("Imóvel alugado: não está mais disponível.", "error"); return; } /* PRAZOS-19-12 */
        var owner = (state.participants || []).find(function (x) { return x.id === ad.authorId; });
        var phone = String((owner && owner.whatsapp) || ad.protectedPhone || "").replace(/\D/g, "");
        if (!phone) { showToast("Contato indisponível no momento.", "error"); return; }
        if (!phone.startsWith("55")) phone = "55" + phone;
        var r = ad.rental || {};
        var msg = "Olá! Vim pelo Portal BR-367. Vi seu imóvel para alugar \"" + ad.title +
          "\" (" + (r.neighborhood ? r.neighborhood + ", " : "") + (ad.city || "") +
          "). Ainda está disponível?";
        try { pushNotification("Novo interessado", "Interesse em \"" + ad.title + "\"",
          state.currentParticipant.firstName + " chamou no WhatsApp.", ad.authorId); } catch (e) {}
        window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      };
      window.portalRentalShowPhoto = function (id, idx) {
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        var img = $("rent-main-photo-" + id);
        if (ad && img && ad.photos && ad.photos[idx]) img.src = ad.photos[idx];
      };

      function chips(r) {
        var out = [];
        if (r.type) out.push("🏠 " + r.type);
        if (r.bedrooms != null && r.bedrooms !== "") out.push(r.bedrooms + " quarto(s)");
        if (r.bathrooms != null && r.bathrooms !== "") out.push(r.bathrooms + " banheiro(s)");
        if (r.garage === "Sim") out.push("Garagem");
        if (r.yard === "Sim") out.push("Quintal");
        if (r.furnished === "Sim") out.push("Mobiliado");
        if (r.pets === "Sim") out.push("Aceita animais");
        if (r.billsIncluded === "Sim") out.push("Água e luz incluídas");
        return out;
      }
      function fmtDate(iso) {
        var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
        return m ? m[3] + "/" + m[2] + "/" + m[1] : "";
      }
      window.portalRenderRentals = function () {
        var grid = $("rentals-grid");
        if (!grid) return;
        fillCitySelect($("rent-filter-city"), true);
        var citySel = $("rent-filter-city") ? $("rent-filter-city").value : "ATUAL";
        var bairro = normalizeSearchText(val("rent-filter-neighborhood"));
        var busca = normalizeSearchText(val("rent-filter-search"));
        var tipo = $("rent-filter-type") ? $("rent-filter-type").value : "ALL";
        var list = (state.ads || []).filter(function (a) {
          if (!isRental(a) || a.status !== "aprovado" || a.paused) return false;
          if (a.concludedStatus && a.concludedStatus !== "Alugado") return false;
          if (typeof isAdExpired === "function" && isAdExpired(a)) return false;
          if (citySel === "ATUAL") {
            if (!(window.portalItemInSelectedCity && window.portalItemInSelectedCity(a))) return false;
          } else if (normalizeCity(a.city) !== normalizeCity(citySel)) return false;
          var r = a.rental || {};
          if (tipo !== "ALL" && r.type !== tipo) return false;
          if (bairro && !normalizeSearchText(r.neighborhood || a.authorNeighborhood || "").includes(bairro)) return false;
          if (busca && !normalizeSearchText([a.title, a.description, a.city, r.neighborhood, r.type, a.authorName].join(" ")).includes(busca)) return false;
          return true;
        });
        list.sort(function (a, b) {
          return (a.concludedStatus ? 1 : 0) - (b.concludedStatus ? 1 : 0) ||
            Number(b.createdAt || 0) - Number(a.createdAt || 0);
        });
        if (!list.length) {
          grid.innerHTML = '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-8 text-center text-xs text-charcoal-800/75">Nenhum imóvel para alugar neste filtro em <strong>' +
            esc(citySel === "ATUAL" ? state.selectedCity : citySel) + "</strong> ainda.</div>";
          return;
        }
        grid.innerHTML = list.map(function (ad) {
          var r = ad.rental || {};
          var mine = window.portalPodeApagarAd(ad);
          var fotos = ad.photos || [];
          var caucao = r.depositMode === "Sim"
            ? (r.depositValue > 0 ? "Caução: " + money(r.depositValue) : "Exige caução (valor a combinar)")
            : r.depositMode === "A combinar" ? "Caução a combinar" : "Sem caução";
          var publicado = ad.createdAt ? new Date(Number(ad.createdAt)).toLocaleDateString("pt-BR") : "";
          return '<article id="rent-card-' + ad.id + '" class="bg-white border border-sand-300 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">'
            + "<div>"
            + '<div class="relative h-48 bg-sand-200">'
            + (fotos[0] ? '<img loading="lazy" decoding="async" id="rent-main-photo-' + ad.id + '" src="' + esc(fotos[0]) + '" alt="' + esc(ad.title) + '" class="w-full h-full object-cover" />'
                        : '<div class="w-full h-full flex items-center justify-center text-charcoal-800/40 text-xs font-bold">Sem foto</div>')
            + '<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold">Alugar imóvel</span>'
            + (fotos.length > 1 ? '<span class="absolute bottom-3 right-3 px-2 py-0.5 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold">' + fotos.length + " fotos</span>" : "")
            + (ad.concludedStatus === "Alugado" ? '<span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold tracking-wide shadow">ALUGADO</span>' : "")
            + "</div>"
            + (fotos.length > 1 ? '<div class="flex gap-1.5 px-4 pt-3">' + fotos.map(function (f, i) {
                return '<button type="button" onclick="portalRentalShowPhoto(\'' + ad.id + "'," + i + ')" class="shrink-0"><img loading="lazy" decoding="async" src="' + esc(f) + '" alt="Foto ' + (i + 1) + ' do imóvel" class="w-12 h-12 rounded-lg object-cover border border-sand-300" /></button>';
              }).join("") + "</div>" : "")
            + '<div class="p-4 space-y-2">'
            + '<div class="flex items-center justify-between gap-2"><span class="font-display font-extrabold text-lg text-terracotta-600">' + esc(money(ad.price)) + '/mês</span>'
            + '<span class="px-2 py-0.5 rounded-md bg-sand-100 text-charcoal-800 text-[10px] font-bold">Grátis</span></div>'
            + '<p class="text-[11px] font-bold text-charcoal-800">' + esc(caucao) + "</p>"
            + '<h3 class="font-display font-bold text-base text-charcoal-900 break-words leading-snug">' + esc(ad.title) + "</h3>"
            + '<p class="text-xs text-charcoal-800/80 break-words leading-relaxed">' + esc(ad.description) + "</p>"
            + '<div class="flex flex-wrap gap-1.5 text-[10px] font-bold">'
            + chips(r).map(function (c) { return '<span class="px-2 py-0.5 rounded bg-sand-100">' + esc(c) + "</span>"; }).join("")
            + "</div>"
            + '<p class="text-[11px] text-charcoal-800/75">📍 ' + esc(ad.city || "") + (r.neighborhood ? " • " + esc(r.neighborhood) : "") + (r.state ? " • " + esc(r.state) : "") + "</p>"
            + (r.availableDate && ad.concludedStatus !== "Alugado" ? '<p class="text-[11px] text-charcoal-800/75">Disponível a partir de ' + esc(fmtDate(r.availableDate)) + "</p>" : "") /* PRAZOS-19-12 */
            + '<p class="text-[11px] text-charcoal-800/75">Responsável: <strong>' + esc(r.ownerName || ad.authorName || "") + "</strong>"
            + (r.showContact && ad.protectedPhone && ad.concludedStatus !== "Alugado" ? " • WhatsApp: " + esc(ad.protectedPhone) : "") + "</p>" /* PRAZOS-19-12 alugado sem numero */
            + (publicado ? '<p class="text-[11px] text-charcoal-800/60">Publicado em ' + esc(publicado) + "</p>" : "")
            + "</div></div>"
            + '<div class="p-4 pt-0 space-y-3">'
            + (ad.concludedStatus === "Alugado"
                ? '<p class="w-full py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-extrabold text-center">ALUGADO — não está mais disponível</p>' /* PRAZOS-19-12 */
                : (r.showContact ? '<button type="button" onclick="portalRentalContact(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-brands fa-whatsapp"></i> Chamar no WhatsApp</button>' : '<p class="w-full py-2.5 rounded-xl bg-sand-100 border border-sand-300 text-charcoal-800 text-xs font-extrabold text-center">Responsável não autorizou mostrar o WhatsApp</p>'))
            + '<div class="flex items-center justify-between gap-2 flex-wrap text-xs pt-1 border-t border-sand-100">'
            + '<button type="button" onclick="sharePortalAd(\'' + ad.id + '\')" class="font-bold text-charcoal-800 hover:text-terracotta-600"><i class="fa-solid fa-share-nodes mr-1"></i>Compartilhar</button>'
            + '<button type="button" onclick="reportAdContent(\'' + ad.id + '\')" class="text-[11px] text-red-700 hover:underline font-semibold"><i class="fa-solid fa-flag mr-1"></i>Denunciar publicação</button>'
            + (mine
                ? (ad.concludedStatus ? "" : '<button type="button" onclick="portalOpenRentalForm(\'' + ad.id + '\')" class="text-[11px] text-charcoal-900 font-bold hover:underline"><i class="fa-solid fa-pen mr-1"></i>Editar anúncio</button>')
                + (ad.concludedStatus ? "" : '<button type="button" onclick="renewMyAd(\'' + ad.id + '\')" class="text-[11px] text-terracotta-700 font-bold hover:underline">Renovar grátis</button>')
                + (ad.concludedStatus ? "" : '<button type="button" onclick="concludeMyAd(\'' + ad.id + '\', \'Alugado\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>Marcar alugado</button>')
                + '<button type="button" onclick="deleteMyAd(\'' + ad.id + '\')" class="portal-apagar-btn"><i class="fa-solid fa-trash mr-1"></i>Apagar publicação</button>'
                : "")
            + "</div></div></article>";
        }).join("");
      };

      /* Marcar alugado: confirmacao e aviso no jeito do vendido */
      var prevConclude = window.concludeMyAd;
      if (prevConclude) window.concludeMyAd = function (id, val) {
        var ad = (state.ads || []).find(function (a) { return a.id === id; });
        if (val === "Alugado" && isRental(ad)) {
          if (!window.portalPodeApagarAd(ad)) {
            showToast("Só o dono do anúncio ou a administração pode fazer isso.", "error"); return;
          }
          if (!confirm('Marcar "' + ad.title + '" como alugado? Ele continua aparecendo com ALUGADO em cima até completar os 30 dias. Se quiser, você apaga antes.')) return;
          ad.concludedStatus = "Alugado";
          if (window.portalAdHistory) window.portalAdHistory(ad, "Concluído como Alugado");
          saveState();
          if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
          window.portalRenderRentals();
          var dash = $("participant-dashboard-modal");
          if (dash && !dash.classList.contains("hidden") && typeof switchParticipantTab === "function")
            switchParticipantTab("anuncios");
          showToast("Marcado como alugado! Fica com ALUGADO até completar os 30 dias.");
          return;
        }
        return prevConclude(id, val);
      };
      /* Renovar/apagar/editar pela lista tambem atualiza o lugar do aluguel */
      ["renewMyAd", "deleteMyAd"].forEach(function (nome) {
        var prev = window[nome];
        if (!prev) return;
        window[nome] = function (id) {
          var r = prev(id);
          window.portalRenderRentals();
          return r;
        };
      });
      var prevRenderAds = window.renderCategoriesAndAds;
      if (typeof renderCategoriesAndAds === "function") {
        var origRender = renderCategoriesAndAds;
        renderCategoriesAndAds = function () {
          var r = origRender();
          window.portalRenderRentals();
          return r;
        };
      }
      try { window.portalSyncPriceValueField(); } catch (e) {}
      try { window.portalRenderRentals(); } catch (e) {}
    })();
  
;

/* SERVICOS-EMPRESAS-19-12: Servicos e Empresas completo sobre o
   guia que ja existe (sem duplicar): tipo de cadastro, dados,
   25 categorias, area de atendimento em varias cidades com
   autorizacao, perfil proprio com capa/logo/galeria/servicos/
   horario/precos/WhatsApp/compartilhar/curtidas/visualizacoes/
   publicacoes e stories, um perfil por conta, admin total
   (ver/editar/aprovar/pausar/recusar/excluir), nenhuma empresa
   ficticia. Credito so pra evento; guia segue o plano pago. */
(function () {
  var CATS = ["Construção e reformas", "Pedreiros e serventes", "Eletricistas", "Encanadores", "Pintores", "Mecânicos", "Funilaria e pintura", "Beleza e estética", "Cabeleireiros e barbeiros", "Manicure e pedicure", "Saúde e bem-estar", "Educação e aulas particulares", "Tecnologia e informática", "Contabilidade", "Advocacia", "Transporte e entregas", "Limpeza e conservação", "Jardinagem", "Fotografia e filmagem", "Festas e eventos", "Alimentação", "Lojas e comércio", "Agropecuária", "Serviços rurais", "Babá e cuidador de idoso", "Entregas e motoboy", "Mudança e frete pequeno", "Conserto de celular", "Conserto de geladeira e fogão", "Conserto de bicicleta", "Bolo, salgado e marmita por encomenda", "Costureira e conserto de roupa", "Som e iluminação pra festa", "Aluguel de mesa, cadeira e pula-pula", "Professor particular e reforço escolar", "Manicure, sobrancelha e maquiagem em casa", "Capina, limpeza de lote e poda de árvore", "Vidraceiro", "Quem compra sucata, ferro velho e garrafa", "Aluguel de vestido de festa e fantasia", "Tatuador e piercing (só maior de idade)", "Academia, dança e luta (aula grátis pra conhecer)", "Cerca, curral e serviço na roça", "Veterinário e banho e tosa", "Papelaria, xerox e impressão", "Muda de planta e horta", "Serenata e carro de som pra homenagem", "Diarista e limpeza", "Ajudante de obra", "Arte pra loja (banner, cardápio e rede social)", "Acompanhante de consulta", "Busca de remédio pra idoso", "Aluguel de tenda e freezer pra festa", "Unha, cabelo e sobrancelha a domicílio", "Conserto de eletrodoméstico e ar-condicionado", "Aula de música, violão e teclado", "Convite, lembrancinha e decoração de festa", "Entrega de encomenda pra outra cidade", "Cuida de casa quando a pessoa viaja", "Aluguel de carro e moto por dia", "Horta, cerca elétrica e poço", "Conserto de máquina de costura e motor", "Aula de capoeira, dança e forró", "Bolo de casamento e bem-casado", "Transporte de animal e mudança pra roça", "Lava carro, moto e sofá a domicílio", "Perfume, maquiagem e cosmético por catálogo", "Aluguel de gerador e betoneira", "Toldo, grade e portão", "Conserto de som, TV e videogame", "Aula de inglês, informática e celular pra idoso", "Cesta de café da manhã e presente", "Entrega de gás e água mineral", "Pintura de casa, muro e portão", "Posto de gasolina", "Aula de reforço antes da prova", "Conserto de telhado e calha", "Marmita fitness e caseira por bairro", "Aluguel de salão de festa", "Mudança com ajudante", "Dança e academia — primeira aula grátis", "Planta, muda e vaso", "Sombra e água fresca — lugar pra descansar", "Conta história da cidade em áudio", "Ensina celular pra idoso em casa", "Artesanato direto de quem faz", "Almoço pra obra com entrega", "Empresta ferramenta do bairro", "Marmita no domingo", "Cuidador de idoso à noite", "Babá por hora", "Busca criança na escola (só com autorização da família)", "Reforço de matemática", "Currículo bonito (manda só pra empresa, não fica público)", "Foto pra documento", "Impressão de foto", "Banho e tosa em casa", "Vacina de cachorro — só veterinário", "Aluguel de som pra igreja", "Decoração de casamento", "Bolo de aniversário infantil", "Transporte pra hemodiálise, combinando antes", "Cesta básica montada", "Muda de café", "Horta comunitária", "Compostagem e adubo orgânico", "Coleta de óleo usado", "Quem compra alumínio", "Enxoval bordado", "Aula de crochê", "Tapete de retalho", "Artesanato de palha", "Boneca de barro", "Feira de artesanato online", "Bodas e homenagem de aniversário de casamento", "Cesta romântica", "Floricultura que entrega hoje", "Cabelo pra formatura", "Aluguel de vestido de formatura", "Organiza chá de bebê", "Algodão doce pra festa", "Pipoca pra festa", "Espetinho por encomenda", "Feijoada no sábado", "Galinhada beneficente (só com autorização e análise)", "Bingo da comunidade (só com autorização e análise)", "Leilão beneficente (só com autorização e análise)", "Doação de livro usado", "Biblioteca da comunidade", "Aula de leitura pra adulto", "Ensina banco no celular — nunca peça senha", "Conserto de tela de celular hoje", "Internet e antena na roça", "Instalação de câmera", "Portão eletrônico", "Receita fácil de sábado (receitas da comunidade)", "Filme, série e desenho indicado por morador (só indicação, sem vídeo pirata)", "Almoço de domingo por bairro", "Jogo e brincadeira em família sem gastar", "Foto do fim de semana da cidade (morador manda, com aprovação)", "Outros serviços"] /* CEM-IDEIAS-19-12 */; /* EVENTOS-LISTA-SERVICOS-VISIVEL-19-12: categorias da lista dela */
  window.PORTAL_COMPANY_CATEGORIES = CATS;
  function esc(v) { return escapeHTML(v == null ? "" : v); }
  function me() { return state.currentParticipant; }
  function digits(v) { var d = String(v || "").replace(/\D/g, ""); if (d.length >= 12 && d.slice(0, 2) === "55") d = d.slice(2); return d; }
  function waLink(phone, text) { var d = digits(phone); return "https://wa.me/55" + d + "?text=" + encodeURIComponent(text); }
  function profilesAll() { return window.portalCompanyProfilesAll || []; }
  function findProfile(id) {
    var pid = String(id || "").replace(/^company-/, "");
    var rec = profilesAll().find(function (c) { return c.id === id || c.participantId === pid; });
    var p = (state.participants || []).find(function (u) { return u.id === pid; });
    if (!rec && p && p.commercialName) rec = { id: "company-" + p.id, participantId: p.id, title: p.commercialName, category: p.category || "", description: p.bio || "", avatarUrl: p.avatarUrl || "", coverUrl: p.coverUrl || "", city: p.city || "", originCity: window.portalOriginCity(p), serviceCities: p.serviceCities || [], reachAuthorized: !!p.reachAuthorized, companyAddress: p.companyAddress || "", neighborhood: p.neighborhood || "", whatsapp: p.publicWhatsapp ? p.phoneDigits || "" : "", companyProfile: p.companyProfile || {}, status: "pendente" };
    if (rec && p && p.companyProfile && (!rec.companyProfile || !Object.keys(rec.companyProfile).length)) rec = Object.assign({}, rec, { companyProfile: p.companyProfile });
    return rec;
  }
  window.portalFindCompanyProfile = findProfile;
  function cpOf(rec) { return (rec && rec.companyProfile) || {}; }
  function likesOf(rec) { var cp = cpOf(rec); return Array.isArray(cp.likes) ? cp.likes : (Array.isArray(rec.likes) ? rec.likes : []); }
  function viewsOf(rec) { var cp = cpOf(rec); return Number(cp.views || rec.views || 0); }
  function syncRecord(rec) {
    if (window.portalDeletedIds && window.portalDeletedIds.has(rec.id)) return;
    rec.updatedAt = Date.now();
    supabaseAds("POST", { id: rec.id, data: Object.assign({ _type: "company_profile" }, rec) });
  }
  function upsertLocal(rec) {
    var all = profilesAll().filter(function (c) { return c.id !== rec.id; });
    all.push(rec);
    window.portalCompanyProfilesAll = all;
    window.portalCompanyProfiles = all.filter(function (c) { return c.status === "aprovado"; });
  }

  /* ---------- Guia com busca, categoria e cartao clicavel ---------- */
  window.renderDirectorySection = function () {
    var grid = document.getElementById("directory-grid");
    if (!grid) return;
    var localTerm = normalizeSearchText((document.getElementById("company-filter-search") || {}).value || "");
    var term = currentSearchTerm() || localTerm;
    var cat = (document.getElementById("company-filter-category") || {}).value || "ALL";
    var toolbar = document.getElementById("company-toolbar");
    if (toolbar) toolbar.style.display = state.activeDirectoryTab === "guia" ? "" : "none";
    var items = state.directoryItems.filter(function (i) {
      return i.status === "aprovado" && window.portalItemInSelectedCity(i) && (term ? window.portalSearchMatch([i.title, i.description, i.category].join(" "), term) : i.dirType === state.activeDirectoryTab);
    });
    if (state.activeDirectoryTab === "guia" || term) {
      (window.portalCompanyProfiles || []).filter(function (u) {
        if (!window.portalItemInSelectedCity(u)) return false;
        var cp = cpOf(u);
        var hay = normalizeSearchText([u.title, u.description, u.category, cp.type, (cp.services || []).map(function (x) { return x.name; }).join(" ")].join(" "));
        if (term && !window.portalSearchMatch(hay, term)) return false;
        if (state.activeDirectoryTab === "guia" && localTerm && !window.portalSearchMatch(hay, localTerm)) return false;
        if (state.activeDirectoryTab === "guia" && cat !== "ALL" && u.category !== cat) return false;
        if (window.portalFreeTodayOnly && window.portalFreeTodayOnly() && !(window.portalIsFreeToday && window.portalIsFreeToday(u))) return false; /* IDEIAS-19-12 */
        if (window.portalOpenNowOnly && window.portalOpenNowOnly() && window.portalCompanyOpenNow(u) !== true) return false; /* SURPRESA-19-12 */
        var bairroTerm = normalizeSearchText((document.getElementById("company-filter-bairro") || {}).value || "");
        if (bairroTerm && !normalizeSearchText([u.neighborhood, cp.rocaWhere, u.companyAddress].join(" ")).includes(bairroTerm)) return false; /* SURPRESA-19-12 */
        if (window.portalRocaTodayOnly && window.portalRocaTodayOnly() && !(window.portalEntregaRocaHoje && window.portalEntregaRocaHoje(u))) return false; /* SURPRESA-19-12 */
        if ((document.getElementById("company-marmita-only") || {}).checked && !cp.marmitaAlmoco) return false; /* SURPRESA-19-12 */
        return true;
      }).forEach(function (u) { items.push(u); });
    }
    if (term) {
      (state.participants || []).filter(function (u) {
        return !u.isCEO && u.role !== "ceo_equipe" && !u.deactivated && u.plan && u.plan !== "Gratuito" && u.commercialName && window.portalItemInSelectedCity(u) && window.portalSearchMatch([u.commercialName, u.category, u.bio].join(" "), term) && !profilesAll().some(function (c) { return c.participantId === u.id; });
      }).forEach(function (u) { items.push({ id: "company-" + u.id, participantId: u.id, title: u.commercialName, description: u.bio || "", category: u.category || "", avatarUrl: u.avatarUrl || "", coverUrl: u.coverUrl || "", city: u.city, originCity: window.portalOriginCity(u), neighborhood: u.neighborhood || "", companyProfile: u.companyProfile || {}, whatsapp: u.publicWhatsapp ? u.phoneDigits || "" : "" }); });
    }
    if (!items.length) {
      grid.innerHTML = window.portalSearchEmptyHTML(term, state.selectedCity) || '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-2xl p-6 text-center text-xs text-charcoal-800/75">Nenhuma empresa ou serviço cadastrado ainda em <strong>' + esc(state.selectedCity) + '</strong>. Seja o primeiro: toque em <strong>Cadastrar minha empresa ou serviço</strong>.</div>';
      return;
    }
    grid.innerHTML = items.map(function (i) {
      var cp = cpOf(i);
      var isCompany = Boolean(i.participantId || String(i.id || "").indexOf("company-") === 0);
      return '<div class="bg-sand-50 border border-sand-200 rounded-2xl p-4 space-y-1.5">' +
        (i.coverUrl ? '<img loading="lazy" decoding="async" src="' + esc(i.coverUrl) + '" alt="Foto de capa" class="w-full h-24 object-cover rounded-xl" />' : "") +
        '<div class="flex items-center gap-2.5">' + window.portalAvatarHTML(i.title, window.portalAvatarUrlFor(i), "w-10 h-10 text-xs") +
        '<h4 class="font-display font-bold text-sm text-charcoal-900">' + esc(i.title) + "</h4>" + (window.portalSeloHTML ? window.portalSeloHTML(i) : "") + "</div>" +
        (i.category ? '<p class="text-[11px] font-bold text-terracotta-700">' + esc(i.category) + (cp.type ? " • " + esc(cp.type) : "") + (i.neighborhood ? " • " + esc(i.neighborhood) : "") + " • " + esc(window.portalReachLabel(i)) + "</p>" : "") +
        '<p class="text-xs text-charcoal-800/80">' + esc(i.description || "") + "</p>" +
        (cp.hours ? '<p class="text-[11px] text-charcoal-800/70">🕐 ' + esc(cp.hours) + (window.portalCompanyOpenNow && window.portalCompanyOpenNow(i) === true ? ' <span class="font-extrabold text-emerald-700">• Aberto agora</span>' : window.portalCompanyOpenNow && window.portalCompanyOpenNow(i) === false ? ' <span class="font-extrabold text-red-700">• Fechado agora</span>' : "") + "</p>" : "") +
        (window.portalFreeTodayBadge ? window.portalFreeTodayBadge(i) : "") +
        (isCompany ? '<p class="text-[11px] font-bold text-charcoal-800/70">❤️ ' + likesOf(i).length + " curtida(s) • 👁️ " + viewsOf(i) + " visualização(ões)</p>" : "") +
        '<div class="flex flex-wrap gap-2 pt-1">' +
        (isCompany ? '<button type="button" onclick="portalOpenCompanyProfile(\'' + esc(i.id) + '\')" class="px-3 py-1.5 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Ver perfil</button>' : "") +
        (isCompany ? '<button type="button" onclick="portalToggleFavorite(\'loja\',\'' + esc(i.id) + '\',\'' + esc(String(i.title || "").replace(/'/g, "")) + '\')" class="px-3 py-1.5 rounded-xl bg-white border border-amber-400 text-amber-900 text-xs font-bold">' + (window.portalIsFavorite && portalIsFavorite("loja", i.id) ? "⭐ Guardada" : "☆ Guardar") + "</button>" : "") +
        (i.whatsapp ? '<a href="' + waLink(i.whatsapp, "Olá! Vim pelo Portal BR-367. Vi " + i.title + " no guia de " + state.selectedCity + ".") + '" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold">Chamar no WhatsApp</a>' : "") +
        "</div></div>";
    }).join("");
  };

  /* ---------- Formulario de cadastro ---------- */
  function fillSelects() {
    var cat = document.getElementById("comp-category");
    if (cat && !cat.options.length) cat.innerHTML = CATS.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    var f = document.getElementById("company-filter-category");
    if (f && f.options.length < 2) f.innerHTML = '<option value="ALL">Categoria: todas</option>' + CATS.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    var city = document.getElementById("comp-city");
    if (city && !city.options.length && (state.settings.cities || [])) city.innerHTML = (state.settings.cities || []).map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    var wrap = document.getElementById("comp-cities");
    if (wrap && !wrap.children.length && (state.settings.cities || [])) {
      wrap.innerHTML = (state.settings.cities || []).map(function (c) {
        return '<label class="flex items-center gap-2 font-semibold text-charcoal-800" data-comp-city="' + esc(normalizeSearchText(c)) + '"><input autocomplete="off" type="checkbox" class="comp-city-check" value="' + esc(c) + '" /> ' + esc(c) + "</label>";
      }).join("");
    }
  }
  window.portalCompanyCitiesFilter = function (q) {
    var t = normalizeSearchText(q || "");
    document.querySelectorAll("#comp-cities [data-comp-city]").forEach(function (el) {
      el.style.display = !t || el.getAttribute("data-comp-city").includes(t) ? "" : "none";
    });
  };
  window.portalCompanyReachSync = function () {
    var sim = document.querySelector('input[name="comp-reach"]:checked');
    var wrap = document.getElementById("comp-cities-wrap");
    if (wrap) wrap.classList.toggle("hidden", !(sim && sim.value === "sim"));
  };
  window.portalCompanyPhotoPreview = function (input, targetId) {
    var box = document.getElementById(targetId);
    if (!box) return;
    var files = Array.prototype.slice.call(input.files || []);
    box.innerHTML = "";
    box.classList.toggle("hidden", !files.length);
    files.forEach(function (f) {
      var img = document.createElement("img");
      img.alt = "Prévia da foto";
      img.className = "w-20 h-20 object-cover rounded-xl border border-sand-300";
      try { img.src = URL.createObjectURL(f); } catch (e) { }
      box.appendChild(img);
    });
  };
  window.portalAdminEditCompany = function (companyId) {
    var rec = findProfile(companyId);
    if (!rec) return;
    var p = (state.participants || []).find(function (u) { return u.id === rec.participantId; });
    if (!p) { showToast("Esta empresa ainda não carregou a conta neste aparelho. Abra de novo em instantes.", "error"); return; }
    window.portalOpenCompanyForm(p.id);
  };
  window.portalOpenCompanyForm = function (targetId) {
    fillSelects();
    var p = targetId ? (state.participants || []).find(function (u) { return u.id === targetId; }) : me();
    if (!p) { showToast("Entre na sua conta para cadastrar sua empresa ou serviço.", "error"); openModal("participant-auth-modal"); return; }
    if (targetId && !state.isAdmin && (!me() || me().id !== targetId)) { showToast("Só o dono ou a administração pode editar.", "error"); return; }
    var cp = p.companyProfile || {};
    var set = function (id, v) { var el = document.getElementById(id); if (el) el.value = v == null ? "" : v; };
    set("comp-target-id", p.id);
    document.getElementById("company-modal-title").textContent = p.commercialName ? "Editar empresa ou serviço" : "Cadastrar empresa ou serviço";
    var _tipos = { "Empresa": "Empresa / Comércio", "Loja ou comércio": "Empresa / Comércio", "Artista ou banda": "Prestador de serviços", "Outro": "Prestador de serviços" };
    set("comp-type", _tipos[cp.type] || cp.type || "Empresa / Comércio");
    set("comp-responsible", cp.responsible || ((p.firstName || "") + " " + (p.lastName || "")).trim());
    set("comp-username", p.username ? "@" + p.username : "");
    document.querySelectorAll(".comp-attendance").forEach(function (c) { c.checked = (cp.attendance || []).indexOf(c.value) >= 0; });
    set("comp-scope", cp.scope || (p.reachAuthorized ? "outras" : "cidade"));
    set("comp-category", CATS.indexOf(p.category) >= 0 ? p.category : "Outros serviços");
    set("comp-name", p.commercialName || "");
    set("comp-hours", cp.hours || "");
    set("comp-description", p.bio || "");
    set("comp-services", (cp.services || []).map(function (x) { return x.name + (x.price ? " - " + x.price : ""); }).join("\n"));
    set("comp-whatsapp", cp.whatsapp || p.phoneDigits || "");
    set("comp-instagram", cp.instagram || "");
    set("comp-address", p.companyAddress || cp.address || "");
    set("comp-neighborhood", p.neighborhood && p.neighborhood !== "Não moro em Turmalina" ? p.neighborhood : "");
    set("comp-city", window.portalOriginCity(p) || state.selectedCity);
    document.getElementById("comp-show-whatsapp").checked = Boolean(p.publicWhatsapp);
    var reach = p.reachAuthorized ? "sim" : "nao";
    document.querySelectorAll('input[name="comp-reach"]').forEach(function (r) { r.checked = r.value === reach; });
    var chosen = p.serviceCities || [];
    document.querySelectorAll(".comp-city-check").forEach(function (c) { c.checked = chosen.indexOf(c.value) >= 0; });
    window.portalCompanyReachSync();
    ["comp-logo", "comp-cover", "comp-gallery"].forEach(function (id) { var el = document.getElementById(id); if (el) el.value = ""; });
    ["comp-logo-preview", "comp-cover-preview", "comp-gallery-preview"].forEach(function (id) { var el = document.getElementById(id); if (el) { el.innerHTML = ""; el.classList.add("hidden"); } });
    openModal("company-modal");
  };
  function parseServices(text) {
    return String(text || "").split(/\n+/).map(function (line) { return line.trim(); }).filter(Boolean).slice(0, 40).map(function (line) {
      var m = line.split(/\s+-\s+/);
      if (m.length >= 2) return { name: m.slice(0, -1).join(" - ").trim(), price: m[m.length - 1].trim() };
      return { name: line, price: "" };
    }).filter(function (x) { return x.name; });
  }
  window.portalSubmitCompany = async function (e) {
    e.preventDefault();
    var targetId = document.getElementById("comp-target-id").value;
    var p = (state.participants || []).find(function (u) { return u.id === targetId; }) || me();
    if (!p) { showToast("Entre na sua conta para cadastrar.", "error"); return; }
    if (!state.isAdmin && (!me() || me().id !== p.id)) { showToast("Só o dono ou a administração pode salvar.", "error"); return; }
    var name = document.getElementById("comp-name").value.trim();
    var description = document.getElementById("comp-description").value.trim();
    var whatsapp = digits(document.getElementById("comp-whatsapp").value);
    if (!name || !description) { showToast("Preencha nome e descrição.", "error"); return; }
    var responsible = document.getElementById("comp-responsible").value.trim();
    if (!responsible) { showToast("Informe o nome do responsável.", "error"); return; }
    if (whatsapp.length < 10) { showToast("Confira o WhatsApp com DDD.", "error"); return; }
    var dup = profilesAll().some(function (c) {
      return c.participantId !== p.id && normalizeSearchText(c.title) === normalizeSearchText(name) && digits(cpOf(c).whatsapp || c.whatsapp) === whatsapp;
    });
    if (dup) { showToast("Já existe uma empresa com esse nome e WhatsApp. Sem duplicar.", "error"); return; }
    var btn = document.getElementById("comp-submit-btn");
    if (btn) { btn.disabled = true; btn.textContent = "Salvando..."; }
    try {
      var old = p.companyProfile || {};
      var logo = await readFilesAsCompressedDataURLs(document.getElementById("comp-logo").files, 1);
      var cover = await readFilesAsCompressedDataURLs(document.getElementById("comp-cover").files, 1);
      var gallery = await readFilesAsCompressedDataURLs(document.getElementById("comp-gallery").files, 10);
      var scope = document.getElementById("comp-scope").value || "cidade";
      var reachSim = scope !== "cidade" && (document.querySelector('input[name="comp-reach"]:checked') || {}).value === "sim";
      var cities = Array.prototype.slice.call(document.querySelectorAll(".comp-city-check:checked")).map(function (c) { return c.value; });
      if (reachSim && (scope === "vale" || scope === "brasil")) cities = (state.settings.cities || []).slice();
      p.commercialName = name;
      p.category = document.getElementById("comp-category").value;
      p.bio = description;
      p.companyAddress = document.getElementById("comp-address").value.trim();
      p.neighborhood = document.getElementById("comp-neighborhood").value.trim() || p.neighborhood || "";
      p.originCity = document.getElementById("comp-city").value || window.portalOriginCity(p);
      p.city = p.originCity;
      p.serviceCities = reachSim ? cities : [];
      p.reachAuthorized = reachSim;
      p.publicWhatsapp = document.getElementById("comp-show-whatsapp").checked;
      if (logo.length) p.avatarUrl = logo[0];
      if (cover.length) p.coverUrl = cover[0];
      p.companyProfile = {
        type: document.getElementById("comp-type").value,
        responsible: responsible,
        username: p.username || "",
        attendance: Array.prototype.slice.call(document.querySelectorAll(".comp-attendance:checked")).map(function (c) { return c.value; }),
        scope: scope,
        hours: document.getElementById("comp-hours").value.trim(),
        deliversRoca: !!(document.getElementById("comp-delivers-roca") || {}).checked,
        marmitaAlmoco: !!(document.getElementById("comp-marmita-almoco") || {}).checked,
        marmitaBairros: ((document.getElementById("comp-marmita-bairros") || {}).value || "").trim(),
        hoursFestaDia: ((document.getElementById("comp-hours-festa-dia") || {}).value || "").trim(),
        hoursFesta: ((document.getElementById("comp-hours-festa") || {}).value || "").trim(),
        rocaWhere: ((document.getElementById("comp-roca-where") || {}).value || "").trim(),
        services: parseServices(document.getElementById("comp-services").value),
        whatsapp: whatsapp,
        instagram: document.getElementById("comp-instagram").value.trim().replace(/^@+/, ""),
        address: p.companyAddress,
        freeTodayDate: old.freeTodayDate || "",
        deliversRocaTodayDate: old.deliversRocaTodayDate || "",
        seloConfianca: old.seloConfianca || false,
        respondeRapido: old.respondeRapido || false,
        gallery: gallery.length ? gallery : (old.gallery || []),
        likes: old.likes || [],
        views: Number(old.views || 0),
        updatedAt: Date.now()
      };
      p.updatedAt = Date.now();
      saveState();
      if (window.syncParticipantRecord) syncParticipantRecord(p);
      if (window.syncCompanyProfile) syncCompanyProfile(p);
      var status = p.deactivated ? "desativado" : ((p.plan && p.plan !== "Gratuito") || state.isAdmin ? "aprovado" : "pendente");
      var existing = profilesAll().find(function (c) { return c.id === "company-" + p.id; });
      if (existing && existing.status === "pausado" && !state.isAdmin) status = "pausado";
      upsertLocal({ id: "company-" + p.id, participantId: p.id, title: p.commercialName, category: p.category, description: p.bio, avatarUrl: p.avatarUrl || "", coverUrl: p.coverUrl || "", city: p.city, originCity: p.originCity, serviceCities: p.serviceCities, reachAuthorized: p.reachAuthorized, companyAddress: p.companyAddress, neighborhood: p.neighborhood, whatsapp: p.publicWhatsapp ? whatsapp : "", companyProfile: p.companyProfile, likes: p.companyProfile.likes, views: p.companyProfile.views, status: status, updatedAt: Date.now() });
      renderDirectorySection();
      closeModal("company-modal");
      showToast(status === "aprovado" ? "Empresa ou serviço salvo e no guia!" : "Perfil salvo! Ele entra no guia com o plano pago ou aprovação da administração.");
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "Salvar minha empresa ou serviço"; }
    }
  };

  /* ---------- Perfil proprio ---------- */
  window.portalCompanyLike = function (id) {
    var p = me();
    if (!p) { showToast("Entre na sua conta para curtir.", "error"); openModal("participant-auth-modal"); return; }
    var rec = findProfile(id);
    if (!rec) return;
    if (!rec.companyProfile) rec.companyProfile = {};
    var likes = likesOf(rec).slice();
    var i = likes.indexOf(p.id);
    if (i >= 0) likes.splice(i, 1); else likes.push(p.id);
    rec.companyProfile.likes = likes;
    rec.likes = likes;
    var owner = (state.participants || []).find(function (u) { return u.id === rec.participantId; });
    if (owner) { if (!owner.companyProfile) owner.companyProfile = {}; owner.companyProfile.likes = likes; }
    upsertLocal(rec);
    syncRecord(rec);
    saveState();
    window.portalOpenCompanyProfile(rec.id, true);
    renderDirectorySection();
  };
  window.portalCompanyShare = function (id) {
    var rec = findProfile(id);
    if (!rec) return;
    var url = location.origin + location.pathname + "?cidade=" + encodeURIComponent(state.selectedCity) + "&empresa=" + encodeURIComponent(rec.participantId || rec.id);
    var data = { title: rec.title + " — Portal BR-367", text: rec.title + " (" + (rec.category || "empresa") + ") em " + (rec.originCity || rec.city || state.selectedCity) + ", no Portal BR-367.", url: url };
    if (navigator.share) { navigator.share(data).catch(function () { }); }
    else if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(function () { showToast("Link da empresa copiado!"); }); }
    else showToast(url);
  };
  window.portalOpenCompanyProfile = function (id, keepView) {
    var rec = findProfile(id);
    if (!rec) { showToast("Empresa não encontrada.", "error"); return; }
    var cp = cpOf(rec);
    if (!keepView) {
      var key = "PORTAL_BR367_COMPANY_VIEWED_" + rec.id;
      var seen = false;
      try { seen = localStorage.getItem(key) === "1"; } catch (e) { }
      if (!seen) {
        if (!rec.companyProfile) rec.companyProfile = {};
        rec.companyProfile.views = viewsOf(rec) + 1;
        rec.views = rec.companyProfile.views;
        try { localStorage.setItem(key, "1"); } catch (e) { }
        upsertLocal(rec);
        syncRecord(rec);
      }
    }
    var pid = rec.participantId;
    var ads = (state.ads || []).filter(function (a) { return a.authorId === pid && a.status === "aprovado" && !a.paused && !isAdExpired(a); });
    var events = (state.events || []).filter(function (ev) { return ev.authorId === pid && ev.status === "aprovado"; });
    var stories = (state.stories || []).filter(function (st) { return st.authorId === pid; });
    var liked = me() && likesOf(rec).indexOf(me().id) >= 0;
    var owner = me() && me().id === pid;
    var phone = cp.whatsapp || rec.whatsapp || "";
    var services = cp.services || [];
    var gallery = cp.gallery || [];
    document.getElementById("company-profile-body").innerHTML =
      '<div class="h-36 bg-gradient-to-r from-charcoal-900 to-terracotta-700 relative">' +
      (rec.coverUrl ? '<img loading="lazy" decoding="async" src="' + esc(rec.coverUrl) + '" alt="Foto de capa" class="w-full h-full object-cover" />' : "") +
      '<button type="button" onclick="closeModal(\'company-profile-modal\')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white"><i class="fa-solid fa-xmark"></i></button></div>' +
      '<div class="p-5 sm:p-6 space-y-3 text-xs">' +
      '<div class="flex flex-wrap items-center gap-3 -mt-14">' + window.portalAvatarHTML(rec.title, rec.avatarUrl, "w-20 h-20 text-xl ring-4 ring-white bg-white") +
      '<div class="mt-12"><h3 class="font-display font-extrabold text-lg text-charcoal-900">' + esc(rec.title) + "</h3>" +
      '<p class="font-bold text-terracotta-700">' + esc(rec.category || "") + (cp.type ? " • " + esc(cp.type) : "") + "</p></div></div>" +
      '<p class="text-charcoal-800/80">' + esc(rec.description || "") + "</p>" +
      '<p class="font-bold text-charcoal-800">📍 ' + esc(window.portalReachLabel(rec)) + (rec.neighborhood ? " • " + esc(rec.neighborhood) : "") + (rec.companyAddress || cp.address ? " • " + esc(rec.companyAddress || cp.address) : "") + "</p>" +
      (cp.hours ? '<p class="font-bold text-charcoal-800">🕐 ' + esc(cp.hours) + "</p>" : "") +
      (cp.responsible ? '<p class="font-bold text-charcoal-800">Responsável: ' + esc(cp.responsible) + (cp.username ? " • @" + esc(cp.username) : "") + "</p>" : "") +
      ((cp.attendance || []).length ? '<p class="font-bold text-charcoal-800">Atendimento: ' + esc(cp.attendance.map(function (a) { return a === "domicilio" ? "em domicílio" : a; }).join(", ")) + (cp.scope ? " • " + esc({ cidade: "somente na cidade", outras: "outras cidades", vale: "todo o Vale do Jequitinhonha", brasil: "todo o Brasil" }[cp.scope] || cp.scope) : "") + "</p>" : "") +
      (cp.instagram ? '<p class="font-bold text-charcoal-800">📷 @' + esc(cp.instagram) + "</p>" : "") +
      '<p class="text-[11px] font-bold text-charcoal-800/70">❤️ ' + likesOf(rec).length + " curtida(s) • 👁️ " + viewsOf(rec) + " visualização(ões) • " + ads.length + " publicação(ões) • " + stories.length + " story(ies)</p>" +
      '<div class="flex flex-wrap gap-2">' +
      (phone ? '<a href="' + waLink(phone, "Olá! Vim pelo Portal BR-367. Vi " + rec.title + " no guia de " + (rec.originCity || rec.city || state.selectedCity) + " e quero saber mais.") + '" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-emerald-700 text-white font-bold">Chamar no WhatsApp</a>' : "") +
      '<button type="button" onclick="portalCompanyLike(\'' + esc(rec.id) + '\')" class="px-4 py-2.5 rounded-xl ' + (liked ? "bg-terracotta-500 text-white" : "bg-sand-100 border border-sand-300") + ' font-bold">' + (liked ? "❤️ Curtido" : "🤍 Curtir") + "</button>" +
      '<button type="button" onclick="portalCompanyShare(\'' + esc(rec.id) + '\')" class="px-4 py-2.5 rounded-xl bg-sand-100 border border-sand-300 font-bold">Compartilhar</button>' +
      (stories.length ? '<button type="button" onclick="closeModal(\'company-profile-modal\');portalOpenAuthorStories(\'' + esc(pid) + '\')" class="px-4 py-2.5 rounded-xl bg-sand-100 border border-sand-300 font-bold">Ver stories</button>' : "") +
      (owner || state.isAdmin ? '<button type="button" onclick="closeModal(\'company-profile-modal\');portalOpenCompanyForm(\'' + esc(pid) + '\')" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white font-bold">Editar meu perfil</button>' : "") +
      "</div>" +
      (services.length ? '<div><h4 class="font-display font-extrabold text-sm text-charcoal-900 mb-2">Serviços e preços</h4><div class="space-y-1.5">' +
        services.map(function (x) { return '<div class="flex items-center justify-between gap-3 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2"><span class="font-semibold">' + esc(x.name) + '</span><strong class="text-terracotta-700">' + esc(x.price || "a combinar") + "</strong></div>"; }).join("") + "</div></div>" : "") +
      (gallery.length ? '<div><h4 class="font-display font-extrabold text-sm text-charcoal-900 mb-2">Galeria</h4><div class="grid grid-cols-3 gap-2">' +
        gallery.map(function (g) { return '<img loading="lazy" decoding="async" src="' + esc(g) + '" alt="Foto da empresa" class="w-full h-24 object-cover rounded-xl cursor-pointer portal-abrir-foto" title="Toque para abrir a foto" />'; }).join("") + "</div></div>" : "") +
      '<div><h4 class="font-display font-extrabold text-sm text-charcoal-900 mb-2">Publicações</h4>' +
      (ads.length || events.length
        ? '<div class="space-y-1.5">' +
          ads.map(function (a) { return '<button type="button" onclick="closeModal(\'company-profile-modal\');portalOpenAdFromProfile(\'' + esc(a.id) + '\')" class="w-full text-left bg-sand-50 border border-sand-200 rounded-xl px-3 py-2 font-semibold">📣 ' + esc(a.title) + " • " + esc(a.city || "") + "</button>"; }).join("") +
          events.map(function (ev) { return '<button type="button" onclick="closeModal(\'company-profile-modal\');portalOpenEventDetail(\'' + esc(ev.id) + '\')" class="w-full text-left bg-sand-50 border border-sand-200 rounded-xl px-3 py-2 font-semibold">📅 ' + esc(ev.title) + " • " + esc(ev.city || "") + "</button>"; }).join("") +
          "</div>"
        : '<p class="text-charcoal-800/70">Nenhuma publicação ativa ainda.</p>') +
      "</div></div>";
    openModal("company-profile-modal");
  };
  function init() {
    fillSelects();
    renderDirectorySection();
    try {
      var q = new URLSearchParams(location.search);
      var emp = q.get("empresa");
      if (emp) setTimeout(function () { window.portalOpenCompanyProfile(emp); }, 600);
    } catch (e) { }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

;

/* MENSALIDADES-19-12: evento R$89,90 por evento; taxi R$59,90/mes;
   socorro R$45,90/mes. Sem credito. Preco de verdade fica no servidor. */
(function(){
  var AREAS={evento:{label:"Evento",amount:89.90},taxi:{label:"Táxi/motorista",amount:59.90},socorro:{label:"Socorro",amount:45.90}};
  function me(){return (window.state&&state.currentParticipant)||null;}
  function pays(){return (window.state&&state.payments)||[];}
  function confirmed(area){var p=me();if(!p)return[];return pays().filter(function(x){return x.participantId===p.id&&x.area===area&&x.status==="confirmado";});}
  window.portalPaidUntil=function(area){var list=confirmed(area).map(function(x){return Number(x.paidUntil||0);}).filter(function(x){return x>Date.now();});return list.length?Math.max.apply(null,list):0;};
  window.portalEventPaymentAvailable=function(){return confirmed("evento").some(function(x){return !x.usedAt&&!x.eventId;});};
  function fmt(ts){return new Date(ts).toLocaleDateString("pt-BR");}
  window.portalRenderPaymentStatus=function(){
    var ev=document.getElementById("portal-status-evento"),tx=document.getElementById("portal-status-taxi"),so=document.getElementById("portal-status-socorro");
    if(ev)ev.textContent=window.portalEventPaymentAvailable()?"✅ Evento pago esperando cadastro.":(me()?"Nenhum evento pago esperando cadastro.":"Entre na conta pra pagar.");
    if(tx){var u=window.portalPaidUntil("taxi");tx.textContent=u?"✅ Mensalidade ativa até "+fmt(u)+".":"Mensalidade não ativa.";}
    if(so){var v=window.portalPaidUntil("socorro");so.textContent=v?"✅ Mensalidade ativa até "+fmt(v)+".":"Mensalidade não ativa.";}
  };
  window.portalPayArea=async function(area){
    var p=me();
    if(!p){if(window.openParticipantGate)openParticipantGate();showToast("Entre na conta pra pagar.","error");return;}
    if(window.portalIsCeo&&portalIsCeo(p)){showToast("Conta CEO/Equipe não paga.");return;}
    try{
      showToast("Abrindo pagamento seguro da InfinitePay...");
      var res=await fetch("https://mqiiveyopiljnknikdgn.supabase.co/functions/v1/portal-criar-cobranca",{method:"POST",headers:{"Content-Type":"application/json",apikey:"sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq",Authorization:"Bearer sb_publishable_deTuYFoZmpxjTC5_OWSslw_OXSCtdMq"},body:JSON.stringify({area:area,participantId:p.id,participantName:((p.firstName||"")+" "+(p.lastName||"")).trim(),city:p.city||state.selectedCity,email:p.email||"",phone:p.phoneDigits||""})});
      var data=await res.json().catch(function(){return{};});
      if(!res.ok||!data.url)throw new Error(data.error||"sem link");
      location.href=data.url;
    }catch(e){showToast("Não consegui abrir o pagamento agora. Tente de novo em instantes.","error");}
  };
  var prevCharge=window.portalChargePublicationCredits;
  window.portalChargePublicationCredits=function(type,label,refId){
    var p=me();
    if(state.isAdmin||(window.portalIsCeo&&portalIsCeo(p)))return{ok:true,exempt:true,cost:0};
    if(type==="evento"){
      var pay=confirmed("evento").find(function(x){return !x.usedAt&&!x.eventId;});
      if(!pay){showToast("Evento é R$ 89,90 por evento. Pague na parte de valores e volte pra cadastrar.","error");var el=document.getElementById("portal-valores-pagos");if(el)el.scrollIntoView({behavior:"smooth"});return{ok:false,cost:0,needsPayment:"evento"};}
      pay.usedAt=Date.now();pay.eventRef=refId||null;pay.updatedAt=Date.now();
      if(window.syncPaymentRecord)syncPaymentRecord(pay);if(window.saveState)saveState();window.portalRenderPaymentStatus();
      return{ok:true,cost:0,paymentId:pay.id};
    }
    if(type==="mobilidade"||type==="socorro"){
      var area=type==="mobilidade"?"taxi":"socorro";
      if(!window.portalPaidUntil(area)){showToast((area==="taxi"?"Táxi é R$ 59,90 por mês.":"Socorro é R$ 45,90 por mês.")+" Pague na parte de valores e volte pra cadastrar.","error");var el2=document.getElementById("portal-valores-pagos");if(el2)el2.scrollIntoView({behavior:"smooth"});return{ok:false,cost:0,needsPayment:area};}
      return{ok:true,cost:0,paidUntil:window.portalPaidUntil(area)};
    }
    return prevCharge?prevCharge(type,label,refId):{ok:true,exempt:true,cost:0};
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",window.portalRenderPaymentStatus);else window.portalRenderPaymentStatus();
  setInterval(window.portalRenderPaymentStatus,15000);
})();

;

/* IDEIAS-19-12: busca rapida, aberto agora, ofertas do dia,
   achei/perdi, carona, farmacia de plantao, onibus, aniversario
   com escolha, quadro de avisos com analise, livre hoje, doacao,
   bichos, cursos gratis, igreja, esporte e perfil em luto.
   Tudo no sistema de anuncios que ja existe (state.ads, sincroniza
   igual aos outros): categoria propria + diaADia.kind. Sem _type,
   porque anuncio com _type sai da lista de anuncios ao carregar.
   Gratis, 30 dias, renovacao gratis, sem credito. */
(function () {
  var KINDS = {
    oferta:   { cat: "Ofertas do dia",        badge: "🏷️ Oferta",        done: "Acabou",     doneBtn: "Acabou o estoque" },
    achei:    { cat: "Achei ou perdi",        badge: "🔎 Achei ou perdi", done: "Resolvido",  doneBtn: "Marcar resolvido" },
    carona:   { cat: "Carona entre cidades",  badge: "🚗 Carona",        done: "Lotada",     doneBtn: "Marcar lotada" },
    farmacia: { cat: "Farmácia de plantão",   badge: "💊 De plantão",    done: "Encerrado",  doneBtn: "Encerrar plantão" },
    onibus:   { cat: "Ônibus entre cidades",  badge: "🚌 Ônibus",        done: "Encerrada",  doneBtn: "Encerrar linha" },
    aviso:    { cat: "Quadro de avisos",      badge: "📌 Aviso",         done: "Encerrado",  doneBtn: "Encerrar aviso" },
    doacao:   { cat: "Doação",                badge: "🤲 Doação",        done: "Já doei",    doneBtn: "Já doei" },
    bicho:    { cat: "Bichos",                badge: "🐾 Bicho",         done: "Encontrado", doneBtn: "Marcar encontrado" }, /* ACHEI-PERDI-MEU-BICHO-19-12 */
    curso:    { cat: "Cursos e aulas grátis", badge: "🎓 Curso grátis",  done: "Encerrado",  doneBtn: "Encerrar curso" },
    igreja:   { cat: "Igreja e culto",        badge: "⛪ Igreja",        done: "Encerrado",  doneBtn: "Encerrar cadastro" },
    esporte:  { cat: "Esporte",               badge: "⚽ Esporte",       done: "Encerrado",  doneBtn: "Encerrar" },
    estrada:  { cat: "Tempo e estrada",       badge: "🌧️ Aviso de morador", done: "Encerrado", doneBtn: "Encerrar aviso" },
    indicacao:{ cat: "Indicação de filme, série e desenho", badge: "🎬 Indicação", done: "Encerrada", doneBtn: "Encerrar indicação" } /* INDICACAO-FILME-SERIE-19-12 */
  };
  var CATS = Object.keys(KINDS).map(function (k) { return KINDS[k].cat; });
  window.portalIsDiaADiaCategory = function (cat) { return CATS.indexOf(cat) >= 0; };
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v); }
  function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }
  function setVal(id, v) { var el = $(id); if (el) el.value = v == null ? "" : v; }
  function money(n) { return "R$ " + Number(n || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 }); }
  function hojeSP() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  }
  function fmtData(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
  function fimDoDia(iso) { var t = Date.parse(String(iso || "") + "T23:59:59-03:00"); return isNaN(t) ? 0 : t; }
  function kindOf(ad) {
    if (!ad) return "";
    if (ad.diaADia && KINDS[ad.diaADia.kind]) return ad.diaADia.kind;
    for (var k in KINDS) if (KINDS[k].cat === ad.category) return k;
    return "";
  }
  window.portalDiaKindOf = kindOf;
  /* QUADRO-AVISOS-SO-ADELLIA-19-12 + INDICACAO-FILME-SERIE-19-12 */
  function ehAdminOuCeo() {
    var p = state.currentParticipant;
    return Boolean(state.isAdmin || (p && (p.isCEO || p.role === "ceo_equipe")));
  }
  window.portalEhAdminOuCeo = ehAdminOuCeo;
  function avisoLiberado(ad) {
    if (!ad) return false;
    if (ad.quadroAprovadoPorAdmin) return true;
    if (ad.diaADia && ad.diaADia.publicadoPorAdmin) return true;
    if (ad.authorId === "admin" || ad.authorId === "ceo-adellia") return true;
    var autor = (state.participants || []).find(function (x) { return x.id === ad.authorId; });
    return Boolean(autor && (autor.isCEO || autor.role === "ceo_equipe"));
  }
  window.portalAvisoLiberado = avisoLiberado;
  /* QUADRO-SPEC-19-12: categorias e origem dela */
  var QUADRO_CATS = {
    agua: ["💧", "Falta de água"], luz: ["💡", "Falta de luz"],
    estrada: ["🛣️", "Estrada e interdição"], tempo: ["🌧️", "Tempo e chuva"],
    farmacia: ["💊", "Farmácia de plantão"], coleta: ["🗑️", "Coleta de lixo"],
    transporte: ["🚌", "Transporte entre cidades"], curso: ["🎓", "Curso gratuito"],
    igreja: ["⛪", "Horário de igreja"], servico: ["🏛️", "Serviço público"],
    achados: ["🔎", "Achados e perdidos"], doacao: ["🤲", "Doação"],
    outro: ["📌", "Outro aviso útil"]
  };
  var QUADRO_ORIGENS = {
    oficial: ["🏛️ Oficial", "#203A55", "#FFFFFF"],
    portal: ["📌 Portal", "#315B47", "#FFFFFF"],
    comunidade: ["👥 Comunidade", "#D9A13A", "#203A55"]
  };
  /* morador NUNCA aparece como oficial: origem oficial/portal so
     vale em aviso publicado/aprovado pela Adellia */
  function quadroOrigem(ad) {
    var d = (ad && ad.diaADia) || {};
    if (!avisoLiberado(ad)) return "comunidade";
    if (d.origem === "oficial" || d.origem === "portal") return d.origem;
    if (d.origem === "comunidade") return "comunidade";
    return "portal";
  }
  window.portalQuadroOrigem = quadroOrigem;
  window.portalQuadroPrazoSync = function () {
    var wrap = $("dd-aviso-validade-wrap");
    if (wrap) wrap.classList.toggle("hidden", val("dd-aviso-prazo") !== "personalizada");
  };
  window.portalQuadroResolver = function (id) {
    if (!ehAdminOuCeo()) { showToast("Só a Administradora marca aviso como resolvido.", "error"); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad || kindOf(ad) !== "aviso") return;
    if (!confirm("Marcar \"" + ad.title + "\" como resolvido? Ele sai do quadro e fica no histórico.")) return;
    ad.concludedStatus = "Resolvido";
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, "Resolvido pela Administradora");
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    saveState(); window.portalRenderDiaADia();
    showToast("Aviso resolvido e fora do quadro.");
  };
  function atualizarBotaoQuadro() {
    var btn = $("quadro-publicar-btn");
    if (!btn) return;
    btn.classList.remove("hidden");
    btn.textContent = ehAdminOuCeo() ? "Publicar aviso" : "ENVIAR AVISO PARA ANÁLISE";
    var boxPend = $("quadro-admin-pendentes");
    if (boxPend) {
      if (!ehAdminOuCeo()) { boxPend.innerHTML = ""; }
      else {
        var pendentes = (state.ads || []).filter(function (a) {
          return kindOf(a) === "aviso" && a.status === "pendente" && !a.concludedStatus;
        });
        boxPend.innerHTML = '<div class="rounded-2xl bg-white border border-sand-300 p-3 space-y-2">'
          + '<p class="text-xs font-extrabold" style="color:#203A55">✅ Aprovação da administração — avisos esperando análise (' + pendentes.length + ')</p>'
          + (pendentes.length ? pendentes.map(function (a) {
              var dd = a.diaADia || {};
              var cat = QUADRO_CATS[dd.categoria] || QUADRO_CATS.outro;
              return '<div class="flex flex-wrap items-center justify-between gap-2 border border-sand-200 rounded-xl p-2.5">'
                + '<span class="text-[11px]"><strong>' + esc(a.title) + '</strong> • ' + cat[0] + " " + esc(cat[1])
                + " • " + esc(a.city || "") + (a.photos && a.photos[0] ? " • 📷 com foto" : "")
                + (dd.documentoNome ? " • 📎 " + esc(dd.documentoNome) : "") + "</span>"
                + '<span class="flex gap-1.5">'
                + '<button type="button" onclick="portalQuadroAprovar(\'' + a.id + '\')" class="px-3 py-1.5 rounded-lg text-white text-[11px] font-extrabold" style="background:#315B47">Aprovar</button>'
                + '<button type="button" onclick="portalQuadroRecusar(\'' + a.id + '\')" class="px-3 py-1.5 rounded-lg text-white text-[11px] font-extrabold" style="background:#A94F36">Recusar</button>'
                + "</span></div>";
            }).join("")
            : '<p class="text-[11px] text-charcoal-800/70">Nenhum aviso esperando análise agora.</p>')
          + "</div>";
      }
    }
  }
  /* CADASTRAR-AVISO-19-12 */
  window.portalOpenAvisoCategoria = function (categoria) {
    window.portalOpenDiaForm("aviso");
    var sel = $("dd-aviso-categoria");
    if (sel && categoria) sel.value = categoria;
  };
  window.portalOpenAvisoFoto = function () {
    window.portalOpenDiaForm("aviso");
    setTimeout(function () {
      var foto = $("dd-photo");
      if (foto) { foto.scrollIntoView({ behavior: "smooth", block: "center" }); foto.focus(); }
    }, 350);
  };
  window.portalAvisoDivulgarSync = function () {
    var wrap = $("dd-aviso-cidades-wrap");
    if (wrap) wrap.classList.toggle("hidden", val("dd-aviso-divulgar") !== "outras");
  };
  var previewDocumento = null;
  window.portalAvisoDocumentoPreview = function (input) {
    previewDocumento = null;
    var nome = $("dd-aviso-documento-nome");
    var file = input && input.files && input.files[0];
    if (!file) { if (nome) nome.textContent = ""; return; }
    if (file.size > 2 * 1024 * 1024) {
      showToast("Documento muito grande. Envie um arquivo de até 2 MB.", "error");
      input.value = ""; if (nome) nome.textContent = ""; return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      previewDocumento = { nome: file.name, url: String(reader.result || "") };
      if (nome) nome.textContent = "Documento pronto pra enviar: " + file.name;
    };
    reader.readAsDataURL(file);
  };
  window.portalQuadroRecusar = function (id) {
    if (!ehAdminOuCeo()) { showToast("Só a Administradora recusa aviso do quadro.", "error"); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad || kindOf(ad) !== "aviso") return;
    if (!confirm("Recusar o aviso \"" + ad.title + "\"? Ele não aparece no quadro.")) return;
    ad.status = "rejeitado"; ad.quadroAprovadoPorAdmin = false;
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, "Recusado pela Administradora");
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    saveState(); window.portalRenderDiaADia();
    showToast("Aviso recusado e fora do quadro.");
  };
  window.portalQuadroAprovar = function (id) {
    if (!ehAdminOuCeo()) { showToast("Só a Administradora aprova aviso do quadro.", "error"); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad || kindOf(ad) !== "aviso") return;
    ad.status = "aprovado";
    ad.quadroAprovadoPorAdmin = true;
    if (ad.diaADia && !ad.diaADia.publicadoPorAdmin) ad.diaADia.origem = "comunidade";
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, "Aprovado pela Administradora pro quadro");
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    saveState(); window.portalRenderDiaADia();
    showToast("Aviso aprovado e no quadro!");
  };

  /* ---------- Aniversario: so dia e mes, ano nunca guardado ---------- */
  window.portalBirthdayFromDate = function (raw) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(raw || "").trim());
    if (!m) return null;
    var ano = Number(m[1]), mes = Number(m[2]), dia = Number(m[3]);
    var d = new Date(Date.UTC(ano, mes - 1, dia));
    if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null;
    var hoje = hojeSP().split("-").map(Number);
    if (ano > hoje[0] || (ano === hoje[0] && (mes > hoje[1] || (mes === hoje[1] && dia > hoje[2])))) return null;
    var idade = hoje[0] - ano - ((mes > hoje[1] || (mes === hoje[1] && dia > hoje[2])) ? 1 : 0);
    return { dayMonth: m[2] + "-" + m[3], adult: idade >= 18 };
  };

  /* ---------- Busca rapida + aberto agora ---------- */
  function scrollToId(id) { var el = $(id); if (el) el.scrollIntoView({ behavior: "smooth" }); }
  function setSearch(term) {
    var h = $("hero-search-input"), f = $("filter-ad-search"), c = $("company-filter-search");
    if (h) h.value = term; if (f) f.value = term; if (c) c.value = term;
    if (term && h) { try { h.dispatchEvent(new Event("input", { bubbles: true })); } catch (e) {} }
  }
  window.portalQuickSearch = function (kind) {
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      var on = b.getAttribute("data-quick") === kind;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("bg-terracotta-500", on);
      b.classList.toggle("text-white", on);
      b.classList.toggle("bg-white", !on);
    });
    if (kind === "salao") {
      setSearch("");
      var catSel = $("company-filter-category");
      if (catSel) catSel.value = "Cabeleireiros e barbeiros";
      var ft = $("company-free-today-only"); if (ft) ft.checked = true;
      if (typeof renderDirectorySection === "function") renderDirectorySection();
      scrollToId("guia-turismo");
      return;
    }
    if (["pizza", "lanche", "almoco", "sorvete", "cafe-manha", "padaria", "cafe-tarde", "farmacia", "diarista", "baba", "guincho", "borracheiro", "chaveiro", "marmita", "entrega", "conserto", "bolo", "frete"].indexOf(kind) >= 0) {
      setSearch({ pizza: "pizza", lanche: "lanche", almoco: "almoço", sorvete: "sorvete", "cafe-manha": "café da manhã", padaria: "padaria", "cafe-tarde": "café da tarde", farmacia: "farmácia", diarista: "diarista", baba: "babá", guincho: "guincho", borracheiro: "borracheiro", chaveiro: "chaveiro", marmita: "marmita", entrega: "entrega", conserto: "conserto", bolo: "bolo", frete: "frete" }[kind]);
      if (typeof renderAdsSection === "function") renderAdsSection();
      if (typeof renderDirectorySection === "function") renderDirectorySection();
      if (typeof renderFoodSection === "function") renderFoodSection();
      scrollToId(["pizza", "lanche", "almoco", "sorvete", "cafe-manha", "padaria", "cafe-tarde", "marmita", "bolo"].indexOf(kind) >= 0 ? "onde-comer" : (["guincho", "borracheiro", "chaveiro"].indexOf(kind) >= 0 ? "mobilidade-socorro" : "guia-turismo"));
      return;
    }
    setSearch(kind === "taxi" ? "táxi" : "");
    if (kind === "taxi") {
      if (typeof renderMobilityAndEmergency === "function") renderMobilityAndEmergency();
      scrollToId("mobilidade-socorro");
    } else if (kind === "emprego") {
      if (window.selectCategoryFilter) selectCategoryFilter("Empregos e vagas");
      scrollToId("categorias-classificados");
    } else if (kind === "aluguel") {
      if (window.portalRenderRentals) portalRenderRentals();
      scrollToId("alugar-imovel");
    }
  };
  window.portalQuickOpenNow = function (ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var chk = $("food-open-now-only");
    if (chk) chk.checked = true;
    if (typeof renderFoodSection === "function") renderFoodSection();
    scrollToId("onde-comer");
    return false;
  };

  /* ---------- Livre hoje (prestador que ja existe) ---------- */
  window.portalFreeTodayOnly = function () { var c = $("company-free-today-only"); return Boolean(c && c.checked); };
  window.portalIsFreeToday = function (rec) {
    var cp = (rec && rec.companyProfile) || {};
    return cp.freeTodayDate === hojeSP();
  };
  window.portalFreeTodayBadge = function (rec) {
    var mine = state.currentParticipant && rec && rec.participantId === state.currentParticipant.id;
    var livre = window.portalIsFreeToday(rec);
    var html = ((rec.companyProfile || {}).deliversRoca ? '<p class="text-[11px] font-extrabold text-emerald-700">🚜 Entrega na roça' + ((rec.companyProfile || {}).rocaWhere ? ': ' + esc((rec.companyProfile || {}).rocaWhere) : '') + '</p>' : "") + (livre ? '<p class="text-[11px] font-extrabold text-emerald-700">🟢 Livre hoje</p>' : "");
    if (mine) html += '<button type="button" onclick="portalToggleFreeToday()" class="px-3 py-1.5 rounded-xl ' +
      (livre ? "bg-emerald-600 text-white" : "bg-white border-2 border-emerald-600 text-emerald-700") +
      ' text-xs font-extrabold">' + (livre ? "Estou livre hoje ✓ (toque pra tirar)" : "Estou livre hoje") + "</button>";
    return html ? '<div class="flex flex-wrap items-center gap-2">' + html + "</div>" : "";
  };
  window.portalToggleFreeToday = function () {
    var p = state.currentParticipant;
    if (!p) { showToast("Entre na sua conta de prestador para marcar.", "error"); return; }
    if (!p.companyProfile) p.companyProfile = {};
    var hoje = hojeSP();
    p.companyProfile.freeTodayDate = p.companyProfile.freeTodayDate === hoje ? "" : hoje;
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (window.syncCompanyProfile) syncCompanyProfile(p);
    var rec = (window.portalCompanyProfilesAll || []).find(function (c) { return c.participantId === p.id; });
    if (rec) {
      if (!rec.companyProfile) rec.companyProfile = {};
      rec.companyProfile.freeTodayDate = p.companyProfile.freeTodayDate;
      rec.updatedAt = Date.now();
      if (typeof supabaseAds === "function") supabaseAds("POST", { id: rec.id, data: Object.assign({ _type: "company_profile" }, rec) });
    }
    if (typeof renderDirectorySection === "function") renderDirectorySection();
    showToast(p.companyProfile.freeTodayDate ? "Marcado: você está livre hoje. Amanhã sai sozinho." : "Tirado o livre hoje.");
  };

  /* ---------- Perfil em luto: so admin, a pedido da familia ---------- */
  window.portalAdminToggleLuto = function (id) {
    if (!state.isAdmin) { showToast("Só a administração marca perfil em luto.", "error"); return; }
    var p = (state.participants || []).find(function (u) { return u.id === id; });
    if (!p) return;
    var nome = ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "esta pessoa";
    if (!p.emLuto && !confirm("Marcar o perfil de " + nome + " em luto? Só faça isso depois de pedido da família. O perfil continua no Portal com a faixa Em luto, sai do ranking, o aniversário não aparece e ninguém entra na conta.")) return;
    if (p.emLuto && !confirm("Tirar o luto do perfil de " + nome + "?")) return;
    p.emLuto = !p.emLuto;
    p.emLutoAt = p.emLuto ? Date.now() : 0;
    if (p.emLuto) p.birthdayOptIn = false;
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
    if (typeof renderPublicRankings === "function") renderPublicRankings();
    window.portalRenderDiaADia();
    showToast(p.emLuto ? "Perfil em luto, com respeito à família." : "Luto tirado do perfil.");
  };
  function lutoBanner() {
    return '<div class="bg-charcoal-900 text-white text-center px-4 py-3 text-xs font-bold">🖤 Em luto — este perfil fica aqui em memória, com respeito à família.</div>';
  }
  var prevProfile = window.openPublicProfileModal;
  if (prevProfile) window.openPublicProfileModal = function (pid) {
    var r = prevProfile(pid);
    var p = (state.participants || []).find(function (u) { return u.id === pid; });
    var box = $("public-profile-content");
    if (p && p.emLuto && box && !box.querySelector("[data-luto]")) {
      var div = document.createElement("div");
      div.setAttribute("data-luto", "1");
      div.innerHTML = lutoBanner();
      box.insertBefore(div, box.firstChild);
    }
    return r;
  };
  var prevCompanyProfile = window.portalOpenCompanyProfile;
  if (prevCompanyProfile) window.portalOpenCompanyProfile = function (id, keep) {
    var r = prevCompanyProfile(id, keep);
    var rec = window.portalFindCompanyProfile ? portalFindCompanyProfile(id) : null;
    var p = rec ? (state.participants || []).find(function (u) { return u.id === rec.participantId; }) : null;
    var box = $("company-profile-body");
    if (p && p.emLuto && box && !box.querySelector("[data-luto]")) {
      var div = document.createElement("div");
      div.setAttribute("data-luto", "1");
      div.innerHTML = lutoBanner();
      box.insertBefore(div, box.firstChild);
    }
    return r;
  };

  /* ---------- Formulario ---------- */
  var TITLES = {
    oferta:   ["Publicar oferta", "Produto da oferta *", "Conte a oferta: marca, tamanho, condição... *"],
    achei:    ["Achei ou perdi", "O que você achou ou perdeu? *", "Conte como é, cor, marca e qualquer detalhe que ajude a reconhecer. *"],
    carona:   ["Oferecer carona", "Título da carona *", "Conte o ponto de saída, se passa por alguma cidade e o que mais ajudar. *"],
    farmacia: ["Plantão da farmácia", "Nome da farmácia *", "Endereço e qualquer aviso do plantão. *"],
    onibus:   ["Linha de ônibus", "Nome da empresa *", "Ponto de saída, paradas e qualquer aviso da linha. *"],
    aviso:    ["Cadastrar Aviso", "Título do aviso *", "Escreva o aviso com palavras simples. *"],
    doacao:   ["Doar um item", "O que você quer doar? *", "Conte como está o item e onde a pessoa retira. *"],
    bicho:    ["ACHEI, PERDI MEU BICHO!", "Nome do animal (se souber)", "Cor e características, e informações importantes que ajudem a reconhecer. *"],
    curso:    ["Curso ou aula grátis", "Nome do curso ou da aula *", "Conte o que vai aprender e pra quem é. *"],
    igreja:   ["Cadastrar igreja", "Nome da igreja *", "Endereço e qualquer aviso para quem vai pela primeira vez."],
    esporte:  ["Jogo, campeonato ou quadra", "Título *", "Conte como vai ser e quem pode participar. *"],
    estrada:  ["Avisar tempo e estrada", "Título do aviso *", "Conte o que você viu, com palavras simples. É aviso de morador, não oficial. *"],
    indicacao:["Me indique uma série, um filme, tudo", "Nome do filme, da série ou do desenho *", "Por que você indica? Conte sem contar o final. Não coloque link. *"]
  };
  var previewPhoto = ""; var previewPhotos = [];
  function fillCities(sel, selected) {
    if (!sel) return;
    var cidades = ((state.settings && state.settings.cities) || []).slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
    sel.innerHTML = cidades.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    sel.value = selected && cidades.indexOf(selected) >= 0 ? selected : state.selectedCity;
  }
  window.portalDiaCaronaValorSync = function () {
    var modo = val("dd-carona-valor-modo"), wrap = $("dd-carona-valor-wrap");
    if (wrap) wrap.classList.toggle("hidden", modo !== "valor");
  };
  window.portalDiaPhotoPreview = async function (input) {
    var files = input && input.files;
    previewPhoto = "";
    var box = $("dd-photo-preview");
    if (!files || !files.length) { if (box) { box.innerHTML = ""; box.classList.add("hidden"); } return; }
    var ehBicho = val("dd-kind") === "bicho";
    var data = await readFilesAsCompressedDataURLs(files, ehBicho ? 6 : 1);
    previewPhotos = data.filter(function (x) { return x && x.url; }).map(function (x) { return x.url; });
    if (previewPhotos[0]) {
      previewPhoto = previewPhotos[0];
      if (box) { box.innerHTML = previewPhotos.map(function (u) { return '<img loading="lazy" decoding="async" src="' + esc(u) + '" alt="Foto do animal" class="w-20 h-20 rounded-xl object-cover border border-sand-300 inline-block mr-2" />'; }).join(""); box.classList.remove("hidden"); }
    }
  };
  function empresaOuAdmin() {
    return state.isAdmin || (state.currentParticipant &&
      (state.currentParticipant.isCEO || (window.portalIsCompanyAccount && portalIsCompanyAccount(state.currentParticipant))));
  }
  window.portalOpenDiaForm = function (kind, editId) {
    /* QUADRO-SPEC-19-12: morador envia, fica pendente; so a
       Adellia publica direto no quadro. */
    if (!state.currentParticipant && !state.isAdmin) {
      showToast("Faça seu cadastro ou login para publicar.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    if ((kind === "farmacia" || kind === "onibus") && !empresaOuAdmin()) {
      showToast(kind === "farmacia"
        ? "Plantão só a própria farmácia ou a administração informa. Entre com a conta da empresa."
        : "Linha de ônibus só a empresa ou a administração cadastra. Entre com a conta da empresa.", "error");
      return;
    }
    var ad = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (ad) kind = kindOf(ad) || kind;
    if (ad && ad.concludedStatus) { showToast("Isso já foi encerrado e não edita mais. Se quiser, apague a publicação.", "error"); return; }
    if (ad && kindOf(ad) === "aviso" && !ehAdminOuCeo() &&
        !(state.currentParticipant && state.currentParticipant.id === ad.authorId)) {
      showToast("Aviso do quadro só a Administradora ou quem enviou edita.", "error"); return;
    }
    if (ad && !(state.isAdmin || (state.currentParticipant && state.currentParticipant.id === ad.authorId))) {
      showToast("Só quem publicou ou a administração pode editar.", "error"); return;
    }
    var d = (ad && ad.diaADia) || {};
    var t = TITLES[kind] || TITLES.oferta;
    setVal("dd-kind", kind);
    setVal("dd-edit-id", ad ? ad.id : "");
    $("dia-modal-title").textContent = ad ? "Editar: " + t[0] : t[0];
    var subtituloDia = $("dia-modal-subtitle");
    if (subtituloDia) subtituloDia.textContent = kind === "oferta" ? "Grátis. Vale 24 horas da publicação ou até acabar o estoque." : "Grátis.";
    $("dd-title-label").textContent = t[1];
    $("dd-desc-label").textContent = t[2];
    $("dd-submit-btn").textContent = ad ? "Salvar alterações" : (kind === "aviso" ? (ehAdminOuCeo() ? "Publicar aviso no quadro" : "ENVIAR AVISO PARA ANÁLISE") : kind === "indicacao" && !ehAdminOuCeo() ? "Enviar indicação pra aprovação" : "Publicar grátis");
    if (kind === "aviso") {
      var subQ = $("dia-modal-subtitle");
      if (subQ) subQ.textContent = ehAdminOuCeo()
        ? "Você publica direto no quadro. Escolha categoria, origem, cidades e prazo."
        : "Seu aviso vai pra aprovação da Administradora e só aparece depois. Origem: Comunidade, nunca oficial.";
    }
    if (kind === "bicho") window.portalBichoTipoSync();
    ["oferta", "achei", "carona", "farmacia", "onibus", "aviso", "bicho", "curso", "igreja", "esporte", "estrada", "indicacao"].forEach(function (k) {
      var el = $("dd-fields-" + k); if (el) el.classList.toggle("hidden", k !== kind);
    });
    var achei2 = $("dd-fields-achei2"); if (achei2) achei2.classList.toggle("hidden", kind !== "achei");
    var photoWrap = $("dd-photo-wrap"); if (photoWrap) photoWrap.classList.toggle("hidden", kind === "carona" || kind === "indicacao");
    setVal("dd-title", ad ? ad.title : "");
    setVal("dd-description", ad ? ad.description : "");
    setVal("dd-bairro", d.bairro || (ad && ad.authorNeighborhood) || "");
    var p = state.currentParticipant;
    setVal("dd-whatsapp", (ad && ad.protectedPhone) || (p ? p.whatsapp || "" : ""));
    setVal("dd-oferta-preco", d.preco != null ? d.preco : (ad && ad.price ? ad.price : ""));
    setVal("dd-achei-tipo", d.tipo || "achei");
    setVal("dd-achei-onde", d.onde || "");
    setVal("dd-achei-quando", d.quando || hojeSP());
    fillCities($("dd-carona-de"), d.de || state.selectedCity);
    fillCities($("dd-carona-para"), d.para || state.selectedCity);
    setVal("dd-carona-dia", d.dia || hojeSP());
    setVal("dd-carona-hora", d.hora || "");
    setVal("dd-carona-lugares", d.lugares || "");
    setVal("dd-carona-valor-modo", d.valorModo || "gratis");
    setVal("dd-carona-valor", d.valor || "");
    window.portalDiaCaronaValorSync();
    setVal("dd-farmacia-inicio", d.inicio || "");
    setVal("dd-farmacia-fim", d.fim || "");
    fillCities($("dd-onibus-de"), d.de || state.selectedCity);
    fillCities($("dd-onibus-para"), d.para || state.selectedCity);
    setVal("dd-onibus-dias", d.dias || "");
    setVal("dd-onibus-horarios", d.horarios || "");
    setVal("dd-aviso-validade", d.validade || "");
    /* QUADRO-SPEC-19-12: campos do aviso */
    setVal("dd-aviso-categoria", d.categoria || "outro");
    setVal("dd-aviso-origem", ehAdminOuCeo() ? (d.origem || "portal") : "comunidade");
    var selOrigem = $("dd-aviso-origem");
    if (selOrigem) selOrigem.disabled = !ehAdminOuCeo();
    var notaOrigem = $("dd-aviso-origem-nota");
    if (notaOrigem) notaOrigem.classList.toggle("hidden", ehAdminOuCeo());
    setVal("dd-aviso-fonte", d.fonte || "");
    fillCities($("dd-aviso-cidade"), d.cidadeAviso || (ad && ad.city) || state.selectedCity);
    setVal("dd-aviso-inicio", d.inicio || "");
    setVal("dd-aviso-prazo", d.prazo || "7d");
    window.portalQuadroPrazoSync();
    setVal("dd-aviso-link", d.linkOficial || "");
    setVal("dd-aviso-contato-autoriza", d.contatoAutorizado ? "sim" : "nao");
    setVal("dd-aviso-divulgar", d.divulgar || ((d.cidades && d.cidades.length) ? "outras" : "minha"));
    var confAviso = $("dd-aviso-confirma"); if (confAviso) confAviso.checked = Boolean(ad);
    previewDocumento = d.documentoUrl ? { nome: d.documentoNome || "documento", url: d.documentoUrl } : null;
    var docInput = $("dd-aviso-documento"); if (docInput) docInput.value = "";
    var docNome = $("dd-aviso-documento-nome");
    if (docNome) docNome.textContent = previewDocumento ? "Documento já enviado: " + previewDocumento.nome : "";
    var rotuloFoto = $("dd-photo-label");
    if (rotuloFoto) rotuloFoto.textContent = kind === "aviso" ? "📷 Enviar foto do aviso (se quiser)" : "Foto (se quiser)";
    window.portalAvisoDivulgarSync();
    var boxCidades = $("dd-aviso-cidades");
    if (boxCidades) {
      var extras = (ad && ad.serviceCities) || d.cidades || [];
      var todasCidades = ((state.settings && state.settings.cities) || []).slice()
        .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
      boxCidades.innerHTML = todasCidades.map(function (c) {
        return '<label class="flex items-center gap-1.5 text-[11px] font-bold"><input autocomplete="off" type="checkbox" class="dd-aviso-cidade-extra" value="' +
          esc(c) + '"' + (extras.indexOf(c) >= 0 ? " checked" : "") + " />" + esc(c) + "</label>";
      }).join("");
    }
    setVal("dd-indicacao-tipo", d.tipo || "serie");
    setVal("dd-indicacao-para", d.paraQuem || "familia");
    setVal("dd-indicacao-onde-modo", d.ondeModo || "nao-sei");
    setVal("dd-indicacao-onde-nome", d.ondeNome || "");
    var confInd = $("dd-indicacao-confirmado"); if (confInd) confInd.checked = Boolean(d.ondeConfirmado);
    setVal("dd-bicho-tipo", d.tipo || window.portalBichoTipoInicial || "perdi");
    window.portalBichoTipoInicial = "";
    setVal("dd-bicho-especie", d.especie || "cachorro");
    setVal("dd-bicho-raca", d.raca || "");
    setVal("dd-bicho-sexo", d.sexo || "");
    setVal("dd-bicho-porte", d.porte || "medio");
    fillCities($("dd-bicho-cidade"), d.cidadeBicho || (ad && ad.city) || state.selectedCity);
    setVal("dd-bicho-quando", d.quando || (ad ? "" : hojeSP()));
    setVal("dd-bicho-local", d.local || "");
    setVal("dd-bicho-estado", d.estado || "");
    setVal("dd-bicho-responsavel", d.responsavel || (p ? ((p.firstName || "") + " " + (p.lastName || "")).trim() : ""));
    var autZap = $("dd-bicho-autoriza-whatsapp"); if (autZap) autZap.checked = d.whatsappAutorizado !== false;
    window.portalBichoTipoSync();
    setVal("dd-curso-tipo", d.tipo || "curso");
    setVal("dd-curso-quem", d.quem || "");
    setVal("dd-curso-onde", d.onde || "cidade");
    setVal("dd-curso-dia", d.dia || "");
    setVal("dd-curso-hora", d.hora || "");
    setVal("dd-curso-vagas", d.vagas || "");
    var gratis = $("dd-curso-gratis"); if (gratis) gratis.checked = Boolean(ad);
    setVal("dd-igreja-horarios", d.horarios || "");
    setVal("dd-esporte-tipo", d.tipo || "jogo");
    setVal("dd-esporte-lugar", d.lugar || "");
    setVal("dd-esporte-dia", d.dia || "");
    setVal("dd-esporte-hora", d.hora || "");
    setVal("dd-esporte-times", d.times || "");
    var foto = $("dd-photo"); if (foto) { foto.value = ""; foto.multiple = kind === "bicho"; }
    previewPhoto = ""; previewPhotos = [];
    var box = $("dd-photo-preview");
    if (box) {
      box.innerHTML = ad && ad.photos && ad.photos[0]
        ? '<img loading="lazy" decoding="async" src="' + esc(ad.photos[0]) + '" alt="Foto atual" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />' : "";
      box.classList.toggle("hidden", !(ad && ad.photos && ad.photos[0]));
    }
    closeModal("participant-dashboard-modal");
    openModal("dia-modal");
  };

  /* ACHEI-PERDI-MEU-BICHO-19-12 */
  window.portalOpenBichoForm = function (tipo) {
    window.portalBichoTipoInicial = tipo || "perdi";
    window.portalOpenDiaForm("bicho");
  };
  window.portalBichoTipoSync = function () {
    if (val("dd-kind") !== "bicho") return;
    var tipo = val("dd-bicho-tipo") || "perdi";
    var perdi = tipo === "perdi", achei = tipo === "achei";
    var set = function (id, txt) { var el = $(id); if (el) el.textContent = txt; };
    set("dd-bicho-cidade-label", perdi ? "Cidade onde desapareceu *" : achei ? "Cidade onde foi encontrado *" : "Cidade do animal *");
    set("dd-bicho-quando-label", perdi ? "Data em que desapareceu *" : achei ? "Data em que encontrou *" : "Data (se tiver)");
    set("dd-bicho-local-label", perdi ? "Local aproximado onde foi visto por último" : "Local aproximado onde encontrou");
    set("dd-bicho-responsavel-label", achei ? "Nome de quem encontrou *" : "Nome do responsável *");
    set("dd-title-label", perdi ? "Nome do animal *" : "Nome do animal (se souber)");
    set("dd-desc-label", perdi ? "Cor, características e informações importantes *" : "Cor, características e informações adicionais *");
    var est = $("dd-bicho-estado-wrap"); if (est) est.classList.toggle("hidden", !achei);
    var btn = $("dd-submit-btn");
    if (btn && !val("dd-edit-id")) btn.textContent = perdi ? "PUBLICAR ANIMAL PERDIDO" : achei ? "PUBLICAR ANIMAL ENCONTRADO" : "Publicar adoção grátis";
    var sub = $("dia-modal-subtitle");
    if (sub) sub.textContent = "Grátis. Seu melhor amigo pode estar mais perto do que você imagina. Vamos ajudar a encontrá-lo!";
  };
  window.portalBichoConclude = function (id, status) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad || kindOf(ad) !== "bicho") return;
    if (!window.portalPodeApagarAd(ad)) { showToast("Só quem publicou ou a administração pode fazer isso.", "error"); return; }
    if (!confirm("Marcar \"" + ad.title + "\" como " + status.toLowerCase() + "? Ele sai da lista de animais perdidos e encontrados.")) return;
    ad.concludedStatus = status;
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, status);
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    window.portalRenderDiaADia();
    if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
    showToast(status === "Voltou pra casa" ? "Que notícia boa! Animal de volta em casa. 🐾" : "Pronto: " + status.toLowerCase() + ".");
  };
  window.portalSubmitDia = async function (e) {
    e.preventDefault();
    if (e.target.dataset.portalPosting) return;
    e.target.dataset.portalPosting = "1";
    try { await submitDia(); } finally { delete e.target.dataset.portalPosting; }
  };
  async function submitDia() {
    var p = state.currentParticipant;
    if (!p && !state.isAdmin) { showToast("Faça seu cadastro ou login para publicar.", "error"); return; }
    var kind = val("dd-kind") || "oferta";
    var cfg = KINDS[kind];
    if (!cfg) return;
    /* QUADRO-SPEC-19-12: morador envia pendente, Adellia direto */
    if ((kind === "farmacia" || kind === "onibus") && !empresaOuAdmin()) {
      showToast("Isso só a empresa ou a administração publica.", "error"); return;
    }
    var editId = val("dd-edit-id");
    var existing = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (existing && existing.concludedStatus) { showToast("Isso já foi encerrado e não edita mais.", "error"); return; }
    var title = val("dd-title"), description = val("dd-description");
    if (kind === "bicho" && !title && val("dd-bicho-tipo") !== "perdi") {
      var espAuto = { cachorro: "Cachorro", gato: "Gato", passaro: "Pássaro", outro: "Animal" }[val("dd-bicho-especie")] || "Animal";
      title = espAuto + (val("dd-bicho-tipo") === "achei" ? " encontrado" : " para adoção");
    }
    var bairro = val("dd-bairro"), whatsapp = val("dd-whatsapp");
    if (!title) { showToast("Coloque o título.", "error"); $("dd-title").focus(); return; }
    if (!description && kind !== "igreja") { showToast("Conte mais na descrição.", "error"); $("dd-description").focus(); return; }
    var zapOpcional = kind === "aviso" || kind === "igreja" || kind === "estrada" || kind === "indicacao";
    if (!zapOpcional && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Informe o WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error"); $("dd-whatsapp").focus(); return;
    }
    if (zapOpcional && whatsapp && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Confira o WhatsApp ou deixe o campo vazio.", "error"); $("dd-whatsapp").focus(); return;
    }
    var d = { kind: kind, bairro: bairro };
    var city = state.selectedCity, serviceCities = [], price = 0, priceMode = "Grátis";
    var expiresAt = Date.now() + 30 * 864e5;
    if (kind === "oferta") {
      d.preco = val("dd-oferta-preco") === "" ? null : Number(val("dd-oferta-preco"));
      /* OFERTA-DIA-24H-19-12: 24h da publicacao; editar nao renova. */
      var inicioOferta = existing && Number(existing.createdAt) ? Number(existing.createdAt) : Date.now();
      d.valeAte = inicioOferta + 864e5;
      price = d.preco || 0; priceMode = d.preco ? "Preço fixo" : "A combinar";
      expiresAt = d.valeAte;
    } else if (kind === "achei") {
      d.tipo = val("dd-achei-tipo") || "achei";
      d.onde = val("dd-achei-onde"); d.quando = val("dd-achei-quando");
      if (!d.onde) { showToast("Informe onde foi, bairro ou lugar.", "error"); return; }
      if (!d.quando) { showToast("Informe quando foi.", "error"); return; }
    } else if (kind === "carona") {
      d.de = val("dd-carona-de"); d.para = val("dd-carona-para");
      d.dia = val("dd-carona-dia"); d.hora = val("dd-carona-hora");
      d.lugares = Number(val("dd-carona-lugares") || 0);
      d.valorModo = val("dd-carona-valor-modo") || "gratis";
      d.valor = d.valorModo === "valor" ? Number(val("dd-carona-valor") || 0) : 0;
      if (!d.de || !d.para) { showToast("Informe de onde sai e para onde vai.", "error"); return; }
      if (d.de === d.para) { showToast("A carona é entre cidades: saída e chegada precisam ser diferentes.", "error"); return; }
      if (!d.dia || !d.hora) { showToast("Informe o dia e a hora que sai.", "error"); return; }
      if (d.dia < hojeSP()) { showToast("O dia já passou. Escolha um dia de hoje em diante.", "error"); return; }
      if (!(d.lugares >= 1)) { showToast("Informe quantos lugares livres tem.", "error"); return; }
      if (d.valorModo === "valor" && !(d.valor > 0)) { showToast("Informe o valor por pessoa ou escolha grátis/a combinar.", "error"); return; }
      city = d.de; serviceCities = [d.para];
      price = d.valor || 0; priceMode = d.valorModo === "valor" ? "Preço fixo" : d.valorModo === "gratis" ? "Grátis" : "A combinar";
      expiresAt = fimDoDia(d.dia);
    } else if (kind === "farmacia") {
      d.inicio = val("dd-farmacia-inicio"); d.fim = val("dd-farmacia-fim");
      if (!d.inicio || !d.fim) { showToast("Informe quando o plantão começa e termina.", "error"); return; }
      if (Date.parse(d.fim) <= Date.parse(d.inicio)) { showToast("O fim do plantão precisa ser depois do começo.", "error"); return; }
      expiresAt = Date.parse(d.fim);
    } else if (kind === "onibus") {
      d.de = val("dd-onibus-de"); d.para = val("dd-onibus-para");
      d.dias = val("dd-onibus-dias"); d.horarios = val("dd-onibus-horarios");
      if (!d.de || !d.para || d.de === d.para) { showToast("Informe a cidade de saída e a de chegada, diferentes.", "error"); return; }
      if (!d.dias || !d.horarios) { showToast("Informe os dias e os horários do ônibus.", "error"); return; }
      city = d.de; serviceCities = [d.para];
    } else if (kind === "aviso") {
      /* QUADRO-SPEC-19-12 */
      d.categoria = val("dd-aviso-categoria") || "outro";
      if (!QUADRO_CATS[d.categoria]) d.categoria = "outro";
      d.origem = ehAdminOuCeo() ? (val("dd-aviso-origem") || "portal") : "comunidade";
      if (["oficial", "portal", "comunidade"].indexOf(d.origem) < 0) d.origem = "comunidade";
      d.fonte = val("dd-aviso-fonte");
      if (!d.fonte) { showToast("Informe quem enviou ou a fonte do aviso.", "error"); $("dd-aviso-fonte").focus(); return; }
      d.cidadeAviso = val("dd-aviso-cidade") || state.selectedCity;
      city = d.cidadeAviso;
      d.linkOficial = val("dd-aviso-link");
      if (d.linkOficial && !/^https:\/\//i.test(d.linkOficial)) {
        showToast("O link oficial precisa começar com https:// — confira ou deixe vazio.", "error");
        $("dd-aviso-link").focus(); return;
      }
      d.documentoNome = previewDocumento ? previewDocumento.nome : "";
      d.documentoUrl = previewDocumento ? previewDocumento.url : "";
      d.contatoAutorizado = val("dd-aviso-contato-autoriza") === "sim";
      if (d.contatoAutorizado && !window.portalValidWhatsApp(whatsapp)) {
        showToast("Você autorizou mostrar o contato: informe seu WhatsApp com DDD, ou marque Não.", "error");
        $("dd-whatsapp").focus(); return;
      }
      if (!d.contatoAutorizado) whatsapp = "";
      d.divulgar = val("dd-aviso-divulgar") || "minha";
      if (["minha", "outras", "todas"].indexOf(d.divulgar) < 0) d.divulgar = "minha";
      if (d.divulgar === "todas") {
        d.cidades = ((state.settings && state.settings.cities) || [])
          .filter(function (c) { return c !== city; });
      } else if (d.divulgar === "outras") {
        d.cidades = Array.prototype.map.call(
            document.querySelectorAll(".dd-aviso-cidade-extra:checked"),
            function (c) { return c.value; }).filter(function (c) { return c !== city; });
        if (!d.cidades.length) {
          showToast("Escolha as outras cidades ou mude pra Só na minha cidade.", "error");
          return;
        }
      } else {
        d.cidades = [];
      }
      serviceCities = d.cidades.slice();
      if (!($("dd-aviso-confirma") && $("dd-aviso-confirma").checked)) {
        showToast("Marque a confirmação de que as informações são verdadeiras e vão pra análise.", "error");
        $("dd-aviso-confirma").focus(); return;
      }
      d.confirmouVerdade = true;
      d.inicio = val("dd-aviso-inicio");
      if (!d.inicio || isNaN(Date.parse(d.inicio))) {
        showToast("Informe quando o aviso começa.", "error"); $("dd-aviso-inicio").focus(); return;
      }
      d.prazo = val("dd-aviso-prazo") || "7d";
      var prazosMs = { "24h": 864e5, "48h": 2 * 864e5, "7d": 7 * 864e5, "15d": 15 * 864e5, "30d": 30 * 864e5 };
      if (d.prazo === "personalizada") {
        d.validade = val("dd-aviso-validade");
        if (!d.validade) { showToast("Informe até quando o aviso vale.", "error"); return; }
        if (d.validade < hojeSP()) { showToast("A validade já passou. Escolha um dia de hoje em diante.", "error"); return; }
        if (fimDoDia(d.validade) > Date.now() + 31 * 864e5) { showToast("O aviso vale no máximo 30 dias.", "error"); return; }
        expiresAt = fimDoDia(d.validade);
      } else {
        if (!prazosMs[d.prazo]) d.prazo = "7d";
        expiresAt = Math.max(Date.parse(d.inicio), Date.now()) + prazosMs[d.prazo];
        d.validade = new Date(expiresAt).toISOString().slice(0, 10);
      }
      if (/rio hoje|fila do caixa|fila caixa/i.test(title + " " + description)) {
        d.validade = hojeSP(); d.prazo = "24h"; expiresAt = fimDoDia(d.validade);
      }
      /* proibidos do quadro (lista da Adellia) */
      if (/pol[ií]cia|policial|acidente|morte|morreu|cad[aá]ver|viol[eê]ncia|agress[aã]o|briga|crime|roubo|assalto|boato|vaquinha|foto chocante|conte[uú]do sexual/i
          .test(title + " " + description)) {
        showToast("Isso não entra no quadro de avisos: sem notícia policial, acidente, morte, violência, crime, boato ou vaquinha. O quadro é só aviso útil da cidade.", "error");
        return;
      }
    } else if (kind === "indicacao") {
      d.tipo = val("dd-indicacao-tipo") || "serie";
      d.paraQuem = val("dd-indicacao-para") || "familia";
      d.ondeModo = val("dd-indicacao-onde-modo") || "nao-sei";
      d.ondeNome = val("dd-indicacao-onde-nome");
      d.ondeConfirmado = Boolean($("dd-indicacao-confirmado") && $("dd-indicacao-confirmado").checked);
      if (["serie", "filme", "desenho"].indexOf(d.tipo) < 0) d.tipo = "serie";
      if (/https?:\/\/|www\.|\.com\b|\.net\b|\.org\b|t\.me\/|wa\.me\/|bit\.ly|link/i.test(title + " " + description + " " + d.ondeNome)) {
        showToast("Sem link aqui, tá? Indicação é só o nome e onde passa oficialmente, nada de link pirata.", "error"); return;
      }
      if (d.ondeModo !== "nao-sei" && !d.ondeNome) {
        showToast("Escreva o nome do canal, cinema ou aplicativo, ou escolha Não sei onde passa.", "error"); return;
      }
      if (d.ondeModo !== "nao-sei" && !d.ondeConfirmado) {
        showToast("Marque a caixinha confirmando onde passa, ou escolha Não sei onde passa.", "error"); return;
      }
      if (!d.ondeConfirmado) { d.ondeModo = "nao-sei"; d.ondeNome = ""; }
    } else if (kind === "bicho") {
      d.tipo = val("dd-bicho-tipo") || "perdi";
      d.especie = val("dd-bicho-especie") || "cachorro";
      d.raca = val("dd-bicho-raca"); d.sexo = val("dd-bicho-sexo");
      d.porte = val("dd-bicho-porte") || "medio";
      d.cidadeBicho = val("dd-bicho-cidade") || state.selectedCity;
      d.quando = val("dd-bicho-quando");
      d.local = val("dd-bicho-local"); d.estado = val("dd-bicho-estado");
      d.responsavel = val("dd-bicho-responsavel");
      d.whatsappAutorizado = Boolean($("dd-bicho-autoriza-whatsapp") && $("dd-bicho-autoriza-whatsapp").checked);
      if (!d.responsavel) { showToast(d.tipo === "achei" ? "Informe o nome de quem encontrou." : "Informe o nome do responsável.", "error"); $("dd-bicho-responsavel").focus(); return; }
      if (d.tipo !== "adocao" && !d.quando) { showToast(d.tipo === "perdi" ? "Informe a data em que desapareceu." : "Informe a data em que encontrou.", "error"); return; }
      if (d.quando && d.quando > hojeSP()) { showToast("A data não pode ser no futuro.", "error"); return; }
      city = d.cidadeBicho;
    } else if (kind === "curso") {
      d.tipo = val("dd-curso-tipo") || "curso";
      d.quem = val("dd-curso-quem"); d.onde = val("dd-curso-onde") || "cidade";
      d.dia = val("dd-curso-dia"); d.hora = val("dd-curso-hora");
      d.vagas = val("dd-curso-vagas") === "" ? null : Number(val("dd-curso-vagas"));
      if (!d.quem) { showToast("Informe quem dá o curso.", "error"); return; }
      if (!d.dia || !d.hora) { showToast("Informe o dia e a hora do curso.", "error"); return; }
      if (d.dia < hojeSP()) { showToast("O dia já passou. Escolha um dia de hoje em diante.", "error"); return; }
      if (!($("dd-curso-gratis") && $("dd-curso-gratis").checked)) {
        showToast("Aqui só entra curso grátis de verdade. Marque a confirmação se for grátis.", "error"); return;
      }
      expiresAt = fimDoDia(d.dia);
    } else if (kind === "igreja") {
      d.horarios = val("dd-igreja-horarios");
      if (!d.horarios) { showToast("Informe os dias e horários de missa ou culto.", "error"); return; }
    } else if (kind === "estrada") {
      d.tipo = val("dd-estrada-tipo") || "chuva";
      d.onde = val("dd-estrada-onde");
      d.horas = Number(val("dd-estrada-horas") || 3);
      if (!d.onde) { showToast("Informe onde é: lugar, trecho ou comunidade.", "error"); return; }
      if ([3, 6, 12, 24].indexOf(d.horas) < 0) d.horas = 3;
      expiresAt = Date.now() + d.horas * 3600e3;
    } else if (kind === "esporte") {
      d.tipo = val("dd-esporte-tipo") || "jogo";
      d.lugar = val("dd-esporte-lugar"); d.dia = val("dd-esporte-dia"); d.hora = val("dd-esporte-hora");
      d.times = val("dd-esporte-times");
      if (!d.lugar) { showToast("Informe o lugar.", "error"); return; }
      if (!d.dia || !d.hora) { showToast("Informe o dia e a hora.", "error"); return; }
      if (d.dia < hojeSP()) { showToast("O dia já passou. Escolha um dia de hoje em diante.", "error"); return; }
      if (d.tipo !== "quadra" && !d.times) { showToast("Informe os times do jogo ou campeonato.", "error"); return; }
      expiresAt = fimDoDia(d.dia);
    }
    var photos = previewPhotos.length ? previewPhotos.slice() : (previewPhoto ? [previewPhoto] : []);
    if (!photos.length && existing && existing.photos && existing.photos.length) photos = existing.photos.slice();
    var authorId = p ? p.id : "admin";
    var authorName = p ? (p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) : "Administração do Portal";
    if (!existing) {
      var dup = (state.ads || []).find(function (a) {
        return a.authorId === authorId && kindOf(a) === kind && !a.concludedStatus &&
          !(typeof isAdExpired === "function" && isAdExpired(a)) &&
          normalizeSearchText(a.title) === normalizeSearchText(title);
      });
      if (dup) { showToast("Você já tem uma publicação ativa com esse título aqui. Edite a que já existe.", "error"); return; }
    }
    var specific = {};
    if (bairro) specific["Bairro"] = bairro;
    if (kind === "aviso") d.publicadoPorAdmin = ehAdminOuCeo();
    var status = (kind === "aviso" || kind === "indicacao") && !ehAdminOuCeo() ? "pendente" : "aprovado";
    if (existing) {
      if (!(state.isAdmin || existing.authorId === authorId)) { showToast("Só quem publicou ou a administração pode editar.", "error"); return; }
      Object.assign(existing, {
        title: title, description: description, price: price, priceMode: priceMode,
        condition: "Não aplicável", city: city, originCity: city,
        serviceCities: serviceCities, reachAuthorized: serviceCities.length > 0,
        authorName: authorName, authorNeighborhood: bairro, protectedPhone: whatsapp,
        diaADia: d, specificFields: specific,
        specificInfo: typeof composeSpecificInfo === "function" ? composeSpecificInfo(specific, "") : "",
        photos: photos, expiresAt: expiresAt, duration: "30",
        status: (kind === "aviso" || kind === "indicacao") && !ehAdminOuCeo() ? "pendente" : (kind === "aviso" || kind === "indicacao" ? "aprovado" : existing.status),
        updatedAt: Date.now()
      });
      if (window.portalAdHistory) portalAdHistory(existing, "Editado");
      if (typeof syncAdToSupabase === "function") syncAdToSupabase(existing);
      saveState(); closeModal("dia-modal"); window.portalRenderDiaADia();
      if (kind === "aviso") existing.quadroAprovadoPorAdmin = ehAdminOuCeo();
      showToast(kind === "indicacao" && !ehAdminOuCeo() ? "Indicação editada e enviada pra aprovação de novo." : "Publicação atualizada!");
      return;
    }
    var ad = {
      id: "ad-" + Date.now(), authorId: authorId, authorName: authorName,
      authorNeighborhood: bairro, authorAvatarUrl: p ? p.avatarUrl || "" : "",
      protectedPhone: whatsapp, city: city, originCity: city,
      serviceCities: serviceCities, reachAuthorized: serviceCities.length > 0,
      category: cfg.cat, title: title, description: description,
      priceMode: priceMode, price: price, condition: "Não aplicável",
      specificFields: specific,
      specificInfo: typeof composeSpecificInfo === "function" ? composeSpecificInfo(specific, "") : "",
      diaADia: d, duration: "30", expiresAt: expiresAt,
      videoUrl: "", photos: photos, views: 0, likes: [], comments: [],
      status: status, quadroAprovadoPorAdmin: kind === "aviso" && ehAdminOuCeo(), creditsPaid: 0, paymentStatus: "isento",
      history: [{ at: Date.now(), action: status === "pendente" ? "Enviado pra análise" : "Publicado", by: authorName }],
      createdAt: Date.now()
    };
    state.ads.unshift(ad);
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    if (p && status === "aprovado" && typeof awardLegitimateXP === "function" && state.settings.xpRules)
      awardLegitimateXP(p, state.settings.xpRules.approvedAd, "Publicação aprovada");
    saveState();
    if (p && window.syncParticipantRecord) syncParticipantRecord(p);
    closeModal("dia-modal"); window.portalRenderDiaADia();
    showToast(status === "pendente"
      ? (kind === "aviso" ? "Seu aviso foi enviado para análise. Você poderá acompanhar a situação pela sua conta."
                          : "Indicação enviada! Ela aparece depois que a administração aprovar.")
      : kind === "aviso" ? "Aviso publicado no quadro!"
      : "Publicado grátis em " + city + "!");
  }

  window.portalDiaContact = function (id) {
    if (!state.currentParticipant) {
      showToast("Faça seu cadastro ou login antes de chamar no WhatsApp.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (kindOf(ad) === "bicho" && ad.diaADia && ad.diaADia.whatsappAutorizado === false) {
      showToast("Quem publicou não autorizou mostrar o WhatsApp neste anúncio.", "error"); return;
    }
    var owner = (state.participants || []).find(function (x) { return x.id === ad.authorId; });
    var phone = String((owner && owner.whatsapp) || ad.protectedPhone || "").replace(/\D/g, "");
    if (!phone) { showToast("Contato indisponível no momento.", "error"); return; }
    if (!phone.startsWith("55")) phone = "55" + phone;
    var kind = kindOf(ad);
    var msg = "Olá! Vim pelo Portal BR-367. Vi \"" + ad.title + "\" em " + (ad.city || "") + ".";
    if (kind === "carona") msg = "Olá! Vim pelo Portal BR-367. Vi sua carona de " + ad.diaADia.de + " para " + ad.diaADia.para + " e quero combinar.";
    if (kind === "curso") msg = "Olá! Vim pelo Portal BR-367. Quero me inscrever no curso grátis \"" + ad.title + "\".";
    if (kind === "doacao") msg = "Olá! Vim pelo Portal BR-367. Vi sua doação \"" + ad.title + "\" e tenho interesse.";
    if (kind === "bicho") msg = "Olá! Vim pelo Portal BR-367, da área ACHEI, PERDI MEU BICHO. Vi o anúncio \"" + ad.title + "\" em " + (ad.city || "") + " e quero ajudar.";
    try { pushNotification("Novo interessado", "Interesse em \"" + ad.title + "\"", state.currentParticipant.firstName + " chamou no WhatsApp.", ad.authorId); } catch (e) {}
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  };
  window.portalDiaConclude = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (kindOf(ad) === "aviso" && !ehAdminOuCeo()) {
      showToast("Aviso do quadro só a Administradora encerra ou marca resolvido.", "error"); return;
    }
    if (!window.portalPodeApagarAd(ad)) {
      showToast("Só quem publicou ou a administração pode fazer isso.", "error"); return;
    }
    var cfg = KINDS[kindOf(ad)];
    var ehOferta = kindOf(ad) === "oferta";
    if (!confirm(ehOferta
      ? "Acabou o estoque de \"" + ad.title + "\"? A oferta sai da área pública na hora."
      : "Marcar \"" + ad.title + "\" como " + cfg.done.toLowerCase() + "?")) return;
    ad.concludedStatus = cfg.done;
    if (ehOferta) { ad.expiresAt = Date.now(); ad.updatedAt = Date.now(); }
    if (window.portalAdHistory) portalAdHistory(ad, "Concluído como " + cfg.done);
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    window.portalRenderDiaADia();
    if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
    if (window.portalRenderVitrine) window.portalRenderVitrine();
    showToast(ehOferta ? "Acabou o estoque: oferta fora do ar." : "Marcado como " + cfg.done.toLowerCase() + ".");
  };

  /* ---------- Lista ---------- */
  function detalhes(ad) {
    var d = ad.diaADia || {}, kind = kindOf(ad), out = [];
    if (kind === "oferta") {
      out.push("Vale 24h ou até acabar o estoque");
    } else if (kind === "achei") {
      out.push(d.tipo === "perdi" ? "Perdi" : "Achei");
      if (d.onde) out.push("Onde: " + d.onde);
      if (d.quando) out.push("Quando: " + fmtData(d.quando));
    } else if (kind === "carona") {
      out.push(d.de + " → " + d.para);
      out.push(fmtData(d.dia) + " às " + d.hora);
      out.push(d.lugares + " lugar(es) livre(s)");
      out.push(d.valorModo === "gratis" ? "Grátis" : d.valorModo === "valor" ? money(d.valor) + " por pessoa" : "Valor a combinar");
    } else if (kind === "farmacia") {
      out.push("De plantão agora");
      out.push("Até " + new Date(Date.parse(d.fim)).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }));
    } else if (kind === "onibus") {
      out.push(d.de + " → " + d.para);
      out.push("Dias: " + d.dias);
      out.push("Horários: " + d.horarios);
    } else if (kind === "aviso") {
      var catQ = QUADRO_CATS[d.categoria] || QUADRO_CATS.outro;
      out.push(catQ[0] + " " + catQ[1]);
      out.push(QUADRO_ORIGENS[quadroOrigem(ad)][0]);
      if (d.fonte) out.push("Fonte: " + d.fonte);
      if (d.inicio) out.push("Começa: " + new Date(Date.parse(d.inicio)).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }));
      out.push("Vale até " + fmtData(d.validade));
      if (d.divulgar === "todas") out.push("Divulgado em todas as 55 cidades");
      else if (d.cidades && d.cidades.length) out.push("Também em: " + d.cidades.join(", "));
      if (d.linkOficial) out.push("Com link oficial");
      if (d.documentoNome) out.push("Com documento: " + d.documentoNome);
    } else if (kind === "bicho") {
      out.push(d.tipo === "perdi" ? "🔴 PERDIDO" : d.tipo === "achei" ? "🟢 ENCONTRADO" : "Adoção, sem venda");
      var espNome = { cachorro: "Cachorro", gato: "Gato", passaro: "Pássaro", outro: "Outro animal" }[d.especie];
      if (espNome) out.push(espNome + (d.raca ? " • " + d.raca : ""));
      if (d.sexo) out.push(d.sexo === "macho" ? "Macho" : "Fêmea");
      if (d.porte) out.push("Porte " + ({ pequeno: "pequeno", medio: "médio", grande: "grande" }[d.porte] || d.porte));
      if (d.quando) out.push((d.tipo === "perdi" ? "Desapareceu em " : d.tipo === "achei" ? "Encontrado em " : "Data: ") + fmtData(d.quando));
      if (d.local) out.push("Local aproximado: " + d.local);
      if (d.estado) out.push("Estado: " + d.estado);
      if (d.responsavel) out.push((d.tipo === "achei" ? "Quem encontrou: " : "Responsável: ") + d.responsavel);
    } else if (kind === "curso") {
      out.push("Grátis");
      if (d.tipo === "reforco") out.push("Reforço escolar");
      if (d.tipo === "alfabetizacao") out.push("Alfabetização de adulto");
      out.push("Quem dá: " + d.quem);
      out.push(d.onde === "online" ? "Pela internet" : "Na cidade");
      out.push(fmtData(d.dia) + " às " + d.hora);
      if (d.vagas) out.push(d.vagas + " vaga(s)");
    } else if (kind === "igreja") {
      out.push(d.horarios);
    } else if (kind === "indicacao") {
      out.push(d.tipo === "filme" ? "🎬 Filme" : d.tipo === "desenho" ? "🧸 Desenho" : "📺 Série");
      out.push(d.paraQuem === "crianca" ? "Pra criança" : d.paraQuem === "adulto" ? "Pra adulto"
        : d.paraQuem === "todo-mundo" ? "Pra todo mundo" : "Pra família toda");
      out.push(d.ondeConfirmado && d.ondeNome
        ? "Onde assistir: " + d.ondeNome + " (confirmado por quem indicou)"
        : "Onde assistir: ainda não confirmado");
    } else if (kind === "estrada") {
      out.push(d.tipo === "chuva" ? "Chuva forte" : d.tipo === "rio" ? "Rio cheio" : d.tipo === "estrada" ? "Estrada ruim ou interditada" : "Aviso do tempo");
      out.push("Onde: " + d.onde);
      out.push("Aviso de morador, não oficial");
    } else if (kind === "esporte") {
      out.push(d.tipo === "jogo" ? "Jogo do bairro" : d.tipo === "campeonato" ? "Campeonato" : "Quadra livre");
      if (d.times) out.push(d.times);
      out.push("Lugar: " + d.lugar);
      out.push(fmtData(d.dia) + " às " + d.hora);
    }
    return out;
  }
  function precoTexto(ad) {
    var kind = kindOf(ad), d = ad.diaADia || {};
    if (kind === "oferta") return d.preco ? money(d.preco) : "Preço a combinar";
    if (kind === "carona") return d.valorModo === "gratis" ? "Grátis" : d.valorModo === "valor" ? money(d.valor) : "A combinar";
    if (kind === "doacao" || kind === "curso") return "Grátis";
    return "";
  }
  function visivel(ad, kind) {
    var d = ad.diaADia || {};
    if (ad.paused) return false;
    if (typeof isAdExpired === "function" && isAdExpired(ad)) return false;
    var mine = window.portalPodeApagarAd(ad);
    if (kind === "aviso") {
      if (!avisoLiberado(ad))
        return ehAdminOuCeo() ||
          Boolean(state.currentParticipant && state.currentParticipant.id === ad.authorId);
      if (ad.status !== "aprovado" && !ehAdminOuCeo()) return false;
    } else if (ad.status !== "aprovado" && !(kind === "indicacao" && mine && ad.status === "pendente")) return false;
    if (ad.concludedStatus) {
      /* OFERTA-DIA-24H-19-12: acabou o estoque, sai na hora. */
      if (kind === "doacao" || kind === "bicho" || kind === "oferta") return false;
      /* QUADRO-SPEC-19-12: resolvido sai do quadro, fica no
         historico da administracao */
      if (kind === "aviso") return ehAdminOuCeo();
      if (!mine) return false;
    }
    if (kind !== "bicho" && !(window.portalItemInSelectedCity && portalItemInSelectedCity(ad))) return false;
    if (kind === "carona" && d.dia && d.dia < hojeSP()) return false;
    if (kind === "curso" && d.dia && d.dia < hojeSP()) return false;
    if (kind === "esporte" && d.dia && d.dia < hojeSP()) return false;
    if (kind === "farmacia") {
      var agora = Date.now();
      if (!(Date.parse(d.inicio) <= agora && agora <= Date.parse(d.fim))) return false;
    }
    return true;
  }
  function card(ad) {
    var kind = kindOf(ad), cfg = KINDS[kind], d = ad.diaADia || {};
    var mine = kind === "aviso"
      ? (ehAdminOuCeo() || Boolean(state.currentParticipant &&
          state.currentParticipant.id === ad.authorId && !avisoLiberado(ad)))
      : window.portalPodeApagarAd(ad);
    var seloQuadro = "";
    if (kind === "aviso") {
      var catQ2 = QUADRO_CATS[d.categoria] || QUADRO_CATS.outro;
      var orgQ = QUADRO_ORIGENS[quadroOrigem(ad)];
      seloQuadro = '<span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold" style="background:#F5F4EF;color:#203A55;border:1px solid #D9A13A">' +
        catQ2[0] + " " + esc(catQ2[1]) + '</span> <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold" style="background:' +
        orgQ[1] + ";color:" + orgQ[2] + '">' + orgQ[0] + "</span>";
    }
    var foto = ad.photos && ad.photos[0];
    var preco = precoTexto(ad);
    var publicado = ad.createdAt ? new Date(Number(ad.createdAt)).toLocaleDateString("pt-BR") : "";
    var seloBicho = kind === "bicho"
      ? '<span class="absolute top-3 left-3 px-3 py-1 rounded-full text-white text-[11px] font-extrabold shadow" style="background:' + (d.tipo === "perdi" ? "#A94F36" : d.tipo === "achei" ? "#315B47" : "#203A55") + '">' + (d.tipo === "perdi" ? "🔴 PERDIDO" : d.tipo === "achei" ? "🟢 ENCONTRADO" : "🐾 ADOÇÃO") + "</span>" : "";
    var fotosBicho = kind === "bicho" && ad.photos && ad.photos.length
      ? '<div class="relative bg-sand-200"><div class="flex overflow-x-auto snap-x" style="scrollbar-width:none">'
        + ad.photos.map(function (u) { return '<img loading="lazy" decoding="async" src="' + esc(u) + '" alt="' + esc(ad.title) + '" class="w-full h-52 object-cover shrink-0 snap-center" />'; }).join("")
        + "</div>" + seloBicho
        + (ad.photos.length > 1 ? '<span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-bold">1/' + ad.photos.length + " · deslize →</span>" : "")
        + "</div>" : "";
    return '<article id="dia-card-' + ad.id + '" class="bg-white border border-sand-300 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">'
      + "<div>"
      + (fotosBicho ? fotosBicho
        : foto ? '<div class="relative h-40 bg-sand-200"><img loading="lazy" decoding="async" src="' + esc(foto) + '" alt="' + esc(ad.title) + '" class="w-full h-full object-cover" />'
              + '<span class="absolute top-3 left-3 flex flex-wrap gap-1">' + (seloQuadro ||
                  '<span class="px-2.5 py-1 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold">' + esc(cfg.badge) + "</span>") + "</span></div>"
              : '<div class="px-4 pt-4">' + (seloQuadro ||
                  '<span class="px-2.5 py-1 rounded-full bg-charcoal-900 text-white text-[10px] font-bold">' + esc(cfg.badge) + "</span>") + "</div>")
      + '<div class="p-4 space-y-2">'
      + (preco ? '<p class="font-display font-extrabold text-lg text-terracotta-600">' + esc(preco) + "</p>" : "")
      + '<h4 class="font-display font-bold text-base text-charcoal-900 break-words leading-snug">' + esc(ad.title) + "</h4>"
      + (kind === "aviso" && !avisoLiberado(ad) ? '<p class="text-[11px] font-extrabold" style="color:#A94F36">' +
          (ehAdminOuCeo() ? "Esperando sua aprovação: o povo ainda não vê este aviso."
                          : "Esperando a aprovação da Administradora: ainda não aparece no quadro.") + "</p>" : ad.status === "pendente" ? '<p class="text-[11px] font-extrabold text-amber-700">Em análise: só você e a administração veem por enquanto.</p>' : "")
      + (ad.concludedStatus ? '<p class="text-[11px] font-extrabold text-red-700">' + esc(ad.concludedStatus.toUpperCase()) + "</p>" : "")
      + '<p class="text-xs text-charcoal-800/80 break-words leading-relaxed">' + esc(ad.description || "") + "</p>"
      + '<div class="flex flex-wrap gap-1.5 text-[10px] font-bold">'
      + detalhes(ad).map(function (x) { return '<span class="px-2 py-0.5 rounded bg-sand-100">' + esc(x) + "</span>"; }).join("")
      + "</div>"
      + '<p class="text-[11px] text-charcoal-800/75">📍 ' + esc(ad.city || "") + (d.bairro ? " • " + esc(d.bairro) : "") + "</p>"
      + '<p class="text-[11px] text-charcoal-800/60">Publicou: ' + esc(ad.authorName || "") + (publicado ? " • " + esc(publicado) : "") + "</p>"
      + "</div></div>"
      + '<div class="p-4 pt-0 space-y-3">'
      + (kind === "aviso" && ehAdminOuCeo() && !avisoLiberado(ad)
          ? '<button type="button" onclick="portalQuadroAprovar(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl text-white text-xs font-extrabold transition" style="background:#315B47">✅ Aprovar aviso pro quadro</button>' : "")
      + (kind === "aviso" && ehAdminOuCeo() && !ad.concludedStatus
          ? '<button type="button" onclick="portalQuadroResolver(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl text-xs font-extrabold transition" style="background:#D9A13A;color:#203A55">✔️ Marcar resolvido</button>' : "")
      + (kind === "aviso" && ehAdminOuCeo() && (ad.history || []).length
          ? '<details class="text-[11px]"><summary class="font-extrabold cursor-pointer" style="color:#203A55">Histórico do aviso</summary><p class="mt-1 text-charcoal-800/75">' +
            (ad.history || []).map(function (h) {
              return esc(h.action) + " (" + new Date(h.at).toLocaleDateString("pt-BR") +
                (h.by ? ", " + esc(h.by) : "") + ")";
            }).join(" • ") + "</p></details>" : "")
      + (kind === "aviso" && (d.linkOficial || d.documentoUrl)
          ? '<div class="flex flex-wrap gap-2">'
            + (d.linkOficial ? '<a href="' + esc(d.linkOficial) + '" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-xl text-white text-[11px] font-extrabold" style="background:#203A55">🔗 Link oficial</a>' : "")
            + (d.documentoUrl ? '<a href="' + esc(d.documentoUrl) + '" download="' + esc(d.documentoNome || "documento") + '" class="px-3.5 py-2 rounded-xl text-[11px] font-extrabold" style="background:#D9A13A;color:#203A55">📎 Ver documento</a>' : "")
            + "</div>" : "")
      + (ad.protectedPhone && !ad.concludedStatus && kind !== "indicacao" && !(kind === "aviso" && !d.contatoAutorizado) && !(kind === "bicho" && d.whatsappAutorizado === false)
          ? '<button type="button" onclick="portalDiaContact(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-brands fa-whatsapp"></i> ' + (kind === "bicho" ? "Falar no WhatsApp sobre o bicho" : "Chamar no WhatsApp") + "</button>"
          : kind === "bicho" && d.whatsappAutorizado === false && !ad.concludedStatus
            ? '<p class="text-[11px] font-bold text-charcoal-800/70">WhatsApp não autorizado por quem publicou.</p>' : "")
      + '<div class="flex items-center justify-between gap-2 flex-wrap text-xs pt-1 border-t border-sand-100">'
      + '<button type="button" onclick="sharePortalAd(\'' + ad.id + '\')" class="font-bold text-charcoal-800 hover:text-terracotta-600"><i class="fa-solid fa-share-nodes mr-1"></i>Compartilhar</button>'
      + '<button type="button" onclick="reportAdContent(\'' + ad.id + '\')" class="text-[11px] text-red-700 hover:underline font-semibold"><i class="fa-solid fa-flag mr-1"></i>Denunciar publicação</button>'
      + (mine
          ? (ad.concludedStatus ? "" : '<button type="button" onclick="portalOpenDiaForm(\'' + kind + '\',\'' + ad.id + '\')" class="text-[11px] text-charcoal-900 font-bold hover:underline"><i class="fa-solid fa-pen mr-1"></i>Editar</button>')
          + (ad.concludedStatus || kind === "oferta" ? "" : '<button type="button" onclick="renewMyAd(\'' + ad.id + '\')" class="text-[11px] text-terracotta-700 font-bold hover:underline">Renovar grátis</button>')
          + (ad.concludedStatus ? "" : kind === "bicho" && d.tipo === "perdi"
              ? '<button type="button" onclick="portalBichoConclude(\'' + ad.id + '\',\'Voltou pra casa\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>Encontrado: voltou pra casa</button>'
                + '<button type="button" onclick="portalBichoConclude(\'' + ad.id + '\',\'Encerrado\')" class="text-[11px] text-charcoal-800 font-bold hover:underline">Encerrar publicação</button>'
              : kind === "bicho" && d.tipo === "achei"
              ? '<button type="button" onclick="portalBichoConclude(\'' + ad.id + '\',\'Entregue ao responsável\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>Entregue ao responsável</button>'
                + '<button type="button" onclick="portalBichoConclude(\'' + ad.id + '\',\'Encerrado\')" class="text-[11px] text-charcoal-800 font-bold hover:underline">Encerrar publicação</button>'
              : '<button type="button" onclick="portalDiaConclude(\'' + ad.id + '\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>' + esc(cfg.doneBtn) + "</button>")
          + '<button type="button" onclick="deleteMyAd(\'' + ad.id + '\')" class="portal-apagar-btn"><i class="fa-solid fa-trash mr-1"></i>Apagar publicação</button>'
          : "")
      + "</div></div></article>";
  }
  var VAZIO = {
    oferta: "Nenhuma oferta valendo em <strong>{cidade}</strong> agora. Supermercado, mercado e loja podem publicar aqui, grátis: vale 24 horas ou até acabar o estoque.",
    achei: "Ninguém publicou achei ou perdi em <strong>{cidade}</strong> ainda.",
    carona: "Nenhuma carona saindo ou chegando em <strong>{cidade}</strong> agora.",
    farmacia: "Nenhuma farmácia informou plantão agora em <strong>{cidade}</strong>. Se precisar, ligue pra farmácia antes de sair de casa.",
    onibus: "Nenhuma linha de ônibus cadastrada pra <strong>{cidade}</strong> ainda. A empresa pode cadastrar aqui, grátis.",
    aviso: "Nenhum aviso no quadro de <strong>{cidade}</strong> agora.",
    doacao: "Nenhuma doação em <strong>{cidade}</strong> agora.",
    bicho: "Nenhum animal perdido ou encontrado aqui agora. Perdeu ou achou um bichinho? Publique grátis: seu melhor amigo pode estar mais perto do que você imagina.",
    curso: "Nenhum curso grátis em <strong>{cidade}</strong> agora.",
    igreja: "Nenhuma igreja cadastrada em <strong>{cidade}</strong> ainda. A própria igreja pode cadastrar os horários aqui, grátis.",
    esporte: "Nenhum jogo, campeonato ou quadra livre em <strong>{cidade}</strong> agora.",
    estrada: "Nenhum aviso de tempo e estrada em <strong>{cidade}</strong> agora.",
    indicacao: "Nenhuma indicação aprovada em <strong>{cidade}</strong> ainda. Indique uma série, um filme, um desenho, tudo!"
  };
  function fillDestino(id) {
    var sel = $(id);
    if (!sel || sel.options.length > 1) return;
    var cidades = ((state.settings && state.settings.cities) || []).slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
    sel.innerHTML = '<option value="ALL">Vai para: todas as cidades</option>' +
      cidades.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
  }
  window.portalRenderDiaADia = function () {
    atualizarBotaoQuadro();
    fillDestino("dia-filter-carona-destino");
    fillDestino("dia-filter-onibus-destino");
    var selBichoCidade = $("dia-filter-bicho-cidade");
    if (selBichoCidade && selBichoCidade.options.length <= 1) {
      var cidadesBicho = ((state.settings && state.settings.cities) || []).slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
      selBichoCidade.innerHTML = '<option value="ALL">Todas as 55 cidades</option>' + cidadesBicho.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    }
    Object.keys(KINDS).forEach(function (kind) {
      var grid = $("dia-grid-" + kind);
      if (!grid) return;
      var busca = normalizeSearchText(val("dia-search-" + kind));
      var list = (state.ads || []).filter(function (a) {
        if (kindOf(a) !== kind || !visivel(a, kind)) return false;
        var d = a.diaADia || {};
        if (kind === "achei") { var f = val("dia-filter-achei"); if (f && f !== "ALL" && d.tipo !== f) return false; }
        if (kind === "bicho") {
          var fb = val("dia-filter-bicho"); if (fb && fb !== "ALL" && d.tipo !== fb) return false;
          var fe2 = val("dia-filter-bicho-especie"); if (fe2 && fe2 !== "ALL" && (d.especie || "") !== fe2) return false;
          var fc2 = val("dia-filter-bicho-cidade"); if (fc2 && fc2 !== "ALL" && normalizeCity(a.city) !== normalizeCity(fc2)) return false;
          var fbairro = normalizeSearchText(val("dia-filter-bicho-bairro"));
          if (fbairro && !normalizeSearchText((d.bairro || "") + " " + (a.authorNeighborhood || "")).includes(fbairro)) return false;
        }
        if (kind === "aviso") {
          var fcat = val("dia-filter-aviso-categoria");
          if (fcat && fcat !== "ALL" && (d.categoria || "outro") !== fcat) return false;
          var forg = val("dia-filter-aviso-origem");
          if (forg && forg !== "ALL" && quadroOrigem(a) !== forg) return false;
        }
        if (kind === "esporte") { var fe = val("dia-filter-esporte"); if (fe && fe !== "ALL" && d.tipo !== fe) return false; }
        if (kind === "indicacao") { var fi = val("dia-filter-indicacao"); if (fi && fi !== "ALL" && d.tipo !== fi) return false; }
        if (kind === "carona") { var fc = val("dia-filter-carona-destino"); if (fc && fc !== "ALL" && d.para !== fc) return false; }
        if (kind === "onibus") { var fo = val("dia-filter-onibus-destino"); if (fo && fo !== "ALL" && d.para !== fo) return false; }
        if (busca && !normalizeSearchText([a.title, a.description, a.city, a.authorName,
            Object.values(d).join(" ")].join(" ")).includes(busca)) return false;
        return true;
      });
      list.sort(function (a, b) {
        var da = a.diaADia || {}, db = b.diaADia || {};
        if (kind === "carona" || kind === "curso" || kind === "esporte")
          return String(da.dia || "").localeCompare(String(db.dia || "")) ||
                 String(da.hora || "").localeCompare(String(db.hora || ""));
        if (kind === "oferta") return String(da.validade || "").localeCompare(String(db.validade || ""));
        return Number(b.createdAt || 0) - Number(a.createdAt || 0);
      });
      grid.innerHTML = list.length ? list.map(card).join("")
        : '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-6 text-center text-xs text-charcoal-800/75">' +
          VAZIO[kind].replace("{cidade}", esc(state.selectedCity)) + "</div>";
    });
    renderAniversariantes();
  };

  /* ---------- Aniversariantes do dia ---------- */
  var remoteBirthdays = null;
  function birthdayPeople() {
    var byId = {};
    (state.participants || []).forEach(function (p) { if (p && p.id) byId[p.id] = p; });
    (remoteBirthdays || []).forEach(function (p) { if (p && p.id && !byId[p.id]) byId[p.id] = p; });
    return Object.keys(byId).map(function (id) { return byId[id]; });
  }
  function renderAniversariantes() {
    var grid = $("dia-grid-aniversario");
    if (!grid) return;
    var hoje = hojeSP().slice(5);
    var list = birthdayPeople().filter(function (p) {
      return p.birthdayOptIn && p.birthdayAdult && p.birthdayDayMonth === hoje &&
        !p.isCEO && p.role !== "ceo_equipe" && !p.emLuto && !p.deactivated &&
        p.status !== "suspenso" && p.status !== "desativado" &&
        normalizeCity(p.originCity || p.city) === normalizeCity(state.selectedCity);
    });
    grid.innerHTML = list.length ? list.map(function (p) {
      var nome = ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "Aniversariante";
      return '<article class="bg-white border border-sand-300 rounded-3xl p-4 shadow-sm flex items-center gap-3">'
        + window.portalAvatarHTML(nome, p.avatarUrl, "w-12 h-12 text-sm")
        + '<div><h4 class="font-display font-bold text-sm text-charcoal-900">' + esc(nome) + "</h4>"
        + '<p class="text-[11px] text-charcoal-800/75">🎂 Faz aniversário hoje em ' + esc(p.originCity || p.city) + ". Parabéns!</p></div></article>";
    }).join("")
      : '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-6 text-center text-xs text-charcoal-800/75">Ninguém que escolheu aparecer faz aniversário hoje em <strong>' +
        esc(state.selectedCity) + "</strong>. Quem quiser, marca a caixinha no cadastro ou em Minha Conta.</div>";
  }
  function loadBirthdays() {
    if (typeof supabaseParticipants !== "function") return;
    supabaseParticipants("GET", null, "?select=id,firstName:data-%3E%3EfirstName,lastName:data-%3E%3ElastName,commercialName:data-%3E%3EcommercialName,username:data-%3E%3Eusername,city:data-%3E%3Ecity,originCity:data-%3E%3EoriginCity,avatarUrl:data-%3E%3EavatarUrl,birthdayDayMonth:data-%3E%3EbirthdayDayMonth,birthdayOptIn:data-%3E%3EbirthdayOptIn,birthdayAdult:data-%3E%3EbirthdayAdult,isCEO:data-%3E%3EisCEO,role:data-%3E%3Erole,emLuto:data-%3E%3EemLuto,deactivated:data-%3E%3Edeactivated,status:data-%3E%3Estatus&data-%3E%3EbirthdayOptIn=eq.true&limit=500").then(function (rows) {
      rows = (rows || []).map(function (p) {
        ["birthdayOptIn","birthdayAdult","isCEO","emLuto","deactivated"].forEach(function(k){ p[k] = p[k] === true || p[k] === "true"; });
        return p;
      });
      remoteBirthdays = (rows || []).map(function (p) {
        return { id: p.id, firstName: p.firstName, lastName: p.lastName, commercialName: p.commercialName,
          username: p.username, city: p.city, originCity: p.originCity, avatarUrl: p.avatarUrl,
          birthdayDayMonth: p.birthdayDayMonth, birthdayOptIn: p.birthdayOptIn, birthdayAdult: p.birthdayAdult,
          isCEO: p.isCEO, role: p.role, emLuto: p.emLuto, deactivated: p.deactivated, status: p.status };
      });
      renderAniversariantes();
    }).catch(function () {});
  }

  /* ---------- Ligacoes com o que ja existe ---------- */
  var prevEdit = window.editMyAd;
  if (prevEdit) window.editMyAd = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    var kind = kindOf(ad);
    if (kind) { window.portalOpenDiaForm(kind, id); return; }
    return prevEdit(id);
  };
  ["deleteMyAd", "renewMyAd"].forEach(function (nome) {
    var prev = window[nome];
    if (!prev) return;
    window[nome] = function (id) {
      var ad = (state.ads || []).find(function (a) { return a.id === id; });
      if (ad && kindOf(ad) === "aviso" && !ehAdminOuCeo() &&
          !(state.currentParticipant && state.currentParticipant.id === ad.authorId &&
            !avisoLiberado(ad))) {
        showToast("Aviso do quadro só a Administradora apaga ou renova.", "error"); return;
      }
      var r = prev(id); window.portalRenderDiaADia(); return r;
    };
  });
  var prevRenderAds = window.renderAdsSection;
  if (typeof prevRenderAds === "function") window.renderAdsSection = function () {
    var r = prevRenderAds(); window.portalRenderDiaADia(); return r;
  };
  var prevRenderCats = window.renderCategoriesAndAds;
  if (typeof prevRenderCats === "function") {
    var origCats = prevRenderCats;
    renderCategoriesAndAds = function () { var r = origCats(); window.portalRenderDiaADia(); return r; };
  }
  var prevAdminStatus = window.adminSetAdStatus;
  if (prevAdminStatus) window.adminSetAdStatus = function (id, status) {
    var r = prevAdminStatus(id, status);
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (ad && kindOf(ad) === "aviso" && status === "aprovado") {
      ad.quadroAprovadoPorAdmin = true;
      if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
      saveState();
    }
    window.portalRenderDiaADia(); return r;
  };
  try { window.portalRenderDiaADia(); } catch (e) {}
  loadBirthdays();
  setInterval(function () { try { window.portalRenderDiaADia(); } catch (e) {} }, 5 * 60 * 1000);
})();

;

/* SONHO-ALTO-19-12: lista aprovada pela Adellia em 19/12 13:33
   ("Coloca tudo, menos curriculo publico") + categorias das listas
   de 13:34 e 13:35. Reaproveita o sistema de anuncios que ja
   existe (state.ads): categoria propria + sonhoAlto.kind, sem
   _type. Gratis, sem credito. Valores ja decididos intactos:
   evento R$ 89,90, taxi R$ 59,90/mes, socorro R$ 45,90/mes.
   Guia de comercios, empresa do mes, cupom, concurso e Premio
   sem preco/premio inventado: lugar pronto, ela decide. */
(function () {
  var KINDS = {
    aguaLuz:   { cat: "Falta de água e luz", badge: "💧 Falta de água/luz", done: "Voltou", doneBtn: "Marcar que voltou", zapOpt: true, semFoto: true,
      titulo: "Avisar falta de água ou luz", tLabel: "Título do aviso *", dLabel: "Conte o que está acontecendo *",
      nota: "Aviso de morador não é aviso oficial. Vale por poucas horas e sai sozinho. Faltou água? Liga 115, Copasa. Faltou luz? Liga 116, Cemig.",
      fields: [["tipo", "O que faltou? *", "select", [["agua", "Água"], ["luz", "Luz"], ["ambos", "Água e luz"]]],
               ["onde", "Onde é? (bairro ou comunidade) *", "text"],
               ["horas", "Vale por quantas horas? *", "select", [["3", "3 horas"], ["6", "6 horas"], ["12", "12 horas"], ["24", "24 horas"]]]] },
    lixo:      { cat: "Coleta de lixo", badge: "🗑️ Coleta de lixo", done: "Encerrado", doneBtn: "Encerrar", zapOpt: true, empresaAdmin: true,
      titulo: "Cadastrar coleta de lixo", tLabel: "Quem faz a coleta? *", dLabel: "Conte como funciona *",
      nota: "Dia de coleta só aparece se a empresa responsável ou a administração cadastrar. Nada inventado.",
      fields: [["dias", "Dias da coleta *", "text"], ["bairros", "Bairros de cada dia *", "text"]] },
    mutirao:   { cat: "Mutirão da cidade", badge: "🧹 Mutirão", done: "Encerrado", doneBtn: "Encerrar",
      titulo: "Chamar mutirão", tLabel: "Título do mutirão *", dLabel: "Conte como vai ser e o que levar *",
      nota: "Mutirão é quando moradores se juntam para fazer uma tarefa coletiva: limpar, plantar ou cuidar de um lugar da cidade. Cadastre o que vai acontecer, o lugar, o dia e a hora.",
      fields: [["tipo", "O que é? *", "select", [["limpeza", "Limpeza"], ["plantio", "Plantio"], ["outro", "Outro mutirão"]]],
               ["lugar", "Lugar *", "text"], ["dia", "Dia *", "date"], ["hora", "Hora *", "time"]] },
    rua:       { cat: "Rua: buraco e lâmpada", badge: "🕳️ Aviso de rua", done: "Resolvido", doneBtn: "Marcar resolvido", zapOpt: true, semFoto: true, pendente: true,
      titulo: "Avisar buraco, lâmpada queimada ou entulho", tLabel: "Título do aviso *", dLabel: "Conte o problema com palavras simples *",
      nota: "O aviso cai pra administração encaminhar. O Portal não promete conserto da prefeitura.",
      fields: [["tipo", "O que é? *", "select", [["buraco", "Buraco na rua"], ["lampada", "Lâmpada queimada"], ["entulho", "Entulho na rua ou no lote"], ["outro", "Outro problema da rua"]]],
               ["onde", "Onde é? (rua e bairro) *", "text"]] },
    documento: { cat: "Documento achado ou perdido", badge: "🪪 Documento", done: "Resolvido", doneBtn: "Marcar resolvido", semFoto: true,
      titulo: "Documento achado ou perdido", tLabel: "Qual documento é? *", dLabel: "Conte só o tipo e onde foi. Não inclua números nem dados pessoais. *",
      nota: "Não publique dados pessoais: não informe CPF ou número de documento, nem mostre foto ou verso de cartão. Antes de entregar, confira que o documento é mesmo da pessoa.",
      fields: [["tipo", "O que aconteceu? *", "select", [["achei", "Eu achei"], ["perdi", "Eu perdi"]]],
               ["docTipo", "Tipo do documento *", "select", [["RG", "RG"], ["CPF", "CPF"], ["CNH", "CNH (carteira de motorista)"], ["Titulo", "Título de eleitor"], ["Outro", "Outro documento"]]],
               ["onde", "Onde foi? (bairro ou lugar) *", "text"], ["quando", "Quando foi? *", "date"]] },
    feiraRoca: { cat: "Feira online da roça", badge: "🥬 Colheita de hoje", done: "Acabou", doneBtn: "Marcar que acabou",
      titulo: "Postar colheita de hoje", tLabel: "O que você colheu hoje? *", dLabel: "Conte quantidade, tamanho e onde retira *",
      nota: "Produtor ou feirante posta o preço de hoje. Amanhã sai sozinho: preço novo, publicação nova.",
      fields: [["preco", "Preço de hoje (R$, se tiver)", "number"]] },
    cestaRoca: { cat: "Cesta da roça por semana", badge: "🧺 Cesta da roça", done: "Encerrada", doneBtn: "Encerrar",
      titulo: "Oferecer cesta da roça", tLabel: "Nome da cesta *", dLabel: "Conte o que vem na cesta *",
      nota: "Cesta da roça é uma encomenda semanal de produtos produzidos na região. Quem oferece informa os itens, o preço, os dias de entrega e combina direto com o cliente pelo WhatsApp.",
      fields: [["preco", "Preço da cesta (R$, se tiver)", "number"], ["diasEntrega", "Dias de entrega *", "text"]] },
    chegouHoje:{ cat: "Chegou hoje na loja", badge: "🆕 Chegou hoje", done: "Acabou", doneBtn: "Marcar que acabou", empresaAdmin: true,
      titulo: "Postar chegou hoje", tLabel: "O que chegou na loja? *", dLabel: "Conte o produto e como reservar *",
      nota: "Loja posta o que chegou hoje e o cliente reserva no WhatsApp. Vale só hoje; amanhã sai sozinho.", /* PRAZOS-19-12 */
      fields: [["preco", "Preço (R$, se tiver)", "number"], ["validade", "Vale até quando? *", "date"]] },
    brecho:    { cat: "Brechó da cidade", badge: "👕 Brechó", done: "Vendido", doneBtn: "Marcar vendido",
      titulo: "Vender no brechó", tLabel: "Qual peça é? *", dLabel: "Conte tamanho, estado da peça e onde retira *",
      nota: "Roupa usada barata, foto só da peça, sem foto de rosto.",
      fields: [["preco", "Preço (R$) *", "number"], ["tamanho", "Tamanho", "text"]] },
    veiculo:   { cat: "Veículo à venda", badge: "🏍️ Veículo", done: "Vendido", doneBtn: "Marcar vendido",
      titulo: "Vender moto, carro ou bicicleta", tLabel: "Qual veículo é? *", dLabel: "Conte ano, estado e detalhes. Nunca coloque a placa. *",
      nota: "Placa escondida: nunca mostre a placa no anúncio nem na foto. Confira o documento antes de fechar.",
      fields: [["tipo", "O que é? *", "select", [["moto", "Moto"], ["carro", "Carro"], ["bicicleta", "Bicicleta"]]],
               ["ano", "Ano", "text"], ["preco", "Preço (R$) *", "number"]] },
    remedio:   { cat: "Buscar remédio pra idoso", badge: "💊 Ajuda com remédio", done: "Encerrado", doneBtn: "Encerrar",
      titulo: "Oferecer busca de remédio", tLabel: "Título do serviço *", dLabel: "Conte onde você busca e entrega *",
      nota: "Só buscar e entregar. Remédio controlado só com receita e direto na farmácia, do jeito que a farmácia pede.",
      fields: [["onde", "Onde você atende? (bairros) *", "text"]] },
    doacaoBebe:{ cat: "Doações de itens de criança", badge: "👶 Doações de itens de criança", done: "Já doei", doneBtn: "Já doei",
      titulo: "Doar item de criança", tLabel: "O que você quer doar? *", dLabel: "Conte tamanho, estado e onde retira *",
      nota: "Fralda, leite e roupa de criança pra doar. Aqui é só doação, sem troca e sem pedir dinheiro.",
      fields: [["tipo", "O que é? *", "select", [["fralda", "Fralda"], ["leite", "Leite"], ["roupa", "Roupa de criança"], ["outro", "Outro item de criança"]]]] },
    transporteConsulta: { cat: "Transporte pra consulta", badge: "🏥 Ida pra consulta", done: "Lotada", doneBtn: "Marcar lotada", semFoto: true,
      titulo: "Oferecer ida pra consulta", tLabel: "Título *", dLabel: "Conte o ponto de saída e como combinar *",
      nota: "Carona solidária grátis, combinando antes. Quem leva pessoa por dinheiro continua na regra do táxi: R$ 59,90 por mês.",
      fields: [["de", "Sai de onde? *", "city"], ["para", "Vai para onde? *", "city"],
               ["dia", "Dia *", "date"], ["hora", "Hora que sai *", "time"],
               ["lugares", "Lugares livres *", "number"]] },
    concursoFoto: { cat: "Concurso de foto da cidade", badge: "📷 Foto da cidade", done: "Encerrado", doneBtn: "Encerrar", pendente: true, fotoObrigatoria: true,
      titulo: "Mandar foto da cidade", tLabel: "Nome da foto *", dLabel: "Conte onde tirou a foto *",
      nota: "Foto de lugar da cidade, sem foto de rosto. Regulamento e prêmio ainda vão ser decididos pela administração.",
      fields: [["lugar", "Lugar da foto *", "text"]] },
    receitaVovo: { cat: "Receita da vovó da cidade", badge: "👵 Receita da vovó", done: "Encerrada", doneBtn: "Encerrar", pendente: true, zapOpt: true,
      titulo: "Mandar receita da vovó", tLabel: "Nome da receita *", dLabel: "Escreva os ingredientes e o modo de fazer *",
      nota: "Receita da cidade, com o nome de quem mandou. Passa pela aprovação da administração antes de aparecer.",
      fields: [["quemMandou", "Nome de quem mandou a receita *", "text"]] },
    empresaMes: { cat: "Empresa do mês", badge: "⭐ Empresa do mês", done: "Encerrado", doneBtn: "Encerrar", zapOpt: true, semFoto: true, adminOnly: true,
      titulo: "Escolher empresa do mês", tLabel: "Nome da empresa *", dLabel: "Conte por que ela foi escolhida *",
      nota: "Escolha da administração do Portal.",
      fields: [["mes", "Mês (ex: dezembro de 2026) *", "text"]] },
    cupom:     { cat: "Cupom do Portal", badge: "🎟️ Cupom", done: "Encerrado", doneBtn: "Encerrar cupom", empresaAdmin: true, semFoto: true,
      titulo: "Criar cupom de desconto", tLabel: "Nome da loja *", dLabel: "Conte a condição do cupom *",
      nota: "Desconto só pra quem viu no Portal: a pessoa fala a palavra do cupom na loja.",
      fields: [["palavra", "Palavra do cupom *", "text"], ["desconto", "Desconto (ex: 10% ou R$ 5) *", "text"],
               ["validade", "Vale até quando? *", "date"]] },
    aniversarioLoja: { cat: "Aniversário da loja", badge: "🎉 Aniversário da loja", done: "Encerrado", doneBtn: "Encerrar", empresaAdmin: true,
      titulo: "Aniversário da loja com promoção", tLabel: "Nome da loja *", dLabel: "Conte a promoção de aniversário *",
      nota: "A loja informa a data e a promoção. Quando vencer, sai sozinho.",
      fields: [["dataLoja", "Data do aniversário da loja *", "text"], ["validade", "Promoção vale até quando? *", "date"]] }
  };
  var CATS = Object.keys(KINDS).filter(function (k) { return k !== "brecho" && k !== "veiculo"; }).map(function (k) { return KINDS[k].cat; }); /* VENDA-SEM-DUPLICAR-19-12 */
  var prevDiaCat = window.portalIsDiaADiaCategory;
  window.portalIsDiaADiaCategory = function (cat) {
    return CATS.indexOf(cat) >= 0 || (prevDiaCat ? prevDiaCat(cat) : false);
  };
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v); }
  function val(id) { var el = $(id); return el ? String(el.value || "").trim() : ""; }
  function money(n) { return "R$ " + Number(n || 0).toLocaleString("pt-BR", { minimumFractionDigits: 2 }); }
  function hojeSP() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  }
  function fmtData(iso) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || "")); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
  function fimDoDia(iso) { var t = Date.parse(String(iso || "") + "T23:59:59-03:00"); return isNaN(t) ? 0 : t; }
  function kindOf(ad) {
    if (!ad) return "";
    if (ad.sonhoAlto && KINDS[ad.sonhoAlto.kind]) return ad.sonhoAlto.kind;
    for (var k in KINDS) if (KINDS[k].cat === ad.category) return k;
    return "";
  }
  window.portalSonhoKindOf = kindOf;
  function empresaOuAdmin() {
    return state.isAdmin || (state.currentParticipant &&
      (state.currentParticipant.isCEO || (window.portalIsCompanyAccount && portalIsCompanyAccount(state.currentParticipant))));
  }
  function ehAjudanteDaCidade(cidade) {
    var p = state.currentParticipant;
    return !!(p && p.helperCity && normalizeCity(p.helperCity) === normalizeCity(cidade || state.selectedCity));
  }
  window.portalEhAjudanteDaCidade = ehAjudanteDaCidade;

  /* ---------- Secao ---------- */
  var GRUPOS = [
    ["🏘️ Pra cidade funcionar", ["aguaLuz", "lixo", "mutirao", "rua", "documento"]],
    ["🌱 Roça e loja", ["feiraRoca", "cestaRoca", "chegouHoje"]] /* VENDA-SEM-DUPLICAR-19-12 */,
    ["❤️ Pra cuidar da família", ["remedio", "doacaoBebe", "transporteConsulta"]],
    ["🎭 Cultura da cidade", ["concursoFoto", "receitaVovo"]],
    ["🏪 Pra empresa crescer", ["empresaMes", "cupom", "aniversarioLoja"]]
  ];
  var BOTAO = {
    aguaLuz: "Avisar falta de água ou luz", lixo: "Cadastrar coleta de lixo", mutirao: "Chamar mutirão",
    rua: "Avisar buraco ou lâmpada", documento: "Publicar documento achado ou perdido",
    feiraRoca: "Postar colheita de hoje", cestaRoca: "Oferecer cesta da roça",
    chegouHoje: "Loja: postar chegou hoje", brecho: "Vender no brechó",
    veiculo: "Vender moto, carro ou bicicleta", remedio: "Oferecer busca de remédio",
    doacaoBebe: "Doar item de criança", transporteConsulta: "Oferecer ida pra consulta",
    concursoFoto: "Mandar foto da cidade", receitaVovo: "Mandar receita da vovó",
    empresaMes: "Administração: escolher empresa do mês", cupom: "Loja: criar cupom",
    aniversarioLoja: "Loja: aniversário com promoção"
  };
  function blocoKind(kind) {
    var cfg = KINDS[kind];
    return '<div class="space-y-3 border-t border-sand-200 pt-6">'
      + '<div class="flex flex-wrap items-center justify-between gap-2">'
      + '<h3 class="font-display text-lg font-extrabold text-charcoal-900">' + esc(cfg.badge) + "</h3>"
      + '<button type="button" onclick="portalOpenSonhoForm(\'' + kind + '\')" class="px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold transition shadow">'
      + esc(BOTAO[kind]) + '<span class="portal-pago-selo">Grátis</span></button></div>'
      + '<p class="text-xs text-charcoal-800/75">' + esc(cfg.nota) + "</p>"
      + '<div id="sonho-grid-' + kind + '" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"></div></div>';
  }
  function montarSecao() {
    if ($("sonho-alto")) return;
    var ref = $("ofertas-achei-carona");
    if (!ref || !ref.parentNode) return;
    var sec = document.createElement("section");
    sec.id = "sonho-alto";
    sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6";
    var html = '<div class="bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-8">'
      + '<div>' /* REVISAO-TEXTOS-20-12: sem rotulo solto */
      + '<h2 class="font-display text-2xl sm:text-3xl font-extrabold text-charcoal-900">A cidade inteira num lugar só — <span class="city-name-label text-terracotta-600">'
      + esc(state.selectedCity) + "</span></h2>"
      + '<p class="text-xs sm:text-sm text-charcoal-800/80 mt-1">Publicar aqui é grátis. Currículo continua só direto no WhatsApp da empresa, ninguém mais vê.</p></div>'
      + '<div id="sonho-ajudante"></div>';
    GRUPOS.forEach(function (g) {
      html += '<div class="space-y-2"><h3 class="font-display text-xl font-extrabold text-charcoal-900">' + esc(g[0]) + "</h3>"
        + g[1].map(blocoKind).join("") + "</div>";
    });
    html += '<div class="space-y-3 border-t border-sand-200 pt-6">'
      + '<h3 class="font-display text-lg font-extrabold text-charcoal-900">🧭 Mapa do Vale e roteiro do turista</h3>'
      + '<p class="text-xs text-charcoal-800/75">Onde comer, onde dormir e o que passear, só com o que já está cadastrado na cidade. Se ainda não tiver cadastro, aparece escrito aqui, sem inventar lugar.</p>'
      + '<div id="sonho-roteiro" class="space-y-4"></div>'
      + '<div id="sonho-mapa" class="flex flex-wrap gap-1.5"></div></div>'
      + '<div class="space-y-2 border-t border-sand-200 pt-6">'
      + '<h3 class="font-display text-lg font-extrabold text-charcoal-900">🏆 Prêmio Portal BR-367</h3>'
      + '<p class="text-xs text-charcoal-800/75">O lugar do prêmio anual do Vale já existe. Regulamento, categorias e prêmio ainda vão ser decididos pela administração, sem promessa antes da hora.</p>'
      + '<a href="#premio-br367" class="inline-block px-4 py-2 rounded-xl bg-charcoal-900 text-white text-xs font-bold">Ver o lugar do Prêmio</a></div>'
      + "</div>";
    sec.innerHTML = html;
    ref.parentNode.insertBefore(sec, ref.nextSibling);
  }

  /* ---------- Formulario ---------- */
  var previewPhoto = "";
  function fillCities(sel, selected) {
    if (!sel) return;
    var cidades = ((state.settings && state.settings.cities) || []).slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
    sel.innerHTML = cidades.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    sel.value = selected && cidades.indexOf(selected) >= 0 ? selected : state.selectedCity;
  }
  function montarModal() {
    if ($("sonho-modal")) return;
    var m = document.createElement("div");
    m.id = "sonho-modal";
    m.className = "fixed inset-0 z-50 hidden bg-charcoal-900/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto";
    m.innerHTML = '<div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto">'
      + '<div class="flex items-center justify-between px-5 py-4 border-b border-sand-200">'
      + '<h3 id="sonho-modal-title" class="font-display font-extrabold text-lg">Publicar</h3>'
      + '<button type="button" onclick="closeModal(\'sonho-modal\')" class="text-charcoal-800 font-bold px-2" aria-label="Fechar">✕</button></div>'
      + '<form autocomplete="off" id="sonho-form" onsubmit="portalSubmitSonho(event)" class="p-5 sm:p-6 space-y-3 text-xs max-h-[82vh] overflow-y-auto">'
      + '<input type="hidden" id="sa-edit-id" value="" /><input type="hidden" id="sa-kind" value="" />'
      + '<p id="sa-nota" class="text-[11px] font-bold text-charcoal-800/80"></p>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1" id="sa-title-label">Título *</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="sa-title" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1" id="sa-desc-label">Conte mais *</label>'
      + '<textarea data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" id="sa-description" rows="3" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl"></textarea></div>'
      + '<div id="sa-fields" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>'
      + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'
      + '<div><label class="font-bold text-charcoal-800 block mb-1">Bairro ou comunidade</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="sa-bairro" placeholder="Ex: Centro" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1" id="sa-whatsapp-label">Seu WhatsApp para contato *</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="tel" id="sa-whatsapp" placeholder="(38) 99999-9999" inputmode="tel" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div></div>'
      + '<div id="sa-photo-wrap"><label class="font-bold text-charcoal-800 block mb-1">Foto (só do produto, item, bicho ou lugar. Foto de rosto é proibida)</label>'
      + '<input autocomplete="off" type="file" id="sa-photo" accept="image/*" onchange="portalSonhoPhotoPreview(this)" class="w-full text-[11px] bg-sand-50 border border-sand-300 rounded-xl p-2" />'
      + '<div id="sa-photo-preview" class="hidden mt-2"></div></div>'
      + '<button type="submit" id="sa-submit-btn" class="w-full py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold shadow-md transition">Publicar grátis</button>'
      + "</form></div>";
    document.body.appendChild(m);
  }
  window.portalSonhoPhotoPreview = async function (input) {
    var files = input && input.files;
    previewPhoto = "";
    var box = $("sa-photo-preview");
    if (!files || !files.length) { if (box) { box.innerHTML = ""; box.classList.add("hidden"); } return; }
    var data = await readFilesAsCompressedDataURLs(files, 1);
    if (data[0] && data[0].url) {
      previewPhoto = data[0].url;
      if (box) { box.innerHTML = '<img loading="lazy" decoding="async" src="' + esc(previewPhoto) + '" alt="Foto escolhida" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />'; box.classList.remove("hidden"); }
    }
  };
  window.portalOpenSonhoForm = function (kind, editId) {
    montarSecao(); montarModal();
    if (!state.currentParticipant && !state.isAdmin) {
      showToast("Faça seu cadastro ou login para publicar.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    var cfg = KINDS[kind];
    if (!cfg) return;
    if (cfg.adminOnly && !state.isAdmin) { showToast("Isso só a administração escolhe.", "error"); return; }
    if (cfg.empresaAdmin && !empresaOuAdmin()) {
      showToast("Isso só a empresa ou a administração publica. Entre com a conta da empresa.", "error"); return;
    }
    var ad = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (ad) kind = kindOf(ad) || kind;
    if (ad && ad.concludedStatus) { showToast("Isso já foi encerrado e não edita mais. Se quiser, apague a publicação.", "error"); return; }
    if (ad && !(state.isAdmin || (state.currentParticipant && state.currentParticipant.id === ad.authorId))) {
      showToast("Só quem publicou ou a administração pode editar.", "error"); return;
    }
    cfg = KINDS[kind];
    var d = (ad && ad.sonhoAlto) || {};
    $("sa-kind").value = kind;
    $("sa-edit-id").value = ad ? ad.id : "";
    $("sonho-modal-title").textContent = ad ? "Editar: " + cfg.titulo : cfg.titulo;
    $("sa-title-label").textContent = cfg.tLabel;
    $("sa-desc-label").textContent = cfg.dLabel;
    $("sa-nota").textContent = cfg.nota;
    $("sa-submit-btn").textContent = ad ? "Salvar alterações" : (cfg.pendente && !state.isAdmin ? "Enviar pra análise" : "Publicar grátis");
    $("sa-title").value = ad ? ad.title : "";
    $("sa-description").value = ad ? ad.description : "";
    $("sa-bairro").value = d.bairro || (ad && ad.authorNeighborhood) || "";
    var p = state.currentParticipant;
    $("sa-whatsapp").value = (ad && ad.protectedPhone) || (p ? p.whatsapp || "" : "");
    $("sa-whatsapp-label").textContent = cfg.zapOpt ? "Seu WhatsApp para contato (se quiser)" : "Seu WhatsApp para contato *";
    $("sa-fields").innerHTML = cfg.fields.map(function (f) {
      var id = "sa-f-" + f[0];
      var input;
      if (f[2] === "select") {
        input = '<select autocomplete="off" id="' + id + '" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl">'
          + f[3].map(function (o) { return '<option value="' + esc(o[0]) + '">' + esc(o[1]) + "</option>"; }).join("") + "</select>";
      } else if (f[2] === "city") {
        input = '<select autocomplete="off" id="' + id + '" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl font-semibold"></select>';
      } else {
        input = '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="' + f[2] + '" id="' + id + '"'
          + (f[2] === "number" ? ' step="0.01" min="0" inputmode="decimal"' : "")
          + ' class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />';
      }
      return '<div><label class="font-bold text-charcoal-800 block mb-1">' + esc(f[1]) + "</label>" + input + "</div>";
    }).join("");
    cfg.fields.forEach(function (f) {
      var el = $("sa-f-" + f[0]);
      if (!el) return;
      if (f[2] === "city") fillCities(el, d[f[0]] || state.selectedCity);
      else if (d[f[0]] != null && d[f[0]] !== "") el.value = d[f[0]];
      else if (f[0] === "validade" || f[0] === "dia" || f[0] === "quando") el.value = hojeSP();
      else if (f[2] !== "select") el.value = "";
    });
    $("sa-photo-wrap").classList.toggle("hidden", !!cfg.semFoto);
    var foto = $("sa-photo"); if (foto) foto.value = "";
    previewPhoto = "";
    var box = $("sa-photo-preview");
    if (box) {
      box.innerHTML = ad && ad.photos && ad.photos[0]
        ? '<img loading="lazy" decoding="async" src="' + esc(ad.photos[0]) + '" alt="Foto atual" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />' : "";
      box.classList.toggle("hidden", !(ad && ad.photos && ad.photos[0]));
    }
    closeModal("participant-dashboard-modal");
    openModal("sonho-modal");
  };
  window.portalSubmitSonho = async function (e) {
    e.preventDefault();
    if (e.target.dataset.portalPosting) return;
    e.target.dataset.portalPosting = "1";
    try { await submitSonho(); } finally { delete e.target.dataset.portalPosting; }
  };
  async function submitSonho() {
    var p = state.currentParticipant;
    if (!p && !state.isAdmin) { showToast("Faça seu cadastro ou login para publicar.", "error"); return; }
    var kind = val("sa-kind"), cfg = KINDS[kind];
    if (!cfg) return;
    if (cfg.adminOnly && !state.isAdmin) { showToast("Isso só a administração escolhe.", "error"); return; }
    if (cfg.empresaAdmin && !empresaOuAdmin()) { showToast("Isso só a empresa ou a administração publica.", "error"); return; }
    var editId = val("sa-edit-id");
    var existing = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (existing && existing.concludedStatus) { showToast("Isso já foi encerrado e não edita mais.", "error"); return; }
    var title = val("sa-title"), description = val("sa-description");
    var bairro = val("sa-bairro"), whatsapp = val("sa-whatsapp");
    if (!title) { showToast("Coloque o título.", "error"); $("sa-title").focus(); return; }
    if (!description) { showToast("Conte mais na descrição.", "error"); $("sa-description").focus(); return; }
    if (!cfg.zapOpt && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Informe o WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error"); $("sa-whatsapp").focus(); return;
    }
    if (cfg.zapOpt && whatsapp && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Confira o WhatsApp ou deixe o campo vazio.", "error"); $("sa-whatsapp").focus(); return;
    }
    var d = { kind: kind, bairro: bairro };
    cfg.fields.forEach(function (f) {
      var v = val("sa-f-" + f[0]);
      d[f[0]] = f[2] === "number" && v !== "" ? Number(v) : v;
      if (f[1].indexOf("*") >= 0 && (v === "" || v == null)) d.__falta = f[1].replace(" *", "");
    });
    if (d.__falta) { showToast("Informe: " + d.__falta + ".", "error"); delete d.__falta; return; }
    if (kind === "documento" && /\d{5,}/.test(title + " " + description)) {
      showToast("Não coloque número de documento aqui. Tire o número e publique só o tipo.", "error"); return;
    }
    if (kind === "veiculo" && /[A-Za-z]{3}[-\s]?\d[A-Za-z0-9]\d{2}/.test(title + " " + description)) {
      showToast("Placa escondida: tire a placa do texto antes de publicar.", "error"); return;
    }
    var city = state.selectedCity, serviceCities = [], price = 0, priceMode = "Grátis";
    var expiresAt = Date.now() + 30 * 864e5;
    if (d.preco) { price = Number(d.preco); priceMode = "Preço fixo"; }
    if (kind === "aguaLuz") {
      d.horas = [3, 6, 12, 24].indexOf(Number(d.horas)) >= 0 ? Number(d.horas) : 3;
      d.oficial = !!(state.isAdmin || empresaOuAdmin());
      expiresAt = Date.now() + d.horas * 3600e3;
    }
    if (kind === "feiraRoca") { d.validade = hojeSP(); d.precoDia = hojeSP(); expiresAt = fimDoDia(hojeSP()); } /* SURPRESA-19-12: preco da feira so de hoje */
    if (kind === "chegouHoje") { d.validade = hojeSP(); expiresAt = fimDoDia(hojeSP()); } /* PRAZOS-19-12: chegou hoje acaba hoje */
    if (d.validade) {
      if (d.validade < hojeSP()) { showToast("A validade já passou. Escolha um dia de hoje em diante.", "error"); return; }
      expiresAt = fimDoDia(d.validade);
    }
    if (d.dia) {
      if (d.dia < hojeSP()) { showToast("O dia já passou. Escolha um dia de hoje em diante.", "error"); return; }
      expiresAt = fimDoDia(d.dia);
    }
    if (kind === "transporteConsulta") {
      if (d.de === d.para) { showToast("Saída e chegada precisam ser cidades diferentes.", "error"); return; }
      if (!(Number(d.lugares) >= 1)) { showToast("Informe quantos lugares livres tem.", "error"); return; }
      d.gratis = true;
      city = d.de; serviceCities = [d.para];
    }
    var photos = previewPhoto ? [previewPhoto] : [];
    if (!photos.length && existing && existing.photos && existing.photos.length) photos = existing.photos.slice();
    if (cfg.fotoObrigatoria && !photos.length) { showToast("Coloque a foto do lugar pra participar.", "error"); return; }
    if (cfg.semFoto) photos = [];
    var authorId = p ? p.id : "admin";
    var authorName = p ? (p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) : "Administração do Portal";
    if (!existing) {
      var dup = (state.ads || []).find(function (a) {
        return a.authorId === authorId && kindOf(a) === kind && !a.concludedStatus &&
          !(typeof isAdExpired === "function" && isAdExpired(a)) &&
          normalizeSearchText(a.title) === normalizeSearchText(title);
      });
      if (dup) { showToast("Você já tem uma publicação ativa com esse título aqui. Edite a que já existe.", "error"); return; }
    }
    var specific = {};
    if (bairro) specific["Bairro"] = bairro;
    var status = cfg.pendente && !state.isAdmin && !(p && p.isCEO) ? "pendente" : "aprovado";
    if (existing) {
      if (!(state.isAdmin || existing.authorId === authorId)) { showToast("Só quem publicou ou a administração pode editar.", "error"); return; }
      Object.assign(existing, {
        title: title, description: description, price: price, priceMode: priceMode,
        condition: "Não aplicável", city: city, originCity: city,
        serviceCities: serviceCities, reachAuthorized: serviceCities.length > 0,
        authorName: authorName, authorNeighborhood: bairro, protectedPhone: whatsapp,
        sonhoAlto: d, specificFields: specific,
        specificInfo: typeof composeSpecificInfo === "function" ? composeSpecificInfo(specific, "") : "",
        photos: photos, expiresAt: expiresAt, duration: "30",
        status: cfg.pendente && !state.isAdmin ? "pendente" : existing.status,
        updatedAt: Date.now()
      });
      if (window.portalAdHistory) portalAdHistory(existing, "Editado");
      if (typeof syncAdToSupabase === "function") syncAdToSupabase(existing);
      saveState(); closeModal("sonho-modal"); window.portalRenderSonhoAlto();
      showToast(cfg.pendente && !state.isAdmin ? "Editado e enviado pra análise de novo." : "Publicação atualizada!");
      return;
    }
    var ad = {
      id: "ad-" + Date.now(), authorId: authorId, authorName: authorName,
      authorNeighborhood: bairro, authorAvatarUrl: p ? p.avatarUrl || "" : "",
      protectedPhone: whatsapp, city: city, originCity: city,
      serviceCities: serviceCities, reachAuthorized: serviceCities.length > 0,
      category: cfg.cat, title: title, description: description,
      priceMode: priceMode, price: price, condition: "Não aplicável",
      specificFields: specific,
      specificInfo: typeof composeSpecificInfo === "function" ? composeSpecificInfo(specific, "") : "",
      sonhoAlto: d, duration: "30", expiresAt: expiresAt,
      videoUrl: "", photos: photos, views: 0, likes: [], comments: [],
      status: status, creditsPaid: 0, paymentStatus: "isento",
      history: [{ at: Date.now(), action: status === "pendente" ? "Enviado pra análise" : "Publicado", by: authorName }],
      createdAt: Date.now()
    };
    state.ads.unshift(ad);
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    if (p && status === "aprovado" && typeof awardLegitimateXP === "function" && state.settings.xpRules)
      awardLegitimateXP(p, state.settings.xpRules.approvedAd, "Publicação aprovada");
    saveState();
    if (p && window.syncParticipantRecord) syncParticipantRecord(p);
    closeModal("sonho-modal"); window.portalRenderSonhoAlto();
    showToast(status === "pendente"
      ? "Enviado! Aparece depois que a administração aprovar."
      : "Publicado grátis em " + city + "!");
  }
  window.portalSonhoContact = function (id) {
    if (!state.currentParticipant) {
      showToast("Faça seu cadastro ou login antes de chamar no WhatsApp.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    var owner = (state.participants || []).find(function (x) { return x.id === ad.authorId; });
    var phone = String((owner && owner.whatsapp) || ad.protectedPhone || "").replace(/\D/g, "");
    if (!phone) { showToast("Contato indisponível no momento.", "error"); return; }
    if (!phone.startsWith("55")) phone = "55" + phone;
    var kind = kindOf(ad), d = ad.sonhoAlto || {};
    var msg = "Olá! Vim pelo Portal BR-367. Vi \"" + ad.title + "\" em " + (ad.city || "") + ".";
    if (kind === "chegouHoje") msg = "Olá! Vim pelo Portal BR-367. Vi que chegou \"" + ad.title + "\" e quero reservar.";
    if (kind === "cupom") msg = "Olá! Vim pelo Portal BR-367. Quero usar o cupom \"" + (d.palavra || "") + "\".";
    if (kind === "transporteConsulta") msg = "Olá! Vim pelo Portal BR-367. Vi a ida pra consulta de " + d.de + " para " + d.para + " e quero combinar.";
    try { pushNotification("Novo interessado", "Interesse em \"" + ad.title + "\"", state.currentParticipant.firstName + " chamou no WhatsApp.", ad.authorId); } catch (e) {}
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  };
  window.portalSonhoConclude = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (!window.portalPodeApagarAd(ad)) {
      showToast("Só quem publicou ou a administração pode fazer isso.", "error"); return;
    }
    var cfg = KINDS[kindOf(ad)];
    if (!confirm("Marcar \"" + ad.title + "\" como " + cfg.done.toLowerCase() + "?")) return;
    ad.concludedStatus = cfg.done;
    if (window.portalAdHistory) portalAdHistory(ad, "Concluído como " + cfg.done);
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    window.portalRenderSonhoAlto();
    showToast("Marcado como " + cfg.done.toLowerCase() + ".");
  };

  /* ---------- Ajudante da cidade: so aprova aviso/foto da cidade dele ---------- */
  window.portalAdminToggleHelper = function (id) {
    if (!state.isAdmin) { showToast("Só a administração nomeia ajudante da cidade.", "error"); return; }
    var p = (state.participants || []).find(function (u) { return u.id === id; });
    if (!p) return;
    var nome = ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "esta pessoa";
    if (p.helperCity) {
      if (!confirm("Tirar " + nome + " de ajudante de " + p.helperCity + "?")) return;
      p.helperCity = "";
    } else {
      var cidade = prompt("Ajudante de qual cidade? " + nome + " só vai aprovar aviso e foto dessa cidade, sem acesso a dinheiro nem senha.", p.originCity || p.city || state.selectedCity);
      if (!cidade) return;
      var cidades = (state.settings && state.settings.cities) || [];
      var achou = cidades.find(function (c) { return normalizeCity(c) === normalizeCity(cidade); });
      if (!achou) { showToast("Cidade não encontrada na lista do Portal.", "error"); return; }
      p.helperCity = achou;
    }
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
    window.portalRenderSonhoAlto();
    showToast(p.helperCity ? nome + " agora ajuda em " + p.helperCity + "." : nome + " não é mais ajudante.");
  };
  window.portalHelperApprove = function (id, status) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    var kind = kindOf(ad) || (window.portalDiaKindOf ? portalDiaKindOf(ad) : "");
    var permitido = ["aviso", "rua", "concursoFoto", "receitaVovo"].indexOf(kind) >= 0;
    if (!permitido) { showToast("Guardião só aprova aviso e foto da cidade dele.", "error"); return; }
    if (!state.isAdmin && !ehAjudanteDaCidade(ad.city)) {
      showToast("Você só aprova da sua cidade de ajudante.", "error"); return;
    }
    ad.status = status;
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, status === "aprovado" ? "Aprovado" : "Recusado");
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    if (window.portalRenderDiaADia) portalRenderDiaADia();
    window.portalRenderSonhoAlto();
    showToast(status === "aprovado" ? "Aprovado e no ar." : "Recusado.");
  };
  function renderAjudante() {
    var box = $("sonho-ajudante");
    if (!box) return;
    var p = state.currentParticipant;
    if (!state.isAdmin && !(p && p.helperCity)) { box.innerHTML = ""; return; }
    var pendentes = (state.ads || []).filter(function (a) {
      var kind = kindOf(a) || (window.portalDiaKindOf ? portalDiaKindOf(a) : "");
      return a.status === "pendente" && ["aviso", "rua", "concursoFoto", "receitaVovo"].indexOf(kind) >= 0
        && (state.isAdmin || normalizeCity(a.city) === normalizeCity(p.helperCity));
    });
    box.innerHTML = '<div class="bg-sand-50 border border-sand-200 rounded-3xl p-4 space-y-2">'
      + '<p class="text-xs font-extrabold text-charcoal-900">🤝 ' + (state.isAdmin
          ? "Avisos e fotos esperando aprovação"
          : "Você é guardião de " + esc(p.helperCity) + ": aprova aviso e foto só da sua cidade, sem acesso a dinheiro nem senha.")
      + " (" + pendentes.length + ")</p>"
      + (pendentes.length ? pendentes.map(function (a) {
          return '<div class="flex flex-wrap items-center justify-between gap-2 bg-white border border-sand-200 rounded-2xl p-3">'
            + '<span class="text-xs"><strong>' + esc(a.title) + "</strong> • " + esc(a.city) + " • " + esc(a.category) + "</span>"
            + '<span class="flex gap-1.5"><button type="button" onclick="portalHelperApprove(\'' + a.id + '\',\'aprovado\')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Aprovar</button>'
            + '<button type="button" onclick="portalHelperApprove(\'' + a.id + '\',\'rejeitado\')" class="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] font-bold">Recusar</button></span></div>';
        }).join("")
        : '<p class="text-[11px] text-charcoal-800/70">Nada esperando aprovação agora.</p>')
      + "</div>";
  }

  /* ---------- Lista ---------- */
  function detalhes(ad) {
    var d = ad.sonhoAlto || {}, kind = kindOf(ad), out = [];
    if (kind === "aguaLuz") {
      out.push(d.tipo === "agua" ? "Faltou água" : d.tipo === "luz" ? "Faltou luz" : "Faltou água e luz");
      out.push("Onde: " + d.onde);
      out.push(d.oficial ? "Aviso da empresa/administração" : "Aviso de morador, não oficial");
    } else if (kind === "lixo") { out.push("Dias: " + d.dias); out.push("Bairros: " + d.bairros); }
    else if (kind === "mutirao") {
      out.push(d.tipo === "limpeza" ? "Limpeza" : d.tipo === "plantio" ? "Plantio" : "Mutirão");
      out.push("Lugar: " + d.lugar); out.push(fmtData(d.dia) + " às " + d.hora);
    } else if (kind === "rua") {
      out.push(d.tipo === "buraco" ? "Buraco na rua" : d.tipo === "lampada" ? "Lâmpada queimada" : d.tipo === "entulho" ? "Entulho pra tirar" : "Problema da rua");
      out.push("Onde: " + d.onde);
      out.push(ad.status === "aprovado" ? "Encaminhado pela administração, sem promessa de conserto" : "Esperando a administração encaminhar");
    } else if (kind === "documento") {
      out.push(d.tipo === "perdi" ? "Perdi" : "Achei"); out.push(d.docTipo);
      out.push("Onde: " + d.onde); out.push("Quando: " + fmtData(d.quando));
      out.push("Sem número de documento aqui");
    } else if (kind === "feiraRoca") { out.push("Preço de hoje: " + fmtData(d.precoDia || d.validade)); out.push("Amanhã sai sozinho"); }
    else if (kind === "cestaRoca") out.push("Entrega: " + d.diasEntrega);
    else if (kind === "chegouHoje") out.push("Reserve no WhatsApp", "Vale até " + fmtData(d.validade));
    else if (kind === "brecho") { if (d.tamanho) out.push("Tamanho: " + d.tamanho); }
    else if (kind === "veiculo") {
      out.push(d.tipo === "moto" ? "Moto" : d.tipo === "carro" ? "Carro" : "Bicicleta");
      if (d.ano) out.push("Ano: " + d.ano);
      out.push("Placa escondida");
    } else if (kind === "remedio") out.push("Atende: " + d.onde, "Remédio controlado só com receita, direto na farmácia");
    else if (kind === "doacaoBebe") out.push({ fralda: "Fralda", leite: "Leite", roupa: "Roupa de criança", outro: "Item de criança" }[d.tipo] || "Doações de itens de criança");
    else if (kind === "transporteConsulta") {
      out.push(d.de + " → " + d.para); out.push(fmtData(d.dia) + " às " + d.hora);
      out.push(d.lugares + " lugar(es) livre(s)"); out.push("Grátis, carona solidária");
    } else if (kind === "concursoFoto") out.push("Lugar: " + d.lugar, "Regulamento e prêmio ainda vão ser decididos");
    else if (kind === "receitaVovo") out.push("Mandou: " + d.quemMandou);
    else if (kind === "empresaMes") out.push("Mês: " + d.mes);
    else if (kind === "cupom") out.push("Palavra: " + d.palavra, "Desconto: " + d.desconto, "Vale até " + fmtData(d.validade));
    else if (kind === "aniversarioLoja") out.push("Aniversário: " + d.dataLoja, "Promoção até " + fmtData(d.validade));
    return out;
  }
  function visivel(ad, kind) {
    var d = ad.sonhoAlto || {};
    if (ad.paused) return false;
    if (typeof isAdExpired === "function" && isAdExpired(ad)) return false;
    var mine = window.portalPodeApagarAd(ad) || ehAjudanteDaCidade(ad.city);
    if (ad.status !== "aprovado" && !(mine && ad.status === "pendente")) return false;
    if (ad.concludedStatus && !mine) return false;
    if (!(window.portalItemInSelectedCity && portalItemInSelectedCity(ad))) return false;
    if (d.validade && d.validade < hojeSP()) return false;
    if (d.dia && d.dia < hojeSP()) return false;
    return true;
  }
  function card(ad) {
    var kind = kindOf(ad), cfg = KINDS[kind], d = ad.sonhoAlto || {};
    var mine = window.portalPodeApagarAd(ad);
    var foto = ad.photos && ad.photos[0];
    var preco = d.preco ? money(d.preco) : (kind === "doacaoBebe" || kind === "transporteConsulta" ? "Grátis" : "");
    var publicado = ad.createdAt ? new Date(Number(ad.createdAt)).toLocaleDateString("pt-BR") : "";
    return '<article id="sonho-card-' + ad.id + '" class="bg-white border border-sand-300 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">'
      + "<div>"
      + (foto ? '<div class="relative h-40 bg-sand-200"><img loading="lazy" decoding="async" src="' + esc(foto) + '" alt="' + esc(ad.title) + '" class="w-full h-full object-cover" />'
              + '<span class="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal-900/85 text-white text-[10px] font-bold">' + esc(cfg.badge) + "</span></div>"
              : '<div class="px-4 pt-4"><span class="px-2.5 py-1 rounded-full bg-charcoal-900 text-white text-[10px] font-bold">' + esc(cfg.badge) + "</span></div>")
      + '<div class="p-4 space-y-2">'
      + (preco ? '<p class="font-display font-extrabold text-lg text-terracotta-600">' + esc(preco) + "</p>" : "")
      + '<h4 class="font-display font-bold text-base text-charcoal-900 break-words leading-snug">' + esc(ad.title) + "</h4>"
      + (ad.status === "pendente" ? '<p class="text-[11px] font-extrabold text-amber-700">Em análise: só você, a administração e o ajudante da cidade veem por enquanto.</p>' : "")
      + (ad.concludedStatus ? '<p class="text-[11px] font-extrabold text-red-700">' + esc(ad.concludedStatus.toUpperCase()) + "</p>" : "")
      + '<p class="text-xs text-charcoal-800/80 break-words leading-relaxed">' + esc(ad.description || "") + "</p>"
      + '<div class="flex flex-wrap gap-1.5 text-[10px] font-bold">'
      + detalhes(ad).map(function (x) { return '<span class="px-2 py-0.5 rounded bg-sand-100">' + esc(x) + "</span>"; }).join("")
      + "</div>"
      + '<p class="text-[11px] text-charcoal-800/75">📍 ' + esc(ad.city || "") + (d.bairro ? " • " + esc(d.bairro) : "") + "</p>"
      + '<p class="text-[11px] text-charcoal-800/60">Publicou: ' + esc(ad.authorName || "") + (publicado ? " • " + esc(publicado) : "") + "</p>"
      + "</div></div>"
      + '<div class="p-4 pt-0 space-y-3">'
      + (ad.protectedPhone && !ad.concludedStatus
          ? '<button type="button" onclick="portalSonhoContact(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-brands fa-whatsapp"></i> Chamar no WhatsApp</button>' : "")
      + '<div class="flex items-center justify-between gap-2 flex-wrap text-xs pt-1 border-t border-sand-100">'
      + '<button type="button" onclick="sharePortalAd(\'' + ad.id + '\')" class="font-bold text-charcoal-800 hover:text-terracotta-600"><i class="fa-solid fa-share-nodes mr-1"></i>Compartilhar</button>'
      + '<button type="button" onclick="reportAdContent(\'' + ad.id + '\')" class="text-[11px] text-red-700 hover:underline font-semibold"><i class="fa-solid fa-flag mr-1"></i>Denunciar publicação</button>'
      + (mine
          ? (ad.concludedStatus ? "" : '<button type="button" onclick="portalOpenSonhoForm(\'' + kind + '\',\'' + ad.id + '\')" class="text-[11px] text-charcoal-900 font-bold hover:underline"><i class="fa-solid fa-pen mr-1"></i>Editar</button>')
          + (ad.concludedStatus ? "" : '<button type="button" onclick="portalSonhoConclude(\'' + ad.id + '\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>' + esc(cfg.doneBtn) + "</button>")
          + '<button type="button" onclick="deleteMyAd(\'' + ad.id + '\')" class="portal-apagar-btn"><i class="fa-solid fa-trash mr-1"></i>Apagar publicação</button>'
          : "")
      + "</div></div></article>";
  }
  var VAZIO = {
    aguaLuz: "Nenhum aviso de falta de água ou luz em <strong>{cidade}</strong> agora.",
    lixo: "A coleta de lixo de <strong>{cidade}</strong> ainda não foi cadastrada aqui.",
    mutirao: "Nenhum mutirão marcado em <strong>{cidade}</strong> agora.",
    rua: "Nenhum aviso de rua encaminhado em <strong>{cidade}</strong> agora.",
    documento: "Nenhum documento achado ou perdido em <strong>{cidade}</strong> agora.",
    feiraRoca: "Ninguém postou colheita de hoje em <strong>{cidade}</strong> ainda.",
    cestaRoca: "Nenhuma cesta da roça em <strong>{cidade}</strong> agora.",
    chegouHoje: "Nenhuma loja postou chegou hoje em <strong>{cidade}</strong> agora.",
    brecho: "Nenhuma peça de brechó em <strong>{cidade}</strong> agora.",
    veiculo: "Nenhum veículo à venda em <strong>{cidade}</strong> agora.",
    remedio: "Ninguém ofereceu busca de remédio em <strong>{cidade}</strong> ainda.",
    doacaoBebe: "Nenhuma doação de item de criança em <strong>{cidade}</strong> agora.",
    transporteConsulta: "Nenhuma ida pra consulta saindo ou chegando em <strong>{cidade}</strong> agora.",
    concursoFoto: "Nenhuma foto aprovada de <strong>{cidade}</strong> ainda. Mande a sua, foto de lugar sem rosto.",
    receitaVovo: "Nenhuma receita da vovó aprovada em <strong>{cidade}</strong> ainda.",
    empresaMes: "A empresa do mês de <strong>{cidade}</strong> ainda não foi escolhida.",
    cupom: "Nenhum cupom valendo em <strong>{cidade}</strong> agora.",
    aniversarioLoja: "Nenhum aniversário de loja em <strong>{cidade}</strong> agora."
  };

  /* ---------- Mapa do Vale + roteiro do turista ---------- */
  var mapaValeAberto = false; /* MAPA-CIDADE-ABRIR-19-12 */
  var mapaValeBusca = "";
  window.portalMapaValeToggle = function () {
    mapaValeAberto = !mapaValeAberto;
    var lista = $("sonho-mapa-lista"), btn = $("sonho-mapa-btn");
    if (lista) lista.classList.toggle("hidden", !mapaValeAberto);
    if (btn) {
      btn.setAttribute("aria-expanded", mapaValeAberto ? "true" : "false");
      btn.innerHTML = mapaValeAberto ? "✕ Fechar lista de cidades" : "🔎 Procurar cidade";
    }
    if (mapaValeAberto) {
      var campo = $("sonho-mapa-busca");
      if (campo) { try { campo.focus({ preventScroll: true }); } catch (e) { campo.focus(); } }
    }
  };
  window.portalMapaValeBusca = function (q) {
    mapaValeBusca = String(q || "");
    var t = normalizeSearchText(mapaValeBusca);
    var achou = 0;
    document.querySelectorAll("#sonho-mapa-cidades [data-mapa-cidade]").forEach(function (el) {
      var mostra = !t || el.getAttribute("data-mapa-cidade").includes(t);
      el.style.display = mostra ? "" : "none";
      if (mostra) achou++;
    });
    var vazio = $("sonho-mapa-vazio");
    if (vazio) vazio.classList.toggle("hidden", achou > 0);
  };
  function rotaLink(nome, cidade) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(nome + ", " + cidade + ", MG");
  }
  function itemRoteiro(nome, detalhe, cidade) {
    return '<div class="flex flex-wrap items-center justify-between gap-2 bg-sand-50 border border-sand-200 rounded-2xl p-3">'
      + '<span class="text-xs"><strong>' + esc(nome) + "</strong>"
      + (detalhe ? '<span class="block text-[11px] text-charcoal-800/70">' + esc(detalhe) + "</span>" : "") + "</span>"
      + '<a href="' + rotaLink(nome, cidade) + '" target="_blank" rel="noopener" class="px-2.5 py-1.5 rounded-lg bg-charcoal-900 text-white text-[11px] font-bold">Traçar rota</a></div>';
  }
  function renderRoteiro() {
    var box = $("sonho-roteiro"), mapa = $("sonho-mapa");
    if (!box) return;
    var cidade = state.selectedCity;
    var comer = (state.foodPlaces || []).filter(function (f) {
      return f.status === "aprovado" && !f.paused && normalizeCity(f.city) === normalizeCity(cidade);
    }).slice(0, 6);
    var dormir = (window.portalCompanyProfiles || []).filter(function (c) {
      return normalizeCity(c.city || c.originCity) === normalizeCity(cidade)
        && /turismo|hospedagem|pousada|hotel/i.test((c.category || "") + " " + (c.title || ""));
    }).slice(0, 6);
    var passear = (state.events || []).filter(function (e) {
      return e.status === "aprovado" && !e.paused && normalizeCity(e.city || e.originCity) === normalizeCity(cidade)
        && (!e.date || String(e.date).slice(0, 10) >= hojeSP());
    }).slice(0, 6);
    var lugares = (state.reports || []).filter(function (r) {
      return r.kind === "lugar" && r.status === "aprovado" && normalizeCity(r.city) === normalizeCity(cidade);
    }).slice(0, 6);
    function parte(titulo, itens, vazio) {
      return '<div class="space-y-2"><h4 class="font-display font-extrabold text-sm text-charcoal-900">' + titulo + " em " + esc(cidade) + "</h4>"
        + (itens.length ? itens.join("") : '<p class="text-[11px] text-charcoal-800/70">' + vazio + "</p>") + "</div>";
    }
    box.innerHTML =
      parte("🍽️ Onde comer", comer.map(function (f) { return itemRoteiro(f.title, f.category || f.address || "", cidade); }),
        "Ainda não tem lugar de comer cadastrado aqui. Quem tem restaurante ou lanchonete pode cadastrar na parte Onde Comer.")
      + parte("🛏️ Onde dormir", dormir.map(function (c) { return itemRoteiro(c.title, c.category || "", cidade); }),
        "Ainda não tem pousada ou hospedagem cadastrada aqui. Quem recebe turista pode cadastrar em Serviços e Empresas.")
      + parte("🌄 O que passear", passear.map(function (e) { return itemRoteiro(e.title, (e.date ? fmtData(String(e.date).slice(0, 10)) : "") + (e.place ? " • " + e.place : ""), cidade); })
          .concat(lugares.map(function (r) { return itemRoteiro(r.placeName || r.title, r.placeText || "", cidade); })),
        "Ainda não tem festa nem lugar cadastrado aqui. Morador pode mandar foto e texto do lugar na parte da cidade.");
    if (mapa) {
      var cidades = ((state.settings && state.settings.cities) || []).slice().sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
      var buscaMapa = normalizeSearchText(mapaValeBusca);
      mapa.innerHTML = '<span class="w-full text-[11px] font-bold text-charcoal-800/70">Mapa do Vale: abra pra procurar a cidade e ver o que tem cadastrado nela.</span>'
        + '<button type="button" id="sonho-mapa-btn" aria-expanded="' + (mapaValeAberto ? "true" : "false") + '" onclick="portalMapaValeToggle()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-extrabold shadow-sm">'
        + (mapaValeAberto ? "✕ Fechar lista de cidades" : "🔎 Procurar cidade") + "</button>"
        + '<div id="sonho-mapa-lista" class="w-full space-y-2' + (mapaValeAberto ? "" : " hidden") + '">'
        + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="sonho-mapa-busca" value="' + esc(mapaValeBusca) + '" placeholder="Escreva o nome da cidade..." oninput="portalMapaValeBusca(this.value)" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs font-semibold" />'
        + '<div id="sonho-mapa-cidades" class="flex flex-wrap gap-1.5">'
        + cidades.map(function (c) {
            var n = (state.events || []).filter(function (e) { return e.status === "aprovado" && normalizeCity(e.city || e.originCity) === normalizeCity(c); }).length
              + (state.foodPlaces || []).filter(function (f) { return f.status === "aprovado" && normalizeCity(f.city) === normalizeCity(c); }).length
              + (window.portalCompanyProfiles || []).filter(function (x) { return normalizeCity(x.city || x.originCity) === normalizeCity(c); }).length;
            var atual = normalizeCity(c) === normalizeCity(cidade);
            var bateBusca = !buscaMapa || normalizeSearchText(c).includes(buscaMapa);
            return '<button type="button" data-mapa-cidade="' + esc(normalizeSearchText(c)) + '" style="' + (bateBusca ? "" : "display:none") + '" onclick="portalSonhoIrCidade(\'' + esc(c) + '\')" class="px-2.5 py-1.5 rounded-xl text-[11px] font-bold '
              + (atual ? "bg-terracotta-500 text-white" : "bg-white border border-sand-300 text-charcoal-800") + '">'
              + esc(c.replace(/-MG$/, "")) + (n ? " (" + n + ")" : "") + "</button>";
          }).join("")
        + "</div>"
        + '<p id="sonho-mapa-vazio" class="text-[11px] font-bold text-charcoal-800/70' + (cidades.some(function (c) { return !buscaMapa || normalizeSearchText(c).includes(buscaMapa); }) ? " hidden" : "") + '">Nenhuma cidade com esse nome no Vale. Confira a escrita.</p>'
        + "</div>";
    }
  }
  window.portalSonhoIrCidade = function (cidade) {
    if (window.changeSelectedCity) changeSelectedCity(cidade);
    window.portalRenderSonhoAlto();
    if (window.portalRenderDiaADia) portalRenderDiaADia();
    var sec = $("sonho-alto");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  };

  window.portalRenderSonhoAlto = function () {
    montarSecao(); montarModal();
    Object.keys(KINDS).forEach(function (kind) {
      var grid = $("sonho-grid-" + kind);
      if (!grid) return;
      var list = (state.ads || []).filter(function (a) { return kindOf(a) === kind && visivel(a, kind); });
      list.sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
      grid.innerHTML = list.length ? list.map(card).join("")
        : '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-6 text-center text-xs text-charcoal-800/75">'
          + VAZIO[kind].replace("{cidade}", esc(state.selectedCity)) + "</div>";
    });
    renderAjudante();
    renderRoteiro();
  };

  /* ---------- Avaliacao com estrela, sem xingamento ---------- */
  window.portalRatings = window.portalRatings || [];
  function ratingsDaEmpresa(companyId) {
    return (window.portalRatings || []).filter(function (r) { return r.companyId === companyId && r.stars > 0; });
  }
  window.portalRatingHTML = function (rec) {
    if (!rec) return "";
    var list = ratingsDaEmpresa(rec.id);
    var media = list.length ? (list.reduce(function (s, r) { return s + Number(r.stars); }, 0) / list.length) : 0;
    var me = state.currentParticipant;
    var minha = me ? list.find(function (r) { return r.userId === me.id; }) : null;
    var ehMinha = me && rec.participantId === me.id;
    var comentarios = list.filter(function (r) { return r.comment && r.commentStatus === "aprovado"; });
    var html = '<div class="border-t border-sand-200 pt-4 space-y-2" data-sonho-rating="' + esc(rec.id) + '">'
      + '<h4 class="font-display font-extrabold text-sm text-charcoal-900">⭐ Avaliação de quem já foi atendido</h4>'
      + '<p class="text-xs text-charcoal-800/80">' + (list.length
          ? "Nota " + media.toFixed(1).replace(".", ",") + " de 5 • " + list.length + (list.length === 1 ? " avaliação" : " avaliações")
          : "Ainda sem avaliação. Quem já foi atendido pode dar a primeira estrela.") + "</p>"
      + comentarios.map(function (r) {
          return '<p class="text-[11px] bg-sand-50 border border-sand-200 rounded-2xl p-2.5">'
            + "⭐".repeat(Math.max(1, Math.min(5, Number(r.stars)))) + " " + esc(r.comment)
            + '<span class="block text-charcoal-800/60">— ' + esc(r.userName || "Cliente") + "</span></p>";
        }).join("");
    if (ehMinha) {
      html += '<p class="text-[11px] font-bold text-charcoal-800/70">Você não avalia a sua própria empresa, e funcionário também não.</p>';
    } else if (!me) {
      html += '<p class="text-[11px] text-charcoal-800/70">Entre na sua conta pra avaliar com estrela.</p>';
    } else {
      html += '<div class="flex flex-wrap items-center gap-1.5">'
        + [1, 2, 3, 4, 5].map(function (n) {
            var on = minha && Number(minha.stars) >= n;
            return '<button type="button" onclick="portalRateCompany(\'' + esc(rec.id) + '\',' + n + ')" aria-label="' + n + ' estrela(s)" class="text-2xl leading-none ' + (on ? "" : "opacity-30") + '">⭐</button>';
          }).join("")
        + '<span class="text-[11px] text-charcoal-800/70">' + (minha ? "Sua nota: " + minha.stars + ". Toque pra mudar." : "Toque nas estrelas pra avaliar.") + "</span></div>"
        + '<div class="flex flex-wrap gap-2"><input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="sonho-rating-comment" maxlength="180" placeholder="Comentário curto, sem xingamento (passa por análise)" class="flex-1 min-w-52 px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
        + '<button type="button" onclick="portalRateComment(\'' + esc(rec.id) + '\')" class="px-3 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-bold">Enviar comentário</button></div>';
    }
    return html + "</div>";
  };
  function salvarRating(r) {
    var i = window.portalRatings.findIndex(function (x) { return x.id === r.id; });
    if (i >= 0) window.portalRatings[i] = r; else window.portalRatings.push(r);
    if (typeof supabaseAds === "function")
      supabaseAds("POST", { id: r.id, data: Object.assign({ _type: "portal_rating" }, r) });
  }
  window.portalRateCompany = function (companyId, stars) {
    var me = state.currentParticipant;
    if (!me) { showToast("Entre na sua conta pra avaliar.", "error"); if (typeof openParticipantGate === "function") openParticipantGate(); return; }
    var rec = window.portalFindCompanyProfile ? portalFindCompanyProfile(companyId) : null;
    if (rec && rec.participantId === me.id) { showToast("Você não avalia a sua própria empresa.", "error"); return; }
    var id = "rating-" + companyId + "-" + me.id;
    var old = window.portalRatings.find(function (r) { return r.id === id; }) || {};
    salvarRating(Object.assign({}, old, {
      id: id, companyId: companyId, userId: me.id,
      userName: ((me.firstName || "") + " " + (me.lastName || "")).trim(),
      stars: stars, comment: old.comment || "", commentStatus: old.commentStatus || "",
      updatedAt: Date.now()
    }));
    showToast("Obrigado pela avaliação!");
    if (window.portalOpenCompanyProfile) portalOpenCompanyProfile(companyId, true);
  };
  window.portalRateComment = function (companyId) {
    var me = state.currentParticipant;
    if (!me) { showToast("Entre na sua conta pra comentar.", "error"); return; }
    var rec = window.portalFindCompanyProfile ? portalFindCompanyProfile(companyId) : null;
    if (rec && rec.participantId === me.id) { showToast("Você não avalia a sua própria empresa.", "error"); return; }
    var texto = val("sonho-rating-comment");
    if (!texto) { showToast("Escreva o comentário primeiro.", "error"); return; }
    var id = "rating-" + companyId + "-" + me.id;
    var old = window.portalRatings.find(function (r) { return r.id === id; });
    if (!old || !old.stars) { showToast("Primeiro toque nas estrelas pra dar a nota.", "error"); return; }
    salvarRating(Object.assign({}, old, { comment: texto, commentStatus: "pendente", updatedAt: Date.now() }));
    showToast("Comentário enviado pra análise. Sem xingamento, ele aparece aqui.");
    if (window.portalOpenCompanyProfile) portalOpenCompanyProfile(companyId, true);
  };
  window.portalAdminRatingComment = function (id, status) {
    if (!state.isAdmin) { showToast("Só a administração aprova comentário.", "error"); return; }
    var r = window.portalRatings.find(function (x) { return x.id === id; });
    if (!r) return;
    salvarRating(Object.assign({}, r, { commentStatus: status, updatedAt: Date.now() }));
    window.portalRenderSonhoAlto();
    showToast(status === "aprovado" ? "Comentário aprovado." : "Comentário recusado.");
  };
  function loadRatings() {
    if (typeof supabaseAds !== "function") return;
    supabaseAds("GET", null, "?select=id,data&data-%3E%3E_type=eq.portal_rating&order=created_at.desc&limit=200").then(function (rows) {
      (rows || []).forEach(function (row) {
        var r = row && row.data ? row.data : row;
        if (r && r._type === "portal_rating" && r.id
            && !window.portalRatings.some(function (x) { return x.id === r.id; }))
          window.portalRatings.push(r);
      });
    }).catch(function () {});
  }
  var prevCompany = window.portalOpenCompanyProfile;
  if (prevCompany) window.portalOpenCompanyProfile = function (id, keep) {
    var r = prevCompany(id, keep);
    var rec = window.portalFindCompanyProfile ? portalFindCompanyProfile(id) : null;
    var box = $("company-profile-body");
    if (rec && box && !box.querySelector("[data-sonho-rating]")) {
      var div = document.createElement("div");
      div.innerHTML = window.portalRatingHTML(rec);
      box.appendChild(div.firstChild);
    }
    return r;
  };

  /* ---------- Aviso no celular: escolha por tipo, fila pro WhatsApp ---------- */
  window.portalSaveAlertTypes = function () {
    var p = state.currentParticipant;
    if (!p) return;
    var tipos = ["oferta", "vaga", "festa", "cafe"].filter(function (t) {
      var el = $("sonho-alert-" + t);
      return el && el.checked;
    });
    p.alertTypes = tipos;
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (typeof supabaseAds === "function" && window.portalFollowKey && portalFollowKey()) {
      supabaseAds("POST", { id: "alert-" + portalFollowKey(), data: {
        _type: "portal_whatsapp_alert", id: "alert-" + portalFollowKey(),
        followerKey: portalFollowKey(), city: p.city || state.selectedCity,
        active: tipos.length > 0, alertTypes: tipos, updatedAt: Date.now() } });
    }
    showToast(tipos.length ? "Escolha guardada. O envio automático está em preparação." : "Avisos desligados.");
  };
  var prevTab = window.switchParticipantTab;
  if (typeof prevTab === "function") window.switchParticipantTab = function (tab) {
    var r = prevTab(tab);
    var body = $("participant-dashboard-body"), p = state.currentParticipant;
    if (body && p && (tab === "resumo" || tab === "perfil") && !body.querySelector("[data-sonho-alerts]")) {
      var tipos = p.alertTypes || [];
      var div = document.createElement("div");
      div.setAttribute("data-sonho-alerts", "1");
      div.className = "p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-2 mt-4";
      div.innerHTML = '<p class="font-display font-extrabold text-sm text-charcoal-900">🔔 Aviso no celular da sua cidade</p>'
        + '<p class="text-[11px] text-charcoal-800/75">Escolha o que você quer receber no WhatsApp. O envio automático está em preparação, sua escolha já fica guardada na fila.</p>'
        + [["oferta", "Oferta do dia"], ["vaga", "Vaga de emprego nova"], ["festa", "Festa e evento da cidade"], ["cafe", "☕ Pausa pro café (de tarde)"]].map(function (t) {
            return '<label class="flex items-center gap-2.5 cursor-pointer text-xs font-bold">'
              + '<input autocomplete="off" type="checkbox" id="sonho-alert-' + t[0] + '" ' + (tipos.indexOf(t[0]) >= 0 ? "checked" : "")
              + ' onchange="portalSaveAlertTypes()" class="w-5 h-5" />' + t[1] + "</label>";
          }).join("");
      body.appendChild(div);
    }
    return r;
  };

  /* ---------- Ligacoes com o que ja existe ---------- */
  var prevEdit = window.editMyAd;
  if (prevEdit) window.editMyAd = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    var kind = kindOf(ad);
    if (kind) { window.portalOpenSonhoForm(kind, id); return; }
    return prevEdit(id);
  };
  ["deleteMyAd", "renewMyAd"].forEach(function (nome) {
    var prev = window[nome];
    if (!prev) return;
    window[nome] = function (id) { var r = prev(id); window.portalRenderSonhoAlto(); return r; };
  });
  var prevRenderAds = window.renderAdsSection;
  if (typeof prevRenderAds === "function") window.renderAdsSection = function () {
    var r = prevRenderAds(); window.portalRenderSonhoAlto(); return r;
  };
  var prevChangeCity = window.changeSelectedCity;
  if (typeof prevChangeCity === "function") window.changeSelectedCity = function (cidade) {
    var r = prevChangeCity(cidade);
    try { window.portalRenderSonhoAlto(); } catch (e) {}
    return r;
  };
  try { window.portalRenderSonhoAlto(); } catch (e) {}
  setTimeout(function () { try { window.portalRenderSonhoAlto(); } catch (e) {} }, 900);
  loadRatings();
  setInterval(function () { try { window.portalRenderSonhoAlto(); } catch (e) {} }, 5 * 60 * 1000);
})();
