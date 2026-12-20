// Vraagt ChatGPT en Gemini wat een woningontruiming kost, per woningtype, met dezelfde korte vraag zoals een klant hem stelt: wat kost een ontruiming van een woning van zoveel m². Alleen de oppervlakte, geen woningtype en geen extra voorwaarden, en zonder onze naam of prijzen.
// Doet elke vraag meerdere keren en neemt de mediaan. Schrijft het resultaat naar het opgegeven bestand.
// Gebruik: node scripts/meet-ai-prijzen.mjs uitvoer.json   (sleutels OPENAI_API_KEY en GEMINI_API_KEY uit .env.local)
import fs from "node:fs";

const env = Object.fromEntries(fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=") && !l.startsWith("#")).map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, "")]; }));
const UIT = process.argv[2] || "ai-prijzen-meting.json";
const HERHAAL = 5;
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5.4";
const GEMINI_MODEL = process.env.GEMINI_MODEL || env.GEMINI_MODEL || "gemini-3.8-flash";

const TYPES = [
  { woning: "Zorgkamer / verzorgingshuis", beschrijving: "een zorgkamer of kamer in een verzorgingshuis", m2: 25, m3: 10 },
  { woning: "Studio", beschrijving: "een studio", m2: 35, m3: 14 },
  { woning: "Seniorenflat", beschrijving: "een seniorenflat of seniorenwoning", m2: 60, m3: 25 },
  { woning: "Appartement", beschrijving: "een appartement", m2: 75, m3: 30 },
  { woning: "Tussenwoning", beschrijving: "een tussenwoning", m2: 120, m3: 50 },
  { woning: "Hoekwoning", beschrijving: "een hoekwoning", m2: 135, m3: 56 },
  { woning: "Vrijstaande woning", beschrijving: "een vrijstaande woning", m2: 180, m3: 75 },
];

const vraag = (t) => `Wat kost een ontruiming van een woning van ${t.m2} m²? Geef een prijsbereik in euro's. Antwoord alleen met JSON in dit formaat: {"min": getal, "max": getal}`;

const pak = (tekst) => { const m = tekst.match(/\{[^{}]*"min"[^{}]*\}/s); if (!m) return null; try { const j = JSON.parse(m[0]); return Number.isFinite(+j.min) && Number.isFinite(+j.max) && +j.max >= +j.min ? [+j.min, +j.max] : null; } catch { return null; } };
const mediaan = (a) => { const s = [...a].sort((x, y) => x - y); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

async function chatgpt(p) {
  const r = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { Authorization: `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" }, body: JSON.stringify({ model: OPENAI_MODEL, messages: [{ role: "user", content: p }], max_completion_tokens: 600 }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message ?? r.status); return j.choices?.[0]?.message?.content ?? "";
}
async function gemini(p) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${env.GEMINI_API_KEY}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contents: [{ parts: [{ text: p }] }] }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error?.message ?? r.status); return j.candidates?.[0]?.content?.parts?.map((x) => x.text).join("") ?? "";
}

const uit = { gemeten: new Date().toISOString().slice(0, 10), modellen: { chatgpt: OPENAI_MODEL, gemini: GEMINI_MODEL }, herhalingen: HERHAAL, rijen: [] };
for (const t of TYPES) {
  const rij = { woning: t.woning, m2: t.m2, m3: t.m3, ai: {}, ruw: {} };
  for (const [naam, f] of [["chatgpt", chatgpt], ["gemini", gemini]]) {
    const antw = [];
    for (let i = 0; i < HERHAAL; i++) { try { const b = pak(await f(vraag(t))); if (b) antw.push(b); } catch (e) { console.warn(naam, t.woning, e.message); } }
    rij.ruw[naam] = antw;
    if (antw.length >= 3) rij.ai[naam] = [mediaan(antw.map((a) => a[0])), mediaan(antw.map((a) => a[1]))];
  }
  console.log(t.woning, JSON.stringify(rij.ai));
  uit.rijen.push(rij);
}
fs.writeFileSync(UIT, JSON.stringify(uit, null, 1));
console.log("Klaar:", UIT);
