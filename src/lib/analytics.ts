/**
 * Camada de eventos de analytics.
 *
 * Espaço preparado para Google Analytics 4 e Meta Pixel — nenhum código de
 * medição fictício é inserido. Basta adicionar os scripts oficiais em
 * src/routes/__root.tsx quando os IDs forem informados pela clínica.
 */

export type AnalyticsEvent =
  | "hero_cta_click"
  | "procedure_view"
  | "procedure_interest_click"
  | "professional_interest_click"
  | "lead_form_open"
  | "lead_form_submit"
  | "whatsapp_click"
  | "route_click"
  | "instagram_click";

type Params = Record<string, string | number | boolean | undefined>;

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
  w.gtag?.("event", event, params);
  w.fbq?.("trackCustom", event, params);
}
