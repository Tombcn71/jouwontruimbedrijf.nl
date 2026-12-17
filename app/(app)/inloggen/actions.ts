"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createSession, destroySession, verifyPassword } from "@/lib/auth";

// Eenvoudige rem tegen raden: max. 5 foute pogingen per 15 minuten per IP (per serverinstantie).
const pogingen = new Map<string, { n: number; tot: number }>();

export async function inloggen(formData: FormData) {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "onbekend";
  const nu = Date.now();
  const p = pogingen.get(ip);
  if (p && p.tot > nu && p.n >= 5) redirect("/inloggen?fout=wacht");

  const ok = verifyPassword(String(formData.get("wachtwoord") ?? ""));
  if (!ok) {
    pogingen.set(ip, { n: (p && p.tot > nu ? p.n : 0) + 1, tot: nu + 15 * 60 * 1000 });
    await new Promise((r) => setTimeout(r, 800));
    redirect("/inloggen?fout=fout");
  }
  pogingen.delete(ip);
  await createSession();
  redirect("/dashboard");
}

export async function uitloggen() {
  await destroySession();
  redirect("/inloggen");
}
