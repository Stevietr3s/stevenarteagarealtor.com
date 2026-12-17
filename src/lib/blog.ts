import { getCollection } from "astro:content";
import { realtorPath, journalArticlePath, type Photo } from "./services";
import type { Theme } from "./themes";

export async function publishedPosts() {
  const now = Date.now();
  const posts = await getCollection("posts", ({ data }) =>
    data.status === "published" && !!data.publishedAt && data.publishedAt.getTime() <= now,
  );
  return posts.sort((first, second) => second.data.publishedAt!.getTime() - first.data.publishedAt!.getTime());
}

export const publicationDate = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export async function demoJournalPosts() {
  return (await getCollection("demoPosts")).sort((first, second) => first.data.order - second.data.order);
}

export type JournalEntry = {
  title: string;
  description: string;
  category?: string;
  cover?: Photo;
  date?: Date;
  href: string;
};

export async function journalEntries(demo?: Theme): Promise<JournalEntry[]> {
  if (demo) {
    return (await demoJournalPosts()).map(({ id, data }) => ({
      ...data, href: journalArticlePath(id, demo),
    }));
  }
  return (await publishedPosts()).map(({ id, data }) => ({
    ...data, date: data.publishedAt, href: journalArticlePath(id),
  }));
}

export function journalGuides(demo?: Theme): JournalEntry[] {
  return [
    {
      category: "Buying guide",
      title: "What to do before you start touring",
      description: "Set your priorities, narrow the search, and know what to ask before making an offer.",
      href: realtorPath("buyers", demo),
    },
    {
      category: "Selling guide",
      title: "Make a plan before you list",
      description: "Think through what to prepare, when to list, and what matters beyond the offer price.",
      href: realtorPath("sellers", demo),
    },
  ];
}
