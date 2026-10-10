/**
 * Otimiza as imagens editoriais do MYTOS.
 *
 * Sem dependencias novas: usa o `sharp` que ja acompanha o Next.
 * Para cada imagem base em public/images/articles/:
 *   - <nome>.jpg      versao web  (largura maxima 1400px, q72 mozjpeg)
 *   - <nome>-sm.jpg   versao mobile (largura maxima 720px, q70 mozjpeg)
 *   - <nome>.webp     versao moderna (q70), SO quando >= 10% menor que o jpg
 *
 * A licenca de cada obra e do dominio publico, portanto redimensionar e
 * recomprimir e permitido.
 *
 * Os arquivos ORIGINAIS ficam em `.image-source/`, FORA de `public/`.
 * Antes de regenerar qualquer jpg ainda nao arquivado, o arquivo atual e
 * copiado para la: nada e perdido.
 *
 * REGRAS DE (RE)GERACAO (reproduzivel e auto-corretivo):
 *   1. jpg com largura > 1400px: regenera no padrao do pipeline.
 *   2. jpg > 20% maior que a saida esperada (mesma fonte, q72 mozjpeg):
 *      nao corresponde ao padrao; regenera.
 *   3. variante -sm ausente: gera.
 *   4. webp: so grava quando o ganho sobre o jpg for >= 10%; nunca gera
 *      arquivo maior ou praticamente igual (sem beneficio, sem cache extra).
 * Reexecutar sem mudanca no material de origem nao reprocessa nada.
 *
 * Uso: node scripts/optimize-images.mjs
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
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
const WEBP_QUALITY = 70;
/** Ganho minimo para justificar um arquivo .webp extra no build. */
const WEBP_MIN_GAIN = 0.1;
/** Tolerancia para considerar um jpg "dentro do padrao" do pipeline. */
const PIPELINE_TOLERANCE = 1.2;

if (!existsSync(ARTICLES_DIR)) {
  console.log("ok: nada em public/images/articles.");
  process.exit(0);
}

const kb = (bytes) => `${Math.round(bytes / 1024)}KB`;
const saved = (after, before) => Math.round((1 - after / before) * 100);

/**
 * Grava com nova tentativa: no Windows, indexador/antivirus podem segurar o
 * arquivo por instantes e derrubar a abertura com erro intermitente.
 */
async function writeWithRetry(destino, dados, tentativas = 8) {
  for (let i = 1; i <= tentativas; i++) {
    try {
      writeFileSync(destino, dados);
      return;
    } catch (erro) {
      if (i === tentativas) throw erro;
      await new Promise((r) => setTimeout(r, 250 * i));
    }
  }
}

/**
 * Dimensoes lidas direto do cabecalho, SEM sharp: o libvips mantem o handle
 * do arquivo de entrada aberto e o Windows impede reabrir o mesmo arquivo
 * para escrita dentro do mesmo processo. Ler bytes puros nao prende nada.
 */
function fileDimensions(caminho) {
  const buf = readFileSync(caminho);
  // PNG: assinatura + IHDR (width/height em 16..24).
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  // JPEG: percorre markers ate um SOF (0xC0..0xCF, exceto DHT/JPG/DAC).
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let pos = 2;
    while (pos + 9 < buf.length) {
      if (buf[pos] !== 0xff) {
        pos += 1;
        continue;
      }
      const marker = buf[pos + 1];
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: buf.readUInt16BE(pos + 5), width: buf.readUInt16BE(pos + 7) };
      }
      pos += 2 + buf.readUInt16BE(pos + 2);
    }
  }
  return { width: 0, height: 0 };
}

const files = readdirSync(ARTICLES_DIR, { recursive: true })
  .map((entry) => String(entry).replaceAll("\\", "/"))
  .filter((entry) => /\.(jpe?g|png)$/i.test(entry) && !/-sm\.(jpe?g|png)$/i.test(entry));

let regeneradas = 0;
let geradosSm = 0;
let geradosWebp = 0;

for (const relative of files) {
  const dir = path.join(ARTICLES_DIR, path.dirname(relative));
  const name = path.basename(relative);
  const base = name.replace(/\.(jpe?g|png)$/i, "");
  const isPng = /\.png$/i.test(name);

  const web = path.join(dir, isPng ? `${base}.png` : `${base}.jpg`);
  const mobile = path.join(dir, isPng ? `${base}-sm.png` : `${base}-sm.jpg`);
  const archived = path.join(SOURCE_DIR, `${base}.jpg`);
  const legado = path.join(dir, "source", `${base}.jpg`);

  if (!existsSync(web)) {
    console.warn(`aviso: ${base} nao encontrado em public/; pulando.`);
    continue;
  }

  if (!isPng) {
    // Garante o arquivo de procedencia ANTES de qualquer decisao: o sharp
    // apenas le `archived` daqui em diante, nunca o arquivo de destino
    // (o libvips prende o handle da entrada e o Windows bloqueia a
    // sobrescrita do mesmo arquivo no mesmo processo).
    if (!existsSync(archived)) {
      mkdirSync(SOURCE_DIR, { recursive: true });
      copyFileSync(existsSync(legado) ? legado : web, archived);
    }

    const { width: larguraAtual } = fileDimensions(web);
    const esperado = await sharp(archived)
      .rotate()
      .resize({ width: WEB_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: 72, mozjpeg: true, progressive: true })
      .toBuffer();

    const foraDoPadrao =
      larguraAtual > WEB_WIDTH ||
      statSync(web).size > esperado.length * PIPELINE_TOLERANCE;

    if (foraDoPadrao) {
      const antes = statSync(web).size;
      const webDados = await sharp(archived)
        .rotate()
        .resize({ width: WEB_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: 72, mozjpeg: true, progressive: true })
        .toBuffer();
      const mobileDados = await sharp(archived)
        .rotate()
        .resize({ width: MOBILE_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: 70, mozjpeg: true, progressive: true })
        .toBuffer();
      // Grava via Buffer: `toFile` do libvips falha de forma intermitente
      // ao sobrescrever arquivos grandes no Windows ("Invalid argument").
      await writeWithRetry(web, webDados);
      await writeWithRetry(mobile, mobileDados);
      regeneradas += 1;
      console.log(
        `resize: ${base}.jpg ${kb(antes)} -> ${kb(webDados.length)} (-${saved(webDados.length, antes)}%)`,
      );
    } else if (!existsSync(mobile)) {
      const mobileDados = await sharp(archived)
        .rotate()
        .resize({ width: MOBILE_WIDTH, withoutEnlargement: true })
        .jpeg({ quality: 70, mozjpeg: true, progressive: true })
        .toBuffer();
      await writeWithRetry(mobile, mobileDados);
      geradosSm += 1;
      console.log(`sm: ${base}-sm.jpg gerado`);
    }
  } else if (!existsSync(mobile)) {
    const mobileDados = await sharp(web).resize({ width: MOBILE_WIDTH }).png().toBuffer();
    await writeWithRetry(mobile, mobileDados);
    geradosSm += 1;
    console.log(`sm: ${base}-sm.png gerado`);
  }

  // WebP condicional: so entra no build se couber com folga no jpg/png.
  for (const [arquivo, sufixo] of [
    [web, ""],
    [mobile, "-sm"],
  ]) {
    if (!existsSync(arquivo)) continue;
    const alvo = path.join(dir, `${base}${sufixo}.webp`);
    const dados = await sharp(arquivo).webp({ quality: WEBP_QUALITY }).toBuffer();
    const referencia = statSync(arquivo).size;
    if (!existsSync(alvo)) {
      if (dados.length < referencia * (1 - WEBP_MIN_GAIN)) {
        await writeWithRetry(alvo, dados);
        geradosWebp += 1;
        console.log(
          `webp: ${base}${sufixo}.webp ${kb(dados.length)} (-${saved(dados.length, referencia)}% vs ${path.basename(arquivo)})`,
        );
      }
    } else if (statSync(alvo).size !== dados.length) {
      // O jpg mudou e o ganho justifica atualizar a variante moderna.
      if (dados.length < referencia * (1 - WEBP_MIN_GAIN)) {
        await writeWithRetry(alvo, dados);
        geradosWebp += 1;
        console.log(`webp: ${base}${sufixo}.webp atualizado`);
      } else {
        console.log(
          `webp: ${base}${sufixo}.webp mantido (ganho atual < ${WEBP_MIN_GAIN * 100}%)`,
        );
      }
    }
  }
}

console.log(
  `ok: ${files.length} imagens verificadas | ${regeneradas} regeneradas no padrao | ${geradosSm} variantes -sm criadas | ${geradosWebp} webp com ganho real.`,
);