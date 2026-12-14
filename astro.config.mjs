// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Static site: one page built to plain HTML, served from S3 behind CloudFront.
export default defineConfig({
  site: "https://www.keenucapital.com",   // keep in step with SITE.url in src/config/site.ts
  trailingSlash: "never",
  build: { format: "file" },
  vite: {
    build: {
      // supported browsers (the design uses :has() and <dialog>); explicit targets keep the
      // unprefixed backdrop-filter in the minified CSS
      cssTarget: ["chrome111", "edge111", "firefox121", "safari16.4", "ios16.4"],
    },
  },
  integrations: [sitemap({ filter: (page) => !page.includes("/404") })],
});
