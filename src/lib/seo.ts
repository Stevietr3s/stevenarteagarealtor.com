import { journalArticlePath, realtorPath, type Photo, type RealtorPage, type Service } from "./services";
import { isIndexable, site } from "./site";

export function pageMetadata(page: RealtorPage, defaults: { title: string; description: string }) {
  const { title = defaults.title, description = defaults.description } = site.seo[page] ?? {};
  return { title, description };
}

function siteUrl(path: string) {
  return new URL(path, site.siteUrl).href;
}

function agent() {
  return {
    "@type": "Person",
    "@id": siteUrl(realtorPath("about") + "#agent"),
    name: site.profile.name,
    url: siteUrl(realtorPath("about")),
  };
}

function agentProfile() {
  const { profile, about } = site;
  return {
    ...agent(),
    jobTitle: "Real estate agent",
    description: profile.bio,
    worksFor: { "@type": "Organization", name: profile.brokerage },
    telephone: profile.phone,
    email: profile.email,
    ...(about.portrait && { image: siteUrl(about.portrait.image) }),
  };
}

export function homeStructuredData() {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: site.profile.name, url: siteUrl(realtorPath("home")), publisher: agent() },
      agentProfile(),
    ],
  };
}

export function aboutStructuredData() {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: siteUrl(realtorPath("about")),
    mainEntity: agentProfile(),
  };
}

export function serviceStructuredData(service: Service, name: string, description: string) {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: siteUrl(realtorPath(service)),
    areaServed: site.profile.market,
    provider: agent(),
  };
}

interface Article {
  slug: string;
  title: string;
  description: string;
  publishedAt: Date;
  updatedAt?: Date;
  cover?: Photo;
}

export function articleStructuredData({ slug, title, description, publishedAt, updatedAt, cover }: Article) {
  if (!isIndexable) return;
  const url = siteUrl(journalArticlePath(slug));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        url,
        mainEntityOfPage: url,
        headline: title,
        description,
        datePublished: publishedAt.toISOString(),
        ...(updatedAt && { dateModified: updatedAt.toISOString() }),
        ...(cover && { image: siteUrl(cover.image) }),
        author: agent(),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Journal", item: siteUrl(realtorPath("journal")) },
          { "@type": "ListItem", position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
