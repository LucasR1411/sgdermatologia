import { createFileRoute } from "@tanstack/react-router";

import { LeadDialogProvider } from "@/components/lead-dialog";
import { CookieBanner } from "@/components/site/cookie-banner";
import { ProtoPage } from "@/components/site/proto-page";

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
      <ProtoPage />
      <CookieBanner />
    </LeadDialogProvider>
  );
}
