import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { THEME_SCRIPT } from "@/components/theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Jouw Ontruimbedrijf", template: "%s · Jouw Ontruimbedrijf" },
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#166534" };

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        {/* Licht of donker zoals het systeem staat, vóór de eerste weergave (geen flits). */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        {children}
      </body>
    </html>
  );
}
