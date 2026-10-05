import Weave from "@/components/Weave";

/**
 * Floresta antiga do MYTOS - fundo cinematografico.
 *
 * Quatro camadas, nesta ordem:
 *
 *   1. `.forest-image`      fotografia da floresta ancestral (camada 1)
 *   2. `.forest-veil`       verde profundo + preto esverdeado (camada 2)
 *   3. `.forest-weave`      trama atmosferica, adaptacao do Woven
 *                           Cloth, subordinada a imagem (camada 3)
 *   4. `.forest-vignette`   gradientes/vinheta para legibilidade (camada 4)
 *
 * O conteudo do site fica acima: este componente e `aria-hidden`,
 * `pointer-events: none` e nao participa do fluxo.
 *
 * `intensity` controla o quanto cada pagina deixa a floresta aparecer:
 * - `hero`     homepage, mais cinematografico
 * - `site`     paginas de listagem, discreto
 * - `reading`  artigos, quase imperceptivel (prioridade e leitura)
 */

export type ForestIntensity = "hero" | "site" | "reading";

const INTENSITY: Record<
  ForestIntensity,
  { image: number; weave: number; veil: number }
> = {
  hero: { image: 0.92, weave: 0.34, veil: 0.5 },
  site: { image: 0.34, weave: 0.16, veil: 0.82 },
  reading: { image: 0.18, weave: 0.07, veil: 0.93 },
};

export default function Forest({
  intensity = "site",
  priority = false,
  fixed = false,
}: {
  intensity?: ForestIntensity;
  /** Carrega a imagem grande com prioridade; use apenas no Hero. */
  priority?: boolean;
  /** Camada fixa de tela inteira, atras do conteudo (paginas de leitura). */
  fixed?: boolean;
}) {
  const i = INTENSITY[intensity];

  return (
    <div
      className={`forest forest-${intensity}${fixed ? " forest-fixed" : ""}`}
      aria-hidden="true"
    >
      <div className="forest-image" style={{ opacity: i.image }}>
        {/* `picture` entrega a versao reduzida no celular e a grande no
            desktop, sem depender de JS. O `src` cobre navegadores sem
            suporte a `source`. Imagem decorativa: `alt` vazio, fora do
            fluxo de conteudo e do SEO. */}
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/mytos-ancient-forest-sm.jpg" />
          <img
            src={
              priority
                ? "/images/mytos-ancient-forest.jpg"
                : "/images/mytos-ancient-forest-sm.jpg"
            }
            alt=""
            aria-hidden="true"
            decoding="async"
            loading={priority ? "eager" : "lazy"}
            // `fetchPriority` evita aviso do validador de preload do Next.
            fetchPriority={priority ? "high" : "auto"}
          />
        </picture>
      </div>

      <div className="forest-weave" style={{ opacity: i.weave }}>
        <Weave />
      </div>

      <div className="forest-veil" style={{ opacity: i.veil }} />
      <div className="forest-vignette" />
    </div>
  );
}
