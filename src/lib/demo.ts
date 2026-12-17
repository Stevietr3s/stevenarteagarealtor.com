import { demoServiceAssets } from "./services";
import type { Profile } from "./site";
import { templateDemoProfiles } from "./template-demos";
import { themes, type Theme } from "./themes";

export const demoImageAssets = [
  ...Object.keys(themes).flatMap((id) => [id, id + "-thumb", id + "-portrait"]),
  ...demoServiceAssets,
];

const profiles = {
  dwell: {
    bio: "After the first good-looking listing, the harder questions start. Will the rooms work for your routine? What will it take to keep the place comfortable in July? I help you get past the listing photos and work through the details that matter in a desert home.",
    story: "On a showing, I like to stop in the rooms people tend to walk through. Look at the light, the route from the garage to the kitchen, and where you’d sit outside when the sun is high. Those are the details that turn a pretty house into a place that works for you.",
    specialties: [
      { title: "Desert homes", detail: "Pay attention to orientation, shade, and how the house uses its outdoor space." },
      { title: "Preparing to sell", detail: "Prioritize the work buyers will notice and decide what’s worth doing before you list." },
    ],
  },
  juniper: {
    bio: "A Cape house can feel different on a busy August afternoon and on a quiet day in January. I help you think through both, from how you’ll use the house to the practical questions you’ll want answered before you decide.",
    story: "I like to see a coastal home in the context of an ordinary week. I’ll ask how often you’ll be there, which spaces you’ll really use, and which questions we should leave for an inspection or another visit. Selling starts with the same exercise. We look closely at how the home lives, then decide what to show buyers.",
    specialties: [
      { title: "Coastal buying", detail: "Think through year-round use, exterior upkeep, and what you’ll want to ask at a showing." },
      { title: "Timing a sale", detail: "Plan photography, preparation, and showings around your own move." },
    ],
  },
  form: {
    bio: "Brooklyn can change a lot from one block to the next. I help you compare homes the way you’ll actually live in them, with an eye to the daily commute, the layout, and the details you’ll want to understand before you sign.",
    story: "I like to walk the block before I walk the floor plan. What’s the route home from the train? How much light makes it to the rooms you’ll spend the most time in? I’ll help you ask those questions early so the appeal of a place and the practicalities of living there get equal time.",
    specialties: [
      { title: "City buying", detail: "Compare monthly costs, layouts, and building-specific questions before you get attached to a place." },
      { title: "Presenting a home", detail: "Make the space easier to understand in photos and on a first walkthrough." },
    ],
  },
  ...templateDemoProfiles,
} as const;

export function demoProfile(template: Theme): Profile {
  const theme = themes[template];
  return {
    name: theme.nameSample,
    brokerage: "",
    phone: "(202) 555-0144",
    email: "",
    address: "",
    license: "",
    market: theme.marketSample,
    bio: profiles[template].bio,
    disclosures: [],
  };
}

export function demoAbout(template: Theme) {
  return {
    portrait: { image: `/demo-assets/${template}-portrait.webp`, alt: `Illustrative portrait of ${themes[template].nameSample}` },
    specialties: [...profiles[template].specialties],
    story: profiles[template].story,
  };
}
