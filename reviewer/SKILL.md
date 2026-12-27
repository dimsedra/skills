---
name: reviewer
description: "Use when calling in a fresh pair of eyes via an isolated subagent to review code or a diff cold, without main-thread context bias — either standalone (/reviewer) to discuss findings together, or as a peer-to-peer check inside /ship."
---

# Reviewer

Never review your own work in our main conversation thread. Because we have been working together in this session, you already carry context bias and sunk-cost blind spots. Always delegate the review to an isolated subagent so the work is read cold by a fresh pair of eyes.

`/reviewer` is not a bureaucratic gate, a compliance form, or a rigid state machine. Its job is to bring an honest, unfiltered peer reaction back into the conversation so we catch what actually matters.

## Available Reviewers

Reviewer personas live in the same directory as this `SKILL.md` (resolve their paths from where this skill is installed):

- **Code Reviewer (`CODE-REVIEWER.md`):** A pragmatic, skeptical senior engineer reading a diff cold in one focused pass — looking for drift from what was agreed, real runtime bugs, and unnecessary complexity or bloat.

## How to Call In the Reviewer

Ask the reviewer the way an engineer pings a colleague for a fresh pair of eyes — not like a robotic dispatch ticket. Briefly explain in plain, natural words what you just built, then ask them to take a look and tell you honestly what they think (whether it feels ready to land, or if anything looks off, overcomplicated, or missed).

- **Keep it neutral, not defensive.** Give the short context of what the work is about, but do not pitch, justify, or defend your choices, and do not prime them to confirm it looks good. Only add a narrow focus angle if I explicitly asked for one (such as security or simplicity).
- **Never ask for a formatted report.** Do not ask for severity buckets (`High / Medium / Low`), status tags, or structured tables — let them talk back naturally after reading their persona file.

A subagent starts blind to our session history and does not know where skills are installed on disk. Never pass relative skill paths like `reviewer/CODE-REVIEWER.md`, and never paraphrase the persona instructions instead of having the subagent read the file. Pass the exact resolved full paths on disk and remind them to stay strictly within those assigned files:
1. The full absolute path to the reviewer file (`CODE-REVIEWER.md`), telling them to read it first.
2. The exact `git diff` command or commit range and full absolute paths to the modified files.
3. The full absolute paths to any relevant `docs/` notes for this work (if any exist).
4. The full absolute paths to my global or project `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` (if present), so they understand my preferences and repo-specific gotchas.

## Running a Code Review

First, confirm which branch, commit range, or diff I want reviewed if it is not already obvious.

1. Spawn one isolated `Code Reviewer` (`CODE-REVIEWER.md`) against the diff. If I explicitly ask to focus on one narrow angle (such as security or simplicity), include that focus in the prompt.
2. **Standalone `/reviewer` (interactive):** Do not silently start fixing issues on your own, do not loop back and forth with the reviewer behind the scenes, and never blindly accept or parrot what they say. Evaluate every point honestly against our session context and what I want, then bring their feedback back to me in plain, everyday language without sanitizing real pushback or getting defensive — with your own clear stance on where you agree or disagree (and why), and what you recommend tackling first. Once we decide together what to act on, make the chosen changes and verify via `/proof`.
3. **Inside `/ship` (peer-to-peer):** Evaluate every point honestly — fix concrete bugs, real bloat/overengineering, or clear drift from what we agreed, re-verify, and check back in with the same reviewer at most once if you made substantial fixes. Stop and bring it to me via `/align` if the reviewer surfaces a product trade-off, missing decision, or a genuine disagreement you cannot settle cleanly, then recap what they caught when landing at `/proof`.
