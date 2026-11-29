---
name: method
description: "Use when invoking /method, naming a method directly (e.g. 'fix this using TDD'), building or fixing something directly without a Blueprint, choosing an implementation method during /blueprint planning, or executing a Blueprint step. Routes to TDD, characterization, test-after, design by contract, integration/e2e, or visual testing."
---

# Method

Naming a method is only useful if you actually follow its discipline when building. Without a clear workflow, `TDD` turns into writing tests and code in one big batch, `test-after` turns into circular tests that only prove the code does what it already does, and refactoring breaks behavior because tests were rewritten alongside the code.

This skill is a router that serves three moments in our workflow:

1. **Direct implementation without a Blueprint:** When I ask you to build, fix, or refactor something directly without an Intent or Blueprint (or when I invoke `/method` or name a method like "fix this using TDD"), pick the route that fits the work, read that route's file, and follow it step by step. If I name a route myself (for example `/method tdd`), take that route without second-guessing it.
2. **During Blueprint planning (`/blueprint`):** Read this file to pick the method that genuinely fits each step, and shape its `Verification` check and atomic `Commit` sequence around how that method works. Never default to `tdd` for every step out of habit.
3. **During Blueprint implementation:** Before you write code or tests for a step, read the route file for that step's `Method` and follow it.

The route files live in the same directory as this `SKILL.md`, so resolve their path from where this skill is installed rather than guessing. Pick the route that matches the work:

TDD (`TDD.md`) is for new behavior where the public interface, inputs, and expected outputs are clear upfront. You start with a failing public-API test (Red), write the minimal code to pass it (Green), and clean up internals while staying green (Refactor).

Characterization (`CHARACTERIZATION.md`) is for refactoring, migrating, or restructuring existing code where external behavior must stay identical. Before touching production code, you write and pass tests that lock down what the code actually does today, and then change the internals while keeping those tests untouched and green.

Test-After (`TEST_AFTER.md`) is for glue code, wiring, or exploratory logic where the module shape and data flow only become clear as you write the implementation. You build the working flow first, then lock it down with public-API tests and verify those tests actually fail when the production logic is broken.

Design by Contract (`DESIGN_BY_CONTRACT.md`) is for system entry boundaries and core domain invariants where untrusted data enters (API payloads, CLI inputs, environment variables, external responses). You parse raw data into strict types or schemas right at the boundary ("Parse, don't validate"), fail fast and loud on violations, and test both valid parsing and explicit rejection of malformed inputs.

Integration / E2E (`INTEGRATION_E2E.md`) is for behavior that crosses module seams or real external input/output boundaries (databases, file systems, network protocols, subprocesses, or full user journeys) where mocking the boundary would hide the real bugs. You exercise the real wired components and assert on actual persisted state, responses, or output.

Visual Testing (`VISUAL_TESTING.md`) is for front-end UI, layout, styling, and interactive component states. You never write unit tests for UI rendering or layout; instead, you build against `docs/design/brand.md` and use a real browser (inline for quick UI fixes, or via an isolated Visual QA subagent for larger work and Blueprint steps) to walk through the user flows with screenshots at every step across mobile and desktop viewports, using the live rendered pixels not just as a handoff check, but as an active feedback loop to critique, refine, and polish UI/UX, visual craft, and brand adherence.

If a single step genuinely needs two methods working together (for example `design by contract` at the entry parser and `integration/e2e` for the database write), either split it into two focused steps in the Blueprint or name the primary method and read both route files before building.

If you start implementing a step and codebase reality shows a different testing method fits better (for example, exploratory wiring fits `test-after` better than `tdd`), adjust sensibly without faking the discipline and note the change plainly in `/proof`. Only pause to `/align` when the change affects product behavior, scope, or architecture.
