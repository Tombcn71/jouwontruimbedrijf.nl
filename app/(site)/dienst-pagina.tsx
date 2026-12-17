import type { Situatie } from "./situaties";
import { JsonLd, BEDRIJF_LD, faqLd } from "./json-ld";
import { Knop, SiteFooter, SiteHeader } from "./chrome";
import { Breadcrumbs } from "./breadcrumbs";
import { DienstenBlok, OokActiefBlok } from "./blokken";
import { PrijsBlok } from "./prijs-blok";
import { Stappen } from "./stappen";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

/** Een dienstenpagina met een gewone, korte kop: kop, uitleg en knop, daarna de inhoud. */
export function DienstPagina({ s }: { s: Situatie }) {
  const kop = s.h1Exact ? s.h1 : `${s.h1}?`;
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={faqLd(s.faq)} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: s.kort, href: `/ontruimen/${s.slug}` }]} />

      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{kop}</h1>
        <p className="mt-5 text-lg text-slate-600">{s.intro}</p>
        <Knop />
        <p className="mt-4 text-slate-600">
          Liever meteen bellen? <a className="font-semibold underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </p>
      </main>

      {s.secties.map((sec) => (
        <div key={sec.h2}>
          <section className="faq">
            <h2>{sec.h2}</h2>
            {sec.p && <p style={{ marginTop: 12 }}>{sec.p}</p>}
            {sec.lijst &&
              (sec.genummerd ? (
                <ol style={{ marginTop: 14, paddingLeft: 0, listStyle: "none", display: "grid", gap: 14 }}>
                  {sec.lijst.map((l, i) => {
                    const punt = l.indexOf(". ");
                    return (
                      <li key={l} style={{ display: "grid", gridTemplateColumns: "34px 1fr", gap: 12, alignItems: "start" }}>
                        <span style={{ width: 34, height: 34, borderRadius: 999, background: "#166534", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{i + 1}</span>
                        <span><strong>{l.slice(0, punt + 1)}</strong> {l.slice(punt + 2)}</span>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 8 }}>
                  {sec.lijst.map((l) => {
                    const punt = l.indexOf(". ");
                    return punt > 0 && punt < 48 ? (
                      <li key={l}><strong>{l.slice(0, punt + 1)}</strong> {l.slice(punt + 2)}</li>
                    ) : (
                      <li key={l}>{l}</li>
                    );
                  })}
                </ul>
              ))}
          </section>
          {sec.h2 === "Wat kost het?" && <PrijsBlok />}
        </div>
      ))}

      {s.bronnen && (
        <section className="faq">
          <h2>Bronnen</h2>
          <p style={{ marginTop: 12 }}>Dit is algemene informatie en geen juridisch advies. Voor jouw situatie kun je terecht bij een notaris of het Juridisch Loket. Bronnen:</p>
          <ul style={{ marginTop: 10, paddingLeft: 20, display: "grid", gap: 6 }}>
            {s.bronnen.map((b) => (
              <li key={b.url}><a href={b.url} rel="noopener" style={{ textDecoration: "underline" }}>{b.naam}</a></li>
            ))}
          </ul>
        </section>
      )}

      <Stappen />

      <section className="faq" id="faq">
        <h2>Veelgestelde vragen</h2>
        {s.faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <main className="mx-auto max-w-3xl px-5 pb-6">
        <Knop />
      </main>

      <DienstenBlok />
      <OokActiefBlok />
      <SiteFooter />
    </>
  );
}
