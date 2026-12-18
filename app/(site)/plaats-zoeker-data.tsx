import { PROVINCIES, STEDEN, provincieSlug } from "./steden";
import { PlaatsZoeker, type ProvincieLijst } from "./plaats-zoeker";

/** "Zoek uw plaats": alle steden per provincie staan in de pagina; de zoeklijst met wijken en dorpen laadt pas bij gebruik. */
export function PlaatsZoekerBlok() {
  const provincies: ProvincieLijst[] = PROVINCIES.map((p) => ({
    naam: p,
    href: `/werkgebied/${provincieSlug(p)}`,
    steden: STEDEN.filter((s) => s.provincie === p).map((s) => ({ naam: s.naam, href: `/woningontruiming/${s.slug}` })),
  })).filter((p) => p.steden.length > 0);
  return <PlaatsZoeker provincies={provincies} />;
}
