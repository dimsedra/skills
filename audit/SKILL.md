---
name: audit
description: "Use when sanity-checking a draft Blueprint before user handoff (during /blueprint), running /audit on completed work, or when the user asks for a fresh-eyed third-party check of a diff via an isolated subagent to discuss and prioritize findings together. (For conversational PR walkthroughs, use review instead.)"
---

# Audit

When you audit a draft Blueprint or a code diff, never review your own work directly in our main conversation thread. Because we have been working together in this session, you already carry context bias. Always delegate the check to an isolated subagent so the plan or code is inspected with fresh, objective eyes.

`/audit` is not a rigid state machine or an automated self-healing loop. Its job is to bring a fresh third-eye perspective back to our conversation so we can discuss the findings, prioritize them together, and decide how to iterate.

This skill covers two checks:
1. **Blueprint Sanity Check (`BLUEPRINT-AUDITOR.md`):** Runs before presenting a new or revised Blueprint in `/blueprint` to catch Intent drift, hallucinated APIs or functions against real code, unclear explanations of "How"/method/commits, and scope creep without inflating the plan.
2. **Code Diff Audit (`CODE-AUDITOR.md`):** Runs on demand (via `/audit` or when I ask for a fresh-eyed check after `/implement` or `/proof`) to inspect the diff in one focused pass for plan fidelity, logic bugs and data integrity, security, concurrency and scaling risks, and bloated or overengineered code.

## Preparing Context for the Subagent

A subagent starts blind to our session history and does not know where your skills are installed on disk. Never pass relative skill paths like `audit/CODE-AUDITOR.md`, and never paraphrase the auditor instructions instead of having the subagent read the file.

Before spawning the subagent, resolve the exact full paths on disk and pass:
1. The full absolute path to the instruction file (`BLUEPRINT-AUDITOR.md` or `CODE-AUDITOR.md`), telling the subagent to read it first.
2. For **Code Diff Audits**, the exact `git diff` command or commit range and full absolute paths to the modified files. For **Blueprint Audits**, the full absolute paths to the existing codebase files (and relevant dependency manifests) the Blueprint references, plus `method/SKILL.md` and `research/EXTERNAL.md` (making sure the subagent has external docs or web research access when external APIs or libraries need verification).
3. The full absolute paths to any relevant Intent, Blueprint, ADR, or brand design files in `docs/`.
4. The full absolute path to our `Engineering Rules & Directives`.

Remind the subagent to stay strictly within those assigned files.

## Running a Blueprint Sanity Check

1. Spawn `Blueprint Auditor` (`BLUEPRINT-AUDITOR.md`) against the draft Blueprint on disk.
2. If it flags an `INTENT_GAP`, stop and bring that question to me via `/align` instead of guessing.
3. If it returns `NEEDS REVISION` with concrete hallucinations, Intent mismatches, unclear explanations, or scope creep, fix those in the draft. Only run one follow-up check if you had to make structural changes, then present the Blueprint to me.

## Running a Code Diff Audit (Interactive Iteration)

First, confirm which branch, commit range, or diff I want audited if it is not already obvious.

1. Spawn one isolated `Code Auditor` (`CODE-AUDITOR.md`) against the diff. If I explicitly ask to focus on one narrow angle (such as security or simplicity), include that focus in the prompt.
2. Do not silently start fixing findings on your own, do not loop back and forth with the auditor behind the scenes, and never blindly accept or parrot what the auditor says. Evaluate every finding against our `Engineering Rules & Directives`, my preferences, and our session context, then bring the report back to me in plain, everyday language with your own clear stance on each item: what the auditor flagged, whether you agree or push back (and why), and your recommended priority.
3. Discuss and decide together: we choose which items to fix now, which ones to simplify or cut, which ones to reject, which ones to defer as an issue (`/issue`), and which ones to intentionally leave as-is.
4. Only after we agree on what to act on, apply those chosen changes cleanly via `/implement` and verify them via `/proof`.
