/**
 * Registro centralizado de imagens editoriais do MYTOS.
 *
 * REGRA DE OURO: nenhuma imagem entra aqui sem procedência verificável.
 * Cada item declara a página original da obra e a licença TAL COMO consta
 * naquela página — conferida arquivo por arquivo, nunca presumida a partir
 * do padrão de um acervo.
 *
 * Campos preenchidos APENAS com o que foi verificado na página do arquivo:
 * nenhuma autoria, data, instituição ou licença foi inferida.
 *
 * HIERARQUIA editorial (não negociável):
 *   conteúdo -> fontes -> imagens/créditos -> livros -> link comercial
 */

import type { EditorialImage } from "./types";

/**
 * Imagens servidas localmente: o build não depende de hotlink externo e o
 * export estático continua funcionando. `local` é a versão web e
 * `localSm` a versão mobile.
 */
export const EDITORIAL_IMAGES: EditorialImage[] = [
  /* ---------------------- ARTIGO: prometeu-e-o-fogo ---------------------- */
  {
    id: "prometeu-fuger-o-fogo",
    title:
      "Prometheus Brings Fire to Mankind (ou The Creation of Man by Prometheus)",
    author: "Heinrich Füger",
    date: "1790 ou c. 1817",
    institution: "Sem coleção específica declarada na página do arquivo",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Heinrich_fueger_1817_prometheus_brings_fire_to_mankind.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Heinrich Füger, Prometheus Brings Fire to Mankind (1790 ou c. 1817) — Domínio público, via Wikimedia Commons.",
    alt: "Prometeu com uma tocha acesa erguida ao alto, enquanto uma figura sentada se abriga ao lado",
    caption:
      "Prometeu leva o fogo aos humanos: a tocha acesa em segundo plano é o gesto que Hesíodo descreve.",
    local: "/images/articles/prometeu/fuger-prometeu-o-fogo.jpg",
    localSm: "/images/articles/prometeu/fuger-prometeu-o-fogo-sm.jpg",
    localWebp: "/images/articles/prometeu/fuger-prometeu-o-fogo.webp",
    localSmWebp: "/images/articles/prometeu/fuger-prometeu-o-fogo-sm.webp",
    width: 1400,
    height: 1995,
  },
  {
    id: "prometeu-rubens-acorrentado",
    title: "Prometheus Bound",
    author: "Frans Snyders e Peter Paul Rubens",
    date: "c. 1611–1612",
    institution: "Philadelphia Museum of Art (conforme a página do arquivo)",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rubens_-_Prometheus_Bound.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Frans Snyders e Peter Paul Rubens, Prometheus Bound (c. 1611–1612) — Domínio público, via Wikimedia Commons.",
    alt: "Prometeu acorrentado a uma rocha enquanto uma águia devora seu fígado",
    caption:
      "O castigo na tradição grega: acorrentado e submetido a uma ave que consome o fígado sem pausa.",
    local: "/images/articles/prometeu/rubens-prometeu-acorrentado.jpg",
    localSm: "/images/articles/prometeu/rubens-prometeu-acorrentado-sm.jpg",
    localWebp: "/images/articles/prometeu/rubens-prometeu-acorrentado.webp",
    localSmWebp: "/images/articles/prometeu/rubens-prometeu-acorrentado-sm.webp",
    width: 1280,
    height: 1479,
  },
  {
    id: "prometeu-jordaens-acorrentado",
    title: "Prometheus Bound",
    author: "Jacob Jordaens",
    date: "c. 1640",
    institution: "Sem coleção específica declarada na página do arquivo",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Jacob_Jordaens_-_Prometheus_bound.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Jacob Jordaens, Prometheus Bound (c. 1640) — Domínio público, via Wikimedia Commons.",
    alt: "Prometeu amarrado entre raízes, com a águia sobre o peito, em composição vertical",
    caption:
      "Outra leitura do mesmo castigo: o corpo invertido entre raízes, sem cenário, apenas a pena.",
    local: "/images/articles/prometeu/jordaens-prometeu-acorrentado.jpg",
    localSm: "/images/articles/prometeu/jordaens-prometeu-acorrentado-sm.jpg",
    localWebp: "/images/articles/prometeu/jordaens-prometeu-acorrentado.webp",
    localSmWebp: "/images/articles/prometeu/jordaens-prometeu-acorrentado-sm.webp",
    width: 718,
    height: 992,
  },
  /* --------------------- ARTIGO: de-onde-vieram-as-fadas ------------------- */
  {
    id: "fadas-rackham-anel",
    title: "The Fairy Ring (ilustração de A Midsummer Night's Dream)",
    author: "Arthur Rackham",
    date: "1908",
    institution: "Sem coleção específica declarada na página do arquivo",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rackham_fairy_ring.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Arthur Rackham, The Fairy Ring, 1908, em A Midsummer Night's Dream — Domínio público, via Wikimedia Commons.",
    alt: "Fadas dançando em círculo numa clareira ao redor de um carvalho antigo",
    caption:
      "O círculo de fadas no bosque: exatamente a imagem que o artigo descreve como fixação moderna do arquétipo.",
    local: "/images/articles/fadas/rackham-anel-de-fadas.jpg",
    localSm: "/images/articles/fadas/rackham-anel-de-fadas-sm.jpg",
    width: 367,
    height: 576,
  },
  {
    id: "fadas-rackham-gretel",
    title: "Clever Gretel (ilustração de Grimm's Fairy Tales)",
    author: "Arthur Rackham",
    date: "1900",
    institution: "Sem coleção específica declarada na página do arquivo",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Clever_Gretel_Rackham_1900.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Arthur Rackham, Clever Gretel, 1900, em Grimm's Fairy Tales — Domínio público, via Wikimedia Commons.",
    alt: "Ilustração de Rackham para o conto Clever Gretel, com figuras em movimento numa rua de aldeão",
    caption:
      "A ilustração como fixador do aspecto: a cena que o leitor reconhece hoje foi desenhada, não colhida.",
    local: "/images/articles/fadas/rackham-gretel.jpg",
    localSm: "/images/articles/fadas/rackham-gretel-sm.jpg",
    localWebp: "/images/articles/fadas/rackham-gretel.webp",
    localSmWebp: "/images/articles/fadas/rackham-gretel-sm.webp",
    width: 347,
    height: 488,
  },
  {
    id: "fadas-rackham-english-fairy-tales-10",
    title: "English Fairy Tales, prancha 10 (edição ilustrada)",
    author: "Arthur Rackham",
    date: "1918",
    institution: "Maastricht University Collection",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:MU_KPB_010_-_English_Fairy_Tales_10.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Arthur Rackham, English Fairy Tales (1918), Maastricht University Collection — Domínio público, via Wikimedia Commons.",
    alt: "Prancha de Arthur Rackham para English Fairy Tales, com cena de aldeão e figuras fantásticas",
    caption:
      "Prancha de uma edição ilustrada: o livro impresso como vetor de circulação do folclore europeu.",
    local: "/images/articles/fadas/rackham-english-fairy-tales-10.jpg",
    localSm: "/images/articles/fadas/rackham-english-fairy-tales-10-sm.jpg",
    localWebp: "/images/articles/fadas/rackham-english-fairy-tales-10.webp",
    localSmWebp: "/images/articles/fadas/rackham-english-fairy-tales-10-sm.webp",
    width: 623,
    height: 804,
  },
  {
    id: "fadas-rackham-english-fairy-tales-20",
    title: "English Fairy Tales, prancha 20 (edição ilustrada)",
    author: "Arthur Rackham",
    date: "1918",
    institution: "Maastricht University Collection",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:MU_KPB_010_-_English_Fairy_Tales_20.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Arthur Rackham, English Fairy Tales (1918), Maastricht University Collection — Domínio público, via Wikimedia Commons.",
    alt: "Prancha de Arthur Rackham para English Fairy Tales, cena de mesa com figuras agrupadas e comida",
    caption:
      "Mais uma prancha do mesmo conjunto: a distância entre a tradição oral e o livro ilustrado comercial.",
    local: "/images/articles/fadas/rackham-english-fairy-tales-20.jpg",
    localSm: "/images/articles/fadas/rackham-english-fairy-tales-20-sm.jpg",
    localWebp: "/images/articles/fadas/rackham-english-fairy-tales-20.webp",
    localSmWebp: "/images/articles/fadas/rackham-english-fairy-tales-20-sm.webp",
    width: 610,
    height: 799,
  },
/* ------------------ ARTIGO: contos-de-fadas-grimm ------------------ */
  {
    id: "grimm-retrato-irmaos",
    title: "Retrato gêmeo dos irmãos Grimm",
    author: "Elisabeth Baumann",
    date: "1855",
    institution: "Staatliche Museen zu Berlin, Nationalgalerie",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Alte_Nationalgalerie-Jerichau-Baumann-Gebr%C3%BCder_Grimm_DSC8174.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Elisabeth Baumann, Retrato gêmeo dos irmãos Grimm (1855) — Domínio público, via Wikimedia Commons.",
    alt: "Retrato de Jacob e Wilhelm Grimm lado a lado, o mais jovem de frente com uma pena, o mais velho de perfil",
    caption:
      "Jacob e Wilhelm Grimm em 1855: a dupla que tratou relatos orais como material de germanística, e não como enredo de entretenimento infantil.",
    local: "/images/articles/grimm/retrato-irmaos-grimm-1855.jpg",
    localSm: "/images/articles/grimm/retrato-irmaos-grimm-1855-sm.jpg",
    localWebp: "/images/articles/grimm/retrato-irmaos-grimm-1855.webp",
    localSmWebp: "/images/articles/grimm/retrato-irmaos-grimm-1855-sm.webp",
    width: 1400,
    height: 1472,
  },
  {
    id: "grimm-frontispicio-1822",
    title: "Frontispício de Kinder und Hausmärchen, Erster Theil",
    author: "Artista não identificado",
    date: "1822 (3ª edição)",
    institution: "Exemplar em coleção particular",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Kinder_und_Hausm%C3%A4rchen_-_3nd_edition.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Frontispício de Kinder und Hausmärchen, 3ª edição (1822), artista não identificado — Domínio público, via Wikimedia Commons.",
    alt: "Frontispício ornamentado de Kinder und Hausmärchen com moldura de flores e o título gravado ao centro",
    caption:
      "Frontispício de 1822: moldura botânica e serifa, sem ilustração de cena. É um livro de erudição, não um livro de imagens para crianças.",
    local: "/images/articles/grimm/frontispicio-3a-edicao-1822.jpg",
    localSm: "/images/articles/grimm/frontispicio-3a-edicao-1822-sm.jpg",
    width: 1400,
    height: 1700,
  },
/* ------------------ ARTIGO: mortos-e-mundos-paralelos ------------------ */
  {
    id: "mortos-ani-pesagem-coracao",
    title: "A pesagem do coração, Livro dos Mortos de Ani",
    author: "Artista desconhecido; fotografia do British Museum",
    date: "c. 1300 a.C. (arte); fotografia publicada em 2001",
    institution: "British Museum, Londres",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BD_Weighing_of_the_Heart.jpg",
    license: "Domínio público (PD-Art)",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "A pesagem do coração, Livro dos Mortos de Ani (c. 1300 a.C.), artista desconhecido; fotografia do British Museum — Domínio público, via Wikimedia Commons.",
    alt: "Cena funerária egípcia em que Anubis pesa o coração de Ani contra a pena de Maat, com deuses assembleados acima e a criatura Ammit à direita",
    caption:
      "O morto não desaparece: ele é julgado. Balança, testemunhas e veredito — o lugar dos mortos é um espaço com procedimento, não um vazio.",
    local: "/images/articles/mundos-mortos/ani-pesagem-do-coracao.jpg",
    localSm: "/images/articles/mundos-mortos/ani-pesagem-do-coracao-sm.jpg",
    width: 1400,
    height: 721,
  },

  /* ------------------ ARTIGO: criaturas-que-o-mundo-compartilha ------------------ */
  {
    id: "criaturas-fafnir-rackham",
    title: "Siegfried mata o dragão Fafnir",
    author: "Arthur Rackham",
    date: "1911",
    institution: "Ilustração para Wagner, Siegfried & The Twilight of the Gods",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Siegfried_kills_Fafnir.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Arthur Rackham, Siegfried mata o dragão Fafnir (1911), para Wagner — Domínio público, via Wikimedia Commons.",
    alt: "Siegfried com a espada cravada no peito do dragão Fafnir, entre raízes de uma floresta densa",
    caption:
      "Fafnir guardava um tesouro sob uma maldição: na tradição germânica o dragão não é um monstro qualquer, é um guardião com um contrato a cumprir.",
    local: "/images/articles/criaturas/fafnir-rackham-1911.jpg",
    localSm: "/images/articles/criaturas/fafnir-rackham-1911-sm.jpg",
    width: 1280,
    height: 920,
  },

  /* ------------------ ARTIGO: a-historia-por-tras-dos-contos ------------------ */
  {
    id: "contos-blue-fairy-book",
    title: "Página de título de The Blue Fairy Book",
    author: "Henry Justice Ford e George Percy Jacomb-Hood",
    date: "1889",
    institution: "Edição de Andrew Lang",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Blue_Fairy_Book,_title_illustration.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Página de título de The Blue Fairy Book (1889), Henry Justice Ford e George Percy Jacomb-Hood — Domínio público, via Wikimedia Commons.",
    alt: "Ilustração de página de título de livro de contos, com figuras em tinta e um bruxo curvado sobre uma mesa",
    caption:
      "Uma edição ilustrada de 1889: cada coletora e cada ilustrador registra o momento cultural que produziu aquela versão do mesmo repertório.",
    local: "/images/articles/contos-variacoes/blue-fairy-book-1889.jpg",
    localSm: "/images/articles/contos-variacoes/blue-fairy-book-1889-sm.jpg",
    localWebp: "/images/articles/contos-variacoes/blue-fairy-book-1889.webp",
    width: 845,
    height: 1062,
  },
/* ---------------- ARTIGO: como os incas contavam sem escrever ---------------- */
  {
    id: "quipu-locke-prato",
    title: "Quipu peruano, prancha XXII",
    author: "Leslie Leland Locke",
    date: "1912 (fotografia); cordão de origem inca",
    institution: "Reprodução publicada em The Ancient Quipu, Internet Archive",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:The_Ancient_Quipu_Plate_XXII.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Leslie Leland Locke, prancha XXII de The Ancient Quipu (1912) — Domínio público, via Wikimedia Commons.",
    alt: "Fotografia de um quipu com dezenas de cordões finos pendentes de um cordão principal, em leque",
    caption:
      "Um quipu real: um cordão principal com pendentes, cada grupo codificado por nó, cor e posição. A contagem inteira dependia da ordem física das fiadas.",
    local: "/images/articles/quipu/quipu-locke-1912.jpg",
    localSm: "/images/articles/quipu/quipu-locke-1912-sm.jpg",
    localWebp: "/images/articles/quipu/quipu-locke-1912.webp",
    width: 1400,
    height: 1860,
  },

  /* ---------------- ARTIGO: mapa de Vinland ---------------- */
  {
    id: "vinland-mapa-yale",
    title: "Vinland Map",
    author: "Yale University Press (fac-símile do original sob guarda da Beinecke)",
    date: "Fac-símile publicado em 2002; o original é de c. 1930",
    institution: "Beinecke Rare Book and Manuscript Library, Yale",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Vinland_Map_HiRes.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Vinland Map, fac-símile publicado por Yale University Press / Beinecke Library — Domínio público, via Wikimedia Commons.",
    alt: "Mapa antigo de duas abas do Atlântico, com a Groenlândia à esquerda e a América do Norte à direita",
    caption:
      "O mapa que pretendia provar o contato: Terra a Vinland à direita. A cartografia é visualmente convincente — e parte dessa qualidade é justamente o que alimenta a controvérsia.",
    local: "/images/articles/vinland/vinland-map-yale.jpg",
    localSm: "/images/articles/vinland/vinland-map-yale-sm.jpg",
    localWebp: "/images/articles/vinland/vinland-map-yale.webp",
    width: 1400,
    height: 969,
  },
/* ---------------- ARTIGO: máquina de Anticítera ---------------- */
  {
    id: "antikythera-nama",
    title: "Mecanismo de Anticítera (fragmento)",
    author: "Fotografia de Zde",
    date: "Objeto de 150–100 a.C.; fotografia de 2019",
    institution: "Museu Arqueológico Nacional de Atenas (NAMA)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Mechanism_of_Antikythera,_150-100_BC,_NAMA,_191435.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    attributionRequired: true,
    credit:
      "Mecanismo de Anticítera (150–100 a.C.), Museu Arqueológico Nacional de Atenas. Fotografia de Zde, CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Fragmento de bronze esverdeado com uma grande roda dentada visível, exposto sobre suporte transparente em vitrine de museu",
    caption:
      "O que sobreviveu: um bloco corroído de bronze e madeira. As engrenagens que vemos são peças soltas; o objeto original tinha a forma de um disco.",
    local: "/images/articles/antikythera/antikythera-nama.jpg",
    localSm: "/images/articles/antikythera/antikythera-nama-sm.jpg",
    localWebp: "/images/articles/antikythera/antikythera-nama.webp",
    localSmWebp: "/images/articles/antikythera/antikythera-nama-sm.webp",
    width: 1400,
    height: 933,
  },

  /* ---------------- ARTIGO: bestiários medievais ---------------- */
  {
    id: "bestiario-aberdeen-f15r",
    title: "Monoceros, Bestiário de Aberdeen, fólio 15r",
    author: "Autoria desconhecida",
    date: "c. 1200, Inglaterra",
    institution: "Aberdeen University Library, MS 24",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:F15r-aberdeen-best-detail.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Monoceros, Bestiário de Aberdeen, fólio 15r (c. 1200, Inglaterra), autoria desconhecida — Domínio público, via Wikimedia Commons.",
    alt: "Ilustração medieval de um unicórnio branco com chifre longo, ajoelhado dentro de um retângulo azul e dourado",
    caption:
      "O unicórnio do bestiário é feito de símbolos, não de anatomia: o chifre não é descrito por uma observação natural, mas por um tropo grego aplicado à criatura. O texto descreve; a imagem confirma.",
    local: "/images/articles/bestiario/aberdeen-bestiary-f15r.jpg",
    localSm: "/images/articles/bestiario/aberdeen-bestiary-f15r-sm.jpg",
    width: 891,
    height: 1019,
  },

  /* ---------------- ARTIGO: cerâmica Moche ---------------- */
  {
    id: "moche-retrato-met",
    title: "Garrafa de alça estribo com cabeça de retrato",
    author: "Autoria desconhecida",
    date: "séculos V–VI",
    institution: "Metropolitan Museum of Art, Nova York",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Portrait_Head_Bottle_MET_64.228.21.jpeg",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    attributionRequired: false,
    credit:
      "Garrafa de alça estribo com cabeça de retrato, cultura Moche, séculos V–VI, Metropolitan Museum of Art — CC0, via Wikimedia Commons.",
    alt: "Vaso de cerâmica com bico de pomba e alça lateral, moldado como uma cabeça humana de perfil com olhos pintados e brincos",
    caption:
      "Um recipiente que é também um rosto: a cerâmica Moche não ilustra a vida, ela a encena em volume. O objeto funcional é a figura.",
    local: "/images/articles/moche/moche-portrait-bottle-met.jpg",
    localSm: "/images/articles/moche/moche-portrait-bottle-met-sm.jpg",
    localWebp: "/images/articles/moche/moche-portrait-bottle-met.webp",
    localSmWebp: "/images/articles/moche/moche-portrait-bottle-met-sm.webp",
    width: 1400,
    height: 2100,
  },

  /* ---------------- ARTIGO: julgamento dos mortos no Egito ---------------- */
  {
    id: "hunefer-folha-julgamento",
    title: "Livro dos Mortos de Hunefer, folha 3",
    author: "Sacerdote copista Hunefer; pintores desconhecidos",
    date: "c. 1275 a.C., Nouvel Reino",
    institution: "British Museum, Londres",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Book_of_the_Dead_of_Hunefer_sheet_3.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Livro dos Mortos de Hunefer, folha 3 (c. 1275 a.C.), British Museum — Domínio público, via Wikimedia Commons.",
    alt: "Cena egípcia em registro contínuo, com Anúbis junto à balança à esquerda, divindades atrás e Hunefer apresentado diante de Osíris à direita",
    caption:
      "A cena do julgamento tal como o próprio documento a mostra: Anúbis à balança, Thoth registrando, Osíris presidindo. É esta folha — e não uma reconstrução moderna — que sustenta a descrição.",
    local: "/images/articles/hunefer/hunefer-folha-3.jpg",
    localSm: "/images/articles/hunefer/hunefer-folha-3-sm.jpg",
    localWebp: "/images/articles/hunefer/hunefer-folha-3.webp",
    localSmWebp: "/images/articles/hunefer/hunefer-folha-3-sm.webp",
    width: 1400,
    height: 640,
  },
  {
    id: "frontinus-mapa-aquedutos",
    title:
      "Mapa de Roma e arredores com os percursos dos aquedutos antigos",
    author: "Charles E. Bennett, sobre um mapa de Fabio Gori (1875)",
    date: "1925",
    institution: "Loeb Classical Library 174, Harvard University Press",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Frontinus_Map_of_Aqueducts_-_L174.png",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Charles E. Bennett, sobre um mapa de Fabio Gori (1875), 1925 — Domínio público, via Wikimedia Commons.",
    alt: "Mapa antigo de Roma com linhas que traçam os percursos dos aquedutos que alimentavam a cidade",
    caption:
      "O mapa republica o traçado descrito por Frontinus: cada linha liga uma nascente distante aos pontos de distribuição dentro da cidade.",
    local: "/images/articles/frontinus/frontinus-mapa-aquedutos.png",
    localSm: "/images/articles/frontinus/frontinus-mapa-aquedutos-sm.png",
    localWebp: "/images/articles/frontinus/frontinus-mapa-aquedutos.webp",
    localSmWebp: "/images/articles/frontinus/frontinus-mapa-aquedutos-sm.webp",
    width: 2580,
    height: 1556,
  },
  {
    id: "delfos-kylix-kodros",
    title:
      "Oracle of Delphi: King Aigeus in front of the Pythia, kylix ático de figuras vermelhas",
    author: "Zde (fotografia)",
    date: "2014",
    institution:
      "Antikensammlung Berlin, Altes Museum, inv. F 2538; vaso de Vulci, atribuído ao Pintor Kodros",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Oracle_of_Delphi,_red-figure_kylix,_440-430_BC,_Kodros_Painter,_Berlin_F_2538,_141666.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Fotografia de Zde, do kylix do Pintor Kodros (Berlim, F 2538) — CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Cena de um kylix ático: um rei, com a capa puxada sobre a cabeça, diante da Pítia sentada sobre o tripé",
    caption:
      "O vaso original, de cerca de 440–430 a.C.: um rei consulta a Pítia sobre o tripé. É a evidência material de que a consulta ao oráculo acontecia diante de alguém sentado.",
    local: "/images/articles/delfos/kylix-kodros-aigeu-pitia.jpg",
    localSm: "/images/articles/delfos/kylix-kodros-aigeu-pitia-sm.jpg",
    localWebp: "/images/articles/delfos/kylix-kodros-aigeu-pitia.webp",
    localSmWebp: "/images/articles/delfos/kylix-kodros-aigeu-pitia-sm.webp",
    width: 1400,
    height: 1050,
  },
  {
    id: "delfos-leutemann-1885",
    title: "The Oracle at Delphi (L’Oracle de Delphes)",
    author: "Heinrich Leutemann",
    date: "1885",
    institution: "Gravura de catálogo do século XIX",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Heinrich_Leutemann_-_The_Oracle_at_Delphi_(1885).jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Heinrich Leutemann, The Oracle at Delphi (1885) — Domínio público, via Wikimedia Commons.",
    alt: "Gravura de 1885: a Pítia sobre o tripé, com o manto da sacerdotisa cobrindo a cabeça, diante de uma figura que consulta",
    caption:
      "A tradição do século XIX imaginou a Pítia com o rosto coberto e os olhos vendados. Essa é a imagem que a Europa moderna projetou sobre o Antigo, e não uma descrição do texto antigo.",
    local: "/images/articles/delfos/leutemann-oraculo-delfos.jpg",
    localSm: "/images/articles/delfos/leutemann-oraculo-delfos-sm.jpg",
    width: 1260,
    height: 896,
  },
  {
    id: "babel-bruegel-viena",
    title: "A Torre de Babel (De bouw van de toren van Babel)",
    author: "Pieter Bruegel, o Velho",
    date: "1563",
    institution: "Kunsthistorisches Museum, Viena",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_(Vienna)_-_Google_Art_Project.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Pieter Bruegel, o Velho, A Torre de Babel (1563), Kunsthistorisches Museum, Viena — Domínio público, via Wikimedia Commons.",
    alt: "Pintura de uma torre circular em obras, cercada de andaimes, com operários carregando tijolos e a paisagem flamenga ao fundo",
    caption:
      "Bruegel pinta a torre ainda inacabada, cheia de andaimes. O texto bíblico fala em projeto desfeito; a imagem do século XVI fala em trabalho e em cidade.",
    local: "/images/articles/babel/bruegel-torre-babel-viena.jpg",
    localSm: "/images/articles/babel/bruegel-torre-babel-viena-sm.jpg",
    localWebp: "/images/articles/babel/bruegel-torre-babel-viena.webp",
    localSmWebp: "/images/articles/babel/bruegel-torre-babel-viena-sm.webp",
    width: 1400,
    height: 1024,
  },
  {
    id: "sardis-termas-bizantinas",
    title:
      "Vista das lojas bizantinas e do complexo de termas e ginásio de Sardis",
    author: "Carole Raddato",
    date: "2015",
    institution: "Sardis, na Capadoca, atual Turquia",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:View_of_the_Byzantine_Shops_and_the_Bath-Gymnasium_Complex,_Sardis_(Lydia),_Turkey_(31358519643).jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    attributionRequired: true,
    credit:
      "Fotografia de Carole Raddato, Sardis (Lídia), Turquia — CC BY-SA 2.0, via Wikimedia Commons.",
    alt: "Vista panorâmica das lojas alongadas e das ruínas do complexo de termas e ginásio em Sardis, com a colina ao fundo",
    caption:
      "Sardis, a capital que Croeso governou, continua de pé mil anos depois. O que se vê são termas e lojas de época bizantina erguidas sobre as ruínas que Heródoto conheceu.",
    local: "/images/articles/sardis/sardis-termas-bizantinas.jpg",
    localSm: "/images/articles/sardis/sardis-termas-bizantinas-sm.jpg",
    width: 1400,
    height: 926,
  },
/* ---------------- ARTIGO: a tabuleta do diluvio ---------------- */
  {
    id: "diluvio-tabuleta-gilgamesh",
    title: "Tabuleta XI da Épopeia de Gilgamesh, conhecida como Tabuleta do Dilúvio",
    author: "Escriba da biblioteca de Asurbanipal (autor desconhecido)",
    date: "c. 1300 a.C. (cópia); composição da passagem no segundo milénio a.C.",
    institution: "British Museum, Londres (registo K.3375)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:British_Museum_Flood_Tablet.jpg",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    attributionRequired: false,
    credit:
      "Tabuleta XI da Épopeia de Gilgamesh (British Museum, K.3375), foto BabelStone — CC0, via Wikimedia Commons.",
    alt: "Tabuleta de argila neo-assíria com o cuneiforme em quatro colunas, exposta em suporte de vidro num museu",
    caption:
      "Não é uma ilustração do dilúvio: é a própria tabuleta que o narra. As quatro colunas de cuneiforme preservam o relato de Utnapishtim, e é dela — e não de uma versão posterior — que saem as dimensões do barco e a duração da cheia.",
    local: "/images/articles/diluvio/tabuleta-diluvio-bm.jpg",
    localSm: "/images/articles/diluvio/tabuleta-diluvio-bm-sm.jpg",
    localSmWebp: "/images/articles/diluvio/tabuleta-diluvio-bm-sm.webp",
    width: 1005,
    height: 1137,
  },

  /* ---------------- ARTIGO: sao dionisio, o cefaloforo ---------------- */
  {
    id: "dionisio-santo-decapitado",
    title: "São Dionísio decapitado",
    author: "Pintor desconhecido",
    date: "Século XVII",
    institution: "Museo de Arte Colonial, Bogotá",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Saint_Dionysius_Beheaded_-_c._17th-century.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "São Dionísio decapitado, século XVII, Museo de Arte Colonial (Bogotá) — Domínio público, via Wikimedia Commons.",
    alt: "Pintura a óleo que mostra um bispo sem cabeça, de vestes episcopais, a segurar nas duas mãos a própria cabeça com mitra; acima, um coração flamejante com coroa de espinhos e uma pomba",
    caption:
      "É esta a representação que a tradição fixou: o bispo sem cabeça, com a mitra nas mãos, e a alma já separada do corpo, simbolizada pelo coração em chamas. A imagem é de século XVII, muito posterior aos acontecimentos que ilustra.",
    local: "/images/articles/sao-dionisio/dionisio-santo-decapitado.jpg",
    localSm: "/images/articles/sao-dionisio/dionisio-santo-decapitado-sm.jpg",
    localWebp: "/images/articles/sao-dionisio/dionisio-santo-decapitado.webp",
    localSmWebp: "/images/articles/sao-dionisio/dionisio-santo-decapitado-sm.webp",
    width: 1400,
    height: 2400,
  },

  /* ---------------- ARTIGO: diluvios em culturas diferentes ---------------- */
  {
    id: "tabuleta-atrahasis",
    title: "Tabuleta cuneiforme com o dilúvio de Atra-Hasis",
    author: "Copista desconhecido",
    date: "Cerca de 700–500 a.C. (cópia)",
    institution: "Metropolitan Museum of Art, Nova Iorque",
    source: "Wikimedia Commons / Metropolitan Museum of Art",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_Atra-hasis,_Babylonian_flood_myth_MET_266811.jpg",
    license: "CC0 1.0 (domínio público)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    attributionRequired: false,
    credit:
      "Tabuleta cuneiforme com o dilúvio de Atra-Hasis, cerca de 700–500 a.C., Metropolitan Museum of Art (CC0), via Wikimedia Commons.",
    alt: "Tabuleta de argila partida, com sinais cuneiformes em escrita neo-babilónica visíveis nas duas faces",
    caption:
      "A epopeia de Atra-Hasis é uma obra escrita, e não oral: chegou até nós em tabuletas de argila como esta. É uma das mais antigas fontes do motivo do dilúvio na Mesopotâmia, e é anterior em séculos ao relato de Noé do Génesis.",
    local: "/images/articles/diluvios/tabuleta-atrahasis.jpg",
    localSm: "/images/articles/diluvios/tabuleta-atrahasis-sm.jpg",
    localWebp: "/images/articles/diluvios/tabuleta-atrahasis.webp",
    localSmWebp: "/images/articles/diluvios/tabuleta-atrahasis-sm.webp",
    width: 922,
    height: 1024,
  },

  /* ---------------- ARTIGO: gilgamesh e noe ---------------- */
  {
    id: "tabuleta-atrahasis-ii",
    title: "Tabuleta cuneiforme com o dilúvio de Atra-Hasis (segundo exemplar)",
    author: "Copista desconhecido",
    date: "Cerca de 700–500 a.C.",
    institution: "Metropolitan Museum of Art, Nova Iorque",
    source: "Wikimedia Commons / Metropolitan Museum of Art",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Cuneiform_tablet-_Atra-hasis,_Babylonian_flood_myth_MET_266810.jpg",
    license: "CC0 1.0 (domínio público)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    attributionRequired: false,
    credit:
      "Tabuleta cuneiforme com o dilúvio de Atra-Hasis, cerca de 700–500 a.C., Metropolitan Museum of Art (CC0), via Wikimedia Commons.",
    alt: "Tabuleta de argila partida com sinais cuneiformes, conservada no Metropolitan Museum of Art",
    caption:
      "A segunda das duas tabuletas de Atra-Hasis publicadas pelo Metropolitan Museum of Art. São objetos distintos, de faces diferentes: mostram que o texto circulava por várias cópias, e não que existia um original único.",
    local: "/images/articles/gilgamesh-noe/tabuleta-atrahasis-ii.jpg",
    localSm: "/images/articles/gilgamesh-noe/tabuleta-atrahasis-ii-sm.jpg",
    localWebp: "/images/articles/gilgamesh-noe/tabuleta-atrahasis-ii.webp",
    localSmWebp: "/images/articles/gilgamesh-noe/tabuleta-atrahasis-ii-sm.webp",
    width: 922,
    height: 1024,
  },

  /* ---------------- ARTIGO: gilgamesh e noe ---------------- */
  {
    id: "diluvio-manuscrito-walters",
    title: "O Dilúvio de Noé",
    author: "William de Brailes",
    date: "Cerca de 1250",
    institution: "Walters Art Museum, Baltimore",
    source: "Wikimedia Commons / Walters Art Museum",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:William_de_Brailes_-_The_Flood_of_Noah_(Genesis_7_-11-24)_-_Walters_W1063R_-_Full_Page.jpg",
    license: "Domínio público",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "O Dilúvio de Noé (Génesis 7:11–24), cerca de 1250, William de Brailes, Walters Art Museum (domínio público), via Wikimedia Commons.",
    alt:
      "Miniatura de manuscrito medieval com cinco jactos de água a cair de um céu vermelho sobre um mar agitado, sem qualquer barco visível",
    caption:
      "Repare-se no que este artista omitiu: não há arca. A cena concentra-se apenas na água e nos corpos, dispostos em estratos no fundo do mar. A miniatura mais antiga da tradição bíblica emblemática não mostra o barco — mostra a destruição.",
    local: "/images/articles/gilgamesh-noe/diluvio-manuscrito-walters.jpg",
    localSm: "/images/articles/gilgamesh-noe/diluvio-manuscrito-walters-sm.jpg",
    localWebp: "/images/articles/gilgamesh-noe/diluvio-manuscrito-walters.webp",
    localSmWebp: "/images/articles/gilgamesh-noe/diluvio-manuscrito-walters-sm.webp",
    width: 1116,
    height: 1506,
  },
  /* ------------- ARTIGO: a-descida-de-inanna-ao-submundo ------------- */
  {
    id: "inanna-vaso-uruk",
    title: "Inanna recebendo oferendas no Vaso de Uruk",
    author: "Artesao desconhecido de Uruk; fotografia de Osama Shukir Muhammed Amin",
    date: "Vaso de c. 3200-3000 a.C.; fotografia de 2020",
    institution: "Museu do Iraque (peca); fotografia via Wikimedia Commons",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Inanna_receiving_offerings_on_the_Uruk_Vase,_circa_3200-3000_BCE.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Detalhe do Vaso de Uruk com Inanna a receber oferendas (c. 3200-3000 a.C.) - Fotografia de Osama Shukir Muhammed Amin, CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Relevo em pedra com a deusa Inanna de pe diante de oferendas trazidas por figuras em procissao",
    caption:
      "Inanna no Vaso de Uruk, o mais antigo relevo narrativo da Mesopotamia. A cena nao ilustra a descida ao submundo - mostra a deusa a receber oferendas - e serve aqui como retrato antigo da divindade, nao como cena do mito.",
    local: "/images/articles/inanna/inanna-vaso-uruk.jpg",
    localSm: "/images/articles/inanna/inanna-vaso-uruk-sm.jpg",
    width: 1400,
    height: 1679,
  },
  /* ------------- ARTIGO: o-mitraismo-romano-ritos-e-incertezas ------------- */
  {
    id: "mitraismo-tauroctonia-ostia",
    title: "Tauroctonia do Mitreu das Termas de Mitra, Ostia Antiga",
    author: "Escultor romano desconhecido; fotografia de Michelle Touton",
    date: "Relevo romano; fotografia de 2004",
    institution: "Mitreu das Termas de Mitra, Ostia Antiga",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ostia_Antica_Tauroctony.jpg",
    license: "Dominio publico (fotografia dedicada ao dominio publico pela autora)",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Ostia_Antica_Tauroctony.jpg",
    attributionRequired: false,
    credit:
      "Tauroctonia do Mitreu das Termas de Mitra, Ostia Antiga - Fotografia de Michelle Touton (2004), dedicada ao dominio publico, via Wikimedia Commons.",
    alt: "Relevo romano de pedra com Mitra a sacrificar um touro, rodeado por figuras menores",
    caption:
      "A tauroctonia - Mitra a sacrificar o touro - era a imagem central de cada mitreu. Este exemplar foi fotografado no Mitreu das Termas de Mitra, em Ostia Antiga.",
    local: "/images/articles/mitraismo/mitraismo-tauroctonia-ostia.jpg",
    localSm: "/images/articles/mitraismo/mitraismo-tauroctonia-ostia-sm.jpg",
    localWebp: "/images/articles/mitraismo/mitraismo-tauroctonia-ostia.webp",
    localSmWebp: "/images/articles/mitraismo/mitraismo-tauroctonia-ostia-sm.webp",
    width: 1200,
    height: 1600,
  },
  /* ------------- ARTIGO: a-epopeia-de-atrahasis-criacao-e-diluvio ------------- */
  {
    id: "atrahasis-fragmento-morgan",
    title: "Fragmento da Epopeia de Atra-Hasis em acadio",
    author: "Escriba desconhecido; fotografia de Daderot",
    date: "Reinado de Ammi-saduqa, c. 1646-1626 a.C.; fotografia de 2020",
    institution: "Morgan Library and Museum, Nova Iorque (MLC 1889)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Fragment_of_the_Babylonian_flood_story_Epic_of_Atrahasis,_Akkadian,_Mesopotamia,_First_Dynasty_of_Babylon,_reign_of_King_Ammi-saduqa,_c._1646-1626_BC,_clay-_Morgan_Library_%26_Museum_-_New_York_City_-_DSC06597.jpg",
    license: "CC0 1.0 (fotografia dedicada ao dominio publico)",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    attributionRequired: false,
    credit:
      "Fragmento da Epopeia de Atra-Hasis (acadio, c. 1646-1626 a.C.), Morgan Library and Museum - Fotografia de Daderot, CC0, via Wikimedia Commons.",
    alt: "Fragmento de tabuleta de argila com escrita cuneiforme densa, exposto em vitrine de museu",
    caption:
      "Um dos fragmentos mais antigos da Epopeia de Atra-Hasis, copiado no reinado de Ammi-saduqa. O poema completo so foi reconstruido a partir de dezenas de fragmentos como este.",
    local: "/images/articles/atrahasis/atrahasis-fragmento-morgan.jpg",
    localSm: "/images/articles/atrahasis/atrahasis-fragmento-morgan-sm.jpg",
    localWebp: "/images/articles/atrahasis/atrahasis-fragmento-morgan.webp",
    width: 1400,
    height: 1671,
  },
  /* ------------- ARTIGO: o-manuscrito-de-ripley ------------- */
  {
    id: "ripley-scroll-detalhe",
    title: "Detalhe do Ripley Scroll da Universidade de Yale",
    author: "Atribuido a George Ripley; digitalizacao da Beinecke Library",
    date: "c. 1570",
    institution: "Beinecke Rare Book and Manuscript Library, Universidade de Yale",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ripley_Scroll.JPG",
    license: "Dominio publico (Public Domain Mark 1.0)",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Detalhe do Ripley Scroll (c. 1570), Beinecke Library, Universidade de Yale - Dominio publico, via Wikimedia Commons.",
    alt: "Detalhe de pergaminho alquimico com figuras simbolicas, vasos e texto manuscrito emoldurado por arcos",
    caption:
      "Detalhe de um dos 21 Ripley Scrolls sobreviventes: o pergaminho combina figuras alegoricas e vasos de destilacao. A imagem mostra uma faixa do rolo, nao o pergaminho inteiro.",
    local: "/images/articles/ripley/ripley-scroll-detalhe.jpg",
    localSm: "/images/articles/ripley/ripley-scroll-detalhe-sm.jpg",
    width: 1280,
    height: 3734,
  },
  /* ------------- ARTIGO: as-linhas-de-nazca ------------- */
  {
    id: "nazca-beijaflor",
    title: "Geoglifo do beija-flor nas Linhas de Nazca",
    author: "Unukorno",
    date: "2013",
    institution: "Planicie de Nazca, Peru (fotografia aerea obliqua)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Nazca_Lines_Hummingbird.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    attributionRequired: true,
    credit:
      "Geoglifo do beija-flor, Linhas de Nazca - Fotografia de Unukorno (2013), CC BY 3.0, via Wikimedia Commons.",
    alt: "Vista aerea do geoglifo de um beija-flor tracado no solo desertico de Nazca",
    caption:
      "O beija-flor de Nazca: as linhas foram feitas removendo as pedras escuras da superficie para expor o solo claro. A funcao ritual segue debatida.",
    local: "/images/articles/nazca/nazca-beijaflor.jpg",
    localSm: "/images/articles/nazca/nazca-beijaflor-sm.jpg",
    width: 1400,
    height: 933,
  },
  /* ------------- ARTIGO: a-cidade-perdida-de-ubar ------------- */
  {
    id: "ubar-shisr-oman",
    title: "Ruinas de Shisr, em Oma, identificadas com Ubar",
    author: "Armatus1995",
    date: "2013",
    institution: "Sitio de Shisr, Oma",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ubar.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Ruinas de Shisr, Oma - Fotografia de Armatus1995 (2013), CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Ruinas de pedra clara e muros baixos sob ceu azul no sitio de Shisr, em Oma",
    caption:
      "Shisr, no sul de Oma: a equipa de 1992 identificou estas ruinas com a Ubar das lendas do incenso. A identificacao segue debatida entre os arqueologos.",
    local: "/images/articles/ubar/ubar-shisr-oman.jpg",
    localSm: "/images/articles/ubar/ubar-shisr-oman-sm.jpg",
    localWebp: "/images/articles/ubar/ubar-shisr-oman.webp",
    localSmWebp: "/images/articles/ubar/ubar-shisr-oman-sm.webp",
    width: 1400,
    height: 1050,
  },
  /* ------------- ARTIGO: os-misterios-dos-dolmens ------------- */
  {
    id: "dolmen-axeitos-galiza",
    title: "Dolmen de Axeitos, na Galiza",
    author: "N O E L | F E A N S",
    date: "2018",
    institution: "Dolmen de Axeitos, Ribeira, Galiza",
    source: "Wikimedia Commons (via Flickr)",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Dolmen_de_Axeitos_(46405049772).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    attributionRequired: true,
    credit:
      "Dolmen de Axeitos, Galiza - Fotografia de N O E L | F E A N S (2018), CC BY 2.0, via Wikimedia Commons.",
    alt: "Camara megalitica de grandes lajes de pedra com tampa apoiada sobre esteios, a noite",
    caption:
      "O Dolmen de Axeitos, na Galiza: camara de grandes esteios com tampa unica. Monumentos como este espalham-se pela fachada atlantica da Europa desde o Neolitico.",
    local: "/images/articles/dolmens/dolmen-axeitos-galiza.jpg",
    localSm: "/images/articles/dolmens/dolmen-axeitos-galiza-sm.jpg",
    localWebp: "/images/articles/dolmens/dolmen-axeitos-galiza.webp",
    localSmWebp: "/images/articles/dolmens/dolmen-axeitos-galiza-sm.webp",
    width: 1400,
    height: 933,
  },
  /* ------------- ARTIGO: a-religiao-dos-hititas ------------- */
  {
    id: "hititas-disco-solar-alacahoyuk",
    title: "Disco solar de Alacahoyuk",
    author: "Noumenon",
    date: "Fotografia de 2008; peca da Idade do Bronze Antiga",
    institution: "Museu das Civilizacoes Anatolias (peca de Alacahoyuk)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Sundisk_Alacahoyuk.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    attributionRequired: true,
    credit:
      "Disco solar de Alacahoyuk - Fotografia de Noumenon (2008), CC BY-SA 3.0, via Wikimedia Commons.",
    alt: "Disco ritual de bronze com hastes e esferas, procedente das tumbas de Alacahoyuk",
    caption:
      "Um dos 13 discos solares das tumbas de Alacahoyuk, da Idade do Bronze Antiga. A funcao ritual exacta permanece incerta - hipotese, nao evidencia.",
    local: "/images/articles/hititas/hititas-disco-solar-alacahoyuk.jpg",
    localSm: "/images/articles/hititas/hititas-disco-solar-alacahoyuk-sm.jpg",
    localWebp: "/images/articles/hititas/hititas-disco-solar-alacahoyuk.webp",
    localSmWebp: "/images/articles/hititas/hititas-disco-solar-alacahoyuk-sm.webp",
    width: 1400,
    height: 1288,
  },
  /* ------------- ARTIGO: a-biblioteca-de-assurbanipal ------------- */
  {
    id: "assurbanipal-caca-leoes",
    title: "Relevo da Cacada aos Leoes de Assurbanipal",
    author: "Escultores do palacio de Ninive; fotografia de Sanjar Alimov",
    date: "645-635 a.C.; fotografia de 2018",
    institution: "British Museum, Londres",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Ashurbanipal_Lion_Hunt.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Relevo da Cacada aos Leoes de Assurbanipal (645-635 a.C.), British Museum - Fotografia de Sanjar Alimov, CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Relevo assirio com o rei Assurbanipal a cacar leoes a cavalo, com lancas e arco",
    caption:
      "Assurbanipal cacando leoes: o relevo do seu palacio em Ninive projecta a imagem do rei letrado e guerreiro - o mesmo rei que mandou reunir a biblioteca.",
    local: "/images/articles/assurbanipal/assurbanipal-caca-leoes.jpg",
    localSm: "/images/articles/assurbanipal/assurbanipal-caca-leoes-sm.jpg",
    width: 1400,
    height: 1091,
  },
  /* ------------- ARTIGO: nuwa-a-deusa-chinesa ------------- */
  {
    id: "nuwa-fuxi-astana",
    title: "Fuxi e Nuwa em seda de Astana",
    author: "Pintor anonimo da dinastia Tang",
    date: "Meados do seculo VIII",
    institution: "Museu da Regiao Autonoma Uigur de Xinjiang",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Anonymous-Fuxi_and_N%C3%BCwa.jpg",
    license: "Dominio publico (Public Domain Mark 1.0)",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Fuxi e Nuwa, seda de Astana (meados do seculo VIII), Museu de Xinjiang - Dominio publico, via Wikimedia Commons.",
    alt: "Pintura chinesa em seda com duas figuras de corpo serpentino entrelacadas, Nuwa a esquerda e Fuxi a direita",
    caption:
      "Nuwa (a esquerda) e Fuxi em seda funeraria de Astana, dinastia Tang. Os corpos serpentinos entrelacados sao a forma classica do par criador chines.",
    local: "/images/articles/nuwa/nuwa-fuxi-astana.jpg",
    localSm: "/images/articles/nuwa/nuwa-fuxi-astana-sm.jpg",
    localWebp: "/images/articles/nuwa/nuwa-fuxi-astana.webp",
    localSmWebp: "/images/articles/nuwa/nuwa-fuxi-astana-sm.webp",
    width: 1013,
    height: 2117,
  },
  /* ------------- ARTIGO: yokai ------------- */
  {
    id: "yokai-kappa-suushi",
    title: "Kappa no Hyakkai-Zukan de Sawaki Suushi",
    author: "Sawaki Suushi (1707-1772)",
    date: "c. 1737",
    institution: "Hyakkai-Zukan (rolo de yokai)",
    source: "Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Suushi_Kappa.jpg",
    license: "Dominio publico",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Suushi_Kappa.jpg",
    attributionRequired: false,
    credit:
      "Kappa no Hyakkai-Zukan, Sawaki Suushi (c. 1737) - Dominio publico, via Wikimedia Commons.",
    alt: "Ilustracao japonesa de um kappa, criatura aquatica com bico, carapaca e placa humida na cabeca",
    caption:
      "O kappa no Hyakkai-Zukan (c. 1737): corpo de anfibio, bico e a placa humida na cabeca. E uma ilustracao de epoca do folclore, nao um retrato naturalista.",
    local: "/images/articles/yokai/yokai-kappa-suushi.jpg",
    localSm: "/images/articles/yokai/yokai-kappa-suushi-sm.jpg",
    localWebp: "/images/articles/yokai/yokai-kappa-suushi.webp",
    localSmWebp: "/images/articles/yokai/yokai-kappa-suushi-sm.webp",
    width: 540,
    height: 380,
  },
  /* ------------- ARTIGO: o-simbolismo-do-labirinto ------------- */
  {
    id: "labirinto-chartres",
    title: "Labirinto da Catedral de Chartres",
    author: "Daderot",
    date: "Fotografia de 2005; pavimento do inicio do seculo XIII",
    institution: "Catedral de Notre-Dame de Chartres",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Labyrinth_at_Chartres_Cathedral.JPG",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    attributionRequired: true,
    credit:
      "Labirinto da Catedral de Chartres - Fotografia de Daderot (2005), CC BY-SA 3.0, via Wikimedia Commons.",
    alt: "Visitantes a percorrer o labirinto circular desenhado no pavimento da Catedral de Chartres",
    caption:
      "O labirinto de Chartres (inicio do seculo XIII): os peregrinos percorrem-no a pe. E o exemplo medieval mais famoso do simbolo, nao um exemplar da Antiguidade.",
    local: "/images/articles/labirinto/labirinto-chartres.jpg",
    localSm: "/images/articles/labirinto/labirinto-chartres-sm.jpg",
    localWebp: "/images/articles/labirinto/labirinto-chartres.webp",
    localSmWebp: "/images/articles/labirinto/labirinto-chartres-sm.webp",
    width: 1400,
    height: 1050,
  },
  /* ------------- ARTIGO: o-oraculo-de-dodona ------------- */
  {
    id: "dodona-placa-chumbo",
    title: "Placa de chumbo com pergunta ao oraculo de Dodona",
    author: "Zde (fotografia); escriba grego anonimo (inscricao)",
    date: "Inscricao do final do seculo VI a.C.; fotografia de 2000",
    institution: "Museu Arqueologico de Ioannina (M 12, 2941)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Lead_plate,_Dodona,_inscription_is_request_for_divination,_late_6th_c_BC,_AM_Ioannina,_Ioam19.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Placa de chumbo com pergunta ao oraculo de Dodona (final do sec. VI a.C.), Museu de Ioannina - Fotografia de Zde, CC BY-SA 4.0, via Wikimedia Commons.",
    alt: "Placa de chumbo estreita e corroida com inscricao grega gravada, sobre fundo escuro de museu",
    caption:
      "Uma pergunta real ao oraculo, gravada em chumbo no final do seculo VI a.C. Milhares destas placas sobreviveram: sao a evidencia mais directa do funcionamento de Dodona.",
    local: "/images/articles/dodona/dodona-placa-chumbo.jpg",
    localSm: "/images/articles/dodona/dodona-placa-chumbo-sm.jpg",
    localWebp: "/images/articles/dodona/dodona-placa-chumbo.webp",
    width: 1400,
    height: 1053,
  },
  /* ------------- ARTIGO: os-textos-das-piramides ------------- */
  {
    id: "piramide-unas-textos",
    title: "Textos das Piramides na piramide de Unas",
    author: "Aidan McRae Thomson",
    date: "2017; inscricoes do seculo XXIV a.C.",
    institution: "Piramide de Unas, Saqqara",
    source: "Wikimedia Commons (via Flickr)",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Pyramid_Texts_in_Unas%E2%80%99_Pyramid_2017.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    attributionRequired: true,
    credit:
      "Textos das Piramides na piramide de Unas, Saqqara - Fotografia de Aidan McRae Thomson (2017), CC BY-SA 2.0, via Wikimedia Commons.",
    alt: "Camara funeraria com paredes e tecto cobertos de hieroglifos azuis dos Textos das Piramides",
    caption:
      "A camara de Unas em Saqqara: 283 formulas gravadas nas paredes, o mais antigo corpus funerario do Egipto. Cada piramide posterior adaptou o repertorio.",
    local: "/images/articles/piramides/piramide-unas-textos.jpg",
    localSm: "/images/articles/piramides/piramide-unas-textos-sm.jpg",
    localWebp: "/images/articles/piramides/piramide-unas-textos.webp",
    localSmWebp: "/images/articles/piramides/piramide-unas-textos-sm.webp",
    width: 1400,
    height: 1050,
  },
  /* ------------- ARTIGO: artur-e-o-santo-graal ------------- */
  {
    id: "graal-mesa-redonda-bnf",
    title: "Visao do Graal na Tavola Redonda (BnF Fr. 116, f. 610v)",
    author: "Evrard d'Espinques",
    date: "c. 1475",
    institution: "Bibliotheque nationale de France (Fr. 116)",
    source: "Wikimedia Commons (via Gallica)",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Holy-grail-round-table-bnf-ms_fr-116F-f610v-15th.jpg",
    license: "Dominio publico (Public Domain Mark 1.0)",
    licenseUrl: "https://creativecommons.org/publicdomain/mark/1.0/",
    attributionRequired: false,
    credit:
      "Visao do Graal na Tavola Redonda, Evrard d'Espinques (c. 1475), BnF Fr. 116 - Dominio publico, via Wikimedia Commons.",
    alt: "Miniatura medieval com os cavaleiros da Tavola Redonda ajoelhados diante do Graal velado, sustido por anjos",
    caption:
      "A visao do Graal no Pentecostes: o Graal aparece como ciborio velado, sustido por anjos. Miniatura de c. 1475 para o manuscrito de Jacques d'Armagnac.",
    local: "/images/articles/graal/graal-mesa-redonda-bnf.jpg",
    localSm: "/images/articles/graal/graal-mesa-redonda-bnf-sm.jpg",
    localWebp: "/images/articles/graal/graal-mesa-redonda-bnf.webp",
    localSmWebp: "/images/articles/graal/graal-mesa-redonda-bnf-sm.webp",
    width: 1400,
    height: 1978,
  },
  /* --------------- ARTIGO: todas-as-religioes-vieram-de-antes --------------- */
  {
    id: "gobekli-pilares-t",
    title:
      "Sitios com pilares em T do Neolitico pre-ceramico",
    author: "Arekrishna",
    date: "2017",
    institution:
      "Neolitico pre-ceramico, cintura fertel (imagem de familia, sem colecionador indicado)",
    source: "Wikimedia Commons",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:T-shaped-pillars-PPN.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    attributionRequired: true,
    credit:
      "Pilares em T de sitios do Neolitico pre-ceramico - Arekrishna, " +
      "2017, CC BY-SA 4.0, via Wikimedia Commons.",
    alt:
      "Pilares de pedra em forma de T, com bracos horizontais que se " +
      "projectam a partir de um eixo vertical, num sitio arqueologico em bruto",
    caption:
      "Os pilares em T dao o nome ao sitio. A datacao, por volta de " +
      "9600 a.C., e anterior a escrita e anterior a agricultura - o que " +
      "faz deste um dos sitios mais iniciais para pensar na origem de " +
      "rituais separados.",
    local: "/images/articles/gobekli/pilares-t.jpg",
    localSm: "/images/articles/gobekli/pilares-t-sm.jpg",
    localWebp: "/images/articles/gobekli/pilares-t.webp",
    width: 908,
    height: 672,
  },

];


export function getEditorialImage(id: string): EditorialImage | undefined {
  return EDITORIAL_IMAGES.find((image) => image.id === id);
}

/**
 * Imagens de um artigo, na ordem em que aparecem no texto.
 * `position` = "hero" para a imagem principal do artigo; "after:<idDaSecao>"
 * insere a imagem imediatamente ao final da seção indicada.
 */
export function getArticleImages(article: {
  editorialImages?: { id: string; position?: string }[];
}): { image: EditorialImage; position: string }[] {
  return (article.editorialImages ?? [])
    .map((ref) => {
      const image = getEditorialImage(ref.id);
      return image ? { image, position: ref.position ?? "hero" } : null;
    })
    .filter((entry): entry is { image: EditorialImage; position: string } =>
      Boolean(entry),
    );
}

/** Índice da página /creditos-de-imagens: um agrupamento por artigo. */
export function getImagesByArticle<T extends {
  slug: string;
  title: string;
  editorialImages?: { id: string; position?: string }[];
}>(articles: T[]): {
  slug: string;
  title: string;
  href: string;
  images: { image: EditorialImage; position: string }[];
}[] {
  return articles
    .filter((article) => article.editorialImages?.length)
    .map((article) => ({
      slug: article.slug,
      title: article.title,
      href: `/artigos/${article.slug}`,
      images: getArticleImages(article),
    }));
}