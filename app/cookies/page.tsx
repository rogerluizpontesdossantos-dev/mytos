import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description:
    "Que cookies o MYTOS utiliza, para que servem, quem os define e como o leitor pode gerir ou desativar os que não forem indispensáveis.",
  alternates: { canonical: "/cookies" },
};

const ATUALIZADO = "8 de outubro de 2026";

export default function CookiesPage() {
  return (
    <div className="shell py-12">
      <Breadcrumbs
        items={[{ label: "Início", href: "/" }, { label: "Política de Cookies" }]}
      />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Confiança</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Política de Cookies</h1>
        <p className="mt-4 text-sm text-parch-300">
          Última atualização: {ATUALIZADO}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-parch-300">
          Uma nota curta antes da técnica. O MYTOS não usa cookies para
          rastrear o leitor entre sítios, não cria perfis de publicidade
          próprios e não vende dados. Os cookies que existem aqui servem para
          duas coisas: apresentar publicidade e, em alguns casos, medir quantas
          pessoas lêem o que escrevemos.
        </p>
      </header>

      <section className="mx-auto mt-12 max-w-3xl space-y-10">
        <div>
          <h2 className="text-2xl">O que são cookies</h2>
          <p className="mt-4 text-parch-300">
            Cookies são pequenos ficheiros que um site guarda no navegador de
            quem o visita. Servem para que o site se lembre de preferências,
            para medir a navegação e, no caso da publicidade, para decidir que
            anúncio mostrar.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Os cookies que o MYTOS utiliza</h2>

          <h3 className="mt-6 text-xl text-parch-100">
            Publicidade (Google AdSense)
          </h3>
          <p className="mt-3 text-parch-300">
            O MYTOS participa do Google AdSense. A Google e os seus parceiros
            podem colocar cookies para apresentar publicidade com base nas
            visitas a este e a outros sites. É o cookie que sustenta a receita do
            site, e é também o único que o leitor pode achar inconveniente.
          </p>

          <h3 className="mt-6 text-xl text-parch-100">Medição de leitura</h3>
          <p className="mt-3 text-parch-300">
            O MYTOS pode usar medição de audiência para saber quais artigos são
            lidos. Estes dados são agregados e servem para decidir o que vale a
            pena aprofundar a sério — não para traçar o perfil de quem leu.
          </p>

          <h3 className="mt-6 text-xl text-parch-100">
            Os que o MYTOS não utiliza
          </h3>
          <p className="mt-3 text-parch-300">
            Não há cookie de cadastro, porque não há cadastro. Não há cookie de
            preferências guardado pelo MYTOS, porque o site não guarda
            preferências. Se vier a existir um banner de consentimento que
            dependa do MYTOS, será implementado sem expor o leitor a recolha
            própria.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Como gerir os cookies</h2>
          <p className="mt-4 text-parch-300">
            Qualquer navegador permite ver, apagar ou bloquear cookies, e a
            maior parte permite bloquear apenas os de terceiros, mantendo o
            funcionamento normal do sítio. Bloquear os cookies de publicidade
            não impede a leitura dos artigos — apenas reduz a publicidade
            apresentada.
          </p>
          <p className="mt-4 text-parch-300">
            As formas de o fazer variam de navegador para navegador; a
            documentação de cada um descreve o procedimento.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Mais informação</h2>
          <p className="mt-4 text-parch-300">
            O tratamento de dados pessoais está descrito na{" "}
            <Link className="link-underline" href="/privacidade">
              política de privacidade
            </Link>
            . Para qualquer questão, use a{" "}
            <Link className="link-underline" href="/contato">
              página de contacto
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
