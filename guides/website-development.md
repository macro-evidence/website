# Website development

For engineers who build, run and change the website. Back to the [guides index](README.md).

## Toolchain and local development

The runtime versions are exact pins. [`.nvmrc`](../.nvmrc) names the Node.js version. The `engines` field of [`package.json`](../package.json) names the Node.js and npm versions, and its `packageManager` field names the npm version. The source verification checks each of these pins and the npm pin in the CI workflow, and npm refuses to install under other versions (`engine-strict` in [`.npmrc`](../.npmrc)).

Direct framework, compiler, build, and other package dependencies are exact-pinned in [`package.json`](../package.json); [`package-lock.json`](../package-lock.json) is the authoritative resolved dependency graph. Use `npm ci` for a clean reproducible install rather than independently selecting dependency versions. npm dependency install scripts are deny-by-default; reviewed exceptions are declared in `package.json`.

The Markdown processor (`satteri` with `@astrojs/markdown-satteri`) is exact-pinned and pre-1.0. A change of processor or processor version must leave the published text of every document unchanged ([Governance decision 0014](https://macro-evidence.com/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository)).

The build emits Inter as a first-party static webfont. Its exact package identity, license, integrity, and upstream attribution are recorded in [`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md); visitors do not contact a third-party font host.

Compare your Node.js and npm versions with the pins. The command prints the pins first, then your versions:

```bash
cat .nvmrc
node --print "require('./package.json').packageManager"
node --version
npm --version
```

If you use nvm, install the Node.js version that `.nvmrc` names:

```bash
nvm install
```

Install the locked dependencies. Use `npm ci`, not `npm install`:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Apply the repository's canonical code and configuration formatting:

```bash
npm run format
```

Check the formatting without changing files:

```bash
npm run format:check
```

Run the static lint gates for code and Markdown:

```bash
npm run lint
```

Prettier owns executable/source/configuration formatting in the paths declared by `package.json`; it does **not** rewrite Markdown prose. Markdown is checked separately with the exact-pinned `markdownlint-cli` dependency. This repository's Markdown lint baseline keeps the standard rules while disabling line-length enforcement so policy prose, tables, and durable URLs are not mechanically reflowed.

Build the production output:

```bash
npm run build
```

Run the complete release gate after a clean install. [Release and deployment](release-and-deployment.md#verification) describes each step that it runs:

```bash
npm run release:verify
```

Preview the generated output:

```bash
npm run preview
```

## Architecture and invariants

The site is statically generated and intentionally low-data. Repository code contains no contact form, account system, advertising tracker, website analytics/RUM beacon, third-party embed, or service worker. Theme preference is the only persistent browser state. This boundary is recorded in [decision 0002](../decisions/0002-static-low-data-site-architecture.md).

`System`, `Light`, and `Dark` are stored under the first-party `macro-evidence-theme` local-storage key; the theme helper makes no network requests.

The Content Security Policy permits the required first-party static resources while keeping remote font origins, frames, forms, unexpected connections, and unsafe inline/eval execution disabled.

Other repositories are navigation destinations only, not build or runtime dependencies. The documents in `src/content/docs` are the canonical text, not copies of text kept elsewhere, and the website keeps no synchronized copy of a record that another repository owns. [Website decision 0005](../decisions/0005-keep-canonical-records-in-their-owning-repositories.md), which first set that boundary, is superseded by [Governance decision 0013](https://macro-evidence.com/governance/decisions/0013-consolidate-governance-publication-into-the-website-repository) for the governance documents that the [README](../README.md#purpose-and-scope) names.

The site publishes `/llms.txt` as a concise machine-oriented index of public first-party sources and declares it with `rel="describedby"`. This is a discovery aid, not a replacement for canonical records, search-engine metadata, or crawler controls. Schema.org `Organization` and `WebSite` metadata remain CSP-compatible microdata rather than inline JSON-LD so the strict no-inline-script boundary is preserved.

`robots.txt` intentionally permits ordinary crawling and advertises the sitemap. Bad-bot mitigation is a live edge/security concern rather than a source-level attempt to distinguish trustworthy automation by user-agent text alone.

The footer copyright range is derived from the UTC build year, so generated HTML may change when the calendar year changes even if source bytes do not.

Responsive behavior is one fluid system with bounded breakpoints. The compact header/footer architecture remains active below `72rem`; the desktop header/footer architecture activates together at `72rem` and above.

## Routes

Interface pages are Astro pages in `src/pages`. Documents are Markdown files in `src/content/docs`; one route, `src/pages/[...slug].astro`, renders all of them. [Authoring documents](authoring-documents.md) explains how to write and add one.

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
| `/community-spaces` | Plain document | Community spaces |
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
