import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { isPublicImage, photoSchema } from "./lib/media";

const text = z.string().trim().min(1);
const article = {
  title: text,
  description: text,
};
const posts = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z.strictObject({
    ...article,
    seoTitle: text.max(60).optional(),
    seoDescription: text.max(155).optional(),
    category: text.optional(),
    cover: photoSchema.refine(({ image }) => isPublicImage(image), {
      path: ["image"],
      message: "Choose an existing image under public/images.",
    }).optional(),
    status: z.enum(["draft", "published"]).default("draft"),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    sourceUrls: z.array(z.url()).default([]),
  }).refine((post) => post.status === "draft" || !!post.publishedAt, {
    path: ["publishedAt"],
    message: "Published posts require a publication date.",
  }).refine(({ publishedAt, updatedAt }) => !publishedAt || !updatedAt || updatedAt >= publishedAt, {
    path: ["updatedAt"],
    message: "The update date must be on or after the publication date.",
  }),
});
const demoPosts = defineCollection({
  loader: glob({ base: "./examples/journal", pattern: "**/*.md" }),
  schema: z.strictObject({
    ...article,
    category: text,
    cover: photoSchema,
    order: z.number().int().positive(),
  }),
});

export const collections = { posts, demoPosts };
