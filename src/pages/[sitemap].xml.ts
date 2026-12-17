import type { APIRoute } from "astro";
import { publishedPosts } from "../lib/blog";
import { journalArticlePath, realtorPages, realtorPath } from "../lib/services";
import { isIndexable, site } from "../lib/site";

export function getStaticPaths() {
  return isIndexable ? ["sitemap-index", "sitemap-0"].map((sitemap) => ({ params: { sitemap } })) : [];
}

function location(path: string) {
  const url = new URL(path, site.siteUrl).href.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return `<loc>${url}</loc>`;
}

export const GET: APIRoute = async ({ params }) => {
  const namespace = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  let xml;
  if (params.sitemap === "sitemap-index") {
    xml = `<sitemapindex ${namespace}><sitemap>${location("/sitemap-0.xml")}</sitemap></sitemapindex>`;
  } else {
    const posts = await publishedPosts();
    const pages = realtorPages.filter((page) => page !== "journal" || posts.length > 0)
      .map((page) => `<url>${location(realtorPath(page))}</url>`);
    const articles = posts.map(({ id, data }) => {
      const lastmod = (data.updatedAt ?? data.publishedAt)!.toISOString();
      return `<url>${location(journalArticlePath(id))}<lastmod>${lastmod}</lastmod></url>`;
    });
    xml = `<urlset ${namespace}>\n${[...pages, ...articles].join("\n")}\n</urlset>`;
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${xml}\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
