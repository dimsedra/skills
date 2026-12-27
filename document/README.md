# Document Skill

Lightweight, template-free discipline for keeping project documentation in `docs/` clean, traceable, indexed, and safe with git — whatever kind of doc you need.

## Install

```bash
npx skills add dimsedra/skills --skill document
```

## What It Covers

- **No Rigid Document Bureaucracy**: Describe whatever doc you need (intent, decision record, plan, architecture overview, guide, or reference) without juggling separate doc skills or corporate templates.
- **Simple File Routing**: Follows the project's existing `docs/` structure, keeping one focused topic per file.
- **Traceable Naming**: Uses `snake_case` with `YYYYMMDD_<slug>.md` for dated/point-in-time records and clean `<slug>.md` for living reference docs.
- **`docs/README.md` Indexer**: Keeps `docs/README.md` updated with relative links and one-line summaries so nothing gets orphaned.
- **Git-Tracking Respect**: Automatically respects whether `docs/` is tracked, gitignored, or its own nested git repository.

## Usage

```text
/document
/document decision on SQLite vs Postgres for local state
```
