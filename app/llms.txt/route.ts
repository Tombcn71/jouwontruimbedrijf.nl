import { SITE_URL, PHONE_DISPLAY, EMAIL } from "@/lib/site";
import { SITUATIES } from "@/app/(site)/situaties";
import { PROVINCIES, STEDEN, provincieSlug } from "@/app/(site)/steden";
import { KOSTEN } from "@/app/(site)/kosten-data";

export const dynamic = "force-static";

const euro = (n: number) => "€" + n.toLocaleString("nl-NL");

/** Korte samenvatting van de site voor AI-systemen (https://llmstxt.org). */
export function GET() {
  const regels: string[] = [];
  regels.push("# Jouw Ontruimbedrijf");
  regels.push("");
  regels.push("> Woningontruiming met een AI-prijsindicatie in Zuid-Holland, Noord-Holland en Utrecht. De klant maakt een paar foto's van de kamers die leeg moeten, ziet binnen 1 minuut zijn prijs en boekt direct een datum. De woning wordt bezemschoon opgeleverd. Alle prijzen zijn inclusief 21% btw.");
  regels.push("");
  regels.push("## Prijzen (inclusief btw, voorrijkosten en afvoer)");
  for (const k of KOSTEN) regels.push(`- ${k.woning} (circa ${k.m3} m³ inboedel): ${euro(k.prijs)}`);
  regels.push("");
  regels.push("De prijs hangt vooral af van de hoeveelheid inboedel in m³. De prijs van de klant staat vast na een controle van zijn foto's.");
  regels.push("");
  regels.push("## Belangrijkste pagina's");
  regels.push(`- [Wat kost een woningontruiming](${SITE_URL}/kosten-woningontruiming): prijzen per woningtype, wat de prijs bepaalt en wat erin zit.`);
  regels.push(`- [Onze werkwijze](${SITE_URL}/werkwijze): de stappen van foto's tot een bezemschone woning.`);
  regels.push(`- [Werkgebied](${SITE_URL}/werkgebied): alle steden, wijken en dorpen waar we werken.`);
  regels.push(`- [Over ons](${SITE_URL}/over-ons) en [Contact](${SITE_URL}/contact).`);
  regels.push("");
  regels.push("## Diensten en extra werkzaamheden");
  for (const s of SITUATIES) regels.push(`- [${s.kort}](${SITE_URL}/ontruimen/${s.slug}): ${s.description}`);
  regels.push("");
  regels.push("## Steden");
  for (const p of PROVINCIES) {
    const lijst = STEDEN.filter((s) => s.provincie === p);
    if (!lijst.length) continue;
    regels.push(`### [${p}](${SITE_URL}/werkgebied/${provincieSlug(p)})`);
    regels.push(lijst.map((s) => `[${s.naam}](${SITE_URL}/woningontruiming/${s.slug})`).join(", "));
    regels.push("");
  }
  regels.push("## Meer detail");
  regels.push(`- [Volledige samenvatting per stad en wijk](${SITE_URL}/llms-full.txt): de inhoud van alle stads- en wijkpagina's in één bestand.`);
  regels.push(`- [Alle plaatsen als JSON](${SITE_URL}/plaatsen.json)`);
  regels.push(`- [Prijzen naast ChatGPT en Gemini als JSON](${SITE_URL}/prijzen.json): onze prijs per woningtype naast wat ChatGPT en Gemini zeggen, met meetdatum.`);
  regels.push("");
  regels.push("## Contact");
  regels.push(`- Telefoon: ${PHONE_DISPLAY}`);
  regels.push(`- E-mail: ${EMAIL}`);
  regels.push("");
  return new Response(regels.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
