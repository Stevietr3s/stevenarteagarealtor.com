# Steven Arteaga, Realtor

Juniper site for Steven Arteaga (Pellego, Inc.), served at the root of stevenarteagarealtor.com. Indexing stays off until the owner approves a public release. Business details, the areas served, and placeholders live in [site.config.json](site.config.json).

The sections below are the Agent Sites starter notes.

# Agent Sites

One Astro starter for independent real estate websites. The catalog includes five responsive designs and gives each realtor a personalized prompt for the agent that will manage their site.

**[Open the live template chooser](https://bitshaker.github.io/agentsites/#templates)** · [Open Agent Sites in Grok Bot](https://x.ai/bot/06yESqR0_9lyObeIWJFas) · [Download the Astro starter ZIP](https://bitshaker.github.io/agentsites/download/agent-sites-starter.zip)

Preview all five templates and customize the styling. Copy your setup prompt into Agent Sites in Grok Bot for help launching, maintaining, and growing your site. You can also use the prompt and starter ZIP with another coding agent.

## Start locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the local URL Astro prints. Compare the Home, Buyers, Sellers, About, and Journal pages for Dwell, Juniper, Form, Grove, and Tide. Grove is a suburban design inspired by Pasadena and the San Gabriel Valley. Tide is a beach-town design inspired by Encinitas and the North County coast. The catalog previews share their layouts with the live site. Customize colors, display type, or business details. Copy the setup prompt or download it and open the starter in a coding agent. Preview changes and prompt data stay in the browser until you copy or download them.

For a realtor site, fill in [site.config.json](site.config.json), add an approved hero asset under `public/images`, and switch `mode` to `site`. Use `profile.bio` and the optional `about.portrait` and `about.specialties` settings to introduce the agent. Use the optional `services.buyers` and `services.sellers` settings for page headlines, introductions, and photography. Keep `indexable` false for staging. `npm run verify` checks the project and produces static output in `dist/`. The starter includes CI, a Markdown journal, and a live-site smoke check.

- [Architecture and rollout](docs/architecture.md)
- [GitHub, Hostinger, DNS, and rollback](docs/launch.md)
- [Editing, blogging, and SEO](docs/content.md)
- [Agent working instructions](AGENTS.md)

The catalog uses fictional agent profiles and generated sample photography. Supply verified business information and publishable photography for a live site.
