# Website licensing boundaries

The Macro Evidence website repository contains four rights categories: website source/software, visitor-facing textual content, official identity assets, and separately licensed third-party material. The applicable terms depend on the material being used.

## Visitor-facing textual content — CC BY-SA 4.0

Unless specifically identified otherwise, the human-readable institutional prose rendered to visitors by the website is licensed under the **Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)**. The complete license text is in [`LICENSE-CC-BY-SA-4.0`](LICENSE-CC-BY-SA-4.0).

This scope includes page copy, headings, descriptive metadata, other authored prose embedded in Astro templates, and the text of the Markdown documents in `src/content/docs` (the governance, policy and legal documents published on the website). Where an Astro source file contains both program/source code and rendered prose, the prose is covered by CC BY-SA 4.0 while the surrounding source code remains covered by Apache-2.0 as described below.

The Individual and Entity Contributor License Agreement reference forms are identified otherwise. They are covered by the file-level exception in the next section.

The governance, contribution, trademark, conduct and legal documents published on the website are written and maintained in this repository, and the website pages are their canonical text. Website-owned orientation pages that summarize those documents link to the document that holds the full text. Records that another repository owns, such as the community-health files in `macro-evidence/.github` and the documentation of Macro Data Observatory, stay in that repository under its own terms. This repository does not mirror them.

## Harmony-derived contributor-agreement forms — CC BY 3.0

The following files are adapted from the Harmony Contributor License Agreement Version 1.0 templates and are distributed under **Creative Commons Attribution 3.0 Unported (CC BY 3.0)** with the attribution/provenance notice contained in each form:

- `src/content/docs/legal/contributor-agreements/icla.md`
- `src/content/docs/legal/contributor-agreements/ecla.md`

The pages `/legal/contributor-agreements/icla` and `/legal/contributor-agreements/ecla` publish the text of these files with the same notice. Upstream Harmony source and policy information: <https://www.harmonyagreements.org/agreements> and <https://www.harmonyagreements.org/policies>.

The CC BY 3.0 boundary applies to these adapted legal forms. The CC BY-SA 4.0 grant above and the Apache-2.0 grant below do not apply to the text of these files, although the files sit in the source tree. The boundary does not change the outbound license of contributions governed by the agreements and does not change the licenses of Macro Evidence software, other visitor-facing content, trademarks, or identity assets.

## Website source/software — Apache-2.0

Program/source code, CSS, build and verification scripts, configuration, CI definitions, and repository implementation documentation are licensed under the **Apache License 2.0**. The complete license text is in [`LICENSE`](LICENSE).

The Apache-2.0 grant does not replace or override the CC BY-SA 4.0 terms for visitor-facing prose described above.

## Official Macro Evidence identity assets — separately governed

Official Macro Evidence identity assets are excluded from both blanket grants above. See [`BRAND_ASSETS.md`](BRAND_ASSETS.md) and the [Trademarks Policy](https://macro-evidence.com/trademarks).

## Third-party material

Third-party dependencies and other third-party material retain their own license terms. Package dependencies are installed through the package manager rather than vendored into repository source unless a specific published artifact requires separate treatment.

The website uses `@fontsource-variable/inter@5.3.0` at build time to emit a first-party-served Inter webfont. Inter remains third-party font software under the SIL Open Font License 1.1 and is not covered by either the repository's Apache-2.0 grant or the visitor-content CC BY-SA 4.0 grant. See [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

The public `/licensing` route provides a visitor-facing orientation to these categories and exposes the applicable license texts under `/licenses/`. The CC BY 3.0 text for the contributor-agreement reference forms is copied under `/licenses/` from [`LICENSE-CC-BY-3.0`](LICENSE-CC-BY-3.0). Each form also carries its own attribution and provenance notice.
