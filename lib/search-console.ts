import { SignJWT, importPKCS8 } from "jose";

/**
 * Gratis koppeling met Google Search Console (alleen lezen), via een serviceaccount.
 * Env: GSC_CLIENT_EMAIL, GSC_PRIVATE_KEY (de private_key uit het JSON-bestand) en eventueel GSC_SITE (standaard het domein).
 */
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";

function oauthIngesteld(): boolean {
  return !!(process.env.GSC_OAUTH_CLIENT_ID && process.env.GSC_OAUTH_CLIENT_SECRET && process.env.GSC_REFRESH_TOKEN);
}

export function gscIngesteld(): boolean {
  return oauthIngesteld() || !!(process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY);
}

/** Toegang via je eigen Google-account (eenmalig toestemming gegeven, daarna blijvend). */
async function tokenViaEigenAccount(): Promise<string> {
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: process.env.GSC_OAUTH_CLIENT_ID!,
      client_secret: process.env.GSC_OAUTH_CLIENT_SECRET!,
      refresh_token: process.env.GSC_REFRESH_TOKEN!,
    }),
    cache: "no-store",
  });
  const j = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !j.access_token) throw new Error(j.error_description ?? "Inloggen bij Google is mislukt. Koppel Google opnieuw.");
  return j.access_token;
}

async function toegangstoken(): Promise<string> {
  if (oauthIngesteld()) return tokenViaEigenAccount();
  const email = process.env.GSC_CLIENT_EMAIL!;
  const sleutel = (process.env.GSC_PRIVATE_KEY ?? "").replace(/\\n/g, "\n");
  const pk = await importPKCS8(sleutel, "RS256");
  const nu = Math.floor(Date.now() / 1000);
  const jwt = await new SignJWT({ scope: SCOPE })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(email)
    .setSubject(email)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt(nu)
    .setExpirationTime(nu + 3600)
    .sign(pk);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }),
    cache: "no-store",
  });
  const j = (await res.json()) as { access_token?: string; error_description?: string };
  if (!res.ok || !j.access_token) throw new Error(j.error_description ?? "Inloggen bij Google is mislukt.");
  return j.access_token;
}

export type ZoekRij = { query: string; page: string; clicks: number; impressions: number; position: number };

/** Alle zoekopdrachten met "ontruim" erin, per pagina, tussen twee datums (JJJJ-MM-DD, inclusief). */
export async function zoekRijen(start: string, eind: string): Promise<ZoekRij[]> {
  const site = process.env.GSC_SITE ?? "sc-domain:jouwontruimbedrijf.nl";
  const token = await toegangstoken();
  const res = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      startDate: start,
      endDate: eind,
      dimensions: ["query", "page"],
      dataState: "all", // ook de voorlopige cijfers van de laatste dagen
      rowLimit: 25000,
      dimensionFilterGroups: [{ filters: [{ dimension: "query", operator: "contains", expression: "ontruim" }] }],
    }),
    cache: "no-store",
  });
  const j = (await res.json()) as { rows?: { keys: string[]; clicks: number; impressions: number; position: number }[]; error?: { message?: string } };
  if (!res.ok) throw new Error(j.error?.message ?? "Search Console gaf een fout.");
  return (j.rows ?? []).map((r) => ({ query: r.keys[0], page: r.keys[1], clicks: r.clicks, impressions: r.impressions, position: r.position }));
}
