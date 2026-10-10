import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ARTICLES,
  formatDate,
  getArticleBySlug,
  getReadingTime,
  getRelatedArticles,
} from "@/lib/content/articles";
import { getArticleImages } from "@/lib/images";
import { getBooks } from "@/lib/books";
import { categoryName } from "@/lib/categories";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import {
  CONTENT_TYPE_LABELS,
  EVIDENCE_DESCRIPTIONS,
  EVIDENCE_LABELS,
} from "@/lib/types";
import { BooksBlock, sourceTypeLabel } from "@/components/BooksBlock";
import ArticleBody from "@/components/ArticleBody";
import EditorialFigure from "@/components/EditorialFigure";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumbs, { breadcrumbJsonLd } from "@/components/Breadcrumbs";
import Forest from "@/components/Forest";

type ArticleData = (typeof ARTICLES)[number];

/**
 * Slugs publicados, para que o corpo do artigo só crie links internos que
 * realmente existam. Calculado uma vez por módulo: a lista de artigos é fixa.
 */
const SLUGS_PUBLICADOS = new Set(ARTICLES.map((a) => a.slug));

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  // Imagem editorial principal no Open Graph/Twitter quando existir.
  const hero = getArticleImages(article).find(
    (entry) => entry.position === "hero",
  )?.image;
  const ogImages = hero
    ? [
        {
          url: hero.local,
          width: hero.width,
          height: hero.height,
          alt: hero.alt,
        },
      ]
    : undefined;

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/artigos/${article.slug}` },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: `${SITE_URL}/artigos/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publicationDate,
      modifiedTime: article.updatedDate ?? article.publicationDate,
      section: categoryName(article.categorySlug),
      tags: article.tags,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      ...(ogImages ? { images: [ogImages[0].url] } : {}),
    },
  };
}

function buildArticleJsonLd(article: ArticleData) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publicationDate,
    dateModified: article.updatedDate ?? article.publicationDate,
    inLanguage: "pt-BR",
    author: { "@type": "Organization", name: article.author ?? SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/artigos/${article.slug}`,
    },
    articleSection: categoryName(article.categorySlug),
    keywords: (article.tags ?? []).join(", "),
    ...(article.sources?.length
      ? {
          citation: article.sources.map((source) => ({
            "@type": "CreativeWork",
            name: source.title,
            ...(source.author
              ? { author: { "@type": "Person", name: source.author } }
              : {}),
            ...(source.url ? { url: source.url } : {}),
          })),
        }
      : {}),
  };
}

const META_FIELDS: [string, keyof ArticleData][] = [
  ["Período histórico", "historicalPeriod"],
  ["Localização", "location"],
  ["Civilização", "civilization"],
  ["Cultura", "culture"],
];

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const books = getBooks(article.relatedBooks);
  /** Imagem principal do artigo (conteúdo editorial, nunca a floresta). */
  const heroImage = getArticleImages(article).find(
    (entry) => entry.position === "hero",
  )?.image;
  /** Imagens inseridas ao final de uma seção específica. */
  const inlineImages = getArticleImages(article).filter(
    (entry) => entry.position !== "hero",
  );
  const imagesAfter = (sectionId: string) =>
    inlineImages
      .filter((entry) => entry.position === `after:${sectionId}`)
      .map((entry) => entry.image);
  const crumbs = [
    { label: "Início", href: "/" },
    {
      label: categoryName(article.categorySlug),
      href: `/categorias/${article.categorySlug}`,
    },
    { label: article.title },
  ];

  return (
    <>
      {/* Floresta quase imperceptivel, em camada fixa: leitura tem prioridade. */}
      <Forest intensity="reading" fixed />
      <article className="shell py-12">
      <Breadcrumbs items={crumbs} />

      <header className="mx-auto mt-8 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/categorias/${article.categorySlug}`} className="chip">
            {categoryName(article.categorySlug)}
          </Link>
          <span
            className="text-[0.7rem] uppercase tracking-[0.16em] text-parch-300"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {CONTENT_TYPE_LABELS[article.contentType]}
          </span>
          {article.isDemonstration && (
            <span className="rounded-full border border-dashed border-moss-400/40 px-2 py-0.5 text-[0.65rem] uppercase tracking-[0.12em] text-moss-300">
              demonstração
            </span>
          )}
        </div>

        {article.question && (
          <p className="mt-6 text-lg italic text-gold-200">
            {article.question}
          </p>
        )}

        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
          {article.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-parch-300">
          {article.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-gold-500/15 py-4 text-sm text-parch-300">
          <span>{article.author ?? SITE_NAME}</span>
          <time dateTime={article.publicationDate}>
            {formatDate(article.publicationDate)}
          </time>
          <span>{getReadingTime(article)} min de leitura</span>
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-3xl">
        {heroImage && (
          <div className="mb-10">
            <EditorialFigure image={heroImage} priority size="hero" />
          </div>
        )}

        <section
          aria-label="Metadados do artigo"
          className="mb-10 grid gap-4 rounded-2xl border border-gold-500/15 bg-ink-900/40 p-5 text-sm sm:grid-cols-2"
        >
          {META_FIELDS.filter(([, key]) => Boolean(article[key])).map(
            ([label, key]) => (
              <div key={label}>
                <p className="eyebrow">{label}</p>
                <p className="mt-1 text-parch-200">{article[key] as string}</p>
              </div>
            ),
          )}
        </section>

        <div className="prose-mytos">
          {(article.sections ?? []).map((section) => (
            <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl">{section.title}</h2>
                <span className={`level-tag level-${section.level}`}>
                  {EVIDENCE_LABELS[section.level]}
                </span>
              </div>
              <p
                className="mt-2 text-xs leading-relaxed text-parch-300/80"
                title={EVIDENCE_DESCRIPTIONS[section.level]}
              >
                {EVIDENCE_DESCRIPTIONS[section.level]}
              </p>
              <ArticleBody body={section.body} slugs={SLUGS_PUBLICADOS} />
              {imagesAfter(section.id).map((image) => (
                <EditorialFigure key={image.id} image={image} />
              ))}
            </section>
          ))}
        </div>

        {article.tags && article.tags.length > 0 && (
          <section aria-label="Assuntos" className="mt-12">
            <h2 className="text-sm uppercase tracking-[0.2em] text-gold-300">
              Assuntos
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.sources && article.sources.length > 0 && (
          <section aria-labelledby="fontes" className="mt-12">
            <h2 id="fontes" className="text-2xl">
              Fontes
            </h2>
            <ul className="mt-5 space-y-4">
              {article.sources.map((source) => (
                <li
                  key={source.title}
                  className="rounded-xl border border-gold-500/15 p-4"
                >
                  <span className="chip">{sourceTypeLabel(source.type)}</span>
                  <p className="mt-3 font-medium text-parch-100">
                    {source.url ? (
                      <a
                        href={source.url}
                        className="link-underline"
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        {source.title}
                      </a>
                    ) : (
                      source.title
                    )}
                  </p>
                  <p className="mt-1 text-sm text-parch-300">
                    {[source.author, source.publisher, source.date]
                      .filter(Boolean)
                      .join(" — ")}
                  </p>
                  {source.note && (
                    <p className="mt-2 text-sm italic text-parch-300">
                      {source.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {article.imageCredits && article.imageCredits.length > 0 && (
          <section aria-labelledby="creditos-imagem" className="mt-10">
            <h2 id="creditos-imagem" className="text-xl">
              Créditos de imagens
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-parch-300">
              {article.imageCredits.map((credit) => (
                <li key={credit.credit}>
                  {credit.credit}
                  {credit.license ? ` — ${credit.license}` : ""}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14">
          <BooksBlock books={books} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="mx-auto mt-16 max-w-5xl">
          <hr className="rule" />
          <h2 id="relacionados" className="mt-8 text-2xl">
            Continue a investigação
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} compact />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildArticleJsonLd(article)),
        }}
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
    </article>
    </>
  );
}


