import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jouwontruimbedrijf.nl"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "nl_NL", siteName: "Jouw Ontruimbedrijf", url: "/" },
  title: "Woning leeghalen na verhuizing of overlijden? Zie je prijs in 1 minuut | Jouw Ontruimbedrijf",
  description:
    "Woning leeghalen na verhuizing of overlijden? Respectvol en discreet, met een duidelijke prijs vooraf. Zie binnen 1 minuut je prijs.",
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
