---
name: ship
description: "Use ONLY when the user explicitly invokes /ship or asks to run a task end-to-end. Never trigger on casual 'build' or 'implement' prompts. Aligns upfront, lets the agent build hands-free, runs a peer-to-peer /reviewer check with an isolated subagent, and lands at /proof."
---

# Ship

`/ship` is our end-to-end shipping flow. It separates the decisions that belong to me from the execution and peer-review loop that you and a fresh-eyed reviewer can handle together, so you never guess what I want upfront and I do not have to babysit every step once we agree on the direction.

Never trigger this skill on casual "build" or "implement" prompts. Only run `/ship` when I explicitly invoke it or ask you to take a task end-to-end.

## 1. Align Upfront

Before writing any code, check `docs/README.md` if `docs/` exists so you understand relevant project context instead of guessing.

Match upfront alignment to the actual size of the work instead of forcing paperwork on small tasks. For a small or clear task, align quickly via `/align` (`align/SKILL.md`) if anything is ambiguous or involves a real trade-off, and once we agree and I confirm, go straight into building. For a larger or multi-session task, align via `/align`, and if it is worth preserving across sessions or for the reviewer, capture a short written note in `docs/` via `/document` (`document/SKILL.md`) before starting. Always wait for my confirmation before writing code.

## 2. Build Hands-Free and Call In `/reviewer`

Once we agree on the direction, run the build and peer review hands-free without stopping after every small step for permission. Just keep me briefly in the loop as major pieces land.

Note the base commit before you start, then build, verify, and commit cleanly using whatever engineering approach fits the codebase best. Once the work is built and passing your checks, invoke `/reviewer` (`reviewer/SKILL.md` with `reviewer/CODE-REVIEWER.md`) and hand over the full commit range from that base commit to `HEAD` (not a bare `git diff` on a clean working tree or only `HEAD~1`) cold, like one engineer asking a colleague for an honest take.

Treat the reviewer's feedback as a real peer conversation, not a sign-off gate. Verify concrete claims first, fix real bugs, local bloat, or clear drift, and hold your ground on my behalf when you have a grounded reason to decline (an explicit scope boundary I confirmed, a verified code guarantee, or speculative polish not worth the extra complexity), following the `/ship` flow in `reviewer/SKILL.md`. Whenever you change code or behavior in response to review findings, run one follow-up verification pass with the reviewer (skipping it only if you made no code changes or only a trivial, non-behavioral tweak like a typo), fix any new regression that pass catches, and never argue in circles behind the scenes.

## 3. Know When to Stop and Bring It Back to Me

Stop the hands-free flow immediately and return to `/align` whenever:
- Codebase reality conflicts with our agreed direction, scope, or boundaries.
- Either you or the reviewer uncovers a missing product decision, an ambiguous requirement, a trade-off that belongs to me, or a core architectural flaw that calls for a structural rewrite.

Never invent silent workarounds or make unilateral product calls just to keep moving.

## 4. Land at `/proof`

Once the work is built, verified, and through the peer review, transition directly into `/proof` (`proof/SKILL.md`). Show real verification evidence (test runs, terminal output, or live browser verification for UI), and give me a plain, honest recap of what the reviewer pushed back on, what you changed because of it, what you declined (and why), and any unverified points or open judgment calls left for me.
