import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Download, LogOut, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import {
  FALLBACK_SETTINGS,
  fetchSettings,
  type ContactSettings,
  type HoursSettings,
} from "@/lib/settings";
import {
  LEAD_STATUSES,
  PROCEDURES,
  PROFESSIONALS,
  STATUS_LABELS,
} from "@/content/site";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Painel de leads | SG Dermatologia" },
      {
        name: "description",
        content:
          "Painel interno da SG Dermatologia para acompanhamento das solicitações de contato recebidas pelo site.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel de leads | SG Dermatologia" },
      { property: "og:description", content: "Painel interno da SG Dermatologia." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/admin" },
    ],
    links: [{ rel: "canonical", href: "/admin" }],
  }),
  component: AdminPage,
});

type Lead = {
  id: string;
  created_at: string;
  name: string;
  email: string | null;
  phone: string;
  procedure_interest: string | null;
  professional_interest: string | null;
  preferred_period: string | null;
  whatsapp_destination: string | null;
  source_page: string;
  utm_source: string | null;
  utm_campaign: string | null;
  consent_lgpd: boolean;
  consent_timestamp: string | null;
  status: string;
  notes: string | null;
};

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [search, setSearch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [procedure, setProcedure] = useState("todos");
  const [professional, setProfessional] = useState("todos");

  const leadsQuery = useQuery({
    queryKey: ["admin-leads"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1000);
      if (error) throw error;
      return (data ?? []) as Lead[];
    },
  });

  const settingsQuery = useQuery({ queryKey: ["site-settings"], queryFn: fetchSettings });

  const statusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const { error } = await supabase.from("leads").update({ status }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-leads"] });
      toast.success("Status atualizado.");
    },
    onError: () => toast.error("Não foi possível atualizar o status."),
  });

  const leads = leadsQuery.data ?? [];

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return leads.filter((lead) => {
      if (term && !`${lead.name} ${lead.phone}`.toLowerCase().includes(term)) return false;
      if (from && new Date(lead.created_at) < new Date(from)) return false;
      if (to && new Date(lead.created_at) > new Date(`${to}T23:59:59`)) return false;
      if (procedure !== "todos" && lead.procedure_interest !== procedure) return false;
      if (professional !== "todos" && lead.professional_interest !== professional)
        return false;
      return true;
    });
  }, [leads, search, from, to, procedure, professional]);

  function exportCsv() {
    const columns: (keyof Lead)[] = [
      "created_at",
      "name",
      "phone",
      "email",
      "procedure_interest",
      "professional_interest",
      "preferred_period",
      "whatsapp_destination",
      "source_page",
      "utm_source",
      "utm_campaign",
      "consent_lgpd",
      "consent_timestamp",
      "status",
      "notes",
    ];
    const escape = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = [
      columns.join(","),
      ...filtered.map((lead) => columns.map((c) => escape(lead[c])).join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `leads-sg-dermatologia-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const isForbidden =
    leadsQuery.isError || (leadsQuery.isSuccess && leads.length === 0 && false);

  return (
    <main className="container-page py-10">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
        <div className="min-w-0">
          <h1 className="truncate font-display text-3xl">Painel administrativo</h1>
          <p className="text-sm text-muted-foreground">SG Dermatologia</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            className="min-h-11 min-w-11"
            aria-label="Atualizar dados"
            onClick={() => leadsQuery.refetch()}
          >
            <RefreshCw className="size-4" />
          </Button>
          <Button
            variant="outline"
            className="min-h-11"
            onClick={async () => {
              await supabase.auth.signOut();
              queryClient.clear();
              navigate({ to: "/auth" });
            }}
          >
            <LogOut className="size-4" />
            Sair
          </Button>
        </div>
      </header>

      {isForbidden && (
        <p className="mt-6 rounded-xl border border-destructive/40 bg-card p-4 text-sm text-destructive">
          Sua conta ainda não tem permissão de administrador. Solicite a liberação do
          acesso ao responsável pela clínica.
        </p>
      )}

      <Tabs defaultValue="leads" className="mt-8">
        <TabsList>
          <TabsTrigger value="leads">Leads</TabsTrigger>
          <TabsTrigger value="config">Configurações</TabsTrigger>
          <TabsTrigger value="conteudo">Conteúdo</TabsTrigger>
        </TabsList>

        <TabsContent value="leads" className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-1.5">
              <Label htmlFor="f-search">Nome ou telefone</Label>
              <Input
                id="f-search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-from">De</Label>
              <Input
                id="f-from"
                type="date"
                value={from}
                onChange={(e) => setFrom(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-to">Até</Label>
              <Input
                id="f-to"
                type="date"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-proc">Procedimento</Label>
              <Select value={procedure} onValueChange={setProcedure}>
                <SelectTrigger id="f-proc">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="max-h-64">
                  <SelectItem value="todos">Todos</SelectItem>
                  {PROCEDURES.map((p) => (
                    <SelectItem key={p.title} value={p.title}>
                      {p.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-prof">Profissional</Label>
              <Select value={professional} onValueChange={setProfessional}>
                <SelectTrigger id="f-prof">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos</SelectItem>
                  {PROFESSIONALS.map((p) => (
                    <SelectItem key={p.id} value={p.name}>
                      {p.name}
                    </SelectItem>
                  ))}
                  <SelectItem value="Sem preferência">Sem preferência</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              {filtered.length} solicitação(ões)
            </p>
            <Button variant="outline" className="min-h-11" onClick={exportCsv}>
              <Download className="size-4" />
              Exportar CSV
            </Button>
          </div>

          <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="border-b border-border text-left text-muted-foreground">
                <tr>
                  <th className="p-3 font-normal">Data</th>
                  <th className="p-3 font-normal">Nome</th>
                  <th className="p-3 font-normal">Telefone</th>
                  <th className="p-3 font-normal">Procedimento</th>
                  <th className="p-3 font-normal">Profissional</th>
                  <th className="p-3 font-normal">Período</th>
                  <th className="p-3 font-normal">Origem</th>
                  <th className="p-3 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((lead) => (
                  <tr key={lead.id} className="border-b border-border last:border-0">
                    <td className="p-3 whitespace-nowrap">
                      {new Date(lead.created_at).toLocaleString("pt-BR")}
                    </td>
                    <td className="p-3">{lead.name}</td>
                    <td className="p-3 whitespace-nowrap">{lead.phone}</td>
                    <td className="p-3">{lead.procedure_interest ?? "—"}</td>
                    <td className="p-3">{lead.professional_interest ?? "—"}</td>
                    <td className="p-3">{lead.preferred_period ?? "—"}</td>
                    <td className="p-3">{lead.utm_source ?? lead.source_page}</td>
                    <td className="p-3">
                      <Select
                        value={lead.status}
                        onValueChange={(status) =>
                          statusMutation.mutate({ id: lead.id, status })
                        }
                      >
                        <SelectTrigger className="w-40" aria-label="Status do lead">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {LEAD_STATUSES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {STATUS_LABELS[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td className="p-6 text-muted-foreground" colSpan={8}>
                      Nenhuma solicitação encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="config" className="mt-6">
          <SettingsEditor
            contact={settingsQuery.data?.contact ?? FALLBACK_SETTINGS.contact}
            hours={settingsQuery.data?.hours ?? FALLBACK_SETTINGS.hours}
          />
        </TabsContent>

        <TabsContent value="conteudo" className="mt-6">
          <JsonEditor
            title="Procedimentos"
            description="Lista de procedimentos exibida no site. Campos: title, category (clinica | estetica | capilar), description, provisional."
            settingsKey="procedures"
            value={settingsQuery.data?.procedures ?? PROCEDURES}
          />
          <JsonEditor
            title="Profissionais"
            description="Dados dos profissionais. Publique apenas informações fornecidas e validadas pela clínica (CRM e RQE inclusive)."
            settingsKey="professionals"
            value={settingsQuery.data?.professionals ?? PROFESSIONALS}
          />
        </TabsContent>
      </Tabs>
    </main>
  );
}

function useSaveSetting(key: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value: unknown) => {
      const { error } = await supabase
        .from("site_settings")
        .upsert({ key, value: value as never, updated_at: new Date().toISOString() });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["site-settings"] });
      toast.success("Alterações salvas.");
    },
    onError: () => toast.error("Não foi possível salvar. Verifique suas permissões."),
  });
}

const CONTACT_FIELDS: { key: keyof ContactSettings; label: string }[] = [
  { key: "whatsapp_primary", label: "WhatsApp principal (com DDI/DDD)" },
  { key: "whatsapp_primary_label", label: "Rótulo do atendimento 1" },
  { key: "whatsapp_secondary", label: "WhatsApp secundário (com DDI/DDD)" },
  { key: "whatsapp_secondary_label", label: "Rótulo do atendimento 2" },
  { key: "phone_primary", label: "Telefone de atendimento 1" },
  { key: "phone_secondary", label: "Telefone de atendimento 2" },
  { key: "email", label: "E-mail institucional" },
  { key: "instagram", label: "Instagram (URL ou @)" },
];

const HOURS_FIELDS: { key: keyof HoursSettings; label: string }[] = [
  { key: "weekdays", label: "Dias de semana" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
];

function SettingsEditor({
  contact,
  hours,
}: {
  contact: ContactSettings;
  hours: HoursSettings;
}) {
  const [contactForm, setContactForm] = useState(contact);
  const [hoursForm, setHoursForm] = useState(hours);
  const saveContact = useSaveSetting("contact");
  const saveHours = useSaveSetting("hours");

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-display text-xl">Telefones e WhatsApp</h2>
        <div className="mt-4 space-y-3">
          {CONTACT_FIELDS.map((field) => (
            <div key={field.key} className="space-y-1.5">
              <Label htmlFor={`c-${field.key}`}>{field.label}</Label>
              <Input
                id={`c-${field.key}`}
                value={contactForm[field.key]}
                onChange={(e) =>
                  setContactForm({ ...contactForm, [field.key]: e.target.value })
                }
              />
            </div>
          ))}
        </div>
        <Button
          className="mt-5 min-h-11"
          onClick={() => saveContact.mutate(contactForm)}
          disabled={saveContact.isPending}
        >
          Salvar contatos
        </Button>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="font-display text-xl">Horários</h2>
        <div className="mt-4 space-y-3">
          {HOURS_FIELDS.map((field) => (
            <div key={field.key} className="space-y-1.5">
              <Label htmlFor={`h-${field.key}`}>{field.label}</Label>
              <Input
                id={`h-${field.key}`}
                value={hoursForm[field.key]}
                onChange={(e) =>
                  setHoursForm({ ...hoursForm, [field.key]: e.target.value })
                }
              />
            </div>
          ))}
        </div>
        <Button
          className="mt-5 min-h-11"
          onClick={() => saveHours.mutate(hoursForm)}
          disabled={saveHours.isPending}
        >
          Salvar horários
        </Button>
      </section>
    </div>
  );
}

function JsonEditor({
  title,
  description,
  settingsKey,
  value,
}: {
  title: string;
  description: string;
  settingsKey: string;
  value: unknown;
}) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");
  const save = useSaveSetting(settingsKey);

  return (
    <section className="mb-6 rounded-xl border border-border bg-card p-6">
      <h2 className="font-display text-xl">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <Label htmlFor={`json-${settingsKey}`} className="mt-4 block">
        Conteúdo (JSON)
      </Label>
      <Textarea
        id={`json-${settingsKey}`}
        className="mt-1.5 min-h-64 font-mono text-xs"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
      <Button
        className="mt-4 min-h-11"
        disabled={save.isPending}
        onClick={() => {
          try {
            const parsed = JSON.parse(text);
            if (!Array.isArray(parsed)) throw new Error("O conteúdo deve ser uma lista.");
            setError("");
            save.mutate(parsed);
          } catch (e) {
            setError(
              e instanceof Error ? `JSON inválido: ${e.message}` : "JSON inválido.",
            );
          }
        }}
      >
        Salvar {title.toLowerCase()}
      </Button>
    </section>
  );
}
