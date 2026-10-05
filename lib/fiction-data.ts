import type {
  FictionCuriosity,
  FictionEntity,
  FictionRelation,
  FictionSource,
} from "./fiction-lore.ts";

export const SRC_MYTHOS = {
  title: "Cthulhu Mythos (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Cthulhu_Mythos",
  kind: "encyclopedia",
  note: "Atribui a cunhagem do termo a August Derleth e a distincao entre duas etapas a Robert M. Price.",
} as FictionSource;


export const SRC_CTHULHU = {
  title: "Cthulhu (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Cthulhu",
  kind: "encyclopedia",
  note: "Primeira aparicao em The Call of Cthulhu, Weird Tales, 1928; e a discussao da imagem popular.",
} as FictionSource;


export const SRC_NECRONOMICON = {
  title: "Necronomicon (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Necronomicon",
  kind: "encyclopedia",
  note: "Livro ficticio, primeira mencao em The Hound (1924), autor ficticio Abdul Alhazred, etitologia grega.",
} as FictionSource;


export const ENT_LOVECRAFT: FictionEntity = {
  id: "entidade-lovecraft",
  name: "H. P. Lovecraft",
  kind: "autor",
  nature: "real_person",
  period: "1890 a 1937",
  region: "Providence, Rhode Island, EUA",
  family: "Autores",
  description: "Escritor norte-americano de horror. Nao criou um panteão unico: escreveu historias com afinidades partilhadas e admitiu que outros autores continuassem o material.",

  documented: [
    {
      claim: "A expressao Cthulhu Mythos foi cunhada por August Derleth, e nao por Lovecraft.",
      attribution: "Wikipedia, artigo Cthulhu Mythos, com base no ensaista de Robert M. Price.",
      level: "documented",
      sources: [SRC_MYTHOS],
    }
  ],
  sources: [SRC_MYTHOS, SRC_CTHULHU],
};

export const SRC_CTHULHU_TEXTO = {
  title: "Cthulhu (Wikipedia) — descrição e publicação",
  url: "https://en.wikipedia.org/wiki/Cthulhu",
  kind: "encyclopedia",
  note: "Primeira aparição, em The Call of Cthulhu, Weird Tales, 1928, e discussão da imagem popular.",
} as FictionSource;


export const SRC_SHOGGOTH = {
  title: "Shoggoth (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Shoggoth",
  kind: "encyclopedia",
  note: "Criatura de Lovecraft, com primeira aparição e papel no conto.",
} as FictionSource;


export const SRC_MIGO = {
  title: "Mi-Go (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Mi-Go",
  kind: "encyclopedia",
  note: "Criatura de Lovecraft, origem em The Whisperer in Darkness, 1931.",
} as FictionSource;


export const ENT_CRIATURA_CTHULHU: FictionEntity = {
  id: "criatura-cthulhu",
  name: "Cthulhu",
  kind: "criatura",
  nature: "fictional",
  period: "anos 1920 e 1930",
  region: "Ficção, numa R'lyeh submersa",
  family: "Mitos de Cthulhu",
  description: "Entidade cósmica inventada por H. P. Lovecraft, entidade maior dos Grandes Antigos na obra original.",
  firstAppearance: "The Call of Cthulhu",
  firstAppearanceYear: "1928",
  appearance: "Figura humanoide gigante com elementos visuais de polvo e de dragão, com braços e pernas longos e membranosos.",
  powers: "Adormecida e venerada por cultistas; o seu despertar causaria perda de sanidade.",
  popularImage: "A imagem popular associou-lhe o corpo inteiro de tentáculos, que não corresponde à descrição do texto original.",
  documented: [
    {
      claim: "Cthulhu aparece pela primeira vez em The Call of Cthulhu, publicado na Weird Tales em 1928.",
      attribution: "Wikipedia, artigo Cthulhu, com base em Joshi (ed.), Four Decades of Criticism.",
      level: "documented",
      sources: [SRC_CTHULHU_TEXTO],
    }
  ],
  uncertain: [
    {
      claim: "A forma popular de Cthulhu, inteiramente feita de tentáculos, foi fixada pela ilustração de Boris Vallejo e não pelo texto de Lovecraft.",
      attribution: "Discussão sobre a imagem popular no artigo Cthulhu da Wikipedia.",
      level: "later_tradition",
      sources: [SRC_CTHULHU_TEXTO],
    }
  ],
  sources: [SRC_CTHULHU_TEXTO],
};


export const ENT_NECRONOMICON: FictionEntity = {
  id: "entidade-necronomicon",
  name: "Necronomicon",
  kind: "obra",
  nature: "fictional",
  period: "anos 1920",
  region: "Ficção, como livro dentro do mundo de Lovecraft",
  family: "Mitos de Cthulhu",
  description: "Livro fictício de magia dentro das histórias de Lovecraft. Não é um livro histórico real.",
  firstAppearance: "The Hound",
  firstAppearanceYear: "1924",
  popularImage: "Editores reais publicaram livros com este título, e houve leitores que acreditaram tratar-se de uma obra real.",
  documented: [
    {
      claim: "O Necronomicon é uma obra fictícia, e não um livro histórico existente.",
      attribution: "Wikipedia, artigo Necronomicon, que abre a definição como fictional grimoire.",
      level: "documented",
      sources: [SRC_NECRONOMICON],
    },
    {
      claim: "A primeira menção é em The Hound, de 1924, e o autor fictício é o árabe Abdul Alhazred.",
      attribution: "Wikipedia, artigo Necronomicon, secção sobre história fictícia.",
      level: "documented",
      sources: [SRC_NECRONOMICON],
    }
  ],
  uncertain: [
    {
      claim: "Lovecraft disse que o título lhe veio num sonho, mas Burkleson e outros apontam Hawthorne como possível origem.",
      attribution: "Wikipedia, artigo Necronomicon, secão Origin and etymology.",
      level: "disputed",
      sources: [SRC_NECRONOMICON],
    }
  ],
  sources: [SRC_NECRONOMICON],
};


export const ENT_CTHULHU_IMAGEM: FictionEntity = {
  id: "entidade-cthulhu-imagem",
  name: "Cthulhu na cultura popular",
  kind: "conceito",
  nature: "fictional",
  period: "desde os anos 1930",
  region: "Cultura popular mundial",
  family: "Mitos de Cthulhu",
  description: "A imagem de Cthulhu que circula fora dos textos de Lovecraft, FIXADA pela ilustracao e pelo cinema, e diferente da criatura descrita no conto de 1928.",
  popularImage: "Representado sobretudo como uma massa de tentaculos, imagens que nao correspondem ao texto original de Lovecraft.",
  documented: [
    {
      claim: "A forma descrita no texto original e humanoide gigante, com elementos de polvo e de dragao.",
      attribution: "Wikipedia, artigo Cthulhu, com base em Joshi (ed.), Four Decades of Criticism.",
      level: "documented",
      sources: [SRC_CTHULHU_TEXTO],
    }
  ],
  uncertain: [
    {
      claim: "A fixacao da imagem de tentaculos ocorreu sobretudo por via das ilustracoes, e nao do texto.",
      attribution: "Leitura da discussao sobre imagem popular no artigo Cthulhu.",
      level: "later_tradition",
      sources: [SRC_CTHULHU_TEXTO],
    }
  ],
  sources: [SRC_CTHULHU_TEXTO],
};

export const FICTION_RELATIONS_LOTE2: FictionRelation[] = [
  {
    id: "rel-derleth-cunhou-termo",
    from: "entidade-lovecraft",
    to: "criatura-cthulhu",
    type: "later_expansion",
    level: "documented",
    summary: "A expressao Cthulhu Mythos foi cunhada por August Derleth, depois da morte de Lovecraft, para descrever o conjunto de historias e de obra de varios autores.",
    evidence: "Wikipedia, artigo Cthulhu Mythos, que atribui a cunhagem a August Derleth e a distincao entre duas etapas a Robert M. Price.",
    uncertainty: "Isto NAO diz que Derleth inventou Cthulhu. A criatura e de Lovecraft; o que Derleth fez foi nomear e organizar um conjunto mais vasto, incluindo material de outros autores.",
    sources: [SRC_MYTHOS],
  },
  {
    id: "rel-imagem-popular-cthulhu",
    from: "criatura-cthulhu",
    to: "entidade-cthulhu-imagem",
    type: "popular_reinterpretation",
    level: "later_tradition",
    summary: "A imagem popular de Cthulhu, feita quase apenas de tentaculos, nao corresponde a descricao do texto original.",
    evidence: "Wikipedia, artigo Cthulhu, que descreve a forma original como humanoide gigante com elementos de polvo e dragao.",
    uncertainty: "A relacao regista uma DIFFERENCA entre texto e imagem popular. Nao afirma que a imagem popular seja falsa: ela pertence a cultura e a iconografia, nao ao conto de 1928.",
    sources: [SRC_CTHULHU_TEXTO],
  },
  {
    id: "rel-necronomicon-obra",
    from: "entidade-lovecraft",
    to: "entidade-necronomicon",
    type: "literary_creation",
    level: "documented",
    summary: "Lovecraft inventou o Necronomicon, livro ficticio que aparece em varias das suas historias.",
    evidence: "Wikipedia, artigo Necronomicon, que o define como fictional grimoire de Lovecraft.",
    uncertainty: "AUTOR nao significa HISTORICO. O livro nao existiu: e um objecto dentro da ficção. A existente de livros reais com este titulo nao transforma o grimoire em obra historica.",
    sources: [SRC_NECRONOMICON],
  },
];

export const SRC_TOLKIEN = {
  title: "J. R. R. Tolkien (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/J._R._R._Tolkien",
  kind: "encyclopedia",
  note: "Biografia e discussão das influências, incluindo aponeção do Caos de Númenor à lenda de Atlântida.",
} as FictionSource;


export const SRC_ORC = {
  title: "Orc (Wikipedia)",
  url: "https://en.wikipedia.org/wiki/Orc",
  kind: "encyclopedia",
  note: "Etimologia a partir de Beowulf, primeira occurência em The Hobbit, 1937, e as origens inconsistentes que Tolkien lhe deu.",
} as FictionSource;


export const ENT_TOLKIEN: FictionEntity = {
  id: "entidade-tolkien",
  name: "J. R. R. Tolkien",
  kind: "autor",
  nature: "real_person",
  period: "1892 a 1973",
  region: "Reino Unido",
  family: "Autores",
  description: "Escritor e filólogo. Declarou as suas fontes: os textos antigos do norte da Europa.",

  documented: [
    {
      claim: "O Caos de Numenoor foi inspirado pela lenda da Atlantida.",
      attribution: "Wikipedia, artigo J. R. R. Tolkien, com base na biografia de Carpenter.",
      level: "documented",
      sources: [SRC_TOLKIEN],
    },
    {
      claim: "O conceito moderno de orc aparece primeiro em The Hobbit, de 1937.",
      attribution: "Wikipedia, artigo Orc, secao sobre Tolkien.",
      level: "documented",
      sources: [SRC_ORC],
    }
  ],
  sources: [SRC_TOLKIEN, SRC_ORC],
};


export const ENT_CRIATURA_ORC_TOLKIEN: FictionEntity = {
  id: "criatura-orc-tolkien",
  name: "Orc (de Tolkien)",
  kind: "criatura",
  nature: "fictional",
  period: "1937 em diante",
  region: "Terra-média, na ficção",
  family: "Universo de Tolkien",
  description: "Raça de monstros humanoides de Tolkien. Tolkien deu-lhe origens INCONSISTENTES ao longo da sua obra, o que é documentado.",
  firstAppearance: "The Hobbit",
  firstAppearanceYear: "1937",
  documented: [
    {
      claim: "Tolkien adoptou o termo orc de atestos antigas em inglês antigo, e disse tê-lo feito por razões de adequação fonética.",
      attribution: "Wikipedia, artigo Orc, com base em The Return of the Shadow e nas Letters.",
      level: "documented",
      sources: [SRC_ORC],
    },
    {
      claim: "Em Beowulf, o orc aparece como espirito do inferno, e o orc-ne como uma raça corrompida.",
      attribution: "Wikipedia, artigo Orc, secao Etymology.",
      level: "early_source",
      sources: [SRC_ORC],
    }
  ],
  uncertain: [
    {
      claim: "Tolkien descreveu as origens dos orcs de maneiras inconsistentes: elfos corrompidos, criacao de Morgoth, ou transformacao selvagem.",
      attribution: "Wikipedia, artigo Orc, que regista as varias origens propostas pelo proprio autor.",
      level: "disputed",
      sources: [SRC_ORC],
    }
  ],
  sources: [SRC_ORC],
};


export const ENT_PRINCESA_GOBLIN: FictionEntity = {
  id: "obra-princesa-goblin",
  name: "The Princess and the Goblin",
  kind: "obra",
  nature: "fictional",
  period: "1880",
  region: "Literatura vitoriana",
  family: "Universos de fantasia",
  description: "Romance de George MacDonald, de 1880, onde a fonte situa o conceito moderno de orc, ainda chamado goblin.",

  documented: [
    {
      claim:
        "A obra e um romance de George MacDonald publicado em 1880, e e a ela que a fonte situa o conceito moderno de orc, ainda sob o nome goblin.",
      attribution:
        "Encyclopedia secundaria, artigo Orc, que data a obra e situa nela o conceito que Tolkien-fixaria mais tarde.",
      level: "documented",
      sources: [SRC_ORC],
    },
  ],

  sources: [SRC_ORC],
};

export const FICTION_RELATIONS_TOLKIEN: FictionRelation[] = [
  {
    id: "rel-tolkien-orcs",
    from: "entidade-tolkien",
    to: "criatura-orc-tolkien",
    type: "literary_creation",
    level: "documented",
    summary: "Tolkien criou os orcs de Terra-media, a partir de uma palavra antiga que ja existia em inglês antigo.",
    evidence: "Wikipedia, artigos Tolkien e Orc, que registam a criacao e a origem etimologica.",
    uncertainty: "CRIAR uma criatura NAO e inventar uma palavra. Tolkien apropriou um termo antigo; e ele proprio disse que a escolha foi fonetica. Dizer que Tolkien inventou os orcs sem mais seria impreciso.",
    sources: [SRC_ORC],
  },
  {
    id: "rel-orc-goblin-cultura",
    from: "obra-princesa-goblin",
    to: "criatura-orc-tolkien",
    type: "later_expansion",
    level: "later_tradition",
    summary: "O conceito moderno de orc ja aparecia antes, em The Princess and the Goblin, ainda com o nome goblin.",
    evidence: "Encyclopedia secundaria, artigo Orc, que situa o conceito moderno nessa obra de 1880, cerca de cinco decadas antes de The Hobbit.",
    uncertainty: "SEQUENCIA EDITORIAL, NAO DESCENDENCIA. A seta vai da obra de 1880 para os orcs de 1937 porque e essa a ordem cronologica. A fonte regista que o conceito antecede Tolkien; nao afirma que orcs e goblins tenham uma origem comum mitologica, nem que Tolkien tenha lido MacDonald.",
    sources: [SRC_ORC],
  },
];

export const FICTION_CURIOSITIES_TOLKIEN: FictionCuriosity[] = [
  {
    kind: "declaracao_do_autor",
    text: "Tolkien disse ter escolhido a palavra orc por razoes de adequacao fonetica, e nao por ser a mais antiga.",
    aboutId: "criatura-orc-tolkien",
    sources: [SRC_ORC],
  },
  {
    kind: "mudanca_de_producao",
    text: "Tolkien descreveu as origens dos orcs de maneiras inconsistentes ao longo da sua obra, sem nunca fixar uma.",
    aboutId: "criatura-orc-tolkien",
    sources: [SRC_ORC],
  },
  {
    kind: "primeira_aparicao",
    text: "O conceito moderno de orc surge antes em The Princess and the Goblin, de George MacDonald, publicado em 1880.",
    aboutId: "criatura-orc-tolkien",
    sources: [SRC_ORC],
  },
];
