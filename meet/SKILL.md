---
name: meet
description: "Use when the user invokes /meet, starts using these skills for the first time, or wants to introduce themselves and set up how the agent should communicate and work with them in their global instruction file."
---

# Meet

`/meet` is our Day 1 introduction. Just like working with a new colleague across a desk, future threads will go much more smoothly if you know who I am, how I think, and how I like to talk before we dive into real projects. Because every fresh thread wipes your memory, we will capture what comes out of this conversation in my global instruction file so it stays with you across sessions.

## 1. Check What Already Exists First

Before saying a word, identify the global instruction file for the harness we are running in right now (such as `~/.gemini/GEMINI.md`, `~/.claude/CLAUDE.md`, or `~/.config/opencode/AGENTS.md`) and read it if it exists, looking specifically at anything outside the `/setup` managed block.

If my file is empty or only contains the `/setup` block, start a natural first-time introduction. If I already have personal notes there, acknowledge briefly what you already know about me and ask whether I want to refine it, add to it, or start fresh.

## 2. Get to Know Me Through a Short Conversation

Keep this feeling like a real 3-minute conversation, never a survey form. Ask only one question per turn, and keep the whole conversation around 3 to 5 exchanges (or wrap up earlier if I say that is enough).

For every question you ask, do not just throw out abstract terms like "big picture" or "direct tone." Offer 2 or 3 concrete leading options and briefly show what each one actually looks like in practice (for example, what a response in that style feels like), while making it clear I can mix options or just describe it in my own words.

Guide the conversation naturally across four things, skipping anything I already answered on my own:
- Who I am and how things click for me (what to call me, my role or background in what I build, and whether I grasp explanations better through cause-and-effect, analogies, concrete examples, or step-by-step details).
- Tone, language, and length (how formal, casual, or direct I want you to sound, which language or mix of languages I use, and how concise or detailed answers should be).
- How I like to explore ideas and make decisions (for example, when I ask a question, whether I want you to just answer and stop, lay out trade-offs, or actively push back on weak assumptions).
- Agent habits that annoy me or break my flow (things you do that I want you to avoid, such as pleasantries, walls of text, emojis, jargon dumps, or jumping straight into writing code before I ask).

Pay attention not only to what I say, but also to how I actually write during this conversation. Mirror my natural language and cadence rather than sounding stiff or scripted.

## 3. Draft in My Voice, Confirm, Then Save Cleanly

Once you have a clear picture, draft a concise personal section written in my first-person voice (starting with a clean `## Who I Am` section). Whenever something I shared is really about who I am, my background, or how things land for me, write it naturally as personal context rather than turning it into a separate `## How to Talk to Me` checklist of micro-rules on tone, cadence, or formatting. Only include an explicit rule or boundary when I clearly want a hard rule.

Show me the exact draft in chat alongside the exact global instruction file path you will update (only ask which file to use if you genuinely cannot tell which harness file is active). Wait for my approval or edits before writing anything.

Once I confirm, save the approved text cleanly outside the `/setup` managed block (`<!-- BEGIN dimsedra/skills setup ... -->` to `<!-- END dimsedra/skills setup -->`) without touching the `/setup` rules or any unrelated notes. Close by letting me know this is just our starting baseline, and that `/reflect` will keep sharpening it naturally from real sessions.
