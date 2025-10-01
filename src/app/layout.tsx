import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paint Calc - Calculateur de Peinture Professionnel | Quantité & Conseils",
  description: "Calculateur de peinture professionnel gratuit. Calculez précisément la quantité de peinture nécessaire pour vos projets. Conseils experts, calculs détaillés, guide complet pour artisans et particuliers.",
  keywords: [
    "calculateur peinture",
    "quantité peinture",
    "calcul peinture",
    "peinture m2",
    "rendement peinture",
    "conseils peinture",
    "artisan peinture",
    "bricolage peinture",
    "rénovation peinture",
    "peinture maison",
    "calcul surface peinture",
    "combien de peinture",
    "rendement peinture m2",
    "calculateur peinture gratuit",
    "peinture intérieure",
    "peinture extérieure",
    "guide peinture",
    "conseils peinture professionnel",
    "calcul peinture mur",
    "quantité peinture par m2"
  ],
  authors: [{ name: "Tristan Baldazzi", url: "mailto:tristan.baldazzi@makemydesign.fr" }],
  creator: "Tristan Baldazzi",
  publisher: "MakeMyDesign",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://paint-calc.vercel.app",
    title: "Paint Calc - Calculateur de Peinture Professionnel",
    description: "Calculateur de peinture professionnel gratuit. Calculez précisément la quantité de peinture nécessaire pour vos projets avec nos conseils experts.",
    siteName: "Paint Calc",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Paint Calc - Calculateur de Peinture Professionnel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paint Calc - Calculateur de Peinture Professionnel",
    description: "Calculateur de peinture professionnel gratuit. Calculez précisément la quantité de peinture nécessaire pour vos projets.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://paint-calc.vercel.app",
    languages: {
      'fr-FR': 'https://paint-calc.vercel.app',
      'fr': 'https://paint-calc.vercel.app',
    },
  },
  category: "Tools",
  classification: "Calculateur de peinture professionnel",
  manifest: "/manifest.json",
  metadataBase: new URL('https://paint-calc.vercel.app'),
  other: {
    "application-name": "Paint Calc",
    "apple-mobile-web-app-title": "Paint Calc",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#1e293b",
    "theme-color": "#1e293b",
    "format-detection": "telephone=no",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
