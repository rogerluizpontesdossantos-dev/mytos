/**
 * Otimiza as imagens editoriais do MYTOS.
 *
 * Sem dependencias novas: usa o `sharp` que ja acompanha o Next.
 * Gera, para cada original em public/images/articles/:
 *   - <nome>.jpg      versao web  (largura maxima 1400px)
 *   - <nome>-sm.jpg   versao mobile (largura maxima 720px)
 *
 * A licenca de cada obra e do dominio publico, portanto redimensionar e
 * recomprimir e permitido.
 *
 * Os arquivos ORIGINAIS ficam em `.image-source/`, FORA de `public/`.
 * Isso e intencional: tudo o que esta em `public/` e publicado no export
 * estatico, e os originais (mais de 2 MB) nao devem inchar esse volume nem
 * ser reprocessados pelo proprio script.
 *
 * O script e idempotente: reexecuta-lo nao reprocessa as saidas.
 *
 * Uso: node scripts/optimize-images.mjs
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTICLES_DIR = path.join(ROOT, "public", "images", "articles");
/** Originais preservados fora do `public/`, para conferencia de procedencia. */
const SOURCE_DIR = path.join(ROOT, ".image-source", "articles");

const WEB_WIDTH = 1400;
const MOBILE_WIDTH = 720;

if (!existsSync(ARTICLES_DIR)) {
  console.log("ok: nada em public/images/articles.");
  process.exit(0);
}

const files = readdirSync(ARTICLES_DIR, { recursive: true })
  .map((entry) => String(entry))
  .filter((entry) => /\.jpe?g$/i.test(entry) && !/-sm\.jpe?g$/i.test(entry));

for (const relative of files) {
  const dir = path.dirname(path.join(ARTICLES_DIR, relative));
  const base = path.basename(relative, path.extname(relative));

  const web = path.join(dir, `${base}.jpg`);
  const mobile = path.join(dir, `${base}-sm.jpg`);

  // Ja existe saida web E mobile: nada a fazer. Mantem o script idempotente.
  if (existsSync(web) && existsSync(mobile)) {
    console.log(`skip: ${base}.jpg (ja otimizada)`);
    continue;
  }

  // Procura o original no arquivo preservado ou, em migracoes antigas, na
  // propria pasta de destino (ex.: public/**/source).
  const original = [
    path.join(SOURCE_DIR, `${base}.jpg`),
    path.join(dir, "source", `${base}.jpg`),
    web,
  ].find((candidate) => existsSync(candidate));

  if (!original) {
    console.warn(`aviso: original de ${base}.jpg nao encontrado; pulando.`);
    continue;
  }

  mkdirSync(SOURCE_DIR, { recursive: true });
  const archived = path.join(SOURCE_DIR, `${base}.jpg`);
  if (original !== archived) copyFileSync(original, archived);

  const meta = await sharp(archived).metadata();

  await sharp(archived)
    .rotate()
    .resize({ width: WEB_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 72, mozjpeg: true, progressive: true })
    .toFile(web);

  await sharp(archived)
    .rotate()
    .resize({ width: MOBILE_WIDTH, withoutEnlargement: true })
    .jpeg({ quality: 70, mozjpeg: true, progressive: true })
    .toFile(mobile);

  console.log(
    `ok: ${base}.jpg  ${meta.width}x${meta.height} -> web ${WEB_WIDTH}px / mobile ${MOBILE_WIDTH}px`,
  );
}

/** Avisa se algum original ficou para dentro de `public/`. */
for (const entry of readdirSync(ARTICLES_DIR, { recursive: true })) {
  const full = path.join(ARTICLES_DIR, String(entry));
  if (statSync(full).isDirectory() && path.basename(full) === "source") {
    console.warn(`aviso: original ainda dentro de public/: ${full}`);
  }
}