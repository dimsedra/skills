---
name: document
description: Use when documenting architecture, decisions, workflows, concepts, or technical specifications into a modular, traceable, and easily maintainable docs/ structure, whether explicitly invoked or when capturing a newly approved abstraction, workflow, or system change in docs/ is the clearest next step.
---

# Document

When I ask you to document architecture, workflows, domain concepts, or technical references, keep our `docs/` folder clean, modular, and genuinely useful to someone reading it cold months from now.

Synthesize how the system actually works and the mental models behind it — never dump raw chat transcripts or recaps of our back-and-forth. Keep each doc focused on one topic rather than mixing architecture, setup guides, and decision records into one giant file. If what I ask you to document spans multiple topics, flag that and suggest how to split it before writing.

## Where Documents Live

Check the existing `docs/` tree first. Follow any established layout the project already uses, and update an existing doc instead of creating a duplicate. Otherwise, use these folders:

- `docs/architecture/`: How the system works — component boundaries, data flow, state transitions, and how pieces talk to each other.
- `docs/guides/`: Practical how-to recipes, local setup, runbooks, migrations, and operational steps.
- `docs/concepts/`: Domain mental models, core entities, terminology, and business rules.
- `docs/reference/`: API endpoints, config schemas, CLI flags, and database models.
- Specialized docs have their own skills: `/intent` (`docs/intent/`), `/blueprint` (`docs/blueprint/`), `/rfc` (`docs/rfc/`), `/adr` (`docs/decisions/`), and `/report` (`docs/report/`).

## How to Write and Maintain Docs

Tell me the target path before creating or updating a doc. Anchor technical explanations to the real codebase using stable symbol names (`path/to/file.ext` -> `ClassName.method()`) rather than brittle line numbers.

Keep the frontmatter light (add `related_code` when anchoring to specific source files) and structure the body around whatever headings make the topic clearest:

```markdown
---
title: "[Descriptive Document Title]"
type: "[architecture | guide | concept | reference]"
last_updated: YYYY-MM-DD
---
```

Start with a brief plain-language overview, walk through the mechanics or guide clearly, and link to related docs or code entry points where helpful. Always list new or updated docs in `docs/README.md` with a relative link and a short one-line summary so nothing gets orphaned.
