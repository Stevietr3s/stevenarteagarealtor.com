# Editorial workflow

Use the repository as the CMS. Business details live in `site.config.json`. Journal entries live in `src/content/blog/`.

## Personalize the homepage and About page

- Use `profile.bio` to explain what you help clients notice or decide in your market. Short paragraphs separated by a blank line work well. The homepage and the standalone `/about/` page use the same public profile. Set optional `about.story` for a longer, first-person explanation of your approach on the standalone page.
- Add an approved headshot using `about.portrait` with `image` and `alt`. Add up to four `about.specialties` with `title` and `detail` to explain what that experience helps clients do. Claims about designations, years of experience, or results need confirmation before publishing. [The StoryBrand framework](https://storybrand.com/learn-the-framework/)
- The homepage features up to three published articles and links to the full archive at `/blog/`. Both views offer the buying and selling guides when the journal has no published articles. Preview the primary phone link, secondary email, and office address on mobile.

## Customize the buyer and seller pages

- The homepage and navigation link to `/buyers/` and `/sellers/`. Each follows the client's goal, the problem they face, your guidance, a three-step plan, common questions, and a direct call. Review the copy in `src/lib/services.ts` and change any promise that does not match the services you offer. [The StoryBrand framework](https://storybrand.com/learn-the-framework/)
- Add optional `headline`, `lead`, `hero`, or `detail` under `services.buyers` or `services.sellers` in `site.config.json`. Each photo accepts an `image` path under `/images/` and descriptive `alt` text. Store the approved files under `public/images/`. Each service page uses the approved home hero when it has no dedicated hero.
- Confirm `profile.phone` is the public line you want clients to call. Preview both pages on mobile and desktop. On a live build, check that the hero, mobile bar, and closing links all call that number. Catalog previews use sample content, and their call buttons jump to the on-page contact section.
- The [catalog photography notes](design-assets.md) list the original prompts and sample files.

## Publish a journal article

1. Gather a useful local question, first-hand details from the realtor, and primary sources. Verify market numbers, scope, dates, and citations. Send regulated or brokerage-sensitive claims for the realtor's review. Check that property images and listing details can be reused.
2. Add Markdown with `title`, `description`, `status: draft`, and `sourceUrls` when used. Add an optional `category` and a `cover` with `image` under `/images/` and descriptive `alt` text. Assume every file committed to a public repository can be read. Leave private client details outside Git.
3. Ask the reviewer to approve the wording and evidence. To render a draft in a preview build, set it to `published` with an effective `publishedAt` date on a preview branch and use `SITE_PREVIEW=1 npm run build` locally. Check the route and links. Use a private share if the article is sensitive.
4. After approval, land the publication change through the normal CI and release flow. Use a current date or schedule a build for a future publication date, since static output changes on each build. Set `updatedAt` when a published article receives a significant edit. Confirm the live article renders, its title and description are descriptive, the canonical URL points to itself, and the sitemap includes it. Keep established slugs or configure permanent redirects.

## Search metadata

- Override the default title or description under `seo.home`, `seo.buyers`, `seo.sellers`, `seo.about`, or `seo.journal` in `site.config.json`. Write each page’s title and description for the local question it answers. Article titles and descriptions come from their Markdown front matter.
- Indexable builds publish canonical URLs, sharing metadata, and structured data from the public profile and journal. Use descriptive alt text for approved photos. The templates generate responsive WebP files and JPEG sharing images from those originals.
- The sitemap lists public pages and published posts. An empty journal still links readers to the buying and selling guides and stays out of search until the first post is published. Drafts and future posts have no public route. Catalog and staging pages emit `noindex`. [Google robots directives](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Reusable maintenance prompt

> Read AGENTS.md and check the site against its canonical domain. Inspect the latest build and search data I’ve connected. Propose one genuinely useful article or update based on a real client question or verified market change. Quote the dates and sources behind any numbers. Put the draft in a branch with a preview and summarize the changes. Publish only after my approval or an existing publication policy I gave you. Report the checked URL or the exact account access you’re missing.

Measure indexing, impressions, useful traffic, and inquiries over time. Prefer a well-sourced neighborhood guide or useful process article with realtor input to batches of near-duplicate area pages. [Google guidance on generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content/)
