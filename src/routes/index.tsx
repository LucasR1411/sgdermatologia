import { createFileRoute } from "@tanstack/react-router";

import { LeadDialogProvider } from "@/components/lead-dialog";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { MobileCta } from "@/components/site/mobile-cta";
import { CookieBanner } from "@/components/site/cookie-banner";
import {
  Areas,
  Clinic,
  Dermatoscopy,
  Faq,
  FinalCta,
  Hero,
  Journey,
  Location,
  Manifesto,
  Pillars,
  Professionals,
  Results,
  Testimonials,
} from "@/components/site/sections";

import { CLINIC } from "@/content/site";

const TITLE = "SG Dermatologia | Dermatologia em Manaus";
const DESCRIPTION =
  "Cuidado dermatológico individualizado, atendimento premium e localização no Cristal Office Tower, em Manaus. Fale com a equipe da SG Dermatologia.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalClinic",
          name: CLINIC.name,
          legalName: CLINIC.legalName,
          medicalSpecialty: "Dermatology",
          description: DESCRIPTION,
          address: {
            "@type": "PostalAddress",
            streetAddress: `${CLINIC.address.street}, ${CLINIC.address.complement}`,
            addressLocality: CLINIC.address.city,
            addressRegion: CLINIC.address.state,
            addressCountry: CLINIC.address.country,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              closes: "18:00",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Saturday"],
              closes: "12:00",
            },
          ],
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <LeadDialogProvider>
      <SiteHeader />
      <main>
        <Hero />
        <Manifesto />
        <Pillars />
        <Areas />
        <Dermatoscopy />
        <Professionals />
        <Results />
        <Clinic />
        <Journey />
        <Testimonials />
        <Faq />
        <Location />
        <FinalCta />

      </main>
      <SiteFooter />
      <MobileCta />
      <CookieBanner />
    </LeadDialogProvider>
  );
}
