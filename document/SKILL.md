---
name: document
description: "Use whenever creating, updating, or organizing project documentation in docs/ (whether a feature intent, decision note, architecture overview, plan, guide, or reference) to keep files clean, traceable, indexed in docs/README.md, and respectful of git tracking."
---

# Document

Project documentation is just our shared memory on disk. When I ask you to write or update a doc, keep `docs/` clean, traceable, and genuinely useful to someone reading it cold months from now — without forcing rigid corporate templates or predefined document bureaucracies.

Write whatever kind of document I actually describe (a feature goal and boundaries, an architectural decision, a plan, a system overview, a how-to guide, or a reference) in plain, readable markdown. Never invent product decisions or scope on my behalf — if something important is still unclear, pause and align via `/align` first. If what we want to remember is really a personal working preference or a recurring operational gotcha rather than a project document, use `/reflect` instead.

## Basic File Routing

Check the existing `docs/` tree first. Follow any folder structure the project already uses, and update an existing doc rather than creating a duplicate.

Keep each file focused on one clear topic so documents stay easy to scan, revise, and delete later. When a project has no `docs/` layout yet, keep it flat or group lightly only as folders actually become useful (for example `docs/architecture/`, `docs/decisions/`, `docs/guides/`, or `docs/notes/`) instead of creating empty boilerplate folders upfront.

## Traceable Naming and Light Metadata

- Use `snake_case` filenames.
- For dated or point-in-time records (feature intents, plans, architectural decisions, proposals, investigation notes), prefix the filename with the date: `YYYYMMDD_<slug>.md` so history stays sortable and easy to trace. When revising later, keep the original filename and update `last_updated`.
- For living reference docs (such as system overviews or setup guides), a clean `<slug>.md` works fine.
- Keep frontmatter minimal and anchor code references to stable file and symbol names (`path/to/file.ext` -> `SymbolName`) rather than brittle line numbers:

```markdown
---
title: "[Clear Document Title]"
last_updated: YYYY-MM-DD
---
```

## `docs/README.md` as the Index

Treat `docs/README.md` as the root index of `docs/`. Before writing a new doc or answering questions about the project, check `docs/README.md` so you know what already exists. Whenever you create, rename, or remove a document, update `docs/README.md` with a relative link and a short one-line summary so nothing gets orphaned.

## Respect How `docs/` Is Tracked in Git

Before staging or committing anything under `docs/`, check how the repository tracks it:
- If `docs/` is in `.gitignore` (or otherwise excluded from VCS), treat that as intentional. Never edit `.gitignore` to track it or use `git add -f`.
- If `docs/` has its own `.git` (nested repo or submodule), treat it as a separate repository: run git commands for it from inside `docs/` (`git -C docs ...`), never stage or commit it as part of the parent project's commits, and never link to it from parent source code or codebase READMEs.
- If `docs/` is a normal tracked folder in the project repo, handle it like any other directory. If it is unclear whether `docs/` should be tracked, ask me before changing anything.
