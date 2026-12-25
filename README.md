<div align="center">
  <h1>Agent Skills</h1>
  <p>by <a href="https://github.com/dimsedra">dimsedra</a></p>
  <p><strong>A collection of AI coding agent skills that makes your agent a significantly better listener, a more versatile engineer, and a cleaner collaborator in your own codebase.</strong></p>
  <p>
    <a href="https://skills.sh/b/dimsedra/skills">
      <img src="https://skills.sh/b/dimsedra/skills" alt="skills.sh" />
    </a>
  </p>
</div>

You explain an idea, and the agent builds the wrong thing. You ask why something broke, and it hands you a wall of jargon you cannot follow. You ask a simple question, and it is already editing files before you even share the same picture.

Most of the time, the problem is not that the agent cannot code. It is that you and the agent never actually thought through the problem together.

This collection starts from a simple premise: **the discussion is the engineering.** You and the agent hold different roles. The agent operates deep in the codebase, while you hold the high-level picture, direction, and decisions. Every skill here exists to keep alignment, plans, debugging, and verification legible to you, so good software gets designed and shipped through clear conversation.

## How It Works

A skill is not a plugin with special powers. It is plain text loaded into the same stream as your chat, an extension of your prompt. Project documentation works the same way: an extension of your conversation, kept on disk only when the work is worth remembering across sessions.

Because the agent reads a skill and your words in one stream, it mirrors the tone of what it loads. A stiff, form-heavy prompt produces stiff, checkbox replies, while a skill written like a real conversation keeps the agent direct, present, and human. That is why these skills are engineered for natural collaboration: you talk through ideas, trade-offs, and bugs like colleagues across a desk, while testing and verification stay concrete and evidence-based when it is time to prove the work.

The engineering practices here (TDD, ADRs, RFCs, contract-first design) are standard craft. What compounds over time is the collaboration itself: the agent learns how you think and communicate through onboarding and reflection, so every session feels more like working with a partner who already knows your rhythm.

## Think Together

Before writing code, these skills make sure you and the agent share the same mental model.

- [`meet`](./meet/SKILL.md): Runs a short Day 1 introduction to learn how you think, communicate, and make decisions, saving your personal baseline to your global instruction file outside the `/setup` block.
- [`align`](./align/SKILL.md): Meets a rough two-sentence idea before any code is written, playing back understanding (`UNDERSTAND.md`), laying out options (`DECIDE.md`), or stress-testing assumptions (`CHALLENGE.md`).
- [`research`](./research/SKILL.md): Grounds technical choices in your actual dependency versions and official docs instead of stale training data.
- [`debug`](./debug/SKILL.md): Uncovers why the system behaves differently from what we expected using real evidence, sharing the plain cause-and-effect picture before touching any code.
- [`explain`](./explain/SKILL.md): Breaks down code, bugs, or architecture in the way that clicks with how you learn.
- [`learn`](./learn/SKILL.md): Extracts transferable, cross-project mental models into runnable lesson playbooks in `docs/lesson/`.
- [`reflect`](./reflect/SKILL.md): Reviews the full session (reading the local transcript when available) and saves confirmed personal working preferences to your global instruction file and recurring project patterns or gotchas to your project-level `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md`.

## Build and Iterate

Once the picture is clear, execution stays transparent and human-in-the-loop. Small changes go straight from `/align` to `/implement`; larger work uses `/intent` and `/blueprint` so you can follow the logic and catch drift early.

- [`intent`](./intent/SKILL.md): Captures what you want, why, and what to avoid in `docs/intent/` when a feature is too large for chat alone.
- [`blueprint`](./blueprint/SKILL.md): Explains "How" the agent will implement your Intent in plain, logical terms, along with chosen methods, verification checks, and trackable git commits, sanity-checked for Intent fidelity, hallucinations, and scope creep.
- [`implement`](./implement/SKILL.md): Steps through the approved Blueprint or aligned change via `/method`, committing atomically and stopping to `/align` if codebase reality conflicts with the plan.
- [`ship`](./ship/SKILL.md): Explicit end-to-end shipping flow — aligns flexibly upfront by task size, builds via `/implement` and `/method`, runs a peer-to-peer `/audit` check with an isolated subagent, and lands at `/proof`.
- [`method`](./method/SKILL.md): Picks the right engineering discipline for the job (`TDD`, `characterization`, `test-after`, `design by contract`, `integration/e2e`, or browser `visual testing`) and builds in small increments.
- [`proof`](./proof/SKILL.md): Verifies completed work in chat using real terminal output and test runs, owning up plainly to anything missed or untested.
- [`audit`](./audit/SKILL.md): Brings a fresh third-eye subagent check (catching drift, real bugs, and overengineering/bloat) — interactively with you when invoked standalone, or as a peer-to-peer check inside `/blueprint` and `/ship`.
- [`review`](./review/SKILL.md): Applies the same evidence-first walkthrough to incoming pull requests and branch diffs.
- [`pr`](./pr/SKILL.md): Turns branch diffs and commits into a reviewer-ready pull request description that follows the repository's PR templates and conventions.

## Setup and Project Docs

- [`setup`](./setup/SKILL.md): Injects the shared engineering baseline into your `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` via `setup/scripts/inject-rules.mjs` without touching your personal `/reflect` notes.
- [`document`](./document/SKILL.md), [`adr`](./adr/SKILL.md), [`rfc`](./rfc/SKILL.md), [`issue`](./issue/SKILL.md), and [`report`](./report/SKILL.md): Keeps architecture notes, decisions, proposals, issues, and HTML reports organized in `docs/` and indexed in `docs/README.md`.

## Installation

```bash
npx skills add dimsedra/skills
```

Run `/setup` in your agent to add the shared engineering baseline, and run `/reflect` after sessions so the agent keeps learning how you work. To install a single skill, pass `--skill <name>` (for example `npx skills add dimsedra/skills --skill align`).

## Making It Yours

`/setup` gives you the shared engineering rules and role split, but the real multiplier is adding how you personally like to communicate outside the managed `/setup` block in your `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` (how you like concepts explained, your preferred tone and level of detail, and how you explore ideas). Run `/meet` to build your Day 1 baseline through a quick conversation (or write your own section using [`personal/AGENTS.md`](./personal/AGENTS.md) as a reference), then let `/reflect` keep sharpening it from real sessions.

## License

MIT
