import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dorcas Sodokin — Designer UX/UI",
  description:
    "Portfolio de Dorcas Sodokin, Designer UX/UI basée à Cotonou. Je transforme vos idées en interfaces claires, élégantes et pensées pour vos utilisateurs — de la recherche aux maquettes prêtes à coder.",
  keywords: [
    "Designer UX/UI",
    "Cotonou",
    "Bénin",
    "UI Design",
    "UX Design",
    "Design System",
    "Prototypage",
    "Figma",
  ],
  authors: [{ name: "Dorcas Sodokin" }],
  openGraph: {
    title: "Dorcas Sodokin — Designer UX/UI",
    description:
      "Je conçois des interfaces & des expériences digitales claires, élégantes et centrées utilisateur.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="bg-paper text-ink min-h-full">{children}</body>
    </html>
  );
}
