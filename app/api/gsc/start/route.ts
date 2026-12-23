import { NextResponse } from "next/server";

/** Eenmalig, alleen op je eigen computer (localhost): stuurt je naar Google om toestemming te geven voor Search Console (alleen lezen). */
export async function GET(req: Request) {
  if (process.env.NODE_ENV === "production") return new NextResponse("Alleen lokaal.", { status: 404 });
  const clientId = process.env.GSC_OAUTH_CLIENT_ID;
  if (!clientId) return new NextResponse("GSC_OAUTH_CLIENT_ID ontbreekt in .env.local", { status: 500 });
  const redirect = new URL("/api/gsc/callback", req.url).toString();
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirect);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "https://www.googleapis.com/auth/webmasters.readonly");
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent");
  return NextResponse.redirect(url);
}
