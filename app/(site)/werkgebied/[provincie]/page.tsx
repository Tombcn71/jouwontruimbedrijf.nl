import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROVINCIES, provincieBySlug, provincieSlug, stedenIn } from "../../steden";
import { SiteFooter, SiteHeader, Knop } from "../../chrome";
import { Breadcrumbs } from "../../breadcrumbs";
import { wijkenMetPagina } from "../../wijk-logica";
import { CBS } from "../../cbs-data";
import { JsonLd, BEDRIJF_LD } from "../../json-ld";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROVINCIES.filter((p) => stedenIn(p).length).map((p) => ({ provincie: provincieSlug(p) }));
}

export async function generateMetadata({ params }: { params: Promise<{ provincie: string }> }): Promise<Metadata> {
  const p = provincieBySlug((await params).provincie);
  if (!p) return {};
  return {
    title: `Woningontruiming in ${p}: steden, wijken en kosten`,
    description: `Woning ontruimen in ${p}? Bekijk de steden en wijken waar we werken, met de richtprijzen en woningcijfers per stad.`,
    alternates: { canonical: `/werkgebied/${provincieSlug(p)}` },
  };
}

export default async function ProvinciePagina({ params }: { params: Promise<{ provincie: string }> }) {
  const p = provincieBySlug((await params).provincie);
  if (!p) notFound();
  const steden = stedenIn(p);
  if (!steden.length) notFound();
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: "Werkgebied", href: "/werkgebied" }, { naam: p, href: `/werkgebied/${provincieSlug(p)}` }]} />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Woningontruiming in {p}</h1>
        <p className="mt-5 text-lg text-slate-600">
          In {p} halen we woningen leeg in {steden.length} steden. Maak een paar foto&apos;s van de kamers die leeg moeten, zie binnen 1 minuut je richtprijs en boek direct. Kies hieronder je stad voor de woningcijfers en de wijken.
        </p>
        <Knop />
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left text-[15px]">
            <caption className="sr-only">Steden in {p}</caption>
            <thead className="bg-slate-50 text-slate-600">
              <tr><th className="px-4 py-3">Stad</th><th className="px-4 py-3 text-right">Flats en appartementen</th><th className="px-4 py-3 text-right">Wijken</th></tr>
            </thead>
            <tbody>
              {steden.map((s) => (
                <tr key={s.slug} className="border-t border-slate-200">
                  <th scope="row" className="px-4 py-3 font-medium"><a className="underline" href={`/woningontruiming/${s.slug}`}>{s.naam}</a></th>
                  <td className="px-4 py-3 text-right">{CBS[s.slug]?.type.totaal && CBS[s.slug].type.meergezins ? `${Math.round((CBS[s.slug].type.meergezins!.aantal / CBS[s.slug].type.totaal!.aantal) * 100)}%` : "–"}</td>
                  <td className="px-4 py-3 text-right">{wijkenMetPagina(s.slug).length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-slate-500">Aandeel van alle woningen. Bron: CBS, Woningvoorraad, peildatum 1 januari 2026.</p>
      </main>
      <SiteFooter />
    </>
  );
}
