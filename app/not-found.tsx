import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "O endereço acessado não existe no acervo do MYTOS.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="shell flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-4 text-4xl md:text-5xl">Esta página se perdeu</h1>
      <p className="mt-4 max-w-lg text-parch-300">
        O endereço não existe no acervo — ou o conteúdo foi movido. Volte ao
        início e siga por outra trilha.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn">
          Voltar ao início
        </Link>
        <Link href="/busca" className="btn">
          Buscar no acervo
        </Link>
      </div>
    </div>
  );
}
