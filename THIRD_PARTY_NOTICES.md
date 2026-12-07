# Third-party notices

The Macro Evidence website uses third-party material under its applicable upstream terms. This document records licensing and provenance for third-party material distributed with the website; it is not a general credits list. Reproduced third-party copyright and license notices remain notices of their respective rights holders and are not relicensed by Macro Evidence.

## Inter

Inter is distributed with the website as a first-party-served variable webfont. The build obtains the selected font asset from an exact-pinned package; browsers do not load Inter from a third-party font host.

| Field | Value |
| --- | --- |
| Font | Inter |
| Build package | `@fontsource-variable/inter@5.3.0` |
| Package license | OFL-1.1 |
| Upstream attribution | `Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)` |
| Package integrity | `sha512-OupL48va4JNofb97w6NYeF9S7W/kHNKM0Er8Dem5nqi4jeOLrVJDoE8tZEpnMJmtkvNbB1EIPPwHcdkF6b1oUA==` |

The production build copies the exact-pinned package's bundled OFL text verbatim to `/licenses/inter-OFL-1.1.txt` and writes `/licenses/inter-NOTICE.txt` from the package metadata's upstream attribution. This keeps the license text and authoritative attribution distinct without substituting an informal creator credit.

Use of Inter does not imply sponsorship, endorsement, or affiliation between Macro Evidence and the Inter Project Authors.

## Creative Commons Attribution 3.0 Unported legal code

The Individual and Entity Contributor License Agreement reference forms are adapted from the Harmony Contributor License Agreement Version 1.0 templates and are licensed under CC BY 3.0, as recorded in [`LICENSING.md`](LICENSING.md). The repository root file `LICENSE-CC-BY-3.0` holds the Creative Commons legal code for that license. It is the unmodified plain-text legal code published at <https://creativecommons.org/licenses/by/3.0/legalcode.txt>.

| Field | Value |
| --- | --- |
| License | Creative Commons Attribution 3.0 Unported (CC BY 3.0) |
| Source file | `LICENSE-CC-BY-3.0` |
| SHA-256 | `e6bc9e9c474700b708f568bac9e5a8a9bcb2b1dad53442f5ba449fcb848b8e76` |

The production build copies the file verbatim to `/licenses/cc-by-3.0.txt`, and the build verification compares the two exactly. The Creative Commons Notice in the text is a notice of Creative Commons and is not relicensed by Macro Evidence. Use of the text implies no sponsorship, endorsement, or affiliation between Macro Evidence and Creative Commons or Harmony.
