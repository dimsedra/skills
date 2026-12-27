# Reflect Skill

Builds your personal and project collaboration baseline from real completed sessions — not Day-1 guesswork. Reads the full local session log when available, walks through what worked and where friction showed up, and saves confirmed takeaways cleanly into your global or project-level `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md`.

## Install

```bash
npx skills add dimsedra/skills --skill reflect
```

## Features

- **Real Signal Over Upfront Guessing**: Captures working preferences, boundaries, and repo gotchas from concrete moments in completed sessions instead of abstract onboarding forms.
- **Full-Session Grounding**: Reads the harness's local session transcript when available so earlier corrections and turning points survive compaction, and tells you plainly if it falls back to the remaining context window.
- **Chronological Walk-Through First**: Reviews the actual story of the session like two teammates looking back before proposing takeaways.
- **Clean Global vs. Project Routing**: Keeps personal role and collaboration context in your global instruction file, recurring repo gotchas in your project instruction file, and project documentation in `docs/` via `/document`.
- **Approved Edits Only**: Drafts exact changes in chat grouped by target file and waits for your go-ahead before editing anything.

## Usage

Run `/reflect` after finishing a task or wrapping up a session:

```text
/reflect
```
