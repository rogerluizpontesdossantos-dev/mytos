import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ARTICLES } from "@/lib/content/articles";
import { getImagesByArticle } from "@/lib/images";

/*
 * As miniaturas desta pagina sao decorativas (o credito esta no texto ao
 * lado), entao `alt` fica vazio. `next/image` nao se aplica porque o site usa
 * `output: "export"`, sem servidor de otimizacao.
 */
/* eslint-disable @next/next/no-img-element */

export const metadata: Metadata = {
  title: "Créditos de imagens",
  description:
    "Índice completo das imagens editoriais do MYTOS: obra, autor, instituição, fonte, licença e crédito de cada imagem publicada nos artigos.",
  alternates: { canonical: "/creditos-de-imagens" },
};

export default function ImageCreditsPage() {
  const groups = getImagesByArticle(ARTICLES);

  return (
    <div className="shell py-12">
      <Breadcrumbs
        items={[
          { label: "Início", href: "/" },
          { label: "Créditos de imagens" },
        ]}
      />

      <header className="mt-8 max-w-3xl">
        <p className="eyebrow">Transparência</p>
        <h1 className="mt-3 text-4xl md:text-5xl">Créditos de imagens</h1>
        <p className="mt-6 text-lg text-parch-300">
          Toda imagem publicada pelo MYTOS tem procedência identificável e
          licença conferida na página original de cada arquivo. Nenhuma imagem
          entra no site sem essa verificação, e nenhum crédito é inferido ou
          preenchido por suposição.
        </p>
      </header>

      {groups.length > 0 && (
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="text-2xl">Imagens editoriais</h2>
          <p className="mt-5 text-parch-300">
            São as imagens usadas dentro dos artigos: cada uma foi escolhida
            por responder ao assunto tratado no texto, não por beleza.
          </p>

          {groups.map((group) => (
            <article key={group.slug} className="mt-10">
              <h3 className="text-xl">
                <Link className="link-underline" href={group.href}>
                  {group.title}
                </Link>
              </h3>

              <ul className="mt-5 space-y-8">
                {group.images.map((entry) => {
                  const { image } = entry;
                  return (
                    <li
                      key={image.id}
                      className="rounded-2xl border border-gold-500/15 p-5"
                    >
                      <div className="flex flex-col gap-5 sm:flex-row">
                        <img
                          src={image.localSm}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          width={image.width}
                          height={image.height}
                          className="h-32 w-auto shrink-0 rounded-lg object-cover"
                        />
                        <dl className="space-y-2 text-sm">
                          <div>
                            <dt className="eyebrow">Obra</dt>
                            <dd className="text-parch-100">{image.title}</dd>
                          </div>
                          {image.author && (
                            <div>
                              <dt className="eyebrow">Autor</dt>
                              <dd className="text-parch-200">{image.author}</dd>
                            </div>
                          )}
                          {image.date && (
                            <div>
                              <dt className="eyebrow">Data</dt>
                              <dd className="text-parch-200">{image.date}</dd>
                            </div>
                          )}
                          {image.institution && (
                            <div>
                              <dt className="eyebrow">Instituição</dt>
                              <dd className="text-parch-200">
                                {image.institution}
                              </dd>
                            </div>
                          )}
                          <div>
                            <dt className="eyebrow">Fonte</dt>
                            <dd>
                              <a
                                className="link-underline text-gold-200"
                                href={image.sourceUrl}
                                rel="noopener noreferrer nofollow"
                                target="_blank"
                              >
                                {image.source}
                              </a>{" "}
                              — página original do arquivo
                            </dd>
                          </div>
                          <div>
                            <dt className="eyebrow">Licença</dt>
                            <dd className="text-parch-200">
                              {image.licenseUrl ? (
                                <a
                                  className="link-underline"
                                  href={image.licenseUrl}
                                  rel="noopener noreferrer"
                                  target="_blank"
                                >
                                  {image.license}
                                </a>
                              ) : (
                                image.license
                              )}
                              {image.attributionRequired
                                ? " — exige atribuição, cumprida abaixo."
                                : " — não exige atribuição; o crédito é informativo."}
                            </dd>
                          </div>
                          <div>
                            <dt className="eyebrow">Crédito exibido</dt>
                            <dd className="text-parch-200">{image.credit}</dd>
                          </div>
                          <div>
                            <dt className="eyebrow">Arquivo local</dt>
                            <dd className="break-all text-parch-200">
                              {image.local}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </section>
      )}

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-2xl">Imagens de fundo</h2>
        <p className="mt-5 text-parch-300">
          A imagem usada como fundo do portal e no Hero da página inicial é
          decorativa: ela não representa o conteúdo de nenhum artigo e não
          aparece em <code className="text-gold-200">og:image</code> nem nas
          páginas de conteúdo.
        </p>
        <ul className="mt-5 space-y-3 text-parch-300">
          <li>
            <strong className="text-parch-100">Arquivo:</strong>{" "}
            <code className="text-gold-200">
              public/images/mytos-ancient-forest.jpg
            </code>{" "}
            (e a versão reduzida{" "}
            <code className="text-gold-200">
              public/images/mytos-ancient-forest-sm.jpg
            </code>
            ).
          </li>
          <li>
            <strong className="text-parch-100">Obra:</strong> “Misty forest
            creek”, fotografia.
          </li>
          <li>
            <strong className="text-parch-100">Origem:</strong>{" "}
            <a
              className="link-underline text-gold-200"
              href="https://commons.wikimedia.org/wiki/File:Misty_forest_creek_(Unsplash).jpg"
              rel="noopener noreferrer"
              target="_blank"
            >
              Wikimedia Commons
            </a>
            , originalmente de{" "}
            <a
              className="link-underline text-gold-200"
              href="https://unsplash.com"
              rel="noopener noreferrer"
              target="_blank"
            >
              Unsplash
            </a>
            .
          </li>
          <li>
            <strong className="text-parch-100">Licença:</strong> CC0 1.0
            Universal (domínio público). Não exige atribuição; o crédito acima
            é informativo. O arquivo foi redimensionado e recomprimido
            localmente, o que é permitido por essa licença.
          </li>
        </ul>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-2xl">Política de imagens</h2>
        <ul className="mt-5 space-y-3 text-parch-300">
          <li>
            Somente imagens com licença confirmada{" "}
            <strong className="text-parch-100">na página de cada arquivo</strong>,
            uma a uma. Não se presume que um acervo inteiro tenha a mesma
            licença.
          </li>
          <li>
            Ordem de preferência: domínio público, CC0, Creative Commons
            compatível, programas de acesso aberto de museus e instituições,
            e arquivos de herança cultural com licença declarada.
          </li>
          <li>
            Cada imagem é servida localmente a partir de{" "}
            <code className="text-gold-200">public/images/</code>, em versão
            web e mobile. O site não depende de URLs externas instáveis.
          </li>
          <li>
            A licença é respeitada exatamente: quando ela exige atribuição,
            o crédito exibido cumpre o requisito; quando não exige, o crédito
            é informativo e a página deixa isso explícito.
          </li>
          <li>
            Imagens decorativas de interface — como a floresta — são{" "}
            <code className="text-gold-200">alt</code> vazio e{" "}
            <code className="text-gold-200">aria-hidden</code>: elas não são
            conteúdo editorial e não entram no SEO.
          </li>
          <li>Nenhum crédito é inventado ou preenchido por suposição.</li>
        </ul>
      </section>
    </div>
  );
}
