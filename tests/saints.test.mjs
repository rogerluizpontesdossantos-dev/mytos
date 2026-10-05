/**
 * Testes da camada de santos.
 *
 * Foco em três coisas: a integridade textual, a disciplina editorial (toda a
 * afirmação tem de dizer de quem vem) e a ausência de descendência inventada.
 *
 * Requer `--experimental-strip-types`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  EVIDENCE_LEVELS,
  SAINT_CONFIDENCE_LEVELS,
  SAINT_KINDS,
  SAINT_RELATION_TYPES,
  isSaintGalho,
} from "../lib/saints-lore.ts";
import { findCorruption } from "../scripts/check-stray-characters.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");

const fonte = readFileSync(path.join(ROOT, "lib/saints-data.ts"), "utf8");

/** Extrai as entidades geradas do ficheiro, sem depender de executar TS. */
function extrairEntidades() {
  const blocos = fonte.split("_ENTIDADE: SaintEntity = {").slice(1);
  return blocos.map((b) => {
    const campo = (n) => {
      const m = new RegExp(`\\b${n}: "([^"]*)"`).exec(b);
      return m ? m[1] : "";
    };
    return {
      id: campo("id"),
      name: campo("name"),
      kind: campo("kind"),
      period: campo("period"),
      region: campo("region"),
      description: campo("description"),
      confidence: campo("confidence"),
    };
  });
}

const ENTIDADES = extrairEntidades();

/* ------------------------------------------------------------------ */
/* Integridade textual                                                  */
/* ------------------------------------------------------------------ */

test("não há U+FFFD nos ficheiros de santos", () => {
  for (const f of ["lib/saints-lore.ts", "lib/saints-data.ts"]) {
    const t = readFileSync(path.join(ROOT, f), "utf8");
    assert.ok(!t.includes("\uFFFD"), `${f}: U+FFFD`);
  }
});

test("não há resíduos CJK, cirílicos ou outros alfabetos acidentais", () => {
  const alvos = [
    ["CJK", /[\u4e00-\u9fff\u3400-\u4dbf]/],
    ["cirílico", /[\u0400-\u04ff]/],
    ["kana", /[\u3040-\u30ff]/],
    ["hangul", /[\uac00-\ud7af]/],
    ["hebraico", /[\u0590-\u05ff]/],
  ];
  for (const f of ["lib/saints-lore.ts", "lib/saints-data.ts"]) {
    const t = readFileSync(path.join(ROOT, f), "utf8");
    for (const [nome, re] of alvos) {
      const m = t.match(re);
      assert.equal(m, null, `${f}: ${nome} (${m ? m[0] : ""})`);
    }
  }
});

test("os acentos portugueses foram preservados, não convertidos", () => {
  const t = readFileSync(path.join(ROOT, "lib/saints-data.ts"), "utf8");
  const acentuadas = (t.match(/[\u00e0-\u00ff]/g) || []).length;
  assert.ok(acentuadas > 50, `poucos acentos (${acentuadas})`);
});

test("o texto das entidades não está corrompido", () => {
  for (const e of ENTIDADES) {
    for (const t of [e.name, e.description, e.period, e.region]) {
      if (!t) continue;
      assert.deepEqual(findCorruption(t), [], `corrupção em "${t}"`);
    }
  }
});

/* ------------------------------------------------------------------ */
/* Disciplina editorial                                                 */
/* ------------------------------------------------------------------ */

test("existem entidades de santos registadas", () => {
  assert.ok(ENTIDADES.length > 0, "esperava entidades");
});

test("os identificadores são únicos", () => {
  const ids = ENTIDADES.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, "ids repetidos");
});

test("toda a entidade tem nome e descrição", () => {
  for (const e of ENTIDADES) {
    assert.ok(e.id.trim(), "entidade sem id");
    assert.ok(e.name.trim(), `${e.id}: sem nome`);
    assert.ok(e.description.trim(), `${e.id}: sem descrição`);
  }
});

test("toda a entidade tem categoria válida", () => {
  for (const e of ENTIDADES) {
    assert.ok(
      SAINT_KINDS.includes(e.kind),
      `${e.id}: categoria inválida (${e.kind})`,
    );
  }
});

test("toda a entidade tem confiança válida", () => {
  for (const e of ENTIDADES) {
    assert.ok(
      SAINT_CONFIDENCE_LEVELS.includes(e.confidence),
      `${e.id}: confiança inválida (${e.confidence})`,
    );
  }
});
test("TODO claim tem attribution, nível de evidência e fonte", () => {
  const blocos = [...fonte.matchAll(/claim: "([^"]*)"/g)];
  assert.ok(blocos.length > 0, "esperava claims");

  for (const b of blocos) {
    const janela = fonte.slice(b.index, b.index + 600);
    assert.match(
      janela.slice(0, 400),
      /attribution: "[^"]+"/,
      `claim sem attribution: "${b[1].slice(0, 50)}"`,
    );
    assert.match(
      janela,
      /level: "[a-z_]+"/,
      `claim sem nível: "${b[1].slice(0, 50)}"`,
    );
    assert.match(janela, /sources: \[SRC_\w+\]/, "claim sem fonte");
  }
});

test("todo nível de evidência usado é válido", () => {
  for (const m of fonte.matchAll(/level: "([^"]+)"/g)) {
    assert.ok(EVIDENCE_LEVELS.includes(m[1]), `nível inválido (${m[1]})`);
  }
});

test("toda fonte tem título e URL https", () => {
  const urls = [...fonte.matchAll(/url: "([^"]+)"/g)];
  assert.ok(urls.length > 0, "esperava fontes");
  for (const u of urls) {
    assert.match(u[1], /^https:\/\//, `URL inválida: ${u[1]}`);
  }
  for (const t of fonte.matchAll(/title: "([^"]*)"/g)) {
    assert.ok(t[1].trim().length > 3, "fonte sem título útil");
  }
});

/* ------------------------------------------------------------------ */
/* Nenhuma descendência inventada                                       */
/* ------------------------------------------------------------------ */

test("nenhum tipo de relação de santos desenha descendência", () => {
  for (const t of SAINT_RELATION_TYPES) {
    assert.equal(isSaintGalho(t), false, `${t} desenha galho`);
  }
  assert.equal(isSaintGalho("lineage"), true, "lineage devia ser galho");
});

test("nenhuma entidade usa relações genealógicas", () => {
  assert.ok(!fonte.includes('type: "lineage"'), "uso de lineage");
  assert.ok(!fonte.includes('type: "shared_ancestry"'), "uso de ancestry");
});

/* ------------------------------------------------------------------ */
/* As camadas anteriores continuam intactas                            */
/* ------------------------------------------------------------------ */

test("as relações de lore continuam presentes", () => {
  const l = readFileSync(path.join(ROOT, "lib/lore-data.ts"), "utf8");
  const rel = (l.match(/^    id: "lore-/gm) || []).length;
  // Eram 21. Uma foi removida em 2026-10: o par ogro/Baba Iaga estava ligado
  // duas vezes, em sentidos opostos e com rótulos diferentes
  // (thematic_similarity e parallelism). Ficou uma só.
  assert.equal(rel, 20, `relações de lore: ${rel}`);
});

test("os nós religiosos continuam presentes", () => {
  const r = readFileSync(path.join(ROOT, "lib/religion-tree.ts"), "utf8");
  const nos = (r.match(/^    id: "/gm) || []).length;
  assert.ok(nos >= 62, `nós religiosos: ${nos}`);
});

test("a categoria figura_historica continua disponível", () => {
  const l = readFileSync(path.join(ROOT, "lib/saints-lore.ts"), "utf8");
  assert.ok(l.includes("figura_historica"), "figura_historica em falta");
});

test("Hipátia não é classificada como santa", () => {
  const h = ENTIDADES.find((e) => /hipatia/i.test(e.id));
  assert.ok(h, "Hipátia não encontrada");
  assert.notEqual(h.kind, "santo", "Hipátia classificada como santa");
});

/* ------------------------------------------------------------------ */
/* Aprofundamento do lote                                             */
/* ------------------------------------------------------------------ */

/**
 * As versões das histórias são a parte que antes nunca era preenchida. Cada
 * uma tem de estar ligada a uma entidade que exista de facto.
 */
test("as versões de história existem e apontam para entidades registadas", async () => {
  const { SAINT_STORY_VERSIONS } = await import("../lib/saints-data.ts");
  assert.ok(SAINT_STORY_VERSIONS.length > 0, "esperava versões");

  const ids = new Set(ENTIDADES.map((e) => e.id));
  for (const v of SAINT_STORY_VERSIONS) {
    assert.ok(ids.has(v.saintId), `${v.id}: entidade inexistente (${v.saintId})`);
    assert.ok(v.title.trim().length > 3, `${v.id}: título curto`);
    assert.ok(v.period.trim().length > 2, `${v.id}: sem período`);
    assert.ok(v.summary.trim().length > 30, `${v.id}: resumo curto`);
    assert.ok(v.level, `${v.id}: sem nível de evidência`);
    assert.ok(
      EVIDENCE_LEVELS.includes(v.level),
      `${v.id}: nível inválido (${v.level})`,
    );
    assert.deepEqual(findCorruption(v.summary), [], `${v.id}: resumo corrompido`);
    assert.deepEqual(findCorruption(v.title), [], `${v.id}: título corrompido`);
  }
});

test("os identificadores das versões são únicos", async () => {
  const { SAINT_STORY_VERSIONS } = await import("../lib/saints-data.ts");
  const vistos = new Set();
  for (const v of SAINT_STORY_VERSIONS) {
    assert.ok(!vistos.has(v.id), `versão duplicada: ${v.id}`);
    vistos.add(v.id);
  }
});

/**
 * Nenhuma relação pode afirmar descendência, e a verificação tem de ser sobre o
 * ficheiro inteiro: uma relação nova com lineage passaria despercebida se só
 * verificássemos a primeira ocorrência.
 */
test("a camada de santos tem contexto histórico em todas as entidades", async () => {
  const mod = await import("../lib/saints-data.ts");
  const todas = Object.entries(mod).filter(
    ([, v]) => v && typeof v === "object" && v.id && v.documented !== undefined,
  );
  assert.ok(todas.length >= 5, `esperava 5 entidades, encontrei ${todas.length}`);
  for (const [nome, e] of todas) {
    assert.ok(
      (e.historicalContext || "").trim().length > 20,
      `${nome}: sem contexto histórico`,
    );
    assert.ok(
      (e.description || "").trim().length > 30,
      `${nome}: descrição curta`,
    );
  }
});