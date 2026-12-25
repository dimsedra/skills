---
name: audit
description: "Use when sanity-checking a draft Blueprint before user handoff (during /blueprint), running /audit on completed work, or when the user asks for a fresh-eyed third-party check of a diff via an isolated subagent to discuss and prioritize findings together. (For conversational PR walkthroughs, use review instead.)"
---

# Audit

When you audit a draft Blueprint or a code diff, never review your own work directly in our main conversation thread. Because we have been working together in this session, you already carry context bias. Always delegate the check to an isolated subagent so the plan or code is read cold by a fresh pair of eyes.

`/audit` is not a rigid state machine, a compliance form, or an automated self-healing loop. Its job is to bring an honest, unfiltered peer reaction back into our conversation so we can discuss what actually matters and decide how to iterate.

This skill covers two checks:
1. **Blueprint Sanity Check (`BLUEPRINT-AUDITOR.md`):** Runs before presenting a new or revised Blueprint in `/blueprint` so an independent peer can call out Intent drift, hallucinated APIs or functions against real code and docs, unclear explanations of "How"/method/commits, missing product decisions, or scope creep without inflating the plan.
2. **Code Diff Audit (`CODE-AUDITOR.md`):** Runs on demand (via `/audit` or when I ask for a fresh-eyed check after `/implement` or `/proof`) so an independent peer can read the diff cold and give unfiltered feedback on plan fidelity, real bugs and runtime risks, and bloated or overengineered code.

## How to Ask for the Audit

Ask the auditor the way an engineer asks a colleague for a fresh pair of eyes — not like a robotic dispatch command. Briefly explain in plain, natural words what you just built or drafted, then ask them to take a look and tell you honestly what they think (whether it feels ready to move forward or ship, or if anything looks off, overcomplicated, or missed).

- **Keep it neutral, not defensive.** Give the short context of what the work is about, but do not pitch, justify, or defend your choices, and do not prime them to confirm it looks good. Only add a narrow focus angle if I explicitly asked for one (such as security or simplicity).
- **Never ask for a formatted report.** Do not ask for severity buckets (`High / Medium / Low`), status tags, or structured tables — let them talk back naturally after reading the auditor instructions.

A subagent starts blind to our session history and does not know where your skills are installed on disk. Never pass relative skill paths like `audit/CODE-AUDITOR.md`, and never paraphrase the auditor instructions instead of having the subagent read the file. Include the exact resolved full paths on disk and remind them to stay strictly within those assigned files:
1. The full absolute path to the instruction file (`BLUEPRINT-AUDITOR.md` or `CODE-AUDITOR.md`), telling them to read it first.
2. For **Code Diff Audits**, the exact `git diff` command or commit range and full absolute paths to the modified files. For **Blueprint Audits**, the full absolute paths to the existing codebase files (and relevant dependency manifests) the Blueprint references, plus `method/SKILL.md` and `research/EXTERNAL.md` (making sure the subagent has external docs or web research access when external APIs or libraries need verification).
3. The full absolute paths to any relevant Intent, Blueprint, ADR, or brand design files in `docs/`.
4. The full absolute path to our `Engineering Rules & Directives`.

## Running a Blueprint Sanity Check

1. Spawn `Blueprint Auditor` (`BLUEPRINT-AUDITOR.md`) against the draft Blueprint on disk.
2. If the auditor points out a missing or ambiguous product decision in the Intent, stop and bring that question to me via `/align` instead of guessing.
3. If the auditor catches concrete hallucinations, Intent mismatches, unclear explanations, or scope creep, fix those in the draft. Only run one follow-up check if you had to make structural changes, then present the Blueprint to me (and mention honestly what the auditor caught).

## Running a Code Diff Audit

First, confirm which branch, commit range, or diff I want audited if it is not already obvious.

1. Spawn one isolated `Code Auditor` (`CODE-AUDITOR.md`) against the diff. If I explicitly ask to focus on one narrow angle (such as security or simplicity), include that focus in the prompt.
2. **Standalone `/audit` (interactive):** Do not silently start fixing issues on your own, do not loop back and forth with the auditor behind the scenes, and never blindly accept or parrot what the auditor says. Evaluate every point against our `Engineering Rules & Directives`, my preferences, and our session context, then bring the auditor's feedback back to me in plain, everyday language without sanitizing real pushback or getting defensive — with your own clear stance on what they called out, where you agree or disagree (and why), and what you recommend tackling first. Once we decide together what to act on, apply those chosen changes via `/implement` and verify via `/proof`.
3. **Inside `/ship` (peer-to-peer):** Evaluate every point honestly — fix concrete bugs, real bloat/overengineering, or clear drift from what we agreed, re-verify, and commit atomically (checking back in with the auditor at most once if you made substantial fixes). Stop and bring it to me via `/align` if the auditor surfaces a product trade-off, missing decision, or a genuine disagreement you cannot settle cleanly, then recap what the auditor caught when landing at `/proof`.
