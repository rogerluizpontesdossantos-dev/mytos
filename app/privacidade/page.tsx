import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Como o MYTOS trata dados pessoais: o que é recolhido, para que fim, que parceiros estão envolvidos e que direitos o leitor pode exercer.",
  alternates: { canonical: "/privacidade" },
};

const ATUALIZADO = "8 de outubro de 2026";

export default function PrivacidadePage() {
  return (
    <div className="shell py-12">
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Política de Privacidade" },
        ]}
      />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Confiança</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Política de Privacidade</h1>
        <p className="mt-4 text-sm text-parch-300">
          Última atualização: {ATUALIZADO}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-parch-300">
          Esta política descreve o que acontece com os dados de quem visita o
          MYTOS. Ela é escrita para ser lida de ponta a ponta: se alguma
          coisa não estiver clara, o leitor deve conseguir perceber o que está a
          recolher-se e porquê.
        </p>
      </header>

      <section className="mx-auto mt-12 max-w-3xl space-y-10">
        <div>
          <h2 className="text-2xl">Quem publica o MYTOS</h2>
          <p className="mt-4 text-parch-300">
            O MYTOS é uma publicação editorial independente. O responsável pelo
            tratamento dos dados é a redação do MYTOS, e o contacto para
            qualquer questão relativa a esta política é o mesmo indicado na
            página de <a className="link-underline" href="/contato">contato</a>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">O que o MYTOS não faz</h2>
          <p className="mt-4 text-parch-300">
            O MYTOS não solicita cadastro, não pede a criação de contas, não
            exige o preenchimento de formulários para ler qualquer artigo e não
            envia comunicações de marketing.
          </p>
          <p className="mt-4 text-parch-300">
            A newsletter e a lista de distribuição, caso venham a existir, serão
            sempre opcionais e separadas, e nenhum conteúdo editorial será
            condicionado a uma subscrição.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Dados recolhidos automaticamente</h2>
          <p className="mt-4 text-parch-300">
            Como em qualquer sítio publicado, o servidor de onde o MYTOS é
            servido pode registar dados técnicos necessários para entregar a
            página: endereço de rede, tipo de navegador, páginas pedidas e
            momento do pedido. Estes dados são necessários para que a página
            funcione e não são usados para identificar a pessoa.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Publicidade</h2>
          <p className="mt-4 text-parch-300">
            O MYTOS participa do Google AdSense. A Google e os seus parceiros
            podem utilizar cookies para apresentar publicidade com base nas
            visitas anteriores a este e a outros sites. Esta prática é
            descrita em detalhe na <a className="link-underline" href="/cookies">política de cookies</a>.
          </p>
          <p className="mt-4 text-parch-300">
            A publicidade nunca condiciona o acesso ao conteúdo. Nenhum artigo
            é bloqueado, degradado ou escondido por haver publicidade, e o texto
            editorial é escrito e publicado independentemente do que é
            anunciado ao lado.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Links para outros sítios</h2>
          <p className="mt-4 text-parch-300">
            Os artigos do MYTOS citam fontes externas — arquivos, museus,
           universidades, enciclopédias — e podem conter links para outros
            domínios. Uma vez clicado um desses links, o tratamento dos dados
            passa a reger-se pela política de privacidade desse terceiro, sobre
            a qual o MYTOS não tem controlo.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Direitos do leitor</h2>
          <p className="mt-4 text-parch-300">
            Nos termos da legislação aplicável, quem visita o MYTOS pode pedir
            informação sobre os dados que lhe dizem respeito, exigir a sua
            correção, pedir a sua eliminação e opor-se ao tratamento. Como o
            MYTOS não mantém cadastro, a maior parte destes pedidos não se
            aplica na prática — mas o direito existe e o pedido é respondido.
          </p>
          <p className="mt-4 text-parch-300">
            Para exercer qualquer destes direitos, use a página de{" "}
            <a className="link-underline" href="/contato">contato</a>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Alterações a esta política</h2>
          <p className="mt-4 text-parch-300">
            Esta política pode ser atualizada quando o site ganha funcionalidades
            que implicam tratamento de dados diferentes. A data no topo desta
            página indica a última alteração, e a versão anterior não é mantida
            por uma razão prática: o site ainda é pequeno e o histórico de
            versões não acrescentaria nada ao leitor.
          </p>
        </div>
      </section>
    </div>
  );
}
