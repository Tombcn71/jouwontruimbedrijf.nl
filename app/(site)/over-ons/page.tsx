import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";
import { ProsePagina } from "../pagina-basis";
import { Knop } from "../chrome";

export const metadata: Metadata = {
  title: "Over ons | Jouw Ontruimbedrijf",
  description: "Wie zijn wij en hoe werken we? Een woning leeghalen met een AI-prijsindicatie: een paar foto's, meteen je prijs en direct boeken.",
  openGraph: { images: OG_IMAGES },
  alternates: { canonical: "/over-ons" },
};

export default function OverOns() {
  return (
    <ProsePagina titel="Over ons" crumb="Over ons" href="/over-ons" intro="Een woning leeghalen na een overlijden is zwaar genoeg. Daarom hebben wij het zo simpel mogelijk gemaakt.">
      <h2>Wat doen wij?</h2>
      <p>
        Wij halen woningen leeg in Zuid-Holland, Noord-Holland en Utrecht. In plaats van te wachten op een offerte en een huisbezoek, maak je een paar foto&apos;s. Onze AI herkent de spullen, rekent het volume uit en toont binnen 1 minuut je prijs. Past die bij je, dan kies je direct een datum.
      </p>

      <h2>Hoe werken we?</h2>
      <p>
        Wij controleren je foto&apos;s voordat we beginnen, en laten het weten als er iets niet klopt. Je prijs staat vast na die controle. Lees <a href="/werkwijze">onze werkwijze</a> voor alle stappen.
      </p>

      <h2>Waarom doen we het zo?</h2>
      <p>
        Een woning leeghalen kost niemand plezier, en zeker niet na een overlijden. Je wilt weten waar je aan toe bent, zonder gedoe en zonder eerst iemand over de vloer te krijgen. Met een paar foto&apos;s heb je in een minuut een duidelijke prijs.
      </p>

      <h2>Wie zijn wij?</h2>
      <p>
        <strong>Tom</strong> is het gezicht van Jouw Ontruimbedrijf. Dankzij AI gaat alles veel sneller en goedkoper, en dat merk je aan de prijs.
      </p>

      <h2>Neem contact op</h2>
      <p>Heb je een vraag? Kijk op onze <a href="/contact">contactpagina</a>, of bel ons gerust.</p>
      <div style={{ marginTop: 12 }}><Knop /></div>
    </ProsePagina>
  );
}
