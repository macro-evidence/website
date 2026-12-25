---
kind: policy
title: Documentation Standards
kicker: Governance
lead: How Macro Evidence owns, writes, versions and records its documentation and decisions.
description: "The Macro Evidence Documentation Standards: writing principles, ownership, lifecycle and versioning, decision records, formatting, naming and commit conventions."
version: 1.2.0
status: Active
updated: 2026-12-25
---

## 1. Principle

Documentation is an engineering artifact. It is maintained with the work it describes, not reconstructed after the fact.

Current-state documentation states what is true now. Future-facing material may describe proposals, direction, or planned capability only when that role is explicit; it must never present an unimplemented state as delivered.

Public documentation must also be understandable from the public record itself. It must contain sufficient context to explain the documented subject without relying on information that is not part of the public record.

## 2. Writing and Public-Boundary Principles

- Prefer precise, testable language over persuasive or promotional language in engineering and governance documentation.
- Distinguish current fact, accepted decision, proposal, and future direction explicitly.
- Preserve the public/private boundary: explain the durable reason for a decision without reproducing non-public process or context.
- Do not expose non-public information unless it is necessary to understand a public rule, accepted decision, or documented behavior.
- Paraphrase and consolidate rather than duplicate. If one document already owns a rule or current fact, other documents link to it instead of restating it in full.
- Every durable document has a defined purpose and canonical owner.
- Documents and decisions with an independent lifecycle carry explicit status metadata. Repository/index READMEs and supporting documents whose currency is defined by the repository revision do not require artificial lifecycle metadata.

## 3. Documentation Ownership

| Content | Canonical home |
| --- | --- |
| Organization mission, vision, platform roles, product relationships, durable direction | [Organization & Platform Charter](https://macro-evidence.com/governance/organization-charter) |
| Governance principles, decision-making, review cadence, document precedence | [Governance & Decision-Making Charter](https://macro-evidence.com/governance/decision-making) |
| Documentation conventions, ADR grammar, naming and commit conventions | This document |
| Repository-specific Architecture Decision Records (ADRs) | That repository's own `decisions/` |
| Cross-cutting Architecture Decision Records (ADRs): the Governance decision series | [Governance decisions](https://macro-evidence.com/governance/decisions) |
| Trademark, brand, and organizational identity policy | [Trademarks Policy](https://macro-evidence.com/trademarks) |
| Code of Conduct and the list of community spaces | [Code of Conduct](https://macro-evidence.com/code-of-conduct) and [Community spaces](https://macro-evidence.com/community-spaces) |
| Organization-wide contribution participation, acceptance, and contributor-rights policy | [Contribution Policy](https://macro-evidence.com/contribute) |
| Contributor-agreement legal forms, execution process, privacy notice, third-party-material process, and provenance | [Contributor agreements](https://macro-evidence.com/legal/contributor-agreements) |
| Organization-wide GitHub community-health files | [`macro-evidence/.github`](https://github.com/macro-evidence/.github) |
| Repository-specific setup, development, implementation, usage, and current runtime behavior | That repository's own documentation |
| Public organization overview | [`.github` profile README](https://github.com/macro-evidence/.github/blob/main/profile/README.md) |

A subject should have one canonical owner at a given scope. Other documents may summarize for orientation, but they must not maintain a second normative copy that can drift from the owner.

## 4. Document Lifecycle and Versioning

Current-state supporting documents are revised in place, with repository history providing chronology. Documents whose policy or governance state must be independently auditable use explicit version/status metadata and changelogs.

In these Standards and in the other governance and policy documents, a released version is a version of a document that is published in canonical repository history. The release history of a document is the list of its released versions in its changelog. Neither term refers to a release of the website, which is a deployed build recorded in the changelog of the website repository.

For independently versioned governance and policy documents:

- The title is followed by one version/status block, a blockquote in Markdown. A published page may show it on two lines.
- The last-updated date in that block is the date of the last change to the text of the document. A change to format only does not move it.
- `## Changelog` contains one level-three heading per released version in the form `### MAJOR.MINOR.PATCH (YYYY-MM-DD)`, newest first.
- Each release heading is followed by a bulleted summary. The first bullet states the change class (`MAJOR`, `MINOR`, or `PATCH`) and a concise rationale under the owning policy's definitions. Later bullets record notable changes rather than commit history. An initial release states "Initial version." in place of a change class.
- Historical entries are not rewritten to adopt this order unless a factual defect makes correction necessary.
- Only a version actually published in canonical repository history enters the changelog as a released version.
- An unreleased revision uses explicit candidate/not-active metadata and, if a change summary is useful, records it under `## Candidate changes for MAJOR.MINOR.PATCH` outside the released changelog.
- Uncommitted candidate numbering does not create release history.
- On publication, the approved candidate summary becomes the dated changelog entry and candidate/not-active metadata is removed.

Where Semantic Versioning is used for governance documents, the owning policy defines the meaning of `MAJOR`, `MINOR`, and `PATCH`.

## 5. Architecture Decision Records

ADRs record durable decisions, not meeting notes or private deliberation. An ADR should be self-contained for a future reader who has the repository and its public references.

### 5.1 Placement and numbering

- Repository-specific decisions live in that repository's own `decisions/` directory. The decisions of one repository form that repository's decision series.
- Decisions that genuinely apply across multiple repositories or to Macro Evidence's organization-level structure form the Governance decision series. Each is published as a page under `/governance/decisions`, and the [Governance decisions](https://macro-evidence.com/governance/decisions) page is the index of the series.
- Each decision series is numbered separately and sequentially. A number identifies a decision only within its series. A number is never reassigned, and no series is renumbered to merge it with another.
- One file or page records one decision boundary and is named `NNNN-short-title`. A decision in a repository series is a Markdown file named `NNNN-short-title.md`.
- Within the same series, refer to a decision as `decision NNNN`.
- From any other place, name the series: `Governance decision 0013`, `Website decision 0005`, or `macro-data-observatory decision 0008`. A repository series is named by its repository.

### 5.2 Lifecycle metadata

Use these metadata forms:

```markdown
**Status:** Proposed
```

```markdown
**Status:** Accepted
**Date:** YYYY-MM-DD
```

```markdown
**Status:** Superseded
**Superseded by:** [decision NNNN](relative-link.md)
```

Rules:

- `Date` records acceptance and appears only while the ADR is `Accepted`.
- Proposed ADRs do not carry an acceptance date.
- When an ADR is superseded, remove its acceptance `Date`, set `Status` to `Superseded`, and identify the replacement decision or decisions under `Superseded by`.
- When the replacement decision belongs to another series, name that series in the link text, for example `[Governance decision 0013](link)`, and link to its published address.
- Superseding a decision does not delete the earlier ADR. Git history and the retained ADR preserve chronology.
- An accepted ADR is not cosmetically rewritten merely to conform to a later editorial convention. A material change in the decision is recorded in a new ADR. A narrowly scoped correction to an active ADR may be made when it fixes a factual error or removes ambiguity without changing the decision; the change must remain auditable in repository history.

A note block records how an accepted decision applies in light of a later decision, without changing the decision. It follows the lifecycle lines directly, before the first heading:

```markdown
**Status:** Accepted
**Date:** YYYY-MM-DD

> [!NOTE]
> [Governance decision 0013](link) clarifies how this decision applies to records that remain owned by another repository.

## Context
```

Rules for note blocks:

- A note block appears only on an `Accepted` decision. A decision carries at most one.
- Use a note, not an edit to the text, when the clarification comes from a later decision. A factual error is still corrected in the text under the rule above.
- A note names the later decision that prompts it, in the series form required by section 5.1, and links to it.
- A note identifies the part of the decision it concerns by naming the section or quoting its opening words, never by position.
- A note does not restate, reword, add to or remove anything from the decision. It does not change `Status` or `Date`. A change in the decision itself is recorded in a new decision, as above.
- In Markdown, the note is a GitHub `NOTE` alert as shown. A published page shows the same text in the same place.

A decision that a later decision supersedes only in part stays `Accepted`. It carries one more lifecycle line and one note block:

```markdown
**Status:** Accepted
**Date:** YYYY-MM-DD
**Superseded in part by:** [Governance decision NNNN](link)

> [!NOTE]
> [Governance decision NNNN](link) supersedes the sentence in the section Decision that begins "opening words". The rest of this decision remains in force.

## Context
```

Rules for partial supersession:

- A decision is superseded in part when a later decision replaces one identified part of it and leaves the rest in force.
- `Status` stays `Accepted`. `Date` stays. The text of the decision is not edited.
- `Superseded in part by` follows `Date`. It links to each later decision in the series form required by section 5.1. Separate several links with commas.
- The note block names the superseded part by section or by its opening words, never by position, and states that the rest remains in force. It is the one note block the decision may carry. A second clarification goes into the same note.
- The later decision states in its own text which part it supersedes.
- When a later decision supersedes the whole decision, or when the part that remains in force no longer stands without the replaced part, use the `Superseded` form.

### 5.3 Required structure

A new ADR uses:

```markdown
# NNNN. Short title

**Status:** Proposed

## Context

What durable problem or question this decision addresses, including the evidence needed to understand the choice.

## Decision

What is decided and the boundary of that decision.

## Consequences

Expected benefits, costs, trade-offs, risks, and follow-up implications.
```

Use the singular `## Decision` heading for one coherent decision boundary. Use `## Decisions` only when multiple choices are genuinely inseparable and must stand or fall together. Choices that can be accepted, revisited, or superseded independently receive separate decision numbers.

Alternatives do not require a separate heading, but a non-obvious decision should make the material alternatives and trade-offs understandable in `Context`, `Decision`, or `Consequences` rather than presenting a conclusion without the competing options that made the decision necessary.

### 5.4 Decision indexes

Each decision series has one index, which is an orientation and index surface: a repository's `decisions/README.md`, or the Governance decisions page for the Governance series. The index is the authoritative list of its own series. It should contain only:

- what class of decisions belongs in that repository;
- a link to this shared ADR standard;
- genuinely repository-local context, if any; and
- a title-only index of decisions.

Decision indexes do not duplicate lifecycle status, the shared ADR template, numbering grammar, reference grammar, or singular/plural decision rules.

## 6. Mechanical Documentation Verification

Maintained Markdown must pass a documented repository verification path before documentation changes are released.

Macro Evidence uses the standard `markdownlint` rule set with line-length enforcement disabled by default. Long prose lines, tables, and URLs are not mechanically reflowed merely to satisfy an arbitrary column width.

Repository-specific exceptions are permitted only when a default rule is semantically wrong for a specific document role or preserved historical record. Exceptions must be narrow, explained, and no broader than necessary.

CI automation is not mandatory in every repository. A documentation-only repository may use a documented local verification command when dedicated automation would add disproportionate tooling, maintenance, or licensing surface. Repositories that already operate suitable CI should integrate documentation verification when doing so is simple and maintainable.

Automatic formatting is not an organization-wide requirement. Formatters must not silently rewrite prose, policy wording, tables, or other editorial structure merely to impose a tool's preferred layout.

Exact verification tools, versions, dependency locks, and CI implementation are repository-local details. A repository must not knowingly rely on a verification toolchain with an unresolved material security defect when a reasonable maintained alternative is available.

## 7. Formatting Conventions

- Use tables when they materially improve structured comparison or inventories; do not use them merely to make prose look formal.
- Use prose for rationale, assumptions, decisions, and explanations.
- Use fenced code blocks for commands, configuration, and examples.
- Use directory trees when repository structure is itself relevant.
- Use absolute URLs where content must render correctly outside a repository context; use relative links for same-repository references. A link from one published website document to another published page uses the absolute `https://macro-evidence.com/` address.
- Governance and policy documents use their version/status block rather than a brand tagline.
- Standalone brand-facing documents may use a one-line descriptor or tagline when it is part of that document's role and does not duplicate surrounding platform identity.

## 8. Naming Conventions

Use names that are descriptive, stable, and scoped to the artifact they identify. Do not introduce organization-wide naming rules speculatively when the organization has no repeated pattern to govern.

Repository-specific naming rules belong with the repository or subsystem they constrain. A local naming convention becomes an organization-wide standard only when the same recurring problem exists across repositories and centralizing the rule reduces ambiguity or duplication.

## 9. Commit Conventions

Macro Evidence uses Conventional Commits for repository history.

Supported types include:

- `feat:`
- `fix:`
- `docs:`
- `refactor:`
- `test:`
- `ci:`
- `chore:`

A commit may include an optional scope in parentheses after the type when the scope materially clarifies the affected area, using `type(scope): description`.

Scope guidelines:

- Scopes are optional; do not add one merely for consistency with nearby commits.
- Use a concise noun that identifies a coherent affected area.
- Reuse an existing scope when it accurately describes the same concern.
- Do not force a change into an inaccurate scope merely to reuse one.
- Use an unscoped commit when the change is repository-wide or the type and description are already clear.

Commit guidelines:

- one logical change per commit;
- present-tense descriptions; and
- no unrelated changes combined only for convenience.

A commit body, where one is used, is a list of bullets. Each bullet starts with a capital letter, is in the present tense and ends with a full stop. The subject line stays lowercase after the type and any scope.

A squash-merge commit message may end with attribution trailers, after the bullets and a blank line. The pull request author lists in the pull request description the people to credit, and a maintainer adds the trailers when the pull request is merged. These trailers are used:

- `Co-authored-by:` credits a person who worked on the change jointly with the author. The author decides whom to list, and each person listed consents to being listed. The contribution of a listed person is covered by the [Contribution Policy](https://macro-evidence.com/contribute) in the same way as the author's.
- `Reported-by:` credits a person who reported the problem that the change fixes, including a security report after its disclosure. A maintainer may ask the reporter whether to add the trailer.
- `Suggested-by:` credits a person who proposed the change, for example in a feature request. A maintainer may ask the person whether to add the trailer.
- `Reviewed-by:` names a maintainer, other than the author, who reviewed the pull request.

A trailer names a person by name and email address. The GitHub noreply address is recommended. A person may give another address for the trailer, and that address is used as given.

`Signed-off-by:` is not part of these conventions. A trailer that a tool adds, such as the trailers on a Dependabot commit, is kept. A person who edits such a change may be credited with a `Co-authored-by:` trailer in addition.

The Verification and Documentation sections of a pull request description are easier to read as bullets. This is a recommendation, not a requirement.

## Changelog

### 1.2.0 (2026-12-25)

- MINOR. Adds to section 7 the address form for a link from one published website document to another published page, a new convention.
- Writes the links of this document in that form.

### 1.1.1 (2026-12-22)

- PATCH. Names the owner of the Code of Conduct and of the list of community spaces in section 3. No rule changes.

### 1.1.0 (2026-12-20)

- MINOR. Adds attribution trailers to the commit conventions in section 9, a new capability.
- Allows `Co-authored-by:`, `Reported-by:`, `Suggested-by:` and `Reviewed-by:` trailers on squash-merge commits. `Signed-off-by:` is not part of the conventions. Trailers that a tool adds are kept.
- Defines "released version" and "release history" in section 4, to separate them from a release of the website.
- Recommends bullets for the Verification and Documentation sections of a pull request description.
- Rewrites the changelog rule list in section 4 as full sentences. The rule is unchanged.

### 1.0.0 (2026-12-08)

- Initial version. Re-established on the Macro Evidence website. The substance continues the earlier published version of this document.
- Adds note blocks for accepted decisions and the form for a partial supersession (section 5.2).
- Clarifies the version/status block and defines the last-updated date (section 4).
- Links the contributor agreement documents to their website pages instead of the governance repository directory.
- Adds the rule for commit body bullets to section 9.
