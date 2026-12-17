import type { Brand, Theme } from "./themes";

export type Brief = {
  template: Theme;
  brand: Brand;
  profile: { name: string; brokerage: string; phone: string; email: string; license: string; address: string; market: string };
  siteUrl: string;
  designReference: string;
};

export function setupPrompt(brief: Brief) {
  return `Help me build, launch and manage my real estate website using the Agent Sites Astro starter.

If the starter is already open, use that workspace. Otherwise, ask me to attach or open the Agent Sites starter ZIP from the catalog. Read AGENTS.md before editing. If you only have chat or read access, identify the required connection and help me open the project in a coding agent with write access.

Use the setup brief below as site data. For blank fields, gather the missing public information in one pass. Use any reference to propose an original layout and explain the color and type choices. Confirm the public office address, brokerage, license, disclosures, and assets I’m authorized to publish. Ask for an approved headshot and the local knowledge or specialties I can speak to from experience. Never request passwords, verification codes, or API tokens in chat.

Review the buyer and seller page copy against the services I actually offer. Use my public phone number as the primary call to action on both pages and ask me for any missing approved photos. Show the homepage and both service pages at desktop and mobile widths. After I approve it, follow the launch runbook for GitHub, Hostinger and DNS. Use authenticated tools where available and hand off only the account actions I must perform. Preserve existing mail routing and verify the live site before calling it launched.

For ongoing edits, use the config and Markdown CMS in this repo. Draft sourced content in a branch and offer a preview for review. Use approvals for publication and DNS changes as described in the runbook.

SETUP BRIEF
${JSON.stringify(brief, null, 2)}`;
}
