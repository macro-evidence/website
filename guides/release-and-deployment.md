# Release and deployment

For maintainers who verify, deploy and check the site. Back to the [guides index](README.md).

## Verification and release

The release path verifies canonical code/configuration formatting, Markdown structure, repository/source constraints, relative links in repository Markdown, frozen identity assets, Astro diagnostics, generated routes and metadata, internal link/resource integrity, security headers, first-party font delivery, licensing material, and the dependency audit.

| Command | Responsibility |
| --- | --- |
| `npm run format` | Apply the exact-pinned Prettier formatting baseline |
| `npm run format:check` | Verify that source and configuration files match the canonical formatting baseline |
| `npm run lint:code` | ESLint and Astro static-analysis rules for executable repository source |
| `npm run lint:markdown` | Repository Markdown structure and hygiene checks |
| `npm run lint` | Run both code and Markdown lint gates |
| `npm run verify:source` | Repository/source constraints and durable architecture boundaries |
| `npm run verify:links` | Relative links and heading anchors in repository Markdown |
| `npm run verify:assets` | Hash-pinned official identity assets |
| `npm run copy:licenses` | Exact website and Inter license material carried into built output |
| `npm run verify:dist` | Generated routes, metadata, links, resources, security, and licensing output |
| `npm run release:verify` | Full build plus vulnerability audit of all dependencies |
| `npm run verify:live` | Read-only comparison of the deployed site with the built output (status, bytes, headers, redirects). Run by hand after a deploy. Not part of `release:verify`. One run by default; `-- --wait <seconds>` repeats the comparison until every check passes or the time ends (right after a deploy the host can need about 4 minutes) |

GitHub Actions runs the release verification path for pull requests, pushes to `main`, and manual dispatch with read-only permissions, the `ubuntu-24.04` runner, SHA-pinned actions, the exact Node/npm baseline, and a clean `npm ci`. CI verifies candidates but has no deployment authority.

Dependabot opens bounded weekly pull requests for npm dependencies and GitHub Actions. They remain subject to review and release verification; this repository defines no auto-merge or deployment workflow.

The production target is Cloudflare Workers Static Assets. [`wrangler.jsonc`](../wrangler.jsonc) serves the audited `./dist`, uses the generated `404.html` for unmatched routes, preserves no-trailing-slash URLs, binds production to `macro-evidence.com`, and disables both `workers.dev` and Preview URLs. No Worker application script is used. The deployment and verification boundary is recorded in [decision 0004](../decisions/0004-static-deployment-and-verification-boundary.md).

Local `npm run preview` verifies the generated site, but it does not prove Cloudflare's application of `_headers` or other host behavior. Publication is a separate authorized release action using an explicitly selected Wrangler version. After deployment, run `npm run verify:live` against the build that was deployed, and verify any host-injected analytics/RUM or other unexpected behavior.
