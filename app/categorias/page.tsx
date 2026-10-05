import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/categories";
import { getArticles } from "@/lib/content/articles";
import CategoryCard from "@/components/CategoryCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Categorias",
  description:
    "Mapa completo das áreas do MYTOS: história, civilizações, mitologia, folclore, mistérios, contos, religiões, artefatos e livros.",
  alternates: { canonical: "/categorias" },
};

export default function CategoriesIndexPage() {
  const articles = getArticles();
  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.categorySlug, (counts.get(article.categorySlug) ?? 0) + 1);
  }

  return (
    <div className="shell py-12">
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Categorias" }]} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Mapa do acervo</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Categorias</h1>
        <p className="mt-4 text-lg text-parch-300">
          Cada área é uma porta de entrada. As conexões entre elas são o que
          transforma uma leitura em investigação.
        </p>
      </header>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.slug}
            category={category}
            count={counts.get(category.slug) ?? 0}
          />
        ))}
      </div>
    </div>
  );
}
