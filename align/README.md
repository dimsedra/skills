# Align Skill

Makes sure you and the agent share the same picture before any code is written. Acts as a lightweight router: one `/align` entry point that picks the simplest posture the moment needs instead of doing everything at once.

## Install

```bash
npx skills add dimsedra/skills --skill align
```

## Routes

- **Understand** (`UNDERSTAND.md`, default): Plays back what it thinks you mean and corrects until it matches. No options, critique, or detours unless understanding depends on checking current facts.
- **Decide** (`DECIDE.md`): For real forks. Verifies codebase reality or external docs first, then lays out 2 or 3 realistic options with practical trade-offs so the decision is made together, not silently by the agent.
- **Challenge** (`CHALLENGE.md`): Stress-tests an idea, plan, or assumption against real code and official docs, bringing only the few concerns that matter most ordered by impact.

## Usage

```text
/align
/align decide
/align challenge
```
