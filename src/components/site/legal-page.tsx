import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { MEDICAL_DISCLAIMER } from "@/content/site";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className="container-page max-w-3xl py-16">
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Voltar ao site
      </Link>
      <h1 className="mt-6 text-4xl leading-tight">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">Última atualização: {updated}</p>
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:text-foreground [&_li]:mb-1 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <p className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
        {MEDICAL_DISCLAIMER}
      </p>
    </main>
  );
}
