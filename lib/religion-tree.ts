/**
 * Árvore das Religiões e Culturas — tipos e dados.
 *
 * REGRA EDITORIAL CENTRAL (não negociável): semelhança NÃO é descendência.
 * Duas tradições com a mesma estrutura narrativa não descendem uma da outra,
 * e esta visualização jamais transforma um paralelo em prova de origem comum.
 *
 * A visualização reúne relações de naturezas diferentes, e cada uma recebe um
 * tipo próprio, para que o leitor nunca confunda linhagem com influência nem
 * com simples contemporaneidade. E cada relação recebe um NÍVEL DE CONFIANÇA
 * independente do tipo: a separação é deliberada, porque "influência"
 * descreve O QUÊ e "debatido" descreve QUANTO SE PODE AFIRMAR.
 */

/** Natureza histórica da relação. Não confundir com confiança. */
export const RELATION_TYPES = [
  "lineage",
  "influence",
  "shared_ancestry",
  "syncretism",
  "contact",
  "parallel",
  "contemporary",
  "unknown",
] as const;
export type RelationType = (typeof RELATION_TYPES)[number];

export const RELATION_TYPE_LABELS: Record<RelationType, string> = {
  lineage: "Linhagem / continuidade",
  influence: "Influência",
  shared_ancestry: "Ancestralidade compartilhada",
  syncretism: "Sincretismo / fusão",
  contact: "Contacto",
  parallel: "Paralelo",
  contemporary: "Contemporaneidade",
  unknown: "Desconhecida",
};

/** Descrição do que cada tipo significa, exibida ao abrir a relação. */
export const RELATION_TYPE_DESCRIPTIONS: Record<RelationType, string> = {
  lineage:
    "Tradição posterior desenvolvida dentro de uma tradição anterior. A dependência é aceita e direta.",
  influence:
    "Há evidências de contato, transmissão textual ou cultural. A tradição receptora mudou por influência da outra, sem ser um desdobramento direto dela.",
  shared_ancestry:
    "Pesquisadores identificam uma tradição ancestral ou família linguístico-cultural comum. As duas tradições ramificam de um antepassado comum, e nenhuma deriva da outra.",
  syncretism:
    "Duas tradições históricas fundiram-se de forma documentada numa terceira, que conserva elementos de ambas.",
  contact:
    "As tradições coexistiram e houve troca, mas a evidência não permite afirmar que uma influenciou a outra.",
  parallel:
    "Há semelhança de estrutura ou motivo, sem evidência suficiente de contacto ou descendência. Registar um paralelo NÃO é afirmar uma origem comum.",
  contemporary:
    "Existiram no mesmo período, sem relação genealógica demonstrada entre elas.",
  unknown:
    "Não há evidência suficiente para determinar qual é a relação. A ligação pode existir, mas ninguém a demonstrou.",
};
/** Grau de certeza que a scholarship atribui à relação. */
export const CONFIDENCE_LEVELS = [
  "documented",
  "supported",
  "debated",
  "speculative",
  "unknown",
] as const;
export type ConfidenceLevel = (typeof CONFIDENCE_LEVELS)[number];

export const CONFIDENCE_LABELS: Record<ConfidenceLevel, string> = {
  documented: "Documentado",
  supported: "Forte / amplamente aceito",
  debated: "Hipótese / debate",
  speculative: "Especulativo",
  unknown: "Desconhecido",
};

export const CONFIDENCE_DESCRIPTIONS: Record<ConfidenceLevel, string> = {
  documented:
    "A relação é estabelecida por documentação, texto ou evidência material. Não é interpretação.",
  supported:
    "A maior parte dos especialistas considera a relação bem sustentada, com discussões residuais.",
  debated:
    "A relação é proposta e sustentada por alguns especialistas, mas outros a contestam ou a consideram insuficiente.",
  speculative:
    "A relação é proposta com base em indícios frágeis, e a maioria dos especialistas não a considera demonstrável.",
  unknown:
    "Não há base para afirmar nem para negar. É um espaço em branco, não uma resposta.",
};

/** Nó da visualização: uma tradição cultural ou religiosa. */
export interface TraditionNode {
  id: string;
  name: string;
  /** Período de atividade, em texto livre. */
  period: string;
  region: string;
  /** Família ou grupo para fins de filtro e coloração. */
  family: string;
  description: string;
  /** Slugs de artigos do MYTOS ligados a esta tradição. */
  relatedArticles?: string[];
}

/** Fonte citada por uma relação. Nunca inventada. */
export interface RelationSource {
  title: string;
  url?: string;
  publisher?: string;
  date?: string;
  /** Observação sobre o que a fonte sustenta. */
  note?: string;
}

export interface TraditionRelation {
  id: string;
  /** Nó de origem. */
  from: string;
  /** Nó de destino. */
  to: string;
  type: RelationType;
  confidence: ConfidenceLevel;
  /** Resumo curto exibido no painel. */
  summary: string;
  /** Período da relação. */
  period: string;
  /** O que sustenta a afirmação. */
  evidence: string;
  /** Limite explícito: o que esta relação NÃO prova. */
  uncertainty: string;
  sources: RelationSource[];
  /** Slugs de artigos do MYTOS ligados a esta relação. */
  relatedArticles?: string[];
}

/**
 * Fontes verificadas por abertura direta em navegador real (Chrome via
 * CDP), e não por suposição.
 */

const SOURCE_MITRA_WHE: RelationSource = {
  title: "Mithra — World History Encyclopedia",
  url: "https://www.worldhistory.org/Mithra/",
  note:
    "Artigo verificado por abertura direta. Origem iraniana do culto de Mitras e a romanização do ritual.",
};

const SOURCE_ZARATHUSTRA_WHE: RelationSource = {
  title: "Zarathustra — World History Encyclopedia",
  url: "https://www.worldhistory.org/Zarathustra/",
  note:
    "Artigo verificado por abertura direta. Contexto do zoroastrismo e das tradições iranianas antigas.",
};

const SOURCE_SHINTO_WHE: RelationSource = {
  title: "Shinto — World History Encyclopedia",
  url: "https://www.worldhistory.org/Shinto/",
  note:
    "Artigo verificado por abertura direta. Xintoísmo como tradição ritual japonesa e relação com o budismo.",
};

const SOURCE_TAOISM_WHE: RelationSource = {
  title: "Taoism — World History Encyclopedia",
  url: "https://www.worldhistory.org/Taoism/",
  note:
    "Artigo verificado por abertura direta. Taoismo como corrente ramificada e relação com o confucianismo.",
};

const SOURCE_MESOPOTAMIA: RelationSource = {
  title: "Mesopotamian Religion — World History Encyclopedia",
  url: "https://www.worldhistory.org/Mesopotamian_Religion/",
  note:
    "Artigo verificado por abertura direta. Contexto do Antigo Oriente Próximo e da passagem das religiões do Antigo Oriente para as tradições da era medieval europeia.",
};

const SOURCE_HISTORY_WIKI: RelationSource = {
  title: "History of religion — Wikipédia",
  url: "https://en.wikipedia.org/wiki/History_of_religion",
  note:
    "Cronologia da escrita e registo das tradições do Antigo Oriente Próximo.",
};

const SOURCE_ORIGIN: RelationSource = {
  title: "Evolutionary origin of religion — Wikipédia",
  url: "https://en.wikipedia.org/wiki/Origin_of_religion",
  note:
    "Evidência arqueológica pré-histórica e o estado do debate sobre uma primeira religião.",
};

const SOURCE_GOBEKLI: RelationSource = {
  title: "Göbekli Tepe — Wikipédia",
  url: "https://en.wikipedia.org/wiki/G%C3%B6bekli_Tepe",
  note:
    "Sítio neolítico com pilares em T, datado de cerca de 9600 a.C.",
};

const SOURCE_INDOIRANIAN: RelationSource = {
  title: "Proto-Indo-Iranian religion — Wikipédia",
  url: "https://en.wikipedia.org/wiki/Indo-Iranian_religion",
  note:
    "Reconstrução da tradição religiosa indo-iraniana e o estado dos debates.",
};

/**
 * As tradições da visualização.
 *
 * A lista NÃO é uma hierarquia e NÃO parte de uma única origem. Os nós
 * estão agrupados por família apenas para facilitar a leitura; a estrutura
 * de relações é a de TRADITION_RELATIONS.
 */
export const TRADITION_NODES: TraditionNode[] = [
  {
    id: "prehistorico",
    name: "Religiosidade pré-histórica",
    period: "Antes de c. 3200 a.C.",
    region: "Eurásia e África",
    family: "Antiguidade",
    description:
      "Práticas muito antigas inferidas de enterros, arte rupestre e construções monumentais. Não há escrita que as nomeie, e a palavra religião é uma categoria moderna aplicada a restos materiais.",
  },
  {
    id: "mesopotamia",
    name: "Tradições mesopotâmicas",
    period: "c. 3200 a.C. em diante",
    region: "Mesopotâmia",
    family: "Oriente Próximo",
    description:
      "Primeiras tradições documentadas em escrita cuneiforme, com ofrendas, cultos práticos e textos como a Epopeia de Gilgamesh e a Tabuleta do Dilúvio.",
    relatedArticles: ["o-diluvio-de-gilgamesh", "gilgamesh-e-noe", "mortos-e-mundos-paralelos"],
  },
  {
    id: "egito",
    name: "Egito antigo",
    period: "c. 3100 a.C. em diante",
    region: "Egito",
    family: "Oriente Próximo",
    description:
      "Tradição com escrita desde os começos do terceiro milénio, com ritual funerário desenvolvido, livros funerários e uma teologia do julgamento.",
    relatedArticles: ["como-funcionava-o-julgamento-dos-mortos", "mortos-e-mundos-paralelos"],
  },
  {
    id: "indo-iraniano",
    name: "Tradição indo-iraniana",
    period: "Reconstruída, entre 2000 e 1200 a.C.",
    region: "Planícies do Cáspio e regiões vizinhas",
    family: "Indo-iranianas",
    description:
      "Passado comum reconstruído pela linguística comparada, do qual ramificam as tradições védicas e as tradições iranianas.",
  },
  {
    id: "vedica",
    name: "Tradições védicas",
    period: "c. 1500 a.C. em diante",
    region: "Índia",
    family: "Indo-iranianas",
    description:
      "A tradição do Rigveda e dos demais textos védicos, com o sistema sacrificial e uma estrutura de tempo sagrado.",
  },
  {
    id: "zoroastrismo",
    name: "Zoroastrismo",
    period: "c. 1000 a.C. em diante",
    region: "Iran",
    family: "Indo-iranianas",
    description:
      "Religião dualista com textos em avéstico, figura de Zoroastro e um conflito cósmico entre o bem e o mal.",
  },
  {
    id: "israelita",
    name: "Religião israelita",
    period: "Bronze Final e Ferro I",
    region: "Levante",
    family: "Semíticas",
    description:
      "Tradições dos israelitas anteriores ao reino de Judá, com a Lei e o culto, anteriores à escrita do exílio.",
  },
  {
    id: "judaismo",
    name: "Judaísmo",
    period: "c. 600 a.C. em diante",
    region: "Levante",
    family: "Abraâmicas",
    description:
      "A religião israelita transformada pelo exílio, pela Lei escrita e pela liturgia sinagoga.",
    relatedArticles: ["sao-dionisio-o-santo-sem-cabeca"],
  },
  {
    id: "cristianismo",
    name: "Cristianismo",
    period: "Século I",
    region: "Judeia e Antiguidade",
    family: "Abraâmicas",
    description:
      "Nascido no contexto do judaísmo do Segundo Templo, conserva textos e conceitos judaicos e desenvolve novas interpretações.",
  },
  {
    id: "pre-islamico",
    name: "Religiões árabes pré-islâmicas",
    period: "Antes de 610",
    region: "Península Arábica",
    family: "Semíticas",
    description:
      "Cultos politeístas e práticas de túmulo e de culto aos ancestrais, documentados por fontes antigas e pela arqueologia.",
  },
  {
    id: "islamismo",
    name: "Islamismo",
    period: "Desde 610",
    region: "Península Arábica",
    family: "Abraâmicas",
    description:
      "Surge num ambiente árabe com forte componente monote e declara-se continuação da tradição de Abraão.",
  },
  {
    id: "hinduismo",
    name: "Hinduísmo",
    period: "Processo longo, sem data única",
    region: "Índia",
    family: "Indianas",
    description:
      "Conjunto de tradições que se organiza em torno dos textos védicos, sem uma autoridade única reconhecida.",
  },
  {
    id: "budismo",
    name: "Budismo",
    period: "c. 500 a.C. em diante",
    region: "Índia",
    family: "Indianas",
    description:
      "Nascido como movimento de ascetas, em resposta ao ambiente religioso indiano do período.",
  },
  {
    id: "jainismo",
    name: "Jainismo",
    period: "c. 600 a.C. em diante",
    region: "Índia",
    family: "Indianas",
    description:
      "Tradição de ascetas contemporânea ao budismo, com doutrina da não violência e da alma.",
  },
  {
    id: "chinesas",
    name: "Religiões e tradições chinesas",
    period: "Múltiplas",
    region: "China",
    family: "Chinesas",
    description:
      "Conjunto amplo e não uniforme, que inclui práticas ancestrais locais, o taoismo e o confucionismo.",
  },
  {
    id: "grega",
    name: "Tradição grega",
    period: "Arcaica e Clássica",
    region: "Egeu",
    family: "Greco-romanas",
    description:
      "Deuses do Olimpo, relatos de heróis e um sistema ritual ligado à cidade.",
    relatedArticles: ["prometeu-e-o-fogo"],
  },
  {
    id: "roma",
    name: "Tradição romana",
    period: "República e Império",
    region: "Itália e Mediterrâneo",
    family: "Greco-romanas",
    description:
      "Fusão de rituais próprios com a mitologia grega, que culminou na religião oficial do Império.",
  },
  {
    id: "nordica",
    name: "Tradição nórdica",
    period: "Idade do Ferro ao medieval",
    region: "Escandinávia",
    family: "Germânicas",
    description:
      "Mitologia dos textos em eda, com mundo dos mortos, guardiões e monstros.",
    relatedArticles: ["criaturas-que-o-mundo-compartilha", "contos-de-fadas-grimm"],
  },
  {
    id: "celta",
    name: "Tradições celtas",
    period: "Idade do Ferro e medieval",
    region: "Ilhas Britânicas e Galiza",
    family: "Celtas",
    description:
      "Tradições de forte componente oral, preservadas em ciclos insulares e, em parte, por missionários.",
    relatedArticles: ["criaturas-que-o-mundo-compartilha"],
  },
  {
    id: "mesoamericana",
    name: "Tradições mesoamericanas",
    period: "c. 1500 a.C. em diante",
    region: "Mesoamérica",
    family: "Américas",
    description:
      "Religiões de cidades, com práticas de sacrifício e calendários próprios.",
  },
  {
    id: "andinna",
    name: "Tradições andinas",
    period: "Pré-Inca e Inca",
    region: "Andes",
    family: "Américas",
    description:
      "Cultos andinos com oferendas e registo por cordas, que os espanhóis descreveram.",
    relatedArticles: ["como-os-incas-contavam-sem-escrever"],
  },
  {
    id: "africana",
    name: "Tradições africanas",
    period: "Múltiplas",
    region: "África subsariana",
    family: "Africanas",
    description:
      "Diversas tradições orais documentadas sobretudo por missionários e viajantes, com um registo escrito tardio e por vezes enviesado.",
  },
  {
    id: "sumeria",
    name: "Religiões sumérias",
    period: "c. 3000 a.C. em diante",
    region: "Mesopotâmia do Sul",
    family: "Mesopotâmia",
    description:
      "As tradições mais antigas com escrita em cuneiforme.",
  },
  {
    id: "acadia",
    name: "Religião acádia",
    period: "c. 2334 a 2154 a.C.",
    region: "Mesopotâmia",
    family: "Mesopotâmia",
    description:
      "Tradição do Império Acádio, primeira unificação dos reinos sumerianos.",
  },
  {
    id: "babilonia",
    name: "Religião babilônica",
    period: "c. 1894 a.C. em diante",
    region: "Mesopotâmia",
    family: "Mesopotâmia",
    description:
      "Tradição dos Reinos da Babilónia, em que o conjunto arcaico se reorganiza em torno de Marduk.",
    relatedArticles: ["o-diluvio-de-gilgamesh", "gilgamesh-e-noe"],
  },
  {
    id: "assiria",
    name: "Religião assíria",
    period: "c. 2000 a.C. em diante",
    region: "Mesopotâmia do Norte",
    family: "Mesopotâmia",
    description:
      "Tradição assíria, com um culto público ligado ao poder imperial.",
  },
  {
    id: "canaaneias",
    name: "Religiões cananeias",
    period: "2.º milénio a.C. em diante",
    region: "Levante",
    family: "Levante",
    description:
      "Cultos locais do Levante Bronze Final, documentados por tablets de Ugarit.",
  },
  {
    id: "neolitico-levantino",
    name: "Tradições neolíticas do Levante",
    period: "Antes de c. 3000 a.C.",
    region: "Levante",
    family: "Levante",
    description:
      "Práticas inferidas de sítios neolíticos do Levante, anteriores à escrita.",
  },
  {
    id: "samaritanismo",
    name: "Samaritanismo",
    period: "Documentado desde o Reino do Norte",
    region: "Levante",
    family: "Abraâmicas",
    description:
      "Tradição da Samaritana, com o Pentateu samaritano e o culto em Gerizim.",
  },
  {
    id: "mandaeismo",
    name: "Mandaísmo",
    period: "Séculos I a.C. em diante",
    region: "Mesopotâmia do Sul",
    family: "Abraâmicas",
    description:
      "Tradição ritual do sul iraquiano, com textos próprios e baptismo ritual.",
  },
  {
    id: "maniqueismo",
    name: "Maniqueísmo",
    period: "Séculos III a.C. a XIV",
    region: "Irão e rotas da China",
    family: "Iranianas",
    description:
      "Religião dualista fundada por Mani, que se apresenta como reunião de tradições anteriores.",
  },
  {
    id: "mitraismo",
    name: "Mitraísmo",
    period: "Séculos I a.C. a IV",
    region: "Roma e Mediterrâneo",
    family: "Romanas",
    description:
      "Culto de mistério a Mitras, com sete graus de iniciação, popular entre os exércitos.",
  },
  {
    id: "sramana",
    name: "Movimentos sramana",
    period: "c. 600 a.C. em diante",
    region: "Índia",
    family: "Indianas",
    description:
      "Ascetas que contestam a autoridade do Veda, incluindo jainismo, budismo e Ajivika.",
  },
  {
    id: "ajivika",
    name: "Ajivika",
    period: "c. 500 a.C. ao século XIV",
    region: "Índia",
    family: "Indianas",
    description:
      "Corrente ascética sramana, contemporânea do budismo, de tendência determinista.",
  },
  {
    id: "carvaka",
    name: "Cārvāka",
    period: "Séculos VI a.C. a XII",
    region: "Índia",
    family: "Indianas",
    description:
      "Corrente materialista que rejeita a alma e os deuses, conhecida por fontes que a refutam.",
  },
  {
    id: "sikhismo",
    name: "Sikhismo",
    period: "Desde c. 1400",
    region: "Índia e diáspora",
    family: "Indianas",
    description:
      "Tradição iniciada por Guru Nanak no Punjab do século XV, que rejeita as castas.",
  },
  {
    id: "taoismo",
    name: "Taoismo",
    period: "Desde c. 400 a.C.",
    region: "China",
    family: "Chinesas",
    description:
      "Corrente múltipla, que reúne o taoismo filosófico e o taoismo religioso das ordens rituais.",
  },
  {
    id: "confucionismo",
    name: "Confucionismo",
    period: "Desde c. 500 a.C.",
    region: "China",
    family: "Chinesas",
    description:
      "Corrente baseada nos ensinamentos de Confúcio e no culto dos ancestrais.",
  },
  {
    id: "religiao-chinesa",
    name: "Religião popular chinesa",
    period: "Múltiplas",
    region: "China",
    family: "Chinesas",
    description:
      "Camada não institucionalizada de culto aos ancestrais e às divindades locais.",
  },
  {
    id: "budismo-chines",
    name: "Budismo chinês",
    period: "Desde c. 100",
    region: "China",
    family: "Chinesas",
    description:
      "Budismo transmitido à China e fusionado com o taoismo e a religião popular.",
  },
  {
    id: "xintoismo",
    name: "Xintoísmo",
    period: "Desde a Antiguidade",
    region: "Japão",
    family: "Japonesas",
    description:
      "Tradição ritual japonesa, com santuários e um culto aos ancestrais e à natureza.",
  },
  {
    id: "budismo-japones",
    name: "Budismo japonês",
    period: "Desde c. 550",
    region: "Japão",
    family: "Japonesas",
    description:
      "Budismo transmitido à ilha e adaptado às convenções japonesas.",
  },
  {
    id: "religioes-coreanas",
    name: "Tradições coreanas",
    period: "Desde a Antiguidade",
    region: "Coreia",
    family: "Chinesas",
    description:
      "Conjunto de praticas coreanas que junta budismo, confucionismo e culto local.",
  },
  {
    id: "budismo-tibetano",
    name: "Budismo tibetano",
    period: "Desde c. 700",
    region: "Tibete e Himalaia",
    family: "Chinesas",
    description:
      "Forma do budismo estabelecida no Tibete, que combina o tantra com estruturas monásticas.",
  },
  {
    id: "hinduismo-sudeste",
    name: "Tradições do sudeste asiático",
    period: "Desde c. 200",
    region: "Sudeste Asiático",
    family: "Sudeste Asiático",
    description:
      "Religiões dos Balis, Java e Sumatra, historicamente ligadas à indianização da região.",
  },
  {
    id: "budismo-sudeste",
    name: "Budismo do sudeste asiático",
    period: "Desde c. 500",
    region: "Sudeste Asiático",
    family: "Sudeste Asiático",
    description:
      "Budismo Theravada transmitido à região, que absorveu elementos rituais locais.",
  },
  {
    id: "yoruba",
    name: "Tradições yorùbá",
    period: "Múltiplas",
    region: "África Ocidental",
    family: "Africanas",
    description:
      "Tradições dos Yorùbá, com um sistema de divindades e uma tradição de adivinhação muito desenvolvido.",
  },
  {
    id: "akan",
    name: "Tradições akan",
    period: "Múltiplas",
    region: "África Ocidental",
    family: "Africanas",
    description:
      "Tradições dos Akan, da atual Gana e da Costa do Marfim, com cultos ancestrais.",
  },
  {
    id: "kongo",
    name: "Tradições kongo",
    period: "Múltiplas",
    region: "África Central",
    family: "Africanas",
    description:
      "Tradições dos Kongo, com um sistema de segmentos linhageiros e cultos ancestrais.",
  },
  {
    id: "bantu",
    name: "Tradições bantu",
    period: "Múltiplas",
    region: "África Austral e Central",
    family: "Africanas",
    description:
      "Família ampla de tradições com um sistema de divindades e de adivinhação.",
  },
  {
    id: "coptas",
    name: "Cristianismo copta",
    period: "Desde c. 60",
    region: "Egito",
    family: "Cristianas",
    description:
      "Tradição cristã do Egito, com liturgia própria e relevante literatura copta.",
  },
  {
    id: "cristianismo-primitivo",
    name: "Cristianismo primitivo",
    period: "Séculos I a III",
    region: "Oriente Mediterrânico",
    family: "Cristianas",
    description:
      "Comunidades cristãs dos primeiros três séculos.",
  },
  {
    id: "igrejas-orientais",
    name: "Igrejas orientais",
    period: "Desde c. 100",
    region: "Oriente e Etiópia",
    family: "Cristianas",
    description:
      "Família de igrejas cristãs não católicas, como a síria, a copta, a arménia e a Etiópia.",
  },
  {
    id: "ortodoxo",
    name: "Igrejas ortodoxas",
    period: "Desde c. 330",
    region: "Oriente e Europa de Leste",
    family: "Cristianas",
    description:
      "Conjunto de igrejas que se desenvolveram em torno de Constantinopla e da Kieva.",
  },
  {
    id: "catolicismo",
    name: "Catolicismo",
    period: "Desde a Antiguidade tardia",
    region: "Europa e hoje global",
    family: "Cristianas",
    description:
      "Tradição cristã ocidental com sucessor na Sé de Roma.",
  },
  {
    id: "protestantismo",
    name: "Protestantismo",
    period: "Desde 1517",
    region: "Europa e hoje global",
    family: "Cristianas",
    description:
      "Família de movimentos que ruptura da Igreja Católica na Reforma protestante.",
  },
  {
    id: "sunismo",
    name: "Islamismo sunita",
    period: "Desde c. 661",
    region: "Mundo islâmico",
    family: "Islâmicas",
    description:
      "A maior família do islamismo, com quatro escolas jurídicas e um corpo de Hadis compilado.",
  },
  {
    id: "xiismo",
    name: "Islamismo xiita",
    period: "Desde 661",
    region: "Mundo islâmico",
    family: "Islâmicas",
    description:
      "Família que reconhece Husayn como sucessor legítimo, com uma liturgia do sofrimento.",
  },
  {
    id: "ibadismo",
    name: "Ibadismo",
    period: "Desde c. 650",
    region: "Omã, Argélia e África Oriental",
    family: "Islâmicas",
    description:
      "Terceira via entre sunitas e xiitas, que conserva o texto mais antigo da coleção.",
  },
  {
    id: "drusismo",
    name: "Drusismo",
    period: "Desde c. 1040",
    region: "Levante",
    family: "Islâmicas",
    description:
      "Tradição que emergiu dos movimentos ismailitas após a morte do imam al-Mustansir.",
  },
  {
    id: "babismo",
    name: "Babismo",
    period: "Século XIX",
    region: "Irão",
    family: "Modernas",
    description:
      "Movimento fundado por Báb, que se apresenta como porta de entrada para uma revelação nova.",
  },
  {
    id: "bahaismo",
    name: "Fé bahai",
    period: "Século XIX",
    region: "Global",
    family: "Modernas",
    description:
      "Religião nascida do babismo e separada dele em 1850, com ensino sobre a unidade das religiões.",
  },
  {
    id: "delfos",
    name: "Santuário de Delfos",
    period: "Século VIII a.C. ao século IV d.C.",
    region: "Fócida, Grécia continental",
    family: "Greco-romanas",
    description:
      "Centro de culto pan-helénico de Apolo, com prática divinatória própria: a Pítia, o tripé e o rito de consulta. Foi consultado por reis e por cidades, e não apenas por particulares.",
    relatedArticles: ["como-funcionava-o-oraculo-de-delfos"],
  },
  {
    id: "genese-babel",
    name: "Tradição da Torre de Babel",
    period: "Composição do texto no século VI a.C. e seguintes",
    region: "Levante",
    family: "Semíticas",
    description:
      "Mito de origem etiológico sobre a dispersão das línguas, com um corpo amplo de interpretação judaica, cristã e islâmica. Foi lido durante séculos como relato de um edifício, e não como mito de origem.",
    relatedArticles: [
      "a-torre-de-babel-e-o-que-a-arqueologia-nao-diz",
      "todas-as-religioes-vieram-de-antes",
    ],
  },
  {
    id: "sardis-origens",
    name: "Cultura lídia de Sardis",
    period: "Século VIII a.C. ao século VI d.C.",
    region: "Anatólia ocidental, atual Turquia",
    family: "Antiguidade",
    description:
      "Cidade da Lídia, com mineração de ouro e oficina de refinação, e com as primeiras moedas conhecidas de electrum cunhadas sob Aaliates. O sítio conserva camadas de várias épocas, da lídia à romana.",
    relatedArticles: ["sardis-a-cidade-que-o-ouro-fez-crescer"],
  },
];

/**
 * As relações entre tradições.
 *
 * Nenhuma relação aqui afirma que uma tradição deriva de outra sem que
 * isso esteja documentado. Onde a scholarship discute, o nível é
 * `debated` e o campo `uncertainty` diz exatamente o que não está
 * demonstrado.
 */
export const TRADITION_RELATIONS: TraditionRelation[] = [
  {
    id: "rel-israelita-judaismo",
    from: "israelita",
    to: "judaismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O judaísmo é a continuação direta da religião israelita, transformada pelo exílio e pela Lei escrita.",
    period: "c. 600 a.C. em diante",
    evidence:
      "Os textos do exílio e da restauração retomam a tradição israelita e acrescentam a centralidade da Lei e da escrita. A continuidade é contínua e não exige explicação externa.",
    uncertainty:
      "O que é discutido é o peso relativo da Lei oral e do culto, e não a linhagem em si.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-judaismo-cristianismo",
    from: "judaismo",
    to: "cristianismo",
    type: "lineage",
    confidence: "documented",
    summary:
      "O cristianismo surge dentro do judaísmo do Segundo Templo e conserva textos e conceitos judaicos.",
    period: "Antes de c. 3200 a.C.",
    evidence:
      "Os textos paulinos e os evangelhos discutem Lei, messianismo e escritura hebraica de forma interna. O vocabulário religioso é judeu, não grego.",
    uncertainty:
      "Nenhuma sobre a linhagem. O que se discute é até que ponto o movimento se separou da instituição judaica de origem.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-indoiraniano-vedica",
    from: "indo-iraniano",
    to: "vedica",
    type: "lineage",
    confidence: "supported",
    summary:
      "As tradições védicas ramificam de um passado indo-iraniano reconstruído pela linguística comparada.",
    period: "Antes de 1500 a.C.",
    evidence:
      "A linguística comparada data a separação do indo-árya e do iraniano antigo, e a comparação entre o sacrificial védico e o avéstico mostra correspondências estruturais.",
    uncertainty:
      "A reconstrução é indiretamente inferida do texto, não observada: não existe um documento da tradição comum anterior à separação.",
    sources: [SOURCE_INDOIRANIAN],
  },
  {
    id: "rel-indoiraniano-zoroastrismo",
    from: "indo-iraniano",
    to: "zoroastrismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O zoroastrismo é uma das ramificações do mesmo passado indo-iraniano, e não uma tradição distinta.",
    period: "Antes de 1000 a.C.",
    evidence:
      "O avéstico conserva vocabulário religioso que se corresponde com o védico, e a estrutura do tempo sagrado é comparável entre as duas tradições.",
    uncertainty:
      "A reconstituição de uma religião indo-iraniana única e organizada continua discutida entre especialistas.",
    sources: [SOURCE_INDOIRANIAN],
  },
  {
    id: "rel-prehistorico-mesopotamia",
    from: "prehistorico",
    to: "mesopotamia",
    type: "unknown",
    confidence: "unknown",
    summary:
      "As práticas muito antigas do sudoeste da Ásia antecedem a escrita, mas não é possível mostrar que derivem dela.",
    period: "Antes de 3200 a.C.",
    evidence:
      "Göbekli Tepe, com pilares em T datados de cerca de 9600 a.C., e os enterros do Paleolítico superior mostram prática ritual muito antes dos primeiros textos.",
    uncertainty:
      "Nada permite ligar essas práticas às divindades mesopotâmicas posteriores. A relação é desconhecida por princípio, e não por esquecimento.",
    sources: [SOURCE_GOBEKLI, SOURCE_ORIGIN],
  },
  {
    id: "rel-zoroastrismo-judaismo",
    from: "zoroastrismo",
    to: "judaismo",
    type: "influence",
    confidence: "debated",
    summary:
      "Especialistas propuseram que o dualismo moral, o julgamento no fim dos tempos e a figura do sofredor justo tenham influenciado o judaísmo do Segundo Templo.",
    period: "c. 3200 a.C. em diante",
    evidence:
      "O dualismo moral, a ideia de um ajuste final no fim dos tempos e a figura de um sofredor justo aparecem no período em que o judaísmo conviveu com o império Pérsia.",
    uncertainty:
      "Não é descendência. Os especialistas que defendem a influência reconhecem que o judaísmo já tinha estruturas de julgamento e expiação. Sem um texto que mostre a transferência direta, a relação permanece em debate.",
    sources: [SOURCE_INDOIRANIAN],
  },
  {
    id: "rel-mesopotamia-egito",
    from: "mesopotamia",
    to: "egito",
    type: "contemporary",
    confidence: "supported",
    summary:
      "Egito e Mesopotâmia desenvolveram práticas e mundos dos mortos próprios, em contacto comercial e em guerra.",
    period: "c. 3100 a.C. em diante",
    evidence:
      "Há evidências de troca comercial e de confrontos entre os dois reinos, e as tradições divinas de ambos não se reduzem uma à outra.",
    uncertainty:
      "O contacto é real, e a dependência religiosa não é demonstrada. As duas tradições mantiveram panteões separados.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-grega-roma",
    from: "grega",
    to: "roma",
    type: "influence",
    confidence: "documented",
    summary:
      "Roma adotou o panteão grego e reinterpretou-o em função própria, mantendo também rituais próprios da Itália.",
    period: "Reconstruída, entre 2000 e 1200 a.C.",
    evidence:
      "A literatura latina reproduz a mitologia grega, e autores como Énio traduziram os versos gregos para o latim.",
    uncertainty:
      "A influência é grega para Roma, e não o inverso. Roma também contribuiu com cultos próprios e com a elevação do imperador.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-vedica-hinduismo",
    from: "vedica",
    to: "hinduismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O hinduísmo atual incorpora e transforma a tradição védica, sem se identificar com um único momento dela.",
    period: "c. 1500 a.C. em diante",
    evidence:
      "Os textos védicos permanecem como referência ritual dentro de tradições que também absorveram doutrinas posteriores.",
    uncertainty:
      "O que é «hinduísmo» é uma construção moderna que agrupa tradições distintas, e não um momento único da história.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-vedica-budismo",
    from: "vedica",
    to: "budismo",
    type: "contemporary",
    confidence: "supported",
    summary:
      "O budismo surge no mesmo ambiente indiano do sacrificial védico, mas reage a ele em vez de derivar dele.",
    period: "c. 500 a.C.",
    evidence:
      "Os primeiros textos budistas discutem e rejeitam práticas sacrificiales e a ideia de alma da tradição brâhmânica.",
    uncertainty:
      "Reagir a uma tradição é uma relação de contexto, não de linhagem. O budismo não é um ramo do bramanismo.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-jainismo-budismo",
    from: "jainismo",
    to: "budismo",
    type: "contemporary",
    confidence: "supported",
    summary:
      "Jainismo e budismo nascem como movimentos de ascetas concorrentes no mesmo ambiente indiano.",
    period: "c. 500 a.C.",
    evidence:
      "Os textos iniciais de ambas as tradições partilham vocabulário e problemas comuns, e as duas disputam a origem de certas doutrinas.",
    uncertainty:
      "Semelhança de vocabulário e de agenda não estabelece qual influuiu qual: a disputação é justamente sobre este ponto.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-preislamico-islamismo",
    from: "pre-islamico",
    to: "islamismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O islamismo nasce dentro do ambiente árabe pré-islâmico, que conserva a seu lado práticas e politeísmo local.",
    period: "Antes de 610 e depois",
    evidence:
      "As fontes islâmicas descrevem politeísmo e culto aos antepassados na Arábia antes de 610, e o terreno onde o novo monoteísmo foi enunciado.",
    uncertainty:
      "A linhagem é ambiental e cultural, não genealógica: o islamismo declara-se continuação de Abraão, não dos cultos locais.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-nordica-celta",
    from: "nordica",
    to: "celta",
    type: "shared_ancestry",
    confidence: "debated",
    summary:
      "As tradições nórdicas e celtas partilham temas e figuras, e a relação entre elas é um objeto de debate antigo.",
    period: "Idade do Ferro",
    evidence:
      "Há correspondências entre motivos e contos registrados nos dois conjuntos, e uma possível origem linguística comum é apontada por alguns especialistas.",
    uncertainty:
      "A hipótese de um antepassado comum depende de quão exactamente se define o conjunto dos textos. Muitos especialistas tratam a aproximação como contacto, com convergência a somar.",
    sources: [SOURCE_MESOPOTAMIA],
  },
  {
    id: "rel-mesopotamia-celula-diluuvio",
    from: "mesopotamia",
    to: "celta",
    type: "unknown",
    confidence: "unknown",
    summary:
      "As histórias de dilúvio aparecem em muitas tradições, e a sua dispersão não permite decidir qual foi a origem.",
    period: "c. 1000 a.C. em diante",
    evidence:
      "A Tabuleta do Dilúvio mesopotâmica e o relato do Dilúvio de Noé partilham a estrutura de um aviso, de um castigo e de uma sobrevivência. O mesmo motivo aparece em tradições sem relação demonstrada.",
    uncertainty:
      "Este parágrafo existe precisamente para marcar a armadilha: a semelhança do motivo NÃO estabelece que o relato celta venha da Mesopotâmia. A relação fica desconhecida.",
    sources: [SOURCE_MESOPOTAMIA],
  },

/* --- relações acrescentadas pela expansão --- */
  {
    id: "rel-sumeria-acadia",
    from: "sumeria",
    to: "acadia",
    type: "lineage",
    confidence: "supported",
    summary:
      "A tradição acádia recolhe e reorganiza o material sumério.",
    period: "c. 2334 a.C. em diante",
    evidence:
      "Os reinos acádios succeedem aos sumerianos e incorporam o seu panteão, mantendo divindades como Sin e Enlil.",
    uncertainty:
      "A separação entre o que é acádio e o que já era sumério nem sempre é nítida nos textos.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-acadia-babilonia",
    from: "acadia",
    to: "babilonia",
    type: "lineage",
    confidence: "supported",
    summary:
      "A Babilónia arcaica continua a tradição acádia e eleva Marduk.",
    period: "c. 1894 a.C. em diante",
    evidence:
      "O coded babilónico recolhe a tradição acádia e reorganiza o panteão em torno de Marduk.",
    uncertainty:
      "O que é propriamente babilónico e o que é herdado continua a ser objeto de discussão.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-mesopotamia-babilonia",
    from: "mesopotamia",
    to: "babilonia",
    type: "lineage",
    confidence: "documented",
    summary:
      "A tradição babilônica é uma das tradições mesopotâmicas documentadas em escrita.",
    period: "c. 1894 a.C. em diante",
    evidence:
      "A Tabuleta do Dilúvio e a Epopeia de Gilgamesh são textos babilónios e são a principal fonte escrita dessa área.",
    uncertainty:
      "Nenhuma quanto à linhagem; o que se discute é o alcance da influência babilónica sobre as outras tradições.",
    relatedArticles: ["o-diluvio-de-gilgamesh"],
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-sumeria-babilonia",
    from: "sumeria",
    to: "babilonia",
    type: "influence",
    confidence: "supported",
    summary:
      "A tradição babilônica incorpora o conjunto sumério.",
    period: "c. 1894 a.C. em diante",
    evidence:
      "O panteão babilónico inclui divindades sumérias reanexadas e texto de Uruk e Ur.",
    uncertainty:
      "Não se trata de cópia, mas de incorporação de um material anterior.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-babilonia-assiria",
    from: "babilonia",
    to: "assiria",
    type: "contact",
    confidence: "supported",
    summary:
      "Babilónia e Assíria alternaram o controlo da Mesopotâmia e partilharam material religioso.",
    period: "Bronze Final e Ferro I",
    evidence:
      "As duas tradições borrowaram mutuamente textos, cultos e conjuntos de divindades ao longo de séculos de alternância.",
    uncertainty:
      "O grau de influência de cada uma sobre a outra varia por época e não é uniforme.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-egito-mesopotamia",
    from: "egito",
    to: "mesopotamia",
    type: "contact",
    confidence: "supported",
    summary:
      "Egito e Mesopotâmia tiveram contato comercial e militar, e tradições distintas.",
    period: "c. 600 a.C. em diante",
    evidence:
      "Há evidências de troca de bens e de confrontos, e as tradições divinas de ambos não se reduzem uma à outra.",
    uncertainty:
      "O contato é real; a dependência religiosa não é demonstrada.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-cananeias-israelita",
    from: "canaaneias",
    to: "israelita",
    type: "contact",
    confidence: "supported",
    summary:
      "As tradições israelitas mixturam-se com os cultos cananeias do Levante.",
    period: "Bronze Final e Ferro I",
    evidence:
      "O politeísmo israelita e os santuários de altura mostram interação com o substrato cananeia.",
    uncertainty:
      "O que é especificamente israelita e o que é herdado do ambiente cananeia nem sempre é separável.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-israelita-samaritanismo",
    from: "israelita",
    to: "samaritanismo",
    type: "shared_ancestry",
    confidence: "supported",
    summary:
      "O samaritanismo e a tradição israelita partilham uma origem comum.",
    period: "Bronze Final e Ferro I",
    evidence:
      "Ambos partilham a tradição israelita e conservam costumes do Reino do Norte, que o samaritanismo é o único a manter de forma contínua.",
    uncertainty:
      "A divergência entre os dois textos cf. Pentateu samaritano e o Pentateu judaico é posterior e documentada.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-judaismo-samaritanismo",
    from: "judaismo",
    to: "samaritanismo",
    type: "shared_ancestry",
    confidence: "documented",
    summary:
      "Judaísmo e samaritanismo compartilham antepassado israelita e não derivam um do outro.",
    period: "Século I",
    evidence:
      "A divergência do texto bíblico é documentada desde a Antiguidade, e os dois grupos se consideram continuadores das tradições do Reino do Norte.",
    uncertainty:
      "Nenhuma quanto à origem comum; o que se discute é a data da separação.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-israelita-mandaeismo",
    from: "israelita",
    to: "mandaeismo",
    type: "shared_ancestry",
    confidence: "debated",
    summary:
      "Estudos propõem que o mandeísmo conserva elementos de um judaísmo mesopotâmico arcaico.",
    period: "Antes de 610",
    evidence:
      "O mandeísmo tem textos rituais próprios, é mais antigo que o judaísmo rabínico e conserva práticas que os textos do Segundo Templo dão por extintas.",
    uncertainty:
      "A linhagem é debatida: o próprio nome mandaico é de origem incerta, e a Frühjudent continua sendo hipótese.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },
  {
    id: "rel-maniqueismo-zoroastrismo",
    from: "maniqueismo",
    to: "zoroastrismo",
    type: "syncretism",
    confidence: "documented",
    summary:
      "O maniqueísmo sincretiza-se com o zoroastrismo e nele encontra elementos com que se reorganizar.",
    period: "Desde 610",
    evidence:
      "À medida que se espalha, o maniqueísmo traduz e substitui os nomes das suas divindades pelos yazatas zoroástricos e por Ohrmazd.",
    uncertainty:
      "A sincretização é documentada; o que se discute é quanto o maniqueísmo foi realmente influenciado por Zoroastro.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Manichaeism", url: "https://en.wikipedia.org/wiki/Manichaeism" }],
  },
  {
    id: "rel-maniqueismo-cristianismo",
    from: "maniqueismo",
    to: "cristianismo",
    type: "influence",
    confidence: "debated",
    summary:
      "Alguns especialistas propõem que o maniqueísmo influenciou textos e tradições cristãs primitivas.",
    period: "Processo longo, sem data única",
    evidence:
      "Mani declara reunir e corrigir os ensinamentos de Zoroastro, Buda e Jesus, e os seus textos são anteriores a várias obras cristãs tardias.",
    uncertainty:
      "A influência é plausível e terreno de debate; não há texto que mostre a transferência direta.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Manichaeism", url: "https://en.wikipedia.org/wiki/Manichaeism" }],
  },
  {
    id: "rel-maniqueismo-budismo",
    from: "maniqueismo",
    to: "budismo",
    type: "syncretism",
    confidence: "documented",
    summary:
      "O maniqueísmo sincretiza-se com o budismo na China.",
    period: "c. 500 a.C. em diante",
    evidence:
      "Nos textos chineses, a chamada do Mundo da Luz é identificada com Guanyin, e os templos maniqueístas construídos são frequentados por budistas.",
    uncertainty:
      "A sincretização é documentada na China; ela não torna o budismo dependente do maniqueísmo.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Manichaeism", url: "https://en.wikipedia.org/wiki/Manichaeism" }],
  },
  {
    id: "rel-mitraismo-zoroastrismo",
    from: "mitraismo",
    to: "zoroastrismo",
    type: "influence",
    confidence: "debated",
    summary:
      "O mitraísmo romano nasce da veneração iraniana de Mitra, um yazata.",
    period: "c. 600 a.C. em diante",
    evidence:
      "Mitra é um yazata do avéstico, e o culto foi romanizado com um ritual e uma iconografia próprios, muito distintos.",
    uncertainty:
      "A origem iraniana é amplamente aceite; a extensão da continuidade entre a prática iraniana e a romana é o que permanece em debate.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Mithraism", url: "https://en.wikipedia.org/wiki/Mithraism" }],
  },
  {
    id: "rel-sramana-budismo",
    from: "sramana",
    to: "budismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O budismo é um dos movimentos sramana.",
    period: "c. 500 a.C. em diante",
    evidence:
      "O termo śramaṇa designa os ascetas que contestam a autoridade do Veda, e o budismo nasce dentro desse movimento.",
    uncertainty:
      "A linhagem é documentada; o que se discute é até que ponto o budismo se afastou depois do movimento comum.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Sramana", url: "https://en.wikipedia.org/wiki/Sramana" }],
  },
  {
    id: "rel-sramana-jainismo",
    from: "sramana",
    to: "jainismo",
    type: "lineage",
    confidence: "supported",
    summary:
      "O jainismo é um dos movimentos sramana.",
    period: "c. 600 a.C. em diante",
    evidence:
      "As tradições jain e budista partilham vocabulário e origem no mesmo movimento de ascetas.",
    uncertainty:
      "O jainismo reivindica anterioridade para certas doutrinas, e essa disputa continua.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Sramana", url: "https://en.wikipedia.org/wiki/Sramana" }],
  },
  {
    id: "rel-sramana-ajivika",
    from: "sramana",
    to: "ajivika",
    type: "lineage",
    confidence: "supported",
    summary:
      "O Ajivika é um dos movimentos sramana, hoje desaparecido.",
    period: "Múltiplas",
    evidence:
      "As fontes budistas e jainistas descrevem o Ajivika como uma seita sramana contemporânea.",
    uncertainty:
      "Conhece-se sobretudo por fontes hostis; quase nada do seu próprio texto sobreviveu.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Sramana", url: "https://en.wikipedia.org/wiki/Sramana" }],
  },
  {
    id: "rel-sramana-carvaka",
    from: "sramana",
    to: "carvaka",
    type: "lineage",
    confidence: "supported",
    summary:
      "O Cārvāka é contado entre os movimentos sramana.",
    period: "Arcaica e Clássica",
    evidence:
      "As Correntes materialistas são incluidas como uma das seitas que rejeitam a autoridade do Veda.",
    uncertainty:
      "Também conhecido só por fontes que o refutam.",
    sources: [{ title: "https://en.wikipedia.org/wiki/Sramana", url: "https://en.wikipedia.org/wiki/Sramana" }],
  },
  {
    id: "rel-sikhismo-vedica",
    from: "sikhismo",
    to: "vedica",
    type: "influence",
    confidence: "debated",
    summary:
      "O sikhismo surgiu no mesmo contexto indiano da tradição védica e dela diverge.",
    period: "República e Império",
    evidence:
      "O sikhismo surge no Punjab e partilha ambiente linguístico e ritual com as tradições indianas anteriores.",
    uncertainty:
      "Se é herança ou reação é discutido; não há linhagem direta demonstrada.",
    sources: [{ title: "https://en.wikipedia.org/wiki/History_of_religion", url: "https://en.wikipedia.org/wiki/History_of_religion" }],
  },

  {
    id: "rel-babilonia-genese-babel",
    from: "babilonia",
    to: "genese-babel",
    type: "influence",
    confidence: "debated",
    summary:
      "A tradição da Torre de Babel tem antecedentes mesopotâmicos, e o debate sobre a sua influência continua aberto.",
    period: "Composição do texto no século VI a.C. e seguintes",
    evidence:
      "O relato de uma torre e de uma dispersão tem paralelo em textos mesopotâmicos, e o texto bíblico foi composto por quem conhecia a região.",
    uncertainty:
      "Nenhum documento mostra que o texto de Génesis 11 deriva directamente de um texto babilónico. O artigo MYTOS sobre a Torre de Babel traça a cronologia e mostra onde a dependência é demonstrável.",
    sources: [SOURCE_MESOPOTAMIA],
    relatedArticles: ["a-torre-de-babel-e-o-que-a-arqueologia-nao-diz"],
  },
];

/** Índice de nós por id, para validação e para a página. */
export const NODES_BY_ID: ReadonlyMap<string, TraditionNode> = new Map(
  TRADITION_NODES.map((node) => [node.id, node]),
);

/** Todas as famílias presentes, para os filtros. */
export const TRADITION_FAMILIES: string[] = Array.from(
  new Set(TRADITION_NODES.map((n) => n.family)),
);

/** Relações que saem de um nó (usado pela visão de detalhe). */
export function getRelationsFrom(id: string): TraditionRelation[] {
  return TRADITION_RELATIONS.filter((r) => r.from === id);
}

/** Relações que chegam a um nó. */
export function getRelationsTo(id: string): TraditionRelation[] {
  return TRADITION_RELATIONS.filter((r) => r.to === id);
}

/** Todas as relações que tocam um nó, em qualquer direção. */
export function getRelationsFor(id: string): TraditionRelation[] {
  return TRADITION_RELATIONS.filter((r) => r.from === id || r.to === id);
}
