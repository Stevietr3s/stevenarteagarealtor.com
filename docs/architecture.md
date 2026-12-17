# Architecture and rollout

Give each realtor a site in a GitHub repository they own. A single Astro source tree powers the catalog and the realtor sites. The realtor's business details, publishing settings, colors, and headline live in `site.config.json`. The template ID selects a layout and default palette. Astro components render the same data in each design, so a brand or layout change retains journal URLs and content.

| Module | Stable interface |
| --- | --- |
| Site profile and branding | Versioned JSON with build validation. Design-reference URLs or notes travel in the handoff prompt. |
| Journal | Markdown and validated front matter. An editorial status and publication date determine which entries get public routes. |
| Publishing | Git commits and pull requests. CI builds a portable static artifact. A connected host builds the approved branch. |
| Agent handoff | Copyable prompt, starter ZIP, and a short `AGENTS.md` that points to the two operating runbooks. |
| Operations | A command for HTTPS, canonical, indexing, and sitemap checks. An optional scheduled GitHub check runs it against a realtor's live site. |

## Start with the prompt

A coding agent with access to the workspace can apply the brief directly. Give it a design URL or attach a screenshot and ask it to carry over the spacing, mood, hierarchy, and typography that you like. Ask for typography and color alternatives before approving the design. Keep the design brief and approved content in the realtor's repository so future agents can pick up the work.

Grok can be a chat entry point. Where the available Grok connector has only read access, use it to answer questions or prepare the brief and give the editing work to an agent with write access. If Grok is the long-term interface, add a small authenticated MCP server with a GitHub App installed on the realtor's repository. Start with reading site status and opening draft pull requests through the same validated files. Add publication after the draft and approval flow works. Keep DNS and billing in their providers' accounts, and keep operation IDs or commit IDs in the results so retries and follow-ups refer to the same change. [Grok connectors](https://docs.x.ai/grok/connectors)

## Grow from a pilot

1. Launch one realtor's site on a temporary address. Time the account handoffs and track which setup steps require human action. Verify domain cutover, email preservation, one approved journal release and one rollback before onboarding more sites.
2. Turn the source repository into a GitHub template. Release a versioned source ZIP for the full catalog and continue using one codebase. Apply upstream upgrades to client copies as pull requests that preserve the site config, content, and assets. Add a graphical Git-backed editor if users need a second way to make the same edits. [GitHub template repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)
3. Add a scheduled drafting worker after the pilot proves the review process. Give it approved source feeds and write permission for draft branches. Store source URLs with proposals, deduplicate by site and topic, and open a review pull request when the researched material adds something local and useful. Let deterministic code handle metadata and checks. Put MLS or IDX behind a separate integration after brokerage approval, feed terms, attribution, and update cadence are confirmed.

The starter supports contact through a public email address and phone link. A lead form or CRM requires a destination and its own handling for client information. The catalog can be hosted independently from every realtor deployment.
