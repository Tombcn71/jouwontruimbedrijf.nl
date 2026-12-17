import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";
import { DIENSTEN, EXTRA_DIENSTEN } from "./blokken";
import { PROVINCIES, STEDEN, provincieSlug } from "./steden";
import { SiteNav } from "./site-nav";

/** Het menu bovenaan, met de gegevens uit de site. */
export function SiteNavBlok({ faq }: { faq?: boolean }) {
  return (
    <SiteNav
      diensten={DIENSTEN.map((d) => ({ href: d.href, titel: d.titel }))}
      extra={EXTRA_DIENSTEN.map((d) => ({ href: d.href, titel: d.titel }))}
      provincies={PROVINCIES.filter((p) => STEDEN.some((s) => s.provincie === p)).map((p) => ({ naam: p, href: `/werkgebied/${provincieSlug(p)}` }))}
      telefoon={PHONE_TEL}
      telefoonTekst={PHONE_DISPLAY}
      faq={faq}
    />
  );
}
