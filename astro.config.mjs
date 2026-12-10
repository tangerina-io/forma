// @ts-check
import { defineConfig } from "astro/config";
import { fonts } from "./src/fonts.mjs";

// Builds the design website: the package's documentation, with its foundations, patterns, icons and a page per
// component (src/pages, with the site's own parts in src/site, which the package does not ship). It is a static site
// served at its own address, which the canonical URLs, social tags, robots.txt and sitemap carry ("Deploy the design
// website" in README.md).
export default defineConfig({
  site: "https://design.tangerina.io",
  // The sites run on 4320, 4321 and 4322, so the design website runs beside them.
  server: { port: 4323 },
  trailingSlash: "never",
  build: { format: "file" },
  fonts,
  vite: { build: { cssTarget: "safari15.4" } },
});
