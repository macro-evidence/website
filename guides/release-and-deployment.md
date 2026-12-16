# Release and deployment

For maintainers who verify, deploy and check the site. Back to the [guides index](README.md).

## Verification

The release path verifies canonical code/configuration formatting, Markdown structure, repository/source constraints, relative links in repository Markdown, frozen identity assets, Astro diagnostics, generated routes and metadata, internal link/resource integrity, security headers, first-party font delivery, licensing material, and the dependency audit.

| Command | Responsibility |
| --- | --- |
| `npm run format` | Apply the exact-pinned Prettier formatting baseline |
| `npm run format:check` | Verify that source and configuration files match the canonical formatting baseline |
| `npm run lint:code` | ESLint and Astro static-analysis rules for executable repository source |
| `npm run lint:markdown` | Repository Markdown structure and hygiene checks |
| `npm run lint` | Run both code and Markdown lint gates |
| `npm run check` | Astro diagnostics for the `.astro` files and TypeScript |
| `npm run verify:source` | Repository/source constraints and durable architecture boundaries. It also checks that the README tree lists every root entry and that the README or a guide documents every package script |
| `npm run verify:links` | Relative links and heading anchors in repository Markdown, and the image sources of HTML images |
| `npm run verify:assets` | Hash-pinned official identity assets |
| `npm run copy:licenses` | Exact website and Inter license material carried into built output |
| `npm run verify:dist` | Generated routes, metadata, links, resources, security, and licensing output |
| `npm run build` | Run the format check, the lint, source, link and asset gates and the Astro diagnostics, then build `dist`, copy the license texts and verify the output |
| `npm run release:verify` | Full build plus vulnerability audit of all dependencies |
| `npm run verify:live` | Read-only comparison of the deployed site with the built output (status, bytes, headers, redirects). Run by hand after a deploy. Not part of `release:verify`. One run by default; `-- --wait <seconds>` repeats the comparison until every check passes or the time ends (right after a deploy the host can need about 4 minutes) |

GitHub Actions runs the release verification path for pull requests, pushes to `main`, and manual dispatch with read-only permissions, the runner image and SHA-pinned actions that [the workflow](../.github/workflows/verification.yml) names, the exact Node.js and npm pins, and a clean `npm ci`. CI verifies candidates but has no deployment authority.

Dependabot opens bounded weekly pull requests for npm dependencies and GitHub Actions. They remain subject to review and release verification; this repository defines no auto-merge or deployment workflow.

## Deployment

The production target is Cloudflare Workers Static Assets. [`wrangler.jsonc`](../wrangler.jsonc) serves the audited `./dist`, uses the generated `404.html` for unmatched routes, preserves no-trailing-slash URLs, binds production to `macro-evidence.com`, and disables both `workers.dev` and Preview URLs. No Worker application script is used. The deployment and verification boundary is recorded in [decision 0004](../decisions/0004-static-deployment-and-verification-boundary.md).

Local `npm run preview` verifies the generated site, but it does not prove Cloudflare's application of `_headers` or other host behavior. Publication is a separate authorized release action using an explicitly selected Wrangler version. Follow the steps in order.

1. Update `main` and show the working tree status. The status must list no files:

   ```bash
   git switch main && git pull --ff-only && git status --short
   ```

2. Run the complete release gate on a clean install. The gate builds `dist`, and the deployment publishes that build:

   ```bash
   npm ci && npm run release:verify
   ```

3. Record the commit that you built:

   ```bash
   git rev-parse HEAD
   ```

4. Check the Wrangler version that you selected:

   ```bash
   wrangler --version
   ```

5. Deploy the build:

   ```bash
   wrangler deploy
   ```

6. Record the Version ID that Wrangler prints for the new deployment, together with the commit from step 3. Wrangler names the Version ID but not the commit that it built, so keep the two values side by side.

7. Compare the deployed site with the built output. Right after a deployment the host can need several minutes, so wait for the checks to pass:

   ```bash
   npm run verify:live -- --wait 300
   ```

8. Verify that the host injected no analytics or RUM script and that nothing else unexpected changed. [Decision 0002](../decisions/0002-static-low-data-site-architecture.md) records that the site publishes none.
