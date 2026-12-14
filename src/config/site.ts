// Site-wide settings. Keep SITE.url in step with `site` in astro.config.mjs.
export const SITE = {
  name: "Keenu Capital",
  // TODO(domain): confirm the live domain before launch; canonical links and the sitemap use it.
  url: "https://www.keenucapital.com",
  locale: "en_PK",
  themeColor: "#0b0920",
} as const;
