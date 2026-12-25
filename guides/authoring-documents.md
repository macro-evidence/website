# Authoring documents

For authors and maintainers who write or change the documents in `src/content/docs`. Back to the [guides index](README.md).

A normative document is one plain Markdown file with validated frontmatter, in the `docs` content collection ([Governance decision 0014](https://macro-evidence.com/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository)). Every address has exactly one form, a document or an Astro page. The build fails when both exist.

## Where a document lives

The path under `src/content/docs` is the address. `src/content/docs/trademarks.md` is `/trademarks`. A file named `index.md` is the address of its folder: `src/content/docs/legal/contributor-agreements/index.md` is `/legal/contributor-agreements`.

## Kinds

The `kind` field decides the other fields and the status block that the page shows. The build fails when a field is missing, unknown, or invalid. [`src/content.config.ts`](../src/content.config.ts) is the schema.

| Kind | Use | Fields besides `kind` |
| --- | --- | --- |
| `policy` | A versioned document with a status and a changelog | `title`, `kicker`, `lead`, `description`, `version` (`MAJOR.MINOR.PATCH`), `status` (`Active`, `Draft` or `Superseded`), `updated` (a date), and optional `statusNote` |
| `plain` | A document with no status block | `title`, `kicker`, `lead`, `description` |
| `decision` | A Governance decision | `title`, `status` (`Accepted` or `Superseded`), `date` (Accepted only), and `supersededBy` or `supersededInPartBy` |

## Status forms

- A `policy` document shows its version, status and last-updated date. `statusNote` carries a mark such as "Public reference form; not itself an executed agreement". The source check requires a published policy to be `Active`, and its `version` and `updated` to equal the first entry of its `## Changelog`.
- A Governance decision takes its number from the file name `NNNN-short-title.md`. An `Accepted` decision states its acceptance date. A `Superseded` decision names `supersededBy` and has no date. A decision that is superseded in part stays `Accepted`, names `supersededInPartBy`, and carries one note block directly after the lifecycle lines that links to the later decision. The lifecycle rules are in [Documentation Standards §5.2](https://macro-evidence.com/governance/documentation-standards#52-lifecycle-metadata).

## Writing rules

- A document contains no raw HTML, JSX, imports, or exports. The build rejects them.
- The only alert is the `> [!NOTE]` block, which the page shows as a note.
- Link to a page of the site by its full address, for example `https://macro-evidence.com/contribute`. The build writes it as a path. A link that starts with `/` fails the source check.

## Add a document

1. Choose the kind and create the file at the path of its address.
2. Write the frontmatter and the text.
3. For a `policy` document, end the file with `## Changelog`. The first entry is `### MAJOR.MINOR.PATCH (YYYY-MM-DD)` and matches `version` and `updated`. The entry for an initial version states "Initial version."; the entry for a later version starts with its change class and rationale ([Documentation Standards §4](https://macro-evidence.com/governance/documentation-standards#4-document-lifecycle-and-versioning)).
4. Add the address to `baseRoutes` in `scripts/verify-dist.mjs`. A route that script does not list fails the release verification. Add it to `docKinds` in `scripts/verify-source.mjs` to fix its kind.
5. List it where its section lists its documents. A Governance decision needs a link in `src/pages/governance/decisions/index.astro`. A contributor agreement document needs a link in the agreements index.
6. Run `npm run release:verify`.

## Checks

`npm run lint:markdown` checks Markdown structure. `npm run build` checks the schema, rejects raw HTML and JSX, and runs `verify:source` and `verify:dist`. `verify:source` checks the kind of each document, the one-form rule, the status against the changelog, the decision lifecycle and the indexes. It also rejects an insecure `http://` address, a link with a script or data scheme, and a link with an empty target, outside fenced code blocks. In a document it rejects a link that starts with `/`. A document that must show such text literally puts it in a fenced code block. `verify:dist` checks the route inventory and the internal links.

## Version rule

A change to the text of a policy document is a new version: raise `version` by the level the owning policy defines, set `updated` to the date of the change, and add a dated changelog entry. For the foundational documents the levels are in the [Governance & Decision-Making Charter](https://macro-evidence.com/governance/decision-making). A change to format only does not move the date ([Documentation Standards §4](https://macro-evidence.com/governance/documentation-standards#4-document-lifecycle-and-versioning)). Interface pages, plain documents, the README, the guides, and other repository files carry no version.
