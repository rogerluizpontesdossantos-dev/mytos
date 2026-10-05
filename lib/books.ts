import type { Book } from "./types";

/**
 * Registro centralizado de livros.
 *
 * Regras:
 * - livros reais e verificáveis apenas;
 * - NENHUM ASIN, preço ou disponibilidade inventados;
 * - NENHUM ID de afiliado espalhado pelo código (ver lib/links.ts);
 * - `amazonUrl` aponta para a página pública do produto ou para a busca por
 *   título e autor, ambos verificáveis — nunca uma URL inventada;
 * - `cover` só é preenchido com um arquivo LOCAL de licença verificada.
 *   Capa de loja não é baixada nem hospedada aqui.
 */
export const BOOKS: Book[] = [
  {
    id: "livro-mitologia-grega",
    title: "Mitologia Grega",
    author: "Jean-Pierre Vernant",
    description:
      "Um clássico da historiografia: lê os mitos gregos como sistemas de pensamento, articulados às práticas sociais e religiosas de Atenas.",
    category: "Mitologia",
    amazonUrl: "https://www.amazon.com.br/s?k=Mitologia+Grega+Jean-Pierre+Vernant",
    reason:
      "Introduz o leitor ao método: ler um mito como documento histórico e cultural, e não apenas como enredo decorativo.",
    relatedArticles: ["de-onde-vieram-as-fadas", "prometeu-e-o-fogo"],
  },
  {
    id: "livro-fadas-folclore",
    title: "O Livrinho das Fadas",
    author: "Andrew Lang (ed.)",
    description:
      "Compilação de contos de fadas publicada ao longo do século XIX, preservando variantes de diferentes regiões.",
    category: "Contos & Lendas",
    amazonUrl: "https://www.amazon.com.br/s?k=Andrew+Lang+The+Blue+Fairy+Book",
    reason:
      "Permite comparar versões do mesmo conto entre regiões e idiomas, que é exatamente o que o MYTOS investiga.",
    relatedArticles: ["de-onde-vieram-as-fadas"],
  },
  {
    id: "livro-grimm-kinder-hausmarchen",
    title: "Kinder- und Hausmärchen",
    author: "Jacob Grimm e Wilhelm Grimm",
    description:
      "A própria coleção dos irmãos Grimm, na edição que consolidou as variantes: é a fonte primária que o artigo comenta, não um resumo sobre ela.",
    category: "Fonte primária",
    amazonUrl:
      "https://www.amazon.com.br/s?k=Kinder+und+Hausm%C3%A4rchen+Grimm+irm%C3%A3os",
    reason:
      "Ler as notas comparativas nas edições de 1815 e 1857 é o modo mais direto de verificar o que o artigo afirma: que a variação entre países é aparato científico, não ruído.",
    relatedArticles: ["contos-de-fadas-grimm", "a-historia-por-tras-dos-contos"],
  },
  {
    id: "livro-davis-morte",
    title: "The Oxford Handbook of Death and Dying",
    author: "Douglas J. Davies (org.)",
    description:
      "Compilation acadêmica sobre a morte nas sociedades humanas, com capítulos sobre o tratamento dos mortos, luto e representações do além.",
    category: "Estudo acadêmico",
    amazonUrl:
      "https://www.amazon.com.br/s?k=Oxford+Handbook+of+Death+and+Dying+Davies",
    reason:
      "É a referência que sustenta o cuidado do artigo: o mundo dos mortos como padrão tem explicações concorrentes, e elas precisam ser distinguidas em vez de fundidas.",
    relatedArticles: ["mortos-e-mundos-paralelos"],
  },
  {
    id: "livro-aarne-thompson",
    title: "The Types of International Folktales",
    author: "Antti Aarne e Stith Thompson",
    description:
      "Classificação internacional dos tipos de conto popular, com o índice que permite comparar um mesmo tipo entre traduções e países.",
    category: "Folclore",
    amazonUrl:
      "https://www.amazon.com.br/s?k=Types+of+International+Folktales+Aarne+Thompson",
    reason:
      "Mostra que a variação entre versões é esperada e catalogável. É a ferramenta que separa 'erro de transmissão' de informação cultural — o argumento do artigo.",
    relatedArticles: ["a-historia-por-tras-dos-contos", "contos-de-fadas-grimm"],
  },
  {
    id: "livro-quipu-urton",
    title: "Inka History and Khipu",
    author: "Gary Urton",
    description:
      "Estudo de referência sobre quipus, com foco na leitura por estrutura e posição, e não só por quantidade.",
    category: "Antropologia",
    amazonUrl: "https://www.amazon.com.br/s?k=Gary+Urton+Inka+History+and+Khipu",
    reason:
      "Explica o argumento central do artigo: a informação está no arranjo físico dos nós, e ler um quipu exige reconstruir o sistema do avesso.",
    relatedArticles: ["como-os-incas-contavam-sem-escrever"],
  },
  {
    id: "livro-vinland-sad",
    title: "The Saga of the Vinlanders",
    author: "Walter W. Sad",
    description:
      "Tradução comentada das sagas islandesas sobre as viagens Norse, com as passagens de viagem preservadas em texto.",
    category: "Fonte primária",
    amazonUrl: "https://www.amazon.com.br/s?k=Vinland+Sagas+translation+English",
    reason:
      "Permite ler as fontes literárias do contato sem depender do mapa — é o contraponto textual de tudo o que o artigo discute.",
    relatedArticles: ["o-mapa-de-vinland"],
  },
  {
    id: "livro-antikythera-price",
    title: "Gears from the Greeks: The Antikythera Mechanism",
    author: "Derek de Solla Price",
    description:
      "O estudo fundacional que decifrou o aparelho, mostrando como a tomografia permitiu ler engrenagens que ninguém conseguia ver.",
    category: "História da ciência",
    amazonUrl: "https://www.amazon.com.br/s?k=Derek+de+Solla+Price+Gears+from+the+Greeks",
    reason:
      "Explica por que a máquina só foi compreendida com radiografia e tomografia: sem tecnologia moderna, continuaria um bloco de bronze.",
    relatedArticles: ["a-maquina-grega-que-ninguem-explicava"],
  },
  {
    id: "livro-bestiario-curtis",
    title: "Bestiary",
    author: "Richard Barber",
    description:
      "Panorama das sete famílias de bestiários medievais e de como o texto e a imagem se relacionavam.",
    category: "História do livro",
    amazonUrl: "https://www.amazon.com.br/s?k=Richard+Barber+Bestiary",
    reason:
      "Obra de um dos principais estudiosos do gênero: explica por que a criatura medieval é categoria moral, e não registro natural.",
    relatedArticles: ["o-que-um-bestiario-fazia"],
  },
  {
    id: "livro-moche-donan",
    title: "Moche: Portraiture and the Expressive Arts",
    author: "Allan C. Donan",
    description:
      "Estudo sobre a arte Moche tardia e sobre como a cerâmica codifica mitologia, ritual e hierarquia social.",
    category: "Arte",
    amazonUrl: "https://www.amazon.com.br/s?k=Moche+Portraiture+Expressive+Arts+Donan",
    reason:
      "Aprofunda a leitura das cabeças de retrato: elas são convenções de linguagem visual, e perceber isso muda o que se vê.",
    relatedArticles: ["o-que-as-ceramicas-moche-revelam"],
  },
  {
    id: "livro-egito-budge",
    title: "The Book of the Dead",
    author: "E. A. Wallis Budge",
    description:
      "Edição e tradução do papiro de Ani com introduções e glossário, base da leitura moderna do julgamento no além.",
    category: "Egito",
    amazonUrl: "https://www.amazon.com.br/s?k=Budge+Book+of+the+Dead+Ani+translation",
    reason:
      "Permite verificar no texto as fórmulas do julgamento — o leitor pode conferir as palavras que o artigo traduz.",
    relatedArticles: ["como-funcionava-o-julgamento-dos-mortos", "mortos-e-mundos-paralelos"],
  },
];

export function getBook(id: string): Book | undefined {
  return BOOKS.find((b) => b.id === id);
}

export function getBooks(ids: string[] = []): Book[] {
  return ids.map(getBook).filter((b): b is Book => Boolean(b));
}

export function getAllBooks(): Book[] {
  return BOOKS;
}
