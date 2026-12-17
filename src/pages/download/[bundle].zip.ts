import { readFileSync, readdirSync } from "node:fs";
import { zipSync, strToU8, type Zippable } from "fflate";
import { isCatalog, site } from "../../lib/site";
import { demoImageAssets } from "../../lib/demo";

export function getStaticPaths() {
  return isCatalog ? [{ params: { bundle: "agent-sites-starter" } }] : [];
}

export function GET() {
  const files: Zippable = {};
  function include(path: string) {
    files[`agent-sites/${path}`] = readFileSync(path);
  }

  function includeDirectory(directory: string) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) includeDirectory(path);
      else if (entry.isFile() && /\.(astro|css|md|ts|mjs|yml)$/.test(entry.name)) include(path);
    }
  }

  for (const file of [
    ".gitignore", ".nvmrc", "package.json", "package-lock.json", "astro.config.mjs", "tsconfig.json", "AGENTS.md", "README.md",
    "src/content.config.ts", "src/content/blog/first-buyer-consultation.md",
    ".github/workflows/build.yml", ".github/workflows/live.yml",
  ]) include(file);
  for (const directory of ["src/components", "src/layouts", "src/lib", "src/pages", "src/styles", "docs", "scripts", "examples/journal"]) {
    includeDirectory(directory);
  }
  for (const asset of demoImageAssets) {
    include(`examples/images/${asset}.webp`);
  }

  const blankProfile = Object.fromEntries(Object.keys(site.profile).map((field) => [field, field === "disclosures" ? [] : ""]));
  files["agent-sites/site.config.json"] = strToU8(JSON.stringify({
    ...site, mode: "catalog", indexable: false, siteUrl: "", template: "dwell", brand: {}, about: {}, services: {}, seo: {},
    profile: blankProfile, hero: { headline: "", summary: "", image: "", alt: "" },
  }, null, 2) + "\n");

  return new Response(Uint8Array.from(zipSync(files)).buffer, {
    headers: { "Content-Type": "application/zip", "Content-Disposition": 'attachment; filename="agent-sites-starter.zip"' },
  });
}
