import type { Config } from "tailwindcss";
import iasPreset from "./tailwind-preset";

/**
 * BrandForge — extends the shared IAS preset. No app-specific tokens required;
 * `btn: 5px` and all neutral names it used (dark/light/mid/muted/hair) now come
 * from the preset. Body copy renders Space Grotesk via the --font-body fallback.
 */
const config: Config = {
  presets: [iasPreset],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
};

export default config;
