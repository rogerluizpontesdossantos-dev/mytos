import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import { SITE_NAME, SITE_DESCRIPTION } from "@/lib/site";

const EDITORIAL_LINKS = [
  { label: "Sobre o MYTOS", href: "/sobre" },
  { label: "Método editorial", href: "/sobre#metodo" },
  { label: "Como usamos fontes", href: "/sobre#fontes" },
  { label: "Livros", href: "/livros" },
  { label: "Créditos de imagens", href: "/creditos-de-imagens" },
];

// Páginas de confiança agrupadas à parte: são as que o leitor procura para
// saber quem está do outro lado e que tratamento recebe dos seus dados.
const CONFIANCA_LINKS = [
  { label: "Contacto", href: "/contato" },
  { label: "Política de Privacidade", href: "/privacidade" },
  { label: "Política de Cookies", href: "/cookies" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-gold-500/15 bg-ink-900/60">
      <div className="shell grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p
            className="text-xl tracking-[0.3em] text-parch-100"
            style={{ fontFamily: "var(--font-display)" }}
          >
            MYTOS
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-parch-300">
            {SITE_DESCRIPTION}
          </p>
        </div>

        <nav aria-label="Categorias do MYTOS">
          <h2
            className="text-sm uppercase tracking-[0.2em] text-gold-300"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Categorias
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {CATEGORIES.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/categorias/${category.slug}`}
                  className="text-parch-300 transition-colors hover:text-gold-200"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Informações do MYTOS">
          <h2
            className="text-sm uppercase tracking-[0.2em] text-gold-300"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Editorial
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {[...EDITORIAL_LINKS, ...CONFIANCA_LINKS].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-parch-300 transition-colors hover:text-gold-200"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-gold-500/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-parch-300 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_NAME}. Todos os artigos publicados são conteúdo
            editorial real, redigido e revisto pela redação do MYTOS.
          </p>
          <p>
            Uma distinção clara entre{" "}
            <span className="text-gold-300">evidência</span>,{" "}
            <span className="text-gold-300">hipótese</span> e{" "}
            <span className="text-gold-300">tradição</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
