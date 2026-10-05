import type { Book } from "@/lib/types";
import { resolveBookUrl } from "@/lib/links";

const SOURCE_LABELS: Record<string, string> = {
  primary: "Fonte primária",
  book: "Livro",
  academic: "Artigo acadêmico",
  university: "Universidade",
  museum: "Museu",
  institution: "Instituição",
  document: "Documento",
  specialized: "Site especializado",
  journalism: "Jornalismo",
};

export function sourceTypeLabel(type: string): string {
  return SOURCE_LABELS[type] ?? "Referência";
}

/**
 * Bloco de livros recomendados.
 *
 * A tag de afiliado fica em UM lugar só, `lib/links.ts`, e nunca é escrita
 * no HTML de cada livro. `resolveBookUrl()` devolve o link já com a tag; sem
 * URL, o componente renderiza sem link — nunca com href inventado.
 *
 * A capa só aparece quando `cover` aponta para um arquivo com licença
 * verificada em `lib/books.ts`. Não há download de capas de loja: um
 * livro sem capa licenciada aparece apenas com texto.
 *
 * `next/image` não é usado aqui (e nem nas figuras editoriais) porque o site
 * roda com `output: "export"`, sem servidor de otimização: as versões web e
 * mobile já são geradas por `scripts/optimize-images.mjs` e servidas a partir
 * de `public/`. Por isso a regra `no-img-element` fica desativada aqui.
 */
/* eslint-disable @next/next/no-img-element */
export function BooksBlock({ books }: { books: Book[] }) {
  if (books.length === 0) return null;

  return (
    <section
      aria-labelledby="livros-relacionados"
      className="rounded-2xl border border-gold-500/20 bg-ink-900/50 p-6"
    >
      <p className="eyebrow">Para continuar a leitura</p>
      <h2 id="livros-relacionados" className="mt-2 text-2xl">
        Livros relacionados
      </h2>
      <p className="mt-2 text-sm text-parch-300">
        Se você quiser ir além do que este texto mostra, estes livros ajudam.
        Cada um foi escolhido por tratar do assunto de forma direta — são
        leituras de aprofundamento, não uma vitrine de compras.
      </p>

      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {books.map((book) => {
          const url = resolveBookUrl(book.id, book.amazonUrl);
          return (
            <li key={book.id} className="card flex gap-4 p-5">
              {book.cover && (
                <img
                  src={book.cover}
                  alt=""
                  aria-hidden="true"
                  width={96}
                  height={144}
                  loading="lazy"
                  decoding="async"
                  className="h-36 w-24 shrink-0 rounded-md object-cover"
                />
              )}
              <div>
                <h3 className="text-lg">{book.title}</h3>
                <p className="mt-1 text-sm text-gold-300">{book.author}</p>
                <p className="mt-3 text-sm leading-relaxed text-parch-300">
                  {book.description}
                </p>
                <p className="mt-3 border-l-2 border-gold-500/40 pl-3 text-sm italic text-parch-200">
                  {book.reason}
                </p>
                <div className="mt-4">
                  {url ? (
                    <a
                      href={url}
                      className="link-underline text-sm text-gold-200"
                      rel="nofollow noopener sponsored"
                      target="_blank"
                    >
                      Ver este livro
                      <span className="sr-only"> na Amazon (abre em nova aba)</span>
                    </a>
                  ) : (
                    <p className="text-xs text-parch-300">
                      Link indisponível no momento.
                    </p>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 text-xs leading-relaxed text-parch-300/80">
        Transparência: os links desta seção são links de afiliado. A Amazon
        paga uma comissão ao MYTOS se você comprar por eles, sem custo
        adicional para você. Eles nunca substituem as fontes históricas
        citadas acima, e o preço que você vê é definido pela Amazon, não por
        nós.
      </p>
    </section>
  );
}
