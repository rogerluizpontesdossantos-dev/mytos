import { SITE_URL } from "./site";

/**
 * Camada centralizada de links externos.
 *
 * A tag de afiliado abaixo foi lida na página oficial da conta de
 * Associado da Amazon.com.br ("Gerenciar seus IDs de rastreamento"), que é a
 * única fonte considerada válida neste projeto. Ela NÃO é digitada de
 * memória nem deduzida: foi conferida na sessão autenticada do titular da
 * conta, e a Amazon devolveu a mesma tag ao abrir um link de produto com
 * esse parâmetro.
 *
 * ONDE A TAG É APLICADA: apenas aqui, em `resolveBookUrl()`. Nenhum artigo,
 * livro ou componente conhece a tag — por isso mudá-la ou desligá-la é uma
 * edição de uma linha, e nenhuma URL de afiliado fica espalhada no conteúdo.
 *
 * `AMAZON_LINKS` guarda links de PRODUTO (por ASIN) apenas para livros em
 * que a edição exata foi conferida na página do produto. Livros sem entrada
 * aqui continuam a usar a busca pública por título e autor declarada em
 * `lib/books.ts` — e essa busca também recebe a tag, porque resolveBookUrl()
 * a aplica a qualquer URL. Prefere-se um link de busca honesto a um ASIN
 * suposto.
 */
export const AFFILIATE_TAG: string | null = "dizzritimia-20";

/**
 * Mapa de links de produto verificados, por id de livro.
 *
 * REGRA: nenhuma entrada pode apontar para uma página genérica ou para a
 * home da Amazon. Um produto só entra aqui depois de conferido; quando ainda
 * não há produto correspondente, o livro usa apenas o `amazonUrl` de busca
 * por título e autor, declarado em `lib/books.ts`.
 *
 * Nenhum ASIN é inventado para preencher esta tabela: cada valor foi lido na
 * própria página do produto, junto com título e autor conferidos.
 */
const AMAZON_LINKS: Record<string, string> = {
  // "Bestiary: Being an English Version of the Bodleian Library, Oxford, MS
  // Bodley 764" — Richard Barber. Conferido na página do produto.
  "livro-bestiario-curtis":
    "https://www.amazon.com.br/dp/085115753X",
  // "Kinder- und Hausmärchen: Ausgabe letzter Hand mit den
  // Originalanmerkungen der Brüder Grimm" — Irmãos Grimm. Conferido.
  "livro-grimm-kinder-hausmarchen": "https://www.amazon.com.br/dp/3150300487",
  // "Gears from the Greeks: The Antikythera Mechanism" — Derek de Solla Price.
  // Conferido.
  "livro-antikythera-price": "https://www.amazon.com.br/dp/0882020196",
  // "The Egyptian Book of the Dead: (The Papyrus of Ani)" — E. A. Wallis
  // Budge. Conferido; corresponde ao papiro de Ani descrito no registro.
  "livro-egito-budge": "https://www.amazon.com.br/dp/048621866X",
};

export function resolveBookUrl(slug: string, amazonUrl?: string): string | undefined {
  const direct = AMAZON_LINKS[slug] ?? amazonUrl;
  if (!direct) return undefined;
  if (!AFFILIATE_TAG) return direct;
  try {
    const url = new URL(direct);
    url.searchParams.set("tag", AFFILIATE_TAG);
    return url.toString();
  } catch {
    return direct;
  }
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
