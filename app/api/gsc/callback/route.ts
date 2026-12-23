import { NextResponse } from "next/server";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Ontvangt de toestemming van Google en bewaart het blijvende toegangsbewijs in .env.local. Toont het nooit op het scherm. */
export async function GET(req: Request) {
  if (process.env.NODE_ENV === "production") return new NextResponse("Alleen lokaal.", { status: 404 });
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return new NextResponse(`Geen toestemming ontvangen: ${url.searchParams.get("error") ?? "onbekend"}`, { status: 400 });
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      client_id: process.env.GSC_OAUTH_CLIENT_ID!,
      client_secret: process.env.GSC_OAUTH_CLIENT_SECRET!,
      redirect_uri: new URL("/api/gsc/callback", req.url).toString(),
    }),
  });
  const j = (await res.json()) as { refresh_token?: string; error_description?: string };
  if (!res.ok || !j.refresh_token) {
    return new NextResponse(`Google gaf geen blijvend toegangsbewijs: ${j.error_description ?? "geen refresh token (probeer opnieuw)"}`, { status: 400 });
  }
  const pad = join(process.cwd(), ".env.local");
  const huidig = readFileSync(pad, "utf8").split("\n").filter((r) => !r.startsWith("GSC_REFRESH_TOKEN="));
  writeFileSync(pad, [...huidig.filter((r, i, a) => !(r === "" && i === a.length - 1)), `GSC_REFRESH_TOKEN=${j.refresh_token}`, ""].join("\n"));
  return new NextResponse("Gelukt. Google is gekoppeld. Je kunt dit venster sluiten en terug naar Claude gaan.", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
