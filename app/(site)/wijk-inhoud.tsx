import type { Stad } from "./steden";
import type { Wijk } from "./wijken-data";
import { WIJKEN_BRON } from "./wijken-data";
import { pct65, stadGemiddelde, wijkAlineas, wijkenMetPagina } from "./wijk-logica";

function Dubbel({ label, wijk, stad, wijkNaam, stadNaam }: { label: string; wijk: number | null; stad: number | null; wijkNaam: string; stadNaam: string }) {
  if (wijk == null) return null;
  const balk = (v: number, kleur: string) => <div style={{ height: 14, width: `${Math.max(1, Math.min(100, v))}%`, background: kleur, borderRadius: 4 }} />;
  return (
    <div style={{ margin: "12px 0" }}>
      <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8, alignItems: "center", marginTop: 4 }}>
        {balk(wijk, "#166534")}
        <span style={{ fontSize: 13 }}>{wijkNaam}: {Math.round(wijk)}%</span>
        {stad != null && balk(stad, "#86efac")}
        {stad != null && <span style={{ fontSize: 13, color: "#475569" }}>heel {stadNaam}: {Math.round(stad)}%</span>}
      </div>
    </div>
  );
}

/** Cijfers en tekst voor één wijk, plus verwijzingen naar andere wijken. */
export function WijkInhoud({ stad, wijk, corporaties }: { stad: Stad; wijk: Wijk; corporaties?: string[] }) {
  const g = stadGemiddelde(stad.slug);
  const alinea = wijkAlineas(stad.naam, stad.slug, wijk, corporaties);
  const anderen = wijkenMetPagina(stad.slug).filter((w) => w.slug !== wijk.slug).slice(0, 14);
  const o65 = pct65(wijk);
  return (
    <>
      <section className="faq" aria-labelledby="wijk-kop">
        <h2 id="wijk-kop">De woningen in {wijk.naam}, {stad.naam}</h2>
        {alinea.map((t) => (
          <p key={t} style={{ marginTop: 12 }}>{t}</p>
        ))}
      </section>
      <section className="faq" aria-labelledby="wijk-grafiek">
        <h2 id="wijk-grafiek">{wijk.naam} vergeleken met heel {stad.naam}</h2>
        <div role="img" aria-label={`Vergelijking van ${wijk.naam} met ${stad.naam}`}>
          <Dubbel label="Meergezinswoningen (appartement of flat)" wijk={wijk.meergezins} stad={g.meergezins} wijkNaam={wijk.naam} stadNaam={stad.naam} />
          <Dubbel label="Huurwoningen" wijk={wijk.huur} stad={g.huur} wijkNaam={wijk.naam} stadNaam={stad.naam} />
          <Dubbel label="Woningen van een woningcorporatie" wijk={wijk.corporatie} stad={g.corporatie} wijkNaam={wijk.naam} stadNaam={stad.naam} />
          <Dubbel label="Inwoners van 65 jaar of ouder" wijk={o65} stad={g.ouder65} wijkNaam={wijk.naam} stadNaam={stad.naam} />
        </div>
        <details style={{ marginTop: 16 }}>
          <summary>Bekijk de cijfers als tabel</summary>
          <table style={{ width: "100%", marginTop: 10, fontSize: 14, borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", fontWeight: 600, paddingBottom: 6 }}>{wijk.naam}, {stad.naam}</caption>
            <thead><tr><th style={{ textAlign: "left" }}>Kenmerk</th><th style={{ textAlign: "right" }}>{wijk.naam}</th></tr></thead>
            <tbody>
              {[
                ["Meergezinswoningen", wijk.meergezins != null ? `${wijk.meergezins}%` : "–"],
                ["Eengezinswoningen", wijk.eengezins != null ? `${wijk.eengezins}%` : "–"],
                ["Koopwoningen", wijk.koop != null ? `${wijk.koop}%` : "–"],
                ["Huurwoningen", wijk.huur != null ? `${wijk.huur}%` : "–"],
                ["In bezit van een woningcorporatie", wijk.corporatie != null ? `${wijk.corporatie}%` : "–"],
                ["Inwoners van 65 jaar of ouder", o65 != null ? `${o65}%` : "–"],
              ].map(([k, v]) => (
                <tr key={k} style={{ borderTop: "1px solid #e2e8f0" }}><td>{k}</td><td style={{ textAlign: "right" }}>{v}</td></tr>
              ))}
            </tbody>
          </table>
        </details>
        <p style={{ marginTop: 14, fontSize: 13, color: "#64748b" }}>Bron: <a href={WIJKEN_BRON.url} rel="noopener">{WIJKEN_BRON.tekst}</a>.</p>
      </section>
      {anderen.length > 0 && (
        <section className="faq" aria-labelledby="andere-wijken">
          <h2 id="andere-wijken">Andere wijken in {stad.naam}</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
            {anderen.map((w) => (
              <a key={w.slug} href={`/woningontruiming/${stad.slug}/${w.slug}`} style={{ border: "1px solid #e2e8f0", borderRadius: 999, padding: "7px 14px", textDecoration: "none", color: "inherit", fontSize: 14 }}>{w.naam}</a>
            ))}
          </div>
          <p style={{ marginTop: 14 }}>Terug naar <a href={`/woningontruiming/${stad.slug}`}>woningontruiming in heel {stad.naam}</a>.</p>
        </section>
      )}
    </>
  );
}

/** Tabel met alle wijken van een stad en hun belangrijkste cijfers, op de stadspagina. */
export function WijkenTabel({ stad }: { stad: Stad }) {
  const wijken = wijkenMetPagina(stad.slug);
  if (!wijken.length) return null;
  return (
    <section className="faq" aria-labelledby="wijken-tabel">
      <h2 id="wijken-tabel">Alle wijken in {stad.naam} in cijfers</h2>
      <p style={{ marginTop: 12 }}>
        Per wijk zie je welk deel van de woningen flats of huurwoningen zijn en hoeveel inwoners 65 jaar of ouder zijn. Klik op een wijk voor de volledige cijfers.
      </p>
      <div style={{ overflowX: "auto", marginTop: 14 }}>
        <table style={{ width: "100%", fontSize: 14, borderCollapse: "collapse", minWidth: 420 }}>
          <caption style={{ textAlign: "left", fontWeight: 600, paddingBottom: 6 }}>Wijken in {stad.naam} (CBS, 2025)</caption>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              <th style={{ textAlign: "left", padding: "8px 6px" }}>Wijk</th>
              <th style={{ textAlign: "right" }}>Flats</th>
              <th style={{ textAlign: "right" }}>Huur</th>
              <th style={{ textAlign: "right" }}>65+</th>
            </tr>
          </thead>
          <tbody>
            {wijken.map((w) => (
              <tr key={w.slug} style={{ borderTop: "1px solid #e2e8f0" }}>
                <th scope="row" style={{ textAlign: "left", padding: "8px 6px", fontWeight: 500 }}><a href={`/woningontruiming/${stad.slug}/${w.slug}`} style={{ color: "#166534" }}>{w.naam}</a></th>
                <td style={{ textAlign: "right" }}>{w.meergezins != null ? `${w.meergezins}%` : "–"}</td>
                <td style={{ textAlign: "right" }}>{w.huur != null ? `${w.huur}%` : "–"}</td>
                <td style={{ textAlign: "right" }}>{pct65(w) != null ? `${pct65(w)}%` : "–"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ marginTop: 12, fontSize: 13, color: "#64748b" }}>Flats = meergezinswoningen. Bron: {" "}<a href="https://opendata.cbs.nl/#/CBS/nl/dataset/86165NED/table" rel="noopener">CBS, Kerncijfers wijken en buurten 2025</a>.</p>
    </section>
  );
}
