import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROVINCIES, provincieBySlug, provincieSlug, stedenIn } from "../../steden";
import { SiteFooter, SiteHeader, Knop } from "../../chrome";
import { Breadcrumbs } from "../../breadcrumbs";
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
    description: `Woning ontruimen in ${p}? Bekijk de steden en wijken waar we werken, met de prijzen en woningcijfers per stad.`,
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
          In {p} halen we woningen leeg in {steden.length} steden. Maak een paar foto&apos;s van de kamers die leeg moeten, zie binnen 1 minuut je prijs en boek direct. Kies hieronder je stad voor de woningcijfers en de wijken.
        </p>
        <Knop />
        <ul className="tegels" style={{ marginTop: 40 }}>
          {steden.map((s) => (
            <li key={s.slug}>
                    <a className="block rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 font-semibold text-[#166534] no-underline transition hover:border-[#166534] hover:bg-[#dcfce7]" href={`/woningontruiming/${s.slug}`}><span className="sr-only">Woningontruiming </span>{s.naam}</a>
                  </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
