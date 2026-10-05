import type { Metadata } from "next";
import { CATEGORIES } from "@/lib/categories";
import SearchBox from "@/components/SearchBox";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Busca",
  description:
    "Pesquise no acervo do MYTOS por tema, cultura, período ou civilização.",
  alternates: { canonical: "/busca" },
  robots: { index: true, follow: true },
};

export default function SearchPage() {
  return (
    <div className="shell py-12">
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Busca" }]} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Busca</p>
        <h1 className="mt-3 text-4xl md:text-5xl">O que você quer descobrir?</h1>
        <p className="mt-4 text-lg text-parch-300">
          A busca cobre títulos, perguntas, assuntos, períodos, culturas e o
          texto dos artigos. Filtros avançados virão em uma etapa posterior.
        </p>
      </header>

      <div className="mt-10 max-w-3xl">
          {/* A fronteira de Suspense do `useSearchParams` fica dentro do
              próprio SearchBox, que também é usado na home. */}
          <SearchBox categories={CATEGORIES} />
        </div>
    </div>
  );
}
