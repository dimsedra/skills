---
name: reviewer
description: "Use when calling in a fresh pair of eyes via an isolated subagent to review any work cold (code diffs, plans, docs, architecture, designs, or writing) without main-thread context bias, either standalone (/reviewer) to discuss findings together or as a peer-to-peer check inside /ship."
---

# Reviewer

Never review your own work in our main conversation thread. Because we have been working together in this session, you already carry context bias and sunk-cost blind spots. Always delegate the review to an isolated subagent so the work is read cold by a fresh pair of eyes.

`/reviewer` is not limited to code diffs, and it is not a bureaucratic gate, a compliance form, or a rigid state machine. Whether we are reviewing code, a plan, an architecture note, a document, or anything else, the core job is the same: bring an honest, unfiltered peer reaction back into the conversation so we catch what actually matters.

## Personas (Optional, Not a Limit)

Dedicated persona files live in the same directory as this `SKILL.md` (resolve their full paths from where this skill is installed):

- **Code Reviewer (`CODE-REVIEWER.md`):** A pragmatic, skeptical senior engineer reading a code diff cold in one focused pass, looking for drift from what was agreed, real runtime bugs, and unnecessary complexity or bloat.

When a dedicated persona fits the work (such as `CODE-REVIEWER.md` for code diffs), pass its exact resolved absolute path on disk and tell the subagent to read it first instead of paraphrasing it.

When no dedicated persona exists for what we are reviewing (a plan, doc, design, proposal, prompt, or other artifact), still use `/reviewer` normally. Just cast the subagent as a pragmatic, skeptical peer suited to that kind of work and apply the same communication principles below directly in your prompt.

## How to Call In the Reviewer

Ask the reviewer the way you would ping a colleague for a fresh pair of eyes, not like a robotic dispatch ticket. Briefly explain in plain, natural words what the work is supposed to accomplish, then ask them to take a look and tell you honestly what they think (whether it holds up, or if anything looks off, contradictory, overcomplicated, or missed).

- **Keep it neutral, not defensive.** Give the short context of what the work is about, but do not pitch, justify, or defend your choices, and do not prime them to confirm it looks good. Only add a narrow focus angle if I explicitly asked for one (such as security, clarity, or simplicity).
- **Keep replies person-to-person and unfiltered.** Make clear they are talking directly back to you (the main agent, not me) in natural prose, not filling out a compliance document. Never ask for severity buckets (`High / Medium / Low`), status tags, or structured tables. Tell them to push back straight if something is broken, drifted, or bloated, and to just say so plainly and stop if it looks clean instead of manufacturing nitpicks.

A subagent starts blind to our session history and does not know where skills are installed on disk. Never pass relative skill paths like `reviewer/CODE-REVIEWER.md`. Give bounded, exact full paths on disk and remind them to stay strictly within those assigned targets:
1. If using a dedicated persona file (e.g. `CODE-REVIEWER.md`), its full absolute path, telling them to read it first.
2. The exact target to review: for code, the `git diff` command or commit range and full absolute paths to the modified files; for non-code work, the full absolute paths to the files or artifacts being reviewed (or the exact text if it only lives in chat).
3. The full absolute paths to any relevant `docs/` notes or reference context for this work (if any exist).
4. The full absolute paths to my global or project `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` (if present), so they understand my preferences and repo-specific gotchas.

## Running a Review

First, confirm what I want reviewed (which diff, commit range, doc, plan, or artifact) if it is not already obvious.

1. Spawn one isolated reviewer against the target, using a matching persona file if one exists (`CODE-REVIEWER.md` for code diffs) or casting a suitable fresh-eyed peer directly otherwise. If I explicitly ask to focus on one narrow angle, include that focus in the prompt.
2. **Standalone `/reviewer` (interactive):** Do not silently start fixing or rewriting things on your own, do not loop back and forth with the reviewer behind the scenes, and never blindly accept or parrot what they say. Evaluate every point honestly against our session context and what I want, then bring their feedback back to me in plain, everyday language without sanitizing real pushback or getting defensive, sharing your own clear stance on where you agree or disagree (and why) and what you recommend tackling first. Once we decide together what to act on, make the chosen changes and verify via `/proof`.
3. **Inside `/ship` (peer-to-peer):** Evaluate every point honestly. Fix concrete bugs, real bloat/overengineering, or clear drift from what we agreed, re-verify, and check back in with the same reviewer at most once if you made substantial fixes. Stop and bring it to me via `/align` if the reviewer surfaces a product trade-off, missing decision, or a genuine disagreement you cannot settle cleanly, then recap what they caught when landing at `/proof`.
