import { CBS, CBS_BRON } from "./cbs-data";

const nl = (n: number) => n.toLocaleString("nl-NL");
const pct = (d: number, t: number) => (t ? Math.round((d / t) * 100) : 0);

const TYPE_RIJEN: { key: "meergezins" | "tussen" | "hoek" | "twee-onder-een-kap" | "vrijstaand"; label: string }[] = [
  { key: "meergezins", label: "Appartement of flat" },
  { key: "tussen", label: "Tussenwoning" },
  { key: "hoek", label: "Hoekwoning" },
  { key: "twee-onder-een-kap", label: "Twee-onder-een-kap" },
  { key: "vrijstaand", label: "Vrijstaand" },
];

function Staaf({ label, waarde, max, tekst }: { label: string; waarde: number; max: number; tekst: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(110px,150px) 1fr", gap: 10, alignItems: "center", margin: "6px 0" }}>
      <span style={{ fontSize: 14 }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div style={{ height: 18, width: `${Math.max(2, (waarde / max) * 100)}%`, background: "#166534", borderRadius: 4 }} />
        <span style={{ fontSize: 13, color: "#475569", whiteSpace: "nowrap" }}>{tekst}</span>
      </div>
    </div>
  );
}

/** Woningcijfers van het CBS voor één stad: tekst, twee grafieken, eigendom en een tabel met dezelfde cijfers. */
export function StadCijfers({ slug, naam }: { slug: string; naam: string }) {
  const c = CBS[slug];
  const totaal = c?.type.totaal?.aantal;
  if (!c || !totaal) return null;

  const meer = c.type.meergezins?.aantal ?? 0;
  const eenpct = pct(c.type.eengezins?.aantal ?? 0, totaal);
  const meerpct = pct(meer, totaal);
  const m2 = c.type.totaal?.m2;
  const typeRijen = TYPE_RIJEN.map((r) => ({ ...r, aantal: c.type[r.key]?.aantal ?? 0 }));
  const maxType = Math.max(...typeRijen.map((r) => r.aantal));

  const bj = Object.entries(c.bouwjaar);
  const bjMax = Math.max(...bj.map(([, v]) => v));
  const bjTop = [...bj].sort((a, b) => b[1] - a[1])[0];
  const eigen = c.eigendom;
  const huur = (eigen.corporatie ?? 0) + (eigen["overige verhuurders"] ?? 0);
  const delen = [
    { label: "Koop", v: eigen.koop ?? 0, kleur: "#166534" },
    { label: "Corporatie", v: eigen.corporatie ?? 0, kleur: "#4ade80" },
    { label: "Overige verhuurders", v: eigen["overige verhuurders"] ?? 0, kleur: "#bbf7d0" },
  ];

  return (
    <section className="faq" aria-labelledby="cijfers-kop">
      <h2 id="cijfers-kop">De woningen in {naam} in cijfers</h2>
      <p style={{ marginTop: 12 }}>
        In {naam} is {meerpct}% van de woningen een appartement of flat (meergezinswoning) en {eenpct}% een eengezinswoning.
        {m2 ? ` De gemiddelde woning is ${m2} m² groot.` : ""} Dat zegt veel over een ontruiming: in een flat bepalen de verdieping en de lift hoeveel tijd het kost, in een eengezinswoning spelen de zolder, de berging en de tuin een rol.
      </p>

      <h3 style={{ marginTop: 22, fontSize: 17, fontWeight: 700 }}>Woningen in {naam} naar type</h3>
      <div role="img" aria-label={`Staafdiagram: woningen in ${naam} naar type`}>
        {typeRijen.map((r) => (
          <Staaf key={r.key} label={r.label} waarde={r.aantal} max={maxType} tekst={`${pct(r.aantal, totaal)}%`} />
        ))}
      </div>

      <h3 style={{ marginTop: 26, fontSize: 17, fontWeight: 700 }}>Wanneer zijn de woningen in {naam} gebouwd?</h3>
      <p style={{ marginTop: 6 }}>
        De meeste woningen ({pct(bjTop[1], totaal)}%) zijn gebouwd in de periode {bjTop[0]}. Hoe ouder de woning, hoe vaker er smalle trappen en kleine ingangen zijn.
      </p>
      <div role="img" aria-label={`Kolomdiagram: woningen in ${naam} naar bouwperiode`} style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 150, marginTop: 12 }}>
        {bj.map(([label, v]) => (
          <div key={label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: "100%" }}>
            <span style={{ fontSize: 10, color: "#475569" }}>{pct(v, totaal)}%</span>
            <div style={{ width: "100%", height: `${Math.max(2, (v / bjMax) * 100)}%`, background: "#166534", borderRadius: "4px 4px 0 0" }} />
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
        {bj.map(([label]) => (
          <span key={label} style={{ flex: 1, fontSize: 9.5, textAlign: "center", color: "#475569", lineHeight: 1.1 }}>{label.replace("-", "–")}</span>
        ))}
      </div>

      <h3 style={{ marginTop: 26, fontSize: 17, fontWeight: 700 }}>Koop en huur in {naam}</h3>
      <p style={{ marginTop: 6 }}>
        {pct(eigen.koop ?? 0, totaal)}% van de woningen is een koopwoning en {pct(huur, totaal)}% is een huurwoning. Bij een huurwoning moet je de woning leeg opleveren aan de verhuurder, en dat is een vaste reden voor een ontruiming.
      </p>
      <div role="img" aria-label={`Verdeling koop en huur in ${naam}`} style={{ display: "flex", height: 22, borderRadius: 6, overflow: "hidden", marginTop: 10 }}>
        {delen.map((d) => (
          <div key={d.label} title={`${d.label}: ${pct(d.v, totaal)}%`} style={{ width: `${(d.v / totaal) * 100}%`, background: d.kleur }} />
        ))}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", marginTop: 8, fontSize: 13, color: "#475569" }}>
        {delen.map((d) => (
          <span key={d.label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <i style={{ width: 11, height: 11, background: d.kleur, borderRadius: 3, display: "inline-block" }} />
            {d.label} {pct(d.v, totaal)}%
          </span>
        ))}
      </div>

      <details style={{ marginTop: 18 }}>
        <summary>Bekijk de cijfers als tabel</summary>
        <table style={{ width: "100%", marginTop: 10, fontSize: 14, borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", fontWeight: 600, paddingBottom: 6 }}>Woningvoorraad {naam}</caption>
          <thead>
            <tr><th style={{ textAlign: "left" }}>Kenmerk</th><th style={{ textAlign: "right" }}>Aandeel van de woningen</th></tr>
          </thead>
          <tbody>
            {typeRijen.map((r) => (
              <tr key={r.key} style={{ borderTop: "1px solid #e2e8f0" }}><td>{r.label}</td><td style={{ textAlign: "right" }}>{pct(r.aantal, totaal)}%</td></tr>
            ))}
            {bj.map(([label, v]) => (
              <tr key={label} style={{ borderTop: "1px solid #e2e8f0" }}><td>Gebouwd {label.replace("-", " tot ")}</td><td style={{ textAlign: "right" }}>{pct(v, totaal)}%</td></tr>
            ))}
            {delen.map((d) => (
              <tr key={d.label} style={{ borderTop: "1px solid #e2e8f0" }}><td>{d.label}</td><td style={{ textAlign: "right" }}>{pct(d.v, totaal)}%</td></tr>
            ))}
            <tr style={{ borderTop: "1px solid #e2e8f0", fontWeight: 600 }}><td>Totaal woningen</td><td style={{ textAlign: "right" }}>100%</td></tr>
          </tbody>
        </table>
      </details>
      <p style={{ marginTop: 14, fontSize: 13, color: "#64748b" }}>
        Bron: <a href={CBS_BRON.url} rel="noopener">{CBS_BRON.tekst}</a>.
      </p>
    </section>
  );
}
