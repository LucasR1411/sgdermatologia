import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  PROCEDURES,
  PROFESSIONALS,
  type Procedure,
  type Professional,
} from "@/content/site";

export type ContactSettings = {
  whatsapp_primary: string;
  whatsapp_primary_label: string;
  whatsapp_secondary: string;
  whatsapp_secondary_label: string;
  phone_primary: string;
  phone_secondary: string;
  email: string;
  instagram: string;
};

export type HoursSettings = {
  weekdays: string;
  saturday: string;
  sunday: string;
};

export type InstitutionalSettings = {
  legal_name: string;
  cnpj: string;
  cnpj_note: string;
  clinic_crm: string;
  technical_director: string;
  technical_director_crm: string;
  technical_director_rqe: string;
};

export type SiteSettings = {
  contact: ContactSettings;
  hours: HoursSettings;
  institutional: InstitutionalSettings;
  procedures: Procedure[] | null;
  professionals: Professional[] | null;
};

export const FALLBACK_SETTINGS: SiteSettings = {
  procedures: null,
  professionals: null,
  contact: {
    whatsapp_primary: "+55 92 00000-0000",
    whatsapp_primary_label: "Atendimento 1",
    whatsapp_secondary: "+55 92 00000-0000",
    whatsapp_secondary_label: "Atendimento 2",
    phone_primary: "[TELEFONE 1 - A CONFIRMAR]",
    phone_secondary: "[TELEFONE 2 - A CONFIRMAR]",
    email: "[E-MAIL INSTITUCIONAL - A CONFIRMAR]",
    instagram: "[INSTAGRAM - A CONFIRMAR]",
  },
  hours: {
    weekdays: "Segunda a sexta-feira, até 18h",
    saturday: "Sábado, até 12h",
    sunday: "Domingo, fechado",
  },
  institutional: {
    legal_name: "MED CLIN SERVIÇOS MÉDICOS LTDA",
    cnpj: "41.999.823/0001-50",
    cnpj_note: "Dado pendente de confirmação administrativa",
    clinic_crm: "[REGISTRO DA CLÍNICA NO CRM - A INFORMAR]",
    technical_director: "[NOME DO DIRETOR TÉCNICO - A INFORMAR]",
    technical_director_crm: "[CRM DO DIRETOR TÉCNICO - A INFORMAR]",
    technical_director_rqe: "[RQE - A INFORMAR, QUANDO APLICÁVEL]",
  },
};

export async function fetchSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from("site_settings").select("key, value");
  if (error || !data) return FALLBACK_SETTINGS;
  const map = Object.fromEntries(data.map((row) => [row.key, row.value])) as Partial<
    Record<keyof SiteSettings, unknown>
  >;
  return {
    contact: { ...FALLBACK_SETTINGS.contact, ...(map.contact as object) },
    hours: { ...FALLBACK_SETTINGS.hours, ...(map.hours as object) },
    institutional: {
      ...FALLBACK_SETTINGS.institutional,
      ...(map.institutional as object),
    },
    procedures: (map.procedures as Procedure[] | undefined) ?? null,
    professionals: (map.professionals as Professional[] | undefined) ?? null,
  };
}

export function useSiteSettings() {
  const query = useQuery({
    queryKey: ["site-settings"],
    queryFn: fetchSettings,
    staleTime: 5 * 60 * 1000,
  });
  return query.data ?? FALLBACK_SETTINGS;
}

/** Procedimentos administráveis: usa o conteúdo salvo no painel, se existir. */
export function useProcedures(): Procedure[] {
  const settings = useSiteSettings();
  return settings.procedures?.length ? settings.procedures : PROCEDURES;
}

/** Profissionais administráveis: usa o conteúdo salvo no painel, se existir. */
export function useProfessionals(): Professional[] {
  const settings = useSiteSettings();
  return settings.professionals?.length ? settings.professionals : PROFESSIONALS;
}

/** Converte um telefone brasileiro digitado em formato internacional wa.me. */
export function toWhatsAppNumber(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("55") ? digits : `55${digits}`;
}

export function maskBrPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
