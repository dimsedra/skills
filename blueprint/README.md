# Blueprint Skill

Translates an approved Intent document (or aligned direction) into a plain, logical implementation plan, treated as an extension of your conversation: how the agent will build it, which method and verification it will use, and what atomic git commits it plans to make.

## Install

```bash
npx skills add dimsedra/skills --skill blueprint
```

## Features

- **Written to Be Followed**: Explains "How" in plain, logical steps without contract gimmicks or brittle implementation pointers, so you can easily digest, verify during `/proof`, and re-verify as you iterate.
- **Intent-First Traceability**: Every step maps back to a goal or boundary in the Intent, with non-goals carried forward explicitly.
- **Focused Sanity Check**: Runs `Blueprint Auditor` (`audit/BLUEPRINT-AUDITOR.md`) before handoff to catch Intent drift, API or function hallucinations against real code, brittle pointers, unclear explanations, and scope creep without inflating the plan.
- **Pragmatic Method & Verification**: Consults `/method` to pick and explain the approach (`TDD`, `characterization`, `test-after`, `visual testing`, `design by contract`, `integration/e2e`) and pairs it with a concrete `/proof` check.
- **Trackable Atomic Commits**: Plans small, incremental git commits (`test: ...`, `feat: ...`) so changes stay easy to review and iterate on.
- **Serves Iteration**: When codebase reality conflicts with the agreed scope or architecture, the agent stops, aligns with you, and updates the Blueprint instead of silently working around it.

## Usage

Trigger via `/blueprint` with a feature or module name:

```text
/blueprint Narrative Synthesis Engine
```
