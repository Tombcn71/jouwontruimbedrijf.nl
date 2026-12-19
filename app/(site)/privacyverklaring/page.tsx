import type { Metadata } from "next";
import { ProsePagina, bedrijfsGegevens } from "../pagina-basis";
import { EMAIL, PHONE_DISPLAY, OG_IMAGES } from "@/lib/site";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Privacyverklaring | Jouw Ontruimbedrijf",
  description: "Welke gegevens we verwerken als je een prijs aanvraagt of boekt, waarom, met wie we ze delen en wat je rechten zijn.",
  openGraph: { images: OG_IMAGES },
  alternates: { canonical: "/privacyverklaring" },
};

export default async function Privacy() {
  const b = await bedrijfsGegevens();
  return (
    <ProsePagina titel="Privacyverklaring" crumb="Privacyverklaring" href="/privacyverklaring" intro="Hier lees je welke gegevens we verwerken als je een prijs aanvraagt of een ontruiming boekt, waarom we dat doen en wat je rechten zijn. Laatst bijgewerkt op 18 december 2026.">
      <h2>1. Wie is verantwoordelijk?</h2>
      <p>
        {b.naam} wordt aangeboden door {b.juridisch}, {b.adres}. {b.juridisch} is verantwoordelijk voor de verwerking van je gegevens op deze website. Je bereikt ons via <a href={`mailto:${EMAIL}`}>{EMAIL}</a> of {PHONE_DISPLAY}.
      </p>

      <h2>2. Welke gegevens verwerken we?</h2>
      <ul>
        <li><strong>Contactgegevens:</strong> je naam, e-mailadres en telefoonnummer.</li>
        <li><strong>Gegevens over de woning:</strong> het adres of de postcode en het huisnummer, de verdieping, of er een lift is, en de gewenste datum.</li>
        <li><strong>Foto&apos;s van de woning:</strong> die je zelf uploadt om een prijs te zien. Op foto&apos;s kan persoonlijke informatie staan, zoals post, foto&apos;s aan de muur of papieren. Maak daarom liever geen foto&apos;s van personen of van documenten.</li>
        <li><strong>Berichten aan ons:</strong> wat je invult in het contactformulier, zoals je naam, e-mailadres, telefoonnummer en je vraag.</li>
        <li><strong>Gegevens over je aanvraag:</strong> de prijsindicatie, de offerte, de boeking, de factuur en je berichten aan ons.</li>
      </ul>

      <h2>3. Waarom verwerken we deze gegevens?</h2>
      <ul>
        <li>Om je een prijs te laten zien en een offerte te sturen. <em>Grondslag: je vraagt het zelf aan (maatregelen voorafgaand aan een overeenkomst).</em></li>
        <li>Om de ontruiming te plannen en uit te voeren, en om je te factureren. <em>Grondslag: uitvoering van de overeenkomst.</em></li>
        <li>Om je te bereiken met vragen of een herinnering over je aanvraag. <em>Grondslag: uitvoering van de overeenkomst en ons gerechtvaardigd belang om je goed te helpen.</em></li>
        <li>Om aan wettelijke verplichtingen te voldoen, zoals de administratie en de belastingplicht. <em>Grondslag: wettelijke verplichting.</em></li>
      </ul>

      <h2>4. Foto&apos;s en AI</h2>
      <p>
        Om de prijs te berekenen, laten we een AI-model je foto&apos;s bekijken. De AI herkent de spullen en schat het volume. Daarvoor sturen we de foto&apos;s naar de AI-dienst van Google. De uitkomst gebruiken we om je prijs te berekenen. Een medewerker kijkt de foto&apos;s en de prijs na voordat de ontruiming begint. Er wordt geen besluit over je genomen zonder dat een mens het controleert.
      </p>

      <h2>5. Met wie delen we gegevens?</h2>
      <p>We delen gegevens alleen met partijen die we nodig hebben om onze dienst te leveren:</p>
      <ul>
        <li><strong>Het bedrijf dat de ontruiming uitvoert en factureert,</strong> zodat de klus kan worden uitgevoerd en gefactureerd.</li>
        <li><strong>Google</strong>, voor de AI-analyse van je foto&apos;s.</li>
        <li><strong>Vercel</strong>, voor het hosten van de website en het opslaan van je foto&apos;s.</li>
        <li><strong>Neon</strong>, voor onze database.</li>
        <li><strong>Resend</strong>, voor het versturen van e-mails zoals je offerte en bevestiging.</li>
        <li><strong>Meta (WhatsApp)</strong>, alleen als je zelf kiest om je offerte ook via WhatsApp te ontvangen. Dan sturen we je naam en telefoonnummer naar WhatsApp om je bericht te versturen.</li>
      </ul>
      <p>Met deze partijen hebben we afspraken over het zorgvuldig omgaan met gegevens. Sommige van deze partijen kunnen gegevens buiten de Europese Unie verwerken. Zij gebruiken daarvoor de waarborgen die de wet vraagt. We verkopen je gegevens niet.</p>

      <h2>6. Hoe lang bewaren we gegevens?</h2>
      <p>
        We bewaren je gegevens niet langer dan nodig is voor de doelen hierboven. Gegevens die we nodig hebben voor onze administratie, zoals facturen, bewaren we zolang de wet dat vraagt. Foto&apos;s bewaren we niet langer dan nodig is voor je prijs en de uitvoering. Wil je dat we je gegevens eerder verwijderen, stuur ons dan een bericht.
      </p>

      <h2>7. Cookies en statistieken</h2>
      <p>
        Onze website gebruikt geen tracking- of advertentiecookies en geen analysetools. Je browser bewaart tijdelijk wat nodig is om de website te laten werken, bijvoorbeeld de foto&apos;s die je hebt gekozen zolang je je aanvraag invult. Dat blijft op je eigen apparaat.
      </p>

      <h2>8. Beveiliging</h2>
      <p>De verbinding met onze website is beveiligd (https). Alleen mensen die het nodig hebben voor hun werk hebben toegang tot je gegevens.</p>

      <h2>9. Jouw rechten</h2>
      <p>Je mag ons vragen om:</p>
      <ul>
        <li>inzage in de gegevens die we van je hebben,</li>
        <li>je gegevens te laten verbeteren of aanvullen,</li>
        <li>je gegevens te laten verwijderen,</li>
        <li>de verwerking te beperken of er bezwaar tegen te maken,</li>
        <li>je gegevens in een gangbaar formaat mee te krijgen.</li>
      </ul>
      <p>Mail ons op <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. We reageren zo snel mogelijk, en uiterlijk binnen een maand. Ben je niet tevreden over hoe wij met je gegevens omgaan, dan kun je een klacht indienen bij de <a href="https://autoriteitpersoonsgegevens.nl" rel="noopener">Autoriteit Persoonsgegevens</a> in Nederland, of bij de Spaanse toezichthouder, de <a href="https://www.aepd.es" rel="noopener">Agencia Española de Protección de Datos</a>.</p>

      <h2>10. Wijzigingen</h2>
      <p>Wijzigen we deze verklaring, dan zetten we de nieuwe versie op deze pagina, met de datum van de laatste wijziging bovenaan.</p>
    </ProsePagina>
  );
}
