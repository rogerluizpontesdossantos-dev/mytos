import type { Metadata } from "next";
import { getAllBooks } from "@/lib/books";
import { BooksBlock } from "@/components/BooksBlock";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  // Título distinto do da categoria /categorias/livros, para evitar
  // conteúdo duplicado entre as duas páginas.
  title: "Livros recomendados",
  description:
    "Leituras para aprofundar os assuntos investigados pelo MYTOS, com o motivo de cada recomendação. Os links usam um código de afiliado da conta do editor.",
  alternates: { canonical: "/livros" },
};

export default function BooksPage() {
  const books = getAllBooks();

  return (
    <div className="shell py-12">
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Livros" }]} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Leituras</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Livros</h1>
        <p className="mt-4 text-lg text-parch-300">
          O MYTOS não é uma vitrine. Cada recomendação existe para levar o
          leitor além do artigo, até a fonte ou o estudo que sustenta o tema.
        </p>
        <p className="mt-4 text-sm text-parch-300">
          Transparência: os links para a Amazon são links de afiliado da conta do
          editor. Recomendamos cada livro pelo seu conteúdo, e a ligação
          comercial não altera a seleção.
        </p>
      </header>

      <div className="mt-10 max-w-5xl">
        <BooksBlock books={books} />
      </div>
    </div>
  );
}
