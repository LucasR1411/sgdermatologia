/**
 * SEO e GEO centralizados: endereços absolutos, meta tags e dados estruturados (schema.org).
 * Tudo que buscadores e IAs leem sobre a clínica sai daqui, para ficar consistente
 * entre páginas, sitemap e llms.txt.
 */
import heroAsset from "@/assets/hero-consulta.jpg.asset.json";

import { SITE_URL } from "@/lib/dex";
import { CLINIC } from "@/content/site";
import { DOCTORS, type Doctor } from "@/content/medicos";
import type { Treatment } from "@/content/tratamentos";

export { SITE_URL };

/** Endereço absoluto para canonical, og:url, sitemap e schema. */
export const abs = (path = "/") =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const DEFAULT_OG_IMAGE = abs(heroAsset.url);

/** Dados de contato públicos (mesmo NAP do Perfil da Empresa no Google). */
export const NAP = {
  name: CLINIC.name,
  phoneDisplay: "(92) 98477-4917",
  phoneE164: "+5592984774917",
  whatsappUrl: "https://wa.me/5592984774917",
  instagramUrl: "https://www.instagram.com/sgdermatologia.mao/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Cristal+Office+Tower+Manaus",
  hours: ["Segunda a sexta-feira, até 18h", "Sábado, até 12h", "Domingo, fechado"],
} as const;

const CLINIC_ID = `${SITE_URL}/#clinica`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const doctorId = (d: Doctor) => `${abs(`/dermatologistas/${d.slug}`)}#medico`;

type HeadInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
};

/** Meta tags completas (title, description, canonical absoluto, Open Graph, Twitter). */
export function pageHead({ title, description, path, image, imageAlt, type = "website", noindex }: HeadInput) {
  const url = abs(path);
  const img = image ? abs(image) : DEFAULT_OG_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
      { property: "og:type", content: type },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: img },
      ...(imageAlt ? [{ property: "og:image:alt", content: imageAlt }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Serializa JSON-LD com segurança para <script>. */
export const jsonLd = (data: unknown) => ({
  type: "application/ld+json",
  children: JSON.stringify(data).replace(/</g, "\\u003c"),
});

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: `${CLINIC.address.street}, ${CLINIC.address.complement}`,
  addressLocality: CLINIC.address.city,
  addressRegion: CLINIC.address.state,
  addressCountry: CLINIC.address.country,
  // TODO(clínica): informar o CEP (postalCode) para completar o endereço.
};

export function physicianSchema(d: Doctor) {
  return {
    "@type": ["Person", "IndividualPhysician"],
    "@id": doctorId(d),
    name: d.name,
    givenName: d.givenName,
    familyName: d.familyName,
    jobTitle: d.role,
    description: d.summary,
    url: abs(`/dermatologistas/${d.slug}`),
    image: abs(d.image),
    medicalSpecialty: "Dermatology",
    knowsAbout: d.areas,
    worksFor: { "@id": CLINIC_ID },
    practicesAt: { "@id": CLINIC_ID },
    address: postalAddress,
    sameAs: [d.instagram.url],
    ...(d.alumniOf.length
      ? { alumniOf: d.alumniOf.map((name) => ({ "@type": "EducationalOrganization", name })) }
      : {}),
    identifier: [
      ...(d.crm ? [{ "@type": "PropertyValue", propertyID: "CRM", value: d.crm }] : []),
      ...(d.rqe ? [{ "@type": "PropertyValue", propertyID: "RQE", value: d.rqe }] : []),
    ],
  };
}

export function clinicSchema(treatments: Treatment[] = []) {
  return {
    "@type": ["MedicalClinic", "MedicalBusiness"],
    "@id": CLINIC_ID,
    name: CLINIC.name,
    legalName: CLINIC.legalName,
    description:
      "Clínica de dermatologia em Manaus (AM) com atendimento em dermatologia clínica, capilar (tricologia e transplante capilar) e estética, no Cristal Office Tower.",
    url: abs("/"),
    logo: abs("/favicon.png"),
    image: DEFAULT_OG_IMAGE,
    telephone: NAP.phoneE164,
    address: postalAddress,
    hasMap: NAP.mapsUrl,
    areaServed: { "@type": "City", name: "Manaus" },
    medicalSpecialty: "Dermatology",
    isAcceptingNewPatients: true,
    // TODO(clínica): confirmar horário de abertura para incluir openingHoursSpecification
    // (hoje o site só informa "até 18h" e "até 12h", e o schema exige abertura e fechamento).
    sameAs: [NAP.instagramUrl],
    employee: DOCTORS.map((d) => ({ "@id": doctorId(d) })),
    ...(treatments.length
      ? {
          availableService: treatments.map((t) => ({
            "@type": t.schemaType,
            name: t.name,
            url: abs(`/tratamentos/${t.slug}`),
          })),
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: abs("/"),
    name: CLINIC.name,
    inLanguage: "pt-BR",
    publisher: { "@id": CLINIC_ID },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function treatmentSchema(t: Treatment) {
  const path = `/tratamentos/${t.slug}`;
  return {
    "@type": "MedicalWebPage",
    "@id": `${abs(path)}#pagina`,
    url: abs(path),
    name: t.seoTitle,
    description: t.description,
    inLanguage: "pt-BR",
    isPartOf: { "@id": WEBSITE_ID },
    about: {
      "@type": t.schemaType,
      name: t.name,
      ...(t.condition ? { relevantSpecialty: "Dermatology" } : {}),
    },
    ...(t.condition ? { mainEntity: { "@type": "MedicalCondition", name: t.condition } } : {}),
    primaryImageOfPage: abs(t.image),
    reviewedBy: t.doctors.map((slug) => ({ "@id": `${abs(`/dermatologistas/${slug}`)}#medico` })),
    publisher: { "@id": CLINIC_ID },
    audience: { "@type": "Patient" },
  };
}

/** Agrupa vários nós num único @graph. */
export const graph = (...nodes: unknown[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Texto padrão para frases que não podem ser omitidas no rodapé das páginas. */
export const NAP_LINE = `${CLINIC.name} · ${CLINIC.address.full} · ${NAP.phoneDisplay}`;
