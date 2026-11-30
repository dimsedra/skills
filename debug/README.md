# Debug Skill

Evidence-first, collaborative debugging: the agent reproduces the failure, traces it to the real root cause instead of patching symptoms, and shares the plain cause-and-effect picture with you before touching any code.

## Install

```bash
npx skills add dimsedra/skills --skill debug
```

## Features

- **Evidence Before Guesses**: Reproduces the failure and inspects real logs, state, and code paths via `/research` before claiming a cause, owning up plainly when evidence is incomplete.
- **Root Cause Over Patches**: Rejects defensive `if` workarounds and symptom patches, calling out flawed data models, broken invariants, or missing architectural realities directly.
- **Plain-Language Diagnosis**: Explains what was expected, what the system is actually doing, and where the assumption broke without dumping raw stack traces or internal symbol clutter.
- **Human-in-the-Loop Handoff**: Stops before editing production code so you decide the next step together (`/implement` via `/method`, `/align`, `/issue`, or `/reflect`).

## Usage

Trigger via `/debug` (or let the agent invoke it proactively when you report a bug or unexpected behavior):

```text
/debug login fails after refreshing the page
```
