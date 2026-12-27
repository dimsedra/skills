# Reviewer Skill

Calls in a fresh pair of eyes via an isolated subagent to review any work cold (code diffs, plans, docs, architecture, designs, or writing) without main-thread context bias, giving person-to-person colleague feedback rather than a bureaucratic checklist or compliance report.

## Install

```bash
npx skills add dimsedra/skills --skill reviewer
```

## Structure

```text
reviewer/
├── SKILL.md           # Universal fresh-reviewer flow & feedback handling
├── CODE-REVIEWER.md   # Dedicated persona for single-pass cold code diff review
└── README.md
```

## Purpose

- **Fresh Pair of Eyes on Anything**: Delegates review to an isolated subagent reading the work cold so findings are not softened by same-thread confirmation bias, whether it is code, a plan, a doc, or a design.
- **Person-to-Person Pushback**: Briefed neutrally like pinging a colleague, replying in natural unfiltered prose instead of severity tables or form templates.
- **Dedicated Personas When Helpful**: Ships with `CODE-REVIEWER.md` for code diffs (with room for more specialist personas later), while working cleanly out of the box for any other kind of review without needing a dedicated persona file.

## Usage

Call standalone on any diff, plan, doc, or artifact, let the agent invoke it proactively whenever a fresh pair of eyes helps, or let `/ship` run it automatically on code diffs before landing:

```text
/reviewer
```
