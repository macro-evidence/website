---
kind: decision
title: "Author normative documents as Markdown in the website repository"
status: Accepted
date: 2026-11-28
---

## Context

Decision 0013 made the website repository the canonical source of Macro Evidence's public governance content. It states that each document is written directly as an Astro page. It considered and rejected keeping Markdown as the source and rendering it in the website. Its reasons: that keeps two authoring formats for one published page, and it adds a rendering layer whose only purpose is to preserve the old format.

The pages published under that decision show what hand-written HTML costs for long text. The page sources hold many character entities that exist only to keep a space next to an inline element. Code samples need escaped angle brackets. The source check reads the status line of a policy page with a regular expression over HTML. A built-output check rejects words that a formatter has fused to an inline tag. A person who owns the wording of a document cannot change a sentence without handling tags.

Three alternatives were considered:

- Keep hand-written Astro pages. This keeps the costs above and keeps checks that must parse HTML.
- Write the documents in MDX. MDX allows imports, exports and JSX in the text, and it reads a brace in the text as an expression. Normative text needs none of these, and a brace in legal wording must not stop a build. The repository's Markdown lint does not cover MDX files.
- Write the documents as plain Markdown with validated frontmatter in a content collection of the website repository, and let Astro build the pages from them in the same build as the rest of the site. This keeps one authoring format and one source for each page, and adds no layer whose purpose is to preserve another format.

## Decision

Write each normative document of the website repository as one plain Markdown file with validated frontmatter, in a content collection of the website repository. Astro builds the published page from that file. Interface pages stay Astro pages.

**What this does not change.** One Markdown file for each document inside the website repository is not a separate Markdown corpus, content repository, mirror or synchronization mechanism in the sense of decision 0013. There is one repository, one source for each page and one build. The address of each document is unchanged.

**Rules.**

- A normative document contains no raw HTML, JSX, imports or exports. The website build must reject them.
- The frontmatter of a document records its title, version, status and last-updated date. The build must fail when a field is missing, unknown or invalid.
- A note block, the GitHub `NOTE` alert defined in the Documentation Standards, is shown on the published page as a note.
- MDX may be used for a single document only when a need is shown with evidence and the maintainer approves. This decision does not allow it by default.
- Converting an existing page to Markdown changes its format only. Its address, text, heading identifiers, link targets and dates do not change. A conversion is checked against the built page before it merges.
- A document that exists as an Astro page when this decision is accepted stays one until it is converted. Each document has one form at any time. A document published after this decision is written as Markdown.

**Relation to decision 0013.** This decision supersedes decision 0013 in part:

- the sentence in the section Decision that begins "Each document has one canonical page, written directly as an Astro page"; and
- the alternative in the section Context that begins "Keep Markdown as the source and render it in the website".

The rest of decision 0013 stays in force. The sentence "There is no separate Markdown corpus, content repository, mirror or synchronization mechanism" stays and applies as stated above. The sentence "The chosen option has no mirror, no second source and no rendering layer" stays with the purpose it states: no layer exists to preserve a second authoring format.

## Consequences

- An owner of a document can change its text without handling HTML. A change is reviewed as Markdown.
- The repository's Markdown lint covers the document files.
- The checks that read page markup must read frontmatter and the built page instead.
- The Markdown processor and its plugins become dependencies. They are pinned. A change of processor needs a check that the text of every converted page is unchanged.
- Existing pages convert in later changes. Until then, documents exist in both forms.
- A route that the verification scripts do not know fails the release verification, as decision 0013 requires.
- The contribution boundary of decision 0013 applies to the Markdown files as it applied to the pages.
- A material change to this authoring model needs a new decision.
