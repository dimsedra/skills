# Ship Skill

End-to-end shipping flow built on peer collaboration: flexible upfront alignment with you, hands-free execution via `/implement` and `/method`, a peer-to-peer `/audit` check with an isolated subagent, and concrete verification at `/proof`.

## Install

```bash
npx skills add dimsedra/skills --skill ship
```

## Structure

```text
ship/
├── SKILL.md   # End-to-end alignment, build, peer-audit, and proof flow
└── README.md
```

## Purpose

- **Flexible Upfront Alignment**: Small, clear tasks align quickly in chat and go straight to building; larger tasks go through `/intent` and `/blueprint` first.
- **Peer-to-Peer Execution & Audit**: Builds in small, verified atomic commits, then brings in a fresh-eyed `/audit` subagent to catch real bugs, drift, or bloat like two engineers reviewing work together — without turning into a rigid compliance loop.
- **Product-Owner Circuit Breaker**: Stops immediately for `/align` whenever codebase reality conflicts with the plan or a product trade-off surfaces.
- **Evidence-Based Landing**: Finishes at `/proof` with real verification output plus an honest recap of what the peer audit caught and resolved.

## Usage

Invoke explicitly when you want the agent to take a task end-to-end:

```text
/ship
```
