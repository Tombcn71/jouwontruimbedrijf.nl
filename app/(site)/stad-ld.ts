import { KOSTEN } from "./kosten-data";
import { STAPPEN } from "./stappen";
import { SITE_URL } from "@/lib/site";
import type { Stad } from "./steden";

/** Gestructureerde gegevens voor een stadspagina: broodkruimels, dienst met prijzen en het stappenplan. */
export function stadLd(stad: Stad) {
  const url = `${SITE_URL}/woningontruiming/${stad.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Woningontruiming ${stad.naam}`,
      serviceType: "Woningontruiming",
      url,
      provider: { "@id": `${SITE_URL}/#bedrijf` },
      areaServed: { "@type": "City", name: stad.naam, containedInPlace: { "@type": "AdministrativeArea", name: stad.provincie } },
      offers: KOSTEN.map((k) => ({
        "@type": "Offer",
        name: k.woning,
        priceCurrency: "EUR",
        price: k.prijs,
        description: `Richtprijs inclusief btw voor een ontruiming van circa ${k.m3} m³ inboedel in ${stad.naam}, bezemschoon opgeleverd.`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: `Een woning ontruimen in ${stad.naam}`,
      step: STAPPEN.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.naam, text: s.tekst })),
    },
  ];
}
