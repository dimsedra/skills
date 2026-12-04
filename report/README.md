# Report Skill

Generate clean, standalone, markdown-like HTML reports with dark/light theme switching, responsive typography, Mermaid diagrams, Chart.js visualizations, and modular layout components.

## Install

```bash
npx skills add dimsedra/skills --skill report
```

## Features

- **Markdown-Like Clarity**: Clean, readable typography and spacious layout that feels like rendered Markdown.
- **Creative Freedom**: No rigid component restrictions; use flexible cards, grids, tables, callouts, or collapsibles suited to the task.
- **Rich & Interactive Visuals**: Built-in support for Mermaid.js diagrams, Chart.js charts, and custom JS-driven interactive controls or visuals.
- **Theme Persistence**: Light and dark mode support with `localStorage` memory.
- **Self-Contained Output (`docs/report/<topic>/`)**: Each report lives in its own folder with its own `index.html`, `styles.css`, and `script.js`, indexed in `docs/README.md`.
- **Chat Bloat Prevention**: Writes deliverables directly to disk and provides a local HTTP server link.

## Files

- `SKILL.md`: Core principles, workflow, and instructions.
- `styles.css`: Lightweight, responsive stylesheet with dark/light themes, system sans-serif text, monospace code, and container utilities.
- `script.js`: Starter script for theme persistence, Mermaid setup, and report-specific interactivity.
- `REPORT-TEMPLATE.html`: Starter HTML shell wired to `styles.css`, `script.js`, Mermaid.js, and Chart.js.
