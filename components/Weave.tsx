/**
 * Trama atmosferica do MYTOS (adaptacao do efeito "Woven Cloth").
 *
 * A referencia original simulava uma malha de tecido em Three.js, com
 * ondulacao continua e luz atravessando a trama. Aqui a MESMA sensacao
 * (malha, tensao, movimento organico, profundidade) e reproduzida com
 * SVG + CSS puro:
 *
 * - fios de warp (verticais) e weft (horizontais) com curvatura propria;
 * - cada fio recebe um movimento lento e dessincronizado;
 * - uma mascara radial apaga as bordas, criando profundidade;
 * - desfoque e blend mode empurram a trama para longe, como nevoa, sem
 *   que ela vire um "tecido visivel".
 *
 * Decisoes deliberadas:
 * - sem Three.js, sem canvas, sem WebGL, sem shader;
 * - sem texto, sem logica de estudio, sem identidade do exemplo original;
 * - tons verdes, oliva, sepia e ambar escuro, nunca vermelho;
 * - nada de `filter: url(#feTurbulence)`: distorcao por filtro e cara em
 *   mobile, entao o deslocamento vem de `transform` (compositor apenas).
 */

export type WeaveThread = {
  d: string;
  tone: "moss" | "olive" | "sepia" | "amber" | "deep";
  width: number;
  duration: number;
  delay: number;
  /** Fios extras, omitidos em telas pequenas. */
  minor?: boolean;
};

/**
 * Warp: fios verticais inclinados. Weft: fios horizontais ondulados.
 * As coordenadas sao de um viewBox fixo e amplo, para o mesmo desenho
 * servir desktop e mobile com `slice`.
 */
export const WEAVE_THREADS: WeaveThread[] = [
  // ---------- warp (vertical) ----------
  { d: "M180 -40 C 150 180 214 380 176 840", tone: "moss", width: 1.1, duration: 74, delay: 0 },
  { d: "M430 -40 C 470 200 396 420 448 840", tone: "deep", width: 1.3, duration: 86, delay: -26 },
  { d: "M690 -40 C 650 170 726 400 682 840", tone: "olive", width: 0.9, duration: 80, delay: -12 },
  { d: "M960 -40 C 1000 210 926 430 972 840", tone: "sepia", width: 0.7, duration: 92, delay: -40 },
  { d: "M1210 -40 C 1170 190 1244 410 1202 840", tone: "moss", width: 0.8, duration: 68, delay: -8, minor: true },

  // ---------- weft (horizontal) ----------
  { d: "M-60 150 C 300 110 640 196 1000 142 S 1400 176 1560 130", tone: "sepia", width: 0.8, duration: 70, delay: -18 },
  { d: "M-60 340 C 320 384 620 300 980 352 S 1380 320 1560 368", tone: "olive", width: 0.9, duration: 88, delay: -34 },
  { d: "M-60 540 C 340 496 660 580 1010 528 S 1400 566 1560 516", tone: "moss", width: 1.0, duration: 76, delay: -4 },
  { d: "M-60 720 C 300 764 620 682 980 730 S 1390 700 1560 746", tone: "amber", width: 0.7, duration: 96, delay: -52, minor: true },
];

export default function Weave() {
  return (
    <div className="weave" aria-hidden="true">
      <svg
        viewBox="0 0 1500 800"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="presentation"
      >
        {WEAVE_THREADS.map((t) => (
          <path
            key={t.d}
            className={`weave-thread wt-${t.tone}${t.minor ? " weave-thread-m" : ""}`}
            d={t.d}
            strokeWidth={t.width}
            vectorEffect="non-scaling-stroke"
            style={
              {
                "--weave-duration": `${t.duration}s`,
                "--weave-delay": `${t.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </svg>
    </div>
  );
}
