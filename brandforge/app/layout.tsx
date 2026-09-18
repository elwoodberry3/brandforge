/**
 * LAYOUT — BrandForge  ·  canonical shell, root chrome
 *
 * BrandForge presents as a product/tool page with full chrome on every route.
 * Base bg/color/font come from app/globals.css (@layer base) — the previous
 * `bg-white font-sans text-dark antialiased` on <body> duplicated that and is
 * removed. Body renders Space Grotesk via the --font-body → --font-grotesk
 * fallback in the preset (no separate body face is loaded here).
 */

import type { Metadata } from "next";

import { Space_Grotesk, Space_Mono } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

import "./globals.css";

import { build } from "@/build.config";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap", variable: "--font-grotesk",});
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-mono",});

export const metadata: Metadata = {
  title: `${build.name} — IAS Build ${String(build.buildNumber).padStart(3, "0")}`,
  description: build.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${mono.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">   {/* bg/color/font come from globals.css @layer base — don't repeat them here */}
        
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
          Skip to Content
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
