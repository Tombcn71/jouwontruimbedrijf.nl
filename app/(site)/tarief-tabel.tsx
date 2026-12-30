import type { Situatie } from "./situaties";

/** Prijstabel voor een extra werkzaamheid. */
export function TariefTabel({ tarief }: { tarief: NonNullable<Situatie["tarief"]> }) {
  return (
    <section data-nosnippet="" className="faq" aria-label={tarief.titel} style={{ marginTop: -36, paddingBottom: 28 }}>
      <div style={{ border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden" }}>
        <table style={{ width: "100%", fontSize: 15, borderCollapse: "collapse" }}>
          <caption style={{ textAlign: "left", fontWeight: 700, padding: "14px 18px", background: "#f0fdf4", color: "#14532d" }}>{tarief.titel}</caption>
          <tbody>
            {tarief.rijen.map((r) => (
              <tr key={r.label} style={{ borderTop: "1px solid #e2e8f0" }}>
                <th scope="row" style={{ textAlign: "left", padding: "12px 18px", fontWeight: 500 }}>{r.label}</th>
                <td style={{ textAlign: "right", padding: "12px 18px", fontWeight: 700, whiteSpace: "nowrap" }}>{r.prijs}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {tarief.noot && <p style={{ marginTop: 10, fontSize: 13, color: "#64748b" }}>{tarief.noot}</p>}
      {tarief.voorbeelden && (
        <div style={{ border: "1px solid #bbf7d0", borderRadius: 14, overflow: "hidden", marginTop: 18 }}>
          <table style={{ width: "100%", fontSize: 15, borderCollapse: "collapse" }}>
            <caption style={{ textAlign: "left", fontWeight: 700, padding: "14px 18px", background: "#f0fdf4", color: "#14532d" }}>Zo kan het eruitzien</caption>
            <tbody>
              {tarief.voorbeelden.map((r) => (
                <tr key={r.label} style={{ borderTop: "1px solid #e2e8f0" }}>
                  <th scope="row" style={{ textAlign: "left", padding: "12px 18px", fontWeight: 500 }}>{r.label}</th>
                  <td style={{ textAlign: "right", padding: "12px 18px", fontWeight: 700, whiteSpace: "nowrap" }}>{r.prijs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
