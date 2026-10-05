import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory } from "@/lib/categories";
import { getArticlesByCategory } from "@/lib/content/articles";
import { SITE_URL } from "@/lib/site";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs, { breadcrumbJsonLd } from "@/components/Breadcrumbs";

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/categorias/${category.slug}` },
    openGraph: {
      title: `${category.name} | MYTOS`,
      description: category.description,
      url: `${SITE_URL}/categorias/${category.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(category.slug);
  const crumbs = [
    { label: "Início", href: "/" },
    { label: "Categorias", href: "/categorias" },
    { label: category.name },
  ];

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} | MYTOS`,
    description: category.description,
    url: `${SITE_URL}/categorias/${category.slug}`,
    inLanguage: "pt-BR",
  };

  return (
    <div className="shell py-12">
      <Breadcrumbs items={crumbs} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Categoria</p>
        <h1 className="mt-3 text-4xl md:text-5xl">{category.name}</h1>
        <p className="mt-4 text-lg text-parch-300">{category.description}</p>
        <p className="mt-3 text-sm text-parch-300">
          {articles.length}{" "}
          {articles.length === 1 ? "artigo publicado" : "artigos publicados"}
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="mt-12 max-w-2xl rounded-xl border border-dashed border-gold-500/25 p-6 text-parch-300">
          Esta categoria está preparada na arquitetura, mas ainda não possui
          artigos publicados. É o behavior esperado em uma etapa de fundação.
        </p>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd(
              crumbs.map((crumb) => ({
                label: crumb.label,
                href: crumb.href ? `${SITE_URL}${crumb.href}` : undefined,
              })),
            ),
          ),
        }}
      />
    </div>
  );
}
