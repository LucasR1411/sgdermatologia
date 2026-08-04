import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";

import { CLINIC, MEDICAL_DISCLAIMER } from "@/content/site";
import { track } from "@/lib/analytics";
import { useSiteSettings } from "@/lib/settings";

export function SiteFooter() {
  const { contact, hours, institutional } = useSiteSettings();

  return (
    <footer className="border-t border-border bg-card pb-28 lg:pb-14">
      <div className="container-page grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full border border-nude font-display text-sm tracking-widest">
              SG
            </span>
            <span className="font-display text-lg tracking-wide">SG Dermatologia</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{institutional.legal_name}</p>
          <p className="text-sm text-muted-foreground">
            CNPJ {institutional.cnpj}
            <span className="mt-1 block text-xs">({institutional.cnpj_note})</span>
          </p>
          <a
            href={
              contact.instagram.startsWith("http")
                ? contact.instagram
                : "https://instagram.com"
            }
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("instagram_click")}
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-foreground hover:text-nude-foreground"
          >
            <Instagram className="size-4" aria-hidden="true" />
            {contact.instagram}
          </a>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <h2 className="font-display text-base text-foreground">Contato</h2>
          <p>{CLINIC.address.full}</p>
          <p>{contact.phone_primary}</p>
          <p>{contact.phone_secondary}</p>
          <p>{contact.email}</p>
          <p className="pt-2">{hours.weekdays}</p>
          <p>{hours.saturday}</p>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <h2 className="font-display text-base text-foreground">
            Responsabilidade técnica
          </h2>
          <p>Registro da clínica: {institutional.clinic_crm}</p>
          <p>Diretor técnico: {institutional.technical_director}</p>
          <p>CRM: {institutional.technical_director_crm}</p>
          <p>RQE: {institutional.technical_director_rqe}</p>
          <nav className="flex flex-col pt-3" aria-label="Documentos legais">
            <Link to="/privacidade" className="min-h-9 hover:text-foreground">
              Política de Privacidade
            </Link>
            <Link to="/cookies" className="min-h-9 hover:text-foreground">
              Política de Cookies
            </Link>
            <Link to="/termos" className="min-h-9 hover:text-foreground">
              Termos de Uso
            </Link>
          </nav>
        </div>
      </div>

      <div className="container-page border-t border-border py-6">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {MEDICAL_DISCLAIMER}
        </p>
        <p className="mt-3 text-xs text-muted-foreground">
          © {new Date().getFullYear()} SG Dermatologia. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
