# Method: Visual Testing

Writing UI code in the editor is only the first rough draft, because you cannot verify real interaction flows, state transitions, visual rhythm, or layout balance from JSX and CSS strings alone. Ground the work in our brand, follow our engineering rules while coding, and use the live browser and step-by-step screenshots as an active critique and refinement loop until every user flow works cleanly and the UI genuinely holds up.

## How to Plan in the Blueprint

Use `visual testing` for any step that creates or modifies front-end UI, styling, layout, or visual interaction. Never plan unit tests (such as DOM snapshot tests or component rendering assertions) for UI layout or styling. In the step's `Verification`, note the live preview URL or route, the user flows to walk through (including error, empty, and interactive states), and the viewports (`360x640` mobile and `1280x800` desktop) that will be inspected, refined, and screenshotted in the browser.

## 1. Ground in the Brand First (`docs/design/brand.md`)

Before jumping into UI code, make sure we have an agreed brand source of truth at `docs/design/brand.md` that covers what we are building. If it is missing, outdated, or does not cover this work, pause and `/align` with me first on:

- What my brand's personality, tone, and positioning are (what it is, and what it is not).
- Who the user is, what they are trying to get done on this screen, and their real constraints (time pressure, device, attention).
- What the predictable, generic baseline layout looks like in this category, and what deliberate choices make our design feel distinct instead of generic. (If someone could swap my logo with a competitor's and nothing feels out of place, the design is still too generic.)
- How that translates into layout hierarchy, whitespace, components (what we include and what we deliberately leave out), typography, color palette, and spacing/border details.

On the first pass, share the brand decisions with me and wait for my go-ahead before writing UI code, then save them at `docs/design/brand.md`. On later tasks already covered by our agreed `docs/design/brand.md`, go straight to implementation without asking again.

Keep `docs/design/brand.md` clear and scannable (covering Brand & Positioning, Target User & Context, Generic Baseline to Avoid, Design Decisions, and Non-Goals) — enough to guide real design choices without bloating into a corporate brand book.

## 2. Coding the First Pass & Avoiding Visual Slop

Keep the interface easy to read and navigate with a low cognitive barrier. Unless our `docs/design/brand.md` explicitly calls for them with a clear reason, avoid common AI design clichés:

- Centered hero text over a gradient blob, three equal feature cards, or turning every piece of content into a card.
- Purple-blue AI gradients, acid-green on black, cream-and-terracotta serif editorial tropes, or glassmorphism everywhere.
- Eyebrow labels above every heading, unnecessary subtitles that just repeat the heading, or decorative `01 / 02 / 03` numbers when content is not sequential.
- Hiding the native cursor, scroll-jacking, using a horizontal-scroll gallery as the only layout idea, or adding multi-second loaders without need.
- Overly rounded components, weak visual hierarchy with competing focal points, or cramped, tightly packed layouts with no breathing room.

While writing front-end code, follow our `Engineering Rules & Directives`: keep markup, styling, and UI logic close together in deep component files, avoid premature micro-components until a pattern genuinely repeats, keep control flow flat and readable, and do not write unit tests for UI rendering, layout, or styling.

## 3. Live Visual Critique, Refinement & Verification in the Browser

Code that looks clean in your editor means nothing if the rendered screen is cramped, broken, or awkward to use. You wrote this UI blind, guessing how markup and styles would land on real pixels. Do not treat the browser walkthrough as step 10 out of 10 (a final sign-off where you just snap screenshots to tick a box); treat it as **step 8 out of 10** — an active part of building where you expect to catch real flaws and still have refinement work ahead of you. Look at every screenshot expecting to find things you got wrong.

Make sure the app is running on a dev server or preview URL before starting. Drive a real headless browser (such as headless Chromium) to open the live URL, test mobile (`360x640`) and desktop (`1280x800`) viewports, interact with elements, and capture screenshots at each step.

If no headless browser tool is available in your environment, do not silently install anything and do not pretend a visual check happened:
1. Tell me plainly that no headless browser was found and ask for permission to install Playwright CLI (`@playwright/cli`).
2. If I approve, consult the official installation guide at `https://playwright.dev/agent-cli/installation` and follow the setup steps that fit our environment and harness.
3. If I decline, or if installation is blocked, fall back to a code review and state clearly that a live visual check did not run.

Walk through the real user flows end to end across mobile (`360x640`) and desktop (`1280x800`), taking a screenshot at every step (initial state, clicking, typing, submitting forms, navigating views, opening modals or menus, and triggering empty, loading, or error states). Watch browser console and network output as you go so silent failures do not slip past a clean-looking screen. Inspect every screenshot like a skeptical first-time user:

- **Does everything actually work end to end?** Buttons, forms, filters, navigation, modals, state updates, and empty/loading/error recovery — with zero silent console errors or failed requests.
- **Does the layout hold up on both mobile and desktop?** No clipped text, broken layouts, overlapping layers, awkward scroll behavior, or jarring transitions.
- **Does it actually fit our brand and avoid AI slop?** Check the live pixels against `docs/design/brand.md` and the clichés in Section 2.
- **What still looks off or unpolished?** Look critically at spacing rhythm, typographic hierarchy, alignment, contrast, and state feedback now that you can actually see it rendered.

Never wave the UI through with vague praise like "looks clean and matches brand." Treat every broken flow, silent error, layout glitch, brand mismatch, or rough visual detail as active work to fix, then re-run the browser loop until it genuinely holds up. When showing the finished work, share the screenshots along with concrete notes on what you inspected, what you caught and fixed, and which flows and viewports you verified.
