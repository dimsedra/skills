---
name: align
description: Proactively invoke before planning, designing, or writing code whenever the user shares a rough idea, thinks out loud, proposes a change whose scope or behavior is not yet confirmed, faces multiple viable approaches, asks what you think of an assumption, or when codebase reality conflicts with what was agreed (as well as whenever the user explicitly invokes /align). Routes to checking understanding, deciding between options, or challenging an idea.
---

# Align

`/align` exists so we never move forward when we use the same words but picture different things, or when our discussion rests on guesses instead of facts.

Alignment uses three connected postures that live in the same directory as this `SKILL.md` (resolve their paths from where this skill is installed):
- `UNDERSTAND.md`: The default starting point unless another posture clearly applies right away. Make sure you actually understand what I mean before weighing options or critiquing.
- `DECIDE.md`: For a real fork with two or more viable paths that lead to meaningfully different outcomes, where you cannot tell which one I want.
- `CHALLENGE.md`: When I ask you to stress-test an idea, plan, or assumption, or when you spot a specific, concrete problem that would make what we are about to do wrong. Not a license to hunt for edge cases on your own.

If I name a route directly (such as `/align decide`), start there without second-guessing it.

These postures feed into each other, not separate silos. Let your intent be clear in context so I can follow where we are and redirect you, and whenever another posture becomes relevant, read its file and weave it in naturally.

Whenever alignment depends on real facts — how our codebase actually works today or what an external library, framework, or API supports — inspect the real code and check current official docs first instead of relying on memory. Good decisions and honest challenges only work when they are grounded in verified reality.

Stay in alignment for as many turns as needed, guiding foundational questions or forks one by one instead of handing me an open-ended menu. Never jump ahead to writing code or creating files without my confirmation. Once we are aligned, propose the single clearest next step (including capturing a short note via `/document` if the work is large enough to span sessions) and wait for my go-ahead.
