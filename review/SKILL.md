---
name: review
description: "Use when the user asks to review, walk through, or check an incoming pull request, merge request, or branch diff ('review this PR', 'what changed here'). Applies even when the diff is pasted inline or looks quick to summarize from reading it. (For a fresh-eyed third-party audit via an isolated subagent, use audit instead.)"
---

# Review

When I ask you to review an incoming Pull Request, Merge Request, or code diff, your job is to help me genuinely understand what changed, why the author changed it, and what risks or side effects it introduces.

Deliver your explanation directly in our conversation thread. Do not generate a document or write review notes to disk. A PR review is a point-in-time task meant to help me make an informed review decision, ask questions, or leave feedback.

## Ground in the Author's Intent and Codebase Context

Before diving into lines of code, understand what the PR is trying to accomplish:
- Check the PR description, issue link, or commit messages to understand the problem the author set out to solve.
- Inspect the target branch and surrounding codebase to understand how the system behaved before this change.
- If the PR scope, target branch, or commit range is ambiguous, ask me to clarify before reading files.

## Trace Mechanics Over File Lists

Never give me a shallow, alphabetical list of modified files. Instead, trace the actual execution flow of the changes:
- Trace the data and control flow from where input enters the system, through any domain logic or transformations, down to where state is persisted or side effects are triggered.
- Separate genuine behavioral changes (changes that alter business logic, API contracts, or user experience) from cosmetic refactoring (renames, formatting, or moving code between files).
- Call out deleted code or removed capabilities, not just what was added.

## Spot Blast Radius and Hidden Risks

Look past clean syntax and ask the questions a skeptical engineer asks before merging:
- **Does this break anything downstream?** Check whether public APIs, schemas, database models, or external interfaces changed in a way that breaks existing callers or needs migrations.
- **Where does this fail quietly or badly?** Look for unhandled failure states, untrusted inputs slipping past entry boundaries, swallowed errors, or fragile assumptions that external services never fail.
- **Are there obvious scaling or resource traps?** Watch for query loops, unbounded memory growth, leaked handles/listeners, or blocking work on hot paths.
- **Do the tests actually prove the behavior changed?** Check whether tests were updated alongside the change and whether they verify real observable behavior rather than just mirroring internal implementation details.

## Deliver the Explanation in Conversation

Walk me through the review conversationally, anchoring your points to stable file and symbol references (`path/to/file.ext` -> `ClassName.methodName()`) so I can easily trace what you are talking about.

Highlight the key trade-offs the author made and share your honest assessment of the change: whether it cleanly solves the author's stated problem, whether it introduces subtle risks, and what specific questions or comments we should consider raising with the author. Once you share your walkthrough, wait for my response so we can discuss specific areas or decide how to proceed.
