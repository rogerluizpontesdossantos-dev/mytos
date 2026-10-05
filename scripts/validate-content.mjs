/**
 * Valida a integridade do conteúdo do MYTOS (etapa de fundação).
 *
 * Falha (exit 1) se encontrar: slug duplicado, categoria inexistente,
 * relacionado quebrado, livro inexistente, nível epistêmico inválido,
 * artigo de demonstração não marcado, fonte sem título ou sinal de afiliado.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { findArticleCorruption } from "./check-stray-characters.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");

/**
 * ALFABETOS QUE NÃO TEM LUGAR EM NENHUMA PARTE DO PROJETO.
 *
 * A regra de corrupção de escrita (check-stray-characters.mjs) cobre o texto
 * editorial em JSON. Este verificador cobre o resto: páginas, componentes e
 * registros em TypeScript.
 *
 * Motivo: durante a manutenção de 2026-10, a escrita de páginas institucionais
 * introduziu três vezes, no mesmo dia, caracteres chineses no meio de frases em
 * português. Nenhum validador apanhou: o texto estava em .tsx, não em .json. Um
 * carácter CJK num ficheiro de código é sempre erro — não existe compilador,
 * framework ou variável que dele precise.
 */
const SEM_LOGR_ESCRITA = /[\u1100-\u11ff\u2e80-\u9fff\ua960-\ua97f\uac00-\ud7af\uf900-\ufaff\u3040-\u30ff\u0600-\u06ff\u0590-\u05ff\u0400-\u04ff]/u;

/** Ficheiros de código a varrer, ignorando artefatos de build. */
const ALVOS = [
  "app",
  "components",
  "lib",
  "scripts",
  "tests",
];

function listar(dir) {
  const absoluto = path.join(ROOT, dir);
  if (!readdirSync(absoluto, { withFileTypes: true })) return [];
  const out = [];
  for (const entrada of readdirSync(absoluto, { withFileTypes: true })) {
    const caminhoRel = path.join(dir, entrada.name);
    if (entrada.isDirectory()) {
      if (entrada.name === "node_modules" || entrada.name === ".next") continue;
      out.push(...listar(caminhoRel));
    } else if (/\.(ts|tsx|mjs)$/.test(entrada.name)) {
      out.push(caminhoRel);
    }
  }
  return out;
}

const problemasCodigo = [];
for (const alvo of ALVOS) {
  for (const ficheiro of listar(alvo)) {
    const texto = readFileSync(path.join(ROOT, ficheiro), "utf8");
    // Linhas inteiras: um literal de texto com alfabeto estrangeiro. Comentários
    // e identificadores também são verificados, porque um comentário em
    // japonês num ficheiro de código deste projeto é tão inesperado quanto um
    // texto em japonês num artigo.
    const linhas = texto.split(/\r?\n/);
    linhas.forEach((linha, i) => {
      const m = linha.match(SEM_LOGR_ESCRITA);
      if (m) {
        const cp = m[0].codePointAt(0).toString(16).toUpperCase();
        problemasCodigo.push(
          `${ficheiro}:${i + 1}: alfabeto inesperado (U+${cp}) — "${linha.trim().slice(0, 70)}"`,
        );
      }
    });
  }
}

// NOTA SOBRE CAIXA MISTA EM CÓDIGO
//
// A primeira versão desta validação acusava alternância de caixa nos
// comentários. Foi removida: comentários citam nomes de API legítimos
// (viewBox, ArticleBody, deepEqual), e a distinção entre "corrupção" e
// "nome próprio em camelCase" dentro de um comentário não é fiável.
//
// A verificação de caixa mista fica em tmp/verifica-texto.mjs, que a aplica
// à PROSA — onde não há camelCase legítimo. Os validadores abaixo tratam de
// caracteres de controlo, alfabetos estranhos e resíduos de escrita, que
// são casos sem ambiguidade.




if (problemasCodigo.length) {
  console.error("x alfabeto inesperado em ficheiros de codigo:");
  for (const p of problemasCodigo) console.error("  - " + p);
  process.exit(1);
}

console.log(`ok: ${ALVOS.length} diretorios de codigo sem alfabetos inesperados.`);

const VALID_TYPES = new Set([
  "investigation", "historical", "myth", "folklore", "tale",
  "religion", "literature", "artifact", "place", "opinion",
]);
const VALID_LEVELS = new Set([
  "evidence", "hypothesis", "interpretation", "speculation", "tradition", "opinion",
]);
const VALID_SOURCE_TYPES = new Set([
  "primary", "book", "academic", "university", "museum",
  "institution", "document", "specialized", "journalism",
]);

function loadArticles() {
  return readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const raw = readFileSync(path.join(CONTENT_DIR, file), "utf8");
      return { file, article: JSON.parse(raw) };
    });
}

function loadCategories() {
  const text = readFileSync(path.join(ROOT, "lib", "categories.ts"), "utf8");
  return new Set([...text.matchAll(/slug:\s*"([a-z-]+)"/g)].map((m) => m[1]));
}

function loadBooks() {
  const text = readFileSync(path.join(ROOT, "lib", "books.ts"), "utf8");
  return new Set([...text.matchAll(/id:\s*"([a-z-]+)"/g)].map((m) => m[1]));
}

/** Ids declarados em `lib/images.ts`, para checar referências quebradas. */
function loadImages() {
  const text = readFileSync(path.join(ROOT, "lib", "images.ts"), "utf8");
  return new Set(
    [...text.matchAll(/^\s{4}id:\s*"([a-z0-9-]+)",$/gm)].map((m) => m[1]),
  );
}
const articles = loadArticles();
const categories = loadCategories();
const books = loadBooks();
const images = loadImages();
const errors = [];

const slugs = new Set();
for (const { file, article } of articles) {
  if (!article.slug) errors.push(`${file}: artigo sem slug`);
  else if (slugs.has(article.slug)) errors.push(`${file}: slug duplicado "${article.slug}"`);
  else slugs.add(article.slug);
}

for (const { file, article } of articles) {
  const id = article.id ?? file;

  if (!VALID_TYPES.has(article.contentType)) {
    errors.push(`${id}: contentType inválido "${article.contentType}"`);
  }
  if (!categories.has(article.categorySlug)) {
    errors.push(`${id}: categoria inexistente "${article.categorySlug}"`);
  }
  // CONTEÚDO REAL vs DEMONSTRAÇÃO.
  //
  // `isDemonstration: true` marca o conteúdo de fundação. Artigos editoriais
  // reais NAO levam a flag — marcá-los assim falsificaria o próprio sentido do
  // campo. Regras distintas:
  //
  // - demonstração: precisa declarar a flag (senão o conteúdo de fundação
  //   poderia se passar por artigo real sem querer);
  // - editorial real: a flag é proibida, para que ninguém rotule artigo real
  //   como demonstração por omissão;
  // - qualquer artigo: precisa declarar `isDemonstration` presente e boolean,
  //   OU declarar explicitamente que é editorial (`editorial: true`).
  const isDemo = article.isDemonstration;
  const isEditorial = article.editorial === true;

  if (typeof isDemo !== "boolean" && !isEditorial) {
    errors.push(
      `${id}: deve declarar isDemonstration (boolean) ou editorial: true`,
    );
  } else if (isDemo === true && isEditorial) {
    errors.push(
      `${id}: não pode ser simultaneamente demonstração e editorial`,
    );
  }

  // Artigo editorial real tem exigências mais estritas: é conteúdo publicado,
  // então precisa ter estrutura completa e fontes verificáveis.
  if (isEditorial) {
    if (!article.sections || article.sections.length < 2) {
      errors.push(
        `${id}: artigo editorial exige ao menos 2 seções de conteúdo`,
      );
    }
    if (!article.sources || article.sources.length === 0) {
      errors.push(`${id}: artigo editorial exige ao menos uma fonte`);
    }
    if (!article.question) {
      errors.push(`${id}: artigo editorial exige pergunta-guia (question)`);
    }
    if (article.isDemonstration !== undefined) {
      errors.push(
        `${id}: artigo editorial não deve declarar isDemonstration`,
      );
    }
  }

  if (article.contentType === "opinion" && !article.sections?.some(
    (s) => s.level === "opinion",
  )) {
    errors.push(
      `${id}: contentType "opinion" exige ao menos uma seção de nível "opinion"`,
    );
  }

  if (!article.excerpt || article.excerpt.length < 40) {
    errors.push(`${id}: excerpt ausente ou curto demais para SEO`);
  }

  if (!/^pt-BR$/i.test(article.language ?? "pt-BR")) {
    errors.push(`${id}: language deve ser pt-BR`);
  }

  if (!article.publicationDate) {
    errors.push(`${id}: publicationDate ausente`);
  }

  for (const section of article.sections ?? []) {
    if (!VALID_LEVELS.has(section.level)) {
      errors.push(`${id}: nível epistêmico inválido "${section.level}"`);
    }
    if (!section.title || !section.body) {
      errors.push(`${id}: seção "${section.id}" sem título ou corpo`);
    }
  }

  // ANCORAS DE SECAO.
  //
  // O `id` de uma secao e a ancora usada por `position: "after:<id>"` das
  // imagens, por qualquer link para um trecho do artigo e pelo id HTML
  // renderizado. Um id repetido produz duas tags com o mesmo id no HTML: o
  // navegador salta sempre para a primeira, a imagem aparece na secao errada
  // e o link interno aponta para o lugar errado. O acervo ja teve esse
  // defeito em "prometeu-e-o-fogo" (duas secoes chamadas "leitura"), por isso
  // a regra existe.
  const idsSecao = new Set();
  for (const section of article.sections ?? []) {
    if (idsSecao.has(section.id)) {
      errors.push(`${id}: id de seção duplicado "${section.id}"`);
    }
    idsSecao.add(section.id);
  }

  // TITULOS DE SECAO REPETIDOS.
  //
  // Dois H2 com o mesmo texto numa página não são erro de semântica, mas
  // quebram a hierarquia de headings: o leitor perde a referência e a
  // extração de sumário fica ambígua. Como o acervo editorial trata o
  // subtítulo como parte da identidade de cada bloco, a repetição aqui é
  // sempre descuido de escrita.
  const titulosSecao = new Set();
  for (const section of article.sections ?? []) {
    const normalizado = (section.title ?? "").trim().toLowerCase();
    if (normalizado && titulosSecao.has(normalizado)) {
      errors.push(`${id}: título de seção repetido "${section.title}"`);
    }
    titulosSecao.add(normalizado);
  }

  // LINKS INTERNOS NO CORPO.
  //
  // O corpo aceita `[rótulo](/artigos/slug)` (ver components/ArticleBody.tsx).
  // Um link cujo slug não existe é rebaixado a texto em tempo de renderização
  // — não quebra a página —, mas é lixo editorial: o autorAchou que estava
  // ligando dois assuntos e não ligou. A validação existe para a intenção, não
  // para a sintaxe.
  for (const section of article.sections ?? []) {
    for (const m of (section.body ?? "").matchAll(
      /\[[^\]\n]+\]\(\/artigos\/([a-z0-9-]+)\)/g,
    )) {
      if (!slugs.has(m[1])) {
        errors.push(
          `${id}/${section.id}: link interno para artigo inexistente "${m[1]}"`,
        );
      }
    }
  }

  for (const related of article.relatedArticles ?? []) {
    if (!slugs.has(related)) errors.push(`${id}: relacionado inexistente "${related}"`);
  }
  for (const bookId of article.relatedBooks ?? []) {
    if (!books.has(bookId)) errors.push(`${id}: livro inexistente "${bookId}"`);
  }

  // Toda imagem referenciada precisa existir no registro central, com
  // posicao declarada. Imagem "solta" no artigo é erro de conteúdo.
  const refs = article.editorialImages ?? [];
  const seenRefs = new Set();
  for (const ref of refs) {
    if (!ref?.id || !images.has(ref.id)) {
      errors.push(`${id}: imagem inexistente "${ref?.id}"`);
      continue;
    }
    if (seenRefs.has(ref.id)) {
      errors.push(`${id}: imagem repetida "${ref.id}"`);
    }
    seenRefs.add(ref.id);
    const pos = ref.position ?? "hero";
    if (pos !== "hero" && !/^after:[a-z0-9-]+$/.test(pos)) {
      errors.push(`${id}: posição inválida "${pos}" em "${ref.id}"`);
    }
    if (pos.startsWith("after:")) {
      const anchor = pos.slice("after:".length);
      const sectionIds = new Set((article.sections ?? []).map((s) => s.id));
      if (!sectionIds.has(anchor)) {
        errors.push(
          `${id}: imagem "${ref.id}" aponta para seção inexistente "${anchor}"`,
        );
      }
    }
  }
  for (const source of article.sources ?? []) {
    if (!source.title) errors.push(`${id}: fonte sem título`);
    if (!VALID_SOURCE_TYPES.has(source.type)) {
      errors.push(`${id}: tipo de fonte inválido "${source.type}"`);
    }
    if (source.url && !/^https:\/\//.test(source.url)) {
      errors.push(`${id}: URL de fonte não absoluta "${source.url}"`);
    }
  }

  if (/[?&]tag=/.test(JSON.stringify(article))) {
    errors.push(`${id}: sinal de ID de afiliado encontrado`);
  }

  // CORRUPCAO DE ESCRITA.
  //
  // A regra vive em `check-stray-characters.mjs` (fonte unica) e e integrada
  // aqui para que `validate:content` barre o build. Conteudo com residuo de
  // geracao automatica passa a falhar a validacao.
  for (const problema of findArticleCorruption(article)) {
    errors.push(`${id}: ${problema}`);
  }
}

if (errors.length) {
  console.error("x validacao de conteudo FALHOU:");
  for (const error of errors) console.error("  - " + error);
  process.exit(1);
}

console.log(
  `ok: ${articles.length} artigos validados ` +
    `(${articles.filter((a) => a.article.isDemonstration).length} de demonstração, ` +
    `${articles.filter((a) => a.article.editorial).length} editoriais).`,
);
