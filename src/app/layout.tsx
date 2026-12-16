import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "@/content/profile";
import "./globals.css";

const sora = localFont({
  src: "../fonts/Sora-Variable.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Desenvolvedor full stack e co-fundador da ERMAX. Sites, e-commerces e sistemas web com Next.js, React, TypeScript e Supabase.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mateus-melo.vercel.app"),
  title,
  description,
  authors: [{ name: profile.fullName }],
  openGraph: { title, description, type: "profile", locale: "pt_BR" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#05060a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${GeistSans.variable} ${GeistMono.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
