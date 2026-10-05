/**
 * Disposição da camada de mitologia e folclore.
 *
 * ESTE MÓDULO NÃO DESENHA ÁRVORE. É a decisão mais importante de toda a
 * integração: a árvore religiosa cresce de baixo para cima, com raízes, tronco
 * e galhos, e um galho que desce lê-se inevitavelmente como descendência. Se as
 * criaturas e os contos fossem desenhados com a mesma linguagem, um galho da
 * fada até à fada vitoriana pareceria dizer que uma nasceu da outra — que é
 * exactamente o que os dados afirmam NÃO dizer.
 *
 * Por isso a camada lore é disposta em COLUNAS (uma por tipo de entidade) e as
 * ligações são traços horizontais com estilo próprio por tipo: traço contínuo
 * grosso para linhagem, traço descontínuo fino para paralelismo, seta para
 * versões. Não há raiz, não há tronco, não há galho. Há colunas e ligações.
 *
 * O módulo é PURO: recebe entidades e relações, devolve coordenadas. Não sabe
 * nada de React nem de SVG, o que o torna auditável por testes.
 */

import type { EntityKind, LoreRelationType } from "./mythology-lore.ts";

/** Ordem das colunas: o percurso de leitura vai do ser ao seu registo escrito. */
export const COLUNAS: { kind: EntityKind; titulo: string; descricao: string }[] = [
  {
    kind: "criatura",
    titulo: "Seres",
    descricao:
      "Criaturas e seres do folclore e da mitologia. Um nome designa muitas vezes um conjunto de seres, não um ser só.",
  },
  {
    kind: "representacao",
    titulo: "Representações",
    descricao:
      "Formas diferentes de representar o mesmo nome ou conceito. Uma representação NÃO é um descendente: são leituras diferentes do mesmo campo.",
  },
  {
    kind: "conto",
    titulo: "Contos",
    descricao:
      "Histórias com circulação própria. Um conto registado por escrito é uma recolha, não o nascimento do motivo.",
  },
  {
    kind: "versao",
    titulo: "Versões",
    descricao:
      "Registos de um mesmo conto em obras concretas. A direção importa: existe sempre um registo anterior.",
  },
];

export interface LoreNodeBox {
  id: string;
  name: string;
  kind: EntityKind;
  family: string;
  region: string;
  period: string;
  /** Coluna (índice em `COLUNAS`). */
  coluna: number;
  /** Posição vertical dentro da coluna. */
  linha: number;
  x: number;
  y: number;
  largura: number;
  altura: number;
}

export interface LoreEdge {
  id: string;
  from: string;
  to: string;
  type: LoreRelationType;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Traçado SVG em coordenadas de utilizador, já com o sentido da seta. */
  caminho: string;
  /** `false` quando um dos lados está fora do filtro actual. */
  visivel: boolean;
}

export interface LoreCluster {
  family: string;
  coluna: number;
  x: number;
  y: number;
  largura: number;
  altura: number;
  membros: string[];
}

export interface LoreLayout {
  nos: LoreNodeBox[];
  arestas: LoreEdge[];
  clusters: LoreCluster[];
  largura: number;
  altura: number;
}

/** Geometria. Constantes declaradas aqui para que os testes possam citá-las. */
export const LORE_GEOMETRIA = {
  larguraNo: 236,
  alturaNo: 74,
  espacoColuna: 96,
  espacoLinha: 18,
  margemTopo: 120,
  margemEsquerda: 40,
};

const L = LORE_GEOMETRIA;

/**
 * Estilo de traço por tipo de ligação.
 *
 * A diferença NÃO é só de cor: cada tipo tem espessura e padrão de traço
 * distintos, para continuar perceptível com daltonismo ou em ecrã a preto e
 * branco. `galho` é sempre `false` nesta camada: nenhuma ligação de lore
 * desenha descendência.
 */
export const LORE_EDGE_STYLES: Record<
  LoreRelationType,
  {
    cor: string;
    espessura: number;
    traco: string;
    simbolo: string;
    /** Sempre `false`: ver a nota de topo deste ficheiro. */
    galho: boolean;
    seta: boolean;
  }
> = {
  lineage: { cor: "#c9a227", espessura: 3.5, traco: "", simbolo: "🌳", galho: false, seta: true },
  shared_ancestry: { cor: "#7f9a86", espessura: 3, traco: "10 6", simbolo: "↳", galho: false, seta: true },
  influence: { cor: "#b8863b", espessura: 2, traco: "8 5", simbolo: "→", galho: false, seta: true },
  contact: { cor: "#a08a63", espessura: 2, traco: "3 5", simbolo: "↔", galho: false, seta: false },
  syncretism: { cor: "#8a9a5b", espessura: 2.5, traco: "12 4 2 4", simbolo: "⇄", galho: false, seta: true },
  parallelism: { cor: "#6f6b8f", espessura: 1.5, traco: "2 6", simbolo: "┄┄", galho: false, seta: false },
  cultural_variant: { cor: "#4f9d8a", espessura: 2, traco: "6 4", simbolo: "↔", galho: false, seta: false },
  literary_adaptation: { cor: "#c07b4a", espessura: 2, traco: "", simbolo: "📖", galho: false, seta: true },
  earlier_version: { cor: "#8fa3c8", espessura: 2.5, traco: "", simbolo: "◀", galho: false, seta: true },
  later_version: { cor: "#8fa3c8", espessura: 2.5, traco: "", simbolo: "▶", galho: false, seta: true },
  thematic_similarity: { cor: "#6b8fa3", espessura: 1.5, traco: "4 6", simbolo: "≈", galho: false, seta: false },
  appears_with: { cor: "#9a8f6b", espessura: 1.5, traco: "1 7", simbolo: "⋯", galho: false, seta: false },
};

/**
 * NENHUMA relação de lore desenha galho.
 *
 * Existe como função para que os testes interroguem a regra directamente, e
 * para que uma futura adição de tipo não a contorne por acidente.
 */
export function isLoreGalho(tipo: string): boolean {
  return LORE_EDGE_STYLES[tipo as LoreRelationType]?.galho === true;
}

/** Entidades que participam em pelo menos uma relação que passa o filtro. */
export function idsLigados(
  nos: { id: string }[],
  relacoes: { from: string; to: string; type: string }[],
  tiposAtivos: Set<string>,
): Set<string> {
  const ids = new Set(nos.map((n) => n.id));
  const resultado = new Set<string>();
  for (const r of relacoes) {
    if (!tiposAtivos.has(r.type)) continue;
    if (!ids.has(r.from) || !ids.has(r.to)) continue;
    resultado.add(r.from);
    resultado.add(r.to);
  }
  return resultado;
}

/**
 * Curva horizontal entre duas caixas.
 *
 * A curva sai pela lateral mais próxima e entra pela lateral oposta, sem
 * atravessar o interior de nenhuma caixa nem passar sobre os rótulos.
 */
export function caminhoEntre(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  alcance: number,
): string {
  if (Math.abs(y1 - y2) < 2) return `M ${x1} ${y1} H ${x2}`;
  const recuo = Math.max(24, Math.min(120, alcance / 2));
  const cx = x1 + (x2 > x1 ? recuo : -recuo);
  return `M ${x1} ${y1} C ${cx} ${y1} ${cx} ${y2} ${x2} ${y2}`;
}

/**
 * Calcula a disposição em colunas.
 *
 * A ordem dentro de cada coluna segue a ordem de declaração dos dados, para
 * que a leitura seja estável entre recarregamentos. Ids fora do conjunto pedido
 * são ignorados, e as ligações que apontam para eles não são desenhadas.
 */
export function buildLoreLayout(
  nos: {
    id: string;
    name: string;
    kind: EntityKind;
    family: string;
    region: string;
    period: string;
  }[],
  relacoes: { id: string; from: string; to: string; type: LoreRelationType }[],
  idsVisiveis: Set<string>,
): LoreLayout {
  const colunas = COLUNAS.map((c) => c.kind);
  const visiveis = nos.filter((n) => idsVisiveis.has(n.id));

  const porColuna = new Map<number, typeof visiveis>();
  for (const n of visiveis) {
    const c = colunas.indexOf(n.kind);
    if (c < 0) continue;
    const lista = porColuna.get(c) ?? [];
    lista.push(n);
    porColuna.set(c, lista);
  }

  const caixas = new Map<string, LoreNodeBox>();
  const alturas = new Map<number, number>();

  for (const [c, lista] of porColuna) {
    alturas.set(c, lista.length * (L.alturaNo + L.espacoLinha) - L.espacoLinha);
    lista.forEach((n, i) => {
      caixas.set(n.id, {
        id: n.id,
        name: n.name,
        kind: n.kind,
        family: n.family,
        region: n.region,
        period: n.period,
        coluna: c,
        linha: i,
        x: L.margemEsquerda + c * (L.larguraNo + L.espacoColuna),
        y: L.margemTopo + i * (L.alturaNo + L.espacoLinha),
        largura: L.larguraNo,
        altura: L.alturaNo,
      });
    });
  }

  const maiorAltura = Math.max(L.alturaNo, ...alturas.values());

  const arestas: LoreEdge[] = [];
  for (const r of relacoes) {
    const a = caixas.get(r.from);
    const b = caixas.get(r.to);
    if (!a || !b) continue;
    const paraEsquerda = b.coluna < a.coluna;
    const x1 = paraEsquerda ? a.x : a.x + a.largura;
    const x2 = paraEsquerda ? b.x + b.largura : b.x;
    const y1 = a.y + a.altura / 2;
    const y2 = b.y + b.altura / 2;
    arestas.push({
      id: r.id,
      from: r.from,
      to: r.to,
      type: r.type,
      x1,
      y1,
      x2,
      y2,
      caminho: caminhoEntre(x1, y1, x2, y2, Math.abs(x2 - x1)),
      visivel: true,
    });
  }

  /* Clusters: agrupam por família DENTRO de cada coluna. */
  const clusters: LoreCluster[] = [];
  for (const [c] of porColuna) {
    const familias = new Map<string, LoreNodeBox[]>();
    for (const n of visiveis) {
      const cx = caixas.get(n.id);
      if (!cx || cx.coluna !== c) continue;
      const lista = familias.get(n.family) ?? [];
      lista.push(cx);
      familias.set(n.family, lista);
    }
    for (const [family, lista] of familias) {
      if (lista.length < 2) continue;
      const x = Math.min(...lista.map((n) => n.x)) - 12;
      const y = Math.min(...lista.map((n) => n.y)) - 26;
      clusters.push({
        family,
        coluna: c,
        x,
        y,
        largura: Math.max(...lista.map((n) => n.x + n.largura)) - x + 12,
        altura: Math.max(...lista.map((n) => n.y + n.altura)) - y + 12,
        membros: lista.map((n) => n.id),
      });
    }
  }

  const usadas = [...porColuna.keys()];
  const largura = usadas.length
    ? Math.max(...usadas) * (L.larguraNo + L.espacoColuna) +
      L.larguraNo +
      L.margemEsquerda * 2
    : L.larguraNo + L.margemEsquerda * 2;

  return {
    nos: visiveis.map((n) => caixas.get(n.id)!).filter(Boolean),
    arestas,
    clusters,
    largura,
    altura: L.margemTopo + maiorAltura + 60,
  };
}

/** Ids de uma coluna, por ordem de leitura. Usado pelo modo mobile. */
export function porColuna(no: LoreNodeBox[], coluna: number): LoreNodeBox[] {
  return no.filter((n) => n.coluna === coluna);
}