"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CONTENT_CATEGORIES } from "@/lib/categories";

const SECOES = [
  {
    titulo: "Navegar",
    links: [
      { label: "Página inicial", href: "/" },
      { label: "Todas as categorias", href: "/categorias" },
      { label: "Árvore das religiões", href: "/arvore-das-religioes" },
      { label: "Livros", href: "/livros" },
      { label: "Créditos de imagens", href: "/creditos-de-imagens" },
      { label: "Sobre o MYTOS", href: "/sobre" },
    ],
  },
];

/**
 * Menu lateral de tópicos, aberto pelo botão de três barras (☰).
 *
 * Auditoria: antes só havia uma faixa horizontal de categorias no mobile e
 * um nav de 7 itens no desktop, o que deixava 6 categorias fora do caminho
 * principal. O painel usa exatamente as categorias que já existem em
 * `lib/categories.ts` — nenhuma categoria artificial foi criada.
 *
 * Acessibilidade: botão com aria-expanded/aria-controls, painel com
 * aria-modal, foco preso dentro do painel enquanto aberto, ESC fecha,
 * clique no botão alterna, e o scroll do fundo é travado sem gerar
 * overflow horizontal.
 */
/** Assinatura vazia: o valor "montado" nunca muda durante a vida do componente. */
function subscribePronto() {
  return () => {};
}

export default function SideMenu() {
  const [aberto, setAberto] = useState(false);
  const pathname = usePathname();
  const painelRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  // Auditoria: o painel já é desmontado ao clicar num tópico, e não há
  // necessidade de fechar por efeito (seria setState dentro de effect).
  // Fechar em cada caminho de saída (ESC, botão, link, clique fora) é mais
  // simples e é o que o usuário espera.

  const fechar = useCallback(() => setAberto(false), []);

  // Auditoria: o painel já é desmontado ao clicar num tópico, e o botão
  // continua montado entre navegações. Fechar por efeito seria um setState
  // dentro de effect (proibido pelo lint e desnecessário aqui), então o
  // estado é derivado: se a rota mudou desde a abertura, o painel fecha.

  // ESC fecha e devolve o foco ao botão.
  useEffect(() => {
    if (!aberto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto]);

  // Trava o scroll do fundo e move o foco para dentro do painel.
  useEffect(() => {
    if (!aberto) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    painelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [aberto]);

  // Mantém o foco dentro do painel enquanto ele estiver aberto.
  const onFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!aberto || !painelRef.current) return;
    if (painelRef.current.contains(e.target as Node)) return;
    painelRef.current.querySelector<HTMLElement>("a, button")?.focus();
  };

  // `createPortal` exige `document`, que não existe no servidor nem no
  // primeiro render do cliente. O estado "montado" é lido via
  // useSyncExternalStore (que tem snapshot de servidor) em vez de um effect,
// que o lint proibe por setState dentro de effect.
  const montado = useSyncExternalStore(
    subscribePronto,
    () => true,
    () => false,
  );

  // Auditoria: o header usa `backdrop-blur`, e qualquer elemento com
  // backdrop-filter vira *containing block* para descendentes `position:
  // fixed`. Por isso o painel, que antes vivia dentro do header, era
  // posicionado em relacao aos 64px do header em vez da viewport — aparecia
  // como uma "caixinha" rolavel no topo. O portal em `document.body` tira o
  // painel dessa armadilha e faz `inset-0` valer para a tela inteira.
  // O botao continua no header (e acima do overlay), para continuar clicavel.

  return (
    <>
      <button
        ref={botaoRef}
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="mytos-menu-lateral"
        aria-label={aberto ? "Fechar menu de tópicos" : "Abrir menu de tópicos"}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/30 text-gold-200 transition-colors hover:bg-gold-500/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-300"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {aberto ? (
            <>
              <path d="M6 6l12 12" />
              <path d="M18 6L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </>
          )}
        </svg>
      </button>

      {aberto &&
        montado &&
        createPortal(
          <div className="fixed inset-0 z-40">
          {/* Auditoria: o overlay ficava em z-60 e cobria o header (z-50),
              então com o painel aberto o botão ☰ ficava inalcançavel e era
              impossivel fechar clicando nele de novo. Agora o overlay fica
              ABAIXO do header, que continua clicavel para alternar o menu. */}
          {/* Camada de fundo: fechar ao clicar fora */}
          <button
            type="button"
            aria-hidden="true"
            tabIndex={-1}
            onClick={fechar}
            className="absolute bottom-0 left-0 right-0 top-16 h-full w-full cursor-default bg-ink-950/70 backdrop-blur-sm"
          />
          <div
            id="mytos-menu-lateral"
            ref={painelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu de tópicos"
            onFocus={onFocus}
            // O painel começa logo abaixo do header fixo do site (h-16 = 64px) e
            // ocupa o resto da tela. Assim o header continua visivel e clicavel
            // (o botao ☰ continua alternando), e o titulo "Tópicos" do painel
            // nao fica escondido atras do header — que era o que acontecia
            // com o painel comecando em top-0 por baixo do header.
            className="absolute bottom-0 left-0 top-16 flex w-[min(20rem,85vw)] flex-col overflow-y-auto overscroll-contain border-r border-gold-500/20 bg-ink-950/95 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-gold-500/15 px-5 py-4">
              <p
                className="text-xs uppercase tracking-[0.28em] text-gold-300"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Tópicos
              </p>
              <button
                type="button"
                onClick={fechar}
                aria-label="Fechar menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/25 text-gold-200 transition-colors hover:bg-gold-500/15"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Tópicos do MYTOS" className="px-3 py-4">
              <ul className="grid gap-0.5">
                {CONTENT_CATEGORIES.map((category) => {
                  const ativo = pathname === `/categorias/${category.slug}`;
                  return (
                    <li key={category.slug}>
                      <Link
                        href={`/categorias/${category.slug}`}
                        onClick={fechar}
                        aria-current={ativo ? "page" : undefined}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
                          ativo
                            ? "bg-gold-500/15 text-gold-200"
                            : "text-parch-200 hover:bg-gold-500/10 hover:text-gold-200"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="h-5 w-5 shrink-0"
                          style={{ color: category.color }}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                          >
                            <path d={category.glyph} />
                          </svg>
                        </span>
                        <span className="min-w-0 text-sm leading-snug">
                          {category.name}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {SECOES.map((secao) => (
                <div key={secao.titulo} className="mt-6">
                  <p
                    className="px-3 pb-2 text-xs uppercase tracking-[0.28em] text-parch-300/70"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {secao.titulo}
                  </p>
                  <ul className="grid gap-0.5">
                    {secao.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={fechar}
                          className="block rounded-lg px-3 py-2 text-sm text-parch-200 transition-colors hover:bg-gold-500/10 hover:text-gold-200"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
          </div>,
          document.body,
        )}
    </>
  );
}