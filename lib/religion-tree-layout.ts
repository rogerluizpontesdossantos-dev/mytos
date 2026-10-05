/**
 * Layout da Árvore das Religiões e Culturas.
 *
 * Este módulo é PURO: recebe nós e relações e devolve coordenadas. Não sabe
 * nada de React nem de SVG, o que o torna testável e auditável.
 *
 * REGRA EDITORIAL (herdada de `lib/religion-tree.ts`): a forma de ÁRVORE só é
 * aplicada a relações que realmente expressam continuidade ou ancestralidade
 * comum, isto é `lineage` e `shared_ancestry`. Todas as outras relações
 * (influência, contacto, sincretismo, contemporaneidade, paralelo,
 * desconhecida) NUNCA desenham um galho, porque um galho descendente leria-se
 * como descendência. Essas relações continuam a existir nos dados e são
 * apresentadas como ligações laterais, sob demanda.
 *
 * `shared_ancestry` não coloca um irmão abaixo do outro: cria um NÓ VIRTUAL
 * (um ancestral comum) acima dos dois, ligado por traço descontínuo. Assim
 * "herdam de algo comum" nunca é desenhado como "um nasce do outro".
 */

/** Nó posicionado, real ou virtual. */
export interface LayoutNode {
  id: string;
  depth: number;
  /** Índice horizontal dentro do nível. */
  index: number;
  /** `true` quando representa um ancestral comum, não uma tradição. */
  virtual: boolean;
}

/** Galho da árvore. Só existe para continuidade e ancestralidade comum. */
export interface LayoutEdge {
  from: string;
  to: string;
  kind: "lineage" | "shared_ancestry";
}

export interface TreeLayout {
  nodes: LayoutNode[];
  edges: LayoutEdge[];
  /** Maior `index` de qualquer nível, mais um. */
  columns: number;
  /** Maior `depth` (contando ancestrais virtuais), mais um. */
  rows: number;
}

/** Identificador estável e legível de um ancestral comum. */
export function ancestralId(a: string, b: string): string {
  return `~${[a, b].sort().join("+")}`;
}

/** Profundidade a partir de `lineage`, em saltos, sem seguir ancestrais. */
function depthsFromLineage(
  ids: string[],
  lineage: { from: string; to: string }[],
): Map<string, number> {
  const parents = new Map<string, string[]>();
  for (const e of lineage) {
    const lista = parents.get(e.to) ?? [];
    if (!lista.includes(e.from)) lista.push(e.from);
    parents.set(e.to, lista);
  }

  const depth = new Map<string, number>();
  const emCurso = new Set<string>();

  const resolver = (id: string): number => {
    const jaConhecido = depth.get(id);
    if (jaConhecido !== undefined) return jaConhecido;
    if (emCurso.has(id)) return 0; // ciclo defensivo: não é esperado nos dados
    emCurso.add(id);
    const pais = parents.get(id) ?? [];
    // O galho principal segue o pai mais antigo; os restantes continuam
    // desenhados como ligações adicionais no mesmo nível.
    const d =
      pais.length === 0 ? 0 : Math.max(...pais.map((p) => resolver(p) + 1));
    emCurso.delete(id);
    depth.set(id, d);
    return d;
  };

  for (const id of ids) resolver(id);
  return depth;
}

/**
 * Calcula a disposição em árvore.
 *
 * A ordem dos nós segue a ordem de declaração em `nodes`, para que a leitura
 * seja estável entre recarregamentos.
 */
export function buildTreeLayout(
  nodes: { id: string }[],
  relations: { from: string; to: string; type: string }[],
): TreeLayout {
  const ids = nodes.map((n) => n.id);
  const existentes = new Set(ids);

  const lineage = relations.filter(
    (r) => r.type === "lineage" && existentes.has(r.from) && existentes.has(r.to),
  );
  const ancestrais = relations.filter(
    (r) =>
      r.type === "shared_ancestry" && existentes.has(r.from) && existentes.has(r.to),
  );

  const profundidade = depthsFromLineage(ids, lineage);

  // Ancestrais comuns: um nó virtual por par, um nível acima dos dois ramos.
  const posicoes: { id: string; depth: number; virtual: boolean }[] = ids.map(
    (id) => ({ id, depth: profundidade.get(id) ?? 0, virtual: false }),
  );
  const edges: LayoutEdge[] = lineage.map((e) => ({
    from: e.from,
    to: e.to,
    kind: "lineage" as const,
  }));

  const jaCriados = new Set<string>();
  for (const e of ancestrais) {
    const id = ancestralId(e.from, e.to);
    if (jaCriados.has(id)) continue;
    jaCriados.add(id);
    const base = Math.min(profundidade.get(e.from) ?? 0, profundidade.get(e.to) ?? 0);
    posicoes.push({ id, depth: Math.max(0, base - 1), virtual: true });
    // Um ancestral comum nunca desce abaixo da raiz do grafo.
    if (base === 0) {
      const filho = posicoes.find((p) => p.id === id);
      if (filho) filho.depth = 0;
    }
    edges.push({ from: id, to: e.from, kind: "shared_ancestry" });
    edges.push({ from: id, to: e.to, kind: "shared_ancestry" });
  }

  // Índice horizontal por nível, preservando a ordem de declaração.
  const porNivel = new Map<number, number>();
  let columns = 0;
  let rows = 0;
  for (const p of posicoes) {
    const indice = porNivel.get(p.depth) ?? 0;
    porNivel.set(p.depth, indice + 1);
    columns = Math.max(columns, indice + 1);
    rows = Math.max(rows, p.depth + 1);
  }

  const indices = new Map<number, number>();
  const ordenadas = [...posicoes].sort((a, b) => a.depth - b.depth);
  const resultado: LayoutNode[] = ordenadas.map((p) => {
    const indice = indices.get(p.depth) ?? 0;
    indices.set(p.depth, indice + 1);
    return { ...p, index: indice };
  });

  return { nodes: resultado, edges, columns, rows };
}

/**
 * Relações que não desenham galho. Aparecem como ligações laterais quando o
 * leitor seleciona um nó, precisamente para não confundir influência com
 * descendência.
 */
export function isGalho(tipo: string): boolean {
  return tipo === "lineage" || tipo === "shared_ancestry";
}

/**
 * AGRUPAMENTOS DE FAMÍLIA — apenas organização visual.
 *
 * Um agrupamento reúne tradições que o MYTOS já classifica na mesma família
 * cultural. NÃO é uma genealogia: não afirma descendência, não cria galho e
 * não liga um membro a outro. Serve apenas para que o leitor veja a tradição
 * como um conjunto, sem que a forma sugira origem comum.
 *
 * Por isso esta função NUNCA produz arestas. As ligações entre membros de um
 * grupo são as que já existem nos dados, com o seu tipo original.
 */
export interface FamilyGroup {
  family: string;
  /** Tradições do grupo, por ordem de declaração. */
  membros: { id: string; name: string }[];
  /** Quantas das ligações internas do grupo são linhagem. */
  comLinhagem: number;
  /** Quantas são de outro tipo (influência, contacto, sincretismo…). */
  comOutras: number;
}

/** Ids que participam numa linhagem ou ancestralidade comum. */
export function idsGenealogicos(
  nodes: { id: string }[],
  relations: { from: string; to: string; type: string }[],
): Set<string> {
  const ids = new Set(nodes.map((n) => n.id));
  const resultado = new Set<string>();
  for (const r of relations) {
    if (!isGalho(r.type)) continue;
    if (!ids.has(r.from) || !ids.has(r.to)) continue;
    resultado.add(r.from);
    resultado.add(r.to);
  }
  return resultado;
}

/**
 * Agrupa as tradições por família, contando apenas as ligações que JÁ existem
 * nos dados. Não cria relações, não ordena por descendência e não infere
 * parentesco nenhum.
 */
export function buildFamilyGroups(
  nodes: { id: string; name: string; family: string }[],
  relations: { from: string; to: string; type: string }[],
): FamilyGroup[] {
  const porFamilia = new Map<string, FamilyGroup>();
  for (const n of nodes) {
    const grupo = porFamilia.get(n.family) ?? {
      family: n.family,
      membros: [],
      comLinhagem: 0,
      comOutras: 0,
    };
    grupo.membros.push({ id: n.id, name: n.name });
    porFamilia.set(n.family, grupo);
  }

  const familiaDe = new Map(nodes.map((n) => [n.id, n.family]));
  for (const r of relations) {
    const fa = familiaDe.get(r.from);
    const fb = familiaDe.get(r.to);
    if (!fa || !fb || fa !== fb) continue;
    // Só contamos ligações DENTRO da mesma família, entre pares já registados.
    const grupo = porFamilia.get(fa);
    if (!grupo) continue;
    if (isGalho(r.type)) grupo.comLinhagem += 1;
    else grupo.comOutras += 1;
  }

  // Maior grupo primeiro: dá a ordem de leitura da organização visual.
  return [...porFamilia.values()].sort(
    (a, b) => b.membros.length - a.membros.length || a.family.localeCompare(b.family),
  );
}

/** Nomes das tradições num agrupamento, por família. Usado pelos testes. */
export function gruposDe(
  nodes: { id: string; name: string; family: string }[],
): Map<string, string[]> {
  const m = new Map<string, string[]>();
  for (const n of nodes) {
    const lista = m.get(n.family) ?? [];
    lista.push(n.name);
    m.set(n.family, lista);
  }
  return m;
}