import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";

const { mode, siteUrl } = JSON.parse(
  readFileSync(new URL("./site.config.json", import.meta.url), "utf8"),
);

const catalogOrigin = process.env.PAGES_CATALOG_ORIGIN;
if (catalogOrigin && mode !== "catalog") {
  throw new Error("GitHub Pages publishes the template catalog. Set mode to catalog for this deployment.");
}

// This site is served at the domain root (stevenarteagarealtor.com via GitHub Pages).
// A catalog deploy can still pass its own origin and base.
const siteOrigin = catalogOrigin || siteUrl.trim() || undefined;

export default defineConfig({
  output: "static",
  devToolbar: { enabled: false },
  trailingSlash: "always",
  site: siteOrigin,
  base: catalogOrigin ? process.env.PAGES_CATALOG_BASE : "/",
  redirects: {
    "/journal": "/blog/",
  },
});
