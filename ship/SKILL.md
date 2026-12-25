---
name: ship
description: "Use ONLY when the user explicitly invokes /ship or asks to run a task end-to-end. Never trigger on casual 'build' or 'implement' prompts. Aligns upfront (flexibly by task size), executes via /implement and /method, runs a peer-to-peer /audit check with an isolated subagent, and lands at /proof."
---

# Ship

`/ship` is our end-to-end shipping flow. It separates the product decisions that belong to me from the execution and peer-review loop that you and a fresh-eyed subagent can handle together — so you never guess what I want upfront, and I do not have to babysit every commit once we agree on the direction.

Never trigger this skill on casual "build" or "implement" prompts. Only run `/ship` when I explicitly invoke it or ask you to take a task end-to-end.

## 1. Align Upfront (Sized to the Task)

Before writing any code, check that our `Engineering Rules & Directives` are set up in `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` (run `/setup` if missing), and check `docs/README.md` if `docs/` exists.

Match the upfront alignment to the actual size of the work instead of forcing paperwork on small tasks:
- **Small or clear task:** If anything is ambiguous, align quickly with me via `/align` (`align/SKILL.md`). Once we agree on the direction and I confirm, go straight into shipping — no need to create Intent or Blueprint files.
- **Larger or multi-step task:** Align via `/align`, capture `/intent` (`intent/SKILL.md`) and `/blueprint` (`blueprint/SKILL.md`) (plus `docs/design/brand.md` via `method/VISUAL_TESTING.md` if UI is involved), and wait for my approval before building. If an approved Intent and Blueprint already exist on disk, start straight from them.

## 2. Build End-to-End, Then Run a Peer-to-Peer Audit

Once we have an agreed direction (or approved Blueprint), run the build and peer check hands-free without stopping after every small step for permission — just keep me briefly in the loop as major pieces land:

1. **Build in verified, atomic increments:** Note the base commit before you start, then follow `/implement` (`implement/SKILL.md`) and `/method` (`method/SKILL.md`) to build, test, and commit cleanly in small increments.
2. **Pull in a fresh pair of eyes via `/audit`:** Once the work is built and passing its checks, invoke `/audit` (`audit/SKILL.md` with `audit/CODE-AUDITOR.md`) and hand over the **full commit range from that base commit to `HEAD`** (not a bare `git diff` on a clean working tree or only `HEAD~1`) cold, like one engineer asking a colleague for an honest take.
3. **Treat the auditor's feedback as a real peer conversation, not a blind loop:**
   - Read their unfiltered reaction honestly — never get defensive and never blindly obey.
   - When the auditor catches concrete bugs, broken invariants, real overengineering/bloat, or clear drift from what we agreed, fix them cleanly, re-run verification, and commit atomically. If you made substantial fixes, follow up with the same auditor once pointing to the new fix commit range so they can see if anything still looks off.
   - **Never argue in circles:** If you and the auditor genuinely disagree on a judgment call or trade-off, do not spin in an endless back-and-forth behind the scenes — stop and bring both perspectives to me.

## 3. Know When to Stop and Bring It Back to Me

Stop the hands-free flow immediately and return to `/align` whenever:
- Codebase reality conflicts with our agreed direction, Blueprint, or non-goals.
- Either you or the auditor uncovers a missing product decision, an ambiguous requirement, or a trade-off that belongs to me as the product owner.

Never invent silent workarounds or make unilateral product calls just to keep moving.

## 4. Land at `/proof`

Once the work is built, verified, and through the peer check, transition directly into `/proof` (`proof/SKILL.md`). Show real verification evidence (test runs, terminal output, browser screenshots for UI), and give me a plain, honest recap of what the auditor pushed back on, what you changed because of it, and any open judgment calls you intentionally left for me.
