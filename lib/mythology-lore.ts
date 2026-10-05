/**
 * Criaturas, seres e contos — a segunda camada da Árvore.
 *
 * Este módulo é SEPARADO de `lib/religion-tree.ts` de propósito. A árvore
 * religiosa é um documento histórico com regras próprias: cada galho é uma
 * linhagem sustentada por fontes. As criaturas e os contos têm critérios
 * diferentes — uma fada medieval e uma fada de fantasia contemporânea não são
 * a mesma coisa, e um conto de 1697 não é uma cópia de um motivo oral.
 *
 * Misturar as duas camadas forçaria os dados religiosos a falar sobre
 * entidades onde não têm nada a dizer. Por isso existem dois módulos, e a
 * página liga-os por referências explícitas.
 *
 * REGRA EDITORIAL CENTRAL (herdada da árvore e aqui apertada):
 * semelhança temática NÃO é descendência. Duas culturas que têm seres
 * aquáticos têm uma comparação, não um antepassado comum, salvo evidência
 * histórica de contacto.
 */

/* ------------------------------------------------------------------ */
/* Tipos                                                              */
/* ------------------------------------------------------------------ */

/** Categoria do elemento. Não é família: descreve o que a coisa é. */
export const ENTITY_KINDS = [
  "criatura",
  "representacao",
  "conto",
  "versao",
] as const;
export type EntityKind = (typeof ENTITY_KINDS)[number];

export const ENTITY_KIND_LABELS: Record<EntityKind, string> = {
  criatura: "Criatura ou ser",
  representacao: "Representação do mesmo nome",
  conto: "Conto ou história",
  versao: "Versão de um conto",
};

/**
 * Natureza da ligação entre duas entidades.
 *
 * Os cinco primeiros valores são os tipos da árvore religiosa e ficam
 * disponíveis quando faz sentido. Os sete seguintes são específicos desta
 * camada e não existem na árvore: é o que impede que um paralelo cultural
 * seja lido como descendência.
 */
export const LORE_RELATION_TYPES = [
  "lineage",
  "shared_ancestry",
  "influence",
  "contact",
  "syncretism",
  "parallelism",
  "cultural_variant",
  "literary_adaptation",
  "earlier_version",
  "later_version",
  "thematic_similarity",
  "appears_with",
] as const;
export type LoreRelationType = (typeof LORE_RELATION_TYPES)[number];

export const LORE_RELATION_LABELS: Record<LoreRelationType, string> = {
  lineage: "Genealogia",
  shared_ancestry: "Ancestralidade compartilhada",
  influence: "Influência",
  contact: "Contato",
  syncretism: "Sincretismo",
  parallelism: "Paralelismo cultural",
  cultural_variant: "Variação cultural",
  literary_adaptation: "Adaptação literária",
  earlier_version: "Antecedente conhecido",
  later_version: "Versão posterior",
  thematic_similarity: "Semelhança temática",
  appears_with: "Aparece com",
};

export const LORE_RELATION_DESCRIPTIONS: Record<LoreRelationType, string> = {
  lineage:
    "Descendência ou continuidade documentada. Só existe quando há evidência de que uma tradição deriva de outra.",
  shared_ancestry:
    "Antepassado histórico comum, sem que uma derive diretamente da outra.",
  influence:
    "Uma tradição mudou por influência documentada da outra, sem ser um desdobramento direto dela.",
  contact:
    "As duas tradições coexistiram e houve troca, mas a evidência não mostra que uma influenciasse a outra.",
  syncretism:
    "Duas tradições fundiram-se de forma documentada numa terceira, que conserva elementos de ambas.",
  parallelism:
    "Duas culturas têm elementos comparáveis, SEM evidência de origem comum. Uma comparação não é uma genealogia.",
  cultural_variant:
    "O mesmo nome ou conceito assume formas diferentes dentro ou entre tradições. A variação não implica origem comum.",
  literary_adaptation:
    "Uma obra reescreve um motivo ou um conto anterior. A direção importa: existe sempre uma obra anterior.",
  earlier_version:
    "A versão mais antiga known de um conto, ou um antecedente reconhecido. NÃO significa que seja a origem: o motivo pode ter circulado oralmente antes.",
  later_version:
    "Uma versão posterior, documentada. Pode ser uma reimpressão fiel ou uma reescrita; a fonte diz o que é.",
  thematic_similarity:
    "Elementos que se parecem e cuja origem comum NÃO está demonstrada. É a relação mais fraca e a mais honesta.",
  appears_with:
    "Um ser aparece sistematicamente com uma tradição ou um cenário. Descreve coocorrência, não origem.",
};

/** Níveis de confiança, alinhados com os da árvore religiosa. */
export const LORE_CONFIDENCE_LEVELS = [
  "documented",
  "supported",
  "debated",
  "speculative",
  "unknown",
] as const;
export type LoreConfidence = (typeof LORE_CONFIDENCE_LEVELS)[number];

export const LORE_CONFIDENCE_LABELS: Record<LoreConfidence, string> = {
  documented: "Documentado",
  supported: "Forte / amplamente aceito",
  debated: "Hipótese / debate",
  speculative: "Especulativo",
  unknown: "Desconhecido",
};

/**
 * O que cada nível de confiança significa nesta camada.
 *
 * Alinhado com `CONFIDENCE_DESCRIPTIONS` da árvore religiosa, e não copiado:
 * aqui a dúvida incide sobretudo sobre representações e paralelismos, não sobre
 * descendências.
 */
export const LORE_CONFIDENCE_DESCRIPTIONS: Record<LoreConfidence, string> = {
  documented:
    "A relação está estabelecida por texto ou fonte identificável. Não é interpretação.",
  supported:
    "A maior parte dos especialistas considera a relação bem sustentada, com discussões residuais.",
  debated:
    "A relação é plausível e sustentada por alguns, mas contestada ou apontada como insuficiente por outros.",
  speculative:
    "A relação assenta em indícios frágeis e não é considerada demonstrável pela maioria dos especialistas.",
  unknown:
    "Não há evidência suficiente para afirmar a relação. A sua ausência é uma lacuna, não uma refutação.",
};

/** Fonte verificada. Nunca inventada; sempre aberta antes de ser usada. */
export interface LoreSource {
  title: string;
  url: string;
  /** O que a fonte sustenta, e o que não sustenta. */
  note: string;
}

/** Um ser, uma representação, um conto ou uma versão de conto. */
export interface LoreEntity {
  id: string;
  name: string;
  kind: EntityKind;
  /** Região ou cultura. Nunca 'Europa' genérico quando há uma tradição. */
  region: string;
  /** Família de agrupamento para os clusters e os filtros. */
  family: string;
  period: string;
  description: string;
  /**
   * Para representações do mesmo nome: em que aspetos diferem. É o que
   * impede o leitor de tratar todas as fadas como o mesmo ser.
   */
  aspects?: {
    aparencia?: string;
    comportamento?: string;
    tamanho?: string;
    poderes?: string;
    relacaoComHumanos?: string;
    moralidade?: string;
    habitat?: string;
    funcaoNarrativa?: string;
  };
  /** Ids de artigos do MYTOS ligados a este elemento. */
  relatedArticles?: string[];
}

/* ------------------------------------------------------------------ */
/* Fontes — todas abertas e lidas em Chrome real antes de serem usadas. */
/* ------------------------------------------------------------------ */

const BR = (slug: string, title: string, note: string): LoreSource => ({
  title: `${title} — Encyclopaedia Britannica`,
  url: `https://www.britannica.com/${slug}`,
  note,
});

export const SRC_FAIRY = BR(
  "topic/fairy",
  "fairy",
  "Ser do folclore e do romance, com forte presença na literatura italiana e na de Perrault e Andersen.",
);
export const SRC_FAIRY_TALE = BR(
  "art/fairy-tale",
  "fairy tale",
  "Distingue origem oral de origem literária, e situa as coletâneas de Perrault (1697) e dos Irmãos Grimm (1812–15).",
);
export const SRC_JINNI = BR(
  "topic/jinni",
  "jinni",
  "Ser invisível, de fogo sem fumo, com poderes extraordinários; crença comum na Arábia pré-islâmica e afirmada no Corão.",
);
export const SRC_ELF = BR(
  "topic/elf-mythology",
  "elf",
  "No folclore germânico, inicialmente qualquer espírito, depois criatura diminuta; ligado ao pesadelo e à troca de crianças.",
);
export const SRC_VAMPIRE = BR(
  "topic/vampire",
  "vampire",
  "Criatura que se alimenta de sangue, presente no folclore e na ficção europeias ao longo de séculos.",
);
export const SRC_TROLL = BR(
  "topic/troll",
  "troll",
  "No folclore escandinavo antigo, ser gigante e monstro, por vezes com poderes mágicos, hostil aos humanos.",
);
export const SRC_MERMAID = BR(
  "topic/mermaid",
  "mermaid",
  "Ser com corpo humano e cauda de peixe, com poderes mágicos e proféticos na tradição do folclore europeu.",
);
export const SRC_OGRE = BR(
  "topic/ogre",
  "ogre",
  "Gigante representado nos contos e no folclore como devorador de seres humanos; popularizado por Perrault no século XVII.",
);
export const SRC_GOBLIN = BR(
  "topic/goblin",
  "goblin",
  "Criatura do folclore, também referenciada em conjunto com elf, brownie, duende e kobold.",
);
export const SRC_GIANT = BR(
  "topic/giant-mythology",
  "giant",
  "Ser folclórico enorme, de forma humana; o termo deriva dos Gigantes da mitologia grega, com pernas serpentinas.",
);
export const SRC_WEREWOLF = BR(
  "topic/werewolf",
  "werewolf",
  "Ser humano que se transforma em lobo no folclore europeu, com marcas distintivas na forma humana.",
);
export const SRC_LRRH = BR(
  "topic/Little-Red-Riding-Hood",
  "Little Red Riding Hood",
  "Primeira versão escrita é de Perrault, em 1697; a história provavelmente originou-se na Idade Média europeia como conto de cautela.",
);
export const SRC_RAPUNZEL = BR(
  "topic/Rapunzel-fairy-tale",
  "Rapunzel",
  "Versão dos Irmãos Grimm na primeira edição de Kinder- und Hausmärchen (1812–15), com revisão em 1857.",
);
export const SRC_BLUEBEARD = BR(
  "topic/Bluebeard-literary-character",
  "Bluebeard",
  "Personagem da história La Barbe bleue, de Perrault, em Contes de ma mère l'oye (1697).",
);
export const SRC_MOTHER_GOOSE = BR(
  "topic/Tales-of-Mother-Goose",
  "Tales of Mother Goose",
  "Coletânea de Perrault (1697) que reúne contos de tradição oral.",
);
export const SRC_BROWNIE = BR(
  "topic/brownie-English-folklore",
  "brownie",
  "No folclore inglês e escocês, pequena criatura industriosa ligada à lareira doméstica; a fonte nota que análogos a estes seres existem em tradições escritas e orais de várias formas.",
);
export const SRC_CHINESE_MYTH = BR(
  "topic/Chinese-mythology",
  "Chinese mythology",
  "Não se caracteriza por grandes epopeias; o dragão representa o imperador e as crenças simbolizam forças naturais e princípios morais.",
);
export const SRC_BABA_YAGA = BR(
  "topic/Baba-Yaga",
  "Baba Yaga",
  "No folclore eslavo, oguesa que rouba, cozinha e come as suas vítimas, geralmente crianças; guardiã das fontes da água da vida.",
);
export const SRC_HANUMAN = BR(
  "topic/Hanuman",
  "Hanuman",
  "Na mitologia hindu, o comandante do exército dos macacos.",
);
export const SRC_KITSUNE = BR(
  "topic/Kitsune",
  "kitsune",
  "Ser do folclore japonês, ligado à raposa e aos santuários de Inari.",
);

/** Uma ligação entre dois elementos desta camada. */
export interface LoreRelation {
  id: string;
  from: string;
  to: string;
  type: LoreRelationType;
  confidence: LoreConfidence;
  summary: string;
  period: string;
  /** O que sustenta a afirmação. */
  evidence: string;
  /** Limite explícito: o que esta relação NÃO prova. */
  uncertainty: string;
  sources: LoreSource[];
  relatedArticles?: string[];
}