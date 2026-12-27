<div align="center">
  <h1>Agent Skills</h1>
  <p>by <a href="https://github.com/dimsedra">dimsedra</a></p>
  <p><strong>A minimal set of AI coding agent skills built around genuine peer collaboration, between you and your agent and between agents working together.</strong></p>
  <p>
    <a href="https://skills.sh/b/dimsedra/skills">
      <img src="https://skills.sh/b/dimsedra/skills" alt="skills.sh" />
    </a>
  </p>
</div>

Frontier models can already write good code. What stays hard is what lives **between you and the agent**, and **between agents**:

- You share a rough idea, and the agent ships immaculate code for the wrong product.
- An agent reviews its own diff in the same thread and rationalizes its own hacks, or spins up a subagent that replies with a stiff, diplomatic severity table.
- The agent says "done!" without actually proving the behavior works (or checking the real UI in a browser).
- Every new thread forgets how you work together and repeats the same friction.

These skills leave the model's inner coding loop alone: no rigid testing ceremonies, no pre-approved commit scripts, no mandatory setup gates. They focus strictly on the collaboration boundaries so you can ship reliable code fast while keeping the steering wheel in your hands.

## How It Works

A skill is plain text loaded into the same stream as your chat. Because the agent mirrors the tone of what it loads, stiff form-heavy prompts produce stiff checkbox replies, while skills written like real engineering conversations keep interactions direct, candid, and peer-like:

- **User ↔ Agent:** Align before building, prove results with real evidence after building, and let working style evolve from real completed sessions rather than upfront guesswork.
- **Agent ↔ Agent:** Call in a fresh isolated reviewer cold, briefed neutrally without pitching, replying straight person-to-person instead of filling out compliance templates.

Every skill stands on its own: no setup scripts, no managed instruction blocks, no Day-1 questionnaires.

## The Skills

- [`align`](./align/SKILL.md): Calibrates understanding before any code is written, playing back what you mean (`UNDERSTAND.md`), laying out real forks (`DECIDE.md`), or stress-testing assumptions (`CHALLENGE.md`).
- [`ship`](./ship/SKILL.md): Explicit end-to-end shipping flow. Aligns upfront by task size, lets the agent build hands-free without babysitting, calls in a fresh `/reviewer` peer check, and lands at `/proof` (stopping immediately to `/align` if codebase reality conflicts with agreed direction).
- [`reviewer`](./reviewer/SKILL.md): Brings in a fresh pair of eyes via an isolated subagent to review any work cold (code diffs with `CODE-REVIEWER.md`, or plans, docs, designs, and other artifacts) and push back unfiltered on drift, real flaws, and bloat, either interactively with you or peer-to-peer inside `/ship`.
- [`proof`](./proof/SKILL.md): Verifies completed work in conversation with real evidence (test runs, terminal output, or live browser checks for UI), owning up plainly to anything missed or untested.
- [`document`](./document/SKILL.md): Lightweight hygiene for keeping project documentation in `docs/` clean, traceable (`YYYYMMDD_<slug>.md` in `snake_case`), indexed in `docs/README.md`, and respectful of git tracking, without rigid document bureaucracies.
- [`reflect`](./reflect/SKILL.md): Reviews a real completed session from start to finish (reading the local transcript when available) and saves concrete personal collaboration notes and recurring repo gotchas into your `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md`.

## Installation

```bash
npx skills add dimsedra/skills
```

Or install a single skill standalone:

```bash
npx skills add dimsedra/skills --skill align
```

## Making It Yours

Skip upfront rulebooks. Just start working with your agent, then run `/reflect` once you finish a real task. Concrete moments of rhythm and friction from actual work produce a far sharper `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` than guessing preferences on Day 1. (You can still browse [`personal/AGENTS.md`](./personal/AGENTS.md) if you want an example of what a matured personal file looks like.)

## License

MIT
