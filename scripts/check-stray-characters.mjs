// Verifica corrupcao de escrita no conteudo editorial.
//
// Este script e a FONTE UNICA dessa regra: `validate:content.mjs` o importa
// e aborta o build se ele acusar alguma linha. Nao existe um segundo sistema
// paralelo.
//
// O objetivo e detectar CORRUPCAO, e nao "qualquer coisa que nao seja
// portugues". Por isso a regra nao proibe palavra estrangeira: nomes proprios,
// titulos de obras, nome de instituicoes, termos tecnicos e latim sao
// legitimamente aceitos. O que se rejeita e:
//   - alfabetos que nao tem lugar algum em texto editorial em portugues
//     (cirilico, arabe, CJK, hebraico, coreano...);
//   - mojibake e caracteres de substituicao/invisiveis;
//   - residuos de geracao automatica: palavra em ingles grudada no meio de
//     uma frase portuguesa, ou sequencias que nao formam palavra nenhuma.
//
// Uso: node scripts/check-stray-characters.mjs

import { pathToFileURL } from "node:url";

/** Campos de texto propriamente ditos (nao URLs, nao slugs, nao ids). */
const FIELDS = ["title", "excerpt", "question"];

/**
 * Retorna a lista de problemas encontrados em um texto.
 * Exposto para os testes.
 */
export function findCorruption(text) {
  const problems = [];
  if (typeof text !== "string" || !text) return problems;

  // --- 1. Caracteres de substituicao e invisiveis -------------------------
  // U+FFFD (substitution), U+FEFF (BOM) e a faixa "zero-width".
  //   Sao sempre residuo de geracao ou de encoding.
  const CPS_INVISIVEL = new Set([
    0xfffd, 0xfeff, 0x200b, 0x200c, 0x200d, 0x2060, 0x00ad,
  ]);

  // --- 2. Mojibake ------------------------------------------------------
  // O padrao classico de latin-1 lido como utf-8 produz sequencias do tipo
  // U+00C3 seguido de U+0080..BF, repetidas. E por isso que a busca e feita
  // por codigo, e nao por texto.
  //
  // O criterio e ADJACENCIA, nao o numero de vogais acentuadas.
  // Mojibake reproduz um caractere acentuado como DOIS bytes: um byte
  // inicial C2/C3 seguido de um byte de 0x80 a 0xBF. Em "cerÃ¢mica" isso
  // da "C3 A2 C2 A2": dois bytes iniciais encostados, o que nao acontece
  // em portugues — cada caractere acentuado ocupa dois bytes e o byte
  // seguinte e uma letra normal.
  //
  // O criterio simples de "C3 seguido de byte alto" nao serve, porque em
  // "instrucoes" ou "traducao" esse par e a propria letra acentuada em
  // UTF-8. Por isso a janela e de tres caracteres: em portugues os bytes
  // iniciais ficam separados, em mojibake ficam colados.
  const ehMojibake = (cps) =>
    cps.some(
      (cp, i) =>
        (cp === 0x00c3 || cp === 0x00c2) &&
        cps[i + 1] >= 0x0080 &&
        cps[i + 1] <= 0x00bf &&
        (cps[i + 2] === 0x00c3 || cps[i + 2] === 0x00c2) &&
        cps[i + 3] >= 0x0080 &&
        cps[i + 3] <= 0x00bf,
    );

  // --- 3. Alfabetos sem lugar no conteudo -------------------------------
  // Os intervalos sao comparados por codigo numerico, sem escapes no fonte.
  // Isso e deliberado: um escape mal gravado vira texto literal e a regra
  // falha em silencio — justamente o tipo de falha invisivel que estas
  // regras existem para pegar.
  const ALFABETOS = [
    ["arábico", [[0x600, 0x6ff], [0x750, 0x77f], [0x8a0, 0x8ff]]],
    ["hebraico", [[0x590, 0x5ff]]],
    ["cirílico", [[0x400, 0x4ff]]],
    ["grego", [[0x370, 0x3ff], [0x1f00, 0x1fff]]],
    ["CJK/japonês/chinês", [[0x3040, 0x30ff], [0x3400, 0x4dbf], [0x4e00, 0x9fff], [0xf900, 0xfaff]]],
    ["coreano", [[0x1100, 0x11ff], [0x3130, 0x318f], [0xac00, 0xd7af]]],
    ["devanagari", [[0x900, 0x97f]]],
    ["tailandês", [[0xe00, 0xe7f]]],
  ];

  const cps = [...text].map((c) => c.codePointAt(0));

  // --- 1b. Caracteres de controle C0 e DEL ---------------------------------
  // Regressao real: o artigo "Gilgamesh e Noe", ja publicado em producao,
  // trazia U+0003 no lugar de varias letras acentuadas. Visualmente o leitor
  // viava um texto com simbolos estranhos, e nenhuma regra existente pegava:
  // U+0003 nao e mojibake, nao e maiuscula no meio da palavra e nao forma
  // sequencia sem vogal.
  //
  // A regra nao tem falso positivo possivel: nenhum texto editorial contem
  // caractere de controle. Tab, quebra de linha e retorno de carro sao os
  // unicos admitidos, porque sao os unicos que a formatacao de um paragrafo
  // usa — e o corpo do artigo passou a aceitar "\n\n" como separador de
  // paragrafo com a introdução de links internos.
  for (const cp of cps) {
    if ((cp < 0x20 && cp !== 0x09 && cp !== 0x0a && cp !== 0x0d) || cp === 0x7f) {
      problems.push(
        `caractere de controle U+${cp.toString(16).toUpperCase().padStart(4, "0")} — residuo de encoding`,
      );
      break;
    }
  }

  for (const cp of cps) {
    if (CPS_INVISIVEL.has(cp)) {
      problems.push(`caractere de substituição/invisível (U+${cp.toString(16).toUpperCase()})`);
      break;
    }
  }

  if (ehMojibake(cps)) {
    problems.push("mojibake (sequência de latin-1 reinterpretado)");
  }

  for (const [nome, intervalos] of ALFABETOS) {
    if (cps.some((cp) => intervalos.some(([ini, fim]) => cp >= ini && cp <= fim))) {
      problems.push(`caractere ${nome} inesperado`);
    }
  }

  // --- 4. Residuo de geracao automatica ---------------------------------
  // --- 4. Residuo de geracao automatica ---------------------------------
  // 4a. Token SEM VOGAL nenhuma, com quatro ou mais consoantes.
  //     E o criterio que separa residuo de nome proprio: "Christopher" tem
  //     vogais e passa, "ascdr" nao tem nenhuma e nao existe em portugues.
  const semVogal = (text.match(/\b[a-zà-ÿ]{4,}\b/gi) ?? []).find(
    (token) => !/[aeiouáàâãéêíóôõúü]/i.test(token),
  );
  if (semVogal) {
    problems.push(`sequência sem palavra ("${semVogal}") — resíduo de geração`);
  }

  // 4b. Palavra em ingles colada no meio de frase portuguesa.
  //     Indice SMALL e auditado de residuos ja vistos: cada entrada e uma
  //     palavra inglesa inexistente em portugues que, sozinha, denuncia
  //     geracao automatica. Palavras inglesas legitimas (nomes proprios,
  //     titulos de obra, termos tecnicos) NAO entram no indice.
  const RESIDUOS_INGLES = new Set([
    // Verbos e auxiliares muito comuns em geracao automatica.
    "unable", "graduation", "graduated", "belonging", "belonged",
    "conceived", "devoted", "serving", "served", "seeking", "sought",
    "speaking", "spoken", "teaching", "taught", "throwing", "thrown",
    "bringing", "brought", "holding", "held", "standing", "stood",
    "hidden", "hiding", "chosen", "choosing", "broken", "breaking",
    "fallen", "risen", "refering", "begining", "occured", "occuring",
    "seperated", "occassion", "neccessary", "existance", "recieve",
    "acheive", "witness", "witnesses", "quotation", "quotations",
    "manuscript", "excavation", "civilisation", "civilization",
    // Historicos (lista original, mantida).
    "holiness", "eferencing", "individuals", "ascdr",
    "captives", "vases", "peanut",
  ]);
  for (const residuo of RESIDUOS_INGLES) {
    if (new RegExp(`(?<!\\p{L})${residuo}(?!\\p{L})`, "iu").test(text)) {
      problems.push(`palavra em inglês "${residuo}" no meio de frase portuguesa`);
    }
  }

  // 4c. Colagem por ponto no meio de uma palavra.
  //     Exemplo real publicado no acervo: "o animal de.zoológico". Em
  //     portugues o ponto so encerra frase e e seguido de espaco; um ponto
  //     entre duas sequencias de letras e residuo de geracao.
  //
  //     Excecao: dominios como "commons.wikimedia.org" e extensoes como
  //     "imagem.jpg" tambem sao trechos colados por ponto. O que os separa
  //     e o ULTIMO segmento: se ele for um TLD ou extensao conhecida,
  //     trata-se de endereco, nao de residuo.
  const TLD = new Set([
    // Dominios.
    "com", "br", "org", "net", "gov", "edu", "int", "mil", "info", "io",
    "pt", "es", "fr", "de", "uk", "us", "ca", "it", "jp", "cn", "wiki",
    // Extensoes de arquivo.
    "html", "htm", "pdf", "jpg", "jpeg", "png", "webp", "xml", "json",
    "aspx", "txt", "svg", "gif",
  ]);
  const pontoDentro = (text.match(/\p{L}[\p{L}.]*\.\p{L}{2,}/gu) ?? []).find(
    (achado) => !TLD.has(achado.split(".").pop().toLowerCase()),
  );
  if (pontoDentro) {
    problems.push(
      `palavra colada por ponto ("${pontoDentro[0]}") — resíduo de geração`,
    );
  }

  // 4d. Composto hifenizado minusculo inserido no meio de frase.
  //     Só e acusado quando um dos lados e palavra inglesa conhecida, para
  //     nao reprovar "norte-americana", "Shipibo-Conibo" ou "Piauí-Maranhão",
  //     que sao formas legitimas em portugues.
  const hifen = text.match(/\b[a-zà-ÿ]{2,}-[a-zà-ÿ]{2,}\b/g) ?? [];
  for (const composto of hifen) {
    const ladoDireito = composto.split("-")[1].toLowerCase();
    if (RESIDUOS_INGLES.has(ladoDireito)) {
      problems.push(`composto com hífen minúsculo ("${composto}") — resíduo de geração`);
    }
  }

  // 4e. Grudagem de palavra inglesa em maiuscula no meio de outra palavra.
  //     Exemplo real: "dasDependency", "reiCollector". Regra restrita de
  //     proposito: so acusa quando a metade final e uma palavra inglesa
  //     inequivoca do conjunto abaixo. Uma regra que accuse QUALQUER
  //     maiuscula no meio da palavra reprovaria "ageSim", "monSin" e outros
  //     identificadores legitimos, que ja sao aceitos pelos testes.
  const INGLES_EQUIVOCO = new Set([
    "calling", "collector", "dependency", "dependant", "telling",
    "walking", "reading", "writing", "looking", "listing", "holding",
    "whose", "whosever", "something", "nothing", "anything", "everything",
    "someone", "everyone", "because", "although", "though",
  ]);
  const grudadas = text.match(/\b[a-zà-ÿ]{2,}[A-Z][a-zà-ÿ]{2,}\b/gu) ?? [];
  for (const palavra of grudadas) {
    const metadeFinal = palavra.replace(/^[a-zà-ÿ]+/, "").toLowerCase();
    if (INGLES_EQUIVOCO.has(metadeFinal)) {
      problems.push(
        `palavra inglesa grudada no meio da palavra ("${palavra}") — residuo de geracao`,
      );
    }
  }

  // 4f. Palavra inglesa estrutural solta no MEIO de uma frase em portugues.
  //     Exemplo real: "manda Calling Utnapishtim derrubar a casa".
  //     So e contada a partir da segunda posicao da frase: no inicio de uma
  //     frase, a palavra pode legitimamente pertencer a um titulo em ingles
  //     citado, como "The Ancient Central Andes continua sendo a referencia".
  const PALAVRAS_INGLESES = new Set([
    "whose", "whom", "there", "their", "them", "they", "would", "should",
    "could", "shall", "which", "while", "whosever", "calling",
  ]);
  const soltas = text.split(/(?<=[.!?])\s+|\s+/).filter(Boolean);
  let comecouFrase = true;
  for (const [indice, token] of soltas.entries()) {
    const limpa = token.replace(/[^\p{L}]/gu, "").toLowerCase();
    // Token em posicao de inicio de frase: nao se acusa, porque pode
    // pertencer legitimamente a um titulo em ingles citado, como
    // "The Ancient Central Andes continua sendo a referencia".
    // So se acusa se o entorno for PORTUGUES. Numa citacao integralmente em
    // ingles, uma palavra inglesa no meio e normal e nao e residuo. Os
    // marcadores sao artigos e preposicoes que so existem em portugues:
    // "a" e "e" foram descartados por aparecerem tambem em ingles.
    const ehPortugues =
      /\b(?:de|que|em|para|com|uma|um|no|na|do|da|não|ao|os|as|pelo|manda|disse|escreve|diz|foi|era|há|ser|por|sobre|até|entre|desde|quando|porque)\b/iu;
    if (PALAVRAS_INGLESES.has(limpa) && !comecouFrase) {
      // Janela ESTREITA: apenas os tres tokens anteriores. Uma janela mais larga
      // alcançaria o inicio da frase, onde o portugues de introducao
      // faria acusar uma citacao integralmente em ingles.
      const janela = soltas.slice(Math.max(0, indice - 3), indice).join(" ");
      if (janela && ehPortugues.test(janela)) {
        problems.push(
          `palavra inglesa no meio da frase ("${limpa}") — residuo de geracao`,
        );
      }
    }
    // A proxima posicao so conta como inicio de frase se este token
    // terminou uma frase.
    comecouFrase = /[.!?]["')\]]?$/.test(token);
  }

  // 4g. Sequencias que nao existem na ortografia portuguesa.
//     - "ays" precedido de vogal acentuada: nenhuma palavra portuguesa
//       tem essa sequencia. E assim que "tão" apareceu truncado como
//       "tãays". A exigencia da vogal acentuada e deliberada: sem ela a
//       regra reprovaria "days", "ways" e "stays", que sao ingles
//       legitimos dentro de citacoes de traducao.
//     - "ctao": o portugues formaria "ção", nunca "ctao" (foi assim que
//       "abstração" apareceu truncado como "abstractao").
//     Nao se generaliza a bigrama "ct", porque e legitima em "aspecto",
//     "contacto" e "facto". A sequencia e contada ate ao fim da palavra
//     para pegar "abstractao", em que "ctao" abre a palavra.
const VOGAL_ANTES = "[áàâãéêíóôõúü]";
  const seqImpossivel = [
    ...(text.match(new RegExp(`${VOGAL_ANTES}ays\\b`, "gu")) ?? []),
    ...(text.match(/ctao\b/gu) ?? []),
  ];
  for (const sequencia of new Set(seqImpossivel)) {
    problems.push(
      `sequencia impossivel em portugues ("${sequencia}") — residuo de geracao`,
    );
  }

  // --- 4h. Residuo de formatacao com pontuacao de codigo ----------------
  //     "raramente_we_paramos" (underscore dentro de palavra) e
  //     "realmente-_-_sabiam" (travessao gerado como texto solto) nao sao
  //     construcoes do portugues. As razoes legitimas para underscore e
  //     hifen (slugs, ids, URLs) vivem noutros campos e nao passam aqui.
  if (/[\p{L}\p{N}]_[\p{L}\p{N}]/u.test(text)) {
    problems.push("underscore dentro de palavra — residuo de geracao");
  }
  if (/[-_\u2013\u2014][-_\s]{1,}[-_\u2013\u2014][\p{L}]/u.test(text)) {
    problems.push("travessao quebrado ou hifen repetido — residuo de geracao");
  }

  // Numero de referencia orfao colado numa frase corrida
  //     ("...explícita.869 Registrou cenas..."): um ponto, de dois a quatro
  //     digitos e logo depois uma letra maiuscula.
  if (/\.\d{2,4}\s+[A-ZÀ-Ü]/.test(text)) {
    problems.push("número de referência órfão no meio da frase");
  }

  return problems;
}

/** Percorre um artigo e devolve os problemas por campo. */
export function findArticleCorruption(article) {
  const problemas = [];
  const textos = [
    ...FIELDS.map((f) => [f, article?.[f]]),
    ...(article?.sections ?? []).flatMap((s) => [
      [`${s?.id}/title`, s?.title],
      [`${s?.id}/body`, s?.body],
    ]),
  ];
  for (const [campo, texto] of textos) {
    for (const p of findCorruption(texto)) {
      problemas.push(`${campo}: ${p}`);
    }
  }
  return problemas;
}

// So executa a varredura quando chamado diretamente (`node scripts/...`).
// A comparacao usa `pathToFileURL` porque o Windows devolve o caminho com
// barras invertidas, enquanto `import.meta.url` sempre usa barras normais.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { readFileSync, readdirSync } = await import("node:fs");
  const path = (await import("node:path")).default;

  const targets = readdirSync("content")
    .filter((file) => file.endsWith(".json"))
    .map((file) => path.join("content", file));

  let problemas = 0;
  for (const file of targets) {
    const article = JSON.parse(readFileSync(file, "utf8"));
    for (const p of findArticleCorruption(article)) {
      problemas += 1;
      console.log(`${file}: ${p}`);
    }
  }

  console.log(
    problemas
      ? `\n${problemas} trecho(s) com corrupção de escrita.`
      : "ok: nenhum caractere estranho ou resíduo encontrado.",
  );
  process.exit(problemas ? 1 : 0);
}