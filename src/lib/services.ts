import { sitePath } from "./paths";
import type { Theme } from "./themes";

export const serviceNames = ["buyers", "sellers"] as const;

export const listedServices = [
  {
    title: "Buyer representation",
    detail: "Look at homes together, compare what you see in person, and prepare an offer when you are ready to write one.",
    link: { label: "write one", page: "buyers" },
  },
  {
    title: "Listing and selling",
    detail: "Talk through how to prepare a home, how to present it, and how to compare the offers that come in.",
    link: { label: "prepare a home", page: "sellers" },
  },
  {
    title: "Pricing and market analysis",
    detail: "Review recent comparable sales and homes on the market when you are choosing a list price or an offer price. That is a range to discuss, not a promised result.",
  },
  {
    title: "Relocation",
    detail: "If you are moving to or from the area, line up the timing of a home search and a sale.",
  },
  {
    title: "First-time buyer guidance",
    detail: "Walk through the early questions: what to ask a lender, what to notice at a showing, and which decisions can wait.",
  },
] as const;
export type Service = (typeof serviceNames)[number];
export const realtorPages = ["home", ...serviceNames, "services", "about", "journal"] as const;
export type RealtorPage = (typeof realtorPages)[number];
export type Photo = { image: string; alt: string };

export function realtorPath(page: RealtorPage, demo?: Theme) {
  const root = sitePath(demo ? `/demo/${demo}/` : "/");
  const slug = page === "journal" && !demo ? "blog" : page;
  return page === "home" ? root : `${root}${slug}/`;
}

export function journalArticlePath(slug: string, demo?: Theme) {
  return realtorPath("journal", demo) + slug + "/";
}

export const servicePhotos = {
  buyers: {
    hero: { image: "/demo-assets/buyer-courtyard.webp", alt: "Open oak door looking onto a sunlit courtyard and hillside" },
    detail: { image: "/demo-assets/buyer-keys.webp", alt: "Brass house keys, a floor plan, and a coffee cup in window light" },
  },
  sellers: {
    hero: { image: "/demo-assets/seller-twilight.webp", alt: "Warmly lit midcentury home with tall windows at dusk" },
    detail: { image: "/demo-assets/seller-interior.webp", alt: "Staged living room with linen seating and sunlight through garden windows" },
  },
} satisfies Record<Service, Record<"hero" | "detail", Photo>>;

export const demoServiceAssets = Object.values(servicePhotos).flatMap((photos) =>
  Object.values(photos).map(({ image }) => image.split("/").at(-1)!.replace(".webp", "")),
);

const serviceCopy = {
  buyers: {
    label: "Buying a home",
    heading: "Find a home",
    emphasis: "that feels like you.",
    lead: "Get clear on what matters, see the homes worth your time, and know what you’re signing before you make an offer.",
    cardTitle: "Find your next home.",
    cardLink: "Explore buying",
    problem: "The listings are endless. Your time isn’t.",
    guidance: "A beautiful listing can leave out the things you’ll notice every day. I’ll help you turn your priorities into a focused search, compare what you see in person, and ask better questions before you commit.",
    guideTitle: "Know what to look for before you fall in love.",
    planTitle: "From first call to front door.",
    steps: [
      ["Tell me what fits.", "We’ll talk about your budget, timing, day-to-day needs, and what you’re flexible about."],
      ["See homes worth seeing.", "We’ll narrow the search, tour the best matches, and compare condition, location, and trade-offs."],
      ["Make a clear-eyed offer.", "When you’re ready, we’ll discuss price, terms, and how contingencies and deadlines affect your decision."],
    ],
    faqs: [
      ["What if I’m just starting to look?", "That’s a good time to talk. Tell me what’s prompting the move and what you’re unsure about. We can identify which decisions are worth making first."],
      ["Should I speak to a lender first?", "A lender can help you understand your financing options and comfortable price range. You can call before doing that, and we can talk through when it makes sense."],
      ["What should I bring to the first call?", "An idea of your timing and the places or features you’re considering is enough. Bring your questions, especially the ones you’re still sorting out."],
    ],
    closing: "Let’s find a home worth moving for.",
    closingCopy: "Tell me what you want your next home to make possible. We’ll talk through a practical first step.",
  },
  sellers: {
    label: "Selling your home",
    heading: "Sell with a plan.",
    emphasis: "Move on your terms.",
    lead: "Get a clear view of what your home could sell for, what’s worth doing first, and how the timing can fit your next move.",
    cardTitle: "Make your next move count.",
    cardLink: "Explore selling",
    problem: "Selling is a big decision. Guesswork makes it bigger.",
    guidance: "Picking a list price from an online estimate or starting a renovation without a clear goal can cost time and money. I’ll help you weigh comparable sales, prep options, and the timing you need before you decide to list.",
    guideTitle: "Put your effort where buyers will see it.",
    planTitle: "From first call to closing day.",
    steps: [
      ["Get the lay of the market.", "We’ll talk about your home, recent comparable sales, your timing, and what you want from the sale."],
      ["Prepare with purpose.", "We’ll decide which work is worth doing, how to present the home, and when it makes sense to go to market."],
      ["Compare the whole offer.", "We’ll look at price, terms, contingencies, and timing together so you can weigh what each offer means for you."],
    ],
    faqs: [
      ["Do I need to fix everything before listing?", "Let’s look at the home and your timeline first. A walkthrough can help separate useful preparation from work you may prefer to leave to a future owner."],
      ["How will we choose a list price?", "We’ll review comparable sales, current competition, and the specifics of your home. That gives us a reasoned range to discuss alongside your timing and goals."],
      ["What if I still need to buy my next home?", "Bring that up on the first call. We can talk through the order of the moves and which dates or terms you’d want to plan around."],
    ],
    closing: "Make the first move a conversation.",
    closingCopy: "Tell me what you’re weighing. We’ll talk about your house, your timing, and what a possible sale could look like.",
  },
} satisfies Record<Service, {
  label: string; heading: string; emphasis: string; lead: string;
  cardTitle: string; cardLink: string; problem: string; guidance: string; guideTitle: string; planTitle: string;
  steps: [string, string][]; faqs: [string, string][]; closing: string; closingCopy: string;
}>;

export type ServiceOverrides = { headline?: string; lead?: string; hero?: Photo; detail?: Photo };

export function servicePage(service: Service, homepage: Photo, overrides: ServiceOverrides = {}, preview = false) {
  const copy = serviceCopy[service];
  return {
    ...copy,
    heading: overrides.headline ?? copy.heading,
    emphasis: overrides.headline ? undefined : copy.emphasis,
    lead: overrides.lead ?? copy.lead,
    hero: overrides.hero ?? (preview ? servicePhotos[service].hero : homepage),
    detail: overrides.detail ?? (preview ? servicePhotos[service].detail : undefined),
  };
}

export function serviceCard(service: Service, photo?: Photo, preview = false) {
  const { label, cardTitle, cardLink } = serviceCopy[service];
  return { label, cardTitle, cardLink, photo: preview ? servicePhotos[service].hero : photo };
}
