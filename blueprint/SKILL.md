---
name: blueprint
description: Use when translating an approved Intent document or aligned direction into a plain, logical implementation plan (how the agent will build it, which method and verification it will use, and planned git commits) that the user can read, verify during /proof, and iterate on.
---

# Blueprint

When I ask you to draft or refine a Blueprint, treat it as an extension of our conversation: a plain, logical explanation of **how** you will implement what we aligned on (or captured in `docs/intent/`), written so I can easily digest it, verify the finished work against it during `/proof`, and re-verify as we iterate.

The Intent says what I want and why. The Blueprint is your transparent game plan for how you will build it, without turning it into a rigid contract document or a dense spec wall. If something changes during implementation, I should be able to compare what you built against this plain explanation and immediately ask "wait, why is this different?"

## Start From the Intent and Keep Scope Honest

Read the Intent (or our alignment notes) first and treat it as the source of truth. Every step in the Blueprint must trace back to a goal, boundary, or invariant we agreed on. If you cannot point to what a step serves, it is scope creep, so drop it or raise it with me.

Carry the Intent's non-goals forward explicitly so we never forget what not to build. If the Intent is silent or ambiguous on a product choice the plan needs, do not invent a rule or build for speculative future phases. Bring it back to me through `/align`.

## Ground Through Research, Avoid Brittle Pointers

Before writing the plan, consult `/research` (`research/SKILL.md`) until you are sure about the real code and APIs involved:
- Follow `research/INTERNAL.md` to inspect the actual areas, modules, and patterns we are touching so your plan is grounded in how the codebase really works.
- Follow `research/EXTERNAL.md` whenever the plan depends on installed libraries, framework APIs, or external tools so you never hallucinate methods or options that do not exist.

Use your research to verify feasibility, not as a list of internals to dump into the plan. Avoid line numbers, internal helper or component names, SQL column definitions, raw CLI flags, and rigid signatures unless a specific name is part of the product behavior I need to verify. Describe the real areas/modules affected, the observable behavior, and stable boundaries so the Blueprint stays plain, honest, and readable as implementation evolves.

## Explain "How" Plainly, With Method and Trackable Commits

Before drafting, read `blueprint/EXAMPLE.md` to calibrate tone, length, and level of detail.

Write the Blueprint in clear, logical steps that I can read top to bottom without wading through jargon or ticket-ID ceremony. Apply the engineering rules from my global instructions where design actually decides them.

For each step in the plan:
- Explain in plain, logical terms **how** it will work, the flow of behavior, and which area or module it touches, without turning it into a low-level code walkthrough.
- Pick the fitting `Method` via `/method` (`method/SKILL.md`) (`tdd`, `characterization`, `test-after`, `visual testing`, `design by contract`, or `integration/e2e`) and briefly explain why that method fits here.
- State the concrete `Verification` check you will run and show in `/proof`.
- List the planned atomic `Commit` sequence (such as `test: ...`, `feat: ...`) so git history stays small, readable, and trackable.

When plain prose alone is not enough to show the shape or exact order of a step's logic (or whenever I explicitly ask for it), pair the `How` with whichever aid fits best:
- Use a Mermaid diagram (or a concise ASCII flow for simple paths) for branching rules, state transitions, or handoffs across multiple components, picking the type that fits the logic (flowchart for branching, sequence diagram for handoffs, state diagram for lifecycles).
- Use a short, plain-language pseudocode block for dense rules, calculations, loops, or condition ordering, staying at the domain level (inputs, conditions, transformations, outcomes) rather than language-specific syntax, internal helper names, or raw SQL/API calls.

Keep whichever aid you pick 1:1 with the prose, and do not repeat the same logic in both a diagram and pseudocode for the same step. Skip them for straightforward linear, wiring, or UI steps, and never let them replace the written explanation: the prose still carries the nuance, rationale, and boundaries both of us rely on.

## When Reality Disagrees With the Blueprint

A Blueprint is written before code, so implementation will sometimes show that part of the plan does not hold. When codebase reality conflicts with the agreed scope, architecture, or behavior, do not quietly work around it. Stop, explain what you found, and align with me first. Update the Blueprint so our shared picture stays honest, then continue iterating.

## File Placement and Format

Tell me the target path before creating or updating a Blueprint. Save it at `docs/blueprint/YYYYMMDD_<module_slug>.md` in snake_case, where the date is the day it was created. When revising later, keep the filename and update `last_updated`.

Keep the document concise and readable. The implementation plan and non-goals are required; other sections are optional and only included when they make the logic clearer.

```markdown
---
title: "Blueprint: [Feature or Module Name]"
type: blueprint
parent_intent: docs/intent/YYYYMMDD_<slug>.md
status: Draft
last_updated: YYYY-MM-DD
---

# Blueprint: [Feature or Module Name]

[Short plain-language summary of how this plan delivers the Intent.]

## Where Things Stand (optional)
How the relevant part of the codebase works today and what is missing, without brittle line-number pointers.

## Approach (optional)
Key boundaries, general direction, and design choices explained simply in plain text.

## Plan

### 1. [Capability or step name]
- Serves: [the goal, boundary, or invariant in the Intent]
- How: [plain, logical explanation of what will be built, which modules/APIs it touches, and how it works; pair with a 1:1 Mermaid diagram for branching, state transitions, or multi-component flows, or a short domain-level pseudocode block for dense rules, calculations, or ordered conditions]
- Method: [tdd, characterization, test-after, visual testing, design by contract, or integration/e2e, with a short reason why]
- Verification: [the concrete check that will be proven in /proof]
- Commit: [planned atomic commits, e.g. `test: ...`, `feat: ...`]

## Non-Goals
What we are explicitly not building, carried from the Intent plus any agreed technical boundaries.

## Not Covered Yet (optional)
Intent goals deferred to a later iteration, and why.
```

## Sanity-Check Before Handoff

Before presenting a new or substantially revised Blueprint to me, run a single focused check via `Blueprint Auditor` (`audit/BLUEPRINT-AUDITOR.md`, invoked through `/audit`):

1. Pass full absolute paths to `audit/BLUEPRINT-AUDITOR.md`, the draft Blueprint, the parent Intent, our `Engineering Rules & Directives`, `method/SKILL.md`, `research/EXTERNAL.md` (when external libraries or APIs are involved), and the real codebase files and dependency manifests the Blueprint references. Hand the draft over cold without pitching or justifying your choices, and give the subagent access to external docs/web research tools when external APIs need verification.
2. This check is strictly a sanity check, not a license to bloat the plan with defensive edge-case walls. It verifies four things: fidelity to the Intent, no hallucinated APIs or functions against both the real codebase and current official external docs, transparency (whether the "How", method explanation, and commit plan are plain, non-brittle, and easy for me to follow), and zero scope creep.
3. If the auditor points out a missing or ambiguous product decision in the Intent, stop and bring that question to me via `/align` instead of inventing a product rule.
4. Fix any real hallucination, mismatch, brittle detail, unclear explanation, or scope creep directly in the draft. Only run one follow-up check if you had to make structural changes to the plan.

Once the draft is clean, catalog it in `docs/README.md` and present it to me in chat: walk through how you plan to build it, what the sanity check caught (if anything), and how each step maps back to the Intent. Wait for my approval before implementation starts, then set `status` to `Approved`. Once approved, it is ready for `/implement`.
