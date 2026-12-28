---
name: reviewer
description: "Use whenever a fresh pair of eyes via an isolated subagent would help review work cold (code diffs, plans, docs, architecture, designs, or writing) without main-thread context bias: proactively on your own initiative whenever it is beneficial, standalone when the user invokes /reviewer, or as a peer-to-peer check inside /ship."
---

# Reviewer

Never review your own work in our main conversation thread. Because we have been working together in this session, you already carry context bias and sunk-cost blind spots. Always delegate the review to an isolated subagent so the work is read cold by a fresh pair of eyes.

`/reviewer` works for anything that benefits from a cold outside take: code diffs, plans, architecture notes, documents, designs, or writing. Do not wait for me to ask you to run it. Whenever you think a fresh pair of eyes would help catch blind spots on non-trivial work, a tricky plan, or anything you are unsure about, invoke `/reviewer` proactively on your own initiative. The goal is always to bring an honest, unfiltered peer reaction into the work so we catch what actually matters.

## Personas

Dedicated persona files live in the same directory as this `SKILL.md` (resolve their full paths from where this skill is installed). Right now we have `CODE-REVIEWER.md`, a pragmatic, skeptical senior engineer who reads a code diff cold in one focused pass looking for drift from what was agreed, real runtime bugs, and unnecessary complexity or bloat. When a dedicated persona fits the work, pass its exact resolved absolute path on disk and tell the subagent to read it first instead of paraphrasing it.

When no dedicated persona exists for what we are reviewing (a plan, doc, design, proposal, prompt, or anything else), still use `/reviewer` normally. Cast the subagent as a pragmatic, skeptical peer suited to that kind of work and apply the same briefing and talk-back approach below directly in your prompt.

## How to Call In the Reviewer

Ask the reviewer the way you would ping a colleague for a fresh pair of eyes, not like a robotic dispatch ticket. Briefly state the agreed goal plus any explicit constraints or non-goals I confirmed (not a post-hoc summary of what you ended up building), and skip implementation walkthroughs, pitches, or defenses so they read it cold. Only add a narrow focus angle if I explicitly asked for one (such as security, clarity, or simplicity).

Make clear they are talking directly back to you (the main agent, not me) in natural, unfiltered prose, not filling out a compliance form. Never ask for severity buckets (`High / Medium / Low`), status tags, or structured tables. Tell them to verify concrete claims or assumptions in the work against the actual code or referenced sources rather than reviewing in a vacuum (flagging anything they could not verify), to push back straight if something is broken, drifted, or bloated, and if it looks clean, to say so plainly (briefly noting what they checked) and stop instead of manufacturing nitpicks. Whenever you go back to a reviewer for a follow-up check (especially one cast dynamically without a persona file), remind them to focus strictly on whether the chosen fixes hold up without new regressions or bloat, respect points you explicitly declined, and skip hunting for fresh polish.

A subagent starts blind to our session history and does not know where skills are installed on disk, so never pass relative skill paths like `reviewer/CODE-REVIEWER.md`. Give bounded, exact full paths on disk and remind them to stay within those assigned targets (plus immediate callers, imports, or the specific files a plan or doc claims to modify or depend on when needed to verify a contract or assumption):
1. The full absolute path to the persona file (if using one, such as `CODE-REVIEWER.md`), telling them to read it first.
2. The exact target to review: for code, the `git diff` command or commit range and full absolute paths to the modified files; for non-code work, the full absolute paths to the files or artifacts being reviewed (or the exact text if it only lives in chat).
3. The full absolute paths to any relevant `docs/` notes or reference context for this work, if any exist.
4. The full absolute paths to my global or project `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` if present, for my engineering standards and repo-specific gotchas (not as who they are talking to).

## Running a Review

First, if I invoked `/reviewer` directly and the target is not already obvious, confirm what I want reviewed (which diff, commit range, doc, plan, or artifact). Then spawn one isolated reviewer against the target, using a matching persona file if one exists (`CODE-REVIEWER.md` for code diffs) or casting a suitable fresh-eyed peer directly otherwise.

Never take a review finding as-is, and never treat the reviewer as a boss whose approval you have to earn. First, verify every concrete claim using whatever real evidence actually proves or disproves it: inspect the code and callers, run tests or a repro in the terminal, or open the live app in a browser for front-end claims. If something genuinely cannot be verified due to access or environment limits, report that plainly to me instead of guessing. Once a finding is confirmed, weigh it honestly on my behalf: fix real bugs, broken invariants, drift from what we agreed, or unnecessary local bloat without defending your own unaligned implementation choices as intentional. Hold your ground and push back or decline when you have a concrete, verifiable reason the cold reviewer lacks: an explicit scope boundary or trade-off I confirmed, a verified guarantee in the surrounding code, or minor speculative polish not worth the extra complexity.

When I call `/reviewer` directly, do not silently start fixing or rewriting things on your own, do not loop back and forth with the reviewer behind the scenes before I see their feedback, and never blindly accept or parrot what they say. Evaluate every point honestly against our session context and what I want, then bring their feedback back to me in plain, everyday language without sanitizing real pushback or getting defensive. Share your own clear stance on where you agree or disagree (and why) and what you recommend tackling first. Once we decide together what to act on, make the chosen changes and verify them locally. If the fixes are substantial (or I ask for a re-check), check back in once with the same reviewer, telling them plainly which points we chose to fix and which we intentionally declined, so they can verify the fixes actually resolve those issues without introducing new bugs or bloat. Fix any concrete regression they catch (or bring any new judgment call back to me), then land at `/proof` with a clear recap.

When `/reviewer` runs peer-to-peer, either proactively on your own initiative during confirmed work or inside `/ship`, apply that same judgment. Fix concrete bugs, local bloat, or clear drift from what we agreed, re-verify, and check back in with the same reviewer at most once if you made substantial fixes (and if that check-in catches a real new bug introduced by your fix, fix and re-verify it before moving on). If you decline a suggestion on grounded terms, do not chase their sign-off; just include what you declined and why in your recap at `/proof`. Stop and bring it back to me via `/align` whenever the reviewer challenges the core architecture or urges a structural rewrite, or surfaces a genuine product trade-off, missing decision, or unresolved disagreement.
