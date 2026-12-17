import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { SITUATIES } from "./situaties";
import { PROVINCIES, STEDEN } from "./steden";
import { WerkgebiedMenu } from "./werkgebied-menu";

export const WIDGET = process.env.NEXT_PUBLIC_COMPANY_ID ? `/widget/${process.env.NEXT_PUBLIC_COMPANY_ID}?popup` : "#";

export function SiteHeader() {
  return (
    <header>
      <a className="logo" href="/">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
        <span>Jouw Ontruimbedrijf</span>
      </a>
      <div className="nav">
        <WerkgebiedMenu />
        <a className="link" href="/kosten-woningontruiming">Kosten</a>
        <a className="tel" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <nav aria-label="Onze diensten" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 18px", marginBottom: 10 }}>
        <a href="/kosten-woningontruiming">Kosten woningontruiming</a>
        {SITUATIES.map((s) => (
          <a key={s.slug} href={`/ontruimen/${s.slug}`}>{s.kort}</a>
        ))}
      </nav>
      <div style={{ maxWidth: 900, margin: "0 auto 12px", fontSize: 13 }}>
        {PROVINCIES.map((p) => {
          const lijst = STEDEN.filter((s) => s.provincie === p);
          if (!lijst.length) return null;
          return (
            <p key={p} style={{ margin: "4px 0" }}>
              <strong>{p}: </strong>
              {lijst.map((s, i) => (
                <span key={s.slug}>
                  {i > 0 && " · "}
                  <a href={`/woningontruiming/${s.slug}`}>{s.naam}</a>
                </span>
              ))}
            </p>
          );
        })}
      </div>
      © Jouw Ontruimbedrijf
    </footer>
  );
}

export function Knop() {
  return (
    <a className="knop" href={WIDGET}>
      <strong>Gratis AI-prijsindicatie</strong>
      <span>Gratis en vrijblijvend, zonder gedoe</span>
    </a>
  );
}
