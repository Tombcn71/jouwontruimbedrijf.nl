import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd, BEDRIJF_LD, faqLd } from "../../json-ld";
import { KOSTEN, euro } from "../../kosten-data";
import { SITUATIES, situatieBySlug } from "../../situaties";
import { Knop, SiteFooter, SiteHeader } from "../../chrome";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SITUATIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = situatieBySlug((await params).slug);
  if (!s) return {};
  const url = `/ontruimen/${s.slug}`;
  return { title: s.title, description: s.description, alternates: { canonical: url }, openGraph: { url, title: s.title, type: "article" } };
}

export default async function SituatiePagina({ params }: { params: Promise<{ slug: string }> }) {
  const s = situatieBySlug((await params).slug);
  if (!s) notFound();
  const rijen = s.woningen.map((i) => KOSTEN[i]);

  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={faqLd(s.faq)} />
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{s.h1}</h1>
        <p className="mt-5 text-lg text-slate-600">{s.intro}</p>
        <Knop />

        {s.secties.map((sec) => (
          <section key={sec.h2}>
            <h2 className="mt-12 text-2xl font-bold">{sec.h2}</h2>
            {sec.p && <p className="mt-3 text-slate-600">{sec.p}</p>}
            {sec.lijst && (
              <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700">
                {sec.lijst.map((l) => <li key={l}>{l}</li>)}
              </ul>
            )}
            {sec.h2 === "Wat kost het?" && (
              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-left text-[15px]">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Woningtype</th>
                      <th className="px-4 py-3 font-semibold">Inboedel</th>
                      <th className="px-4 py-3 text-right font-semibold">Richtprijs incl. btw</th>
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
            )}
            {sec.h2 === "Wat kost het?" && (
              <p className="mt-3 text-slate-600">
                Alle prijzen en wat erin zit staan op de pagina <a className="font-semibold underline" href="/kosten-woningontruiming">kosten woningontruiming</a>.
              </p>
            )}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Veelgestelde vragen</h2>
          <div className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {s.faq.map((f) => (
              <details key={f.q} className="px-5 py-4">
                <summary className="cursor-pointer font-semibold">{f.q}</summary>
                <p className="mt-2 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Knop />
        <p className="mt-8 text-slate-600">
          Liever bellen? <a className="font-semibold underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
