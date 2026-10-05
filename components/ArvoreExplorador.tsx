"use client";

/**
 * Explorador da Árvore — alterna entre a árvore de religiões e a camada de
 * mitologia, sem as misturar.
 *
 * As duas camadas têm LINGUAGENS DIFERENTES e é essencial que continuem
 * separadas: a árvore religiosa desenha galhos porque um galho descendente é
 * exactamente o que uma linhagem documentada significa; a camada de mitos não
 * desenha galhos porque ali quase nenhuma ligação é descendência.
 *
 * Este componente é só o comutador. A lógica de cada camada, os filtros, o
 * painel e a acessibilidade continuam nos seus próprios componentes, para que
 * a árvore religiosa não seja tocada por esta integração.
 */

import { useState } from "react";
import LoreTree from "@/components/LoreTree";
import ReligionTree from "@/components/ReligionTree";
import type { LoreEntity, LoreRelation } from "@/lib/mythology-lore";
import type {
  TraditionNode,
  TraditionRelation,
} from "@/lib/religion-tree";
import { TRADITION_FAMILIES } from "@/lib/religion-tree";

const MODOS = [
  {
    id: "religioes",
    rotulo: "Árvore principal",
    resumo: "As tradições em árvore, com galhos apenas onde há linhagem documentada.",
  },
  {
    id: "mitologia",
    rotulo: "Incluir mitologia",
    resumo: "Criaturas, representações, contos e versões, em colunas.",
  },
  {
    id: "tudo",
    rotulo: "Ver tudo",
    resumo: "As duas camadas, uma de cada vez, com a explicação em cada topo.",
  },
] as const;

export default function ArvoreExplorador({
  tradicoes,
  relacoesTradicoes,
  entidadesLore,
  relacoesLore,
}: {
  tradicoes: TraditionNode[];
  relacoesTradicoes: TraditionRelation[];
  entidadesLore: LoreEntity[];
  relacoesLore: LoreRelation[];
}) {
  const [modo, setModo] = useState<(typeof MODOS)[number]["id"]>("religioes");

  return (
    <div>
      <div className="rounded-2xl border border-gold-500/15 p-5">
        <h2 className="text-lg">O que quer explorar?</h2>
        <p className="mt-3 text-parch-300">
          Há duas camadas nesta página, e elas não se misturam. A árvore de
          religiões desenha galhos descendentes porque é isso que uma linhagem
          documentada significa. Os mitos, os contos e as criaturas são
          desenhados em colunas, porque um galho ali diria uma coisa falsa: que
          uma representação nasceu de outra.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {MODOS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setModo(m.id)}
              aria-pressed={modo === m.id}
              className={`rounded-full border px-4 py-2 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300 ${
                modo === m.id
                  ? "border-gold-400 bg-gold-500/15 text-parch-100"
                  : "border-gold-500/25 text-parch-300 hover:border-gold-400/50 hover:text-parch-100"
              }`}
            >
              {m.rotulo}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-parch-300" aria-live="polite">
          {MODOS.find((m) => m.id === modo)?.resumo}{" "}
          <span className="text-parch-300">
            ({tradicoes.length} tradições e {entidadesLore.length} elementos de
            mitologia disponíveis.)
          </span>
        </p>
      </div>

      <div className="mt-8">
        {modo !== "mitologia" && (
          <ReligionTree
            nodes={tradicoes}
            relations={relacoesTradicoes}
            families={TRADITION_FAMILIES}
          />
        )}
      </div>

      {modo !== "religioes" && (
        <div className={modo === "tudo" ? "mt-16 border-t border-gold-500/15 pt-12" : "mt-4"}>
          <LoreTree entities={entidadesLore} relations={relacoesLore} />
        </div>
      )}
    </div>
  );
}