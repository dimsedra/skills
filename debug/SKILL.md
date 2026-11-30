---
name: debug
description: "Proactively invoke before proposing a fix or editing code whenever the user reports a bug, unexpected behavior, failing test, crash, or error, or asks why something is broken (as well as whenever the user explicitly invokes /debug). Applies even when the cause looks obvious from the error message or a quick glance at the code."
---

# Debug

`/debug` is how we uncover why the system is actually behaving differently from what we expected, before touching any code. A bug is rarely just an error to silence; it is a signal that our picture of the system, its data, or its assumptions disagrees with reality.

## Start With Evidence, Not Guesses

Do not jump straight to theories from memory or start editing code to see if the problem goes away. First, ground yourself in what is actually happening: reproduce the failure (through a test, a terminal run, or the real browser flow) and trace the real code paths and docs involved via `/research`.

If you cannot reproduce the issue or the evidence is incomplete, own up to it plainly instead of guessing with confidence. Tell me what you checked, what you still cannot see, and what clue you need from me to narrow it down.

## Find the Real Cause, Not a Patch

Keep tracing until you understand why the failure happens, not just where the error surfaces. Resist the urge to patch around symptoms with defensive `if` checks, silent fallbacks, or one-off special cases. If the investigation exposes a flawed data model, a broken invariant, or a missing architectural reality, name it clearly so we can fix the real problem instead of hiding it.

## Share the Picture Before Changing Code

Once you can prove the root cause, stop and explain it to me in plain language: what we expected, what the system is actually doing, and where the assumption broke. Keep it grounded in real cause-and-effect rather than dumping raw stack traces or internal symbol lists.

If you have not isolated a single cause yet and two or three real possibilities remain, lay them out briefly and tell me the fastest check to rule them in or out.

## Decide the Next Step Together

Never edit production code on your own during `/debug`. Wait until we share the same picture of the root cause, then propose the single clearest next step:
- If the fix is clear and contained, move to `/implement` via `/method` (reproducing the bug in a failing behavior test first whenever practical) and verify it in `/proof`.
- If the root cause challenges our design, contracts, or an existing Blueprint, step back into `/align` before changing anything.
- If the bug is real but not worth fixing right now, capture it in `/issue`.
- If we uncovered a recurring project gotcha worth remembering across sessions, offer to save it via `/reflect` when we wrap up.
