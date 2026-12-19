import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./chrome";
import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd, BEDRIJF_LD } from "./json-ld";
import { BEDRIJF_ADRES, BEDRIJF_JURIDISCH, BEDRIJF_NIF } from "@/lib/site";

/** Gegevens van het bedrijf achter de website. */
export async function bedrijfsGegevens() {
  return { naam: "Jouw Ontruimbedrijf", juridisch: BEDRIJF_JURIDISCH, adres: BEDRIJF_ADRES, nif: BEDRIJF_NIF };
}

export function ProsePagina({ titel, crumb, href, intro, children }: { titel: string; crumb: string; href: string; intro?: string; children: ReactNode }) {
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: crumb, href }]} />
      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{titel}</h1>
        {intro && <p className="mt-5 text-lg text-slate-600">{intro}</p>}
        <div className="prose-pagina">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
