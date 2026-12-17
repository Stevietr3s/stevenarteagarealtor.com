import type { ImageMetadata } from "astro";
import { posix } from "node:path";

const files = import.meta.glob<ImageMetadata>([
  "../../examples/images/*.webp",
  "../../public/images/**/*.[wW][eE][bB][pP]",
  "../../public/images/**/*.[aA][vV][iI][fF]",
  "../../public/images/**/*.[jJ][pP][gG]",
  "../../public/images/**/*.[jJ][pP][eE][gG]",
  "../../public/images/**/*.[pP][nN][gG]",
], { import: "default" });

export function photoAsset(image: string) {
  const path = image.startsWith("/demo-assets/")
    ? image.replace("/demo-assets/", "../../examples/images/")
    : "../../public" + posix.normalize(image);
  const load = files[path];
  if (!load) throw new Error(`Could not load photo: ${image}`);
  return load();
}
