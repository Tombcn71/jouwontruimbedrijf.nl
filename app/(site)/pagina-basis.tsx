import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "./chrome";
import { Breadcrumbs } from "./breadcrumbs";
import { JsonLd, BEDRIJF_LD } from "./json-ld";
import { getSoleCompany } from "@/lib/companies";

/** Gegevens van het bedrijf uit het dashboard (Bedrijf). Ontbrekende velden worden weggelaten, nooit verzonnen. */
export async function bedrijfsGegevens() {
  try {
    const c = await getSoleCompany();
    const adres = c?.baseAddress ?? null;
    return {
      naam: "Jouw Ontruimbedrijf",
      kvk: c?.kvkNumber || null,
      btw: c?.vatNumber || null,
      adres: adres && c?.basePostcode ? adres : null,
    };
  } catch {
    return { naam: "Jouw Ontruimbedrijf", kvk: null, btw: null, adres: null };
  }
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
