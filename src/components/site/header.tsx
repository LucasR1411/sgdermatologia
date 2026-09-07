import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLeadDialog } from "@/components/lead-dialog";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#inicio", label: "Início" },
  { href: "#especialidades", label: "Especialidades" },
  { href: "#profissionais", label: "Profissionais" },
  { href: "#a-clinica", label: "A Clínica" },
  { href: "#resultados", label: "Resultados" },
  { href: "#localizacao", label: "Localização" },
];


export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useLeadDialog();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || menuOpen
          ? "border-b border-border bg-card/95 backdrop-blur"
          : "border-b border-transparent",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-6">
        <Link
          to="/"
          className="flex min-w-0 flex-col leading-none"
          aria-label="SG Dermatologia — início"
        >
          <span className="font-display text-2xl font-semibold tracking-tight">SG</span>
          <span className="mt-0.5 text-[0.625rem] tracking-[0.28em] text-muted-foreground">
            DERMATOLOGIA
          </span>
        </Link>


        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            className="hidden min-h-11 lg:inline-flex"
            onClick={() => open({ source: "header" })}
          >
            Agendar atendimento
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="container-page flex flex-col py-2" aria-label="Navegação mobile">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-11 border-b border-border py-3 text-sm text-foreground last:border-0"
              >
                {item.label}
              </a>
            ))}
            <Button
              className="my-4 min-h-11"
              onClick={() => {
                setMenuOpen(false);
                open({ source: "menu_mobile" });
              }}
            >
              Agendar atendimento
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
