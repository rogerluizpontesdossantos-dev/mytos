import type { Category } from "./types";

/**
 * Categorias do MYTOS.
 * Arquivo único: adicionar/remover uma categoria = adicionar/remover um item.
 */
export const CATEGORIES: Category[] = [
  {
    id: "historia",
    slug: "historia",
    name: "História",
    description:
      "Processos históricos, contextos e transformações de longo prazo.",
    color: "#c9a227",
    glyph: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  },
  {
    id: "civilizacoes",
    slug: "civilizacoes",
    name: "Civilizações",
    description:
      "Mesopotâmia, Egito, Roma, Grécia e outras sociedades antigas.",
    color: "#d08c3a",
    glyph: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10",
  },
  {
    id: "idade-media",
    slug: "idade-media",
    name: "Idade Média",
    description:
      "Manuscritos, mosteiros, castelos e o mundo entre a Antiguidade e o Renascimento.",
    color: "#9a7b4f",
    glyph: "M4 20V8l8-4 8 4v12M9 20v-5h6v5M12 4V2",
  },
  {
    id: "misterios",
    slug: "misterios",
    name: "Mistérios",
    description:
      "Investigações sobre enigmas históricos ainda não totalmente explicados.",
    color: "#6f8f7b",
    glyph: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5",
  },
  {
    id: "mitologia",
    slug: "mitologia",
    name: "Mitologia",
    description:
      "Narrativas de criação, deuses e relatos deusas de diferentes culturas.",
    color: "#b8863b",
    glyph: "M12 2l2.5 6.5L21 9l-5 4.5L17.5 20 12 16.5 6.5 20 8 13.5 3 9l6.5-.5z",
  },
  {
    id: "fadas-folclore",
    slug: "fadas-folclore",
    name: "Fadas & Folclore",
    description:
      "Fadas, elfos, faunos, sátiros e espíritos da tradição oral.",
    color: "#8fae7a",
    glyph: "M12 3l4 8h-8zM12 21l-4-8h8zM12 3v18",
  },
  {
    id: "criaturas-monstros",
    slug: "criaturas-monstros",
    name: "Criaturas & Monstros",
    description:
      "Dragões, gigantes e criaturas lendárias em tradições distintas.",
    color: "#a4553f",
    glyph: "M5 8c3-4 11-4 14 0-1 6-4 10-7 10S6 14 5 8zM9 11h.01M15 11h.01",
  },
  {
    id: "contos-lendas",
    slug: "contos-lendas",
    name: "Contos & Lendas",
    description:
      "Contos de fadas, narrativas heroicas e lendas de origem tradicional.",
    color: "#c98a4b",
    glyph: "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14l-8-4-8 4z",
  },
  {
    id: "crencas-religioes",
    slug: "crencas-religioes",
    name: "Crenças & Religiões",
    description:
      "Religiões como objeto histórico, cultural e anthropológico.",
    color: "#b79a63",
    glyph: "M12 2a5 5 0 0 0-3 9v3h6v-3a5 5 0 0 0-3-9zM9 18h6M10 21h4",
  },
  {
    id: "simbolos",
    slug: "simbolos",
    name: "Símbolos",
    description:
      "A origem e o uso de ícones, sinais e marcas ao longo do tempo.",
    color: "#8d8f7a",
    glyph: "M12 2l9 6-9 6-9-6zM3 14l9 6 9-6",
  },
  {
    id: "artefatos",
    slug: "artefatos",
    name: "Artefatos",
    description:
      "Objetos materiais, sua função, datação e o que revelam.",
    color: "#b98a4e",
    glyph: "M6 4h12v4l-3 5v7H9v-7L6 8zM9 20h6",
  },
  {
    id: "lugares-misteriosos",
    slug: "lugares-misteriosos",
    name: "Lugares Misteriosos",
    description:
      "Ruínas, anomalias geográficas e espaços com história própria.",
    color: "#7b8b6a",
    glyph: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  },
  {
    id: "literatura",
    slug: "literatura",
    name: "Literatura",
    description:
      "Clássicos, literatura antiga e a história por trás dos textos.",
    color: "#9c7a5b",
    glyph: "M4 4h7v16H4zM13 4h7v16h-7zM6 8h3M15 8h3",
  },
  {
    id: "livros",
    slug: "livros",
    name: "Livros",
    description:
      "Leituras recomendadas para aprofundar cada tema investigado.",
    color: "#7f9a86",
    glyph: "M4 4h7v16H4zM13 4h7v16h-7z",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}

/** Categorias de conteúdo (exclui "Livros", que é uma seção transversal). */
export const CONTENT_CATEGORIES = CATEGORIES.filter((c) => c.slug !== "livros");
