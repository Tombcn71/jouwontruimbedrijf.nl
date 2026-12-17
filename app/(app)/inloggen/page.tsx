import { redirect } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";
import { inloggen } from "./actions";

export const metadata = { title: "Inloggen" };

export default async function InloggenPage({
  searchParams,
}: {
  searchParams: Promise<{ fout?: string }>;
}) {
  if (await isLoggedIn()) redirect("/dashboard");
  const { fout } = await searchParams;
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/40 p-6">
      <form action={inloggen} className="w-full max-w-sm space-y-4 rounded-2xl border bg-background p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Inloggen</h1>
        <label className="block text-sm font-medium" htmlFor="wachtwoord">
          Wachtwoord
        </label>
        <input
          id="wachtwoord"
          name="wachtwoord"
          type="password"
          autoComplete="current-password"
          required
          autoFocus
          className="w-full rounded-lg border px-3 py-2"
        />
        {fout === "fout" && <p className="text-sm text-red-600">Onjuist wachtwoord.</p>}
        {fout === "geen-bedrijf" && (
          <p className="text-sm text-red-600">Er is nog geen bedrijf aangemaakt. Draai het seed-script.</p>
        )}
        {fout === "wacht" && <p className="text-sm text-red-600">Te veel pogingen. Probeer het later opnieuw.</p>}
        <button type="submit" className="w-full rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">
          Inloggen
        </button>
      </form>
    </main>
  );
}
