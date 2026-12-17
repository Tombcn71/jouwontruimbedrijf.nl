import { TextSlider } from "./text-slider";
import { AiPrijzen } from "./ai-prijzen";
import { SiteFooter } from "./chrome";
import { WerkgebiedMenu } from "./werkgebied-menu";
import { JsonLd, BEDRIJF_LD, faqLd } from "./json-ld";
import { KOSTEN, euro } from "./kosten-data";
import { provincieSlug, type Stad } from "./steden";
import { Breadcrumbs } from "./breadcrumbs";
import { DienstenBlok, OokActiefBlok, WijkKnoppen } from "./blokken";
import { WIJKEN, type WijkLink } from "./wijken";
import { PlaatsZoekerBlok } from "./plaats-zoeker-data";
import { wijkTekst } from "./wijk-tekst";
import type { ReactNode } from "react";
import type { Situatie } from "./situaties";
import { KOSTEN as KOSTEN_RIJEN } from "./kosten-data";
import { TEKSTEN } from "./steden-teksten";
import { PrijsBlok } from "./prijs-blok";
import { Stappen } from "./stappen";
import { TariefTabel } from "./tarief-tabel";
import { stadLd } from "./stad-ld";

// De widget draait op dit domein zelf (zie /widget). Zonder bedrijf-id blijft de knop een anker.
// Prijssectie met ChatGPT/Gemini: nu DUMMY-gegevens. Pas op true zetten als de echte antwoorden erin staan (ai-prijzen-data.ts).
const TOON_AI_PRIJZEN = false;

const WIDGET = process.env.NEXT_PUBLIC_COMPANY_ID ? `/widget/${process.env.NEXT_PUBLIC_COMPANY_ID}?popup` : "#";

const FAQ = [
  { q: "Hoe werkt de AI-prijsindicatie?", a: "Je maakt een paar foto's van de kamers die leeg moeten. Onze AI herkent de spullen en rekent binnen 1 minuut een prijs voor je uit." },
  { q: "Kost de prijsindicatie iets?", a: "Nee, de prijsindicatie is gratis en vrijblijvend." },
  { q: "Waar hangt de prijs van af?", a: "Vooral van hoeveel spullen er staan. Ook de verdieping en de bereikbaarheid van de woning spelen mee. Met je foto's zie je daar direct een prijs voor." },
  { q: "Kan ik dit ook regelen na een overlijden?", a: "Ja. We gaan er respectvol en discreet mee om, en je hoeft er niet veel voor te doen. Maak foto's en je ziet wat het ongeveer kost." },
  { q: "Kan ik ook gewoon bellen?", a: "Ja, dat kan altijd: 06 84 16 82 27." },
  { q: "Wat kost een woningontruiming?", a: `Dat hangt af van de hoeveelheid spullen. Bij ons kost een ontruiming ${euro(KOSTEN[0].prijs)} voor een zorgkamer, ${euro(KOSTEN[3].prijs)} voor een appartement, ${euro(KOSTEN[4].prijs)} voor een tussenwoning en ${euro(KOSTEN[6].prijs)} voor een vrijstaande woning, inclusief btw en afvoer. Met foto's zie je je eigen prijs.` },
  { q: "Wordt de woning bezemschoon opgeleverd?", a: "Ja, een bezemschone oplevering zit in de prijs." },
  { q: "Kunnen jullie ook de vloer verwijderen, behang eraf halen of gaatjes stoppen?", a: "Ja. Vloer verwijderen, behang verwijderen, gaatjes stoppen, schilderwerk en gordijnen verwijderen kies je als extra bij je prijsindicatie. Je ziet de prijs per onderdeel." },
  { q: "In welke provincies werken jullie?", a: "In Zuid-Holland, Noord-Holland en Utrecht. Typ je stad, wijk of dorp bij 'Zoek uw plaats', of vul je adres in bij de aanvraag." },
  { q: "Moet ik zelf aanwezig zijn bij de ontruiming?", a: "Dat spreken we af bij de boeking. Veel mensen komen bij de start of bij de oplevering, maar het hoeft niet." },
  { q: "Wat doe ik met spullen die ik wil bewaren?", a: "Zet die vooraf apart. Wij nemen alleen weg wat jij aangeeft." },
];

/** Een dienstenpagina in dezelfde vorm als de homepage: eigen kop, eigen tekst en eigen veelgestelde vragen. */
export type Dienst = {
  h1: string;
  h1Exact?: boolean;
  sub?: [string, string];
  crumb: { naam: string; href: string };
  faq: { q: string; a: string }[];
  ld?: Record<string, unknown>[];
  /** Eigen inhoud; bij een situatiepagina wordt die uit `situatie` opgebouwd. */
  situatie?: Situatie;
  kinderen?: ReactNode;
};

export function HomeView({ stad, wijk, dienst }: { stad?: Stad; wijk?: WijkLink; dienst?: Dienst }) {
  const tekst = stad ? TEKSTEN[stad.slug] : undefined;
  const faq = dienst
    ? [...dienst.faq, ...FAQ.filter((f) => !dienst.faq.some((d) => d.q === f.q))]
    : stad && wijk
      ? [...wijkTekst(stad.naam, wijk).faq, ...FAQ]
      : stad
        ? [
          {
            q: `Wat kost een woningontruiming in ${stad.naam}?`,
            a: `Dat hangt af van de hoeveelheid spullen. Bij ons kost een appartement ${euro(KOSTEN[3].prijs)}, een tussenwoning ${euro(KOSTEN[4].prijs)} en een vrijstaande woning ${euro(KOSTEN[6].prijs)}, inclusief btw en bezemschoon opgeleverd. Met foto's zie je je eigen prijs binnen 1 minuut.`,
          },
          ...(tekst?.faq ?? []),
          ...FAQ,
        ].filter((f, i, a) => a.findIndex((x) => x.q === f.q) === i)
      : FAQ;
  return (
    <>
<JsonLd data={BEDRIJF_LD} />
<JsonLd data={faqLd(faq)} />
{dienst?.ld?.map((d, i) => <JsonLd key={`d${i}`} data={d} />)}
{stad && stadLd(stad).map((d, i) => <JsonLd key={i} data={d} />)}
<header>
  <a className="logo" href="/"><svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg><span>Jouw Ontruimbedrijf</span></a>
  <div className="nav">
    {TOON_AI_PRIJZEN && <a className="link" href="#prijzen">Prijzen</a>}
    <WerkgebiedMenu />
    <a className="link" href="/werkwijze">Werkwijze</a>
    <a className="link" href="#faq">FAQ</a>
    <a className="tel" href="tel:+31684168227"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>06 84 16 82 27</a>
  </div>
</header>
{dienst && <Breadcrumbs items={[dienst.crumb]} />}
{stad && (
  <Breadcrumbs
    items={[
      { naam: stad.provincie, href: `/werkgebied/${provincieSlug(stad.provincie)}` },
      { naam: stad.naam, href: `/woningontruiming/${stad.slug}` },
      ...(wijk ? [{ naam: wijk.naam, href: `/woningontruiming/${stad.slug}/${wijk.slug}` }] : []),
    ]}
  />
)}

<main>
  <div className="hero">
    <div>
      <h1 className={!stad && !dienst ? "h1-home" : undefined}>{dienst ? (dienst.h1Exact ? dienst.h1 : `${dienst.h1}?`) : stad && wijk ? `Woningontruiming ${wijk.naam}, ${stad.naam}` : stad ? `Woningontruiming ${stad.naam}` : "Woning leeghalen na verhuizing of overlijden?"}{!stad && !dienst && <><br />Wij regelen het voor je.</>}</h1>
      <p className="sub">{dienst?.sub ? <>{dienst.sub[0]}{" "}<br />{dienst.sub[1]}</> : <>Niet wachten op offertes, geen huisbezoek meer nodig.{" "}<br />Een paar foto&apos;s, meteen je prijs, en je boekt direct.</>}</p>
      <a className="knop glans" href={WIDGET}>
        <strong><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>Gratis AI-prijsindicatie</strong>
        <span>In 5 minuten geregeld, zonder gedoe</span>
      </a>
      <p className="liever" id="bellen">Liever meteen bellen? <a href="tel:+31684168227">06 84 16 82 27</a></p>
    </div>
    <div className="foto" role="img" aria-label="Een lege, ontruimde woonkamer"></div>
  </div>

  <section className="mx-auto max-w-4xl px-5 pt-12 pb-4">
    <TextSlider
      slides={[
        { top: "Maak een paar foto's;", accent: "de AI analyseert je inboedel en berekent meteen je prijs." },
        { top: "Wij regelen het voor je,", accent: "van leeghalen tot bezemschoon opleveren." },
        { top: "Respectvol en discreet,", accent: "met een duidelijke prijs vooraf, zonder verrassingen achteraf." },
      ]}
    />
  </section>

  {/* Brede foto met tekst. */}
  <section className="mx-auto max-w-6xl px-5 pt-14 pb-4">
    <div className="relative overflow-hidden rounded-3xl">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/banner.jpeg" alt="Twee ontruimers laden een bestelbus in een Nederlandse straat" className="h-[26rem] w-full object-cover object-right sm:h-[30rem]" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/45 to-transparent" />
      <div className="absolute inset-0 flex max-w-lg flex-col justify-center p-8 text-white sm:p-12">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-white/80">Hoe wij werken</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">Ontruimen, zonder gedoe.</h2>
        <p className="mt-4 text-lg text-white/90">
          Eén prijs vooraf, een vaste afspraak en een bezemschone woning. Respectvol en discreet, zodat jij je op de rest kunt richten.
        </p>
      </div>
    </div>
  </section>

  {TOON_AI_PRIJZEN && <AiPrijzen />}
  {dienst && (
    <>
      {dienst.kinderen}
      {dienst.situatie && (
        <>
          <section className="faq">
            <p>{dienst.situatie.intro}</p>
          </section>
          {dienst.situatie.secties.map((sec) => (
            <div key={sec.h2}>
              <section className="faq">
                <h2>{sec.h2}</h2>
                {sec.p && <p style={{ marginTop: 12 }}>{sec.p}</p>}
                {sec.lijst && (sec.genummerd ? (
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
              {sec.h2 === "Wat kost het?" && (dienst.situatie?.tarief ? <TariefTabel tarief={dienst.situatie.tarief} /> : <PrijsBlok />)}
            </div>
          ))}
          {dienst.situatie.bronnen && (
            <section className="faq">
              <h2>Bronnen</h2>
              <p style={{ marginTop: 12 }}>Dit is algemene informatie en geen juridisch advies. Voor jouw situatie kun je terecht bij een notaris of het Juridisch Loket. Bronnen:</p>
              <ul style={{ marginTop: 10, paddingLeft: 20, display: "grid", gap: 6 }}>
                {dienst.situatie.bronnen.map((b) => (
                  <li key={b.url}><a href={b.url} rel="noopener" style={{ textDecoration: "underline" }}>{b.naam}</a></li>
                ))}
              </ul>
            </section>
          )}
          {dienst.situatie.slug !== "werkwijze" && <Stappen />}
        </>
      )}
    </>
  )}

  {stad && wijk && (
    <>
      <section className="faq">
        <p>{wijkTekst(stad.naam, wijk).intro}</p>
      </section>
      <PrijsBlok naam={wijk.naam} />
      <Stappen naam={wijk.naam} />
      <WijkKnoppen stad={stad} huidig={wijk.slug} />
      <section className="faq">
        <p>Terug naar <a href={`/woningontruiming/${stad.slug}`}>woningontruiming in heel {stad.naam}</a>.</p>
      </section>
    </>
  )}

  {stad && !wijk && tekst && (
    <>
      <section className="faq">
        <div style={{ border: "1px solid #bbf7d0", background: "#f0fdf4", borderRadius: 14, padding: "16px 18px" }}>
          <p style={{ fontWeight: 700, color: "#14532d" }}>In het kort: woningontruiming in {stad.naam}</p>
          <ul style={{ marginTop: 8, paddingLeft: 20, display: "grid", gap: 4 }}>
            <li>Prijs: van {euro(KOSTEN[0].prijs)} voor een zorgkamer tot {euro(KOSTEN[6].prijs)} voor een vrijstaande woning, inclusief btw en afvoer.</li>
            <li>Maak een paar foto&apos;s en zie binnen 1 minuut je eigen prijs. Er hoeft niemand langs te komen.</li>
            <li>De woning wordt bezemschoon opgeleverd. Je kiest zelf de datum.</li>
          </ul>
        </div>
      </section>
      {tekst.secties.map((sec) => (
        <div key={sec.h2}>
          <section className="faq">
            <h2>{sec.h2}</h2>
            {sec.p.map((t) => (
              <p key={t} style={{ marginTop: 12 }}>{t}</p>
            ))}
          </section>
                    {sec.h2.startsWith("Wat kost") && <PrijsBlok naam={stad.naam} />}
        </div>
      ))}
      <Stappen naam={stad.naam} />
      <WijkKnoppen stad={stad} uitleg />
      <section className="faq">
        <p>
          Wij werken onder andere in {stad.wijken.slice(0, -1).join(", ")} en {stad.wijken[stad.wijken.length - 1]}. Meer over de prijzen lees je op de pagina <a href="/kosten-woningontruiming">kosten woningontruiming</a>.
        </p>
      </section>
    </>
  )}

  {!stad && !dienst && (
    <>
      <section className="faq">
        <div style={{ border: "1px solid #bbf7d0", background: "#f0fdf4", borderRadius: 14, padding: "16px 18px" }}>
          <p style={{ fontWeight: 700, color: "#14532d" }}>In het kort: woningontruiming met een prijs vooraf</p>
          <ul style={{ marginTop: 8, paddingLeft: 20, display: "grid", gap: 4 }}>
            <li>Maak een paar foto&apos;s en zie binnen 1 minuut je prijs. Er hoeft niemand langs te komen.</li>
            <li>Je prijs staat vast, na een controle van je foto&apos;s.</li>
            <li>Prijs van {euro(KOSTEN[0].prijs)} voor een zorgkamer tot {euro(KOSTEN[6].prijs)} voor een vrijstaande woning, inclusief btw en afvoer.</li>
            <li>De woning wordt bezemschoon opgeleverd. Je kiest zelf de datum.</li>
          </ul>
        </div>
      </section>

      <PrijsBlok />
      <Stappen />

      <section className="faq">
        <h2>Wanneer schakel je een ontruimer in?</h2>
        <p style={{ marginTop: 12 }}>
          Er zijn een paar situaties waarin een woning leeg moet. Voor elke situatie hebben we een pagina met uitleg en prijzen:
        </p>
        <ul style={{ marginTop: 12, paddingLeft: 20, display: "grid", gap: 8 }}>
          <li><a href="/ontruimen/na-overlijden" style={{ textDecoration: "underline", fontWeight: 600 }}>Na een overlijden.</a> Het stappenplan, wat je moet weten over de erfenis en wie de kosten betaalt.</li>
          <li><a href="/ontruimen/senioren-verhuizing" style={{ textDecoration: "underline", fontWeight: 600 }}>Een seniorenverhuizing.</a> De woning leeghalen bij de overstap naar een zorginstelling of kleinere woning.</li>
          <li><a href="/ontruimen/huurwoning-opleveren" style={{ textDecoration: "underline", fontWeight: 600 }}>Een huurwoning opleveren.</a> Leeg en bezemschoon terug naar de verhuurder.</li>
          <li><a href="/ontruimen/snel-ontruimen" style={{ textDecoration: "underline", fontWeight: 600 }}>Snel ontruimen.</a> Als de woning snel leeg moet.</li>
          <li><a href="/ontruimen/vervuilde-woning" style={{ textDecoration: "underline", fontWeight: 600 }}>Een volle of vervuilde woning.</a> Zonder oordeel.</li>
        </ul>
      </section>

      <section className="faq">
        <h2>Wat kost het?</h2>
        <p style={{ marginTop: 12 }}>
          De prijs hangt vooral af van de hoeveelheid spullen, gemeten in kubieke meters, en van hoe moeilijk de woning bereikbaar is. Alle prijzen op deze pagina zijn inclusief btw. Lees op de pagina <a href="/kosten-woningontruiming" style={{ textDecoration: "underline", fontWeight: 600 }}>wat een woningontruiming kost</a> waar de prijs van afhangt en wat erin zit.
        </p>
      </section>
    </>
  )}

  <DienstenBlok plaats={wijk ? wijk.naam : stad?.naam} />
  {!stad && !dienst ? <PlaatsZoekerBlok /> : <OokActiefBlok huidig={stad?.slug} />}

  <section className="faq" id="faq">
    <h2>Veelgestelde vragen</h2>
    {faq.map((f) => (
      <details key={f.q}>
        <summary>{f.q}</summary>
        <p>{f.a}</p>
      </details>
    ))}
  </section>

  <section className="team" id="team">
    <h2>Wie zijn wij</h2>
    <div className="teamgrid">
      <figure className="lid">
        <div className="pasfoto" style={{ backgroundImage: 'url(/tom.png)' }}></div>
        <blockquote>&ldquo;We zijn blij met de reacties. Het wordt zo snel geregeld, en dankzij AI kan alles veel sneller en goedkoper.&rdquo;</blockquote>
        <figcaption>Tom</figcaption>
      </figure>
    </div>
    <div className="faq-cta">
      <a className="knop" href={WIDGET}>
        <strong><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>Gratis AI-prijsindicatie</strong>
        <span>In 5 minuten geregeld, zonder gedoe</span>
      </a>
      <p className="liever">Liever meteen bellen? <a href="tel:+31684168227">06 84 16 82 27</a></p>
    </div>
  </section>
</main>

<SiteFooter />

<a className="wa" href="https://wa.me/31684168227?text=Hoi%2C%20ik%20wil%20graag%20een%20prijs%20voor%20een%20ontruiming." aria-label="Stuur een WhatsApp">
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.19 4.23-9.42 9.43-9.42a9.36 9.36 0 0 1 6.66 2.76 9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.42-9.43 9.42Zm8.02-17.44A11.27 11.27 0 0 0 12.05.75C5.8.75.72 5.83.72 12.08c0 2 .52 3.95 1.52 5.67L.62 23.25l5.63-1.48a11.3 11.3 0 0 0 5.8 1.48h.01c6.25 0 11.33-5.08 11.33-11.33 0-3.03-1.18-5.87-3.32-8.01Z"/></svg>
</a>

    </>
  );
}
