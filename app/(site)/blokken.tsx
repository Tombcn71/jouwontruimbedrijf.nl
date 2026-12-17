import { STEDEN, provincieSlug, type Stad } from "./steden";
import { WIJKEN } from "./wijken";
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

export const EXTRA_DIENSTEN = SITUATIES.filter((s) => s.groep === "extra").map((s) => ({
  href: `/ontruimen/${s.slug}`,
  titel: s.kort,
  sub: s.kaartSub ?? "",
}));

function Kaarten({ lijst }: { lijst: { href: string; titel: string; sub: string }[] }) {
  return (
    <div style={{ display: "grid", gap: 12, marginTop: 16, gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
      {lijst.map((d) => (
        <a key={d.href} href={d.href} style={kaart}>
          <strong style={{ display: "block" }}>{d.titel}</strong>
          <span style={{ fontSize: 14, color: "#64748b" }}>{d.sub}</span>
        </a>
      ))}
    </div>
  );
}

export function DienstenBlok({ plaats }: { plaats?: string }) {
  return (
    <section className="faq" aria-labelledby="diensten-kop">
      <h2 id="diensten-kop">Onze ontruimingsdiensten{plaats ? ` in ${plaats}` : ""}</h2>
      <Kaarten lijst={DIENSTEN} />
      {EXTRA_DIENSTEN.length > 0 && (
        <>
          <h3 style={{ marginTop: 40, fontSize: 22, fontWeight: 700, textAlign: "center" }}>Extra werkzaamheden</h3>
          <p style={{ marginTop: 6, fontSize: 15, color: "#64748b", textAlign: "center" }}>Kies ze erbij bij je prijsindicatie.</p>
          <Kaarten lijst={EXTRA_DIENSTEN} />
        </>
      )}
    </section>
  );
}

const BEKENDE_STEDEN = ["amsterdam", "rotterdam", "den-haag", "utrecht", "haarlem", "leiden"];

/** Steden in de buurt van een stad: eerst de aangewezen buren, aangevuld met steden uit dezelfde provincie. */
function buurSteden(huidig: string, max = 6) {
  const stad = STEDEN.find((s) => s.slug === huidig);
  if (!stad) return [];
  const lijst = stad.buren.map((b) => STEDEN.find((s) => s.slug === b)).filter((s): s is Stad => !!s);
  for (const s of STEDEN) {
    if (lijst.length >= max) break;
    if (s.provincie === stad.provincie && s.slug !== huidig && !lijst.includes(s)) lijst.push(s);
  }
  return lijst.slice(0, max);
}

export function OokActiefBlok({ huidig }: { huidig?: string }) {
  const stad = STEDEN.find((s) => s.slug === huidig);
  const lijst = huidig ? buurSteden(huidig) : BEKENDE_STEDEN.map((b) => STEDEN.find((s) => s.slug === b)).filter((s): s is Stad => !!s);
  return (
    <section className="faq" aria-labelledby="actief-kop">
      <h2 id="actief-kop">{stad ? `Ook actief in de buurt van ${stad.naam}` : "Ook actief in"}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 10, marginTop: 16 }}>
        {lijst.map((s) => (
          <a key={s.slug} href={`/woningontruiming/${s.slug}`} style={{ display: "block", textAlign: "center", border: "1px solid #e2e8f0", borderRadius: 999, padding: "9px 14px", textDecoration: "none", color: "inherit", fontSize: 15, whiteSpace: "nowrap" }}>
            Woningontruiming {s.naam}
          </a>
        ))}
      </div>
      <p style={{ marginTop: 16, fontSize: 15, textAlign: "center" }}>
        Bekijk <a href="/werkgebied" style={{ textDecoration: "underline" }}>alle steden en wijken</a>.
      </p>
    </section>
  );
}

export { provincieSlug };

/** Wijken van een stad als klikbare knoppen naar de wijkpagina's. */
/** Steden waar het CBS ook dorpen of voormalige gemeenten als "wijk" telt. Daar spreken we van "wijken en dorpen". */
const MET_DORPEN = new Set(["alphen-aan-den-rijn", "haarlemmermeer", "zaanstad", "woerden", "vijfheerenlanden", "alkmaar", "purmerend", "soest", "zeist", "hoorn", "den-helder"]);

export function plaatsTerm(stadSlug: string) {
  return MET_DORPEN.has(stadSlug)
    ? { meervoud: "wijken en dorpen", enkel: "wijk of dorp", jouw: "jouw wijk of dorp" }
    : { meervoud: "wijken", enkel: "wijk", jouw: "jouw wijk" };
}

/** Wijken (en dorpen) van een stad als klikbare knoppen naar de eigen pagina's. */
export function WijkKnoppen({ stad, huidig, uitleg }: { stad: Stad; huidig?: string; uitleg?: boolean }) {
  const lijst = (WIJKEN[stad.slug] ?? []).filter((w) => w.slug !== huidig);
  if (!lijst.length) return null;
  const t = plaatsTerm(stad.slug);
  const titel = uitleg ? `Woningontruiming in alle ${t.meervoud} van ${stad.naam}` : `Andere ${t.meervoud} in ${stad.naam}`;
  return (
    <section className="faq" aria-labelledby={`wijken-${stad.slug}`}>
      <h2 id={`wijken-${stad.slug}`}>{titel}</h2>
      {uitleg && <p style={{ marginTop: 12 }}>We halen woningen leeg in heel {stad.naam}, dus ook in {t.jouw}. Kies je {t.enkel}:</p>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 10, marginTop: 16 }}>
        {lijst.map((w) => (
          <a
            key={w.slug}
            href={`/woningontruiming/${stad.slug}/${w.slug}`}
            style={{ display: "block", textAlign: "center", border: "1px solid #bbf7d0", background: "#f0fdf4", color: "#14532d", borderRadius: 999, padding: "9px 14px", textDecoration: "none", fontSize: 15, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
          >
            {w.naam}
          </a>
        ))}
      </div>
      {uitleg && <p style={{ marginTop: 14 }}>Staat {t.jouw} er niet bij? Vul je adres in bij de aanvraag, dan zie je meteen of het kan.</p>}
    </section>
  );
}
