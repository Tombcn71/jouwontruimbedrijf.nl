import type { Metadata } from "next";
import { JsonLd, BEDRIJF_LD, faqLd, artikelLd } from "../json-ld";
import { Knop, SiteFooter, SiteHeader } from "../chrome";
import { Breadcrumbs } from "../breadcrumbs";
import { DienstenBlok } from "../blokken";
import { PHONE_DISPLAY, PHONE_TEL, OG_IMAGES } from "@/lib/site";
import type { Situatie } from "../situaties";

const WERKWIJZE: Situatie = {
  slug: "werkwijze",
  kort: "Werkwijze",
  title: "Onze werkwijze: zo haal je een woning leeg, stap voor stap",
  description:
    "Van foto's maken tot een bezemschone woning: zo werkt het bij Jouw Ontruimbedrijf. Zie wat jij doet, wat wij doen en wat er in de prijs zit.",
  h1: "Onze werkwijze",
  h1Exact: true,
  sub: ["Van je foto's tot een bezemschone woning.", "Stap voor stap, zonder gedoe."],
  intro:
    "Een woning leeghalen hoeft niet ingewikkeld te zijn. Je maakt een paar foto's, ziet meteen je prijs en kiest een datum. Dit is precies hoe het bij ons gaat, wat jij doet en wat wij doen.",
  secties: [
    {
      h2: "Zo verloopt het, stap voor stap",
      genummerd: true,
      lijst: [
        "Maak foto's. Jij maakt een paar foto's van elke kamer die leeg moet, ook van de zolder, de berging, de schuur en de tuin. Wij hoeven niet langs te komen om te kijken: de foto's zijn genoeg.",
        "Zie je prijs. Onze AI herkent de spullen op je foto's, rekent het volume uit en toont binnen 1 minuut je prijs, met per onderdeel wat erin zit. Dat kost niets en je zit nergens aan vast.",
        "Wij controleren. Voordat we beginnen, kijken wij je foto's na. Klopt er iets niet, bijvoorbeeld een kamer die er niet op stond, dan laten we dat vooraf weten en passen we de prijs aan. Zo staat je prijs vast.",
        "Kies een datum. Past de prijs bij je, dan boek je direct een datum die jou uitkomt. Je ontvangt een bevestiging per mail, met je offerte.",
        "Zet apart wat je wilt bewaren. Foto's, papieren, sieraden en spullen met een herinnering leg je vooraf apart. Wij nemen alleen weg wat jij hebt aangegeven.",
        "Wij halen de woning leeg. Op de afgesproken dag komt ons team, haalt alles weg wat weg moet en voert het af. Je hoeft er niet bij te zijn, maar het mag wel.",
        "Bezemschone oplevering. De woning is leeg en bezemschoon, klaar voor de verhuurder, de koper of de volgende bewoner.",
      ],
    },
    {
      h2: "Wat zit er in de prijs?",
      lijst: [
        "Het team. Een team dat de woning leeghaalt, van groot meubilair tot kleine spullen.",
        "Voorrijkosten en transport. Wij komen naar jou toe, en de rit zit in de prijs.",
        "Afvoer. Wat weg moet, voeren wij af. Daar krijg je geen aparte rekening voor.",
        "Bezemschoon opleveren. De woning blijft netjes achter.",
        "Btw. Alle prijzen zijn inclusief 21% btw.",
      ],
    },
    {
      h2: "Extra werkzaamheden",
      p: "Moet er meer gebeuren dan leeghalen? Kies het erbij bij je prijsindicatie en zie per onderdeel wat het kost: vloer verwijderen, behang verwijderen, gaatjes stoppen, schilderwerk en gordijnen verwijderen. Je betaalt alleen voor wat je zelf aanvinkt.",
    },
    {
      h2: "Wat je van ons mag verwachten",
      lijst: [
        "Een duidelijke prijs vooraf. Je weet wat het kost voordat je boekt, en je prijs staat vast na onze controle.",
        "Discreet en respectvol. Zeker na een overlijden gaan wij zorgvuldig met de woning en de spullen om.",
        "Jij houdt de regie. Jij kiest de datum en jij bepaalt wat blijft en wat weg moet.",
        "Bereikbaar. Heb je een vraag, bel ons gerust: 06 84 16 82 27.",
      ],
    },
  ],
  woningen: [],
  faq: [
    { q: "Hoe snel weet ik wat het kost?", a: "Binnen 1 minuut nadat je je foto's hebt gemaakt. Je ziet meteen je prijs, met per onderdeel wat erin zit: het team, de voorrijkosten, de afvoer en een bezemschone oplevering. Je kunt dat op elk moment doen, ook 's avonds of in het weekend, en je zit nergens aan vast. Pas als je een datum boekt, komt er een overeenkomst." },
    { q: "Moet iemand de woning komen bekijken?", a: "Nee. Je maakt zelf een paar foto's van de kamers die leeg moeten, ook van de zolder, de berging en de schuur, en wij controleren die. Er hoeft niemand langs te komen en je hoeft geen afspraak te maken om een prijs te zien. Klopt er iets niet met de foto's, dan laten wij dat vooraf weten." },
    { q: "Kan ik zelf de datum kiezen?", a: "Ja. Je kiest bij het boeken een datum die jou uitkomt, en je krijgt een bevestiging per e-mail. Zit je met een deadline, bijvoorbeeld een opleverdatum van je verhuurder, plan dan ruim van tevoren, zodat er nog tijd over is voor een controle. Moet het snel, kijk dan bij spoedontruiming of bel ons voor de eerstvolgende datum." },
    { q: "Moet ik zelf aanwezig zijn bij het leeghalen?", a: "Nee, dat hoeft niet. Bij de boeking spreken we af hoe het gaat. Veel mensen komen bij de start om iets aan te wijzen, of bij de oplevering om de woning te zien, maar je mag ook helemaal wegblijven. Zet vooraf wel apart wat je wilt bewaren, en zorg dat wij in de woning kunnen. Wij nemen alleen weg wat jij hebt aangegeven." },
    { q: "Wat gebeurt er met spullen die ik wil bewaren?", a: "Die leg je vooraf apart, bijvoorbeeld in één kamer, en je laat ons bij de boeking weten waar ze staan. Denk aan foto's, papieren, sieraden en spullen met een herinnering. Wij nemen alleen weg wat jij hebt aangegeven, dus wat je apart zet blijft staan. Bij een nalatenschap stem je eerst af met de andere erfgenamen." },
    { q: "Zit de afvoer in de prijs?", a: "Ja. De voorrijkosten, de afvoer van wat weg moet en een bezemschone oplevering zitten in de prijs, inclusief 21% btw. Je krijgt dus geen aparte rekening voor de afvoer of de stortkosten. Alleen extra werkzaamheden die je zelf kiest, zoals een vloer verwijderen of de muren schilderen, komen daar bovenop, en daarvan zie je vooraf de prijs." },
    { q: "Kan ik ook gewoon bellen?", a: "Ja, dat kan altijd. Bel 06 84 16 82 27 als je liever eerst even praat, of als je een vraag hebt die niet in de uitleg staat. Wil je meteen weten wat het kost, dan is het snelst om een paar foto's te maken. Dan zie je binnen 1 minuut je prijs, ook buiten kantooruren." },
  ],
};

export const metadata: Metadata = {
  title: WERKWIJZE.title,
  description: WERKWIJZE.description,
  alternates: { canonical: "/werkwijze" },
  openGraph: { url: "/werkwijze", title: WERKWIJZE.title, type: "article", images: OG_IMAGES },
};

export default function WerkwijzePagina() {
  const W = WERKWIJZE;
  return (
    <>
      <JsonLd data={BEDRIJF_LD} />
      <JsonLd data={faqLd(W.faq)} />
      <JsonLd data={artikelLd({ titel: W.title, pad: "/werkwijze", beschrijving: W.description })} />
      <SiteHeader />
      <Breadcrumbs items={[{ naam: "Werkwijze", href: "/werkwijze" }]} />

      <main className="mx-auto max-w-3xl px-5 py-10">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{W.h1}</h1>
        <p className="mt-5 text-lg text-slate-600">{W.intro}</p>
        <Knop />
        <p className="mt-4 text-slate-600">
          Liever meteen bellen? <a className="font-semibold underline" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
        </p>
      </main>

      {W.secties.map((sec) => (
        <section className="faq" key={sec.h2}>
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
      ))}

      <section className="faq" id="faq">
        <h2>Veelgestelde vragen</h2>
        {W.faq.map((f) => (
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
      <SiteFooter />
    </>
  );
}
