import { STEDEN, provincieSlug } from "./steden";
import { SITUATIES } from "./situaties";

export const DIENSTEN: { href: string; titel: string; sub: string }[] = [
  { href: "/kosten-woningontruiming", titel: "Kosten woningontruiming", sub: "Richtprijzen en wat de prijs bepaalt" },
  { href: "/ontruimen/na-overlijden", titel: "Huis ontruimen na overlijden", sub: "Stappen, kosten en wie wat regelt" },
  { href: "/ontruimen/senioren-verhuizing", titel: "Seniorenverhuizing", sub: "Woning leeghalen bij de overstap naar zorg" },
  { href: "/ontruimen/huurwoning-opleveren", titel: "Huurwoning opleveren", sub: "Leeg en bezemschoon terug naar de verhuurder" },
  { href: "/ontruimen/snel-ontruimen", titel: "Snel ontruimen", sub: "Haast? Zie meteen je prijs" },
  { href: "/ontruimen/vervuilde-woning", titel: "Vervuilde woning ontruimen", sub: "Zonder oordeel, met een duidelijke prijs" },
];
// Controle: elke situatiepagina staat in de lijst.
if (process.env.NODE_ENV !== "production") {
  for (const s of SITUATIES) if (!DIENSTEN.some((d) => d.href === `/ontruimen/${s.slug}`)) console.warn("Dienst ontbreekt in DIENSTEN:", s.slug);
}

const kaart: React.CSSProperties = { display: "block", border: "1px solid #e2e8f0", borderRadius: 14, padding: "14px 18px", textDecoration: "none", color: "inherit", background: "#fff" };

export function DienstenBlok({ plaats }: { plaats?: string }) {
  return (
    <section className="faq" aria-labelledby="diensten-kop">
      <h2 id="diensten-kop">Onze ontruimingsdiensten{plaats ? ` in ${plaats}` : ""}</h2>
      <div style={{ display: "grid", gap: 12, marginTop: 16, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        {DIENSTEN.map((d) => (
          <a key={d.href} href={d.href} style={kaart}>
            <strong style={{ display: "block" }}>{d.titel}</strong>
            <span style={{ fontSize: 14, color: "#64748b" }}>{d.sub}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function OokActiefBlok({ huidig }: { huidig?: string }) {
  const lijst = STEDEN.filter((s) => s.slug !== huidig);
  return (
    <section className="faq" aria-labelledby="actief-kop">
      <h2 id="actief-kop">Ook actief in</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}>
        {lijst.map((s) => (
          <a key={s.slug} href={`/woningontruiming/${s.slug}`} style={{ border: "1px solid #e2e8f0", borderRadius: 999, padding: "8px 16px", textDecoration: "none", color: "inherit", fontSize: 15 }}>
            Woningontruiming {s.naam}
          </a>
        ))}
      </div>
      <p style={{ marginTop: 14, fontSize: 14 }}>
        Bekijk ook het <a href="/werkgebied">hele werkgebied</a>
        {STEDEN.length ? "." : ""}
      </p>
    </section>
  );
}

export { provincieSlug };
