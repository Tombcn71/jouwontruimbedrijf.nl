import type { Stad } from "./steden";
import { KOSTEN, euro } from "./kosten-data";

type Faq = { q: string; a: string };

/** Maakt korte standaardantwoorden in de stadsteksten vollediger (40 tot 100 woorden), met de naam van de stad en echte prijzen. */
export function verrijkFaq(f: Faq, stad: Stad, plaats?: string): Faq {
  const naam = plaats ?? stad.naam;
  const q = f.q;
  const aantal = f.a.split(/\s+/).length;
  if (aantal >= 40) return f;

  if (/^Kan mijn familie/.test(q))
    return { q, a: `Ja. De aanvraag kan door iedereen worden gedaan, ook door familie die ver weg woont. Iemand die ter plaatse is, maakt een paar foto's van de kamers die leeg moeten, en daarna zie je online binnen 1 minuut je prijs. Je kiest zelf de datum en hoeft niet in ${naam} te zijn. Wil je erbij zijn bij de start of de oplevering, dan kan dat ook.` };

  if (/^Moet ik zelf aanwezig zijn/.test(q))
    return { q, a: `Nee, dat hoeft niet. Bij de boeking spreken we af hoe het gaat. Veel mensen komen bij de start om iets aan te wijzen, of bij de oplevering om de woning in ${naam} te zien, maar je mag ook helemaal wegblijven. Zet vooraf wel apart wat je wilt bewaren, en zorg dat wij in de woning kunnen. Wij nemen alleen weg wat jij hebt aangegeven.` };

  if (/^Wat kost (een woningontruiming|het om|een) /.test(q))
    return { q, a: `Dat hangt af van de hoeveelheid spullen. Bij ons kost een ontruiming ${euro(KOSTEN[0].prijs)} voor een zorgkamer, ${euro(KOSTEN[3].prijs)} voor een appartement, ${euro(KOSTEN[4].prijs)} voor een tussenwoning en ${euro(KOSTEN[6].prijs)} voor een vrijstaande woning, inclusief btw, afvoer en een bezemschone oplevering. Jouw eigen prijs zie je binnen 1 minuut met een paar foto's, en die staat vast na onze controle.` };

  if (/^Werken jullie/.test(q)) {
    const wijken = stad.wijken.slice(0, 4).join(", ");
    return { q, a: `Ja. We werken in heel ${stad.naam}, ook in ${wijken} en de rest van de stad. Kies je wijk of dorp op deze pagina, of vul je adres in bij de aanvraag, dan zie je meteen of we bij jou langskomen. Daarna maak je een paar foto's, zie je binnen 1 minuut je prijs en kies je een datum die jou uitkomt.` };
  }

  if (/^Kunnen jullie de woning bezemschoon opleveren/.test(q))
    return { q, a: `Ja, een bezemschone oplevering zit in de prijs. Wij halen weg wat jij hebt aangegeven en leveren de woning leeg en bezemschoon op, klaar voor de verhuurder in ${naam}. Wat je verhuurder verder vraagt, bijvoorbeeld vloeren of gordijnen die eruit moeten, controleer je in je huurcontract. Extra werkzaamheden kies je bij je prijsindicatie, met de prijs per onderdeel.` };

  if (/^Wordt de woning bezemschoon/.test(q))
    return { q, a: `Ja, een bezemschone oplevering zit in de prijs. Wij halen alles weg wat jij hebt aangegeven en maken de woning bezemschoon, klaar voor de verhuurder, de koper of de volgende bewoner. Wil je meer, zoals een vloer verwijderen of de muren schilderen, dan kies je dat als extra bij je prijsindicatie en zie je de prijs per onderdeel.` };

  if (/berging|kelder/i.test(q) && /^(Moet|Halen)/.test(q))
    return { q, a: `Ja, als je die laat zien in je foto's. Bergingen en kelderboxen worden vaak vergeten, terwijl er soms veel in staat. Neem ze mee in je foto's van ${naam}, dan klopt je prijs en zijn er geen verrassingen op de dag zelf. Wij nemen alleen weg wat jij hebt aangegeven, dus wat je wilt houden blijft staan.` };

  if (/^Maakt een lift/.test(q))
    return { q, a: `Ja. Met een lift gaat het ontruimen sneller dan wanneer alles via de trap naar beneden moet, vooral bij een hogere verdieping. Je geeft de verdieping en of er een lift is aan bij je foto's, en je prijs houdt er rekening mee. Zo weet je vooraf wat het kost voor jouw flat in ${naam}.` };

  if (/^(Kan de bus|Hoe zit het met parkeren)/.test(q))
    return { q, a: `Niet altijd, zeker niet in oudere straten. Daarom bespreken we bij de boeking waar de bus kan staan en hoe ver er gedragen moet worden. Hoe verder we moeten lopen, hoe meer tijd het kost, en dat zit in je prijs. Weet je dat het parkeren bij jou lastig is, geef het dan door bij de boeking, dan plannen we daarop.` };

  if (/^Kunnen jullie (ook )?(een|de) /.test(q) && /studentenkamer|grachtenpand/.test(q))
    return { q, a: `Ja. Je maakt een paar foto's, onze AI rekent het volume uit en je ziet binnen 1 minuut je prijs. Dat werkt voor een kleine kamer net zo goed als voor een heel pand. Bij een oud pand bekijken we de trap en de ingang, zodat de prijs klopt.` };

  return f;
}
