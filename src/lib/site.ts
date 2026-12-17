import { z } from "astro/zod";
import configInput from "../../site.config.json";
import { realtorPages, serviceNames } from "./services";
import { phoneHref } from "./phone";
import { isPublicImage, photoSchema } from "./media";
import { contrastRatio, fonts, themes, type Brand, type Font, type Theme } from "./themes";

const text = z.string().trim();
const color = z.string().regex(/^#[\da-f]{6}$/i, "Use a six-digit hex color");

const serviceSchema = z.strictObject({
  headline: text.min(1).optional(),
  lead: text.min(1).optional(),
  hero: photoSchema.optional(),
  detail: photoSchema.optional(),
});

const siteSchema = z.strictObject({
  version: z.literal(1),
  mode: z.enum(["catalog", "site"]),
  indexable: z.boolean(),
  siteUrl: text,
  template: z.enum(Object.keys(themes) as Theme[]),
  brand: z.strictObject({
    background: color,
    ink: color,
    accent: color,
    font: z.enum(Object.keys(fonts) as Font[]),
  }).partial(),
  profile: z.strictObject({
    name: text,
    brokerage: text,
    phone: text,
    email: text,
    license: text,
    address: text,
    market: text,
    bio: text,
    disclosures: z.array(text.min(1)),
  }),
  about: z.strictObject({
    portrait: photoSchema.optional(),
    story: text.min(1).optional(),
    specialties: z.array(z.strictObject({ title: text.min(1), detail: text.min(1) })).max(4).optional(),
  }).default({}),
  services: z.partialRecord(z.enum(serviceNames), serviceSchema).default({}),
  seo: z.partialRecord(z.enum(realtorPages), z.strictObject({
    title: text.min(1).optional(),
    description: text.min(1).optional(),
  })).default({}),
  hero: z.strictObject({
    headline: text,
    summary: text,
    image: text,
    alt: text,
  }),
  areas: z.array(text.min(1)).min(1).optional(),
  socials: z.strictObject({
    facebook: text,
    instagram: text,
    linkedin: text,
    zillow: text,
  }).partial().default({}),
});

function parseSite() {
  const config = siteSchema.parse(configInput);
  if (config.mode === "catalog") return config;

  const missing = Object.entries({
    ...config.profile,
    ...config.hero,
  }).filter(([key, value]) => {
    if (key === "disclosures") return false;
    if ((key === "image" || key === "alt") && !config.hero.image) return false;
    return !value;
  }).map(([key]) => key);

  const issues = missing.length ? ["Complete these fields in site.config.json: " + missing.join(", ")] : [];
  if (config.profile.email && !z.email().safeParse(config.profile.email).success) issues.push("Enter a valid public email address.");
  if (config.profile.phone &&
      (!/^\+?[\d\s().-]+$/.test(config.profile.phone) ||
      !/^tel:\+?\d{7,15}$/.test(phoneHref(config.profile.phone)))) {
    issues.push("Enter a public phone number with digits and an optional international prefix.");
  }
  const url = URL.canParse(config.siteUrl) ? new URL(config.siteUrl) : undefined;
  if (config.siteUrl && (!url || url.protocol !== "https:" || url.pathname !== "/" || url.search || url.hash || url.username || url.password)) {
    issues.push("siteUrl must be the HTTPS origin of your public site.");
  }
  if (config.indexable && (!url || !url.hostname.includes(".") || /(^|\.)(example\.(com|org|net)|example|test|invalid|local|localhost)$/.test(url.hostname))) {
    issues.push("An indexable site requires its real public domain.");
  }

  const images = [
    { field: "hero", image: config.hero.image },
    { field: "about.portrait", image: config.about.portrait?.image },
    ...serviceNames.flatMap((service) => (["hero", "detail"] as const).map((key) => ({
      field: `services.${service}.${key}`,
      image: config.services[service]?.[key]?.image,
    }))),
  ];
  for (const { field, image } of images) {
    if (image && !isPublicImage(image)) {
      issues.push(`Choose an approved WebP, AVIF, JPEG or PNG under public/images for ${field}.`);
    }
  }

  const brand = { ...themes[config.template].brand, ...config.brand };
  if (contrastRatio(brand.background, brand.ink) < 4.5) {
    issues.push("Choose text and background colors with at least 4.5:1 contrast.");
  }

  if (issues.length) throw new Error(issues.join("\n"));
  return config;
}

export const site = parseSite();
export const isCatalog = site.mode === "catalog";
export const isIndexable = site.mode === "site" && site.indexable && process.env.SITE_PREVIEW !== "1";
export type Profile = typeof site.profile;
export type About = typeof site.about;

export function formatLicense(license: string) {
  const value = license.trim();
  if (!value) return "";
  return /^DRE\b/i.test(value) ? value : `License ${value}`;
}

export function brandFor(template: Theme, brand: Partial<Brand> = {}): Brand {
  return { ...themes[template].brand, ...brand };
}
