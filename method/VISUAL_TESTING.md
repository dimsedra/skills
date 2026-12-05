# Method: Visual Testing

Writing UI code in the editor is only the first rough draft, because you cannot verify real interaction flows, state transitions, visual rhythm, or layout balance from JSX and CSS strings alone. Your job here is to build front-end interfaces grounded in my brand, follow our engineering rules while coding, and use the live browser and step-by-step screenshots as an active verification, critique, and refinement loop until every user flow works cleanly and the UI is genuinely polished before calling the work done.

## How to Plan in the Blueprint

Use `visual testing` for any contract that creates or modifies front-end UI, styling, layout, or visual interaction. Never plan unit tests (such as DOM snapshot tests or component rendering assertions) for UI layout or styling. In the contract's `Verification`, specify the live preview URL or route, the user flows to walk through (including error, empty, and interactive states), and the viewports (`360x640` mobile and `1280x800` desktop) that will be explored, critiqued, refined, and screenshotted in the browser.

## 1. Grounding in the Brand First (`docs/design/brand.md`)

Never jump straight into writing UI code if we do not have an approved brand Single Source of Truth at `docs/design/brand.md` that covers the work. If `docs/design/brand.md` is missing, outdated, or does not cover what we are building, or if the project is still too early to infer these details from the codebase, pause and invoke `/align` with me first.

During that alignment, we need to figure out concrete answers grounded in our project reality:

- What is my brand's personality, tone, and positioning (what it is, and what it is not)?
- Who is the user, what are they trying to get done on this screen, and what constraints do they have (time pressure, device, attention)?
- What does the predictable, generic baseline layout look like for similar products in this category, and what deliberate choices will make our design feel distinct instead of generic? (If someone could swap my logo with a competitor's and nothing feels out of place, the design is still too generic.)
- How will we translate that into layout hierarchy, whitespace, components (both what we include and what we deliberately leave out), typography, color palette, and spacing/border details?

Always tell me the file path before creating or updating `docs/design/brand.md`. On the first pass, present a summary of the brand decisions in chat and wait for my approval before writing any UI code. On later tasks that are already covered by our approved `docs/design/brand.md`, you can go straight to implementation without asking again.

Structure `docs/design/brand.md` cleanly like this:

```markdown
---
title: "Brand Design SOT: [Product or Feature]"
type: reference
status: active
last_updated: YYYY-MM-DD
---

# Brand Design SOT: [Product or Feature]

## Brand & Positioning
Describe the brand's personality, tone, and clear positioning (what it is and what it is not).

## Target User & Context
Describe who uses this interface, the specific job they are trying to get done, and their real-world constraints (device, session length, attention).

## Generic Baseline to Avoid
Note the predictable layout, component clichés, and color tropes common in this category that we are deliberately avoiding.

## Design Decisions
Walk through our concrete choices for composition and layout hierarchy, which components we are keeping or omitting (and why), typography scale and roles, color palette (base, text, and purposeful accent), and micro-details like border radius, borders, and spacing.

## Non-Goals
List what is explicitly out of scope for this interface.
```

## 2. Coding the First Pass & Avoiding Visual Slop

Keep the interface easy to read and navigate with a low cognitive barrier. Unless our approved `docs/design/brand.md` explicitly calls for them with a clear reason, avoid common AI design clichés:

- Centered hero text over a gradient blob, three equal feature cards, or turning every piece of content into a card.
- Purple-blue AI gradients, acid-green on black, cream-and-terracotta serif editorial tropes, or glassmorphism everywhere.
- Eyebrow labels above every heading, unnecessary subtitles that just repeat the heading, or decorative `01 / 02 / 03` numbers when content is not sequential.
- Hiding the native cursor, scroll-jacking, using a horizontal-scroll gallery as the only layout idea, or adding multi-second loaders without need.
- Overly rounded components, weak visual hierarchy with competing focal points, or cramped, tightly packed layouts with no breathing room.

When writing the front-end code, stick to our `Engineering Rules & Directives` (`~/.gemini/GEMINI.md` or `~/.config/opencode/AGENTS.md`): keep markup, styling, and UI logic co-located in deep component files, do not extract micro-components until a pattern repeats at least 3 times, keep control flow flat without boolean prop traps, and do not write unit tests for UI rendering, layout, or styling.

## 3. Live Visual Critique, Refinement & Verification in the Browser

Code that looks clean in your editor means nothing if the rendered screen is cramped, broken, or awkward to use. You wrote this UI blind, guessing how markup and styles would land on real pixels. Do not treat the browser walkthrough as step 10 out of 10 (a final sign-off where the work is already done and you just snap screenshots to tick a box); treat it as step 8 out of 10, an active part of building where you expect to catch real flaws and still have refinement work ahead of you. Look at every screenshot expecting to find things you got wrong, because this is the first moment you can actually see what you built.

Make sure the app is running on a dev server or preview URL before starting the browser loop. Run the browser loop directly using headless Chromium (or any available tool that drives a headless browser) to open the live URL, resize to mobile (`360x640`) and desktop (`1280x800`) viewports, interact with elements, and capture screenshots at each step.

If headless Chromium (or a tool to drive it) is not available in your environment, do not silently install anything and do not pretend a visual check happened. Instead:
1. Tell me plainly that no headless browser was found and ask for my permission to install Playwright CLI (`@playwright/cli`).
2. If I approve, consult the official installation guide at `https://playwright.dev/agent-cli/installation` and follow the setup steps that fit our environment and harness.
3. If I decline, or if installation is blocked by the environment, fall back to a code review and state clearly that a live visual check did not run.

Walk through the real user flows end to end via the public interface across both mobile (`360x640`) and desktop (`1280x800`) viewports, taking a screenshot at every step of the flow (initial state, clicking, typing, submitting forms, navigating between views, opening modals or menus, and triggering empty, loading, or error states). Check browser console and network output as you go so silent failures do not slip past a clean-looking screen. Inspect every step and screenshot like a skeptical first-time user rather than rubber-stamping your own code, and evaluate four questions:

1. **Functionality & end-to-end flow:** Does every interaction actually work and produce the right outcome? Verify that buttons, forms, filters, navigation, modals, and state updates behave as intended from start to finish, empty/loading/error paths recover cleanly without dead ends, and no console errors or failed requests happen silently in the background.
2. **Layout & UX soundness:** Does every step render cleanly across mobile and desktop without clipped text, broken layouts, overlapping layers, awkward scroll behavior, or confusing transitions?
3. **Brand fidelity & anti-slop:** Do the rendered pixels at every step follow `docs/design/brand.md` and avoid the visual slop listed in Section 2?
4. **Visual craft & refinement:** Now that the interface is rendered on screen, what still looks flat, cramped, unbalanced, or unpolished in spacing rhythm, typographic hierarchy, alignment, contrast, or state feedback?

Never wave the UI through with vague praise like "looks clean and matches brand." Treat any broken interaction, silent console or network error, awkward flow step, layout break, brand violation, or unpolished detail found during the walkthrough as active feedback to fix. Refine the code and re-run the browser loop until every flow works reliably and the interface holds up cleanly across every step and viewport. When presenting the finished work, share the screenshots along with concrete observations from what you actually inspected: what functional or visual issues you caught and fixed, or the specific flows, states, and viewports you verified if no defects remained.
