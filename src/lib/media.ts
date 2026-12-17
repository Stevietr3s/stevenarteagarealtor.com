import { statSync } from "node:fs";
import { resolve, sep } from "node:path";
import { z } from "astro/zod";

const directory = resolve("public", "images");

export function isPublicImage(image: string) {
  const path = resolve("public", "." + image);
  return image.startsWith("/images/") && path.startsWith(directory + sep) &&
    /\.(webp|avif|jpe?g|png)$/i.test(path) &&
    statSync(path, { throwIfNoEntry: false })?.isFile() === true;
}

const text = z.string().trim().min(1);
export const photoSchema = z.strictObject({ image: text, alt: text });
