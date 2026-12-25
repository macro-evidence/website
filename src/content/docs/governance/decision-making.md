---
kind: policy
title: "Governance & Decision-Making Charter"
kicker: "Governance"
lead: "How Macro Evidence evaluates, records and approves organization-wide decisions."
description: "The Macro Evidence Governance & Decision-Making Charter: decision criteria, execution model, review cadence, decision records, hierarchy and versioning."
version: 1.0.1
status: Active
updated: 2026-12-19
---

## 1. Purpose

This charter defines how Macro Evidence evaluates, records, reviews, and changes material organizational and technical decisions.

The objective is durable decision quality: choices should be explicit, evidence-based, auditable, maintainable, and reversible when new evidence or changed conditions justify reconsideration. The process is intentionally lightweight enough to remain practical while remaining clear enough to adopt without renegotiating first principles.

## 2. Decision Criteria

Every non-trivial addition, including a tool, dependency, dataset, repository, architectural change, workflow, policy, or product, is evaluated against the following criteria.

| Criterion | Question asked |
| --- | --- |
| Necessity | Does this solve a real, current problem rather than a hypothetical future one? |
| Simplicity | Is this the simplest solution that fully addresses the problem? |
| Consistency | Does this align with existing standards and conventions rather than creating unnecessary one-off behavior? |
| Maintainability | Can this remain understandable, operable, and evolvable over time without disproportionate maintenance burden? |
| Reproducibility | Can this be recreated and verified from documented procedures without depending on access unavailable to the intended users or maintainers? |

The criteria are not a scorecard. A proposal does not become acceptable merely because most criteria pass. Implementation is deferred while any material unresolved failure remains.

Trade-offs are permitted when they are explicit, proportionate, and justified by evidence. A decision may accept a bounded weakness in one criterion when doing so is necessary to satisfy a more material requirement and the resulting risk is understood and documented.

## 3. Execution Model

Work proceeds through explicit, ordered stages.

1. A task or decision is defined with its objective, evidence, dependencies, scope, and expected deliverable.
2. Material alternatives and constraints are considered before implementation when they could change the decision boundary.
3. The selected direction is approved before consequential implementation begins.
4. Once accepted, the decision becomes the working baseline and is not reopened for preference alone. Reconsideration requires new evidence, changed conditions, or a material defect.
5. Completion means producing and verifying the real deliverable, such as code, documentation, configuration, deployment, policy, or operational process, rather than merely planning it.

This execution model applies across Macro Evidence initiatives. Repository-specific workflows may add implementation stages, but they must preserve the same decision discipline.

## 4. Review Cadence

Governance is reviewed when material change is proposed, when new evidence creates a concrete conflict or stale claim, and as a whole at least quarterly while Macro Evidence remains actively maintained. A periodic review may conclude that no change is needed.

A review date does not itself reopen an accepted decision. Reconsideration requires new evidence, changed conditions, or a material defect. Whole-corpus review checks for contradictions across canonical documents, stale current-state claims, unresolved proposals, and external dependencies whose material change could affect an existing rule or decision.

Time-bound or externally dependent claims should be reverified when they materially affect a decision or public statement, rather than being assumed current because they were true at an earlier review.

## 5. Decision Records

Non-trivial technical and organizational decisions are recorded as Architecture Decision Records (ADRs) when preserving the decision boundary, rationale, and consequences will materially help future maintenance or governance.

Repository-specific decisions live in that repository's own `decisions/` directory and form that repository's decision series. Decisions that genuinely apply across multiple repositories or to Macro Evidence's organization-level structure form the Governance decision series and are published under [Governance decisions](https://macro-evidence.com/governance/decisions).

The organization-wide ADR contract, including placement, numbering within each decision series, filenames, references across decision series, lifecycle metadata, required sections, decision-boundary grammar, and index responsibilities, is defined in [Documentation Standards §5](https://macro-evidence.com/governance/documentation-standards#5-architecture-decision-records). Repository indexes may add local orientation, but they must not redefine that shared contract.

An ADR is not required for every implementation detail. Use an ADR when the decision has durable architectural, public-interface, policy, rights, governance, or cross-cutting consequences, or when the cost of later rediscovery would be material.

## 6. Governance Hierarchy

Governance documents have explicit precedence within their scopes.

| Level | Canonical document |
| --- | --- |
| Organization mission, vision, platform roles, product relationships, durable direction | [Organization & Platform Charter](https://macro-evidence.com/governance/organization-charter) |
| Organization governance and decision-making | This document |
| Documentation and ADR standards | [Documentation Standards](https://macro-evidence.com/governance/documentation-standards) |
| Organization policies within their defined subjects | [Contribution Policy](https://macro-evidence.com/contribute); [Trademarks Policy](https://macro-evidence.com/trademarks) |
| Approved legal instruments and their public operating process | [Contributor agreements](https://macro-evidence.com/legal/contributor-agreements) within the scope established by applicable policy and ADRs |
| Repository policies and ADRs | Repository-specific governance documents and decisions |
| Repository implementation and current runtime behavior | Repository documentation, source, configuration, and verified runtime evidence |

Precedence is scope-aware. A higher-listed document does not become canonical for a subject outside its defined role. Policies at the same level govern their own subjects; listing order does not let one silently override another.

When two canonical sources appear to conflict, resolve the conflict by scope, freshness, and authority rather than silently selecting the more convenient statement. Repository documentation may extend organization standards but must not contradict them.

## 7. Versioning Foundational Documents

This charter, [Organization & Platform Charter](https://macro-evidence.com/governance/organization-charter), [Documentation Standards](https://macro-evidence.com/governance/documentation-standards), [Contribution Policy](https://macro-evidence.com/contribute), and [Trademarks Policy](https://macro-evidence.com/trademarks) are versioned independently using Semantic Versioning (`MAJOR.MINOR.PATCH`).

| Version | Meaning |
| --- | --- |
| **MAJOR** | Fundamental governance principles, authority boundaries, or execution models change. |
| **MINOR** | New governance capabilities, materially expanded rules, or new durable subject boundaries are introduced. |
| **PATCH** | Editorial, formatting, factual-correction, or clarification changes that do not alter policy. |

Every released version includes a changelog entry. A version enters release history only when that version is published in canonical repository history. Uncommitted candidates do not create historical releases.

When one release contains changes of different levels, use the highest applicable SemVer level. Changelog entries should distinguish policy/capability changes from mechanical or editorial cleanup so the version choice remains auditable.

Governance documents are never silently modified.

## Changelog

### 1.0.1 (2026-12-19)

- PATCH. Corrects a link. The reference to Documentation Standards section 5 in section 5 of this document now opens that section.

### 1.0.0 (2026-12-05)

- Initial version. Re-established on the Macro Evidence website. The substance continues the earlier published version of this document.
- Names this document as "This document" in the governance hierarchy table instead of linking to the page that contains it.
- Links the contributor agreement documents to their website pages instead of the governance repository directory.
