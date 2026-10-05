import Link from "next/link";
import type { Category } from "@/lib/types";

export default function CategoryCard({
  category,
  count,
}: {
  category: Category;
  count: number;
}) {
  return (
    <Link
      href={`/categorias/${category.slug}`}
      className="card group p-5"
      aria-label={`Ver artigos em ${category.name}`}
    >
      <div className="flex items-center gap-3">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={category.color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="shrink-0 opacity-90"
        >
          <path d={category.glyph} />
        </svg>
        <h3 className="text-base leading-tight transition-colors group-hover:text-gold-200">
          {category.name}
        </h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-parch-300">
        {category.description}
      </p>
      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-gold-400">
        {count} {count === 1 ? "artigo" : "artigos"}
      </p>
    </Link>
  );
}
