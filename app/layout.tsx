import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jouw Ontruimbedrijf | Woning ontruimen, direct een richtprijs",
  description:
    "Woning leeghalen na verhuizing of overlijden? Respectvol en discreet, met een duidelijke prijs vooraf. Zie binnen 1 minuut je richtprijs.",
  robots: { index: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <script src="https://www.ontruimai.nl/embed.js" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
