# Reviewer Skill

Calls in a fresh pair of eyes via an isolated subagent to eliminate main-thread context bias, giving person-to-person colleague feedback rather than a bureaucratic checklist or compliance report.

## Install

```bash
npx skills add dimsedra/skills --skill reviewer
```

## Structure

```text
reviewer/
├── SKILL.md           # Calling in a fresh reviewer & handling feedback
├── CODE-REVIEWER.md   # Single-pass cold code diff reviewer persona
└── README.md
```

## Purpose

- **Fresh Pair of Eyes**: Delegates review to an isolated subagent reading the diff cold so findings are not softened by same-thread confirmation bias.
- **Person-to-Person Pushback**: Briefed neutrally like pinging a colleague, replying in natural unfiltered prose instead of severity tables or form templates.
- **One Focused Pass**: Catches drift from what was agreed, real reachable bugs, and self-inflicted bloat or overengineering without manufacturing petty nitpicks.
- **Room to Grow**: Structured around named reviewer personas (starting with `CODE-REVIEWER.md`) so additional specialist reviewers can live alongside it later.

## Usage

Call standalone on any branch or diff, or let `/ship` invoke it automatically before landing:

```text
/reviewer
```
