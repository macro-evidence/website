# Website licensing map

This repository uses more than one license. The table lists the layers of its content, and each layer has its own license. [Decision 0003](decisions/0003-separate-source-content-identity-and-third-party-rights.md) sets the layers.

## Layers

| Layer | Where | License | Notes |
| --- | --- | --- | --- |
| Website source and implementation documentation | Program and source code, CSS, build and verification scripts, configuration, CI definitions and repository implementation documentation | Apache License 2.0, see [`LICENSE`](LICENSE). [`NOTICE`](NOTICE) names the project and gives the copyright line | Where an Astro source file holds both code and rendered prose, the code is in this layer and the prose is in the visitor-facing layer |
| Visitor-facing text and Markdown documents | Page copy, headings, descriptive metadata, authored prose in Astro templates, and the Markdown documents in `src/content/docs` (the governance, policy and legal documents published on the website) | CC BY-SA 4.0, see [`LICENSE-CC-BY-SA-4.0`](LICENSE-CC-BY-SA-4.0) | Applies unless a file identifies otherwise. The two contributor agreement forms are an exception: see the [exception for contributor agreement forms](#exception-contributor-agreement-forms-cc-by-30) |
| Identity assets | The files that [`BRAND_ASSETS.md`](BRAND_ASSETS.md) inventories | Excluded from the Apache-2.0 and CC BY-SA 4.0 grants | Governed by the [Trademarks Policy](https://macro-evidence.com/trademarks) and applicable law |
| Third-party material | Dependencies, the Inter font that the site serves, and upstream material that the repository adapts or reproduces | The upstream terms of each item | [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) lists the material, its license and how the site uses it |

The Apache-2.0 grant does not replace or override the CC BY-SA 4.0 terms for visitor-facing prose. A license for one layer does not change the license of another layer.

## Exception: contributor agreement forms (CC BY 3.0)

These files are adapted from the Harmony Contributor License Agreement Version 1.0 templates and are distributed under **Creative Commons Attribution 3.0 Unported (CC BY 3.0)** with the attribution and provenance notice that each form contains:

- `src/content/docs/legal/contributor-agreements/icla.md`
- `src/content/docs/legal/contributor-agreements/ecla.md`

The pages `/legal/contributor-agreements/icla` and `/legal/contributor-agreements/ecla` publish the text of these files with the same notice. Upstream Harmony source and policy information: <https://www.harmonyagreements.org/agreements> and <https://www.harmonyagreements.org/policies>.

The CC BY 3.0 boundary applies to these adapted legal forms. The CC BY-SA 4.0 and Apache-2.0 grants in the table do not apply to the text of these files, although the files sit in the source tree. The boundary does not change the outbound license of contributions that the agreements govern. It does not change the licenses of Macro Evidence software, other visitor-facing content, trademarks or identity assets.

## Reuse

You may reuse the visitor-facing text under CC BY-SA 4.0. Macro Evidence asks for this credit line, which names the creator, the document and its address, and the license:

```text
Macro Evidence, "<document title>", https://macro-evidence.com/<path>, CC BY-SA 4.0
```

For example:

```text
Macro Evidence, "Documentation Standards", https://macro-evidence.com/governance/documentation-standards, CC BY-SA 4.0
```

Two further parts come from the license text. They are not additional Macro Evidence rules:

- **Changes.** Section 3(a)(1)(B) of the license requires that you indicate if you modified the material. Add a line such as `Changes: none` or `Changes: <short description>`.
- **License link.** Section 3(a)(1)(C) of the license requires that you indicate the license and include its text or a link to it. For example: <https://creativecommons.org/licenses/by-sa/4.0/>.

Section 3(b) of the license sets further conditions for adapted material that you share. The license text in [`LICENSE-CC-BY-SA-4.0`](LICENSE-CC-BY-SA-4.0) governs. This text summarizes the license and is not legal advice. The two contributor agreement forms follow the [exception for contributor agreement forms](#exception-contributor-agreement-forms-cc-by-30), and the attribution and provenance notice in each form applies.

## Third-party material

Third-party dependencies and other third-party material keep their own license terms. Package dependencies are installed through the package manager rather than vendored into repository source unless a specific published artifact requires separate treatment.

The Inter font that the site serves is third-party font software under the SIL Open Font License 1.1. Neither the Apache-2.0 grant nor the CC BY-SA 4.0 grant covers it. [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) records the package, its integrity and its attribution.

## License texts

The repository root holds the three license texts that this map names. The build copies each text verbatim to `/licenses/` on the website.

| License | File | Published at |
| --- | --- | --- |
| Apache License 2.0 | [`LICENSE`](LICENSE) | `/licenses/apache-2.0.txt` |
| CC BY-SA 4.0 | [`LICENSE-CC-BY-SA-4.0`](LICENSE-CC-BY-SA-4.0) | `/licenses/cc-by-sa-4.0.txt` |
| CC BY 3.0 | [`LICENSE-CC-BY-3.0`](LICENSE-CC-BY-3.0) | `/licenses/cc-by-3.0.txt` |

The public [`/licensing`](https://macro-evidence.com/licensing) page gives visitors an orientation to the layers and links these texts. The notices carry the texts of third-party licenses, such as the license of the Inter font.
