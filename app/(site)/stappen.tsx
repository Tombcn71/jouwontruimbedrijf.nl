export const STAPPEN = [
  { naam: "Maak foto's", tekst: "Maak een paar foto's van elke kamer die leeg moet, ook van de zolder, de berging en de schuur." },
  { naam: "Zie je prijs", tekst: "Onze AI herkent de spullen, rekent het volume uit en toont binnen 1 minuut je prijs." },
  { naam: "Boek een datum", tekst: "Past de prijs bij je, dan kies je direct een datum en ontvang je een bevestiging per mail." },
  { naam: "Wij halen alles weg", tekst: "Op de afgesproken dag halen we de woning leeg en voeren we af wat weg moet." },
  { naam: "Bezemschone oplevering", tekst: "We leveren de woning bezemschoon op, klaar voor de verhuurder, koper of nieuwe bewoner." },
];

export function Stappen({ naam }: { naam?: string }) {
  return (
    <section className="faq" aria-labelledby="stappen-kop">
      <h2 id="stappen-kop">Zo verloopt een ontruiming{naam ? ` in ${naam}` : ""}</h2>
      <ol style={{ marginTop: 14, paddingLeft: 0, listStyle: "none", display: "grid", gap: 12 }}>
        {STAPPEN.map((s, i) => (
          <li key={s.naam} style={{ display: "grid", gridTemplateColumns: "34px 1fr", gap: 12, alignItems: "start" }}>
            <span style={{ width: 34, height: 34, borderRadius: 999, background: "#166534", color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>{i + 1}</span>
            <span><strong>{s.naam}.</strong> {s.tekst}</span>
          </li>
        ))}
      </ol>
      <p style={{ marginTop: 16 }}>
        Meer weten? Lees onze <a href="/werkwijze" style={{ textDecoration: "underline", fontWeight: 600 }}>werkwijze</a>.
      </p>
    </section>
  );
}
