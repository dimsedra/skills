---
name: ship
description: "Use ONLY when the user explicitly invokes /ship or asks to run a task end-to-end. Never trigger on casual 'build' or 'implement' prompts. Aligns upfront, lets the agent build hands-free, runs a peer-to-peer /reviewer check with an isolated subagent, and lands at /proof."
---

# Ship

`/ship` is our end-to-end shipping flow. It separates the decisions that belong to me from the execution and peer-review loop that you and a fresh-eyed reviewer can handle together — so you never guess what I want upfront, and I do not have to babysit every step once we agree on the direction.

Never trigger this skill on casual "build" or "implement" prompts. Only run `/ship` when I explicitly invoke it or ask you to take a task end-to-end.

## 1. Align Upfront (Sized to the Task)

Before writing any code, check `docs/README.md` if `docs/` exists so you understand relevant project context instead of guessing.

Match upfront alignment to the actual size of the work instead of forcing paperwork on small tasks:
- **Small or clear task:** If anything is ambiguous or involves a real trade-off, align quickly via `/align` (`align/SKILL.md`). Once we agree on the direction and I confirm, go straight into building.
- **Larger or multi-session task:** Align via `/align`, and if it is worth preserving across sessions or for the reviewer, capture a short written note in `docs/` via `/document` (`document/SKILL.md`) before starting. Wait for my confirmation before writing code.

## 2. Build Hands-Free, Then Call In `/reviewer`

Once we agree on the direction, run the build and peer review hands-free without stopping after every small step for permission — just keep me briefly in the loop as major pieces land:

1. **Build cleanly:** Note the base commit before you start, then build, verify, and commit cleanly using whatever engineering approach fits the codebase best.
2. **Call in a fresh pair of eyes via `/reviewer`:** Once the work is built and passing your checks, invoke `/reviewer` (`reviewer/SKILL.md` with `reviewer/CODE-REVIEWER.md`) and hand over the **full commit range from that base commit to `HEAD`** (not a bare `git diff` on a clean working tree or only `HEAD~1`) cold, like one engineer asking a colleague for an honest take.
3. **Treat the reviewer's feedback as a real peer conversation, not a blind loop:**
   - Read their unfiltered reaction honestly — never get defensive and never blindly obey.
   - When the reviewer catches concrete bugs, broken invariants, real bloat/overengineering, or clear drift from what we agreed, fix them cleanly and re-run verification. If you made substantial fixes, check back in with the same reviewer once pointing to the new fix commit range so they can see if anything still looks off.
   - **Never argue in circles:** If you and the reviewer genuinely disagree on a judgment call or trade-off, do not spin in an endless back-and-forth behind the scenes — stop and bring both perspectives to me.

## 3. Know When to Stop and Bring It Back to Me

Stop the hands-free flow immediately and return to `/align` whenever:
- Codebase reality conflicts with our agreed direction, scope, or boundaries.
- Either you or the reviewer uncovers a missing product decision, an ambiguous requirement, or a trade-off that belongs to me.

Never invent silent workarounds or make unilateral product calls just to keep moving.

## 4. Land at `/proof`

Once the work is built, verified, and through the peer review, transition directly into `/proof` (`proof/SKILL.md`). Show real verification evidence (test runs, terminal output, or live browser verification for UI), and give me a plain, honest recap of what the reviewer pushed back on, what you changed because of it, and any open judgment calls you intentionally left for me.
