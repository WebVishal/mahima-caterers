import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Noto_Serif_Devanagari,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Mahima Caterers | Royal Indian Wedding Planning, Mandap Decor & Catering — Jaipur",
  description:
    "Jaipur's premier Indian wedding planner, royal mandap decorator, and heirloom caterer since 2000. Bespoke Haldi, Mehndi, Sangeet, Baraat, and Palace Reception experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${greatVibes.variable} ${devanagari.variable} scroll-smooth`}
    >
      <body className="font-sans bg-ivory-50 text-ink-900 antialiased selection:bg-marigold-100 selection:text-maroon-900 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
