import { get } from "@vercel/blob";
import { isLoggedIn } from "@/lib/auth";
import { getSoleCompany } from "@/lib/companies";
import { getLeadForCompany } from "@/lib/leads";

export const runtime = "nodejs";

/**
 * Foto van een klant, alleen voor het ingelogde bedrijf. De foto's staan in een privé-opslag
 * en zijn niet openbaar: deze route controleert de inlog en haalt de foto zelf op.
 */
export async function GET(_req: Request, ctx: { params: Promise<{ leadId: string; index: string }> }) {
  if (!(await isLoggedIn())) return new Response("Niet ingelogd", { status: 401 });
  const { leadId, index } = await ctx.params;
  const company = await getSoleCompany();
  if (!company) return new Response("Niet gevonden", { status: 404 });
  const lead = await getLeadForCompany(company.id, leadId);
  const url = lead?.photoUrls?.[Number(index)];
  if (!url) return new Response("Niet gevonden", { status: 404 });
  try {
    const blob = await get(url, { access: "private", abortSignal: AbortSignal.timeout(10000) });
    if (!blob || blob.statusCode !== 200) return new Response("Niet gevonden", { status: 404 });
    return new Response(blob.stream, {
      headers: {
        "Content-Type": blob.blob.contentType || "image/jpeg",
        "Cache-Control": "private, max-age=3600",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new Response("Foto niet beschikbaar", { status: 502 });
  }
}
