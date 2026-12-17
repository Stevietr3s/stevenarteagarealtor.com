# Launch, hosting, and DNS

## Preview and prepare

1. Use the catalog brief or gather approved public name, phone, email, office address, license, brokerage, market, disclosures, and photos. Identify who can approve the release. Ask for missing items together.
2. Set `mode` to `site`, keep `indexable` false, and put the hero image in `public/images`. Run `npm ci` and `npm run verify`. Show a desktop and mobile preview. A temporary public URL can be visited by anyone who has it, so only include material suitable for that audience.
3. Confirm the final canonical domain and the deployment branch. Put the source in an owner-controlled GitHub repository. Use an existing GitHub connection or `gh auth status` followed by browser sign-in if needed. If the owner needs an account, take them to GitHub sign-up and let them complete verification and sign-in. Configure the **Build and validate** workflow as a required pull request check where the GitHub plan supports it. Otherwise use explicit merge approval and confirm the CI result before merging. [Creating a repository from a template](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template) · [GitHub branch rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## Connect Hostinger

1. Use an existing eligible Hostinger hosting plan. If one is needed, let the owner choose a plan and complete checkout. In hPanel, create or select a Web App and choose a temporary domain for the first deployment. Connect GitHub via OAuth and grant access to the realtor's repository. Choose the frontend Astro preset, Node.js 24, npm, repository root, `npm run build`, and output directory `dist`. Confirm the dashboard shows a successful build and that local and hosted routes match. For a host serving static files, upload the contents of `dist`. [Hostinger's Astro deployment flow](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)
2. For routine reviews, use local previews or the GitHub check artifact. If your plan and region offer Hostinger pull request previews, inspect the preview's robots meta or `X-Robots-Tag` before relying on it. Use local previews if the host cannot keep staging deindexed after launch. A local staging build can use `SITE_PREVIEW=1 npm run build`. [Hostinger PR previews](https://www.hostinger.com/support/how-to-use-pull-request-previews-for-node-js-websites-in-hostinger/)
3. Use Hostinger's authenticated CLI or MCP connector when the available commands can perform the required action. Read current state before issuing writes. Where a capability needs hPanel or account-holder authorization, guide the owner through that step, then resume. [Hostinger CLI](https://www.hostinger.com/support/11679133-how-to-use-hostinger-api-cli/) · [Hostinger MCP](https://www.hostinger.com/support/11079316-hostinger-api-mcp-server/)

## Point the domain and publish

1. Identify the authoritative DNS provider with `dig NS`. Export or record the current zone in an owner-controlled location. Compare the existing web records with the exact apex and `www` targets displayed by the hosting provider. Propose the minimum web record changes, plus the previous values for rollback. Retain working MX, SPF, DKIM, DMARC, and unrelated records. [Hostinger domain pointing](https://www.hostinger.com/support/1863967-how-to-point-a-domain-to-hostinger/)
2. After authorization, assign the domain in hPanel and apply the agreed records at the authoritative provider. Read back the records, check authoritative DNS and a recursive resolver, wait for a valid TLS certificate, and configure apex/`www` to redirect to a single HTTPS origin. Test that existing email still sends and receives.
3. Put that origin in `siteUrl`, set `indexable` true on the approved release, and merge after the build check. Confirm the host deployed the expected commit. Run `npm run verify:live -- https://canonical-domain.example https://other-hostname.example`. Test contact links on a real device and verify the legal footer. Submit the live sitemap after Search Console ownership is verified. [Search Console sitemap submission](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

## Roll back

Restore the last known working deploy in the hosting dashboard if immediate recovery is needed. Revert the offending Git change so the next deploy preserves the fix. If a DNS cutover is the cause, restore the recorded web records with the owner and repeat DNS, HTTPS, and mail checks. Record the working commit and final URL.

## Monitor

To opt in to the weekly GitHub live check, create a repository variable called `LIVE_SITE_URL` with the canonical HTTPS origin. Optionally add `LIVE_SITE_ALIAS` to check a redirect. Run **Check live site** once from the Actions tab and verify that any future failure reaches the configured GitHub notification recipients.
