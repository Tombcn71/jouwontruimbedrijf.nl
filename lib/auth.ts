import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, scryptSync, timingSafeEqual } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

/**
 * Eén beheerder (de eigenaar). Geen Clerk: een wachtwoord met scrypt-hash in
 * `ADMIN_PASSWORD_HASH` en een ondertekend sessiecookie (`SESSION_SECRET`).
 * Hash maken: `node scripts/hash-password.mjs "<wachtwoord>"`.
 */
export const SESSION_COOKIE = "jo_session";
const MAX_AGE_S = 60 * 60 * 24 * 14; // 14 dagen

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error("SESSION_SECRET ontbreekt of is te kort (min. 32 tekens).");
  return new TextEncoder().encode(s);
}

/** Vergelijkt twee teksten in constante tijd (ook bij verschillende lengte). */
function safeEqual(a: string, b: string): boolean {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

/**
 * Controleert het wachtwoord: `ADMIN_PASSWORD` (gewone tekst, min. 12 tekens) of anders
 * `ADMIN_PASSWORD_HASH` (scrypt, `salt:hash`).
 */
export function verifyPassword(password: string): boolean {
  const plain = process.env.ADMIN_PASSWORD;
  if (plain) {
    if (plain.length < 12) {
      console.error("ADMIN_PASSWORD is korter dan 12 tekens: inloggen geweigerd.");
      return false;
    }
    return safeEqual(password, plain);
  }
  const stored = process.env.ADMIN_PASSWORD_HASH;
  if (!stored) return false;
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const expected = Buffer.from(hash, "hex");
  const actual = scryptSync(password, salt, expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function createSession(): Promise<void> {
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE_S}s`)
    .sign(secret());
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export async function destroySession(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function isLoggedIn(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return false;
  try {
    await jwtVerify(token, secret());
    return true;
  } catch {
    return false;
  }
}

/** Voor pagina's en acties: zonder sessie naar /inloggen. */
export async function requireSession(): Promise<void> {
  if (!(await isLoggedIn())) redirect("/inloggen");
}
