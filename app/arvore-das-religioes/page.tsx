import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArvoreExplorador from "@/components/ArvoreExplorador";
import { SITE_URL } from "@/lib/site";
import {
  TRADITION_NODES,
  TRADITION_RELATIONS,
} from "@/lib/religion-tree";
import {
  LORE_CREATURES,
  LORE_RELATIONS,
  LORE_TALES,
} from "@/lib/lore-data";

export const metadata: Metadata = {
  title: "Árvore das Religiões e Culturas",
  description:
    "Visualização interativa das relações entre tradições religiosas e culturais: linhagens documentadas, influências debatidas, ancestralidade compartilhada, criaturas, contos e aquilo que ainda não sabemos.",
  alternates: { canonical: "/arvore-das-religioes" },
};

const ENTIDADES_LORE = [...LORE_CREATURES, ...LORE_TALES];

export default function ReligionTreePage() {
  // Schema próprio da página: não é um artigo, é uma ferramenta de
  // exploração com um conjunto de assuntos que podem ser explorados.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Árvore das Religiões e Culturas",
    description:
      "Mapa interativo das relações entre tradições religiosas e culturais, com níveis de confiança declarados.",
    url: `${SITE_URL}/arvore-das-religioes`,
    inLanguage: "pt-BR",
    isPartOf: {
      "@type": "WebSite",
      name: "MYTOS",
      url: SITE_URL,
    },
    about: [...TRADITION_NODES, ...ENTIDADES_LORE].map((n) => ({
        "@type": "Thing",
        name: n.name,
        description: n.description,
      })),
    hasPart: [...TRADITION_RELATIONS, ...LORE_RELATIONS].map((r) => ({
        "@type": "CreativeWork",
        name: r.summary,
        abstract: r.uncertainty,
        dateCreated: r.period,
      })),
  };

  return (
    <div className="shell py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Início", href: "/" }, { label: "Árvore das religiões" }]}
      />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Ferramenta</p>
        <h1 className="mt-3 text-4xl md:text-5xl">
          Árvore das Religiões e Culturas
        </h1>
        <p className="mt-6 text-lg text-parch-300">
          Uma visualização das relações entre tradições religiosas e culturais.
          A apresentação é uma ÁRVORE: raízes, tronco, galhos e ramificações.
          Mas a história das religiões não é uma árvore simples: há linhagens,
          ramificações, fusões, influências, migrações, traduções, adaptações,
          tradições paralelas e ainda lacunas que a arqueologia e a filologia não
          conseguem preencher.
        </p>
        <p className="mt-4 text-parch-300">
          Só desenham galho as relações que expressam continuidade ou
          ancestralidade comum. Influência, contacto e sincretismo aparecem como
          ligações laterais, precisamente porque uma linha de influência não
          significa descendência.
        </p>
        <p className="mt-4 text-parch-300">
          Esta página não afirma que todas as religiões descendedem de uma única
          religião primordial. O que ela mostra é o que sabemos, o que
          inferimos, o que está em debate e o que continua desconhecido.
        </p>
        <p className="mt-4 text-parch-300">
          Alongside as religiões há uma segunda camada: criaturas, representações,
          contos e versões. Essa camada <strong className="text-parch-100">não
          é uma árvore</strong>, e não aparece como uma. Um galho descendente
          diria que uma representação nasceu de outra, o que seria falso: uma
          fada medieval e uma fada de fantasia são leituras diferentes do mesmo
          campo. Por isso os mitos são desenhados em colunas, e cada ligação diz
          o que não prova.
        </p>
      </header>

      <div className="mt-10 max-w-6xl">
        <ArvoreExplorador
          tradicoes={TRADITION_NODES}
          relacoesTradicoes={TRADITION_RELATIONS}
          entidadesLore={ENTIDADES_LORE}
          relacoesLore={LORE_RELATIONS}
        />
      </div>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl">O que esta visualização pode e não pode mostrar</h2>
        <p className="mt-4 text-parch-300">
          Uma árvore é uma metáfora útil, e uma metáfora perigosa. Ela sugere
          que existe uma raiz comum e que tudo o que cresce ali está em
          descendência. Essa imagem é boa para mostrar continuidade, e é
          exatamente por isso que é má para mostrar tudo o resto.
        </p>
        <p className="mt-4 text-parch-300">
          Por isso cada ligação nesta página carrega uma declaração do que
          <em> não prova</em>. Uma linha de influência lateral não é uma
          descendência. Uma relação de contemporaneidade não é uma origem. E uma
          relação marcada como desconhecida está desenhada por uma razão
          específica: ela existe, foi registada por quem a registou, e o que
          falta é precisamente a parte que lhe daria sentido.
        </p>

        <h2 className="mt-10 text-2xl">Cinco níveis de confiança, e o que cada um exige</h2>
        <ul className="mt-4 space-y-3 text-parch-300">
          <li>
            <strong className="text-parch-100">Documentado.</strong> Existe uma
            fonte que declara a relação. Pode ser um texto, um registo ou um
            documento da época.
          </li>
          <li>
            <strong className="text-parch-100">Forte.</strong> A relação é
            sustentada por indícios convergentes, sem que exista uma declaração
            direta que a confirme.
          </li>
          <li>
            <strong className="text-parch-100">Hipótese ou debate.</strong> A
            relação é plausível e discutida na literatura, e há autores que a
            sustentam e autores que a rejeitam.
          </li>
          <li>
            <strong className="text-parch-100">Contemporaneidade.</strong> As
            tradições existiram no mesmo período ou no mesmo espaço, e isso é
            tudo o que se sabe.
          </li>
          <li>
            <strong className="text-parch-100">Desconhecido.</strong> A relação
            foi notada e não pode ser explicada. Aparece para que a lacuna fique
            visível, e não para sugerir uma ligação.
          </li>
        </ul>

        <h2 className="mt-10 text-2xl">Continuar a investigação</h2>
        <p className="mt-4 text-parch-300">
          Quer entender por que algumas conexões são sólidas e outras continuam
          sendo hipóteses? O artigo que dá o contexto histórico a esta
          visualização explica como a linhagem documentada, a influência
          debatida e a convergência independente se distinguem uma das outras.
        </p>
        <Link
          className="link-underline mt-4 inline-block text-gold-200"
          href="/artigos/todas-as-religioes-vieram-de-antes"
        >
          Todas as religiões vieram de algo anterior?
        </Link>
      </section>
    </div>
  );
}