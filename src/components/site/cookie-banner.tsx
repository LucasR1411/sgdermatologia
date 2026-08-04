import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const KEY = "sgderm_cookie_consent";

type Consent = { necessary: true; analytics: boolean; marketing: boolean; at: string };

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [configuring, setConfiguring] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEY)) setVisible(true);
  }, []);

  function save(consent: Omit<Consent, "at" | "necessary">) {
    const record: Consent = { necessary: true, ...consent, at: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(record));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Preferências de cookies"
      className="fixed inset-x-0 bottom-20 z-50 px-4 lg:bottom-6"
    >
      <div className="container-page rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-lift)]">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Utilizamos cookies necessários para o funcionamento do site e, com sua
          autorização, cookies de medição. Saiba mais na{" "}
          <Link to="/cookies" className="text-foreground underline">
            Política de Cookies
          </Link>
          .
        </p>

        {configuring && (
          <div className="mt-4 space-y-3 rounded-xl bg-background p-4">
            <div className="flex items-center justify-between gap-4">
              <Label className="text-sm font-normal">
                Necessários <span className="text-muted-foreground">(sempre ativos)</span>
              </Label>
              <Switch checked disabled aria-label="Cookies necessários" />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="ck-analytics" className="text-sm font-normal">
                Medição e desempenho
              </Label>
              <Switch
                id="ck-analytics"
                checked={analytics}
                onCheckedChange={setAnalytics}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="ck-marketing" className="text-sm font-normal">
                Marketing
              </Label>
              <Switch
                id="ck-marketing"
                checked={marketing}
                onCheckedChange={setMarketing}
              />
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            className="min-h-11"
            onClick={() =>
              configuring
                ? save({ analytics, marketing })
                : save({ analytics: true, marketing: true })
            }
          >
            {configuring ? "Salvar preferências" : "Aceitar todos"}
          </Button>
          <Button
            variant="outline"
            className="min-h-11"
            onClick={() => save({ analytics: false, marketing: false })}
          >
            Apenas necessários
          </Button>
          {!configuring && (
            <Button
              variant="ghost"
              className="min-h-11"
              onClick={() => setConfiguring(true)}
            >
              Configurar
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
