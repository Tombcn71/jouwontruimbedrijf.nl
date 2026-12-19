import type { Metadata } from "next";
import { ProsePagina, bedrijfsGegevens } from "../pagina-basis";
import { EMAIL, OG_IMAGES } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Algemene voorwaarden | Jouw Ontruimbedrijf",
  description: "De algemene voorwaarden voor het leeghalen en ontruimen van een woning via Jouw Ontruimbedrijf.",
  openGraph: { images: OG_IMAGES },
  alternates: { canonical: "/algemene-voorwaarden" },
};

export default async function Voorwaarden() {
  const b = await bedrijfsGegevens();
  return (
    <ProsePagina titel="Algemene voorwaarden" crumb="Algemene voorwaarden" href="/algemene-voorwaarden" intro="Deze voorwaarden gelden voor het leeghalen van woningen via onze website. Laatst bijgewerkt op 18 december 2026.">
      <h2>1. Wie zijn wij?</h2>
      <p>
        {b.naam} is een handelsnaam van {b.juridisch}, {b.adres}. Je bereikt ons via <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Met &quot;wij&quot; bedoelen we {b.naam} en het bedrijf dat de ontruiming uitvoert. Met &quot;je&quot; bedoelen we degene die de woning laat ontruimen.
      </p>

      <h2>2. Prijsindicatie en offerte</h2>
      <p>Je maakt foto&apos;s van de kamers die leeg moeten. Een AI-model berekent op basis daarvan het volume en je prijs. Wij controleren je foto&apos;s voordat we beginnen. Je prijs staat vast na onze controle.</p>
      <p>Blijkt bij die controle dat de foto&apos;s niet kloppen met de situatie, bijvoorbeeld doordat een ruimte ontbreekt, dan laten we dat vooraf weten en passen we de prijs aan. Je beslist dan zelf of je doorgaat.</p>
      <p>Alle prijzen op de website zijn inclusief btw, tenzij er iets anders staat.</p>

      <h2>3. Boeken en datum</h2>
      <p>Je kiest bij het boeken een datum. Je ontvangt een bevestiging per e-mail. Daarmee komt de overeenkomst tot stand. Wil je de datum wijzigen of de opdracht annuleren, neem dan zo snel mogelijk contact met ons op.</p>

      <h2>4. Wat is inbegrepen?</h2>
      <p>In de prijs zitten het team, de voorrijkosten, de afvoer en een bezemschone oplevering. Extra werkzaamheden, zoals het verwijderen van een vloer, behang of gordijnen, het stoppen van gaatjes en schilderwerk, zijn alleen inbegrepen als je ze bij je aanvraag hebt gekozen.</p>

      <h2>5. Wat verwachten we van jou?</h2>
      <ul>
        <li>Je geeft duidelijk aan wat wij moeten meenemen en wat blijft.</li>
        <li>Je zet vooraf apart wat je wilt bewaren, zoals papieren, sieraden en foto&apos;s.</li>
        <li>Je zorgt dat wij de woning kunnen bereiken, en dat de sleutels beschikbaar zijn.</li>
        <li>Je meldt vooraf waardevolle spullen en spullen die gevaarlijk kunnen zijn, zoals chemisch afval.</li>
      </ul>
      <p>Heb je geen eigen zeggenschap over de woning, bijvoorbeeld bij een nalatenschap, dan ben je zelf verantwoordelijk voor de afspraken met de andere erfgenamen en eventuele andere betrokkenen.</p>

      <h2>6. Uitvoering</h2>
      <p>Wij voeren de opdracht zorgvuldig uit en nemen alleen weg wat je hebt aangegeven. De woning wordt bezemschoon opgeleverd. Je hoeft er niet bij te zijn, maar dat mag wel.</p>

      <h2>7. Betaling</h2>
      <p>Je ontvangt de factuur per e-mail. De betalingsvoorwaarden staan op de factuur.</p>

      <h2>8. Aansprakelijkheid</h2>
      <p>Wij zijn aansprakelijk voor schade die het directe gevolg is van een tekortkoming die aan ons te wijten is. Dit doet niets af aan je wettelijke rechten als consument. Meld schade zo snel mogelijk, zodat we die kunnen onderzoeken.</p>

      <h2>9. Klachten</h2>
      <p>Ben je ergens niet tevreden over, laat het ons dan zo snel mogelijk weten via <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We reageren binnen een redelijke tijd en zoeken samen naar een oplossing.</p>

      <h2>10. Privacy</h2>
      <p>Hoe we met je gegevens omgaan, lees je in onze <a href="/privacyverklaring">privacyverklaring</a>.</p>

      <h2>11. Toepasselijk recht</h2>
      <p>Op deze voorwaarden en op onze overeenkomsten is Nederlands recht van toepassing. De dwingende regels ter bescherming van consumenten blijven altijd gelden.</p>
    </ProsePagina>
  );
}
