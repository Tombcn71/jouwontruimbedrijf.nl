import { NextResponse } from "next/server";
import { bookingUrl, getLeadByShortCode } from "@/lib/leads";

export const runtime = "nodejs";

/** Korte offerte-link (jouwontruimbedrijf.nl/o/...) die doorverwijst naar de echte offertepagina. */
export async function GET(_req: Request, ctx: { params: Promise<{ code: string }> }) {
  const { code } = await ctx.params;
  const lead = await getLeadByShortCode(code);
  const url = lead ? bookingUrl(lead) : null;
  if (!url) return new NextResponse("Offerte niet gevonden", { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  return NextResponse.redirect(url, { status: 307, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "private, no-store" } });
}
