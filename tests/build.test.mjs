/**
 * Testes sobre o HTML gerado em /out (saída do static export).
 * Requer `npm run build` antes. Executar com: npm run test:build
 */
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");

const read = (...parts) => readFileSync(path.join(OUT, ...parts), "utf8");

/** Lê uma rota pelo mesmo mapeamento usado na checagem de links. */
const readRoute = (route) => readFileSync(hrefToFile(route), "utf8");

/**
 * Converte href do Next (/artigos/x) em arquivo no /out.
 * O export usa `trailingSlash: false`, então rotas geram `x.html`.
 */
function hrefToFile(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "/" || clean === "") return path.join(OUT, "index.html");
  const base = path.join(OUT, clean.replace(/^\//, ""));
  if (existsSync(`${base}.html`)) return `${base}.html`;
  if (existsSync(path.join(base, "index.html"))) return path.join(base, "index.html");
  return base;
}

function listHtmlFiles(dir = OUT, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === "_next") continue;
      listHtmlFiles(full, acc);
    } else if (entry.endsWith(".html")) {
      acc.push(full);
    }
  }
  return acc;
}

function jsonLd(html) {
  return [...html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
  )].map((m) => JSON.parse(m[1]));
}

before(() => {
  assert.ok(
    existsSync(OUT),
    "Pasta out/ não encontrada. Rode `npm run build` antes de npm run test:build.",
  );
});

test("build: homepage existe e tem exatamente um H1", () => {
  const html = read("index.html");
  const h1 = html.match(/<h1[^>]*>/g) ?? [];
  assert.equal(h1.length, 1, `homepage deveria ter 1 H1, tem ${h1.length}`);
  assert.match(html, /Algumas histórias sobreviveram ao tempo/i);
});

test("build: homepage tem title, description e canonical absolutos", () => {
  const html = read("index.html");
  assert.match(html, /<title>MYTOS/);
  assert.match(html, /<meta name="description" content="[^"]{50,}"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/[^"]+"/);
});

test("build: Open Graph e Twitter presentes na homepage", () => {
  const html = read("index.html");
  assert.match(html, /property="og:title"/);
  assert.match(html, /property="og:image"/);
  assert.match(html, /name="twitter:card"/);
});

test("build: JSON-LD WebSite válido na homepage", () => {
  const website = jsonLd(read("index.html")).find((b) => b["@type"] === "WebSite");
  assert.ok(website, "WebSite JSON-LD ausente");
  assert.equal(website.name, "MYTOS");
});

test("build: artigo tem H1 único, Article JSON-LD e BreadcrumbList", () => {
  const html = readRoute("/artigos/de-onde-vieram-as-fadas");
  assert.equal((html.match(/<h1[^>]*>/g) ?? []).length, 1);

  const blocks = jsonLd(html);
  const article = blocks.find((b) => b["@type"] === "Article");
  assert.ok(article, "Article JSON-LD ausente");
  assert.equal(article.headline, "De onde vieram as fadas?");
  assert.ok(Array.isArray(article.citation), "Article sem citation de fontes");

  const crumbs = blocks.find((b) => b["@type"] === "BreadcrumbList");
  assert.ok(crumbs, "BreadcrumbList JSON-LD ausente");
  assert.ok(crumbs.itemListElement.length >= 2);
});

test("build: artigo exibe etiquetas epistêmicas e fontes", () => {
  const html = readRoute("/artigos/de-onde-vieram-as-fadas");
  assert.match(html, /class="level-tag level-evidence"/);
  assert.match(html, /class="level-tag level-hypothesis"/);
  assert.match(html, /id="fontes"/);
  assert.match(html, /Project Gutenberg/);
});

test("build: nenhum artigo publicado se apresenta como demonstração", () => {
  // O acervo deixou de conter conteúdo de demonstração: todos os artigos são
  // editorial real. A etiqueta "demonstração" deixou de ser renderizada
  // porque deixou de haver artigo que a justificasse.
  //
  // Este teste fixa esse estado e protege contra duas regressões: um artigo
  // novo que nasça marcado como demonstração sem o ser, e o regresso da
  // etiqueta visível em conteúdo real, que caracterizaria indevidamente o
  // leitor sobre a natureza do que está a ler.
  const slugs = readdirSync(path.join(ROOT, "content"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(readFileSync(path.join(ROOT, "content", f), "utf8")));

  for (const artigo of slugs) {
    assert.ok(
      !artigo.isDemonstration,
      `${artigo.slug}: continua marcado como demonstração`,
    );
    const html = readRoute(`/artigos/${artigo.slug}`);
    assert.doesNotMatch(
      html,
      />demonstração</,
      `${artigo.slug}: renderiza a etiqueta de demonstração`,
    );
  }
});

test("build: artigos relacionados são renderizados", () => {
  const html = readRoute("/artigos/de-onde-vieram-as-fadas");
  assert.match(html, /id="relacionados"/);
  assert.match(html, /\/artigos\/mortos-e-mundos-paralelos/);
});

test("build: livros com link Amazon e tag de afiliado resolvida no servidor", () => {
  const html = readRoute("/artigos/de-onde-vieram-as-fadas");
  assert.match(html, /amazon\.com\.br/);

  // A tag é aplicada por `resolveBookUrl()`, no servidor: o HTML estático
  // já deve sair com ela. O que NÃO pode acontecer é a tag ficar solta no
  // conteúdo — por isso a mesma regra é verificada em `content.test.mjs`.
  //
  // Atenção ao teste: no HTML o `&` aparece escapado (`&amp;`) e o JSON-LD
  // usa `\u0026`. Checar só por `tag=` em texto puro daria falso negativo.
  const tagNoHtml =
    /[?&](?:amp;|\\u0026)?tag=dizzritimia-20/.test(html) ||
    html.includes("tag=dizzritimia-20");
  assert.ok(
    tagNoHtml,
    "o link de livro deve sair com a tag de afiliado resolvida",
  );

  // Nenhum link de afiliado pode apontar para a home da Amazon: isso seria
  // comissão sem destino de produto.
  for (const m of html.matchAll(/amazon\.com\.br[^"'\\ ]*/g)) {
    assert.ok(
      /\/dp\/[A-Z0-9]{10}|\/s\?/.test(m[0]),
      `link de afiliado sem destino de produto: ${m[0].slice(0, 80)}`,
    );
  }
});

test("build: página de categoria existe e tem H1 único", () => {
  const html = readRoute("/categorias/fadas-folclore");
  assert.equal((html.match(/<h1[^>]*>/g) ?? []).length, 1);
  assert.match(html, /De onde vieram as fadas\?/);
});

test("build: página 404 existe", () => {
  assert.ok(existsSync(path.join(OUT, "404.html")));
  assert.match(read("404.html"), /<h1[^>]*>/);
});

test("build: páginas institucionais existem", () => {
  for (const route of ["/busca", "/livros", "/sobre", "/creditos-de-imagens", "/categorias"]) {
    assert.ok(existsSync(hrefToFile(route)), `página ausente: ${route}`);
  }
});

test("build: busca tem campo de busca e sugestões", () => {
  const html = readRoute("/busca");
  assert.match(html, /O que você quer descobrir\?/);
  assert.match(html, /id="mytos-search"/);
  assert.match(html, /role="search"/);
});

test("build: sitemap.xml é válido e inclui artigos e categorias", () => {
  const xml = read("sitemap.xml");
  assert.match(xml, /<urlset/);
  assert.match(xml, /https:\/\/[^<]+\/artigos\/de-onde-vieram-as-fadas/);
  assert.match(xml, /https:\/\/[^<]+\/categorias\/mitologia/);
  assert.ok(
    (xml.match(/<url>/g) ?? []).length >= 20,
    "sitemap deveria ter ao menos 20 URLs",
  );
});

test("build: robots.txt referencia o sitemap e permite indexação", () => {
  const txt = read("robots.txt");
  assert.match(txt, /User-Agent: \*/i);
  assert.match(txt, /Allow: \//);
  assert.match(txt, /Sitemap: https:\/\//);
});

test("build: rss.xml é um feed válido com itens", () => {
  const xml = read("rss.xml");
  assert.match(xml, /<rss version="2\.0"/);
  assert.match(xml, /<language>pt-br<\/language>/);
  const items = (xml.match(/<item>/g) ?? []).length;
  assert.ok(items >= 6, `RSS deveria ter ao menos 6 itens, tem ${items}`);
  assert.match(xml, /<atom:link/);
});

test("build: acessibilidade básica", () => {
  const html = read("index.html");
  assert.match(html, /<html lang="pt-BR"/);
  assert.match(html, /Pular para o conteúdo/);
  assert.match(html, /<main id="conteudo">/);
  assert.match(html, /<meta name="viewport"/);
});

test("build: nenhum link interno quebrado", () => {
  const broken = [];
  for (const file of listHtmlFiles()) {
    const html = readFileSync(file, "utf8");
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
    for (const href of new Set(hrefs)) {
      if (href.startsWith("/_next") || href.startsWith("/rss.xml")) continue;
      if (!existsSync(hrefToFile(href))) {
        broken.push(`${path.relative(OUT, file)} -> ${href}`);
      }
    }
  }
  assert.deepEqual(broken, [], `links internos quebrados:\n${broken.join("\n")}`);
});

test("build: nenhum título duplicado entre páginas de conteúdo", () => {
  // A página 404 não é conteúdo indexável e é ignorada de propósito.
  const files = listHtmlFiles().filter(
    (file) => !/404\.html$|_not-found\.html$/.test(file),
  );
  const titles = files.map((file) => {
    const match = readFileSync(file, "utf8").match(/<title>([^<]*)<\/title>/);
    return match ? match[1] : "";
  });
  const duplicates = titles.filter((t, i) => t && titles.indexOf(t) !== i);
  assert.deepEqual(duplicates, [], `títulos duplicados: ${duplicates.join(", ")}`);
});
