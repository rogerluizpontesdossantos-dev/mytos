/**
 * Testes da Frente B: mitologias e universos ficcionais.
 *
 * O foco crítico é impedir três erros documentais: tratar uma criatura
 * fictícia como figura histórica; tratar uma expansão posterior como obra do
 * autor original; transformar uma teoria de leitores em facto.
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
  EXIGEM_FONTE,
  FICTION_KINDS,
  FICTION_NATURE,
  FICTION_RELATION_TYPES,
  TIPOS_HIPOTESE,
  isFictionGalho,
} from "../lib/fiction-lore.ts";
import { findCorruption } from "../scripts/check-stray-characters.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const data = readFileSync(path.join(ROOT, "lib/fiction-data.ts"), "utf8");

function extrairEntidades() {
  return data
    .split(": FictionEntity = {")
    .slice(1)
    .map((b) => {
      const campo = (n) => {
        const m = new RegExp(`\\b${n}: "([^"]*)"`).exec(b);
        return m ? m[1] : "";
      };
      return {
        id: campo("id"),
        name: campo("name"),
        kind: campo("kind"),
        nature: campo("nature"),
        description: campo("description"),
        bloco: b,
      };
    });
}

// Cada lote tem o seu proprio array. Junta-os todos para os testes.
function extrairRelacoes() {
  const todas = [];
  for (const m of data.matchAll(
    /FICTION_RELATIONS_(\w+): FictionRelation\[\] = \[([\s\S]*?)\n\];/g,
  )) {
    for (const r of m[2].matchAll(/\{[\s\S]*?\n  \},/g)) {
      const c = (n) => {
        const f = new RegExp(`${n}: "([^"]*)"`).exec(r[0]);
        return f ? f[1] : "";
      };
      todas.push({
        id: c("id"),
        from: c("from"),
        to: c("to"),
        type: c("type"),
        level: c("level"),
        evidence: c("evidence"),
        uncertainty: c("uncertainty"),
        bruto: r[0],
      });
    }
  }
  return todas;
}

/** Curiosidades de todos os lotes. */
function extrairCuriosidades() {
  const todas = [];
  for (const m of data.matchAll(
    /FICTION_CURIOSITIES_(\w+): FictionCuriosity\[\] = \[([\s\S]*?)\n\];/g,
  )) {
    for (const c of m[2].matchAll(/\{[\s\S]*?\n  \},/g)) {
      const k = /kind: "([^"]*)"/.exec(c[0]);
      const t = /text: "([^"]*)"/.exec(c[0]);
      const a = /aboutId: "([^"]*)"/.exec(c[0]);
      todas.push({
        kind: k ? k[1] : "",
        text: t ? t[1] : "",
        aboutId: a ? a[1] : "",
        bruto: c[0],
      });
    }
  }
  return todas;
}

const ENTIDADES = extrairEntidades();
const RELACOES = extrairRelacoes();
const CURIOSIDADES = extrairCuriosidades();
const IDS = new Set(ENTIDADES.map((e) => e.id));

/* ------------------------------------------------------------------ */
/* Integridade textual                                                  */
/* ------------------------------------------------------------------ */

test("não há resíduos de caracteres nos ficheiros de ficção", () => {
  for (const f of ["lib/fiction-lore.ts", "lib/fiction-data.ts"]) {
    const t = readFileSync(path.join(ROOT, f), "utf8");
    assert.ok(!t.includes("\uFFFD"), `${f}: U+FFFD`);
    for (const [nome, re] of [
      ["CJK", /[\u4e00-\u9fff\u3400-\u4dbf]/],
      ["cirílico", /[\u0400-\u04ff]/],
      ["kana", /[\u3040-\u30ff]/],
    ]) {
      assert.equal(t.match(re), null, `${f}: ${nome}`);
    }
  }
});

test("os acentos portugueses foram preservados", () => {
  const acentuadas = (data.match(/[\u00e0-\u00ff]/g) || []).length;
  assert.ok(acentuadas > 20, `poucos acentos (${acentuadas})`);
});

test("o texto das entidades não está corrompido", () => {
  for (const e of ENTIDADES) {
    for (const t of [e.name, e.description]) {
      assert.deepEqual(findCorruption(t), [], `corrupção em "${t}"`);
    }
  }
});

/* ------------------------------------------------------------------ */
/* Entidades                                                            */
/* ------------------------------------------------------------------ */

test("existem entidades de ficção registadas", () => {
  assert.ok(ENTIDADES.length > 0, "esperava entidades");
});

test("os identificadores são únicos", () => {
  const ids = ENTIDADES.map((e) => e.id);
  assert.equal(new Set(ids).size, ids.length, "ids repetidos");
});

test("toda a entidade tem nome, descrição, categoria e natureza", () => {
  for (const e of ENTIDADES) {
    assert.ok(e.id.trim(), "entidade sem id");
    assert.ok(e.name.trim(), `${e.id}: sem nome`);
    assert.ok(e.description.trim(), `${e.id}: sem descrição`);
    assert.ok(FICTION_KINDS.includes(e.kind), `${e.id}: categoria inválida`);
    assert.ok(
      FICTION_NATURE.includes(e.nature),
      `${e.id}: natureza inválida (${e.nature})`,
    );
  }
});

test("toda a criatura é marcada como fictícia", () => {
  for (const e of ENTIDADES.filter((x) => x.kind === "criatura")) {
    assert.equal(
      e.nature,
      "fictional",
      `${e.id}: criatura não marcada como fictícia`,
    );
  }
});

test("os autores são pessoas reais, nunca criaturas", () => {
  for (const e of ENTIDADES.filter((x) => x.kind === "autor")) {
    assert.equal(
      e.nature,
      "real_person",
      `${e.id}: autor não marcado como pessoa real`,
    );
/* ------------------------------------------------------------------ */
/* Relações                                                            */
/* ------------------------------------------------------------------ */

test("as relações têm tipo e nível válidos", () => {
  for (const r of RELACOES) {
    assert.ok(
      FICTION_RELATION_TYPES.includes(r.type),
      `${r.id}: tipo inválido (${r.type})`,
    );
    assert.ok(
      EVIDENCE_LEVELS.includes(r.level),
      `${r.id}: nível inválido (${r.level})`,
    );
  }
});

test("nenhuma relação aponta para entidade inexistente", () => {
  for (const r of RELACOES) {
    assert.ok(IDS.has(r.from), `${r.id}: origem inexistente (${r.from})`);
    assert.ok(IDS.has(r.to), `${r.id}: destino inexistente (${r.to})`);
  }
});

test("não há auto-relações", () => {
  for (const r of RELACOES) {
    assert.notEqual(r.from, r.to, `${r.id}: auto-relação`);
  }
});

test("nenhuma relação de ficção desenha descendência", () => {
  for (const t of FICTION_RELATION_TYPES) {
    assert.equal(isFictionGalho(t), false, `${t} desenha galho`);
  }
  assert.ok(!data.includes('type: "lineage"'), "uso de lineage em ficção");
  assert.ok(
    !data.includes('type: "shared_ancestry"'),
    "uso de shared_ancestry em ficção",
  );
});

test("toda relação tem evidência e incerteza declaradas", () => {
  for (const r of RELACOES) {
    assert.ok(r.evidence.trim(), `${r.id}: sem evidência`);
    assert.ok(r.uncertainty.trim(), `${r.id}: sem incerteza declarada`);
  }
});

test("documented_influence exige fonte explícita", () => {
  for (const r of RELACOES) {
    if (!EXIGEM_FONTE.includes(r.type)) continue;
    assert.ok(
      r.bruto.includes("sources: [SRC_"),
      `${r.id}: influência documentada sem fonte`,
    );
  }
});

test("as relações de hipótese avisam no texto", () => {
  for (const r of RELACOES) {
    if (!TIPOS_HIPOTESE.includes(r.type)) continue;
    const u = r.uncertainty.toUpperCase();
    assert.ok(
      u.includes("NÃO") ||
        u.includes("NAO") ||
        u.includes("HIPOTESE") ||
        u.includes("NAO PROVA"),
      `${r.id}: relação de hipótese sem aviso explícito`,
    );
  }
});

test("semelhança temática não é influência", () => {
  for (const r of RELACOES) {
    if (r.type !== "thematic_similarity") continue;
    assert.notEqual(
      r.type,
      "documented_influence",
      `${r.id}: semelhança virou influência`,
    );
  }
});

/* ------------------------------------------------------------------ */
/* As camadas anteriores continuam intactas                            */
/* ------------------------------------------------------------------ */

test("os 5 santos e as 21 relações de lore continuam presentes", () => {
  const s = readFileSync(path.join(ROOT, "lib/saints-data.ts"), "utf8");
  const santos = (s.match(/_ENTIDADE: SaintEntity = \{/g) || []).length;
  assert.equal(santos, 5, `santos: ${santos}`);

  const l = readFileSync(path.join(ROOT, "lib/lore-data.ts"), "utf8");
  const rel = (l.match(/^    id: "lore-/gm) || []).length;
  assert.equal(rel, 20, `relações de lore: ${rel}`);
});

test("a árvore religiosa continua intacta", () => {
  const r = readFileSync(path.join(ROOT, "lib/religion-tree.ts"), "utf8");
  const nos = (r.match(/^    id: "/gm) || []).length;
  assert.ok(nos >= 62, `nós religiosos: ${nos}`);
});

test("a camada de ficção não toca a camada de mito", () => {
  const lore = readFileSync(path.join(ROOT, "lib/mythology-lore.ts"), "utf8");
  assert.ok(
    !lore.includes("FICTION_"),
    "mythology-lore foi contaminado pela camada de ficção",
  );
});

/* ------------------------------------------------------------------ */
/* Curiosidades                                                         */
/* ------------------------------------------------------------------ */

test("toda a curiosidade tem texto, categoria e fonte", () => {
  for (const c of CURIOSIDADES) {
    assert.ok(c.text.trim(), "curiosidade sem texto");
    assert.ok(c.kind.trim(), "curiosidade sem categoria");
    assert.ok(
      c.bruto.includes("sources: [SRC_"),
      `curiosidade sem fonte: ${c.text.slice(0, 40)}`,
    );
  }
});

test("toda a curiosidade aponta para uma entidade existente", () => {
  for (const c of CURIOSIDADES) {
    assert.ok(IDS.has(c.aboutId), `curiosidade sobre id inexistente: ${c.aboutId}`);
  }
});

test("as categorias de curiosidade são conhecidas", () => {
  const validas = [
    "primeira_aparicao",
    "mudanca_de_nome",
    "mudanca_de_aparencia",
    "mudanca_de_producao",
    "diferenca_texto_adaptacao",
    "declaracao_do_autor",
    "referencia_confirmada",
    "erro_corrigido",
  ];
  for (const c of CURIOSIDADES) {
    assert.ok(validas.includes(c.kind), `categoria inválida: ${c.kind}`);
  }
});

test("as entidades do universo de Tolkien existem", () => {
  const tolkien = ENTIDADES.find((e) => /tolkien/i.test(e.id));
  const orc = ENTIDADES.find((e) => /orc-tolkien/i.test(e.id));
  assert.ok(tolkien, "Tolkien não registado");
  assert.ok(orc, "orc de Tolkien não registado");
  assert.equal(tolkien.nature, "real_person", "Tolkien não é pessoa real");
  assert.equal(orc.nature, "fictional", "orc não é fictício");
});
    assert.notEqual(e.kind, "criatura", `${e.id}: autor como criatura`);
  }
});

test("toda a entidade tem fonte com URL https", () => {
  for (const e of ENTIDADES) {
    assert.ok(e.bloco.includes("sources: [SRC_"), `${e.id}: sem fontes`);
  }
  for (const u of data.matchAll(/url: "([^"]+)"/g)) {
    assert.match(u[1], /^https:\/\//, `URL inválida: ${u[1]}`);
  }
});