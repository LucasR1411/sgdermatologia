import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ClipboardCheck,
  Leaf,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  TriangleAlert,

  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useLeadDialog } from "@/components/lead-dialog";
import { track } from "@/lib/analytics";
import {
  toWhatsAppNumber,
  useProcedures,
  useProfessionals,
  useSiteSettings,
} from "@/lib/settings";
import { cn } from "@/lib/utils";
import {
  CATEGORIES,
  CLINIC,
  DIFFERENTIALS,
  EXPERIENCE_POINTS,
  FAQ,
  MAPS_QUERY,
  STEPS,
  TESTIMONIAL_PLACEHOLDERS,
  type ProcedureCategory,
} from "@/content/site";

import heroImage from "@/assets/hero-clinic.jpg";
import heroPatientImage from "@/assets/hero-patient.jpg";
import receptionImage from "@/assets/exp-reception.jpg";
import roomImage from "@/assets/exp-room.jpg";
import facadeImage from "@/assets/facade.jpg";

function SectionHeading({
  eyebrow,
  title,
  text,
  className,
  centered,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  className?: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      <p className={cn("flex items-center gap-3 eyebrow", centered && "justify-center")}>
        <span className="h-px w-8 bg-nude" aria-hidden="true" />
        {eyebrow}
        {centered && <span className="h-px w-8 bg-nude" aria-hidden="true" />}
      </p>
      <h2 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{title}</h2>
      {text && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed text-muted-foreground",
            centered && "mx-auto",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}


function PlaceholderNote({ children }: { children: string }) {
  return (
    <p className="mt-3 rounded-md border border-dashed border-nude px-3 py-2 text-xs text-muted-foreground">
      {children}
    </p>
  );
}

export function Hero() {
  const { open } = useLeadDialog();
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 pb-16 lg:pt-40 lg:pb-28">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-[46%] bg-secondary/45 lg:block"
        style={{ clipPath: "polygon(14% 0, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div className="reveal">
          <p className="flex items-center gap-3 eyebrow">
            <span className="h-px w-8 bg-nude" aria-hidden="true" />
            Cristal Office Tower · Manaus, Amazonas
          </p>
          <h1 className="mt-6 font-display text-[2.75rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem]">
            Dermatologia com cuidado individual em cada detalhe.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Na SG Dermatologia, ciência, escuta e atendimento personalizado se unem para
            cuidar da saúde, da beleza e do bem-estar da sua pele.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button
              size="lg"
              className="min-h-13 rounded-full px-7"
              onClick={() => {
                track("hero_cta_click", { cta: "avaliacao" });
                open({ source: "hero" });
              }}
            >
              Quero agendar uma avaliação
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="min-h-13 rounded-full px-7"
              asChild
              onClick={() => track("hero_cta_click", { cta: "procedimentos" })}
            >
              <a href="#procedimentos">Conheça nossos procedimentos</a>
            </Button>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            {["Atendimento personalizado", "Cristal Office Tower", "Manaus, Amazonas"].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-nude"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        <figure className="relative">
          <img
            src={heroPatientImage}
            alt="Paciente aplicando creme dermatológico no rosto, com pele saudável"
            width={1024}
            height={1280}
            className="aspect-4/5 w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
          />
          <figcaption className="absolute left-4 top-4 rounded-full bg-nude/90 px-3 py-1.5 text-xs text-warm-white">
            Foto oficial — substituir
          </figcaption>

          <div className="absolute -bottom-6 left-0 max-w-[15rem] rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-lift)] sm:-left-6">
            <span className="grid size-8 place-items-center rounded-full bg-blush/60">
              <Sparkles className="size-4 text-nude-foreground" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm leading-snug text-foreground">
              Avaliação médica individual
            </p>
            <p className="mt-1 text-xs text-muted-foreground">Em cada procedimento</p>
          </div>
        </figure>
      </div>
    </section>
  );
}


const DIFF_ICONS = [UserRound, ClipboardCheck, ShieldCheck, Leaf, MapPin];

export function Differentials() {
  return (
    <section className="border-y border-border bg-card py-14">
      <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {DIFFERENTIALS.map((item, i) => {
          const Icon = DIFF_ICONS[i] ?? Sparkles;
          return (
            <div key={item.title} className="min-w-0">
              <Icon className="size-5 text-nude" aria-hidden="true" strokeWidth={1.4} />
              <h3 className="mt-4 text-lg leading-snug">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Procedures() {
  const { open } = useLeadDialog();
  const [active, setActive] = useState<ProcedureCategory>("clinica");
  const seen = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!seen.current.has(active)) {
      seen.current.add(active);
      track("procedure_view", { category: active });
    }
  }, [active]);

  const procedures = useProcedures();
  const list = procedures.filter((p) => p.category === active);

  return (
    <section id="procedimentos" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Procedimentos"
          title="Cuidado especializado para cada fase da sua pele"
          text="Conheça as principais áreas de atendimento da SG Dermatologia. Cada indicação é realizada após avaliação individual, considerando as características e necessidades de cada paciente."
        />

        <div
          role="tablist"
          aria-label="Categorias de procedimentos"
          className="mt-10 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={cn(
                "min-h-11 rounded-full border px-5 text-sm transition-colors",
                active === cat.id
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-nude/60 bg-blush/30 px-4 py-3 text-sm text-foreground">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-nude-foreground" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Conteúdo provisório.</strong> Todos os
            procedimentos listados aguardam validação da clínica antes da publicação.
          </p>
        </div>



        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <article
              key={p.title}
              className="reveal flex flex-col rounded-2xl border border-border bg-warm-white/70 p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-soft)]"
            >
              <p className="eyebrow">

                {CATEGORIES.find((c) => c.id === p.category)?.label}
              </p>
              <h3 className="mt-2 text-lg font-medium leading-snug">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {p.description}
              </p>
              <p className="mt-4 text-xs italic text-muted-foreground">
                A indicação depende de avaliação médica.
              </p>
              {p.provisional && (
                <p className="mt-2 text-xs text-nude-foreground/80">
                  Conteúdo provisório — pendente de validação da clínica.
                </p>
              )}
              <Button
                variant="outline"
                className="mt-5 min-h-11"
                onClick={() => {
                  track("procedure_interest_click", { procedure: p.title });
                  open({ procedure: p.title, source: "card_procedimento" });
                }}
              >
                Tenho interesse
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Professionals() {
  const { open } = useLeadDialog();
  const professionals = useProfessionals();
  return (
    <section id="profissionais" className="border-y border-border bg-card py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Profissionais"
          title="Especialistas que cuidam de você de forma próxima"
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {professionals.map((prof) => (
            <article
              key={prof.id}
              className="grid gap-6 rounded-3xl border border-border bg-background p-6 sm:grid-cols-[minmax(0,10rem)_1fr] sm:p-8"
            >
              <div className="grid aspect-3/4 place-items-center rounded-2xl border border-dashed border-nude bg-card p-4 text-center text-xs text-muted-foreground">
                [FOTO OFICIAL DO PROFISSIONAL]
              </div>
              <div className="min-w-0">
                <h3 className="text-2xl leading-tight">{prof.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{prof.role}</p>
                <p className="mt-4 text-sm text-foreground">{prof.specialty}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {prof.crm} · {prof.rqe}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {prof.bio}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {prof.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <PlaceholderNote>
                  Dados em placeholder. Nome, CRM, RQE, especialidade e biografia serão
                  publicados somente após informação e validação da clínica.
                </PlaceholderNote>
                <Button
                  className="mt-5 min-h-11"
                  onClick={() => {
                    track("professional_interest_click", { professional: prof.name });
                    open({ professional: prof.name, source: "card_profissional" });
                  }}
                >
                  Agendar com este profissional
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="a-clinica" className="py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="A clínica"
            title="Uma experiência de cuidado pensada nos detalhes"
            text="Na SG Dermatologia, cada etapa do atendimento é planejada para oferecer conforto, privacidade e proximidade. Da recepção ao acompanhamento, o paciente recebe orientações claras e um plano construído de forma individual."
          />
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {EXPERIENCE_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-nude"
                  aria-hidden="true"
                />
                {point}
              </li>
            ))}
          </ul>
          <PlaceholderNote>
            Composição editorial com imagens de referência. Substituir por fotografias
            oficiais da recepção, consultório e detalhes do ambiente.
          </PlaceholderNote>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <img
            src={receptionImage}
            alt="Recepção da clínica em tons neutros"
            loading="lazy"
            width={1024}
            height={576}
            className="col-span-2 aspect-16/9 w-full rounded-2xl object-cover"
          />
          <img
            src={roomImage}
            alt="Consultório preparado para atendimento dermatológico"
            loading="lazy"
            width={800}
            height={800}
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <img
            src={heroImage}
            alt="Ambiente da clínica com iluminação suave"
            loading="lazy"
            width={800}
            height={800}
            className="aspect-square w-full rounded-2xl object-cover"
          />
        </div>

      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-card py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato ao cuidado individualizado"
          centered
        />

        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} className="border-t border-border pt-5">
              <span className="font-display text-3xl text-nude">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg leading-snug">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Depoimentos"
          title="Experiências de quem é atendido na clínica"
          centered
        />
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-nude/60 bg-blush/30 px-4 py-3 text-sm text-foreground">
          <TriangleAlert className="mt-0.5 size-4 shrink-0 text-nude-foreground" aria-hidden="true" />
          <p>
            <strong className="font-semibold">Depoimentos placeholder</strong> — aguardam
            coleta e autorização dos pacientes antes da publicação.
          </p>
        </div>


        <Carousel className="mt-10" opts={{ align: "start" }}>
          <CarouselContent>
            {TESTIMONIAL_PLACEHOLDERS.map((t, i) => (
              <CarouselItem key={i} className="sm:basis-1/2 lg:basis-1/3">
                <figure className="h-full rounded-2xl border border-border bg-card p-6">
                  <Quote className="size-5 text-nude" aria-hidden="true" />
                  <div
                    className="mt-4 flex gap-0.5"
                    aria-label={`Avaliação ${t.rating} de 5`}
                  >
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-nude text-nude" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {t.text}
                  </blockquote>
                  <figcaption className="mt-5 text-sm text-foreground">
                    {t.initials}
                    {t.date && (
                      <span className="ml-2 text-xs text-muted-foreground">{t.date}</span>
                    )}
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex gap-2">
            <CarouselPrevious className="static size-11 translate-y-0" />
            <CarouselNext className="static size-11 translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="border-y border-border bg-card py-20 lg:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Perguntas frequentes" title="Dúvidas comuns" centered />
        <Accordion type="single" collapsible className="mx-auto mt-12 w-full max-w-3xl">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger className="text-left text-base">{item.q}</AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function Location() {
  const { contact, hours } = useSiteSettings();
  const route = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

  return (
    <section id="localizacao" className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading eyebrow="Localização" title="Como nos encontrar" />
          <address className="mt-6 text-base leading-relaxed text-foreground not-italic">
            {CLINIC.address.street}
            <br />
            {CLINIC.address.complement}
            <br />
            {CLINIC.address.city} — {CLINIC.address.state}
          </address>

          <div className="mt-6 space-y-1 text-sm text-muted-foreground">
            <p>{hours.weekdays}</p>
            <p>{hours.saturday}</p>
          </div>

          <div className="mt-6 space-y-2 text-sm">
            <p className="flex items-center gap-2 text-foreground">
              <Phone className="size-4 text-nude" aria-hidden="true" />
              {contact.phone_primary}
            </p>
            <p className="flex items-center gap-2 text-foreground">
              <Phone className="size-4 text-nude" aria-hidden="true" />
              {contact.phone_secondary}
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="min-h-11">
              <a
                href={route}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("route_click")}
              >
                <Navigation className="size-4" aria-hidden="true" />
                Traçar rota
              </a>
            </Button>
            <Button asChild variant="outline" className="min-h-11">
              <a
                href={`https://wa.me/${toWhatsAppNumber(contact.whatsapp_primary)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { destination: "recepcao" })}
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Falar com a recepção
              </a>
            </Button>
          </div>

          <img
            src={facadeImage}
            alt="Fachada de edifício comercial com entrada envidraçada"
            loading="lazy"
            width={1280}
            height={960}
            className="mt-8 aspect-16/10 w-full rounded-2xl object-cover"
          />
          <PlaceholderNote>
            [PLACEHOLDER — inserir fotografia oficial da fachada ou entrada do Edifício
            Cristal Office Tower]
          </PlaceholderNote>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            title="Mapa da localização da SG Dermatologia"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[22rem] w-full"
          />
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  const { open } = useLeadDialog();
  return (
    <section className="border-t border-border bg-secondary py-20 lg:py-28">
      <div className="container-page max-w-3xl text-center">
        <p className="eyebrow">SG Dermatologia</p>
        <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">
          Sua pele merece um cuidado atento, seguro e individualizado.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground">
          Converse com a equipe da SG Dermatologia e agende sua avaliação.
        </p>
        <Button
          size="lg"
          className="mt-8 min-h-13 rounded-full px-7"
          onClick={() => open({ source: "cta_final" })}
        >
          Quero falar com a SG Dermatologia
        </Button>
      </div>

    </section>
  );
}
