import Link from "next/link";
import { requireCompany } from "@/lib/current-company";
import { Button } from "@/components/ui/button";
import { GreenTheme } from "@/app/_components/green-theme";
import { ThemeToggle } from "@/components/theme";
import { uitloggen } from "../inloggen/actions";

/** Eigen beheerplek voor marketing (posities in Google, later campagnes). Zelfde inlog als het dashboard. */
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireCompany();
  return (
    <div className="min-h-dvh bg-white text-foreground">
      <GreenTheme />
      <header className="sticky top-0 z-20 flex h-14 items-center gap-4 border-b bg-background px-4">
        <Link href="/admin" className="font-semibold">Marketing</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/admin/posities" className="text-muted-foreground hover:text-foreground">Posities</Link>
          <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">Naar het dashboard</Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <ThemeToggle />
          <form action={uitloggen}>
            <Button type="submit" variant="outline" size="sm">Uitloggen</Button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl p-4 md:p-8">{children}</main>
    </div>
  );
}
