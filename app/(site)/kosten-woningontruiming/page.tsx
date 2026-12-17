import type { Metadata } from "next";
import { JsonLd, BEDRIJF_LD, faqLd } from "../json-ld";
import { KOSTEN, euro } from "../kosten-data";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/site";

const URL_PAGINA = "/kosten-woningontruiming";
const WIDGET = process.env.NEXT_PUBLIC_COMPANY_ID ? `/widget/${process.env.NEXT_PUBLIC_COMPANY_ID}?popup` : "#";

export const metadata: Metadata = {
  title: "Kosten woningontruiming: wat kost het leeghalen van een huis?",
  description:
    "Wat kost een woningontruiming? Richtprijzen per woningtype, van zorgkamer tot vrijstaand huis, wat de prijs bepaalt en wat erin zit. Of zie binnen 1 minuut je eigen prijs.",
  alternates: { canonical: URL_PAGINA },
  openGraph: { url: URL_PAGINA, title: "Kosten woningontruiming: wat kost het leeghalen van een huis?", type: "article" },
};

const FAQ = [
  {
    q: "Wat kost het ontruimen van een woning?",
    a: `Bij ons ligt een ontruiming van een zorgkamer rond ${euro(KOSTEN[0].prijs)} en van een appartement rond ${euro(KOSTEN[3].prijs)}. Een tussenwoning kost rond ${euro(KOSTEN[4].prijs)} en een vrijstaande woning rond ${euro(KOSTEN[6].prijs)}. Dit zijn richtprijzen inclusief btw. Je eigen prijs zie je binnen 1 minuut met een paar foto's.`,
  },
  {
    q: "Waar hangt de prijs van een ontruiming van af?",
    a: "Vooral van de hoeveelheid spullen, gemeten in kubieke meters (m³). Daarnaast spelen de verdieping, een lift, de afstand tot de parkeerplek en de hoeveelheid afval een rol.",
  },
  {
    q: "Waarom bepaalt het aantal m³ de prijs meer dan het aantal m²?",
    a: "Een grote woning met weinig spullen is sneller leeg dan een kleine woning die vol staat. Wat wij moeten weghalen, is het volume, dus rekenen we met m³.",
  },
  {
    q: "Zit btw in de prijs?",
    a: "Ja, alle bedragen op deze pagina zijn inclusief 21% btw. Voorrijkosten en afvoer zitten ook in de prijs.",
  },
  {
    q: "Krijg ik de prijs ook zonder huisbezoek?",
    a: "Ja. Je maakt een paar foto's van de kamers, onze AI herkent de spullen en rekent meteen een richtprijs uit. Dat is gratis en vrijblijvend.",
  },
  {
    q: "Is de richtprijs ook de definitieve prijs?",
    a: "Het is een richtprijs op basis van je foto's. Hoe completer de foto's, hoe dichter de prijs bij de uiteindelijke prijs komt. Bij je offerte zie je precies wat erin zit.",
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
    description: `Richtprijs inclusief btw voor een ontruiming van circa ${k.m3} m³ inboedel.`,
  })),
};

function Knop() {
  return (
    <a className="knop" href={WIDGET}>
      <strong>Gratis AI-prijsindicatie</strong>
      <span>Gratis en vrijblijvend, zonder gedoe</span>
    </a>
  );
}

export default function KostenPagina() {
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={artikelLd} />
      <JsonLd data={faqLd(FAQ)} />
      <header>
        <a className="logo" href="/"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg><span>Jouw Ontruimbedrijf</span></a>
        <div className="nav">
          <a className="tel" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Kosten woningontruiming</h1>
        <p className="mt-5 text-lg text-slate-600">
          Wat kost het om een huis leeg te halen? Dat hangt vooral af van hoeveel spullen er staan. Hieronder zie je de
          richtprijzen per woningtype, wat de prijs bepaalt en wat er in zit. Wil je weten wat het voor jouw woning kost?
          Maak een paar foto&apos;s en je ziet het binnen 1 minuut.
        </p>
        <Knop />

        <h2 className="mt-14 text-2xl font-bold">Richtprijzen per woningtype</h2>
        <p className="mt-3 text-slate-600">Alle bedragen zijn richtprijzen, inclusief btw, voor een woning met een gemiddelde inboedel.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Woningtype</th>
                <th className="px-4 py-3 font-semibold">Oppervlakte</th>
                <th className="px-4 py-3 font-semibold">Inboedel</th>
                <th className="px-4 py-3 text-right font-semibold">Richtprijs</th>
              </tr>
            </thead>
            <tbody>
              {KOSTEN.map((k) => (
                <tr key={k.woning} className="border-t border-slate-200">
                  <th scope="row" className="px-4 py-3 font-medium">{k.woning}</th>
                  <td className="px-4 py-3 whitespace-nowrap">{k.m2} m²</td>
                  <td className="px-4 py-3 whitespace-nowrap">{k.m3} m³</td>
                  <td className="px-4 py-3 text-right font-semibold whitespace-nowrap">{euro(k.prijs)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2 className="mt-14 text-2xl font-bold">Waar hangt de prijs van af?</h2>
        <p className="mt-3 text-slate-600">
          De hoeveelheid spullen (m³) bepaalt de prijs meer dan de grootte van de woning (m²). Een ruim huis met weinig
          spullen is snel leeg, een kleine woning die vol staat kost meer tijd. Verder spelen deze dingen mee:
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li><strong>Verdieping en lift.</strong> Alles via de trap naar beneden kost meer tijd dan met een lift.</li>
          <li><strong>Afstand tot de auto.</strong> Hoe verder we moeten lopen, hoe meer tijd het kost.</li>
          <li><strong>Hoeveelheid afval.</strong> Meer afval betekent meer ritten naar de afvoer.</li>
          <li><strong>Zolder, berging en tuin.</strong> Ook de ruimtes buiten de woonkamer tellen mee.</li>
        </ul>

        <h2 className="mt-14 text-2xl font-bold">Wat zit in de prijs?</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
          <li>Een team dat de woning leeghaalt, van groot meubilair tot kleine spullen</li>
          <li>Voorrijkosten en transport</li>
          <li>Afvoer van wat weg moet</li>
          <li>21% btw</li>
        </ul>

        <h2 className="mt-14 text-2xl font-bold">Zo zie je meteen je eigen prijs</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-slate-700">
          <li>Maak een paar foto&apos;s van de kamers die leeg moeten.</li>
          <li>Onze AI herkent de spullen en rekent het volume uit.</li>
          <li>Je ziet binnen 1 minuut je richtprijs, en je kunt direct boeken.</li>
        </ol>
        <p className="mt-4 text-slate-600">Je hoeft geen offerte af te wachten en er hoeft niemand langs te komen.</p>
        <Knop />

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Veelgestelde vragen over de kosten</h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {FAQ.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className="mt-10 text-slate-600">
          Liever bellen? <a className="font-semibold underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </p>
      </main>

      <footer>© Jouw Ontruimbedrijf</footer>
    </>
  );
}
