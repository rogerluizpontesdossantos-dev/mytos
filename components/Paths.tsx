/**
 * Trilhos do MYTOS.
 *
 * Interpretacao abstrata de caminhos antigos: nao desenha raizes, mapas ou
 * manuscritos literalmente. Sao curvas longas e irregulares que se cruzam,
 * como registros de rota, margens de pergaminho e fios de costura.
 *
 * Propriedades do desenho:
 * - viewBox grande e fixo, para o mesmo desenho servir desktop e mobile;
 * - paths finos (0.6 a 1.4px de espessura real, via vector-effect);
 * - nenhuma imagem, nenhuma fonte externa, nenhum JS.
 */

export type Trail = {
  d: string;
  tone: "moss" | "olive" | "sepia" | "amber" | "deep";
  width: number;
  duration: number;
  delay: number;
  mobileOnly?: boolean;
};

export const TRAILS: Trail[] = [
  {
    // Trilho principal, da margem esquerda alta ao canto inferior direito
    d: "M-60 220 C 180 150 340 320 560 260 S 900 120 1180 240",
    tone: "moss",
    width: 1.2,
    duration: 72,
    delay: 0,
  },
  {
    // Travessia longa, quase horizontal, bem lenta
    d: "M-80 520 C 220 470 300 600 560 560 S 900 500 1200 585",
    tone: "deep",
    width: 1.4,
    duration: 88,
    delay: -18,
  },
  {
    // Ramo que sobe e se perde no topo
    d: "M140 760 C 260 600 200 460 330 330 S 520 190 700 96",
    tone: "olive",
    width: 0.9,
    duration: 80,
    delay: -30,
  },
  {
    // Ondula cao do meio, com curvatura curta
    d: "M-40 400 C 160 460 240 340 420 390 S 700 470 900 400 1100 340 1220 420",
    tone: "amber",
    width: 0.8,
    duration: 64,
    delay: -12,
  },
  {
    // Arco curto no canto superior esquerdo
    d: "M-40 140 C 140 90 220 210 380 170 S 600 90 760 160",
    tone: "sepia",
    width: 0.7,
    duration: 76,
    delay: -44,
  },
  {
    // Descida longa pela direita
    d: "M900 -60 C 860 180 1010 300 950 520 S 900 720 990 840",
    tone: "moss",
    width: 0.8,
    duration: 92,
    delay: -22,
    mobileOnly: true,
  },
  {
    // Cruzamento diagonal discreto
    d: "M-60 700 C 240 640 420 780 640 720 S 900 640 1220 700",
    tone: "olive",
    width: 0.6,
    duration: 96,
    delay: -58,
    mobileOnly: true,
  },
];

export default function Paths({ variant = "site" }: { variant?: "site" | "hero" }) {
  const cls = variant === "hero" ? "paths-hero" : "paths";

  return (
    <div className={cls} aria-hidden="true">
      <svg viewBox="0 0 1120 800" preserveAspectRatio="xMidYMid slice" focusable="false">
        {TRAILS.map((t) => (
          <path
            key={t.d}
            className={`path-trail t-${t.tone}${t.mobileOnly ? " path-m" : ""}`}
            d={t.d}
            strokeWidth={t.width}
            style={{
              "--trail-duration": `${t.duration}s`,
              "--trail-delay": `${t.delay}s`,
            } as React.CSSProperties}
          />
        ))}
      </svg>
    </div>
  );
}