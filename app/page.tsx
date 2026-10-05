import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import {
  getArticles,
  getArticlesByType,
  getArticleBySlug,
  getRecentArticles,
} from "@/lib/content/articles";
import { getBooks } from "@/lib/books";
import { BooksBlock } from "@/components/BooksBlock";
import ArticleCard from "@/components/ArticleCard";
import CategoryCard from "@/components/CategoryCard";
import SearchBox from "@/components/SearchBox";
import Paths from "@/components/Paths";
import Forest from "@/components/Forest";

export default function HomePage() {
  const articles = getArticles();
  const recent = getRecentArticles(6);
  const mysteries = getArticlesByType("investigation");
  const featured = getArticleBySlug("de-onde-vieram-as-fadas");
  const books = getBooks(["livro-mitologia-grega", "livro-fadas-folclore"]);

  const counts = new Map<string, number>();
  for (const article of articles) {
    counts.set(article.categorySlug, (counts.get(article.categorySlug) ?? 0) + 1);
  }

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-gold-500/10">
        {/* Floresta antiga: fundo cinematografico do Hero. */}
        <Forest intensity="hero" priority />
        <Paths variant="hero" />
        <div className="shell relative py-20 md:py-28">
          <p className="eyebrow">Portal de investigação cultural</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">
            Algumas histórias sobreviveram ao tempo. Outras ainda escondem seus
            segredos.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-parch-300">
            Conectamos história, mito, religião, folclore, literatura e
            arqueologia — sempre distinguindo o que é evidência do que é
            hipótese.
          </p>

          <div className="mt-10 max-w-2xl">
            <SearchBox
              categories={CATEGORIES.filter((c) => (counts.get(c.slug) ?? 0) > 0)}
            />
          </div>
        </div>
      </section>

      {/* ---------------- DESTAQUE ---------------- */}
      {featured && (
        <section className="shell py-16">
          <p className="eyebrow">Destaque</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="card p-8">
              <h2 className="text-3xl leading-tight md:text-4xl">
                <Link
                  href={`/artigos/${featured.slug}`}
                  className="transition-colors hover:text-gold-200"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-parch-300">{featured.excerpt}</p>
              <Link
                href={`/artigos/${featured.slug}`}
                className="btn mt-7"
              >
                Investigar
              </Link>
            </div>
            <div className="card p-8">
              <h3 className="text-lg uppercase tracking-[0.18em] text-gold-300">
                Como o MYTOS investiga
              </h3>
              <ul className="mt-5 space-y-4 text-sm leading-relaxed text-parch-300">
                <li>
                  <span className="level-tag level-evidence">Evidência</span>
                  <p className="mt-1">
                    O que possui suporte documental, textual ou arqueológico.
                  </p>
                </li>
                <li>
                  <span className="level-tag level-hypothesis">Hipótese</span>
                  <p className="mt-1">
                    Explicação proposta pela academia, ainda não comprovada.
                  </p>
                </li>
                <li>
                  <span className="level-tag level-tradition">Tradição</span>
                  <p className="mt-1">
                    Narrativa transmitida culturalmente, sem juízo de verdade.
                  </p>
                </li>
              </ul>
              <Link href="/sobre#metodo" className="link-underline mt-6 inline-block text-sm text-gold-200">
                Ver o método editorial completo
              </Link>
            </div>
          </div>
        </section>
      )}


      {/* ---------------- CATEGORIAS ---------------- */}
      <section aria-labelledby="categorias" className="shell py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Mapa do acervo</p>
            <h2 id="categorias" className="mt-3 text-3xl md:text-4xl">
              Categorias
            </h2>
          </div>
          <Link href="/categorias" className="link-underline text-sm text-gold-200">
            Ver todas
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.filter((c) => (counts.get(c.slug) ?? 0) > 0).map(
            (category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                count={counts.get(category.slug) ?? 0}
              />
            ),
          )}
        </div>
      </section>

      {/* ---------------- ARTIGOS RECENTES ---------------- */}
      <section aria-labelledby="recentes" className="shell py-16">
        <p className="eyebrow">Recém-chegados</p>
        <h2 id="recentes" className="mt-3 text-3xl md:text-4xl">
          Artigos recentes
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* ---------------- MISTÉRIOS ---------------- */}
      {mysteries.length > 0 && (
        <section aria-labelledby="misterios" className="shell py-16">
          <p className="eyebrow">Investigações</p>
          <h2 id="misterios" className="mt-3 text-3xl md:text-4xl">
            Mistérios em aberto
          </h2>
          <p className="mt-4 max-w-2xl text-parch-300">
            Perguntas que atravessam culturas. O MYTOS apresenta o que se sabe,
            o que se supõe e o que continua sem resposta.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {mysteries.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* ---------------- CONTOS ---------------- */}
      <section aria-labelledby="contos" className="shell py-16">
        <p className="eyebrow">Narrativas</p>
        <h2 id="contos" className="mt-3 text-3xl md:text-4xl">
          Contos, lendas e literatura
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {getArticlesByType("tale")
            .concat(getArticlesByType("literature"))
            .concat(getArticlesByType("myth"))
            .slice(0, 3)
            .map((article) => (
              <ArticleCard key={article.slug} article={article} compact />
            ))}
        </div>
      </section>

      {/* ---------------- LIVROS ---------------- */}
      <section className="shell py-16">
        <BooksBlock books={books} />
      </section>
    </>
  );
}
