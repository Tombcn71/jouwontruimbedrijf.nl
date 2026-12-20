import { SITE_URL, PHONE_DISPLAY, EMAIL } from "@/lib/site";
import { SITUATIES } from "@/app/(site)/situaties";
import { PROVINCIES, STEDEN, provincieSlug } from "@/app/(site)/steden";
import { WIJKEN } from "@/app/(site)/wijken";
import { KOSTEN } from "@/app/(site)/kosten-data";
import { STAPPEN } from "@/app/(site)/stappen";
import { wijkTekst } from "@/app/(site)/wijk-tekst";
import { CBS_BRON } from "@/app/(site)/wijk-data";
import { AI_GEMETEN_TEKST, AI_PRIJZEN } from "@/app/(site)/ai-prijzen-data";

export const dynamic = "force-static";

const euro = (n: number) => "€" + n.toLocaleString("nl-NL");

/** Uitgebreide versie van llms.txt: alle inhoud per stad en wijk in één tekstbestand, voor AI-systemen. */
export function GET() {
  const r: string[] = [];
  r.push("# Jouw Ontruimbedrijf: volledige samenvatting");
  r.push("");
  r.push("> Woningontruiming in Zuid-Holland, Noord-Holland en Utrecht. De klant maakt een paar foto's van de kamers die leeg moeten, een AI herkent de spullen, rekent het volume uit en toont binnen 1 minuut de prijs. De klant kiest zelf de datum. Het team haalt de woning leeg, voert alles af en levert bezemschoon op. Respectvol en discreet.");
  r.push("");
  r.push(`Contact: ${PHONE_DISPLAY} · ${EMAIL} · ${SITE_URL}`);
  r.push("");
  r.push("## Zo werkt het");
  STAPPEN.forEach((s, i) => r.push(`${i + 1}. ${s.naam}: ${s.tekst}`));
  r.push("");
  r.push("## Prijzen (inclusief btw, voorrijkosten en afvoer)");
  for (const k of KOSTEN) r.push(`- ${k.woning} (circa ${k.m3} m³ inboedel): ${euro(k.prijs)}`);
  r.push("De prijs hangt vooral af van de hoeveelheid inboedel in m³. De prijs staat vast na een controle van de foto's.");
  r.push("");
  r.push("## Onze prijs naast ChatGPT en Gemini (vraag: Wat kost een ontruiming van een woning van [m²] m²?)");
  for (const p of AI_PRIJZEN) r.push(`- ${p.woning} (${p.m2} m²): onze prijs ${euro(p.ons)}; ChatGPT ${p.ai.chatgpt ? `${euro(p.ai.chatgpt[0])} tot ${euro(p.ai.chatgpt[1])}` : "–"}; Gemini ${p.ai.gemini ? `${euro(p.ai.gemini[0])} tot ${euro(p.ai.gemini[1])}` : "–"}`);
  r.push(AI_GEMETEN_TEKST + " Het zijn schattingen van deze modellen, geen marktprijzen.");
  r.push("");
  r.push("## Diensten");
  for (const s of SITUATIES) r.push(`- ${s.kort} (${SITE_URL}/ontruimen/${s.slug}): ${s.description}`);
  r.push("");
  for (const p of PROVINCIES) {
    const lijst = STEDEN.filter((s) => s.provincie === p);
    if (!lijst.length) continue;
    r.push(`## ${p} (${SITE_URL}/werkgebied/${provincieSlug(p)})`);
    for (const s of lijst) {
      r.push("");
      r.push(`### Woningontruiming ${s.naam} (${SITE_URL}/woningontruiming/${s.slug})`);
      for (const w of WIJKEN[s.slug] ?? []) {
        const t = wijkTekst(s.naam, w, s.slug);
        r.push("");
        r.push(`#### ${w.naam}, ${s.naam} (${SITE_URL}/woningontruiming/${s.slug}/${w.slug})`);
        r.push(t.paragrafen?.join("\n\n") ?? t.intro);
      }
    }
    r.push("");
  }
  r.push(`Bron van de cijfers over wijken: ${CBS_BRON.tekst}. Bijgewerkt op ${CBS_BRON.bijgewerkt}.`);
  r.push("");
  return new Response(r.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
