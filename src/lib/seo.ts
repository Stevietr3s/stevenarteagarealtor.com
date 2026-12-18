import { journalArticlePath, listedServices, realtorPath, type Photo, type RealtorPage, type Service } from "./services";
import { isIndexable, site } from "./site";

export function pageMetadata(page: RealtorPage, defaults: { title: string; description: string }) {
  const { title = defaults.title, description = defaults.description } = site.seo[page] ?? {};
  return { title, description };
}

export function documentTitle(base: string, name: string) {
  const withName = `${base} | ${name}`;
  return withName.length <= 60 ? withName : base;
}

function siteUrl(path: string) {
  return new URL(path, site.siteUrl).href;
}

const agentId = () => siteUrl(realtorPath("about") + "#agent");

function schemaTelephone(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const national = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (national.length === 10) return `+1-${national.slice(0, 3)}-${national.slice(3, 6)}-${national.slice(6)}`;
  return phone;
}

function postalAddress(address: string) {
  const match = address.match(/^(.*?),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5})(?:-\d{4})?$/);
  if (!match) return { "@type": "PostalAddress", streetAddress: address };
  return {
    "@type": "PostalAddress",
    streetAddress: match[1],
    addressLocality: match[2],
    addressRegion: match[3],
    postalCode: match[4],
    addressCountry: "US",
  };
}

function areaServed() {
  return (site.areas ?? [site.profile.market]).map((name) => ({
    "@type": name === "Greater Sacramento" ? "AdministrativeArea" : "City",
    name,
  }));
}

function sameAs() {
  const { facebook, instagram, linkedin, zillow } = site.socials;
  return [instagram, linkedin, zillow, facebook].map((href) => href?.trim()).filter((href): href is string => Boolean(href));
}

function agentProfile() {
  const { profile, about } = site;
  const profiles = sameAs();
  return {
    "@type": "RealEstateAgent",
    "@id": agentId(),
    name: profile.name,
    url: site.siteUrl,
    telephone: schemaTelephone(profile.phone),
    email: profile.email,
    identifier: profile.license,
    address: postalAddress(profile.address),
    areaServed: areaServed(),
    worksFor: { "@type": "Organization", name: profile.brokerage },
    description: profile.bio,
    ...(profiles.length > 0 && { sameAs: profiles }),
    ...(about.portrait && { image: siteUrl(about.portrait.image) }),
  };
}

export function homeStructuredData() {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: site.profile.name, url: siteUrl(realtorPath("home")), publisher: { "@id": agentId() } },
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

export function serviceStructuredData(service: Service, name: string, description: string, faqs: [string, string][]) {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name,
        description,
        url: siteUrl(realtorPath(service)),
        areaServed: areaServed(),
        provider: { "@id": agentId() },
      },
      agentProfile(),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };
}

export function servicesIndexStructuredData() {
  if (!isIndexable) return;
  return {
    "@context": "https://schema.org",
    "@graph": [
      agentProfile(),
      ...listedServices.map(({ title, detail }) => ({
        "@type": "Service",
        name: title,
        description: detail,
        url: siteUrl(realtorPath("services")),
        areaServed: areaServed(),
        provider: { "@id": agentId() },
      })),
    ],
  };
}

export function journalStructuredData(posts: { title: string; description: string; href: string; date?: Date }[]) {
  if (!isIndexable) return;
  const url = siteUrl(realtorPath("journal"));
  const entries = posts.map((post) => ({
    headline: post.title,
    description: post.description,
    url: siteUrl(post.href),
    ...(post.date && { datePublished: post.date.toISOString() }),
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: `${site.profile.name} real estate blog`,
        url,
        blogPost: entries.map((post) => ({ "@type": "BlogPosting", ...post })),
      },
      {
        "@type": "ItemList",
        itemListElement: entries.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: post.headline,
          url: post.url,
        })),
      },
    ],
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
        dateModified: (updatedAt ?? publishedAt).toISOString(),
        ...(cover && { image: siteUrl(cover.image) }),
        author: { "@id": agentId() },
        publisher: {
          "@type": "Organization",
          name: site.profile.brokerage,
          url: siteUrl(realtorPath("home")),
        },
      },
      agentProfile(),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl(realtorPath("home")) },
          { "@type": "ListItem", position: 2, name: "Blog", item: siteUrl(realtorPath("journal")) },
          { "@type": "ListItem", position: 3, name: title, item: url },
        ],
      },
    ],
  };
}
