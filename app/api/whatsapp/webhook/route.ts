import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

/** Meta controleert de webhook één keer met een GET: wij geven de challenge terug als het verify token klopt. */
export async function GET(request: Request) {
  const p = new URL(request.url).searchParams;
  const verify = process.env.WHATSAPP_VERIFY_TOKEN;
  if (verify && p.get("hub.mode") === "subscribe" && p.get("hub.verify_token") === verify) {
    return new Response(p.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("Niet toegestaan.", { status: 403 });
}

/** Inkomende berichten en statusupdates. Nu alleen ontvangen en loggen; antwoorden tonen komt later. */
export async function POST(request: Request) {
  const body = await request.text();
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (secret) {
    const sig = request.headers.get("x-hub-signature-256") ?? "";
    const expected = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return new Response("Ongeldig.", { status: 401 });
  }
  console.log("[whatsapp-webhook]", body.slice(0, 2000));
  return new Response("ok", { status: 200 });
}
