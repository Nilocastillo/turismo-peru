// @ts-check
import { defineConfig, fontProviders } from "astro/config";

import tailwindcss from "@tailwindcss/vite";

import sitemap from "@astrojs/sitemap";

import mdx from "@astrojs/mdx";

// https://astro.build/config
export default defineConfig({
  site: "https://www.turismoperu.com.pe",
  fonts: [
    {
      name: "Outfit",
      cssVariable: "--font-outfit",
      provider: fontProviders.fontsource(),
      weights: ["100 900"],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
      fallbacks: ["sans-serif"],
    },
  ],
  vite: {
    /** @type {any} */
    plugins: [tailwindcss()],
  },

  integrations: [sitemap(), mdx()],
});
