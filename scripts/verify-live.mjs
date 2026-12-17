import { unzipSync } from "fflate";

const [canonicalInput, aliasInput] = process.argv.slice(2);

function httpsOrigin(input) {
  const url = new URL(input);
  if (url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password) {
    throw new Error("Supply an HTTPS origin without a path, query, or credentials.");
  }
  return url;
}

async function read(url) {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}.`);
  return { text: await response.text(), headers: response.headers };
}

async function verifyCatalog(input) {
  const url = new URL(input);
  if (url.protocol !== "https:" || !url.pathname.endsWith("/") ||
      url.search || url.hash || url.username || url.password) {
    throw new Error("Supply the HTTPS catalog URL with a trailing slash.");
  }

  const { text: page } = await read(url);
  const templates = [...new Set([...page.matchAll(/data-template="([a-z0-9-]+)"/g)].map((match) => match[1]))];
  const download = new URL("download/agent-sites-starter.zip", url);
  if (!templates.length || !page.includes(`href="${download.pathname}"`)) {
    throw new Error("The catalog is missing template choices or the starter download.");
  }

  await Promise.all(templates.map(async (id) => {
    const home = new URL(`demo/${id}/`, url);
    const { text } = await read(home);
    if (!text.includes(`realtor-${id}`)) throw new Error(`${home} did not render its template.`);
  }));

  const response = await fetch(download, { redirect: "error", signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`${download} returned HTTP ${response.status}.`);
  const archive = unzipSync(new Uint8Array(await response.arrayBuffer()));
  for (const file of ["site.config.json", "package.json", ...templates.map((id) => `examples/images/${id}.webp`)]) {
    if (!archive[`agent-sites/${file}`]) throw new Error(`The starter ZIP is missing ${file}.`);
  }
  console.log(`Verified the catalog, ${templates.length} template previews, and the starter ZIP at ${url.href}.`);
}

async function main() {
  if (!canonicalInput) throw new Error("Usage: npm run verify:live -- https://your-domain.com [https://www.your-domain.com]");
  if (aliasInput === "--catalog") return verifyCatalog(canonicalInput);
  const origin = httpsOrigin(canonicalInput);
  const [{ text: page, headers }, { text: robots }, { text: sitemap }] = await Promise.all([
    read(origin), read(new URL("/robots.txt", origin)), read(new URL("/sitemap-index.xml", origin)),
  ]);

  const canonicalTag = page.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
  const href = canonicalTag?.match(/\bhref=["']([^"']+)["']/i)?.[1];
  if (href !== origin.href) throw new Error(`Homepage canonical was ${href ?? "missing"}. Expected ${origin.href}.`);
  if (/noindex|\bnone\b/i.test(headers.get("x-robots-tag") ?? "") ||
      /<meta\b[^>]*\bname=["'](?:robots|googlebot)["'][^>]*\b(?:noindex|none)\b/i.test(page)) {
    throw new Error("Homepage returned a noindex directive.");
  }

  const sitemapUrl = new URL("/sitemap-index.xml", origin);
  if (!robots.split(/\r?\n/).some((line) => line.trim() === `Sitemap: ${sitemapUrl.href}`)) {
    throw new Error("robots.txt is missing the canonical sitemap.");
  }
  if (/^\s*Disallow:\s*\/\s*$/im.test(robots)) throw new Error("robots.txt blocks the site root.");

  const discovered = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
  if (!discovered.length || discovered.some((url) => url.origin !== origin.origin)) {
    throw new Error("The sitemap index must list at least one sitemap on the canonical origin.");
  }
  const lists = await Promise.all(discovered.map((url) => read(url)));
  if (!lists.some(({ text }) => text.includes(`<loc>${origin.href}</loc>`))) {
    throw new Error("The sitemap does not list the canonical homepage.");
  }

  if (aliasInput) {
    const alias = httpsOrigin(aliasInput);
    const response = await fetch(alias, { redirect: "manual", signal: AbortSignal.timeout(15_000) });
    const location = response.headers.get("location");
    if (![301, 308].includes(response.status) || !location || new URL(location, alias).href !== origin.href) {
      throw new Error(`${alias.href} must redirect to ${origin.href} with HTTP 301 or 308.`);
    }
  }

  console.log(`Verified HTTPS, canonical URL, indexing directives, and sitemap for ${origin.origin}.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
