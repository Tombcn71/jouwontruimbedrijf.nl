import { createHmac, timingSafeEqual } from "node:crypto";
import { getLeadForBooking, getRecentLeadByWhatsAppNumber, bookingUrl } from "@/lib/leads";
import { leesOfferteRef, sendWhatsAppText, toWhatsAppNumber } from "@/lib/whatsapp";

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
  // Stuurt een klant ons via de knop op de offertepagina een bericht met zijn referentie, dan sturen we de link naar zijn offerte terug.
  try {
    const data = JSON.parse(body) as { entry?: { changes?: { value?: { messages?: { from?: string; type?: string; text?: { body?: string } }[] } }[] }[] };
    for (const entry of data.entry ?? []) for (const change of entry.changes ?? []) for (const m of change.value?.messages ?? []) {
      if (m.type !== "text" || !m.from || !m.text?.body) continue;
      const ref = leesOfferteRef(m.text.body);
      const vraagtOfferte = /stuur\s+mij\s+mijn\s+offerte/i.test(m.text.body);
      if (!ref && !vraagtOfferte) continue;
      // Met referentie (knop op de offertepagina) of op telefoonnummer (bericht dat bij het versturen van de aanvraag opende).
      const lead = ref ? await getLeadForBooking(ref.leadId, ref.token) : await getRecentLeadByWhatsAppNumber(m.from, toWhatsAppNumber);
      const url = lead ? bookingUrl(lead) : null;
      if (!lead || !url) continue;
      const voornaam = lead.customerName.split(/\s+/)[0];
      const r = await sendWhatsAppText({ to: m.from, body: `Hoi ${voornaam}, hier is je offerte van Jouw Ontruimbedrijf:\n${url}\n\nJe ziet je prijs en kiest zelf de datum. Heb je een vraag? Stuur ons gerust een bericht.` });
      if (!r.ok) console.warn("[whatsapp] offerte-antwoord niet verstuurd:", r.reden);
    }
  } catch (e) {
    console.warn("[whatsapp-webhook] verwerken mislukt:", e instanceof Error ? e.message : e);
  }
  return new Response("ok", { status: 200 });
}
