import { describe, expect, it } from "vitest";

import { buildLlmsFullTxt, buildLlmsTxt } from "../lib/llms";
import { abs, clinicSchema, faqSchema, pageHead, physicianSchema } from "../lib/seo";
import { DOCTORS } from "../content/medicos";
import { TREATMENTS } from "../content/tratamentos";

describe("SEO", () => {
  it("usa canonical e og:url absolutos", () => {
    const head = pageHead({ title: "T", description: "D", path: "/tratamentos/acne" });
    expect(head.links).toContainEqual({ rel: "canonical", href: "https://www.sgdermatologia.com.br/tratamentos/acne" });
    expect(head.meta).toContainEqual({ property: "og:url", content: "https://www.sgdermatologia.com.br/tratamentos/acne" });
    expect(head.meta.some((m) => "property" in m && m.property === "og:image")).toBe(true);
  });

  it("mantém endereços absolutos como estão", () => {
    expect(abs("https://www.sgdermatologia.com.br/blog/x")).toBe("https://www.sgdermatologia.com.br/blog/x");
  });

  it("descreve a clínica, os médicos e os serviços no schema", () => {
    const clinic = clinicSchema(TREATMENTS);
    expect(clinic.telephone).toBe("+5592984774917");
    expect(clinic.availableService).toHaveLength(TREATMENTS.length);
    const doc = physicianSchema(DOCTORS[0]!);
    expect(doc.identifier).toContainEqual({ "@type": "PropertyValue", propertyID: "CRM", value: "CRM-AM 9328" });
    expect(faqSchema([{ q: "P", a: "R" }]).mainEntity[0]!.acceptedAnswer.text).toBe("R");
  });

  it("tem slugs únicos e títulos dentro do limite", () => {
    expect(new Set(TREATMENTS.map((t) => t.slug)).size).toBe(TREATMENTS.length);
    for (const t of TREATMENTS) {
      expect(t.seoTitle.length).toBeLessThanOrEqual(65);
      expect(t.description.length).toBeLessThanOrEqual(160);
    }
  });
});

describe("llms.txt", () => {
  it("lista médicos, tratamentos e artigos", () => {
    const txt = buildLlmsTxt([{ id: "1", slug: "acne-adulta", title: "Acne adulta", featured_image: null, category: null, author: null, published_at: "2026-12-01T00:00:00Z" }]);
    expect(txt.startsWith("# SG Dermatologia")).toBe(true);
    expect(txt).toContain("https://www.sgdermatologia.com.br/dermatologistas/dr-sidharta-gadelha");
    for (const t of TREATMENTS) expect(txt).toContain(`/tratamentos/${t.slug}`);
    expect(txt).toContain("https://www.sgdermatologia.com.br/blog/acne-adulta");
  });

  it("traz o conteúdo completo no llms-full.txt", () => {
    const full = buildLlmsFullTxt();
    expect(full).toContain("Fellowship em Tricologia pela Universidade de Miami");
    expect(full).toContain("Perguntas frequentes:");
  });
});
