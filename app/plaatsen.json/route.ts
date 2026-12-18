import { STEDEN } from "@/app/(site)/steden";
import { WIJKEN } from "@/app/(site)/wijken";

export const dynamic = "force-static";

/** Zoeklijst voor "Zoek uw plaats": [naam, toelichting, adres]. Wordt pas geladen als iemand gaat zoeken. */
export function GET() {
  const lijst: [string, string, string][] = [];
  for (const s of STEDEN) {
    lijst.push([s.naam, s.provincie, `/woningontruiming/${s.slug}`]);
    for (const w of WIJKEN[s.slug] ?? []) {
      if (w.naam.toLowerCase() === s.naam.toLowerCase()) continue;
      lijst.push([w.naam, `in ${s.naam}`, `/woningontruiming/${s.slug}/${w.slug}`]);
    }
  }
  return Response.json(lijst, { headers: { "cache-control": "public, max-age=3600, s-maxage=86400" } });
}
