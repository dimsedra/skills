---
name: report
description: Use when creating standalone, interactive HTML reports for code audits, deep dives, test summaries, architectural analyses, performance metrics, or project compendiums.
---

# Report

When I ask you to create an HTML report (for example, to present test results, code audits, benchmarks, or architectural deep dives), build a standalone, readable HTML page rather than dumping giant walls of text or raw HTML blocks into our chat.

## What I Expect from the Report

The report should feel like a clean, well-typeset document rendered in the browser, with a spacious layout, clear typographic hierarchy, and the theme provided by `styles.css` (true `#050505` deep black in dark mode, with clean light mode support via the theme toggle). Use the default system sans-serif font for body text and headings, and the default system monospace font for code blocks, inline code, and similar technical elements. Only load or switch to custom fonts when I explicitly ask for them.

You are not locked into a rigid template. Use `REPORT-TEMPLATE.html`, `styles.css`, and `script.js` as your starting shell, then customize or combine whatever layout elements and interactive visuals best fit the topic:

- Metric cards, stat callouts, and responsive grids (`.grid`, `.grid-2`, `.grid-3`, `.card`)
- Clean data tables (`<table>`) and well-formatted code blocks (`<pre><code>`)
- Collapsible sections (`<details><summary>...`) for deeper technical details
- Status badges and contextual callouts (`.badge`, `.callout`)
- Mermaid diagrams (`<div class="mermaid">...`) for architecture flows, sequences, or state transitions
- Chart.js canvases (`<canvas>`) or inline SVGs for benchmarks, test breakdowns, or quantitative metrics
- Interactive visuals in `script.js` when exploring data or behavior helps understanding (for example: filterable tables, tabbed views, search, sliders, interactive state toggles, clickable diagrams, or custom canvas/SVG simulations)

## File Placement, Indexing, and Serving

Always tell me the target folder path before creating or updating a report. Save each report in its own kebab-case folder under `docs/report/<topic-slug>/` (no date prefix on the folder; keep the date inside the HTML metadata), following our `docs/` boundary rules in `GEMINI.md` / `AGENTS.md`. Each report folder is self-contained with its own `index.html`, `styles.css`, and `script.js`, initialized from `REPORT-TEMPLATE.html`, `styles.css`, and `script.js` in this skill folder so each report can evolve its own styling and interactivity independently.

Whenever you create or update a report, add or update its entry in `docs/README.md` so it stays discoverable alongside our other documentation. Then start a lightweight background HTTP server (such as `python3 -m http.server 8000 --directory docs/report`) and give me the clickable link (`http://localhost:8000/<topic-slug>/`) in chat along with a short summary of the findings.
