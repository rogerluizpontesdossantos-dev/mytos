import type { Metadata } from "next";
import {
  EVIDENCE_DESCRIPTIONS,
  EVIDENCE_LABELS,
  EVIDENCE_LEVELS,
} from "@/lib/types";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Sobre o MYTOS",
  description:
    "O método editorial do MYTOS: como distinguimos evidência, hipótese, interpretação, especulação, tradição e opinião.",
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  return (
    <div className="shell py-12">
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Sobre" }]} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Sobre</p>
        <h1 className="mt-3 text-4xl md:text-5xl">
          A história por trás das histórias
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-parch-300">
          O MYTOS existe para responder a uma pergunta simples: de onde veio
          isto? Não publicamos curiosidades soltas — publicamos investigações
          que conectam história, mito, religião, folclore, literatura e
          arqueologia, sempre mostrando o caminho da evidência até o que ainda
          não sabemos.
        </p>
      </header>

      <section id="metodo" className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl">Nosso método</h2>
        <p className="mt-4 text-parch-300">
          Toda afirmação do MYTOS recebe um nível. O leitor sempre sabe se está
          lendo um documento, uma hipótese acadêmica ou uma leitura possível de
          uma tradição.
        </p>
        <dl className="mt-8 space-y-5">
          {EVIDENCE_LEVELS.map((level) => (
            <div
              key={level}
              className="rounded-xl border border-gold-500/15 p-5"
            >
              <dt>
                <span className={`level-tag level-${level}`}>
                  {EVIDENCE_LABELS[level]}
                </span>
              </dt>
              <dd className="mt-2 text-parch-300">
                {EVIDENCE_DESCRIPTIONS[level]}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="fontes" className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-3xl">Fontes</h2>
        <p className="mt-4 text-parch-300">
          Cada artigo lista suas fontes com tipo, autor, publicação e link quando
          existente. Fontes primárias, livros, artigos acadêmicos, museus e
          instituições são distinguidos de Sites especializados e jornalismo.
        </p>
        <p className="mt-4 text-parch-300">
          Não inventamos referências para preencher layout. Se não há fonte
          verificável, a afirmação é marcada como hipótese ou especulação — ou
          não entra.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-3xl">Sobre religiões e crenças</h2>
        <p className="mt-4 text-parch-300">
          O MYTOS trata religiões, tradições e sistemas de crença como objetos
          históricos, culturais e antropológicos. Não tenta convencer o leitor
          de que uma religião é verdadeira ou falsa, não ridiculariza crenças e
          nunca apresenta crença religiosa como evidência histórica.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-3xl">Sobre mitos semelhantes</h2>
        <p className="mt-4 text-parch-300">
          Duas histórias parecidos não significam automaticamente a mesma
          origem. Cada comparação apresenta as possibilidades — contato
          cultural, transmissão, convergência narrativa, desenvolvimento
          independente — e indica qual delas é evidência e qual é hipótese.
        </p>
      </section>

      <section className="mx-auto mt-16 max-w-3xl rounded-2xl border border-gold-500/20 p-6">
        <h2 className="text-2xl">Etapa atual</h2>
        <p className="mt-3 text-parch-300">
          Esta é a fundação do projeto: identidade, arquitetura, busca, categorias,
          livros, fontes, SEO e um pequeno conteúdo de demonstração claramente
          identificado. Nenhum conteúdo real foi publicado ainda.
        </p>
      </section>
    </div>
  );
}
