import type { Metadata } from "next";
import { ProsePagina, bedrijfsGegevens } from "../pagina-basis";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, OG_IMAGES } from "@/lib/site";
import { Knop } from "../chrome";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Contact | Jouw Ontruimbedrijf",
  description: "Bel, app of mail Jouw Ontruimbedrijf. Of zie direct je prijs door een paar foto's te maken.",
  openGraph: { images: OG_IMAGES },
  alternates: { canonical: "/contact" },
};

export default async function Contact() {
  const b = await bedrijfsGegevens();
  return (
    <ProsePagina titel="Contact" crumb="Contact" href="/contact" intro="Heb je een vraag, of wil je liever eerst even praten? Bel ons gerust. Wil je meteen weten wat het kost, maak dan een paar foto's.">
      <h2>Bereik ons</h2>
      <ul>
        <li><strong>Bellen:</strong> <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
        <li><strong>WhatsApp:</strong> <a href="https://wa.me/31684168227" rel="noopener">stuur een bericht</a></li>
        <li><strong>E-mail:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
      </ul>

      <h2>Bedrijfsgegevens</h2>
      <ul>
        <li><strong>Naam:</strong> {b.naam}</li>
        {b.adres && <li><strong>Adres:</strong> {b.adres}</li>}
        {b.kvk && <li><strong>KvK-nummer:</strong> {b.kvk}</li>}
        {b.btw && <li><strong>Btw-nummer:</strong> {b.btw}</li>}
        <li><strong>Werkgebied:</strong> Zuid-Holland, Noord-Holland en Utrecht. <a href="/werkgebied">Bekijk alle steden en wijken</a>.</li>
      </ul>

      <h2>Direct je prijs zien</h2>
      <p>Je hoeft niet te bellen om te weten wat het kost. Maak een paar foto&apos;s van de kamers die leeg moeten, en je ziet binnen 1 minuut je prijs.</p>
      <div style={{ marginTop: 12 }}><Knop /></div>
    </ProsePagina>
  );
}
