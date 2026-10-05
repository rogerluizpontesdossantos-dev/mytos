/**
 * Testes da camada de mitologia/lore.
 *
 * Importa os dados REAIS, como em `religion-tree.test.mjs`. O foco é garantir
 * que uma relação de lore nunca se disfarça de genealogia religiosa, e que
 * nada aponta para uma entidade que não existe.
 *
 * Requer `--experimental-strip-types`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LORE_CONFIDENCE_LEVELS,
  LORE_RELATION_TYPES,
} from "../lib/mythology-lore.ts";
import {
  LORE_CREATURES,
  LORE_RELATIONS,
  LORE_TALES,
} from "../lib/lore-data.ts";
import { findCorruption } from "../scripts/check-stray-characters.mjs";

const ENTITIES = [...LORE_CREATURES, ...LORE_TALES];
const ENTITY_IDS = new Set(ENTITIES.map((e) => e.id));

/** Tipos que NUNCA podem ser lidos como descendência. */
const NON_LINEAGE = [
  "parallelism",
  "cultural_variant",
  "literary_adaptation",
  "thematic_similarity",
  "appears_with",
];

test("a camada de lore tem entidades", () => {
  assert.ok(ENTITIES.length > 0, "esperava entidades de lore");
  assert.equal(
    ENTITIES.length,
    LORE_CREATURES.length + LORE_TALES.length,
    "as entidades devem ser a união das duas listas",
  );
});

test("os identificadores das entidades são únicos", () => {
  const vistos = new Set();
  for (const e of ENTITIES) {
    assert.ok(!vistos.has(e.id), `identificador de entidade duplicado: ${e.id}`);
    vistos.add(e.id);
  }
});

test("os identificadores das relações são únicos", () => {
  const vistos = new Set();
  for (const r of LORE_RELATIONS) {
    assert.ok(!vistos.has(r.id), `identificador de relação duplicado: ${r.id}`);
    vistos.add(r.id);
  }
});

test("toda a relação aponta para entidades que existem", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(ENTITY_IDS.has(r.from), `${r.id}: origem inexistente (${r.from})`);
    assert.ok(ENTITY_IDS.has(r.to), `${r.id}: destino inexistente (${r.to})`);
  }
});

test("nenhuma relação aponta para si própria", () => {
  for (const r of LORE_RELATIONS) {
    assert.notEqual(r.from, r.to, `${r.id}: auto-ligação`);
  }
});

test("o tipo de cada relação é válido", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(
      LORE_RELATION_TYPES.includes(r.type),
      `${r.id}: tipo inválido (${r.type})`,
    );
  }
});

test("a confiança de cada relação é válida", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(
      LORE_CONFIDENCE_LEVELS.includes(r.confidence),
      `${r.id}: confiança inválida (${r.confidence})`,
    );
  }
});

test("cada relação tem sumário, evidência e incerteza", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(r.summary?.trim(), `${r.id}: sumário vazio`);
    assert.ok(r.evidence?.trim(), `${r.id}: evidência vazia`);
    assert.ok(r.uncertainty?.trim(), `${r.id}: incerteza vazia`);
  }
});

test("cada relação cita pelo menos uma fonte com URL válida", () => {
  for (const r of LORE_RELATIONS) {
    assert.ok(
      Array.isArray(r.sources) && r.sources.length > 0,
      `${r.id}: sem fontes`,
    );
    for (const s of r.sources) {
test("tipos não genealogicos não são nunca lineage", () => {
  for (const r of LORE_RELATIONS) {
    if (NON_LINEAGE.includes(r.type)) {
      assert.notEqual(r.type, "lineage", `${r.id}: tipo não pode ser lineage`);
      assert.notEqual(
        r.type,
        "shared_ancestry",
        `${r.id}: não é ancestralidade`,
      );
    }
  }
});

test("semelhança não é transformada em influência", () => {
  for (const r of LORE_RELATIONS) {
    if (r.type === "parallelism" || r.type === "thematic_similarity") {
      assert.notEqual(
        r.type,
        "influence",
        `${r.id}: semelhança não pode virar influência`,
      );
      assert.notEqual(
        r.type,
        "contact",
        `${r.id}: semelhança não pode virar contato`,
      );
    }
  }
});

test("paralelismos declaram que não provam origem comum", () => {
  for (const r of LORE_RELATIONS) {
    if (r.type === "parallelism" || r.type === "thematic_similarity") {
      const u = r.uncertainty.toLowerCase();
      assert.ok(
        u.includes("origem comum") ||
          u.includes("independente") ||
          u.includes("transmissão"),
        `${r.id}: paralelismo sem limite explícito sobre origem`,
      );
    }
  }
});

/**
 * As datas vivem nas entidades, e nem todas declaram um ano exato («Séculos
 * XIX» é honesto, mesmo sem dia). Onde não há ano nos dois lados, a direção é
 * declarada pelo autor da relação e não verificada aqui: inventar uma data
 * para fazer o teste passar seria pior do que a lacuna.
 */
test("earlier_version e later_version têm direção coerente", () => {
  const porId = new Map(ENTITIES.map((e) => [e.id, e]));
  const ano = (e) => {
    const m = /\b(1[0-9]{3})\b/.exec(e?.period ?? "");
    return m ? Number(m[1]) : null;
  };

  for (const r of LORE_RELATIONS) {
    if (r.type !== "earlier_version" && r.type !== "later_version") continue;
    assert.ok(porId.has(r.from) && porId.has(r.to), `${r.id}: entidades ausentes`);
    const a = ano(porId.get(r.from));
    const b = ano(porId.get(r.to));
    if (a === null || b === null) continue;
    if (r.type === "earlier_version") {
      assert.ok(
        a <= b,
        `${r.id}: "anterior" mas ${r.from} (${a}) > ${r.to} (${b})`,
      );
    } else {
      assert.ok(
        a >= b,
        `${r.id}: "posterior" mas ${r.from} (${a}) < ${r.to} (${b})`,
      );
    }
  }
});

/**
 * Onde os dois lados têm ano, a direção tem de bater certo. Existe pelo menos
 * uma relação verificada, senão este teste passaria a vazio.
 */
test("existe pelo menos uma linha de versão verificada por data", () => {
  const porId = new Map(ENTITIES.map((e) => [e.id, e]));
  const ano = (e) => /\b(1[0-9]{3})\b/.exec(e?.period ?? "") ? 1 : 0;

  const verificadas = LORE_RELATIONS.filter(
    (r) =>
      (r.type === "earlier_version" || r.type === "later_version") &&
      ano(porId.get(r.from)) &&
      ano(porId.get(r.to)),
  );
  assert.ok(
    verificadas.length > 0,
    "nenhuma relação de versão com datas nos dois lados",
  );
});

test("não há duas relações com a mesma direção e tipo", () => {
  const vistos = new Set();
  for (const r of LORE_RELATIONS) {
    const chave = `${r.from}|${r.to}|${r.type}`;
    assert.ok(!vistos.has(chave), `ligação duplicada: ${chave}`);
    vistos.add(chave);
  }
});

/**
 * O teste anterior só apanhava a MESMA direção. Um par ligado nos dois
 * sentidos com rótulos diferentes escapava-lhe: era o caso do ogro e da Baba
 * Iaga, que tinham thematic_similarity e parallelism para o mesmo par em
 * sentidos opostos.
 *
 * Não aplicamos a regra a todo o par: earlier_version e literary_adaptation
 * podem legitimamente falar do mesmo par, porque uma coisa é cronologia e a
 * outra é transformação de texto. O que não pode é o mesmo par ser descrito
 * por dois rótulos que dizem a mesma coisa, um de cada lado.
 */
const TIPOS_PARALELOS = ["parallelism", "thematic_similarity", "cultural_variant"];

test("nenhum par é ligado por dois rótulos que dizem o mesmo, em sentidos opostos", () => {
  const vistos = new Map();
  for (const r of LORE_RELATIONS) {
    if (!TIPOS_PARALELOS.includes(r.type)) continue;
    const par = [r.from, r.to].sort().join("~|~");
    const anterior = vistos.get(par);
    if (anterior) {
      throw new Error(
        `par descrito duas vezes: ${par} — "${anterior.type}" (${anterior.id}) e "${r.type}" (${r.id})`,
      );
    }
    vistos.set(par, r);
  }
  assert.ok(vistos.size > 0, "esperava relações de paralelismo");
});

/**
 * O texto visível é verificado, não o ficheiro: `findCorruption` sinaliza
 * `https` e os hífens dos identificadores, que são sintaxe, não texto.
 */
test("o texto da camada de lore não está corrompido", () => {
  const textos = [];
  for (const e of ENTITIES) {
    for (const v of Object.values(e)) {
      if (typeof v === "string") textos.push(v);
    }
  }
  for (const r of LORE_RELATIONS) {
    textos.push(r.summary, r.evidence, r.uncertainty, r.period);
  }
  assert.ok(textos.length > 80, `poucos textos extraídos (${textos.length})`);

  for (const t of textos) {
    assert.ok(!t.includes("\uFFFD"), `U+FFFD em "${t.slice(0, 60)}"`);
    const problemas = findCorruption(t);
    assert.deepEqual(
      problemas,
      [],
      `corrupção em "${t.slice(0, 60)}": ${problemas.join(", ")}`,
    );
  }
});
      assert.match(s.url, /^https:\/\//, `${r.id}: URL de fonte inválida`);
      assert.ok(s.title?.trim(), `${r.id}: fonte sem título`);
    }
  }
});