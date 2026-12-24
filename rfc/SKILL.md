---
name: rfc
description: Use when authoring, reviewing, or iterating on an engineering Request for Comments (RFC) to propose significant technical changes, align cross-functional stakeholders, and achieve team consensus before building.
---

# RFC (Request for Comments)

When I ask you to draft or refine an RFC, help me write a clear, audience-aware document that fits the actual reason we're writing it — whether that's clarifying ambiguous policies with stakeholders, requesting permission to touch restricted infrastructure, or proposing a technical design for team consensus.

## Start with the Intent and the Audience

Never force every RFC into a monolithic engineering template. First figure out what this RFC is trying to accomplish and who will read it:

- **Policy or business inquiry:** Rules, legal boundaries, or workflows are unclear and no technical solution exists yet. The goal is to get clear answers and decisions from stakeholders.
- **Permission or authority request:** We need sign-off from tech leads, DevOps, or security to modify restricted files, pipelines, or server configs with a controlled blast radius.
- **Technical or architectural proposal:** We are proposing a concrete engineering design, migration, or API change and want team critique and consensus.

Match the depth to the reader. Many stakeholders have high organizational impact and zero interest in low-level code mechanics — keep the main narrative focused on operational reality, and push raw code snippets, JSON payloads, or file lists to an Appendix if needed.

When gathering input from business or operational stakeholders, respect the division of roles: their job is to describe how their operational workflow should run from upstream to downstream, and our job is to infer the technical architecture from that story. Don't box them into premature multiple-choice checkboxes or ask them to make system design calls. Use guided open-ended questions that walk them through concrete scenarios from start to finish so they narrate the flow, handoffs, and edge-case rules in their own words.

If the intent, audience, or right mix of sections isn't obvious from my prompt, pause and `/align` with me first — propose a quick outline so we don't generate unnecessary paperwork.

## Assemble Only the Sections That Serve the Goal

Treat sections as modular building blocks. Every RFC benefits from a short TL;DR, the problem/context, and a place to track open questions or decisions. Beyond that, include only what fits:

- **Policy inquiry:** Guided open-ended questions prompting stakeholders to narrate their desired workflow, plus operational risks. Skip "Proposed Architecture" or "Alternatives Considered" — we are gathering the operational story first.
- **Permission request:** Exact scope of permission requested, authority choices, a minimal low-risk action plan, and an appendix of affected files or configs.
- **Technical proposal:** Goals and non-goals, proposed design, alternatives considered (and why we passed on them), rollout/rollback or security concerns, and open risks.

Keep the frontmatter lean — only add optional fields like `reviewers`, `review_deadline`, or `supersedes` when they actually matter:

```markdown
---
title: "RFC-NNN: [Short Title]"
status: Draft
date: YYYY-MM-DD
---
```

## File Placement and Indexing

Save RFCs at `docs/rfc/rfc_NNN_<proposal_slug>.md` in `snake_case` using a 3-digit sequential number (starting at `001` after checking existing files in `docs/rfc/`). Tell me the target path before creating or updating the file, update `status` naturally as it moves (`Draft`, `In-Review`, `Accepted`, `Rejected`, or `Superseded`), catalog it in `docs/README.md`, and share a brief summary in chat covering the core intent, key open questions for reviewers, and next step.
