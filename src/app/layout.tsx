import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TherapiePraxis Köln | Ergotherapie · Physiotherapie · Logopädie · Kunsttherapie",
  description:
    "Die TherapiePraxis Köln bietet ganzheitliche Therapie: Ergotherapie, Physiotherapie, Sprachtherapie (Logopädie), Kunsttherapie und Tiergestützte Therapie in Köln-Nippes. Jetzt Termin anfragen!",
  keywords: [
    "Ergotherapie Köln",
    "Physiotherapie Köln",
    "Logopädie Köln",
    "Sprachtherapie Köln",
    "Kunsttherapie Köln",
    "Tiergestützte Therapie",
    "TherapiePraxis Köln",
    "Therapie Köln Nippes",
  ],
  authors: [{ name: "TherapiePraxis Köln GmbH" }],
  openGraph: {
    title: "TherapiePraxis Köln | Ganzheitliche Therapie",
    description:
      "Interdisziplinäre Therapiepraxis in Köln – Ergotherapie, Physiotherapie, Logopädie, Kunsttherapie und mehr.",
    url: "https://therapiepraxis-koeln.de",
    siteName: "TherapiePraxis Köln",
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
