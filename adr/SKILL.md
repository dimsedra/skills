---
name: adr
description: Use when recording, evaluating, or superseding an Architectural Decision Record (ADR) to document significant technical choices, rationale, trade-offs, and consequences, whether explicitly invoked or when an alignment discussion settles a lasting architectural decision worth preserving.
---

# ADR (Architecture Decision Record)

When I ask you to record or supersede an architectural decision, capture the context, reasoning, evaluated alternatives, and trade-offs behind a technical choice in a short, sharp record that I can read and defend months later.

## How to Approach an ADR

Keep each ADR focused on one architectural decision (like choosing PostgreSQL for the order service, not an entire storage roadmap). If we are making multiple separate decisions, split them into separate ADRs.

Make sure the decision is actually settled between us before writing. Never lock in frameworks, databases, queues, or protocols on your own — if there are still open trade-offs or viable options we haven't weighed together, pause and `/align` first.

Ground the record in our real constraints (latency, operational overhead, team familiarity, business boundaries). State the choice clearly in active voice ("We will use X..."), explain honestly why we rejected the other real alternatives so we don't relitigate the same debate later, and be upfront about the downsides and operational costs alongside the benefits.

## File Placement, Lifecycle, and Format

Save ADRs under `docs/decisions/adr_NNN_<decision_slug>.md` using `snake_case` and a 3-digit sequential number (starting at `001` after checking existing files in `docs/decisions/`). Tell me the target path before creating or updating the file, catalog it in `docs/README.md`, and share a brief summary in chat.

Treat accepted ADRs as history. If we later replace an old decision, don't delete or rewrite the old ADR — write a new one pointing to it with `supersedes`, and mark the old one `Superseded` with `superseded_by`.

Keep the metadata lean and only add optional fields (`supersedes`, `superseded_by`, `parent_intent`) when they actually apply:

```markdown
---
title: "ADR-NNN: [Short Title]"
status: Proposed
date: YYYY-MM-DD
---

# ADR-NNN: [Short Title]

## Context
The problem, constraints, and forces that triggered this decision, written in clear prose.

## Decision
What we chose, in active voice, including where it applies and its boundaries.

## Alternatives Considered
The other realistic options we weighed, what was good about them, and why we passed on them here.

## Consequences
What gets easier, what gets harder or adds operational cost, and any risks we're accepting (plus how we'll keep the codebase aligned, if relevant).
```
