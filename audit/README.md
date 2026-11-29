# Audit Skill

Fresh-eyed third-party check using an isolated subagent to eliminate session bias and drive human-in-the-loop iteration, rather than running an automated state machine.

## Install

```bash
npx skills add dimsedra/skills --skill audit
```

## Structure

```text
audit/
├── SKILL.md               # Interactive audit workflow & subagent dispatching
├── BLUEPRINT-AUDITOR.md   # Focused pre-handoff Blueprint sanity check
├── CODE-AUDITOR.md        # Single-pass fresh-eyed Code Diff diagnostic
└── README.md
```

## Purpose

- **Fresh-Eyed Subagent Isolation**: Delegates review to an isolated subagent with bounded file reading so findings are not clouded by main-thread confirmation bias.
- **Focused Blueprint Sanity Check**: Catches Intent drift, API or function hallucinations against real code, unclear explanations of "How"/method/commits, and scope creep without bloating the plan.
- **Single-Pass Code Diagnostic**: Inspects plan fidelity, real bugs or runtime risks, and overengineering/bloat in one pass instead of burning tokens across three sequential blocking gates.
- **Discussion & Prioritization First**: Brings findings back to you in plain language so you and the agent decide together what to fix, simplify, defer, or leave as-is.

## Usage

Run `/audit` after `/implement` or `/proof`, or point it at a specific branch or PR:

```text
/audit
```
