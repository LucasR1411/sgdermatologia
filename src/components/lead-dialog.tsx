import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { Check, Loader2, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { track } from "@/lib/analytics";
import {
  maskBrPhone,
  toWhatsAppNumber,
  useProcedures,
  useProfessionals,
  useSiteSettings,
} from "@/lib/settings";
import { PERIODS } from "@/content/site";

type OpenOptions = { procedure?: string; professional?: string; source?: string };

type LeadDialogContextValue = { open: (options?: OpenOptions) => void };

const LeadDialogContext = createContext<LeadDialogContextValue | null>(null);

export function useLeadDialog() {
  const ctx = useContext(LeadDialogContext);
  if (!ctx) throw new Error("useLeadDialog deve ser usado dentro de LeadDialogProvider");
  return ctx;
}

type FormState = {
  name: string;
  phone: string;
  email: string;
  procedure: string;
  professional: string;
  period: string;
  consent: boolean;
  honeypot: string;
};

const EMPTY: FormState = {
  name: "",
  phone: "",
  email: "",
  procedure: "",
  professional: "",
  period: "",
  consent: false,
  honeypot: "",
};

const RATE_KEY = "sgderm_last_lead_at";
const RATE_WINDOW_MS = 20_000;

export function LeadDialogProvider({ children }: { children: ReactNode }) {
  const settings = useSiteSettings();
  const procedures = useProcedures();
  const professionals = useProfessionals();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY);
  type FieldErrors = Partial<Record<"name" | "phone" | "email" | "consent", string>>;
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState<"form" | "choose" | "done">("form");
  const [saving, setSaving] = useState(false);

  const open = useCallback((options?: OpenOptions) => {
    setForm({
      ...EMPTY,
      procedure: options?.procedure ?? "",
      professional: options?.professional ?? "",
    });
    setErrors({});
    setStep("form");
    setIsOpen(true);
    track("lead_form_open", {
      procedure: options?.procedure ?? "",
      professional: options?.professional ?? "",
      source: options?.source ?? "",
    });
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  function validate() {
    const next: FieldErrors = {};
    if (form.name.trim().length < 2) next.name = "Informe seu nome completo.";
    if (form.name.trim().length > 120) next.name = "Nome muito longo.";
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Informe um telefone com DDD.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = "Informe um e-mail válido.";
    if (!form.consent) next.consent = "É necessário autorizar o contato para continuar.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (form.honeypot) return; // honeypot anti-spam
    const last = Number(localStorage.getItem(RATE_KEY) ?? 0);
    if (Date.now() - last < RATE_WINDOW_MS) {
      toast.error("Aguarde alguns segundos antes de enviar novamente.");
      return;
    }
    if (!validate()) return;
    track("lead_form_submit", {
      procedure: form.procedure,
      professional: form.professional,
    });
    setStep("choose");
  }

  async function finish(destination: "atendimento_1" | "atendimento_2") {
    setSaving(true);
    const params = new URLSearchParams(window.location.search);
    const consentAt = new Date().toISOString();

    const { error } = await supabase.from("leads").insert({
      name: form.name.trim(),
      email: form.email.trim() || null,
      phone: `+${toWhatsAppNumber(form.phone)}`,
      procedure_interest: form.procedure || null,
      professional_interest: form.professional || null,
      preferred_period: form.period || null,
      whatsapp_destination: destination,
      source_page: window.location.pathname,
      referrer: document.referrer || null,
      utm_source: params.get("utm_source"),
      utm_medium: params.get("utm_medium"),
      utm_campaign: params.get("utm_campaign"),
      utm_content: params.get("utm_content"),
      consent_lgpd: true,
      consent_timestamp: consentAt,
      status: "novo",
    });
    setSaving(false);

    if (error) {
      toast.error("Não foi possível registrar seus dados. Tente novamente.");
      return;
    }
    localStorage.setItem(RATE_KEY, String(Date.now()));

    const number =
      destination === "atendimento_1"
        ? settings.contact.whatsapp_primary
        : settings.contact.whatsapp_secondary;
    const message = form.procedure
      ? `Olá, meu nome é ${form.name.trim()}. Conheci a SG Dermatologia pelo site e gostaria de informações sobre ${form.procedure}.`
      : `Olá, meu nome é ${form.name.trim()}. Conheci a SG Dermatologia pelo site e gostaria de agendar uma avaliação.`;

    track("whatsapp_click", { destination, procedure: form.procedure });
    window.open(
      `https://wa.me/${toWhatsAppNumber(number)}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setStep("done");
    toast.success("Recebemos seus dados. Estamos abrindo o WhatsApp.");
  }

  return (
    <LeadDialogContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[92dvh] max-w-lg overflow-y-auto rounded-2xl bg-card sm:rounded-2xl">
          {step === "form" && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">
                  Agendar atendimento
                </DialogTitle>
                <DialogDescription>
                  Preencha seus dados para continuar a conversa pelo WhatsApp com a
                  equipe da SG Dermatologia.
                </DialogDescription>
              </DialogHeader>

              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                  value={form.honeypot}
                  onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                />

                <div className="space-y-1.5">
                  <Label htmlFor="lead-name">Nome completo *</Label>
                  <Input
                    id="lead-name"
                    autoComplete="name"
                    required
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "lead-name-error" : undefined}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  {errors.name && (
                    <p id="lead-name-error" className="text-sm text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lead-phone">Telefone / WhatsApp *</Label>
                  <Input
                    id="lead-phone"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="(92) 99999-9999"
                    required
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "lead-phone-error" : undefined}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: maskBrPhone(e.target.value) })
                    }
                  />
                  {errors.phone && (
                    <p id="lead-phone-error" className="text-sm text-destructive">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lead-email">E-mail (opcional)</Label>
                  <Input
                    id="lead-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="lead-procedure">Procedimento de interesse</Label>
                  <Select
                    value={form.procedure}
                    onValueChange={(v) => setForm({ ...form, procedure: v })}
                  >
                    <SelectTrigger id="lead-procedure">
                      <SelectValue placeholder="Selecione (opcional)" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {procedures.map((p) => (
                        <SelectItem key={p.title} value={p.title}>
                          {p.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="lead-professional">Profissional de preferência</Label>
                    <Select
                      value={form.professional}
                      onValueChange={(v) => setForm({ ...form, professional: v })}
                    >
                      <SelectTrigger id="lead-professional">
                        <SelectValue placeholder="Opcional" />
                      </SelectTrigger>
                      <SelectContent>
                        {professionals.map((p) => (
                          <SelectItem key={p.id} value={p.name}>
                            {p.name}
                          </SelectItem>
                        ))}
                        <SelectItem value="Sem preferência">Sem preferência</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="lead-period">Melhor período para contato</Label>
                    <Select
                      value={form.period}
                      onValueChange={(v) => setForm({ ...form, period: v })}
                    >
                      <SelectTrigger id="lead-period">
                        <SelectValue placeholder="Opcional" />
                      </SelectTrigger>
                      <SelectContent>
                        {PERIODS.map((p) => (
                          <SelectItem key={p} value={p}>
                            {p}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl bg-background p-3">
                  <Checkbox
                    id="lead-consent"
                    className="mt-0.5"
                    checked={form.consent}
                    onCheckedChange={(v) => setForm({ ...form, consent: v === true })}
                    aria-describedby={errors.consent ? "lead-consent-error" : undefined}
                  />
                  <Label
                    htmlFor="lead-consent"
                    className="text-sm leading-relaxed font-normal text-muted-foreground"
                  >
                    Autorizo o contato da SG Dermatologia pelos canais informados e
                    declaro ter lido o Aviso de Privacidade.
                  </Label>
                </div>
                {errors.consent && (
                  <p id="lead-consent-error" className="text-sm text-destructive">
                    {errors.consent}
                  </p>
                )}

                <Button type="submit" size="lg" className="min-h-11 w-full">
                  Continuar pelo WhatsApp
                </Button>
              </form>
            </>
          )}

          {step === "choose" && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">
                  Com quem você prefere falar?
                </DialogTitle>
                <DialogDescription>
                  Escolha um dos canais de atendimento. Seus dados serão registrados e o
                  WhatsApp abrirá em uma nova aba.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-3">
                <Button
                  size="lg"
                  className="min-h-12 justify-start gap-3"
                  disabled={saving}
                  onClick={() => finish("atendimento_1")}
                >
                  {saving ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <MessageCircle className="size-4" />
                  )}
                  Falar com {settings.contact.whatsapp_primary_label}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="min-h-12 justify-start gap-3"
                  disabled={saving}
                  onClick={() => finish("atendimento_2")}
                >
                  <MessageCircle className="size-4" />
                  Falar com {settings.contact.whatsapp_secondary_label}
                </Button>
              </div>
            </>
          )}

          {step === "done" && (
            <div className="py-4 text-center">
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent">
                <Check className="size-5 text-accent-foreground" />
              </div>
              <DialogHeader className="mt-4">
                <DialogTitle className="font-display text-2xl">
                  Solicitação enviada
                </DialogTitle>
                <DialogDescription>
                  Se a janela do WhatsApp não abrir automaticamente, verifique o bloqueio
                  de pop-ups do seu navegador.
                </DialogDescription>
              </DialogHeader>
              <Button className="mt-5 min-h-11 w-full" onClick={() => setIsOpen(false)}>
                Fechar
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </LeadDialogContext.Provider>
  );
}
