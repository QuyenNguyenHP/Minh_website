import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minh K. — Freelance Video Editor",
  description: "Video editing for ads, SaaS product demos, short-form content and faceless YouTube channels.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
