import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// The public site is static. Cloudflare Pages Functions in functions/ handle the
// enquiry endpoint and the small first-party event beacon.
export default defineConfig({
  site: "https://finneh.xyz",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  markdown: {
    syntaxHighlight: false,
  },
  integrations: [
    mdx(),
    sitemap({
      filter(page) {
        const path = new URL(page).pathname;
        return !["/thanks/", "/privacy/", "/403/", "/404/", "/500/", "/503/"].includes(path);
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
