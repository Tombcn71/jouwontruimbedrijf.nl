import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { DIENSTEN, EXTRA_DIENSTEN } from "./blokken";
import { PROVINCIES, STEDEN, provincieSlug } from "./steden";
import { SiteNavBlok } from "./site-nav-data";

export const WIDGET = process.env.NEXT_PUBLIC_COMPANY_ID ? `/widget/${process.env.NEXT_PUBLIC_COMPANY_ID}?popup` : "#";

export function SiteHeader() {
  return (
    <header>
      <a className="logo" href="/">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
        <span>Jouw Ontruimbedrijf</span>
      </a>
      <SiteNavBlok />
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="voet">
      <div className="voet-grid">
        <div className="voet-merk">
          <a className="voet-logo" href="/">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
            Jouw Ontruimbedrijf
          </a>
          <p>Woningontruiming met een AI-prijsindicatie. Een paar foto&apos;s, meteen je prijs, en je boekt direct.</p>
          <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>

        <nav aria-label="Diensten">
          <h3>Diensten</h3>
          {DIENSTEN.map((d) => (
            <a key={d.href} href={d.href}>{d.titel}</a>
          ))}
          <h3 style={{ marginTop: 18 }}>Extra werkzaamheden</h3>
          {EXTRA_DIENSTEN.map((d) => (
            <a key={d.href} href={d.href}>{d.titel}</a>
          ))}
        </nav>

        {PROVINCIES.map((p) => {
          const lijst = STEDEN.filter((st) => st.provincie === p);
          if (!lijst.length) return null;
          return (
            <nav key={p} aria-label={`Woningontruiming in ${p}`}>
              <h3><a href={`/werkgebied/${provincieSlug(p)}`}>{p}</a></h3>
              {lijst.map((st) => (
                <a key={st.slug} href={`/woningontruiming/${st.slug}`}>{st.naam}</a>
              ))}
            </nav>
          );
        })}
      </div>
      <div className="voet-onder">
        <span>© Jouw Ontruimbedrijf · <a href="/privacyverklaring">Privacyverklaring</a> · <a href="/algemene-voorwaarden">Algemene voorwaarden</a></span>
        <span style={{ display: "inline-flex", flexWrap: "wrap", gap: "6px 20px" }}><a href="/kosten-woningontruiming">Kosten woningontruiming</a><a href="/werkwijze">Onze werkwijze</a><a href="/werkgebied">Alle steden en wijken</a><a href="/over-ons">Over ons</a><a href="/contact">Contact</a></span>
      </div>
    </footer>
  );
}

export function Knop({ href = WIDGET }: { href?: string }) {
  return (
    <a className="knop glans" href={href}>
      <strong><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>Gratis AI-prijsindicatie</strong>
      <span>In 5 minuten geregeld, zonder gedoe</span>
    </a>
  );
}
