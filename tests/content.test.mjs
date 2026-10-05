/**
 * Testes da camada de dados e regras editoriais do MYTOS.
 * Executar com: npm test
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  findCorruption,
  findArticleCorruption,
} from "../scripts/check-stray-characters.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");

const articles = readdirSync(CONTENT_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(path.join(CONTENT_DIR, f), "utf8")));

const categoriesText = readFileSync(path.join(ROOT, "lib", "categories.ts"), "utf8");
const booksText = readFileSync(path.join(ROOT, "lib", "books.ts"), "utf8");
const linksText = readFileSync(path.join(ROOT, "lib", "links.ts"), "utf8");
const typesText = readFileSync(path.join(ROOT, "lib", "types.ts"), "utf8");

const categorySlugs = new Set(
  [...categoriesText.matchAll(/slug:\s*"([a-z-]+)"/g)].map((m) => m[1]),
);
const bookIds = new Set([...booksText.matchAll(/id:\s*"([a-z-]+)"/g)].map((m) => m[1]));
const articleSlugs = new Set(articles.map((a) => a.slug));

test("conteúdo: existe ao menos um artigo de demonstração", () => {
  assert.ok(articles.length > 0, "nenhum artigo encontrado em /content");
});

test("conteúdo: slugs são únicos", () => {
  const seen = new Set();
  for (const article of articles) {
    assert.ok(!seen.has(article.slug), `slug duplicado: ${article.slug}`);
    seen.add(article.slug);
  }
});

test("conteúdo: todo artigo pertence a uma categoria existente", () => {
  for (const article of articles) {
    assert.ok(
      categorySlugs.has(article.categorySlug),
      `${article.slug}: categoria ${article.categorySlug} não existe`,
    );
  }
});

test("conteúdo: todo artigo tem título, slug, excerto e data", () => {
  for (const article of articles) {
    assert.ok(article.title?.trim(), `${article.slug}: título vazio`);
    assert.ok(article.slug?.trim(), `${article.id}: slug vazio`);
    assert.ok(article.excerpt?.trim(), `${article.slug}: excerto vazio`);
    assert.match(article.publicationDate, /^\d{4}-\d{2}-\d{2}$/);
  }
});

/**
 * Artigos são de dois tipos e a distinção não pode ser confundida:
 * - demonstração (`isDemonstration: true`) — conteúdo de fundação;
 * - editorial real (`editorial: true`) — artigo publicado.
 *
 * Um artigo real NÃO pode declarar `isDemonstration`: isso falsificaria o
 * sentido do campo. E nenhum dos dois tipos pode ficar sem marcação.
 */
test("conteúdo: cada artigo declara o seu tipo sem ambiguidade", () => {
  for (const article of articles) {
    const demo = article.isDemonstration;
    const editorial = article.editorial;

    // Exatamente um dos dois marcadores deve estar presente.
    assert.ok(
      (demo === true) !== (editorial === true),
      `${article.slug}: deve declarar exatamente um de isDemonstration ou editorial`,
    );

    if (editorial === true) {
      assert.equal(
        article.isDemonstration,
        undefined,
        `${article.slug}: artigo editorial não pode declarar isDemonstration`,
      );
    }

    if (demo === true) {
      assert.equal(
        article.editorial,
        undefined,
        `${article.slug}: demonstração não pode declarar editorial`,
      );
    }
  }
});

test("conteúdo: artigos editoriais reais têm estrutura completa", () => {
  const editoriais = articles.filter((a) => a.editorial === true);
  // Garante que o teste continua exercitando conteúdo editorial real.
  assert.ok(
    editoriais.length > 0,
    "nenhum artigo editorial real encontrado — o teste ficaria vazio",
  );

  for (const article of editoriais) {
    assert.ok(
      article.question?.trim(),
      `${article.slug}: artigo editorial exige pergunta-guia`,
    );
    assert.ok(
      article.sections?.length >= 2,
      `${article.slug}: artigo editorial exige ao menos 2 seções`,
    );
    assert.ok(
      article.sources?.length > 0,
      `${article.slug}: artigo editorial exige fontes`,
    );
    assert.ok(
      article.excerpt?.length >= 40,
      `${article.slug}: excerto curto demais para SEO`,
    );
  }
});

test("conteúdo: toda seção tem nível epistêmico válido", () => {
  const valid = new Set([
    "evidence", "hypothesis", "interpretation",
    "speculation", "tradition", "opinion",
  ]);
  for (const article of articles) {
    for (const section of article.sections ?? []) {
      assert.ok(
        valid.has(section.level),
        `${article.slug}/${section.id}: nível inválido "${section.level}"`,
      );
    }
  }
});

test("conteúdo: artigos relacionados apontam para artigos existentes", () => {
  for (const article of articles) {
    for (const related of article.relatedArticles ?? []) {
      assert.ok(
        articleSlugs.has(related),
        `${article.slug}: relacionado inexistente "${related}"`,
      );
    }
  }
});

test("conteúdo: livros relacionados existem no registro centralizado", () => {
  for (const article of articles) {
    for (const book of article.relatedBooks ?? []) {
      assert.ok(bookIds.has(book), `${article.slug}: livro "${book}" inexistente`);
    }
  }
});

test("conteúdo: fontes têm título e URL absoluta quando presente", () => {
  for (const article of articles) {
    for (const source of article.sources ?? []) {
      assert.ok(source.title?.trim(), `${article.slug}: fonte sem título`);
      if (source.url) {
        assert.ok(
          /^https:\/\//.test(source.url),
          `${article.slug}: URL inválida "${source.url}"`,
        );
      }
    }
  }
});

/**
 * Regras de integridade do bloco de livros.
 *
 * O que NÃO é inventado continua proibido: ASIN solto no registro de livros,
 * preço, e — o mais importante — a própria tag de afiliado. A tag tem de
 * bater exatamente com o valor conferido na conta de Associado; um valor
 * plausível mas errado desviaria comissão para outra conta, e isso é
 * exatamente o tipo de erro que esta regra existe para barrar.
 *
 * A etapa mudou: hoje existe tag de afiliado. O teste deixou de exigir
 * `null` e passou a exigir que a tag seja a verificada.
 */
const TAG_AFILIADO_VERIFICADA = "dizzritimia-20";

test("livros: nenhum ASIN ou preço é inventado no registro", () => {
  assert.ok(
    !/B0[A-Z0-9]{8}/.test(booksText),
    "livro com ASIN explícito — não inventar ASIN",
  );
  assert.ok(!/R\$\s?\d/.test(booksText), "livro com preço — não inventar preço");
});

test("livros: a tag de afiliado é a conferida na conta, não uma deduzida", () => {
  const m = linksText.match(
    /AFFILIATE_TAG:\s*string\s*\|\s*null\s*=\s*"([^"]+)"|AFFILIATE_TAG:\s*string\s*\|\s*null\s*=\s*null/,
  );
  assert.ok(m, "AFFILIATE_TAG deve ser declarado explicitamente em lib/links.ts");

  if (m[1] === undefined) {
    // Tag desligada: estado também é válido, desde que nada a invente.
    assert.match(linksText, /=\s*null/);
    return;
  }
  assert.equal(
    m[1],
    TAG_AFILIADO_VERIFICADA,
    "a tag de afiliado diverge da conferida na conta de Associado",
  );
});

test("livros: todo link de produto aponta para a página do produto, não para a home", () => {
  const bloco = linksText.match(/const AMAZON_LINKS[\s\S]*?\n\};/);
  assert.ok(bloco, "AMAZON_LINKS não encontrado em lib/links.ts");

  for (const m of bloco[0].matchAll(/"([^"]+)":\s*"([^"]+)"/g)) {
    const [, id, url] = m;
    assert.match(
      url,
      /amazon\.com\.br\/dp\/[A-Z0-9]{10}/,
      `link de ${id} não aponta para uma página de produto (ASIN)`,
    );
  }
});

test("livros: a tag de afiliado não é espalhada fora de lib/links.ts", () => {
  // Se a tag aparecesse no conteúdo ou nos componentes, trocar de conta
  // passaria a exigir caça em vários arquivos.
  assert.ok(
    !booksText.includes(TAG_AFILIADO_VERIFICADA),
    "a tag não pode estar em lib/books.ts",
  );
  for (const arq of readdirSync(path.join(ROOT, "content"))) {
    const bruto = readFileSync(path.join(ROOT, "content", arq), "utf8");
    assert.ok(
      !bruto.includes(TAG_AFILIADO_VERIFICADA),
      `a tag não pode estar no conteúdo: ${arq}`,
    );
  }
});

/**
 * Regra de corrupcao de escrita.
 *
 * A regra vem de `scripts/check-stray-characters.mjs` (fonte unica) e e
 * integrada ao `validate:content`. Ela deve pegar CORRUPCAO sem passar por
 * cima de conteudo legitimo: nome proprio estrangeiro, titulo de obra em
 * ingles, nome de instituicao, termo historico e latim sao normais.
 */
const ACEITOS = [
  ["português normal", "Os Moche ocuparam a costa norte do Peru entre 100 e 800 d.C."],
  ["português com acento e cedilha", "A carrega também missão: a abertos, três Conclusions."],
  [
    "nomes próprios estrangeiros",
    "Estudado por Christopher Donnan, Donna McClelland e Jeffrey Quilter, no Dumbarton Oaks.",
  ],
  [
    "título de livro em inglês",
    "The Ancient Central Andes continua sendo a referência de base do campo.",
  ],
  ["nome de instituição", "O Metropolitan Museum of Art e o Museo Larco publicaram os dados."],
  ["termo histórico", "A cerâmica Moche e a tradição Shipibo-Conibo seguem em discussão."],
  ["latim contextualizado", "Vox populi, vox dei: o provérbio latino explica a tradição oral."],
  ["hífen em nome próprio capitalizado", "O vale do Cauca e o Pará-Maranhão aparecem no mapa."],
];

// As amostras nao-Latinas usam escapes \\u explicitos de proposito: escritas
// como caractere literal, um problema de encoding no proprio teste apagaria
// exatamente o sinal que o teste existe para verificar.
const REJEITADOS = [
  ["árabe", "A cerâmica registra cenas de ritual e não mere\u0626\u0646\u0627\u0641 decoro."],
  ["CJK", "O texto diz \u65E5\u672C\u8A9E e \u6F22\u5B57 no meio da frase."],
  ["cirílico", "Isso \u00E9\u0418\u0432\u0430\u043Dov garfo de ruim."],
  ["grego", "A forma \u00E9 \u03B5\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC neste vaso."],
  ["hebraico", "O rótulo traz \u05D0\u05DC\u05D5\u05D4\u05D9\u05DD gravado."],
  ["mojibake", "A cerâmica registra cenas de ritual e não mero \u00C3\u00A3\u00C2\u00A9 adorno."],
  ["caractere de substituição", "A frase termina em character replacement aqui: \uFFFD."],
  ["inglês colado com hífen", "Escreviam tudo em cerâmica: rostos, rituais, guerreiros e-holiness."],
  ["composto hifenizado", "São rostos inteiros moldados. Moche mesmo fez-head vases."],
  ["consoantes sem palavra", "São ascdr escudos mais realistas da América antiga."],
  ["número de referência órfão", "sexualidade explícita.869 Registrou cenas de sacrifício."],
];

test("corrupção: aceita português e conteúdo legítimo em outro idioma", () => {
  for (const [nome, texto] of ACEITOS) {
    assert.deepEqual(
      findCorruption(texto),
      [],
      `deveria aceitar [${nome}]: ${texto}`,
    );
  }
});

test("corrupção: pega resíduos de geração que escaparam das regras antigas", () => {
  // Regressão. Estas cinco frases entraram em ficheiros de conteúdo do
  // projeto e atravessaram a regra como ela estava antes desta correção,
  // devolvendo lista vazia. Todas caem nas regras 4e, 4f ou 4g.
  const residuos = [
    ["O deus Ea manda Calling Utnapishtim derrubar a casa.", "4f"],
    ["É uma dasDependency mais antigas sobre um dilúvio.", "4e"],
    ["para o grande reiCollector whose archive preserva milhares de tablets", "4e/4f"],
    ["Não é uma cópia nem uma abstractao: é um manuscrito real.", "4g"],
    ["que é justamente o que a torna tãays interessante", "4g"],
    // Regressão de 2026-10-12: surgidas na redação do artigo de São
    // Dionísio, atravessaram o validator e chegaram ao ficheiro.
    ["Essa cena é tão associada que raramente_we_paramos para perguntar.", "4h"],
    ["perceber o que os Fink realmente-_-_sabiam sobre o caso.", "4h"],
  ];
  for (const [texto] of residuos) {
    assert.ok(
      findCorruption(texto).length > 0,
      `deveria rejeitar resíduo real: ${texto}`,
    );
  }
});

test("corrupção: as novas regras não reprovam nomes, títulos e latim", () => {
  // Contrapartida obrigatória: endurecer a regra não pode reprovar conteúdo
  // legítimo. Cada caso abaixo é texto editorial limpo.
  const aceitos = [
    // Identificadores com maiúscula no meio, já protegidos por teste.
    "o universo tem ageSim, monSin e D21pt",
    // Título em inglês citado: a palavra inglesa abre a frase.
    "The Ancient Central Andes continua sendo a referência de base do campo.",
    // Nome de instituição com palavras inglesas encadeadas.
    "O Metropolitan Museum of Art e o Museo Larco publicaram os dados.",
    "Christopher Donnan, Donna McClelland e Jeffrey Quilter publicaram.",
    // "ct" é bigrama legítimo em português: a regra 4g não pode usar "ct".
    "O aspecto exterior e o contacto directo com a superfície.",
    "O facto e o exacto registo permanecem intactos.",
    // Travessão em uso normal e aspas curvas: a regra 4h não pode reprovar.
    "O bispo foi decapitado — e o corpo ficou no monte.",
    "Segundo a fonte, «o martírio é antigo»: é uma citação.",
    // Regressão de 2026-10-14: a regra de mojibake reprovava português
    // legítimo. "instruções" contém o par C3 A7 (= "ç") seguido de outro
    // acento, e o detector lia esse par como latin-1 reinterpretado.
    "As instruções, na tradução de Speiser, são estas: constrói um barco.",
    "A sequência não é decorativa: é um protocolo de medição.",
    "Os resultados foram compilados após a medição.",
    // "collectors" e "reading" não são resíduos: a regra 4e exige
    // grudagem DENTRO de uma única palavra.
    "Os collectors do Museu publicaram o catálogo do acervo.",
    // Palavra inglesa que ABRE uma segunda frase, logo após um ponto:
    // a regra 4f não acusa, porque não está no meio da frase.
    "O texto explica o caso. Their number is not accepted here.",
  ];
  for (const texto of aceitos) {
    assert.deepEqual(
      findCorruption(texto),
      [],
      `não deveria reprovar conteúdo legítimo: ${texto}`,
    );
  }
});

test("corrupção: citações em inglês não são resíduos", () => {
  // Palavras inglesas legitimas dentro de citacao de traducao. A regra 4g
  // acusava "ays" sem exigir vogal acentuada e reprovava estas frases.
  const aceitos = [
    "A fonte escreve: Six days and six nights blows the flood wind.",
    "The dove went forth, but came back; there was no resting-place.",
  ];
  for (const texto of aceitos) {
    assert.deepEqual(
      findCorruption(texto),
      [],
      `não deveria reprovar citação legítima: ${texto}`,
    );
  }
});

test("corrupção: rejeita resíduos e alfabetos incompatíveis", () => {
  for (const [nome, texto] of REJEITADOS) {
    assert.ok(
      findCorruption(texto).length > 0,
      `deveria rejeitar [${nome}]: ${texto}`,
    );
  }
});

test("corrupção: pega exatamente os resíduos do artigo Moche publicado", () => {
  // Cada string abaixo saiu da rota pública com texto corrompido.
  const residuos = [
    "guerreiros e-holiness, mitologia, tudo em volume e cor.",
    "As bases eram de peanut, um amendoim tradicional andino.",
    "precisão notável: individuals com traços marcados.",
    "tatuagens eferencing orelhas com grandes brincos.",
    "São ascdr escudos mais realistas da América antiga.",
    "e não mero\u0626\u0646\u0627\u0641 decoro.",
    "cenas de sacrifício com captives,.Configuração cena sepulcros.",
  ];
  for (const texto of residuos) {
    assert.ok(
      findCorruption(texto).length > 0,
      `deveria rejeitar resíduo real: ${texto}`,
    );
  }
});

test("corrupção: pega os resíduos do artigo Bestiário publicado", () => {
  // Auditoria editorial posterior encontrou estas três frases na rota pública
  // do artigo do bestiário. Elas escaparam da regra porque o índice de
  // palavras inglesas era curto demais e não existia regra para o ponto
  // colado no meio da palavra. São casos de regressão, não exemplos
  // hipotéticos: voltaram sem correção e o site chega a publicá-los.
  const residuos = [
    "Os animais reais também eram Graduation.",
    "O leão medieval não é o animal de.zoológico: é uma figura moral.",
    "com um chifre na testa, unable de ser capturado por força",
  ];
  for (const texto of residuos) {
    assert.ok(
      findCorruption(texto).length > 0,
      `deveria rejeitar resíduo real: ${texto}`,
    );
  }
});

test("corrupção: não confunde domínio nem extensão com resíduo", () => {
  // Contrapartida obrigatória do teste acima: a regra do ponto só pode
  // rejeitar colagem indevida. Endereço e arquivo são pontos legítimos.
  const aceitos = [
    "A ficha está em commons.wikimedia.org/wiki/File:Example.jpg.",
    "veja o site exemplo.com e o arquivo imagem.jpg",
    "o texto explica o bestiário, o Physiologus e o Agilex",
    "o universo tem ageSim, monSin e D21pt",
  ];
  for (const texto of aceitos) {
    assert.deepEqual(
      findCorruption(texto),
      [],
      `deveria aceitar sem apontar resíduo: ${texto}`,
    );
  }
});

test("corrupção: pega caracteres de controle que replacement publicou", () => {
  // Regressão real, não hipotética. O artigo "Gilgamesh e Noé" estava
  // publicado com U+0003 no lugar de letras acentuadas: o leitor via
  // "s?timo", "Lan?a", "um sacrif?cio". Nenhuma regra anterior pegava —
  // U+0003 não é mojibake, não é maiúscula no meio da palavra e não forma
  // sequência sem vogal. A regra de controle C0 fecha essa porta.
  const residuos = [
    "O barco fica retido seis dias, e ao s\u0003timo dia o sobrevivente parte.",
    "Lan\u0003a uma pomba, que volta.",
    "oferece um sacrif\u0003cio ao vento.",
  ];
  for (const texto of residuos) {
    assert.ok(
      findCorruption(texto).length > 0,
      `deveria rejeitar caractere de controle: ${texto}`,
    );
  }
});

test("corrupção: não confunde espaço, tab e quebra de linha com resíduo", () => {
  // Contrapartida obrigatória: os três caracteres de controle que o texto
  // editorial PODE ter precisam continuar aceitos.
  assert.deepEqual(findCorruption("Primeiro parágrafo.\n\nSegundo parágrafo."), []);
  assert.deepEqual(findCorruption("Coluna\tlinha"), []);
});

test("corrupção: nenhum artigo publicado do projeto passa pela regra", () => {
  for (const article of articles) {
    assert.deepEqual(
      findArticleCorruption(article),
      [],
      `${article.slug}: conteúdo corrompido no artigo`,
    );
  }
});

test("modelo: contentType e EvidenceLevel estão definidos", () => {
  for (const type of [
    "investigation", "historical", "myth", "folklore", "tale",
    "religion", "literature", "artifact", "place", "opinion",
  ]) {
    assert.ok(typesText.includes(type), `contentType ausente: ${type}`);
  }
  for (const level of [
    "evidence", "hypothesis", "interpretation",
    "speculation", "tradition", "opinion",
  ]) {
    assert.ok(typesText.includes(level), `EvidenceLevel ausente: ${level}`);
  }
});
