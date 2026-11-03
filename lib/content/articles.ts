import type { Article } from "../types";
import fadas from "../../content/demo-fadas.json";
import grimm from "../../content/demo-grimm.json";
import mundosMortos from "../../content/demo-mundos-mortos.json";
import criaturas from "../../content/demo-criaturas.json";
import prometeu from "../../content/demo-prometeu.json";
import historicoContos from "../../content/demo-historico-contos.json";
import quipu from "../../content/quipu.json";
import vinland from "../../content/vinland.json";
import antikythera from "../../content/antikythera.json";
import bestiario from "../../content/bestiario.json";
import moche from "../../content/moche.json";
import hunefer from "../../content/hunefer.json";
import gilgameshENoe from "../../content/gilgamesh-e-noe.json";
import diluvioGilgamesh from "../../content/diluvio-gilgamesh.json";
import saoDionisio from "../../content/sao-dionisio-o-santo-sem-cabeca.json";
import origemReligioes from "../../content/todas-as-religioes-vieram-de-antes.json";
import delfos from "../../content/delfos.json";
import babel from "../../content/babel.json";
import sardis from "../../content/sardis.json";
import enumaElish from "../../content/enuma-elish-marduk-tiamat.json";
import zoroastro from "../../content/zoroastro-ahura-mazda.json";
import eleusis from "../../content/misterios-de-eleusis.json";
import asherah from "../../content/asherah-antigo-israel.json";
import yggdrasil from "../../content/yggdrasil-arvore-do-mundo.json";
import neburaDisco from "../../content/disco-de-nebra-mapa-do-ceu.json";
import gobekliTepe from "../../content/gobekli-tepe-templo-antes-da-agricultura.json";
import nephilim from "../../content/nephilim-filhos-dos-deuses.json";
import voynich from "../../content/manuscrito-voynich-o-livro-indecifravel.json";
import fogoGrego from "../../content/fogo-grego-arma-secreta-de-bizancio.json";
import inanna from "../../content/a-descida-de-inanna-ao-submundo.json";
import mitraismo from "../../content/o-mitraismo-romano-ritos-e-incertezas.json";
import atrahasis from "../../content/a-epopeia-de-atrahasis-criacao-e-diluvio.json";
import graal from "../../content/artur-e-o-santo-graal-evolucao-da-lenda.json";
import ripley from "../../content/o-manuscrito-de-ripley-e-a-alquimia-medieval.json";
import nazca from "../../content/as-linhas-de-nazca-ritual-e-arqueologia.json";
import ubar from "../../content/a-cidade-perdida-de-ubar-mito-e-escavacao.json";
import dolmens from "../../content/os-misterios-dos-dolmens-europeus.json";
import hititas from "../../content/a-religiao-dos-hititas-mil-deuses.json";
import assurbanipal from "../../content/a-biblioteca-de-assurbanipal-o-arquivo-de-ninive.json";
import nuwa from "../../content/nuwa-a-deusa-chinesa-que-criou-a-humanidade.json";
import yokai from "../../content/yokai-os-seres-sobrenaturais-do-folclore-japones.json";
import labirinto from "../../content/o-simbolismo-do-labirinto-na-antiguidade.json";
import dodona from "../../content/o-oraculo-de-dodona-carvalhos-e-sacerdotes.json";
import piramides from "../../content/os-textos-das-piramides-o-livro-mais-antigo-do-egito.json";
import ankh from "../../content/ankh-o-simbolo-da-vida-egipcia.json";
import astecas from "../../content/astecas-calendario-rituais-e-previsoes.json";
import ajanta from "../../content/cavernas-de-ajanta-arte-budista-esculpida-em-rocha.json";
import leonardo from "../../content/leonardo-manuscrito-diluvio-arte-caos-natural.json";
import rosanelli from "../../content/o-codice-de-rosanelli-manuscrito-de-um-santo-sem-cabeca.json";
import arqueologiaDatacao from "../../content/como-a-arqueologia-revela-o-passado.json";
import grandeZimbabwe from "../../content/grande-zimbabwe.json";
import timbutu from "../../content/timbutu-mali.json";
import dreamtime from "../../content/dreamtime-aborigen.json";
import pueblos from "../../content/pueblos-ancestrais-do-sudoeste-norte-americano.json";
import tradicoesIoruba from "../../content/tradicoes-ioruba.json";
import escrita from "../../content/antes-do-alfabeto-primeiros-sistemas-de-registro.json";

/**
 * Registro de conteúdo do MYTOS.
 *
 * CONTEÚDO DE DEMONSTRAÇÃO: todos os artigos abaixo carregam
 * `isDemonstration: true` e são identificados como tal na interface.
 * Nenhum fato, data, citação ou fonte foi inventado.
 *
 * Para publicar conteúdo real: crie um novo arquivo em /content e inclua-o
 * no array abaixo. Nenhuma página precisa mudar.
 */
export const ARTICLES: Article[] = [
  prometeu as Article,
  criaturas as Article,
  mundosMortos as Article,
  historicoContos as Article,
  grimm as Article,
  fadas as Article,
  // Artigos editoriais reais (sem `isDemonstration`).
  quipu as Article,
  vinland as Article,
  antikythera as Article,
  bestiario as Article,
  moche as Article,
  hunefer as Article,
  gilgameshENoe as Article,
  diluvioGilgamesh as Article,
  saoDionisio as Article,
  origemReligioes as Article,
  delfos as Article,
  babel as Article,
  sardis as Article,
  enumaElish as Article,
  zoroastro as Article,
  eleusis as Article,
  asherah as Article,
  yggdrasil as Article,
  neburaDisco as Article,
  gobekliTepe as Article,
  nephilim as Article,
  voynich as Article,
  fogoGrego as Article,
  inanna as Article,
  mitraismo as Article,
  atrahasis as Article,
  graal as Article,
  ripley as Article,
  nazca as Article,
  grandeZimbabwe as Article,
  timbutu as Article,
  dreamtime as Article,
  pueblos as Article,
  ubar as Article,
  dolmens as Article,
  hititas as Article,
  assurbanipal as Article,
  nuwa as Article,
  yokai as Article,
  labirinto as Article,
  dodona as Article,
  piramides as Article,
  // Novos artigos editoriais (fase 4): registrados após auditoria.
  ankh as Article,
  astecas as Article,
  ajanta as Article,
  tradicoesIoruba as Article,
  leonardo as Article,
  rosanelli as Article,
  arqueologiaDatacao as Article,
  escrita as Article,
];



export function getArticles(): Article[] {
  return ARTICLES;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(slug: string): Article[] {
  return ARTICLES.filter((a) => a.categorySlug === slug);
}

export function getRecentArticles(limit = 6): Article[] {
  return [...ARTICLES]
    .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate))
    .slice(0, limit);
}

export function getArticlesByType(type: string): Article[] {
  return ARTICLES.filter((a) => a.contentType === type);
}

export function getRelatedArticles(article: Article): Article[] {
  return (article.relatedArticles ?? [])
    .map(getArticleBySlug)
    .filter((a): a is Article => Boolean(a));
}

export function getArticlePath(article: Article): string {
  return `/artigos/${article.slug}`;
}

/** Reading time estimado a partir do texto real (~200 palavras/minuto). */
export function getReadingTime(article: Article): number {
  if (article.readingTime) return article.readingTime;
  const text = (article.sections ?? []).map((s) => s.body).join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatShortDate(iso: string): string {
  const date = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "UTC",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(date);
}
