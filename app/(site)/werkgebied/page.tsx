import type { Metadata } from "next";
import { PROVINCIES, STEDEN, provincieSlug } from "../steden";
import { SiteFooter, SiteHeader, Knop } from "../chrome";
import { Breadcrumbs } from "../breadcrumbs";
import { wijkenMetPagina } from "../wijk-logica";
import { JsonLd, BEDRIJF_LD } from "../json-ld";

export const metadata: Metadata = {
  title: "Werkgebied: woningontruiming in jouw stad of wijk",
  description: "Bekijk in welke provincies, steden en wijken we woningen leeghalen. Kies je stad en zie meteen de richtprijzen en de woningcijfers.",
  alternates: { canonical: "/werkgebied" },
};

export default function Werkgebied() {
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: "Werkgebied", href: "/werkgebied" }]} />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Werkgebied</h1>
        <p className="mt-5 text-lg text-slate-600">
          Kies je provincie of stad. Overal maak je een paar foto&apos;s, zie je binnen 1 minuut je richtprijs en boek je direct.
        </p>
        <Knop />
        {PROVINCIES.map((p) => {
          const lijst = STEDEN.filter((s) => s.provincie === p);
          if (!lijst.length) return null;
          return (
            <section key={p} className="mt-12">
              <h2 className="text-2xl font-bold"><a href={`/werkgebied/${provincieSlug(p)}`} className="underline">{p}</a></h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {lijst.map((s) => (
                  <li key={s.slug}>
                    <a className="font-semibold underline" href={`/woningontruiming/${s.slug}`}>Woningontruiming {s.naam}</a>
                    <span className="text-sm text-slate-500"> · {wijkenMetPagina(s.slug).length} wijken</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
