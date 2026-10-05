import Link from "next/link";
import SideMenu from "@/components/SideMenu";

const NAV = [
  { label: "História", href: "/categorias/historia" },
  { label: "Mitologia", href: "/categorias/mitologia" },
  { label: "Folclore", href: "/categorias/fadas-folclore" },
  { label: "Mistérios", href: "/categorias/misterios" },
  { label: "Contos", href: "/categorias/contos-lendas" },
  { label: "Religiões", href: "/categorias/crencas-religioes" },
  { label: "Livros", href: "/livros" },
];

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="MYTOS — página inicial"
      className="group inline-flex items-baseline gap-2"
    >
      <span
        className="font-[family-name:var(--font-display)] text-2xl tracking-[0.34em] text-parch-100 transition-colors group-hover:text-gold-300"
        style={{ fontFamily: "var(--font-display)" }}
      >
        MYTOS
      </span>
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-gold-400"
      />
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold-500/15 bg-ink-950/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm text-parch-300 transition-colors hover:bg-gold-500/10 hover:text-gold-200"
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/busca"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/30 text-gold-200 transition-colors hover:bg-gold-500/15"
            aria-label="Buscar no MYTOS"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>

          {/* Menu lateral de tópicos — disponível em desktop e mobile. */}
          <SideMenu />
        </div>
      </div>

      {/* Auditoria: a faixa horizontal de categorias no mobile foi removida.
          O menu lateral (☰) cobre as mesmas categorias — e todas as outras —
          em desktop e mobile, sem criar uma segunda navegação. */}
    </header>
  );
}
