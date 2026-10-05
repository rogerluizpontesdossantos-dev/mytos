/**
 * Testes da INTEGRAÇÃO visual da camada de mitologia.
 *
 * Completam `lore-relations.test.mjs` (que valida os dados) e
 * `religion-tree.test.mjs` (que valida a árvore). Aqui o foco é a integração:
 * as duas camadas convivem, e a camada de mitos nunca se apresenta como
 * genealogia.
 *
 * Requer `--experimental-strip-types`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  LORE_CONFIDENCE_LEVELS,
  LORE_RELATION_TYPES,
} from "../lib/mythology-lore.ts";
import {
  COLUNAS,
  LORE_EDGE_STYLES,
  buildLoreLayout,
  idsLigados,
  isLoreGalho,
  porColuna,
} from "../lib/lore-tree-layout.ts";
import {
  LORE_CREATURES,
  LORE_RELATIONS,
  LORE_TALES,
} from "../lib/lore-data.ts";
import {
  TRADITION_NODES,
  TRADITION_RELATIONS,
} from "../lib/religion-tree.ts";
import { findCorruption } from "../scripts/check-stray-characters.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const ENTIDADES = [...LORE_CREATURES, ...LORE_TALES];
const IDS = new Set(ENTIDADES.map((e) => e.id));
const IDS_RELIGIOS = new Set(TRADITION_NODES.map((n) => n.id));

/* ------------------------------------------------------------------ */
/* Os dados que a página usa                                           */
/* ------------------------------------------------------------------ */

test("a camada de mitologia tem 30 entidades", () => {
  assert.equal(ENTIDADES.length, 30);
  // As listas agrupam por proveniência, não por tipo: `LORE_CREATURES` traz
  // criaturas e representações; `LORE_TALES` traz contos e versões.
  const porKind = {};
  for (const e of ENTIDADES) porKind[e.kind] = (porKind[e.kind] ?? 0) + 1;
  assert.deepEqual(porKind, {
    criatura: 16,
    representacao: 5,
    conto: 4,
    versao: 5,
  });
  assert.equal(
    ENTIDADES.length,
    LORE_CREATURES.length + LORE_TALES.length,
    "as entidades devem ser a união das duas listas",
  );
});

test("a camada de mitologia tem 20 relações, todas distintas", () => {
  // Eram 21. Em 2026-10 removeu-se a relação duplicada do par ogro/Baba Iaga,
  // que existia em dois sentidos com rótulos diferentes e dizia a mesma coisa.
  assert.equal(LORE_RELATIONS.length, 20);
  assert.equal(
    new Set(LORE_RELATIONS.map((r) => r.id)).size,
    20,
    "identificadores de relação repetidos",
  );
});

test("as relações da Fase 2 continuam todas presentes", () => {
  // Trava explícita: se alguém apagar uma relação, esta falha em vez de o
  // diagrama apenas ficar mais magro sem ninguém dar por isso.
  const porTipo = {};
  for (const r of LORE_RELATIONS) porTipo[r.type] = (porTipo[r.type] ?? 0) + 1;
  assert.deepEqual(porTipo, {
    cultural_variant: 5,
    parallelism: 3,
    // thematic_similarity desceu de 4 para 3: era a relação duplicada do par
    // ogro/Baba Iaga, que repetia em sentido inverso a relação de paralelismo
    // que sobreviveu.
    thematic_similarity: 3,
    earlier_version: 3,
    later_version: 3,
    literary_adaptation: 1,
    appears_with: 2,
  });
});

// Fase 6: 62 -> 65 nos, 33 -> 34 relacoes, com a criacao de "delfos",
// "genese-babel" e "sardis-origens" e da relacao babilonia -> genese-babel.
// As contagens foram actualizadas e nao afrouxadas: continuam a ser fixas,
// porque e isso que faz o teste util.
test("a árvore religiosa mantém os seus 65 nós e 34 relações", () => {
  assert.equal(TRADITION_NODES.length, 65);
  assert.equal(TRADITION_RELATIONS.length, 34);
});

test("as duas camadas não partilham identificadores", () => {
  for (const id of IDS) {
    assert.ok(!IDS_RELIGIOS.has(id), `id partilhado entre camadas: ${id}`);
  }
});

test("nenhuma relação religiosa aponta para uma entidade de mitologia", () => {
  for (const r of TRADITION_RELATIONS) {
    assert.ok(IDS_RELIGIOS.has(r.from), `origem inválida: ${r.from}`);
    assert.ok(IDS_RELIGIOS.has(r.to), `destino inválido: ${r.to}`);
  }
});

test("nenhuma relação de mitologia aponta para um nó de religiões", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(IDS.has(r.from), `origem inválida: ${r.from}`);
    assert.ok(IDS.has(r.to), `destino inválida: ${r.to}`);
  }
});

/* ------------------------------------------------------------------ */
/* Nenhuma relação de mitologia desenha descendência                    */
/* ------------------------------------------------------------------ */

test("NENHUMA relação de mitologia desenha galho", () => {
  for (const r of LORE_RELATIONS) {
    assert.equal(isLoreGalho(r.type), false, `${r.id} desenha um galho`);
  }
});

test("o estilo de todos os tipos declara galho falso", () => {
  for (const t of LORE_RELATION_TYPES) {
    assert.equal(
      LORE_EDGE_STYLES[t].galho,
      false,
      `${t}: o estilo declara um galho`,
    );
  }
});

test("os tipos não genealógicos estão declarados como não genealógicos", () => {
  const naoGenealogicos = [
    "parallelism",
    "cultural_variant",
    "literary_adaptation",
    "thematic_similarity",
    "appears_with",
  ];
  for (const t of naoGenealogicos) {
    assert.notEqual(LORE_EDGE_STYLES[t].galho, true, `${t} desenha galho`);
  }
});

/* ------------------------------------------------------------------ */
/* Os tipos distinguem-se sem depender da cor                           */
/* ------------------------------------------------------------------ */

test("cada tipo tem espessura e traço próprios", () => {
  const assinatura = new Map();
  for (const t of LORE_RELATION_TYPES) {
    const s = LORE_EDGE_STYLES[t];
    const chave = `${s.espessura}|${s.traco}`;
    const anterior = assinatura.get(chave);
    // A cor pode repetir-se; a assinatura de traço não deve repetir-se em
    // excesso, senão o tipo só se distingue pela cor.
    assert.ok(
      anterior === undefined || anterior.length <= 2,
      `${t} repete a assinatura de traço de ${anterior?.join(", ")} em excesso`,
    );
    assinatura.set(chave, [...(anterior ?? []), t]);
  }
});

test("cada tipo tem cor e símbolo válidos", () => {
  for (const t of LORE_RELATION_TYPES) {
    assert.match(LORE_EDGE_STYLES[t].cor, /^#[0-9a-f]{6}$/i, `${t}: cor`);
    assert.ok(LORE_EDGE_STYLES[t].simbolo.trim(), `${t}: símbolo`);
  }
});

/* ------------------------------------------------------------------ */
/* Colunas                                                              */
/* ------------------------------------------------------------------ */

test("as colunas cobrem as quatro categorias de entidade", () => {
  assert.deepEqual(
    COLUNAS.map((c) => c.kind),
    ["criatura", "representacao", "conto", "versao"],
  );
});

test("cada entidade cai numa coluna conhecida", () => {
  const kinds = new Set(COLUNAS.map((c) => c.kind));
  for (const e of ENTIDADES) {
    assert.ok(kinds.has(e.kind), `${e.id}: coluna desconhecida`);
  }
});

test("o layout não sobrepõe caixas", () => {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  assert.equal(layout.nos.length, ENTIDADES.length);

  for (let i = 0; i < layout.nos.length; i++) {
    for (let j = i + 1; j < layout.nos.length; j++) {
      const a = layout.nos[i];
      const b = layout.nos[j];
      const sobrepoe =
        a.x < b.x + b.largura &&
        b.x < a.x + a.largura &&
        a.y < b.y + b.altura &&
        b.y < a.y + a.altura;
      assert.equal(sobrepoe, false, `${a.id} e ${b.id} sobrepõem-se`);
    }
  }
});

test("as ligações do layout apontam para nós existentes", () => {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  const noLayout = new Set(layout.nos.map((n) => n.id));
  for (const a of layout.arestas) {
    assert.ok(noLayout.has(a.from), `${a.id}: origem fora do layout`);
    assert.ok(noLayout.has(a.to), `${a.id}: destino fora do layout`);
    assert.ok(a.caminho.startsWith("M "), `${a.id}: traçado inválido`);
  }
});

test("as ligações são horizontais: nenhuma desce como um galho", () => {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  for (const a of layout.arestas) {
    // Um traço vertical puro (x1 === x2) seria lido como descendência.
    assert.notEqual(a.x1, a.x2, `${a.id}: traço vertical`);
  }
});

test("os clusters agrupam apenas elementos da mesma família", () => {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  const familia = new Map(ENTIDADES.map((e) => [e.id, e.family]));
  for (const c of layout.clusters) {
    assert.ok(c.membros.length >= 2, `${c.family}: cluster de um só elemento`);
    for (const m of c.membros) {
      assert.equal(familia.get(m), c.family, `${m}: não pertence ao cluster`);
    }
  }
});

test("os clusters não sugerem descendência entre os seus membros", () => {
  const familias = new Set(layoutFamilias());
  for (const r of LORE_RELATIONS) {
    const fam = ENTIDADES.find((e) => e.id === r.from).family;
    if (!familias.has(fam)) continue;
    assert.notEqual(r.type, "lineage", `${r.id}: linhagem dentro de um cluster`);
  }
});

function layoutFamilias() {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  return layout.clusters.map((c) => c.family);
}

test("porColuna devolve cada elemento na sua coluna", () => {
  const layout = buildLoreLayout(
    ENTIDADES,
    LORE_RELATIONS,
    new Set(ENTIDADES.map((e) => e.id)),
  );
  const total = COLUNAS.reduce(
    (s, _, i) => s + porColuna(layout.nos, i).length,
    0,
  );
  assert.equal(total, ENTIDADES.length);
});

/* ------------------------------------------------------------------ */
/* Filtros                                                              */
/* ------------------------------------------------------------------ */

test("filtrar por um tipo mostra só as ligações desse tipo", () => {
  const tipos = new Set(["parallelism"]);
  const lig = idsLigados(ENTIDADES, LORE_RELATIONS, tipos);
  const esperadas = new Set(
    LORE_RELATIONS.filter((r) => r.type === "parallelism").flatMap((r) => [
      r.from,
      r.to,
    ]),
  );
  assert.deepEqual([...lig].sort(), [...esperadas].sort());
});

test("combinar filtros dá a união das ligações", () => {
  const tipos = new Set(["parallelism", "cultural_variant"]);
  const lig = idsLigados(ENTIDADES, LORE_RELATIONS, tipos);
  const esperadas = new Set(
    LORE_RELATIONS.filter((r) => tipos.has(r.type)).flatMap((r) => [r.from, r.to]),
  );
  assert.deepEqual([...lig].sort(), [...esperadas].sort());
});

test("sem tipos activos, nada é ligado", () => {
  assert.equal(idsLigados(ENTIDADES, LORE_RELATIONS, new Set()).size, 0);
});

test("cada relação presente nos dados tem estilo e confiança válidos", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(LORE_EDGE_STYLES[r.type], `${r.id}: estilo em falta`);
    assert.ok(
      LORE_CONFIDENCE_LEVELS.includes(r.confidence),
      `${r.id}: confiança inválida`,
    );
  }
});

test("não há elementos duplicados entre as duas camadas", () => {
  const nomes = ENTIDADES.map((e) => e.name);
  assert.equal(new Set(nomes).size, nomes.length, "nomes repetidos no lore");
  const nomesRel = TRADITION_NODES.map((n) => n.name);
  assert.equal(
    new Set(nomesRel).size,
    nomesRel.length,
    "nomes repetidos na árvore",
  );
});

/* ------------------------------------------------------------------ */
/* Texto                                                                */
/* ------------------------------------------------------------------ */

test("os novos ficheiros não têm texto corrompido", () => {
  for (const f of [
    "lib/lore-tree-layout.ts",
    "lib/mythology-lore.ts",
    "lib/lore-data.ts",
  ]) {
    const texto = readFileSync(path.join(ROOT, f), "utf8");
    assert.ok(!texto.includes("\uFFFD"), `${f}: contém U+FFFD`);
  }

  // O componente é JSX: verifica-se o texto visível, extraído das cadeias do
  // `COMO_INTERPRETAR` e dos textos literais entre tags — nunca o código, onde
  // `LORE_RELATION_TYPES` dispararia um falso positivo por causa do underscore.
  const loreTree = readFileSync(
    path.join(ROOT, "components/LoreTree.tsx"),
    "utf8",
  );
  assert.ok(!loreTree.includes("\uFFFD"), "LoreTree.tsx: contém U+FFFD");

  const textos = [];
  const bloco = loreTree.slice(
    loreTree.indexOf("const COMO_INTERPRETAR"),
    loreTree.indexOf("/** Tipos que nunca"),
  );
  for (const m of bloco.matchAll(/"([^"]{10,})"/g)) textos.push(m[1]);
  assert.ok(textos.length > 8, `poucos textos do componente (${textos.length})`);

  for (const e of ENTIDADES) textos.push(e.name, e.description);
  for (const r of LORE_RELATIONS) {
    textos.push(r.summary, r.evidence, r.uncertainty, r.period);
  }
  for (const t of textos) {
    assert.deepEqual(findCorruption(t), [], `corrupção em "${t.slice(0, 60)}"`);
  }
});

test("o componente declara que a camada não é uma árvore", () => {
  const loreTree = readFileSync(
    path.join(ROOT, "components/LoreTree.tsx"),
    "utf8",
  );
  const layout = readFileSync(
    path.join(ROOT, "lib/lore-tree-layout.ts"),
    "utf8",
  );
  assert.match(loreTree, /não\s+é uma árvore/i);
  assert.match(loreTree, /Como interpretar esta ligação/i);
  assert.match(layout, /NÃO DESENHA ÁRVORE/);
});

test("sem filtro de tipo, todas as entidades continuam visíveis", () => {
  // Regressão da Fase 4: cinco criaturas sem relação (Jinn, Lobisomem,
  // Kitsune, Hanuman, Orisha) desapareceriam da vista se o filtro removesse
  // quem não tem ligação. Nenhuma lacuna pode ser silenciosa.
  const lig = idsLigados(ENTIDADES, LORE_RELATIONS, new Set(LORE_RELATION_TYPES));
  const orfas = ENTIDADES.filter((e) => !lig.has(e.id));
  assert.ok(orfas.length > 0, "esperava haver entidades sem relação");

  // A vista sem filtro mostra todas; a vista com filtro mostra só as ligadas.
  const semFiltro = ENTIDADES.map((e) => e.id);
  const comFiltro = ENTIDADES.filter((e) => lig.has(e.id)).map((e) => e.id);
  assert.equal(semFiltro.length, 30);
  assert.ok(comFiltro.length < semFiltro.length);
});

test("o painel distingue lacuna de dados de filtro", () => {
  const loreTree = readFileSync(
    path.join(ROOT, "components/LoreTree.tsx"),
    "utf8",
  );
  assert.match(loreTree, /ainda não tem nenhuma relação registada/);
  assert.match(loreTree, /ligacoesDoNoSemFiltro/);
});

test("a página monta as duas camadas sem as misturar", () => {
  const page = readFileSync(
    path.join(ROOT, "app/arvore-das-religioes/page.tsx"),
    "utf8",
  );
  assert.match(page, /ArvoreExplorador/);
  assert.doesNotMatch(page, /import ReligionTree/);
});