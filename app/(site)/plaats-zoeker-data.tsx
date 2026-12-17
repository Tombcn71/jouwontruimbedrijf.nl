import { PROVINCIES, STEDEN, provincieSlug } from "./steden";
import { WIJKEN } from "./wijken";
import { PlaatsZoeker, type ProvincieLijst, type ZoekItem } from "./plaats-zoeker";

/** Bouwt de zoeklijst (steden, wijken, dorpen) en de lijst per provincie, en toont "Zoek uw plaats". */
export function PlaatsZoekerBlok() {
  const items: ZoekItem[] = [];
  for (const s of STEDEN) {
    items.push({ label: s.naam, sub: s.provincie, href: `/woningontruiming/${s.slug}` });
    for (const w of WIJKEN[s.slug] ?? []) {
      if (w.naam.toLowerCase() === s.naam.toLowerCase()) continue;
      items.push({ label: w.naam, sub: `in ${s.naam}`, href: `/woningontruiming/${s.slug}/${w.slug}` });
    }
  }
  const provincies: ProvincieLijst[] = PROVINCIES.map((p) => ({
    naam: p,
    href: `/werkgebied/${provincieSlug(p)}`,
    steden: STEDEN.filter((s) => s.provincie === p).map((s) => ({ naam: s.naam, href: `/woningontruiming/${s.slug}` })),
  })).filter((p) => p.steden.length > 0);
  return <PlaatsZoeker items={items} provincies={provincies} />;
}
