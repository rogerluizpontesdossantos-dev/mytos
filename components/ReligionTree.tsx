"use client";

/**
 * Árvore das Religiões e Culturas — visualização interativa.
 *
 * A vista principal é uma ÁRVORE: raízes em baixo, tronco, galhos principais,
 * ramificações e, nas pontas, as tradições e religiões. Só desenham galho as
 * relações que expressam continuidade (`lineage`) ou ancestralidade comum
 * (`shared_ancestry`). Influência, contacto e sincretismo NUNCA desenham
 * descendência: aparecem como ligações laterais quando um nó é selecionado.
 *
 * Mobile: a árvore passa a ser uma sequência vertical por níveis, com famílias
 * colapsáveis. Nenhuma vista produz scroll horizontal.
 *
 * Acessibilidade: os nós são botões reais com `aria-pressed`, o painel de
 * detalhe tem `aria-live`, e a árvore SVG expõe uma lista de nós equivalente
 * para leitores de ecrã.
 */

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CONFIDENCE_DESCRIPTIONS,
  CONFIDENCE_LABELS,
  CONFIDENCE_LEVELS,
  RELATION_TYPE_DESCRIPTIONS,
  RELATION_TYPE_LABELS,
  type ConfidenceLevel,
  type RelationType,
  type TraditionNode,
  type TraditionRelation,
} from "@/lib/religion-tree";
import {
  buildFamilyGroups,
  buildTreeLayout,
  idsGenealogicos,
} from "@/lib/religion-tree-layout";
import { getArticleBySlug } from "@/lib/content/articles";

/** Cores por tipo de relação, legíveis sobre o fundo escuro do portal. */
const TYPE_COLORS: Record<RelationType, string> = {
  lineage: "#c9a227",
  influence: "#b8863b",
  shared_ancestry: "#7f9a86",
  syncretism: "#8a9a5b",
  contact: "#a08a63",
  parallel: "#6f6b8f",
  contemporary: "#8d8f7a",
  unknown: "#6b6b6b",
};

/** Marcadores por nível de confiança. Sem estrelas e sem notas numéricas. */
const CONFIDENCE_MARKER: Record<ConfidenceLevel, string> = {
  documented: "🟢",
  supported: "🟡",
  debated: "🟠",
  speculative: "🔴",
  unknown: "⚪",
};

/** Tipos selecionáveis no filtro. */
const TIPOS = ["todos", ...(Object.keys(TYPE_COLORS) as RelationType[])] as const;

/** Símbolos textuais da legenda, usados também nas ligações laterais. */
const SIMBOLOS: Record<RelationType, string> = {
  lineage: "🌳",
  shared_ancestry: "↳",
  influence: "→",
  syncretism: "⇄",
  contact: "↔",
  parallel: "≈",
  contemporary: "‖",
  unknown: "⋯",
};

/**
 * Posições em pixels. Raízes ficam em baixo: quanto maior o nível, mais
 * arriba. As curvas orgânicas nascem deste crescimento vertical.
 *
 * A largura por nível é derivada do maior nível: com 60+ nós, colunas mais
 * estreitas evitam sobrepor rótulos e encolhem o scroll horizontal.
 */
function posicoes(
  itens: { no: { id: string; nivel: number; indice: number } }[],
  totalNiveis: number,
) {
  const porNivel = new Map<number, number>();
  for (const p of itens) {
    porNivel.set(p.no.nivel, (porNivel.get(p.no.nivel) ?? 0) + 1);
  }
  const maiorNivel = Math.max(1, ...porNivel.values());
  // Rótulos precisam de ~130px para caber; abaixo disso sobrepõem-se.
  const larguraNivel = Math.max(130, Math.min(230, 9400 / maiorNivel));
  const alturaNivel = 110;
  const margemTopo = 40;
  const x = new Map<string, { x: number; y: number }>();
  for (const p of itens) {
    x.set(p.no.id, {
      x: margemTopo + p.no.indice * larguraNivel,
      y:
        margemTopo +
        (totalNiveis - 1 - p.no.nivel) * alturaNivel +
        (p.no.indice % 2) * 12,
    });
  }
  return { x, y: x };
}

/** Classe dos botões de filtro, derivada do estado ativo. */
function botao(ativo: boolean): string {
  return ativo
    ? "rounded-full border border-gold-400 bg-gold-500/15 px-3 py-1 text-sm text-gold-200 transition-colors"
    : "rounded-full border border-gold-500/25 px-3 py-1 text-sm text-parch-300 transition-colors hover:bg-gold-500/10";
}

interface TreeProps {
  nodes: TraditionNode[];
  relations: TraditionRelation[];
  families: string[];
}

export default function ReligionTree({
  nodes,
  relations,
  families,
}: TreeProps) {
  const [selecionado, setSelecionado] = useState<string | null>(null);
  const [familia, setFamilia] = useState<string | null>(null);
  const [tipo, setTipo] = useState<RelationType | "todos">("todos");
  const [visao, setVisao] = useState<"simples" | "completa">("simples");

  const nosVisiveis = useMemo(
    () => (familia ? nodes.filter((n) => n.family === familia) : nodes),
    [nodes, familia],
  );

  const relacoesVisiveis = useMemo(() => {
    const ids = new Set(nosVisiveis.map((n) => n.id));
    return relations.filter(
      (r) =>
        ids.has(r.from) && ids.has(r.to) && (tipo === "todos" || r.type === tipo),
    );
  }, [relations, nosVisiveis, tipo]);

  const node = nodes.find((n) => n.id === selecionado) ?? null;

  const ligacoesDoNo = useMemo(
    () =>
      selecionado
        ? relacoesVisiveis.filter(
            (r) => r.from === selecionado || r.to === selecionado,
          )
        : [],
    [relacoesVisiveis, selecionado],
  );

  const nome = (id: string) => nodes.find((n) => n.id === id)?.name ?? id;

  /** Tipos distintos das ligações visíveis de um nó. */
  function tiposDoNo(id: string): RelationType[] {
    return Array.from(
      new Set(
        relacoesVisiveis
          .filter((r) => r.from === id || r.to === id)
          .map((r) => r.type),
      ),
    );
  }

  /**
   * Árvore calculada a partir do filtro de família. Só `lineage` e
   * `shared_ancestry` desenham galho. Na visão "simples" entram apenas as
   * tradições que participam numa linhagem; na "completa" entram todas.
   */
  const arvore = useMemo(() => {
    const layout = buildTreeLayout(
      nosVisiveis.map((n) => ({ id: n.id })),
      relacoesVisiveis,
    );
    const porId = new Map(nosVisiveis.map((n) => [n.id, n]));
    const usados = new Set(
      layout.edges.flatMap((e) => [e.from, e.to]),
    );
    const itens = layout.nodes
      .filter((p) => p.virtual || usados.has(p.id) || visao === "completa")
      .map((p) => ({
        no: {
          id: p.id,
          virtual: p.virtual,
          nivel: p.depth,
          // Reindexado por nível: o filtro pode remover nós e deixar lacunas
          // que, somadas em pixel, achatariam a árvore num scroll enorme.
          indice: 0,
          name: porId.get(p.id)?.name ?? p.id,
          period: porId.get(p.id)?.period ?? "ancestralidade comum",
          region: porId.get(p.id)?.region ?? "",
        },
      }));
    const proximoPorNivel = new Map<number, number>();
    for (const it of itens) {
      const i = proximoPorNivel.get(it.no.nivel) ?? 0;
      it.no.indice = i;
      proximoPorNivel.set(it.no.nivel, i + 1);
    }
    return { itens, edges: layout.edges };
  }, [nosVisiveis, relacoesVisiveis, visao]);

  /** Níveis presentes, do mais baixo (raízes) ao mais alto. */
  const linhas = useMemo(() => {
    const niveis = [...new Set(arvore.itens.map((p) => p.no.nivel))].sort(
      (a, b) => a - b,
    );
    return niveis.map((n) => ({ nivel: n }));
  }, [arvore]);

  /** Curvas orgânicas entre pai e filho. */
  const galhos = useMemo(() => {
    const { x, y } = posicoes(arvore.itens, linhas.length);
    return arvore.edges
      .map((e) => {
        const a = x.get(e.from);
        const b = x.get(e.to);
        if (a === undefined || b === undefined) return null;
        const p0 = a;
        const p1 = b;
        const meio = (p0.y + p1.y) / 2;
        return {
          from: e.from,
          to: e.to,
          kind: e.kind,
          d: `M ${p0.x} ${p0.y} C ${p0.x} ${meio}, ${p1.x} ${meio}, ${p1.x} ${p1.y}`,
        };
      })
      .filter((g): g is NonNullable<typeof g> => g !== null);
  }, [arvore, linhas.length]);

  /** Ligações que não desenham galho, para o nó selecionado. */
  const ligacoesLaterais = useMemo(() => {
    if (!selecionado) return [];
    return relacoesVisiveis.filter(
      (r) =>
        (r.from === selecionado || r.to === selecionado) &&
        r.type !== "lineage" &&
        r.type !== "shared_ancestry",
    );
  }, [relacoesVisiveis, selecionado]);

  const nosArvore = useMemo(() => {
    const { x, y } = posicoes(arvore.itens, linhas.length);
    return arvore.itens.map((p) => ({ ...p, x: x.get(p.no.id)!.x, y: x.get(p.no.id)!.y }));
  }, [arvore, linhas.length]);

  const svgLargura = Math.max(560, ...nosArvore.map((p) => p.x + 260));
  const svgAltura = Math.max(320, ...nosArvore.map((p) => p.y + 40));

  /**
   * Quantas tradições têm base documental para um galho. As restantes não
   * desaparecem: são apresentadas como agrupamento de família, que é
   * organização visual e nunca descendência.
   */
  const genealogicos = useMemo(
    () => idsGenealogicos(nosVisiveis, relacoesVisiveis),
    [nosVisiveis, relacoesVisiveis],
  );

  const grupos = useMemo(
    () => buildFamilyGroups(nosVisiveis, relacoesVisiveis),
    [nosVisiveis, relacoesVisiveis],
  );

  return (
    <div>
      <div className="rounded-2xl border border-gold-500/15 p-5">
        <h2 className="text-lg">Como ler esta árvore</h2>
        <p className="mt-3 text-parch-300">
          As raízes e o tronco mostram continuidade e ancestralidade comum. Os
          galhos mostram descendência sustentada por fontes. Tudo o resto
          aparece como ligação lateral, porque influência não é descendência.
        </p>
        <ul className="mt-4 space-y-2 text-sm text-parch-200">
          <li>
            <span aria-hidden="true">🌳</span> Linhagem — descendência ou
            continuidade histórica documentada.
          </li>
          <li>
            <span aria-hidden="true">↳</span> Ancestralidade compartilhada —
            duas tradições com origem comum, nenhuma deriva da outra.
          </li>
          <li>
            <span aria-hidden="true">▢</span> Agrupamento de família —_quadro
            tracejado_: apenas organização visual, sem descendência.
          </li>
          <li>
            <span aria-hidden="true">→</span> Influência — uma tradição mudou
            por contato com a outra.
          </li>
          <li>
            <span aria-hidden="true">↔</span> Contacto — coexistência com troca,
            sem influência demonstrada.
          </li>
          <li>
            <span aria-hidden="true">⇄</span> Sincretismo — fusão de duas
            tradições numa terceira.
          </li>
          <li>
            <span aria-hidden="true">⋯</span> Relação desconhecida — lacuna de
            evidência, não ausência de relação.
          </li>
        </ul>
        <p className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 p-3 text-sm text-parch-100">
          Galhos genealógicos representam continuidade ou ancestralidade
          sustentada pelas fontes. Agrupamentos de família servem apenas para
          organização visual e não significam descendência.
        </p>
        <p className="mt-3 text-sm text-parch-300">
          Esta árvore representa relações históricas sustentadas por fontes.
          Onde a evidência é insuficiente, a relação é marcada como debatida ou
          desconhecida. Semelhança de símbolos, mitos ou deuses não cria
          descendência.
        </p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {(Object.keys(TYPE_COLORS) as RelationType[]).map((t) => (
            <div key={t} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: TYPE_COLORS[t] }}
              />
              <div>
                <dt className="text-parch-100">{RELATION_TYPE_LABELS[t]}</dt>
                <dd className="text-sm text-parch-300">
                  {RELATION_TYPE_DESCRIPTIONS[t]}
                </dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="mt-6 border-t border-gold-500/15 pt-5">
          <h3 className="text-base">Níveis de confiança</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {CONFIDENCE_LEVELS.map((c) => (
              <li key={c} className="text-sm text-parch-300">
                <span aria-hidden="true">{CONFIDENCE_MARKER[c]}</span>{" "}
                <strong className="text-parch-100">{CONFIDENCE_LABELS[c]}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-4">
        <div>
          <h2 className="text-base text-parch-300">Filtrar por família</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFamilia(null)}
              aria-pressed={familia === null}
              className={botao(familia === null)}
            >
              Todas
            </button>
            {families.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFamilia(f)}
                aria-pressed={familia === f}
                className={botao(familia === f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-base text-parch-300">
            Filtrar por tipo de relação
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {TIPOS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTipo(t)}
                aria-pressed={tipo === t}
                className={botao(tipo === t)}
              >
                {t === "todos" ? "Todas" : RELATION_TYPE_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- ÁRVORE ---------------- */}
      <div className="mt-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-xl">A árvore</h2>
            <p className="mt-2 text-sm text-parch-300">
              Raízes em baixo, tronco, galhos principais e ramificações. Só
              desenham galho a linhagem e a ancestralidade compartilhada. As
              demais relações aparecem como ligações laterais quando escolhe um
              nó, e nunca como descendência.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setVisao(v => v === "completa" ? "simples" : "completa")}
              aria-pressed={visao === "completa"}
              className={botao(visao === "completa")}
            >
              {visao === "completa" ? "Simplificar árvore" : "Mostrar árvore completa"}
            </button>
            <button
              type="button"
              onClick={() => setSelecionado(null)}
              className="rounded-full border border-gold-500/25 px-3 py-1 text-sm text-parch-300 transition-colors hover:bg-gold-500/10"
            >
              Repor vista
            </button>
          </div>
        </div>
{/* DESKTOP: tronco, galhos e ramificações em SVG */}
        {galhos.length > 0 && (
        <div className="mt-5 hidden lg:block">
          <div className="overflow-x-auto rounded-2xl border border-gold-500/15 bg-[#0c0e13] p-4">
            <svg
              width={svgLargura}
              height={svgAltura}
              viewBox={`0 0 ${svgLargura} ${svgAltura}`}
              role="group"
              aria-label={`Árvore das tradições: ${nosArvore.length} nós em ${linhas.length} níveis`}
            >
              <g fill="none" strokeLinecap="round">
                {galhos.map((g) => (
                  <path
                    key={`${g.from}-${g.to}`}
                    d={g.d}
                    stroke={g.kind === "lineage" ? "#c9a227" : "#7f9a86"}
                    strokeWidth={g.kind === "lineage" ? 2.5 : 1.8}
                    strokeDasharray={g.kind === "lineage" ? undefined : "5 5"}
                    opacity={g.kind === "lineage" ? 0.85 : 0.7}
                  />
                ))}
              </g>
              {nosArvore.map((p) => {
                const ativo = selecionado === p.no.id;
                return (
                  <g key={p.no.id} transform={`translate(${p.x}, ${p.y})`}>
                    <circle
                      r={ativo ? 8 : p.no.virtual ? 5 : 4}
                      fill={
                        ativo
                          ? "#e8c96b"
                          : p.no.virtual
                            ? "#7f9a86"
                            : "#c9a227"
                      }
                    />
                    <text
                      x={p.no.virtual ? 0 : 10}
                      y={-2}
                      textAnchor={p.no.virtual ? "middle" : "start"}
                      className={ativo ? "fill-parch-100 text-[13px]" : "fill-parch-200 text-[12px]"}
                    >
                      {p.no.virtual ? "ancestral comum" : p.no.name}
                    </text>
                    {!p.no.virtual && (
                      <text x={10} y={12} className="fill-parch-300 text-[10px]">
                        {p.no.period}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
          <p className="mt-2 text-xs text-parch-300">
            Cada nó da árvore é também um botão na lista abaixo, com todo o
            detalhe e as ligações.
          </p>
        </div>
        )}

        {galhos.length === 0 && (
          <p className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 p-4 text-sm text-parch-200">
            Este filtro não é uma linhagem nem uma ancestralidade comum, por isso
            não desenha galho: influência, contacto, sincretismo,
            contemporaneidade ou relação desconhecida nunca aparecem como
            descendência. Escolha uma tradição na lista abaixo para ver estas
            ligações.
          </p>
        )}

        {/* MOBILE: mesma árvore em sequência vertical, sem scroll horizontal */}
        {linhas.length > 0 && (
        <div className="mt-5 lg:hidden">
          <p className="text-sm text-parch-300">
            De cima para baixo: as tradições mais derivadas, até as raízes.
            Toque para abrir o detalhe.
          </p>
          <ol className="mt-4 space-y-4">
            {[...linhas].reverse().map((l) => (
              <li key={l.nivel}>
                <h3 className="text-sm uppercase tracking-wide text-parch-300">
                  {l.nivel === Math.min(...linhas.map((x) => x.nivel))
                    ? "Raízes e bases"
                    : `Nível ${l.nivel}`}
                </h3>
                <ul className="mt-2 space-y-2 border-l-2 border-gold-500/25 pl-3">
                  {nosArvore
                    .filter((p) => p.no.nivel === l.nivel && !p.no.virtual)
                    .map((p) => (
                      <li key={p.no.id}>
                        <button
                          type="button"
                          onClick={() => setSelecionado(p.no.id)}
                          aria-pressed={selecionado === p.no.id}
                          className={`w-full rounded-xl border px-4 py-3 text-left transition-colors ${
                            selecionado === p.no.id
                              ? "border-gold-400 bg-gold-500/10"
                              : "border-gold-500/15"
                          }`}
                        >
                          <span className="block text-parch-100">{p.no.name}</span>
                          <span className="mt-0.5 block text-xs text-parch-300">
                            {p.no.period} · {p.no.region}
                          </span>
                        </button>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
        )}

        {/* Agrupamentos de família: clusters, NUNCA galhos. */}
        {grupos.length > 0 && (
          <section className="mt-10">
            <h3 className="text-lg">Agrupamentos de família</h3>
            <p className="mt-2 max-w-3xl text-sm text-parch-300">
              Estes quadros existem para organizar a leitura, não para afirmar
              origem. Um bloco reúne tradições que o MYTOS classifica na mesma
              família cultural; as linhas que as unem são apenas as ligações já
              registadas, com o respetivo tipo. Membros de um bloco sem linha
              entre si não são parentes: são apenas tradições do mesmo conjunto
              de estudo.
            </p>

            <ul className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {grupos.map((g) => (
                <li
                  key={g.family}
                  className="rounded-2xl border border-dashed border-gold-500/30 bg-[#0c0e13]/60 p-4"
                >
                  <p className="flex items-baseline justify-between gap-2">
                    <span className="text-parch-100">{g.family}</span>
                    <span className="text-xs text-parch-300">
                      {g.membros.length} tradições
                    </span>
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {g.membros.map((m) => {
                      const n = nodes.find((x) => x.id === m.id);
                      const geneal = genealogicos.has(m.id);
                      return (
                        <li key={m.id}>
                          <button
                            type="button"
                            onClick={() => setSelecionado(m.id)}
                            aria-pressed={selecionado === m.id}
                            className={`flex w-full items-baseline gap-2 rounded-lg border px-2 py-1 text-left text-sm transition-colors ${
                              selecionado === m.id
                                ? "border-gold-400 bg-gold-500/10 text-parch-100"
                                : "border-transparent text-parch-200 hover:border-gold-500/25"
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              title={
                                geneal
                                  ? "com linhagem documentada"
                                  : "sem linhagem documentada"
                              }
                              className={geneal ? "text-gold-300" : "text-parch-300"}
                            >
                              {geneal ? "🌳" : "•"}
                            </span>
                            <span className="flex-1">{m.name}</span>
                            <span className="text-xs text-parch-300">
                              {n?.period ?? ""}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 text-xs text-parch-300">
                    {g.comLinhagem > 0
                      ? `${g.comLinhagem} ligação(ões) de linhagem dentro do grupo.`
                      : "Sem linhagem documentada entre os membros."}
                    {g.comOutras > 0 &&
                      ` ${g.comOutras} ligação(ões) de outro tipo (influência, contacto, sincretismo…).`}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Nós como botões reais: teclado, Enter, aria-pressed, para leitores de ecrã */}
        <div className="mt-8">
          <h3 className="text-base text-parch-300">
            Todas as tradições no filtro ({nosVisiveis.length})
          </h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {nosVisiveis.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => setSelecionado(n.id)}
                  aria-pressed={selecionado === n.id}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-sm transition-colors ${
                    selecionado === n.id
                      ? "border-gold-400 bg-gold-500/10 text-parch-100"
                      : "border-gold-500/15 text-parch-200 hover:border-gold-400/40"
                  }`}
                >
                  <span className="block">{n.name}</span>
                  <span className="mt-0.5 block text-xs text-parch-300">
                    {n.family} · {n.period}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Ligações laterais: nunca desenham descendência. */}
        {node && ligacoesLaterais.length > 0 && (
          <section className="mt-6 rounded-2xl border border-gold-500/15 p-5">
            <h3 className="text-base">
              Ligações laterais de {node.name} — não são descendência
            </h3>
            <p className="mt-2 text-sm text-parch-300">
              Estas relações aparecem aqui, e não como galho, porque não são
              linhagem. Influence não descendência, mesmo quando a seta aponta
              para a tradição mais recente.
            </p>
            <ul className="mt-3 space-y-2">
              {ligacoesLaterais.map((r) => (
                <li key={r.id} className="text-sm text-parch-200">
                  <span aria-hidden="true" className="mr-2 text-gold-300">
                    {SIMBOLOS[r.type]}
                  </span>
                  {r.from === node.id ? `→ ${nome(r.to)}` : `${nome(r.from)} ←`}
                  <span className="ml-2 text-parch-300">
                    {RELATION_TYPE_LABELS[r.type]}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div aria-live="polite" className="mt-8">
        {node ? (
          <section className="rounded-2xl border border-gold-500/20 p-6">
            <h2 className="text-2xl">{node.name}</h2>
            <p className="mt-2 text-sm text-parch-300">
              {node.period} · {node.region}
            </p>
            <p className="mt-4 text-parch-200">{node.description}</p>

            {node.relatedArticles && node.relatedArticles.length > 0 && (
              <div className="mt-5">
                <h3 className="text-base">No MYTOS</h3>
                <ul className="mt-2 space-y-1">
                  {node.relatedArticles.map((slug) => {
                    const art = getArticleBySlug(slug);
                    if (!art) return null;
                    return (
                      <li key={slug}>
                        <Link
                          className="link-underline text-gold-200"
                          href={`/artigos/${slug}`}
                        >
                          {art.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            <h3 className="mt-6 text-base">
              Relações com esta tradição ({ligacoesDoNo.length})
            </h3>
            {ligacoesDoNo.length === 0 && (
              <p className="mt-2 text-sm text-parch-300">
                Não há relação registada neste filtro. Uma ausência aqui é uma
                lacuna de dados, e não uma afirmação de que as tradições não têm
                nada em comum.
              </p>
            )}
            <ul className="mt-3 space-y-4">
              {ligacoesDoNo.map((r) => (
                <li key={r.id} className="rounded-xl border border-gold-500/15 p-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: TYPE_COLORS[r.type] }}
                    />
                    <span className="text-parch-300">
                      {r.from === node.id ? `→ ${nome(r.to)}` : `${nome(r.from)} →`}
                    </span>
                    <span className="text-gold-200">
                      {RELATION_TYPE_LABELS[r.type]}
                    </span>
                    <span>
                      <span aria-hidden="true">
                        {CONFIDENCE_MARKER[r.confidence]}
                      </span>{" "}
                      {CONFIDENCE_LABELS[r.confidence]}
                    </span>
                  </div>
                  <p className="mt-2 text-parch-100">{r.summary}</p>
                  <p className="mt-2 text-sm text-parch-300">
                    <strong className="text-parch-200">Período:</strong>{" "}
                    {r.period}
                  </p>
                  <p className="mt-1 text-sm text-parch-300">
                    <strong className="text-parch-200">Evidência:</strong>{" "}
                    {r.evidence}
                  </p>
                  <p className="mt-1 text-sm text-parch-300">
                    <strong className="text-parch-200">Limite:</strong>{" "}
                    {r.uncertainty}
                  </p>
                  <p className="mt-2 text-xs text-parch-300">
                    <strong>{CONFIDENCE_LABELS[r.confidence]}:</strong>{" "}
                    {CONFIDENCE_DESCRIPTIONS[r.confidence]}
                  </p>
                  {r.sources.length > 0 && (
                    <ul className="mt-2 space-y-1 text-xs text-parch-300">
                      {r.sources.map((s) => (
                        <li key={s.title}>
                          {s.url ? (
                            <a
                              className="link-underline text-gold-200"
                              href={s.url}
                              rel="noopener noreferrer"
                              target="_blank"
                            >
                              {s.title}
                            </a>
                          ) : (
                            s.title
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="rounded-2xl border border-gold-500/15 p-6 text-parch-300">
            Escolha uma tradição para ver as relações documentadas, as influências
            debatidas e aquilo que ainda não sabemos.
          </p>
        )}
      </div>
    </div>
  );
}
