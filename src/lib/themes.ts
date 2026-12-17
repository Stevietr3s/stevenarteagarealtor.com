export const fonts = {
  fine: { label: "Fine serif", stack: '"Newsreader Variable", Georgia, serif' },
  editorial: { label: "Editorial serif", stack: '"Fraunces Variable", Georgia, serif' },
  clean: { label: "Modern sans", stack: '"Manrope Variable", Arial, sans-serif' },
  classic: { label: "Classic serif", stack: 'Georgia, serif' },
} as const;

export type Font = keyof typeof fonts;
export type Brand = { background: string; ink: string; accent: string; font: Font };

export const themes = {
  dwell: {
    name: "Dwell",
    style: "Modern luxury",
    description: "Cinematic photography and elegant type for design-led real estate.",
    brand: { background: "#F9F5ED", ink: "#281F1B", accent: "#824729", font: "fine" },
    hero: {
      headline: "At home in the desert.",
      summary: "Thoughtful real estate for Scottsdale and the surrounding Sonoran desert.",
      image: "/demo-assets/dwell.webp",
      alt: "Contemporary desert home with warmly lit windows at sunset",
    },
    nameSample: "Morgan Hayes",
    marketSample: "Scottsdale, Arizona",
  },
  juniper: {
    name: "Juniper",
    style: "Warm editorial",
    description: "A botanical print with a framed portrait of the neighborhood.",
    brand: { background: "#F8F7EF", ink: "#203F34", accent: "#315444", font: "classic" },
    hero: {
      headline: "Make yourself at home.",
      summary: "A steady hand for finding your place on the Cape.",
      image: "/demo-assets/juniper.webp",
      alt: "A coastal shingle house with an olive door and hydrangeas",
    },
    nameSample: "Claire Bennett",
    marketSample: "Cape Cod, Massachusetts",
  },
  form: {
    name: "Form",
    style: "Urban contemporary",
    description: "Bold typography and a magazine layout for a city specialist.",
    brand: { background: "#F9F9F6", ink: "#141412", accent: "#FF4B22", font: "clean" },
    hero: {
      headline: "Find your part of the city.",
      summary: "A closer look at buying and selling in Brooklyn.",
      image: "/demo-assets/form.webp",
      alt: "Historic brick brownstones with iron stoops",
    },
    nameSample: "Jordan Reed",
    marketSample: "Brooklyn, New York",
  },
  grove: {
    name: "Grove",
    style: "Garden bungalow",
    description: "Sunlit colors and a stack of neighborhood photos to flip through.",
    brand: { background: "#FFF5DF", ink: "#273F2C", accent: "#AC4123", font: "editorial" },
    hero: {
      headline: "Find your place in Pasadena.",
      summary: "Local help buying and selling in Pasadena and the San Gabriel Valley.",
      image: "/demo-assets/grove.webp",
      alt: "Spanish Revival bungalow with a red tile roof and a garden path",
    },
    nameSample: "Elena Moreno",
    marketSample: "Pasadena, California",
  },
  tide: {
    name: "Tide",
    style: "Pacific coastal",
    description: "Ocean blues, rolling waves and wide coastal photography.",
    brand: { background: "#ECF9FF", ink: "#0F3950", accent: "#115D81", font: "clean" },
    hero: {
      headline: "A little closer to the coast.",
      summary: "Buy or sell with a local guide in Encinitas and along the North County coast.",
      image: "/demo-assets/tide.webp",
      alt: "A beach cottage terrace overlooking the Pacific Ocean",
    },
    nameSample: "Avery Chen",
    marketSample: "Encinitas, California",
  },
} as const satisfies Record<string, {
  name: string;
  style: string;
  description: string;
  brand: Brand;
  hero: { headline: string; summary: string; image: string; alt: string };
  nameSample: string;
  marketSample: string;
}>;

export type Theme = keyof typeof themes;

export function contrastRatio(first: string, second: string) {
  const luminance = (color: string) => {
    const rgb = [1, 3, 5].map((offset) => {
      const channel = Number.parseInt(color.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };

  const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

export function buttonText(accent: string) {
  return contrastRatio(accent, "#FFFFFF") >= 4.5 ? "#FFFFFF" : "#000000";
}

function readableSurface(background: string, ink: string, tint: string, opacity: number) {
  const channels = [1, 3, 5].map((offset) => {
    const base = Number.parseInt(background.slice(offset, offset + 2), 16);
    const overlay = Number.parseInt(tint.slice(offset, offset + 2), 16);
    return Math.round(base * (1 - opacity) + overlay * opacity).toString(16).padStart(2, "0");
  });
  const surface = "#" + channels.join("");
  return contrastRatio(surface, ink) >= 4.5 ? surface : background;
}

export function brandVariables({ background, ink, accent, font }: Brand) {
  return {
    "--site-bg": background,
    "--site-ink": ink,
    "--site-accent": accent,
    "--site-highlight": contrastRatio(accent, background) >= 3 ? accent : ink,
    "--site-display": fonts[font].stack,
    "--site-button-ink": buttonText(accent),
    "--site-wash": readableSurface(background, ink, ink, .06),
    "--site-about-bg": readableSurface(background, ink, accent, .05),
  };
}
