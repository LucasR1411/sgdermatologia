CREATE TYPE public.app_role AS ENUM ('admin', 'editor');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  )
$$;

CREATE POLICY "Users can read own roles" ON public.user_roles
FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  email text,
  phone text NOT NULL,
  procedure_interest text,
  professional_interest text,
  preferred_period text,
  whatsapp_destination text,
  source_page text NOT NULL DEFAULT '/',
  referrer text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  consent_lgpd boolean NOT NULL DEFAULT false,
  consent_timestamp timestamptz,
  status text NOT NULL DEFAULT 'novo',
  notes text
);
GRANT INSERT ON public.leads TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.leads TO authenticated;
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead" ON public.leads
FOR INSERT TO anon, authenticated
WITH CHECK (
  consent_lgpd = true
  AND char_length(name) BETWEEN 2 AND 120
  AND char_length(phone) BETWEEN 8 AND 25
  AND (email IS NULL OR char_length(email) <= 255)
  AND (notes IS NULL OR char_length(notes) <= 1000)
  AND status = 'novo'
);

CREATE POLICY "Admins can read leads" ON public.leads
FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update leads" ON public.leads
FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete leads" ON public.leads
FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);

CREATE TABLE public.site_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site settings" ON public.site_settings
FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Admins can write site settings" ON public.site_settings
FOR ALL TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.site_settings (key, value) VALUES
('contact', '{"whatsapp_primary":"+55 92 00000-0000","whatsapp_primary_label":"Atendimento 1","whatsapp_secondary":"+55 92 00000-0000","whatsapp_secondary_label":"Atendimento 2","phone_primary":"[TELEFONE 1 - A CONFIRMAR]","phone_secondary":"[TELEFONE 2 - A CONFIRMAR]","email":"[E-MAIL INSTITUCIONAL - A CONFIRMAR]","instagram":"[INSTAGRAM - A CONFIRMAR]"}'::jsonb),
('hours', '{"weekdays":"Segunda a sexta-feira, até 18h","saturday":"Sábado, até 12h","sunday":"Domingo, fechado"}'::jsonb),
('institutional', '{"legal_name":"MED CLIN SERVIÇOS MÉDICOS LTDA","cnpj":"41.999.823/0001-50","cnpj_note":"Dado pendente de confirmação administrativa","clinic_crm":"[REGISTRO DA CLÍNICA NO CRM - A INFORMAR]","technical_director":"[NOME DO DIRETOR TÉCNICO - A INFORMAR]","technical_director_crm":"[CRM DO DIRETOR TÉCNICO - A INFORMAR]","technical_director_rqe":"[RQE - A INFORMAR, QUANDO APLICÁVEL]"}'::jsonb);