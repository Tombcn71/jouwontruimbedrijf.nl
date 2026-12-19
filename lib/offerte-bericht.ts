/** Het WhatsApp-bericht met de offerte: naam, prijs en datum, en een korte link. */
export function offerteWhatsAppTekst(o: { voornaam: string; totalCents: number; moveDate?: string | null; url: string }): string {
  const prijs = `€ ${Math.round(o.totalCents / 100).toLocaleString("nl-NL")}`;
  let datum = "";
  if (o.moveDate) {
    const d = new Date(o.moveDate);
    if (!Number.isNaN(d.getTime())) datum = ` voor ${d.toLocaleDateString("nl-NL", { day: "numeric", month: "short" }).replace(".", "")}`;
  }
  return `Hoi ${o.voornaam}, hier is je offerte (${prijs}${datum}): ${o.url}`;
}
