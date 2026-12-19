import { JsonLd } from "./json-ld";
import { SITE_URL } from "@/lib/site";

export type Crumb = { naam: string; href: string };

/** Zichtbare broodkruimels met bijbehorende gestructureerde gegevens. Het laatste item is de huidige pagina. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const alle: Crumb[] = [{ naam: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: alle.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.naam, item: `${SITE_URL}${c.href === "/" ? "" : c.href}` })),
  };
  return (
    <>
      <JsonLd data={ld} />
      <nav aria-label="Broodkruimels" style={{ maxWidth: 1180, margin: "0 auto", padding: "14px 20px 0", fontSize: 13, color: "#64748b" }}>
        <ol style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", listStyle: "none", margin: 0, padding: 0, lineHeight: "20px" }}>
          {alle.map((c, i) => {
            const laatste = i === alle.length - 1;
            return (
              <li key={c.href} style={{ display: "flex", alignItems: "center", gap: 6, lineHeight: "20px" }}>
                {laatste ? <span aria-current="page" style={{ color: "#0f172a" }}>{c.naam}</span> : <a href={c.href} style={{ color: "#166534" }}>{c.naam}</a>}
                {!laatste && <span aria-hidden="true">›</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
