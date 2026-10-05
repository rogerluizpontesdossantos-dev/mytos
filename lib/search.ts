import { getArticles, getReadingTime } from "./content/articles";
import { CATEGORIES } from "./categories";

export interface SearchResult {
  slug: string;
  title: string;
  excerpt: string;
  categoryName: string;
  categorySlug: string;
  readingTime: number;
  score: number;
  href: string;
}

/** Normaliza texto para comparação: minúsculas e sem acentos. */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/**
 * Busca simples (client-side no static export).
 * Pontuação por campo: título > tags > pergunta > resumo > seções.
 * Preparada para receber filtros futuros (categoria, período, cultura,
 * contentType) sem alterar a assinatura atual.
 */
export function searchArticles(query: string, category?: string): SearchResult[] {
  const q = normalize(query.trim());
  if (!q) return [];

  return getArticles()
    .filter((a) => !category || a.categorySlug === category)
    .map((article) => {
      const categoryData = CATEGORIES.find((c) => c.slug === article.categorySlug);
      const title = normalize(article.title);
      const tags = normalize((article.tags ?? []).join(" "));
      const question = normalize(article.question ?? "");
      const excerpt = normalize(article.excerpt);
      const body = normalize((article.sections ?? []).map((s) => s.body).join(" "));
      const meta = normalize(
        [article.historicalPeriod, article.location, article.civilization, article.culture]
          .filter(Boolean)
          .join(" "),
      );

      let score = 0;
      if (title === q) score += 100;
      if (title.includes(q)) score += 40;
      if (title.split(/\s+/).some((w) => w.length > 2 && w.includes(q))) score += 20;
      if (tags.includes(q)) score += 25;
      if (question.includes(q)) score += 15;
      if (excerpt.includes(q)) score += 10;
      if (meta.includes(q)) score += 8;
      if (body.includes(q)) score += 5;

      return {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        categoryName: categoryData?.name ?? "",
        categorySlug: article.categorySlug,
        readingTime: getReadingTime(article),
        score,
        href: `/artigos/${article.slug}`,
      };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
}

export const SEARCH_SUGGESTIONS = [
  "fadas",
  "dragões",
  "mundo dos mortos",
  "irmãos Grimm",
  "mitologia grega",
];
