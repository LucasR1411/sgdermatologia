import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function BlogShell({ children }: { children: ReactNode }) {
  return (
    <div className="blog-theme min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card/95">
        <div className="container-page flex h-18 items-center justify-between gap-6">
          <Link to="/" className="flex flex-col leading-none" aria-label="SG Dermatologia — início">
            <span className="font-display text-2xl font-semibold tracking-tight">SG</span>
            <span className="mt-0.5 text-[0.625rem] tracking-[0.28em] text-muted-foreground">DERMATOLOGIA</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm text-muted-foreground" aria-label="Blog">
            <Link to="/blog" className="hover:text-foreground">Blog</Link>
            <a href="/#agendar" className="hover:text-foreground">Agendar consulta</a>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-border py-10">
        <div className="container-page text-xs text-muted-foreground">
          © {new Date().getFullYear()} SG Dermatologia · Manaus-AM ·{" "}
          <Link to="/" className="hover:text-foreground">Voltar ao site</Link>
        </div>
      </footer>
    </div>
  );
}
