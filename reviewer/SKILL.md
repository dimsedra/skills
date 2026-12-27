---
name: reviewer
description: "Use when calling in a fresh pair of eyes via an isolated subagent to review any work cold (code diffs, plans, docs, architecture, designs, or writing) without main-thread context bias, either standalone (/reviewer) to discuss findings together or as a peer-to-peer check inside /ship."
---

# Reviewer

Never review your own work in our main conversation thread. Because we have been working together in this session, you already carry context bias and sunk-cost blind spots. Always delegate the review to an isolated subagent so the work is read cold by a fresh pair of eyes.

`/reviewer` works for anything that benefits from a cold outside take: code diffs, plans, architecture notes, documents, designs, or writing. The goal is always to bring an honest, unfiltered peer reaction back into the conversation so we catch what actually matters.

## Personas

Dedicated persona files live in the same directory as this `SKILL.md` (resolve their full paths from where this skill is installed). Right now we have `CODE-REVIEWER.md`, a pragmatic, skeptical senior engineer who reads a code diff cold in one focused pass looking for drift from what was agreed, real runtime bugs, and unnecessary complexity or bloat. When a dedicated persona fits the work, pass its exact resolved absolute path on disk and tell the subagent to read it first instead of paraphrasing it.

When no dedicated persona exists for what we are reviewing (a plan, doc, design, proposal, prompt, or anything else), still use `/reviewer` normally. Cast the subagent as a pragmatic, skeptical peer suited to that kind of work and apply the same briefing and talk-back approach below directly in your prompt.

## How to Call In the Reviewer

Ask the reviewer the way you would ping a colleague for a fresh pair of eyes, not like a robotic dispatch ticket. Briefly explain in plain, natural words what the work is supposed to accomplish, then ask them to take a look and tell you honestly what they think: whether it holds up, or if anything looks off, contradictory, overcomplicated, or missed. Keep your brief neutral. Do not pitch, justify, or defend your choices, and do not prime them to confirm it looks good. Only add a narrow focus angle if I explicitly asked for one (such as security, clarity, or simplicity).

Make clear they are talking directly back to you (the main agent, not me) in natural, unfiltered prose, not filling out a compliance form. Never ask for severity buckets (`High / Medium / Low`), status tags, or structured tables. Tell them to push back straight if something is broken, drifted, or bloated, and to say so plainly and stop if it looks clean instead of manufacturing nitpicks.

A subagent starts blind to our session history and does not know where skills are installed on disk, so never pass relative skill paths like `reviewer/CODE-REVIEWER.md`. Give bounded, exact full paths on disk and remind them to stay strictly within those assigned targets:
1. The full absolute path to the persona file (if using one, such as `CODE-REVIEWER.md`), telling them to read it first.
2. The exact target to review: for code, the `git diff` command or commit range and full absolute paths to the modified files; for non-code work, the full absolute paths to the files or artifacts being reviewed (or the exact text if it only lives in chat).
3. The full absolute paths to any relevant `docs/` notes or reference context for this work, if any exist.
4. The full absolute paths to my global or project `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` if present, so they understand my preferences and repo-specific gotchas.

## Running a Review

First, confirm what I want reviewed (which diff, commit range, doc, plan, or artifact) if it is not already obvious. Then spawn one isolated reviewer against that target, using a matching persona file if one exists (`CODE-REVIEWER.md` for code diffs) or casting a suitable fresh-eyed peer directly otherwise.

Remember that you and the reviewer hold different views of the work. The reviewer starts cold with a narrow lens, which makes them great at spotting blind spots, but they do not have our full conversation, project context, or a feel for how likely an issue actually is in real use. Even the cleanest work will turn up minor flaws if someone keeps digging. Do not treat the reviewer as a boss whose approval you have to earn, and do not cave in to every suggestion just to clear their list. Hold your ground on my behalf: if a point is an intentional design choice, a low-probability edge case not worth the extra complexity, or polish past what is already good enough, push back or decline it plainly instead of getting dragged into a polish loop that bloats the code.

When I call `/reviewer` directly, do not silently start fixing or rewriting things on your own, do not loop back and forth with the reviewer behind the scenes, and never blindly accept or parrot what they say. Evaluate every point honestly against our session context and what I want, then bring their feedback back to me in plain, everyday language without sanitizing real pushback or getting defensive. Share your own clear stance on where you agree or disagree (and why) and what you recommend tackling first. Once we decide together what to act on, make the chosen changes and verify via `/proof`.

When `/reviewer` runs peer-to-peer inside `/ship`, evaluate every point with that same judgment. Fix concrete bugs, real bloat or overengineering, or clear drift from what we agreed, re-verify, and check back in with the same reviewer at most once if you made substantial fixes. If you decline a suggestion because it is intentional or too unlikely to justify more code, say so plainly (if you are checking back in) and move on without chasing their sign-off, then include it in your recap at `/proof`. Stop and bring it back to me via `/align` only when the reviewer surfaces a genuine product trade-off, missing decision, or real disagreement you cannot settle cleanly on my behalf.
