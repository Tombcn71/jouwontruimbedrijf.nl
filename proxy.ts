import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

/** Beschermt /dashboard: zonder geldig sessiecookie → /inloggen. */
export default async function proxy(req: NextRequest) {
  const token = req.cookies.get("jo_session")?.value;
  const secret = process.env.SESSION_SECRET;
  if (token && secret) {
    try {
      await jwtVerify(token, new TextEncoder().encode(secret));
      return NextResponse.next();
    } catch {
      /* ongeldig → hieronder naar inloggen */
    }
  }
  return NextResponse.redirect(new URL("/inloggen", req.url));
}

export const config = { matcher: ["/dashboard/:path*"] };
