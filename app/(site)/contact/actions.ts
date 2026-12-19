"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { mailer } from "@/lib/mailer";
import { EMAIL } from "@/lib/site";
import { ONDERWERPEN } from "./onderwerpen";

export type ContactState = { status: "idle" | "ok" | "error"; message?: string };

const schema = z.object({
  onderwerp: z.enum(ONDERWERPEN, "Kies waar je vraag over gaat."),
  naam: z.string().trim().min(2, "Vul je naam in.").max(100, "Je naam is te lang."),
  email: z.email("Vul een geldig e-mailadres in."),
  telefoon: z.string().trim().max(40, "Dat telefoonnummer is te lang.").optional().or(z.literal("")),
  bericht: z.string().trim().min(10, "Schrijf wat meer, minstens 10 tekens.").max(2000, "Je bericht is te lang (maximaal 2000 tekens)."),
});

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Eenvoudige rem tegen misbruik: hooguit 5 berichten per uur per bezoeker.
const recent = new Map<string, number[]>();
function teVaak(ip: string): boolean {
  const nu = Date.now();
  const lijst = (recent.get(ip) ?? []).filter((t) => nu - t < 3_600_000);
  if (lijst.length >= 5) return true;
  lijst.push(nu);
  recent.set(ip, lijst);
  return false;
}

const MISLUKT = `Versturen lukt nu niet. Mail ons gerust op ${EMAIL}.`;

/** Contactformulier: stuurt het bericht naar info@, met het adres van de afzender als antwoordadres. */
export async function verstuurBericht(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Verstopt veld: mensen zien het niet, spambots vullen het in. Net zo voor te snel versturen.
  const val = String(formData.get("website") ?? "").trim();
  const sinds = Date.now() - Number(formData.get("t") ?? 0);
  if (val !== "" || sinds < 2500) return { status: "ok", message: "Bedankt, je bericht is verstuurd." };

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "onbekend";
  if (teVaak(ip)) return { status: "error", message: "Je hebt al een paar berichten gestuurd. Probeer het later opnieuw, of bel ons." };

  const parsed = schema.safeParse({
    onderwerp: formData.get("onderwerp"),
    naam: formData.get("naam"),
    email: formData.get("email"),
    telefoon: formData.get("telefoon") ?? "",
    bericht: formData.get("bericht"),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Controleer je gegevens." };

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL;
  if (!apiKey || !from) return { status: "error", message: MISLUKT };

  const d = parsed.data;
  const regel = (k: string, v: string) => `<tr><td style="padding:4px 14px 4px 0;color:#64748b">${k}</td><td style="padding:4px 0"><strong>${esc(v)}</strong></td></tr>`;
  try {
    const res = await mailer(apiKey).emails.send({
      from: `Jouw Ontruimbedrijf <${from}>`,
      to: EMAIL,
      replyTo: d.email,
      subject: `Vraag via de website: ${d.onderwerp}`,
      html: `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0f172a">
        <table>${regel("Onderwerp", d.onderwerp)}${regel("Naam", d.naam)}${regel("E-mail", d.email)}${d.telefoon ? regel("Telefoon", d.telefoon) : ""}</table>
        <p style="margin:18px 0 6px;color:#64748b">Bericht</p>
        <p style="white-space:pre-wrap;margin:0">${esc(d.bericht)}</p>
        <p style="margin-top:22px;color:#94a3b8;font-size:12px">Je kunt direct op deze mail antwoorden: het antwoord gaat naar ${esc(d.email)}.</p></div>`,
    });
    if (res.error) return { status: "error", message: MISLUKT };
    return { status: "ok", message: "Bedankt, je bericht is verstuurd. We reageren zo snel mogelijk." };
  } catch {
    return { status: "error", message: MISLUKT };
  }
}
