/**
 * Gerador do artigo "A história por trás dos contos".
 *
 * Escreve content/demo-historico-contos.json em UTF-8 (sem BOM), com
 * indentação de 2 espaços e LF — o mesmo formato dos demais arquivos de
 * conteúdo.
 *
 * Por que um script e não a edição direta do JSON: os arquivos de conteúdo
 * usam CRLF, o que faz a substituição de texto falhar de forma silenciosa.
 * Gerando o arquivo, o resultado é sempre previsível.
 *
 * Uso: node scripts/gen-historico-contos.mjs
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const artigo = {
  id: "artigo-historia-contos",
  slug: "a-historia-por-tras-dos-contos",
  title: "A história por trás dos contos",
  question:
    "O que um conto de fadas revela sobre o tempo em que foi escrito — e o que ele esconde de quem o conta.",
  excerpt:
    "Cada versão de um mesmo conto registra o momento cultural que a produziu. Comparar versões não é caçar erros: é ler história social pela forma como uma história se transforma ao passar da boca para o papel.",
  contentType: "historical",
  categorySlug: "contos-lendas",
  tags: [
    "contos",
    "variações",
    "história cultural",
    "folclore",
    "classificação Aarne-Thompson",
  ],
  publicationDate: "2025-01-24",
  updatedDate: "2026-10-02",
  historicalPeriod: "Século XIX",
  location: "Europa central e Escandinávia",
  civilization: "Culturas de tradição oral da Europa",
  culture: "Alemã, escandinava e eslovena",
  editorial: true,
  author: "Redação MYTOS",
  relatedArticles: ["contos-de-fadas-grimm", "de-onde-vieram-as-fadas"],
  relatedBooks: ["livro-aarne-thompson"],
  editorialImages: [{ id: "contos-blue-fairy-book", position: "after:variacoes" }],
  sources: [
    {
      title: "The Types of International Folktales",
      type: "academic",
      author: "Antti Aarne e Stith Thompson",
      publisher: "Indiana University, reprinted as FF Communications 106",
      date: "1928",
      note:
        "Classificação internacional de tipos de contos populares, da qual derivam as revisões posteriores.",
    },
    {
      title: "The Types of International Folktales",
      type: "academic",
      author: "Antti Aarne",
      publisher: "Academia Scientiarum Fennica, FF Communications 22",
      date: "1920",
      note:
        "O trabalho original, publicado em finlandês, que fixou a numeração dos tipos.",
    },
    {
      title: "The Brothers Grimm: From Enchanted Forests to the Modern World",
      type: "book",
      author: "Jack Zipes",
      publisher: "Palgrave Macmillan",
      date: "2002",
      note:
        "História intelectual da coleta germânica e do papel editorial dos irmãos Grimm.",
    },
    {
      title: "The Hard Facts of the Grimms' Fairy Tales",
      type: "book",
      author: "Maria Tatar",
      publisher: "Princeton University Press",
      date: "2007",
      note:
        "Análise comparada das edições de 1812, 1815 e 1857 e das diferenças de linguagem.",
    },
    {
      title: "Histoires ou contes du temps passé",
      type: "primary",
      author: "Charles Perrault",
      publisher: "Paris, editions Barbin",
      date: "1697",
      note:
        "A coleção francesa que fixou o repertório dos contos de fadas na Europa moderna.",
    },
    {
      title: "Kinder- und Hausmärchen",
      type: "primary",
      author: "Jacob Grimm e Wilhelm Grimm",
      publisher: "Kassel, Friedrich Wilmans",
      date: "1812",
      note:
        "Primeira edição do volume; a segunda, de 1815, ampliou substancialmente o repertório.",
    },
    {
      title: "Encyclopaedia Britannica — Fairy tale",
      type: "specialized",
      url: "https://www.britannica.com/topic/fairy-tale",
      note: "Referência de consulta para a delimitação do gênero.",
    },
  ],
  sections: [],
};

artigo.sections.push(
  {
    id: "o-que-e-uma-variacao",
    title: "O que é uma variação",
    level: "evidence",
    body:
      "Comece por um fato simples e verificável. O conto que os irmãos Grimm publicaram com o título O Anão aparece também, com estrutura quase idêntica, em relatos coletados em regiões muito distantes da Europa. A narrativa se repete: a trama encontra um anão, uma série de provas de um jeito e de outro, uma escalada até o alto de um edifício, e um final mais ou menos severo.\n\nA forma é tão reconhecível que a folklore passou a tratá-la como uma unidade comparável. Quando dois relatos compartilham essa estrutura, chamamos de variação.\n\nAqui começa um mal-entendido muito comum. Variação não é erro de transmissão, não é degeneração do original e não é corrupção. Variação é informação.",
  },
  {
    id: "classificacao",
    title: "A classificação que tornou a comparação possível",
    level: "evidence",
    body:
      "Para que a comparação funcionasse, era preciso um critério. Em 1920, o finlandês Antti Aarne publicou uma tipologia dos contos populares e deu a cada estrutura um número. Em 1928, o norte-americano Stith Thompson traduziu a obra, ampliou a classificação e fixou a numeração que a pesquisa passou a usar.\n\nA consequência prática é grande. Antes de Aarne, dois folkloristas podiam dizer que dois contos se pareciam. Depois, podiam dizer que ambos pertencem ao tipo 500 e comparar com precisão variantes coletadas em países separados por séculos e quilômetros. É essa ferramenta que transforma impressão em método.",
  },
);

artigo.sections.push(
  {
    id: "variacoes",
    title: "O que muda quando o conto muda de lugar",
    level: "evidence",
    body:
      "Compare duas versões bem documentadas do mesmo tipo e veja o que muda. No volume de 1812, muitos contos terminam com a punição cruel dos culpados: a madrasta ferida, as crianças mortas, o antagonista mutilado. Na edição de 1857, as mesmas histórias foram suavizadas, os castigos atenuados e os finais menos duros.\n\nO conto não mudou de gente: mudou de gente que o recontava, e das convenções sobre o que podia ser mostrado a crianças.\n\nOutro eixo é a linguagem. Maria Tatar mostrou, comparando as edições, que Wilhelm Grimm reescreveu sistematicamente a prosa no sentido do vernacular, aproximando-a da fala, ao passo que as versões mais antigas preservavam uma formulação mais arcaica e ritualística.\n\nUm terceiro eixo é o detalhe omitido. Quando Perrault escreve em 1697, os castigos são explícitos e frequentemente cômicos, porque a coleção é dedicada a uma leitora de corte e a comédia de mutilação fazia parte do repertório da época. O mesmo motivo, recontado séculos mais tarde em um contexto doméstico e vitoriano, torna-se mais velado — ou desaparece.",
  },
  {
    id: "quem-conta",
    title: "Quem conta muda o que se sabe",
    level: "hypothesis",
    body:
      "Um conto nunca sobrevive sozinho. Ele atravessa uma cadeia: quem ouviu de quem, quem escreveu, quem imprimiu, quem ilustra, quem traduziu, quem adaptou para o cinema.\n\nCada elo seleciona. A seleção não é deliberada — não há censor — mas é inevitável.\n\nÉ por isso que as notas de coleta dos próprios Grimm são hoje tão essenciais quanto os contos. Onde a história foi ouvida, de quem e em que dialeto: essa informação em boa parte se perdeu, e sem ela o documento perde a maior parte do que poderia dizer. O que reconstituímos hoje de alguns contos é a camada final de um processo com muitas camadas anteriores, quase todas perdidas.",
  },
);
artigo.sections.push(
  {
    id: "o-que-fazemos",
    title: "Por que isso interessa ao leitor",
    level: "interpretation",
    body:
      "Ler contos apenas pelo enredo — quem casa com quem, que monstro é vencido — descarta a camada mais informativa do texto.\n\nA pergunta interessante não é o que acontece na história, mas o que a história precisou calar, apagar ou acrescentar para funcionar onde foi contada.\n\nUm conto que muda de final é um documento sobre as normas de um tempo. Um conto que acrescenta uma personagem e retira o opressor é um documento sobre em que momento e para quem estava sendo escrito. A variação não é ruído no sinal: ela é o sinal.",
  },
  {
    id: "limite",
    title: "O limite honesto desta leitura",
    level: "speculation",
    body:
      "Vale registrar o que não sabemos e o que não se pode afirmar. Não existe um original contra o qual julgar as variantes: não sabemos qual forma veio primeiro e, em muitos casos, a pergunta é indeferível.\n\nTambém é fácil exagerar o alcance da evidência textual. Um conto escrito em 1812 preserva vestígios de um mundo oral que pode ter se modificado várias vezes desde o século XII.\n\nQuando se afirma que duas variantes descendem de uma mesma tradição antiga sem documento de ligação, está-se hipotetizando. Pode ser verdade. Não está provado.",
  },
  {
    id: "conclusao",
    title: "O que fica",
    level: "opinion",
    body:
      "A conclusão do MYTOS é modesta e, por isso mesmo, defensável. O que temos são versões datadas, umas anteriores às outras, e todas verdadeiras no momento em que foram fixadas. A variação não é ruído a ser corrigido: é o registro material de como histórias viajam entre pessoas, idiomas e séculos.\n\nQuem lê um conto de fadas como documento histórico não encontra nele uma janela para o passado intacto. Encontra uma janela para o presente de quem o contou — e, quando a comparação é possível, para as diferenças entre dois presentes.",
  },
);

const destino = path.join(ROOT, "content", "demo-historico-contos.json");
writeFileSync(destino, `${JSON.stringify(artigo, null, 2)}\n`, "utf8");
console.log(`ok: ${destino}`);