/**
 * Configuração global do MYTOS.
 * Fonte única de verdade para domínio, nome e descrição.
 */
export const SITE_NAME = "MYTOS";
/**
 * Domínio de produção do MYTOS.
 *
 * Auditoria: este valor alimentava canonical, Open Graph, sitemap.xml,
 * robots.txt e RSS. Estava fixado em "https://mytos.vercel.app", que pertence
 * a OUTRO projeto (uma loja de velarias) — ou seja, o MYTOS apontava para o
 * site errado em todos os sinais de indexação. O domínio correto é
 * mytos-smoky.vercel.app.
 *
 * Fica como literal simples (e não como expressão) porque
 * `scripts/generate-rss.mjs` extrai o valor por parse do arquivo-fonte.
 */
export const SITE_URL_DEFAULT = "https://mytos-smoky.vercel.app";

/** Domínio efetivo: o de produção, ou o host definido em preview. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? SITE_URL_DEFAULT
).replace(/\/$/, "");
export const SITE_DESCRIPTION =
  "MYTOS é um portal editorial de investigação cultural, histórica e narrativa: " +
  "conecta história, mito, religião, folclore, literatura, arqueologia e mistério, " +
  "sempre distinguindo evidência, hipótese, interpretação e tradição.";

export const SITE_LOCALE = "pt_BR";
export const SITE_LANG = "pt-BR";
