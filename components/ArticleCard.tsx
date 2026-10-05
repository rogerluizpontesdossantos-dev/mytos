import Link from "next/link";
import type { Article } from "@/lib/types";
import { categoryName } from "@/lib/categories";
import {
  formatShortDate,
  getArticlePath,
  getReadingTime,
} from "@/lib/content/articles";
import { CONTENT_TYPE_LABELS } from "@/lib/types";

/**
 * Cartão de artigo.
 * `art` (embora não existam imagens ainda) gera um selo tipográfico em vez
 * de imagem — nenhum crédito de imagem é inventado.
 */
export default function ArticleCard({
  article,
  compact = false,
}: {
  article: Article;
  compact?: boolean;
}) {
  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/categorias/${article.categorySlug}`}
          className="chip transition-colors hover:bg-gold-500/15"
        >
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

      <h3
        className={`mt-4 ${compact ? "text-lg" : "text-xl"} leading-snug`}
      >
        <Link
          href={getArticlePath(article)}
          className="transition-colors hover:text-gold-200"
        >
          {article.title}
        </Link>
      </h3>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-parch-300">
        {article.excerpt}
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-gold-500/10 pt-4 text-xs text-parch-300">
        <time dateTime={article.publicationDate}>
          {formatShortDate(article.publicationDate)}
        </time>
        <span aria-hidden="true">·</span>
        <span>{getReadingTime(article)} min de leitura</span>
      </div>
    </article>
  );
}
