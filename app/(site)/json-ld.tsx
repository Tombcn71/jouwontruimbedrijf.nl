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
  description: "Woningontruiming met een AI-offerte: maak foto's, zie meteen je prijs en boek direct.",
  telephone: PHONE_TEL,
  email: EMAIL,
  areaServed: { "@type": "Country", name: "Nederland" },
  priceRange: "€€",
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: PHONE_TEL, email: EMAIL, availableLanguage: "nl" },
  knowsAbout: ["woningontruiming", "huis leeghalen na overlijden", "huurwoning opleveren", "vloer verwijderen"],
};

export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Jouw Ontruimbedrijf",
  url: SITE_URL,
  inLanguage: "nl-NL",
  publisher: { "@id": `${SITE_URL}/#bedrijf` },
};

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    // Antwoorden met bedragen niet meegeven: die horen niet in de zoekresultaten.
    mainEntity: items.filter((i) => !i.a.includes("€")).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

/** Artikel-gegevens voor uitlegpagina's: wie het schreef, wanneer het is bijgewerkt. */
export function artikelLd(o: { titel: string; pad: string; beschrijving: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: o.titel,
    description: o.beschrijving,
    inLanguage: "nl-NL",
    datePublished: "2026-12-17",
    dateModified: "2026-12-18",
    mainEntityOfPage: `${SITE_URL}${o.pad}`,
    author: { "@type": "Organization", name: "Jouw Ontruimbedrijf", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#bedrijf` },
    image: `${SITE_URL}/opengraph-image.png`,
  };
}
