/**
 * Modelo de dados editorial do MYTOS.
 *
 * Design: todos os campos novos são OPCIONAIS. Um artigo publicado hoje
 * continua compilando quando novos campos forem adicionados depois.
 * Nenhum campo obrigatório depende de dado inventado.
 */

/** Formatos de conteúdo previstos na arquitetura editorial. */
export const CONTENT_TYPES = [
  "investigation",
  "historical",
  "myth",
  "folklore",
  "tale",
  "religion",
  "literature",
  "artifact",
  "place",
  "opinion",
] as const;

export type ContentType = (typeof CONTENT_TYPES)[number];

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  investigation: "Investigação",
  historical: "Histórico",
  myth: "Mito",
  folklore: "Folclore",
  tale: "Conto",
  religion: "Religião",
  literature: "Literatura",
  artifact: "Artefato",
  place: "Lugar",
  opinion: "Opinião",
};

/**
 * Nível epistêmico — a exigência central do MYTOS.
 * Usado em etiquetas visíveis e em `sections[].level`.
 */
export const EVIDENCE_LEVELS = [
  "evidence",
  "hypothesis",
  "interpretation",
  "speculation",
  "tradition",
  "opinion",
] as const;

export type EvidenceLevel = (typeof EVIDENCE_LEVELS)[number];

export const EVIDENCE_LABELS: Record<EvidenceLevel, string> = {
  evidence: "Evidência",
  hypothesis: "Hipótese",
  interpretation: "Interpretação",
  speculation: "Especulação",
  tradition: "Tradição",
  opinion: "Opinião",
};

export const EVIDENCE_DESCRIPTIONS: Record<EvidenceLevel, string> = {
  evidence:
    "Possui suporte documental, arqueológico, textual ou acadêmico verificável.",
  hypothesis: "Explicação proposta pela scholarship, mas não comprovada.",
  interpretation: "Leitura possível de uma tradição, sem conclusão definitiva.",
  speculation: "Possibilidade levantada sem evidência suficiente.",
  tradition: "Narrativa ou prática transmitida culturalmente.",
  opinion: "Posição argumentada do MYTOS, claramente marcada como tal.",
};

export interface Category {
  id: string;
  slug: string;
  name: string;
  /** Frase curta usada em cards e páginas de categoria. */
  description: string;
  /** Tom de cor do eixo editorial (usado apenas como apoio tipográfico). */
  color: string;
  /** Ícone SVG inline (path único) — sem dependência externa. */
  glyph: string;
}

/** Fonte citada em artigo. Nunca invente: preencha apenas o que for verificável. */
export interface Source {
  title: string;
  type:
    | "primary"
    | "book"
    | "academic"
    | "university"
    | "museum"
    | "institution"
    | "document"
    | "specialized"
    | "journalism";
  author?: string;
  publisher?: string;
  url?: string;
  /** Data de publicação/consulta quando relevante. */
  date?: string;
  note?: string;
}

export interface ImageCredit {
  credit: string;
  license?: string;
  sourceUrl?: string;
}

/**
 * Imagem editorial de artigo, com procedência e licença verificadas.
 *
 * `local` e `localSm` são servidas do próprio build (sem hotlink). As
 * dimensões vêm do arquivo otimizado e reservam o espaço, evitando
 * layout shift. `alt` é descritivo, nunca uma lista de palavras-chave.
 */
export interface EditorialImage {
  /** Identificador estável, referenciado por `Article.editorialImages`. */
  id: string;
  /** Título da obra. */
  title: string;
  /** Autoria, quando declarada na fonte. */
  author?: string;
  /** Data ou período, quando declarado na fonte. */
  date?: string;
  /** Instituição/acervo, quando declarado na fonte. */
  institution?: string;
  /** Acervo que hospeda o arquivo, ex.: "Wikimedia Commons". */
  source: string;
  /** Página original do arquivo, onde a licença foi conferida. */
  sourceUrl: string;
  /** Licença como consta na página do arquivo. */
  license: string;
  /** URL da licença, quando houver texto aplicável. */
  licenseUrl?: string;
  /** `true` quando a licença exige atribuição formal. */
  attributionRequired: boolean;
  /** Crédito exibido no artigo. */
  credit: string;
  /** Texto alternativo descritivo. */
  alt: string;
  /** Legenda editorial exibida abaixo da imagem. */
  caption: string;
  /** Caminho local da versão web. */
  local: string;
  /** Caminho local da versão mobile. */
  localSm: string;
  /**
   * Variantes WebP (opcionais): geradas pelo `optimize-images.mjs` apenas
   * quando ≥10% menores que o JPEG/PNG equivalente. O `<picture>` do
   * `EditorialFigure` as oferece primeiro; sem suporte no navegador (ou
   * sem o arquivo), o fallback JPEG/PNG acima é usado — nada quebra.
   */
  localWebp?: string;
  localSmWebp?: string;
  /** Dimensões da versão web, em pixels. */
  width: number;
  /** Dimensões da versão web, em pixels. */
  height: number;
}

/** Referência de uma imagem editorial dentro de um artigo. */
export interface ArticleImageRef {
  /** Id em `EDITORIAL_IMAGES`. */
  id: string;
  /**
   * Onde a imagem aparece:
   * - `"hero"`      imagem principal, antes do texto;
   * - `"after:<id>"` ao final da seção editorial `<id>`.
   */
  position?: string;
}

/** Bloco editorial tipado, usado dentro de `content`. */
export interface EditorialSection {
  /** Âncora estável usada por links internos e por testes. */
  id: string;
  title: string;
  level: EvidenceLevel;
  body: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  cover?: string;
  description: string;
  category: string;
  /**
   * URL pública da Amazon, SEM código de afiliado.
   * Campo preparado: um link centralizado de afiliados poderá sobrescrevê-lo
   * depois em runtime, sem reescrever nenhum artigo (ver lib/links.ts).
   */
  amazonUrl?: string;
  /** Por que MYTOS recomenda este livro. */
  reason: string;
  relatedArticles?: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  /** Pergunta-guia exibida acima do título. */
  question?: string;
  excerpt: string;
  contentType: ContentType;
  categorySlug: string;
  tags: string[];
  publicationDate: string;
  updatedDate?: string;
  coverImage?: string;
  imageAlt?: string;
  imageCredits?: ImageCredit[];
  /** Blocos editoriais ordenados. */
  sections?: EditorialSection[];
  /** Período histórico coberto (livre, ex.: "Século XII", "Antiguidade"). */
  historicalPeriod?: string;
  location?: string;
  civilization?: string;
  culture?: string;
  sources?: Source[];
  relatedArticles?: string[];
  relatedBooks?: string[];
  /**
   * Imagens editoriais do artigo, na ordem de aparição.
   * Cada entrada referencia um id de `EDITORIAL_IMAGES` e sua posição.
   * Campo opcional: artigo sem imagem editorial continua compilando.
   */
  editorialImages?: ArticleImageRef[];
  /**
   * Leitura estimada em minutos. Calculada automaticamente quando ausente,
   * a partir do tamanho do texto — nunca digitada à mão.
   */
  readingTime?: number;
  /** Marca artigos de demonstração (conteúdo de foundation). */
  isDemonstration?: boolean;
  /**
   * Marca artigo editorial real (conteúdo publicado).
   *
   * Exatamente um entre `isDemonstration` e `editorial` deve estar presente:
   * um artigo real não pode declarar `isDemonstration`, porque isso
   * falsificaria o sentido do campo. Ver `scripts/validate-content.mjs`.
   */
  editorial?: boolean;
  /** Autor/editoria. */
  author?: string;
}
