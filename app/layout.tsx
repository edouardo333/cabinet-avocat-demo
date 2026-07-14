import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://cote-martineau-avocats-demo.example.com";
const siteName = "Côté Martineau, Avocats";
const siteDescription =
  "Cabinet d'avocats à Thetford Mines offrant des services en médiation familiale et en droit criminel, avec une approche fondée sur la rigueur, l'écoute et la confiance.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Médiation familiale & Droit criminel — Thetford Mines`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "avocat Thetford Mines",
    "médiation familiale",
    "droit criminel",
    "cabinet d'avocats Québec",
    "Côté Martineau",
  ],
  authors: [{ name: siteName }],
  openGraph: {
    title: `${siteName} | Médiation familiale & Droit criminel`,
    description: siteDescription,
    url: siteUrl,
    siteName,
    locale: "fr_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Médiation familiale & Droit criminel`,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/favicon.jpg",
    shortcut: "/images/favicon.jpg",
    apple: "/images/favicon.jpg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr-CA" className={`${playfairDisplay.variable} ${inter.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
