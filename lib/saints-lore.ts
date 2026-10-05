/**
 * Santos e hagiografia — uma terceira camada, SEPARADA das outras duas.
 *
 * Este módulo não é `religion-tree.ts` e não é `mythology-lore.ts`. São três
 * documentos com regras diferentes:
 *
 *   · a árvore religiosa tem nós que descendem uns dos outros por linhagem;
 *   · a camada de mito compara seres, contos e representações, sem descendência;
 *   · a camada de santos compara CONTAS sobre uma pessoa, não a pessoa.
 *
 * A diferença é o ponto de tudo. Um santo não é o que a hagiografia diz que
 * ele foi: é o que resta quando comparamos o que está documentado com o que a
 * tradição atribuiu. Por isso o modelo separa, campo a campo, o que um
 * documento sustenta do que uma tradição afirma.
 *
 * REGRA EDITORIAL INEGOCIÁVEL: um milagre é sempre escrito como «segundo a
 * tradição», «segundo a hagiografia», «a tradição atribui». Nunca como facto.
 * Um teste verifica esta regra: nenhuma afirmação de milagre aparece sem a
 * sua atribuição na mesma frase.
 */

/* ------------------------------------------------------------------ */
/* O que sustenta cada afirmação                                       */
/* ------------------------------------------------------------------ */

/**
 * A BASE DE TUDO. Cada afirmação sobre um santo diz de que tipo de fonte
 * vem. Misturar os níveis é o erro clássico da hagiografia: conta-se uma lenda
 * com a mesma confiança com que se conta um nascimento registado.
 */
export const EVIDENCE_LEVELS = [
  /** Documento contemporâneo, inscrição, registo de arquivo. */
  "documented",
  /** Fonte antiga, não contemporânea, mas independente e identificada. */
  "early_source",
  /** Relato escrito por alguém que conheceu o sujeito. */
  "contemporary_account",
  /** Texto hagiográfico: diz o que a tradição contou, não o que aconteceu. */
  "hagiographic",
  /** Tradição recolhida muito depois do acontecimento. */
  "later_tradition",
  /** Lenda popular, de transmissão oral. */
  "popular_legend",
  /** Existem versões em conflito e a academia não resolveu. */
  "disputed",
] as const;
export type EvidenceLevel = (typeof EVIDENCE_LEVELS)[number];

export const EVIDENCE_LABELS: Record<EvidenceLevel, string> = {
  documented: "Documentado",
  early_source: "Fonte antiga",
  contemporary_account: "Relato contemporâneo",
  hagiographic: "Hagiografia",
  later_tradition: "Tradição posterior",
  popular_legend: "Lenda popular",
  disputed: "Em disputa",
};

/**
 * O que cada nível SIGNIFICA. Redigido para o leitor não confundir um nível
 * com outro: uma fonte antiga é antiga, mas não é contemporânea.
 */
export const EVIDENCE_DESCRIPTIONS: Record<EvidenceLevel, string> = {
  documented:
    "Um documento da época regista-o: arquivo, inscrição, cronologia aceite pelos especialistas. Ainda assim, documenta o que o documento diz, não a vida inteira de uma pessoa.",
  early_source:
    "Escrito por alguém que não é contemporâneo, mas bastante próximo. Serve para o que era acreditado na época, não necessariamente para o que aconteceu.",
  contemporary_account:
    "Escrito por alguém que conheceu o sujeito e o descreveu em vida. É o testemunho mais próximo de uma biografia, mas continua a ser o testemunho de uma pessoa, não um registo neutro.",
  hagiographic:
    "Texto escrito para apresentar um santo como santo. Pode ser historicamente exacto, inventado, ou ambas as coisas. Serve para a tradição, não para o facto.",
  later_tradition:
    "Acolhido muito depois, em collect oral ou escrita. Mostra o que a comunidade acreditava e quando, não o que se passou.",
  popular_legend:
    "Lenda oral, muitas vezes com elementos não christãos incorporados. É mutável: não há uma versão única a que se possa chamar a lenda.",
  disputed:
    "As versões dividem-se e a scholarship não chegou a consenso. Não escolhemos um lado: registamos o conflito.",
};

/**
 * Confiança na EXISTÊNCIA da pessoa. Não é confiança na história. Uma pessoa
 * pode ter existido com certeza e ter morrido de morte que não sabemos.
 */
export const SAINT_CONFIDENCE_LEVELS = [
  "attested_person",
  "probable",
  "debated",
  "traditional_only",
] as const;
export type SaintConfidence = (typeof SAINT_CONFIDENCE_LEVELS)[number];

export const SAINT_CONFIDENCE_LABELS: Record<SaintConfidence, string> = {
  attested_person: "Pessoa historicamente documentada",
  probable: "Existência provável",
  debated: "Existência em debate",
  traditional_only: "Só conhecido pela tradição",
};

export const SAINT_CONFIDENCE_DESCRIPTIONS: Record<SaintConfidence, string> = {
  attested_person:
    "A pessoa existiu: há documentos da época que a mencionam. Isto não valida as histórias contadas sobre ela.",
  probable:
    "É provável que tenha existido, mas os documentos são posteriores ou indirectos.",
  debated:
    "Especialistas discordam sobre se existiu. Não tratamos a dúvida como resolvida.",
  traditional_only:
    "Não há documento da época: conhecemos a pessoa apenas através de relatos tradicionais. Isto NÃO significa que não tenha existido — significa que não o sabemos.",
};

/* ------------------------------------------------------------------ */
/* Categorias                                                          */
/* ------------------------------------------------------------------ */

export const SAINT_KINDS = [
  /** A pessoa, venerada como santa. */
  "santo",
  /**
   * Uma pessoa historicamente documentada que NAO e santa.
   *
   * Existe porque forcar uma figura historica para dentro de `santo` seria
   * falso. Uma pessoa que a Igreja nao venera nao pode ser classificada como
   * santa, e forca-la seria mentir em nome da precisao que esta camada
   * promete. Hipatia e o caso: e uma das figuras melhor documentadas da
   * Antiguidade tardia, e nao e santa.
   */
  "figura_historica",
  /** Uma versão da história, num texto ou tradição. */
  "versao_historia",
  /** O contexto histórico em que a pessoa viveu. */
  "contexto",
  /** Um local com ligação à pessoa. */
  "lugar",
] as const;
export type SaintKind = (typeof SAINT_KINDS)[number];

export const SAINT_KIND_LABELS: Record<SaintKind, string> = {
  santo: "Santo ou santa",
  figura_historica: "Figura histórica (não é santa)",
  versao_historia: "Versão da história",
  contexto: "Contexto histórico",
  lugar: "Local associado",
};

/* ------------------------------------------------------------------ */
/* Relações entre entidades de santos                                  */
/* ------------------------------------------------------------------ */

export const SAINT_RELATION_TYPES = [
  /** Versão anterior, num texto mais antigo. */
  "earlier_account",
  /** Versão posterior. */
  "later_account",
  /** Duas recensões da MESMA história. */
  "hagiographic_version",
  /** A MESMA história numa tradição regional diferente. */
  "regional_variant",
  /** Narrativa lendária, não registada em documento. */
  "legendary_account",
  /** O contexto histórico em que a pessoa viveu. */
  "historical_context",
  /** Local ligado à pessoa ou à tradição. */
  "associated_place",
  /** O que um documento regista que a pessoa fez. */
  "documented_role",
  /** O que a tradição lhe atribui. */
  "traditional_role",
] as const;
export type SaintRelationType = (typeof SAINT_RELATION_TYPES)[number];

export const SAINT_RELATION_LABELS: Record<SaintRelationType, string> = {
  earlier_account: "Conta anterior",
  later_account: "Conta posterior",
  hagiographic_version: "Versão hagiográfica",
  regional_variant: "Variante regional",
  legendary_account: "Conta lendária",
  historical_context: "Contexto histórico",
  associated_place: "Local associado",
  documented_role: "Papel documentado",
  traditional_role: "Papel tradicional",
};

export const SAINT_RELATION_DESCRIPTIONS: Record<SaintRelationType, string> = {
  earlier_account:
    "Esta conta aparece antes, num texto ou tradição mais antigo. É CRONOLOGIA, não origem: a história já circulava oralmente antes de ser escrita.",
  later_account:
    "Esta conta é posterior. Ser posterior não a torna melhor nem mais verdadeira; mostra o que se acrescentou depois.",
  hagiographic_version:
    "DUAS RECENSÕES DA MESMA HISTÓRIA, por autores diferentes. As diferenças entre elas dizem o que cada autor quis salientar — e é aí que está a informação, não no texto escolhido como o verdadeiro.",
  regional_variant:
    "A mesma história numa tradição local diferente. Pode variar no nome, no cenário ou no final. NÃO significa origem comum nem transmissão provada.",
  legendary_account:
    "CONTA LENDÁRIA. Tem elementos que nenhum documento sustenta. Aparece aqui como tradição com identidade própria, nunca como facto.",
  historical_context:
    "O contexto em que a pessoa viveu, com datas. Liga a pessoa ao seu tempo; não afirma que o seu tempo causou a sua história.",
  associated_place:
    "Um local ligado à pessoa. A ligação pode ser onde nasceu, onde morreu, ou apenas onde a tradição a colocou — o campo diz qual das três.",
  documented_role:
    "O que um documento regista que a pessoa fez. É o degrau mais alto de certeza sobre as ações dela.",
  traditional_role:
    "O que a tradição lhe atribui, sem documento que o confirme. Descreve a tradição, não a pessoa.",
};

/**
 * NENHUMA relação de santos desenha descendência.
 *
 * Existe como função para que os testes interroguem a regra directamente. Do
 * mesmo modo que na camada de mito, nenhum tipo significa «nasceu de».
 */
export function isSaintGalho(tipo: string): boolean {
  return tipo === "lineage" || tipo === "shared_ancestry";
}

/* ------------------------------------------------------------------ */
/* Fonte verificada                                                    */
/* ------------------------------------------------------------------ */

export interface SaintSource {
  title: string;
  url: string;
  /** Que tipo de fonte é: académica, primária, institucional. */
  kind: "encyclopedia" | "primary_text" | "scholarly_edition" | "institution";
  /** O que esta fonte sustenta — e, tanto quanto possível, o que não sustenta. */
  note: string;
}

/* ------------------------------------------------------------------ */
/* Entidades                                                           */
/* ------------------------------------------------------------------ */

/**
 * Uma afirmação atribuída a uma fonte, nunca um facto isolado.
 *
 * `claim` é o que se diz; `attribution` diz SEMPRE quem diz. É este par que
 * impede que uma lenda seja lida como biografia.
 */
export interface SaintClaim {
  claim: string;
  /** A quem se atribui: sempre preenchido. */
  attribution: string;
  level: EvidenceLevel;
  sources: SaintSource[];
}

/** Uma versão da história, autónoma e datada. */
export interface SaintStoryVersion {
  id: string;
  saintId: string;
  /** Nome da versão tal como a tradição a chama. */
  title: string;
  /** Quando foi composta ou recolhida. */
  period: string;
  region: string;
  /** O que conta, em resumo. */
  summary: string;
  level: EvidenceLevel;
  /** Onde este texto está guardado ou foi publicado. */
  sources: SaintSource[];
}

/** A pessoa, os locais e os contextos. */
export interface SaintEntity {
  id: string;
  name: string;
  kind: SaintKind;
  /** Nomes alternativos, incluindo as formas degradadas que explicam origens. */
  alternateNames?: string[];
  period: string;
  region: string;
  tradition: string;
  /** Família de agrupamento para os filtros. */
  family: string;
  description: string;

  /** Para `santo`. */
  confidence?: SaintConfidence;
  /** Contexto histórico, redigido sem adjetivos pious. */
  historicalContext?: string;
  /** O que um documento sustenta. */
  documented?: SaintClaim[];
  /** O que a tradição atribui, sem documento. */
  traditional?: SaintClaim[];
  /** O que permanece em aberto. */
  uncertain?: SaintClaim[];
  attributes?: string[];
  feastDay?: string;
  relics?: SaintClaim[];
  /** Mortes, quando conhecidas. Nunca inventada. */
  death?: string;
  sources: SaintSource[];
}

/** Uma ligação entre duas entidades desta camada. */
export interface SaintRelation {
  id: string;
  from: string;
  to: string;
  type: SaintRelationType;
  confidence: SaintConfidence;
  summary: string;
  /** O que sustenta a afirmação. */
  evidence: string;
  /** O que esta ligação NÃO prova. */
  uncertainty: string;
  sources: SaintSource[];
}