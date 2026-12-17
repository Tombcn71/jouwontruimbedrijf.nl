// Maakt het ene bedrijf aan (eenmalig, na de migraties):
//   node --env-file=.env.local scripts/seed-company.mjs
// Gegevens via SEED_NAME, SEED_EMAIL, SEED_PHONE (anders standaardwaarden). Daarna kun je
// naam, KvK, btw en IBAN aanpassen in het dashboard bij Bedrijf. Het id wordt geprint.
import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL ontbreekt in .env.local");
const sql = neon(url);

const [existing] = await sql`select id, name from companies limit 1`;
if (existing) {
  console.log(`Bedrijf bestaat al: ${existing.name}\nNEXT_PUBLIC_COMPANY_ID=${existing.id}`);
  process.exit(0);
}
const name = process.env.SEED_NAME ?? "Jouw Ontruimbedrijf";
const email = process.env.SEED_EMAIL ?? process.env.ADMIN_EMAILS?.split(",")[0]?.trim() ?? "info@jouwontruimbedrijf.nl";
const phone = process.env.SEED_PHONE ?? "0684168227";
const [row] = await sql`
  insert into companies (clerk_user_id, name, email, phone, service_type, plan)
  values ('admin', ${name}, ${email}, ${phone}, 'ontruimen', 'premium')
  returning id`;
console.log(`Bedrijf aangemaakt: ${name}\nNEXT_PUBLIC_COMPANY_ID=${row.id}`);
