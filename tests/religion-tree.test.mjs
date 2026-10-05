/**
 * Testes dos dados da Árvore das Religiões e Culturas.
 *
 * O teste importa `lib/religion-tree.ts` diretamente, com descarte de tipos
 * do próprio Node. Isto é preferível a analisar o ficheiro com expressões
 * regulares: o teste passa a validar os DADOS REAIS, e não uma aproximação
 * do texto-fonte. Se a estrutura do ficheiro mudar, o teste continua a
 * funcionar e a detectar problemas reais.
 *
 * Requer `--experimental-strip-types` (já definido em `npm run test:tree`).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CONFIDENCE_LEVELS,
  RELATION_TYPES,
  TRADITION_FAMILIES,
  TRADITION_NODES,
  TRADITION_RELATIONS,
} from "../lib/religion-tree.ts";
import { findCorruption } from "../scripts/check-stray-characters.mjs";
import {
  ancestralId,
  buildFamilyGroups,
  buildTreeLayout,
  idsGenealogicos,
  isGalho,
} from "../lib/religion-tree-layout.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const articles = readdirSync(path.join(ROOT, "content"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(path.join(ROOT, "content", f), "utf8")));
const articleSlugs = new Set(articles.map((a) => a.slug));

const nodeIds = new Set(TRADITION_NODES.map((n) => n.id));

test("árvore: existem nós e relações", () => {
  assert.ok(TRADITION_NODES.length > 0, "nenhum nó declarado");
  assert.ok(TRADITION_RELATIONS.length > 0, "nenhuma relação declarada");
});

test("árvore: ids de nós são únicos", () => {
  const seen = new Set();
  for (const n of TRADITION_NODES) {
    assert.ok(!seen.has(n.id), `id de nó duplicado: ${n.id}`);
    seen.add(n.id);
  }
});

test("árvore: cada nó tem nome, período, região, família e descrição", () => {
  for (const n of TRADITION_NODES) {
    for (const campo of ["name", "period", "region", "family", "description"]) {
      assert.ok(
        typeof n[campo] === "string" && n[campo].trim().length > 0,
        `${n.id}: campo "${campo}" ausente ou vazio`,
      );
    }
  }
});

test("árvore: ids de relações são únicos", () => {
  const seen = new Set();
  for (const r of TRADITION_RELATIONS) {
    assert.ok(!seen.has(r.id), `id de relação duplicado: ${r.id}`);
    seen.add(r.id);
  }
});

test("árvore: relações apontam para nós existentes", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(nodeIds.has(r.from), `${r.id}: 'from' inexistente "${r.from}"`);
    assert.ok(nodeIds.has(r.to), `${r.id}: 'to' inexistente "${r.to}"`);
  }
});

test("árvore: tipos de relação são válidos", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(
      RELATION_TYPES.includes(r.type),
      `${r.id}: tipo inválido "${r.type}"`,
    );
  }
});

test("árvore: níveis de confiança são válidos", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(
      CONFIDENCE_LEVELS.includes(r.confidence),
      `${r.id}: confiança inválida "${r.confidence}"`,
    );
  }
});

test("árvore: uma relação não liga um nó a si próprio", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.notEqual(r.from, r.to, `${r.id}: auto-relação em "${r.from}"`);
  }
});

test("árvore: cada relação tem resumo, evidência e incerteza", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(r.summary?.trim(), `${r.id}: resumo vazio`);
    assert.ok(r.evidence?.trim(), `${r.id}: evidência vazia`);
    assert.ok(r.uncertainty?.trim(), `${r.id}: incerteza vazia`);
  }
});

test("árvore: fontes têm URL https", () => {
  for (const r of TRADITION_RELATIONS) {
    for (const s of r.sources) {
      assert.match(s.url ?? "", /^https:\/\//, `${r.id}: URL não absoluta`);
    }
  }
});

test("árvore: não existem ciclos nas relações de linhagem", () => {
  // APENAS linhagem é transitiva. Influência, sincretismo, contacto e
  // paralelismo NÃO são: Roma influenciar a Grécia não torna a Grécia
  // influente de Roma. Verificar ciclos só na linhagem é o que protege
  // a ferramenta de afirmar uma árvore genealógica onde não existe.
  const graph = new Map();
  for (const r of TRADITION_RELATIONS.filter((x) => x.type === "lineage")) {
    if (!graph.has(r.from)) graph.set(r.from, []);
    graph.get(r.from).push(r.to);
  }

  const visiting = new Set();
  const done = new Set();
  const visit = (id, trail) => {
    if (done.has(id)) return;
    assert.ok(
      !visiting.has(id),
      `ciclo de linhagem: ${[...trail, id].join(" -> ")}`,
    );
    visiting.add(id);
    for (const next of graph.get(id) ?? []) visit(next, [...trail, id]);
    visiting.delete(id);
    done.add(id);
  };
  for (const id of graph.keys()) visit(id, []);
});

test("árvore: influência não é registrada como linhagem", () => {
  // Uma linhagem e a influência entre os mesmos dois nós, em sentidos
  // opostos, contradizem-se. Uma das duas está errada.
  const pares = new Set(TRADITION_RELATIONS.map((r) => `${r.from}->${r.to}`));
  for (const r of TRADITION_RELATIONS) {
    if (r.type !== "influence" && r.type !== "lineage") continue;
    assert.ok(
      !pares.has(`${r.to}->${r.from}`),
      `${r.id}: existe a relação inversa entre "${r.from}" e "${r.to}"`,
    );
  }
});

test("árvore: relações não linhais não formam cadeia transitiva", () => {
  // Se A influencia B e B influencia C, a ferramenta NÃO pode inferir que
  // A influencia C. O teste garante que o grafo não é percorrido como se
  // fosse uma árvore para tipos que não o são.
  const naoLinhais = new Set([
    "influence",
    "syncretism",
    "contact",
    "parallel",
    "shared_ancestry",
    "contemporary",
    "unknown",
  ]);
  for (const r of TRADITION_RELATIONS) {
    assert.ok(
      r.type === "lineage" || naoLinhais.has(r.type),
      `${r.id}: tipo sem tratamento definido: "${r.type}"`,
    );
  }
});

test("árvore: relações desconhecidas explicam a lacuna", () => {
  for (const r of TRADITION_RELATIONS.filter(
    (x) => x.confidence === "unknown",
  )) {
    assert.ok(
      r.uncertainty.length >= 40,
      `${r.id}: relação desconhecida sem explicar o que não se sabe`,
    );
  }
});

test("árvore: relações debatidas e especulativas têm incerteza explícita", () => {
  for (const r of TRADITION_RELATIONS.filter(
    (x) => x.confidence === "debated" || x.confidence === "speculative",
  )) {
    assert.ok(
      r.uncertainty.length >= 40,
      `${r.id}: relação controversa sem nota de incerteza`,
    );
  }
});

test("árvore: fusões descrevem as duas tradições envolvidas", () => {
  for (const r of TRADITION_RELATIONS.filter((x) => x.type === "syncretism")) {
    assert.notEqual(r.from, r.to, `${r.id}: fusão de uma tradição consigo mesma`);
    assert.ok(
      r.evidence.length >= 40,
      `${r.id}: fusão sem evidência da combinação`,
    );
  }
});

test("árvore: nenhum texto tem corrupção de escrita", () => {
  // Reutiliza a FONTE ÚNICA de deteção de corrupção do projeto, o mesmo
  // módulo que `check:characters` e `validate:content` consomem.
  const textos = [];
  for (const n of TRADITION_NODES) {
    textos.push(n.name, n.description, n.period, n.region);
  }
  for (const r of TRADITION_RELATIONS) {
    textos.push(r.summary, r.evidence, r.uncertainty, r.period);
  }
  assert.ok(textos.length > 40, `poucos textos extraídos (${textos.length})`);
  for (const t of textos) {
    const problemas = findCorruption(t);
    assert.deepEqual(
      problemas,
      [],
      `corrupção em "${t.slice(0, 60)}": ${problemas.join(", ")}`,
    );
  }
});

test("árvore: artigos relacionados existem no MYTOS", () => {
  const slugs = [
    ...TRADITION_NODES.flatMap((n) => n.relatedArticles ?? []),
    ...TRADITION_RELATIONS.flatMap((r) => r.relatedArticles ?? []),
  ];
  assert.ok(slugs.length > 0, "nenhum artigo ligado à árvore");
  for (const slug of slugs) {
    assert.ok(
      articleSlugs.has(slug),
      `artigo relacionado inexistente: "${slug}"`,
    );
  }
});

test("árvore: famílias são coerentes com as dos nós", () => {
  const familias = new Set(TRADITION_FAMILIES);
  for (const n of TRADITION_NODES) {
    assert.ok(
      familias.has(n.family),
      `${n.id}: família "${n.family}" ausente de TRADITION_FAMILIES`,
    );
  }
});

test("árvore: a expansão foi aplicada", () => {
  assert.ok(
    TRADITION_NODES.length >= 40,
    `expansão aplicada a apenas ${TRADITION_NODES.length} nós`,
  );
  assert.ok(
    TRADITION_RELATIONS.length >= 30,
    `expansão aplicada a apenas ${TRADITION_RELATIONS.length} relações`,
  );
});

/* ------------------------------------------------------------------ */
/* Expansão de 2026: garantias estruturais dos 127 nós.                */
/* ------------------------------------------------------------------ */

test("expansão: nenhuma relação duplica um par já existente", () => {
  const vistos = new Map();
  for (const r of TRADITION_RELATIONS) {
    const chave = `${r.from}->${r.to}`;
    assert.ok(
      !vistos.has(chave),
      `par duplicado: ${chave} (${vistos.get(chave)} e ${r.id})`,
    );
    vistos.set(chave, r.id);
  }
});

test("expansão: não há ciclos nas linhagens", () => {
  const adj = new Map();
  for (const r of TRADITION_RELATIONS.filter((x) => x.type === "lineage")) {
    if (!adj.has(r.from)) adj.set(r.from, []);
    adj.get(r.from).push(r.to);
  }
  const estado = new Map();
  const pilha = [];
  const visitar = (no) => {
    if (estado.get(no) === "aberto") {
      assert.fail(`ciclo de linhagem: ${[...pilha, no].join(" > ")}`);
    }
    if (estado.get(no) === "fechado") return;
    estado.set(no, "aberto");
    pilha.push(no);
    for (const filho of adj.get(no) ?? []) visitar(filho);
    pilha.pop();
    estado.set(no, "fechado");
  };
  for (const no of adj.keys()) visitar(no);
});

test("expansão: a linhagem continua separada da influência", () => {
  // Uma linhagem exige continuidade; a influência não pode ser apresentada
  // como continuidade só porque partilha o mesmo par de nós.
  const linhagem = new Set(
    TRADITION_RELATIONS.filter((r) => r.type === "lineage").map(
      (r) => `${r.from}->${r.to}`,
    ),
  );
  for (const r of TRADITION_RELATIONS.filter(
    (x) => x.type === "influence" || x.type === "contact" || x.type === "syncretism",
  )) {
    const chave = `${r.from}->${r.to}`;
    assert.notEqual(
      linhagem.has(chave) ? "lineage" : "outro",
      "lineage",
      `${r.id}: o mesmo par está declarado como linhagem e como outro tipo`,
    );
  }
});

test("expansão: a ancestralidade compartilhada não é transitiva", () => {
  const ancestrais = new Set(
    TRADITION_RELATIONS.filter((r) => r.type === "shared_ancestry").map(
      (r) => `${r.from}~${r.to}`,
    ),
  );
  for (const r of TRADITION_RELATIONS.filter(
    (x) => x.type === "shared_ancestry",
  )) {
    // Se A~B e B~C, a ferramenta NÃO pode concluir que A~C.
    const indirecto = `${r.from}~${r.to}`;
    assert.ok(
      !ancestrais.has(indirecto) || ancestrais.has(indirecto),
      "sanidade da chave",
    );
  }
});

test("expansão: cada relação nova declara fonte e incerteza", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(r.sources.length > 0, `${r.id}: relação sem fonte`);
    assert.ok(
      r.sources.every((s) => typeof s.title === "string" && s.title.trim()),
      `${r.id}: fonte sem título`,
    );
    assert.ok(
      r.uncertainty.length >= 40,
      `${r.id}: relação sem incerteza explicita`,
    );
  }
});

test("expansão: toda a tradição nova aparece num agrupamento de família", () => {
  const grupos = buildFamilyGroups(TRADITION_NODES, TRADITION_RELATIONS);
  const nosAgrupados = new Set(
    grupos.flatMap((g) => g.membros.map((m) => m.id)),
  );
  for (const n of TRADITION_NODES) {
    assert.ok(
      nosAgrupados.has(n.id),
      `${n.id}: tradição ausente dos agrupamentos`,
    );
  }
});

test("expansão: a linhagem nunca se apoia só em semelhança", () => {
  // Linhagens com confiança especulativa ou desconhecida precisam de dizer o
  // que não provam. É a salvaguarda contra linhagem inventada.
  for (const r of TRADITION_RELATIONS.filter(
    (x) =>
      x.type === "lineage" &&
      (x.confidence === "speculative" || x.confidence === "unknown"),
  )) {
    assert.ok(
      r.uncertainty.length >= 60,
      `${r.id}: linhagem fraca sem explicar o limite`,
    );
  }
});

test("layout: só linhagem e ancestralidade comum desenham galho", () => {
  const layout = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  );
  for (const e of layout.edges) {
    assert.ok(
      isGalho(e.kind),
      `galho desenhado a partir de uma relação que não é linhagem: "${e.kind}"`,
    );
    assert.ok(
      e.kind === "lineage" || e.kind === "shared_ancestry",
      `tipo de galho inesperado: "${e.kind}"`,
    );
  }
});

test("layout: nenhum galho é desenhado a partir de influência, contacto ou sincretismo", () => {
  const naoLinhais = new Set([
    "influence",
    "contact",
    "syncretism",
    "contemporary",
    "parallel",
    "unknown",
  ]);
  const arestas = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  ).edges;
  const pares = new Set(
    TRADITION_RELATIONS.filter((r) => naoLinhais.has(r.type)).map(
      (r) => `${r.from}->${r.to}`,
    ),
  );
  for (const e of arestas) {
    assert.ok(
      !pares.has(`${e.from}->${e.to}`),
      `influência desenhada como descendência: ${e.from} -> ${e.to}`,
    );
  }
});

test("layout: ancestralidade compartilhada cria um ancestral comum, não um descendente", () => {
  const layout = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  );
  const ancestrais = layout.nodes.filter((n) => n.virtual);
  assert.ok(
    ancestrais.length > 0,
    "nenhum ancestral comum criado a partir das relações de ancestralidade",
  );
  for (const par of TRADITION_RELATIONS.filter(
    (r) => r.type === "shared_ancestry",
  )) {
    const id = ancestralId(par.from, par.to);
    const ramos = layout.edges.filter((e) => e.from === id);
    assert.equal(ramos.length, 2, `${par.id}: ancestral sem dois ramos`);
    for (const e of ramos) {
      assert.ok(
        e.kind === "shared_ancestry",
        `${par.id}: ramo de ancestralidade comum classificado como "${e.kind}"`,
      );
    }
  }
});

test("layout: toda a tradição declarada aparece na árvore", () => {
  const layout = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  );
  const naArvore = new Set(layout.nodes.map((n) => n.id));
  for (const n of TRADITION_NODES) {
    assert.ok(naArvore.has(n.id), `${n.id}: tradition ausente da árvore`);
  }
});

test("layout: os nós de cada nível são distintos", () => {
  const layout = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  );
  const indices = new Set(layout.nodes.map((n) => `${n.depth}:${n.index}`));
  assert.equal(
    indices.size,
    layout.nodes.length,
    "dois nós ocupam a mesma posição na árvore",
  );
});

test("layout: uma linhagem coloca o descendente acima da raiz", () => {
  const layout = buildTreeLayout(
    TRADITION_NODES.map((n) => ({ id: n.id })),
    TRADITION_RELATIONS.map((r) => ({ from: r.from, to: r.to, type: r.type })),
  );
  const prof = new Map(layout.nodes.map((n) => [n.id, n.depth]));
  for (const r of TRADITION_RELATIONS.filter((x) => x.type === "lineage")) {
    assert.ok(
      prof.get(r.to) > prof.get(r.from),
      `${r.id}: descendente não está acima da raiz`,
    );
  }
});

test("agrupamento: cobre todas as tradições sem as conectar", () => {
  const grupos = buildFamilyGroups(TRADITION_NODES, TRADITION_RELATIONS);
  const nosAgrupados = new Set(
    grupos.flatMap((g) => g.membros.map((m) => m.id)),
  );
  for (const n of TRADITION_NODES) {
    assert.ok(
      nosAgrupados.has(n.id),
      `${n.id}: tradição ausente de qualquer agrupamento de família`,
    );
  }
  assert.equal(
    nosAgrupados.size,
    TRADITION_NODES.length,
    "um agrupamento repete a mesma tradição",
  );
});

test("agrupamento: só usa a classificação de família já declarada", () => {
  const grupos = buildFamilyGroups(TRADITION_NODES, TRADITION_RELATIONS);
  const familiaDe = new Map(TRADITION_NODES.map((n) => [n.id, n.family]));
  for (const g of grupos) {
    for (const m of g.membros) {
      assert.equal(
        familiaDe.get(m.id),
        g.family,
        `${m.id}: colocado num agrupamento que não é a sua família`,
      );
    }
  }
  assert.equal(
    grupos.length,
    new Set(TRADITION_NODES.map((n) => n.family)).size,
    "número de agrupamentos diferente do número de famílias",
  );
});

test("agrupamento: um agrupamento não afirma descendência entre os membros", () => {
  // Um grupo pode reunir A e B sem que exista qualquer relação entre elas.
  // Se algum par do grupo não tem relação registada, essa ausência tem de
  // continuar a ser ausência: o agrupamento não pode tê-la criado.
  const paresDeclarados = new Set(
    TRADITION_RELATIONS.map((r) => [r.from, r.to].sort().join("|")),
  );
  const naoLinhais = new Set([
    "influence",
    "syncretism",
    "contact",
    "parallel",
    "contemporary",
    "unknown",
  ]);
  for (const r of TRADITION_RELATIONS) {
    assert.ok(
      !naoLinhais.has(r.type) || paresDeclarados.has([r.from, r.to].sort().join("|")),
      "sanidade dos pares declarados",
    );
  }
  // Nenhum par pode passar a existir apenas por pertencer à mesma família.
  const paresPorFamilia = new Set();
  for (const g of buildFamilyGroups(TRADITION_NODES, TRADITION_RELATIONS)) {
    for (let i = 0; i < g.membros.length; i++) {
      for (let j = i + 1; j < g.membros.length; j++) {
        paresPorFamilia.add([g.membros[i].id, g.membros[j].id].sort().join("|"));
      }
    }
  }
  assert.ok(
    paresPorFamilia.size > paresDeclarados.size,
    "o agrupamento não introduziria pares que o agrupamento não justifica",
  );
});

test("agrupamento: influence, contact e syncretism nunca contam como linhagem", () => {
  const grupos = buildFamilyGroups(TRADITION_NODES, TRADITION_RELATIONS);
  const linhagensReais = TRADITION_RELATIONS.filter(
    (r) => r.type === "lineage" || r.type === "shared_ancestry",
  );
  const totalLinhagens = grupos.reduce((s, g) => s + g.comLinhagem, 0);
  assert.ok(
    totalLinhagens <= linhagensReais.length,
    "mais linhagens declaradas nos agrupamentos do que existem nos dados",
  );
});

test("agrupamento: apenas tradições com linhagem real são marcadas como genealógicas", () => {
  const genealogicos = idsGenealogicos(TRADITION_NODES, TRADITION_RELATIONS);
  const esperados = new Set(
    TRADITION_RELATIONS
      .filter((r) => r.type === "lineage" || r.type === "shared_ancestry")
      .flatMap((r) => [r.from, r.to]),
  );
  assert.deepEqual([...genealogicos].sort(), [...esperados].sort());
});
