import Paths from "@/components/Paths";
import Forest from "@/components/Forest";

/**
 * Atmosfera MYTOS: nevoa, brilho e particulas em CSS puro.
 * Sem JavaScript, sem canvas, sem WebGL. O `prefers-reduced-motion`
 * desliga todas as animacoes (ver app/globals.css).
 *
 * A floresta entra aqui como camada de fundo do site inteiro, em
 * intensidade discreta. O Hero da homepage usa `intensity="hero"` e os
 * artigos `intensity="reading"`.
 */
export default function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <Forest intensity="site" />
      <div className="fog" />
      <div className="fog-slow" />
      <Paths />
      <div className="veil" />
      <div className="motes" />
      <div className="grain" />
    </div>
  );
}

