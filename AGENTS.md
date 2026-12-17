# Working on Agent Sites

- **Design and profile**. Edit `site.config.json` for the site identity, theme, business details, and homepage copy. Use the chosen template as the starting point. A reference supplies direction for an original layout. Confirm public contact information, brokerage, licensing details, disclosures, and image rights before launch.
- **Launch, deployment, DNS or rollback**. Read [the launch runbook](docs/launch.md) before touching a domain, hosting account, or production branch. Keep the realtor as the account owner. Use existing authenticated connections and let the owner handle verification, purchases, and authorization screens when needed.
- **Articles and SEO**. Read [the editorial workflow](docs/content.md) for draft and publication behavior, metadata checks, and repeat maintenance prompts. Verify claims before sending a draft for review.
- **Verification**. Run `npm run verify`, inspect changed pages at desktop and mobile widths, and confirm deployment with `npm run verify:live -- <canonical-url>` after publishing. Report the exact commit, preview or live URL, and any blocked step. Keep credentials out of prompts, repository files, and logs.

## Dependency security before pushing

Before every push, run the following from each affected npm project directory using the repository’s supported Node version:

```sh
npm ci
npm audit
npm audit --omit=dev
```

Also review open GitHub Dependabot alerts (when accessible) and relevant upstream advisories for the locked Astro ecosystem and affected dependencies, even when npm reports zero vulnerabilities. Check any starter lockfiles included in generated downloads. Apply compatible fixes, update and review the lockfile, and rerun both audits and the repository’s checks, tests, and build as available. Do not use `npm audit fix --force`. If an advisory is unresolved or alert access is unavailable, report that before pushing; do not claim a clean audit across sources you could not check.

## Dependabot security updates (source repository)

New signed Dependabot npm security patch/minor PRs that modify only the npm manifest or lockfile may merge after OSV, both npm audits, applicable tests and the build pass on the current base. Major updates, earlier bot PRs, and other files stay manual. GitHub repository security updates must be enabled for Dependabot to open fixes. Copies of this starter do not inherit the source repository’s auto-merge setting.
