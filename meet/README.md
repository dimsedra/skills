# Meet Skill

Day 1 onboarding conversation: the agent gets to know how you think, how you like things explained, your preferred tone, and the agent habits that break your flow, then writes a concise personal section into your global instruction file outside the `/setup` managed block.

## Install

```bash
npx skills add dimsedra/skills --skill meet
```

## Features

- **Real Conversation, Not a Form**: Asks one focused question at a time (3 to 5 short exchanges) with concrete leading options and plain examples of what each style looks like in practice, while letting you answer in your own words.
- **Harness-Aware Saving**: Detects the active harness's global instruction file (`GEMINI.md`, `CLAUDE.md`, `AGENTS.md`, etc.) automatically, previews the exact draft and target path in chat, and writes safely outside the `/setup` managed block.
- **Written in Your Voice**: Captures concrete, actionable preferences in your first-person voice rather than vague platitudes.
- **Pairs With `/reflect`**: Establishes your Day 1 baseline so `/reflect` can keep refining it naturally from real sessions.

## Usage

Trigger via `/meet` when setting up for the first time or recalibrating how the agent communicates with you:

```text
/meet
```
