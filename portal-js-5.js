
/* CEM-IDEIAS-19-12: contagem pro lancamento 05/01/2027 e foto da dona
   somente se ja existir no perfil CEO; nunca inventa foto. */
(function () {
  function cemIdeias() {
    var alvo = new Date("2027-01-05T00:00:00-03:00");
    var hoje = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
    var dias = Math.round((Date.UTC(2027, 0, 5) - Date.UTC(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) / 86400000);
    var el = document.getElementById("portal-contagem-lancamento");
    if (el) el.textContent = dias > 1 ? ("Faltam " + dias + " dias pro lançamento do Portal — 05/01/2027")
      : dias === 1 ? "Falta 1 dia pro lançamento do Portal — 05/01/2027"
      : dias === 0 ? "Hoje é o lançamento do Portal BR-367!"
      : "Portal BR-367 lançado em 05/01/2027";
    try {
      var ceo = (window.state && state.participants || []).find(function (p) { return p && p.isCEO; });
      var foto = ceo && (ceo.avatarUrl || ceo.photoUrl || "");
      var caixa = document.getElementById("portal-dona-foto");
      if (caixa && foto) {
        caixa.innerHTML = "";
        var img = document.createElement("img");
        img.src = foto; img.alt = "Administradora do Portal BR-367";
        img.className = "w-20 h-20 rounded-full object-cover";
        caixa.appendChild(img); caixa.classList.remove("bg-terracotta-500");
      }
    } catch (e) { /* sem foto no perfil: fica a letra, sem inventar */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cemIdeias);
  else cemIdeias();
  setTimeout(cemIdeias, 2500);
})();

;

/* ADM-SEM-EMAIL-19-12: e-mail de ninguem aparece na tela (admin,
   perfil publico e cartoes). So a propria pessoa ve o dela em
   Minha Conta, no campo do formulario. */
(function () {
  var RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  function limparNo(no) {
    if (!no) return;
    if (no.nodeType === 3) {
      if (no.nodeValue && no.nodeValue.indexOf("@") !== -1) {
        var novo = no.nodeValue.replace(RE, "e-mail escondido");
        if (novo !== no.nodeValue) no.nodeValue = novo;
      }
      return;
    }
    if (no.nodeType !== 1) return;
    var tag = no.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" ||
        tag === "INPUT" || tag === "SELECT") return;
    if (no.getAttribute && /^mailto:/i.test(no.getAttribute("href") || "")) {
      no.removeAttribute("href");
      no.setAttribute("aria-label", "e-mail escondido");
    }
    var walker = document.createTreeWalker(no, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) {
        var p = t.parentNode;
        while (p && p !== no) {
          if (p.tagName === "SCRIPT" || p.tagName === "STYLE" ||
              p.tagName === "TEXTAREA") return NodeFilter.FILTER_REJECT;
          p = p.parentNode;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textos = [];
    while (walker.nextNode()) textos.push(walker.currentNode);
    textos.forEach(limparNo);
    no.querySelectorAll && no.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      a.removeAttribute("href"); a.setAttribute("aria-label", "e-mail escondido");
    });
  }
  window.portalEsconderEmails = function () { limparNo(document.body); };
  var fila = [], timer = null, observador = null;
  function agendar(no) {
    fila.push(no);
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      var nos = fila; fila = [];
      if (observador) observador.disconnect();
      nos.forEach(limparNo);
      ligar();
    }, 60);
  }
  function ligar() {
    if (!window.MutationObserver || !document.body) return;
    if (!observador) {
      observador = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          if (m.type === "characterData") agendar(m.target);
          m.addedNodes && m.addedNodes.forEach(agendar);
        });
      });
    }
    observador.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function comecar() { limparNo(document.body); ligar(); }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", comecar);
  } else { comecar(); }
})();

;

/* PAUSA-CAFE-19-12: aviso simpatico de pausa pro cafe, de tarde,
   so pra quem tem cadastro, segue a cidade escolhida, marcou o
   sininho e escolheu "Pausa pro cafe" em Minha Conta. E aviso na
   tela do Portal; o envio automatico no WhatsApp segue em
   preparacao, sem prometer. Uma vez por dia, sem insistir. */
(function () {
  var CHAVE = "PORTAL_BR367_PAUSA_CAFE_DIA";
  function hoje() {
    var d = new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }
  function podeReceber() {
    try {
      var p = (typeof state !== "undefined") && state.currentParticipant;
      if (!p || p.deactivated || p.emLuto) return false;
      if ((p.alertTypes || []).indexOf("cafe") < 0) return false;
      if (!window.portalSegueComSininho) return false;
      return window.portalSegueComSininho(p, "cidade", state.selectedCity);
    } catch (e) { return false; }
  }
  window.portalPausaCafeAgora = function (forcar) {
    if (!podeReceber()) return false;
    var agora = new Date();
    if (!forcar) {
      var h = agora.getHours();
      if (h < 15 || h >= 16) return false; /* cafe da tarde: 15h */
      try { if (localStorage.getItem(CHAVE) === hoje()) return false; } catch (e) {}
    }
    if (document.getElementById("portal-pausa-cafe")) return true;
    try { localStorage.setItem(CHAVE, hoje()); } catch (e) {}
    var caixa = document.createElement("div");
    caixa.id = "portal-pausa-cafe";
    caixa.setAttribute("role", "status");
    caixa.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:90;max-width:520px;margin:0 auto;background:#fff8ec;border:2px solid #d97706;border-radius:20px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:13px;color:#292524";
    caixa.innerHTML = '<p style="font-weight:900;font-size:15px;margin:0 0 4px">☕ Pausa pro café?</p>'
      + '<p style="margin:0 0 10px">Hora de respirar um pouquinho aí em '
      + String(state.selectedCity || "sua cidade").replace(/</g, "")
      + '. Café passado, cabeça leve — o Portal continua aqui pra você. '
      + 'Este aviso é só na tela; o envio automático ainda está em preparação.</p>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<button type="button" id="portal-pausa-cafe-ok" style="background:#b45309;color:#fff;border:0;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">☕ Boa, vou pausar</button>'
      + '<button type="button" id="portal-pausa-cafe-off" style="background:#fff;border:1px solid #d6d3d1;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">Desligar em Minha Conta</button>'
      + '</div>';
    document.body.appendChild(caixa);
    document.getElementById("portal-pausa-cafe-ok").onclick = function () { caixa.remove(); };
    document.getElementById("portal-pausa-cafe-off").onclick = function () {
      caixa.remove();
      if (window.openParticipantDashboard) openParticipantDashboard("perfil");
    };
    return true;
  };
  setTimeout(function () { window.portalPausaCafeAgora(false); }, 4000);
  setInterval(function () { window.portalPausaCafeAgora(false); }, 5 * 60 * 1000);
})();

;

/* VALORES-XP-19-12: valores em palavra simples, sem credito misturado.
   Onde ficavam os pacotes de credito entra a explicacao. Sem
   observador de pagina: roda na abertura e uma vez depois. */
(function () {
  var HTML = '<div class="col-span-2 text-xs space-y-1.5" id="portal-valores-explicados">'
    + '<p><strong>Grátis:</strong> anúncio de produto, vaga de emprego e story. Anúncio vale 30 dias e renovar é grátis.</p>'
    + '<p><strong>Evento: R$ 89,90 por evento.</strong> Fica em análise; se não for aceito, o valor volta (estorno).</p>'
    + '<p><strong>Táxi/Uber/moto-táxi: R$ 59,90 por mês.</strong></p>'
    + '<p><strong>Socorro de veículo: R$ 45,90 por mês</strong> (guincho, mecânico, borracheiro, chaveiro).</p>'
    + '<p><strong>Sem crédito por enquanto:</strong> nada aqui se paga com crédito.</p>'
    + '<p>Guia de comércios por enquanto sem valor definido; daqui a 3 meses o serviço pode ser cobrado para ajudar na hospedagem, com aviso antes.</p></div>';
  function por() {
    var g = document.getElementById("credit-packages-public-grid");
    if (g && !document.getElementById("portal-valores-explicados")) g.innerHTML = HTML;
    document.querySelectorAll("button").forEach(function (b) {
      if (/Carteira & Cr/.test(b.textContent)) b.textContent = "Pagamentos";
      if (/Abrir Carteira/.test(b.textContent)) b.textContent = "Ver meus pagamentos";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", por); else por();
  setTimeout(por, 1500);
})();

;

/* PAUSA-CAFE-COMPLETA-19-12: quadro fixo das 15h, tema por dia da
   semana, conteudo da tarde e envio de morador com aprovacao no
   admin. Desafio vale XP, nao credito: sem credito por enquanto.
   Notificacao so pra quem tem cadastro, segue a cidade, marcou o
   sininho e escolheu a pausa; aviso na tela, envio automatico em
   preparacao. Reaproveita Receita do dia e Mural da saudade. */
(function () {
  var CAT = "Pausa para o Café";
  var prevCat = window.portalIsDiaADiaCategory;
  window.portalIsDiaADiaCategory = function (cat) {
    return cat === CAT || (prevCat ? prevCat(cat) : false);
  };
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v).replace(/</g, "&lt;"); }
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim(); }
  function hojeSP() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  }
  function diaSemanaSP() {
    try {
      var nome = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short" }).format(new Date());
      return { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[nome];
    } catch (e) { return new Date().getDay(); }
  }
  function diaDoAno() {
    var p = hojeSP().split("-").map(Number);
    return Math.floor((Date.UTC(p[0], p[1] - 1, p[2]) - Date.UTC(p[0], 0, 0)) / 864e5);
  }
  var TEMAS = ["Domingo — Fé e gratidão", "Segunda — Comece bem a semana",
    "Terça — Curiosidades do Vale", "Quarta — Receita da vovó",
    "Quinta — Desafio", "Sexta — Humor e descontração",
    "Sábado — Memórias e histórias"];
  window.portalPausaCafeTema = function (dia) {
    return TEMAS[((Number(dia) % 7) + 7) % 7];
  };
  /* CONTEUDO-DIARIO-30-21-12: banco de 30 dias, giro pelo dia do ano */
  var FRASES = ["Quem tem raiz no Vale nunca anda sozinho.", "Comece o dia com café passado e coração leve.", "Cada cidade do Vale guarda uma história esperando pra ser contada.", "Receita de vó é abraço que se come.", "Errar faz parte; tentar de novo é o que conta.", "Risada boa também é remédio.", "Memória boa é aquela que a gente conta pros outros.", "Devagar também chega: estrada boa se faz passo a passo.", "Quem ajuda o vizinho colhe amizade.", "Casa simples com prosa boa vale ouro.", "O sol nasce pra todo o Vale, sem escolher cidade.", "Trabalho honesto merece ser visto.", "A feira da cidade é encontro, não só compra.", "Quem planta cuidado colhe respeito.", "Café na mesa e gente boa em volta: tá completo.", "Sonho grande começa em cidade pequena.", "A palavra dada vale mais que papel assinado.", "Quem conhece sua terra não se perde.", "Gratidão transforma pouco em muito.", "A estrada liga cidades; a amizade liga pessoas.", "Bolo no forno e esperança no peito.", "Quem escuta o mais velho aprende duas vezes.", "Dia difícil também passa, igual chuva de verão.", "Orgulho da nossa terra não se compra.", "Um passo hoje vale mais que plano pra amanhã.", "A comunidade forte é feita de gente que se ajuda.", "Quem cuida da água cuida do futuro.", "Prosa boa encurta qualquer distância.", "Fé e trabalho andam de mãos dadas no Vale.", "Amanhã o Vale acorda junto com você."];
  var HUMOR = ["O café daqui é tão forte que acorda até o vizinho.", "Segunda sem café é igual estrada sem placa: a gente se perde.", "No Vale, visita boa é a que chega na hora do café.", "Bolo de fubá some mais rápido que notícia boa.", "Desafio de verdade é guardar biscoito de queijo pra depois.", "Quem ri na sexta já começou o fim de semana.", "Prosa boa não tem hora pra acabar, só café pra repor.", "Mineiro não diz tchau uma vez só: diz umas cinco.", "Se a broa acabou, a culpa é sempre de quem chegou por último.", "Café fraco aqui é considerado recado, não bebida.", "Quem fala 'já tô indo' ainda toma mais um café.", "Na casa da vó, 'come mais um pouquinho' não é pergunta.", "O queijo some da mesa e ninguém viu nada.", "Visita que não aceita café deixa a casa desconfiada.", "Chuva no telhado é o som mais bonito do interior.", "Quem mora no interior conhece o vizinho pelo barulho da moto.", "Panela de pressão apitando é música de almoço pronto.", "Saco de feira cheio e coração também.", "O galo canta cedo e a gente finge que já ia acordar.", "Café com broa resolve metade dos problemas; a outra metade espera.", "Quem guarda o último pedaço de bolo é estrategista.", "Na roça, 'logo ali' pode ser meia hora de caminhada.", "Domingo sem macarrão parece segunda disfarçado.", "A cadeira na calçada é o jornal da rua.", "Quem chega na hora do almoço já vira família.", "Biscoito de polvilho não dura uma prosa inteira.", "O cachorro da rua conhece todo mundo pelo nome do dono.", "Chinelo na porta é sinal de casa cheia.", "Se tem café passado, tem conversa garantida.", "Amanhã a gente ri de novo: humor também é colheita."];
  var PERGUNTAS = ["Pelo que você agradece hoje?", "O que você quer conquistar nesta semana?", "Qual lugar da sua cidade todo mundo devia conhecer?", "Qual receita da sua vó você nunca esquece?", "Qual foi a coisa mais difícil que você já aprendeu?", "Qual é a lembrança mais engraçada da sua cidade?", "Qual história antiga da sua família você guarda com carinho?", "Quem é uma pessoa boa da sua cidade que merece homenagem?", "Qual comida tem gosto de infância pra você?", "O que você mais gosta na sua cidade?", "Qual festa da sua cidade você não perde?", "Que conselho você daria pra quem tá começando a trabalhar?", "Qual lugar da sua infância você queria rever?", "O que faz um vizinho ser bom vizinho?", "Qual música lembra a sua terra?", "Se pudesse melhorar uma coisa na cidade, o que seria?", "Qual artesão ou artista da sua cidade você admira?", "Que cheiro lembra a casa da sua mãe ou da vó?", "Qual foi a melhor notícia que você já recebeu?", "Quem te ensinou a cozinhar?", "Qual rio, serra ou estrada marca a sua cidade?", "O que você faz pra descansar de verdade?", "Qual palavra do nosso jeito de falar você mais gosta?", "Que sonho você ainda quer realizar?", "Qual comércio da cidade atende com mais carinho?", "O que você diria pra quem pensa em sair do Vale?", "Qual brincadeira de criança você lembra?", "Quem merece um obrigado seu hoje?", "Qual foto antiga da família você guarda?", "O que o Portal pode fazer pela sua cidade?"];
  var ENQUETES = [["Café com leite ou café puro?", "Com leite", "Puro"], ["Café cedo ou café da tarde?", "Cedo", "Da tarde"], ["Biscoito de queijo ou broa?", "Biscoito de queijo", "Broa"], ["Bolo de fubá com ou sem queijo?", "Com queijo", "Sem queijo"], ["Desafio fácil ou difícil?", "Fácil", "Difícil"], ["Prosa na calçada ou na cozinha?", "Na calçada", "Na cozinha"], ["Foto antiga ou foto de hoje?", "Antiga", "De hoje"], ["Queijo com goiabada ou queijo puro?", "Com goiabada", "Puro"], ["Feira de manhã ou de tarde?", "Manhã", "Tarde"], ["Chuva boa pra dormir ou sol bom pra trabalhar?", "Chuva", "Sol"], ["Macarrão de domingo ou frango com quiabo?", "Macarrão", "Frango com quiabo"], ["Rede na varanda ou cadeira na calçada?", "Rede", "Cadeira"], ["Café coado no pano ou na cafeteira?", "No pano", "Cafeteira"], ["Broa de fubá ou bolo de cenoura?", "Broa", "Bolo de cenoura"], ["Música antiga ou música nova?", "Antiga", "Nova"], ["Pé na terra ou chinelo no pé?", "Pé na terra", "Chinelo"], ["Doce de leite ou rapadura?", "Doce de leite", "Rapadura"], ["Acordar cedo ou dormir até tarde?", "Cedo", "Tarde"], ["Festa na praça ou festa em casa?", "Na praça", "Em casa"], ["Pão de queijo quentinho ou biscoito de polvilho?", "Pão de queijo", "Biscoito"], ["Rio ou cachoeira?", "Rio", "Cachoeira"], ["História de vó ou causo de estrada?", "História de vó", "Causo"], ["Arroz com pequi ou arroz com feijão?", "Com pequi", "Com feijão"], ["Janela aberta ou ventilador ligado?", "Janela", "Ventilador"], ["Trabalhar na roça ou na cidade?", "Roça", "Cidade"], ["Bolo com café ou bolo com leite?", "Com café", "Com leite"], ["Sino da igreja ou galo cantando?", "Sino", "Galo"], ["Mercado municipal ou feira livre?", "Mercado", "Feira"], ["Foto da cidade ou foto da família?", "Cidade", "Família"], ["Quiz fácil todo dia ou desafio difícil uma vez?", "Quiz fácil", "Desafio"]];
  var DESAFIOS = [{"q": "Quantas cidades o Portal BR-367 junta?", "ops": ["10 cidades", "55 cidades", "100 cidades"], "certa": 1}, {"q": "Qual é o nome da rodovia que dá nome ao Portal?", "ops": ["BR-101", "BR-367", "BR-040"], "certa": 1}, {"q": "Em que estado fica o Vale do Jequitinhonha?", "ops": ["Bahia", "Minas Gerais", "Goiás"], "certa": 1}, {"q": "O que vai na receita de broa de fubá?", "ops": ["Fubá", "Arroz cru", "Feijão"], "certa": 0}, {"q": "O desafio da Pausa para o Café vale o quê?", "ops": ["Crédito", "Dinheiro", "XP"], "certa": 2}, {"q": "Que horas é a Pausa para o Café?", "ops": ["7h da manhã", "15h da tarde", "Meia-noite"], "certa": 1}, {"q": "Quem pode mandar receita pra Pausa?", "ops": ["Só a administração", "Morador, com aprovação", "Ninguém"], "certa": 1}, {"q": "Qual rio dá nome ao nosso Vale?", "ops": ["Rio Jequitinhonha", "Rio São Francisco", "Rio Doce"], "certa": 0}, {"q": "O rio Jequitinhonha nasce em qual serra?", "ops": ["Serra do Espinhaço", "Serra da Mantiqueira", "Serra do Mar"], "certa": 0}, {"q": "O rio Jequitinhonha deságua no mar em qual cidade da Bahia?", "ops": ["Salvador", "Belmonte", "Porto Seguro"], "certa": 1}, {"q": "Falta de água: qual número da Copasa?", "ops": ["115", "116", "190"], "certa": 0}, {"q": "Falta de luz: qual número da Cemig?", "ops": ["115", "116", "193"], "certa": 1}, {"q": "Anúncio de produto no Portal vale quantos dias?", "ops": ["7 dias", "30 dias", "90 dias"], "certa": 1}, {"q": "Evento no Portal custa quanto por evento?", "ops": ["R$ 89,90", "R$ 10,00", "Nada, sempre"], "certa": 0}, {"q": "Táxi e moto-táxi no Portal: quanto por mês?", "ops": ["R$ 59,90", "R$ 5,90", "R$ 599,00"], "certa": 0}, {"q": "Socorro de veículo (guincho, mecânico) custa quanto por mês?", "ops": ["R$ 45,90", "R$ 4,59", "R$ 459,00"], "certa": 0}, {"q": "Compartilhar no status do WhatsApp ganha quanto XP?", "ops": ["10 XP", "100 XP", "1.000 XP"], "certa": 1}, {"q": "Ficar 15 dias sem entrar no Portal perde quanto XP?", "ops": ["Nada", "50 XP", "500 XP"], "certa": 2}, {"q": "A Festa do Rosário dos Homens Pretos é de qual cidade?", "ops": ["Chapada do Norte", "Turmalina", "Serro"], "certa": 0}, {"q": "Minas Novas nasceu ligada à descoberta de quê, em 1727?", "ops": ["Ouro", "Petróleo", "Café"], "certa": 0}, {"q": "Turmalina já se chamou como?", "ops": ["Arraial da Piedade", "Arraial do Tijuco", "Vila do Fanado"], "certa": 0}, {"q": "O nome Turmalina veio de quê?", "ops": ["De um rio", "Das pedras turmalina achadas na região", "De um fazendeiro"], "certa": 1}, {"q": "Pão de queijo é feito com qual farinha?", "ops": ["Farinha de trigo", "Polvilho", "Fubá"], "certa": 1}, {"q": "Quem ganha XP no Portal?", "ops": ["Visitante sem cadastro", "Quem tem cadastro", "Só a equipe"], "certa": 1}, {"q": "Curtir publicação ganha XP?", "ops": ["Ganha muito", "Não ganha", "Ganha o dobro"], "certa": 1}, {"q": "O lançamento oficial do Portal é em que dia?", "ops": ["05/01/2027", "25/12/2026", "01/05/2027"], "certa": 0}, {"q": "Foto de rosto pode postar no Portal?", "ops": ["Pode sempre", "Só no perfil; postagem é produto", "Pode com filtro"], "certa": 1}, {"q": "Aviso de morador aparece direto ou passa por análise?", "ops": ["Direto", "Passa pela análise da administração", "Nunca aparece"], "certa": 1}, {"q": "Oferta do dia dura quanto tempo?", "ops": ["24 horas ou até acabar o estoque", "30 dias", "1 ano"], "certa": 0}, {"q": "Qual é o slogan do Portal?", "ops": ["Tudo o que movimenta o Vale!", "Notícia ruim todo dia", "Só Turmalina importa"], "certa": 0}];
  var RECEITAS_TARDE = [["Bolo de fubá", "2 xícaras de fubá, 1 xícara de farinha de trigo, 1 e meia xícara de açúcar, 3 ovos, 1 xícara de leite, meia xícara de óleo e 1 colher de fermento. Bata tudo, ponha na forma untada e asse em forno médio até dourar."], ["Broa de fubá", "2 xícaras de fubá, 1 xícara de farinha de trigo, 1 xícara de açúcar, 2 ovos, meia xícara de leite, 2 colheres de manteiga e 1 colher de fermento. Misture, faça bolinhas com a colher e asse até firmar."], ["Biscoito de queijo", "3 xícaras de polvilho, 2 xícaras de queijo ralado, 2 ovos, meia xícara de leite morno e uma pitada de sal. Amasse, enrole os biscoitos e asse em forno quente até crescer."], ["Pão de queijo", "500 g de polvilho azedo, 1 xícara de leite, meia xícara de óleo, 2 ovos, 2 xícaras de queijo ralado e sal a gosto. Ferva leite com óleo, escalde o polvilho, junte ovos e queijo, enrole e asse até dourar."], ["Bolo de cenoura", "3 cenouras médias, 4 ovos, 1 xícara de óleo, 2 xícaras de açúcar, 2 e meia xícaras de farinha e 1 colher de fermento. Bata cenoura, ovos e óleo; misture o resto e asse em forno médio."], ["Café passado no pano", "Água fervendo, café moído no coador de pano e paciência: despeje a água aos poucos, em círculo, sem mexer. Café bom é o que perfuma a casa inteira."], ["Doce de leite caseiro", "1 litro de leite e 2 xícaras de açúcar. Cozinhe mexendo sempre, em fogo baixo, até engrossar e ficar marrom clarinho. Demora, mas vale."], ["Biscoito de polvilho", "500 g de polvilho azedo, meia xícara de óleo, 1 xícara de água fervendo, 1 ovo e sal. Escalde o polvilho, amasse, faça palitinhos e asse até ficar crocante."], ["Bolo de milho", "2 xícaras de milho verde, 3 ovos, 1 xícara de leite, 1 xícara de açúcar, meia xícara de óleo e 1 colher de fermento. Bata tudo e asse até firmar."], ["Rosquinha de nata", "2 xícaras de nata, 2 xícaras de açúcar, 4 ovos, farinha até dar ponto de enrolar e 1 colher de fermento. Enrole rosquinhas e asse até dourar de leve."]];
  var VERSICULOS = ["“Este é o dia que o Senhor fez; regozijemo-nos e alegremo-nos nele.” (Salmo 118,24)", "“O choro pode durar uma noite, mas a alegria vem pela manhã.” (Salmo 30,5)", "“Sede fortes e corajosos; não temais.” (Josué 1,9)", "“O Senhor é o meu pastor; nada me faltará.” (Salmo 23,1)", "“Tudo posso naquele que me fortalece.” (Filipenses 4,13)", "“Alegrai-vos na esperança, sede pacientes na tribulação.” (Romanos 12,12)", "“O amor é paciente, o amor é bondoso.” (1 Coríntios 13,4)"];
  var CURIOSIDADES_CONFIRMADAS = [["Minas Gerais tem 306 anos.", "O estado foi criado em 1720."], ["O rio Jequitinhonha dá nome ao nosso Vale.", "Ele nasce na Serra do Espinhaço e deságua no mar em Belmonte, na Bahia."], ["O Vale do Jequitinhonha é famoso pelo artesanato em barro.", "É uma tradição passada de geração em geração nas comunidades do Vale."], ["Turmalina tem nome de pedra preciosa.", "O nome veio das pedras turmalina achadas na região."]];
  window.portalCuriosidadeConfirmadaDia = function () { var c = CURIOSIDADES_CONFIRMADAS[diaDoAno() % CURIOSIDADES_CONFIRMADAS.length]; return c[0] + (c[1] ? " " + c[1] : ""); };
  function gira(lista) { return lista[diaDoAno() % lista.length]; }
  function aprovados(tipo) {
    return (state.ads || []).filter(function (a) {
      return a.category === CAT && a.pausaCafe && a.pausaCafe.tipo === tipo
        && a.status === "aprovado" && !a.paused && !a.concludedStatus;
    });
  }
  function cidadeOk(a) {
    return !window.portalItemInSelectedCity || window.portalItemInSelectedCity(a);
  }
  function cartao(titulo, corpo) {
    return '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">'
      + '<h3 class="font-display font-extrabold text-base sm:text-lg text-charcoal-900">' + titulo + "</h3>"
      + corpo + "</div>";
  }
  function texto(t) { return '<p class="text-xs sm:text-sm text-charcoal-800/85">' + esc(t) + "</p>"; }
  function botao(rotulo, acao) {
    return '<button type="button" onclick="' + acao + '" class="px-4 py-2.5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-extrabold transition">' + rotulo + "</button>";
  }
  function precisaCadastro() {
    if (state.currentParticipant) return false;
    showToast("Faça seu cadastro ou login pra participar da Pausa para o Café.", "error");
    if (typeof openParticipantGate === "function") openParticipantGate();
    return true;
  }
  function salvarPessoa() {
    saveState();
    if (state.currentParticipant && window.syncParticipantRecord)
      syncParticipantRecord(state.currentParticipant);
  }

  /* CAFEZINHO-GALERIA-19-12: galeria do cafezinho da tarde na
     Pausa pro Cafe. Varias fotos aprovadas, pode mandar mais de
     uma de uma vez, cai pra aprovacao dela, sem foto de rosto. */
  function galeriaCafezinhoHTML() {
    var fotos = [];
    aprovados("cafezinho").forEach(function (a) {
      (a.photos || []).forEach(function (src) {
        if (src) fotos.push({ src: src, a: a });
      });
    });
    var galeria = fotos.length
      ? '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + fotos.map(function (f) {
          var nome = (f.a.pausaCafe && f.a.pausaCafe.nome) || f.a.authorName || "";
          var legenda = f.a.title && f.a.title !== "Cafezinho da tarde" ? f.a.title : "";
          return '<figure class="space-y-1"><img src="' + f.src + '" alt="Foto do cafezinho da tarde" class="w-full h-32 sm:h-40 object-cover rounded-2xl" loading="lazy" />'
            + '<figcaption class="text-[11px] text-charcoal-800/70">' + esc(nome) + " • " + esc(f.a.city)
            + (legenda ? " — " + esc(legenda) : "") + "</figcaption></figure>";
        }).join("") + "</div>"
      : texto("Ainda sem foto aprovada aqui. Manda foto do seu cafezinho da tarde pra nós ver!");
    var p = state.currentParticipant;
    var meuNome = p ? (p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim()) : "";
    return texto("Manda foto do seu cafezinho da tarde pra nós ver! Pode mandar mais de uma foto. Só aparece na galeria depois que a administração aprovar, com seu nome e sua cidade. Sem foto de rosto: foto só do café, da mesa, do bolo ou do lugar.")
      + galeria
      + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">'
      + '<input id="cafezinho-nome" type="text" maxlength="60" value="' + esc(meuNome) + '" placeholder="Seu nome (aparece junto) *" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
      + '<input id="cafezinho-legenda" type="text" maxlength="90" placeholder="Legenda (se quiser). Ex: café com broa" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" /></div>'
      + '<label class="block text-xs font-bold text-charcoal-800">Foto do cafezinho (pode escolher mais de uma)<input id="cafezinho-fotos" type="file" accept="image/*" multiple class="block mt-1 text-xs" /></label>'
      + '<label class="flex items-start gap-2 text-xs text-charcoal-800"><input type="checkbox" id="cafezinho-autoriza" class="mt-0.5" /> A foto é minha ou autorizada, sem foto de rosto, e autorizo mostrar no Portal com meu nome.</label>'
      + botao("Enviar foto pra aprovação", "portalEnviarCafezinho()");
  }
  var diaSimulado = null;
  function render() {
    var corpo = $("pausa-cafe-corpo");
    if (!corpo) return;
    var dia = diaSimulado == null ? diaSemanaSP() : diaSimulado;
    var p = state.currentParticipant;
    var idx30 = diaDoAno() % 30; var enquete = ENQUETES[idx30], desafio = DESAFIOS[idx30];
    var meuVoto = p && p.cafeVotos ? p.cafeVotos[hojeSP()] : null;
    var votos = [0, 0];
    (state.participants || []).forEach(function (u) {
      var v = u.cafeVotos && u.cafeVotos[hojeSP()];
      if (v === 0 || v === 1) votos[v]++;
    });
    var receita = gira(RECEITAS_TARDE);
    var receitasMorador = aprovados("receita").filter(cidadeOk);
    var curiosidades = aprovados("curiosidade").filter(cidadeOk);
    var fotos = aprovados("foto").filter(cidadeOk);
    var historias = aprovados("historia").filter(cidadeOk);
    var html = '<p class="text-xs sm:text-sm text-charcoal-800/85">Seu cafezinho da tarde tem encontro marcado com o Vale: todo dia às <strong>15h</strong>, uma pausa, uma curiosidade, uma brincadeira e um pouquinho de prosa.</p>'
      + cartao("☕ Hoje: " + esc(TEMAS[dia]),
          texto("Frase do dia: " + FRASES[idx30]) + texto("Humor do Vale: " + HUMOR[idx30]))
      + cartao("Você sabia?",
          curiosidades.length
            ? curiosidades.slice(0, 3).map(function (a) {
                return texto(a.description) + '<p class="text-[11px] text-charcoal-800/60">Curiosidade de ' + esc(a.city) + ", mandada por " + esc(a.pausaCafe.nome || a.authorName) + " e aprovada.</p>";
              }).join("")
            : texto(window.portalCuriosidadeConfirmadaDia()) + texto("A curiosidade da sua cidade entra com fato confirmado e aprovação — nada inventado. Mande a sua aqui embaixo."))
      + cartao("🍰 Receita da tarde — " + esc(receita[0]),
          texto(receita[1])
          + (receitasMorador.length ? receitasMorador.slice(0, 3).map(function (a) {
              return '<p class="text-xs sm:text-sm text-charcoal-800/85"><strong>' + esc(a.title) + "</strong> — " + esc(a.description) + '</p><p class="text-[11px] text-charcoal-800/60">Receita mandada por ' + esc(a.pausaCafe.nome || a.authorName) + ".</p>";
            }).join("") : "")
          + '<a href="#receita-versiculo" onclick="portalFecharPausaCafe()" class="inline-block text-xs font-extrabold text-terracotta-700 underline">Ver a Receita do dia do Portal</a>')
      + cartao("💬 Pergunta do dia",
          texto(PERGUNTAS[idx30])
          + '<textarea id="pausa-cafe-resposta" rows="2" maxlength="300" placeholder="Escreva sua resposta" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs"></textarea>'
          + botao("Responder", "portalResponderPausaCafe()")
          + '<div id="pausa-cafe-respostas">' + respostasHTML() + "</div>")
      + cartao("🕵️ Foto misteriosa",
          fotos.length
            ? fotos.slice(0, 1).map(function (a) {
                return (a.photos && a.photos[0] ? '<img src="' + a.photos[0] + '" alt="Foto misteriosa do Vale" class="w-full rounded-2xl" loading="lazy" />' : "")
                  + texto("Onde foi tirada essa foto? Escreva o lugar ou a cidade.")
                  + '<input id="pausa-cafe-palpite" type="text" placeholder="Seu palpite" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
                  + botao("Chutar", "portalChutarFotoCafe('" + a.id + "')");
              }).join("")
            : texto("Ainda sem foto misteriosa aprovada. Foto aqui só entra autorizada e aprovada, sem foto de rosto. Mande a sua aqui embaixo."))
      + cartao("☕ Galeria do cafezinho da tarde", galeriaCafezinhoHTML())
      + cartao("📊 Enquete do café",
          texto(enquete[0])
          + '<div class="flex flex-wrap gap-2">'
          + [1, 2].map(function (i) {
              var v = i - 1;
              return '<button type="button" onclick="portalVotarEnqueteCafe(' + v + ')" class="px-4 py-2.5 rounded-2xl text-xs font-extrabold transition '
                + (meuVoto === v ? "bg-terracotta-500 text-white" : "bg-white border border-terracotta-500/40 text-terracotta-700")
                + '">' + esc(enquete[i]) + " (" + votos[v] + ")</button>";
            }).join("") + "</div>"
          + texto(meuVoto == null ? "Toque pra votar. Um voto por pessoa por dia." : "Seu voto de hoje já contou. Pode trocar tocando na outra opção."))
      + cartao("⚡ Desafio relâmpago — vale XP",
          texto(desafio.q)
          + texto("Acertou, ganha XP uma vez por dia. Não é crédito: sem crédito por enquanto, o desafio vale XP.")
          + '<div class="flex flex-wrap gap-2">'
          + desafio.ops.map(function (op, i) {
              return '<button type="button" onclick="portalResponderDesafioCafe(' + i + ')" class="px-4 py-2.5 rounded-2xl bg-white border border-terracotta-500/40 text-terracotta-700 text-xs font-extrabold transition">' + esc(op) + "</button>";
            }).join("") + "</div>")
      + cartao("💌 Cantinho da saudade",
          historias.length
            ? historias.slice(0, 3).map(function (a) {
                return '<p class="text-xs sm:text-sm text-charcoal-800/85"><strong>' + esc(a.title) + "</strong> — " + esc(a.description) + '</p><p class="text-[11px] text-charcoal-800/60">História mandada por ' + esc(a.pausaCafe.nome || a.authorName) + ".</p>";
              }).join("")
            : texto("Uma lembrança antiga do Vale, contada por morador e aprovada. Ainda sem história aprovada da sua cidade — mande a sua aqui embaixo.")
          + '<p class="text-xs"><a href="#quadro-avisos" onclick="portalFecharPausaCafe()" class="font-extrabold text-terracotta-700 underline">Ver o Mural da saudade</a></p>')
      + cartao("🙏 Versículo do dia", texto(gira(VERSICULOS)))
      + cartao("✉️ Mande pra Pausa para o Café",
          texto("Receita, foto de lugar, história ou curiosidade da sua cidade. Cai pra aprovação da administração e só aparece depois de aprovado, com o seu nome. Sem foto de rosto: foto só de lugar, comida ou objeto, e só foto sua ou autorizada.")
          + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2">'
          + '<select id="pausa-cafe-tipo" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs font-bold">'
          + '<option value="receita">Receita</option><option value="foto">Foto misteriosa (lugar)</option>'
          + '<option value="historia">História / saudade</option><option value="curiosidade">Curiosidade da cidade</option></select>'
          + '<input id="pausa-cafe-nome" type="text" maxlength="60" placeholder="Seu nome (aparece junto) *" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
          + '<input id="pausa-cafe-titulo" type="text" maxlength="90" placeholder="Título *" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
          + '<input id="pausa-cafe-lugar" type="text" maxlength="80" placeholder="Lugar/cidade da foto ou curiosidade" class="px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs" />'
          + "</div>"
          + '<textarea id="pausa-cafe-texto" rows="3" maxlength="900" placeholder="Escreva aqui: receita, história ou curiosidade *" class="w-full px-3 py-2.5 bg-sand-50 border border-sand-300 rounded-xl text-xs"></textarea>'
          + '<label class="block text-xs font-bold text-charcoal-800">Foto (obrigatória pra foto misteriosa)<input id="pausa-cafe-foto" type="file" accept="image/*" class="block mt-1 text-xs" /></label>'
          + '<label class="flex items-start gap-2 text-xs text-charcoal-800"><input type="checkbox" id="pausa-cafe-autoriza" class="mt-0.5" /> A foto é minha ou autorizada, sem foto de rosto, e autorizo mostrar no Portal com meu nome.</label>'
          + botao("Enviar pra aprovação", "portalEnviarPausaCafe()"))
      + adminHTML();
    corpo.innerHTML = html;
  }
  function respostasHTML() {
    var lista = [];
    (state.participants || []).forEach(function (u) {
      var r = u.cafeRespostas && u.cafeRespostas[hojeSP()];
      if (r) lista.push({ nome: (u.commercialName || ((u.firstName || "") + " " + (u.lastName || "")).trim()), texto: r });
    });
    if (!lista.length) return '<p class="text-[11px] text-charcoal-800/60">Ninguém respondeu ainda hoje. Seja a primeira pessoa.</p>';
    return lista.slice(0, 10).map(function (r) {
      return '<p class="text-xs text-charcoal-800/85 border-t border-sand-200 pt-1.5"><strong>' + esc(r.nome) + ":</strong> " + esc(r.texto) + "</p>";
    }).join("");
  }
  function adminHTML() {
    if (!state.isAdmin) return "";
    var pendentes = (state.ads || []).filter(function (a) {
      return a.category === CAT && a.status === "pendente";
    });
    return cartao("🛡️ Administração — Pausa para o Café esperando aprovação (" + pendentes.length + ")",
      pendentes.length ? pendentes.map(function (a) {
        return '<div class="border-t border-sand-200 pt-2 space-y-1">'
          + ((a.photos || []).map(function (src) { return '<img loading="lazy" decoding="async" src="' + src + '" alt="Foto enviada pra Pausa" class="w-full max-w-xs rounded-2xl" />'; }).join(""))
          + '<p class="text-xs"><strong>' + esc(a.title) + "</strong> • " + esc(a.pausaCafe ? a.pausaCafe.tipo : "") + " • " + esc(a.city)
          + (a.pausaCafe && a.pausaCafe.lugar ? " • Lugar: " + esc(a.pausaCafe.lugar) : "") + "</p>"
          + texto(a.description)
          + '<p class="text-[11px] text-charcoal-800/60">Mandado por ' + esc(a.pausaCafe ? a.pausaCafe.nome : a.authorName) + ".</p>"
          + '<div class="flex gap-2"><button type="button" onclick="portalAprovarPausaCafe(\'' + a.id + '\',\'aprovado\')" class="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Aprovar</button>'
          + '<button type="button" onclick="portalAprovarPausaCafe(\'' + a.id + '\',\'rejeitado\')" class="px-3 py-2 rounded-xl bg-amber-600 text-white text-xs font-extrabold">Recusar</button></div></div>';
      }).join("") : texto("Nada esperando aprovação agora."));
  }
  window.portalAprovarPausaCafe = function (id, status) {
    if (!state.isAdmin) { showToast("Só a administração aprova.", "error"); return; }
    if (typeof adminSetAdStatus === "function") adminSetAdStatus(id, status);
    else {
      var a = (state.ads || []).find(function (x) { return x.id === id; });
      if (a) { a.status = status; a.updatedAt = Date.now(); saveState();
        if (window.syncAdToSupabase) syncAdToSupabase(a); }
    }
    render();
  };
  window.portalResponderPausaCafe = function () {
    if (precisaCadastro()) return;
    var t = ($("pausa-cafe-resposta").value || "").trim();
    if (!t) { showToast("Escreva sua resposta primeiro.", "error"); return; }
    var p = state.currentParticipant;
    p.cafeRespostas = p.cafeRespostas || {};
    p.cafeRespostas[hojeSP()] = t.slice(0, 300);
    salvarPessoa(); render();
    showToast("Resposta publicada na Pergunta do dia. Obrigado!");
  };
  window.portalVotarEnqueteCafe = function (v) {
    if (precisaCadastro()) return;
    var p = state.currentParticipant;
    p.cafeVotos = p.cafeVotos || {};
    p.cafeVotos[hojeSP()] = v;
    salvarPessoa(); render();
  };
  window.portalResponderDesafioCafe = function (i) {
    if (precisaCadastro()) return;
    var dia = diaSimulado == null ? diaSemanaSP() : diaSimulado;
    if (i !== DESAFIOS[dia].certa) {
      showToast("Não foi dessa vez. Tente de novo, sem pressa.", "error"); return;
    }
    var p = state.currentParticipant;
    var ganhou = 0;
    if (typeof awardLegitimateXP === "function")
      ganhou = awardLegitimateXP(p, 15, "Desafio da Pausa para o Café",
        { refId: "pausa-cafe-desafio-" + hojeSP() });
    salvarPessoa();
    showToast(ganhou ? "Acertou! +" + ganhou + " XP pra você."
      : "Acertou! O XP de hoje já tinha contado.");
  };
  window.portalChutarFotoCafe = function (id) {
    var a = (state.ads || []).find(function (x) { return x.id === id; });
    var palpite = norm(($("pausa-cafe-palpite") || {}).value);
    if (!a || !palpite) { showToast("Escreva seu palpite primeiro.", "error"); return; }
    var certo = norm(a.pausaCafe && a.pausaCafe.lugar), cidade = norm(a.city);
    if (palpite && (certo.indexOf(palpite) >= 0 || palpite.indexOf(certo) >= 0
        || cidade.indexOf(palpite) >= 0))
      showToast("Acertou! É " + ((a.pausaCafe && a.pausaCafe.lugar) || a.city) + ".");
    else showToast("Ainda não. Olhe a foto de novo e tente outra vez.", "error");
  };
  window.portalVersiculoCafe = function (quer) {
    try { localStorage.setItem("PORTAL_BR367_CAFE_VERSICULO", quer ? "1" : "0"); } catch (e) {}
    if (state.currentParticipant) {
      state.currentParticipant.cafeVersiculo = !!quer; salvarPessoa();
    }
    render();
  };
  function lerFoto(file) {
    return new Promise(function (resolve) {
      if (!file) return resolve("");
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        try {
          var escala = Math.min(1, 900 / Math.max(img.width, img.height));
          var c = document.createElement("canvas");
          c.width = Math.round(img.width * escala);
          c.height = Math.round(img.height * escala);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          URL.revokeObjectURL(url);
          resolve(c.toDataURL("image/jpeg", 0.82));
        } catch (e) { resolve(""); }
      };
      img.onerror = function () { resolve(""); };
      img.src = url;
    });
  }
  window.portalEnviarPausaCafe = async function () {
    if (precisaCadastro()) return;
    var tipo = $("pausa-cafe-tipo").value;
    var nome = ($("pausa-cafe-nome").value || "").trim();
    var titulo = ($("pausa-cafe-titulo").value || "").trim();
    var lugar = ($("pausa-cafe-lugar").value || "").trim();
    var textoEnvio = ($("pausa-cafe-texto").value || "").trim();
    var arquivo = $("pausa-cafe-foto").files && $("pausa-cafe-foto").files[0];
    if (!nome || !titulo || !textoEnvio) {
      showToast("Preencha seu nome, o título e o texto.", "error"); return;
    }
    if (tipo === "foto" && !arquivo) {
      showToast("Pra foto misteriosa, escolha a foto do lugar.", "error"); return;
    }
    if (arquivo && !$("pausa-cafe-autoriza").checked) {
      showToast("Marque que a foto é sua ou autorizada, sem foto de rosto.", "error"); return;
    }
    if ((tipo === "foto" || tipo === "curiosidade") && !lugar) {
      showToast("Escreva o lugar ou a cidade.", "error"); return;
    }
    var foto = await lerFoto(arquivo);
    if (tipo === "foto" && !foto) {
      showToast("Não consegui ler essa foto. Tente outra.", "error"); return;
    }
    var p = state.currentParticipant;
    var ad = {
      id: "ad-cafe-" + Date.now(), authorId: p.id,
      authorName: p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim(),
      authorNeighborhood: p.neighborhood || "", authorAvatarUrl: p.avatarUrl || "",
      protectedPhone: "", city: state.selectedCity, originCity: state.selectedCity,
      serviceCities: [], reachAuthorized: false, category: CAT,
      title: titulo, description: textoEnvio, priceMode: "Grátis", price: 0,
      condition: "Não aplicável", specificFields: {}, specificInfo: "",
      pausaCafe: { tipo: tipo, nome: nome, lugar: lugar },
      duration: "30", expiresAt: Date.now() + 365 * 864e5, videoUrl: "",
      photos: foto ? [foto] : [], views: 0, likes: [], comments: [],
      status: (state.isAdmin || p.isCEO) ? "aprovado" : "pendente",
      creditsPaid: 0, paymentStatus: "isento",
      history: [{ at: Date.now(), action: "Enviado pra Pausa para o Café", by: nome }],
      createdAt: Date.now()
    };
    state.ads.unshift(ad);
    if (window.syncAdToSupabase) syncAdToSupabase(ad);
    saveState(); render();
    showToast(ad.status === "aprovado" ? "Publicado na Pausa para o Café!"
      : "Enviado! Aparece depois que a administração aprovar.");
  };

  window.portalEnviarCafezinho = async function () {
    if (precisaCadastro()) return;
    var nome = ($("cafezinho-nome").value || "").trim();
    var legenda = ($("cafezinho-legenda").value || "").trim();
    var arquivos = Array.prototype.slice.call(($("cafezinho-fotos").files || []), 0, 6);
    if (!nome) { showToast("Escreva seu nome pra aparecer junto da foto.", "error"); return; }
    if (!arquivos.length) { showToast("Escolha a foto do seu cafezinho da tarde.", "error"); return; }
    if (!$("cafezinho-autoriza").checked) {
      showToast("Marque que a foto é sua ou autorizada, sem foto de rosto.", "error"); return;
    }
    var fotos = [];
    for (var i = 0; i < arquivos.length; i++) {
      var foto = await lerFoto(arquivos[i]);
      if (foto) fotos.push(foto);
    }
    if (!fotos.length) { showToast("Não consegui ler essa foto. Tente outra.", "error"); return; }
    var p = state.currentParticipant;
    var ad = {
      id: "ad-cafezinho-" + Date.now(), authorId: p.id,
      authorName: p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim(),
      authorNeighborhood: p.neighborhood || "", authorAvatarUrl: p.avatarUrl || "",
      protectedPhone: "", city: state.selectedCity, originCity: state.selectedCity,
      serviceCities: [], reachAuthorized: false, category: CAT,
      title: legenda || "Cafezinho da tarde", description: legenda,
      priceMode: "Grátis", price: 0, condition: "Não aplicável",
      specificFields: {}, specificInfo: "",
      pausaCafe: { tipo: "cafezinho", nome: nome, lugar: state.selectedCity },
      duration: "30", expiresAt: Date.now() + 365 * 864e5, videoUrl: "",
      photos: fotos, views: 0, likes: [], comments: [],
      status: (state.isAdmin || p.isCEO) ? "aprovado" : "pendente",
      creditsPaid: 0, paymentStatus: "isento",
      history: [{ at: Date.now(), action: "Foto do cafezinho enviada pra Pausa para o Café", by: nome }],
      createdAt: Date.now()
    };
    state.ads.unshift(ad);
    if (window.syncAdToSupabase) syncAdToSupabase(ad);
    saveState(); render();
    showToast(ad.status === "aprovado" ? "Foto na galeria do cafezinho!"
      : "Foto enviada! Aparece na galeria depois que a administração aprovar.");
  };
  /* ---------- Aba propria com voltar ---------- */
  window.portalAbrirPausaCafe = function (dia) {
    diaSimulado = (dia == null ? null : Number(dia));
    var tela = $("pausa-cafe-tela");
    if (!tela) {
      tela = document.createElement("div");
      tela.id = "pausa-cafe-tela";
      tela.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      tela.innerHTML = '<div class="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">'
        + '<div class="flex flex-wrap items-center gap-3">'
        + '<button type="button" onclick="portalFecharPausaCafe()" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">☕ Pausa para o Café</h2></div>'
        + '<div id="pausa-cafe-corpo" class="space-y-4"></div></div>';
      document.body.appendChild(tela);
    }
    render();
    tela.classList.remove("hidden");
    tela.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
  window.portalFecharPausaCafe = function () {
    var tela = $("pausa-cafe-tela");
    if (tela) tela.classList.add("hidden");
    document.body.style.overflow = "";
  };
  /* ---------- Cartao de entrada depois da Receita do dia ---------- */
  function montarEntrada() {
    if ($("pausa-cafe-entrada")) return;
    /* LISTA-RECEITA-19-12: depois da lista de compras */
    var ref = $("lista-compras-abaixo-receita") || $("receita-versiculo");
    if (!ref || !ref.parentNode) return;
    var sec = document.createElement("section");
    sec.id = "pausa-cafe-entrada";
    sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5";
    sec.innerHTML = '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-6 shadow-sm space-y-2">'
      + '<h2 class="font-display font-extrabold text-lg sm:text-xl text-charcoal-900">☕ Pausa para o Café — todo dia às 15h</h2>'
      + '<p class="text-xs sm:text-sm text-charcoal-800/85">Seu cafezinho da tarde tem encontro marcado com o Vale. Hoje: <strong>'
      + esc(TEMAS[diaSemanaSP()]) + "</strong>. Frase do dia, curiosidade, receita da tarde, pergunta, foto misteriosa, galeria do cafezinho, enquete e desafio valendo XP.</p>"
      + '<button type="button" onclick="portalAbrirPausaCafe()" class="px-4 py-2.5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-extrabold transition">Abrir a Pausa para o Café</button>'
      + "</div>";
    ref.parentNode.insertBefore(sec, ref.nextSibling);
  }
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href="#pausa-cafe"]') : null;
    if (a) { ev.preventDefault(); window.portalAbrirPausaCafe(); }
  });
  /* ---------- Notificacao das 15h, texto da Adellia ---------- */
  var CHAVE = "PORTAL_BR367_PAUSA_CAFE_DIA";
  function podeReceber() {
    try {
      var p = state.currentParticipant;
      if (!p || p.deactivated || p.emLuto) return false;
      if ((p.alertTypes || []).indexOf("cafe") < 0) return false;
      if (!window.portalSegueComSininho) return false;
      return window.portalSegueComSininho(p, "cidade", state.selectedCity);
    } catch (e) { return false; }
  }
  window.portalPausaCafeAgora = function (forcar) {
    if (!podeReceber()) return false;
    if (!forcar) {
      var h = new Date().getHours();
      if (h < 15 || h >= 16) return false;
      try { if (localStorage.getItem(CHAVE) === hojeSP()) return false; } catch (e) {}
    }
    if ($("portal-pausa-cafe")) return true;
    try { localStorage.setItem(CHAVE, hojeSP()); } catch (e) {}
    var caixa = document.createElement("div");
    caixa.id = "portal-pausa-cafe";
    caixa.setAttribute("role", "status");
    caixa.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:90;max-width:520px;margin:0 auto;background:#fff8ec;border:2px solid #d97706;border-radius:20px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:13px;color:#292524";
    caixa.innerHTML = '<p style="font-weight:900;font-size:15px;margin:0 0 4px">☕ Ei, o café já está passando!</p>'
      + '<p style="margin:0 0 6px">Pare um pouquinho, respire e venha tomar um cafezinho com a gente.</p>'
      + '<p style="margin:0 0 6px">Hoje tem curiosidade, uma perguntinha especial e uma surpresa para você!</p>'
      + '<p style="margin:0 0 10px"><strong>O Vale te espera! ❤️</strong> '
      + '<span style="color:#78716c">Aviso na tela; o envio automático ainda está em preparação.</span></p>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<button type="button" id="portal-pausa-cafe-abrir" style="background:#b45309;color:#fff;border:0;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">☕ Abrir a Pausa</button>'
      + '<button type="button" id="portal-pausa-cafe-ok" style="background:#fff;border:1px solid #d6d3d1;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">Agora não</button>'
      + '<button type="button" id="portal-pausa-cafe-off" style="background:#fff;border:1px solid #d6d3d1;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">Desligar em Minha Conta</button>'
      + "</div>";
    document.body.appendChild(caixa);
    $("portal-pausa-cafe-abrir").onclick = function () {
      caixa.remove(); window.portalAbrirPausaCafe();
    };
    $("portal-pausa-cafe-ok").onclick = function () { caixa.remove(); };
    $("portal-pausa-cafe-off").onclick = function () {
      caixa.remove();
      if (window.openParticipantDashboard) openParticipantDashboard("perfil");
    };
    return true;
  };
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", montarEntrada);
  else montarEntrada();
  setTimeout(montarEntrada, 1500);
})();

;

/* PROGRAMACAO-DIA-19-12: quadros fixos pra voltar todo dia +
   prioridades da Adellia (Quiz XP sem credito, Oferta relampago
   so real com hora de acabar, Batalha das cidades sem premio
   inventado e equipe fora, Alerta de oportunidades so sininho).
   Cada um em aba propria com voltar. Notificacao opcional: so
   cadastro + segue cidade + sininho + escolheu o tipo; aviso na
   tela, envio automatico em preparacao. So dado real da cidade. */
(function () {
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v).replace(/</g, "&lt;"); }
  function hojeSP() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
    catch (e) { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  }
  function horaSP(ts) {
    try { return new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit" }).format(new Date(ts)); }
    catch (e) { var d = new Date(ts); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); }
  }
  function naCidade(a) {
    return !window.portalItemInSelectedCity || window.portalItemInSelectedCity(a);
  }
  function ativo(a) {
    return a.status === "aprovado" && !a.paused && !a.concludedStatus
      && !(typeof isAdExpired === "function" && isAdExpired(a));
  }
  function ehOferta(a) {
    return (a.diaADia && a.diaADia.kind === "oferta") || a.category === "Ofertas do dia";
  }
  function ehVaga(a) { return a.category === "Empregos e vagas"; }
  function recentes(lista) {
    return lista.filter(function (a) { return Date.now() - Number(a.createdAt || 0) < 48 * 3600e3; })
      .sort(function (x, y) { return Number(y.createdAt || 0) - Number(x.createdAt || 0); });
  }
  function ofertas() { return (state.ads || []).filter(function (a) { return ativo(a) && ehOferta(a) && naCidade(a); }); }
  function vagas() { return (state.ads || []).filter(function (a) { return ativo(a) && ehVaga(a) && naCidade(a); }); }
  function relampago() {
    /* OFERTA-DIA-24H-19-12: relampago vale 5 dias e e separado;
       oferta do dia (24h ou ate acabar) nao entra aqui. */
    return (state.ads || []).filter(function (a) {
      if (!ativo(a) || !naCidade(a)) return false;
      var texto = ((a.category || "") + " " + (a.title || "")).toLowerCase();
      var ehRelampago = /relâmpago|relampago|promoção da loja|promocao da loja|achadinho/.test(texto)
        || (a.sonhoAlto && (a.sonhoAlto.kind === "cupom" || a.sonhoAlto.kind === "aniversarioLoja"));
      return ehRelampago && !ehOferta(a);
    }).sort(function (x, y) { return Number(y.createdAt || 0) - Number(x.createdAt || 0); });
  }
  function almocos() {
    var lugares = (state.foodPlaces || []).filter(function (f) {
      return f.status === "aprovado" && !f.paused
        && normalizeCity(f.city) === normalizeCity(state.selectedCity);
    }).map(function (f) { return { title: f.title || f.name, description: f.description || "", authorName: "" }; });
    var anuncios = (state.ads || []).filter(function (a) {
      return ativo(a) && naCidade(a) && /marmita|almoço|almoco|restaurante|gastronomia/i
        .test((a.category || "") + " " + (a.title || ""));
    });
    return lugares.concat(anuncios);
  }
  function curiosidades() {
    return (state.ads || []).filter(function (a) {
      return a.category === "Pausa para o Café" && a.pausaCafe
        && a.pausaCafe.tipo === "curiosidade" && ativo(a) && naCidade(a);
    });
  }
  function cartao(titulo, corpo) {
    return '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">'
      + '<h3 class="font-display font-extrabold text-base sm:text-lg text-charcoal-900">' + titulo + "</h3>" + corpo + "</div>";
  }
  function texto(t) { return '<p class="text-xs sm:text-sm text-charcoal-800/85">' + esc(t) + "</p>"; }
  function listaItens(itens, vazio, extra) {
    if (!itens.length) return texto(vazio);
    return itens.slice(0, 6).map(function (a) {
      return '<p class="text-xs sm:text-sm text-charcoal-800/85 border-t border-sand-200 pt-1.5"><strong>'
        + esc(a.title) + "</strong>" + (a.description ? " — " + esc(String(a.description).slice(0, 140)) : "")
        + (extra ? extra(a) : "") + "</p>";
    }).join("");
  }
  function botao(rotulo, acao) {
    return '<button type="button" onclick="' + acao + '" class="px-4 py-2.5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-extrabold transition">' + rotulo + "</button>";
  }
  /* ---------- Quiz do Vale: XP, sem credito ---------- */
  var QUIZ = [
    { q: "Qual rio dá nome ao nosso Vale?", ops: ["Rio Jequitinhonha", "Rio São Francisco", "Rio Doce"], certa: 0 },
    { q: "Turmalina fica em qual estado?", ops: ["Bahia", "Minas Gerais", "Espírito Santo"], certa: 1 },
    { q: "O artesanato famoso do Vale é feito de quê?", ops: ["Vidro", "Barro", "Plástico"], certa: 1 },
    { q: "Quantas cidades o Portal junta?", ops: ["55", "20", "200"], certa: 0 },
    { q: "Que horas é a Pausa para o Café?", ops: ["9h", "15h", "20h"], certa: 1 },
    { q: "Anúncio de produto no Portal é...", ops: ["Pago por dia", "Grátis por 30 dias", "Só com crédito"], certa: 1 },
    { q: "O Quiz do Vale vale o quê?", ops: ["Crédito", "XP", "Dinheiro"], certa: 1 },{"q":"O rio Jequitinhonha nasce em qual município?","ops":["Serro", "Turmalina", "Almenara"],"certa":0},{"q":"A Festa do Rosário dos Homens Pretos acontece em que mês?","ops":["Junho", "Outubro", "Dezembro"],"certa":1},{"q":"Minas Novas virou cidade em que ano?","ops":["1727", "1840", "1949"],"certa":1},{"q":"Turmalina virou município em que ano?","ops":["1840", "1923", "1949"],"certa":2},{"q":"Falta de água, liga pra quem?","ops":["Copasa 115", "Cemig 116", "190"],"certa":0},{"q":"Falta de luz, liga pra quem?","ops":["Copasa 115", "Cemig 116", "193"],"certa":1},{"q":"Compartilhar em grupo do WhatsApp ganha quanto XP por grupo?","ops":["5 XP", "50 XP", "500 XP"],"certa":1},{"q":"Cadastro de pessoa indicada ganha quanto XP?","ops":["10 XP", "100 XP", "1.000 XP"],"certa":1},{"q":"Brincadeira e quiz ganham quanto XP?","ops":["15 XP", "150 XP", "Nada"],"certa":0},{"q":"Mensagem pra anunciante ganha quanto XP?","ops":["5 XP", "50 XP", "500 XP"],"certa":0},{"q":"Compra confirmada ganha quanto XP?","ops":["2 XP", "20 XP", "200 XP"],"certa":1},{"q":"Quem fica fora do ranking de XP?","ops":["Quem tem cadastro", "A equipe do Portal (CEO)", "Empresa cadastrada"],"certa":1},{"q":"Oferta relâmpago vale quantos dias?","ops":["1 dia", "5 dias", "30 dias"],"certa":1},{"q":"O sino do Portal avisa onde?","ops":["No WhatsApp automático", "Na tela do celular", "Por carta"],"certa":1}];
  function quizDoDia() {
    var p = hojeSP().split("-").map(Number);
    var dia = Math.floor((Date.UTC(p[0], p[1] - 1, p[2]) - Date.UTC(p[0], 0, 0)) / 864e5);
    return QUIZ[dia % QUIZ.length];
  }
  function quizHTML() {
    var q = quizDoDia();
    return texto(q.q) + texto("Acertou, ganha XP uma vez por dia. Sem crédito: o Quiz vale XP.")
      + '<div class="flex flex-wrap gap-2">' + q.ops.map(function (op, i) {
          return '<button type="button" onclick="portalResponderQuiz(' + i + ')" class="px-4 py-2.5 rounded-2xl bg-white border border-terracotta-500/40 text-terracotta-700 text-xs font-extrabold transition">' + esc(op) + "</button>";
        }).join("") + "</div>";
  }
  window.portalResponderQuiz = function (i) {
    var p = state.currentParticipant;
    if (!p) {
      showToast("Faça seu cadastro ou login pra jogar o Quiz.", "error");
      if (typeof openParticipantGate === "function") openParticipantGate();
      return;
    }
    if (i !== quizDoDia().certa) { showToast("Não foi dessa vez. Tente de novo.", "error"); return; }
    var ganhou = 0;
    if (typeof awardLegitimateXP === "function")
      ganhou = awardLegitimateXP(p, 15, "Quiz do Vale", { refId: "quiz-vale-" + hojeSP() });
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    showToast(ganhou ? "Acertou! +" + ganhou + " XP pra você." : "Acertou! O XP de hoje já tinha contado.");
  };
  /* ---------- Batalha das cidades ---------- */
  function batalha() {
    var porCidade = {};
    (state.participants || []).forEach(function (u) {
      if (!u || u.isCEO || u.role === "ceo_equipe" || u.naoQuerXp || u.emLuto || u.deactivated) return;
      var cidade = u.originCity || u.city || "";
      if (!cidade) return;
      if (!porCidade[cidade]) porCidade[cidade] = { cidade: cidade, xp: 0, pessoas: 0 };
      porCidade[cidade].xp += Number(u.xp || 0);
      porCidade[cidade].pessoas++;
    });
    return Object.keys(porCidade).map(function (k) { return porCidade[k]; })
      .sort(function (a, b) { return b.xp - a.xp || b.pessoas - a.pessoas; });
  }
  function batalhaHTML() {
    var lista = batalha();
    return texto("As cidades competindo em participação e XP de quem usa o Portal. Equipe do Portal fica fora. Sem prêmio inventado: por enquanto é só a brincadeira e o orgulho da cidade.")
      + (lista.length ? lista.slice(0, 10).map(function (c, i) {
          return '<p class="text-xs sm:text-sm text-charcoal-800/85 border-t border-sand-200 pt-1.5"><strong>'
            + (i + 1) + "º " + esc(c.cidade) + "</strong> — "
            + Number(c.xp).toLocaleString("pt-BR") + " XP • " + c.pessoas
            + (c.pessoas === 1 ? " pessoa participando" : " pessoas participando") + "</p>";
        }).join("")
        : texto("Ainda sem participação contada. Quando o pessoal da cidade entrar e ganhar XP, a batalha aparece aqui."));
  }
  /* ---------- Escolha de aviso: so sininho ---------- */
  function temTipo(tipo) {
    var p = state.currentParticipant;
    return !!(p && (p.alertTypes || []).indexOf(tipo) >= 0);
  }
  function toggleHTML(tipo, rotulo) {
    var p = state.currentParticipant;
    if (!p) return texto("Pra receber aviso, faça cadastro, siga a cidade e marque o sininho. Visitante não ativa notificação.");
    return '<label class="flex items-center gap-2 text-xs font-bold text-charcoal-800"><input type="checkbox" '
      + (temTipo(tipo) ? "checked " : "") + 'onchange="portalToggleAvisoProgramacao(\'' + tipo + '\',this.checked)" /> '
      + esc(rotulo) + "</label>"
      + texto("Só recebe quem tem cadastro, segue a cidade escolhida, marcou o sininho e escolheu esse aviso. Aviso na tela do Portal; o envio automático ainda está em preparação. Desligar é só desmarcar.");
  }
  window.portalToggleAvisoProgramacao = function (tipo, quer) {
    var p = state.currentParticipant;
    if (!p) return;
    p.alertTypes = (p.alertTypes || []).filter(function (t) { return t !== tipo; });
    if (quer) p.alertTypes.push(tipo);
    saveState();
    if (window.syncParticipantRecord) syncParticipantRecord(p);
    showToast(quer ? "Aviso ligado pra quem marcou o sininho." : "Aviso desligado.");
    renderTodas();
  };
  function podeAvisar(tipo) {
    try {
      var p = state.currentParticipant;
      if (!p || p.deactivated || p.emLuto) return false;
      if (!temTipo(tipo)) return false;
      if (!window.portalSegueComSininho) return false;
      return window.portalSegueComSininho(p, "cidade", state.selectedCity);
    } catch (e) { return false; }
  }
  /* ---------- Programacao do dia ---------- */
  function diaDoAnoProg() { var p = hojeSP().split("-").map(Number); return Math.floor((Date.UTC(p[0], p[1] - 1, p[2]) - Date.UTC(p[0], 0, 0)) / 864e5); }
  var QUADROS = [
    [7, "🌅 Bom dia, Vale!", "bomdia"],
    [9, "💼 Oportunidade do dia", "oportunidade"],
    [11, "🍽️ Onde almoçar?", "almoco"],
    [14, "Você sabia?", "curiosidade"],
    [15, "☕ Pausa para o Café", "cafe"],
    [17, "🔄 Giro de oportunidades", "giro"],
    [19, "🧠 Quiz do Vale", "quiz"],
    [20, "🌙 Mensagem da noite", "noite"]];
  window.portalProgramacaoQuadros = function () {
    return QUADROS.map(function (q) { return q[0] + "h " + q[1]; });
  };
  function quadroHTML(chave) {
    var cidade = state.selectedCity;
    if (chave === "bomdia") {
      var o = recentes(ofertas()).length, v = recentes(vagas()).length;
      return texto(["Bom dia, Vale! Café passado e coração leve pra começar.", "Bom dia! Que hoje sua cidade tenha boa notícia e bom trabalho.", "Bom dia, Vale! Quem acorda cedo ajuda o dia a render.", "Bom dia! Veja as vagas e ofertas novas da sua cidade.", "Bom dia! O Vale inteiro acorda junto no Portal.", "Bom dia! Que o trabalho de hoje seja abençoado.", "Bom dia, Vale! Comece o dia valorizando quem é daqui."][diaDoAnoProg() % 7] + " Em " + cidade + " hoje tem " + o + (o === 1 ? " oferta nova" : " ofertas novas")
        + " e " + v + (v === 1 ? " vaga nova" : " vagas novas") + " na sua cidade. "
        + "A cidade acorda com o que é de verdade, sem inventar nada.");
    }
    if (chave === "oportunidade")
      return listaItens(recentes(vagas().concat(ofertas())),
        "Nenhuma oportunidade nova em " + cidade + " agora. Só aparece vaga e oferta de verdade, postada na cidade.");
    if (chave === "almoco")
      return listaItens(almocos(),
        "Ainda sem lugar de almoço cadastrado em " + cidade + ". Quando restaurante ou marmita cadastrar, aparece aqui.");
    if (chave === "curiosidade")
      return listaItens(curiosidades(),
        (window.portalCuriosidadeConfirmadaDia ? window.portalCuriosidadeConfirmadaDia() + " " : "") + "A curiosidade da sua cidade entra com fato confirmado e aprovado, nada inventado.");
    if (chave === "cafe")
      return texto("Seu cafezinho da tarde tem encontro marcado com o Vale.")
        + botao("Abrir a Pausa para o Café", "portalFecharProgramacao();portalAbrirPausaCafe()");
    if (chave === "giro")
      return listaItens(recentes(ofertas().concat(vagas())),
        "Nada novo no giro de " + cidade + " agora. Volte mais tarde: vaga e oferta nova aparecem aqui.");
    if (chave === "quiz") return quizHTML();
    return texto(["Boa noite! Descanse bem: amanhã o Vale acorda junto com você no Portal.", "Boa noite, Vale! Que o descanso de hoje vire força pra amanhã.", "Boa noite! Casa quieta, coração tranquilo e café esperando de manhã.", "Boa noite! Obrigado por movimentar o Vale com a gente hoje.", "Boa noite! Durma bem: amanhã tem Pausa para o Café às 15h.", "Boa noite, Vale! Que a noite seja leve pra você e sua família.", "Boa noite! Amanhã a gente se encontra aqui de novo."][diaDoAnoProg() % 7]);
  }
  function programacaoHTML() {
    var hora = new Date().getHours();
    return texto("Quadros fixos pra você voltar todo dia, com dado real de " + state.selectedCity + ". Ajudar pessoas, movimentar o comércio e divertir os moradores.")
      + QUADROS.map(function (q) {
          var agora = hora === q[0] ? ' <span class="px-2 py-0.5 rounded-full bg-terracotta-500 text-white text-[10px] font-extrabold">AGORA</span>' : "";
          return cartao(q[0] + "h — " + q[1] + agora, quadroHTML(q[2]));
        }).join("")
      + cartao("🔔 Avisos da programação", toggleHTML("programacao", "Quero aviso dos quadros do dia"));
  }
  function relampagoHTML() {
    return texto("Só oferta de verdade, com hora de acabar, da sua cidade. Sem inventar desconto nem urgência falsa.")
      + listaItens(relampago(),
          "Nenhuma oferta relâmpago agora em " + state.selectedCity + ". Oferta relâmpago e promoção de loja valem 5 dias; oferta do dia vale 24 horas ou até acabar o estoque.",
          function (a) {
            return '<span class="block text-[11px] font-extrabold text-terracotta-700">⚡ '
              + (window.portalRelogioVencimento ? window.portalRelogioVencimento(a) : horaSP(a.expiresAt)) + "</span>";
          });
  }
  function alertaHTML() {
    return texto("Vaga e oferta nova só pra quem marcou o sininho na cidade escolhida. Ninguém recebe sem escolher.")
      + cartao("🔔 Alerta de oportunidades", toggleHTML("oferta", "Oferta nova") + toggleHTML("vaga", "Vaga de emprego nova"))
      + cartao("🆕 Novo em " + esc(state.selectedCity),
          listaItens(recentes(vagas().concat(ofertas())),
            "Nada novo agora. Quando entrar vaga ou oferta, aparece aqui e avisa quem marcou o sininho."));
  }
  /* ---------- Abas proprias com voltar ---------- */
  var TELAS = {
    programacao: ["📅 Programação do dia", programacaoHTML],
    quiz: ["🧠 Quiz do Vale", function () { return cartao("🧠 Quiz de hoje", quizHTML()); }],
    relampago: ["⚡ Oferta relâmpago", relampagoHTML],
    batalha: ["🏆 Batalha das cidades", function () { return cartao("🏆 Quem tá na frente", batalhaHTML()); }],
    alerta: ["🔔 Alerta de oportunidades", alertaHTML]
  };
  function tela(chave) {
    var id = "portal-tela-" + chave, el = $(id);
    if (!el) {
      el = document.createElement("div");
      el.id = id;
      el.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      el.innerHTML = '<div class="max-w-3xl mx-auto px-4 sm:px-6 py-5 space-y-4">'
        + '<div class="flex flex-wrap items-center gap-3">'
        + '<button type="button" onclick="portalFecharTelaProgramacao(\'' + chave + '\')" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">' + TELAS[chave][0] + "</h2></div>"
        + '<div id="portal-tela-' + chave + '-corpo" class="space-y-4"></div></div>';
      document.body.appendChild(el);
    }
    return el;
  }
  function renderTodas() {
    Object.keys(TELAS).forEach(function (chave) {
      var corpo = $("portal-tela-" + chave + "-corpo");
      if (corpo && !$("portal-tela-" + chave).classList.contains("hidden"))
        corpo.innerHTML = TELAS[chave][1]();
    });
  }
  window.portalAbrirTelaProgramacao = function (chave) {
    if (!TELAS[chave]) return;
    var el = tela(chave);
    $("portal-tela-" + chave + "-corpo").innerHTML = TELAS[chave][1]();
    el.classList.remove("hidden");
    el.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };
  window.portalFecharTelaProgramacao = function (chave) {
    var el = $("portal-tela-" + chave);
    if (el) el.classList.add("hidden");
    document.body.style.overflow = "";
  };
  window.portalFecharProgramacao = function () {
    window.portalFecharTelaProgramacao("programacao");
  };
  /* ---------- Aviso na tela na hora do quadro ---------- */
  window.portalProgramacaoAvisoAgora = function (forcar, horaSimulada) {
    var hora = horaSimulada == null ? new Date().getHours() : Number(horaSimulada);
    var quadro = QUADROS.find(function (q) { return q[0] === hora; });
    if (!quadro || quadro[2] === "cafe") return false;
    if (!podeAvisar("programacao")) return false;
    var chave = "PORTAL_BR367_PROGRAMACAO_" + hojeSP() + "_" + hora;
    if (!forcar) {
      try { if (localStorage.getItem(chave)) return false; } catch (e) {}
    }
    if ($("portal-programacao-aviso")) return true;
    try { localStorage.setItem(chave, "1"); } catch (e) {}
    var caixa = document.createElement("div");
    caixa.id = "portal-programacao-aviso";
    caixa.setAttribute("role", "status");
    caixa.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:90;max-width:520px;margin:0 auto;background:#fff8ec;border:2px solid #d97706;border-radius:20px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);font-size:13px;color:#292524";
    caixa.innerHTML = '<p style="font-weight:900;font-size:15px;margin:0 0 4px">' + esc(quadro[1]) + "</p>"
      + '<p style="margin:0 0 10px">Chegou a hora do quadro das ' + hora + "h em " + esc(state.selectedCity)
      + '. Aviso na tela; o envio automático ainda está em preparação.</p>'
      + '<div style="display:flex;gap:8px;flex-wrap:wrap">'
      + '<button type="button" id="portal-programacao-abrir" style="background:#b45309;color:#fff;border:0;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">Ver agora</button>'
      + '<button type="button" id="portal-programacao-ok" style="background:#fff;border:1px solid #d6d3d1;border-radius:12px;padding:9px 14px;font-weight:800;cursor:pointer">Agora não</button>'
      + "</div>";
    document.body.appendChild(caixa);
    $("portal-programacao-abrir").onclick = function () {
      caixa.remove(); window.portalAbrirTelaProgramacao("programacao");
    };
    $("portal-programacao-ok").onclick = function () { caixa.remove(); };
    return true;
  };
  setInterval(function () { window.portalProgramacaoAvisoAgora(false); }, 5 * 60 * 1000);
  /* ---------- Cartao de entrada ----------
     PROGRAMACAO-CIMA-PAUSA-19-12: pedido da Adellia — a
     Programacao do dia fica em cima da Pausa pro Cafe. Se os
     dois cartoes montarem em tempos diferentes, esta funcao
     recoloca a ordem certa sem duplicar nenhum dos dois. */
  function montarEntrada() {
    var pausa = $("pausa-cafe-entrada");
    var sec = $("programacao-dia-entrada");
    if (sec) {
      if (pausa && pausa.parentNode && sec.parentNode === pausa.parentNode
          && (pausa.compareDocumentPosition(sec) & Node.DOCUMENT_POSITION_FOLLOWING))
        pausa.parentNode.insertBefore(sec, pausa);
      return;
    }
    var ref = pausa || $("receita-versiculo");
    if (!ref || !ref.parentNode) return;
    sec = document.createElement("section");
    sec.id = "programacao-dia-entrada";
    sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5";
    sec.innerHTML = '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3">'
      + '<h2 class="font-display font-extrabold text-lg sm:text-xl text-charcoal-900">📅 Programação do dia</h2>'
      + '<p class="text-xs sm:text-sm text-charcoal-800/85">07h Bom dia, Vale! • 09h Oportunidade do dia • 11h Onde almoçar? • 14h Você sabia? • 15h Pausa para o Café • 17h Giro de oportunidades • 19h Quiz do Vale • 20h Mensagem da noite</p>'
      + '<div class="flex flex-wrap gap-2">'
      + botao("📅 Programação do dia", "portalAbrirTelaProgramacao('programacao')")
      + botao("🧠 Quiz do Vale", "portalAbrirTelaProgramacao('quiz')")
      + botao("⚡ Oferta relâmpago", "portalAbrirTelaProgramacao('relampago')")
      + botao("🏆 Batalha das cidades", "portalAbrirTelaProgramacao('batalha')")
      + botao("🔔 Alerta de oportunidades", "portalAbrirTelaProgramacao('alerta')")
      + "</div></div>";
    if (pausa && pausa.parentNode)
      pausa.parentNode.insertBefore(sec, pausa);
    else
      ref.parentNode.insertBefore(sec, ref.nextSibling);
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", montarEntrada);
  else montarEntrada();
  setTimeout(montarEntrada, 1800);
  setTimeout(montarEntrada, 3500);
})();

;

(function () {
  var btn = document.getElementById("portal-voltar-topo");
  if (!btn || btn.dataset.ligado) return;
  btn.dataset.ligado = "1";
  function atualizar() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    btn.classList.toggle("is-visible", y > 600);
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", atualizar);
  btn.addEventListener("click", function () {
    var suave = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    try { window.scrollTo({ top: 0, behavior: suave ? "smooth" : "auto" }); }
    catch (e) { window.scrollTo(0, 0); }
  });
  atualizar();
})();

;

(function () {
  /* ---------- FEEDBACK-19-12 ---------- */
  var nota = 0;
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v); }
  function semEmail(txt) {
    return String(txt || "").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[e-mail escondido]");
  }
  function normaliza(txt) {
    return String(txt || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  }
  var PALAVROES = ["porra", "caralho", "merda", "puta", "puto", "foda", "fodase", "foda-se", "buceta", "bosta", "desgraca", "arrombado", "corno", "viado", "piranha", "safada", "safado", "cacete", "punheta", "xoxota", "rola", "cuzao"];
  function temPalavrao(txt) {
    var t = " " + normaliza(txt).replace(/[^a-z0-9 ]/g, " ") + " ";
    return PALAVROES.some(function (p) { return t.indexOf(" " + p + " ") >= 0; });
  }
  function estrelas(n) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += i <= n ? "★" : "☆";
    return out;
  }
  window.portalFeedbackStar = function (n) {
    nota = n;
    document.querySelectorAll(".portal-feedback-star").forEach(function (b) {
      var on = Number(b.getAttribute("data-star")) <= n;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", Number(b.getAttribute("data-star")) === n ? "true" : "false");
    });
    var lbl = $("portal-feedback-nota-label");
    if (lbl) lbl.textContent = n + (n === 1 ? " estrela" : " estrelas");
  };
  function identidade() {
    var p = (typeof state !== "undefined" && state.currentParticipant) || null;
    if (p) {
      return {
        participantId: p.id || "",
        authorName: p.commercialName || ((p.firstName || "") + " " + (p.lastName || "")).trim() || "Morador do Vale",
        username: p.username || "",
        city: p.originCity || p.city || state.selectedCity
      };
    }
    var nome = $("portal-feedback-nome") ? $("portal-feedback-nome").value.trim() : "";
    return { participantId: "", authorName: nome || "Visitante", username: "", city: (typeof state !== "undefined" && state.selectedCity) || "" };
  }
  window.portalEnviarFeedback = function () {
    var msg = $("portal-feedback-msg");
    function avisa(txt, ok) {
      if (msg) { msg.textContent = txt; msg.style.color = ok ? "#7EE2A8" : "#FFB4A2"; }
      if (typeof showToast === "function") showToast(txt, ok ? undefined : "error");
    }
    var texto = semEmail($("portal-feedback-texto") ? $("portal-feedback-texto").value.trim() : "");
    if (!nota) { avisa("Toque nas estrelas pra dar sua nota.", false); return false; }
    if (texto.length < 3) { avisa("Escreve um comentário curtinho pra gente.", false); return false; }
    if (temPalavrao(texto)) { avisa("Sem palavrão, por favor. Conta de outro jeito que a gente lê tudo.", false); return false; }
    var quem = identidade();
    var chave = normaliza(texto) + "|" + nota + "|" + (quem.participantId || normaliza(quem.authorName));
    var agora = Date.now();
    var ultimo = 0;
    try { ultimo = Number(localStorage.getItem("PORTAL_BR367_FEEDBACK_AT") || 0); } catch (e) {}
    if (agora - ultimo < 30000) { avisa("Espera um pouquinho pra mandar outro comentário.", false); return false; }
    if (!Array.isArray(state.feedbacks)) state.feedbacks = [];
    var repetido = state.feedbacks.some(function (f) {
      return f && f.chave === chave && agora - Number(f.createdAt || 0) < 24 * 3600 * 1000;
    });
    if (repetido) { avisa("Esse comentário já foi enviado. Obrigada!", false); return false; }
    var rec = {
      id: "feedback-" + agora + "-" + Math.floor(Math.random() * 1e6),
      rating: nota, comment: texto, status: "pendente", chave: chave,
      participantId: quem.participantId, authorName: semEmail(quem.authorName),
      username: quem.username, city: quem.city,
      createdAt: agora, updatedAt: agora
    };
    state.feedbacks.unshift(rec);
    try { localStorage.setItem("PORTAL_BR367_FEEDBACK_AT", String(agora)); } catch (e) {}
    if (typeof saveState === "function") saveState();
    if (window.syncPortalItem) syncPortalItem("feedback", rec);
    if ($("portal-feedback-texto")) $("portal-feedback-texto").value = "";
    window.portalFeedbackStar(0); nota = 0;
    var lbl = $("portal-feedback-nota-label"); if (lbl) lbl.textContent = "";
    avisa("Obrigada! Seu comentário foi enviado pra administração. 💛", true);
    return true;
  };
  window.portalRenderFeedbackPublico = function () {
    var box = $("portal-feedback-publico");
    if (!box || typeof state === "undefined") return;
    var aprovados = (state.feedbacks || []).filter(function (f) { return f && f.status === "aprovado"; })
      .sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); }).slice(0, 6);
    if (!aprovados.length) { box.innerHTML = ""; return; }
    box.innerHTML = '<p class="text-xs font-extrabold text-sand-200">O que o povo tá falando do Portal</p>' + aprovados.map(function (f) {
      return '<div class="portal-feedback-card"><p style="color:#F6C453;font-size:15px;margin:0">' + estrelas(Number(f.rating || 0)) + '</p>'
        + '<p class="text-sm text-sand-100" style="margin:2px 0">' + esc(semEmail(f.comment)) + '</p>'
        + '<p class="text-[11px] text-sand-300">' + esc(semEmail(f.authorName || "Visitante")) + (f.username ? " @" + esc(f.username) : "") + (f.city ? " • " + esc(f.city) : "") + '</p></div>';
    }).join("");
  };
  /* Admin: aba Feedback / Comentarios */
  function renderFeedbackAdmin() {
    var ws = $("admin-central-workspace");
    if (!ws) return;
    if (!Array.isArray(state.feedbacks)) state.feedbacks = [];
    var lista = state.feedbacks.slice().sort(function (a, b) { return Number(b.createdAt || 0) - Number(a.createdAt || 0); });
    var pendentes = lista.filter(function (f) { return f.status === "pendente"; }).length;
    var media = lista.length ? (lista.reduce(function (t, f) { return t + Number(f.rating || 0); }, 0) / lista.length).toFixed(1).replace(".", ",") : "0";
    ws.innerHTML = '<h3 class="font-display font-extrabold text-lg">💬 Feedback / Comentários (' + lista.length + ')</h3>'
      + '<p class="text-[11px] text-charcoal-800/70 mt-1">Nota média: <strong>' + media + ' ★</strong> • Esperando aprovação: <strong>' + pendentes + '</strong>. Comentário só aparece no site depois que você aprovar. E-mail nunca aparece aqui.</p>'
      + '<div class="space-y-2.5 mt-3">' + (lista.map(function (f) {
        var quando = f.createdAt ? new Date(f.createdAt).toLocaleString("pt-BR") : "";
        return '<div class="p-3.5 rounded-2xl bg-white border border-sand-300">'
          + '<p style="color:#D97706;font-size:16px;margin:0">' + estrelas(Number(f.rating || 0)) + ' <span class="uppercase text-[10px] font-bold text-terracotta-600">' + esc(f.status || "pendente") + '</span></p>'
          + '<p class="text-xs mt-1">' + esc(semEmail(f.comment)) + '</p>'
          + '<p class="text-[11px] text-charcoal-800/70 mt-1"><strong>' + esc(semEmail(f.authorName || "Visitante")) + '</strong>'
          + (f.username ? " @" + esc(f.username) : "") + (f.city ? " • " + esc(f.city) : "") + (quando ? " • " + esc(quando) : "") + '</p>'
          + '<div class="flex flex-wrap gap-1.5 mt-2">'
          + (f.status !== "aprovado" ? '<button type="button" onclick="portalAdminFeedbackStatus(\'' + esc(f.id) + '\',\'aprovado\')" class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Aprovar e mostrar no site</button>' : "")
          + (f.status !== "rejeitado" ? '<button type="button" onclick="portalAdminFeedbackStatus(\'' + esc(f.id) + '\',\'rejeitado\')" class="px-3 py-1.5 rounded-lg bg-amber-600 text-white font-bold">Não mostrar</button>' : "")
          + '<button type="button" onclick="portalAdminFeedbackApagar(\'' + esc(f.id) + '\')" class="px-3 py-1.5 rounded-lg bg-red-600 text-white font-bold">Excluir</button>'
          + '</div></div>';
      }).join("") || '<p class="text-charcoal-800/70">Nenhum comentário ainda. Eles chegam pela caixinha no rodapé do site.</p>') + '</div>';
  }
  window.portalAdminFeedbackStatus = function (id, status) {
    var f = (state.feedbacks || []).find(function (x) { return x.id === id; });
    if (!f || !state.isAdmin) return;
    f.status = status; f.updatedAt = Date.now();
    if (typeof saveState === "function") saveState();
    if (window.syncPortalItem) syncPortalItem("feedback", f);
    window.portalRenderFeedbackPublico();
    renderFeedbackAdmin();
  };
  window.portalAdminFeedbackApagar = function (id) {
    if (!state.isAdmin) return;
    state.feedbacks = (state.feedbacks || []).filter(function (x) { return x.id !== id; });
    if (typeof saveState === "function") saveState();
    if (window.deletePortalItem) deletePortalItem(id);
    window.portalRenderFeedbackPublico();
    renderFeedbackAdmin();
  };
  if (typeof renderAdminCentralModule === "function") {
    var prevRenderAdmin = renderAdminCentralModule;
    renderAdminCentralModule = function () {
      if (typeof state !== "undefined" && state.isAdmin && state.activeAdminModule === "feedback") { renderFeedbackAdmin(); return; }
      prevRenderAdmin();
    };
  }
  window.portalRenderFeedbackPublico();
  document.addEventListener("DOMContentLoaded", window.portalRenderFeedbackPublico);
  window.addEventListener("load", window.portalRenderFeedbackPublico);
  setTimeout(window.portalRenderFeedbackPublico, 1800);

  /* ---------- RECEITA-CIDADE-19-12 ---------- */
  var receitaPortal = null;
  function capturaReceitaPortal() {
    if (receitaPortal) return;
    var t = $("receita-dia-titulo"), x = $("receita-dia-texto"), f = $("receita-dia-foto"), c = $("receita-dia-credito");
    if (!t || !t.textContent.trim()) return;
    receitaPortal = { titulo: t.textContent, texto: x ? x.textContent : "",
      foto: f ? (f.getAttribute("src") || "") : "", credito: c ? c.textContent : "" };
  }
  function diaNumero() {
    try {
      var p = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()).split("-").map(Number);
      return Math.floor(Date.UTC(p[0], p[1] - 1, p[2]) / 864e5) + 1;
    } catch (e) { return Math.floor(Date.now() / 864e5); }
  }
  function hashCidade(txt) {
    var h = 0, t = String(txt || "");
    for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0;
    return h;
  }
  window.portalReceitaCidadeRender = function () {
    if (typeof state === "undefined") return;
    capturaReceitaPortal();
    var cidade = state.selectedCity || "";
    var cab = $("receita-dia-cabecalho"), origem = $("receita-dia-origem");
    var t = $("receita-dia-titulo"), x = $("receita-dia-texto"), f = $("receita-dia-foto"), c = $("receita-dia-credito");
    if (!t || !x) return;
    if (cab) cab.textContent = "🍲 Receita do dia — " + cidade;
    var daCidade = (state.ads || []).filter(function (a) {
      if (!a || a.status !== "aprovado" || a.paused || a.concludedStatus) return false;
      var cat = String(a.category || "").toLowerCase();
      if (cat !== "receitas" && cat.indexOf("receita da vov") !== 0) return false;
      var mesma = typeof normalizeCity === "function"
        ? (normalizeCity(a.city) === normalizeCity(cidade) || normalizeCity(a.originCity || "") === normalizeCity(cidade))
        : (a.city === cidade || a.originCity === cidade);
      return mesma;
    }).sort(function (a, b) { return String(a.id).localeCompare(String(b.id)); });
    if (daCidade.length) {
      var r = daCidade[(diaNumero() + hashCidade(cidade)) % daCidade.length];
      t.textContent = r.title || "Receita da cidade";
      x.textContent = [r.description, r.specificInfo].filter(Boolean).join(" ");
      var quem = (r.sonhoAlto && r.sonhoAlto.quemMandou) || r.authorName || "morador da cidade";
      if (origem) origem.textContent = "Receita de " + quem + " • " + cidade + " — aprovada no Portal";
      if (f) {
        if (r.photos && r.photos[0]) { f.src = r.photos[0]; f.alt = "Foto da receita: " + (r.title || ""); f.classList.remove("hidden"); }
        else { f.removeAttribute("src"); f.classList.add("hidden"); }
      }
      if (c) c.textContent = r.photos && r.photos[0] ? "Foto de " + quem : "";
    } else if (receitaPortal) {
      t.textContent = receitaPortal.titulo;
      x.textContent = receitaPortal.texto;
      if (origem) origem.textContent = "Receita do Portal para " + cidade + " — ainda sem receita aprovada da cidade. Manda a sua na Receita da vovó!";
      if (f) {
        if (receitaPortal.foto) { f.src = receitaPortal.foto; f.classList.remove("hidden"); }
        else { f.removeAttribute("src"); f.classList.add("hidden"); }
      }
      if (c) c.textContent = receitaPortal.credito;
    }
  };
  /* VERSICULO-SEM-CAIXA-19-12: versiculo aparece direto, do
     jeito que tava. Sem caixinha no cartao e sem esconder o
     texto por escolha antiga salva no aparelho ou na conta. */
  window.portalVersiculoOptRender = function () {
    var sec = $("versiculo-topo");
    if (!sec) return;
    ["versiculo-opt-linha", "versiculo-opt-aviso", "versiculo-opt-check"].forEach(function (id) {
      var el = $(id);
      if (el && sec.contains(el)) el.remove();
    });
    sec.querySelectorAll('input[type="checkbox"]').forEach(function (el) {
      var linha = el.closest("label");
      (linha && sec.contains(linha) ? linha : el).remove();
    });
    sec.style.removeProperty("display");
    ["versiculo-dia-texto", "versiculo-dia-ref"].forEach(function (id) {
      var el = $(id);
      if (el) el.style.removeProperty("display");
    });
  };
  window.portalVersiculoOpt = function () {
    window.portalVersiculoOptRender();
  };
  function receitaVersiculoTudo() { window.portalReceitaCidadeRender(); window.portalVersiculoOptRender(); }
  receitaVersiculoTudo();
  document.addEventListener("DOMContentLoaded", receitaVersiculoTudo);
  window.addEventListener("load", receitaVersiculoTudo);
  setTimeout(receitaVersiculoTudo, 1800);
  if (typeof window.changeSelectedCity === "function") {
    var prevCidade = window.changeSelectedCity;
    window.changeSelectedCity = function (cidade) {
      var r = prevCidade(cidade);
      receitaVersiculoTudo();
      return r;
    };
  }
  if (typeof window.portalRenderCommunityRecipes === "function") {
    var prevComunidade = window.portalRenderCommunityRecipes;
    window.portalRenderCommunityRecipes = function () {
      var r = prevComunidade();
      window.portalReceitaCidadeRender();
      return r;
    };
  }
})();

;

/* DURACAO-VITRINE-19-12: duracao organizada + Vitrine do Vale.
   Diario todo dia; 24h; 5 dias; 7 dias; 30 dias; permanente;
   data marcada some/muda depois da data. Venceu e nao renovou:
   sai da area publica. Vitrine: recentes primeiro + relogio. */
(function () {
  var DIA = 864e5, HORA = 3600e3;
  function $(id) { return document.getElementById(id); }
  function esc(v) { return typeof escapeHTML === "function" ? escapeHTML(v == null ? "" : v) : String(v == null ? "" : v).replace(/</g, "&lt;"); }
  function kindDe(ad) {
    return (ad && ad.diaADia && ad.diaADia.kind) || (ad && ad.sonhoAlto && ad.sonhoAlto.kind)
      || (ad && ad.bocaAberta && ad.bocaAberta.kind) || "";
  }
  function dadosDe(ad) { return (ad && (ad.diaADia || ad.sonhoAlto || ad.bocaAberta)) || {}; }
  function textoDe(ad) {
    return String((ad && ad.category || "") + " " + (ad && ad.title || "") + " " + (ad && ad.description || "")).toLowerCase();
  }
  function fimDoDiaDe(ts) {
    var dia = "";
    try { dia = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts)); }
    catch (e) { dia = new Date(ts).toISOString().slice(0, 10); }
    return Date.parse(dia + "T23:59:59-03:00");
  }
  function fimDoDiaISO(iso) { var t = Date.parse(String(iso || "") + "T23:59:59-03:00"); return isNaN(t) ? 0 : t; }

  /* Classificacao: {tipo, dias} tipo = diario|24h|5d|7d|30d|
     permanente|data. Oferta do dia = diario; relampago = 5d. */
  window.portalDuracaoDe = function (ad) {
    if (!ad) return { tipo: "30d", dias: 30, rotulo: "30 dias" };
    var kind = kindDe(ad), d = dadosDe(ad), texto = textoDe(ad), cat = String(ad.category || "").toLowerCase();
    var permanente = ["igreja", "memoriaCidade", "aniversarioCidade", "fotoAntigaHoje",
      "muralSaudade", "receitaVovo", "receitaVoz", "lixo", "onibus", "bancoHoras"].indexOf(kind) >= 0
      || /história da cidade|historia da cidade|ponto turístico|ponto turistico|cachoeira|telefone de emergência|telefone de emergencia|memória antiga|memoria antiga|institucional|mapa do vale|igreja|escola|hospital/.test(cat);
    if (permanente) return { tipo: "permanente", dias: 0, rotulo: "Permanente" };
    if (kind === "oferta" || /ofertas? do dia/.test(cat))
      return { tipo: "24h", dias: 1, rotulo: "24 horas ou até acabar o estoque" };
    if (["feiraRoca", "chegouHoje", "achadosFeira"].indexOf(kind) >= 0
      || /colheita de hoje|preço da feira|preco da feira|achado da feira|chegou hoje/.test(cat))
      return { tipo: "diario", dias: 0, rotulo: "Só hoje" };
    if (kind === "aviso" && (d.prazo || d.validade))
      return { tipo: "data", dias: 0, rotulo: "Até a data marcada" };
    if (kind === "estrada" || kind === "aguaLuz" || kind === "sinoCidade"
      || (kind === "aviso" && /chuva|estrada|falta de água|falta de agua|falta de luz|energia|fila|rio hoje|aviso rápido|aviso rapido|livre hoje/.test(texto)))
      return { tipo: "24h", dias: 1, rotulo: "24 horas" };
    if (kind === "cupom" || kind === "aniversarioLoja" || kind === "empresaMes"
      || /relâmpago|relampago|promoção da loja|promocao da loja|produto em destaque|achadinho|oportunidade especial|campanha rápida|campanha rapida|pequeno evento/.test(texto))
      return { tipo: "5d", dias: 5, rotulo: "5 dias" };
    if (kind === "cestaRoca"
      || /vaga temporária|vaga temporaria|serviço da semana|servico da semana|disponibilidade na semana|cesta da roça|cesta da roca|encomenda semanal|promoção da semana|promocao da semana|campanha de doação|campanha de doacao/.test(texto))
      return { tipo: "7d", dias: 7, rotulo: "7 dias" };
    if (["carona", "curso", "esporte", "mutirao", "caravana", "transporteConsulta", "jogoCidade", "filaCidade"].indexOf(kind) >= 0
      || (d && (d.dia || d.validade) && ["aviso"].indexOf(kind) >= 0))
      return { tipo: "data", dias: 0, rotulo: "Até a data marcada" };
    return { tipo: "30d", dias: 30, rotulo: "30 dias" };
  };

  var expOriginal = typeof adExpiresAt === "function" ? adExpiresAt : null;
  function vencimento(ad) {
    if (!ad) return 0;
    var created = Number(ad.createdAt) || 0;
    var salvo = Number(ad.expiresAt) || 0;
    var dur = window.portalDuracaoDe(ad), d = dadosDe(ad);
    if (dur.tipo === "permanente") return 0;
    if (!created) return salvo;
    if (dur.tipo === "diario") return fimDoDiaDe(created);
    if (dur.tipo === "24h") {
      var ehOferta = kindDe(ad) === "oferta" || /ofertas? do dia/i.test(ad.category || "");
      var horas = ehOferta ? 24 : (Number(d.horas) > 0 ? Math.min(24, Number(d.horas)) : 24);
      return created + horas * HORA;
    }
    if (dur.tipo === "data") {
      var fim = fimDoDiaISO(d.dia || d.validade || "");
      if (kindDe(ad) === "aviso" && salvo > 0) return fim ? Math.min(salvo, fim) : salvo;
      if (fim) return fim;
      return salvo || created + 30 * DIA;
    }
    /* 5d/7d/30d: teto a partir da publicacao; renovacao empurra
       a partir do dia em que renovou, sem passar do tamanho. */
    var teto = created + dur.dias * DIA;
    var renovado = Number(ad.renewedAt) || 0;
    if (renovado) teto = Math.max(teto, renovado + dur.dias * DIA);
    if (salvo > 0) return Math.min(salvo, Math.max(teto, renovado ? salvo : 0)) || teto;
    return teto;
  }
  window.portalVencimento = vencimento;
  try {
    adExpiresAt = vencimento;
    isAdExpired = function (ad) { var exp = vencimento(ad); return exp > 0 && Date.now() > exp; };
    adExpiryLabel = function (ad) { return window.portalRelogioVencimento(ad); };
  } catch (e) { /* sem travar a pagina */ }

  window.portalRelogioVencimento = function (ad) {
    var dur = window.portalDuracaoDe(ad);
    if (dur.tipo === "permanente") return "⏳ Permanente";
    var exp = vencimento(ad);
    if (!exp) return "";
    var falta = exp - Date.now();
    if (falta <= 0) return "⏳ Vencido";
    var dias = Math.floor(falta / DIA), horas = Math.floor((falta % DIA) / HORA);
    var min = Math.floor((falta % HORA) / 60000);
    if (dias >= 1) return "⏳ Faltam " + dias + (dias === 1 ? " dia" : " dias") + (horas ? " e " + horas + "h" : "") + " pra vencer";
    if (horas >= 1) return "⏳ Faltam " + horas + "h" + (min ? " " + min + "min" : "") + " pra vencer";
    return "⏳ Faltam " + Math.max(1, min) + " min pra vencer";
  };

  /* Renovar: pergunta antes; nao renovou, sai da area publica
     (vencido ja nao aparece). Vendido/alugado nao renova. */
  var renovarOriginal = window.renewMyAd;
  window.renewMyAd = function (id) {
    var ad = (state.ads || []).find(function (a) { return a.id === id; });
    if (!ad) return;
    if (ad.concludedStatus) { showToast("Já foi marcado " + ad.concludedStatus + ": não renova. Crie uma publicação nova.", "error"); return; }
    var dur = window.portalDuracaoDe(ad);
    if (dur.tipo === "permanente") { showToast("Isso é permanente, não vence e não precisa renovar."); return; }
    if (dur.tipo === "diario" || dur.tipo === "24h" || dur.tipo === "data") {
      var ehOferta = kindDe(ad) === "oferta" || /ofertas? do dia/i.test(ad.category || "");
      showToast(ehOferta
        ? "Oferta do dia vale 24 horas ou até acabar o estoque e não renova. Publique de novo, grátis."
        : "Isso é do dia ou tem data marcada: amanhã publique de novo, grátis.", "error"); return;
    }
    var p = state.currentParticipant;
    if (!state.isAdmin && !(p && p.id === ad.authorId)) return;
    if (!confirm("Quer renovar \"" + ad.title + "\" por mais " + dur.dias + " dias? É grátis. Se não renovar, sai da área pública quando vencer.")) return;
    ad.renewedAt = Date.now();
    ad.expiresAt = Date.now() + dur.dias * DIA;
    ad.duration = String(dur.dias);
    ad.paused = false;
    if (window.portalAdHistory) portalAdHistory(ad, "Renovado por mais " + dur.dias + " dias");
    saveState();
    if (typeof syncAdToSupabase === "function") syncAdToSupabase(ad);
    if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
    if (window.portalRenderVitrine) window.portalRenderVitrine();
    showToast("Renovado por mais " + dur.dias + " dias!");
  };

  /* Pergunta de vencimento: uma vez por dia por anuncio, so do
     dono, perto de vencer ou ja vencido. */
  window.portalPerguntarRenovacao = function (forcar) {
    try {
      var p = state.currentParticipant;
      if (!p) return false;
      var hoje = new Date().toISOString().slice(0, 10);
      var meu = (state.ads || []).find(function (a) {
        if (a.authorId !== p.id || a.concludedStatus || a.paused || a.status !== "aprovado") return false;
        var dur = window.portalDuracaoDe(a);
        if (["permanente", "diario", "24h", "data"].indexOf(dur.tipo) >= 0) return false;
        var exp = vencimento(a);
        if (!exp || exp - Date.now() > 3 * DIA) return false;
        if (!forcar) {
          try { if (localStorage.getItem("PORTAL_RENOVAR_" + a.id + "_" + hoje)) return false; } catch (e) {}
        }
        return true;
      });
      if (!meu) return false;
      try { localStorage.setItem("PORTAL_RENOVAR_" + meu.id + "_" + hoje, "1"); } catch (e) {}
      var vencido = vencimento(meu) <= Date.now();
      if (confirm((vencido ? "Seu anúncio \"" + meu.title + "\" venceu e saiu da área pública. " : "Seu anúncio \"" + meu.title + "\" está perto de vencer. ")
        + "Quer renovar grátis? Se não renovar, ele sai da área pública.")) {
        meu.renewedAt = Date.now();
        meu.expiresAt = Date.now() + window.portalDuracaoDe(meu).dias * DIA;
        saveState();
        if (typeof syncAdToSupabase === "function") syncAdToSupabase(meu);
        if (typeof renderCategoriesAndAds === "function") renderCategoriesAndAds();
        showToast("Renovado! Já voltou pra área pública.");
      }
      return true;
    } catch (e) { return false; }
  };
  setTimeout(function () { window.portalPerguntarRenovacao(false); }, 6000);

  /* ---------- Vitrine do Vale ---------- */
  function naCidade(a) { return !window.portalItemInSelectedCity || window.portalItemInSelectedCity(a); }
  function vitrineItens() {
    return (state.ads || []).filter(function (a) {
      return a.status === "aprovado" && !a.paused && !a.concludedStatus && naCidade(a)
        && !(typeof isAdExpired === "function" && isAdExpired(a));
    }).sort(function (x, y) { return Number(y.createdAt || 0) - Number(x.createdAt || 0); });
  }
  window.portalVitrineItens = vitrineItens;
  function precoDe(a) {
    if (a.concludedStatus) return a.concludedStatus;
    if (Number(a.price) > 0) return "R$ " + Number(a.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
    return a.priceMode || "Grátis";
  }
  function regrasHTML() {
    var linhas = [
      ["Todo dia", "Bom dia, Vale! • versículo do dia • receita • curiosidade • Pausa pro Café 15h • quiz • pergunta do dia • onde almoçar • colheita, preço e achado da feira até o fim do dia • foto do dia troca todo dia"],
      ["24 horas", "Oferta do dia (ou até acabar o estoque) • stories • aviso rápido • chuva e estrada • falta de água/luz • fila • rio hoje • livre hoje"],
      ["5 dias", "Oferta relâmpago • promoção de loja • produto em destaque • achadinhos • pequeno evento e campanha rápida"],
      ["7 dias", "Vaga temporária • serviço da semana • cesta da roça • encomenda semanal • carona programada até a viagem • campanha de doação • promoção da semana"],
      ["30 dias", "Anúncio • casa pra alugar • imóvel à venda • veículo • serviço temporário • vaga de emprego • classificados • oportunidade"],
      ["Permanente", "História das cidades • bairros e comunidades • ponto turístico • cachoeira e rio • escola e hospital • telefone de emergência • igreja • memória antiga • institucional • mapa do Vale"],
      ["Data marcada", "Festa • show • campeonato • evento religioso • caravana • reunião • curso • inscrição: passou a data, some ou muda de situação"]];
    return '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-5 shadow-sm space-y-2">'
      + '<h3 class="font-display font-extrabold text-base sm:text-lg text-charcoal-900">⏳ Quanto tempo cada coisa fica</h3>'
      + linhas.map(function (l) {
          return '<p class="text-xs sm:text-sm text-charcoal-800/85 border-t border-sand-200 pt-1.5"><strong>'
            + esc(l[0]) + ":</strong> " + esc(l[1]) + "</p>";
        }).join("")
      + '<p class="text-xs sm:text-sm text-charcoal-800/85 border-t border-sand-200 pt-1.5">Venceu, o Portal pergunta se quer renovar. Se não renovar, sai da área pública. Vendeu ou alugou, marca antes do vencimento. Oferta do dia vale 24 horas da publicação ou até acabar o estoque e não renova; oferta relâmpago vale 5 dias.</p></div>';
  }
  function vitrineHTML() {
    var itens = vitrineItens();
    var busca = ($("portal-vitrine-busca") && $("portal-vitrine-busca").value || "").toLowerCase();
    if (busca) itens = itens.filter(function (a) {
      return ((a.title || "") + " " + (a.category || "") + " " + (a.description || "")).toLowerCase().indexOf(busca) >= 0;
    });
    var lista = itens.length ? itens.slice(0, 60).map(function (a) {
      var foto = a.photos && a.photos[0]
        ? '<img loading="lazy" decoding="async" src="' + esc(a.photos[0]) + '" alt="" class="w-full h-36 object-cover rounded-2xl border border-sand-200" />' : "";
      return '<article class="clay-card border border-sand-300 rounded-3xl p-4 shadow-sm space-y-2">' + foto
        + '<p class="text-[11px] font-extrabold text-terracotta-700">' + esc(a.category || "Publicação") + " • " + esc(window.portalDuracaoDe(a).rotulo) + "</p>"
        + '<h3 class="font-display font-extrabold text-base text-charcoal-900">' + esc(a.title) + "</h3>"
        + (a.description ? '<p class="text-xs sm:text-sm text-charcoal-800/85">' + esc(String(a.description).slice(0, 160)) + "</p>" : "")
        + '<p class="text-sm font-extrabold text-charcoal-900">' + esc(precoDe(a)) + "</p>"
        + '<p class="text-[11px] font-extrabold text-terracotta-700">' + esc(window.portalRelogioVencimento(a)) + "</p>"
        + '<p class="text-[11px] text-charcoal-800/70">' + esc(a.authorName || "") + " • " + esc(a.city || state.selectedCity) + "</p>"
        + "</article>";
    }).join("")
      : '<p class="text-xs sm:text-sm text-charcoal-800/85">Nada na vitrine de ' + esc(state.selectedCity) + " agora. Quando alguém publicar, aparece aqui, o mais novo primeiro.</p>";
    return '<p class="text-xs sm:text-sm text-charcoal-800/85">Publicações mais recentes primeiro em <strong>'
      + esc(state.selectedCity) + '</strong>, cada uma com o relógio de quanto falta pra vencer. É a mesma publicação dos classificados, sem duplicar.</p>'
      + '<input id="portal-vitrine-busca" type="search" placeholder="Procurar na vitrine..." value="' + esc(busca) + '" oninput="portalRenderVitrine(true)" class="w-full px-4 py-3 bg-white border border-sand-300 rounded-2xl text-sm"  readonly />'
      + '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' + lista + "</div>"
      + regrasHTML();
  }
  window.portalRenderVitrine = function (manterBusca) {
    var corpo = $("portal-tela-vitrine-corpo");
    if (!corpo || $("portal-tela-vitrine").classList.contains("hidden")) return;
    var foco = manterBusca && document.activeElement && document.activeElement.id === "portal-vitrine-busca";
    var pos = foco ? document.activeElement.selectionStart : 0;
    corpo.innerHTML = vitrineHTML();
    if (foco) { var el = $("portal-vitrine-busca"); if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (e) {} } }
  };
  window.portalAbrirVitrine = function () {
    var el = $("portal-tela-vitrine");
    if (!el) {
      el = document.createElement("div");
      el.id = "portal-tela-vitrine";
      el.className = "fixed inset-0 z-[60] hidden bg-sand-50 overflow-y-auto";
      el.innerHTML = '<div class="max-w-5xl mx-auto px-4 sm:px-6 py-5 space-y-4">'
        + '<div class="flex flex-wrap items-center gap-3">'
        + '<button type="button" onclick="portalFecharVitrine()" class="px-4 py-2.5 rounded-xl bg-charcoal-900 text-white text-xs font-extrabold">← Voltar</button>'
        + '<h2 class="font-display text-xl sm:text-2xl font-extrabold text-charcoal-900">🛍️ Vitrine do Vale</h2></div>'
        + '<div id="portal-tela-vitrine-corpo" class="space-y-4"></div></div>';
      document.body.appendChild(el);
    }
    el.classList.remove("hidden");
    el.scrollTop = 0;
    document.body.style.overflow = "hidden";
    window.portalRenderVitrine();
  };
  window.portalFecharVitrine = function () {
    var el = $("portal-tela-vitrine");
    if (el) el.classList.add("hidden");
    document.body.style.overflow = "";
  };
  function montarEntrada() {
    if ($("vitrine-vale-entrada")) return;
    var ref = $("pausa-cafe-entrada") || $("programacao-dia-entrada") || $("receita-versiculo");
    if (!ref || !ref.parentNode) return;
    var sec = document.createElement("section");
    sec.id = "vitrine-vale-entrada";
    sec.className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5";
    sec.innerHTML = '<div class="clay-card border border-sand-300 rounded-3xl p-4 sm:p-6 shadow-sm space-y-3">'
      + '<h2 class="font-display font-extrabold text-lg sm:text-xl text-charcoal-900">🛍️ Vitrine do Vale</h2>'
      + '<p class="text-xs sm:text-sm text-charcoal-800/85">O mais novo primeiro, com relógio de quanto falta pra vencer. Assim você sabe se a informação ainda está atualizada.</p>'
      + '<button type="button" onclick="portalAbrirVitrine()" class="px-4 py-2.5 rounded-2xl bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-extrabold transition">🛍️ Abrir a Vitrine do Vale</button>'
      + "</div>";
    ref.parentNode.insertBefore(sec, ref.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montarEntrada);
  else montarEntrada();
  setTimeout(montarEntrada, 2000);
})();

;

/* POLITICA-EDITORIAL-19-12: regras de publicacao da Adellia.
   Portal nao trabalha com noticia policial/sensacionalista nem
   expoe sofrimento. Caixa obrigatoria no cadastro e antes de
   publicar; conta antiga ve o aviso uma vez. */
(function () {
  var VERSAO = "2026-12-19";
  var CHAVE_VISTO = "PORTAL_BR367_REGRAS_VISTO_";
  var CHAVE_PENDENTE = "PORTAL_BR367_REGRAS_ACEITE_PENDENTE";
  var HANDLERS_PUBLICAR = [
    "handleUniversalPublish", "handleCreateStory", "portalSubmitDia",
    "portalSubmitRental", "portalSubmitCompany", "portalSubmitSonho",
    "portalSubmitBoca"
  ];

  function $(id) { return document.getElementById(id); }
  function aviso(msg) {
    if (typeof showToast === "function") showToast(msg, "error");
  }
  function participante() {
    try { return (typeof state !== "undefined" && state.currentParticipant) || null; }
    catch (e) { return null; }
  }
  function ehEquipe(p) {
    return !p || p.isCEO || p.isAdmin || p.role === "parceiro" && p.plan === "CEO"
      || (typeof state !== "undefined" && state.isAdmin);
  }

  window.portalRegrasHTML = function () {
    return "<h2>Regras de publicação do Portal BR-367</h2>"
      + "<p>O Portal BR-367 <strong>não trabalha com notícias policiais ou sensacionalistas</strong> e não expõe o sofrimento das pessoas.</p>"
      + "<h3>Não é aceito publicar</h3><ul>"
      + "<li>Acidente de trânsito, de casa ou de trabalho.</li>"
      + "<li>Morte, corpo, ferimento e cena de tragédia.</li>"
      + "<li>Briga, agressão e vídeo de violência.</li>"
      + "<li>Crime, acusação e denúncia sem comprovação.</li>"
      + "<li>Desaparecimento sem informação que dá pra conferir.</li>"
      + "<li>Boato, notícia falsa e informação pra assustar.</li>"
      + "<li>Expor vítima, criança ou adolescente.</li>"
      + "<li>Foto ou vídeo chocante.</li>"
      + "<li>Dado pessoal de outra pessoa sem autorização.</li>"
      + "<li>Ataque, ameaça, difamação e discriminação.</li>"
      + "<li>Conteúdo sexual ou impróprio.</li>"
      + "<li>Campanha de arrecadação suspeita ou sem verificação.</li>"
      + "</ul>"
      + "<h3>Pra que o Portal existe</h3>"
      + "<p>Informação útil, oportunidade, comércio, serviço, cultura, turismo, evento e valorização das cidades do Vale do Jequitinhonha.</p>"
      + "<h3>Moderação</h3>"
      + "<p>A administração pode <strong>recusar, esconder ou tirar</strong> qualquer publicação que quebre estas regras, coloque alguém em risco ou não combine com o Portal.</p>"
      + "<p>Aviso de utilidade pública e alerta oficial podem ser avaliados pela administração, quando forem responsáveis, der pra conferir e não expuserem vítima.</p>"
      + "<p><strong>Publicar não garante aprovação.</strong> Toda publicação passa pelas regras de moderação.</p>";
  };

  function montarModal() {
    if ($("portal-regras-modal")) return $("portal-regras-modal");
    var el = document.createElement("div");
    el.id = "portal-regras-modal";
    el.className = "hidden";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Regras de publicação do Portal BR-367");
    el.innerHTML = '<div class="portal-regras-caixa">' + window.portalRegrasHTML()
      + '<button type="button" class="portal-regras-fechar" onclick="portalFecharRegrasPublicacao()">Entendi, fechar</button></div>';
    el.addEventListener("click", function (e) {
      if (e.target === el) window.portalFecharRegrasPublicacao();
    });
    document.body.appendChild(el);
    return el;
  }
  window.portalAbrirRegrasPublicacao = function () {
    montarModal().classList.remove("hidden");
  };
  window.portalFecharRegrasPublicacao = function () {
    var el = $("portal-regras-modal");
    if (el) el.classList.add("hidden");
  };
  /* Link dentro da caixinha nao marca/desmarca sem querer. */
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest
      ? e.target.closest(".portal-regra-check button") : null;
    if (b) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  /* Institucional: aba Regras + politica no fim dos Termos. */
  function ligarInstitucional() {
    if (window.__portalRegrasInstLigado) return;
    if (typeof window.renderInstitutionalSection !== "function") return;
    window.__portalRegrasInstLigado = true;
    var original = window.renderInstitutionalSection;
    window.renderInstitutionalSection = function () {
      var aba = (typeof state !== "undefined" && state.activeInstitutionalTab) || "";
      var body = $("institutional-tab-body");
      if (aba === "regras" && window.__portalInstOpen !== false && body) {
        body.classList.remove("hidden");
        body.innerHTML = window.portalRegrasHTML();
        return;
      }
      original.apply(this, arguments);
      if (aba === "termos" && body && !body.querySelector(".portal-regras-termos")) {
        var div = document.createElement("div");
        div.className = "portal-regras-termos";
        div.innerHTML = window.portalRegrasHTML();
        body.appendChild(div);
      }
    };
  }

  /* Caixa obrigatoria em todo formulario de publicar. */
  function caixaHTML() {
    return '<input autocomplete="off" type="checkbox" required class="portal-regra-aceite mt-0.5 rounded text-terracotta-500" />'
      + '<span class="text-[11px] text-charcoal-800 leading-snug">'
      + 'Li e concordo com as <strong>regras de publicação do Portal BR-367</strong>. * '
      + '<button type="button" onclick="portalAbrirRegrasPublicacao()" class="font-extrabold text-terracotta-600 underline">Ler as regras</button>'
      + "</span>";
  }
  function ehFormularioPublicar(form) {
    if (!form || form.id === "participant-register-form") return false;
    var handler = form.getAttribute("onsubmit") || "";
    return HANDLERS_PUBLICAR.some(function (h) { return handler.indexOf(h) >= 0; });
  }
  function garantirCaixa(form) {
    if (!ehFormularioPublicar(form)) return;
    if (form.querySelector(".portal-regra-aceite")) return;
    var label = document.createElement("label");
    label.className = "portal-regra-check flex items-start gap-2.5 p-2.5 rounded-2xl bg-sand-50 border border-sand-200 cursor-pointer";
    label.innerHTML = caixaHTML();
    var submit = form.querySelector('button[type="submit"], input[type="submit"]');
    if (submit && submit.parentNode) submit.parentNode.insertBefore(label, submit);
    else form.appendChild(label);
  }
  function varrerFormularios(raiz) {
    (raiz || document).querySelectorAll("form").forEach(garantirCaixa);
  }

  /* Trava de verdade: sem marcar, nao cadastra nem publica. */
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    var ehCadastro = form.id === "participant-register-form";
    if (!ehCadastro && !ehFormularioPublicar(form)) return;
    garantirCaixa(form);
    var caixa = ehCadastro ? $("reg-editorial-accept")
      : form.querySelector(".portal-regra-aceite");
    if (caixa && !caixa.checked) {
      e.preventDefault();
      e.stopImmediatePropagation();
      var rotulo = caixa.closest("label") || caixa;
      rotulo.classList.add("portal-regra-erro");
      setTimeout(function () { rotulo.classList.remove("portal-regra-erro"); }, 3000);
      if (rotulo.scrollIntoView) rotulo.scrollIntoView({ block: "center" });
      caixa.focus();
      aviso("Marque a caixinha: Li e concordo com as regras de publicação do Portal BR-367.");
      return;
    }
    if (ehCadastro) {
      try { localStorage.setItem(CHAVE_PENDENTE, String(Date.now())); } catch (err) {}
    }
  }, true);

  /* Guarda o aceite na conta nova assim que ela entra. */
  function gravarAceitePendente() {
    var pendente = null;
    try { pendente = localStorage.getItem(CHAVE_PENDENTE); } catch (e) {}
    if (!pendente) return;
    var p = participante();
    if (!p) return;
    if (!p.editorialAcceptedAt) {
      p.editorialAcceptedAt = Number(pendente) || Date.now();
      p.editorialVersion = VERSAO;
      if (typeof saveState === "function") saveState();
      if (typeof syncParticipantRecord === "function") syncParticipantRecord(p);
    }
    try {
      localStorage.setItem(CHAVE_VISTO + p.id, VERSAO);
      localStorage.removeItem(CHAVE_PENDENTE);
    } catch (e) {}
  }

  /* Conta antiga: aviso uma vez, com caixa e botao de concordar. */
  function mostrarAvisoAntigo() {
    var p = participante();
    if (!p || ehEquipe(p) || p.editorialAcceptedAt) return;
    var visto = null;
    try { visto = localStorage.getItem(CHAVE_VISTO + p.id); } catch (e) {}
    if (visto) return;
    if ($("portal-regras-aviso-antigo")) return;
    var el = document.createElement("div");
    el.id = "portal-regras-aviso-antigo";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Regras de publicação do Portal BR-367");
    el.innerHTML = '<div class="portal-regras-caixa">'
      + "<p><strong>Novidade no Portal:</strong> leia as regras de publicação.</p>"
      + window.portalRegrasHTML()
      + '<label class="portal-regra-check flex items-start gap-2.5 p-2.5 rounded-2xl cursor-pointer" style="display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:16px;margin-top:14px;">'
      + '<input type="checkbox" id="portal-regras-antigo-aceite" />'
      + "<span>Li e concordo com as <strong>regras de publicação do Portal BR-367</strong>. *</span></label>"
      + '<button type="button" id="portal-regras-antigo-btn" class="portal-regras-fechar" disabled>Entendi e concordo</button>'
      + "</div>";
    document.body.appendChild(el);
    var caixa = $("portal-regras-antigo-aceite");
    var btn = $("portal-regras-antigo-btn");
    caixa.addEventListener("change", function () { btn.disabled = !caixa.checked; });
    btn.addEventListener("click", function () {
      if (!caixa.checked) return;
      p.editorialAcceptedAt = Date.now();
      p.editorialVersion = VERSAO;
      if (typeof saveState === "function") saveState();
      if (typeof syncParticipantRecord === "function") syncParticipantRecord(p);
      try { localStorage.setItem(CHAVE_VISTO + p.id, VERSAO); } catch (e) {}
      el.remove();
    });
  }

  function iniciar() {
    montarModal();
    ligarInstitucional();
    varrerFormularios(document);
    gravarAceitePendente();
    setTimeout(mostrarAvisoAntigo, 1200);
    if (window.MutationObserver) {
      var obs = new MutationObserver(function (muts) {
        muts.forEach(function (m) {
          m.addedNodes.forEach(function (n) {
            if (n.nodeType !== 1) return;
            if (n.tagName === "FORM") garantirCaixa(n);
            else if (n.querySelectorAll) varrerFormularios(n);
          });
        });
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }
    setInterval(function () {
      ligarInstitucional();
      varrerFormularios(document);
      gravarAceitePendente();
    }, 3000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();

;

/* NATAL-19-12 + NATAL-REFORCADO-19-12: tema de Natal no
   site todo, com botao pra tirar. Neve leve (36 floquinhos
   e estrelinhas), sem cobrir conteudo nem travar
   toque; escolha guardada no aparelho. */
(function () {
  var CHAVE = "PORTAL_BR367_NATAL";
  function ligado() {
    try { return localStorage.getItem(CHAVE) !== "off"; }
    catch (e) { return true; }
  }
  function neve(on) {
    var velha = document.getElementById("portal-natal-neve");
    if (velha) velha.remove();
    if (!on) return;
    var caixa = document.createElement("div");
    caixa.id = "portal-natal-neve";
    caixa.setAttribute("aria-hidden", "true");
    for (var i = 0; i < 0; i++) { /* NATAL-LEVE-19-12 sem neve */
      var f = document.createElement("span");
      f.textContent = i % 5 === 4 ? "✦" : "❄";
      f.style.left = ((i * 41) % 100) + "vw";
      f.style.fontSize = (10 + (i % 5) * 3) + "px";
      f.style.animationDuration = (11 + (i % 7) * 2) + "s";
      f.style.animationDelay = (-(i * 1.7) % 14) + "s";
      caixa.appendChild(f);
    }
    document.body.appendChild(caixa);
  }
  function aplicar(on) {
    document.documentElement.classList.toggle("portal-natal", on);
    var btn = document.getElementById("portal-natal-btn");
    if (btn) {
      btn.textContent = on ? "🎄 Tirar Natal" : "🎄 Pôr Natal";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.title = on ? "Tirar o tema de Natal" : "Pôr o tema de Natal";
    }
    neve(on);
  }
  window.portalAlternarNatal = function () {
    var on = !document.documentElement.classList.contains("portal-natal");
    try { localStorage.setItem(CHAVE, on ? "on" : "off"); } catch (e) {}
    aplicar(on);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      aplicar(ligado());
    });
  } else { aplicar(ligado()); }
})();

;

  /* CHAPEU-NATAL-19-12: desenha o chapeuzinho do Papai Noel
     (SVG) no logo do Portal e nos flutuantes de WhatsApp e
     Instagram. Sem cobrir toque; some com o tema de Natal. */
  (function () {
    var CHAPEU = '<svg viewBox="0 0 64 52" width="100%" height="100%" aria-hidden="true" focusable="false">'
      + '<path d="M8 42 C14 22 30 8 52 4 C44 14 42 24 46 36 L50 42 Z" fill="#C62828"/>'
      + '<path d="M8 42 C14 22 30 8 52 4 C46 12 43 20 44 28 C34 22 20 28 12 42 Z" fill="#E53935"/>'
      + '<rect x="4" y="40" width="52" height="10" rx="5" fill="#FFFFFF"/>'
      + '<circle cx="54" cy="7" r="7" fill="#FFFFFF"/></svg>';
    function porChapeu(alvo, nome) {
      if (!alvo || alvo.querySelector(':scope > .portal-chapeu-natal')) return;
      var span = document.createElement('span');
      span.className = 'portal-chapeu-natal';
      span.setAttribute('aria-hidden', 'true');
      span.setAttribute('data-chapeu', nome);
      span.innerHTML = CHAPEU;
      alvo.appendChild(span);
    }
    function aplicar() {
      var logo = document.querySelector('header.portal-main-header .portal-logo-foto');
      if (logo && logo.parentNode) {
        var wrap = logo.parentNode;
        if (!wrap.classList || !wrap.classList.contains('portal-logo-chapeu-wrap')) {
          wrap = document.createElement('span');
          wrap.className = 'portal-logo-chapeu-wrap';
          logo.parentNode.insertBefore(wrap, logo);
          wrap.appendChild(logo);
        }
        porChapeu(wrap, 'logo');
      }
      porChapeu(document.querySelector('.portal-acoes-flutuantes .portal-whatsapp-flutuante'), 'whatsapp');
      porChapeu(document.querySelector('.portal-acoes-flutuantes .portal-instagram-flutuante'), 'instagram');
    }
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', aplicar);
    } else { aplicar(); }
  })();
  
;

  /* NOTIF-LOGO-19-12: aviso de verdade com a logo do Portal
     (icon + badge 367), sem testador. WhatsApp automatico
     ainda em preparacao, sem prometer. */
  window.portalMostrarAvisoComLogo = async function (titulo, corpo) {
    var opcoes = { body: corpo || "", icon: "/icon-192.png",
      badge: "/badge-96.png", image: "/icon-512.png" };
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        var reg = await navigator.serviceWorker.ready;
        if (reg && reg.showNotification) {
          await reg.showNotification(titulo, opcoes); return true;
        }
      }
    } catch (e) {}
    try { new Notification(titulo, opcoes); return true; }
    catch (e) { return false; }
  };
  
;

  /* LOGIN-SENHA-19-12
     Causa conferida no pacote publicado 9ad0b18:
     - a politica editorial so trava cadastro/publicar, nao entrar;
     - o login testava SO a primeira conta que combinava com
       e-mail/@/WhatsApp. Conta antiga duplicada ou copia velha
       na frente fazia a senha certa da outra conta ser recusada;
     - se o cadastro sincronizado perdesse o hash da senha, a
       senha guardada na coluna do servidor era ignorada;
     - hash antigo quebrado fazia a conferencia parar sem aviso;
     - a atualizacao automatica podia recarregar a pagina com a
       pessoa digitando a senha, e o aviso de regras (z 120)
       ficava por cima da tela de entrar (z 50).
     Correcao: testa todas as contas que combinam (servidor e
     aparelho), usa a senha da coluna do servidor quando falta
     no cadastro, ignora hash quebrado sem travar, permite conta
     ja salva no aparelho sem rede, nao recarrega durante o
     login e explica em palavra simples o que fazer. */
  (function () {
    function $(id) { return document.getElementById(id); }
    function texto(v) { return String(v == null ? "" : v).trim(); }
    function emailNorm(v) { return texto(v).toLowerCase(); }
    function userNorm(v) {
      return window.portalNormalizeUsername
        ? window.portalNormalizeUsername(v)
        : texto(v).replace(/^@+/, "").toLowerCase();
    }
    function foneNorm(v) {
      return window.portalNormalizeWhatsApp
        ? window.portalNormalizeWhatsApp(v)
        : texto(v).replace(/\D/g, "");
    }
    function tipoIdentificador(raw) {
      var v = texto(raw);
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "email";
      var digitos = v.replace(/\D/g, "");
      if (/^[+()\-.\s\d]+$/.test(v) &&
          (digitos.length === 10 || digitos.length === 11 ||
           ((digitos.length === 12 || digitos.length === 13) &&
            digitos.indexOf("55") === 0))) return "whatsapp";
      return "username";
    }
    function combina(p, raw) {
      if (!p || !p.id) return false;
      var tipo = tipoIdentificador(raw);
      if (tipo === "email") return !!emailNorm(p.email) && emailNorm(p.email) === emailNorm(raw);
      if (tipo === "whatsapp") {
        var alvo = foneNorm(raw);
        return !!alvo && foneNorm(p.phoneDigits || p.whatsapp) === alvo;
      }
      var alvoUser = userNorm(raw);
      return !!alvoUser && userNorm(p.username) === alvoUser;
    }
    function hashDaColuna(valor) {
      var partes = String(valor || "").split("$");
      if (partes.length !== 3 || partes[0] !== "pbkdf2" || !partes[1] || !partes[2]) return null;
      return { algo: "PBKDF2-SHA256", iterations: 210000, salt: partes[1], hash: partes[2] };
    }

    /* Servidor: aproveita a senha da coluna quando o cadastro
       sincronizado veio sem hash, e avisa se a busca falhou pra
       nao dizer "senha errada" quando foi a internet. */
    var remoteOriginal = window.portalRemoteParticipants;
    window.portalRemoteParticipants = async function (rawIdentificador) {
      window.__portalRemoteParticipantsOk = false;
      try {
        if (typeof supabaseParticipants !== "function") {
          var reserva = remoteOriginal ? await remoteOriginal() : [];
          window.__portalRemoteParticipantsOk = Array.isArray(reserva);
          return Array.isArray(reserva) ? reserva : [];
        }
        var consulta = "?select=id,password,data,blocked&limit=1000";
        var ident = String(rawIdentificador || "").trim().toLowerCase();
        if (ident) {
          var digitos = ident.replace(/\D/g, "");
          var usuario = ident.replace(/^@/, "");
          var filtros = ["data-%3E%3Eemail.ilike." + encodeURIComponent(ident),
            "data-%3E%3Eusername.ilike." + encodeURIComponent(usuario)];
          if (digitos) {
            filtros.push("whatsapp.eq." + digitos);
            filtros.push("data-%3E%3EphoneDigits.eq." + digitos);
            if (digitos.indexOf("55") === 0) filtros.push("whatsapp.eq." + digitos.slice(2));
            else filtros.push("whatsapp.eq.55" + digitos);
          }
          consulta = "?select=id,password,data,blocked&or=(" + filtros.join(",") + ")&limit=20";
        }
        var rows = await supabaseParticipants("GET", null, consulta);
        if (!Array.isArray(rows)) return [];
        window.__portalRemoteParticipantsOk = true;
        return rows.map(function (r) {
          var p = (r && r.data && typeof r.data === "object") ? r.data : {};
          if (!p.id && r && r.id) p.id = r.id;
          if ((!p.passwordHash || !p.passwordHash.hash) && r && r.password) {
            var h = hashDaColuna(r.password);
            if (h) p.passwordHash = h;
          }
          if (r && r.blocked && p.status !== "suspenso") p.__portalBlocked = true;
          return p;
        }).filter(function (p) { return p && p.id; });
      } catch (e) {
        return [];
      }
    };

    function statusLogin(msg, ok) {
      garantirAjuda();
      var el = $("portal-login-status");
      if (el) {
        el.textContent = msg || "";
        el.className = msg ? (ok ? "ok" : "erro") : "";
      }
      if (msg && typeof showToast === "function") showToast(msg, ok ? undefined : "error");
    }
    function garantirAjuda() {
      var form = $("participant-login-form");
      if (!form || $("portal-login-ajuda")) return;
      var ajuda = document.createElement("div");
      ajuda.id = "portal-login-ajuda";
      ajuda.innerHTML = "<strong>Não está entrando?</strong> Confira se o e-mail, @ ou WhatsApp é o mesmo do cadastro e se a senha está igual, com letra maiúscula e minúscula. Toque em <strong>Ver a senha</strong> pra conferir. Se mesmo assim não entrar, toque em <strong>Recuperar conta</strong> aqui embaixo.";
      var status = document.createElement("div");
      status.id = "portal-login-status";
      status.setAttribute("role", "alert");
      status.setAttribute("aria-live", "polite");
      var botao = form.querySelector('button[type="submit"]');
      if (botao && botao.parentNode === form) {
        form.insertBefore(ajuda, botao);
        form.insertBefore(status, botao);
      } else {
        form.appendChild(ajuda);
        form.appendChild(status);
      }
      var senha = $("login-password");
      if (senha && !$("portal-login-ver-senha")) {
        var ver = document.createElement("button");
        ver.type = "button";
        ver.id = "portal-login-ver-senha";
        ver.textContent = "Ver a senha";
        ver.addEventListener("click", function () {
          var mostrar = senha.type === "password";
          senha.type = mostrar ? "text" : "password";
          ver.textContent = mostrar ? "Esconder a senha" : "Ver a senha";
          senha.focus();
        });
        senha.parentNode.appendChild(ver);
      }
    }

    async function senhaConfere(senha, p) {
      var tentativas = [senha];
      var aparada = String(senha || "").trim();
      if (aparada && aparada !== senha) tentativas.push(aparada);
      for (var i = 0; i < tentativas.length; i++) {
        try {
          if (typeof portalVerifyPassword === "function" &&
              await portalVerifyPassword(tentativas[i], p)) return tentativas[i];
        } catch (e) { /* hash antigo quebrado nao trava o login */ }
        if (p && p.password && p.password === tentativas[i]) return tentativas[i];
      }
      return "";
    }
    function travaRestante() {
      try {
        var d = JSON.parse(localStorage.getItem("PORTAL_BR367_LOGIN_TRIES_user") || "{}");
        if (d.until && Date.now() < d.until) return Math.ceil((d.until - Date.now()) / 60000);
      } catch (e) {}
      return 0;
    }
    function registrarFalha() {
      try {
        var k = "PORTAL_BR367_LOGIN_TRIES_user";
        var d = JSON.parse(localStorage.getItem(k) || "{}");
        d.n = (d.n || 0) + 1;
        if (d.n >= 5) { d.until = Date.now() + 15 * 60000; d.n = 0; }
        localStorage.setItem(k, JSON.stringify(d));
      } catch (e) {}
    }

    window.handleParticipantLogin = async function (e) {
      if (e && e.preventDefault) e.preventDefault();
      garantirAjuda();
      var raw = texto(($("login-whatsapp") || {}).value);
      var senha = String(($("login-password") || {}).value || "");
      var lembrar = !!($("login-remember") && $("login-remember").checked);
      if (!raw || !senha) {
        statusLogin("Coloque seu e-mail, @ ou WhatsApp do cadastro e sua senha.");
        return false;
      }
      var espera = travaRestante();
      if (espera) {
        statusLogin("Muitas tentativas seguidas. Aguarde " + espera + " min e tente de novo, ou toque em Recuperar conta aqui embaixo.");
        return false;
      }
      var locais = ((typeof state !== "undefined" && state.participants) || [])
        .filter(function (p) { return combina(p, raw); });
      var remotos = [];
      var servidorOk = false;
      try {
        remotos = await window.portalRemoteParticipants(raw);
        servidorOk = !!window.__portalRemoteParticipantsOk;
      } catch (err) { remotos = []; }
      remotos = (remotos || []).filter(function (p) { return combina(p, raw); });
      /* Servidor primeiro (copia mais nova), depois o aparelho.
         Testa TODAS: conta duplicada/antiga na frente nao barra
         a conta certa. */
      var candidatos = remotos.concat(locais);
      if (!candidatos.length) {
        if (!servidorOk && !locais.length) {
          statusLogin("Não consegui conferir sua conta agora porque a internet ou o servidor falhou. Confira sua internet e tente de novo. Sua senha não foi trocada.");
        } else {
          statusLogin("Não achei conta com esse e-mail, @ ou WhatsApp. Confira se é o mesmo do cadastro. Se não lembrar, toque em Recuperar conta aqui embaixo.");
        }
        return false;
      }
      var achou = null, senhaUsada = "";
      for (var i = 0; i < candidatos.length; i++) {
        var okSenha = await senhaConfere(senha, candidatos[i]);
        if (okSenha) { achou = candidatos[i]; senhaUsada = okSenha; break; }
      }
      if (!achou) {
        registrarFalha();
        statusLogin("Achei sua conta, mas a senha não conferiu. Confira letra maiúscula e minúscula e toque em Ver a senha. Se não lembrar a senha, toque em Recuperar conta aqui embaixo.");
        var campo = $("login-password");
        if (campo) { campo.focus(); if (campo.select) campo.select(); }
        return false;
      }
      try { localStorage.removeItem("PORTAL_BR367_LOGIN_TRIES_user"); } catch (err) {}
      if (achou.__portalBlocked || achou.status === "suspenso") {
        statusLogin("Sua conta está suspensa pela administração. Fale com o ADM pelo Recuperar conta.");
        return false;
      }
      if (achou.emLuto) {
        statusLogin("Este perfil está em luto no Portal. Se você é da família, fale com a administração.");
        return false;
      }
      if (achou.deactivated || achou.status === "desativado") {
        if (!confirm("Sua conta está desativada: seu perfil e suas publicações estão escondidos. Quer reativar sua conta agora e voltar tudo?")) {
          statusLogin("Sua conta continua desativada. Pra voltar, entre de novo e toque em reativar.", true);
          return false;
        }
        if (window.portalReativarConta) window.portalReativarConta(achou);
      }
      /* Guarda a copia que conferiu, no lugar da copia velha. */
      if (typeof state !== "undefined") {
        var idx = (state.participants || []).findIndex(function (p) { return p && p.id === achou.id; });
        if (idx >= 0) state.participants[idx] = achou;
        else state.participants.push(achou);
        state.currentParticipant = achou;
      }
      try {
        if (typeof portalUpgradePassword === "function")
          await portalUpgradePassword(achou, senhaUsada);
      } catch (err) {}
      if (window.portalRememberSession) window.portalRememberSession(achou.id, lembrar);
      if (typeof saveState === "function") saveState();
      try {
        if (window.portalEnsureUsername) await window.portalEnsureUsername(achou);
      } catch (err) {}
      if (typeof updateParticipantTopbarUI === "function") updateParticipantTopbarUI();
      statusLogin("", true);
      if (typeof closeModal === "function") closeModal("participant-auth-modal");
      if (typeof showToast === "function")
        showToast("Bem-vindo(a), " + (achou.firstName || achou.commercialName || "") + "!");
      return true;
    };

    /* Recuperar conta: explica o passo e abre o WhatsApp do ADM
       com o dado do cadastro ja escrito. Nao troca senha sozinho. */
    window.handleParticipantRecover = function (e) {
      if (e && e.preventDefault) e.preventDefault();
      var raw = texto(($("recover-whatsapp") || {}).value);
      var valido = tipoIdentificador(raw) === "email" ||
        tipoIdentificador(raw) === "whatsapp" ||
        /^[a-z0-9._-]{3,30}$/.test(userNorm(raw));
      if (!raw || !valido) {
        if (typeof showToast === "function")
          showToast("Coloque o e-mail, @ ou WhatsApp que você usou no cadastro.", "error");
        var campo = $("recover-whatsapp");
        if (campo) campo.focus();
        return false;
      }
      var numero = (typeof SUPPORT_WHATSAPP !== "undefined" && SUPPORT_WHATSAPP) || "5538999401269";
      var msg = encodeURIComponent("Olá, ADM! Não consigo entrar na minha conta do PORTAL BR-367, a senha não aceita. Meu e-mail, @ ou WhatsApp do cadastro é " + raw + ". Vocês recuperam minha conta pra mim?");
      window.open("https://wa.me/" + numero + "?text=" + msg, "_blank", "noopener");
      if (typeof showToast === "function")
        showToast("Abri o WhatsApp do ADM com sua mensagem pronta. É só enviar que nós recuperamos sua conta pra você.");
      return true;
    };

    /* ADM recuperando: procura tambem no servidor, nao so nas
       contas ja carregadas neste aparelho. */
    var resetOriginal = window.adminResetParticipantPassword;
    window.adminResetParticipantPassword = async function (id) {
      var existeLocal = typeof state !== "undefined" &&
        (state.participants || []).some(function (p) { return p && p.id === id; });
      if (!existeLocal && typeof state !== "undefined") {
        try {
          var remotos = await window.portalRemoteParticipants();
          var achou = (remotos || []).find(function (p) { return p && p.id === id; });
          if (achou) state.participants.push(achou);
        } catch (e) {}
      }
      if (typeof resetOriginal === "function") return resetOriginal(id);
      return false;
    };

    /* Atualizacao automatica nao recarrega com a tela de entrar
       aberta nem com a pessoa digitando a senha. */
    var recarregarOriginal = window.portalRecarregarNovaVersao;
    if (typeof recarregarOriginal === "function" && !recarregarOriginal.__loginSenha) {
      var recarregarSeguro = function () {
        var modal = $("participant-auth-modal");
        var entrando = modal && !modal.classList.contains("hidden");
        var digitando = document.activeElement &&
          /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName || "");
        if (entrando || digitando) {
          if (!window.__portalReloadDepoisLogin) {
            window.__portalReloadDepoisLogin = setInterval(function () {
              var m = $("participant-auth-modal");
              var aberto = m && !m.classList.contains("hidden");
              var ativo = document.activeElement &&
                /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName || "");
              if (!aberto && !ativo) {
                clearInterval(window.__portalReloadDepoisLogin);
                window.__portalReloadDepoisLogin = null;
                recarregarOriginal();
              }
            }, 5000);
          }
          return false;
        }
        return recarregarOriginal();
      };
      recarregarSeguro.__loginSenha = true;
      window.portalRecarregarNovaVersao = recarregarSeguro;
    }

    /* Aviso de regras nao cobre a tela de entrar/recuperar. */
    setInterval(function () {
      garantirAjuda();
      var modal = $("participant-auth-modal");
      var aviso = $("portal-regras-aviso-antigo");
      if (modal && aviso && !modal.classList.contains("hidden"))
        aviso.classList.add("hidden");
    }, 1000);
    if (document.readyState === "loading")
      document.addEventListener("DOMContentLoaded", garantirAjuda);
    else garantirAjuda();
  })();
  
;

  /* SEGUIR-NOTIFICACAO-19-12
     Pedido dela: na hora que a pessoa seguir o Portal, ela tem
     que ativar a notificacao. Vale pra Portal, cidade e perfil:
     abre "Ativa as notificacoes pra voce ficar por dentro" com
     sino; ativar marca o sininho E pede a permissao do aparelho.
     So quem tem cadastro; visitante cadastra primeiro. Negar a
     permissao nao desfaz o seguir: lembra depois (7 dias). */
  (function () {
    if (window.__portalSeguirNotificacao) return;
    window.__portalSeguirNotificacao = true;
    var CHAVE_DEPOIS = "PORTAL_BR367_CONVITE_SINO_DEPOIS";

    function pessoa() {
      return (typeof state !== "undefined") ? state.currentParticipant : null;
    }
    function permissaoAtual() {
      return ("Notification" in window) ? Notification.permission : "unsupported";
    }
    function normalizar(s) {
      return String(s || "").normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    }
    function lembrarDepois(tipo, id) {
      var p = pessoa(); if (!p) return;
      var guardado = {};
      try { guardado = JSON.parse(localStorage.getItem(CHAVE_DEPOIS) || "{}") || {}; }
      catch (e) { guardado = {}; }
      guardado[p.id + "|" + tipo + "|" + id] = Date.now() + 7 * 24 * 60 * 60 * 1000;
      try { localStorage.setItem(CHAVE_DEPOIS, JSON.stringify(guardado)); } catch (e) {}
    }

    /* Pede a permissao do aparelho. Negar nao trava nada: o
       seguir fica, o sininho fica marcado e lembra depois. */
    window.portalPedirPermissaoNotificacao = async function (tipo, id, nome, silenciosoSucesso) {
      if (!pessoa()) return "sem-cadastro";
      if (!("Notification" in window)) {
        lembrarDepois(tipo, id);
        showToast("Você segue " + (nome || id) + ", mas este navegador não mostra aviso na tela do aparelho. O aviso dentro do Portal continua valendo.");
        return "unsupported";
      }
      var perm = Notification.permission;
      if (perm === "default") {
        try { perm = await Notification.requestPermission(); }
        catch (e) { perm = "denied"; }
      }
      if (perm === "granted") {
        if (!silenciosoSucesso)
          showToast("Notificações ativadas! Você fica por dentro de " + (nome || id) + ".");
      } else {
        lembrarDepois(tipo, id);
        showToast("Você segue " + (nome || id) + ", mas o aparelho não permitiu o aviso. Sem problema: lembramos depois. Pra ativar, permita notificações do Portal nas configurações do navegador.");
      }
      return perm;
    };

    /* Marca o sininho daquele seguir (sem desligar se ja estava
       marcado, ex.: convite so pra permissao do aparelho). */
    function marcarSininho(tipo, id, nome) {
      var p = pessoa(); if (!p) return;
      if (window.portalSegueComSininho && portalSegueComSininho(p, tipo, id)) return;
      p.notificationFollows = Array.isArray(p.notificationFollows) ? p.notificationFollows : [];
      var existe = p.notificationFollows.some(function (f) {
        return f && f.kind === tipo && (tipo === "cidade"
          ? normalizar(f.id) === normalizar(id)
          : String(f.id) === String(id));
      });
      if (!existe)
        p.notificationFollows.push({ kind: tipo, id: id, name: nome || id, bell: false, since: Date.now() });
      window.__portalAtivandoSino = true;
      try { window.portalToggleFollowBell(tipo, id, nome); }
      finally { window.__portalAtivandoSino = false; }
    }

    /* Convite ao seguir: ativar agora marca o sininho e pede a
       permissao do aparelho (antes caia no modal do WhatsApp
       sem marcar sininho nenhum seguindo o Portal). */
    var conviteOriginal = window.portalMostrarConviteNotificacao;
    if (typeof conviteOriginal === "function") {
      window.portalMostrarConviteNotificacao = function (tipo, id, nome, acao) {
        if (!pessoa()) return; /* so cadastro; visitante cadastra primeiro */
        conviteOriginal(tipo, id, nome, acao);
        var caixa = document.getElementById("portal-convite-sino");
        if (!caixa) return; /* lembrete adiado: respeita, lembra depois */
        var texto = caixa.querySelector(".convite-texto");
        if (texto) texto.textContent = "Toque em ativar pra receber aviso de "
          + (nome || id) + " neste aparelho. Só quem segue e ativa recebe. "
          + "Dá pra desligar quando quiser em Minha Conta. "
          + "O aviso automático no WhatsApp ainda está em preparação.";
        var ativar = document.getElementById("portal-convite-ativar");
        if (ativar) ativar.onclick = async function () {
          if (!pessoa()) {
            if (window.portalRequireAccount) portalRequireAccount("ativar as notificações");
            return;
          }
          window.portalFecharConviteSino(false);
          await window.portalPedirPermissaoNotificacao(tipo, id, nome, true);
          marcarSininho(tipo, id, nome);
        };
      };
    }

    /* Seguir cidade/perfil e marcar o sininho direto no botao
       tambem pede a permissao do aparelho. */
    var sinoOriginal = window.portalToggleFollowBell;
    if (typeof sinoOriginal === "function") {
      window.portalToggleFollowBell = function (tipo, id, nome) {
        var p = pessoa();
        var antes = !!(p && window.portalSegueComSininho
          && portalSegueComSininho(p, tipo, id));
        var r = sinoOriginal(tipo, id, nome);
        var depois = !!(p && window.portalSegueComSininho
          && portalSegueComSininho(p, tipo, id));
        if (!antes && depois && !window.__portalAtivandoSino)
          window.portalPedirPermissaoNotificacao(tipo, id, nome, true);
        return r;
      };
    }

    /* Seguir o Portal: convite sempre que o sininho da cidade
       nao estiver marcado ou o aparelho ainda nao permitiu
       (antes so aparecia se o aviso do WhatsApp estivesse
       desligado). Agora nao = lembra depois, sem travar. */
    var seguirOriginal = window.toggleFollowPortal;
    if (typeof seguirOriginal === "function") {
      window.toggleFollowPortal = function () {
        var antes = localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1";
        var r = seguirOriginal();
        var depois = localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1";
        if (!antes && depois && pessoa()) {
          setTimeout(function () {
            var p = pessoa(); if (!p) return;
            var cidade = p.city || state.selectedCity;
            var sino = !!(window.portalSegueComSininho
              && portalSegueComSininho(p, "cidade", cidade));
            if ((!sino || permissaoAtual() !== "granted")
                && window.portalMostrarConviteNotificacao)
              portalMostrarConviteNotificacao("cidade", cidade, cidade, "sino");
          }, 650);
        }
        return r;
      };
    }

    /* Confirmar aviso no WhatsApp e escolher cidades no alcance
       tambem sao ativar notificacao: pede a permissao junto. */
    var confirmarOriginal = window.confirmWhatsAppAlert;
    if (typeof confirmarOriginal === "function") {
      window.confirmWhatsAppAlert = function () {
        var antes = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
        var r = confirmarOriginal();
        var depois = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
        if (!antes && depois && pessoa()) {
          var cidade = pessoa().city || state.selectedCity;
          window.portalPedirPermissaoNotificacao("cidade", cidade, cidade, true);
        }
        return r;
      };
    }
    var escopoOriginal = window.portalSalvarEscopoNotificacao;
    if (typeof escopoOriginal === "function") {
      window.portalSalvarEscopoNotificacao = function (mode) {
        var r = escopoOriginal(mode);
        if (mode === "escolher" && pessoa()) {
          var cidade = pessoa().city || state.selectedCity;
          window.portalPedirPermissaoNotificacao("cidade", cidade, cidade, true);
        }
        return r;
      };
    }
  })();
  
;

  /* CEO-SEGUIR-19-12
     Um toque em Seguir (cidade/perfil, inclusive em Minha
     Conta e na conta CEO/Equipe) segue E marca o sininho na
     hora, pedindo a permissao do aparelho. Antes o primeiro
     toque so criava o seguir sem sininho e dependia do
     convite; sem convite, o botao parecia morto e o Testar
     notificacao barrava a Adellia na conta CEO. */
  (function () {
    if (window.__portalCeoSeguir) return;
    window.__portalCeoSeguir = true;

    function pessoa() {
      return (typeof state !== "undefined") ? state.currentParticipant : null;
    }
    function comSininho(tipo, id) {
      var p = pessoa();
      return !!(p && window.portalSegueComSininho
        && portalSegueComSininho(p, tipo, id));
    }

    /* Convite so faz sentido sem sininho marcado. */
    var conviteOriginal = window.portalMostrarConviteNotificacao;
    if (typeof conviteOriginal === "function") {
      window.portalMostrarConviteNotificacao = function (tipo, id, nome, acao) {
        if (comSininho(tipo, id)) return;
        return conviteOriginal(tipo, id, nome, acao);
      };
    }

    var sinoOriginal = window.portalToggleFollowBell;
    if (typeof sinoOriginal === "function") {
      window.portalToggleFollowBell = function (tipo, id, nome) {
        var p = pessoa();
        if (!p) return sinoOriginal(tipo, id, nome); /* visitante cadastra */
        if (comSininho(tipo, id)) {
          /* Seguindo com sino: tocar desmarca, como antes. */
          return sinoOriginal(tipo, id, nome);
        }
        /* Seguir num toque so: cria o seguir e, se o sininho
           ainda nao marcou, marca na mesma hora. A segunda
           chamada tambem pede a permissao do aparelho. */
        var r = sinoOriginal(tipo, id, nome);
        if (!comSininho(tipo, id)) r = sinoOriginal(tipo, id, nome);
        if (window.portalRenderEscolhaNotificacao) {
          try { portalRenderEscolhaNotificacao(); } catch (e) {}
        }
        return r;
      };
    }
  })();
  
;

  /* SININHO-FICA-19-12
     Sininho marcado fica marcado depois de atualizar, fechar
     e abrir, e sincroniza com a conta. Desmarcar tambem fica.
     Copia por conta com data no aparelho + envio em fila pro
     servidor + o mais novo vence na abertura. Vale pra conta
     comum e pra CEO/Equipe (que nao sincroniza pelo cadastro,
     entao o registro de alerta carrega o sininho dela). */
  (function () {
    if (window.__portalSininhoFica) return;
    window.__portalSininhoFica = true;
    var PREFIXO = "PORTAL_BR367_SININHO_";
    var ultimaData = 0;
    var fila = Promise.resolve();

    function pessoa() {
      return (typeof state !== "undefined") ? state.currentParticipant : null;
    }
    function agora() {
      var n = Date.now();
      if (n <= ultimaData) n = ultimaData + 1;
      ultimaData = n;
      return n;
    }
    function clonar(x) {
      try { return JSON.parse(JSON.stringify(x || [])); } catch (e) { return []; }
    }
    function algumSino(p) {
      return !!(p && Array.isArray(p.notificationFollows)
        && p.notificationFollows.some(function (f) { return f && f.bell === true; }));
    }
    function lerCopia(id) {
      if (!id) return null;
      try {
        var c = JSON.parse(localStorage.getItem(PREFIXO + id) || "null");
        return (c && c.accountId === id) ? c : null;
      } catch (e) { return null; }
    }
    function escreverCopia(copia) {
      try {
        localStorage.setItem(PREFIXO + copia.accountId, JSON.stringify(copia));
        localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", copia.ativo ? "1" : "0");
        localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT_AT", String(copia.updatedAt || 0));
        localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT_ACCOUNT", copia.accountId);
      } catch (e) {}
      if (copia.updatedAt > ultimaData) ultimaData = copia.updatedAt;
    }
    function fotoDaEscolha(p, data) {
      return {
        accountId: p.id,
        notificationFollows: clonar(p.notificationFollows || []),
        alertTypes: clonar(p.alertTypes || []),
        ativo: algumSino(p)
          || localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1"
            && localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT_ACCOUNT") === p.id,
        seguindoPortal: localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1",
        updatedAt: data
      };
    }
    var supabaseOriginal = (typeof supabaseAds === "function") ? supabaseAds : null;
    function enviar(copia) {
      if (!supabaseOriginal || !copia) return fila;
      var registro = {
        id: "alert-conta-" + copia.accountId,
        data: {
          _type: "portal_whatsapp_alert",
          id: "alert-conta-" + copia.accountId,
          followerKey: "conta-" + copia.accountId,
          city: (pessoa() && pessoa().city)
            || (typeof state !== "undefined" ? state.selectedCity : ""),
          active: !!copia.ativo,
          alertTypes: copia.alertTypes,
          notificationFollows: copia.notificationFollows,
          updatedAt: copia.updatedAt
        }
      };
      /* Fila: um envio de cada vez, na ordem. O envio velho
         (desmarcado) nunca chega depois do novo (marcado). */
      fila = fila.then(function () {
        return supabaseOriginal("POST", registro);
      }).catch(function () {});
      return fila;
    }
    /* Grava a escolha de agora na copia da conta e manda pro
       servidor. Chamado depois de marcar/desmarcar qualquer
       sininho, tipo de aviso ou seguir. */
    window.portalSininhoGuardar = function () {
      var p = pessoa(); if (!p) return null;
      var copia = fotoDaEscolha(p, agora());
      escreverCopia(copia);
      enviar(copia);
      if (window.renderWhatsAppAlertButton) {
        try { renderWhatsAppAlertButton(); } catch (e) {}
      }
      return copia;
    };
    function aplicarCopia(copia) {
      var p = pessoa();
      if (!p || !copia || copia.accountId !== p.id) return false;
      p.notificationFollows = clonar(copia.notificationFollows || []);
      if (Array.isArray(copia.alertTypes)) p.alertTypes = clonar(copia.alertTypes);
      p.whatsappOptIn = !!copia.ativo;
      if (copia.updatedAt > Number(p.updatedAt || 0)) p.updatedAt = copia.updatedAt;
      escreverCopia(copia);
      if (typeof saveState === "function") saveState();
      if (window.syncParticipantRecord) {
        try { syncParticipantRecord(p); } catch (e) {}
      }
      if (window.renderWhatsAppAlertButton) {
        try { renderWhatsAppAlertButton(); } catch (e) {}
      }
      if (window.portalRenderEscolhaNotificacao) {
        try { portalRenderEscolhaNotificacao(); } catch (e) {}
      }
      return true;
    }
    /* Restaura a copia da conta ao abrir/atualizar. So nao
       restaura se o cadastro da conta for mais novo que a
       copia (marcou/desmarcou em outro aparelho e entrou de
       novo): nesse caso quem manda e o servidor, na mescla. */
    window.portalSininhoRestaurar = function () {
      var p = pessoa(); if (!p) return false;
      var copia = lerCopia(p.id);
      if (!copia) return false;
      if (Number(copia.updatedAt || 0) < Number(p.updatedAt || 0)
          && Array.isArray(p.notificationFollows)) return false;
      return aplicarCopia(copia);
    };
    /* Mescla com o registro do servidor: o mais novo vence.
       Copia do aparelho mais nova: restaura e reenvia.
       Servidor mais novo: aplica aqui (inclusive CEO). */
    window.portalSininhoMesclar = function (linhas) {
      var p = pessoa(); if (!p || !Array.isArray(linhas)) return;
      var remoto = null;
      linhas.forEach(function (r) {
        var d = (r && r.data && typeof r.data === "object") ? r.data : r;
        if (!d || d._type !== "portal_whatsapp_alert") return;
        var chave = d.followerKey || String(d.id || "").replace(/^alert-/, "");
        if (chave !== "conta-" + p.id) return;
        if (!remoto || Number(d.updatedAt || 0) >= Number(remoto.updatedAt || 0))
          remoto = d;
      });
      var copia = lerCopia(p.id);
      if (remoto && Number(remoto.updatedAt || 0) > Number(copia && copia.updatedAt || 0)) {
        aplicarCopia({
          accountId: p.id,
          notificationFollows: Array.isArray(remoto.notificationFollows)
            ? remoto.notificationFollows : clonar(p.notificationFollows || []),
          alertTypes: Array.isArray(remoto.alertTypes)
            ? remoto.alertTypes : clonar(p.alertTypes || []),
          ativo: !!remoto.active,
          seguindoPortal: localStorage.getItem("PORTAL_BR367_FOLLOWING") === "1",
          updatedAt: Number(remoto.updatedAt || 0)
        });
      } else if (copia) {
        aplicarCopia(copia);
        if (!remoto || Number(copia.updatedAt || 0) > Number(remoto.updatedAt || 0))
          enviar(copia); /* servidor atrasado: manda a escolha nova */
      }
    };

    /* Todo envio do registro de alerta (topo, tipos, escolha)
       passa pela fila com a escolha mais nova e data
       crescente, carregando o sininho da conta junto. */
    if (supabaseOriginal && !window.__portalSininhoSupabase) {
      window.__portalSininhoSupabase = true;
      window.supabaseAds = function (method, body, query) {
        var ehAlerta = method === "POST" && body && body.data
          && body.data._type === "portal_whatsapp_alert";
        if (ehAlerta) {
          var p = pessoa();
          if (p && String(body.id || "") === "alert-conta-" + p.id) {
            var copia = fotoDaEscolha(p, agora());
            /* Desligar de verdade (sem nenhum sininho) continua
               desligado; com sininho marcado, ativo fica ligado. */
            copia.ativo = algumSino(p) || !!body.data.active;
            if (!algumSino(p) && body.data.active === false) copia.ativo = false;
            escreverCopia(copia);
            body = {
              id: body.id,
              data: Object.assign({}, body.data, {
                active: copia.ativo,
                alertTypes: copia.alertTypes,
                notificationFollows: copia.notificationFollows,
                updatedAt: copia.updatedAt
              })
            };
          }
          var envio = fila.then(function () {
            return supabaseOriginal(method, body, query);
          }).catch(function () { return null; });
          fila = envio;
          return envio;
        }
        var resposta = supabaseOriginal(method, body, query);
        if (method === "GET" && resposta && resposta.then) {
          resposta.then(function (linhas) {
            /* Depois que a pagina aplica o que veio do servidor,
               a mescla garante que o mais novo e que fica. */
            setTimeout(function () {
              try { window.portalSininhoMesclar(linhas); } catch (e) {}
            }, 120);
          }).catch(function () {});
        }
        return resposta;
      };
    }

    /* Marcar/desmarcar em qualquer lugar grava a copia. */
    ["portalToggleFollowBell", "portalUnfollowBell",
     "portalDesmarcarTodasNotificacoes", "portalSalvarEscopoNotificacao",
     "portalSaveAlertTypes", "toggleFollowPortal"].forEach(function (nome) {
      var original = window[nome];
      if (typeof original !== "function") return;
      window[nome] = function () {
        var r = original.apply(this, arguments);
        try { window.portalSininhoGuardar(); } catch (e) {}
        return r;
      };
    });

    /* Sininho do topo: desligar desmarca os sininhos junto
       (silencioso de verdade, e fica); ligar pelo modal marca
       a cidade tambem, pra Minha Conta mostrar o mesmo. */
    var topoOriginal = window.toggleWhatsAppAlert;
    if (typeof topoOriginal === "function") {
      window.toggleWhatsAppAlert = function () {
        var p = pessoa();
        if (p && algumSino(p)
            && localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") !== "1") {
          p.notificationFollows.forEach(function (f) { if (f) f.bell = false; });
          p.whatsappOptIn = false;
          try { localStorage.setItem("PORTAL_BR367_WHATSAPP_ALERT", "0"); } catch (e) {}
          if (typeof saveState === "function") saveState();
          window.portalSininhoGuardar();
          if (window.portalRenderEscolhaNotificacao) {
            try { portalRenderEscolhaNotificacao(); } catch (e) {}
          }
          showToast("Aviso na tela desligado.");
          return;
        }
        var antes = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
        var r = topoOriginal.apply(this, arguments);
        var depois = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
        if (p && antes && !depois) {
          (p.notificationFollows || []).forEach(function (f) { if (f) f.bell = false; });
          p.whatsappOptIn = false;
          if (typeof saveState === "function") saveState();
          if (window.portalRenderEscolhaNotificacao) {
            try { portalRenderEscolhaNotificacao(); } catch (e) {}
          }
        }
        try { window.portalSininhoGuardar(); } catch (e) {}
        return r;
      };
    }
    var confirmarOriginal = window.confirmWhatsAppAlert;
    if (typeof confirmarOriginal === "function") {
      window.confirmWhatsAppAlert = function () {
        var r = confirmarOriginal.apply(this, arguments);
        var p = pessoa();
        if (p && localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1"
            && !algumSino(p)) {
          var cidade = p.city || (typeof state !== "undefined" ? state.selectedCity : "");
          p.notificationFollows = Array.isArray(p.notificationFollows)
            ? p.notificationFollows : [];
          var existe = p.notificationFollows.find(function (f) {
            return f && f.kind === "cidade" && f.id === cidade;
          });
          if (existe) existe.bell = true;
          else p.notificationFollows.push({
            kind: "cidade", id: cidade, name: cidade,
            bell: true, since: Date.now()
          });
          if (typeof saveState === "function") saveState();
          if (window.portalRenderEscolhaNotificacao) {
            try { portalRenderEscolhaNotificacao(); } catch (e) {}
          }
        }
        try { window.portalSininhoGuardar(); } catch (e) {}
        return r;
      };
    }

    /* Topo mostra a escolha guardada da conta, nao um valor
       solto que outra conta ou registro velho deixou. */
    var renderOriginal = window.renderWhatsAppAlertButton;
    if (typeof renderOriginal === "function") {
      window.renderWhatsAppAlertButton = function () {
        var r = renderOriginal.apply(this, arguments);
        var btn = document.getElementById("whatsapp-alert-btn");
        var p = pessoa();
        if (btn && p) {
          var copia = lerCopia(p.id);
          var ativo = algumSino(p) || !!(copia && copia.ativo);
          btn.textContent = "🔔"; /* TOPO-PRINT-20-12 */
          btn.classList.toggle("is-active", ativo);
          btn.setAttribute("aria-pressed", ativo ? "true" : "false");
        }
        return r;
      };
    }

    /* Ao abrir/atualizar: restaura ja, e confere de novo nos
       primeiros segundos (login troca a copia da conta e o
       servidor responde depois). Sem loop: so reaplica se a
       copia for a escolha mais nova conhecida. */
    try { window.portalSininhoRestaurar(); } catch (e) {}
    var conferencias = 0;
    var relogio = setInterval(function () {
      conferencias++;
      try {
        var p = pessoa();
        if (p) {
          var copia = lerCopia(p.id);
          if (copia && Number(copia.updatedAt || 0) >= Number(p.updatedAt || 0)) {
            var esperado = algumSino(p) || copia.ativo;
            var noTopo = localStorage.getItem("PORTAL_BR367_WHATSAPP_ALERT") === "1";
            if (esperado !== noTopo
                || JSON.stringify(p.notificationFollows || [])
                   !== JSON.stringify(copia.notificationFollows || []))
              aplicarCopia(copia);
          }
        }
      } catch (e) {}
      if (conferencias >= 20) clearInterval(relogio);
    }, 1000);
  })();
  