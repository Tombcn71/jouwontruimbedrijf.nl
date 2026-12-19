import type { Metadata } from "next";
import { ProsePagina, bedrijfsGegevens } from "../pagina-basis";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, OG_IMAGES } from "@/lib/site";
import { Knop } from "../chrome";
import { ContactFormulier } from "./contact-formulier";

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
        <li><strong>Werkgebied:</strong> Zuid-Holland, Noord-Holland en Utrecht. <a href="/werkgebied">Bekijk alle steden en wijken</a>.</li>
      </ul>

      <h2>Stuur ons een bericht</h2>
      <p>Kies waar je vraag over gaat en schrijf je bericht. We reageren zo snel mogelijk.</p>
      <ContactFormulier />

      <h2>Direct je prijs zien</h2>
      <p>Je hoeft niet te bellen om te weten wat het kost. Maak een paar foto&apos;s van de kamers die leeg moeten, en je ziet binnen 1 minuut je prijs.</p>
      <div style={{ marginTop: 12 }}><Knop /></div>

      <aside style={{ marginTop: 40, padding: "18px 22px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 16, fontSize: 15, color: "#334155", lineHeight: 1.6 }}>
        <p style={{ margin: 0, fontWeight: 700, color: "#0f172a" }}>Bedrijfsgegevens</p>
        <p style={{ margin: "6px 0 0" }}>{b.naam} wordt aangeboden door {b.juridisch}.</p>
        <p style={{ margin: "4px 0 0" }}>{b.adres}</p>
        <p style={{ margin: "4px 0 0" }}>NIF / VAT (Spanje): {b.nif}</p>
      </aside>
    </ProsePagina>
  );
}
