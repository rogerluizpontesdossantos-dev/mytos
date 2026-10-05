/**
 * Mitologias e universos ficcionais — a Frente B.
 *
 * Este módulo é SEPARADO de `mythology-lore.ts`, de propósito. A camada de
 * mito trata de criaturas e contos que circulam em várias culturas; esta trata
 * de UNIVERSOS INVENTADOS por autores. A diferença é de natureza, não de
 * grau:
 *
 *   · um dragão chinês pertence a uma tradição com autores anónimos;
 *   · Cthulhu foi inventado por H. P. Lovecraft, tem autor, obra e data;
 *   · o que se passou a chamar de «Mitos de Cthulhu» é em boa parte obra de
 *     OUTROS autores, e sobretudo de August Derleth, que cunhou o termo.
 *
 * REGRA EDITORIAL CENTRAL: Lovecraft não criou um panteão. Escreveu histórias
 * com afinidades partilhadas e admitia que outros autores continuassem o
 * material. Chamar tudo o que hoje se associa ao nome dele de «criado por
 * Lovecraft» é um erro documental, e esta camada existe para o impedir.
 *
 * Nenhuma relação aqui significa descendência. Um monstro de fantasia não
 * «nasce» de um monstro de folclore.
 */

/* ------------------------------------------------------------------ */
/* Tipos de entidade                                                   */
/* ------------------------------------------------------------------ */

export const FICTION_KINDS = [
  /** A pessoa real que escreveu: autor, ilustrador, editor. */
  "autor",
  /** A obra: conto, romance, cenário, livro dentro da ficção. */
  "obra",
  /** A criatura ou entidade inventada. */
  "criatura",
  /** O culto ou grupo, quando a obra o descreve. */
  "grupo",
  /** O conceito ou movimento literário. */
  "conceito",
] as const;
export type FictionKind = (typeof FICTION_KINDS)[number];

export const FICTION_KIND_LABELS: Record<FictionKind, string> = {
  autor: "Autor ou autora",
  obra: "Obra",
  criatura: "Criatura ou entidade fictícia",
  grupo: "Culto ou grupo",
  conceito: "Conceito ou movimento",
};

/** Se a entidade é de ficção. Todas as criaturas o são; os autores não. */
export const FICTION_NATURE = ["fictional", "real_person"] as const;
export type FictionNature = (typeof FICTION_NATURE)[number];

export const FICTION_NATURE_LABELS: Record<FictionNature, string> = {
  fictional: "Ficção",
  real_person: "Pessoa real",
};

/* ------------------------------------------------------------------ */
/* Relações                                                            */
/* ------------------------------------------------------------------ */

/**
 * Tipos pensados para ficção. Nenhum deles significa descendência, e
 * `literary_creation` aponta de AUTOR para OBRA ou ENTIDADE.
 */
export const FICTION_RELATION_TYPES = [
  /** O autor criou esta obra ou criatura. Ponto de partida, não origem. */
  "literary_creation",
  /** Uma obra é uma adaptação de outra. */
  "adaptation",
  /** A mesma entidade ou ideia noutra obra. */
  "appears_with",
  /** Dois autores trabalharam no mesmo material. */
  "shared_work",
  /** Outros autores continuaram o material depois. */
  "later_expansion",
  /** A imagem popular não corresponde ao texto original. */
  "popular_reinterpretation",
  /** Mesma função narrativa, sem origem comum provada. */
  "thematic_similarity",
  /** Hipótese de inspiração, sem documentação. */
  "possible_inspiration",
  /** Influência documentada por uma fonte. */
  "documented_influence",
  /** Interpretação editorial, não facto. */
  "interpretive",
  /** Teoria de leitores. */
  "theory",
  /** Paralelo iconográfico: quanto a imagem se parece, não a origem. */
  "visual_parallel",
  /** Adaptação a outra média: filme, série, jogo. */
  "média_adaptation",
  /** Influência plausível mas sem documento que a confirme. */
  "debated_influence",
] as const;
export type FictionRelationType = (typeof FICTION_RELATION_TYPES)[number];

export const FICTION_RELATION_LABELS: Record<FictionRelationType, string> = {
  literary_creation: "Criação literária",
  adaptation: "Adaptação",
  appears_with: "Aparece com",
  shared_work: "Obra comum",
  later_expansion: "Expansão posterior",
  popular_reinterpretation: "Reinterpretação popular",
  thematic_similarity: "Semelhança temática",
  possible_inspiration: "Possível inspiração",
  documented_influence: "Influência documentada",
  interpretive: "Leitura editorial",
  theory: "Teoria",
  visual_parallel: "Paralelo visual",
  média_adaptation: "Adaptação a outra média",
  debated_influence: "Influência debatida",
};

export const FICTION_RELATION_DESCRIPTIONS: Record<
  FictionRelationType,
  string
> = {
  literary_creation:
    "O AUTOR criou isto. Diz quem escreveu, e em que obra. Não diz de onde a ideia veio, nem que uma coisa nasceu de outra.",
  adaptation:
    "Uma obra reescreve outra. A direção importa: existe sempre uma obra anterior.",
  appears_with:
    "A entidade e a obra aparecem na mesma história. Coocorrência, nada mais.",
  shared_work:
    "Dois autores trabalharam no mesmo material ou na mesma revista.",
  later_expansion:
    "Outro autor continuou o material DEPOIS. Não significa que seja do mesmo autor, nem que este o tenha aprovado.",
  popular_reinterpretation:
    "A imagem que circula hoje não é a do texto original. Esta relação existe para separar as duas coisas.",
  thematic_similarity:
    "SEMELHANÇA SEM ORIGEM COMUM. Não afirma que uma coisa derive da outra.",
  possible_inspiration:
    "HIPÓTESE. Alguém sugeriu que uma obra inspirou outra; não há documento que o confirme.",
  documented_influence:
    "INFLUÊNCIA DOCUMENTADA: existe fonte que a comprova. Só entra com a fonte anexada.",
  interpretive:
    "Uma leitura editorial, nossa ou de um crítico. Não é facto, é interpretação.",
  theory:
    "TEORIA. Hipótese de leitor ou de comentário, sem confirmação. Nunca apresentada como facto.",
  visual_parallel:
    "As imagens parecem-se. Semelhanca visual NAO prova origem comum: duas criaturas podem parecer por convergência.",
  média_adaptation:
    "A obra foi adaptada a outra média, como filme, série ou jogo. Diz a adaptação, nao a obra original.",
  debated_influence:
    "INFLUENCIA DEBATIDA: existem_posicoes dividida sobre se houve influência. Regista o debate, nao um lado.",
};

/** Nenhuma relação de ficção desenha descendência. */
export function isFictionGalho(tipo: string): boolean {
  return tipo === "lineage" || tipo === "shared_ancestry";
}

/** Tipos que exigem fonte documental para não serem apenas teoria. */
export const EXIGEM_FONTE: FictionRelationType[] = ["documented_influence"];

/** Tipos que são hipótese, e têm de o dizer. */
export const TIPOS_HIPOTESE: FictionRelationType[] = [
  "possible_inspiration",
  "theory",
  "interpretive",
];

/* ------------------------------------------------------------------ */
/* Evidência                                                           */
/* ------------------------------------------------------------------ */

/**
 * Reutiliza deliberadamente a escala de `saints-lore.ts`. Uma segunda escala
 * conflitante não acrescentaria informação: o que interessa é que
 * «documentado» signifique o mesmo em toda a camada editorial.
 */
export {
  EVIDENCE_LEVELS,
  EVIDENCE_LABELS,
  EVIDENCE_DESCRIPTIONS,
} from "./saints-lore.ts";

/** O tipo vive no módulo de santos; reexportado para a assinatura das relações. */
import type { EvidenceLevel } from "./saints-lore.ts";
export type { EvidenceLevel };

/* ------------------------------------------------------------------ */
/* Entidades e relações                                               */
/* ------------------------------------------------------------------ */

export interface FictionSource {
  title: string;
  url: string;
  kind: "encyclopedia" | "primary_text" | "scholarly_edition" | "institution";
  /** O que a fonte sustenta. */
  note: string;
}

/** Uma afirmação atribuída. Mesmo padrão dos santos: sempre com autor. */
export interface FictionClaim {
  claim: string;
  attribution: string;
  level: EvidenceLevel;
  sources: FictionSource[];
}

/**
 * Uma curiosidade verificável.
 *
 * Existe como tipo próprio porque uma curiosidade é mais fraca que uma
 * afirmação: não sustenta nada, apenas acrescenta. Exige SEMPRE fonte, e
 * nunca é usada para sustentar uma relação.
 */
export interface FictionCuriosity {
  /** A categoria, para o leitor saber o tipo de surpresa. */
  kind:
    | "primeira_aparicao"
    | "mudanca_de_nome"
    | "mudanca_de_aparencia"
    | "mudanca_de_producao"
    | "diferenca_texto_adaptacao"
    | "declaracao_do_autor"
    | "referencia_confirmada"
    | "erro_corrigido";
  text: string;
  /** Para quem a curiosidade é verdadeira. */
  aboutId: string;
  sources: FictionSource[];
}

export interface FictionEntity {
  id: string;
  name: string;
  kind: FictionKind;
  nature: FictionNature;
  /** Obra onde a entidade aparece pela primeira vez. */
  firstAppearance?: string;
  /** Data dessa primeira aparição, quando documentada. */
  firstAppearanceYear?: string;
  period: string;
  region: string;
  /** Família de agrupamento: autor, obra, criatura. */
  family: string;
  description: string;
  /** Para criaturas: como o texto original a descreve. */
  appearance?: string;
  /** Para criaturas: o que faz. */
  powers?: string;
  /** O que a imagem popular acrescentou ao texto original. */
  popularImage?: string;
  /**
   * Afirmações atribuídas, com o mesmo padrão dos santos: cada uma diz de
   * quem vem. Usam-se `documented`, `traditional` e `uncertain` para separar
   * o que a obra estabelece do que os leitores acrescentaram.
   */
  documented?: FictionClaim[];
  traditional?: FictionClaim[];
  uncertain?: FictionClaim[];
  sources: FictionSource[];
}

export interface FictionRelation {
  id: string;
  from: string;
  to: string;
  type: FictionRelationType;
  level: EvidenceLevel;
  summary: string;
  evidence: string;
  /** O que esta ligação NÃO prova. */
  uncertainty: string;
  sources: FictionSource[];
}