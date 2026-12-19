import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jouwontruimbedrijf.nl"),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  openGraph: { type: "website", locale: "nl_NL", siteName: "Jouw Ontruimbedrijf", url: "/", images: OG_IMAGES },
  title: "Woning leeghalen na overlijden of verhuizing? Zie je prijs in 1 minuut | Jouw Ontruimbedrijf",
  description:
    "Woning leeghalen na overlijden of verhuizing? Respectvol en discreet, met een duidelijke prijs vooraf. Zie binnen 1 minuut je prijs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <script src="/embed.js" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
