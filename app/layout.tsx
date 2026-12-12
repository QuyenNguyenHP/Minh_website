import type { Metadata } from "next";
import { Anton, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

// Fonts of the Rivok sections (About, Work, Process). The rest of the page keeps its own fonts.
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-dm", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600"], style: ["italic"], variable: "--font-playfair", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });

export const metadata: Metadata = {
  title: "Minh K. — Freelance Video Editor",
  description: "Video editing for ads, SaaS product demos, short-form content and faceless YouTube channels.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${dmSans.variable} ${playfair.variable} ${anton.variable}`}><body>{children}</body></html>;
}
