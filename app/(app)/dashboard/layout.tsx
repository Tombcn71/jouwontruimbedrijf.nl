import { isOrgAdmin, requireCompany } from "@/lib/current-company";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { AppSidebar } from "./app-sidebar";
import { GreenTheme } from "@/app/_components/green-theme";
import { ThemeToggle } from "@/components/theme";
import { uitloggen } from "../inloggen/actions";

/** Dashboard van het bedrijf (één beheerder, geen abonnement). */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireCompany();
  const admin = await isOrgAdmin();

  return (
    <TooltipProvider>
      <GreenTheme />
      <SidebarProvider>
        <AppSidebar admin={admin} />
        <SidebarInset className="bg-muted/40">
          <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b bg-background px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-1 h-4!" />
            <div className="ml-auto flex items-center gap-3">
              <ThemeToggle />
              <form action={uitloggen}>
                <Button type="submit" variant="outline" size="sm">
                  Uitloggen
                </Button>
              </form>
            </div>
          </header>
          <main className="mx-auto w-full max-w-6xl flex-1 p-4 md:p-8">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
