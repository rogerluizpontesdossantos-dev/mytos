// Auditoria do registro de imagens: confere se cada entrada tem
// arquivo web e mobile em disco, alem dos campos obrigatorios.
//
// Uso: node scripts/audit-images.mjs
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const src = readFileSync(path.join(ROOT, "lib", "images.ts"), "utf8");

// Cada entrada do registro comeca com `  {` seguido de quebra de linha
// (o arquivo usa CRLF, entao o padrao aceita \r\n ou \n).
const entries = src.split(/\r?\n  \{\r?\n/).slice(1);
const problems = [];

for (const entry of entries) {
  const id = (entry.match(/id:\s*"([^"]+)"/) || [])[1];
  const local = (entry.match(/local:\s*"([^"]+)"/) || [])[1];
  const localSm = (entry.match(/localSm:\s*"([^"]+)"/) || [])[1];
  const sourceUrl = (entry.match(/sourceUrl:\s*"([^"]+)"/) || [])[1];
  const license = (entry.match(/license:\s*"([^"]+)"/) || [])[1];
  const alt = (entry.match(/alt:\s*"([^"]+)"/) || [])[1];
  const credit = (entry.match(/credit:\s*"([^"]+)"/) || [])[1];

  if (!id) continue;

  for (const [campo, valor] of [
    ["local", local],
    ["localSm", localSm],
    ["sourceUrl", sourceUrl],
    ["license", license],
    ["alt", alt],
    ["credit", credit],
  ]) {
    if (!valor) problems.push(`${id}: campo ausente "${campo}"`);
  }

  for (const [rotulo, arquivo] of [
    ["web", local],
    ["mobile", localSm],
  ]) {
    if (!arquivo) continue;
    const caminho = path.join(ROOT, "public", arquivo.replace(/^\//, ""));
    if (!existsSync(caminho)) {
      problems.push(`${id}: arquivo ${rotulo} não existe (${arquivo})`);
    } else if (statSync(caminho).size < 5000) {
      problems.push(`${id}: arquivo ${rotulo} suspeito (${statSync(caminho).size} bytes)`);
    }
  }
}

if (problems.length) {
  console.error("x auditoria de imagens FALHOU:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

console.log(`ok: ${entries.length} imagens com arquivo, crédito e licença.`);