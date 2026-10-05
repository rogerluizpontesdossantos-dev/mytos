"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import { searchArticles, SEARCH_SUGGESTIONS, type SearchResult } from "@/lib/search";

/**
 * Auditoria: a busca precisa ler o termo da URL (/busca?q=quipu), porque o
 * JSON-LD da homepage anuncia essa SearchAction — mas antes abria vazia.
 *
 * A leitura usa `useSyncExternalStore` e NAO `useSearchParams`: este ultimo
 * exige uma fronteira de Suspense, e no static export isso fazia o campo de
 * busca inteiro sumir do HTML servido — o Google deixaria de ver o formulario.
 * Assim o HTML estatico traz o formulario completo e o termo e aplicado
 * assim que o JS carrega.
 */
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return window.location.search;
}

function getServerSnapshot() {
  return "";
}

/** Escreve na URL sem recarregar e avisa os assinantes. */
function replaceSearch(params: URLSearchParams) {
  const search = params.toString();
  window.history.replaceState(null, "", search ? `/busca?${search}` : "/busca");
  for (const listener of listeners) listener();
}

export default function SearchBox({
  categories = [],
  compact = false,
}: {
  categories?: { slug: string; name: string }[];
  compact?: boolean;
}) {
  const search = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const url = useMemo(() => new URLSearchParams(search), [search]);

  const query = url.get("q") ?? "";
  const category = url.get("categoria") ?? "";

  const onQuery = (valor: string) => {
    const params = new URLSearchParams(window.location.search);
    if (valor.trim()) params.set("q", valor);
    else params.delete("q");
    replaceSearch(params);
  };

  const onCategoria = (slug: string) => {
    const params = new URLSearchParams(window.location.search);
    if (slug) params.set("categoria", slug);
    else params.delete("categoria");
    replaceSearch(params);
  };

  // Resultados derivados do termo que está na URL.
  const results: SearchResult[] = useMemo(
    () => searchArticles(query, category || undefined),
    [query, category],
  );

  const hasQuery = query.trim().length > 0;

  return (
    <div className={compact ? "" : "w-full"}>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Busca no MYTOS"
        className="w-full"
      >
        <label htmlFor="mytos-search" className="sr-only">
          O que você quer descobrir?
        </label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gold-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="mytos-search"
              type="search"
              value={query}
              onChange={(event) => onQuery(event.target.value)}
              placeholder="O que você quer descobrir?"
              autoComplete="off"
              className="w-full rounded-full border border-gold-500/30 bg-ink-900/80 py-3 pl-12 pr-4 text-parch-100 placeholder:text-parch-300/70 focus:border-gold-400 focus:outline-none"
            />
          </div>

          {categories.length > 0 && (
            <div className="sm:w-56">
              <label htmlFor="mytos-category" className="sr-only">
                Filtrar por categoria
              </label>
              <select
                id="mytos-category"
                value={category}
                onChange={(event) => onCategoria(event.target.value)}
                className="w-full rounded-full border border-gold-500/30 bg-ink-900/80 px-4 py-3 text-sm text-parch-100 focus:border-gold-400 focus:outline-none"
              >
                <option value="">Todas as categorias</option>
                {categories.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </form>

      {!hasQuery && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Sugestões de busca">
          {SEARCH_SUGGESTIONS.map((term) => (
            <li key={term}>
              <button
                type="button"
                onClick={() => onQuery(term)}
                className="chip transition-colors hover:bg-gold-500/15"
              >
                {term}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div aria-live="polite" className="mt-6">
        {hasQuery && (
          <p className="mb-4 text-sm text-parch-300">
            {results.length}{" "}
            {results.length === 1 ? "resultado" : "resultados"} para{" "}
            <span className="text-gold-200">“{query}”</span>
          </p>
        )}

        {hasQuery && results.length === 0 && (
          <p className="rounded-xl border border-dashed border-gold-500/25 p-6 text-sm text-parch-300">
            Nenhum artigo encontrado. Tente um termo mais amplo, como “fadas”,
            “dragões” ou “mitologia”.
          </p>
        )}

        <ul className="grid gap-4 sm:grid-cols-2">
          {results.map((result) => (
            <li key={result.slug} className="card p-5">
              <p className="chip inline-block">{result.categoryName}</p>
              <h3 className="mt-3 text-lg">
                <Link
                  href={result.href}
                  className="transition-colors hover:text-gold-200"
                >
                  {result.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm text-parch-300">{result.excerpt}</p>
              <p className="mt-4 text-xs text-parch-300">
                {result.readingTime} min de leitura
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
