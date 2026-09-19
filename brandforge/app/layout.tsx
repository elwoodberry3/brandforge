/**
 * LAYOUT — BrandForge  ·  canonical shell, root chrome
 *
 * BrandForge loads TWO fonts only: Space Grotesk (display) + Space Mono (code).
 * There is no separate body face — body copy renders Space Grotesk via the preset's
 * --font-body → --font-grotesk fallback. So the <html> className references only
 * grotesk + mono; do NOT add ${body.variable} (there is no such const here).
 *
 * Base bg/color/font come from app/globals.css (@layer base) — not repeated on <body>.
 * Both fonts resolve from node_modules/next after `npm install`.
 */

import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { build } from "@/build.config";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-grotesk",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: `${build.name} — IAS Build ${String(build.buildNumber).padStart(3, "0")}`,
  description: build.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
