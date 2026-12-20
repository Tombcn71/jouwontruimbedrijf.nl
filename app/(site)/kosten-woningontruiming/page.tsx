import type { Metadata } from "next";
import { KOSTEN, euro } from "../kosten-data";
import { JsonLd, BEDRIJF_LD, faqLd, artikelLd as maakArtikelLd } from "../json-ld";
import { Knop, SiteFooter, SiteHeader } from "../chrome";
import { Breadcrumbs } from "../breadcrumbs";
import { DienstenBlok } from "../blokken";
import { PrijsBlok } from "../prijs-blok";
import { Stappen } from "../stappen";
import { SITE_URL, OG_IMAGES } from "@/lib/site";

const URL_PAGINA = "/kosten-woningontruiming";

export const metadata: Metadata = {
  title: "Wat kost een woningontruiming in 2026? Prijzen per type woning",
  description:
    "Wat kost een woningontruiming? Bij ons tussen €475 (zorgkamer) en €2.500 (vrijstaande woning), inclusief btw en afvoer. Zie per woningtype wat de prijs bepaalt, of bereken je eigen prijs.",
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: "Wat kost een woningontruiming in 2026? Prijzen per type woning", type: "article", images: OG_IMAGES },
};

const FAQ = [
  {
    q: "Wat kost een woningontruiming gemiddeld?",
    a: `Bij ons kost een ontruiming van een zorgkamer ${euro(KOSTEN[0].prijs)} en van een appartement ${euro(KOSTEN[3].prijs)}. Een tussenwoning kost ${euro(KOSTEN[4].prijs)} en een vrijstaande woning ${euro(KOSTEN[6].prijs)}. Alle bedragen zijn inclusief btw. Je eigen prijs zie je binnen 1 minuut met een paar foto's.`,
  },
  {
    q: "Waar hangt de prijs van een ontruiming van af?",
    a: "Vooral van de hoeveelheid spullen, gemeten in kubieke meters (m³). Daarnaast spelen de verdieping, de aanwezigheid van een lift, de afstand tot de plek waar de bus kan staan en de hoeveelheid afval een rol. Een flat zonder lift kost meer tijd dan een gelijkvloerse woning met dezelfde inboedel. Op je foto's zien we dat, en je prijs houdt er rekening mee.",
  },
  {
    q: "Waarom bepaalt het aantal m³ de prijs meer dan het aantal m²?",
    a: "Omdat wij het volume weghalen en niet de vloer. Een grote woning met weinig spullen is snel leeg, terwijl een kleine woning die vol staat veel tijd en meer ritten naar de afvoer kost. Daarom rekenen we met kubieke meters inboedel. Het aantal m² zegt alleen hoe groot de woning is, en niet hoeveel er in staat.",
  },
  {
    q: "Zit btw in de prijs?",
    a: "Ja, alle bedragen zijn inclusief 21% btw. Ook de voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs. De prijs die je in je prijsindicatie ziet, is dus het bedrag dat je betaalt, zonder extra regel voor btw of afvoer. Alleen de extra werkzaamheden die je zelf kiest, komen daar bovenop.",
  },
  {
    q: "Wie betaalt de ontruiming na een overlijden?",
    a: "Volgens de Rechtspraak zijn de kosten van de ontruiming van de woning schulden van de nalatenschap. Het geld uit de nalatenschap mag daarvoor worden gebruikt. Bewaar de facturen. Meer hierover lees je op de pagina over ontruimen na een overlijden.",
  },
  {
    q: "Krijg ik de prijs ook zonder huisbezoek?",
    a: "Ja. Je maakt een paar foto's van de kamers die leeg moeten, onze AI herkent de spullen en rekent binnen 1 minuut je prijs uit. Er hoeft niemand langs te komen. Wij controleren je foto's voordat we beginnen, en laten het vooraf weten als er iets niet klopt. Zo staat je prijs vast, en je zit nergens aan vast.",
  },
  {
    q: "Is dit ook de definitieve prijs?",
    a: "Ja. Je prijs staat vast op basis van je foto's. Klopt er bij onze controle iets niet met de foto's, bijvoorbeeld een kamer die er niet op stond, dan laten we dat vooraf weten en passen we de prijs aan, voordat we beginnen. Hoe completer de foto's, hoe dichter de prijs bij de uiteindelijke prijs komt. Bij je offerte zie je precies wat erin zit.",
  },
];

const artikelLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Woningontruiming",
  serviceType: "Woningontruiming",
  provider: { "@id": `${SITE_URL}/#bedrijf` },
  areaServed: { "@type": "Country", name: "Nederland" },
  url: `${SITE_URL}${URL_PAGINA}`,
  offers: KOSTEN.map((k) => ({
    "@type": "Offer",
    name: k.woning,
    price: k.prijs,
    priceCurrency: "EUR",
    description: `Prijs inclusief btw voor een ontruiming van een normaal gevulde woning.`,
  })),
};

export default function KostenPagina() {
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={artikelLd} />
      <JsonLd data={maakArtikelLd({ titel: "Wat kost een woningontruiming in 2026? Prijzen per type woning", pad: URL_PAGINA, beschrijving: "Wat kost een woningontruiming? Prijzen per woningtype, wat de prijs bepaalt en wat erin zit." })} />
      <JsonLd data={faqLd(FAQ)} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: "Kosten woningontruiming", href: URL_PAGINA }]} />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Wat kost een woningontruiming?</h1>
        <p className="mt-5 text-lg text-slate-600">
          Bij ons kost een woningontruiming in 2026 tussen {euro(KOSTEN[0].prijs)} voor een zorgkamer en {euro(KOSTEN[6].prijs)} voor een vrijstaande woning, inclusief btw, voorrijkosten en afvoer. De prijs hangt vooral af van hoeveel spullen er staan. Hieronder zie je de prijzen per woningtype, wat de prijs bepaalt en wat erin zit. Wil je weten wat het voor jouw woning kost? Maak een paar foto&apos;s en je ziet het binnen 1 minuut.
        </p>
        <Knop href="/" />
      </main>

      <PrijsBlok zonderLink />

      <section className="faq">
        <h2>Waar hangt de prijs van af?</h2>
        <p style={{ marginTop: 12 }}>
          De hoeveelheid spullen (m³) bepaalt de prijs meer dan de grootte van de woning (m²). Een ruim huis met weinig spullen is snel leeg, een kleine woning die vol staat kost meer tijd. Verder spelen deze dingen mee:
        </p>
        <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 6 }}>
          <li><strong>Verdieping en lift.</strong> Alles via de trap naar beneden kost meer tijd dan met een lift.</li>
          <li><strong>Afstand tot de auto.</strong> Hoe verder we moeten lopen, hoe meer tijd het kost.</li>
          <li><strong>Hoeveelheid afval.</strong> Meer afval betekent meer ritten naar de afvoer.</li>
          <li><strong>Zolder, berging en tuin.</strong> Ook de ruimtes buiten de woonkamer tellen mee.</li>
        </ul>
      </section>

      <section className="faq">
        <h2>Wat zit in de prijs?</h2>
        <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 6 }}>
          <li>Een team dat de woning leeghaalt, van groot meubilair tot kleine spullen</li>
          <li>Voorrijkosten en transport</li>
          <li>Afvoer van wat weg moet</li>
          <li>Een bezemschone oplevering</li>
          <li>21% btw</li>
        </ul>
      </section>

      <Stappen />

      <section className="faq" id="faq">
        <h2>Veelgestelde vragen over de kosten</h2>
        {FAQ.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <main className="mx-auto max-w-3xl px-5 pb-6">
        <Knop href="/" />
      </main>

      <DienstenBlok />
      <SiteFooter />
    </>
  );
}
