import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, BEDRIJF_LD, faqLd } from "../../json-ld";
import { KOSTEN, euro } from "../../kosten-data";
import { STEDEN, stadBySlug } from "../../steden";
import { SITUATIES } from "../../situaties";
import { Knop, SiteFooter, SiteHeader } from "../../chrome";
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return STEDEN.map((s) => ({ stad: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ stad: string }> }): Promise<Metadata> {
  const s = stadBySlug((await params).stad);
  if (!s) return {};
  const url = `/woningontruiming/${s.slug}`;
  const title = `Woningontruiming ${s.naam}: kosten en direct je prijs`;
  return {
    title,
    description: `Woning ontruimen in ${s.naam}? Maak een paar foto's en zie binnen 1 minuut je richtprijs. Richtprijzen per woningtype, bezemschoon opgeleverd.`,
    alternates: { canonical: url },
    openGraph: { url, title, type: "article" },
  };
}

export default async function StadPagina({ params }: { params: Promise<{ stad: string }> }) {
  const s = stadBySlug((await params).stad);
  if (!s) notFound();
  const rijen = [KOSTEN[1], KOSTEN[3], KOSTEN[4], KOSTEN[6]];
  const buren = s.buren.map((b) => stadBySlug(b)).filter((b): b is NonNullable<typeof b> => !!b);

  const faq = [
    {
      q: `Wat kost een woningontruiming in ${s.naam}?`,
      a: `Dat hangt af van de hoeveelheid spullen. Als richtprijs: een appartement rond ${euro(KOSTEN[3].prijs)}, een tussenwoning rond ${euro(KOSTEN[4].prijs)} en een vrijstaande woning rond ${euro(KOSTEN[6].prijs)}, inclusief btw. Met foto's zie je je eigen prijs binnen 1 minuut.`,
    },
    {
      q: `Moet er iemand langskomen om de woning in ${s.naam} te bekijken?`,
      a: "Nee. Je maakt een paar foto's, onze AI herkent de spullen en rekent een richtprijs uit. Je hoeft geen offerte af te wachten.",
    },
    {
      q: "Wordt de woning bezemschoon opgeleverd?",
      a: "Ja, een bezemschone oplevering zit in de prijs.",
    },
    {
      q: "Zit btw in de prijs?",
      a: "Ja, alle bedragen zijn inclusief 21% btw.",
    },
  ];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Woningontruiming ${s.naam}`,
    serviceType: "Woningontruiming",
    provider: { "@id": `${SITE_URL}/#bedrijf` },
    areaServed: { "@type": "City", name: s.naam },
    url: `${SITE_URL}/woningontruiming/${s.slug}`,
  };

  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={ld} />
      <JsonLd data={faqLd(faq)} />
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Woningontruiming in {s.naam}</h1>
        <p className="mt-5 text-lg text-slate-600">
          Een woning in {s.naam} leeg laten halen, {s.kenmerk}. Maak een paar foto&apos;s van de kamers, zie binnen 1 minuut je richtprijs en boek direct. Er hoeft niemand langs te komen en de woning wordt bezemschoon opgeleverd.
        </p>
        <Knop />

        <h2 className="mt-12 text-2xl font-bold">Ontruimen in {s.naam}</h2>
        <p className="mt-3 text-slate-600">{s.bijzonder}</p>

        <h2 className="mt-12 text-2xl font-bold">Waar we werken in {s.naam}</h2>
        <p className="mt-3 text-slate-600">
          Onder andere in {s.wijken.slice(0, -1).join(", ")} en {s.wijken[s.wijken.length - 1]}.
          {s.corporaties && (
            <> Ook voor huurwoningen van corporaties zoals {s.corporaties.join(" en ")} halen we de woning leeg, zodat je hem leeg kunt opleveren.</>
          )}
        </p>

        <h2 className="mt-12 text-2xl font-bold">Wat kost het in {s.naam}?</h2>
        <p className="mt-3 text-slate-600">Richtprijzen, inclusief btw, voor een woning met een gemiddelde inboedel.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Woningtype</th>
                <th className="px-4 py-3 font-semibold">Inboedel</th>
                <th className="px-4 py-3 text-right font-semibold">Richtprijs</th>
              </tr>
            </thead>
            <tbody>
              {rijen.map((k) => (
                <tr key={k.woning} className="border-t border-slate-200">
                  <th scope="row" className="px-4 py-3 font-medium">{k.woning}</th>
                  <td className="px-4 py-3 whitespace-nowrap">{k.m3} m³</td>
                  <td className="px-4 py-3 text-right font-semibold whitespace-nowrap">{euro(k.prijs)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-slate-600">
          Meer over wat de prijs bepaalt: <a className="font-semibold underline" href="/kosten-woningontruiming">kosten woningontruiming</a>.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Voor elke situatie</h2>
        <ul className="mt-3 list-disc space-y-1 pl-6 text-slate-700">
          {SITUATIES.map((x) => (
            <li key={x.slug}><a className="underline" href={`/ontruimen/${x.slug}`}>{x.kort}</a></li>
          ))}
        </ul>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Veelgestelde vragen over ontruimen in {s.naam}</h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {faq.map((f) => (
              <details key={f.q} className="px-5 py-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {buren.length > 0 && (
          <p className="mt-10 text-slate-600">
            Ook in de buurt:{" "}
            {buren.map((b, i) => (
              <span key={b.slug}>
                {i > 0 && ", "}
                <a className="font-semibold underline" href={`/woningontruiming/${b.slug}`}>{b.naam}</a>
              </span>
            ))}
            .
          </p>
        )}
        <Knop />
        <p className="mt-8 text-slate-600">
          Liever bellen? <a className="font-semibold underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
