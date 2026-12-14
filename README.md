# Macro Evidence Website

[![Verification](https://github.com/macro-evidence/website/actions/workflows/verification.yml/badge.svg?branch=main&event=push)](https://github.com/macro-evidence/website/actions/workflows/verification.yml)

Source for the Macro Evidence organization website at [macro-evidence.com](https://macro-evidence.com/).

## Purpose and scope

This repository owns the first-party organization website: routes, components, styling, static assets, build and deployment configuration, verification tooling, and website-owned visitor copy. It is also the canonical source of the organization's public governance, policy, conduct and legal documents, which are written here as Markdown and published as pages. The original repository boundary is recorded in [decision 0001](decisions/0001-first-party-organization-website-boundary.md). [Governance decision 0013](https://macro-evidence.com/governance/decisions/0013-consolidate-governance-publication-into-the-website-repository) extended it to those documents.

[Macro Data Observatory (MDO)](https://github.com/macro-evidence/macro-data-observatory) is a separate product surface. Until a first-party MDO product site is deployed and verified, the organization website routes visitors to MDO's public GitHub repository without duplicating volatile product documentation, provider inventories, APIs, catalogue behavior, or future product interfaces.

Records that another repository owns stay there. [`macro-evidence/.github`](https://github.com/macro-evidence/.github) holds the organization-wide GitHub community-health files: issue forms, the pull-request template, the organization profile, a copy of the Code of Conduct, and short files that point to this website. [Macro Data Observatory](https://github.com/macro-evidence/macro-data-observatory) holds its own technical documentation and decisions. The website links to those records and does not mirror them. The build, CI and serving never fetch another Macro Evidence repository.

| Subject | Where it lives |
| --- | --- |
| Governance, policy, conduct and legal documents | `src/content/docs`, published at their own addresses |
| Governance decisions (the organization-wide series) | `src/content/docs/governance/decisions`, indexed at `/governance/decisions` |
| Website decisions (the website series) | `decisions/`, indexed in [`decisions/README.md`](decisions/README.md) |
| Interface pages and website-owned visitor copy | `src/pages` |
| GitHub community-health defaults | `macro-evidence/.github` |
| Product documentation | The product's own repository |

## Repository structure

```text
.github/             Dependency-maintenance and verification workflows
decisions/           Website decision records (the website series)
public/              Static resources, security metadata, identity assets, and theme helper
scripts/             Verification, Markdown plugin, and license-publication tooling
src/components/      Shared Astro components
src/content/docs/    Normative documents, written as Markdown
src/content.config.ts  Schema of the document collection
src/layouts/         Shared page shell
src/pages/           Interface pages and the route that renders the documents
src/styles/          Global CSS modules by responsibility
```

Root files define runtime, package, deployment, licensing, and repository-maintenance behavior.

## Toolchain and local development

The supported runtime baseline is:

- Node.js **24.22.1** exactly
- npm **12.2.3** exactly

Direct framework, compiler, build, and other package dependencies are exact-pinned in [`package.json`](package.json); [`package-lock.json`](package-lock.json) is the authoritative resolved dependency graph. Use `npm ci` for a clean reproducible install rather than independently selecting dependency versions. npm dependency install scripts are deny-by-default; reviewed exceptions are declared in `package.json`.

The Markdown processor (`satteri` with `@astrojs/markdown-satteri`) is exact-pinned and pre-1.0. A change of processor or processor version must leave the published text of every document unchanged ([Governance decision 0014](https://macro-evidence.com/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository)).

The build emits Inter as a first-party static webfont. Its exact package identity, license, integrity, and upstream attribution are recorded in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md); visitors do not contact a third-party font host.

Install and start the development server:

```sh
npm ci
npm run dev
```

Apply the repository's canonical code/configuration formatting and run the static lint gates:

```sh
npm run format
npm run format:check
npm run lint
```

Prettier owns executable/source/configuration formatting in the paths declared by `package.json`; it does **not** rewrite Markdown prose. Markdown is checked separately with the exact-pinned `markdownlint-cli` dependency. This repository's Markdown lint baseline keeps the standard rules while disabling line-length enforcement so policy prose, tables, and durable URLs are not mechanically reflowed.

Build production output:

```sh
npm run build
```

Run the complete release gate after a clean install:

```sh
npm run release:verify
```

Preview generated output:

```sh
npm run preview
```

## Architecture and invariants

The site is statically generated and intentionally low-data. Repository code contains no contact form, account system, advertising tracker, website analytics/RUM beacon, third-party embed, or service worker. Theme preference is the only persistent browser state. This boundary is recorded in [decision 0002](decisions/0002-static-low-data-site-architecture.md).

`System`, `Light`, and `Dark` are stored under the first-party `macro-evidence-theme` local-storage key; the theme helper makes no network requests.

The Content Security Policy permits the required first-party static resources while keeping remote font origins, frames, forms, unexpected connections, and unsafe inline/eval execution disabled.

Other repositories are navigation destinations only, not build or runtime dependencies. The documents in `src/content/docs` are the canonical text, not copies of text kept elsewhere, and the website keeps no synchronized copy of a record that another repository owns. [Website decision 0005](decisions/0005-keep-canonical-records-in-their-owning-repositories.md), which first set that boundary, is superseded by Governance decision 0013 for the governance content named above.

The site publishes `/llms.txt` as a concise machine-oriented index of public first-party sources and declares it with `rel="describedby"`. This is a discovery aid, not a replacement for canonical records, search-engine metadata, or crawler controls. Schema.org `Organization` and `WebSite` metadata remain CSP-compatible microdata rather than inline JSON-LD so the strict no-inline-script boundary is preserved.

`robots.txt` intentionally permits ordinary crawling and advertises the sitemap. Bad-bot mitigation is a live edge/security concern rather than a source-level attempt to distinguish trustworthy automation by user-agent text alone.

The footer copyright range is derived from the UTC build year, so generated HTML may change when the calendar year changes even if source bytes do not.

Responsive behavior is one fluid system with bounded breakpoints. The compact header/footer architecture remains active below `72rem`; the desktop header/footer architecture activates together at `72rem` and above.

## Routes

Interface pages are Astro pages in `src/pages`. Documents are Markdown files in `src/content/docs`; one route, `src/pages/[...slug].astro`, renders all of them.

| Route | Form | Role |
| --- | --- | --- |
| `/` | Page | Organization proposition, working principles, MDO relationship, public record, and participation |
| `/software` | Page | Software portfolio boundary and MDO relationship |
| `/principles` | Page | Engineering and decision principles |
| `/about` | Page | Mission, vision, identity, and stewardship posture |
| `/governance` | Page | Governance orientation and map of the governance records |
| `/governance/decisions` | Page | Index of the Governance decision series |
| `/contact` | Page | Inquiry routing |
| `/sponsor` | Page | Sponsorship purpose and independence boundary |
| `/privacy` | Page | Website-specific data-handling orientation |
| `/security` | Page | Security Policy: private reporting, what to include, scope, response and disclosure |
| `/licensing` | Page | Source, content, identity, and third-party licensing orientation |
| `/brand-assets` | Page | Official public-distribution identity assets and concise use guidance |
| `/404` | Page | Noindex page-not-found route |
| `/governance/organization-charter`, `/governance/decision-making`, `/governance/documentation-standards` | Policy document | Organization & Platform Charter, Governance & Decision-Making Charter, Documentation Standards |
| `/governance/decisions/NNNN-title` | Decision document | One page for each Governance decision |
| `/contribute` | Policy document | Contribution Policy |
| `/contribute/guide` | Plain document | Contribution guide |
| `/trademarks` | Policy document | Trademarks Policy |
| `/code-of-conduct` | Plain document | Code of Conduct |
| `/legal/contributor-agreements` | Plain document | Index of the contributor agreement documents |
| `/legal/contributor-agreements/NAME` | Policy document | One page for each agreement form or related document |

## Interface conventions

- Global navigation uses ordinary navigation labels; current first-party routes use `aria-current="page"`.
- Body and reference links keep a persistent non-color-only affordance.
- `→` is reserved for standalone directional text actions at the end of a content block or card. It is not added to global navigation, inline prose links, email addresses, downloads, or pill actions.
- External destinations remain ordinary same-tab links. When the destination is not already obvious from its label or context, the visible link text names the service or destination.
- When a visitor-facing link leaves for GitHub and the destination is not already obvious, **GitHub** is named in the link text or immediately associated context before activation.
- Public-record cards contain one explicit link rather than making the entire card a link.
- Disclosure chevrons point toward the revealed content; theme choices use a checkmark to identify the stored preference.
- `System`, `Light`, and `Dark` are peer choices and use one shared option geometry in compact and footer theme controls; their surrounding disclosure/popover containers may differ by role.
- Primary and secondary actions use fill/border treatment rather than positional motion as the hover-state cue.

## Authoring documents

A normative document is one plain Markdown file with validated frontmatter, in the `docs` content collection ([Governance decision 0014](https://macro-evidence.com/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository)). Every address has exactly one form, a document or an Astro page. The build fails when both exist.

### Where a document lives

The path under `src/content/docs` is the address. `src/content/docs/trademarks.md` is `/trademarks`. A file named `index.md` is the address of its folder: `src/content/docs/legal/contributor-agreements/index.md` is `/legal/contributor-agreements`.

### Kinds

The `kind` field decides the other fields and the status block that the page shows. The build fails when a field is missing, unknown, or invalid. [`src/content.config.ts`](src/content.config.ts) is the schema.

| Kind | Use | Fields besides `kind` |
| --- | --- | --- |
| `policy` | A versioned document with a status and a changelog | `title`, `kicker`, `lead`, `description`, `version` (`MAJOR.MINOR.PATCH`), `status` (`Active`, `Draft` or `Superseded`), `updated` (a date), and optional `statusNote` |
| `plain` | A document with no status block | `title`, `kicker`, `lead`, `description` |
| `decision` | A Governance decision | `title`, `status` (`Accepted` or `Superseded`), `date` (Accepted only), and `supersededBy` or `supersededInPartBy` |

### Status forms

- A `policy` document shows its version, status and last-updated date. `statusNote` carries a mark such as "Public reference form; not itself an executed agreement". The source check requires a published policy to be `Active`, and its `version` and `updated` to equal the first entry of its `## Changelog`.
- A Governance decision takes its number from the file name `NNNN-short-title.md`. An `Accepted` decision states its acceptance date. A `Superseded` decision names `supersededBy` and has no date. A decision that is superseded in part stays `Accepted`, names `supersededInPartBy`, and carries one note block directly after the lifecycle lines that links to the later decision. The lifecycle rules are in [Documentation Standards §5.2](https://macro-evidence.com/governance/documentation-standards).

### Writing rules

- A document contains no raw HTML, JSX, imports, or exports. The build rejects them.
- The only alert is the `> [!NOTE]` block, which the page shows as a note.
- Link to another document by its address, for example `/contribute`.

### Add a document

1. Choose the kind and create the file at the path of its address.
2. Write the frontmatter and the text.
3. For a `policy` document, end the file with `## Changelog`. The first entry is `### MAJOR.MINOR.PATCH (YYYY-MM-DD)` and matches `version` and `updated`. An initial release states "Initial version."; a later release starts with its change class and rationale ([Documentation Standards §4](https://macro-evidence.com/governance/documentation-standards)).
4. Add the address to `baseRoutes` in `scripts/verify-dist.mjs`. A route that script does not list fails the release verification. Add it to `docKinds` in `scripts/verify-source.mjs` to fix its kind.
5. List it where its section lists its documents. A Governance decision needs a link in `src/pages/governance/decisions/index.astro`. A contributor agreement document needs a link in the agreements index.
6. Run `npm run release:verify`.

### Checks

`npm run lint:markdown` checks Markdown structure. `npm run build` checks the schema, rejects raw HTML and JSX, and runs `verify:source` and `verify:dist`. `verify:source` checks the kind of each document, the one-form rule, the status against the changelog, the decision lifecycle and the indexes. It also rejects an insecure `http://` address, a link with a script or data scheme, and a link with an empty target, outside fenced code blocks. A document that must show such text literally puts it in a fenced code block. `verify:dist` checks the route inventory and the internal links.

### Version rule

A change to the text of a policy document is a new release: raise `version` by the level the owning policy defines, set `updated` to the date of the change, and add a dated changelog entry. For the foundational documents the levels are in the [Governance & Decision-Making Charter](https://macro-evidence.com/governance/decision-making). A change to format only does not move the date ([Documentation Standards §4](https://macro-evidence.com/governance/documentation-standards)). Interface pages, plain documents, this README, and other repository files carry no version.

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

The production target is Cloudflare Workers Static Assets. [`wrangler.jsonc`](wrangler.jsonc) serves the audited `./dist`, uses the generated `404.html` for unmatched routes, preserves no-trailing-slash URLs, binds production to `macro-evidence.com`, and disables both `workers.dev` and Preview URLs. No Worker application script is used. The deployment and verification boundary is recorded in [decision 0004](decisions/0004-static-deployment-and-verification-boundary.md).

Local `npm run preview` verifies the generated site, but it does not prove Cloudflare's application of `_headers` or other host behavior. Publication is a separate authorized release action using an explicitly selected Wrangler version. After deployment, run `npm run verify:live` against the build that was deployed, and verify any host-injected analytics/RUM or other unexpected behavior.

## Governance and decisions

The documents named in [Purpose and scope](#purpose-and-scope) are maintained in this repository and published on [macro-evidence.com](https://macro-evidence.com/governance). The [Governance decisions](https://macro-evidence.com/governance/decisions) page indexes the organization-wide decision series.

Website decisions are indexed in [`decisions/README.md`](decisions/README.md). Read the applicable decision before changing a durable boundary. Routine copy edits, link corrections, and ordinary maintenance do not need a new decision unless they cross one. A material change to the authoring model needs a new decision.

The `/security` page holds the Security Policy. The `SECURITY.md` default in `macro-evidence/.github` points to it. The Contribution Policy is published at [`/contribute`](https://macro-evidence.com/contribute).

## Contributing and security reports

The [Contribution guide](https://macro-evidence.com/contribute/guide) explains how to report a problem or propose a change. The [Contribution Policy](https://macro-evidence.com/contribute) and the [contributor agreements](https://macro-evidence.com/legal/contributor-agreements) set the rules for acceptance and contributor rights. This repository publishes no `CONTRIBUTING.md` of its own, so the organization-wide default in `macro-evidence/.github` applies.

Report a suspected vulnerability privately, as the [Security](https://macro-evidence.com/security) page describes. Do not open a public issue for it.

## Licensing

The repository has four rights layers, as established by [decision 0003](decisions/0003-separate-source-content-identity-and-third-party-rights.md):

- website source/software and repository implementation documentation — [Apache License 2.0](LICENSE);
- visitor-facing textual content, including the Markdown documents — [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0), with boundaries in [`LICENSING.md`](LICENSING.md). The two contributor agreement reference forms are an exception under [CC BY 3.0](LICENSE-CC-BY-3.0);
- official Macro Evidence identity assets — excluded from both blanket grants and governed as described in [`BRAND_ASSETS.md`](BRAND_ASSETS.md), the [Trademarks Policy](https://macro-evidence.com/trademarks), and applicable law;
- third-party material — retained under its applicable upstream terms, with relevant provenance in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

The production build exposes the corresponding first-party orientation at `/licensing` and carries the applicable license texts under `/licenses/`.
