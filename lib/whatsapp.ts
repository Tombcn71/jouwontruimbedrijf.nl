/**
 * WhatsApp Business Platform (Cloud API): een goedgekeurd berichtsjabloon versturen.
 * Vereist WHATSAPP_TOKEN en WHATSAPP_PHONE_NUMBER_ID. Het sjabloon stel je in met WHATSAPP_TEMPLATE
 * (standaard "offerte_bevestiging_naam") en WHATSAPP_TEMPLATE_LANG (standaard "nl").
 * Versturen mag alleen als de klant daar zelf voor heeft gekozen (opt-in).
 */

/** "06 12345678", "+31 6 1234 5678" en "0031612345678" worden 31612345678. Onbruikbaar nummer geeft null. */
export function toWhatsAppNumber(input: string): string | null {
  const d = input.replace(/[\s\-().]/g, "");
  let n: string;
  if (/^0031/.test(d)) n = d.slice(2);
  else if (/^\+/.test(d)) n = d.slice(1);
  else if (/^0[1-9]/.test(d)) n = "31" + d.slice(1);
  else if (/^00/.test(d)) n = d.slice(2);
  else n = d;
  return /^[1-9]\d{7,14}$/.test(n) ? n : null;
}

export type WhatsAppResultaat = { ok: true; id: string } | { ok: false; reden: string };

export async function sendWhatsAppTemplate(opts: { to: string; params?: string[]; template?: string; lang?: string }): Promise<WhatsAppResultaat> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return { ok: false, reden: "WhatsApp is niet ingesteld." };
  const to = toWhatsAppNumber(opts.to);
  if (!to) return { ok: false, reden: "Geen geldig telefoonnummer." };

  const template = {
    name: opts.template ?? process.env.WHATSAPP_TEMPLATE ?? "offerte_bevestiging_naam",
    language: { code: opts.lang ?? process.env.WHATSAPP_TEMPLATE_LANG ?? "nl" },
    ...(opts.params?.length
      ? { components: [{ type: "body", parameters: opts.params.map((text) => ({ type: "text", text: text.slice(0, 60) })) }] }
      : {}),
  };

  try {
    const res = await fetch(`https://graph.facebook.com/v22.0/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "template", template }),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => ({}))) as { messages?: { id: string }[]; error?: { message?: string; code?: number } };
    if (res.ok && data.messages?.[0]?.id) return { ok: true, id: data.messages[0].id };
    return { ok: false, reden: `Meta: ${data.error?.code ?? res.status} ${data.error?.message ?? ""}`.trim().slice(0, 300) };
  } catch (e) {
    return { ok: false, reden: e instanceof Error ? e.message : "Onbekende fout" };
  }
}

/**
 * Een gewoon tekstbericht sturen. Dat mag alleen binnen 24 uur nadat de klant ons zelf een bericht stuurde,
 * dus zonder goedgekeurd sjabloon. We gebruiken het om de offerte-link terug te sturen.
 */
export async function sendWhatsAppText(opts: { to: string; body: string }): Promise<WhatsAppResultaat> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneId) return { ok: false, reden: "WhatsApp is niet ingesteld." };
  const to = toWhatsAppNumber(opts.to);
  if (!to) return { ok: false, reden: "Geen geldig telefoonnummer." };
  try {
    const res = await fetch(`https://graph.facebook.com/v22.0/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: opts.body, preview_url: true } }),
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => ({}))) as { messages?: { id: string }[]; error?: { message?: string; code?: number } };
    if (res.ok && data.messages?.[0]?.id) return { ok: true, id: data.messages[0].id };
    return { ok: false, reden: `Meta: ${data.error?.code ?? res.status} ${data.error?.message ?? ""}`.trim().slice(0, 300) };
  } catch (e) {
    return { ok: false, reden: e instanceof Error ? e.message : "Onbekende fout" };
  }
}

/** Het bericht dat de klant naar ons stuurt via de knop op de offertepagina, met de referentie van zijn offerte erin. */
export function offerteBerichtVoorKlant(leadId: string, token: string): string {
  return `Hoi, stuur mij mijn offerte. Ref ${leadId} ${token}`;
}

/** Haalt de referentie uit het bericht van de klant. */
export function leesOfferteRef(tekst: string): { leadId: string; token: string } | null {
  const m = tekst.match(/\b([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\s+([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\b/i);
  return m ? { leadId: m[1], token: m[2] } : null;
}
