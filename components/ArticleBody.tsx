import { Fragment } from "react";
import Link from "next/link";

/**
 * Corpo de um artigo, com marcação editorial mínima.
 *
 * POR QUE ESTE COMPONENTE EXISTE
 *
 * O corpo das seções é texto puro guardado em JSON. Renderizado como texto
 * simples, o MYTOS não conseguia ligar um artigo a outro **dentro do texto**:
 * os únicos links internos eram o bloco "Continue a investigação", no fim da
 * página, produzido por `relatedArticles`. Isso deixa a estrutura de
 * topicalidade apenas implícita, o que enfraquece tanto o leitor (que não sabe
 * o que ler a seguir) quanto os mecanismos de busca (que não encontram caminho
 * entre assuntos vizinhos).
 *
 * A marcação aceita é deliberadamente mínima e verificada:
 *
 * - `**negrito**`             → <strong>
 * - `[rótulo](/artigos/slug)` → <Link> interno, quando o slug existe;
 * - linha em branco           → parágrafo novo.
 *
 * Qualquer outra sintaxe é renderizada como texto literal. Nada é injetado como
 * HTML: o texto é dividido por expressões regulares simples e o resultado é
 * montado como elementos React, o que elimina por construção qualquer injeção
 * via conteúdo.
 *
 * Um link cujo slug não exista no registro de artigos é rebaixado a texto
 * simples: um link interno quebrado é pior do que nenhum link.
 */
const REGRAS: { re: RegExp; tipo: "link" | "forte" }[] = [
  { re: /\[([^\]\n]+)\]\(\/artigos\/([a-z0-9-]+)\)/g, tipo: "link" },
  { re: /\*\*([^*\n]+)\*\*/g, tipo: "forte" },
];

type Peca =
  | { tipo: "texto"; valor: string }
  | { tipo: "forte"; valor: string }
  | { tipo: "link"; rotulo: string; slug: string };

function dividir(texto: string, slugs: Set<string>): Peca[] {
  const pecas: Peca[] = [];
  let restante = texto;

  // O texto é processado na ordem em que as marcações aparecem, e não por
  // prioridade de regra: assim o resultado respeita a posição real de cada
  // trecho. `restante` guarda sempre o que ainda não foi consumido.
  while (restante.length > 0) {
    let melhor: { inicio: number; tamanho: number; regra: (typeof REGRAS)[number]; grupos: RegExpExecArray } | null =
      null;

    for (const regra of REGRAS) {
      const m = regra.re.exec(restante);
      if (m && (melhor === null || m.index < melhor.inicio)) {
        melhor = { inicio: m.index, tamanho: m[0].length, regra, grupos: m };
      }
      regra.re.lastIndex = 0;
    }

    if (!melhor) {
      pecas.push({ tipo: "texto", valor: restante });
      break;
    }

    if (melhor.inicio > 0) {
      pecas.push({ tipo: "texto", valor: restante.slice(0, melhor.inicio) });
    }
    const { regra, grupos } = melhor;
    if (regra.tipo === "forte") {
      pecas.push({ tipo: "forte", valor: grupos[1] });
    } else {
      const slug = grupos[2];
      // Slug inexistente: vira texto, nunca link quebrado.
      if (slugs.has(slug)) {
        pecas.push({ tipo: "link", rotulo: grupos[1], slug });
      } else {
        pecas.push({ tipo: "texto", valor: grupos[0] });
      }
    }
    restante = restante.slice(melhor.inicio + melhor.tamanho);
  }

  return pecas;
}

export default function ArticleBody({
  body,
  slugs,
}: {
  body: string;
  /** Slugs publicados: qualquer coisa fora daqui não vira link. */
  slugs: Set<string>;
}) {
  const paragrafos = body.split(/\n{2,}/).filter((p) => p.trim().length > 0);

  return (
    <>
      {paragrafos.map((paragrafo, indice) => (
        <p key={indice} className="mt-4 leading-relaxed">
          {dividir(paragrafo, slugs).map((peca, i) => {
            if (peca.tipo === "forte") {
              return <strong key={i} className="text-parch-100">{peca.valor}</strong>;
            }
            if (peca.tipo === "link") {
              return (
                <Link key={i} href={`/artigos/${peca.slug}`} className="link-underline">
                  {peca.rotulo}
                </Link>
              );
            }
            return <Fragment key={i}>{peca.valor}</Fragment>;
          })}
        </p>
      ))}
    </>
  );
}
