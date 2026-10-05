/**
 * Santos, versões das suas histórias e as ligações entre eles.
 *
 * TODAS as fontes deste ficheiro foram abertas e lidas antes de escritas. Não
 * há aqui uma única afirmação que eu não tenha visto numa fonte aberta: o que
 * não está sustentado por um texto que li não entra, mesmo sendo verdade.
 *
 * Cada santo traz obrigatoriamente `documented`, `traditional` e `uncertain`.
 * Isso não é Burocracia: é o ponto. Uma hagiografia é um documento histórico —
 * um documento sobre como uma comunidade contou alguém — e é por isso que se
 * pode estudá-la com o mesmo rigor com que se estuda qualquer outra fonte.
 */

import type { SaintEntity, SaintSource, SaintStoryVersion } from "./saints-lore.ts";

/* ------------------------------------------------------------------ */
/* Fontes — todas abertas e lidas antes de escritas                    */
/* ------------------------------------------------------------------ */

const IRANICA = (
  title: string,
  url: string,
  note: string,
): SaintSource => ({ title, url, kind: "encyclopedia", note });

const FORDHAM = (
  title: string,
  url: string,
  note: string,
): SaintSource => ({ title, url, kind: "primary_text", note });

const NEWS = (
  title: string,
  url: string,
  note: string,
): SaintSource => ({ title, url, kind: "primary_text", note });

/** Encyclopaedia Iranica, artigo de Jes P. Asmussen (1988). */
/* ------------------------------------------------------------------ */
/* Fontes verificadas nesta fase                                    */
/* ------------------------------------------------------------------ */

/** Fonte verificada: Atanásio, Vida de Santo Antão (New Advent, Fathers of the Church). */
export const SRC_ANTHONY = {
  title: "Atanásio, Vida de Santo Antão (New Advent, Fathers of the Church)",
  url: "https://www.newadvent.org/fathers/2811.htm",
  kind: "primary_text",
  note: "Texto integral com o prologo. O prologo diz que Atanásio escreveu o que viu é o que aprendeu dos monges, é pede que não se acredite mais do que os contadores contaram.",
} as SaintSource;

/** Fonte verificada: Acts of Perpetua and Felicitas (Peter Kirby, Early Christian Writings). */
export const SRC_PERPETUA = {
  title: "Acts of Perpetua and Felicitas (Peter Kirby, Early Christian Writings)",
  url: "https://www.earlychristianwritings.com/text/perpetua.html",
  kind: "primary_text",
  note: "Texto integral com nota introdutoria: a execução ocorreu em Cartago a 7 de marco de 203; os capítulos 3 a 10 foram escritos em latim pela própria Perpetua antes da morte, o que faz do documento um dos primeiros textos escritos por uma mulher cristiana.",
} as SaintSource;

/** Fonte verificada: The Passion of the Holy Martyrs Perpetua and Felicity (trad. R. E. Wallis, Ante-Nicene Fathers). */
export const SRC_PERPETUA_WALLIS = {
  title: "The Passion of the Holy Martyrs Perpetua and Felicity (trad. R. E. Wallis, Ante-Nicene Fathers)",
  url: "https://www.newadvent.org/fathers/0324.htm",
  kind: "primary_text",
  note: "Segunda tradução da mesma Passio, com o prologo do editor. Confere a idade de cerca de 22 anos de Perpetua, apresentada como de boa família é liberally educada, é descreve as mortes finais no Coliseu: Saturus entregue ao leao é os restantes mortos a espada.",
} as SaintSource;

/** Fonte verificada: Orthodox Church in America - Repose of St Sergius of Radonezh. */
export const SRC_SERGIO_RADONEJ = {
  title: "Orthodox Church in America - Repose of St Sergius of Radonezh",
  url: "https://www.oca.org/saints/lives/2026/09/25/100029-saint-sergius-of-radonezh",
  kind: "institution",
  note: "Vida de carater devocional, com datas de nascimento é repouso. Fonte institucional confessional: util para a tradição, não para o que registam os documentos seculares.",
} as SaintSource;

/** Fonte verificada: Sergius of Radonezh (Wikipedia). */
export const SRC_SERGIO_WIKI = {
  title: "Sergius of Radonezh (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Sergius_of_Radonezh",
  kind: "encyclopedia",
  note: "Enciclopedia secundaria. Sustenta as datas (14 de maio de 1314, em Varnitsa, perto de Rostov; 25 de setembro de 1392, na Lavra da Trindade), a fundação do monastério, a canonização em 1452 ou 1448 é as festas. Nao substitui um registo documental russo do seculo XIV.",
} as SaintSource;

/** Fonte verificada: Encyclopaedia Iranica - Barlaam and Iosaph (Jes P. Asmussen, 1988). */
export const SRC_FIGURA_BARLAAM_IOSAFA = {
  title: "Encyclopaedia Iranica - Barlaam and Iosaph (Jes P. Asmussen, 1988)",
  url: "https://www.iranicaonline.org/articles/barlaam-and-iosaph/",
  kind: "encyclopedia",
  note: "Estudo academico da novela: origem budista, transmissao maniqueia em uigur, parto é arabe, tradução arabe de Ibn al-Moqaffa, é a versão grega de Eutímio do Athos que se tornou o texto-mae de todas as versões cristias posteriores.",
} as SaintSource;

/** Fonte verificada: Socrates Scholasticus, Historia Eclesiastica VI.15 - o assassinato de Hipatia (Fordham). */
export const SRC_FIGURA_HIPATIA = {
  title: "Socrates Scholasticus, Historia Eclesiastica VI.15 - o assassinato de Hipatia (Fordham)",
  url: "https://sourcebooks.web.fordham.edu/source/hypatia.asp",
  kind: "primary_text",
  note: "Traducao do relato de Socrates. Fonte contemporanea escrita por um crisciao, o que condiciona a versão que da.",
} as SaintSource;

/** Fonte verificada: Hypatia (Wikipedia). */
export const SRC_FIGURA_HIPATIA_WIKI = {
  title: "Hypatia (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Hypatia",
  kind: "encyclopedia",
  note: "Enciclopedia secundaria. Sustenta as datas (nascida por volta de 350-370, morta em marco de 415), a filiacao com Theon de Alexandria, Sinésio de Cirene como aluno, é regista expressamente que a biografia de Elbert Hubbard de 1908 é quase inteiramente ficticia, com citacoes inventadas sem apoio em qualquer fonte antiga.",
} as SaintSource;

/* ------------------------------------------------------------------ */
/* Antão, o Grande                                                    */
/* ------------------------------------------------------------------ */

export const SANTO_ANTAO_ENTIDADE: SaintEntity = {
  id: "santo-antao",
  name: "Antão, o Grande",
  kind: "santo",
  period: "seculos III a IV",
  region: "Deserto egípcio, região da Tebdaida",
  tradition: "Cristianismo do Oriente",
  family: "Santos do Mediterraneo",
  description: "Anacora egípcio que deu origem a vida eremitica. A Vida que conhecemos foi escrita por Atanásio, que afirma ter convivido com ele.",
  confidence: "attested_person",
  historicalContext: "O prologo da Vida é um pedido de resposta: monjes fora do Egito escrevem a Atanásio pedindo a biografia de Antão. E o próprio texto a dizer que nasce de um pedido, é não de um registo de arquivo.",
  documented: [
      {
        claim: "Atanásio afirma ter visto Antão muitas vezes, ter sido seu acompanhante durante muito tempo é ter-lhe lavado as maos.",
        attribution: "Prologo da Vida de Santo Antão, escrita por Atanásio de Alexandria.",
        level: "contemporary_account",
        sources: [SRC_ANTHONY],
      },
      {
        claim: "Atanásio diz ter escrito o que ele próprio viu é o que aprendeu com os monges, é pede que os leitores não creiam mais do que os contadores contaram.",
        attribution: "Prologo da Vida de Santo Antão.",
        level: "contemporary_account",
        sources: [SRC_ANTHONY],
      },
      {
        claim: "A Vida descreve Antão como egípcio de ascendencia, com pais de boa família é riqueza consideravel, educados como cristãos.",
        attribution: "Capitulo 1 da Vida de Santo Antão.",
        level: "hagiographic",
        sources: [SRC_ANTHONY],
      },
      {
        claim: "A Vida afirma que Antão não suportou aprender letras, não se associando a outros rapazes, é que queria viver em simplicidade em casa, comparando-se a Jacob.",
        attribution: "Capitulo 1 da Vida de Santo Antão, que cita Genesis 25:27.",
        level: "hagiographic",
        sources: [SRC_ANTHONY],
      },
      {
        claim: "A Vida afirma que, após a morte dos pais, Antão repartiu os bens é saiu para fora da cidade.",
        attribution: "Capitulo 2 da Vida de Santo Antão.",
        level: "hagiographic",
        sources: [SRC_ANTHONY],
      },
  ],
  traditional: [
      {
        claim: "O prologo da própria Vida apresenta a vida de Antão como um modelo já recommendado a imitar pelos monges de fora do Egito, o que explica a funcao doutrinaria da obra.",
        attribution: "Prologo da Vida de Santo Antão, que abre o livro com a ideia de emular os monges do Egito.",
        level: "contemporary_account",
        sources: [SRC_ANTHONY],
      },
  ],
  uncertain: [
      {
        claim: "A Vida é um texto escrito para apresentar um santo como santo. Mesmo quando o autor diz ter visto o sujeito, a redacao é hagiografica, é a datacao depende do que a tradição monástica posterior fixou.",
        attribution: "Prologo é estrutura narrativa da Vida de Santo Antão, lidos no original.",
        level: "hagiographic",
        sources: [SRC_ANTHONY],
      },
  ],
  sources: [SRC_ANTHONY],
};

/* ------------------------------------------------------------------ */
/* Santa Perpetua de Cartago                                                    */
/* ------------------------------------------------------------------ */

export const SANTA_PERPETUA_ENTIDADE: SaintEntity = {
  id: "santa-perpetua",
  name: "Santa Perpetua de Cartago",
  kind: "santo",
  period: "martírio em 7 de marco de 203",
  region: "Cartago, África proconsular",
  tradition: "Cristianismo cartaginense",
  family: "Martires do Mediterraneo",
  description: "Nobre de Cartago que escreveu a própria parte da Passio antes da sua morte. O texto completo não é dela: é um conjunto de varias maos.",
  confidence: "attested_person",
  historicalContext: "A Passio sobrevive como um documento composto por voces diferentes. O capítulo 2 introduz Perpetua é remete para a sua própria narracao, escrita de própria mao; o resto do texto pertence a um editor que se exprime na primeira pessoa do plural.",
  documented: [
      {
        claim: "O texto introduz Perpetua como nascida de boa família, criada com cuidado liberal, casada, com pai, mae é dois irmaos, um deles catecumeno, é um filho de mama, com cerca de 22 anos.",
        attribution: "Prologo é capítulos 1 é 2 da Passio, que remetem entao para a narracao da própria Perpetua.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA_WALLIS],
      },
      {
        claim: "O capítulo 2 atribui a Perpetua a seguinte frase sobre a própria obra: escrevera de própria mao é com a sua própria mente todo o curso do martírio.",
        attribution: "Capitulo 2 da Passio, traduzido por R. E. Wallis.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA_WALLIS],
      },
      {
        claim: "Os capítulos 3 a 10 foram escritos em latim pela própria Perpetua antes da sua morte, o que faz do documento um dos primeiros textos escritos por uma mulher cristiana.",
        attribution: "Nota introdutoria de Peter Kirby aos Atos de Perpetua é Felicidade.",
        level: "documented",
        sources: [SRC_PERPETUA],
      },
      {
        claim: "Felicidade aparece no grupo dos prisioneiros como escrava, companheira de captiveiro de Revocato.",
        attribution: "Prologo da Passio, que nomeia os jovens catecumenos Revocato é Felicidade, seu companheiro de cativeiro, Saturnino é Secundulo.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA],
      },
      {
        claim: "O prologo é a parte final da Passio estao escritos por um editor que fala na primeira pessoa do plural, é não pela Perpetua.",
        attribution: "Prologo é capítulo final da Passio, em contraste com os capítulos que remetem para a narracao em primeira pessoa dela.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA_WALLIS],
      },
      {
        claim: "A Passio descreve as mortes finais no Coliseu: Saturus foi lancado ao leao, que o matou com uma unica mordida, é os restantes foram mortos a espada.",
        attribution: "Capitulos finais da Passio, traduzidos por R. E. Wallis.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA_WALLIS],
      },
      {
        claim: "O relato diz que Perpetua, perfurada entre as costelas, gritou alto é ela própria pos a mao incerta do jovem gladiador sobre a própria garganta.",
        attribution: "Capitulo final da Passio, traduzido por R. E. Wallis.",
        level: "contemporary_account",
        sources: [SRC_PERPETUA_WALLIS],
      },
  ],
  traditional: [],
  uncertain: [
      {
        claim: "O texto é um relato de martírio, é portanto um documento com finalidade edificante. A autoridade de testemunha dos capítulos de Perpetua não se estende as visoes, que são registadas como crencas dentro da mesma narracao.",
        attribution: "Estrutura do genero Passio é posicao das visoes no interior do texto, tal como lido nas duas traducoes.",
        level: "hagiographic",
        sources: [SRC_PERPETUA],
      },
  ],
  sources: [SRC_PERPETUA_WALLIS, SRC_PERPETUA],
};

/* ------------------------------------------------------------------ */
/* Sergio de Radonej                                                    */
/* ------------------------------------------------------------------ */

export const SANTO_SERGIO_RADONEJ_ENTIDADE: SaintEntity = {
  id: "santo-sergio-radonej",
  name: "Sergio de Radonej",
  kind: "santo",
  period: "1314 a 1392",
  region: "Rostov, principado de Vladimir; depois Monte Athos",
  tradition: "Ortodoxia russa",
  family: "Santos da Russia",
  description: "Reformador monástico russo é fundador do monastério da Trindade da Lavra de Sao Sergio, hoje o mais venerado da Russia.",
  confidence: "attested_person",
  historicalContext: "A Memoria é as escritas de Sergio chegaram-nos em grande parte por copia é recopilacao posteriores, o que significa que as datas vem sendo fixadas por um processo editorial é liturgico é não por um registo civil contemporaneo.",
  documented: [
      {
        claim: "A referência enciclopedica consultada coloca o nascimento de Sergio em 14 de maio de 1314, em Varnitsa, perto de Rostov, é a morte em 25 de setembro de 1392 na Lavra da Trindade.",
        attribution: "Enciclopedia secundaria de referência geral, que regista as datas dos acontecimentos.",
        level: "documented",
        sources: [SRC_SERGIO_WIKI],
      },
      {
        claim: "Sergio é apresentado como fundador do monastério da Trindade da Lavra de Sao Sergio, hoje a casa monastérica mais venerada da Russia, é como a figura de maior influencia na Igreja Ortodoxa russa.",
        attribution: "Enciclopedia secundaria de referência geral.",
        level: "documented",
        sources: [SRC_SERGIO_WIKI],
      },
      {
        claim: "A canonização de Sergio é datada de 1452 ou 1448, cerca de seis decadas após a sua morte.",
        attribution: "Enciclopedia secundaria de referência geral, que apresenta as duas datas como alternativas.",
        level: "documented",
        sources: [SRC_SERGIO_WIKI],
      },
  ],
  traditional: [
      {
        claim: "A Orthodox Church in America situa o nascimento em 3 de maio de 1314 é o repouso em 25 de setembro de 1392, é apresenta-o como reformador monástico é mestre da fe.",
        attribution: "Vida publicada pela Igreja Ortodoxa na America, fonte institucional confessional escrita para alimentar a devocao.",
        level: "later_tradition",
        sources: [SRC_SERGIO_RADONEJ],
      },
      {
        claim: "A tradição monástica associa a Sergio a fundação do monastério é uma vida de milagres que as fontes documentais não registam de forma independente.",
        attribution: "Vida devocional da Orthodox Church in America.",
        level: "popular_legend",
        sources: [SRC_SERGIO_RADONEJ],
      },
  ],
  uncertain: [
      {
        claim: "Nao encontrei um registo documental russo do seculo XIV que confirme de forma independente as datas de Sergio.",
        attribution: "Verificacao das fontes consultadas nesta TASK: enciclopedia secundaria é vida institucional, nenhum arquivo do seculo XIV aberto.",
        level: "later_tradition",
        sources: [SRC_SERGIO_RADONEJ],
      },
  ],
  sources: [SRC_SERGIO_WIKI, SRC_SERGIO_RADONEJ],
};

/* ------------------------------------------------------------------ */
/* Barlaam é Iosafa                                                    */
/* ------------------------------------------------------------------ */

export const FIGURA_BARLAAM_IOSAFA_ENTIDADE: SaintEntity = {
  id: "figura-barlaam-iosafa",
  name: "Barlaam é Iosafa",
  kind: "figura_historica",
  period: "novela de origem budista; manuscritos posteriores a 1500",
  region: "Origem indiana, transmitida pelo Medio Oriente é pela Europa",
  tradition: "Cristianismo, com narrativa de origem budista",
  family: "Narrativas de origem budista",
  description: "Nao são duas pessoas historicas documentadas, mas os personagens de uma novela. A história atravessa o budismo, o maniqueismo, o arabe, o georgiano é o grego, é muda de sentido em cada passagem.",
  confidence: "debated",
  historicalContext: "Este é o caso em que uma personagem muda de significado ao atravessar culturas: o herdeiro de uma história sobre o Bodhisattva torna-se, na Europa medieval, um principe indian que se converte ao cristianismo é um santo.",
  documented: [
      {
        claim: "O nome Iosafa é uma forma arabizada corrompida de bodhisattva, por leitura do b inicial como y.",
        attribution: "Encyclopaedia Iranica, artigo de Jes P. Asmussen.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "A Iranica descreve a obra como um romance grego cristão ou christianizado de origens budistas, é afirma que até ha pouco tempo era quase universalmente atribuida a Sao João Damasceno, com datas aproximadas de 675 a 749.",
        attribution: "Encyclopaedia Iranica, artigo de Jes P. Asmussen.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "Fragmentos da história conservam-se em textos maniqueus em uigur, parto é arabe, escritos em escrita maniqueia é vindos de Turfan, o que prova que foram os maniqueus a transmitir o conto indiano ao Ocidente.",
        attribution: "Encyclopaedia Iranica, que remete para W. B. Henning é D. M. Lang.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "A versão arabe ficou hoje perdida, mas deu origem a outras versões arabes é serviu de base a uma adaptacao hebraica é depois a uma tradução georgiana no seculo IX.",
        attribution: "Encyclopaedia Iranica, que liga o tradutor Ibn al-Moqaffa ao livro Balawhar wa Budasaf segundo o Fehrest de Ibn al-Nadim.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "A versão grega que se tornou o texto-mae de todas as versões cristias posteriores foi feita por Sao Eutímio, monge georgiano do Monte Athos, que acrescentou a Apologia de Aristides.",
        attribution: "Encyclopaedia Iranica, que identifica Eutímio como tradutor é acrescentista.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "A Iranica descreve a novela como uma compilacao sincretica de histórias de Buda, derivando de obras como o Buddhacarita de Asvaghosa, o Lalitavistara, o Mahavastu é os Jataka pali.",
        attribution: "Encyclopaedia Iranica, artigo de Jes P. Asmussen.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "Todos os manuscritos da obra são posteriores a 1500.",
        attribution: "Encyclopaedia Iranica, que regista este facto sobre a tradição manuscrita.",
        level: "documented",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
  ],
  traditional: [
      {
        claim: "A Europa medieval celebrou Iosafa como santo cristiano, é a origem budista da história tornava-se invisivel sob o mesmo nome.",
        attribution: "Efeito da transmissao descrito pela Encyclopaedia Iranica, que mostra o mesmo nome a designar coisas diferentes conforme a lingua é a religiao.",
        level: "later_tradition",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
      {
        claim: "A novela entrou na Legenda Aurea de Jacobo de Voragine no seculo XIII é, por essa via, nas Gesta Romanorum, o que lhe deu uma vasta circulacao na Europa.",
        attribution: "Encyclopaedia Iranica, que regista a entrada na Legenda Aurea é nas Gesta Romanorum.",
        level: "later_tradition",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
  ],
  uncertain: [
      {
        claim: "A atribuicao da novela a João Damasceno é tradicional é hoje posta em duvida. A Iranica refere que a versão grega matriz é de Eutímio, é que a autoria joanina se manteve quase universal até recentemente.",
        attribution: "Encyclopaedia Iranica, com remissao para D. M. Lang é R. L. Wolff.",
        level: "disputed",
        sources: [SRC_FIGURA_BARLAAM_IOSAFA],
      },
  ],
  sources: [SRC_FIGURA_BARLAAM_IOSAFA],
};

/* ------------------------------------------------------------------ */
/* Hipatia de Alexandria                                                    */
/* ------------------------------------------------------------------ */

export const FIGURA_HIPATIA_ENTIDADE: SaintEntity = {
  id: "figura-hipatia",
  name: "Hipatia de Alexandria",
  kind: "figura_historica",
  period: "nascida por volta de 350-370; morta em marco de 415",
  region: "Alexandria, Egito",
  tradition: "Nao é santa. Filosofo neoplatónica da Antiguidade tardia.",
  family: "Figuras historicas",
  description: "Filosofo de Alexandria, filha do filósofo Teon. Nao é santa, é o projeto classifica-a como figura historica precisamente para não a transformar em santa.",
  confidence: "attested_person",
  historicalContext: "Nenhuma das fontes antigas a apresenta como santa. A transformacao em santa vem de fora é muito depois, é é preciso separa-la da pessoa que as fontes da Antiguidade registam.",
  documented: [
      {
        claim: "Foi assassinada em marco de 415, arrastada do seu carro é morta com telhas na igreja chamada Caesareum.",
        attribution: "Socrates, Historia Eclesiastica VI.15, uma fonte contemporanea escrita por um crisciao.",
        level: "contemporary_account",
        sources: [SRC_FIGURA_HIPATIA],
      },
      {
        claim: "Era filha de Theon de Alexandria é ensinou matemática é astronomia em Alexandria, tendo Sinésio de Cirene entre os alunos.",
        attribution: "Enciclopedia secundaria de referência geral, que identifica Theon como seu pai é Sinésio como aluno.",
        level: "documented",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
      {
        claim: "Foi exposta como neoplatónica é matemática, situando-se na Antiguidade tardia.",
        attribution: "Enciclopedia secundaria de referência geral.",
        level: "documented",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
  ],
  traditional: [
      {
        claim: "A biografia de Elbert Hubbard de 1908 é quase inteiramente ficticia: atribui a Hipatia viagens, exercicios é citacoes que não se encontram em qualquer fonte antiga.",
        attribution: "Enciclopedia secundaria de referência geral, que analisa directamente a obra de Hubbard.",
        level: "later_tradition",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
      {
        claim: "O retrato de Hipatia por Jules Maurice Gaspard, feito para a capa dessa biografia de 1908, tornou-se a imagem mais reproduzida é reconhecida de Hipatia até hoje.",
        attribution: "Enciclopedia secundaria de referência geral, que regista a origem da imagem.",
        level: "later_tradition",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
  ],
  uncertain: [
      {
        claim: "A leitura do assassinato de Hipatia depende de fontes cristaas hostis. A enciclopedia regista que autores como Wildberg contestam que a sua morte marque o fim da filosofia antiga, é que o pensamento helenistico continuou nos seculos V é VI.",
        attribution: "Enciclopedia secundaria de referência geral, que opoe Christian Wildberg é outros a Stephen Greenblatt.",
        level: "disputed",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
      {
        claim: "Nao encontrei, nesta TASK, um texto antigo pela composicao da vida de Hipatia nem pelas suas obras: conservamos o que os autores antigos escrevem sobre ela, não os textos dela.",
        attribution: "Verificacao das fontes consultadas nesta TASK: a enciclopedia refere a ausencia de detalhe biografico nas fontes, é Socrates  só registou o assassinato.",
        level: "documented",
        sources: [SRC_FIGURA_HIPATIA_WIKI],
      },
  ],
  sources: [SRC_FIGURA_HIPATIA, SRC_FIGURA_HIPATIA_WIKI],
};

/* ------------------------------------------------------------------ */
/* Versoes das historias                                              */
/* ------------------------------------------------------------------ */

export const SAINT_STORY_VERSIONS: SaintStoryVersion[] = [
  {
    id: "versao-vida-atanasio",
    saintId: "santo-antao",
    title: "Vida de Santo Antão",
    period: "seculos III a IV, escrita depois da morte do biografado",
    region: "Alexandria é deserto egípcio",
    summary: "Relato em primeira pessoa de quem diz ter convivido com Antão: origem familiar, recusa das letras, saida para o deserto, é a vida de asceta que depois se torna modelo para os monges. O prologo declara a finalidade pedagogica da obra é o limite do que o autor pode garantir.",
    level: "contemporary_account",
    sources: [SRC_ANTHONY],
  },
  {
    id: "versao-passio-cartago",
    saintId: "santa-perpetua",
    title: "Passio de Perpetua é Felicidade",
    period: "composta antes de 7 de marco de 203, com acrescimos posteriores",
    region: "Cartago",
    summary: "Documento em varias maos: um prologo de um editor, os capítulos 3 a 10 da própria Perpetua, é um final que descreve as mortes. Os capítulos da autora narram-se em primeira pessoa; o resto em terceira pessoa ou no plural. E a versão primaria desta figura, é não uma versão tardia.",
    level: "contemporary_account",
    sources: [SRC_PERPETUA],
  },
  {
    id: "versao-vida-sergio-devocional",
    saintId: "santo-sergio-radonej",
    title: "Vida de Sao Sergio de Radonej (versão devocional contemporanea)",
    period: "publicada no seculo XXI pela Orthodox Church in America",
    region: "Estados Unidos, para a diaspora ortodoxa",
    summary: "Narrativa curta escrita para uso devocional, com datas de nascimento é repouso é um resumo dos episodios da tradição. Nao é uma transcricao de uma Vida do seculo XIV: é uma redacao moderna da tradição.",
    level: "later_tradition",
    sources: [SRC_SERGIO_RADONEJ],
  },
  {
    id: "versao-barlaam-arabica",
    saintId: "figura-barlaam-iosafa",
    title: "Balawhar wa Budasaf (versão arabe, hoje perdida)",
    period: "seculos VIII a IX, atribuida a Ibn al-Moqaffa",
    region: "Bagda, califado abassida",
    summary: "Primeira versão arabica conhecida, hoje perdida, traduzida do medio-persa maniqueu. Preservou-se em outras versões arabes mais tardias, que dela descendem.",
    level: "early_source",
    sources: [SRC_FIGURA_BARLAAM_IOSAFA],
  },
  {
    id: "versao-barlaam-eutimia",
    saintId: "figura-barlaam-iosafa",
    title: "Vida do Bem-Aventurado Iodasaf (versão grega de Eutímio)",
    period: "seculos IX a X",
    region: "Monte Athos",
    summary: "Versao grega que acrescentou a Apologia de Aristides é que se tornou a versão-mae de todas as adaptacoes cristias posteriores, da Legenda Aurea aos romances medievais.",
    level: "early_source",
    sources: [SRC_FIGURA_BARLAAM_IOSAFA],
  },
  {
    id: "versao-barlaam-legenda-aurea",
    saintId: "figura-barlaam-iosafa",
    title: "Barlaam é Iosafa na Legenda Aurea",
    period: "seculo XIII, por Jacobo de Voragine",
    region: "Italia",
    summary: "Versao condensada na grande coletanea de histórias de santos do seculo XIII, que fixou na Europa a forma dominante da história.",
    level: "later_tradition",
    sources: [SRC_FIGURA_BARLAAM_IOSAFA],
  },
  {
    id: "versao-barlaam-shakespeare",
    saintId: "figura-barlaam-iosafa",
    title: "A história das arcas em O Mercador de Veneza",
    period: "fim do seculo XVI, por Shakespeare",
    region: "Inglaterra",
    summary: "Caso limite de apropriaçao: Shakespeare tomou desta novela a trama das tres arcas, sem conservar o contexto religioso. E o mesmo texto funcionando como materia literaria.",
    level: "later_tradition",
    sources: [SRC_FIGURA_BARLAAM_IOSAFA],
  },
  {
    id: "versao-hipatia-socrates",
    saintId: "figura-hipatia",
    title: "Relato do assassinato na Historia Eclesiastica VI",
    period: "escrito poucos anos após a morte, no seculo V",
    region: "Constantinopla, por um bispo cristão",
    summary: "Versao primaria do caso: regista a data, o lugar é o modo da morte, com o objetivo de mostrar o que a Igreja fez com quem não se deixou governar por ela.",
    level: "contemporary_account",
    sources: [SRC_FIGURA_HIPATIA],
  },
  {
    id: "versao-hipatia-hubbard",
    saintId: "figura-hipatia",
    title: "A suposta biografia de Elbert Hubbard (1908)",
    period: "1908",
    region: "Estados Unidos",
    summary: "Narrativa biografica moderna que projeta sobre uma filósofa da Antiguidade tardia uma imagem de mulher illustrada é progressista. A própria enciclopedia a descreve como quase inteiramente ficticia.",
    level: "later_tradition",
    sources: [SRC_FIGURA_HIPATIA_WIKI],
  },
];

/* ------------------------------------------------------------------ */
/* Onofre: preservado sem alteracao nesta fase                       */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Personagens cadastradas                                            */
/* ------------------------------------------------------------------ */

/** Fonte de Onofre, registada a partir da leitura directa da fonte. */
export const SRC_ONUPHRIUS_ENTIDADE = {
  title: "St. Onuphrius: Art, Legend, Iconography (Richard Stracke)",
  url: "https://www.christianiconography.info/onuphrius.html",
  kind: "scholarly_edition",
  note: "Cita os Acta Sanctorum de 12 de junho e a Vida de Pafnúcio.",
} as SaintSource;

export const SAINT_ENTITIES: SaintEntity[] = [
  {
    id: "santo-onofre",
    name: "Onofre, o Grande",
    kind: "santo",
    period: "",
    region: "",
    tradition: "",
    family: "",
    description: "Anacora do deserto egípcio. Conhecemo-lo pela memória de Pafnúcio.",
    confidence: "probable",
    documented: [],
    traditional: [
      {
        claim: "Viveu sessenta anos sozinho no deserto.",
        attribution: "Memória de Pafnúcio, um contemporâneo, e não um documento de arquivo.",
        level: "contemporary_account",
        sources: [SRC_ONUPHRIUS_ENTIDADE],
      },
    ],
    uncertain: [],
    sources: [SRC_ONUPHRIUS_ENTIDADE],
  },
];
