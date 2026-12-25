---
kind: decision
title: "Consolidate governance publication into the website repository"
status: Accepted
date: 2026-11-26
supersededInPartBy:
  - text: "decision 0014"
    href: "/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository"
  - text: "decision 0015"
    href: "/governance/decisions/0015-publish-the-code-of-conduct-in-full-only-on-the-website"
---

> [!NOTE]
> [Decision 0014](https://macro-evidence.com/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository) supersedes the alternative in the section Context that begins "Keep Markdown as the source and render it in the website" and the sentence in the section Decision that begins "Each document has one canonical page, written directly as an Astro page". [Decision 0015](https://macro-evidence.com/governance/decisions/0015-publish-the-code-of-conduct-in-full-only-on-the-website) supersedes the four sentences in the section Decision from "A complete distribution copy remains in `.github`" to "stay with both". The rest of this decision remains in force.

## Context

Macro Evidence keeps its organization-level governance in a standalone repository, `macro-evidence/governance`. That repository holds the organization charter, the governance and decision-making charter, the documentation standards, the contribution policy, the trademarks policy, the contributor-agreement forms and process documents, and the organization-level decision records. Readers reach these records on GitHub. The organization website at `macro-evidence.com` summarizes them and links out to them.

Website decision 0005 chose that arrangement. It evaluated a pinned mirror of governance records inside the website and rejected it. The mirror duplicated a large document corpus, needed synchronization and Markdown-publication machinery, and gave a repository-document reading experience inside pages designed as an institutional website.

Governance exists to govern Macro Evidence. It is not an independent software product with its own contributor community or release lifecycle. A separate repository adds a second repository to administer, a second set of settings and contributor entry points, a cross-repository link for every policy reference, and a reading experience that leaves the organization's own domain.

Three alternatives were considered:

1. Keep two repositories and improve the links. This keeps the separate administration and the departure from the organization's domain.
2. Mirror the governance Markdown into the website. Website decision 0005 rejected this approach, and the reasons still apply.
3. Keep Markdown as the source and render it in the website. This keeps two authoring formats for one published page and adds a rendering layer whose only purpose is to preserve the old format.

The chosen option has no mirror, no second source and no rendering layer. The published pages are the canonical text.

## Decision

Make `macro-evidence/website` the canonical source of Macro Evidence's public governance content. Publish that content as first-party pages on `macro-evidence.com`. Retire the standalone `governance` repository after the conditions below are met.

**Why a separate repository is no longer needed.** Governance documents change rarely. They are maintained and reviewed through the same process as the website. None of them needs its own release process or contributor community. One repository is simpler to administer and to verify.

**Why the website repository.** The website is the organization's first-party institutional surface. Publishing governance there lets Macro Evidence direct readers to its own domain for its charter, governance, contribution policy, trademarks, legal material and decisions. Each document has one canonical public address.

**Publication and infrastructure.** Public institutional publication and source-control infrastructure are separate functions. The website repository carries the published institutional documents. The `macro-evidence/.github` repository continues to carry GitHub-specific infrastructure: community-health files, issue and pull request templates, the organization profile and the reusable workflows. This decision does not move `.github` into the website repository.

The Code of Conduct is published at `/code-of-conduct`. A complete distribution copy remains in `.github` for GitHub's community-health surface. The website page is the canonical reading version. Both copies change together when the policy changes. The Contributor Covenant attribution and the credit to Mozilla's code of conduct team stay with both.

**Ownership and page structure.** Each document has one canonical page, written directly as an Astro page in the website repository. There is no separate Markdown corpus, content repository, mirror or synchronization mechanism.

| Document | Canonical address |
| --- | --- |
| Organization & Platform Charter | `/governance/organization-charter` |
| Governance & Decision-Making Charter | `/governance/decision-making` |
| Documentation Standards | `/governance/documentation-standards` |
| Contribution Policy | `/contribute` |
| Trademarks Policy | `/trademarks` |
| Code of Conduct | `/code-of-conduct` |
| Governance decisions | `/governance/decisions`, with one page for each decision |
| Contributor agreements | `/legal/contributor-agreements` and the pages below it |

The `/governance` page remains the entry point and orientation page for governance. The `/about` page remains an orientation page. No full policy text appears on more than one page.

**Existing policies and decisions.**

- The twelve Governance decisions keep their numbers, titles, dates, statuses, reasoning and successor relationships. Superseded decisions stay visibly superseded. A statement that describes the former repository arrangement is historical and stays as written. Only broken or outdated links, factual errors and necessary location references are corrected.
- The five foundational policy documents continue in substance without interruption. Each is re-established on the website at version 1.0.0. This is a one-time re-baseline for the new publication home. It is not a MAJOR release. Earlier changelog entries are not carried over. The release date of a re-established document is the date its page merges into the `main` branch of the website repository.
- A re-established document differs from its earlier published version only in repository and location references, in the decision-series language below, and in the addition of the `ci` commit type to the supported list. A correction beyond these is stated in the changelog entry of the affected document.
- The contributor-agreement documents keep their versions, status and wording.

**Decision series.** Two decision series exist in the website repository. The Governance series holds organization-level decisions and is published under `/governance/decisions`. The Website series holds technical and public-interface decisions specific to the website and stays in the `decisions/` directory as Markdown files. Each series keeps its own numbering and its own index. No series is renumbered. A decision is cited with its series, for example Governance decision 0013 or Website decision 0005. Documentation Standards and the Governance & Decision-Making Charter state this rule.

**Maintenance and contribution boundary.** Macro Evidence maintains the governance pages through the website repository. A change to a governance page follows the Contribution Policy, the documentation standards and the website verification. External suggestions are welcome as proposals. Acceptance and authority remain with Macro Evidence. The merge requirement for external copyrightable contributions applies to governance content in the website repository. This decision does not change the Contribution Policy.

**Licensing and legal documents.** The website repository keeps Apache-2.0 for software and CC BY-SA 4.0 for human-readable institutional content. Official identity assets and third-party material keep their separate terms. The Individual and Entity Contributor License Agreement reference forms are adapted from Harmony Contributor License Agreement Version 1.0. They remain under CC BY 3.0 with their attribution and provenance notices, and `LICENSING.md` records this exception at file level. The Apache-2.0 grant is not applied to legal-form text because that text sits in a source file. Publishing the forms as pages changes no operative wording, version or provenance. The forms stay public reference forms and are not executed agreements. Executed agreements, signatures, private contact details, entity schedules and contributor registers are never published and never stored in the repository. The hash and execution-record practices of the contributor-agreement process are unchanged.

**Link migration.** Every reference to the `governance` repository in the controlled Macro Evidence repositories is inventoried and classified. Each reference is corrected, kept deliberately, or removed with a stated reason. Readers of policy text are directed to first-party addresses. A reference that records a historical fact, such as a decision that describes the former repository arrangement, stays as written. Where a source-code link remains useful, it points to the website repository and its current path.

**Retirement of the Governance repository.** The `governance` repository is retired by deletion. It does not become a public archive or a second maintained source. Retirement happens only when all of these hold:

- all necessary content is published on the website;
- all organization-level decisions are checked;
- licensing and privacy boundaries are verified;
- every controlled repository is inspected and updated;
- the generated public routes work;
- the deployment is accepted;
- no active reference requires the old repository; and
- the maintainer gives separate final approval.

A temporary recovery export may be kept as a safety measure. It does not enter the website repository and is not published. Its retention and disposal are decided before deletion.

**Transition.** Until a document is published on the production site at its address, the copy in the `governance` repository remains the canonical text for that document. When the page is published, the website page becomes canonical and the former copy is no longer maintained.

**Relation to earlier decisions.**

- This decision supersedes Website decision 0005. The principle that records owned by another repository stay there carries forward for records that remain elsewhere, such as the community-health files and the security-reporting policy file in `macro-evidence/.github` and the technical documentation in `macro-evidence/macro-data-observatory`. The website links to those records and does not mirror them.
- This decision narrows Website decision 0001 and Website decision 0003 where they say that canonical governance, policy and contribution records stay in the repositories that own them and that the website links to them. For the governance content named above, the website repository is the owner and the website publishes the full text.
- Governance decisions 0001 to 0012 stay in force with their recorded statuses. Governance decision 0012 and the `.github` workflows are not changed.

## Consequences

- Macro Evidence administers one repository fewer: one set of settings, rulesets, merge rules, advisories and contributor entry points.
- Each policy has one address on the organization's own domain. Readers do not need to leave the domain to read the organization's governance.
- Governance changes ship through the website release and share its deployment boundary. A defect in one can delay the other.
- Policy changes become changes to page source. The pages must be verified at phone, tablet and desktop widths, and the verification scripts must list every route.
- The Git history of the `governance` repository is not imported. After retirement, earlier versions of the policies and that repository's commit history are no longer published. The decision record, its numbering and its statuses preserve the decision history.
- Version numbers reset for the five re-established documents. A citation of an earlier version number, such as Charter 1.3.1, refers to the retired publication.
- A route that the verification scripts do not know fails the release verification. This is intended.
- A material change to this publication model needs a new decision.
