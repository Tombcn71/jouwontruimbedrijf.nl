// Gebruik: node scripts/hash-password.mjs "jouw-wachtwoord"  →  zet de uitvoer in ADMIN_PASSWORD_HASH
import { randomBytes, scryptSync } from "node:crypto";
const pw = process.argv[2];
if (!pw || pw.length < 12) {
  console.error("Geef een wachtwoord van minstens 12 tekens.");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
console.log(`${salt}:${scryptSync(pw, salt, 64).toString("hex")}`);
