import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Como falar com a redação do MYTOS: onde enviar uma correção, uma sugestão de assunto ou uma pergunta sobre as fontes de um artigo.",
  alternates: { canonical: "/contato" },
};

export default function ContactoPage() {
  return (
    <div className="shell py-12">
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Contacto" }]} />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Confiança</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Contacto</h1>
        <p className="mt-6 text-lg leading-relaxed text-parch-300">
          O MYTOS é uma publicação editorial e a correção de erros é parte do
          trabalho, não uma cortesia. Se encontrar algo errado num artigo —
          uma fonte mal citada, uma data duvidosa, uma tradução que não
          corresponde ao original —, o leitor deve dizer.
        </p>
      </header>

      <section className="mx-auto mt-12 max-w-3xl space-y-10">
        <div>
          <h2 className="text-2xl">Correções e erros</h2>
          <p className="mt-4 text-parch-300">
            O endereço de contacto do MYTOS ainda não está publicado. Até que
            esteja, e para não inventar um endereço que não existe, esta secção
            explica o que fazer quando se encontra um erro — e o que a redação
            faz com ele.
          </p>
          <p className="mt-4 text-parch-300">
            Uma correção que possa ser verificada na fonte é publicada no próprio
            artigo, com a data da alteração. O acervo do MYTOS já recebeu esse
            tipo de correção, e a transparência sobre ela é parte do método.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Sugestões de assuntos</h2>
          <p className="mt-4 text-parch-300">
            O mesmo canal serve para sugerir um assunto. As sugestões mais
            úteis são as que explicam o que está mal na cobertura atual: um
            artigo que responde a uma pergunta diferente do que o título
            promete, uma comparação entre culturas que nunca foi feita, uma
            fonte que existe e não foi usada.
          </p>
        </div>

        <div>
          <h2 className="text-2xl">Perguntas sobre fontes</h2>
          <p className="mt-4 text-parch-300">
            Cada artigo lista as suas fontes no final, com ligação para a página
            original de cada uma. Se uma dessas fontes não sustentar o que lhe é
            atribuído, é um erro do MYTOS e deve ser assinalado.
          </p>
          <p className="mt-4 text-parch-300">
            O método de classificação usado em cada artigo está explicado na{" "}
            <Link className="link-underline" href="/sobre#metodo">
              página sobre o método
            </Link>
            . Os créditos das imagens estão reunidos em{" "}
            <Link className="link-underline" href="/creditos-de-imagens">
              créditos de imagens
            </Link>
            .
          </p>
        </div>

        <div>
          <h2 className="text-2xl">O que o MYTOS não responde</h2>
          <p className="mt-4 text-parch-300">
            Não há pedido de texto sob encomenda, não há pagamento por artigo e
            não há serviço de consultoria. Quando existe uma oportunidade natural
            de recomendar um livro, ela vem do próprio artigo e é apresentada
            como recomendação editorial, não como publicidade disfarçada. É a
            distinção que sustenta a credibilidade do resto.
          </p>
        </div>
      </section>
    </div>
  );
}
