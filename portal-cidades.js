/* Conheca 55 cidades: carrega sob demanda (idle/perto da secao). */
window.CITY_PAGES_DATA_LAZY = {
  /* Turmalina: conteúdo atual preservado na seção legada. */
  "Turmalina-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Turmalina_(Minas_Gerais)", legacySectionId: "conheca-turmalina", blocks: {} },
  /* CHAPADA-CREDITO-MAURICIO-20-12: a pedido da Adellia, credito das fotos
     de Chapada e Maurício Costa (uso autorizado). */
  /* CHAPADA-HISTORIA-20-12 + CHAPADA-FOTOS-20-12: Adellia
     mandou link Blog Mauricio Costa e confirmou 20/12 que ele
     autorizou usar as imagens. Galeria lateral com credito. */
  "Chapada do Norte-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Chapada_do_Norte", blocks: {
    apresentacao: "Chapada do Norte fica no Médio Jequitinhonha. A cidade nasceu do ouro, guarda igrejas e casarões antigos, comunidades quilombolas, artesanato conhecido e a Festa de Nossa Senhora do Rosário dos Homens Pretos.",
    historia: [
      { titulo: "Começo em 1728", texto: "Moradores dos povoados de Paiol e Itaipava se mudaram para perto do Rio Capivari depois da descoberta de ouro. Nasceu ali o Arraial de Santa Cruz, começo da Chapada do Norte de hoje." },
      { titulo: "Tempo do ouro", texto: "Em 1850 o lugar passou a se chamar Santa Cruz da Chapada. Lavras como Morro do Pilão, Córrego da Misericórdia, Gravatá/Quebra Bateia e Batatal tiraram muito ouro da terra." },
      { titulo: "Distrito de Minas Novas", texto: "Em 1911, Santa Cruz da Chapada virou distrito de Minas Novas. Em 1920 o distrito tinha cerca de 9.187 moradores." },
      { titulo: "Cidade em 1963", texto: "A emancipação veio pela Lei nº 2.764, de 30 de dezembro de 1962. Chapada do Norte foi instalada em 1º de março de 1963, com Affonso Pimenta Figueiredo como primeiro governante, chamado de intendente." },
      { titulo: "A cidade hoje", texto: "Tinha 10.337 moradores no Censo de 2022, mais da metade morando na zona rural. Quem nasce aqui é chapadense. O município tem cerca de 14 comunidades quilombolas e faz divisa com Minas Novas, Berilo, Francisco Badaró, Jenipapo de Minas, José Gonçalves de Minas, Leme do Prado e Novo Cruzeiro." },
      { titulo: "Fonte", texto: "Resumo feito pelo Portal a partir do texto de Fabiane Cinara Vissotto e Edinaldo Aparecido Soares, publicado no Blog Maurício Costa: mauricioapcosta.blogspot.com/2015/02/chapada-do-norte-52-anos-de-emancipacao.html — as fotos da galeria são de Maurício Costa, com uso autorizado por ele. Morador também pode mandar foto pelo botão Enviar foto e escrever." }
    ],
    cultura: [
      { titulo: "Festa do Rosário dos Homens Pretos", texto: "Festa tradicional da cidade. Em 8 de maio de 2013 recebeu do IEPHA-MG o título de Patrimônio Imaterial Cultural de Minas Gerais, primeira celebração do estado a receber esse título, segundo a fonte." },
      { titulo: "Igrejas, casarões e artesanato", texto: "A cidade guarda patrimônio antigo nas igrejas e nos casarões, grupos folclóricos, danças e cantorias, comunidades remanescentes de quilombo, comida típica e artesanato reconhecido no Brasil todo." }
    ],
    distritos: ["Cachoeira do Norte", "Granjas do Norte", "Santa Rita do Araçuaí", "São Sebastião da Boa Vista"],
    galeria: [
      { url: "chapada-igreja-avenida.jpg", descricao: "Igreja e avenida de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-vista-cidade.jpg", descricao: "Vista de Chapada do Norte entre os morros", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-prefeitura.jpg", descricao: "Prefeitura Municipal de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-casaroes-rua.jpg", descricao: "Casarões antigos numa rua de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-rua-antiga.jpg", descricao: "Rua de pedra e casas antigas de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-praca-verde.jpg", descricao: "Praça verde de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-jardim.jpg", descricao: "Jardim e casas de Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-rua-palmeira.jpg", descricao: "Rua larga com palmeira em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-praca-arvore.jpg", descricao: "Praça com árvore grande em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-capela-bom-jesus.jpg", descricao: "Capela do Senhor Bom Jesus em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-rua-francisco-assis-costa.jpg", descricao: "Rua Francisco de Assis Costa em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-biblioteca-corina-badaro.jpg", descricao: "Biblioteca Municipal Mestra Corina Badaró em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" },
      { url: "chapada-capela-saude.jpg", descricao: "Capela da Saúde em Chapada do Norte", credito: "Maurício Costa (uso autorizado)" }
    ]
  } },
  /* MINAS-NOVAS-SUELEN-20-12 + MINAS-NOVAS-SUELEN2-20-12:
     respostas do questionario do Portal, creditos para
     Suelen A mineira, a pedido da Adellia. */
  "Minas Novas-MG": { status: "revisao", updatedAt: "21/12/2026", credito: "Suelen A mineira", fonteWiki: "https://pt.wikipedia.org/wiki/Minas_Novas", blocks: {
    apresentacao: "Minas Novas nasceu no tempo do ouro. A cidade guarda igrejas históricas, o centro antigo, festas tradicionais e um povo acolhedor — orgulho de quem mora aqui.",
    destaque: "Pra quem visita pela primeira vez: conheça a Barragem das Almas, passeie pelo centro histórico e coma um arroz com pequi.",
    historia: [
      { titulo: "Antes da cidade", texto: "Antes dos portugueses, a região era morada de povos indígenas, entre eles os macunis, perto do Rio Fanado." },
      { titulo: "Começo em 1727", texto: "A cidade começou em 1727, quando acharam ouro perto do Rio Fanado. Primeiro era o Arraial de São Pedro do Fanado." },
      { titulo: "Vila em 1730", texto: "Em 2 de outubro de 1730 o arraial virou vila, com o nome de Vila de Nossa Senhora do Bom Sucesso das Minas do Fanado." },
      { titulo: "Nome Minas Novas em 1840", texto: "Em 9 de março de 1840 a vila virou cidade, com o nome de Cidade de Minas Novas, por causa das minas novas de ouro da região." },
      { titulo: "Disputa de Minas e Bahia", texto: "No tempo da colônia, Minas e Bahia disputavam quem mandava na vila, por causa do ouro e dos caminhos de comércio. Em 1757 ela ficou ligada à Comarca do Serro." },
      { titulo: "Algodão, gado e comércio", texto: "Quando o ouro diminuiu, a cidade viveu do algodão, da criação de animais e do comércio com a Bahia e com o Rio de Janeiro." },
      { titulo: "Comarca e projeto de província", texto: "Em 1833 Minas Novas virou sede da Comarca do Rio Jequitinhonha. No século XIX chegou a ser pensado criar uma província nova com capital aqui, mas o projeto não foi aprovado." },
      { titulo: "Cidade-mãe do Vale", texto: "O território antigo era enorme: daqui saíram cidades como Turmalina, Berilo, Chapada do Norte, Francisco Badaró e Leme do Prado. Por isso muita gente chama Minas Novas de cidade-mãe do Vale." },
      { titulo: "Comunidades quilombolas", texto: "Na zona rural ficam comunidades quilombolas como Macuco, Pinheiro e Mata Dois, com história, festa do Rosário e agricultura familiar." },
      { titulo: "A cidade hoje", texto: "Minas Novas fica no Médio Jequitinhonha, a 548 km de Belo Horizonte, e tinha 24.405 moradores no Censo de 2022. Quem nasce aqui é minas-novense. Faz divisa com Capelinha, Chapada do Norte, Leme do Prado, Novo Cruzeiro, Setubinha e Turmalina." }
    ],
    cultura: [
      { titulo: "Festa de Nossa Senhora do Rosário dos Homens Pretos", texto: "Festa tradicional em junho, com congado e tambores." },
      { titulo: "Carnaval bom D+", texto: "Festa da cidade citada por quem respondeu ao questionário do Portal." },
      { titulo: "Comidas típicas", texto: "Arroz com pequi, queijo bola e requeijão moreno." },
      { titulo: "Artesanato em barro", texto: "Artesãos de cerâmica em barro, como os da comunidade de Coqueiro Campo." }
    ],
    distritos: [
      "Baixa Quente",
      "Cruzinha",
      "Lagoa Grande de Minas Novas",
      "Ribeirão da Folha"
    ],
    pontos: [
      "Sobradão",
      "Igreja do Rosário",
      "Igreja do Amparo",
      "Igreja de São Francisco",
      "Capela de São José",
      "Mercado Municipal",
      "Barragem das Almas",
      "Rio Fanado",
      "Centro histórico, com as igrejas antigas e o Sobradão",
      "Praça da Gruta"
    ],
    galeria: [
      { url: "/velocidade-img-02.jpg", descricao: "Sobradão, casarão histórico de Minas Novas", credito: "Sérgio Mourão, CC BY-SA 4.0, via Wikimedia Commons" },
      { url: "/velocidade-img-03.jpg", descricao: "Igreja do Rosário dos Homens Pretos de Minas Novas", credito: "João André Mendes Santos, CC BY-SA 4.0, via Wikimedia Commons" }
    ],
    bairros: ["Centro", "Vila Cemig", "Saudade", "Padre Emiliano"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Doutor Agostinho da Silva Silveira, Presidente Costa e Silva, Coronel João André, CESEC Professora Maria Geralda Silva Santos, de Lagoa Grande, de Ribeirão da Folha, de Ribeirão dos Santos e de Indaia.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Gabriela Leite Araújo, Coronel José Bento Nogueira, CEMEI Professora Marilene Ferreira Sena Pires, Proinfância Professora Neusa Sena Costa, Maria Soares dos Santos e São Vicente de Paula. A cidade tem muitas outras escolas na zona rural.", fonte: "Censo Escolar do Inep" }
    ],
    curiosidades: [
      { titulo: "Capela de São José", texto: "É construída em estilo octogonal, algo raro no Brasil." }
    ]
  } },
  /* JEQUITINHONHA-WIKI-21-12: resumo proprio da Wikipedia a
     pedido da Adellia, com bairros e escolas (Inep). */
  "Jequitinhonha-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Jequitinhonha", blocks: {
    apresentacao: "Jequitinhonha fica na beira do Rio Jequitinhonha, no Baixo Jequitinhonha. O nome, de origem indígena, quer dizer rio largo e cheio de peixes.",
    historia: [
      { titulo: "Começo em 1811", texto: "A cidade começou em 29 de setembro de 1811, com o nome de Sétima Divisão Militar de São Miguel, pra proteger o rio, onde se achava que tinha diamante." },
      { titulo: "Nome Jequitinhonha", texto: "Depois virou Freguesia de São Miguel, Vila de Jequitinhonha e, por fim, Jequitinhonha." },
      { titulo: "Primeiros moradores", texto: "Antes da cidade, a região era morada dos índios maxacalis, nas povoações de Aldeias e Faranchos." },
      { titulo: "Casarões antigos", texto: "O centro guarda casas antigas do começo do século XX, dos tempos fortes do comércio na beira do rio." },
      { titulo: "A cidade hoje", texto: "Tinha 24.007 moradores no Censo de 2022 e fica a 690 km de Belo Horizonte. Quem nasce aqui é jequitinhonhense. Faz divisa com Medina, Itaobim, Pedra Azul, Almenara, Rubim, Joaíma, Felisburgo e Ponto dos Volantes." },
      { titulo: "Trabalho e roça", texto: "Vive do gado, da banana, do comércio e da roça, com coco, manga e cachaça também." },
      { titulo: "Natureza", texto: "Perto do povoado do Caju tem um sítio com pinturas antigas na pedra. Grande parte da mata do município faz parte da Reserva Biológica da Mata Escura." }
    ],
    cultura: [
      { titulo: "Carnaval e feira", texto: "O carnaval é famoso e enche a cidade. A feira livre acontece na quarta, na sexta e no sábado, com produtos da roça e artesanato de barro." },
      { titulo: "Festas juninas e aniversário", texto: "As festas juninas e o aniversário da cidade também juntam muita gente." }
    ],
    bairros: ["Vaticano", "Centro", "Alvorada", "Santa Luzia", "São José", "Montes Claros", "Unicampo"],
    distritos: ["Guaranilândia", "São Pedro do Jequitinhonha", "Caju"],
    educacao: [
      { titulo: "Escolas do estado", texto: "São Miguel, Coronel Ramiro Pereira, Doutor Henrique Heitmann, Prefeito Epaminondas Ramos, CESEC Zemaria do Norte, Coronel João da Cunha (Guaranilândia) e Professor Manuel do Norte (Estiva).", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Dr. Antônio Lucena Peixoto, Centro de Educação Infantil Cândida Pereira Botelho, Pem Alvorada, Pem Antonieta Bias Fortes, Pem Santa Luzia e Ministro Clóvis Salgado. Tem outras na zona rural e nos distritos.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Igreja Matriz de São Miguel e Almas", "Praça Virgem da Lapa (Praça da Matriz)", "Praça da Bandeira (Unicampo)", "Praça do Alvorada", "Rio Jequitinhonha", "Feira livre (quarta, sexta e sábado)"],
    galeria: [
      { url: "/velocidade-img-04.jpg", descricao: "Igreja Matriz de São Miguel e Almas de Jequitinhonha", credito: "Túllio F, CC BY-SA 4.0, via Wikimedia Commons" }
    ]
  } }
,
  /* ALMENARA-WIKI-21-12: todas as informacoes uteis da pagina,
     reescritas, a pedido da Adellia. */
  "Almenara-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Almenara", blocks: {
    apresentacao: "Almenara fica na beira do Rio Jequitinhonha e é uma das cidades maiores do Vale. O nome vem do árabe e quer dizer o farol.",
    historia: [
      { titulo: "Expedições antigas", texto: "Exploradores passaram pelo Vale já em 1553 e 1573, procurando pedras e metais preciosos. Depois a região ficou esquecida quando acharam ouro em Vila Rica." },
      { titulo: "Vigia e São João do Vigia", texto: "O lugar nasceu como distrito chamado Vigia, em 1887, ligado a Araçuaí. Em 1914 passou a se chamar São João do Vigia." },
      { titulo: "Município em 1938, nome Almenara em 1943", texto: "Virou município em janeiro de 1938, ainda com o nome de Vigia. Em 1943 ganhou o nome de Almenara." },
      { titulo: "Praia da Saudade", texto: "Por muito tempo Almenara teve uma praia de rio famosa, a Praia da Saudade. A poluição do rio, do garimpo de ouro com mercúrio, fez a praia diminuir." },
      { titulo: "Tempos fortes e virada", texto: "A cidade viveu tempos fortes entre 1975 e 1995, depois passou por anos difíceis. Hoje vem se levantando com comércio, lojas e educação." },
      { titulo: "A cidade hoje", texto: "Tinha 40.364 moradores no Censo de 2022 e fica a 744 km de Belo Horizonte. Quem nasce aqui é almenarense. Faz divisa com Bandeira, Divisópolis, Jacinto, Jequitinhonha, Rubim e Pedra Azul." },
      { titulo: "Trabalho", texto: "Vive do gado, do artesanato, do comércio e dos serviços. É polo de educação do Médio e Baixo Jequitinhonha, com o Instituto Federal (IFNMG) e faculdades." }
    ],
    cultura: [
      { titulo: "Livros e música", texto: "A cidade tem escritores e artistas conhecidos no Vale, como a cantora e escritora Déa Trancoso, e coletâneas de poemas e contos de gente da terra." }
    ],
    bairros: ["Centro", "Cidade Nova", "São Pedro", "Santo Antônio", "Pedro Gomes", "São Francisco", "Planalto", "Tereza Cristina"],
    distritos: ["Pedra Grande"],
    educacao: [
      { titulo: "Escolas da prefeitura (principais)", texto: "Corina Ferraz de Brito (CAIC), Lindaura Gil, Monteiro Lobato e Tinah Ripalta de Menezes, entre outras.", fonte: "Wikipédia e Censo Escolar do Inep" },
      { titulo: "Escolas do estado", texto: "Conde Afonso Celso, Tancredo Neves, Joel Mares, Laudelina Dias Lacerda e Joviano Naves.", fonte: "Wikipédia" },
      { titulo: "Estudo depois da escola", texto: "Instituto Federal do Norte de Minas (IFNMG) - Campus Almenara, Faculdade de Almenara (Alfa), Doctum, Unopar, Unip e Unimontes.", fonte: "Wikipédia" }
    ],
    pontos: ["Catedral de São João Batista", "Ponte Caio Olindo de Miranda", "Memorial Cultural Wilson da Cunha Benevides", "Rio Jequitinhonha"],
    galeria: [
      { url: "/velocidade-img-05.jpg", descricao: "Catedral de São João Batista de Almenara", credito: "Túllio F, CC BY-SA 4.0, via Wikimedia Commons" },
      { url: "/velocidade-img-06.jpg", descricao: "Ponte sobre o Rio Jequitinhonha em Almenara", credito: "Miguel-Ruas, CC BY-SA 3.0, via Wikimedia Commons" }
    ]
  } },
  /* ANGELANDIA-WIKI-21-12: todas as informacoes uteis da pagina,
     reescritas, a pedido da Adellia. Sem foto de monumento com
     licenca livre no Commons em 21/12 (so brasao). */
  "Angelândia-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Angel%C3%A2ndia", blocks: {
    apresentacao: "Angelândia é uma cidade nova e pequena do Vale, perto de Capelinha. Antes se chamava Vila dos Anjos.",
    historia: [
      { titulo: "Vila dos Anjos em 1976", texto: "O lugar nasceu como distrito de Capelinha em 13 de maio de 1976, com o nome de Vila dos Anjos." },
      { titulo: "Cidade em 1995", texto: "Virou município em 21 de dezembro de 1995, já com o nome de Angelândia, e foi instalada em 1º de janeiro de 1997." },
      { titulo: "A cidade hoje", texto: "Tinha 7.718 moradores no Censo de 2022 e fica a 443 km de Belo Horizonte. Quem nasce aqui é angelandense. Faz divisa com Água Boa, Capelinha, Malacacheta e Setubinha." },
      { titulo: "Terra e clima", texto: "Fica a 800 metros de altura, com clima tropical: quente, com chuva mais no verão." }
    ],
    bairros: ["Centro", "Vila Nova", "Bela Vista"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Augusto Barbosa e Iveta Gomes Santana, as duas no Centro.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura", texto: "Escola Leonigton Duarte Ribeiro (Vila Nova), Centro Municipal de Educação Infantil João Batista (Bela Vista) e Escola Municipal Santo Antônio dos Moreiras, na zona rural.", fonte: "Censo Escolar do Inep" }
    ]
  } },
  /* ARACUAI-WIKI-21-12: todas as informacoes uteis da pagina,
     reescritas, a pedido da Adellia. */
  "Araçuaí-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Ara%C3%A7ua%C3%AD", blocks: {
    apresentacao: "Araçuaí fica no Médio Jequitinhonha e a BR-367 corta a cidade. O nome, da língua tupi, quer dizer rio das araçoias.",
    historia: [
      { titulo: "Antes da cidade", texto: "Antes dos forasteiros, a região era morada dos índios tocoiós e botocudos. Por volta de 1830 tinha um povoado na beira dos rios Araçuaí e Jequitinhonha, onde hoje fica o distrito de Itira." },
      { titulo: "Arraial do Calhau", texto: "O povoado novo, na Fazenda Boa Vista da Barra do Calhau, virou ponto de parada de canoeiros e viajantes e ganhou o nome de Calhau, pelas pedras lisas e redondas da região." },
      { titulo: "Distrito em 1850, cidade em 1871", texto: "Em 1º de junho de 1850 virou distrito de Minas Novas. Em 21 de setembro de 1871 virou município, com o nome de Arassuaí, que em 1948 passou a ser escrito Araçuaí." },
      { titulo: "Tempo do trem", texto: "Em 1942 chegou a Estrada de Ferro Bahia e Minas, ligando Araçuaí a Caravelas, na Bahia. O trem ajudou muito a cidade, mas a ferrovia acabou nos anos 1960." },
      { titulo: "Cidades que saíram daqui", texto: "Do território antigo de Araçuaí saíram Itaobim, Comercinho, Medina, Novo Cruzeiro, Itinga e Virgem da Lapa." },
      { titulo: "A cidade hoje", texto: "Tinha 34.297 moradores no Censo de 2022 e fica a 678 km de Belo Horizonte. Quem nasce aqui é araçuaiense. É a quarta cidade mais populosa do Vale. Faz divisa com Caraí, Coronel Murta, Francisco Badaró, Itinga, Jenipapo de Minas, Novo Cruzeiro, Padre Paraíso, Ponto dos Volantes e Virgem da Lapa." },
      { titulo: "Trabalho", texto: "Vive da mineração, do comércio e dos serviços. No tempo antigo, do gado, da roça e do artesanato de ferro, cerâmica e couro." },
      { titulo: "Calor recorde", texto: "O clima é quente e seco. Em 19 de novembro de 2023 fez 44,8 graus aqui: foi o recorde de calor do Brasil medido pelo INMET, e Araçuaí ficou conhecida como a cidade mais quente do país." }
    ],
    natureza: [
      { titulo: "Rios", texto: "Os rios principais são o Araçuaí, que passa pela cidade, o Jequitinhonha, o Gravatá e o Piauí. O Rio Araçuaí encontra o Jequitinhonha no distrito de Itira." }
    ],
    bairros: ["Centro", "Esplanada", "São Geraldo", "Nova Esperança", "Grã-Bretanha", "Santa Tereza", "Vila Magnólia", "Corredor"],
    distritos: ["Engenheiro Schnoor", "Itira"],
    educacao: [
      { titulo: "Escolas do estado (principais)", texto: "Frei Rogato, Arthur Berganholi, Dom José de Haas, Industrial São José, Isaltina Cajubi Fulgêncio, José dos Santos Neiva, Professor Leopoldo Pereira, Hilário Pinheiro Jardim, Professora Aparecida Dutra e Terezinha Gonçalves dos Santos, entre outras na zona rural.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Brincando e Aprendendo II, Pem Brincando e Aprendendo, Centro Solidário Maria Emília Vieira de Carvalho, CMEI Professor Sérgio Antônio do Nascimento, José Gonçalves Soares, CESU de Araçuaí e Manoel Fulgêncio. Tem muitas outras nas comunidades rurais.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Centro histórico, com casarões e igrejas antigas", "Catedral Santuário de São José", "Portal de entrada da cidade, com a arara vermelha", "Rio Araçuaí", "BR-367 cortando a cidade"],
    galeria: [
      { url: "/velocidade-img-07.jpg", descricao: "Portal de entrada de Araçuaí, com a arara vermelha", credito: "Andrevruas, CC BY-SA 4.0, via Wikimedia Commons" }
    ]
  } },
  /* ARICANDUVA-WIKI-21-12: pagina curta, completado so com fonte
     confirmada, a pedido da Adellia. */
  "Aricanduva-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Aricanduva", blocks: {
    apresentacao: "Aricanduva é uma cidade nova e pequena do Vale, cercada de serras, com a Igreja Matriz de Nossa Senhora do Livramento na Praça da Matriz.",
    historia: [
      { titulo: "Cidade em 1995", texto: "Aricanduva virou município em 21 de dezembro de 1995, no mesmo dia em que várias cidades novas do Vale nasceram." },
      { titulo: "A cidade hoje", texto: "Tinha 4.719 moradores no Censo de 2022 e fica a 419 km de Belo Horizonte. Faz divisa com Capelinha, Itamarandiba e São Sebastião do Maranhão." },
      { titulo: "Serras ao redor", texto: "A cidade fica cercada pelas serras da região, que fazem parte da paisagem de quem chega e de quem mora aqui." }
    ],
    bairros: ["Centro", "Alvorada"],
    educacao: [
      { titulo: "Escola do estado", texto: "Teodomiro Caldeira Leão, na Praça da Matriz, no Centro. É a maior escola da cidade.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura", texto: "Núcleo Mestra Amélia Andrade Câmara, Centro Educacional Lar Doce Lar e Pem Branca de Neve, no bairro Alvorada, e as escolas Alberto Fernandes (comunidade Ouro Fino) e Gumercinda Campos (comunidade Quebrabó), na zona rural.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Igreja Matriz de Nossa Senhora do Livramento", "Praça da Matriz", "Rotatória principal da cidade", "Serras ao redor da cidade"],
    galeria: [
      { url: "/velocidade-img-08.jpg", descricao: "Igreja Matriz de Nossa Senhora do Livramento de Aricanduva", credito: "Kanzyo Oliveira, CC BY 3.0, via Wikimedia Commons" },
      { url: "/velocidade-img-09.jpg", descricao: "Rotatória principal de Aricanduva", credito: "Kanzyo Oliveira, CC BY 3.0, via Wikimedia Commons" }
    ]
  } },
  /* CACHOEIRA-PAJEU-WIKI-21-12 + AGUA-BOA-WIKI-21-12 +
     CAPELINHA-WIKI-21-12: todas as informacoes uteis reescritas,
     a pedido da Adellia. Agua Boa e Angelandia sem foto de
     monumento com licenca livre no Commons em 21/12. */
  "Cachoeira de Pajeú-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Cachoeira_de_Paje%C3%BA", blocks: {
    apresentacao: "Cachoeira de Pajeú fica no Baixo Jequitinhonha, perto das rodovias BR-116 e BR-251. A padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "Começo na Fazenda Pajahú", texto: "A cidade começou nos anos 1860, na Fazenda Pajahú. Em 1863, Ciríaco Xavier da Cruz doou o terreno pra construir a capela de Nossa Senhora da Conceição, e o povoado nasceu em volta dela." },
      { titulo: "André Fernandes", texto: "Antes o lugar se chamava André Fernandes e era distrito de Pedra Azul." },
      { titulo: "Cidade em 1963, nome atual em 1989", texto: "Virou município em 30 de agosto de 1963. O nome Cachoeira de Pajeú veio em 1989." },
      { titulo: "A cidade hoje", texto: "Tinha 9.110 moradores no Censo de 2022 e fica a 720 km de Belo Horizonte. Faz divisa com Águas Vermelhas, Medina, Pedra Azul e Santa Cruz de Salinas." },
      { titulo: "Clima e estradas", texto: "O clima é quente e seco. As rodovias BR-116 e BR-251 passam perto e ligam a cidade com a região." }
    ],
    bairros: ["Centro", "Deraldo Dantas"],
    distritos: ["Águas Altas", "Tancredo Neves (Cariri)"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Barão do Rio Branco (Centro), do Povoado de Águas Altas e do Cariri (povoado Presidente Tancredo Neves).", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Vital Brasil, Gilberto Goulart (Águas Altas), Castelo Branco (povoado Macela), Pem Tio Patinhas e Pem Hermínia Brito. Tem outras na zona rural.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Igreja de Nossa Senhora da Conceição, a padroeira", "Entrada da cidade"],
    galeria: [
      { url: "/velocidade-img-10.jpg", descricao: "Entrada de Cachoeira de Pajeú", credito: "Sagiug, CC BY-SA 4.0, via Wikimedia Commons" }
    ]
  } },
  "Água Boa-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/%C3%81gua_Boa_(Minas_Gerais)", blocks: {
    apresentacao: "Água Boa fica na beira do ribeirão Água Boa, entre Capelinha e Malacacheta. Cidade de roça, rio e festa de padroeiro.",
    historia: [
      { titulo: "Índios aranans", texto: "Antes da cidade, a região era morada dos índios aranans." },
      { titulo: "Primeiros moradores e capela", texto: "Os primeiros moradores chegaram em 1832. Em 1835 foi levantada a capela, e em 1855 o povoado já existia na beira do ribeirão Água Boa." },
      { titulo: "Distrito de Minas Novas e de Capelinha", texto: "Em 1877 virou distrito de Minas Novas. Depois passou a ser distrito de Capelinha." },
      { titulo: "Cidade em 1953", texto: "Virou município em 12 de dezembro de 1953 e foi instalada em 1º de janeiro de 1954." },
      { titulo: "A cidade hoje", texto: "Tinha 12.589 moradores no Censo de 2022 e fica a 388 km de Belo Horizonte. Faz divisa com Angelândia, Capelinha, Malacacheta e outras cidades da região." },
      { titulo: "Rios", texto: "Os rios da região são o Surubim e o Urupuca, além do ribeirão Água Boa, que deu nome à cidade." }
    ],
    bairros: ["Centro", "Curumim"],
    distritos: ["Catequeses", "Novo Bonfim", "Palmeira de Resplendor"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Doutor Alfredo Sá, Adão Marques das Aleluias e Professor Joaquim Pimenta de Araújo, no Centro; de Resplendor, em Palmeira de Resplendor; Laureano Teixeira de Souza, no povoado de Graminha; Modesto Alves Barroso e José Bonifácio Santana, na zona rural.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Pem Professora Geralda Magela Reis, Instituição Meninos de Jesus (bairro Curumim) e São José do Surubi. Tem muitas outras nas comunidades rurais.", fonte: "Censo Escolar do Inep" }
    ]
  } },
  "Capelinha-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Capelinha", blocks: {
    apresentacao: "Capelinha é uma das cidades maiores do Alto Jequitinhonha, alta e fria, terra do café e do eucalipto. O nome vem da capelinha onde a cidade nasceu.",
    historia: [
      { titulo: "Começo em 1812, na capelinha", texto: "A povoação começou em 1812, em volta da capela de Nossa Senhora da Graça, levantada por Feliciano Luiz Pego. Da capelinha veio o nome da cidade." },
      { titulo: "Cidade em 1913", texto: "Capelinha virou município em 24 de fevereiro de 1913 e cresceu como centro de comércio e serviços da região." },
      { titulo: "Cidade alta e fria", texto: "Fica entre 900 e 1.200 metros de altura. No inverno faz frio de verdade, com geada, diferente da maior parte do Vale." },
      { titulo: "A cidade hoje", texto: "Tinha 39.626 moradores no Censo de 2022 e fica a 427 km de Belo Horizonte. Faz divisa com Turmalina, Minas Novas, Setubinha, Veredinha, Angelândia, Água Boa, Itamarandiba e outras." },
      { titulo: "Trabalho", texto: "Vive do café, do eucalipto, do comércio e dos serviços. Tem o Instituto Federal (IFNMG) com cursos pra juventude da região." }
    ],
    cultura: [
      { titulo: "Festa do Capelinhense Ausente", texto: "Festa tradicional que traz de volta quem saiu da cidade pra morar fora, com shows e encontro das famílias." }
    ],
    bairros: ["Centro", "Piedade", "Aparecida", "Acácias", "Maria Lúcia", "Vista Alegre", "Jardim Aeroporto", "Jardim Imperial", "Água Santa", "Vila Operária"],
    educacao: [
      { titulo: "Escolas do estado (principais)", texto: "Doutor Juscelino Barbosa, Coronel Coelho e Professor Antônio Lago, no Centro; Rosarinha Pimentinha, no bairro Piedade, a maior da cidade; Professora Geralda Otoni Barbosa, Professora Hermínia Eponina da Silva, Domingos Pimenta de Figueiredo e CESEC de Capelinha, entre outras.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Doutor Fabiano Otoni Vieira, Professora Luiza de Marilac Barbosa Pimenta, Professora Marta Neves e os CMEIs Lar dos Pequeninos, Palmeirinha, Tia Ninha e Tia Toninha. Tem muitas outras na zona rural.", fonte: "Censo Escolar do Inep" },
      { titulo: "Estudo depois da escola", texto: "Instituto Federal do Norte de Minas (IFNMG) - Campus Capelinha.", fonte: "Wikipédia" }
    ],
    pontos: ["Mirante do Vila Operária", "Espaço Monumento", "Igreja Matriz de Nossa Senhora da Graça", "Vista da cidade do alto"],
    galeria: [
      { url: "/velocidade-img-11.jpg", descricao: "Vista parcial de Capelinha", credito: "Kanzyo Oliveira, CC BY-SA 3.0, via Wikimedia Commons" }
    ]
  } },
  /* CARAI-WIKI-21-12: todas as informacoes uteis reescritas,
     a pedido da Adellia. */
  /* CATUJI-21-12: Adellia mandou o link da Wikipedia de Catuji.
     Resumo em palavras do Portal, fonte creditada na tela
     (fonteWiki). Sem foto: nenhuma com licenca livre confirmada. */
  "Catuji-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Catuji", blocks: {
    apresentacao: "Catuji fica no Vale do Mucuri, na beira da BR-116. Nasceu do garimpo de pedras preciosas, tem cachoeiras e formações de pedra diferentes, e o padroeiro é São Miguel Arcanjo.",
    historia: [
      { titulo: "Começo no garimpo", texto: "A origem da cidade é ligada ao garimpo, e o fundador lembrado é Jovelino Maciel. No começo o lugar se chamava Três Barras, por causa dos três rios pequenos da região." },
      { titulo: "Distrito em 1953", texto: "Em 12 de dezembro de 1953 virou distrito com o nome de Catugi, ligado a Novo Cruzeiro. Em 1962 o distrito passou para o município de Itaipé." },
      { titulo: "Cidade em 1993", texto: "A emancipação veio pela Lei estadual nº 10.704, de 27 de abril de 1992, que também acertou a escrita do nome para Catuji. A cidade foi instalada em 1º de janeiro de 1993, separada de Itaipé." },
      { titulo: "O nome Catuji", texto: "O nome vem da língua tupi, catú-g-y, que quer dizer rio bom ou água boa." },
      { titulo: "A cidade hoje", texto: "Tinha 7.030 moradores no Censo de 2022. Quem nasce aqui é catujiense. Fica na BR-116, a 72 km de Teófilo Otoni e a cerca de 514 km de Belo Horizonte, a 625 metros de altura. Faz divisa com Caraí, Itaipé, Teófilo Otoni, Novo Oriente de Minas e Padre Paraíso." },
      { titulo: "Trabalho", texto: "Vive dos serviços, das pequenas indústrias e da roça. Na beira da BR-116 tem barracas vendendo pedras preciosas e semipreciosas, marca antiga da terra do garimpo. A região turística é a das Pedras Preciosas." }
    ],
    cultura: [
      { titulo: "São Miguel Arcanjo", texto: "São Miguel Arcanjo é o padroeiro da cidade, e a igreja matriz leva o nome dele." }
    ],
    natureza: [
      { titulo: "Cachoeiras e pedras", texto: "A cidade tem várias cachoeiras e formações de pedra bem diferentes. As mais conhecidas são a Pedra do Chifre e a Pedra de Santa Rosa." }
    ],
    pontos: ["Igreja Matriz de São Miguel Arcanjo", "Barracas de pedras preciosas na BR-116", "Pedra do Chifre e Pedra de Santa Rosa", "Cachoeiras da zona rural"]
  } },

  /* CIDADES-WIKI-21-12: resumos proprios Wikipedia/IBGE, fonte
     creditada na tela. Foto so Diamantina (CC BY-SA 4.0 ja no Portal). */
  "Comercinho-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Comercinho", blocks: {
    apresentacao: "Comercinho fica no Vale do Jequitinhonha e nasceu de uma vendinha. É conhecida como Terra da Cachaça, pela aguardente artesanal feita na cidade, e a padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "A vendinha do Bruno, em 1860", texto: "Em 1860, Bruno Resende chegou com sua comitiva e abriu um pequeno comércio para atender os fazendeiros da região, onde hoje fica o centro da cidade. O lugar ficou conhecido como Comercinho do Bruno." },
      { titulo: "Distrito de Araçuaí e de Medina", texto: "Virou distrito em 1880, ligado a Araçuaí. Em 1920 o nome mudou para Comercinho do Blum e voltou a Comercinho em 1923. Em 1938 o distrito passou para o município de Medina." },
      { titulo: "Cidade em 1949", texto: "A emancipação veio pela Lei estadual nº 336, de 27 de dezembro de 1948, separada de Medina. A cidade foi instalada em 1º de janeiro de 1949." },
      { titulo: "A cidade hoje", texto: "Tinha 6.660 moradores no Censo de 2022. Quem nasce aqui é comercinhense. Fica a cerca de 712 km de Belo Horizonte, com acesso pela LMG-650, no trecho Medina–Comercinho." },
      { titulo: "Trabalho", texto: "Vive da roça, do gado e da cachaça artesanal, que deu à cidade o apelido de Terra da Cachaça. Também tem tradição no cultivo do fumo." }
    ],
    cultura: [
      { titulo: "Folias de Reis", texto: "As folias de Comercinho fazem parte das Folias de Minas, patrimônio registrado pelo IEPHA em 2017." },
      { titulo: "Nossa Senhora da Conceição", texto: "É a padroeira da cidade, e a igreja matriz leva o nome dela. A paróquia faz parte da Diocese de Araçuaí." }
    ],
    natureza: [
      { titulo: "Serra do Sossego", texto: "Na Fazenda Sossego, a serra é um mirante com vista larga para a cidade, a cerca de 756 metros de altura." }
    ],
    distritos: ["Água Branca de Minas"],
    pontos: ["Igreja Matriz de Nossa Senhora da Conceição", "Serra do Sossego, na Fazenda Sossego"]
  } },
  "Coronel Murta-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Coronel_Murta", blocks: {
    apresentacao: "Coronel Murta fica na margem do Rio Jequitinhonha e é chamada de Cidade do Sol. Tem praias de rio, cachoeira e a padroeira Nossa Senhora Auxiliadora, festejada em maio.",
    historia: [
      { titulo: "Boa Vista do Jequitinhonha, por volta de 1908", texto: "Antes, a região era morada dos índios tocoiós e botocudos. Por volta de 1908 nasceu o arraial Boa Vista do Jequitinhonha, fundado pelo Coronel Inácio Carlos Moreira Murta, na margem do rio." },
      { titulo: "Distrito Itaporé", texto: "Em 1923 o povoado virou distrito de Araçuaí com o nome de Itaporé, palavra indígena que quer dizer Cachoeira da Pedra. Em 1948 o distrito passou para Virgem da Lapa e ganhou o nome de Coronel Murta, em homenagem ao fundador." },
      { titulo: "Cidade em 1954", texto: "A emancipação veio pela Lei estadual nº 1.039, de 12 de dezembro de 1953, separada de Virgem da Lapa. A cidade foi instalada em 1º de janeiro de 1954." },
      { titulo: "A cidade hoje", texto: "Tinha 8.200 moradores no Censo de 2022. Quem nasce aqui é mutense. Fica a 322 metros de altura, na margem esquerda do Rio Jequitinhonha, e faz divisa com Rubelita, Virgem da Lapa, Araçuaí e Itinga." },
      { titulo: "Trabalho", texto: "Vive do gado, dos serviços e da roça, com feijão, cana e milho. A região também tem extração de pedras valiosas, vendidas para todo o país." }
    ],
    cultura: [
      { titulo: "Festa de Nossa Senhora Auxiliadora", texto: "A padroeira é festejada em maio, uma das festas tradicionais da cidade. Nas festas juninas tem o Grande Forró." }
    ],
    natureza: [
      { titulo: "Rio, praias e cachoeira", texto: "Banhada pelo Rio Jequitinhonha, a cidade oferece praias fluviais, a Cachoeira do Salto e o Rochedo." }
    ],
    distritos: ["Barra da Salinas", "Frei Cardoso"],
    pontos: ["Igreja Matriz de Nossa Senhora Auxiliadora", "Praias do Rio Jequitinhonha", "Cachoeira do Salto e Rochedo"]
  } },
  "Cristália-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Crist%C3%A1lia", blocks: {
    apresentacao: "Cristália fica no Norte de Minas, entre os rios Jequitinhonha e Itacambiruçu. O nome é ligado ao cristal de rocha da região, e a padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "Tempo dos bandeirantes e do diamante", texto: "A região foi desbravada por bandeirantes atrás de pedras preciosas. Em 1674 a bandeira de Fernão Dias passou por terras de Grão Mogol procurando esmeraldas. Os primeiros moradores de Cristália foram garimpeiros atraídos pela notícia de diamantes; quando as lavras acabaram, compraram terras e plantaram café." },
      { titulo: "Distrito de Grão Mogol", texto: "O distrito foi criado em 1880 com o nome de Nossa Senhora da Conceição da Extrema, ligado a Grão Mogol. Em 1923 o nome mudou para Cristália, ligado às jazidas de cristal de rocha do município." },
      { titulo: "Cidade em 1963", texto: "A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Grão Mogol. A cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 5.121 moradores no Censo de 2022. Quem nasce aqui é cristalense. O prédio antigo da Câmara Municipal foi tombado pela prefeitura em 1999." }
    ],
    cultura: [
      { titulo: "Nossa Senhora da Conceição", texto: "É a padroeira da cidade, e a igreja matriz leva o nome dela." }
    ],
    pontos: ["Igreja Matriz de Nossa Senhora da Conceição", "Prédio antigo da Câmara Municipal, tombado em 1999"]
  } },
  "Diamantina-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Diamantina", blocks: {
    apresentacao: "Diamantina é a cidade dos diamantes, no Alto Jequitinhonha. O centro histórico, com ruas de pedra e casarões coloniais, é Patrimônio Mundial da UNESCO desde 1999. Aqui nasceu Juscelino Kubitschek, presidente do Brasil.",
    historia: [
      { titulo: "Arraial do Tijuco, em 1713", texto: "O povoado nasceu em 1713 como Arraial do Tijuco, com uma capela em honra a Santo Antônio de Pádua, no tempo da procura do ouro no córrego Tijuco." },
      { titulo: "A febre dos diamantes", texto: "Em 1729 os diamantes da região foram reconhecidos pela Coroa portuguesa, e Diamantina virou a maior lavra de diamantes do mundo ocidental no século XVIII. Em 1734 foi criada a Intendência dos Diamantes, que controlava a região com mão firme. Chica da Silva morou na cidade entre 1763 e 1771." },
      { titulo: "Vila em 1831, cidade em 1838", texto: "Separou-se de Serro e virou vila em 13 de outubro de 1831, já com o nome de Diamantina, por causa da quantidade de diamantes. Foi reconhecida como cidade em 6 de março de 1838." },
      { titulo: "Patrimônio do Brasil e do mundo", texto: "O conjunto de casarões e ruas foi tombado pelo Brasil em 1938. Em 1999 o centro histórico entrou para a lista do Patrimônio Mundial da UNESCO." },
      { titulo: "A cidade hoje", texto: "Tinha 47.702 moradores no Censo de 2022, a cerca de 280 km de Belo Horizonte. Quem nasce aqui é diamantinense. É cidade universitária, com campus da UFMG na Casa da Glória." }
    ],
    cultura: [
      { titulo: "Vesperata", texto: "Nas noites de Vesperata, os músicos tocam das sacadas dos casarões do centro histórico e o público assiste da rua, uma das festas mais conhecidas da cidade." },
      { titulo: "Casa da Glória", texto: "São dois casarões antigos ligados por uma pontezinha coberta azul por cima da rua, o passadiço. Hoje o lugar é da UFMG e guarda o Centro de Geologia Eschwege." }
    ],
    distritos: ["Conselheiro Mata", "Desembargador Otoni", "Extração", "Guinda", "Inhaí", "Mendanha", "Planalto de Minas", "São João da Chapada", "Senador Mourão", "Sopa"],
    pontos: ["Centro histórico, Patrimônio Mundial da UNESCO", "Casa da Glória e o passadiço", "Catedral Metropolitana de Santo Antônio", "Mercado Velho"],
    galeria: [
      { url: "diamantina-casa-da-gloria.jpg", descricao: "Casa da Glória e o passadiço, no centro histórico de Diamantina", credito: "Guilherme Mário da Silva, CC BY-SA 4.0, via Wikimedia Commons" }
    ]
  } },
  "Divisa Alegre-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Divisa_Alegre", blocks: {
    apresentacao: "Divisa Alegre fica na divisa de Minas com a Bahia, na beira da BR-116. É das cidades mais novas de Minas, e a padroeira é Nossa Senhora do Carmo.",
    historia: [
      { titulo: "Começo na beira da BR-116", texto: "O povoado cresceu na margem da BR-116, a rodovia Rio–Bahia. A tradição local lembra José Vaz da Costa e Alcina Sousa Meira como primeiros moradores, que montaram uma pensão no lugar; depois vieram outras casas e comércios." },
      { titulo: "Distrito de Águas Vermelhas", texto: "O distrito de Divisa Alegre foi criado em 13 de maio de 1976, ligado ao município de Águas Vermelhas." },
      { titulo: "Cidade em 1997", texto: "A emancipação veio pela Lei estadual nº 12.030, de 21 de dezembro de 1995, separada de Águas Vermelhas. A cidade foi instalada em 1º de janeiro de 1997. Do povoado à cidade foram pouco mais de vinte anos." },
      { titulo: "A cidade hoje", texto: "Tinha 6.321 moradores no Censo de 2022. Quem nasce aqui é divisalegrense. Fica a 975 metros de altura e faz divisa com Águas Vermelhas, Pedra Azul, Cachoeira de Pajeú e Encruzilhada, já na Bahia." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça, com café, banana, cana e milho. A BR-116, que corta a cidade, também é fonte de renda para quem vive da estrada." }
    ],
    cultura: [
      { titulo: "Nossa Senhora do Carmo", texto: "É a padroeira da cidade, e a festa dela é feriado no município. A igreja matriz leva o nome dela." }
    ],
    pontos: ["Igreja Matriz de Nossa Senhora do Carmo", "Divisa de Minas com a Bahia, na BR-116"]
  } },
  "Divisópolis-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Divis%C3%B3polis", blocks: {
    apresentacao: "Divisópolis fica no Vale do Jequitinhonha, na divisa de Minas com a Bahia — é daí que vem o nome. A padroeira é Nossa Senhora da Consolação.",
    historia: [
      { titulo: "Boca da Mata e Só se vendo", texto: "A história começa em 1936, com a chegada dos cobradores de impostos Sérgio Chaves e João Antônio Dutra às terras conhecidas como Gerais. A região era chamada de Boca da Mata e, de tanta descrença no futuro do lugar, ganhou o apelido de Só se vendo, que virou Sósseveno na boca do povo." },
      { titulo: "Distrito de Almenara em 1953", texto: "Em 1953 o povoado recebeu o nome de Divisópolis, por estar na divisa entre Minas Gerais e Bahia, e virou distrito de Almenara pela Lei estadual nº 1.039, de 12 de dezembro de 1953." },
      { titulo: "Cidade em 1993", texto: "A emancipação veio pela Lei estadual nº 10.704, de 27 de abril de 1992, separada de Almenara. A cidade foi instalada em 1º de janeiro de 1993." },
      { titulo: "A cidade hoje", texto: "Tinha 10.213 moradores no Censo de 2022. Quem nasce aqui é divisopolense. Fica em região de serra, a cerca de 920 metros de altura, e faz divisa com Almenara, Bandeira, Pedra Azul, Mata Verde e Encruzilhada, na Bahia." },
      { titulo: "Trabalho", texto: "Vive principalmente da roça e do gado, com café, cana e milho." }
    ],
    cultura: [
      { titulo: "Nossa Senhora da Consolação", texto: "É a padroeira da cidade, e a igreja matriz leva o nome dela." }
    ],
    pontos: ["Igreja Matriz de Nossa Senhora da Consolação"]
  } },
  "Felisburgo-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Felisburgo", blocks: {
    apresentacao: "Felisburgo fica no Baixo Jequitinhonha, terra de roça e gado. O nome quer dizer terra de povo feliz, e a padroeira é Nossa Senhora do Rosário.",
    historia: [
      { titulo: "Famílias pioneiras", texto: "Os primeiros moradores foram famílias vindas do sudoeste da Bahia e do norte de Minas. A família de José Ferreira se instalou na margem do ribeirão que hoje leva seu nome, e a família Albino foi a primeira no lugar onde nasceu a cidade." },
      { titulo: "Rubim de José Ferreira", texto: "O povoado nasceu com os primeiros rebanhos de gado e foi chamado de Rubim de José Ferreira, por ficar entre os ribeirões Rubim e José Ferreira." },
      { titulo: "O nome Felisburgo", texto: "O nome foi ideia do poeta João Batista Lopes de Figueiredo, que achava os moradores daquelas terras um povo feliz — Felisburgo vem do latim e quer dizer terra de povo feliz. O distrito foi criado em 1923, ligado a Jequitinhonha, e em 1948 passou para Joaíma, já com a escrita Felisburgo." },
      { titulo: "Cidade em 1963", texto: "A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Joaíma. A cidade foi instalada em 1º de março de 1963, data do aniversário do município." },
      { titulo: "A cidade hoje", texto: "Tinha 6.489 moradores no Censo de 2022, incluindo 163 moradores quilombolas. Quem nasce aqui é felisburguense. Fica a 638 metros de altura." },
      { titulo: "Trabalho", texto: "Vive da agropecuária: gado de leite e de corte e roça de feijão, mandioca, milho, café e cana." }
    ],
    cultura: [
      { titulo: "Nossa Senhora do Rosário", texto: "É a padroeira da cidade, e a igreja matriz leva o nome dela." }
    ],
    pontos: ["Igreja Matriz de Nossa Senhora do Rosário"]
  } },
  "Francisco Badaró-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Francisco_Badar%C3%B3", blocks: {
    apresentacao: "Francisco Badaró fica no Médio Jequitinhonha, entre os rios Araçuaí e Setúbal. Nasceu no tempo da mineração com o nome de Sucuriú, e a padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "Começo em 1730, no tempo do ouro", texto: "Antônio de Farias, da bandeira de Sebastião Leme do Prado, se estabeleceu como fazendeiro no lugar em 1730. O povoado surgiu no ciclo da mineração, na margem de um riacho, atrás do ouro." },
      { titulo: "A disputa pela capela", texto: "A fundação se definiu na construção da capela: Atanásio Couto a queria na fazenda do Engenho e ofereceu ajuda, mas Antônio de Farias ofereceu o dobro, e a capela — e o povoado — ficaram onde hoje é a cidade." },
      { titulo: "Sucuriú, nome da cobra", texto: "A tradição conta que o nome Sucuriú veio de uma cobra sucuri que apareceu vinda do Rio Setúbal num dia de festa. Sucuriú, no tupi, quer dizer cobra grossa. O distrito foi criado em 1858, ligado a Minas Novas." },
      { titulo: "Nome de Francisco Badaró em 1948", texto: "Em 1948 a vila passou a se chamar Francisco Badaró, em homenagem ao Dr. Francisco Duarte Coelho Badaró, político, jurista e diplomata de Minas Novas." },
      { titulo: "Cidade em 1963", texto: "Depois de muita luta liderada pelo Padre Emiliano Gomes Pereira, a emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Minas Novas. A cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 7.366 moradores no Censo de 2022. Quem nasce aqui é badarosense. Fica a 377 metros de altura. Jenipapo de Minas, que era distrito daqui, virou cidade em 1995." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com feijão, mandioca, cana e milho." }
    ],
    cultura: [
      { titulo: "Nossa Senhora da Conceição", texto: "É a padroeira da cidade, e a igreja matriz leva o nome dela. A vila antiga se chamava Nossa Senhora da Conceição de Sucuriú." }
    ],
    distritos: ["Tocoiós de Minas"],
    pontos: ["Igreja Matriz de Nossa Senhora da Conceição", "Casario antigo do centro"]
  } },
  "Grão Mogol-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Gr%C3%A3o_Mogol", blocks: {
    apresentacao: "Grão Mogol fica no Norte de Minas, na Serra do Espinhaço, e foi uma das cidades mais ricas do tempo dos diamantes. Tem casarões de pedra, parque estadual e a padroeira é Santo Antônio.",
    historia: [
      { titulo: "Febre dos diamantes", texto: "No século XVIII, a descoberta de diamantes nos córregos da serra encheu o lugar de gente. Foi aqui que se descobriu que o diamante podia ser tirado direto da rocha, e não só do leito dos rios. No auge do garimpo, a cidade chegou a estar entre as mais populosas do Brasil." },
      { titulo: "O nome Grão Mogol", texto: "O nome lembra o Grão-Mogol, imperador da Índia, terra famosa pelos diamantes. Antes, o povoado se chamava Serra de Santo Antônio do Itacambiruçu. Em 1839 virou Arraial da Serra de Grão Mogol." },
      { titulo: "Vila em 1840, cidade em 1858", texto: "Virou vila em 14 de maio de 1840, data do aniversário da cidade, e recebeu o título de cidade em 1858. A Igreja Matriz de Santo Antônio, de pedra, foi construída no século XIX por pessoas escravizadas." },
      { titulo: "A cidade hoje", texto: "Tinha 13.901 moradores no Censo de 2022, num município bem grande, de quase 3.900 km². Quem nasce aqui é grão-mogolense. Cristália, Botumirim e Itacambira já foram distritos daqui e viraram cidades." },
      { titulo: "Trabalho", texto: "Hoje vive da agropecuária, dos serviços e da mineração. O gado e a roça de banana, café, milho e cana ocuparam o lugar dos diamantes." }
    ],
    cultura: [
      { titulo: "Santo Antônio", texto: "É o padroeiro da cidade. A igreja matriz de pedra, no centro, é um dos símbolos de Grão Mogol." },
      { titulo: "Casarões de pedra", texto: "O centro guarda casarões antigos construídos com pedra da região, herança do tempo rico dos diamantes." }
    ],
    natureza: [
      { titulo: "Parque Estadual de Grão Mogol", texto: "Criado em 1998, protege serras e cânions do Cerrado, com muitas plantas que só existem na região." }
    ],
    pontos: ["Igreja Matriz de Santo Antônio, de pedra", "Casarões antigos do centro", "Parque Estadual de Grão Mogol"]
  } },

  "Itacambira-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Itacambira", blocks: {
    apresentacao: "Itacambira fica no alto da Serra do Espinhaço, a mais de mil metros de altura — é chamada de Suíça do Norte de Minas. O nome, no tupi, quer dizer pedra pontuda saindo do mato, e o padroeiro é Santo Antônio.",
    historia: [
      { titulo: "Tempo das esmeraldas", texto: "A região foi caminho das bandeiras atrás de esmeraldas. Historiadores ligam a fundação do arraial a Fernão Dias, que usava o lugar como celeiro e guarnição do distrito das Esmeraldas. Em 1698, o capitão Miguel Domingues chegou com um grupo de paulistas." },
      { titulo: "Santo Antônio do Itacambira", texto: "O distrito foi criado em 1813 com o nome de Santo Antônio de Itacambira, ligado a Grão Mogol. Em 1840 virou paróquia. Em 1923 o nome foi reduzido para Itacambira." },
      { titulo: "O nome Itacambira", texto: "No tupi, ita é pedra, caã é mato e bir é pontuda: pedra pontuda que sai do mato, em referência ao pico de Itacambira." },
      { titulo: "Cidade em 1963", texto: "A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Grão Mogol. A cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 4.252 moradores no Censo de 2022, num município grande e de pouca gente por quilômetro. Quem nasce aqui é itacambirano. Fica a 1.048 metros de altura, banhada pelo Rio Itacambiruçu, e faz divisa com Grão Mogol, Botumirim, Bocaiúva, Guaraciama, Juramento e Francisco Sá." },
      { titulo: "Trabalho", texto: "Vive da roça de subsistência, do gado, da mineração e do reflorestamento." }
    ],
    cultura: [
      { titulo: "Matriz de Santo Antônio", texto: "A igreja matriz, começada na primeira metade do século XVIII, é uma das atrações da cidade e guarda a história do tempo das esmeraldas." }
    ],
    pontos: ["Igreja Matriz de Santo Antônio", "Pico de Itacambira"]
  } },
  "Itaipé-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Itaip%C3%A9", blocks: {
    apresentacao: "Itaipé fica no Vale do Mucuri, perto de Teófilo Otoni, em terra de morros. Nasceu com o nome de Rio Preto, e Catuji já foi distrito daqui.",
    historia: [
      { titulo: "Rio Preto, por volta de 1860", texto: "Os primeiros moradores foram os empregados da fazenda de Joaquim Esteves da Silva Pereira, e o lugar era chamado de Rio Preto, nome do rio que corta o município. Por volta de 1860, Francisco Ramos da Cruz chegou de Araçuaí com a família para trabalhar com agropecuária." },
      { titulo: "Distrito em 1911", texto: "O distrito foi criado em 1911, ligado a Teófilo Otoni, com o nome de Arraial Itahypé. Em 1923 o nome ficou só Itaipé. Em 1938 o distrito passou para Novo Cruzeiro." },
      { titulo: "Cidade em 1962", texto: "A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Novo Cruzeiro, junto com o distrito de Catugi. Catuji virou cidade separada em 1995." },
      { titulo: "A cidade hoje", texto: "Tinha 10.463 moradores no Censo de 2022, mais da metade na zona rural. Quem nasce aqui é itaipeense. Fica a cerca de 530 km de Belo Horizonte e faz divisa com Novo Cruzeiro, Caraí, Catuji, Ladainha e Teófilo Otoni." },
      { titulo: "Trabalho", texto: "Vive dos serviços, das pequenas indústrias e da roça. A região turística é a das Pedras Preciosas." }
    ],
    natureza: [
      { titulo: "Pedra do Chifre", texto: "Formação de pedra conhecida da região, marca da paisagem de morros de Itaipé." }
    ],
    pontos: ["Pedra do Chifre"]
  } },
  "Itamarandiba-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Itamarandiba", blocks: {
    apresentacao: "Itamarandiba é uma das principais cidades do Alto Jequitinhonha, conhecida como Caixa d'Água do Jequitinhonha pelas nascentes que formam o Rio Araçuaí. O nome, no tupi, quer dizer pedrinhas que rolam juntas, e o padroeiro é São João Batista.",
    historia: [
      { titulo: "São João Batista, em 1765", texto: "A ocupação da região vem do século XVII, ligada às bandeiras de Fernão Dias. O povoado de São João Batista surgiu em volta de uma capela em 1765." },
      { titulo: "Distrito em 1840, cidade em 1871", texto: "Virou distrito de Minas Novas em 1840. Foi elevado a vila em 24 de setembro de 1862, separada de Minas Novas, e a cidade em 21 de setembro de 1871. Em 1923 o nome mudou para Itamarandiba. Carbonita, que era distrito daqui, virou cidade em 1962." },
      { titulo: "Inscrições pré-históricas", texto: "No distrito de Penha de França fica o Sítio Arqueológico de Campos das Flores, com inscrições pré-históricas nas pedras." },
      { titulo: "Eucalipto a partir de 1974", texto: "Em 1974 a companhia Acesita comprou uma grande fazenda na cidade e plantou eucalipto, o que mudou a economia local. Hoje Itamarandiba está entre os municípios que mais produzem carvão vegetal no Brasil." },
      { titulo: "A cidade hoje", texto: "Tinha 32.948 moradores no Censo de 2022, num município de cerca de 2.740 km², a 406 km de Belo Horizonte. Quem nasce aqui é itamarandibano. A cidade já registrou 1 grau de frio, em julho de 1928." }
    ],
    cultura: [
      { titulo: "São João Batista", texto: "É o padroeiro da cidade, e a igreja matriz leva o nome dele, herança do povoado antigo." }
    ],
    natureza: [
      { titulo: "Parque Estadual da Serra Negra", texto: "Criado em 1998, protege nascentes e mata da região, entre os biomas Cerrado e Mata Atlântica." }
    ],
    distritos: ["Contrato", "Dom Serafim", "Padre João Afonso", "Penha de França", "Santa Joana", "Santa Luzia de Minas", "Várzea de Santo Antônio"],
    pontos: ["Igreja Matriz de São João Batista", "Sítio Arqueológico de Campos das Flores, em Penha de França", "Parque Estadual da Serra Negra"]
  } },
  "Itaobim-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Itaobim", blocks: {
    apresentacao: "Itaobim fica no cruzamento da BR-116 com a BR-367, na margem do Rio Jequitinhonha. O nome, no tupi, quer dizer pedra verde, por causa de uma serra de pedras esverdeadas perto da cidade.",
    historia: [
      { titulo: "Povoado de São Roque", texto: "A cidade começou como povoado de São Roque, na foz do ribeirão São Roque, na margem esquerda do Rio Jequitinhonha, formado por famílias vindas principalmente da Bahia fugindo da seca. O distrito foi criado em 1911, ligado a Araçuaí." },
      { titulo: "As cheias de 1919 e 1928", texto: "Em 19 de janeiro de 1919, a primeira grande cheia do Jequitinhonha atingiu o povoado. Em 28 de janeiro de 1928, uma cheia ainda maior inundou as casas e forçou os moradores a sair. O povo se mudou para um planalto a poucos quilômetros dali, onde nasceu a Itaobim de hoje, na atual Praça Max Machado." },
      { titulo: "O nome Itaobim", texto: "Em 1923 o distrito passou a se chamar Itaobim: ita é pedra e obim é verde, em referência à serra de pedras de tonalidade verde perto da cidade. Em 1938 o distrito passou para Medina." },
      { titulo: "Cidade em 1963", texto: "A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, separada de Medina. A cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 19.151 moradores no Censo de 2022. Quem nasce aqui é itaobinhense. Fica a cerca de 606 km de Belo Horizonte, no entroncamento da BR-116, da BR-367 e da BR-327." },
      { titulo: "Trabalho", texto: "Vive principalmente dos serviços e do comércio da estrada, além da administração pública, da indústria e da roça." }
    ],
    pontos: ["Praça Max Machado, onde nasceu a nova Itaobim", "Margem do Rio Jequitinhonha", "Entroncamento da BR-116 com a BR-367"]
  } },

  "Jacinto-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Jacinto_(Minas_Gerais)", blocks: {
    apresentacao: "Jacinto fica na margem direita do Rio Jequitinhonha, no Médio-Baixo Jequitinhonha. O nome vem de um homem chamado Jacinto, que morreu perto das cabeceiras do córrego que banha a região, por volta de 1900.",
    historia: [
      { titulo: "O córrego do Jacinto", texto: "Segundo a tradição, por volta de 1900 um cidadão chamado Jacinto faleceu nas cabeceiras do córrego que banha a região, e o córrego ganhou o nome dele." },
      { titulo: "Barra do Jacinto, em 1920", texto: "Em 1912, José Lúcio, vindo de Campinas, se encantou com o lugar e comprou uma faixa de terra do coronel João Cunha. A primeira casa foi construída em 1919 e, em 1920, nasceu o povoado de Barra do Jacinto, na foz do córrego do Jacinto." },
      { titulo: "Distrito em 1938, cidade em 1943", texto: "O povoado virou distrito em 1938, com o nome de Jacinto, ligado a Vigia, hoje Almenara. O município foi criado pelo Decreto-Lei estadual nº 1.058, de 31 de dezembro de 1943, separado de Almenara. Jordânia e Salto da Divisa saíram em 1948, e Santo Antônio do Jacinto em 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 11.042 moradores no Censo de 2022, num município de quase 1.400 km². Quem nasce aqui é jacintense. Fica a cerca de 780 km de Belo Horizonte e 50 km de Almenara, a 168 metros de altura." }
    ],
    distritos: ["Avaí do Jacinto", "Jaguarão"],
    pontos: ["Margem do Rio Jequitinhonha", "Foz do Córrego do Jacinto"]
  } },
  "Jenipapo de Minas-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Jenipapo_de_Minas", blocks: {
    apresentacao: "Jenipapo de Minas fica na margem do Rio Setúbal, no Vale do Jequitinhonha. O nome vem dos muitos pés de jenipapo que havia em volta de uma lagoa. Faz parte do Circuito Turístico das Pedras Preciosas.",
    historia: [
      { titulo: "Capelinha em 1931", texto: "Há muitos anos havia um cemitério na margem esquerda do Rio Setúbal, onde o povo da vizinhança se reunia para rezar o terço e fazer leilões debaixo de uma árvore. Em 1931, Manoel Rodrigues dos Santos construiu uma capelinha perto do cemitério, com ajuda do carpinteiro David Lisboa e dos amigos. A capelinha, restaurada em 1983, hoje é patrimônio histórico do município." },
      { titulo: "Povoamento a partir de 1954", texto: "Em 1947 houve uma grande festa de nove dias de terços e leilões na fazenda de Manoel Rodrigues. A partir de 1954, as primeiras casas foram construídas perto da capela, e o padre Willy, holandês, vigário de Berilo, ajudou a fundar a vila, doando lotes para quem não tinha terreno." },
      { titulo: "Distrito em 1962, cidade em 1995", texto: "O povoado virou distrito de Francisco Badaró pela Lei nº 2.764, de 30 de dezembro de 1962. A emancipação veio pela Lei nº 12.030, em dezembro de 1995, quando o nome ganhou o de Minas: Jenipapo de Minas." },
      { titulo: "Barragem do Rio Setúbal", texto: "Em 2010 foi inaugurada a barragem do Rio Setúbal no município, obra importante para manter o rio com água o ano todo." },
      { titulo: "A cidade hoje", texto: "Tinha 6.100 moradores no Censo de 2022. Quem nasce aqui é jenipapense. É uma cidade de economia rural, com a prefeitura como grande empregadora." }
    ],
    pontos: ["Capelinha histórica de 1931", "Barragem do Rio Setúbal"]
  } },
  "Joaíma-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Joa%C3%ADma", blocks: {
    apresentacao: "Joaíma fica ao sul do Rio Jequitinhonha. O nome é homenagem ao cacique Joahima, chefe dos índios botocudos que moravam na região. O padroeiro é o Senhor do Bonfim.",
    historia: [
      { titulo: "Terra dos botocudos", texto: "Os primeiros habitantes foram os índios botocudos, chefiados pelo cacique Joahima. Em 1811, o Alferes Julião Fernandes Leão se instalou na margem direita do Rio Jequitinhonha com uma divisão militar, e o lugar ficou conhecido como Quartel, depois Quartéis do Bonfim." },
      { titulo: "Primeira capela em 1892", texto: "Em 1892, Cipriano de Souza chegou com uma grande família vindo de Santa Rita, hoje Medina, fez plantações e construiu a primeira capela. Em 6 de agosto de 1900 foi celebrada a primeira festa do Senhor do Bonfim, padroeiro do lugar." },
      { titulo: "Distrito em 1911, cidade em 1948", texto: "O povoado virou distrito em 1911, com o nome de Bonfim de Joahima, ligado a São Miguel do Jequitinhonha, hoje Jequitinhonha. A emancipação veio pela Lei nº 336, de 27 de dezembro de 1948, com o nome de Joaíma, e a cidade foi instalada em 1º de janeiro de 1949. Felisburgo, que era distrito daqui, virou cidade em 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 13.888 moradores no Censo de 2022, num município de 1.664 km². Quem nasce aqui é joaimense. Fica a 294 metros de altura, a cerca de 58 km da BR-116." },
      { titulo: "Trabalho", texto: "Vive do gado e do cultivo de café, cana-de-açúcar e milho." }
    ],
    cultura: [
      { titulo: "Senhor do Bonfim", texto: "É o padroeiro da cidade, com festa celebrada desde 1900." }
    ],
    distritos: ["Giru"],
    pontos: ["Igreja do Senhor do Bonfim"]
  } },
  "Jordânia-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Jord%C3%A2nia_(Minas_Gerais)", blocks: {
    apresentacao: "Jordânia fica na divisa com a Bahia, na margem do ribeirão do Salto. Já se chamou Palestina Mineira, nome trocado para Jordânia em 1943, lembrando os países do Oriente Médio.",
    historia: [
      { titulo: "Terreno doado a Nossa Senhora do Desterro", texto: "A ocupação começou por volta de 1933, quando Manoel Lima descobriu no cartório de Salto da Divisa uma doação feita por Martim Capital e Jesuíno Craquimó a Nossa Senhora do Desterro: um terreno na margem direita do ribeirão do Salto. A notícia correu e os primeiros moradores foram se fixando no lugar." },
      { titulo: "De Palestina a Jordânia", texto: "O distrito foi criado em 1938 com o nome de Palestina, ligado a Vigia, hoje Almenara. Em 31 de dezembro de 1943, o distrito passou a se chamar Jordânia." },
      { titulo: "Cidade em 1948", texto: "A emancipação veio pela Lei estadual nº 336, de 27 de dezembro de 1948, separada de Almenara. A cidade foi instalada em 1º de janeiro de 1949, com os distritos de Jordânia e Estrela de Jordânia." },
      { titulo: "A cidade hoje", texto: "Tinha 10.304 moradores no Censo de 2022. Quem nasce aqui é jordaniense. Fica na divisa de Minas com a Bahia." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com o café como principal cultura de venda." }
    ],
    distritos: ["Estrela de Jordânia"],
    pontos: ["Margem do ribeirão do Salto"]
  } },
  "José Gonçalves de Minas-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Jos%C3%A9_Gon%C3%A7alves_de_Minas", blocks: {
    apresentacao: "José Gonçalves de Minas fica no Médio Jequitinhonha, entre Berilo e Chapada do Norte. Antes se chamava Gangorras, por causa dos engenhos que pilavam milho na beira do ribeirão. O padroeiro é São Sebastião.",
    historia: [
      { titulo: "Fazenda das Gangorras, por volta de 1850", texto: "Por volta de 1850 chegou Santos Pombo, que construiu duas gangorras — engenhos movidos a água — perto do ribeirão e começou a produzir farinha de milho. Depois veio Manoel Moço, que ergueu a capela de São Sebastião. A farinha pilada nas gangorras era trocada por sal e açúcar, e esse foi o comércio que fundou o lugar." },
      { titulo: "Distrito de Berilo", texto: "O povoado foi distrito de Berilo com o nome de Gangorras, e depois José Gonçalves de Minas, em homenagem a José Gonçalves da Mota, um dos primeiros moradores." },
      { titulo: "Cidade em 1995", texto: "A emancipação veio pela Lei nº 12.030, de 21 de dezembro de 1995, separada de Berilo." },
      { titulo: "A cidade hoje", texto: "Tinha 3.969 moradores no Censo de 2022, a maioria na zona rural. Quem nasce aqui é gonçalvense. Faz divisa com Cristália e Botumirim pelo Rio Jequitinhonha, Berilo, Chapada do Norte e Leme do Prado." },
      { titulo: "Trabalho", texto: "Vive da produção de carvão, do gado e da roça de feijão, mandioca, cana e milho." }
    ],
    pontos: ["Ribeirão das Gangorras", "Capela de São Sebastião"]
  } },
  "Ladainha-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Ladainha", blocks: {
    apresentacao: "Ladainha fica no Vale do Mucuri, perto de Teófilo Otoni. Nasceu com a Estrada de Ferro Bahia-Minas, e o nome vem do velho Podô, que rezava o terço incluindo sempre uma ladainha. O município abriga uma reserva do povo indígena Maxakali.",
    historia: [
      { titulo: "Terra dos Maxakali", texto: "Desde o século XIX há registros da ocupação das terras dos vales do Jequitinhonha e do Mucuri por povos indígenas, com destaque para os Maxakali. Desde o fim de 2006, o município abriga uma reserva indígena maxacali, com cerca de 200 moradores." },
      { titulo: "Sete Posses e Concórdia", texto: "O distrito foi criado em 1894 com o nome de Sete Posses, ligado a Teófilo Otoni. Em 1902 passou a se chamar Concórdia." },
      { titulo: "A ferrovia e o nome Ladainha", texto: "Entre 1914 e 1915 chegaram os trabalhadores da Estrada de Ferro Bahia-Minas, e o povoado cresceu rápido com a estação e as oficinas da ferrovia, construídas em 1926 com casas para os empregados. O nome Ladainha veio do velho Podô, rezador de terços da vizinhança. Em 1929 o distrito adotou o nome de Ladainha. Em 1966 a ferrovia foi desativada e os trilhos arrancados, o que trouxe grande prejuízo econômico para a cidade." },
      { titulo: "Cidade em 1949", texto: "A emancipação veio pela Lei nº 336, de 27 de dezembro de 1948, separada de Poté. A cidade foi instalada em 1º de janeiro de 1949." },
      { titulo: "A cidade hoje", texto: "Tinha 14.383 moradores no Censo de 2022. Quem nasce aqui é ladainhense. Fica a 670 metros de altura, a cerca de 65 km de Teófilo Otoni." },
      { titulo: "Trabalho", texto: "Vive dos serviços, das pequenas indústrias e da roça." }
    ],
    distritos: ["Concórdia do Mucuri"],
    pontos: ["Reserva indígena Maxakali", "Antiga Estrada de Ferro Bahia-Minas"]
  } },
  "Leme do Prado-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Leme_do_Prado", blocks: {
    apresentacao: "Leme do Prado fica no Vale do Jequitinhonha, vizinha de Minas Novas e Turmalina. O nome homenageia o bandeirante Sebastião Leme do Prado, ligado às primeiras descobertas de ouro e diamantes na região de Minas Novas.",
    historia: [
      { titulo: "Capitão Barroso, em 1840", texto: "O povoado começou em 1840, quando Antônio Quintiliano Barroso, o Capitão Barroso, chegou de Teófilo Otoni com a esposa Joana Alves Pereira e construiu sua casa nas terras que chamou de Fazenda São Luiz. Na chegada, encontraram um único morador, de nome Gomes, que deu o primeiro nome ao ribeirão local." },
      { titulo: "Distrito de Minas Novas", texto: "As terras pertenceram por muito tempo a Minas Novas, uma das áreas de povoamento mais antigo de Minas. O distrito de Leme do Prado foi criado em 12 de dezembro de 1953." },
      { titulo: "Cidade em 1995", texto: "A emancipação veio pela Lei estadual nº 12.030, de 21 de dezembro de 1995, separada de Minas Novas. A cidade foi instalada em 1º de março de 1997." },
      { titulo: "A cidade hoje", texto: "Tinha 4.341 moradores no Censo de 2022. Quem nasce aqui é lemepradense. Faz divisa com Botumirim, Chapada do Norte, José Gonçalves de Minas, Minas Novas e Turmalina." }
    ],
    distritos: ["Posses"],
    pontos: ["Fazenda São Luiz, onde começou o povoado"]
  } },
  "Malacacheta-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Malacacheta", blocks: {
    apresentacao: "Malacacheta fica no Vale do Mucuri, perto de Teófilo Otoni. O nome lembra os índios maxacalis que moravam na região, e a padroeira é Santa Rita de Cássia.",
    historia: [
      { titulo: "Santa Rita de Malacacheta, por volta de 1874", texto: "Os fundadores foram Cassimiro Gomes Leal, Cassiano Ferreira Terra e Marçal Luiz Pêgo, que fizeram o primeiro contato com os índios maxacalis da região. Por volta de 1874, o povoado recebeu a visita do Cônego Benício José Ferreira, que sugeriu o nome de Santa Rita de Malacacheta em homenagem à colaboração dos índios." },
      { titulo: "Paróquia em 1886, distrito em 1891", texto: "A paróquia de Santa Rita de Malacacheta foi fundada em 17 de outubro de 1886. O povoado virou distrito em 14 de setembro de 1891, ligado a Teófilo Otoni." },
      { titulo: "Cidade em 1923", texto: "A emancipação veio pela Lei estadual nº 843, de 7 de setembro de 1923, separada de Teófilo Otoni. A cidade foi instalada em 14 de setembro de 1924. Setubinha já foi distrito daqui, e Franciscópolis saiu em 1995." },
      { titulo: "A cidade hoje", texto: "Tinha 17.516 moradores no Censo de 2022. Quem nasce aqui é malacachetense. Fica a 432 metros de altura e faz divisa com Setubinha, Novo Cruzeiro, Ladainha, Poté, Franciscópolis e Água Boa." }
    ],
    cultura: [
      { titulo: "Santa Rita de Cássia", texto: "É a padroeira da cidade, com paróquia fundada em 1886." }
    ],
    distritos: ["Jaguaritira", "Junco de Minas", "Santo Antônio do Mucuri"],
    pontos: ["Igreja de Santa Rita de Cássia"]
  } },
  "Medina-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Medina_(Minas_Gerais)", blocks: {
    apresentacao: "Medina fica no Médio Jequitinhonha. Nasceu em 1824 com o nome de Santa Rita, padroeira da cidade, e depois ganhou o nome do espanhol Leandro de Medina, seu fundador. A festa da padroeira e o aniversário da cidade são comemorados em 22 de maio.",
    historia: [
      { titulo: "Leandro de Medina, em 1824", texto: "O primeiro a se fixar na região foi o espanhol Leandro de Medina, em 1824, à frente de um grupo de índios e pessoas escravizadas. Como o dia da chegada era 22 de maio, dia de Santa Rita de Cássia, o lugar recebeu o nome da santa, que virou padroeira do povoado." },
      { titulo: "Primeira missa em 1847", texto: "Em 1847 foi celebrada a primeira missa, na capela de Santa Rita construída em terreno doado pela fazendeira Maria Gonçalves. O povoado passou a se chamar Santa Rita de Medina." },
      { titulo: "Cidade em 1938", texto: "Pertenceu a Araçuaí e depois a Fortaleza, hoje Pedra Azul. A emancipação veio pelo Decreto estadual nº 148, de 17 de dezembro de 1938, com o nome de Medina, e a cidade foi instalada em 1º de janeiro de 1939. Comercinho saiu em 1948 e Itaobim em 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 20.156 moradores no Censo de 2022, num município de 1.436 km². Quem nasce aqui é medinense. Fica a 587 metros de altura, a cerca de 660 km de Belo Horizonte, e faz divisa com Cachoeira de Pajeú, Santa Cruz de Salinas, Comercinho, Itinga, Itaobim, Jequitinhonha e Pedra Azul." },
      { titulo: "Trabalho", texto: "A região já foi grande produtora de minérios, com destaque para a água-marinha. Hoje vive principalmente das pedreiras e da exploração de granito, além da roça e do gado." }
    ],
    cultura: [
      { titulo: "Santa Rita de Cássia", texto: "É a padroeira da cidade. A festa dela, em 22 de maio, é também o aniversário de Medina." }
    ],
    distritos: ["Tuparecê"],
    pontos: ["Igreja de Santa Rita de Cássia"]
  } },

  "Novo Cruzeiro-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Novo_Cruzeiro", blocks: {
    apresentacao: "Novo Cruzeiro fica no Vale do Jequitinhonha. Já se chamou Vila Gravatá, e o nome atual veio da moeda cruzeiro, adotada no Brasil em 1942, escolhido em votação popular.",
    historia: [
      { titulo: "Fazenda Santa Maria, em 1880", texto: "As primeiras notícias do povoamento são de 1880, quando Joaquim Esteves da Silva Pereira ocupou a sesmaria da região para agropecuária. A cidade nasceu de uma fazenda chamada Santa Maria do Ribeirão da Pedra." },
      { titulo: "Povoado em 1917", texto: "Em 1917, Anastácio Roque Esteves e o irmão Manoel Esteves de Lima se estabeleceram na margem do Ribeirão São Bento, afluente do Rio Gravatá, e começou a formação do povoado, por ordem de Frei Serafim Gomes Jardim. O lugar também se chamou São Bento e Vila Gravatá." },
      { titulo: "A estação de trem", texto: "A estação de São Bento da Estrada de Ferro Bahia-Minas foi fundada em 1924 e, em 1940, passou a se chamar Estação Novo Cruzeiro. A ferrovia foi extinta em 1966." },
      { titulo: "Cidade em 1943", texto: "O distrito de Gravatá foi criado em 1923, ligado a Araçuaí. A emancipação veio pelo Decreto-Lei estadual nº 1.058, de 31 de dezembro de 1943, com o nome de Novo Cruzeiro, sugestão de Olímpio Alves Pereira inspirada na nova moeda do país. Caraí saiu em 1948, e Itaipé e Catuji em 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 26.975 moradores no Censo de 2022, num município de 1.703 km². Quem nasce aqui é novo-cruzeirense." },
      { titulo: "Trabalho", texto: "Vive do gado, dos serviços e da roça, com café, arroz, feijão, cana e milho." }
    ],
    distritos: ["Lufa", "Novilhona", "Queixada"],
    pontos: ["Antiga estação da Estrada de Ferro Bahia-Minas"]
  } },

  "Padre Paraíso-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Padre_Para%C3%ADso", blocks: {
    apresentacao: "Padre Paraíso fica no Médio Jequitinhonha, cortada pela BR-116, a rodovia Rio-Bahia. O nome homenageia o padre Agostinho Francisco de Mendonça Paraíso, primeiro desbravador da região.",
    historia: [
      { titulo: "O padre Paraíso, em 1875", texto: "Na segunda metade do século XIX, o padre Agostinho Francisco de Mendonça Paraíso veio para a região para catequizar os índios botocudos. Depois se fixou como fazendeiro de cacau na margem do Rio Marambaia, dando início ao povoamento." },
      { titulo: "São João da Água Vermelha, em 1902", texto: "Por volta de 1902 formou-se o povoado no encontro dos córregos Água Vermelha e São João, com o nome de São João da Água Vermelha. Em 1912 foi construído o primeiro mercado." },
      { titulo: "A rodovia Rio-Bahia", texto: "Por volta de 1945, a rodovia Rio-Bahia cortou o povoado ao meio, trazendo muitos operários e facilitando o comércio. Em 1948 o lugar virou distrito com o nome de Padre Paraíso." },
      { titulo: "Cidade em 1962", texto: "A emancipação veio em 30 de dezembro de 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 17.334 moradores no Censo de 2022. Quem nasce aqui é padre-paraisense. Fica a 664 metros de altura, na BR-116." },
      { titulo: "Trabalho", texto: "Vive do gado, dos serviços e da roça de café, feijão, mandioca, cana e milho." }
    ],
    pontos: ["BR-116, a rodovia Rio-Bahia, cortando a cidade"]
  } },
  "Palmópolis-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Palm%C3%B3polis", blocks: {
    apresentacao: "Palmópolis fica no Vale do Jequitinhonha, perto da divisa com a Bahia, banhada pelo Rio Jucuruçu. O nome vem das muitas palmeiras da região.",
    historia: [
      { titulo: "A poaia, em 1910", texto: "O povoado foi fundado por volta de 1910 pela família de Teófilo Pinto, que chegou à região em busca da poaia, planta medicinal muito vendida na época." },
      { titulo: "Bananeira e Palmares", texto: "Com a chegada de outras famílias, o lugar se chamou Bananeira, pela quantidade de bananeiras, e depois Palmares, pela quantidade de palmeiras. Mais tarde ganhou o nome de Palmópolis." },
      { titulo: "Distrito em 1953, cidade em 1992", texto: "O território foi separado de Rubim e virou distrito de Rio do Prado em 1953. A emancipação veio pela Lei estadual nº 10.704, de 27 de abril de 1992, e a cidade foi instalada em 1º de janeiro de 1993." },
      { titulo: "A cidade hoje", texto: "Tinha 6.301 moradores no Censo de 2022. Quem nasce aqui é palmopolense. Fica a 600 metros de altura, a cerca de 720 km de Belo Horizonte." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com o café como principal cultura." }
    ],
    distritos: ["Dois de Abril"],
    pontos: ["Igreja Matriz de Palmópolis", "Rio Jucuruçu"],
    galeria: [ { url: "palmopolis-igreja-matriz.jpg", legenda: "Igreja Matriz de Palmópolis", credito: "Randal Rnye, Domínio público, via Wikimedia Commons" } ]
  } },
  "Pedra Azul-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Pedra_Azul", blocks: {
    apresentacao: "Pedra Azul fica no Vale do Jequitinhonha e é cidade turística, com centro histórico tombado. Já se chamou Boca da Caatinga, Caatingas e Fortaleza. O nome atual lembra as riquezas minerais do subsolo, como a água-marinha.",
    historia: [
      { titulo: "Boca da Caatinga", texto: "O português Manuel José Botelho fundou a fazenda Pau d'Óleo em 1833, dando início ao primeiro povoamento. O povoado que surgiu nas redondezas recebeu o nome de Nossa Senhora da Conceição da Boca da Caatinga, primeiro nome de Pedra Azul." },
      { titulo: "Caatingas e Fortaleza", texto: "Em 1880 o povoado virou distrito de Caatingas, ligado a Salinas. Em 1892 o nome mudou para Fortaleza, por causa dos paredões de pedra que cercam a cidade, como a Pedra da Rocinha, de 200 metros de altura." },
      { titulo: "Cidade em 1912, Pedra Azul em 1943", texto: "Em 1º de junho de 1912, Fortaleza foi elevada a município. Em 1943 o nome mudou para Pedra Azul, sugestão do escritor pedrazulense Nelson de Faria, da Academia Mineira de Letras." },
      { titulo: "O bamburro de águas-marinhas", texto: "Em 1927 foi descoberto um grande achado de águas-marinhas na fazenda Laranjeira, o que mudou os rumos da cidade e atraiu garimpeiros de toda a região." },
      { titulo: "A cidade hoje", texto: "Tinha 24.410 moradores no Censo de 2022, num município de 1.595 km². Quem nasce aqui é pedra-azulense. O centro histórico é tombado pelo patrimônio histórico, com construções do começo do século XX." }
    ],
    pontos: ["Centro Histórico tombado", "Pedra da Rocinha", "Igreja Matriz"],
    galeria: [ { url: "pedra-azul-centro-historico.jpg", legenda: "Centro Histórico de Pedra Azul", credito: "Igor Dias Rocha, CC BY 2.5, via Wikimedia Commons" } ]
  } },
  "Poté-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Pot%C3%A9", blocks: {
    apresentacao: "Poté fica no Vale do Mucuri, a 42 km de Teófilo Otoni. O nome é de origem indígena: Poté era o chefe de uma aldeia da região, e a palavra também quer dizer abelha negra. O padroeiro é o Senhor Bom Jesus.",
    historia: [
      { titulo: "Terra dos botocudos", texto: "Os primeiros habitantes foram os índios botocudos, dos grupos Potés e Coratans, agricultores pacíficos. O povoamento começou nas vias de ligação entre Teófilo Otoni e Minas Novas: em 1856 já havia várias famílias estabelecidas." },
      { titulo: "O cruzeiro de 1889", texto: "No local da antiga aldeia indígena, Militão Vieira Maia ergueu um cruzeiro em 1889, abençoado pelo vigário de Teófilo Otoni. Entre 1882 e 1883 chegaram colonos que abriram a mata, plantaram e levantaram uma capela." },
      { titulo: "Distrito em 1911, cidade em 1938", texto: "O distrito de Poté foi criado em 30 de agosto de 1911, ligado a Teófilo Otoni. Em 1912 a capela do Senhor Bom Jesus virou paróquia. A emancipação veio pelo Decreto-Lei estadual nº 148, de 17 de dezembro de 1938." },
      { titulo: "A cidade hoje", texto: "Tinha 13.666 moradores no Censo de 2022. Quem nasce aqui é poteense. Fica a 487 metros de altura e faz divisa com Ladainha, Teófilo Otoni, Itambacuri, Malacacheta e Franciscópolis. A região também é conhecida pelas jazidas de água-marinha, topázio e berilo." }
    ],
    distritos: ["Sucanga", "Valão"],
    pontos: ["Igreja do Senhor Bom Jesus"]
  } },
  "Rio do Prado-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Rio_do_Prado", blocks: {
    apresentacao: "Rio do Prado é uma cidade pequena do Vale do Jequitinhonha. O nome vem do Rio Prado, que nasce em Águas Formosas, atravessa o município e entra na Bahia com o nome de Jucuruçu.",
    historia: [
      { titulo: "O Barracão, por volta de 1870", texto: "O povoado surgiu por volta de 1870, quando uma expedição chefiada por um engenheiro francês, vindo das matas do Prado em busca do Rio Jequitinhonha, armou barracas pelo caminho. Na margem de um córrego, armou uma barraca enorme, e o lugar ficou conhecido como Barracão. O fundador do povoado foi Antônio Martins de Figueiredo." },
      { titulo: "Distrito em 1938, Rio do Prado em 1943", texto: "Em 1938 o povoado virou distrito de Barracão, ligado a Jequitinhonha. Em 1943 o distrito passou a se chamar Rio do Prado e foi transferido para o novo município de Rubim." },
      { titulo: "Cidade em 1953", texto: "A emancipação veio pela Lei estadual nº 1.039, de 12 de dezembro de 1953, separada de Rubim, e a cidade foi instalada em 1º de janeiro de 1954. Palmópolis, que era distrito daqui, virou cidade em 1992." },
      { titulo: "A cidade hoje", texto: "Tinha 4.639 moradores no Censo de 2022. Quem nasce aqui é rio-pradense." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com o café como principal cultura de venda." }
    ],
    distritos: ["Vila Formosa de Minas"],
    pontos: ["Rio Prado, que vira Jucuruçu na Bahia"]
  } },
  "Rubelita-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Rubelita", blocks: {
    apresentacao: "Rubelita fica no Norte de Minas, na região do Alto Rio Pardo, perto de Salinas. O nome vem de uma jazida de rubelita, pedra semipreciosa da família das turmalinas, a turmalina vermelha. O padroeiro é o Senhor Bom Jesus.",
    historia: [
      { titulo: "Bom Jesus de Salinas, por volta de 1876", texto: "O povoado começou por volta de 1876, quando Manoel Honório Mendes, apelidado de Manoel Bandeira, chegou e construiu uma igreja dedicada ao Senhor Bom Jesus, em terreno doado por Maria Porteira. Ele saía com uma bandeira pedindo esmolas para a obra. O lugar se chamou Bom Jesus de Salinas e depois Bandeira, por causa das festas religiosas com entrega de bandeira." },
      { titulo: "A pedra rubelita", texto: "O nome atual veio da descoberta de uma jazida de rubelita, que atraiu garimpeiros. Eles ficaram e passaram a viver da extração mineral, do gado e da lavoura." },
      { titulo: "Distrito em 1943, cidade em 1963", texto: "O distrito de Rubelita foi criado em 31 de dezembro de 1943, ligado a Salinas. A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, e a cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 5.679 moradores no Censo de 2022, espalhados por 1.110 km². Quem nasce aqui é rubelitense. Os principais rios são o Salinas, o Vacarias e o São José." },
      { titulo: "Trabalho", texto: "Vive principalmente da roça de milho, feijão, mandioca e cana, além do gado." }
    ],
    distritos: ["Amparo do Sítio", "Lagoa de Baixo"],
    pontos: ["Igreja do Senhor Bom Jesus"]
  } },
  "Rubim-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Rubim", blocks: {
    apresentacao: "Rubim fica no Baixo Jequitinhonha, perto das margens do Rio Rubim do Sul, afluente do Jequitinhonha. O povoado antigo se chamava União, nome escolhido pela harmonia entre os primeiros moradores.",
    historia: [
      { titulo: "O povoado União", texto: "O primeiro desbravador da região foi Tiago José de Almeida. Depois veio Quinto Fernandes Ruas, de família tradicional de Pedra Azul, que comprou as terras abertas e liderou a formação de um pequeno núcleo de moradores chamado União. Por volta de 1918 surgiram as primeiras casas e lojas." },
      { titulo: "Distrito em 1923, cidade em 1943", texto: "Em 1923 foi criado o distrito de Rubim, ligado a Jequitinhonha. Em 1938 o distrito passou para Vigia, hoje Almenara. A emancipação veio pelo Decreto-Lei estadual nº 1.058, de 31 de dezembro de 1943. Rio do Prado, que era distrito daqui, virou cidade em 1953." },
      { titulo: "A cidade hoje", texto: "Tinha 10.298 moradores no Censo de 2022, num município de 965 km². Quem nasce aqui é rubinense. Fica a 784 km de Belo Horizonte e faz divisa com Almenara, Rio do Prado, Felisburgo, Jacinto, Jequitinhonha, Palmópolis e Santo Antônio do Jacinto." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com o café como principal cultura de venda." }
    ],
    distritos: ["Itapiru"],
    pontos: ["Margem do Rio Rubim do Sul"]
  } },
  "Salinas-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Salinas_(Minas_Gerais)", blocks: {
    apresentacao: "Salinas fica no Norte de Minas, na região do Alto Rio Pardo. O nome vem do sal-gema encontrado na região. É conhecida pelo requeijão, pela carne de sol e, principalmente, pelas famosas cachaças: desde 2018 é a Capital Nacional da Cachaça por lei federal. O padroeiro é Santo Antônio.",
    historia: [
      { titulo: "O sal que deu o nome", texto: "O povoamento seguiu o Caminho da Bahia. Por volta de 1698 foram encontrados depósitos de sal-gema na margem do Rio Salinas, produto escasso e muito valioso na época. Com a descoberta do sal, expandiu-se a criação de gado e surgiram as primeiras casas, por volta de 1711." },
      { titulo: "Santo Antônio de Salinas", texto: "A Capela de Santo Antônio de Salinas virou distrito de Rio Pardo de Minas em 1833. O município foi criado em 18 de dezembro de 1880, e a primeira Câmara foi instalada em janeiro de 1883. Em 4 de outubro de 1887 a vila virou cidade. Em 1923 o nome Santo Antônio de Salinas foi reduzido para Salinas." },
      { titulo: "Capital Nacional da Cachaça", texto: "A tradição da cachaça chegou com os baianos que povoaram a região. A partir dos anos 1940, a produção de qualidade ganhou fama. Em 2012 foi instalado o Museu da Cachaça, no antigo aeroporto da cidade. Pela Lei federal nº 13.773, de 19 de dezembro de 2018, Salinas recebeu o título de Capital Nacional da Cachaça." },
      { titulo: "A cidade hoje", texto: "Tinha 40.178 moradores no Censo de 2022. Quem nasce aqui é salinense. Taiobeiras saiu em 1953, e Águas Vermelhas e Rubelita em 1962." }
    ],
    cultura: [
      { titulo: "Museu da Cachaça", texto: "Instalado em 2012 no antigo aeroporto, conta a história da cachaça em Salinas em oito salas, com acervo de garrafas e um moinho." },
      { titulo: "Santo Antônio", texto: "É o padroeiro da cidade. O dia dele, 13 de junho, é feriado municipal." }
    ],
    distritos: ["Ferreirópolis", "Nova Fátima de Salinas", "Nova Matrona"],
    pontos: ["Museu da Cachaça", "Igreja Matriz de Santo Antônio"],
    galeria: [ { url: "salinas-igreja-santo-antonio.jpg", legenda: "Igreja Matriz de Santo Antônio", credito: "Tiago Macedo, CC BY-SA 3.0, via Wikimedia Commons" } ]
  } },

  "Salto da Divisa-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Salto_da_Divisa", blocks: {
    apresentacao: "Salto da Divisa fica no Vale do Jequitinhonha, na divisa com a Bahia. O nome vem do salto, a queda de água mais importante do Rio Jequitinhonha, bem na divisa das antigas capitanias.",
    historia: [
      { titulo: "Quartel do Salto", texto: "A região começou a ser explorada entre 1550 e 1660, pelas entradas e bandeiras, mas os primeiros moradores só se fixaram no século XIX. O tráfego de canoas no Rio Jequitinhonha, então chamado Rio Grande de Belmonte, era intenso, e para coibir o contrabando de ouro e diamantes o governo da Bahia instalou um posto policial na região. Ao redor do quartel surgiu o povoado, chamado Quartel do Salto." },
      { titulo: "Salto Grande, em 1871", texto: "Em 12 de outubro de 1871 foi criado o distrito de Salto Grande, ligado a São Miguel de Jequitinhonha, hoje Jequitinhonha. Em 1938 o distrito passou para Vigia, hoje Almenara, e em 1943 para Jacinto, quando ganhou o nome de Salto da Divisa." },
      { titulo: "Cidade em 1948", texto: "A emancipação veio pela Lei estadual nº 336, de 27 de dezembro de 1948. Santa Maria do Salto, que era distrito daqui, virou cidade em 1962." },
      { titulo: "A cidade hoje", texto: "Tinha 6.110 moradores no Censo de 2022, num município de 938 km². Quem nasce aqui é saltense. Fica a 173 metros de altura e faz divisa com Jordânia, Jacinto, Santa Maria do Salto e cidades baianas." }
    ],
    natureza: [
      { titulo: "O salto do Jequitinhonha", texto: "As cachoeiras do salto, que deram nome à cidade, ficaram submersas com a Usina de Itapebí." }
    ],
    pontos: ["Margem do Rio Jequitinhonha"]
  } },
  "Santa Maria do Salto-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Santa_Maria_do_Salto", blocks: {
    apresentacao: "Santa Maria do Salto é uma cidade pequena do Vale do Jequitinhonha, perto da divisa com a Bahia. O nome Santa Maria homenageia Maria, esposa do fundador da cidade.",
    historia: [
      { titulo: "José Joaquim Cabral, em 1936", texto: "O fundador foi José Joaquim Cabral, lavrador vindo de Ituaçu, no interior da Bahia, em busca de terras para madeira e lavoura. Em 1937 chegaram novas famílias, e em 1938 foi criada a primeira escola do lugar." },
      { titulo: "Povoado de Santa Maria", texto: "O arraial recebeu o nome de Santa Maria em homenagem à esposa do fundador. Em 1942 foi aberta a primeira estrada ligando o lugar a Jacinto e Almenara. O povoado pertenceu a Jacinto e depois a Salto da Divisa, quando ganhou o nome de Santa Maria do Salto." },
      { titulo: "Distrito em 1948, cidade em 1962", texto: "O distrito foi criado em 27 de dezembro de 1948, ligado a Salto da Divisa. A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, e a cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 4.755 moradores no Censo de 2022. Quem nasce aqui é santa-mariense. Fica a 220 metros de altura." },
      { titulo: "Trabalho", texto: "Vive do gado e da roça de subsistência, com café, banana e cana." }
    ]
  } },

  "Santo Antônio do Jacinto-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Santo_Ant%C3%B4nio_do_Jacinto", blocks: {
    apresentacao: "Santo Antônio do Jacinto fica no Vale do Jequitinhonha, perto da divisa com a Bahia. O nome homenageia Santo Antônio, santo de devoção dos fundadores, completado com o nome de Jacinto, município a que pertencia.",
    historia: [
      { titulo: "Povoado de Santo Antônio, em 1934", texto: "Os primeiros moradores vieram de outras regiões de Minas e da Bahia para trabalhar na agricultura. Em 1934, Altino Trindade, Antônio José Ferreira, Teodoro Ferreira de Queirós, José Cascalho dos Santos, Clemente Rocha Bandeira e José Adrião Bandeira fundaram o povoado de Santo Antônio. A terra fértil e o clima bom atraíram novos moradores, e o povoado cresceu rápido." },
      { titulo: "Distrito em 1948, cidade em 1963", texto: "O distrito de Santo Antônio do Jacinto foi criado em 27 de dezembro de 1948, ligado a Jacinto. A emancipação veio pela Lei estadual nº 2.764, de 30 de dezembro de 1962, e a cidade foi instalada em 1º de março de 1963." },
      { titulo: "A cidade hoje", texto: "Tinha 10.327 moradores no Censo de 2022. Quem nasce aqui é santo-antoniense. Faz divisa com Jacinto, Palmópolis, Rubim, Santa Maria do Salto e Guaratinga, na Bahia." }
    ],
    distritos: ["Catajás"],
    pontos: ["Povoado de Cristianópolis"]
  } },
  "Serro-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Serro", blocks: {
    apresentacao: "Serro é uma das cidades mais antigas de Minas Gerais, na Serra do Espinhaço, cercada de serras, morros, rios e cachoeiras. É a terra do famoso Queijo do Serro, e seu centro histórico foi o primeiro conjunto urbano tombado pelo IPHAN no Brasil, em 1938.",
    historia: [
      { titulo: "Ivituruí, o morro frio", texto: "O nome da região, dado pelos índios, era Ivituruí, que no tupi-guarani quer dizer morro frio. Daí veio Serro Frio, depois só Serro." },
      { titulo: "Arraial do ouro, em 1701", texto: "Em 1701 teve início o arraial que daria origem ao Serro, centro da exploração de ouro na região. A africana Jacinta de Siqueira teve papel importante na fundação e no povoamento da cidade." },
      { titulo: "Vila do Príncipe, em 1714", texto: "Em 29 de janeiro de 1714 a povoação virou vila e município com o nome de Vila do Príncipe. Em 1720 passou a ser sede da comarca do Serro do Frio, uma das quatro primeiras comarcas de Minas. Em 6 de março de 1838 foi elevada a cidade, com o nome de Serro." },
      { titulo: "Primeira cidade tombada do Brasil", texto: "Em 1938, o conjunto urbano e paisagístico do Serro foi tombado pelo IPHAN, tornando-se a primeira cidade brasileira a receber esse registro. As igrejas e os casarões coloniais guardam mais de três séculos de história." },
      { titulo: "A cidade hoje", texto: "Tinha 21.952 moradores no Censo de 2022, num município de 1.218 km², a 325 km de Belo Horizonte. Quem nasce aqui é serrano. É terra de personagens ilustres, como Teófilo Otoni e João Pinheiro." }
    ],
    cultura: [
      { titulo: "Queijo do Serro", texto: "O modo artesanal de fazer o Queijo do Serro virou patrimônio cultural imaterial de Minas Gerais em 2002, reconhecido também pelo IPHAN. A pecuária leiteira é a principal base econômica da cidade, e grande parte do leite vira queijo. A Festa do Queijo é comemorada no feriado de 7 de setembro." }
    ],
    distritos: ["Clementino", "Milho Verde", "Pedro Lessa", "São Gonçalo do Rio das Pedras", "Três Barras da Estrada Real"],
    pontos: ["Centro histórico tombado", "Igreja de Santa Rita, no alto da escadaria de pedra", "Distrito de Milho Verde"],
    galeria: [ { url: "serro-igreja-santa-rita.jpg", legenda: "Igreja de Santa Rita do Serro", credito: "Ricardo Moraleida, CC BY-SA 2.0, via Wikimedia Commons" } ]
  } },
  "Setubinha-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Setubinha", blocks: {
    apresentacao: "Setubinha fica no Vale do Mucuri. O nome vem do Rio Setubinha, afluente menor do Rio Setúbal, batizado por portugueses vindos da cidade de Setúbal, em Portugal. A padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "Primeiras casas, por volta de 1840", texto: "Por volta de 1830, a região foi visitada por Jerônimo, português cobrador de impostos e guarda-mor do Império, que resolveu ficar. As terras eram sesmaria de uma família de Setúbal, em Portugal: o rio principal recebeu o nome de Setúbal e um afluente menor, o de Setubinha. A família Batista de Miranda construiu as primeiras casas por volta de 1840. As expedições de Teófilo Benedito Otoni rumo ao Vale do Mucuri passaram por aqui em 1847 e 1852." },
      { titulo: "Distrito e paróquia", texto: "O distrito de Santo Antônio do Setubinha foi criado em 1865, ligado a Minas Novas, e a paróquia de Nossa Senhora da Conceição em 1880. A Igreja Imaculada Conceição, de 1905, foi levantada por um imigrante italiano. Em 1923 Setubinha passou a ser distrito de Malacacheta." },
      { titulo: "Cidade em 1995", texto: "A primeira tentativa de emancipação, em 1965, foi derrotada nas urnas. Em 1995, o movimento liderado pelo vereador Teófilo Barbosa Neto venceu o plebiscito com mais de 90% dos votos, e a Lei estadual nº 12.030, de 21 de dezembro de 1995, criou o município, separado de Malacacheta. A cidade foi instalada em 1º de janeiro de 1997." },
      { titulo: "A cidade hoje", texto: "Tinha 9.917 moradores no Censo de 2022. Quem nasce aqui é setubinhense. Faz divisa com Novo Cruzeiro, Minas Novas, Malacacheta, Angelândia, Ladainha e Capelinha." }
    ],
    distritos: ["Palmeiras do Vale"],
    pontos: ["Igreja Imaculada Conceição, de 1905"]
  } },

  "Taiobeiras-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Taiobeiras", blocks: {
    apresentacao: "Taiobeiras fica no norte de Minas, na região de Salinas. O nome vem da taioba, planta de folha grande que era abundante por aqui. Hoje é cidade de comércio forte, confecção de roupas e roça de mandioca.",
    historia: [
      { titulo: "Sítio Bom Jardim e os tropeiros", texto: "O começo foi no antigo Sítio Bom Jardim, onde passavam as estradas que ligavam Teófilo Otoni ao sertão da Bahia e a Brejo das Almas, hoje Francisco Sá, e Montes Claros. Viajantes e tropeiros paravam por aqui, e o povoado nasceu com a capela e o cemitério mandados construir por Vitoriano Pereira da Costa." },
      { titulo: "Distrito em 1911", texto: "Em 30 de agosto de 1911, Taiobeiras virou distrito de Rio Pardo. Em 1923 passou para Salinas, com o nome de Bom Jardim de Taiobeiras, e em 1938 o nome voltou a ser só Taiobeiras." },
      { titulo: "Cidade em 1953", texto: "A Lei estadual nº 1.039, de 12 de dezembro de 1953, separou Taiobeiras de Salinas e criou o município, instalado em 1º de janeiro de 1954. Em 1955 chegou a primeira luz elétrica, de uma pequena barragem no rio Grama, que acendia a cidade por duas horas toda noite. Berizal, que era distrito daqui, virou cidade em 1995." },
      { titulo: "A cidade hoje", texto: "Tinha 33.050 moradores no Censo de 2022. Quem nasce aqui é taiobeirense." },
      { titulo: "Trabalho", texto: "Vive do comércio, da confecção de roupas, da mandioca, da apicultura, que é a criação de abelhas para mel, e das pedreiras de pedra ornamental." }
    ],
    distritos: ["Mirandópolis"],
    pontos: ["Comércio e confecção de roupas da cidade"]
  } },
  "Veredinha-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Veredinha", blocks: {
    apresentacao: "Veredinha fica no Alto Jequitinhonha, entre Turmalina e Capelinha, cortada pelos rios Itamarandiba e Araçuaí. Nasceu de uma vendinha de tropeiros e hoje é conhecida pelo Coral Vozes das Veredas e pela Festa do Peão de Boiadeiro.",
    historia: [
      { titulo: "Vendinhas, a venda dos tropeiros", texto: "O povoado começou como ponto de parada dos tropeiros, que viajavam com burros carregados de mercadoria. Eles levantaram uma venda coberta de piteira, abriram roça e o lugar ficou conhecido como Vendinhas, porque só havia uma venda. Um dos primeiros moradores foi João Cordeiro de Azevedo." },
      { titulo: "A imagem que veio de burro, em 1851", texto: "Foi construída uma capela de Nossa Senhora do Patrocínio onde havia um cemitério antigo. A imagem da santa veio da Itália até Diamantina e chegou ao povoado em lombo de burro, no dia 8 de maio de 1851. Em 1877 o nome mudou para Veredinha, por causa das veredas que existem ao redor da cidade." },
      { titulo: "Distrito e cidade", texto: "O distrito de Veredinha foi criado em 1875, ligado a Minas Novas. Em 1948 passou para o município de Turmalina. A Lei estadual nº 12.030, de 21 de dezembro de 1995, criou o município de Veredinha, separado de Turmalina, instalado em 1º de janeiro de 1997." },
      { titulo: "A cidade hoje", texto: "Tinha 5.181 moradores no Censo de 2022. Quem nasce aqui é veredinhense. Faz divisa com Capelinha, Carbonita, Itamarandiba e Turmalina, a cerca de 496 km de Belo Horizonte." },
      { titulo: "Trabalho", texto: "Vive do gado, dos serviços e da roça de café, arroz, feijão, cana e milho, com plantações de eucalipto para carvão vegetal." }
    ],
    cultura: [
      { titulo: "Festa do Peão de Boiadeiro", texto: "É a festa mais tradicional da cidade, realizada no fim de abril. Começou como queima do Judas e virou uma grande festa que reúne uma legião de pessoas montadas em animais." },
      { titulo: "Coral Vozes das Veredas", texto: "O coral, também chamado Coral das Meninas de Veredinha, já se apresentou no Palácio das Artes e no Palácio da Liberdade, em Belo Horizonte, e gravou o CD Um Canto Novo num Cantinho do Vale, em 2005. Junto com o artesanato local, projetou Veredinha para o Brasil." }
    ],
    natureza: [
      { titulo: "Veredas e cerrado", texto: "A vegetação é de cerrado, e o município é cortado pelo rio Itamarandiba e pelo rio Araçuaí. As veredas ao redor da cidade deram o nome ao lugar." }
    ],
    distritos: ["Mendonça"],
    pontos: ["Igreja de Nossa Senhora do Patrocínio", "Veredas ao redor da cidade"]
  } },
  "Virgem da Lapa-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Virgem_da_Lapa", blocks: {
    apresentacao: "Virgem da Lapa fica no Vale do Jequitinhonha, entre os rios Araçuaí e Jequitinhonha. O nome é homenagem a Nossa Senhora da Lapa, cuja imagem, conta a tradição, foi encontrada por garimpeiros da região.",
    historia: [
      { titulo: "Terra dos aranãs e dos garimpeiros", texto: "A região era habitada pelos índios aranãs. Com a colonização, garimpeiros chegaram em busca de pedras preciosas. Em 1729, o português Antônio Pereira dos Santos, capitão-mor e senhor de numerosa escravatura, recebeu uma sesmaria, que é uma grande doação de terras da Coroa, entre a margem esquerda do rio Araçuaí e a margem direita do rio Jequitinhonha, então território de Minas Novas." },
      { titulo: "São Domingos do Araçuaí", texto: "O garimpo cresceu e a descoberta da imagem de Nossa Senhora da Lapa fez nascer o povoado de São Domingos do Araçuaí. A paróquia foi criada em 1840. Em 14 de setembro de 1891, o lugar virou distrito, desmembrado de Minas Novas e anexado a Araçuaí." },
      { titulo: "Cidade em 1948", texto: "A Lei estadual nº 336, de 27 de dezembro de 1948, elevou Virgem da Lapa a cidade, separada de Araçuaí. O município foi instalado em 1º de janeiro de 1949. Coronel Murta, que era distrito daqui, virou cidade em 1953." },
      { titulo: "A cidade hoje", texto: "Tinha 11.804 moradores no Censo de 2022. Quem nasce aqui é virgem-lapense. Faz divisa com Rubelita, Araçuaí, Francisco Badaró, Berilo, Coronel Murta, Grão Mogol e Josenópolis." }
    ],
    cultura: [
      { titulo: "Nossa Senhora da Lapa", texto: "É a padroeira que dá nome à cidade. A tradição conta que a imagem da santa foi encontrada por garimpeiros da região, e a devoção segue forte no município." }
    ],
    distritos: ["São João do Vacaria"],
    pontos: ["Igreja de Nossa Senhora da Lapa"]
  } },

  "Berilo-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Berilo_(Minas_Gerais)", blocks: {
    apresentacao: "Berilo fica às margens do Rio Araçuaí, no Vale do Jequitinhonha. O nome vem do berilo, pedra preciosa encontrada em abundância na região. É considerado o município com maior número de comunidades quilombolas de Minas Gerais, e a padroeira é Nossa Senhora da Conceição.",
    historia: [
      { titulo: "Ouro no Córrego da Água Suja, em 1727", texto: "No início do século XVIII, bandeirantes paulistas liderados por Sebastião Leme do Prado procuravam ouro no interior mineiro. Encontraram grande quantidade onde o Rio Araçuaí encontra o Córrego da Água Suja e começaram ali um povoado, em 1727. Dois anos depois, com cerca de mil moradores atraídos pela notícia do ouro, foi criado o Distrito de Nossa Senhora da Conceição de Água Suja." },
      { titulo: "Água Limpa e depois Berilo", texto: "Em 1887 o distrito passou a se chamar Água Limpa, ligado ao município de Minas Novas. Em 7 de setembro de 1923, a Lei estadual nº 843 trocou o nome para Berilo, por causa da pedra preciosa encontrada com grande abundância na região." },
      { titulo: "Cidade em 1963", texto: "A Lei estadual nº 2.764, de 30 de dezembro de 1962, separou Berilo de Minas Novas e criou o município, instalado em 1º de março de 1963. José Gonçalves de Minas, que era distrito daqui, virou cidade em 1995." },
      { titulo: "A cidade hoje", texto: "Tinha 9.826 moradores no Censo de 2022, mais da metade na zona rural. Quem nasce aqui é berilense. Faz divisa com Virgem da Lapa, Francisco Badaró, Chapada do Norte, José Gonçalves de Minas, Cristália e Grão Mogol." }
    ],
    cultura: [
      { titulo: "Comunidades quilombolas", texto: "Berilo é considerado o município com maior número de comunidades quilombolas de Minas Gerais, guardando memória, festas e tradições do povo negro do Vale." },
      { titulo: "Casarão do Inconfidente", texto: "O Sobrado de Domingues de Abreu Vieira, casarão do século XVIII às margens do Rio Araçuaí, é ligado à época da Inconfidência Mineira e foi tombado pelo IEPHA em 2001. A Igreja Matriz Nossa Senhora da Conceição é tombada pelo IPHAN desde 1974." }
    ],
    distritos: ["Lelivéldia"],
    pontos: ["Igreja Matriz Nossa Senhora da Conceição", "Casarão do Inconfidente Domingues de Abreu Vieira", "Margens do Rio Araçuaí"]
  } },

  "Botumirim-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Botumirim", blocks: {
    apresentacao: "Botumirim fica no Alto Jequitinhonha, na Serra do Cantagalo, continuação da Serra do Espinhaço. O nome, de origem tupi, quer dizer serra pequena, lembrando o nome antigo do povoado: Serrinha. É terra de serras, ribeirões e do Rio Itacambiruçu, vizinha do Parque Nacional das Sempre Vivas.",
    historia: [
      { titulo: "Serrinha, terra de diamante e café", texto: "O povoado chamava-se Serrinha e nasceu do garimpo: bandeirantes e forasteiros vieram atrás do ouro e do diamante que fizeram de Grão Mogol, no século XIX, um dos centros da mineração de diamantes de Minas. O que fixou o povo na terra foi a fertilidade do solo, sobretudo para o café." },
      { titulo: "Distrito de Grão Mogol em 1943", texto: "O distrito de Botumirim foi criado em 31 de dezembro de 1943, com terras desmembradas de Cristália e Itacambira, ligado ao município de Grão Mogol. O nome novo, serra pequena em tupi, manteve a ligação com a antiga Serrinha." },
      { titulo: "Cidade em 1963", texto: "A Lei estadual nº 2.764, de 30 de dezembro de 1962, separou Botumirim de Grão Mogol e criou o município, instalado em 1º de março de 1963. Em 1982 foram criados os distritos de Adão Colares e Santa Cruz do Botumirim." },
      { titulo: "A cidade hoje", texto: "Tinha 5.790 moradores no Censo de 2022, em território grande de serra, com pouca gente por quilômetro quadrado. Quem nasce aqui é botumiriense." }
    ],
    natureza: [
      { titulo: "Serra do Espinhaço e Rio Itacambiruçu", texto: "O município está na Cordilheira do Espinhaço, Reserva da Biosfera reconhecida pela UNESCO, na Serra do Cantagalo. É banhado por vários ribeirões e tem o Rio Itacambiruçu como principal fonte de água, o mesmo que alimenta a Usina Hidrelétrica de Irapé, inaugurada em 2006. O Parque Estadual de Botumirim fica no território do município, vizinho do Parque Nacional das Sempre Vivas." }
    ],
    distritos: ["Adão Colares", "Santa Cruz do Botumirim"],
    pontos: ["Serra do Cantagalo", "Rio Itacambiruçu", "Parque Estadual de Botumirim"]
  } },
  "Caraí-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Cara%C3%AD", blocks: {
    apresentacao: "Caraí fica no Vale do Mucuri, terra das pedras preciosas e da cerâmica famosa. O padroeiro é São José, e a cidade é conhecida como Cidade Amizade.",
    historia: [
      { titulo: "Terra dos botocudos", texto: "Antes da cidade, a região era morada dos índios botocudos. No começo dos anos 1800, uma expedição saiu de Minas Novas rumo ao litoral da Bahia passando por Marambaia. Em 1875, o padre Agostinho Francisco Paraíso pregou na mata da região." },
      { titulo: "Irmãos Coimbra e a capela de São José", texto: "Em 1894, Joaquim e Vicente Coimbra chegaram de Grão-Mogol atrás de pedras preciosas e resolveram ficar, trabalhando na roça. Eles levantaram a capela de São José, e o povoado nasceu em volta dela, com o nome de São José do Lagedo, também chamado de São José dos Coimbras." },
      { titulo: "Pedras preciosas e roça", texto: "O lugar cresceu com as lavras de pedras preciosas, com a agricultura e com as visitas dos padres que vinham de Araçuaí fazer missão." },
      { titulo: "Distrito em 1911, cidade em 1948", texto: "Virou distrito de Araçuaí em 30 de agosto de 1911, já com o nome de Caraí. Em 1943 passou a ser distrito de Novo Cruzeiro. Virou município em 27 de dezembro de 1948 e foi instalada em 1º de janeiro de 1949. Padre Paraíso, que era distrito daqui, virou cidade em 1962." },
      { titulo: "O nome Caraí", texto: "O nome vem da palavra tupi kara'í, que era como os índios chamavam o homem branco." },
      { titulo: "A cidade hoje", texto: "Tinha 19.548 moradores no Censo de 2022 e fica a 536 km de Belo Horizonte. Quem nasce aqui é caraiense. Faz divisa com Padre Paraíso, Catuji, Itaipé, Novo Cruzeiro, Araçuaí, Ponto dos Volantes, Novo Oriente de Minas e Teófilo Otoni. A região turística é a das Pedras Preciosas." },
      { titulo: "Trabalho", texto: "Vive da roça, do gado e do leite, do mel, da mandioca e do comércio. A cerâmica daqui é famosa: a Mestra Noemisa Batista, nascida em Caraí, fez peças que foram parar em museu." }
    ],
    cultura: [
      { titulo: "Festa de São José", texto: "São José é o padroeiro da cidade, festejado em 19 de março, com novena na Igreja Matriz." },
      { titulo: "Folias de Reis do Maranhão", texto: "No distrito de Maranhão, a Folia de Reis sai de 25 de dezembro a 6 de janeiro, com viola, sanfona e caixa. É patrimônio registrado das Folias de Minas." },
      { titulo: "Cerâmica de Caraí", texto: "A cerâmica feita com barro e pigmentos da terra é uma das marcas da cidade. A Mestra Noemisa Batista (1947–2024) é o nome mais conhecido dessa arte." }
    ],
    natureza: [
      { titulo: "Rios e cachoeiras", texto: "Os rios da região são o Marambaia, o Mucuri e os ribeirões Piauí, São José, Santana e Santa Cruz. Na zona rural tem as cachoeiras do Batatal, do Veridiano e Paraíso: o certo é ir com um morador que conheça o caminho, porque não tem placa." }
    ],
    bairros: ["Centro", "São Pedro", "Vila Altamira", "Vila Nova"],
    distritos: ["Marambainha", "Maranhão", "Ponto do Marambaia", "Queixadinha", "Ribeirão de Santana", "Santa Luzia dos Corujas"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Escola Estadual de Caraí, a maior da cidade, Professor Abgar Renault e Dom José de Haas, no Centro; Orlando Tavares, no Ponto do Marambaia; e o anexo rural da Dom José de Haas, na comunidade Ribeirão de Santana.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura (principais)", texto: "Creche Tia Soraria (bairro São Pedro), Primeiro de Maio, Quinze de Novembro, Santa Terezinha, Olegário Maciel, Araão Reis e Educação Infantil Fofão, no Centro. Tem muitas outras nas comunidades rurais e nos distritos.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Igreja Matriz de São José, na Praça Frei Egídio", "Museu a Céu Aberto, com obras dos artesãos da cidade", "Igreja de Marambainha", "Cachoeiras do Batatal, do Veridiano e Paraíso, na zona rural"],
    galeria: [
      { url: "/velocidade-img-12.jpg", descricao: "Igreja católica de Marambainha, distrito de Caraí", credito: "jonas gonsalves, CC BY 3.0, via Wikimedia Commons" }
    ]
  } },
  /* CARBONITA-WIKI-21-12: todas as informacoes uteis reescritas,
     a pedido da Adellia. Sem foto de monumento com licenca livre
     no Commons em 21/12 (so brasao e mapa). */
  "Carbonita-MG": { status: "revisao", updatedAt: "21/12/2026", fonteWiki: "https://pt.wikipedia.org/wiki/Carbonita", blocks: {
    apresentacao: "Carbonita fica no Alto Jequitinhonha, vizinha de Turmalina, na beira da BR-367. O nome lembra o carvão de pedra que existe debaixo da terra daqui.",
    historia: [
      { titulo: "Começo com os bandeirantes", texto: "A história do lugar começa por volta de 1750, com a passagem dos bandeirantes pela região, em busca de ouro e pedras." },
      { titulo: "Barreiras e a capela da Conceição", texto: "O fazendeiro Manoel Barreiros doou a terra pra levantar a capela de Nossa Senhora da Conceição, e o povoado nasceu em volta dela com o nome de Barreiras." },
      { titulo: "Distrito de Itamarandiba em 1862", texto: "Em 1862, o lugar virou distrito de Itamarandiba, ainda com o nome de Barreiras." },
      { titulo: "Nome Carbonita em 1943", texto: "Em 1943, o nome mudou pra Carbonita: é a junção de carvão com ita, que em tupi quer dizer pedra, por causa do carvão de pedra encontrado no subsolo da região." },
      { titulo: "Cidade em 1963", texto: "Carbonita virou município em 3 de março de 1963, separando-se de Itamarandiba." },
      { titulo: "A cidade hoje", texto: "Tinha 8.512 moradores no Censo de 2022 e fica a 421 km de Belo Horizonte. Faz divisa com Turmalina, Veredinha, Itamarandiba e Diamantina. O acesso principal é pela BR-367." },
      { titulo: "Trabalho", texto: "A cidade vive muito do carvão vegetal, feito do eucalipto plantado na região, além da roça e do comércio." }
    ],
    natureza: [
      { titulo: "Rios", texto: "Os rios da região são o Jequitinhonha, o Araçuaí e o Soledade, que cortam as terras do município." }
    ],
    bairros: ["Centro", "Água Branca", "Boa Vista", "Monte Belo"],
    distritos: ["Abadia", "Mercadinho", "Monte Belo", "Santana"],
    educacao: [
      { titulo: "Escolas do estado", texto: "Coronel Coimbra, no Centro, e Mestra Aurora, no bairro Água Branca.", fonte: "Censo Escolar do Inep" },
      { titulo: "Escolas da prefeitura", texto: "Dona Cina, a maior da cidade, no Centro; Educação Infantil Prefeito José Lemos, em Monte Belo; Creche Mestra Zefina, no bairro Boa Vista; e as escolas de Abadia, de Santana, Santo Antônio do Mercadinho, Antônia Pereira Rocha e Núcleo da Estiva, nos distritos e na zona rural.", fonte: "Censo Escolar do Inep" }
    ],
    pontos: ["Igreja de Nossa Senhora da Conceição, a padroeira", "BR-367 cortando a região", "Rios Jequitinhonha, Araçuaí e Soledade"]
  } }
  /* As outras 42 cidades: sem entrada de propósito = não iniciada. */
};
