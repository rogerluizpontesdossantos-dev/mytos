import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/categories";
import { ARTICLES } from "@/lib/content/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

function toDate(iso?: string): Date | undefined {
  if (!iso) return undefined;
  const date = new Date(`${iso}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = ARTICLES.map((a) => toDate(a.updatedDate ?? a.publicationDate))
    .filter((d): d is Date => Boolean(d))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: latest, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/categorias`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/busca`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/livros`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/sobre`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/creditos-de-imagens`, changeFrequency: "yearly", priority: 0.3 },
    // Páginas de confiança: exigidas por plataformas de publicidade e úteis
    // ao leitor que quer saber quem escreve e com que critérios.
    { url: `${SITE_URL}/contato`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, changeFrequency: "yearly", priority: 0.3 },
    {
      url: `${SITE_URL}/arvore-das-religioes`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((category) => {
    const dates = ARTICLES.filter((a) => a.categorySlug === category.slug)
      .map((a) => toDate(a.updatedDate ?? a.publicationDate))
      .filter((d): d is Date => Boolean(d))
      .sort((a, b) => b.getTime() - a.getTime());
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${SITE_URL}/categorias/${category.slug}`,
      changeFrequency: "weekly",
      priority: 0.6,
    };
    if (dates[0]) entry.lastModified = dates[0];
    return entry;
  });

  const articleRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${SITE_URL}/artigos/${article.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    };
    const date = toDate(article.updatedDate ?? article.publicationDate);
    if (date) entry.lastModified = date;
    return entry;
  });

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
