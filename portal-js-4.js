
/* BOCA-ABERTA-19-12: autorizacao geral da Adellia em 19/12 13:38
   ("coloca tudo, so organiza direitinho, nao faz bagunca") + regra
   de notificacao: so recebe quem segue o perfil/cidade E marcou o
   sininho; desmarcar facil em Minha Conta. Reaproveita anuncios
   (state.ads, bocaAberta.kind, sem _type), empresas, eventos,
   ajudante da cidade (guardiao), aniversario com escolha e sininho
   que ja existiam. Gratis/sem credito; valores intactos: evento
   R$ 89,90, taxi R$ 59,90/mes, socorro R$ 45,90/mes. Guia de
   comercios e selo sem preco inventado. */
(function () {
  var KINDS = {
    achadosFeira: { cat: "Achados da feira", badge: "🧺 Achado da feira", grupo: "comprar",
      titulo: "Postar achado da feira", botao: "Postar achado da feira", done: "Acabou", doneBtn: "Marcar que acabou",
      nota: "Sobrou da feira e vai vender barato no fim do dia. Vale só hoje; amanhã sai sozinho.",
      fields: [["preco", "Preço de hoje (R$) *", "number"], ["onde", "Onde retira? *", "text"]] },
    caravana: { cat: "Caravana do Vale", badge: "🚌 Caravana", grupo: "festas",
      titulo: "Organizar caravana", botao: "Organizar caravana", done: "Lotada", doneBtn: "Marcar lotada",
      nota: "Ônibus pra festa em outra cidade, com lista de quem vai. O Portal não vende passagem: combina direto com o organizador.",
      fields: [["de", "Sai de onde? *", "city"], ["para", "Vai para onde? *", "city"],
               ["dia", "Dia *", "date"], ["hora", "Hora que sai *", "time"],
               ["lugares", "Lugares no ônibus *", "number"], ["valor", "Valor por pessoa (R$, se tiver)", "number"]] },
    aniversarioCidade: { cat: "Aniversário da cidade", badge: "🎂 Aniversário da cidade", grupo: "conheca", adminOnly: true, zapOpt: true,
      titulo: "Cadastrar aniversário da cidade", botao: "Administração: aniversário da cidade", done: "Encerrado", doneBtn: "Encerrar",
      nota: "Só data confirmada, cadastrada pela administração. A contagem aparece todo ano.",
      fields: [["dia", "Data do aniversário da cidade *", "date"]] },
    quemFaz: { cat: "Quem faz por você", badge: "🙋 Quem faz por você", grupo: "servicos", pendente: true,
      titulo: "Pedir uma tarefa", botao: "Pedir uma tarefa", done: "Feito", doneBtn: "Marcar feito",
      nota: "Quem faz por você é um pedido de ajuda pontual: buscar remédio, ficar na fila, entregar encomenda ou fazer outra tarefa combinada. Uma pessoa perto pode aceitar e o valor e o encontro são combinados no WhatsApp. O pedido passa por análise; confira quem é antes de combinar.",
      fields: [["tarefa", "Qual tarefa? *", "text"], ["quando", "Quando precisa? *", "date"],
               ["valor", "Quanto paga (R$, se tiver)", "number"]] },
    fotoAntigaHoje: { cat: "Foto antiga e foto de hoje", badge: "🖼️ Antes e hoje", grupo: "conheca", pendente: true, fotoObrigatoria: true, segundaFoto: true, zapOpt: true,
      titulo: "Mandar foto antiga e foto de hoje", botao: "Mandar antes e hoje", done: "Encerrado", doneBtn: "Encerrar",
      nota: "Foto antiga do lugar do lado da foto de hoje, sem foto de rosto. Passa por aprovação e fica o nome de quem mandou.",
      fields: [["lugar", "Lugar da foto *", "text"], ["quemMandou", "Nome de quem mandou *", "text"],
               ["anoAntiga", "Ano da foto antiga (se souber)", "text"]] },
    jogoCidade: { cat: "Jogo da cidade", badge: "⚽ Jogo da cidade", grupo: "festas", pendente: true, zapOpt: true,
      titulo: "Cadastrar jogo da cidade", botao: "Cadastrar jogo", done: "Acabou", doneBtn: "Marcar que acabou",
      nota: "Placar atualizado por quem cadastrou, pelo guardião da cidade ou pela administração.",
      fields: [["timeCasa", "Time da casa *", "text"], ["timeFora", "Time visitante *", "text"],
               ["placarCasa", "Gols da casa", "number"], ["placarFora", "Gols do visitante", "number"],
               ["lugar", "Lugar do jogo *", "text"], ["dia", "Dia *", "date"], ["hora", "Hora *", "time"]] },
    receitaVoz: { cat: "Receita com voz de quem faz", badge: "🎙️ Receita com voz", grupo: "comer", pendente: true, audio: true, zapOpt: true,
      titulo: "Mandar receita com sua voz", botao: "Mandar receita com voz", done: "Encerrada", doneBtn: "Encerrar",
      nota: "Receita contada pela voz de quem faz, com o nome de quem mandou. Áudio curto, até 3 MB. Passa por aprovação.",
      fields: [["quemMandou", "Nome de quem mandou *", "text"]] },
    muralSaudade: { cat: "Mural da saudade", badge: "💌 Mural da saudade", grupo: "conheca", pendente: true, zapOpt: true, semFoto: true,
      titulo: "Mandar recado pra sua cidade", botao: "Mandar recado de saudade", done: "Encerrado", doneBtn: "Encerrar",
      nota: "Quem mora longe manda recado pra cidade. Passa por análise, sem xingamento e sem número de telefone no texto.",
      fields: [["moraOnde", "Você mora onde agora? *", "text"], ["quemMandou", "Seu nome *", "text"]] },
    bancoHoras: { cat: "Banco de horas da vizinhança", badge: "🤝 Banco de horas", grupo: "cidade", pendente: true,
      titulo: "Oferecer ou pedir ajuda por horas", botao: "Entrar no banco de horas", done: "Encerrado", doneBtn: "Encerrar",
      nota: "É uma troca de tempo entre vizinhos: você pode oferecer ou pedir ajuda. Quem ajuda ganha o mesmo número de horas como crédito para pedir outra ajuda depois (1 hora ajudada = 1 hora de crédito). Não envolve dinheiro. Combine a tarefa, o horário e o local diretamente; quem recebeu a ajuda confirma quando ela acontecer.",
      fields: [["tipo", "Você quer o quê? *", "select", [["oferece", "Ofereço ajuda"], ["precisa", "Preciso de ajuda"]]],
               ["habilidade", "Ajuda com o quê? *", "text"], ["horas", "Quantas horas? *", "number"]] },
    memoriaCidade: { cat: "Memória da cidade", badge: "📜 Memória da cidade", grupo: "conheca", pendente: true, zapOpt: true,
      titulo: "Guardar memória da cidade", botao: "Mandar foto ou história antiga", done: "Encerrado", doneBtn: "Encerrar",
      nota: "Foto antiga e história contada por morador, aprovadas e guardadas por cidade, com o nome de quem mandou.",
      fields: [["quemMandou", "Nome de quem mandou *", "text"], ["ano", "Ano aproximado (se souber)", "text"],
               ["lugar", "Lugar da foto ou da história", "text"]] },
    sinoCidade: { cat: "Sino da cidade", badge: "🔔 Sino da cidade", grupo: "cidade", sino: true, semFoto: true, zapOpt: true,
      titulo: "Tocar o sino da cidade", botao: "Administração/guardião: tocar o sino", done: "Encerrado", doneBtn: "Encerrar aviso",
      nota: "O sino da cidade é o aviso importante da cidade: falta de água, falta de luz, estrada fechada ou festa chegando. Só recebe quem segue esta cidade e marcou o sininho. Quem não segue ou não marcou não recebe nada. Faltou água? Liga 115, Copasa. Faltou luz? Liga 116, Cemig.",
      fields: [["validade", "Vale até quando? *", "date"]] },
    filaCidade: { cat: "Fila e atendimento da cidade", badge: "🎫 Atendimento da cidade", grupo: "cidade", empresaAdmin: true, semFoto: true,
      titulo: "Cadastrar atendimento", botao: "Responsável: cadastrar atendimento", done: "Encerrado", doneBtn: "Encerrar",
      nota: "Atendimento da cidade mostra listas de interesse cadastradas pelo responsável de um posto, banco, empresa ou outro local. Ela ajuda a organizar a procura antes do atendimento, mas não é senha oficial e não garante atendimento ou prioridade.",
      fields: [["lugar", "Lugar do atendimento *", "text"], ["dia", "Dia *", "date"], ["hora", "Hora *", "time"]] }
  };
  var CATS = Object.keys(KINDS).map(function (k) { return KINDS[k].cat; });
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
  function diasAte(iso) {
    var hoje = Date.parse(hojeSP() + "T12:00:00-03:00"), alvo = Date.parse(String(iso || "").slice(0, 10) + "T12:00:00-03:00");
    if (isNaN(alvo)) return null;
    return Math.round((alvo - hoje) / 864e5);
  }
  function diasAniversario(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ""));
    if (!m) return null;
    var hoje = hojeSP(), ano = Number(hoje.slice(0, 4));
    var alvo = ano + "-" + m[2] + "-" + m[3];
    if (alvo < hoje) alvo = (ano + 1) + "-" + m[2] + "-" + m[3];
    return diasAte(alvo);
  }
  function kindOf(ad) {
    if (!ad) return "";
    if (ad.bocaAberta && KINDS[ad.bocaAberta.kind]) return ad.bocaAberta.kind;
    for (var k in KINDS) if (KINDS[k].cat === ad.category) return k;
    return "";
  }
  window.portalBocaKindOf = kindOf;
  function me() { return state.currentParticipant; }
  function empresaOuAdmin() {
    return state.isAdmin || (me() && (me().isCEO || (window.portalIsCompanyAccount && portalIsCompanyAccount(me()))));
  }
  function guardiaoDaCidade(cidade) {
    var p = me();
    return !!(p && p.helperCity && normalizeCity(p.helperCity) === normalizeCity(cidade || state.selectedCity));
  }
  window.portalGuardiaoDaCidade = guardiaoDaCidade;

  /* ---------- Notificacao: so quem segue E marcou o sininho ---------- */
  function followsOf(p) { return (p && Array.isArray(p.notificationFollows)) ? p.notificationFollows : []; }
  function segueComSininho(p, tipo, id) {
    return followsOf(p).some(function (f) {
      if (!f || f.bell !== true || f.kind !== tipo) return false;
      if (tipo === "cidade") return normalizeCity(f.id) === normalizeCity(id);
      return String(f.id) === String(id);
    });
  }
  window.portalSegueComSininho = segueComSininho;
  /* Quem pode receber: segue a cidade/perfil E marcou o sininho
     (e, nos tipos oferta/vaga/festa/sino, escolheu aquele tipo).
     Quem nao segue ou nao marcou NAO entra. Sem excecao. */
  window.portalNotificationRecipients = function (opts) {
    opts = opts || {};
    return (state.participants || []).filter(function (p) {
      if (!p || p.deactivated || p.emLuto) return false;
      if (opts.profileId) return segueComSininho(p, "perfil", opts.profileId);
      var cidade = opts.city || state.selectedCity;
      if (!segueComSininho(p, "cidade", cidade)) return false;
      if (opts.type && (p.alertTypes || []).indexOf(opts.type) < 0) return false;
      return true;
    });
  };
  function salvarPessoa(p) {
    if (!p) return;
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
  }
  function sincronizarEscolha(p) {
    var tipos = p.alertTypes || [];
    var cidadeSino = followsOf(p).find(function (f) { return f.kind === "cidade" && f.bell; });
    if (typeof supabaseAds === "function" && window.portalFollowKey && portalFollowKey()) {
      supabaseAds("POST", { id: "alert-" + portalFollowKey(), data: {
        _type: "portal_whatsapp_alert", id: "alert-" + portalFollowKey(),
        followerKey: portalFollowKey(), city: cidadeSino ? cidadeSino.id : (p.city || state.selectedCity),
        active: !!cidadeSino, alertTypes: tipos,
        notificationFollows: followsOf(p), updatedAt: Date.now() } });
    }
    try { localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", cidadeSino ? "1" : "0"); } catch (e) {}
    if (window.renderWhatsAppAlertButton) renderWhatsAppAlertButton();
  }

  /* ---------- Convite pra ativar notificacao ao seguir ---------- */
  var CONVITE_CHAVE = "PORTAL_BR367_CONVITE_SINO_DEPOIS";
  function conviteGuardado() {
    try { return JSON.parse(localStorage.getItem(CONVITE_CHAVE) || "{}") || {}; }
    catch (e) { return {}; }
  }
  function conviteId(tipo, id) {
    var p = me();
    return (p ? p.id : "?") + "|" + tipo + "|" + id;
  }
  window.portalFecharConviteSino = function (lembrarDepois) {
    var caixa = document.getElementById("portal-convite-sino");
    if (caixa && lembrarDepois) {
      var guardado = conviteGuardado();
      guardado[caixa.getAttribute("data-convite-id")] = Date.now() + 7 * 24 * 60 * 60 * 1000;
      try { localStorage.setItem(CONVITE_CHAVE, JSON.stringify(guardado)); } catch (e) {}
    }
    if (caixa) caixa.remove();
  };
  window.portalMostrarConviteNotificacao = function (tipo, id, nome, acao) {
    var p = me();
    if (!p) return; /* so quem tem cadastro */
    var chave = conviteId(tipo, id);
    if (Number(conviteGuardado()[chave] || 0) > Date.now()) return;
    window.portalFecharConviteSino(false);
    var caixa = document.createElement("div");
    caixa.id = "portal-convite-sino";
    caixa.setAttribute("role", "dialog");
    caixa.setAttribute("aria-label", "Ativa as notificações pra você ficar por dentro");
    caixa.setAttribute("data-convite-id", chave);
    caixa.innerHTML = '<p class="convite-titulo">🔔 Ativa as notificações pra você ficar por dentro</p>'
      + '<p class="convite-texto">Toque no sino pra receber aviso de ' + esc(nome || id)
      + '. Só quem segue e ativa recebe. Dá pra desligar quando quiser em Minha Conta.</p>'
      + '<div class="convite-botoes">'
      + '<button type="button" class="convite-ativar" id="portal-convite-ativar">🔔 Ativar notificações</button>'
      + '<button type="button" class="convite-agora-nao" id="portal-convite-fechar">Agora não</button>'
      + '</div>';
    document.body.appendChild(caixa);
    document.getElementById("portal-convite-fechar").onclick = function () {
      window.portalFecharConviteSino(true);
    };
    document.getElementById("portal-convite-ativar").onclick = function () {
      window.portalFecharConviteSino(false);
      if (acao === "whatsapp" && window.toggleWhatsAppAlert) window.toggleWhatsAppAlert();
      else window.portalToggleFollowBell(tipo, id, nome);
    };
  };
  window.portalToggleFollowBell = function (tipo, id, nome) {
    var p = me();
    if (!p) {
      /* Visitante sem conta nao ativa sininho nem recebe notificacao. */
      showToast("Só quem tem cadastro pode ativar o sininho. Crie sua conta grátis ou entre na sua conta.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    p.notificationFollows = followsOf(p).slice();
    var i = p.notificationFollows.findIndex(function (f) {
      return f.kind === tipo && (tipo === "cidade" ? normalizeCity(f.id) === normalizeCity(id) : String(f.id) === String(id));
    });
    if (i >= 0 && p.notificationFollows[i].bell) {
      p.notificationFollows[i].bell = false;
      showToast("Sininho desmarcado. Você não recebe mais notificação de " + (nome || id) + ".");
    } else if (i >= 0) {
      p.notificationFollows[i].bell = true;
      showToast("Notificações ativadas em " + (nome || id) + ". Só quem segue e ativou recebe.");
    } else {
      p.notificationFollows.push({ kind: tipo, id: id, name: nome || id, bell: false, since: Date.now() });
      showToast("Agora você segue " + (nome || id) + ".");
      setTimeout(function () { window.portalMostrarConviteNotificacao(tipo, id, nome, "sino"); }, 350);
    }
    if (tipo === "cidade") {
      var seguindo = p.notificationFollows.some(function (f) { return f.kind === "cidade"; });
      try { localStorage.setItem("PORTAL_BR367_FOLLOWING", seguindo ? "1" : "0"); } catch (e) {}
      if (window.portalFollowSave && window.portalFollowKey) portalFollowSave(portalFollowKey(), seguindo, id);
      if (window.renderFollowPortalButton) renderFollowPortalButton();
    }
    salvarPessoa(p); sincronizarEscolha(p);
    renderBoca(); renderEscolhaNotificacao();
    if (window.portalOpenCompanyProfile && tipo === "perfil") { /* perfil aberto se atualiza ao reabrir */ }
  };
  window.portalUnfollowBell = function (tipo, id) {
    var p = me(); if (!p) return;
    p.notificationFollows = followsOf(p).filter(function (f) {
      return !(f.kind === tipo && (tipo === "cidade" ? normalizeCity(f.id) === normalizeCity(id) : String(f.id) === String(id)));
    });
    salvarPessoa(p); sincronizarEscolha(p);
    showToast("Desmarcado. Você não recebe mais notificação daqui.");
    renderBoca(); renderEscolhaNotificacao();
  };
  window.portalDesmarcarTodasNotificacoes = function () {
    var p = me(); if (!p) return;
    p.notificationFollows = [];
    p.alertTypes = [];
    p.whatsappOptIn = false;
    salvarPessoa(p); sincronizarEscolha(p);
    showToast("Tudo desmarcado. Você não recebe notificação nenhuma.");
    renderBoca(); renderEscolhaNotificacao();
  };
  /* Fila do WhatsApp + aviso dentro do Portal: SO pra quem segue
     a cidade/perfil E marcou o sininho. Envio automatico segue em
     preparacao, sem prometer pronto. */
  window.portalQueueNotification = function (opts) {
    var quem = window.portalNotificationRecipients(opts);
    quem.forEach(function (p) {
      var rec = { id: "fila-" + Date.now() + "-" + p.id, _type: "portal_whatsapp_queue",
        participantId: p.id, city: opts.city || state.selectedCity,
        profileId: opts.profileId || "", type: opts.type || "sino",
        title: opts.title || "", detail: opts.detail || "",
        status: "na fila", createdAt: Date.now(), updatedAt: Date.now() };
      if (typeof supabaseAds === "function") supabaseAds("POST", { id: rec.id, data: rec });
      try { pushNotification("Sino da cidade", rec.title, rec.detail, p.id, { sectionId: "grupo-cidade" }); } catch (e) {}
    });
    return quem.length;
  };

  /* ---------- Organizacao: poucos grupos, cada coisa num lugar ---------- */
  var GRUPOS = [
    ["comprar", "🛍️ Comprar e vender", "Anúncio, oferta, aluguel, brechó e doação."],
    ["comer", "🧭 Pra onde ir", "Onde comer e receita do dia."],
    ["servicos", "🛠️ Serviços e empresas", "Empresa, prestador, táxi, socorro e quem faz por você."],
    ["emprego", "💼 Emprego", "Vaga grátis. Currículo só direto no WhatsApp da empresa."],
    ["cidade", "🏘️ Cidade e avisos", "Sino da cidade (aviso de falta de água/luz, estrada e festa), ônibus, tempo e banco de horas."],
    ["festas", "🎉 Festas e esporte", "Agenda, jogo da cidade, caravana e contagem pra festa."],
    ["conheca", "📍 Conheça sua cidade", "Lugares, foto antiga, memória, mural da saudade e mapa do Vale."],
    ["conta", "👤 Minha conta", "Ranking, prêmio, valores, ajuda e suas escolhas."]
  ];
  function grupoBox(id) { return $("grupo-" + id + "-itens"); }
  function mover(el, grupo) {
    var box = grupoBox(grupo);
    if (!el || !box || el.parentNode === box) return;
    box.appendChild(el);
  }
  function moverSecao(id, grupo) { mover($(id), grupo); }
  function moverBloco(gridId, grupo) {
    var grid = $(gridId);
    if (!grid) return;
    var bloco = grid.closest ? grid.closest("div.space-y-3") : grid.parentNode;
    if (!bloco) return;
    bloco.classList.add("bg-white", "rounded-3xl", "border", "border-sand-300", "p-5", "sm:p-8", "shadow-sm");
    mover(bloco, grupo);
  }
  function montarGrupos() {
    var main = document.querySelector("main");
    if (!main || $("grupo-comprar")) return;
    GRUPOS.forEach(function (g) {
      var sec = document.createElement("section");
      sec.id = "grupo-" + g[0];
      sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8";
      sec.innerHTML = '<div class="border-t-2 border-terracotta-500/40 pt-4">'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">' + esc(g[1]) + "</h2>"
        + '<p class="text-xs text-charcoal-800/75 mt-0.5">' + esc(g[2]) + "</p></div>"
        + '<div id="grupo-' + g[0] + '-itens" class="space-y-2"></div>';
      main.appendChild(sec);
    });
    /* Comprar e vender */
    moverSecao("categorias-classificados", "comprar");
    ["dia-grid-oferta", "dia-grid-doacao", "dia-grid-bicho"].forEach(function (id) { moverBloco(id, "comprar"); });
    ["feiraRoca", "cestaRoca", "chegouHoje", "cupom", "aniversarioLoja", "empresaMes", "doacaoBebe"] /* VENDA-SEM-DUPLICAR-19-12: chegou hoje/cupom sao de loja, ficam aqui sem duplicar venda */
      .forEach(function (k) { moverBloco("sonho-grid-" + k, "comprar"); });
    moverSecao("alugar-imovel", "comprar");
    moverSecao("artesanato-vale", "comprar");
    /* Comer e sair */
    moverSecao("onde-comer", "comer");
    /* RECEITA-ENTRADA-19-12: receita fica na entrada, nao vai pro grupo Comer */
    moverBloco("sonho-grid-receitaVovo", "comer");
    /* Servicos e empresas */
    moverSecao("guia-turismo", "servicos");
    moverSecao("mobilidade-socorro", "servicos");
    moverBloco("sonho-grid-remedio", "servicos");
    /* Emprego: atalho claro, sem duplicar a vaga dos classificados */
    var emprego = document.createElement("div");
    emprego.className = "bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-3 my-6";
    emprego.innerHTML = '<h3 class="font-display text-lg font-extrabold text-charcoal-900">💼 Vagas de emprego — <span class="city-name-label text-terracotta-600">' + esc(state.selectedCity) + "</span></h3>"
      + '<p class="text-xs text-charcoal-800/80">Vaga é grátis, inclusive jovem aprendiz e primeiro emprego. Currículo vai só direto no WhatsApp da empresa, ninguém mais vê.</p>'
      + '<div class="flex flex-wrap gap-2">'
      + '<button type="button" onclick="portalQuickSearch(\'emprego\')" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Ver vagas da cidade</button>'
      + '<button type="button" onclick="portalQuickSearch(\'emprego\')" class="px-4 py-2.5 rounded-xl bg-white border border-sand-300 text-xs font-bold">Publicar vaga grátis</button></div>';
    grupoBox("emprego").appendChild(emprego);
    /* Cidade e avisos */
    /* REVISAO-TEXTOS-20-12: atalho pro quadro, que mora na entrada */
    if (!$("grupo-cidade-quadro")) {
      var atalhoQuadro = document.createElement("div");
      atalhoQuadro.id = "grupo-cidade-quadro";
      atalhoQuadro.className = "bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-3 my-6";
      atalhoQuadro.innerHTML = '<h3 class="font-display text-lg font-extrabold text-charcoal-900">📌 Quadro de Avisos</h3>'
        + '<p class="text-xs text-charcoal-800/80">Aviso da cidade aprovado pela administração: falta de água, falta de luz, estrada, curso e oportunidade.</p>'
        + '<button type="button" onclick="portalAbrirTelaPropria(\'avisos\')" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Ver o Quadro de Avisos</button>';
      grupoBox("cidade").appendChild(atalhoQuadro);
    }
    /* QUADRO-AVISOS-SO-ADELLIA-19-12: quadro fica na entrada, debaixo dos stories */
    ["dia-grid-achei", "dia-grid-carona", "dia-grid-farmacia", "dia-grid-onibus", "dia-grid-estrada", "dia-grid-aniversario"]
      .forEach(function (id) { moverBloco(id, "cidade"); });
    ["aguaLuz", "lixo", "mutirao", "rua", "documento", "transporteConsulta"]
      .forEach(function (k) { moverBloco("sonho-grid-" + k, "cidade"); });
    var ajudante = $("sonho-ajudante");
    if (ajudante) mover(ajudante, "cidade");
    /* Festas e esporte */
    moverSecao("agenda-eventos", "festas");
    moverSecao("fim-semana-casa", "festas"); /* INDICACAO-FILME-SERIE-19-12 */
    moverBloco("dia-grid-esporte", "festas");
    /* Conheca sua cidade */
    moverSecao("conheca-turmalina", "conheca");
    moverSecao("conheca-cidade", "conheca");
    moverBloco("sonho-grid-concursoFoto", "conheca");
    var roteiro = $("sonho-roteiro");
    if (roteiro && roteiro.parentNode) mover(roteiro.parentNode, "conheca");
    /* Minha conta */
    /* REVISAO-TEXTOS-20-12: grupo Minha conta com conta de verdade */
    if (!$("grupo-conta-atalho")) {
      var atalhoConta = document.createElement("div");
      atalhoConta.id = "grupo-conta-atalho";
      atalhoConta.className = "bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-3 my-6";
      atalhoConta.innerHTML = '<h3 class="font-display text-lg font-extrabold text-charcoal-900">👤 Entrar / Minha conta</h3>'
        + '<p class="text-xs text-charcoal-800/80">Sua conta, suas publicações, suas listas e seus avisos. Entrar é grátis.</p>'
        + '<button type="button" onclick="openParticipantGate()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white text-xs font-bold">Entrar / Minha conta</button>';
      grupoBox("conta").appendChild(atalhoConta);
    }
    moverSecao("rankings-melhor-mes", "conta");
    moverSecao("premio-br367", "conta");
    moverSecao("anuncie-aqui", "conta");
    moverSecao("central-ajuda", "conta");
    moverSecao("institucional-lgpd", "conta");
    /* Escola do Vale: cursos gratis que ja existiam, sem duplicar */
    var cursoGrid = $("dia-grid-curso");
    if (cursoGrid) {
      var blocoCurso = cursoGrid.closest ? cursoGrid.closest("div.space-y-3") : null;
      if (blocoCurso) {
        var h = blocoCurso.querySelector("h3");
        if (h) h.textContent = "🎓 Escola do Vale — cursos e aulas grátis";
        var nota = blocoCurso.querySelector("p");
        if (nota) nota.textContent = "Quem sabe e quer ensinar cadastra o curso grátis: professor, artesã, empresa, igreja, prefeitura. Quem quer aprender se inscreve. Se for pago, não entra aqui.";
        blocoCurso.classList.add("bg-white", "rounded-3xl", "border", "border-sand-300", "p-5", "sm:p-8", "shadow-sm");
        mover(blocoCurso, "cidade");
      }
    }
    var igrejaGrid = $("dia-grid-igreja");
    if (igrejaGrid) moverBloco("dia-grid-igreja", "cidade");
    /* Caixas antigas que ficaram vazias somem, sem repetir titulo */
    ["ofertas-achei-carona", "sonho-alto"].forEach(function (id) {
      var sec = $(id);
      if (sec && !sec.querySelector("[id^='dia-grid-'], [id^='sonho-grid-']")) sec.style.display = "none";
    });
    montarMenu();
  }
  function montarMenu() {
    var nav = document.querySelector("header nav");
    if (!nav || nav.querySelector("[data-grupo-menu]")) return;
    var aberto = nav.querySelector("a[href='#onde-comer']");
    var viva = nav.querySelector("a[href='#hero-portal']");
    var almocar = $("nav-almocar-lanche");
    nav.innerHTML = "";
    if (aberto) nav.appendChild(aberto);
    if (viva) nav.appendChild(viva);
    if (almocar) nav.appendChild(almocar);
    /* CONHECA-ANTES-20-12: na barra, Conheca sua cidade vem
       antes de Pra onde ir. So a barra muda de ordem; as
       secoes da pagina ficam onde estavam. */
    var ordemMenu = GRUPOS.slice();
    var iConheca = ordemMenu.findIndex(function (g) {
      return g[0] === "conheca";
    });
    if (iConheca > 0) {
      var grupoConheca = ordemMenu.splice(iConheca, 1)[0];
      var iComer = ordemMenu.findIndex(function (g) {
        return g[0] === "comer";
      });
      ordemMenu.splice(iComer >= 0 ? iComer : 0, 0, grupoConheca);
    }
    ordemMenu.forEach(function (g) {
      /* FILA-ABERTO-SEM-DUPLICAR-19-12: Emprego, Servicos e
         Empresas e Comprar e vender ja tem lugar proprio na
         pagina, nao repetem na fila do Aberto agora. */
      if (["comprar", "servicos", "emprego"].indexOf(g[0]) >= 0) return;
      var a = document.createElement("a");
      a.href = "#grupo-" + g[0];
      a.setAttribute("data-grupo-menu", g[0]);
      a.className = "px-3 py-1.5 rounded-xl bg-sand-50 border border-terracotta-500/30 text-charcoal-800 whitespace-nowrap hover:bg-sand-200 transition";
      a.textContent = g[1];
      nav.appendChild(a);
    });
  }

  /* ---------- Entrada: cidade acorda, foto do dia, parabens, contagem ---------- */
  function adsDaCidade() {
    return (state.ads || []).filter(function (a) {
      return a.status === "aprovado" && !a.paused && !a.concludedStatus
        && !(typeof isAdExpired === "function" && isAdExpired(a))
        && window.portalItemInSelectedCity && portalItemInSelectedCity(a);
    });
  }
  function resumoDoDia() {
    var cidade = state.selectedCity, hoje = hojeSP(), ads = adsDaCidade();
    var tempoEl = $("portal-weather");
    var tempo = tempoEl ? tempoEl.textContent.trim() : "";
    var oferta = ads.find(function (a) { return (a.diaADia && a.diaADia.kind === "oferta") || a.category === "Ofertas do dia"; });
    var vaga = ads.find(function (a) { return /emprego|vaga/i.test(a.category || ""); });
    var aviso = ads.find(function (a) { return a.diaADia && a.diaADia.kind === "aviso" && (a.quadroAprovadoPorAdmin || a.diaADia.publicadoPorAdmin || a.authorId === "admin" || a.authorId === "ceo-adellia"); });
    var festa = (state.events || []).filter(function (e) {
      return e.status === "aprovado" && !e.paused && normalizeCity(e.city || e.originCity) === normalizeCity(cidade)
        && String(e.startDate || e.eventDate || e.date || "").slice(0, 10) >= hoje;
    }).sort(function (a, b) {
      return String(a.startDate || a.eventDate || a.date).localeCompare(String(b.startDate || b.eventDate || b.date));
    })[0];
    var linhas = [];
    linhas.push(tempo ? "🌤️ Tempo agora: " + tempo : "🌤️ Tempo: ainda sem dado confirmado agora.");
    linhas.push(oferta ? "🏷️ Oferta: " + oferta.title : "🏷️ Oferta: nenhuma oferta cadastrada hoje.");
    linhas.push(vaga ? "💼 Vaga: " + vaga.title : "💼 Vaga: nenhuma vaga cadastrada agora.");
    linhas.push(festa ? "🎉 Festa: " + festa.title + " em " + fmtData(String(festa.startDate || festa.eventDate || festa.date).slice(0, 10))
                       : "🎉 Festa: nenhuma festa cadastrada agora.");
    linhas.push(aviso ? "📌 Aviso: " + aviso.title : "📌 Aviso: nenhum aviso novo no quadro.");
    var empresas = (window.portalCompanyProfiles || []).filter(function (u) {
      return window.portalItemInSelectedCity && portalItemInSelectedCity(u);
    });
    var posto = empresas.find(function (u) {
      return u.category === "Posto de gasolina" && window.portalCompanyOpenNow && portalCompanyOpenNow(u) === true;
    });
    linhas.push(posto ? "⛽ Posto aberto agora: " + posto.title : "⛽ Posto aberto: nenhum posto cadastrado aberto agora.");
    var livres = empresas.filter(function (u) { return window.portalIsFreeToday && portalIsFreeToday(u); });
    linhas.push(livres.length ? "🟢 Livre hoje perto de você: " + livres.slice(0, 3).map(function (u) { return u.title; }).join(", ")
                              : "🟢 Livre hoje: ninguém marcou que está livre hoje ainda.");
    var feira = ads.find(function (a) {
      return a.sonhoAlto && a.sonhoAlto.kind === "feiraRoca" && (a.sonhoAlto.precoDia || a.sonhoAlto.validade) === hoje;
    });
    linhas.push(feira ? "🥬 Preço da feira de hoje: " + feira.title : "🥬 Feira de hoje: nenhum preço postado hoje ainda.");
    return linhas;
  }
  function fotoDoDia() {
    var candidatas = adsDaCidade().filter(function (a) {
      var d = a.bocaAberta || {}, s = a.sonhoAlto || {};
      return a.photos && a.photos[0] && (d.fotoDoDia || s.fotoDoDia);
    }).sort(function (a, b) {
      return String((b.bocaAberta || b.sonhoAlto).fotoDoDia).localeCompare(String((a.bocaAberta || a.sonhoAlto).fotoDoDia));
    });
    return candidatas[0] || null;
  }
  window.portalEscolherFotoDoDia = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (!state.isAdmin && !guardiaoDaCidade(ad.city)) {
      showToast("Só a administração ou o guardião da cidade escolhe a foto do dia.", "error"); return;
    }
    if (!ad.bocaAberta) ad.bocaAberta = { kind: kindOf(ad) || "memoriaCidade" };
    ad.bocaAberta.fotoDoDia = hojeSP();
    ad.updatedAt = Date.now();
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
    showToast("Foto do dia escolhida!");
  };
  function aniversariantesHoje() {
    var hoje = hojeSP().slice(5);
    return (state.participants || []).filter(function (p) {
      return p.birthdayOptIn && p.birthdayAdult && p.birthdayDayMonth === hoje && !p.emLuto
        && !p.isCEO && p.role !== "ceo_equipe"
        && normalizeCity(p.originCity || p.city) === normalizeCity(state.selectedCity);
    });
  }
  function contagemFestas() {
    var hoje = hojeSP(), cidade = state.selectedCity, itens = [];
    (state.events || []).forEach(function (e) {
      var data = String(e.startDate || e.eventDate || e.date || "").slice(0, 10);
      if (e.status === "aprovado" && !e.paused && data >= hoje
        && normalizeCity(e.city || e.originCity) === normalizeCity(cidade))
        itens.push({ titulo: e.title, data: data, dias: diasAte(data) });
    });
    adsDaCidade().forEach(function (a) {
      if (kindOf(a) === "aniversarioCidade" && a.bocaAberta.dia)
        itens.push({ titulo: a.title, data: a.bocaAberta.dia, dias: diasAniversario(a.bocaAberta.dia) });
    });
    return itens.filter(function (i) { return i.dias != null && i.dias >= 0; })
      .sort(function (a, b) { return a.dias - b.dias; }).slice(0, 5);
  }
  function montarEntrada() {
    if ($("cidade-acorda")) return;
    var main = document.querySelector("main");
    if (!main) return;
    var sec = document.createElement("section");
    sec.id = "cidade-acorda";
    sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6";
    sec.innerHTML = '<div class="bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-4">'
      + '<div class="flex flex-wrap items-center justify-between gap-2">'
      + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">☀️ A cidade acorda — <span class="city-name-label text-terracotta-600">' + esc(state.selectedCity) + "</span></h2>"
      + '<span class="flex gap-2"><button type="button" onclick="portalOuvirCidade()" class="px-4 py-2 rounded-xl bg-charcoal-900 text-white text-xs font-bold">🔊 Ouvir avisos e ofertas</button>'
      + '<button type="button" onclick="portalPararVoz()" class="px-3 py-2 rounded-xl bg-white border border-sand-300 text-xs font-bold">Parar</button></span></div>'
      + '<div id="cidade-acorda-resumo" class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-charcoal-800"></div>'
      + '<div id="cidade-acorda-foto"></div>'
      + '<div id="cidade-acorda-parabens" class="text-xs"></div>'
      + '<div id="cidade-acorda-contagem" class="text-xs"></div>'
      + "</div>";
    var grupo = $("grupo-comprar");
    if (grupo) main.insertBefore(sec, grupo); else main.appendChild(sec);
  }
  window.portalOuvirCidade = function () {
    var texto = "Resumo de " + state.selectedCity + ". " + resumoDoDia().join(". ")
      + ". Avisos e ofertas da cidade estão no Portal BR-367.";
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      showToast("Este aparelho não tem voz pra ler agora.", "error"); return;
    }
    try {
      window.speechSynthesis.cancel();
      var fala = new SpeechSynthesisUtterance(texto);
      fala.lang = "pt-BR";
      window.speechSynthesis.speak(fala);
    } catch (e) { showToast("Não consegui ler agora neste aparelho.", "error"); }
  };
  window.portalPararVoz = function () {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  };
  function renderEntrada() {
    montarEntrada();
    var resumo = $("cidade-acorda-resumo");
    if (resumo) resumo.innerHTML = resumoDoDia().map(function (l) {
      return '<p class="bg-sand-50 border border-sand-200 rounded-2xl px-3 py-2.5">' + esc(l) + "</p>";
    }).join("");
    var fotoBox = $("cidade-acorda-foto"), foto = fotoDoDia();
    if (fotoBox) {
      fotoBox.innerHTML = foto
        ? '<div class="space-y-1.5"><h3 class="font-display font-extrabold text-sm text-charcoal-900">📷 Foto do dia do Vale</h3>'
          + '<img loading="lazy" decoding="async" src="' + esc(foto.photos[0]) + '" alt="' + esc(foto.title) + '" class="w-full h-52 object-cover rounded-3xl border border-sand-300" />'
          + '<p class="text-[11px] text-charcoal-800/75">' + esc(foto.title) + " • Foto de " + esc(foto.authorName || "morador") + " • " + esc(foto.city || "") + "</p></div>"
        : '<p class="text-[11px] text-charcoal-800/70">📷 Foto do dia: nenhuma foto aprovada escolhida ainda. Morador manda foto de lugar e a administração ou o guardião escolhe.</p>';
    }
    var parabens = $("cidade-acorda-parabens"), lista = aniversariantesHoje();
    if (parabens) parabens.innerHTML = lista.length
      ? '<p class="font-bold text-charcoal-900">🎂 Parabéns hoje: ' + lista.map(function (p) {
          return esc(((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "Aniversariante");
        }).join(", ") + "!</p>"
      : '<p class="text-charcoal-800/70">🎂 Aniversário hoje: só aparece quem marcou que quer ser lembrado aqui.</p>';
    var cont = $("cidade-acorda-contagem"), festas = contagemFestas();
    if (cont) cont.innerHTML = festas.length
      ? '<p class="font-bold text-charcoal-900">⏳ Contagem pra festa: ' + festas.map(function (f) {
          return esc(f.titulo) + (f.dias === 0 ? " é hoje" : f.dias === 1 ? " falta 1 dia" : " faltam " + f.dias + " dias");
        }).join(" • ") + "</p>"
      : '<p class="text-charcoal-800/70">⏳ Contagem pra festa: nenhuma festa com data cadastrada agora.</p>';
  }

  /* ---------- Blocos novos, cada um no seu grupo ---------- */
  function blocoKind(kind) {
    var cfg = KINDS[kind];
    return '<div class="bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-3 my-6" id="boca-bloco-' + kind + '">'
      + '<div class="flex flex-wrap items-center justify-between gap-2">'
      + '<h3 class="font-display text-lg font-extrabold text-charcoal-900">' + esc(cfg.badge) + "</h3>"
      + '<button type="button" onclick="portalOpenBocaForm(\'' + kind + '\')" class="px-4 py-2 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-bold transition shadow">'
      + esc(cfg.botao) + '<span class="portal-pago-selo">Grátis</span></button></div>'
      + '<p class="text-xs text-charcoal-800/75">' + esc(cfg.nota) + "</p>"
      + (kind === "bancoHoras" ? '<div id="boca-banco-saldo" class="text-xs font-bold text-charcoal-800"></div>' : "")
      + '<div id="boca-grid-' + kind + '" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"></div></div>';
  }
  function montarBlocos() {
    Object.keys(KINDS).forEach(function (kind) {
      if ($("boca-bloco-" + kind)) return;
      var box = grupoBox(KINDS[kind].grupo);
      if (!box) return;
      var wrap = document.createElement("div");
      wrap.innerHTML = blocoKind(kind);
      box.appendChild(wrap.firstChild);
    });
    if (!$("boca-pendentes")) {
      var pend = document.createElement("div");
      pend.id = "boca-pendentes";
      var cidade = grupoBox("cidade");
      if (cidade) cidade.insertBefore(pend, cidade.firstChild);
    }
    if (!$("saudade-caminho")) {
      var box = grupoBox("conheca");
      if (box) {
        var div = document.createElement("div");
        div.id = "saudade-caminho";
        div.className = "bg-white rounded-3xl border border-sand-300 p-5 sm:p-8 shadow-sm space-y-3 my-6";
        box.appendChild(div);
      }
    }
  }
  function renderSaudade() {
    var box = $("saudade-caminho");
    if (!box) return;
    var p = me(), cidade = state.selectedCity;
    var seguindo = p && segueComSininho(p, "cidade", cidade);
    box.innerHTML = '<h3 class="font-display text-lg font-extrabold text-charcoal-900">🏠 Mora longe e quer matar a saudade?</h3>'
      + '<p class="text-xs text-charcoal-800/80">Siga sua cidade de origem e marque o sininho: você vê foto, festa e aviso dela, e só recebe notificação porque seguiu e marcou. Dá pra desmarcar quando quiser em Minha Conta.</p>'
      + (p ? "" : '<p class="text-[11px] font-bold text-charcoal-800/80">Só quem tem cadastro pode ativar o sininho. Visitante sem conta não recebe notificação.</p>')
      + '<div class="flex flex-wrap gap-2">'
      + '<button type="button" onclick="portalToggleFollowBell(\'cidade\',\'' + esc(cidade) + '\',\'' + esc(cidade) + '\')" class="px-4 py-2.5 rounded-xl ' + (seguindo ? "bg-charcoal-900 text-white" : "bg-terracotta-500 text-white") + ' text-xs font-bold">'
      + (seguindo ? "🔔 Seguindo " + esc(cidade) + " — desmarcar sininho" : "Seguir " + esc(cidade)) + "</button>"
      + '<a href="#grupo-conheca" class="px-4 py-2.5 rounded-xl bg-white border border-sand-300 text-xs font-bold">Ver fotos e lugares</a>'
      + '<a href="#grupo-festas" class="px-4 py-2.5 rounded-xl bg-white border border-sand-300 text-xs font-bold">Ver festas</a>'
      + '<a href="#grupo-cidade" class="px-4 py-2.5 rounded-xl bg-white border border-sand-300 text-xs font-bold">Ver avisos</a></div>';
  }

  /* ---------- Formulario ---------- */
  var previewPhoto = "", previewPhoto2 = "", previewAudio = "";
  function fillCities(sel, selected) {
    if (!sel) return;
    var cidades = ((state.settings && state.settings.cities) || []).slice()
      .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
    sel.innerHTML = cidades.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("");
    sel.value = selected && cidades.indexOf(selected) >= 0 ? selected : state.selectedCity;
  }
  function montarModal() {
    if ($("boca-modal")) return;
    var m = document.createElement("div");
    m.id = "boca-modal";
    m.className = "fixed inset-0 z-50 hidden bg-charcoal-900/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto";
    m.innerHTML = '<div class="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden my-auto">'
      + '<div class="flex items-center justify-between px-5 py-4 border-b border-sand-200">'
      + '<h3 id="boca-modal-title" class="font-display font-extrabold text-lg">Publicar</h3>'
      + '<button type="button" onclick="closeModal(\'boca-modal\')" class="text-charcoal-800 font-bold px-2" aria-label="Fechar">✕</button></div>'
      + '<form autocomplete="off" id="boca-form" onsubmit="portalSubmitBoca(event)" class="p-5 sm:p-6 space-y-3 text-xs max-h-[82vh] overflow-y-auto">'
      + '<input type="hidden" id="ba-edit-id" value="" /><input type="hidden" id="ba-kind" value="" />'
      + '<p id="ba-nota" class="text-[11px] font-bold text-charcoal-800/80"></p>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1">Título *</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="ba-title" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1">Conte mais *</label>'
      + '<textarea data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" id="ba-description" rows="3" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl"></textarea></div>'
      + '<div id="ba-fields" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>'
      + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'
      + '<div><label class="font-bold text-charcoal-800 block mb-1">Bairro ou comunidade</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="text" id="ba-bairro" placeholder="Ex: Centro" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<div><label class="font-bold text-charcoal-800 block mb-1" id="ba-whatsapp-label">Seu WhatsApp para contato *</label>'
      + '<input data-lpignore="true" data-1p-ignore data-form-type="other" autocomplete="off" type="tel" id="ba-whatsapp" placeholder="(38) 99999-9999" inputmode="tel" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div></div>'
      + '<div id="ba-photo-wrap"><label class="font-bold text-charcoal-800 block mb-1" id="ba-photo-label">Foto (só do produto, item, bicho ou lugar. Foto de rosto é proibida)</label>'
      + '<input autocomplete="off" type="file" id="ba-photo" accept="image/*" onchange="portalBocaPhotoPreview(this,1)" class="w-full text-[11px] bg-sand-50 border border-sand-300 rounded-xl p-2" />'
      + '<div id="ba-photo-preview" class="hidden mt-2"></div></div>'
      + '<div id="ba-photo2-wrap" class="hidden"><label class="font-bold text-charcoal-800 block mb-1">Foto de hoje do mesmo lugar</label>'
      + '<input autocomplete="off" type="file" id="ba-photo2" accept="image/*" onchange="portalBocaPhotoPreview(this,2)" class="w-full text-[11px] bg-sand-50 border border-sand-300 rounded-xl p-2" />'
      + '<div id="ba-photo2-preview" class="hidden mt-2"></div></div>'
      + '<div id="ba-audio-wrap" class="hidden"><label class="font-bold text-charcoal-800 block mb-1">Áudio da receita (curto, até 3 MB)</label>'
      + '<input autocomplete="off" type="file" id="ba-audio" accept="audio/*" onchange="portalBocaAudioPreview(this)" class="w-full text-[11px] bg-sand-50 border border-sand-300 rounded-xl p-2" /></div>'
      + '<button type="submit" id="ba-submit-btn" class="w-full py-3 rounded-xl bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold shadow-md transition">Publicar grátis</button>'
      + "</form></div>";
    document.body.appendChild(m);
  }
  window.portalBocaPhotoPreview = async function (input, qual) {
    var files = input && input.files;
    var box = $(qual === 2 ? "ba-photo2-preview" : "ba-photo-preview");
    if (qual === 2) previewPhoto2 = ""; else previewPhoto = "";
    if (!files || !files.length) { if (box) { box.innerHTML = ""; box.classList.add("hidden"); } return; }
    var data = await readFilesAsCompressedDataURLs(files, 1);
    if (data[0] && data[0].url) {
      if (qual === 2) previewPhoto2 = data[0].url; else previewPhoto = data[0].url;
      if (box) {
        box.innerHTML = '<img loading="lazy" decoding="async" src="' + esc(data[0].url) + '" alt="Foto escolhida" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />';
        box.classList.remove("hidden");
      }
    }
  };
  window.portalBocaAudioPreview = function (input) {
    previewAudio = "";
    var file = input && input.files && input.files[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { showToast("Áudio grande demais. Grave um áudio curto, até 3 MB.", "error"); input.value = ""; return; }
    var reader = new FileReader();
    reader.onload = function () { previewAudio = String(reader.result || ""); };
    reader.readAsDataURL(file);
  };
  function podePublicar(kind, cfg) {
    if (cfg.adminOnly) return state.isAdmin;
    if (cfg.sino) return state.isAdmin || guardiaoDaCidade(state.selectedCity);
    if (cfg.empresaAdmin) return empresaOuAdmin();
    return true;
  }
  window.portalOpenBocaForm = function (kind, editId) {
    montarGrupos(); montarBlocos(); montarModal();
    if (!me() && !state.isAdmin) {
      showToast("Faça seu cadastro ou login para publicar.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    var cfg = KINDS[kind];
    if (!cfg) return;
    if (!podePublicar(kind, cfg)) {
      showToast(cfg.sino ? "Só a administração ou o guardião da cidade toca o sino."
        : cfg.adminOnly ? "Isso só a administração cadastra."
        : "Isso só o responsável pelo lugar ou a administração cadastra.", "error");
      return;
    }
    var ad = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (ad) kind = kindOf(ad) || kind;
    cfg = KINDS[kind];
    if (ad && ad.concludedStatus) { showToast("Isso já foi encerrado e não edita mais.", "error"); return; }
    var podeEditar = ad && (state.isAdmin || (me() && me().id === ad.authorId)
      || (kind === "jogoCidade" && guardiaoDaCidade(ad.city)));
    if (ad && !podeEditar) { showToast("Só quem publicou, o guardião da cidade (no jogo) ou a administração pode editar.", "error"); return; }
    var d = (ad && ad.bocaAberta) || {};
    $("ba-kind").value = kind;
    $("ba-edit-id").value = ad ? ad.id : "";
    $("boca-modal-title").textContent = ad ? "Editar: " + cfg.titulo : cfg.titulo;
    $("ba-nota").textContent = cfg.nota;
    $("ba-submit-btn").textContent = ad ? "Salvar alterações"
      : (cfg.pendente && !state.isAdmin ? "Enviar pra análise" : "Publicar grátis");
    $("ba-title").value = ad ? ad.title : "";
    $("ba-description").value = ad ? ad.description : "";
    $("ba-bairro").value = d.bairro || (ad && ad.authorNeighborhood) || "";
    $("ba-whatsapp").value = (ad && ad.protectedPhone) || (me() ? me().whatsapp || "" : "");
    $("ba-whatsapp-label").textContent = cfg.zapOpt ? "Seu WhatsApp para contato (se quiser)" : "Seu WhatsApp para contato *";
    $("ba-fields").innerHTML = cfg.fields.map(function (f) {
      var id = "ba-f-" + f[0], input;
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
      var el = $("ba-f-" + f[0]);
      if (!el) return;
      if (f[2] === "city") fillCities(el, d[f[0]] || state.selectedCity);
      else if (d[f[0]] != null && d[f[0]] !== "") el.value = d[f[0]];
      else if (["validade", "dia", "quando"].indexOf(f[0]) >= 0) el.value = hojeSP();
      else if (f[2] !== "select") el.value = "";
    });
    $("ba-photo-wrap").classList.toggle("hidden", !!cfg.semFoto);
    $("ba-photo-label").textContent = kind === "fotoAntigaHoje"
      ? "Foto antiga do lugar (sem foto de rosto)"
      : "Foto (só do produto, item, bicho ou lugar. Foto de rosto é proibida)";
    $("ba-photo2-wrap").classList.toggle("hidden", !cfg.segundaFoto);
    $("ba-audio-wrap").classList.toggle("hidden", !cfg.audio);
    ["ba-photo", "ba-photo2", "ba-audio"].forEach(function (id) { var el = $(id); if (el) el.value = ""; });
    previewPhoto = ""; previewPhoto2 = ""; previewAudio = "";
    [1, 2].forEach(function (n) {
      var box = $(n === 2 ? "ba-photo2-preview" : "ba-photo-preview");
      var foto = ad && ad.photos && ad.photos[n - 1];
      if (box) {
        box.innerHTML = foto ? '<img loading="lazy" decoding="async" src="' + esc(foto) + '" alt="Foto atual" class="w-20 h-20 rounded-xl object-cover border border-sand-300" />' : "";
        box.classList.toggle("hidden", !foto);
      }
    });
    closeModal("participant-dashboard-modal");
    openModal("boca-modal");
  };
  window.portalSubmitBoca = async function (e) {
    e.preventDefault();
    if (e.target.dataset.portalPosting) return;
    e.target.dataset.portalPosting = "1";
    try { await submitBoca(); } finally { delete e.target.dataset.portalPosting; }
  };
  async function submitBoca() {
    var p = me();
    if (!p && !state.isAdmin) { showToast("Faça seu cadastro ou login para publicar.", "error"); return; }
    var kind = val("ba-kind"), cfg = KINDS[kind];
    if (!cfg || !podePublicar(kind, cfg)) { showToast("Você não pode publicar isso aqui.", "error"); return; }
    var editId = val("ba-edit-id");
    var existing = editId ? (state.ads || []).find(function (a) { return a.id === editId; }) : null;
    if (existing && existing.concludedStatus) { showToast("Isso já foi encerrado e não edita mais.", "error"); return; }
    var title = val("ba-title"), description = val("ba-description");
    var bairro = val("ba-bairro"), whatsapp = val("ba-whatsapp");
    if (!title) { showToast("Coloque o título.", "error"); $("ba-title").focus(); return; }
    if (!description) { showToast("Conte mais na descrição.", "error"); $("ba-description").focus(); return; }
    if (!cfg.zapOpt && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Informe o WhatsApp para contato, com DDD, ex.: (38) 99999-9999.", "error"); $("ba-whatsapp").focus(); return;
    }
    if (cfg.zapOpt && whatsapp && !window.portalValidWhatsApp(whatsapp)) {
      showToast("Confira o WhatsApp ou deixe o campo vazio.", "error"); $("ba-whatsapp").focus(); return;
    }
    if (kind === "muralSaudade" && /\d{8,}/.test(title + " " + description)) {
      showToast("Não coloque número de telefone no recado.", "error"); return;
    }
    var d = Object.assign({}, existing && existing.bocaAberta, { kind: kind, bairro: bairro });
    var falta = "";
    cfg.fields.forEach(function (f) {
      var v = val("ba-f-" + f[0]);
      d[f[0]] = f[2] === "number" && v !== "" ? Number(v) : v;
      if (f[1].indexOf("*") >= 0 && v === "") falta = f[1].replace(" *", "");
    });
    if (falta) { showToast("Informe: " + falta + ".", "error"); return; }
    var city = state.selectedCity, serviceCities = [], price = 0, priceMode = "Grátis";
    var expiresAt = Date.now() + 365 * 864e5;
    if (d.preco) { price = Number(d.preco); priceMode = "Preço fixo"; }
    if (kind === "achadosFeira") { d.validade = hojeSP(); expiresAt = fimDoDia(hojeSP()); }
    if (d.validade) {
      if (d.validade < hojeSP()) { showToast("A validade já passou.", "error"); return; }
      expiresAt = fimDoDia(d.validade);
    }
    if (d.dia && kind !== "aniversarioCidade") {
      if (d.dia < hojeSP()) { showToast("O dia já passou.", "error"); return; }
      expiresAt = fimDoDia(d.dia);
    }
    if (kind === "caravana") {
      if (d.de === d.para) { showToast("Saída e chegada precisam ser cidades diferentes.", "error"); return; }
      if (!(Number(d.lugares) >= 1)) { showToast("Informe quantos lugares tem.", "error"); return; }
      if (!Array.isArray(d.passageiros)) d.passageiros = [];
      city = d.de; serviceCities = [d.para];
    }
    if (kind === "bancoHoras" && !(Number(d.horas) > 0)) { showToast("Informe quantas horas.", "error"); return; }
    if (kind === "sinoCidade") d.somenteInscritos = true;
    var photos = [];
    if (previewPhoto) photos.push(previewPhoto);
    else if (existing && existing.photos && existing.photos[0]) photos.push(existing.photos[0]);
    if (cfg.segundaFoto) {
      if (previewPhoto2) photos[1] = previewPhoto2;
      else if (existing && existing.photos && existing.photos[1]) photos[1] = existing.photos[1];
    }
    if (cfg.fotoObrigatoria && !photos[0]) { showToast("Coloque a foto antiga do lugar.", "error"); return; }
    if (cfg.semFoto) photos = [];
    if (previewAudio) d.audioUrl = previewAudio;
    var authorId = p ? p.id : "admin";
    var authorName = p ? (p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) : "Administração do Portal";
    if (!existing) {
      var dup = (state.ads || []).find(function (a) {
        return a.authorId === authorId && kindOf(a) === kind && !a.concludedStatus
          && !(typeof isAdExpired === "function" && isAdExpired(a))
          && normalizeSearchText(a.title) === normalizeSearchText(title);
      });
      if (dup) { showToast("Você já tem uma publicação ativa com esse título aqui. Edite a que já existe.", "error"); return; }
    }
    var specific = {};
    if (bairro) specific["Bairro"] = bairro;
    var status = cfg.pendente && !state.isAdmin && !(p && p.isCEO) ? "pendente" : "aprovado";
    if (existing) {
      var podeEditar = state.isAdmin || existing.authorId === authorId
        || (kind === "jogoCidade" && guardiaoDaCidade(existing.city));
      if (!podeEditar) { showToast("Só quem publicou ou a administração pode editar.", "error"); return; }
      Object.assign(existing, {
        title: title, description: description, price: price, priceMode: priceMode,
        condition: "Não aplicável", city: city, originCity: city,
        serviceCities: serviceCities, reachAuthorized: serviceCities.length > 0,
        authorName: authorName, authorNeighborhood: bairro, protectedPhone: whatsapp,
        bocaAberta: d, specificFields: specific,
        specificInfo: typeof composeSpecificInfo === "function" ? composeSpecificInfo(specific, "") : "",
        photos: photos, expiresAt: expiresAt, duration: "365",
        status: cfg.pendente && !state.isAdmin && existing.authorId === authorId ? "pendente" : existing.status,
        updatedAt: Date.now()
      });
      if (window.portalAdHistory) portalAdHistory(existing, "Editado");
      if (typeof syncAdToSupabase === "function") syncAdToSupabase(existing);
      saveState(); closeModal("boca-modal"); renderBoca();
      showToast("Publicação atualizada!");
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
      bocaAberta: d, duration: "365", expiresAt: expiresAt,
      videoUrl: "", photos: photos, views: 0, likes: [], comments: [],
      status: status, creditsPaid: 0, paymentStatus: "isento",
      history: [{ at: Date.now(), action: status === "pendente" ? "Enviado pra análise" : "Publicado", by: authorName }],
      createdAt: Date.now()
    };
    state.ads.unshift(ad);
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    if (kind === "sinoCidade" && status === "aprovado") {
      var n = window.portalQueueNotification({ city: city, type: "sino", title: title, detail: description });
      showToast("Sino tocado só pra quem segue " + city + " e marcou o sininho (" + n + " pessoa(s) na fila).");
    }
    saveState();
    closeModal("boca-modal"); renderBoca();
    if (kind !== "sinoCidade") showToast(status === "pendente"
      ? "Enviado! Aparece depois que a administração ou o guardião aprovar."
      : "Publicado grátis em " + city + "!");
  }
  window.portalBocaContact = function (id) {
    if (!me()) {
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
    var msg = "Olá! Vim pelo Portal BR-367. Vi \"" + ad.title + "\" em " + (ad.city || "") + " e quero combinar.";
    window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  };
  window.portalBocaConclude = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (!(state.isAdmin || (me() && me().id === ad.authorId))) {
      showToast("Só quem publicou ou a administração pode fazer isso.", "error"); return;
    }
    var cfg = KINDS[kindOf(ad)];
    if (!confirm("Marcar \"" + ad.title + "\" como " + cfg.done.toLowerCase() + "?")) return;
    ad.concludedStatus = cfg.done;
    ad.updatedAt = Date.now();
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
    showToast("Marcado como " + cfg.done.toLowerCase() + ".");
  };
  window.portalBocaApprove = function (id, status) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad || !kindOf(ad)) return;
    if (!state.isAdmin && !guardiaoDaCidade(ad.city)) {
      showToast("Você só aprova da sua cidade de guardião.", "error"); return;
    }
    ad.status = status;
    ad.updatedAt = Date.now();
    if (window.portalAdHistory) portalAdHistory(ad, status === "aprovado" ? "Aprovado" : "Recusado");
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
    showToast(status === "aprovado" ? "Aprovado e no ar." : "Recusado.");
  };
  window.portalCaravanaEntrar = function (id) {
    var p = me();
    if (!p) { showToast("Entre na sua conta pra entrar na lista da caravana.", "error"); if (window.openParticipantGate) openParticipantGate(); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    var d = ad.bocaAberta;
    if (!Array.isArray(d.passageiros)) d.passageiros = [];
    var i = d.passageiros.findIndex(function (x) { return x.id === p.id; });
    if (i >= 0) {
      d.passageiros.splice(i, 1);
      showToast("Você saiu da lista da caravana.");
    } else {
      if (d.passageiros.length >= Number(d.lugares || 0)) { showToast("Caravana lotada.", "error"); return; }
      d.passageiros.push({ id: p.id, name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || p.commercialName || "Passageiro", at: Date.now() });
      showToast("Você entrou na lista. Combine direto com o organizador.");
    }
    ad.updatedAt = Date.now();
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
  };
  window.portalFilaEntrar = function (id) {
    var p = me();
    if (!p) { showToast("Entre na sua conta pra entrar na lista de interesse.", "error"); if (window.openParticipantGate) openParticipantGate(); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    var d = ad.bocaAberta;
    if (!Array.isArray(d.interessados)) d.interessados = [];
    var i = d.interessados.findIndex(function (x) { return x.id === p.id; });
    if (i >= 0) { d.interessados.splice(i, 1); showToast("Você saiu da lista de interesse."); }
    else {
      d.interessados.push({ id: p.id, name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || "Interessado", at: Date.now() });
      showToast("Você entrou na lista de interesse. Isso não é senha oficial.");
    }
    ad.updatedAt = Date.now();
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
  };
  window.portalBancoHorasConfirmar = function (id) {
    var p = me();
    if (!p) { showToast("Entre na sua conta pra confirmar a ajuda.", "error"); if (window.openParticipantGate) openParticipantGate(); return; }
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (ad.authorId === p.id) { showToast("Quem confirma é a outra pessoa, não quem publicou.", "error"); return; }
    var d = ad.bocaAberta;
    if (!Array.isArray(d.confirmacoes)) d.confirmacoes = [];
    if (d.confirmacoes.some(function (x) { return x.id === p.id; })) { showToast("Você já confirmou esta ajuda."); return; }
    d.confirmacoes.push({ id: p.id, name: ((p.firstName || "") + " " + (p.lastName || "")).trim() || "Vizinho", horas: Number(d.horas || 0), at: Date.now() });
    ad.updatedAt = Date.now();
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    renderBoca();
    showToast("Ajuda confirmada no banco de horas.");
  };
  function saldoBancoHoras(p) {
    var saldo = 0;
    (state.ads || []).forEach(function (a) {
      if (kindOf(a) !== "bancoHoras" || a.status !== "aprovado") return;
      var d = a.bocaAberta || {};
      (d.confirmacoes || []).forEach(function (c) {
        var horas = Number(c.horas || d.horas || 0);
        if (d.tipo === "oferece" && a.authorId === p.id) saldo += horas;
        if (d.tipo === "oferece" && c.id === p.id) saldo -= horas;
        if (d.tipo === "precisa" && c.id === p.id) saldo += horas;
        if (d.tipo === "precisa" && a.authorId === p.id) saldo -= horas;
      });
    });
    return saldo;
  }

  /* ---------- Lista ---------- */
  function detalhes(ad) {
    var d = ad.bocaAberta || {}, kind = kindOf(ad), out = [];
    if (kind === "achadosFeira") out.push("Só hoje", "Retira: " + d.onde);
    else if (kind === "caravana") {
      out.push(d.de + " → " + d.para, fmtData(d.dia) + " às " + d.hora);
      out.push((d.passageiros || []).length + " de " + d.lugares + " lugar(es) na lista");
      out.push("Sem venda de passagem pelo Portal");
    } else if (kind === "aniversarioCidade") {
      var dias = diasAniversario(d.dia);
      out.push("Data confirmada: " + fmtData(d.dia));
      out.push(dias === 0 ? "É hoje!" : dias === 1 ? "Falta 1 dia" : "Faltam " + dias + " dias");
    } else if (kind === "quemFaz") {
      out.push("Tarefa: " + d.tarefa, "Quando: " + fmtData(d.quando));
      if (d.valor) out.push("Paga " + money(d.valor));
    } else if (kind === "fotoAntigaHoje") {
      out.push("Lugar: " + d.lugar, "Mandou: " + d.quemMandou);
      if (d.anoAntiga) out.push("Foto antiga de " + d.anoAntiga);
    } else if (kind === "jogoCidade") {
      out.push(d.timeCasa + " " + Number(d.placarCasa || 0) + " × " + Number(d.placarFora || 0) + " " + d.timeFora);
      out.push("Lugar: " + d.lugar, fmtData(d.dia) + " às " + d.hora);
    } else if (kind === "receitaVoz") out.push("Mandou: " + d.quemMandou, d.audioUrl ? "Tem áudio da receita" : "Sem áudio ainda");
    else if (kind === "muralSaudade") out.push("Mora em " + d.moraOnde, "Recado de " + d.quemMandou);
    else if (kind === "bancoHoras") {
      out.push(d.tipo === "precisa" ? "Precisa de ajuda" : "Oferece ajuda");
      out.push(d.habilidade, d.horas + " hora(s), sem dinheiro");
      out.push((d.confirmacoes || []).length + " confirmação(ões)");
    } else if (kind === "memoriaCidade") {
      out.push("Mandou: " + d.quemMandou);
      if (d.ano) out.push("Ano aproximado: " + d.ano);
      if (d.lugar) out.push("Lugar: " + d.lugar);
    } else if (kind === "sinoCidade") {
      out.push("Só pra quem segue a cidade e marcou o sininho", "Vale até " + fmtData(d.validade));
    } else if (kind === "filaCidade") {
      out.push("Lugar: " + d.lugar, fmtData(d.dia) + " às " + d.hora);
      out.push((d.interessados || []).length + " na lista de interesse", "Não é senha oficial");
    }
    return out.filter(Boolean);
  }
  function visivel(ad) {
    var d = ad.bocaAberta || {}, kind = kindOf(ad);
    if (ad.paused) return false;
    if (typeof isAdExpired === "function" && isAdExpired(ad) && kind !== "aniversarioCidade" && kind !== "memoriaCidade") return false;
    var mine = window.portalPodeApagarAd(ad) || guardiaoDaCidade(ad.city);
    if (ad.status !== "aprovado" && !(mine && ad.status === "pendente")) return false;
    if (ad.concludedStatus && !mine) return false;
    if (!(window.portalItemInSelectedCity && portalItemInSelectedCity(ad))) return false;
    if (d.validade && d.validade < hojeSP()) return false;
    if (d.dia && kind !== "aniversarioCidade" && d.dia < hojeSP() && kind !== "jogoCidade") return false;
    return true;
  }
  function card(ad) {
    var kind = kindOf(ad), cfg = KINDS[kind], d = ad.bocaAberta || {};
    var mine = window.portalPodeApagarAd(ad);
    var podeFotoDia = (state.isAdmin || guardiaoDaCidade(ad.city))
      && ad.status === "aprovado" && ad.photos && ad.photos[0]
      && ["fotoAntigaHoje", "memoriaCidade"].indexOf(kind) >= 0;
    var preco = d.preco ? money(d.preco) : (d.valor && kind === "caravana" ? money(d.valor) : "");
    var publicado = ad.createdAt ? new Date(Number(ad.createdAt)).toLocaleDateString("pt-BR") : "";
    var fotos = "";
    if (kind === "fotoAntigaHoje" && ad.photos && ad.photos.length) {
      fotos = '<div class="grid grid-cols-2 gap-1 p-3 pb-0">'
        + '<figure><img loading="lazy" decoding="async" src="' + esc(ad.photos[0]) + '" alt="Foto antiga" class="w-full h-32 object-cover rounded-2xl" /><figcaption class="text-[10px] font-bold text-center mt-1">Antes</figcaption></figure>'
        + (ad.photos[1]
          ? '<figure><img loading="lazy" decoding="async" src="' + esc(ad.photos[1]) + '" alt="Foto de hoje" class="w-full h-32 object-cover rounded-2xl" /><figcaption class="text-[10px] font-bold text-center mt-1">Hoje</figcaption></figure>'
          : '<div class="h-32 rounded-2xl bg-sand-100 border border-sand-200 flex items-center justify-center text-[11px] font-bold text-charcoal-800/70 p-2 text-center">Foto de hoje ainda não mandada</div>')
        + "</div>";
    } else if (ad.photos && ad.photos[0]) {
      fotos = '<div class="relative h-40 bg-sand-200"><img loading="lazy" decoding="async" src="' + esc(ad.photos[0]) + '" alt="' + esc(ad.title) + '" class="w-full h-full object-cover" /></div>';
    }
    var listaExtra = "";
    if (kind === "caravana" && (mine || guardiaoDaCidade(ad.city))) {
      listaExtra = '<p class="text-[11px] text-charcoal-800/80"><strong>Quem vai:</strong> '
        + ((d.passageiros || []).map(function (x) { return esc(x.name); }).join(", ") || "ninguém ainda") + "</p>";
    }
    if (kind === "filaCidade" && mine) {
      listaExtra = '<p class="text-[11px] text-charcoal-800/80"><strong>Lista de interesse:</strong> '
        + ((d.interessados || []).map(function (x) { return esc(x.name); }).join(", ") || "ninguém ainda") + "</p>";
    }
    var acaoExtra = "";
    if (kind === "caravana" && !ad.concludedStatus)
      acaoExtra = '<button type="button" onclick="portalCaravanaEntrar(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">Quero ir / sair da lista</button>';
    if (kind === "filaCidade" && !ad.concludedStatus)
      acaoExtra = '<button type="button" onclick="portalFilaEntrar(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">Entrar / sair da lista de interesse</button>';
    if (kind === "bancoHoras" && !ad.concludedStatus && !(me() && me().id === ad.authorId))
      acaoExtra = '<button type="button" onclick="portalBancoHorasConfirmar(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">Confirmar ajuda feita</button>';
    return '<article id="boca-card-' + ad.id + '" class="bg-white border border-sand-300 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">'
      + "<div>" + fotos
      + '<div class="p-4 space-y-2">'
      + '<span class="px-2.5 py-1 rounded-full bg-charcoal-900 text-white text-[10px] font-bold">' + esc(cfg.badge) + "</span>"
      + (preco ? '<p class="font-display font-extrabold text-lg text-terracotta-600">' + esc(preco) + "</p>" : "")
      + '<h4 class="font-display font-bold text-base text-charcoal-900 break-words leading-snug">' + esc(ad.title) + "</h4>"
      + (ad.status === "pendente" ? '<p class="text-[11px] font-extrabold text-amber-700">Em análise: só você, a administração e o guardião da cidade veem por enquanto.</p>' : "")
      + (ad.concludedStatus ? '<p class="text-[11px] font-extrabold text-red-700">' + esc(ad.concludedStatus.toUpperCase()) + "</p>" : "")
      + '<p class="text-xs text-charcoal-800/80 break-words leading-relaxed">' + esc(ad.description || "") + "</p>"
      + (d.audioUrl ? '<audio controls preload="none" src="' + esc(d.audioUrl) + '" class="w-full"></audio>' : "")
      + '<div class="flex flex-wrap gap-1.5 text-[10px] font-bold">'
      + detalhes(ad).map(function (x) { return '<span class="px-2 py-0.5 rounded bg-sand-100">' + esc(x) + "</span>"; }).join("")
      + "</div>" + listaExtra
      + '<p class="text-[11px] text-charcoal-800/75">📍 ' + esc(ad.city || "") + (d.bairro ? " • " + esc(d.bairro) : "") + "</p>"
      + '<p class="text-[11px] text-charcoal-800/60">Publicou: ' + esc(ad.authorName || "") + (publicado ? " • " + esc(publicado) : "") + "</p>"
      + "</div></div>"
      + '<div class="p-4 pt-0 space-y-3">' + acaoExtra
      + (ad.protectedPhone && !ad.concludedStatus
          ? '<button type="button" onclick="portalBocaContact(\'' + ad.id + '\')" class="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition"><i class="fa-brands fa-whatsapp"></i> Chamar no WhatsApp</button>' : "")
      + '<div class="flex items-center justify-between gap-2 flex-wrap text-xs pt-1 border-t border-sand-100">'
      + '<button type="button" onclick="sharePortalAd(\'' + ad.id + '\')" class="font-bold text-charcoal-800 hover:text-terracotta-600"><i class="fa-solid fa-share-nodes mr-1"></i>Compartilhar</button>'
      + '<button type="button" onclick="reportAdContent(\'' + ad.id + '\')" class="text-[11px] text-red-700 hover:underline font-semibold"><i class="fa-solid fa-flag mr-1"></i>Denunciar publicação</button>'
      + (podeFotoDia ? '<button type="button" onclick="portalEscolherFotoDoDia(\'' + ad.id + '\')" class="text-[11px] font-bold text-terracotta-700 hover:underline">📷 Foto do dia</button>' : "")
      + (mine || (kind === "jogoCidade" && guardiaoDaCidade(ad.city))
          ? (ad.concludedStatus ? "" : '<button type="button" onclick="portalOpenBocaForm(\'' + kind + '\',\'' + ad.id + '\')" class="text-[11px] text-charcoal-900 font-bold hover:underline"><i class="fa-solid fa-pen mr-1"></i>Editar</button>')
          : "")
      + (mine
          ? (ad.concludedStatus ? "" : '<button type="button" onclick="portalBocaConclude(\'' + ad.id + '\')" class="text-[11px] text-emerald-700 font-bold hover:underline"><i class="fa-solid fa-check mr-1"></i>' + esc(cfg.doneBtn) + "</button>")
          + '<button type="button" onclick="deleteMyAd(\'' + ad.id + '\')" class="portal-apagar-btn"><i class="fa-solid fa-trash mr-1"></i>Apagar publicação</button>'
          : "")
      + "</div></div></article>";
  }
  var VAZIO = {
    achadosFeira: "Nenhum achado da feira hoje em <strong>{cidade}</strong>.",
    caravana: "Nenhuma caravana saindo ou chegando em <strong>{cidade}</strong> agora.",
    aniversarioCidade: "O aniversário de <strong>{cidade}</strong> ainda não foi cadastrado com data confirmada.",
    quemFaz: "Nenhum pedido de tarefa em <strong>{cidade}</strong> agora.",
    fotoAntigaHoje: "Nenhuma foto antiga aprovada de <strong>{cidade}</strong> ainda.",
    jogoCidade: "Nenhum jogo cadastrado em <strong>{cidade}</strong> agora.",
    receitaVoz: "Nenhuma receita aprovada em <strong>{cidade}</strong> ainda.",
    muralSaudade: "Nenhum recado de saudade pra <strong>{cidade}</strong> ainda.",
    bancoHoras: "Ninguém entrou no banco de horas de <strong>{cidade}</strong> ainda.",
    memoriaCidade: "Nenhuma memória aprovada de <strong>{cidade}</strong> ainda.",
    sinoCidade: "O sino de <strong>{cidade}</strong> não tocou agora. Quando tiver aviso importante — falta de água, falta de luz, estrada ou festa — aparece aqui. Só recebe quem segue a cidade e marcou o sininho.",
    filaCidade: "Nenhum atendimento cadastrado em <strong>{cidade}</strong> agora."
  };
  function renderPendentes() {
    var box = $("boca-pendentes");
    if (!box) return;
    var p = me();
    if (!state.isAdmin && !(p && p.helperCity)) { box.innerHTML = ""; return; }
    var pendentes = (state.ads || []).filter(function (a) {
      return kindOf(a) && a.status === "pendente"
        && (state.isAdmin || normalizeCity(a.city) === normalizeCity(p.helperCity));
    });
    box.innerHTML = '<div class="bg-sand-50 border border-sand-200 rounded-3xl p-4 space-y-2 my-6">'
      + '<p class="text-xs font-extrabold text-charcoal-900">🤝 ' + (state.isAdmin
          ? "Publicações esperando aprovação"
          : "Você é guardião de " + esc(p.helperCity) + ": aprova aviso e foto só da sua cidade, sem acesso a dinheiro nem senha.")
      + " (" + pendentes.length + ")</p>"
      + (pendentes.length ? pendentes.map(function (a) {
          return '<div class="flex flex-wrap items-center justify-between gap-2 bg-white border border-sand-200 rounded-2xl p-3">'
            + '<span class="text-xs"><strong>' + esc(a.title) + "</strong> • " + esc(a.city) + " • " + esc(a.category) + "</span>"
            + '<span class="flex gap-1.5"><button type="button" onclick="portalBocaApprove(\'' + a.id + '\',\'aprovado\')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Aprovar</button>'
            + '<button type="button" onclick="portalBocaApprove(\'' + a.id + '\',\'rejeitado\')" class="px-2.5 py-1.5 rounded-lg bg-amber-600 text-white text-[11px] font-bold">Recusar</button></span></div>';
        }).join("")
        : '<p class="text-[11px] text-charcoal-800/70">Nada esperando aprovação agora.</p>')
      + "</div>";
  }
  function renderBoca() {
    montarGrupos(); montarBlocos(); montarEntrada();
    var comprar = grupoBox("comprar");
    var achadoFeira = $("boca-bloco-achadosFeira");
    var colheitaGrid = $("sonho-grid-feiraRoca");
    var colheitaFeira = colheitaGrid && colheitaGrid.closest("div.space-y-3");
    if (comprar && achadoFeira && colheitaFeira &&
        achadoFeira.parentNode === comprar && colheitaFeira.parentNode === comprar) {
      comprar.insertBefore(achadoFeira, colheitaFeira);
    }
    Object.keys(KINDS).forEach(function (kind) {
      var grid = $("boca-grid-" + kind);
      if (!grid) return;
      var list = (state.ads || []).filter(function (a) { return kindOf(a) === kind && visivel(a); });
      list.sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
      grid.innerHTML = list.length ? list.map(card).join("")
        : '<div class="col-span-full bg-sand-50 border border-sand-200 rounded-3xl p-6 text-center text-xs text-charcoal-800/75">'
          + VAZIO[kind].replace("{cidade}", esc(state.selectedCity)) + "</div>";
    });
    var saldo = $("boca-banco-saldo");
    if (saldo) saldo.textContent = me()
      ? "Seu saldo no banco de horas: " + saldoBancoHoras(me()) + " hora(s). Ajudou, ganha hora. Recebeu ajuda, usa hora."
      : "Entre na sua conta pra ver seu saldo de horas.";
    renderPendentes();
    renderSaudade();
    renderEntrada();
  }
  window.portalRenderBocaAberta = renderBoca;

  /* ---------- Selo de confianca: so admin concede, sem preco ---------- */
  window.portalAdminToggleSelo = function (companyId) {
    if (!state.isAdmin) { showToast("Só a administração concede o selo de confiança.", "error"); return; }
    var rec = (window.portalCompanyProfilesAll || []).find(function (c) { return c.id === companyId; });
    var p = (state.participants || []).find(function (u) {
      return rec ? u.id === rec.participantId : u.id === String(companyId).replace(/^company-/, "");
    });
    var atual = !!((rec && (rec.seloConfianca || (rec.companyProfile && rec.companyProfile.seloConfianca))) || (p && p.seloConfianca));
    var novo = !atual;
    if (p) { p.seloConfianca = novo; salvarPessoa(p); }
    if (rec) {
      rec.seloConfianca = novo;
      if (!rec.companyProfile) rec.companyProfile = {};
      rec.companyProfile.seloConfianca = novo;
      rec.updatedAt = Date.now();
      if (typeof supabaseAds === "function")
        supabaseAds("POST", { id: rec.id, data: Object.assign({ _type: "company_profile" }, rec) });
    }
    saveState();
    if (window.renderDirectorySection) renderDirectorySection();
    if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
    showToast(novo ? "Selo de confiança concedido." : "Selo de confiança retirado.");
  };
  window.portalSeloHTML = function (rec) {
    var tem = rec && (rec.seloConfianca || (rec.companyProfile && rec.companyProfile.seloConfianca));
    return tem ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">✅ Empresa conferida</span>' : "";
  };

  /* ---------- Minha Conta: escolha de notificacao, desmarcar facil ---------- */
  function renderEscolhaNotificacao() {
    var box = document.querySelector("[data-boca-notificacoes]");
    if (!box || !me()) return;
    var p = me(), tipos = p.alertTypes || [], follows = followsOf(p);
    var cidadeAtual = state.selectedCity;
    var segueCidade = segueComSininho(p, "cidade", cidadeAtual);
    box.innerHTML = '<p class="font-display font-extrabold text-sm text-charcoal-900">🔔 Notificação só pra quem é inscrito</p>'
      + '<p class="text-[11px] text-charcoal-800/80">Só recebe notificação quem segue o perfil ou a cidade <strong>e</strong> marcou o sininho. Quem não segue ou não marcou não recebe nada. Dá pra desmarcar aqui quando quiser.</p>'
      + '<div class="flex flex-wrap gap-2">'
      + '<button type="button" onclick="portalToggleFollowBell(\'cidade\',\'' + esc(cidadeAtual) + '\',\'' + esc(cidadeAtual) + '\')" class="px-3 py-2 rounded-xl ' + (segueCidade ? "bg-charcoal-900 text-white" : "bg-terracotta-500 text-white") + ' text-[11px] font-bold">'
      + (segueCidade ? "🔔 Seguindo " + esc(cidadeAtual) + " — desmarcar sininho" : "Seguir " + esc(cidadeAtual)) + "</button>"
      + '<button type="button" onclick="portalDesmarcarTodasNotificacoes()" class="px-3 py-2 rounded-xl bg-white border border-red-300 text-red-700 text-[11px] font-bold">Desmarcar tudo</button>' + '</div>'
      + '<p class="text-[11px] text-charcoal-800/70">O aviso automático no WhatsApp ainda está em preparação.</p>'
      + [["oferta", "Oferta do dia"], ["vaga", "Vaga de emprego nova"], ["festa", "Festa e evento da cidade"], ["sino", "Sino da cidade — aviso de falta de água/luz, estrada e festa (só quem segue a cidade e marcou o sininho)"], ["cafe", "☕ Pausa pro café (de tarde)"]]
        .map(function (t) {
          return '<label class="flex items-center gap-2.5 cursor-pointer text-xs font-bold">'
            + '<input autocomplete="off" type="checkbox" id="boca-alert-' + t[0] + '" ' + (tipos.indexOf(t[0]) >= 0 ? "checked" : "")
            + ' onchange="portalSaveAlertTypes()" class="w-5 h-5" />' + t[1] + "</label>";
        }).join("")
      + (follows.length
          ? '<div class="space-y-1.5"><p class="text-[11px] font-extrabold text-charcoal-900">Você segue:</p>'
            + follows.map(function (f) {
                return '<div class="flex flex-wrap items-center justify-between gap-2 bg-white border border-sand-200 rounded-2xl px-3 py-2">'
                  + '<span class="text-[11px] font-bold">' + (f.kind === "cidade" ? "🏘️ " : "👤 ") + esc(f.name || f.id)
                  + (f.bell ? " 🔔" : " (sininho desmarcado)") + "</span>"
                  + '<button type="button" onclick="portalUnfollowBell(\'' + f.kind + '\',\'' + esc(f.id) + '\')" class="text-[11px] font-bold text-red-700 hover:underline">Desmarcar</button></div>';
              }).join("") + "</div>"
          : '<p class="text-[11px] text-charcoal-800/70">Você ainda não segue nenhuma cidade ou perfil com sininho. Sem marcar, não recebe notificação.</p>')
      + '<p class="text-[11px] text-charcoal-800/70">O envio automático no WhatsApp está em preparação. Sua escolha já fica guardada na fila, só pra quem é inscrito.</p>';
  }
  window.portalRenderEscolhaNotificacao = renderEscolhaNotificacao;
  window.portalSaveAlertTypes = function () {
    var p = me();
    if (!p) return;
    var tipos = ["oferta", "vaga", "festa", "sino", "cafe"].filter(function (t) {
      var el = $("boca-alert-" + t) || $("sonho-alert-" + t);
      return el && el.checked;
    });
    p.alertTypes = tipos;
    salvarPessoa(p);
    sincronizarEscolha(p);
    showToast(tipos.length
      ? "Escolha guardada. Só recebe quem segue e marcou o sininho."
      : "Tipos de aviso desmarcados.");
    renderEscolhaNotificacao();
  };
  var prevTab = window.switchParticipantTab;
  if (typeof prevTab === "function") window.switchParticipantTab = function (tab) {
    var r = prevTab(tab);
    var body = $("participant-dashboard-body"), p = me();
    if (body && p && (tab === "resumo" || tab === "perfil" || tab === "config")) {
      var antigo = body.querySelector("[data-sonho-alerts]");
      if (antigo) antigo.remove();
      if (!body.querySelector("[data-boca-notificacoes]")) {
        var div = document.createElement("div");
        div.setAttribute("data-boca-notificacoes", "1");
        div.className = "p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-2 mt-4";
        body.appendChild(div);
      }
      renderEscolhaNotificacao();
    }
    return r;
  };
  /* Perfil da empresa: seguir o perfil + sininho daquele perfil */
  var prevCompany = window.portalOpenCompanyProfile;
  if (typeof prevCompany === "function") window.portalOpenCompanyProfile = function (id, keep) {
    var r = prevCompany(id, keep);
    var rec = window.portalFindCompanyProfile ? portalFindCompanyProfile(id) : null;
    var box = $("company-profile-body");
    if (rec && box && !box.querySelector("[data-boca-perfil]")) {
      var p = me(), seguindo = p && segueComSininho(p, "perfil", rec.id);
      var div = document.createElement("div");
      div.setAttribute("data-boca-perfil", "1");
      div.className = "px-5 sm:px-6 pb-5 space-y-2";
      div.innerHTML = (window.portalSeloHTML(rec)
          ? '<p>' + window.portalSeloHTML(rec) + ' <span class="text-[11px] text-charcoal-800/70">Selo dado pela administração, depois de conferir a empresa.</span></p>' : "")
        + '<button type="button" onclick="portalToggleFollowBell(\'perfil\',\'' + esc(rec.id) + '\',\'' + esc(rec.title || "este perfil") + '\');portalOpenCompanyProfile(\'' + esc(rec.id) + '\',true)" class="px-4 py-2.5 rounded-xl ' + (seguindo ? "bg-charcoal-900 text-white" : "bg-terracotta-500 text-white") + ' text-xs font-bold">'
        + (seguindo ? "🔔 Seguindo este perfil — desmarcar sininho" : "Seguir este perfil") + "</button>"
        + '<p class="text-[11px] text-charcoal-800/70">Só quem tem cadastro, segue este perfil e marcou o sininho recebe notificação dele. Visitante sem conta não ativa o sininho. Dá pra desmarcar aqui ou em Minha Conta.</p>';
      box.appendChild(div);
    }
    return r;
  };

  /* ---------- Ligacoes com o que ja existe ---------- */
  var prevEdit = window.editMyAd;
  if (prevEdit) window.editMyAd = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    var kind = kindOf(ad);
    if (kind) { window.portalOpenBocaForm(kind, id); return; }
    return prevEdit(id);
  };
  ["deleteMyAd", "renewMyAd"].forEach(function (nome) {
    var prev = window[nome];
    if (!prev) return;
    window[nome] = function (id) { var r = prev(id); renderBoca(); return r; };
  });
  var prevRenderAds = window.renderAdsSection;
  if (typeof prevRenderAds === "function") window.renderAdsSection = function () {
    var r = prevRenderAds(); renderBoca(); return r;
  };
  var prevChangeCity = window.changeSelectedCity;
  if (typeof prevChangeCity === "function") window.changeSelectedCity = function (cidade) {
    var r = prevChangeCity(cidade);
    try { renderBoca(); } catch (e) {}
    return r;
  };
  try { renderBoca(); } catch (e) {}
  setTimeout(function () { try { renderBoca(); } catch (e) {} }, 900);
  setInterval(function () { try { renderBoca(); } catch (e) {} }, 5 * 60 * 1000);
})();

;

(function(){function portalComoChegarLugares(){document.querySelectorAll("#conheca-turmalina [data-place]").forEach(function(card){if(card.tagName==="BUTTON"||card.querySelector(".portal-como-chegar"))return;var nome=card.getAttribute("data-place");if(!nome||/\b(rios?|barragens?|ribeir[aã]o)\b/i.test(nome))return;/*SEM-COMO-CHEGAR-RIOS-19-12*/var a=document.createElement("a");a.className="portal-como-chegar inline-block mt-1 px-3 py-1.5 rounded-xl bg-charcoal-900 text-white text-[11px] font-extrabold";a.target="_blank";a.rel="noopener";a.href="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(nome+", Turmalina MG");a.textContent="🧭 Como chegar";var alvo=card.querySelector("div:last-child")||card;alvo.appendChild(a);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",portalComoChegarLugares);else portalComoChegarLugares();
setTimeout(portalComoChegarLugares,800);setTimeout(portalComoChegarLugares,2500);})();

;

(function () {
  function $(id) { return document.getElementById(id); }
  /* Horario livre do cadastro ("seg a sex, 8h as 18h", "24 horas",
     "6h as 22h"): aberto/fechado pelo horario de Minas. Sem horario
     que de pra ler, nao inventa: devolve null. */
  window.portalCompanyOpenNow = function (rec) {
    var cp = (rec && rec.companyProfile) || {};
    var texto = String(cp.hours || rec.hours || "").toLowerCase();
    /* Dia de festa/feriado informado pela empresa manda no horario */
    if (cp.hoursFestaDia && cp.hoursFestaDia === hojeSP2() && cp.hoursFesta) {
      texto = String(cp.hoursFesta).toLowerCase();
      if (/fechado|nao abre|não abre/.test(texto)) return false;
    }
    if (!texto) return null;
    if (/24\s*h|24 horas|dia e noite/.test(texto)) return true;
    var horas = [];
    var re = /(\d{1,2})(?:[:h](\d{2})?)?/g, m;
    while ((m = re.exec(texto)) && horas.length < 2) {
      var h = Number(m[1]), min = Number(m[2] || 0);
      if (h >= 0 && h <= 24 && min < 60) horas.push((h % 24) + ":" + String(min).padStart(2, "0"));
    }
    if (horas.length < 2) return null;
    if (typeof isPlaceOpenNow === "function") return isPlaceOpenNow(horas[0], horas[1]);
    return null;
  };
  window.portalOpenNowOnly = function () {
    var c = $("company-open-now-only"); return Boolean(c && c.checked);
  };
  /* Busca rapida nova, sem quebrar as que ja existem */
  var prevQuick = window.portalQuickSearch;
  window.portalQuickSearch = function (kind) {
    if (kind !== "posto" && kind !== "livre" && kind !== "emprego") return prevQuick && prevQuick(kind);
    if (kind === "emprego") { window.portalAbrirTelaPropria("emprego"); return; }
    document.querySelectorAll("[data-quick]").forEach(function (b) {
      var on = b.getAttribute("data-quick") === kind;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.classList.toggle("bg-terracotta-500", on);
      b.classList.toggle("text-white", on);
      b.classList.toggle("bg-white", !on);
    });
    var busca = $("company-filter-search"); if (busca) busca.value = "";
    var hero = $("hero-search-input"); if (hero) hero.value = "";
    var cat = $("company-filter-category");
    var aberto = $("company-open-now-only");
    var livre = $("company-free-today-only");
    if (kind === "posto") {
      if (cat) cat.value = "Posto de gasolina";
      if (aberto) aberto.checked = true;
      if (livre) livre.checked = false;
    } else {
      if (cat) cat.value = "ALL";
      if (livre) livre.checked = true;
      if (aberto) aberto.checked = false;
    }
    if (typeof renderDirectorySection === "function") renderDirectorySection();
    var guia = $("guia-turismo");
    if (guia) guia.scrollIntoView({ behavior: "smooth" });
  };
  /* Entrega hoje na roca: loja marca hoje, morador acha. Amanha sai. */
  function hojeSP2() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  window.portalEntregaRocaHoje = function (rec) {
    return !!rec && (rec.companyProfile || {}).deliversRocaTodayDate === hojeSP2();
  };
  window.portalRocaTodayOnly = function () {
    var c = $("company-roca-today-only"); return Boolean(c && c.checked);
  };
  window.portalToggleEntregaRocaHoje = function () {
    var p = state.currentParticipant;
    if (!p) { showToast("Entre na sua conta de empresa para marcar.", "error"); return; }
    if (!p.companyProfile) p.companyProfile = {};
    var hoje = hojeSP2();
    p.companyProfile.deliversRoca = true;
    p.companyProfile.deliversRocaTodayDate =
      p.companyProfile.deliversRocaTodayDate === hoje ? "" : hoje;
    p.updatedAt = Date.now(); saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    if (window.syncCompanyProfile) syncCompanyProfile(p);
    var rec = (window.portalCompanyProfilesAll || []).find(function (c) { return c.participantId === p.id; });
    if (rec) {
      if (!rec.companyProfile) rec.companyProfile = {};
      rec.companyProfile.deliversRoca = true;
      rec.companyProfile.deliversRocaTodayDate = p.companyProfile.deliversRocaTodayDate;
      rec.updatedAt = Date.now();
      if (typeof supabaseAds === "function")
        supabaseAds("POST", { id: rec.id, data: Object.assign({ _type: "company_profile" }, rec) });
    }
    if (typeof renderDirectorySection === "function") renderDirectorySection();
    showToast(p.companyProfile.deliversRocaTodayDate
      ? "Marcado: você entrega hoje na roça. Amanhã sai sozinho."
      : "Tirado o entrega hoje na roça.");
  };
  var prevBadge = window.portalFreeTodayBadge;
  if (prevBadge) window.portalFreeTodayBadge = function (rec) {
    var html = prevBadge(rec) || "";
    var mine = state.currentParticipant && rec && rec.participantId === state.currentParticipant.id;
    var hojeEntrega = window.portalEntregaRocaHoje(rec);
    var extra = hojeEntrega
      ? '<p class="text-[11px] font-extrabold text-emerald-700">🚜 Entrega hoje na roça'
        + ((rec.companyProfile || {}).rocaWhere ? ": " + String(rec.companyProfile.rocaWhere).replace(/</g, "&lt;") : "") + "</p>" : "";
    if (mine) extra += '<button type="button" onclick="portalToggleEntregaRocaHoje()" class="px-3 py-1.5 rounded-xl '
      + (hojeEntrega ? "bg-emerald-600 text-white" : "bg-white border-2 border-emerald-600 text-emerald-700")
      + ' text-xs font-extrabold">' + (hojeEntrega ? "Entrego hoje na roça ✓ (toque pra tirar)" : "Entrego hoje na roça") + "</button>";
    if (!extra) return html;
    return html + '<div class="flex flex-wrap items-center gap-2">' + extra + "</div>";
  };
  /* Responde rapido: destaque de confianca sem preco. Criterio simples
     e honesto: a administracao confere que a empresa responde no
     WhatsApp no mesmo dia e marca; se parar de responder, tira. */
  window.portalAdminToggleRespondeRapido = function (id) {
    if (!state.isAdmin) { showToast("Só a administração marca responde rápido.", "error"); return; }
    var rec = (window.portalCompanyProfilesAll || []).find(function (c) {
      return c.id === id || c.participantId === String(id).replace(/^company-/, "");
    });
    if (!rec) return;
    if (!rec.companyProfile) rec.companyProfile = {};
    var novo = !rec.companyProfile.respondeRapido;
    if (novo && !confirm("Marcar " + (rec.title || "esta empresa") + " como responde rápido? Só marque se você conferiu que ela responde no WhatsApp no mesmo dia. Sem preço: é destaque de confiança."))
      return;
    rec.companyProfile.respondeRapido = novo;
    rec.updatedAt = Date.now();
    var p = (state.participants || []).find(function (u) { return u.id === rec.participantId; });
    if (p) {
      if (!p.companyProfile) p.companyProfile = {};
      p.companyProfile.respondeRapido = novo; p.updatedAt = Date.now();
      if (window.syncParticipantRecord) syncParticipantRecord(p);
    }
    if (typeof supabaseAds === "function")
      supabaseAds("POST", { id: rec.id, data: Object.assign({ _type: "company_profile" }, rec) });
    saveState();
    if (typeof renderDirectorySection === "function") renderDirectorySection();
    if (typeof renderAdminCentralModule === "function") renderAdminCentralModule();
    showToast(novo ? "Marcado: responde rápido." : "Tirado o responde rápido.");
  };
  var prevSelo = window.portalSeloHTML;
  window.portalSeloHTML = function (rec) {
    var html = prevSelo ? prevSelo(rec) : "";
    if (rec && (rec.companyProfile || {}).respondeRapido)
      html += ' <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-extrabold" title="A administração conferiu: responde no WhatsApp no mesmo dia">⚡ Responde rápido</span>';
    var cp2 = (rec && rec.companyProfile) || {};
    if (cp2.marmitaAlmoco)
      html += ' <span class="px-2 py-0.5 rounded-full bg-orange-100 text-orange-900 text-[10px] font-extrabold">🍱 Marmita no almoço'
        + (cp2.marmitaBairros ? ": " + String(cp2.marmitaBairros).replace(/</g, "&lt;") : "") + "</span>";
    if (cp2.hoursFestaDia && cp2.hoursFesta && cp2.hoursFestaDia >= hojeSP2())
      html += ' <span class="px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 text-[10px] font-extrabold">🎉 Festa/feriado '
        + cp2.hoursFestaDia.split("-").reverse().join("/") + ": "
        + String(cp2.hoursFesta).replace(/</g, "&lt;") + "</span>";
    return html;
  };
  /* Festa chegando: contagem, foto e quem vai (so com cadastro) */
  function esc2(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v); }
  function proximaFesta() {
    var hoje = hojeSP2();
    return (state.events || []).filter(function (e) {
      var data = String(e.startDate || e.eventDate || e.date || "").slice(0, 10);
      return e.status === "aprovado" && !e.paused && !e.cancelled && data >= hoje
        && window.portalItemInSelectedCity && portalItemInSelectedCity(e);
    }).sort(function (a, b) {
      return String(a.startDate || a.eventDate || a.date).localeCompare(String(b.startDate || b.eventDate || b.date));
    })[0] || null;
  }
  window.portalEuVouFesta = function (id) {
    var p = state.currentParticipant;
    if (!p) {
      showToast("Só quem tem cadastro marca que vai. Crie sua conta grátis ou entre.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    var ev = (state.events || []).find(function (e) { return e.id === id; });
    if (!ev) return;
    if (!Array.isArray(ev.quemVai)) ev.quemVai = [];
    var i = ev.quemVai.indexOf(p.id);
    if (i >= 0) ev.quemVai.splice(i, 1); else ev.quemVai.push(p.id);
    ev.updatedAt = Date.now(); saveState();
    if (window.syncPortalItem) syncPortalItem("evento", ev);
    renderFestaChegando();
    showToast(i >= 0 ? "Tirado o seu nome de quem vai." : "Marcado: você vai! 🎉");
  };
  function renderFestaChegando() {
    var acorda = $("cidade-acorda");
    if (!acorda) return;
    var box = $("festa-chegando");
    if (!box) {
      box = document.createElement("div");
      box.id = "festa-chegando";
      var cont = $("cidade-acorda-contagem");
      if (cont && cont.parentNode) cont.parentNode.insertBefore(box, cont.nextSibling);
      else acorda.appendChild(box);
    }
    var ev = proximaFesta();
    if (!ev) {
      box.innerHTML = '<p class="text-[11px] text-charcoal-800/70">🎉 Festa chegando: nenhuma festa com data cadastrada agora nesta cidade.</p>';
      return;
    }
    var data = String(ev.startDate || ev.eventDate || ev.date || "").slice(0, 10);
    var dias = Math.round((Date.parse(data + "T12:00:00-03:00") - Date.parse(hojeSP2() + "T12:00:00-03:00")) / 864e5);
    var foto = (ev.photos && ev.photos[0]) || ev.photoUrl || ev.imageUrl || "";
    var quemVai = Array.isArray(ev.quemVai) ? ev.quemVai : [];
    var eu = state.currentParticipant;
    var vou = eu && quemVai.indexOf(eu.id) >= 0;
    box.innerHTML = '<div class="space-y-2"><h3 class="font-display font-extrabold text-sm text-charcoal-900">🎉 Festa chegando — '
      + esc2(ev.title) + "</h3>"
      + (foto ? '<img loading="lazy" decoding="async" src="' + esc2(foto) + '" alt="Foto: ' + esc2(ev.title)
        + '" class="w-full h-44 object-cover rounded-3xl border border-sand-300" />'
        : '<p class="text-[11px] text-charcoal-800/70">Foto da festa: aguardando foto autorizada.</p>')
      + '<p class="text-xs font-bold text-charcoal-800">'
      + (dias === 0 ? "É hoje!" : dias === 1 ? "Falta 1 dia" : "Faltam " + dias + " dias")
      + " • " + data.split("-").reverse().join("/")
      + " • " + quemVai.length + " pessoa(s) já marcaram que vão</p>"
      + '<button type="button" onclick="portalEuVouFesta(\'' + esc2(ev.id) + '\')" class="px-4 py-2.5 rounded-xl '
      + (vou ? "bg-charcoal-900 text-white" : "bg-terracotta-500 text-white")
      + ' text-xs font-bold">' + (vou ? "✓ Você vai — toque pra tirar" : "Eu vou") + "</button></div>";
  }
  window.portalRenderFestaChegando = renderFestaChegando;
  /* Cidade que se ajuda junta em Cidade e avisos: banco de horas e
     mutirao ja estao la; doacao vai pra la tambem, sem duplicar.
     Onibus e carona juntos em "Sair da cidade"; entulho e mutirao
     juntos em "Cidade limpa". */
  function blocoDe(gridId) {
    var grid = $(gridId);
    if (!grid) return null;
    return grid.closest ? grid.closest("div.space-y-3") : grid.parentNode;
  }
  function caixaJunta(id, titulo, texto, grids) {
    var cidade = $("grupo-cidade-itens");
    if (!cidade) return;
    var box = $(id);
    if (!box) {
      box = document.createElement("div");
      box.id = id;
      box.className = "space-y-2 my-6";
      box.innerHTML = '<h3 class="font-display text-xl font-extrabold text-charcoal-900">' + titulo + "</h3>"
        + '<p class="text-xs text-charcoal-800/75">' + texto + "</p>";
      cidade.appendChild(box);
    }
    grids.forEach(function (gridId) {
      var bloco = blocoDe(gridId);
      if (bloco && bloco.parentNode !== box) box.appendChild(bloco);
    });
  }
  function juntarAjuda() {
    var cidade = $("grupo-cidade-itens");
    if (!cidade) return;
    ["dia-grid-doacao", "sonho-grid-doacaoBebe"].forEach(function (id) {
      var bloco = blocoDe(id);
      if (bloco && bloco.parentNode !== cidade) cidade.appendChild(bloco);
    });
    caixaJunta("sair-da-cidade", "🚌 Sair da cidade — ônibus e carona",
      "Ônibus entre cidades, carona e ida pra consulta, tudo num lugar só pra sair da cidade. Combine direto com a pessoa e confirme horário e segurança antes.",
      ["dia-grid-onibus", "dia-grid-carona", "sonho-grid-transporteConsulta"]);
    caixaJunta("cidade-limpa", "🧹 Cidade limpa — entulho e mutirão",
      "Viu entulho, buraco ou lâmpada queimada? Avisa aqui. Quer juntar a vizinhança pra limpar? Chama mutirão no mesmo lugar.",
      ["sonho-grid-rua", "sonho-grid-mutirao"]);
    /* Cidade acorda uma vez so, antes dos grupos */
    var acorda = $("cidade-acorda"), grupo = $("grupo-comprar");
    if (acorda && grupo && acorda.nextElementSibling !== grupo && grupo.parentNode)
      grupo.parentNode.insertBefore(acorda, grupo);
    renderFestaChegando();
  }
  /* ---------- Tela propria: Classificados e Emprego ---------- */
  var telaPropriaEstado = null;
  function telaPropria() {
    var tela = $("portal-tela-propria");
    if (!tela) {
      tela = document.createElement("div");
      tela.id = "portal-tela-propria";
      tela.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      tela.innerHTML = '<div class="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-3">'
        + '<div class="flex flex-wrap items-center gap-3">'
        + '<button type="button" onclick="portalFecharTelaPropria()" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 id="portal-tela-propria-titulo" class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900"></h2></div>'
        + '<p id="portal-tela-propria-nota" class="text-xs text-charcoal-800/75"></p>'
        + '<div id="portal-tela-propria-corpo"></div></div>';
      document.body.appendChild(tela);
    }
    return tela;
  }
  window.portalFecharTelaPropria = function () {
    var tela = $("portal-tela-propria");
    if (telaPropriaEstado && telaPropriaEstado.no && telaPropriaEstado.marca
        && telaPropriaEstado.marca.parentNode) {
      telaPropriaEstado.marca.parentNode.insertBefore(
        telaPropriaEstado.no, telaPropriaEstado.marca);
      telaPropriaEstado.marca.remove();
    }
    telaPropriaEstado = null;
    if (tela) tela.classList.add("hidden");
    document.body.style.overflow = "";
  };
  var TELAS_PROPRIAS = {
    classificados: ["categorias-classificados", "🛍️ Classificados",
      "Anúncio de produto é grátis por 30 dias e renova grátis. Foto só do produto, sem foto de rosto."],
    emprego: ["categorias-classificados", "💼 Emprego",
      "Vaga é grátis, inclusive jovem aprendiz e primeiro emprego. Currículo vai só direto no WhatsApp da empresa, ninguém mais vê."],
    servicos: ["guia-turismo", "🛠️ Serviços e Empresas",
      "Empresa e prestador da cidade, com horário e quem tá aberto agora."],
    eventos: ["agenda-eventos", "🎉 Eventos e Agenda do Vale",
      "Festa e evento aprovado, do mais perto pro mais longe."],
    ofertas: ["ofertas-achei-carona", "🏷️ Ofertas e achados",
      "Oferta do dia, achei/perdi, carona e farmácia de plantão no lugar dela, sem destaque na entrada."],
    avisos: ["quadro-avisos", "📌 Quadro de Avisos",
      "Aviso da cidade, depois de aprovado."],
    aluguel: ["alugar-imovel", "🏠 Alugar Imóvel",
      "Casa e imóvel pra alugar, grátis por 30 dias."],
    conheca: ["", "📍 Conheça sua cidade",
      "Lugares, igreja e história da cidade escolhida."]
  };
  window.portalAbrirTelaPropria = function (tipo) {
    var cfg = TELAS_PROPRIAS[tipo] || TELAS_PROPRIAS.classificados;
    var secaoId = cfg[0];
    if (tipo === "conheca")
      secaoId = ($("conheca-cidade") && !$("conheca-cidade").classList.contains("hidden"))
        ? "conheca-cidade" : "conheca-turmalina";
    var secao = $(secaoId);
    if (!secao) return;
    window.portalFecharTelaPropria();
    var tela = telaPropria();
    var marca = document.createComment("portal-tela-propria-volta");
    secao.parentNode.insertBefore(marca, secao);
    telaPropriaEstado = { no: secao, marca: marca, tipo: tipo };
    $("portal-tela-propria-corpo").appendChild(secao);
    $("portal-tela-propria-titulo").textContent = cfg[1] + " — " + state.selectedCity;
    $("portal-tela-propria-nota").textContent = cfg[2];
    if (tipo === "emprego" && window.selectCategoryFilter)
      selectCategoryFilter("Empregos e vagas");
    else if (tipo === "classificados" && window.selectCategoryFilter)
      selectCategoryFilter("ALL");
    if (typeof renderAdsSection === "function") renderAdsSection();
    tela.classList.remove("hidden");
    tela.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
  /* Links dos lugares grandes abrem a tela propria com voltar */
  var LINKS_TELA_PROPRIA = {
    "#categorias-classificados": "classificados",
    "#grupo-emprego": "emprego",
    "#guia-turismo": "servicos",
    "#grupo-servicos": "servicos",
    "#agenda-eventos": "eventos", /* REVISAO-TEXTOS-20-12: #grupo-festas rola pro grupo, agenda e esporte juntos */
    "#ofertas-achei-carona": "ofertas",
    "#quadro-avisos": "avisos",
    "#alugar-imovel": "aluguel",
    "#conheca-cidade": "conheca",
    "#conheca-turmalina": "conheca",
    "#grupo-conheca": "conheca"
  };
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (LINKS_TELA_PROPRIA[href]) {
      ev.preventDefault();
      window.portalAbrirTelaPropria(LINKS_TELA_PROPRIA[href]);
    }
  });
  /* ---------- Minhas Listas: privada, so com cadastro ---------- */
  var MODELOS_LISTA = {
    mes: ["🛒 Lista de compra do mês", ["Arroz","Feijão","Macarrão","Farinha de mandioca","Farinha de trigo","Açúcar","Café","Óleo","Sal","Leite","Ovos","Frango","Carne moída","Linguiça","Queijo","Manteiga ou margarina","Pão","Biscoito","Molho de tomate","Tempero e alho","Cebola","Batata","Tomate","Banana","Maçã ou laranja","Sabão em pó","Detergente","Água sanitária","Papel higiênico","Sabonete","Shampoo","Creme dental","Desodorante","Gás de cozinha"]],
    casaNova: ["🏠 Casa nova", ["Fogão","Geladeira","Cama e colchão","Travesseiro","Cobertor","Lençol","Toalha de banho","Mesa e cadeiras","Sofá ou banco","Panelas","Frigideira","Pratos","Copos","Talheres","Faca de cozinha","Tábua de corte","Pano de prato","Vassoura e rodo","Balde","Lixeira","Cortina","Lâmpada","Extensão elétrica","Chuveiro","Espelho","Guarda-roupa ou cômoda","Produtos de limpeza","Papel higiênico"]],
    aniversario: ["🎂 Festa de aniversário", ["Bolo","Vela de aniversário","Salgadinhos","Docinhos","Refrigerante","Suco","Água","Copos descartáveis","Pratos descartáveis","Guardanapo","Balões","Enfeite da mesa","Toalha de mesa","Saco de lembrancinha","Pipoca","Cachorro-quente ou lanche","Gelo","Fósforo ou isqueiro","Saco de lixo"]],
    bebe: ["👶 Bebê", ["Fralda descartável","Lenço umedecido","Pomada pra assadura","Leite do bebê","Mamadeira","Chupeta","Roupinhas","Manta ou cobertorzinho","Toalha de banho do bebê","Sabonete de bebê","Shampoo de bebê","Algodão","Termômetro","Remédio pra febre (com receita)","Carrinho ou bebê conforto","Berço ou cama","Bolsa do bebê"]],
    escola: ["🎒 Material de escola", ["Mochila","Caderno","Lápis","Caneta","Borracha","Apontador","Régua","Tesoura sem ponta","Cola","Lápis de cor","Giz de cera","Estojo","Garrafa de água","Lancheira","Uniforme","Tênis","Livro ou apostila","Papel sulfite"]],
    churrasco: ["🍖 Churrasco", ["Carne pra churrasco","Linguiça","Frango ou asinha","Carvão","Sal grosso","Farofa","Vinagrete (tomate, cebola e cheiro-verde)","Pão de alho","Queijo coalho","Refrigerante","Suco ou água","Gelo","Copos descartáveis","Pratos e talheres descartáveis","Guardanapo","Fósforo ou isqueiro","Saco de lixo"]],
    viagem: ["🧳 Viagem", ["Documento com foto","Cartão e dinheiro","Celular e carregador","Roupas","Roupa de dormir","Toalha","Escova e creme dental","Sabonete e shampoo","Desodorante","Protetor solar","Remédio que você usa","Óculos de sol","Boné ou chapéu","Garrafa de água","Lanche pra estrada","Saco pra roupa suja","Mala ou mochila"]],
    limpeza: ["🧹 Limpeza da casa", ["Sabão em pó","Detergente","Água sanitária","Desinfetante","Esponja","Pano de chão","Pano de limpeza","Vassoura","Rodo","Balde","Saco de lixo","Luvas de limpeza","Álcool","Lustra-móveis ou cera","Papel higiênico","Sabonete","Toalha de papel"]]
  };
  var listaAbertaId = "";
  var semListaAberta = false;
  /* LISTAS-DESMARCAR-19-12: modelo repetido nao duplica. Duplicadas
     antigas do mesmo modelo juntam numa so, sem perder item marcado. */
  function tituloDeModelo(titulo) {
    return Object.keys(MODELOS_LISTA).some(function (chave) {
      return MODELOS_LISTA[chave][0] === titulo;
    });
  }
  function limparListasDuplicadas(listas) {
    var vistas = {}, resultado = [], mudou = false;
    (listas || []).forEach(function (lista) {
      if (!lista || !Array.isArray(lista.items)) { mudou = true; return; }
      var guardada = tituloDeModelo(lista.title) ? vistas[lista.title] : null;
      if (!guardada) {
        resultado.push(lista);
        if (tituloDeModelo(lista.title)) vistas[lista.title] = lista;
        return;
      }
      mudou = true;
      lista.items.forEach(function (item) {
        var nome = String(item.name || "").trim().toLowerCase();
        var igual = guardada.items.find(function (i) {
          return String(i.name || "").trim().toLowerCase() === nome;
        });
        if (igual) { if (item.done) igual.done = true; }
        else guardada.items.push(item);
      });
      if (listaAbertaId === lista.id) listaAbertaId = guardada.id;
    });
    return { listas: resultado, mudou: mudou };
  }
  function minhasListas() {
    var p = state.currentParticipant;
    if (!p) return [];
    if (!Array.isArray(p.shoppingLists)) {
      p.shoppingLists = [];
      try {
        var salvo = JSON.parse(localStorage.getItem("PORTAL_BR367_LISTAS_" + p.id) || "[]");
        if (Array.isArray(salvo)) p.shoppingLists = salvo;
      } catch (e) {}
    }
    var limpas = limparListasDuplicadas(p.shoppingLists);
    if (limpas.mudou) {
      p.shoppingLists = limpas.listas;
      try { salvarListas(); } catch (e) {}
    }
    return p.shoppingLists;
  }
  function salvarListas() {
    var p = state.currentParticipant;
    if (!p) return;
    p.updatedAt = Date.now(); saveState();
    try { localStorage.setItem("PORTAL_BR367_LISTAS_" + p.id, JSON.stringify(p.shoppingLists || [])); } catch (e) {}
    if (window.syncParticipantRecord) syncParticipantRecord(p);
  }
  function acharLista(id) { return minhasListas().find(function (l) { return l.id === id; }); }
  window.portalUseListTemplate = function (chave) {
    var modelo = MODELOS_LISTA[chave];
    if (!modelo || !state.currentParticipant) return;
    var jaTem = minhasListas().find(function (l) { return l.title === modelo[0]; });
    if (jaTem) {
      listaAbertaId = jaTem.id; semListaAberta = false; renderListas();
      showToast("Essa lista já tá nas suas listas. Abri ela pra você, sem duplicar.");
      return;
    }
    var lista = { id: "lista-" + Date.now(), title: modelo[0],
      items: modelo[1].map(function (nome) { return { name: nome, done: false }; }),
      createdAt: Date.now() };
    minhasListas().unshift(lista);
    listaAbertaId = lista.id; semListaAberta = false;
    salvarListas(); renderListas();
    showToast("Lista pronta criada: " + modelo[0] + ". É só marcar o que já comprou.");
  };
  window.portalCreateOwnList = function () {
    if (!state.currentParticipant) return;
    var nome = prompt("Nome da sua lista:", "Sua lista aqui");
    if (nome === null) return;
    var titulo = (nome || "").trim() || "Sua lista aqui";
    var jaTem = minhasListas().find(function (l) {
      return String(l.title || "").trim().toLowerCase() === titulo.toLowerCase();
    });
    if (jaTem) {
      listaAbertaId = jaTem.id; semListaAberta = false; renderListas();
      showToast("Você já tem uma lista com esse nome. Abri ela pra você, sem duplicar.");
      return;
    }
    var lista = { id: "lista-" + Date.now(), title: titulo,
      items: [], createdAt: Date.now() };
    minhasListas().unshift(lista);
    listaAbertaId = lista.id; semListaAberta = false;
    salvarListas(); renderListas();
  };
  window.portalOpenList = function (id) {
    if (listaAbertaId === id && !semListaAberta) {
      listaAbertaId = ""; semListaAberta = true;
    } else {
      listaAbertaId = id; semListaAberta = false;
    }
    renderListas();
  };
  window.portalToggleListItem = function (id, i) {
    var lista = acharLista(id);
    if (!lista || !lista.items[i]) return;
    lista.items[i].done = !lista.items[i].done;
    salvarListas(); renderListas();
  };
  window.portalAddListItem = function (id) {
    var input = $("lista-novo-item");
    var nome = input ? input.value.trim() : "";
    var lista = acharLista(id);
    if (!lista || !nome) { showToast("Escreva o item pra adicionar.", "error"); return; }
    lista.items.push({ name: nome, done: false });
    salvarListas(); renderListas();
    var novo = $("lista-novo-item"); if (novo) novo.focus();
  };
  window.portalRemoveListItem = function (id, i) {
    var lista = acharLista(id);
    if (!lista) return;
    lista.items.splice(i, 1);
    salvarListas(); renderListas();
  };
  window.portalUncheckList = function (id) {
    var lista = acharLista(id);
    if (!lista) return;
    if (!lista.items.some(function (item) { return item.done; })) {
      showToast("Nada marcado nessa lista.");
      return;
    }
    lista.items.forEach(function (item) { item.done = false; });
    salvarListas(); renderListas();
    showToast("Desmarcou o que você escolheu. Lista pronta pra usar de novo.");
  };
  window.portalDeleteList = function (id) {
    var lista = acharLista(id);
    if (!lista || !confirm("Apagar a lista \"" + lista.title + "\"?")) return;
    state.currentParticipant.shoppingLists = minhasListas().filter(function (l) { return l.id !== id; });
    if (listaAbertaId === id) listaAbertaId = "";
    salvarListas(); renderListas();
  };
  window.portalSendListWhatsApp = function (id) {
    var lista = acharLista(id);
    if (!lista) return;
    var faltam = lista.items.filter(function (item) { return !item.done; });
    var itens = faltam.length ? faltam : lista.items;
    if (!itens.length) { showToast("A lista está vazia. Adicione um item primeiro.", "error"); return; }
    var texto = "Olá! Vim pelo Portal BR-367. Minha lista: " + lista.title + "\n"
      + itens.map(function (item) { return "- " + item.name; }).join("\n")
      + "\nPode separar pra mim, por favor?";
    var numero = String(($("lista-mercado-whatsapp") || {}).value || "").replace(/\D/g, "");
    if (numero && numero.length < 10) { showToast("Confira o WhatsApp do mercado com DDD, ou deixe vazio pra escolher o contato.", "error"); return; }
    var url = numero
      ? "https://wa.me/" + (numero.startsWith("55") ? numero : "55" + numero) + "?text=" + encodeURIComponent(texto)
      : "https://wa.me/?text=" + encodeURIComponent(texto);
    window.open(url, "_blank", "noopener");
  };
  function telaListas() {
    var tela = $("minhas-listas-tela");
    if (!tela) {
      tela = document.createElement("div");
      tela.id = "minhas-listas-tela";
      tela.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      tela.innerHTML = '<div class="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">'
        + '<div class="flex items-center gap-3">'
        + '<button type="button" onclick="portalFecharListas()" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">🛒 Minhas Listas</h2></div>'
        + '<div id="minhas-listas-corpo" class="text-xs"></div></div>';
      document.body.appendChild(tela);
    }
    return tela;
  }
  window.portalFecharListas = function () {
    var tela = $("minhas-listas-tela");
    if (tela) tela.classList.add("hidden");
    document.body.style.overflow = "";
  };
  window.portalAbrirListas = function () {
    if (!state.currentParticipant) {
      showToast("Só quem tem cadastro usa Minhas Listas. Crie sua conta grátis ou entre.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    var tela = telaListas();
    tela.classList.remove("hidden");
    tela.scrollTop = 0;
    document.body.style.overflow = "hidden";
    renderListas();
  };
  function renderListas() {
    var body = $("minhas-listas-corpo");
    var p = state.currentParticipant;
    if (!body || !p) return;
    var listas = minhasListas();
    var aberta = semListaAberta ? null : (acharLista(listaAbertaId) || listas[0] || null);
    if (aberta) listaAbertaId = aberta.id;
    var modelos = Object.keys(MODELOS_LISTA).map(function (chave) {
      var jaSalva = listas.some(function (l) { return l.title === MODELOS_LISTA[chave][0]; });
      return '<button type="button" onclick="portalUseListTemplate(\'' + chave + '\')" class="px-3.5 py-2.5 rounded-xl bg-white border border-sand-300 font-bold text-left">'
        + esc2(MODELOS_LISTA[chave][0]) + '<span class="block text-[10px] font-semibold text-charcoal-800/65">'
        + (jaSalva ? "Já tá nas suas listas — tocar abre ela" : MODELOS_LISTA[chave][1].length + " itens prontos")
        + "</span></button>";
    }).join("");
    var minhas = listas.length ? listas.map(function (lista) {
      var feitos = lista.items.filter(function (item) { return item.done; }).length;
      return '<button type="button" onclick="portalOpenList(\'' + esc2(lista.id) + '\')" class="px-3.5 py-2.5 rounded-xl font-bold text-left '
        + (aberta && lista.id === aberta.id ? "bg-terracotta-500 text-white" : "bg-sand-50 border border-sand-300") + '">'
        + esc2(lista.title) + '<span class="block text-[10px] font-semibold opacity-75">'
        + feitos + " de " + lista.items.length + " comprados"
        + (aberta && lista.id === aberta.id ? " · tocar de novo desmarca" : "")
        + "</span></button>";
    }).join("") : '<p class="text-charcoal-800/70">Você ainda não tem lista. Toque num modelo pronto ou em <strong>Sua lista aqui</strong>.</p>';
    var detalhe = "";
    if (aberta) {
      var feitos2 = aberta.items.filter(function (item) { return item.done; }).length;
      detalhe = '<div class="p-4 rounded-2xl bg-sand-50 border border-sand-200 space-y-3">'
        + '<div class="flex flex-wrap items-center justify-between gap-2"><h4 class="font-display font-extrabold text-base">'
        + esc2(aberta.title) + '</h4><span class="font-bold text-charcoal-800/70">'
        + feitos2 + " de " + aberta.items.length + " comprados</span></div>"
        + '<p class="text-[11px] text-charcoal-800/70">Toque no quadradinho pra marcar ou desmarcar o item.</p>'
        + '<button type="button" onclick="portalUncheckList(\'' + esc2(aberta.id) + '\')" class="w-full px-3.5 py-2.5 rounded-xl bg-white border border-sand-300 font-bold">↩️ Desmarcar o que escolheu</button>'
        + '<div class="space-y-1.5">' + (aberta.items.length ? aberta.items.map(function (item, i) {
            return '<div class="flex items-center gap-2 bg-white border border-sand-200 rounded-xl px-3 py-2">'
              + '<label class="flex items-center gap-2.5 flex-1 cursor-pointer font-semibold">'
              + '<input type="checkbox" ' + (item.done ? "checked" : "")
              + ' onchange="portalToggleListItem(\'' + esc2(aberta.id) + '\',' + i + ')" class="w-5 h-5 shrink-0" />'
              + '<span class="' + (item.done ? "line-through text-charcoal-800/50" : "") + '">' + esc2(item.name) + "</span></label>"
              + '<button type="button" onclick="portalRemoveListItem(\'' + esc2(aberta.id) + '\',' + i
              + ')" class="text-red-700 font-extrabold px-1" aria-label="Tirar item">✕</button></div>';
          }).join("") : '<p class="text-charcoal-800/70">Lista vazia. Adicione o primeiro item aqui embaixo.</p>') + "</div>"
        + '<div class="flex gap-2"><input autocomplete="off" type="text" id="lista-novo-item" placeholder="Adicionar item..." '
        + 'onkeydown="if(event.key===\'Enter\')portalAddListItem(\'' + esc2(aberta.id) + '\')" '
        + 'class="flex-1 px-3 py-2.5 bg-white border border-sand-300 rounded-xl" />'
        + '<button type="button" onclick="portalAddListItem(\'' + esc2(aberta.id) + '\')" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Adicionar</button></div>'
        + '<div class="flex gap-2"><input autocomplete="off" type="tel" inputmode="tel" id="lista-mercado-whatsapp" placeholder="WhatsApp do mercado (com DDD)" '
        + 'class="flex-1 px-3 py-2.5 bg-white border border-sand-300 rounded-xl" />'
        + '<button type="button" onclick="portalSendListWhatsApp(\'' + esc2(aberta.id) + '\')" class="px-4 py-2.5 rounded-xl bg-emerald-700 text-white font-bold">Mandar no WhatsApp</button></div>'
        + '<p class="text-[11px] text-charcoal-800/70">Manda só o que ainda falta comprar. Sem número, abre o WhatsApp pra você escolher o contato.</p>'
        + '<div class="flex flex-wrap gap-2">'
        + '<button type="button" onclick="portalDeleteList(\'' + esc2(aberta.id) + '\')" class="px-3.5 py-2 rounded-xl bg-white border border-red-300 text-red-700 font-bold">Apagar lista</button></div></div>';
    }
    body.innerHTML = '<div class="space-y-4">'
      + '<div><h4 class="font-display font-extrabold text-base">🛒 Minhas Listas</h4>'
      + '<p class="text-[11px] text-charcoal-800/70">Lista pronta pra usar e marcar o que já comprou. Fica salva na sua conta e neste aparelho, funciona sem internet depois de abrir. <strong>Só você vê: ninguém mais vê sua lista.</strong></p></div>'
      + '<div class="space-y-2"><h5 class="font-display font-bold text-sm">Listas prontas, com tudo incluso</h5>'
      + '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + modelos
      + '<button type="button" onclick="portalCreateOwnList()" class="px-3.5 py-2.5 rounded-xl bg-charcoal-900 text-white font-bold text-left">✏️ Sua lista aqui'
      + '<span class="block text-[10px] font-semibold opacity-75">Criar a sua do zero</span></button></div></div>'
      + '<div class="space-y-2"><h5 class="font-display font-bold text-sm">Suas listas</h5>'
      + '<div class="flex flex-wrap gap-2">' + minhas + "</div></div>"
      + detalhe + "</div>";
  }
  window.portalRenderListas = renderListas;
  var prevTabListas = window.switchParticipantTab;
  if (prevTabListas) window.switchParticipantTab = function (tab) {
    if (tab === "listas") {
      document.querySelectorAll(".part-tab-btn").forEach(function (b) {
        b.className = "part-tab-btn px-3 py-1.5 rounded-xl "
          + (b.dataset.ptab === "listas" ? "bg-terracotta-500 text-white" : "bg-white text-charcoal-800");
      });
      if (!state.currentParticipant) {
        showToast("Só quem tem cadastro usa Minhas Listas. Crie sua conta grátis ou entre.", "error");
        if (window.openParticipantGate) openParticipantGate();
        return;
      }
      window.portalAbrirListas();
      return;
    }
    return prevTabListas(tab);
  };
  /* ---------- Meu Dia: privado, so com cadastro ---------- */
  function dadosMeuDia(campo) {
    var p = state.currentParticipant;
    if (!p) return [];
    if (!Array.isArray(p[campo])) {
      p[campo] = [];
      try {
        var salvo = JSON.parse(localStorage.getItem("PORTAL_BR367_" + campo + "_" + p.id) || "[]");
        if (Array.isArray(salvo)) p[campo] = salvo;
      } catch (e) {}
    }
    return p[campo];
  }
  function salvarMeuDia(campo) {
    var p = state.currentParticipant;
    if (!p) return;
    p.updatedAt = Date.now(); saveState();
    try { localStorage.setItem("PORTAL_BR367_" + campo + "_" + p.id, JSON.stringify(p[campo] || [])); } catch (e) {}
    if (window.syncParticipantRecord) syncParticipantRecord(p);
  }
  window.portalIsFavorite = function (kind, id) {
    return dadosMeuDia("favorites").some(function (f) { return f.kind === kind && String(f.id) === String(id); });
  };
  window.portalToggleFavorite = function (kind, id, title) {
    var p = state.currentParticipant;
    if (!p) {
      showToast("Só quem tem cadastro guarda favorito. Crie sua conta grátis ou entre.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    var favs = dadosMeuDia("favorites");
    var i = favs.findIndex(function (f) { return f.kind === kind && String(f.id) === String(id); });
    if (i >= 0) { favs.splice(i, 1); showToast("Tirado dos favoritos."); }
    else {
      favs.unshift({ kind: kind, id: id, title: title || "Guardado", city: state.selectedCity, at: Date.now() });
      showToast("Guardado nos seus favoritos ⭐ Só você vê.");
    }
    salvarMeuDia("favorites");
    if (typeof renderDirectorySection === "function") renderDirectorySection();
    if (typeof renderAdsSection === "function") renderAdsSection();
    renderMeuDia();
  };
  window.portalAddBill = function () {
    var nome = ($("meudia-conta-nome") || {}).value || "";
    var dia = ($("meudia-conta-dia") || {}).value || "";
    var valor = ($("meudia-conta-valor") || {}).value || "";
    if (!nome.trim() || !dia) { showToast("Escreva a conta e o dia que vence.", "error"); return; }
    dadosMeuDia("billReminders").push({ id: "conta-" + Date.now(), name: nome.trim(), due: dia, value: valor, paid: false });
    salvarMeuDia("billReminders"); renderMeuDia();
    showToast("Lembrete guardado. Só você vê.");
  };
  window.portalToggleBillPaid = function (id) {
    var conta = dadosMeuDia("billReminders").find(function (c) { return c.id === id; });
    if (!conta) return;
    conta.paid = !conta.paid;
    salvarMeuDia("billReminders"); renderMeuDia();
  };
  window.portalDeleteBill = function (id) {
    state.currentParticipant.billReminders = dadosMeuDia("billReminders").filter(function (c) { return c.id !== id; });
    salvarMeuDia("billReminders"); renderMeuDia();
  };
  window.portalAddTrip = function () {
    var tipo = ($("meudia-viagem-tipo") || {}).value || "Ônibus";
    var de = ($("meudia-viagem-de") || {}).value || "";
    var para = ($("meudia-viagem-para") || {}).value || "";
    var quando = ($("meudia-viagem-quando") || {}).value || "";
    if (!de.trim() || !para.trim() || !quando.trim()) {
      showToast("Escreva de onde sai, pra onde vai e o dia/hora.", "error"); return;
    }
    dadosMeuDia("savedTrips").unshift({ id: "viagem-" + Date.now(), kind: tipo,
      from: de.trim(), to: para.trim(), when: quando.trim() });
    salvarMeuDia("savedTrips"); renderMeuDia();
    showToast(tipo + " salvo no seu perfil. Só você vê.");
  };
  window.portalDeleteTrip = function (id) {
    state.currentParticipant.savedTrips = dadosMeuDia("savedTrips").filter(function (v) { return v.id !== id; });
    salvarMeuDia("savedTrips"); renderMeuDia();
  };
  function ehEmpresaMeuDia() {
    var p = state.currentParticipant;
    return !!(p && (p.commercialName || (window.portalIsCompanyAccount && portalIsCompanyAccount(p))));
  }
  window.portalAddStoreNote = function () {
    if (!ehEmpresaMeuDia()) { showToast("Encomendas da loja é só pra empresa cadastrada.", "error"); return; }
    var tipo = "Encomenda"; /* PORTAL-SEM-CADERNO-19-12 */
    var cliente = ($("meudia-loja-cliente") || {}).value || "";
    var detalhe = ($("meudia-loja-detalhe") || {}).value || "";
    var valor = ($("meudia-loja-valor") || {}).value || "";
    var dia = ($("meudia-loja-dia") || {}).value || "";
    if (!cliente.trim() || !detalhe.trim()) {
      showToast("Escreva o cliente e o que anotar.", "error"); return;
    }
    dadosMeuDia("storeNotes").unshift({ id: "nota-" + Date.now(), kind: tipo,
      client: cliente.trim(), detail: detalhe.trim(), value: valor, due: dia, done: false, ready: false, at: Date.now() });
    salvarMeuDia("storeNotes"); renderMeuDia();
    showToast("Encomenda anotada. Ninguém mais vê.");
  };
  window.portalToggleStoreNote = function (id) {
    var nota = dadosMeuDia("storeNotes").find(function (n) { return n.id === id; });
    if (!nota) return;
    nota.done = !nota.done;
    salvarMeuDia("storeNotes"); renderMeuDia();
  };
  window.portalDeleteStoreNote = function (id) {
    state.currentParticipant.storeNotes = dadosMeuDia("storeNotes").filter(function (n) { return n.id !== id; });
    salvarMeuDia("storeNotes"); renderMeuDia();
  };
  window.portalOpenFavorite = function (kind, id) {
    window.portalFecharMeuDia();
    if (kind === "loja" && window.portalOpenCompanyProfile) { portalOpenCompanyProfile(id); return; }
    window.portalAbrirTelaPropria(kind === "vaga" ? "emprego" : "classificados");
    setTimeout(function () {
      var card = $("ad-card-" + id);
      if (card) card.scrollIntoView({ behavior: "smooth" });
    }, 350);
  };
  window.portalCalcTroco = function () {
    var preco = parseFloat(String(($("meudia-calc-preco") || {}).value || "").replace(",", "."));
    var desconto = parseFloat(String(($("meudia-calc-desconto") || {}).value || "0").replace(",", "."));
    var pago = parseFloat(String(($("meudia-calc-pago") || {}).value || "").replace(",", "."));
    var saida = $("meudia-calc-resultado");
    if (!saida) return;
    if (isNaN(preco) || preco < 0) { saida.textContent = "Escreva o preço pra calcular."; return; }
    var final = preco * (1 - (isNaN(desconto) ? 0 : desconto) / 100);
    var texto = "Preço final: R$ " + final.toFixed(2).replace(".", ",");
    if (!isNaN(pago) && pago > 0)
      texto += pago >= final
        ? " • Troco: R$ " + (pago - final).toFixed(2).replace(".", ",")
        : " • Falta: R$ " + (final - pago).toFixed(2).replace(".", ",");
    saida.textContent = texto;
  };
  window.portalAddAppointment = function () {
    var nome = ($("meudia-comp-nome") || {}).value || "";
    var dia = ($("meudia-comp-dia") || {}).value || "";
    var hora = ($("meudia-comp-hora") || {}).value || "";
    var onde = ($("meudia-comp-onde") || {}).value || "";
    if (!nome.trim() || !dia) { showToast("Escreva o compromisso e o dia.", "error"); return; }
    dadosMeuDia("appointments").push({ id: "comp-" + Date.now(), name: nome.trim(),
      due: dia, time: hora, where: onde.trim(), done: false });
    salvarMeuDia("appointments"); renderMeuDia();
    showToast("Compromisso guardado. Só você vê.");
  };
  window.portalToggleAppointment = function (id) {
    var c = dadosMeuDia("appointments").find(function (x) { return x.id === id; });
    if (!c) return;
    c.done = !c.done;
    salvarMeuDia("appointments"); renderMeuDia();
  };
  window.portalDeleteAppointment = function (id) {
    state.currentParticipant.appointments = dadosMeuDia("appointments").filter(function (x) { return x.id !== id; });
    salvarMeuDia("appointments"); renderMeuDia();
  };
  window.portalAddRecipe = function () {
    var nome = ($("meudia-receita-nome") || {}).value || "";
    var texto = ($("meudia-receita-texto") || {}).value || "";
    if (!nome.trim()) { showToast("Escreva o nome da receita.", "error"); return; }
    dadosMeuDia("favoriteRecipes").unshift({ id: "receita-" + Date.now(),
      name: nome.trim(), text: texto.trim() });
    salvarMeuDia("favoriteRecipes"); renderMeuDia();
    showToast("Receita guardada ⭐ Só você vê.");
  };
  window.portalDeleteRecipe = function (id) {
    state.currentParticipant.favoriteRecipes = dadosMeuDia("favoriteRecipes").filter(function (r) { return r.id !== id; });
    salvarMeuDia("favoriteRecipes"); renderMeuDia();
  };
  window.portalSaveRecipeOfDay = function () {
    if (!state.currentParticipant) {
      showToast("Só quem tem cadastro guarda receita. Crie sua conta grátis ou entre.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    var titulo = ($("receita-dia-titulo") || {}).textContent || "Receita do dia";
    var texto = ($("receita-dia-texto") || {}).textContent || "";
    if (dadosMeuDia("favoriteRecipes").some(function (r) { return r.name === titulo.trim(); })) {
      showToast("Essa receita já tá guardada."); return;
    }
    dadosMeuDia("favoriteRecipes").unshift({ id: "receita-" + Date.now(),
      name: titulo.trim(), text: texto.trim() });
    salvarMeuDia("favoriteRecipes");
    showToast("Receita guardada no Meu Dia ⭐");
  };
  window.portalAddPurchase = function () {
    var nome = ($("meudia-compra-nome") || {}).value || "";
    var valor = ($("meudia-compra-valor") || {}).value || "";
    if (!nome.trim()) { showToast("Escreva o que você comprou.", "error"); return; }
    dadosMeuDia("purchaseHistory").unshift({ id: "compra-" + Date.now(),
      name: nome.trim(), value: valor, at: Date.now() });
    salvarMeuDia("purchaseHistory"); renderMeuDia();
  };
  window.portalDeletePurchase = function (id) {
    state.currentParticipant.purchaseHistory = dadosMeuDia("purchaseHistory").filter(function (c) { return c.id !== id; });
    salvarMeuDia("purchaseHistory"); renderMeuDia();
  };
  /* Pedido pelo Portal entra sozinho no historico privado */
  var prevOrderAd = window.portalOrderAd;
  if (prevOrderAd) window.portalOrderAd = function (adId, tipo) {
    var r = prevOrderAd(adId, tipo);
    var p = state.currentParticipant;
    var ad = (state.ads || []).find(function (a) { return a.id === adId; });
    if (p && ad && tipo === "pedido") {
      dadosMeuDia("purchaseHistory").unshift({ id: "compra-" + Date.now(),
        name: ad.title, value: ad.price ? String(ad.price) : "", at: Date.now() });
      salvarMeuDia("purchaseHistory");
    }
    return r;
  };
  window.portalStoreNoteReady = function (id) {
    var nota = dadosMeuDia("storeNotes").find(function (n) { return n.id === id; });
    if (!nota) return;
    nota.ready = true;
    salvarMeuDia("storeNotes");
    var p = state.currentParticipant;
    var enviados = 0;
    if (window.portalQueueNotification)
      enviados = portalQueueNotification({ profileId: "company-" + p.id, type: "sino",
        city: state.selectedCity, title: "Sua encomenda tá pronta!",
        detail: (p.commercialName || "A loja") + " avisou que sua encomenda ficou pronta." });
    renderMeuDia();
    showToast(enviados
      ? "Encomenda pronta: aviso mandado pra quem segue sua loja e marcou o sininho."
      : "Encomenda marcada pronta. Aviso só vai pra quem segue sua loja e marcou o sininho — ninguém marcado ainda.");
  };
  function telaMeuDia() {
    var tela = $("meu-dia-tela");
    if (!tela) {
      tela = document.createElement("div");
      tela.id = "meu-dia-tela";
      tela.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      tela.innerHTML = '<div class="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">'
        + '<div class="flex items-center gap-3">'
        + '<button type="button" onclick="portalFecharMeuDia()" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">⭐ Meu Dia</h2></div>'
        + '<p class="text-xs text-charcoal-800/75">Tudo aqui é <strong>privado: só você vê</strong>. Fica salvo na sua conta e neste aparelho.</p>'
        + '<div id="meu-dia-corpo" class="text-xs space-y-4"></div></div>';
      document.body.appendChild(tela);
    }
    return tela;
  }
  window.portalFecharMeuDia = function () {
    var tela = $("meu-dia-tela");
    if (tela) tela.classList.add("hidden");
    document.body.style.overflow = "";
  };
  window.portalAbrirMeuDia = function () {
    if (!state.currentParticipant) {
      showToast("Só quem tem cadastro usa o Meu Dia. Crie sua conta grátis ou entre.", "error");
      if (window.openParticipantGate) openParticipantGate();
      return;
    }
    var tela = telaMeuDia();
    tela.classList.remove("hidden");
    tela.scrollTop = 0;
    document.body.style.overflow = "hidden";
    renderMeuDia();
  };
  function renderMeuDia() {
    var body = $("meu-dia-corpo");
    var p = state.currentParticipant;
    if (!body || !p) return;
    var hoje = hojeSP2();
    var contas = dadosMeuDia("billReminders").slice().sort(function (a, b) {
      return String(a.due).localeCompare(String(b.due));
    });
    var favs = dadosMeuDia("favorites");
    var viagens = dadosMeuDia("savedTrips");
    var notas = dadosMeuDia("storeNotes").filter(function (n) { return n.kind === "Encomenda"; });
    var rotuloFav = { loja: "🏪 Loja", oferta: "🏷️ Oferta", vaga: "💼 Vaga", anuncio: "🛍️ Anúncio" };
    body.innerHTML =
      '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🛒 Lista de compra</h3>'
      + '<p class="text-charcoal-800/75">Lista pronta pra marcar e mandar pro mercado no WhatsApp.</p>'
      + '<button type="button" onclick="portalFecharMeuDia();portalAbrirListas()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Abrir Minhas Listas</button></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🧾 Conta vencendo</h3>'
      + '<p class="text-charcoal-800/75">Lembrete privado, só pra você. Ninguém mais vê suas contas.</p>'
      + (contas.length ? contas.map(function (c) {
          var dias = Math.round((Date.parse(c.due + "T12:00:00-03:00") - Date.parse(hoje + "T12:00:00-03:00")) / 864e5);
          var aviso = c.paid ? "Paga ✓" : dias < 0 ? "Venceu há " + Math.abs(dias) + " dia(s)"
            : dias === 0 ? "Vence hoje!" : dias === 1 ? "Vence amanhã" : "Vence em " + dias + " dias";
          return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
            + '<span class="flex-1 font-semibold ' + (c.paid ? "line-through text-charcoal-800/50" : "") + '">'
            + esc2(c.name) + (c.value ? " • R$ " + esc2(c.value) : "") + " • "
            + String(c.due).split("-").reverse().join("/") + '</span>'
            + '<span class="font-extrabold ' + (!c.paid && dias <= 1 ? "text-red-700" : "text-charcoal-800/70") + '">' + aviso + "</span>"
            + '<button type="button" onclick="portalToggleBillPaid(\'' + esc2(c.id) + '\')" class="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold">'
            + (c.paid ? "Desmarcar" : "Marcar paga") + "</button>"
            + '<button type="button" onclick="portalDeleteBill(\'' + esc2(c.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar lembrete">✕</button></div>';
        }).join("") : '<p class="text-charcoal-800/70">Nenhuma conta anotada ainda.</p>')
      + '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">'
      + '<input autocomplete="off" type="text" id="meudia-conta-nome" placeholder="Conta. Ex: luz, aluguel" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="date" id="meudia-conta-dia" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-conta-valor" placeholder="Valor (se souber)" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<button type="button" onclick="portalAddBill()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Guardar lembrete</button></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">⭐ Favoritos guardados</h3>'
      + (favs.length ? favs.map(function (f) {
          return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
            + '<span class="flex-1 font-semibold">' + esc2(rotuloFav[f.kind] || "⭐") + " • " + esc2(f.title)
            + (f.city ? " • " + esc2(f.city) : "") + "</span>"
            + '<button type="button" onclick="portalOpenFavorite(\'' + esc2(f.kind) + '\',\'' + esc2(f.id) + '\')" class="px-3 py-1.5 rounded-lg bg-charcoal-900 text-white font-bold">Abrir</button>'
            + '<button type="button" onclick="portalToggleFavorite(\'' + esc2(f.kind) + '\',\'' + esc2(f.id) + '\',\'\')" class="text-red-700 font-extrabold px-1" aria-label="Tirar favorito">✕</button></div>';
        }).join("") : '<p class="text-charcoal-800/70">Nada guardado ainda. Toque em ☆ Guardar numa loja, oferta ou vaga.</p>')
      + "</div>"
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🚌 Ônibus e carona salvos</h3>'
      + (viagens.length ? viagens.map(function (v) {
          return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
            + '<span class="flex-1 font-semibold">' + (v.kind === "Carona" ? "🚗" : "🚌") + " " + esc2(v.kind)
            + ": " + esc2(v.from) + " → " + esc2(v.to) + " • " + esc2(v.when) + "</span>"
            + '<button type="button" onclick="portalDeleteTrip(\'' + esc2(v.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar salvo">✕</button></div>';
        }).join("") : '<p class="text-charcoal-800/70">Nenhum horário salvo ainda.</p>')
      + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">'
      + '<select id="meudia-viagem-tipo" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl font-semibold"><option>Ônibus</option><option>Carona</option></select>'
      + '<input autocomplete="off" type="text" id="meudia-viagem-quando" placeholder="Dia e hora. Ex: segunda, 6h" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" id="meudia-viagem-de" placeholder="Sai de onde?" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" id="meudia-viagem-para" placeholder="Vai pra onde?" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<button type="button" onclick="portalAddTrip()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Salvar no meu perfil</button></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🧮 Calculadora de troco e desconto</h3>'
      + '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">'
      + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-calc-preco" placeholder="Preço. Ex: 50" oninput="portalCalcTroco()" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-calc-desconto" placeholder="Desconto %. Ex: 10" oninput="portalCalcTroco()" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-calc-pago" placeholder="Cliente pagou. Ex: 100" oninput="portalCalcTroco()" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<p id="meudia-calc-resultado" class="font-display font-extrabold text-base text-terracotta-700">Escreva o preço pra calcular.</p></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">📅 Consulta e compromisso</h3>'
      + '<p class="text-charcoal-800/75">Privado, só pra você lembrar.</p>'
      + (dadosMeuDia("appointments").length ? dadosMeuDia("appointments").slice().sort(function (a, b) {
          return String(a.due).localeCompare(String(b.due));
        }).map(function (c) {
          return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
            + '<span class="flex-1 font-semibold ' + (c.done ? "line-through text-charcoal-800/50" : "") + '">'
            + esc2(c.name) + " • " + String(c.due).split("-").reverse().join("/")
            + (c.time ? " às " + esc2(c.time) : "") + (c.where ? " • " + esc2(c.where) : "") + "</span>"
            + '<button type="button" onclick="portalToggleAppointment(\'' + esc2(c.id) + '\')" class="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold">'
            + (c.done ? "Desmarcar" : "Já fui") + "</button>"
            + '<button type="button" onclick="portalDeleteAppointment(\'' + esc2(c.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar compromisso">✕</button></div>';
        }).join("") : '<p class="text-charcoal-800/70">Nenhum compromisso anotado ainda.</p>')
      + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">'
      + '<input autocomplete="off" type="text" id="meudia-comp-nome" placeholder="Consulta ou compromisso" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" id="meudia-comp-onde" placeholder="Onde é?" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="date" id="meudia-comp-dia" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="time" id="meudia-comp-hora" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
      + '<button type="button" onclick="portalAddAppointment()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Guardar compromisso</button></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🍲 Receitas guardadas</h3>'
      + (dadosMeuDia("favoriteRecipes").length ? dadosMeuDia("favoriteRecipes").map(function (r) {
          return '<div class="bg-sand-50 border border-sand-200 rounded-xl px-3 py-2 space-y-1">'
            + '<div class="flex items-center gap-2"><span class="flex-1 font-bold">⭐ ' + esc2(r.name) + "</span>"
            + '<button type="button" onclick="portalDeleteRecipe(\'' + esc2(r.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar receita">✕</button></div>'
            + (r.text ? '<p class="text-charcoal-800/80">' + esc2(r.text) + "</p>" : "") + "</div>";
        }).join("") : '<p class="text-charcoal-800/70">Nenhuma receita guardada ainda. Na Receita do dia, toque em Guardar receita.</p>')
      + '<input autocomplete="off" type="text" id="meudia-receita-nome" placeholder="Nome da receita" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<textarea autocomplete="off" id="meudia-receita-texto" rows="2" placeholder="Ingredientes e modo de fazer" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl"></textarea>'
      + '<button type="button" onclick="portalAddRecipe()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Guardar receita</button></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">🧾 O que comprei pelo Portal</h3>'
      + '<p class="text-charcoal-800/75">Histórico privado. Pedido feito pelo Portal entra aqui sozinho.</p>'
      + (dadosMeuDia("purchaseHistory").length ? dadosMeuDia("purchaseHistory").map(function (c) {
          return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
            + '<span class="flex-1 font-semibold">' + esc2(c.name)
            + (c.value ? " • R$ " + esc2(c.value) : "")
            + " • " + new Date(Number(c.at)).toLocaleDateString("pt-BR") + "</span>"
            + '<button type="button" onclick="portalDeletePurchase(\'' + esc2(c.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar do histórico">✕</button></div>';
        }).join("") : '<p class="text-charcoal-800/70">Nada no histórico ainda.</p>')
      + '<div class="flex gap-2"><input autocomplete="off" type="text" id="meudia-compra-nome" placeholder="O que comprou?" class="flex-1 px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-compra-valor" placeholder="Valor" class="w-28 px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
      + '<button type="button" onclick="portalAddPurchase()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Anotar</button></div></div>'
      + '<div class="p-4 rounded-2xl bg-white border border-sand-300 space-y-3">'
      + '<h3 class="font-display font-extrabold text-base">📦 Encomendas da loja</h3>'
      + (ehEmpresaMeuDia()
        ? '<p class="text-charcoal-800/75">Privado da sua empresa: <strong>só você vê</strong> suas encomendas.</p>'
          + (notas.length ? notas.map(function (n) {
              return '<div class="flex flex-wrap items-center gap-2 bg-sand-50 border border-sand-200 rounded-xl px-3 py-2">'
                + '<span class="flex-1 font-semibold ' + (n.done ? "line-through text-charcoal-800/50" : "") + '">'
                + "📦 Encomenda" + " • " + esc2(n.client)
                + " • " + esc2(n.detail) + (n.value ? " • R$ " + esc2(n.value) : "")
                + (n.due ? " • Pra " + String(n.due).split("-").reverse().join("/") : "")
                + (n.ready ? " • ✅ Pronta" : "") + "</span>"
                + (n.kind === "Encomenda" && !n.done
                  ? '<button type="button" onclick="portalStoreNoteReady(\'' + esc2(n.id) + '\')" class="px-3 py-1.5 rounded-lg bg-purple-700 text-white font-bold">Avisar que tá pronta</button>' : "")
                + '<button type="button" onclick="portalToggleStoreNote(\'' + esc2(n.id) + '\')" class="px-3 py-1.5 rounded-lg bg-emerald-700 text-white font-bold">'
                + (n.done ? "Desmarcar" : "Entregue") + "</button>"
                + '<button type="button" onclick="portalDeleteStoreNote(\'' + esc2(n.id) + '\')" class="text-red-700 font-extrabold px-1" aria-label="Apagar anotação">✕</button></div>';
            }).join("") : '<p class="text-charcoal-800/70">Nenhuma encomenda anotada ainda.</p>')
          + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">'
          + '<input autocomplete="off" type="text" id="meudia-loja-cliente" placeholder="Nome do cliente" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
          + '<input autocomplete="off" type="text" id="meudia-loja-detalhe" placeholder="O que é a encomenda?" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
          + '<input autocomplete="off" type="text" inputmode="decimal" id="meudia-loja-valor" placeholder="Valor (se tiver)" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" />'
          + '<input autocomplete="off" type="date" id="meudia-loja-dia" aria-label="Data da encomenda" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl" /></div>'
          + '<button type="button" onclick="portalAddStoreNote()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Anotar encomenda</button>'
        : '<p class="text-charcoal-800/75">Este espaço é só pra empresa cadastrada anotar encomenda.</p>'
          + '<button type="button" onclick="portalFecharMeuDia();portalOpenCompanyForm()" class="px-4 py-2.5 rounded-xl bg-terracotta-500 text-white font-bold">Cadastrar minha empresa</button>')
      + "</div>";
  }
  window.portalRenderMeuDia = renderMeuDia;
  var prevTabMeuDia = window.switchParticipantTab;
  if (prevTabMeuDia) window.switchParticipantTab = function (tab) {
    if (tab === "meudia") {
      document.querySelectorAll(".part-tab-btn").forEach(function (b) {
        b.className = "part-tab-btn px-3 py-1.5 rounded-xl "
          + (b.dataset.ptab === "meudia" ? "bg-terracotta-500 text-white" : "bg-white text-charcoal-800");
      });
      window.portalAbrirMeuDia();
      return;
    }
    return prevTabMeuDia(tab);
  };
  /* Formulario da empresa: marcacoes voltam preenchidas ao editar */
  var prevOpenCompany = window.portalOpenCompanyForm;
  if (prevOpenCompany) window.portalOpenCompanyForm = function (targetId) {
    var r = prevOpenCompany(targetId);
    var p = targetId ? (state.participants || []).find(function (u) { return u.id === targetId; })
                     : state.currentParticipant;
    var cp = (p && p.companyProfile) || {};
    var marca = function (id, valor) { var el = $(id); if (el) el.checked = !!valor; };
    var texto = function (id, valor) { var el = $(id); if (el) el.value = valor || ""; };
    marca("comp-delivers-roca", cp.deliversRoca);
    texto("comp-roca-where", cp.rocaWhere);
    marca("comp-marmita-almoco", cp.marmitaAlmoco);
    texto("comp-marmita-bairros", cp.marmitaBairros);
    texto("comp-hours-festa-dia", cp.hoursFestaDia);
    texto("comp-hours-festa", cp.hoursFesta);
    return r;
  };
  /* ---------- Notificacao: so minha cidade / vizinhas / escolher ---------- */
  function escopoNotificacao(p) {
    return (p && p.notificationScope && p.notificationScope.mode)
      ? p.notificationScope : { mode: "vizinhas", cities: [] };
  }
  window.portalEscopoNotificacao = escopoNotificacao;
  var prevRecipients = window.portalNotificationRecipients;
  if (prevRecipients) window.portalNotificationRecipients = function (opts) {
    opts = opts || {};
    var lista = prevRecipients(opts);
    if (opts.profileId) return lista;
    var cidade = opts.city || state.selectedCity;
    return lista.filter(function (p) {
      var escopo = escopoNotificacao(p);
      if (escopo.mode === "so-minha")
        return normalizeCity(p.city || "") === normalizeCity(cidade);
      if (escopo.mode === "escolher")
        return (escopo.cities || []).some(function (c) {
          return normalizeCity(c) === normalizeCity(cidade);
        });
      return true; /* vizinhas: as que ela segue e marcou o sininho */
    });
  };
  window.portalSalvarEscopoNotificacao = function (mode) {
    var p = state.currentParticipant;
    if (!p) return;
    var cidades = [];
    if (mode === "escolher") {
      document.querySelectorAll(".portal-escopo-cidade:checked").forEach(function (el) {
        cidades.push(el.value);
      });
      if (!cidades.length) { showToast("Marque pelo menos uma cidade.", "error"); return; }
    }
    p.notificationScope = { mode: mode, cities: cidades };
    /* Escolher cidade ja segue e marca o sininho dela */
    if (mode === "escolher" && window.portalToggleFollowBell) {
      p.notificationFollows = Array.isArray(p.notificationFollows) ? p.notificationFollows : [];
      cidades.forEach(function (c) {
        var f = p.notificationFollows.find(function (x) {
          return x.kind === "cidade" && normalizeCity(x.id) === normalizeCity(c);
        });
        if (f) f.bell = true;
        else p.notificationFollows.push({ kind: "cidade", id: c, name: c, bell: true, since: Date.now() });
      });
    }
    p.updatedAt = Date.now();
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    var caixa = $("portal-escopo-notificacao");
    if (caixa) caixa.remove();
    showToast(mode === "so-minha"
      ? "Pronto: notificação só da sua cidade."
      : mode === "escolher"
        ? "Pronto: notificação só das cidades que você escolheu."
        : "Pronto: notificação da sua cidade e das vizinhas que você segue com o sininho.");
  };
  window.portalPerguntarEscopoNotificacao = function () {
    var p = state.currentParticipant;
    if (!p) return;
    var antiga = $("portal-escopo-notificacao");
    if (antiga) antiga.remove();
    var cidades = (state.settings && state.settings.cities) || [];
    var caixa = document.createElement("div");
    caixa.id = "portal-escopo-notificacao";
    caixa.setAttribute("role", "dialog");
    caixa.className = "fixed inset-0 z-[70] bg-black/50 flex items-end sm:items-center justify-center p-3";
    caixa.innerHTML = '<div class="bg-white rounded-3xl border border-sand-300 shadow-xl w-full max-w-lg max-h-[88vh] overflow-y-auto p-5 space-y-3 text-xs">'
      + '<h3 class="font-display font-extrabold text-base text-charcoal-900">🔔 Quer receber notificação só da sua cidade ou das outras cidades vizinhas também?</h3>'
      + '<p class="text-charcoal-800/75">Vale pra tudo, inclusive aviso de chuva forte e rio cheio. Só recebe quem tem cadastro, segue e marcou o sininho.</p>'
      + '<button type="button" onclick="portalSalvarEscopoNotificacao(\'so-minha\')" class="w-full px-4 py-3 rounded-xl bg-terracotta-500 text-white font-extrabold text-left">Só minha cidade</button>'
      + '<button type="button" onclick="portalSalvarEscopoNotificacao(\'vizinhas\')" class="w-full px-4 py-3 rounded-xl bg-emerald-700 text-white font-extrabold text-left">Minha cidade e vizinhas que eu sigo</button>'
      + '<p class="font-extrabold text-charcoal-900">Ou escolher cidades:</p>'
      + '<div class="grid grid-cols-2 gap-1.5 max-h-52 overflow-y-auto">'
      + cidades.map(function (c) {
          return '<label class="flex items-center gap-1.5 bg-sand-50 border border-sand-200 rounded-lg px-2 py-1.5 font-semibold">'
            + '<input type="checkbox" class="portal-escopo-cidade" value="' + esc2(c) + '" />' + esc2(c) + "</label>";
        }).join("")
      + "</div>"
      + '<button type="button" onclick="portalSalvarEscopoNotificacao(\'escolher\')" class="w-full px-4 py-3 rounded-xl bg-purple-700 text-white font-extrabold">Usar as cidades que marquei</button>'
      + '<button type="button" onclick="document.getElementById(\'portal-escopo-notificacao\').remove()" class="w-full px-4 py-2.5 rounded-xl border border-sand-300 font-bold">Agora não</button>'
      + "</div>";
    document.body.appendChild(caixa);
  };
  /* Ao ativar o sininho de cidade, perguntar o alcance */
  var prevToggleBell = window.portalToggleFollowBell;
  if (prevToggleBell) window.portalToggleFollowBell = function (tipo, id, nome) {
    var p = state.currentParticipant;
    var antes = p && (p.notificationFollows || []).some(function (f) {
      return f.kind === tipo && f.bell
        && (tipo === "cidade" ? normalizeCity(f.id) === normalizeCity(id) : String(f.id) === String(id));
    });
    var r = prevToggleBell(tipo, id, nome);
    var depois = p && (p.notificationFollows || []).some(function (f) {
      return f.kind === tipo && f.bell
        && (tipo === "cidade" ? normalizeCity(f.id) === normalizeCity(id) : String(f.id) === String(id));
    });
    if (tipo === "cidade" && !antes && depois && !(p.notificationScope && p.notificationScope.mode))
      setTimeout(window.portalPerguntarEscopoNotificacao, 400);
    return r;
  };
  /* Chuva forte / rio cheio: aviso de tempo e estrada aprovado
     avisa so quem segue aquela cidade, marcou sininho e escolheu
     aquela cidade no alcance. */
  window.portalAvisarChuvaRio = function (ad) {
    if (!ad) return 0;
    var texto = String((ad.title || "") + " " + (ad.description || "")).toLowerCase();
    if (!/(chuva|rio|enchente|alagamento|temporal)/.test(texto)) return 0;
    if (!window.portalQueueNotification) return 0;
    return portalQueueNotification({ city: ad.city, type: "sino",
      title: "🌧️ " + (ad.title || "Aviso de chuva ou rio"),
      detail: ad.description || "" });
  };
  var prevBocaApprove = window.portalBocaApprove;
  if (prevBocaApprove) window.portalBocaApprove = function (id, status) {
    var r = prevBocaApprove(id, status);
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (ad && status === "aprovado" && ad.status === "aprovado"
        && window.portalDiaKindOf && portalDiaKindOf(ad) === "estrada")
      window.portalAvisarChuvaRio(ad);
    return r;
  };
  /* Guardar a Receita do dia */
  function botaoGuardarReceita() {
    var voto = $("receita-dia-voto");
    if (!voto || $("portal-guardar-receita")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.id = "portal-guardar-receita";
    b.className = "px-3 py-1.5 rounded-lg border border-sand-300 bg-white text-xs font-bold";
    b.textContent = "⭐ Guardar receita";
    b.onclick = window.portalSaveRecipeOfDay;
    voto.parentNode.insertBefore(b, voto.nextSibling);
  }
  setTimeout(botaoGuardarReceita, 1500);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", juntarAjuda);
  else juntarAjuda();
  setTimeout(juntarAjuda, 1200);
  /* Resumo do dia atualiza quando os dados chegam */
  setTimeout(function () { try { if (window.renderAdsSection) renderAdsSection(); } catch (e) {} }, 2000);
  setInterval(juntarAjuda, 60000);
})();
