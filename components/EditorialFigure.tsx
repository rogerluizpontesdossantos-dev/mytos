import type { EditorialImage } from "@/lib/types";

/**
 * Figura editorial: imagem histórica + legenda + crédito.
 *
 * Escolhas:
 * - `picture` entrega a versão mobile e a versão web sem depender de JS;
 * - `width`/`height` + `aspect-ratio` reservam o espaço (sem layout shift);
 * - a imagem é conteúdo editorial, então tem `alt` descritivo e carrega
 *   de forma lazy: nunca disputa carga com o texto;
 * - o crédito é sempre exibido, mesmo quando a licença não exige
 *   atribuição — transparência vale mais que brevidade;
 * - a fonte original é link externo com `rel` adequado.
 */
export default function EditorialFigure({
  image,
  priority = false,
  size = "inline",
}: {
  image: EditorialImage;
  /** Use apenas na imagem principal do artigo. */
  priority?: boolean;
  /** `hero` dá mais presença; `inline` é a figura dentro do texto. */
  size?: "hero" | "inline";
}) {
  const isHero = size === "hero";

  return (
    // O `aspect-ratio` fica no <picture>, NAO na <figure>: a figure inclui a
    // legenda, e reservar espaco incluindo o texto faria a imagem ser
    // espremida. Assim o espaco reservado e exatamente o da imagem.
    <figure
      className={`editorial-figure ${isHero ? "editorial-figure-hero" : ""}`}
    >
      <picture
        style={
          {
            "--ed-ar": `${image.width} / ${image.height}`,
            "--ed-ar-num": image.width / image.height,
            aspectRatio: `${image.width} / ${image.height}`,
          } as React.CSSProperties
        }
      >
        {/* Modern first: WebP quando declarado e suportado; o fallback é o
            JPEG/PNG do registro, sempre presente. */}
        {image.localSmWebp ? (
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={image.localSmWebp}
          />
        ) : null}
        {image.localWebp ? (
          <source type="image/webp" srcSet={image.localWebp} />
        ) : null}
        <source media="(max-width: 767px)" srcSet={image.localSm} />
        <img
          src={image.local}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
        />
      </picture>

      <figcaption>
        <span className="editorial-caption">{image.caption}</span>
        <span className="editorial-credit">
          {image.attributionRequired ? "Crédito: " : "Fonte: "}
          <a
            href={image.sourceUrl}
            className="link-underline"
            rel="noopener noreferrer nofollow"
            target="_blank"
          >
            {image.source}
          </a>{" "}
          — {image.license}
          {image.date ? `. Obra de ${image.date}` : ""}
          {image.author ? `, ${image.author}` : ""}.
        </span>
      </figcaption>
    </figure>
  );
}