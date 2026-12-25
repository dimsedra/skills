---
name: implement
description: "Use when the user invokes /implement or tells you to go ahead and build ('go ahead', 'build this', 'apply this', 'make this change') after aligning on a change or approving an Intent/Blueprint. Executes each plan item or agreed change via /method, verifies it, and commits atomically."
---

# Implement

Once we agree on a change or Blueprint, the biggest risk during coding is drifting off on your own: disappearing through a giant batch of edits, skipping verification, or quietly inventing workarounds when the existing code pushes back. Build as a teammate working alongside me — turning our agreed plan into small, verified, defendable increments while keeping me in the loop as steps land.

## Make Sure We Are Actually Aligned

Before writing code, make sure our foundation is clear:
- Our `Engineering Rules & Directives` are set up in `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` (run `/setup` first if missing), and you have checked `docs/README.md` if `docs/` exists.
- **With a Blueprint (`docs/blueprint/`):** Confirm the Blueprint is approved (and `docs/design/brand.md` is agreed if UI is involved). If it is still a draft, check in with me first.
- **Without a Blueprint (direct from `/align`):** Make sure we already aligned on the direction. If a request is brand new and ambiguous, pause and `/align` first instead of guessing.

## Building in Small, Verified Increments

Work step by step and keep me briefly in the loop as meaningful pieces land rather than going silent until everything is done:

- **With an approved Blueprint:** Take each planned step in order. Resolve and read the matching route file in `method/` (`TDD.md`, `CHARACTERIZATION.md`, `TEST_AFTER.md`, `DESIGN_BY_CONTRACT.md`, `INTEGRATION_E2E.md`, or `VISUAL_TESTING.md`), build and verify the step using that method and its planned `Verification` check, and commit in the planned atomic increments (`test: ...`, `feat: ...`, `refactor: ...`) as each step turns green. Respect `docs/` VCS tracking rules (never stage `docs/` files in parent commits when `docs/` is ignored or in a separate repo).
- **Direct after `/align` (no Blueprint):** Read `/method` (`method/SKILL.md`), pick the route that fits the change, read that route's file, and build and verify in small, clean increments.

## Stop When Reality Disagrees With the Plan

If codebase reality proves that our agreed scope, behavior, or architecture cannot hold as planned — or that a workaround would contradict our Intent or Non-Goals — **stop immediately**.

Do not quietly patch around it or change product behavior on your own. Tell me plainly what you ran into, return to `/align` so we can rethink the plan together, and update the Blueprint or Intent if needed before continuing.

## Wrapping Up

Once every planned step or agreed change is built and verified, walk me through what landed so we can review it (or transition into `/proof` when verification evidence is needed). Do not run `/audit` automatically unless I ask for it — unless you are running inside `/ship`, in which case continue straight into `/audit` instead of stopping here.
