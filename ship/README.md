# Ship Skill

End-to-end shipping flow built around peer collaboration: align upfront without ceremony, let the agent build hands-free, pull in a fresh `/reviewer` subagent for candid peer feedback, and land at `/proof` with real evidence.

## Install

```bash
npx skills add dimsedra/skills --skill ship
```

## Structure

```text
ship/
├── SKILL.md   # End-to-end alignment, build, peer-review, and proof flow
└── README.md
```

## Purpose

- **Sized Upfront Alignment**: Small tasks align quickly in chat; larger or multi-session tasks can capture a short note via `/document` so neither you nor the reviewer drifts.
- **Hands-Free Build, Non-Disruptive**: Once aligned, lets the agent execute cleanly without micromanaging its coding loop, keeping you briefly in the loop as major pieces land.
- **Peer-to-Peer `/reviewer` Check**: Brings in a fresh isolated `Code Reviewer` on the full commit range to catch drift, real bugs, and bloat — escalating genuine judgment calls back to you instead of arguing in circles.
- **Evidence-Based Landing**: Finishes at `/proof` with real verification output plus an honest recap of what the reviewer pushed back on and what changed.

## Usage

Invoke explicitly when you want the agent to take a task end-to-end:

```text
/ship
```
