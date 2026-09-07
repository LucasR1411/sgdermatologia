import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  TriangleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLeadDialog } from "@/components/lead-dialog";
import { track } from "@/lib/analytics";
import { toWhatsAppNumber, useProfessionals, useSiteSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";
import {
  AREA_CONTENT,
  CASES,
  CATEGORIES,
  CLINIC,
  FAQ,
  JOURNEY,
  MANIFESTO_LINES,
  MANIFESTO_STEPS,
  MAPS_QUERY,
  PILLARS,
  RESULTS_DISCLAIMER,
  TESTIMONIAL_PLACEHOLDERS,
  type ProcedureCategory,
} from "@/content/site";

import heroExam from "@/assets/med-hero-exam.jpg";
import dermatoscopy from "@/assets/med-dermatoscopy.jpg";
import scalpExam from "@/assets/med-scalp.jpg";
import consultImage from "@/assets/med-consult.jpg";
import aestheticImage from "@/assets/med-aesthetic.jpg";
import equipmentImage from "@/assets/med-equipment.jpg";
import receptionImage from "@/assets/exp-reception.jpg";
import roomImage from "@/assets/exp-room.jpg";
import facadeImage from "@/assets/facade.jpg";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-12% 0px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 eyebrow", className)}>
      <span className="h-px w-8 bg-nude" aria-hidden="true" />
      {children}
    </p>
  );
}

function Note({ children }: { children: string }) {
  return (
    <p className="mt-4 flex items-start gap-2 rounded-xl border border-dashed border-nude/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
      <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-nude" aria-hidden="true" />
      {children}
    </p>
  );
}

/* ============================== 1. HERO ============================== */

export function Hero() {
  const { open } = useLeadDialog();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative flex min-h-[92svh] items-center overflow-hidden"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src={heroExam}
          alt="Dermatologista avaliando a pele do rosto de uma paciente durante consulta"
          width={1600}
          height={1104}
          className="size-full object-cover object-[72%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-background via-background/92 to-background/20 lg:to-background/5"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-background/40"
        />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container-page relative pb-16 pt-28 lg:pb-20"
      >
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <Eyebrow>Dermatologia em Manaus</Eyebrow>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          className="mt-6 max-w-[46rem] font-display text-[2.6rem] leading-[1.04] text-foreground sm:text-[3.4rem] lg:text-[4.2rem]"
        >
          Dermatologia com cuidado individual em cada detalhe.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          Ciência, escuta e acompanhamento individualizado para cuidar da saúde da sua
          pele, cabelos e unhas em cada fase da vida.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="min-h-13 px-8"
            onClick={() => {
              track("hero_cta_click", { cta: "consulta" });
              open({ source: "hero" });
            }}
          >
            Agendar uma consulta
          </Button>
          <Button size="lg" variant="outline" className="min-h-13 px-8" asChild>
            <a href="#a-clinica">Conheça a SG</a>
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-10 flex items-center gap-2 text-sm text-muted-foreground"
        >
          <MapPin className="size-4 text-nude" aria-hidden="true" />
          Cristal Office Tower · Manaus — Amazonas
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ============================== 2. MANIFESTO ============================== */

export function Manifesto() {
  return (
    <section className="bg-background py-28 lg:py-40">
      <div className="container-page">
        <Reveal>
          <Eyebrow>Nosso jeito de cuidar</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-7 max-w-3xl font-display text-4xl leading-[1.06] sm:text-5xl lg:text-[3.75rem]">
            Antes de tratar,
            <br />é preciso entender.
          </h2>
        </Reveal>

        <div className="mt-20 max-w-3xl space-y-8 lg:mt-28">
          {MANIFESTO_LINES.map((line, i) => (
            <Reveal key={line} delay={i * 0.05}>
              <p className="font-display text-2xl leading-snug text-foreground sm:text-3xl lg:text-[2.5rem]">
                {line}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-10 lg:mt-28">
          {MANIFESTO_STEPS.map((step, i) => (
            <Reveal key={step} delay={i * 0.08}>
              <span className="font-display text-xl text-nude-foreground sm:text-2xl">
                {step}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== 3. PILARES (sticky) ============================== */

export function Pillars() {
  return (
    <section className="border-y border-border bg-secondary/40 py-24 lg:py-32">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>Pilares do atendimento</Eyebrow>
            <h2 className="mt-6 max-w-md font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
              O cuidado acontece nos detalhes da consulta.
            </h2>
            <div className="mt-10 overflow-hidden rounded-3xl">
              <img
                src={consultImage}
                alt="Dermatologista explicando o diagnóstico para um paciente"
                loading="lazy"
                width={1504}
                height={1008}
                className="aspect-4/3 w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        <ol className="space-y-14 lg:space-y-20 lg:pt-6">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title}>
              <li className="border-t border-border pt-6">
                <span className="font-display text-sm text-nude">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-medium leading-snug sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ============================== 4. ÁREAS DA DERMATOLOGIA ============================== */

const AREA_IMAGES: Record<ProcedureCategory, { src: string; alt: string }> = {
  clinica: {
    src: dermatoscopy,
    alt: "Dermatologista examinando uma pinta com dermatoscópio",
  },
  capilar: {
    src: scalpExam,
    alt: "Dermatologista examinando o couro cabeludo de um paciente com equipamento",
  },
  estetica: {
    src: aestheticImage,
    alt: "Avaliação clínica da pele do rosto com lâmpada de aumento",
  },
};

export function Areas() {
  const { open } = useLeadDialog();
  const [active, setActive] = useState<ProcedureCategory>("clinica");
  const area = AREA_CONTENT[active];
  const image = AREA_IMAGES[active];

  return (
    <section id="especialidades" className="bg-background py-24 lg:py-32">
      <div className="container-page">
        <Reveal>
          <Eyebrow>Áreas da dermatologia</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Três frentes de atuação, uma mesma base médica.
          </h2>
        </Reveal>

        <div
          role="tablist"
          aria-label="Áreas da dermatologia"
          className="-mx-5 mt-10 flex gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => {
                setActive(cat.id);
                track("procedure_view", { category: cat.id });
              }}
              className={cn(
                "min-h-14 shrink-0 rounded-full border px-7 text-sm whitespace-nowrap transition-all duration-500",
                active === cat.id
                  ? "border-foreground bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-14"
          >
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  width={1408}
                  height={1200}
                  className="aspect-4/5 w-full object-cover lg:aspect-3/4"
                />
              </div>
              <div className="lg:pt-6">
                <p className="eyebrow">{area.label}</p>
                <h3 className="mt-5 font-display text-3xl leading-tight whitespace-pre-line sm:text-4xl">
                  {area.headline}
                </h3>
                <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
                  {area.text}
                </p>
                <Button
                  className="mt-8 min-h-12 px-7"
                  onClick={() => open({ source: `area_${active}` })}
                >
                  Agendar uma consulta
                </Button>
              </div>
            </div>

            <ul className="mt-16 divide-y divide-border border-t border-border">
              {area.topics.map((topic) => (
                <li
                  key={topic.title}
                  className="grid gap-2 py-7 md:grid-cols-[minmax(0,18rem)_1fr_auto] md:items-center md:gap-8"
                >
                  <h4 className="font-display text-2xl leading-tight">{topic.title}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {topic.text}
                  </p>
                  <Button
                    variant="ghost"
                    className="min-h-11 justify-self-start px-0 text-sm md:px-4"
                    onClick={() => {
                      track("procedure_interest_click", { procedure: topic.title });
                      open({ procedure: topic.title, source: "area_topico" });
                    }}
                  >
                    Saiba mais
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
            <Note>
              Conteúdo provisório. As áreas listadas aguardam validação da clínica antes
              da publicação. Toda indicação depende de avaliação médica individual.
            </Note>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ============================== 5. DERMATOSCOPIA ============================== */

export function Dermatoscopy() {
  const { open } = useLeadDialog();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section className="border-y border-border bg-secondary/40 py-24 lg:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div ref={ref} className="overflow-hidden rounded-3xl">
          <motion.img
            style={{ y, scale }}
            src={dermatoscopy}
            alt="Mãos do dermatologista utilizando dermatoscópio na pele do paciente"
            loading="lazy"
            width={1408}
            height={1200}
            className="aspect-square w-full object-cover"
          />
        </div>
        <Reveal>
          <Eyebrow>Dermatoscopia</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Um olhar atento
            <br />
            faz diferença.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
            A avaliação dermatológica permite acompanhar pintas e outras alterações da
            pele, auxiliando na identificação de sinais que merecem investigação.
          </p>
          <Button
            className="mt-8 min-h-12 px-7"
            onClick={() => open({ procedure: "Avaliação de pintas", source: "dermatoscopia" })}
          >
            Agendar avaliação
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================== 6. PROFISSIONAIS ============================== */

export function Professionals() {
  const { open } = useLeadDialog();
  const professionals = useProfessionals();

  return (
    <section id="profissionais" className="bg-background py-24 lg:py-32">
      <div className="container-page">
        <Reveal>
          <Eyebrow>Profissionais</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Conhecimento médico.
            <br />
            Cuidado próximo.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24 lg:space-y-32">
          {professionals.map((prof, i) => (
            <div
              key={prof.id}
              className={cn(
                "grid items-center gap-10 lg:grid-cols-2 lg:gap-20",
                i % 2 === 1 && "lg:[&>figure]:order-2",
              )}
            >
              <motion.figure
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12% 0px" }}
                transition={{ duration: 0.9, ease: EASE }}
                className="grid aspect-3/4 place-items-center rounded-3xl border border-dashed border-nude bg-card p-8 text-center"
              >
                <figcaption className="text-xs leading-relaxed text-muted-foreground">
                  [FOTOGRAFIA OFICIAL DO PROFISSIONAL {i + 1}]
                  <br />
                  Retrato vertical — a ser fornecido pela clínica.
                </figcaption>
              </motion.figure>

              <Reveal>
                <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                  {prof.name}
                </h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  {prof.role} · {prof.crm} · {prof.rqe}
                </p>
                <p className="mt-6 text-base leading-relaxed text-foreground">
                  {prof.specialty}
                </p>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                  {prof.bio}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {prof.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-border px-4 py-1.5 text-xs text-muted-foreground"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="min-h-12 px-7"
                    onClick={() => {
                      track("professional_interest_click", { professional: prof.name });
                      open({ professional: prof.name, source: "card_profissional" });
                    }}
                  >
                    Agendar consulta
                  </Button>
                  <Button variant="outline" className="min-h-12 px-7" asChild>
                    <a href="#especialidades">Conheça o profissional</a>
                  </Button>
                </div>
                <Note>
                  Nome, CRM, RQE, formação e biografia permanecem como placeholder até que
                  a clínica forneça e valide as informações.
                </Note>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================== 7. EVOLUÇÃO DO CUIDADO ============================== */

function BeforeAfter({ index }: { index: number }) {
  const [value, setValue] = useState(50);
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
      <div className="relative aspect-4/5">
        <div className="absolute inset-0 grid place-items-center bg-secondary/60 text-xs text-muted-foreground">
          [IMAGEM “DEPOIS” — CASO {index + 1}]
        </div>
        <div
          className="absolute inset-0 grid place-items-center bg-muted text-xs text-muted-foreground"
          style={{ clipPath: `inset(0 0 ${100 - value}% 0)` }}
        >
          [IMAGEM “ANTES” — CASO {index + 1}]
        </div>
        <span className="absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1 text-xs">
          Antes
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-card/90 px-3 py-1 text-xs">
          Depois
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 h-px bg-warm-white"
          style={{ top: `${value}%` }}
        />
      </div>
      <label className="flex items-center gap-3 border-t border-border px-5 py-4 text-xs text-muted-foreground">
        Comparar
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label={`Comparar antes e depois do caso ${index + 1}`}
          className="h-1 flex-1 accent-foreground"
        />
      </label>
    </div>
  );
}

export function Results() {
  return (
    <section id="resultados" className="border-y border-border bg-secondary/40 py-24 lg:py-32">
      <div className="container-page">
        <Reveal>
          <Eyebrow>Evolução do cuidado</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Resultados construídos
            <br />
            ao longo do tratamento.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {CASES.map((item, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <article className="grid gap-6 sm:grid-cols-[minmax(0,16rem)_1fr] sm:items-start">
                <BeforeAfter index={i} />
                <dl className="space-y-4 text-sm">
                  {[
                    ["Queixa principal", item.complaint],
                    ["Abordagem utilizada", item.approach],
                    ["Tempo de acompanhamento", item.time],
                    ["Sessões", item.sessions],
                    ["Observações", item.notes],
                  ].map(([label, value]) => (
                    <div key={label} className="border-b border-border pb-3">
                      <dt className="eyebrow">{label}</dt>
                      <dd className="mt-1 text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Reveal>
          ))}
        </div>

        <Note>
          {`${RESULTS_DISCLAIMER} As imagens são placeholders e serão substituídas por registros reais autorizados pela clínica.`}
        </Note>
      </div>
    </section>
  );
}

/* ============================== 8. A CLÍNICA ============================== */

const GALLERY = [
  { src: receptionImage, alt: "Recepção da clínica em tons neutros" },
  { src: roomImage, alt: "Consultório preparado para atendimento dermatológico" },
  { src: equipmentImage, alt: "Equipamentos dermatológicos sobre bancada" },
  { src: consultImage, alt: "Sala de atendimento durante consulta" },
];

export function Clinic() {
  return (
    <section id="a-clinica" className="bg-background py-24 lg:py-32">
      <div className="container-page">
        <Reveal>
          <Eyebrow>A SG Dermatologia</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Um espaço pensado
            <br />
            para cuidar de você.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Na SG Dermatologia, cada etapa do atendimento é planejada para oferecer
            privacidade, conforto, orientação e acompanhamento individual.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:gap-8 lg:px-[max(1.25rem,calc((100vw-78rem)/2))]">
        {GALLERY.map((item) => (
          <figure
            key={item.alt}
            className="w-[82vw] shrink-0 snap-center overflow-hidden rounded-3xl sm:w-[54vw] lg:w-[38rem]"
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              width={1408}
              height={1008}
              className="aspect-4/3 w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </figure>
        ))}
      </div>
      <div className="container-page">
        <Note>
          Composição com imagens de referência. Substituir por fotografias oficiais da
          recepção, consultórios e detalhes do ambiente.
        </Note>
      </div>
    </section>
  );
}

/* ============================== 9. JORNADA ============================== */

export function Journey() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <section className="border-y border-border bg-secondary/40 py-24 lg:py-32">
      <div className="container-page">
        <Reveal>
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="mt-6 max-w-xl font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Do primeiro contato ao plano de cuidado.
          </h2>
        </Reveal>

        <ol ref={ref} className="relative mt-16 ml-4 space-y-14 lg:ml-8">
          <span
            aria-hidden="true"
            className="absolute left-0 top-2 h-full w-px bg-border"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute left-0 top-2 h-full w-px origin-top bg-foreground"
          />
          {JOURNEY.map((step, i) => (
            <Reveal key={step.title}>
              <li className="pl-8 lg:pl-12">
                <span className="font-display text-sm text-nude-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-xl font-medium leading-snug sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {step.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ============================== 10. DEPOIMENTOS ============================== */

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIAL_PLACEHOLDERS.length;
  const item = TESTIMONIAL_PLACEHOLDERS[index]!;

  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="container-page max-w-4xl">
        <Reveal>
          <Eyebrow>Depoimentos</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Experiências que fazem
            <br />
            parte da nossa história.
          </h2>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-14"
          >
            <p className="font-display text-2xl leading-snug sm:text-3xl lg:text-[2.25rem]">
              {item.text}
            </p>
            <footer className="mt-8 text-sm text-muted-foreground">
              {item.initials} · [MOTIVO DO ATENDIMENTO, QUANDO AUTORIZADO]
            </footer>
          </motion.blockquote>
        </AnimatePresence>

        <div className="mt-10 flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Depoimento anterior"
            onClick={() => setIndex((v) => (v - 1 + total) % total)}
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Próximo depoimento"
            onClick={() => setIndex((v) => (v + 1) % total)}
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
          <span className="ml-2 text-xs text-muted-foreground">
            {index + 1} / {total}
          </span>
        </div>

        <Note>
          Depoimentos em placeholder — aguardam coleta e autorização dos pacientes antes
          da publicação.
        </Note>
      </div>
    </section>
  );
}

/* ============================== 11. FAQ ============================== */

export function Faq() {
  return (
    <section className="border-y border-border bg-secondary/40 py-24 lg:py-32">
      <div className="container-page max-w-3xl">
        <Reveal>
          <Eyebrow>Perguntas frequentes</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Dúvidas comuns
          </h2>
        </Reveal>
        <Accordion type="single" collapsible className="mt-12 w-full">
          {FAQ.map((item, i) => (
            <AccordionItem key={item.q} value={`faq-${i}`}>
              <AccordionTrigger className="py-6 text-left text-base sm:text-lg">
                {item.q}
              </AccordionTrigger>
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

/* ============================== 12. LOCALIZAÇÃO ============================== */

export function Location() {
  const { contact, hours } = useSiteSettings();
  const route = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;

  return (
    <section id="localizacao" className="bg-background py-24 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>Localização</Eyebrow>
          <h2 className="mt-6 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Cristal Office Tower
          </h2>
          <address className="mt-6 text-base leading-relaxed text-foreground not-italic">
            {CLINIC.address.street}
            <br />
            Sala 909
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

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="min-h-12 px-7">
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
            <Button asChild variant="outline" className="min-h-12 px-7">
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
            height={800}
            className="mt-10 aspect-16/10 w-full rounded-3xl object-cover"
          />
          <Note>
            Imagem de referência da fachada — substituir pela fotografia oficial do
            Edifício Cristal Office Tower.
          </Note>
        </Reveal>

        <div className="overflow-hidden rounded-3xl border border-border">
          <iframe
            title="Mapa da localização da SG Dermatologia"
            src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[26rem] w-full"
          />
        </div>
      </div>
    </section>
  );
}

/* ============================== 13. CTA FINAL ============================== */

export function FinalCta() {
  const { open } = useLeadDialog();
  return (
    <section className="bg-primary py-28 text-primary-foreground lg:py-36">
      <div className="container-page max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl leading-tight sm:text-5xl lg:text-[3.5rem]">
            Sua pele merece
            <br />
            um cuidado atento.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-primary-foreground/75">
            Converse com a equipe da SG Dermatologia e agende sua avaliação.
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-10 min-h-13 gap-2 px-8"
            onClick={() => open({ source: "cta_final" })}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Agendar pelo WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
