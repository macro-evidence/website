---
kind: policy
title: "Organization & Platform Charter"
kicker: "Governance"
lead: "The mission, vision, platform scope and durable direction of Macro Evidence."
description: "The Macro Evidence Organization & Platform Charter: mission, vision, flagship platform, product ecosystem and durable direction."
version: 1.0.0
status: Active
updated: 2026-11-25
---

## 1. Organization

### Mission

Macro Evidence builds open macroeconomic data infrastructure around provenance, validation, reproducibility, and transparency. It develops shared foundations, products, reference layers, and interfaces, each with clear canonical ownership.

### Vision

To become a lasting, trusted steward of open macroeconomic data infrastructure, built incrementally on evidence, one disciplined decision at a time.

### Engineering philosophy

- engineering rigor over presentation;
- reproducibility over one-off solutions;
- transparency over opacity;
- maintainability over short-term convenience;
- modular architecture over monoliths;
- documentation alongside implementation; and
- incremental capability growth over speculative scope.

## 2. Flagship and Foundational Platform — Macro Data Observatory (MDO)

Macro Data Observatory (MDO) is Macro Evidence's flagship and foundational macro-data platform.

Its role is to acquire, validate, structure, and maintain macroeconomic data from authoritative public sources through reproducible engineering. MDO owns the canonical technical and data truth for its data sources, series, metadata, transformations, interfaces, and runtime behavior.

MDO's durable objectives are to:

- maintain one coherent macroeconomic data foundation across authoritative public sources;
- normalize heterogeneous source data into consistent, researchable series;
- make provenance, validation, reproducibility, and maintainability explicit infrastructure requirements;
- provide the shared macro-data foundation for Macro Evidence products and interfaces that require canonical macroeconomic data; and
- keep implementation and architectural decisions documented in MDO's own canonical repository and runtime evidence.

MDO's implementation details, current provider coverage, live runtime state, schemas, and release status belong to the MDO repository and verified runtime evidence rather than this organization charter.

## 3. Product Ecosystem

Macro Evidence may develop products, interfaces, and reference layers with distinct roles while preserving one coherent macro-data foundation.

| Entity | Organization-level role | Canonical boundary |
| --- | --- | --- |
| Macro Evidence | Organization, governance, identity, and stewardship | Organization governance and public institutional records |
| Macro Data Observatory (MDO) | Flagship and foundational macro-data platform | MDO repository, canonical sources, decisions, and verified runtime evidence |
| Macro Data Dictionary (MDD) | Organization-level reference and explanatory layer | MDD repository and future MDD-specific canonical records |

MDD is an organization-owned sibling of MDO under Macro Evidence, not a child or subproject of MDO. It may explain macroeconomic terminology, metadata concepts, and reference material that applies across Macro Evidence products.

Where MDD presents MDO-specific technical or data facts, those facts derive from MDO's canonical sources. MDD does not create an independent competing source of truth for MDO's implementation or data.

Future products that require the same canonical macroeconomic data should build on, consume, expose, or otherwise operate on MDO's shared foundation rather than recreating a parallel macro-data foundation. Reference layers may span products without becoming independent data foundations.

Each new material product or layer is evaluated through the governance decision process before implementation. Product-specific architecture, URLs, identity, licensing, schemas, and feature scope remain repository-level or separately governed decisions unless they genuinely require organization-wide treatment.

## 4. Durable Direction

Macro Evidence is intended to mature as an ecosystem of professionally engineered public infrastructure centered on trustworthy macroeconomic data.

Growth remains evidence-paced. New capabilities are added when they solve a demonstrated problem and can be integrated without fragmenting canonical ownership, duplicating the macro-data foundation, or creating maintenance obligations disproportionate to their value.

Macro Evidence's organizational identity rests on stewarding one coherent infrastructure system while allowing its products, interfaces, reference layers, and implementation choices to evolve as evidence changes.

## Changelog

### 1.0.0 (2026-11-25)

- Initial version. Re-established on the Macro Evidence website. The substance continues the earlier published version of this document.
