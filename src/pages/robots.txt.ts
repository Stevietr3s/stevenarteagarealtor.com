import { isIndexable, site } from "../lib/site";

export function GET() {
  const robots = isIndexable
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap-index.xml", site.siteUrl)}\n`
    : "User-agent: *\nAllow: /\n";
  return new Response(robots, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
