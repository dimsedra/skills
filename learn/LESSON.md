# Learn: Saving the Lesson (`docs/lesson/<topic_slug>/<topic_slug>.md`)

Read and use this file **only at the end of a lesson** when I ask or agree to save it. Never create `<topic_slug>.md` upfront or at the same time as an example script, because the note must capture how our actual learning conversation unfolded.

## Ground It in How Our Session Actually Went

Never write `<topic_slug>.md` as a generic textbook article or an idealized lecture. Reflect what actually happened in our conversation:
- Use the exact mental model, framing, and cause-and-effect path that made the concept click for me.
- Record the real questions I asked, where I hesitated or got stuck, and the explanation or script output that cleared it up.
- If we wrote and tweaked a runnable script in `docs/lesson/<topic_slug>/`, anchor the walkthrough in what we actually ran and observed together.

## File Placement

Tell me the target path before creating or updating the file. Save it at `docs/lesson/<topic_slug>/<topic_slug>.md` (in `snake_case`) alongside any runnable example script(s) we built in that folder, and catalog it in `docs/README.md`.

## Shape of `<topic_slug>.md`

Keep the note clean and split into two parts: one for me to revisit on my own, and one as your own notes for when you re-teach this to me in a later thread (remember: in later threads, you are still the same teammate working with me, not "a future agent").

```markdown
---
title: "Lesson: [Concept or Pattern Name]"
type: lesson
topic: <topic_slug>
scripts:
  - docs/lesson/<topic_slug>/<script_name>.<ext>
last_updated: YYYY-MM-DD
---

# Lesson: [Concept or Pattern Name]

## Part 1: For You (The Concept & Mental Model)

Write this in my preferred style, reflecting the exact framing and cause-and-effect explanation that made it click so I can read it cold months later:
- The core idea and how it actually works (plus the origin if it started from a real bug or feature in our repo).
- Trade-offs, when not to use it, and how to spot the same pattern or failure mode in other projects.
- How to run and read our example script(s), if we built any.

---

## Part 2: Notes for Re-Teaching This Later

Write concise notes to yourself for when I ask you to revisit this lesson in a later thread:
- What framing, pacing, and mental model clicked — and the specific questions or stuck points that came up.
- How to walk through the lesson and companion script(s) (which lines to highlight and what output or tweak drove the point home).
- One practical scenario question to check that the intuition still holds.
```
