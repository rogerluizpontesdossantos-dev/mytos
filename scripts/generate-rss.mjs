/**
 * Gera public/rss.xml antes do build.
 *
 * `output: "export"` não emite route handlers, então o feed é um arquivo
 * estático gerado no prebuild. Fontes de dados:
 *   - /content/*.json  (artigos)
 *   - /lib/site.ts     (domínio e nome, extraídos por parse — nunca hardcoded aqui)
 *   - /lib/categories.ts (nomes de categoria)
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");

function extractConst(file, name) {
  const text = readFileSync(path.join(ROOT, "lib", file), "utf8");
  const match = text.match(new RegExp(`export const ${name} = "([^"]+)"`));
  if (!match) throw new Error(`Não foi possível ler ${name} em lib/${file}`);
  return match[1];
}

function loadCategories() {
  const text = readFileSync(path.join(ROOT, "lib", "categories.ts"), "utf8");
  const map = new Map();
  const re = /slug:\s*"([a-z-]+)",\s*\n\s*name:\s*"([^"]+)"/g;
  for (const match of text.matchAll(re)) map.set(match[1], match[2]);
  return map;
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// `SITE_URL` é uma expressão (aceita override por env), então o feed usa o
// literal `SITE_URL_DEFAULT`, que é a mesma origem por parse.
const SITE_URL = extractConst("site.ts", "SITE_URL_DEFAULT");
const SITE_NAME = extractConst("site.ts", "SITE_NAME");
const categories = loadCategories();

const articles = readdirSync(CONTENT_DIR)
  .filter((file) => file.endsWith(".json"))
  .map((file) => JSON.parse(readFileSync(path.join(CONTENT_DIR, file), "utf8")))
  .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));

const items = articles
  .map((article) => {
    const url = `${SITE_URL}/artigos/${article.slug}`;
    const pubDate = new Date(`${article.publicationDate}T12:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeXml(article.excerpt)}</description>
      <category>${escapeXml(categories.get(article.categorySlug) ?? article.categorySlug)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Portal editorial de investigacao cultural, historica e narrativa.</description>
    <language>pt-br</language>
${items}
  </channel>
</rss>
`;

mkdirSync(path.join(ROOT, "public"), { recursive: true });
writeFileSync(path.join(ROOT, "public", "rss.xml"), xml, "utf8");
console.log(`[rss] public/rss.xml gerado com ${articles.length} itens.`);
