<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/assets/brand/downloads/macro-evidence_lockup-horizontal-white_v1.svg">
    <source media="(prefers-color-scheme: light)" srcset="public/assets/brand/downloads/macro-evidence_lockup-horizontal-primary_v1.svg">
    <img alt="Macro Evidence" src="public/assets/brand/downloads/macro-evidence_lockup-horizontal-primary_v1.svg" width="600">
  </picture>
</p>

# Website

[![Verification](https://github.com/macro-evidence/website/actions/workflows/verification.yml/badge.svg?branch=main&event=push)](https://github.com/macro-evidence/website/actions/workflows/verification.yml)

Source for the Macro Evidence organization website at [macro-evidence.com](https://macro-evidence.com/).

## Purpose and scope

This repository owns the first-party organization website: routes, components, styling, static assets, build and deployment configuration, verification tooling, and website-owned visitor copy. It is also the canonical source of the organization's public governance, policy, conduct and legal documents, which are written here as Markdown and published as pages. The original repository boundary is recorded in [decision 0001](decisions/0001-first-party-organization-website-boundary.md). [Governance decision 0013](https://macro-evidence.com/governance/decisions/0013-consolidate-governance-publication-into-the-website-repository) extended it to those documents.

[Macro Data Observatory (MDO)](https://github.com/macro-evidence/macro-data-observatory) is a separate product surface. Until a first-party MDO product site is deployed and verified, the organization website routes visitors to MDO's public GitHub repository without duplicating volatile product documentation, provider inventories, APIs, catalogue behavior, or future product interfaces.

Records that another repository owns stay there. [`macro-evidence/.github`](https://github.com/macro-evidence/.github) holds the organization-wide GitHub community-health files: issue forms, the pull-request template, the organization profile, a copy of the Code of Conduct, and short files that point to this website. MDO holds its own technical documentation and decisions. The website links to those records and does not mirror them. The build, CI and serving never fetch another Macro Evidence repository.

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
website/
├── .github/                 Dependency-maintenance and verification workflows
├── decisions/               Website decision records (the website series)
├── guides/                  Guides by audience: development, authoring documents, release
├── public/                  Static resources, security metadata, identity assets, and theme helper
├── scripts/                 Verification, Markdown plugin, and license-publication tooling, and the identity-asset hash list
├── src/
│   ├── components/          Shared Astro components
│   ├── content/docs/        Normative documents, written as Markdown
│   ├── content.config.ts    Schema of the document collection
│   ├── env.d.ts             Astro client type references
│   ├── layouts/             Shared page shell
│   ├── pages/               Interface pages and the route that renders the documents
│   └── styles/              Global CSS modules by responsibility
├── .gitattributes           Line-ending and binary-file rules
├── .gitignore               Files that Git ignores
├── .markdownlint.jsonc      Markdown lint rules
├── .npmrc                   npm settings: engine check, install-script policy and audit
├── .nvmrc                   Node.js version pin
├── BRAND_ASSETS.md          Licensing of the official identity assets
├── LICENSE                  Apache License 2.0
├── LICENSE-CC-BY-3.0        CC BY 3.0 legal code
├── LICENSE-CC-BY-SA-4.0     CC BY-SA 4.0 legal text
├── LICENSING.md             Licensing boundaries
├── NOTICE                   Project name and copyright line
├── README.md                This file
├── THIRD_PARTY_NOTICES.md   Third-party material and its provenance
├── astro.config.mjs         Astro configuration
├── eslint.config.mjs        ESLint configuration
├── package-lock.json        Resolved dependency graph
├── package.json             Scripts, exact-pinned dependencies, and runtime pins
├── prettier.config.mjs      Prettier configuration
├── tsconfig.json            TypeScript configuration
└── wrangler.jsonc           Cloudflare Workers Static Assets configuration
```

## Quick start

Use the Node.js version in [`.nvmrc`](.nvmrc) and the npm version in the `packageManager` field of [`package.json`](package.json). Install the locked dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Run the complete release gate. CI runs the same gate for every pull request:

```bash
npm run release:verify
```

## Guides

The [guides](guides/README.md) hold the detailed instructions, by audience:

- [Website development](guides/website-development.md): toolchain, local commands, architecture, routes and interface conventions.
- [Authoring documents](guides/authoring-documents.md): document kinds, status forms, adding a document, checks and the version rule.
- [Release and deployment](guides/release-and-deployment.md): verification commands, CI, the production target and the live check.

## Governance and decisions

The documents named in [Purpose and scope](#purpose-and-scope) are maintained in this repository and published on [macro-evidence.com](https://macro-evidence.com/governance). The [Governance decisions](https://macro-evidence.com/governance/decisions) page indexes the organization-wide decision series.

Website decisions are indexed in [`decisions/README.md`](decisions/README.md). Read the applicable decision before changing a durable boundary. Routine copy edits, link corrections, and ordinary maintenance do not need a new decision unless they cross one. A material change to the authoring model needs a new decision.

## Contributing and security reports

The [Contribution guide](https://macro-evidence.com/contribute/guide) explains how to report a problem or propose a change. The [Contribution Policy](https://macro-evidence.com/contribute) and the [contributor agreements](https://macro-evidence.com/legal/contributor-agreements) set the rules for acceptance and contributor rights. This repository publishes no `CONTRIBUTING.md` of its own, so the organization-wide default in `macro-evidence/.github` applies.

Report a suspected vulnerability privately, as the [Security](https://macro-evidence.com/security) page describes. The `SECURITY.md` default in `macro-evidence/.github` points to that page. Do not open a public issue for it.

## Licensing

The repository has four rights layers, as established by [decision 0003](decisions/0003-separate-source-content-identity-and-third-party-rights.md):

- website source/software and repository implementation documentation — [Apache License 2.0](LICENSE);
- visitor-facing textual content, including the Markdown documents — [CC BY-SA 4.0](LICENSE-CC-BY-SA-4.0), with boundaries in [`LICENSING.md`](LICENSING.md). The two contributor agreement reference forms are an exception under [CC BY 3.0](LICENSE-CC-BY-3.0);
- official Macro Evidence identity assets — excluded from both blanket grants and governed as described in [`BRAND_ASSETS.md`](BRAND_ASSETS.md), the [Trademarks Policy](https://macro-evidence.com/trademarks), and applicable law;
- third-party material — retained under its applicable upstream terms, with relevant provenance in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

The production build exposes the corresponding first-party orientation at `/licensing` and carries the applicable license texts under `/licenses/`.
