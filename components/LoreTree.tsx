"use client";

/**
 * Camada de mitologia e folclore — criaturas, representações, contos e versões.
 *
 * ESTA NÃO É UMA ÁRVORE. A diferença é a decisão central desta integração.
 *
 * A árvore religiosa cresce de baixo para cima: raízes, tronco, galhos. Um
 * galho que desce lê-se como descendência, e na árvore religiosa isso é
 * exactamente o que um galho significa. Aqui seria uma mentira: a fada
 * vitoriana não nasceu da fada medieval, e o MYTOS diz isso com todas as letras.
 *
 * Por isso esta camada desenha COLUNAS — seres, representações, contos,
 * versões — ligadas por traços horizontais cujo estilo depende do tipo de
 * relação. Não há raiz, não há tronco, não há galho, e nenhuma ligação se
 * apresenta como descendência. Os quadros tracejados são agrupamentos de
 * leitura, nunca famílias genealógicas.
 *
 * Mobile: as colunas tornam-se uma sequência vertical por níveis, sem scroll
 * horizontal. Acessibilidade: cada nó é um botão real com `aria-pressed`, o
 * painel tem `aria-live`, e os padrões de traço distinguem os tipos mesmo sem
 * cor.
 */

import { useMemo, useState } from "react";
import {
  ENTITY_KIND_LABELS,
  LORE_CONFIDENCE_DESCRIPTIONS,
  LORE_CONFIDENCE_LABELS,
  LORE_CONFIDENCE_LEVELS,
  LORE_RELATION_DESCRIPTIONS,
  LORE_RELATION_LABELS,
  LORE_RELATION_TYPES,
  type LoreConfidence,
  type LoreEntity,
  type LoreRelation,
  type LoreRelationType,
} from "@/lib/mythology-lore";
import {
  COLUNAS,
  LORE_EDGE_STYLES,
  buildLoreLayout,
  idsLigados,
  porColuna,
} from "@/lib/lore-tree-layout";

/** Rótulos dos aspetos, para que o painel não mostre chaves cruas. */
const ASPECTOS_LABELS: Record<string, string> = {
  aparencia: "Aparência",
  comportamento: "Comportamento",
  tamanho: "Tamanho",
  poderes: "Poderes",
  relacaoComHumanos: "Relação com humanos",
  moralidade: "Moralidade",
  habitat: "Habitat",
  funcaoNarrativa: "Função narrativa",
};

/** Marcadores por nível de confiança, iguais aos da árvore religiosa. */
const CONFIDENCE_MARKER: Record<LoreConfidence, string> = {
  documented: "🟢",
  supported: "🟡",
  debated: "🟠",
  speculative: "🔴",
  unknown: "⚪",
};

/**
 * Como interpretar cada tipo. Redigido para thwartar a leitura errada: é a
 * secção que impede alguém de concluir que uma variação é uma linhagem.
 */
const COMO_INTERPRETAR: Record<LoreRelationType, string> = {
  lineage:
    "Isto DESENHA descendência: é uma das poucas relações em que uma coisa resulta de outra.",
  shared_ancestry:
    "As duas tradições partilham um antecedente comum. Nenhuma deriva directamente da outra.",
  influence:
    "Uma tradição mudou por influência da outra. Isso NÃO é descendência: as duas continuam a existir por si.",
  contact:
    "As duas tradições coexistiram e houve troca. A evidência não diz qual influenciou qual, e nenhuma nasceu da outra.",
  syncretism:
    "Duas tradições fundiram-se numa terceira. É um processo de mistura, não uma árvore de ancestrais.",
  parallelism:
    "SEMELHANÇA SEM ORIGEM COMUM. Os elementos comparam-se, mas nada indica que venham do mesmo antepassado. Podem ser tradições independentes.",
  cultural_variant:
    "VARIAÇÃO DE REPRESENTAÇÃO, NÃO LINHAGEM. Estas são formas diferentes de representar o mesmo nome ou conceito. A fada medieval não nasceu da fada vitoriana: são leituras diferentes do mesmo campo.",
  literary_adaptation:
    "ADAPTAÇÃO LITERÁRIA. Uma obra reescreve um motivo anterior. A seta indica a direção; o que existia antes da escrita é oral e nem sempre está registado.",
  earlier_version:
    "VERSÃO ANTERIOR DOCUMENTADA. É a versão mais antiga que conhecemos, não necessariamente a origem: o motivo pode ter circulado oralmente muito antes de ser escrito.",
  later_version:
    "VERSÃO POSTERIOR DOCUMENTADA. Representa um registo mais recente, não um «melhor» conto nem uma evolução natural.",
  thematic_similarity:
    "SEMELHANÇA TEMÁTICA, SEM TRANSMISSÃO DEMONSTRADA. Os motivos parecem-se; nenhuma fonte sustenta que um derive do outro.",
  appears_with:
    "COOCORRÊNCIA. O ser aparece com o conto ou a tradição. Dizer que aparecem juntos NÃO diz que um tenha nascido do outro.",
};

/** Tipos que nunca podem ler-se como descendência, por desenho. */
const TIPOS_NAO_GENETICOS = new Set<LoreRelationType>([
  "parallelism",
  "cultural_variant",
  "literary_adaptation",
  "thematic_similarity",
  "appears_with",
]);

/** Ordem de leitura dos filtros de tipo de ligação. */
const TIPOS_FILTRO: LoreRelationType[] = [
  "parallelism",
  "cultural_variant",
  "thematic_similarity",
  "literary_adaptation",
  "earlier_version",
  "later_version",
  "appears_with",
];

const botao = (activo: boolean) =>
  `rounded-full border px-3 py-1 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300 ${
    activo
      ? "border-gold-400 bg-gold-500/15 text-parch-100"
      : "border-gold-500/25 text-parch-300 hover:border-gold-400/50 hover:text-parch-100"
  }`;

export default function LoreTree({
  entities,
  relations,
}: {
  entities: LoreEntity[];
  relations: LoreRelation[];
}) {
  const [modo, setModo] = useState<"seres" | "contos" | "tudo">("tudo");
  const [tipos, setTipos] = useState<Set<LoreRelationType>>(
    () => new Set(LORE_RELATION_TYPES),
  );
  const [selecionado, setSelecionado] = useState<string | null>(null);

  /** Só entram as entidades que participam em alguma relação visível. */
  const ligaveis = useMemo(
    () => idsLigados(entities, relations, tipos as Set<string>),
    [entities, relations, tipos],
  );

  const noFiltro = useMemo(
    () =>
      entities.filter((e) => {
        if (modo === "seres") return e.kind === "criatura";
        if (modo === "contos") return e.kind === "conto" || e.kind === "versao";
        return true;
      }),
    [entities, modo],
  );

  /**
   * Sem filtro de tipo, mostra TODAS as entidades do modo — mesmo as que ainda
   * não têm nenhuma relação registada. Uma criatura sem ligação não deve
   * desaparecer: a sua ausência seria uma lacuna silenciosa, e o leitor não
   * teria como saber que ela existe.
   *
   * Com o filtro de tipo activo, só entram as entidades ligadas: aí a omissão é
   * informativa, porque o filtro está a dizer «mostra-me só isto».
   */
  const idsVisiveis = useMemo(() => {
    const filtrado = new Set(
      noFiltro.filter((e) => ligaveis.has(e.id)).map((e) => e.id),
    );
    if (tipos.size < LORE_RELATION_TYPES.length) return filtrado;
    return new Set(noFiltro.map((e) => e.id));
  }, [noFiltro, ligaveis, tipos]);

  const layout = useMemo(
    () => buildLoreLayout(noFiltro, relations, idsVisiveis),
    [noFiltro, relations, idsVisiveis],
  );

  const relacoesVisiveis = useMemo(
    () =>
      relations.filter(
        (r) => tipos.has(r.type) && idsVisiveis.has(r.from) && idsVisiveis.has(r.to),
      ),
    [relations, tipos, idsVisiveis],
  );

  const ligacoesDoNo = useMemo(
    () =>
      selecionado
        ? relacoesVisiveis.filter((r) => r.from === selecionado || r.to === selecionado)
        : [],
    [relacoesVisiveis, selecionado],
  );

  /** Quantas ligações tem o nó, sem filtro nenhum. Distingue lacuna de filtro. */
  const ligacoesDoNoSemFiltro = useMemo(
    () =>
      selecionado
        ? relations.filter(
            (r) => r.from === selecionado || r.to === selecionado,
          ).length
        : 0,
    [relations, selecionado],
  );

  const noSelecionado = entities.find((e) => e.id === selecionado) ?? null;
  const nome = (id: string) => entities.find((e) => e.id === id)?.name ?? id;

  function alternarTipo(t: LoreRelationType) {
    setTipos((atuais) => {
      const novo = new Set(atuais);
      if (novo.has(t)) novo.delete(t);
      else novo.add(t);
      return novo;
    });
  }

  return (
    <section aria-labelledby="lore-titulo">
      <div className="rounded-2xl border border-gold-500/15 p-5">
        <h2 id="lore-titulo" className="text-lg">
          Como ler esta camada
        </h2>
        <p className="mt-3 text-parch-300">
          Isto <strong className="text-parch-100">não</strong> é uma árvore. É
          um conjunto de colunas: seres, representações, contos e versões. Não há
          raízes nem galhos, porque um galho que desce lê-se como descendência — e
          quase nenhuma destas ligações é descendência. Uma fada medieval e uma
          fada de fantasia não estão uma abaixo da outra: são representações
          diferentes do mesmo campo.
        </p>
        <p className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 p-3 text-sm text-parch-100">
          Os quadros tracejados são agrupamentos de leitura, nunca famílias
          genealógicas. As linhas direccionais indicam sentido de derivação
          documental; as restantes são comparações, e cada uma diz o que não
          prova.
        </p>

        {/* Legenda: símbolo, estilo e descrição. Nunca só cor. */}
        <h3 className="mt-6 text-base">Tipos de ligação</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {LORE_RELATION_TYPES.map((t) => {
            const s = LORE_EDGE_STYLES[t];
            return (
              <li key={t} className="flex items-start gap-3">
                <svg
                  aria-hidden="true"
                  className="mt-2 shrink-0"
                  width="46"
                  height="14"
                  viewBox="0 0 46 14"
                >
                  <line
                    x1="2"
                    y1="7"
                    x2="44"
                    y2="7"
                    stroke={s.cor}
                    strokeWidth={s.espessura}
                    strokeDasharray={s.traco || undefined}
                    strokeLinecap="round"
                  />
                  {s.seta && (
                    <path d="M 44 7 L 37 3.5 L 37 10.5 Z" fill={s.cor} />
                  )}
                </svg>
                <div>
                  <p className="text-parch-100">
                    <span aria-hidden="true">{s.simbolo}</span>{" "}
                    {LORE_RELATION_LABELS[t]}
                  </p>
                  <p className="text-sm text-parch-300">
                    {LORE_RELATION_DESCRIPTIONS[t]}
                  </p>
                  <p className="mt-1 text-sm text-gold-200">
                    {COMO_INTERPRETAR[t]}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-gold-500/15 pt-5">
          <h3 className="text-base">Níveis de confiança</h3>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {LORE_CONFIDENCE_LEVELS.map((c) => (
              <li key={c} className="text-sm text-parch-300">
                <span aria-hidden="true">{CONFIDENCE_MARKER[c]}</span>{" "}
                <strong className="text-parch-100">
                  {LORE_CONFIDENCE_LABELS[c]}
                </strong>{" "}
                — {LORE_CONFIDENCE_DESCRIPTIONS[c]}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------------- FILTROS ---------------- */}
      <div className="mt-8 flex flex-col gap-5">
        <div>
          <h3 className="text-base text-parch-300">O que mostrar</h3>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                ["tudo", "Ver tudo"],
                ["seres", "Seres e criaturas"],
                ["contos", "Contos e versões"],
              ] as const
            ).map(([v, rotulo]) => (
              <button
                key={v}
                type="button"
                onClick={() => setModo(v)}
                aria-pressed={modo === v}
                className={botao(modo === v)}
              >
                {rotulo}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-base text-parch-300">
            Que tipos de ligação mostrar
          </h3>
          <p className="mt-1 text-sm text-parch-300">
            Podem ser combinados. Ao desligar um tipo, os elementos que só
            participavam em ligações desse tipo saem da vista: nada fica a
            flutuar sem relação.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TIPOS_FILTRO.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => alternarTipo(t)}
                aria-pressed={tipos.has(t)}
                className={botao(tipos.has(t))}
              >
                <span aria-hidden="true">{LORE_EDGE_STYLES[t].simbolo}</span>{" "}
                {LORE_RELATION_LABELS[t]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------------- COLUNAS (desktop) ---------------- */}
      <div className="mt-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h3 className="text-xl">As colunas</h3>
            <p className="mt-2 text-sm text-parch-300">
              Da esquerda para a direita: o ser, as suas representações, os
              contos em que aparece e as versões escritas conhecidas. As linhas
              atravessam colunas; nenhuma desce de uma coisa para outra como um
              descendente.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelecionado(null)}
            className="rounded-full border border-gold-500/25 px-3 py-1 text-sm text-parch-300 transition-colors hover:bg-gold-500/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300"
          >
            Limpar seleção
          </button>
        </div>

        {layout.nos.length === 0 && (
          <p className="mt-4 rounded-xl border border-gold-500/20 bg-gold-500/5 p-4 text-sm text-parch-200">
            Nenhum elemento corresponde a esta combinação de filtros. Uma vista
            vazia aqui é uma lacuna de dados ou um filtro demasiado restrito, e
            não uma afirmação de que nada existia.
          </p>
        )}

        {layout.nos.length > 0 && (
          <>
            {/* SVG grande com scroll horizontal próprio: a página nunca rola. */}
            <div className="mt-5 hidden overflow-x-auto lg:block">
              <svg
                role="img"
                aria-label={`Diagrama de ${layout.nos.length} elementos de mitologia e folclore, com ${relacoesVisiveis.length} ligações`}
                width={layout.largura}
                height={layout.altura}
                viewBox={`0 0 ${layout.largura} ${layout.altura}`}
                className="max-w-none"
              >
                <defs>
                  {LORE_RELATION_TYPES.map((t) => (
                    <marker
                      key={t}
                      id={`seta-${t}`}
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path
                        d="M 0 0 L 10 5 L 0 10 z"
                        fill={LORE_EDGE_STYLES[t].cor}
                      />
                    </marker>
                  ))}
                </defs>

                {COLUNAS.map((c, i) => {
                  const quantos = porColuna(layout.nos, i).length;
                  if (quantos === 0) return null;
                  return (
                    <g key={c.kind}>
                      <text
                        x={40 + i * (236 + 96) + 118}
                        y={44}
                        textAnchor="middle"
                        className="fill-parch-100 text-[15px] font-semibold"
                      >
                        {c.titulo}
                      </text>
                      <text
                        x={40 + i * (236 + 96) + 118}
                        y={64}
                        textAnchor="middle"
                        className="fill-parch-300 text-[12px]"
                      >
                        {quantos} {quantos === 1 ? "elemento" : "elementos"}
                      </text>
                    </g>
                  );
                })}

                {/* Clusters: tracejados, por família, dentro da coluna */}
                {layout.clusters.map((cl) => (
                  <g key={`${cl.coluna}-${cl.family}`}>
                    <rect
                      x={cl.x}
                      y={cl.y}
                      width={cl.largura}
                      height={cl.altura}
                      rx="18"
                      fill="none"
                      stroke="rgba(201,162,39,0.22)"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                    <text
                      x={cl.x + 14}
                      y={cl.y + 17}
                      className="fill-parch-300 text-[11px]"
                    >
                      {cl.family}
                    </text>
                  </g>
                ))}

                {/* Ligações */}
                {layout.arestas
                  .filter((a) => relacoesVisiveis.some((r) => r.id === a.id))
                  .map((a) => {
                    const s = LORE_EDGE_STYLES[a.type];
                    const r = relacoesVisiveis.find((x) => x.id === a.id)!;
                    const destacado =
                      selecionado === a.from || selecionado === a.to;
                    return (
                      <g key={a.id}>
                        <path
                          d={a.caminho}
                          fill="none"
                          stroke={s.cor}
                          strokeWidth={
                            destacado ? s.espessura + 1.5 : s.espessura
                          }
                          strokeDasharray={s.traco || undefined}
                          strokeOpacity={
                            selecionado && !destacado ? 0.18 : 0.85
                          }
                          markerEnd={s.seta ? `url(#seta-${a.type})` : undefined}
                          strokeLinecap="round"
                        />
                        {/* Alvo generoso: a linha também é clicável. */}
                        <path
                          d={a.caminho}
                          fill="none"
                          stroke="transparent"
                          strokeWidth="16"
                          className="cursor-pointer"
                          onClick={() => setSelecionado(r.from)}
                        >
                          <title>
                            {nome(r.from)} → {nome(r.to)}:{" "}
                            {LORE_RELATION_LABELS[r.type]}
                          </title>
                        </path>
                      </g>
                    );
                  })}

                {/* Nós */}
                {layout.nos.map((n) => {
                  const activo = selecionado === n.id;
                  const naoGenealogico = ligacoesDoNo.some(
                    (r) =>
                      TIPOS_NAO_GENETICOS.has(r.type) &&
                      (r.from === n.id || r.to === n.id),
                  );
                  return (
                    <g key={n.id}>
                      <rect
                        x={n.x}
                        y={n.y}
                        width={n.largura}
                        height={n.altura}
                        rx="14"
                        fill={
                          activo ? "rgba(201,162,39,0.12)" : "rgba(12,14,19,0.9)"
                        }
                        stroke={activo ? "#c9a227" : "rgba(201,162,39,0.28)"}
                        strokeWidth={activo ? 2 : 1}
                        strokeDasharray={
                          n.kind === "representacao" ? "5 3" : undefined
                        }
                      />
                      <text
                        x={n.x + 14}
                        y={n.y + 26}
                        className="fill-parch-100 text-[13px] font-semibold"
                      >
                        {n.name.length > 28 ? `${n.name.slice(0, 27)}…` : n.name}
                      </text>
                      <text
                        x={n.x + 14}
                        y={n.y + 45}
                        className="fill-parch-300 text-[11px]"
                      >
                        {ENTITY_KIND_LABELS[n.kind]}
                      </text>
                      <text
                        x={n.x + 14}
                        y={n.y + 62}
                        className="fill-parch-300 text-[10px]"
                      >
                        {n.region.length > 34
                          ? `${n.region.slice(0, 33)}…`
                          : n.region}
                      </text>
                      {naoGenealogico && (
                        <text
                          x={n.x + n.largura - 12}
                          y={n.y + 26}
                          textAnchor="end"
                          className="fill-gold-200 text-[13px]"
                        >
                          ≠
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* MOBILE: as colunas tornam-se níveis verticais, sem scroll */}
            <div className="mt-5 lg:hidden">
              {COLUNAS.map((c, i) => {
                const itens = porColuna(layout.nos, i);
                if (itens.length === 0) return null;
                return (
                  <div key={c.kind} className="mt-6">
                    <h4 className="text-sm uppercase tracking-wide text-parch-300">
                      {c.titulo} ({itens.length})
                    </h4>
                    <p className="mt-1 text-sm text-parch-300">{c.descricao}</p>
                    <ul className="mt-3 space-y-2 border-l-2 border-gold-500/25 pl-3">
                      {itens.map((n) => (
                        <li key={n.id}>
                          <button
                            type="button"
                            onClick={() => setSelecionado(n.id)}
                            aria-pressed={selecionado === n.id}
                            className={`w-full rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300 ${
                              selecionado === n.id
                                ? "border-gold-400 bg-gold-500/10"
                                : "border-gold-500/15"
                            }`}
                          >
                            <span className="block text-parch-100">{n.name}</span>
                            <span className="mt-0.5 block text-xs text-parch-300">
                              {ENTITY_KIND_LABELS[n.kind]} · {n.region} · {n.period}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* ---------------- PAINEL DE DETALHE ---------------- */}
      <div className="mt-12" aria-live="polite">
        {noSelecionado && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl">{noSelecionado.name}</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <div>
                  <dt className="text-parch-300">Tipo</dt>
                  <dd className="text-parch-100">
                    {ENTITY_KIND_LABELS[noSelecionado.kind]}
                  </dd>
                </div>
                <div>
                  <dt className="text-parch-300">Região ou tradição</dt>
                  <dd className="text-parch-100">{noSelecionado.region}</dd>
                </div>
                <div>
                  <dt className="text-parch-300">Período</dt>
                  <dd className="text-parch-100">{noSelecionado.period}</dd>
                </div>
                <div>
                  <dt className="text-parch-300">Grupo</dt>
                  <dd className="text-parch-100">{noSelecionado.family}</dd>
                </div>
              </dl>
              <p className="mt-4 text-parch-100">{noSelecionado.description}</p>

              {noSelecionado.aspects && (
                <dl className="mt-6 space-y-3">
                  {Object.entries(noSelecionado.aspects).map(([chave, valor]) => (
                    <div key={chave}>
                      <dt className="text-sm text-parch-300">
                        {ASPECTOS_LABELS[chave] ?? chave}
                      </dt>
                      <dd className="text-parch-100">{valor}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div>
              <h4 className="text-lg">Relações ({ligacoesDoNo.length})</h4>
              {ligacoesDoNo.length === 0 && (
                <p className="mt-2 text-sm text-parch-300">
                  {ligacoesDoNoSemFiltro === 0 ? (
                    <>
                      <strong className="text-parch-100">
                        Este elemento ainda não tem nenhuma relação registada.
                      </strong>{" "}
                      É uma lacuna de dados, não uma afirmação de que este ser
                      não tem nada a ver com os restantes. Nenhuma fonte
                      consultada sustenta já uma ligação, e não inventámos
                      nenhuma para preencher o espaço.
                    </>
                  ) : (
                    <>
                      Nenhuma relação deste tipo passa o filtro actual. Sem
                      filtro, este elemento tem {ligacoesDoNoSemFiltro}{" "}
                      relação(ões) registada(s).
                    </>
                  )}
                </p>
              )}
              <ul className="mt-3 space-y-4">
                {ligacoesDoNo.map((r) => {
                  const s = LORE_EDGE_STYLES[r.type];
                  return (
                    <li key={r.id} className="rounded-xl border border-gold-500/15 p-4">
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        <svg aria-hidden="true" width="34" height="12" viewBox="0 0 34 12">
                          <line
                            x1="1"
                            y1="6"
                            x2="33"
                            y2="6"
                            stroke={s.cor}
                            strokeWidth={s.espessura}
                            strokeDasharray={s.traco || undefined}
                            strokeLinecap="round"
                          />
                          {s.seta && (
                            <path d="M 33 6 L 27 3 L 27 9 Z" fill={s.cor} />
                          )}
                        </svg>
                        <button
                          type="button"
                          onClick={() =>
                            setSelecionado(
                              r.from === noSelecionado.id ? r.to : r.from,
                            )
                          }
                          className="link-underline text-parch-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-300"
                        >
                          {r.from === noSelecionado.id
                            ? `→ ${nome(r.to)}`
                            : `${nome(r.from)} →`}
                        </button>
                        <span className="text-gold-200">
                          {LORE_RELATION_LABELS[r.type]}
                        </span>
                        <span className="text-parch-300">
                          <span aria-hidden="true">
                            {CONFIDENCE_MARKER[r.confidence]}
                          </span>{" "}
                          {LORE_CONFIDENCE_LABELS[r.confidence]}
                        </span>
                      </div>

                      {/* A secção que impede a leitura errada. */}
                      <p className="mt-3 rounded-lg border border-gold-500/25 bg-gold-500/5 p-3 text-sm text-parch-100">
                        <strong className="text-gold-200">
                          Como interpretar esta ligação:
                        </strong>{" "}
                        {COMO_INTERPRETAR[r.type]}
                      </p>

                      <p className="mt-3 text-parch-100">{r.summary}</p>
                      <p className="mt-2 text-sm text-parch-300">
                        <strong className="text-parch-200">Período:</strong>{" "}
                        {r.period}
                      </p>
                      <p className="mt-1 text-sm text-parch-300">
                        <strong className="text-parch-200">Evidência:</strong>{" "}
                        {r.evidence}
                      </p>
                      <p className="mt-1 text-sm text-parch-300">
                        <strong className="text-parch-200">
                          O que esta ligação NÃO prova:
                        </strong>{" "}
                        {r.uncertainty}
                      </p>
                      {r.sources.length > 0 && (
                        <ul className="mt-3 space-y-1 text-xs text-parch-300">
                          {r.sources.map((f) => (
                            <li key={f.title}>
                              <a
                                className="link-underline text-gold-200"
                                href={f.url}
                                rel="noopener noreferrer"
                                target="_blank"
                              >
                                {f.title}
                              </a>
                              {" — "}
                              {f.note}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}

        {!noSelecionado && (
          <p className="rounded-2xl border border-gold-500/15 p-6 text-parch-300">
            Escolha um ser, uma representação, um conto ou uma versão para ver a
            descrição, as relações documentadas e — o mais importante — o que cada
            ligação não prova.
          </p>
        )}
      </div>
    </section>
  );
}