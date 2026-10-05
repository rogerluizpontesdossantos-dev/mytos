/**
 * Dados da camada de mitologia, criaturas e contos.
 *
 * Separado de `lib/religion-tree.ts` de propósito: a árvore religiosa é um
 * documento histórico com as suas próprias regras, e as criaturas e os contos
 * têm critérios diferentes. Uma fada medieval e uma fada de fantasia
 * contemporânea não são o mesmo ser, e um conto de 1697 não é cópia de um
 * motivo oral.
 *
 * REGRA EDITORIAL CENTRAL: semelhança temática NÃO é descendência. Duas
 * culturas com seres aquáticos têm uma comparação, não um antepassado comum.
 *
 * Cada elemento declara a fonte que o sustenta. Onde a fonte não confirma
 * uma origem, o texto diz isso — não se preenche com suposição.
 */

import {
  SRC_BABA_YAGA,
  SRC_BLUEBEARD,
  SRC_BROWNIE,
  SRC_CHINESE_MYTH,
  SRC_ELF,
  SRC_FAIRY,
  SRC_FAIRY_TALE,
  SRC_GIANT,
  SRC_GOBLIN,
  SRC_LRRH,
  SRC_MERMAID,
  SRC_MOTHER_GOOSE,
  SRC_OGRE,
  SRC_RAPUNZEL,
  SRC_TROLL,
  SRC_VAMPIRE,
  type LoreEntity,
  type LoreRelation,
} from "./mythology-lore.ts";

/**
 * As criaturas e os seres.
 *
 * `family` agrupa para os filtros e os clusters. Nunca afirma parentesco:
 * duas criaturas da mesma família não são parentes.
 */
export const LORE_CREATURES: LoreEntity[] = [
  {
    id: "criatura-fada",
    name: "Fada (folclore europeu)",
    kind: "criatura",
    region: "Europa",
    family: "Seres feéricos",
    period: "Antes de 1500 em diante",
    description:
      "Ser do folclore e do romance, com presença constante na literatura europeia desde a Idade Média e muito consolidada na de Perrault e Andersen.",
    aspects: {
      aparencia: "Humanoide, frequentemente feminizada.",
      tamanho: "Humano ou menor que humano.",
      poderes: "Mágicos e proféticos.",
      relacaoComHumanos: "Ajuda, seduz ou castiga, conforme o conto.",
      moralidade: "Variável; nenhuma moralidade fixa.",
      habitat: "Limiar, bosque, jardim.",
      funcaoNarrativa: "Concede desejos ou pune a vaidade.",
    },
  },
  {
    id: "criatura-elf",
    name: "Elfo (folclore germânico)",
    kind: "criatura",
    region: "Europa germânica",
    family: "Seres feéricos",
    period: "Antes de 1500 em diante",
    description:
      "No folclore germânico, inicialmente qualquer espírito, depois especializado em criatura diminuta de forma humana pequena.",
    aspects: {
      aparencia: "Figura humana pequena, de traços finos.",
      comportamento: "Joga, rouba e troca crianças.",
      tamanho: "Diminuto.",
      poderes: "Encantar e Bindar.",
      relacaoComHumanos: "Guarda limites e pratica trocas, numa relação de conflito.",
      moralidade: "Nem bons nem maus, por regra.",
      habitat: "Bosque e subterrâneo.",
      funcaoNarrativa: "Explica o riso e a doença.",
    },
  },
  {
    id: "criatura-brownie",
    name: "Brownie (folclore inglês e escocês)",
    kind: "criatura",
    region: "Inglaterra e Escócia",
    family: "Seres feéricos",
    period: "Folclore inglês e escocês",
    description:
      "Pequena criatura industriosa ligada à lareira da casa. A fonte nota que a palavra fairy só remonta à Idade Média europeia, e que existem análogos a estes seres em tradições escritas e orais de várias formas.",
    aspects: {
      aparencia: "Pequena, peluda.",
      comportamento: "Industriosa e prestável.",
      tamanho: "Pequena.",
      relacaoComHumanos: "Presta serviços domésticos.",
      moralidade: "Bem-intencionada em geral.",
      habitat: "A lareira doméstica.",
      funcaoNarrativa: "Ajudar a casa em troca de offerings.",
    },
  },
  {
    id: "criatura-goblin",
    name: "Goblin",
    kind: "criatura",
    region: "Europa",
    family: "Seres feéricos",
    period: "Antes de 1500 em diante",
    description:
      "Criatura do folclore, muitas vezes agrupada com elfos, browniess, duendes e koblolds.",
    aspects: {
      aparencia: "Pequena, feia, activa.",
      comportamento: "Travessa, ligada ao trabalho doméstico.",
      tamanho: "Pequena.",
      relacaoComHumanos: "Inconveniente ou prestável.",
      moralidade: "Variável.",
      habitat: "Cavernas e casebres.",
      funcaoNarrativa: "Praticar travessuras.",
    },
  },
  {
    id: "criatura-jinni",
    name: "Jinn",
    kind: "criatura",
    region: "Arábia e Oriente Médio",
    family: "Seres do Oriente Médio",
    period: "Arábia pré-islâmica; afirmados no Corão",
    description:
      "Ser invisível, feito de fogo sem fumo, com poderes extraordinários, capaz de tomar formas diversas e de escolher entre o bem e o mal.",
    aspects: {
      aparencia: "Invisível; toma formas diversas quando se manifesta.",
      comportamento: "Independente, e por vezes cúmplice dos humanos.",
      poderes: "Extraordinários, sem limite declarado.",
      relacaoComHumanos: "Podem ajudar, seduzir ou perseguir.",
      moralidade: "Devem escolher entre o bem e o mal.",
      habitat: "Desertos e lugares desertos.",
      funcaoNarrativa: "Explicar o que os humanos não compreendem.",
    },
  },
  {
    id: "criatura-vampiro",
    name: "Vampiro",
    kind: "criatura",
    region: "Europa",
    family: "Seres do submundo",
    period: "Folclore europeu, vários séculos",
    description:
      "Criatura lendária que caça seres humanos, consumindo-lhes o sangue, presente no folclore e na ficção de várias culturas europeias.",
    aspects: {
      aparencia: "Humanoide, com dentes.",
      comportamento: "Predador noturno.",
      poderes: "Sobrevive e muda de forma.",
      relacaoComHumanos: "Predador.",
      moralidade: "Hostil.",
      habitat: "Sepulcros e castelos.",
      funcaoNarrativa: "Representa o medo da doença e da morte.",
    },
  },
  {
    id: "criatura-werewolf",
    name: "Lobisomem",
    kind: "criatura",
    region: "Europa",
    family: "Seres do submundo",
    period: "Folclore europeu",
    description:
      "Ser humano que se transforma em lobo no folclore europeu, com marcas distintivas na forma humana, como sobrancelhas unidas.",
    aspects: {
      aparencia: "Humanoide com marcas; lobo quando transformado.",
      comportamento: "Predador.",
      relacaoComHumanos: "Ataca e mata.",
      moralidade: "Hostil quando transformado.",
      habitat: "Floresta e ermos.",
      funcaoNarrativa: "Explicar a agressão humana.",
    },
  },
  {
    id: "criatura-troll",
    name: "Troll",
    kind: "criatura",
    region: "Escandinávia",
    family: "Seres do norte da Europa",
    period: "Folclore escandinavo antigo",
    description:
      "No folclore escandinavo antigo, gigante monstro, por vezes com poderes mágicos, que habitava castelos e rondava os arredores depois de escurecer.",
    aspects: {
      aparencia: "Gigantesco.",
      comportamento: "Hostil aos humanos.",
      tamanho: "Gigante.",
      poderes: "Mágicos, por vezes.",
      relacaoComHumanos: "Ameaça.",
      moralidade: "Hostil.",
      habitat: "Castelos e montanhas.",
      funcaoNarrativa: "Confrontar o herói.",
    },
  },
  {
    id: "criatura-ogre",
    name: "Ogro",
    kind: "criatura",
    region: "Europa",
    family: "Seres do norte da Europa",
    period: "Popularizado por Perrault no século XVII",
    description:
      "Gigante representado nos contos e no folclore como devorador de seres humanos. A palavra ganhou popularidade com o uso de Perrault no final do século XVII.",
    aspects: {
      aparencia: "Gigante e hide.",
      comportamento: "Devora.",
      tamanho: "Gigante.",
      relacaoComHumanos: "Devorador.",
      moralidade: "Hostil.",
      habitat: "Castelos e florestas.",
      funcaoNarrativa: "Ameaça que o herói tem de superar.",
    },
  },
  {
    id: "criatura-giant",
    name: "Gigante (mitologia grega)",
    kind: "criatura",
    region: "Grécia",
    family: "Seres da mitologia antiga",
    period: "Mitologia grega arcaica",
    description:
      "Gigante da mitologia grega, com corpos de homem e pernas serpentinas, nascidos da Terra segundo Hesíodo. O termo «gigante» deriva destes Gigantes gregos.",
    aspects: {
      aparencia: "Corpo humano, pernas serpentinas.",
      comportamento: "Desordenado e gigante.",
      tamanho: "Gigante.",
      relacaoComHumanos: "Conflito com os deuses.",
      moralidade: "Caótico.",
      habitat: "Montanhas.",
      funcaoNarrativa: "Ser vencido pelos deuses.",
    },
  },
  {
    id: "criatura-mermaid",
    name: "Sereia",
    kind: "criatura",
    region: "Europa e Mediterrâneo",
    family: "Seres aquáticos",
    period: "Antes de 1500 em diante",
    description:
      "Ser com corpo superior humano e cauda de peixe, com poderes mágicos e proféticos no folclore europeu. A fonte assinala que seres divinos semelhantes aparecem em mitologias antigas.",
    aspects: {
      aparencia: "Corpo humano e cauda de peixe.",
      comportamento: "Encanta com a voz e a música.",
      poderes: "Mágicos e proféticos.",
      relacaoComHumanos: "Sedutor ou benevolente, conforme o conto.",
      moralidade: "Variável.",
      habitat: "Mar.",
      funcaoNarrativa: "Conduzir o viajante ao mar.",
    },
  },
  {
    id: "criatura-dragao-chines",
    name: "Dragão (mitologia chinesa)",
    kind: "criatura",
    region: "China",
    family: "Seres da Ásia",
    period: "Mitologia chinesa",
    description:
      "Na mitologia chinesa, o dragão representa o imperador. A mitologia chinesa não se caracteriza por grandes epopeias, e as crenças simbolizam forças naturais e princípios morais.",
    aspects: {
      aparencia: "Serpente com garras.",
      relacaoComHumanos: "Simbólico do poder imperial.",
      moralidade: "Simbólica, não demoníaca.",
      habitat: "Céus e águas.",
      funcaoNarrativa: "Representar o imperador.",
    },
  },
  {
    id: "criatura-baba-yaga",
    name: "Baba Iaga",
    kind: "criatura",
    region: "Eslavos",
    family: "Seres do norte da Europa",
    period: "Folclore eslavo",
    description:
      "No folclore eslavo, uma oguesa que rouba, cozinha e come as suas vítimas, geralmente crianças. Vive com duas ou três irmãs e guarda as fontes da água da vida.",
    aspects: {
      aparencia: "Figura de idosa.",
      comportamento: "Rouba e cozinha as vítimas.",
      relacaoComHumanos: "Devoradora, mas com um paradoxo.",
      moralidade: "Ambígua; pode ajudar.",
      habitat: "Casa isolada.",
      funcaoNarrativa: "Testar a coragem da vítima.",
    },
  },
  {
    id: "criatura-kitsune",
    name: "Kitsune",
    kind: "criatura",
    region: "Japão",
    family: "Seres da Ásia",
    period: "Folclore japonês",
    description:
      "Ser do folclore japonês ligado à raposa e aos santuários de Inari.",
    aspects: {
      aparencia: "Raposa.",
      poderes: "Transformação e ilusão.",
      relacaoComHumanos: "Espelha ou serve os humanos.",
      moralidade: "Variável: pode ser o bom ou o trickster.",
      habitat: "Bosque e santuários de Inari.",
      funcaoNarrativa: "Enganar, servir ou ensinar.",
    },
  },
  {
    id: "criatura-hanuman",
    name: "Hanuman",
    kind: "criatura",
    region: "Índia",
    family: "Seres da Ásia",
    period: "Mitologia hindu",
    description:
      "Na mitologia hindu, o comandante do exército dos macacos.",
    aspects: {
      aparencia: "Forma de macaco.",
      comportamento: "Guerreiro e devoto.",
      relacaoComHumanos: "Aliado dos humanos.",
      moralidade: "Alta.",
      habitat: "Florestas e montanhas.",
      funcaoNarrativa: "Auxílio e proteção.",
    },
  },
  {
    id: "criatura-orisha",
    name: "Orisha (tradição ioruba)",
    kind: "criatura",
    region: "Nigeria",
    family: "Seres africanos",
    period: "Antes de 1500 em diante",
    description:
      "Divindades do panteão ioruba, subordinadas a um criador superior, com cultos e linhagens de priestas.",
    aspects: {
      aparencia: "Diversa, por divindade.",
      comportamento: "Intervêm na vida humana.",
      poderes: "Específicos de cada orisha.",
      relacaoComHumanos: "Recebem ofrendas e rituais.",
      moralidade: "Complexa, não maniqueísta.",
      habitat: "Santuários e da natureza.",
      funcaoNarrativa: "Proteger, governar e orientar a comunidade.",
    },
  },

  /* Representações do mesmo nome: NÃO são o mesmo ser. */
  {
    id: "repr-fada-medieval",
    name: "Fada na tradição medieval",
    kind: "representacao",
    region: "Europa",
    family: "Representações de fada",
    period: "Idade Média",
    description:
      "Como a palavra fairy só remonta à Idade Média europeia, a fada medieval deve ser lida dentro do que então se chamava um espírito, e não como a criatura dos contos modernos.",
    aspects: {
      aparencia: "Humanoide, nem sempre pequena.",
      poderes: "Encantamento e conhecimento.",
      relacaoComHumanos: "Ambígua; nem bons nem maus.",
      funcaoNarrativa: "Ser de conhecimento e de aviso.",
    },
  },
  {
    id: "repr-fada-vitoriana",
    name: "Fada na Era Victoriana",
    kind: "representacao",
    region: "Inglaterra vitoriana",
    family: "Representações de fada",
    period: "Século XIX",
    description:
      "A Era Victoriana fixou a fada pequena, alada e benevolente, por influência da ilustradora e do conto publicado em coletânea.",
    aspects: {
      aparencia: "Pequena, alada, delicada.",
      moralidade: "Benevolente.",
      habitat: "Jardim, clareira, luz do luar.",
      funcaoNarrativa: "Guardiã e concedente.",
    },
  },
  {
    id: "repr-fada-fantasia",
    name: "Fada na fantasia contemporânea",
    kind: "representacao",
    region: "Cultura de massas",
    family: "Representações de fada",
    period: "Séculos XX–XXI",
    description:
      "Na fantasia contemporânea a fada tornou-se uma figura de convenção editorial, com poderes ligados ao registo narrativo e não a uma tradição histórica.",
    aspects: {
      aparencia: "Variada conforme o autor.",
      poderes: "Definidos pela narrativa.",
      moralidade: "Alinhada com o universo da obra.",
      funcaoNarrativa: "Personagem ao serviço da história.",
    },
  },
  {
    id: "repr-vampiro-eslavo",
    name: "Vampiro na tradição eslava",
    kind: "representacao",
    region: "Eslavos",
    family: "Representações de vampiro",
    period: "Folclore eslavo",
    description:
      "O vampiro é uma criatura predominantemente europeia, cujas características eslavas e judaicas não coincidem com as fixadas pela ficção moderna.",
    aspects: {
      aparencia: "Variada, não unificada.",
      relacaoComHumanos: "Hostil, mas com variantes.",
      funcaoNarrativa: "Punir o profano.",
    },
  },
  {
    id: "repr-vampiro-moderno",
    name: "Vampiro na ficção moderna",
    kind: "representacao",
    region: "Cultura de massas",
    family: "Representações de vampiro",
    period: "Séculos XIX–XX",
    description:
      "A ficção, a partir de Dracula, fixou um vampiro elegante e romântico que substituiu boa parte da configuração do vampiro no folclore.",
    aspects: {
      aparencia: "Humanoide, elegante.",
      moralidade: "Ambígua, com forte carga erótica.",
      funcaoNarrativa: "Sedutor, em vez de devorador.",
    },
  },
];

/**
 * Os contos e as suas versões.
 *
 * REGRA SOBRE VERSÕES: «primeira versão escrita conhecida» não é «origem».
 * Um motivo pode circular oralmente durante séculos antes de ser registado, e
 * o texto de cada versão diz sempre o que é: registo conhecido, versão
 * posterior, ou adaptação literária.
 */
export const LORE_TALES: LoreEntity[] = [
  {
    id: "conto-chapeuzinho",
    name: "Chapeuzinho Vermelho",
    kind: "conto",
    region: "Europa",
    family: "Contos de Perrault",
    period: "Conta provavelmente medieval; registada em 1697",
    description:
      "A história provavelmente originou-se na Idade Média europeia, como conto de cautela para as crianças. Existem duas versões principais: a de Perrault e a dos Irmãos Grimm.",
  },
  {
    id: "versao-chapeuzinho-perrault",
    name: "Chapeuzinho Vermelho (Perrault, 1697)",
    kind: "versao",
    region: "França",
    family: "Versões de contos",
    period: "1697",
    description:
      "Primeira versão escrita conhecida, publicada por Charles Perrault no Contes de ma mère l'oye. Usa uma caça, em vez do lobo que os Grimms usariam depois.",
  },
  {
    id: "versao-chapeuzinho-grimm",
    name: "Chapeuzinho Vermelho (Irmãos Grimm)",
    kind: "versao",
    region: "Alemanha",
    family: "Versões de contos",
    period: "Séculos XIX",
    description:
      "Versão dos Irmãos Grimm, transcrita de tradições orais, com o lobo a punir a desobediência. Difere da de Perrault no animal e no final.",
  },
  {
    id: "conto-cinderela",
    name: "Cinderela",
    kind: "conto",
    region: "Europa",
    family: "Contos de Perrault",
    period: "Contos de Perrault (1697) e Grimm (1812–15)",
    description:
      "Reúne-se em Contes de ma mère l'oye (1697), de Perrault, coletânea que permaneceu fiel à tradição oral, e recolhe também um Grimm.",
  },
  {
    id: "versao-cinderela-grimm",
    name: "Cinderela (Irmãos Grimm)",
    kind: "versao",
    region: "Alemanha",
    family: "Versões de contos",
    period: "1812–15",
    description:
      "Versão dos Irmãos Grimm, presente na primeira edição de Kinder- und Hausmärchen. Preserva a violência e a crueldade do original.",
  },
  {
    id: "conto-rapunzel",
    name: "Rapunzel",
    kind: "conto",
    region: "Europa",
    family: "Contos dos Grimms",
    period: "Grimm, 1812–15",
    description:
      "Conto cujo nome de heroína vem de um termo italiano para rábano. A versão dos Grimms apareceu na primeira edição de 1812–15.",
  },
  {
    id: "versao-rapunzel-grimm",
    name: "Rapunzel (Irmãos Grimm, 1812–15)",
    kind: "versao",
    region: "Alemanha",
    family: "Versões de contos",
    period: "1812–15, com revisão em 1857",
    description:
      "Versão dos Irmãos Grimm, com revisão datada de 1857. É uma das versões mais antigas registadas deste conto, não necessariamente a origem do motivo.",
  },
  {
    id: "conto-barba-azul",
    name: "Barba Azul",
    kind: "conto",
    region: "França",
    family: "Contos de Perrault",
    period: "1697",
    description:
      "Personagem da história La Barbe bleue, de Charles Perrault, no Contes de ma mère l'oye (1697).",
  },
  {
    id: "versao-barba-azul-perrault",
    name: "Barba Azul (Perrault, 1697)",
    kind: "versao",
    region: "França",
    family: "Versões de contos",
    period: "1697",
    description:
      "Um homem rico que viaja, e que deixa à mulher as chaves de todas as portas do castelo proibindo-lhe abrir uma. Desobedece e encontra os corpos das anteriores.",
  },
];

/**
 * As ligações.
 *
 * NENHUMA destas relações é genealogia religiosa. As de versão literária têm
 * direção: existe sempre uma versão anterior e uma posterior. As de
 * paralelismo e variação dizem explicitamente que não provam origem comum.
 *
 * Regra de ouro: se a fonte não sustenta a afirmação, a relação não existe.
 * Onde há debate, o campo `uncertainty` diz qual é.
 */
export const LORE_RELATIONS: LoreRelation[] = [
  {
    id: "lore-fada-medieval",
    from: "criatura-fada",
    to: "repr-fada-medieval",
    type: "cultural_variant",
    confidence: "documented",
    summary:
      "A fada medieval é uma forma de leitura da tradição feérica, e não o mesmo ser da fada dos contos modernos.",
    period: "Idade Média",
    evidence:
      "A fonte de brownie regista que o termo fairy só remonta à Idade Média europeia, e que existem análogos a estes seres em tradições escritas e orais de várias formas.",
    uncertainty:
      "Isto limita a HISTÓRIA DO TERMO, e não afirma que antes da Idade Média não existissem seres semelhantes. Uma variação de leitura não é um ser distinto.",
    sources: [SRC_FAIRY, SRC_BROWNIE],
  },
  {
    id: "lore-fada-vitoriana",
    from: "criatura-fada",
    to: "repr-fada-vitoriana",
    type: "cultural_variant",
    confidence: "supported",
    summary:
      "A Era Victoriana fixou a fada pequena, alada e benevolente, uma representação diferente da do folclore.",
    period: "Século XIX",
    evidence:
      "A fonte de fairy descreve a fada como ser de folclore e de romance com forte presença na literatura europeia, o que situa a fixação alada e delicada numa etapa de representação escrita e ilustrada.",
    uncertainty:
      "Descreve uma transformação de representação, não a origem da fada. Não afirma que a fada vitoriana seja um ser diferente: é uma leitura editorial diferente.",
    sources: [SRC_FAIRY],
  },
  {
    id: "lore-fada-fantasia",
    from: "criatura-fada",
    to: "repr-fada-fantasia",
    type: "cultural_variant",
    confidence: "supported",
    summary:
      "Na fantasia contemporânea a fada é uma convenção de escrita, não uma tradição histórica documentada.",
    period: "Séculos XX–XXI",
    evidence:
      "A fonte descreve a fada como ser de folclore e de romance, com forte presença literária; a literatura continua a definir aspetos que o folclore não fixa.",
    uncertainty:
      "Uma variação de género literário. Não é uma tradição descendente do folclore: é um uso diferente da palavra, e a fonte não sustenta origem comum entre os dois usos.",
    sources: [SRC_FAIRY],
  },
  {
    id: "lore-vampiro-eslavo",
    from: "criatura-vampiro",
    to: "repr-vampiro-eslavo",
    type: "cultural_variant",
    confidence: "debated",
    summary:
      "O vampiro da tradição eslava é uma configuração regional, e não a criatura única que a ficção moderna fixou.",
    period: "Folclore europeu",
    evidence:
      "A fonte descreve o vampiro como criatura presente no folclore e na ficção de várias culturas europeias ao longo de séculos, predominando na Europa.",
    uncertainty:
      "A fonte NÃO detalha a configuração eslava. Sustenta-se que há variação regional; os aspetos eslavos específicos NÃO FORAM CONFIRMADOS e devem ser lidos como não confirmado.",
    sources: [SRC_VAMPIRE],
  },
  {
    id: "lore-vampiro-moderno",
    from: "criatura-vampiro",
    to: "repr-vampiro-moderno",
    type: "cultural_variant",
    confidence: "supported",
    summary:
      "A ficção fixou um vampiro elegante e romântico diferente do vampiro devorador do folclore.",
    period: "Séculos XIX–XX",
    evidence:
      "A fonte descreve o vampiro como criatura que se alimenta de sangue, e regista que a crença nele wanou em tempos modernos, com a ficção a definir um perfil diferente.",
    uncertainty:
      "Transformação de representação. Não afirma que o vampiro moderno seja versão fiel do folclore, nem que o folclore derivou da ficção.",
    sources: [SRC_VAMPIRE],
  },
  {
    id: "lore-fada-elf",
    from: "criatura-fada",
    to: "criatura-elf",
    type: "parallelism",
    confidence: "debated",
    summary:
      "Fada e elfo partilham o campo semântico do ser feérico europeu, mas pertencem a sistemas diferentes.",
    period: "Antes de 1500",
    evidence:
      "A fonte de goblin lista goblin, elf, brownie, duende e kobold no mesmo campo, e a de fairy remete para elfos, anões e fadas como seres paralelos do folclore.",
    uncertainty:
      "Paralelismo cultural. NÃO prova origem comum: um elfo germânico e uma fada do folclore não têm ascendência comum demonstrada, e habitat e comportamento não coincidem.",
    sources: [SRC_FAIRY, SRC_ELF],
  },
  {
    id: "lore-goblin-brownie",
    from: "criatura-goblin",
    to: "criatura-brownie",
    type: "parallelism",
    confidence: "supported",
    summary:
      "Goblin e brownie habitam o campo doméstico e trickster do folclore europeu, com funções distintas.",
    period: "Folclore europeu",
    evidence:
      "A fonte de goblin agrupa goblin, elf, brownie, duende e kobold como um mesmo campo; a de brownie descreve um ser pequeno, industrioso e ligado à lareira.",
    uncertainty:
      "Estão agrupados por uma fonte secundária, e isso NÃO significa descendência nem origem comum: goblin e brownie coexistem no mesmo sistema tradicional, como categorias distintas.",
    sources: [SRC_GOBLIN, SRC_BROWNIE],
  },
  {
    id: "lore-troll-ogro",
    from: "criatura-troll",
    to: "criatura-ogre",
    type: "thematic_similarity",
    confidence: "supported",
    summary:
      "Troll e ogro partilham a função de gigante hostil no folclore do norte da Europa.",
    period: "Folclore escandinavo e europeu",
    evidence:
      "O troll é descrito como gigante monstro do folclore escandinavo, hostil aos homens; o ogro como gigante devorador de humanos em contos e folclore.",
    uncertainty:
      "Semelhança de função narrativa e de categoria, NÃO de origem comum: nenhum documento conhecido faz o ogro derivar do troll, nem o contrário.",
    sources: [SRC_TROLL, SRC_OGRE],
  },
  {
    id: "lore-giant-ogre",
    from: "criatura-giant",
    to: "criatura-ogre",
    type: "thematic_similarity",
    confidence: "documented",
    summary:
      "O ogro continua o vocábulo do gigante grego, mas não é o mesmo ser.",
    period: "Mitologia grega arcaica até ao século XVII",
    evidence:
      "A fonte do gigante regista que o termo deriva dos Gigantes da mitologia grega, com corpos de homem e pernas serpentinas; a do ogre descreve um gigante devorador de humanos, palavra popularizada por Perrault.",
    uncertainty:
      "Relação de vocabulário e de figura, NÃO de descendência nem de origem comum: o ogro não é uma versão tardia dos Gigantes gregos.",
    sources: [SRC_GIANT, SRC_OGRE],
  },
  {
    id: "lore-mermaid-dragao",
    from: "criatura-mermaid",
    to: "criatura-dragao-chines",
    type: "thematic_similarity",
    confidence: "unknown",
    summary:
      "Sereia e dragão chinês ocupam o campo dos seres aquáticos, sem relação histórica demonstrada.",
    period: "Diversas",
    evidence:
      "A sereia pertence ao folclore europeu, com poderes proféticos; o dragão chinês representa o imperador na mitologia chinesa, que não se caracteriza por grandes epopeias.",
    uncertainty:
      "Comparação formal apenas, e deliberadamente fraca. Semelhança de habitat NÃO é origem comum: existem tradições independentes, e não há evidência de transmissão entre elas.",
    sources: [SRC_MERMAID, SRC_CHINESE_MYTH],
  },

  /* Linhas de evolução literária. NENHUMA delas é genealogia. */
  {
    id: "lore-chapeuzinho-perrault",
    from: "versao-chapeuzinho-perrault",
    to: "conto-chapeuzinho",
    type: "earlier_version",
    confidence: "documented",
    summary:
      "A versão de Perrault (1697) é a primeira versão escrita conhecida deste conto.",
    period: "1697",
    evidence:
      "A fonte regista que a primeira versão escrita foi Le Petit Chaperon Rouge, de Perrault, publicada em 1697 na sua coletânea de contos de fadas.",
    uncertainty:
      "Primeira versão ESCRITA, não origem. A mesma fonte afirma que a história provavelmente originou-se na Idade Média: houve circulação oral muito antes do registo.",
    sources: [SRC_LRRH],
  },
  {
    id: "lore-chapeuzinho-grimm",
    from: "versao-chapeuzinho-perrault",
    to: "versao-chapeuzinho-grimm",
    type: "later_version",
    confidence: "documented",
    summary:
      "A versão dos Irmãos Grimm é posterior à de Perrault e substitui a caça pelo lobo.",
    period: "Séculos XIX",
    evidence:
      "A fonte identifica duas versões principais e descreve a substituição do animal: o lobo ocupou o lugar da caça quando o medo dos lobisomens diminuiu.",
    uncertainty:
      "Não é cópia da de Perrault: os Grimms transcreveram versões orais. A relação é cronológica, não de cópia nem de descendência narrativa.",
    sources: [SRC_LRRH],
  },
  {
    id: "lore-chapeuzinho-conto",
    from: "conto-chapeuzinho",
    to: "versao-chapeuzinho-grimm",
    type: "later_version",
    confidence: "supported",
    summary:
      "O conto tem uma versão Grimm posterior, que é a que se tornou mais difundida.",
    period: "Séculos XIX em diante",
    evidence:
      "A fonte descreve duas versões principais e nota que existem muitas variantes, cada uma com as preocupações da sua época.",
    uncertainty:
      "A difusão moderna da versão com lobo NÃO prova que seja a original. Cada versão reflete as morais do seu tempo.",
    sources: [SRC_LRRH],
  },
  {
    id: "lore-cinderela-grimm",
    from: "versao-cinderela-grimm",
    to: "conto-cinderela",
    type: "later_version",
    confidence: "supported",
    summary:
      "A versão dos Irmãos Grimm é uma das versões registadas deste conto, posterior a Perrault.",
    period: "1812–15",
    evidence:
      "A fonte descreve o Contes de ma mère l'oye (1697) de Perrault como fiel à tradição oral, e os Kinder- und Hausmärchen (1812–15) dos Grimms como transcrições de versões orais.",
    uncertainty:
      "Não existe «a» primeira versão: a fonte mostra duas coletâneas independentes, ambas de tradição oral. A ordem entre elas é cronológica, não de derivação.",
    sources: [SRC_FAIRY_TALE, SRC_MOTHER_GOOSE],
  },
  {
    id: "lore-rapunzel-grimm",
    from: "versao-rapunzel-grimm",
    to: "conto-rapunzel",
    type: "earlier_version",
    confidence: "documented",
    summary:
      "A versão dos Irmãos Grimm (1812–15) é uma das versões mais antigas registadas deste conto.",
    period: "1812–15, com revisão em 1857",
    evidence:
      "A fonte situa a versão dos Grimms na primeira edição de Kinder- und Hausmärchen (1812–15) e assinala uma revisão datada de 1857.",
    uncertainty:
      "«Uma das mais antigas registadas» e NÃO «a origem». O nome da heroína vem de um termo italiano para rábano, o que sugere circulação anterior não documentada por esta fonte.",
    sources: [SRC_RAPUNZEL],
  },
  {
    id: "lore-barba-azul-perrault",
    from: "versao-barba-azul-perrault",
    to: "conto-barba-azul",
    type: "earlier_version",
    confidence: "documented",
    summary:
      "A versão de Perrault (1697) é a versão registada conhecida deste conto.",
    period: "1697",
    evidence:
      "A fonte descreve Barba Azul como o marido assassino da história La Barbe bleue, na coletânea de contos de Perrault de 1697.",
    uncertainty:
      "A fonte não afirma que seja a origem do motivo. Nenhuma coletânea anterior foi localizada, mas isso não prova que não exista.",
    sources: [SRC_BLUEBEARD],
  },
  {
    id: "lore-barba-azul-conto",
    from: "conto-barba-azul",
    to: "versao-barba-azul-perrault",
    type: "literary_adaptation",
    confidence: "supported",
    summary:
      "O registo literário conhecido deste motivo de marido assassino é a versão de Perrault.",
    period: "1697 em diante",
    evidence:
      "A personagem e a história estão documentadas na coletânea de Perrault, que fixou o enredo das chaves e da porta proibida.",
    uncertainty:
      "Fixação literária, não origem do motivo. A recolha de Perrault reuniu contos de tradição oral, pelo que o enredo circulava antes de 1697.",
    sources: [SRC_BLUEBEARD, SRC_MOTHER_GOOSE],
  },
  {
    id: "lore-fada-lrrh",
    from: "criatura-fada",
    to: "conto-chapeuzinho",
    type: "appears_with",
    confidence: "supported",
    summary:
      "A fada é o ser sobrenatural que acompanha o Chapeuzinho Vermelho na versão de Perrault.",
    period: "1697",
    evidence:
      "A versão de Perrault inclui uma fada que oferece conselho à menina, e a coletânea do mesmo autor reúne esta história.",
    uncertainty:
      "Coocorrência, não origem: que a fada apareça neste conto não significa que o conto tenha nascido da tradição feérica, nem o contrário.",
    sources: [SRC_LRRH, SRC_FAIRY],
  },
  {
    id: "lore-ogro-perrault",
    from: "criatura-ogre",
    to: "conto-barba-azul",
    type: "appears_with",
    confidence: "debated",
    summary:
      "O ogro é a figura de gigante popularizada por Perrault no final do século XVII.",
    period: "Séculos XVII–XVIII",
    evidence:
      "A fonte do ogro afirma que a palavra ganhou popularidade com o uso de Perrault no final do século XVII.",
    uncertainty:
      "Relação de autor e de tradição, não de origem. A fonte não estabelece que o ogro de um conto derive do ogro de outro.",
    sources: [SRC_OGRE, SRC_BLUEBEARD],
  },
  {
    id: "lore-baba-yaga-paralelo",
    from: "criatura-baba-yaga",
    to: "criatura-ogre",
    type: "parallelism",
    confidence: "debated",
    summary:
      "Baba Iaga e ogro ocupam a mesma função narrativa de gigante devorador em tradições independentes.",
    period: "Folclore eslavo e europeu",
    evidence:
      "A Baba Iaga é uma oguesa que rouba, cozinha e come as vítimas; o ogro é um gigante que devora humanos em contos e folclore.",
    uncertainty:
      "Podem ser tradições independentes. Semelhança temática NÃO é origem comum, e nenhuma fonte consultada regista transmissão entre a tradição eslava e a europeia ocidental. Esta é a ÚNICA relação entre as duas: existia uma segunda, em sentido inverso e com outro rótulo, que apenas repetia esta em palavras diferentes e foi removida.",
    sources: [SRC_BABA_YAGA, SRC_OGRE],
  },
];