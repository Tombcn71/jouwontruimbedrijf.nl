import { EMAIL, PHONE_TEL, SITE_URL } from "@/lib/site";

/** Gestructureerde gegevens voor zoekmachines en AI. Alleen wat waar is en op de pagina staat. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const BEDRIJF_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#bedrijf`,
  name: "Jouw Ontruimbedrijf",
  url: SITE_URL,
  description: "Woningontruiming met een AI-prijsindicatie: maak foto's, zie meteen je prijs en boek direct.",
  telephone: PHONE_TEL,
  email: EMAIL,
  areaServed: { "@type": "Country", name: "Nederland" },
  priceRange: "€€",
};

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}
