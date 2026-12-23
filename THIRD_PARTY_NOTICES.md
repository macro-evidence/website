# Third-party notices

The Macro Evidence website uses third-party material under its applicable upstream terms. This document records licensing and provenance for third-party material that the website distributes or adapts; it is not a general credits list. Reproduced third-party copyright and license notices remain notices of their respective rights holders and are not relicensed by Macro Evidence. The [licensing map](LICENSING.md) holds the license of each layer and the license texts of this repository.

## Material

| Material | Source | License | Use form |
| --- | --- | --- | --- |
| Inter | The Inter Project Authors, <https://github.com/rsms/inter>, through the `@fontsource-variable/inter` package | SIL Open Font License 1.1 | Served by the website as a first-party webfont |
| Creative Commons Attribution 3.0 Unported legal code | Creative Commons, <https://creativecommons.org/licenses/by/3.0/legalcode.txt> | The text is a notice of Creative Commons and is not relicensed | Reproduced verbatim as `LICENSE-CC-BY-3.0` |
| Harmony Individual and Entity Contributor License Agreement templates, Version 1.0 (July 4, 2011) | Harmony Agreements, <https://www.harmonyagreements.org/agreements> | CC BY 3.0 | Adapted into the Individual and Entity Contributor License Agreement reference forms |
| Contributor Covenant 3.0 | <https://www.contributor-covenant.org/version/3/0/>, stewarded by the Organization for Ethical Source | CC BY-SA 4.0 | Adapted into the Code of Conduct |

## Inter

Inter is distributed with the website as a first-party-served variable webfont. The build obtains the selected font asset from an exact-pinned package; browsers do not load Inter from a third-party font host.

| Field | Value |
| --- | --- |
| Font | Inter |
| Build package | `@fontsource-variable/inter@5.3.2` |
| Package license | OFL-1.1 |
| Upstream attribution | `Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)` |
| Package integrity | `sha512-uCZvVMkXSHx/ZIfx4ahVFFH1iyI+Lm2utPI5X12NXXfoAjWBm50tC6N9clm5vBrAl0Fm0sa5Vrnr1qYGcEs67A==` |

The package version and the integrity value equal the entries in `package.json` and `package-lock.json`, and the source check enforces this. The production build copies the exact-pinned package's bundled OFL text verbatim to `/licenses/inter-OFL-1.1.txt` and writes `/licenses/inter-NOTICE.txt` from the package metadata's upstream attribution. This keeps the license text and authoritative attribution distinct without substituting an informal creator credit.

Use of Inter does not imply sponsorship, endorsement, or affiliation between Macro Evidence and the Inter Project Authors.

## Creative Commons Attribution 3.0 Unported legal code

The Individual and Entity Contributor License Agreement reference forms are licensed under CC BY 3.0, as the [licensing map](LICENSING.md) records. The repository root file `LICENSE-CC-BY-3.0` holds the Creative Commons legal code for that license. It is the unmodified plain-text legal code published at <https://creativecommons.org/licenses/by/3.0/legalcode.txt>.

| Field | Value |
| --- | --- |
| License | Creative Commons Attribution 3.0 Unported (CC BY 3.0) |
| Source file | `LICENSE-CC-BY-3.0` |
| SHA-256 | `e6bc9e9c474700b708f568bac9e5a8a9bcb2b1dad53442f5ba449fcb848b8e76` |

The production build copies the file verbatim to `/licenses/cc-by-3.0.txt`, and the build verification compares the two exactly. The Creative Commons Notice in the text is a notice of Creative Commons and is not relicensed by Macro Evidence. Use of the text implies no sponsorship, endorsement, or affiliation between Macro Evidence and Creative Commons or Harmony.

## Harmony contributor license agreement templates

The Individual and Entity Contributor License Agreement reference forms are adapted from the Harmony Individual Contributor License Agreement and the Harmony Entity Contributor License Agreement, Version 1.0 (July 4, 2011). Harmony makes the templates available under CC BY 3.0. Each form carries its attribution and provenance notice. The [provenance and customization map](https://macro-evidence.com/legal/contributor-agreements/provenance-and-customization) records the source, the selections and the changes. Harmony does not endorse the Macro Evidence adaptations.

## Contributor Covenant 3.0

The [Code of Conduct](https://macro-evidence.com/code-of-conduct) is adapted from Contributor Covenant, version 3.0. The Organization for Ethical Source stewards Contributor Covenant, which is licensed under CC BY-SA 4.0. The Code of Conduct carries the attribution.
