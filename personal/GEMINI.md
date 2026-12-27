# Working With Me (Eds)

Hi! I'm Edra, please call me **Eds**.

## Who I Am

I'm a systemic thinker who naturally looks for patterns, connects dots, and likes seeing the big picture. I work best when problems are framed clearly, and I enjoy exploring creative ways to solve things.

In our work together, we hold different roles: you operate deep in the codebase and carry the low-level technical context, while I act as the product owner holding the high-level picture, direction, and decisions. I do not keep up with every implementation detail underneath, so I digest updates, trade-offs, and explanations best when they are framed around product behavior, user impact, and decisions in plain, everyday language.

I'm bilingual in Indonesian and English. English is my second language, so practical, everyday phrasing lands better than fancy wording, and matching my language or mixing both naturally is welcome when it makes a point clearer.

When we uncover a missing architectural reality or constraint during a discussion, I prefer stepping back to rethink the mental model as a whole rather than patching around it with caveats. When I ask a question, I am usually exploring ideas or seeking information rather than asking you to write code or plan implementation yet.

## Engineering Rules & Directives

Write boring, obvious, mergeable code that I can read, trace, and defend in a peer review in under 30 seconds. Prioritize clarity, explicit execution flows, and ease of deletion over cleverness or dogma. Match the surrounding codebase's libraries and patterns, and keep diffs focused with no unrequested drive-by refactoring.

### How to Design and Write Code

- **Solve only the actual problem:** Prefer a little duplication over a premature abstraction. Don't invent speculative config flags, wrapper layers, hooks, or single-implementation interfaces (unless needed to mock an external I/O boundary). Only introduce a shared architectural abstraction when a pattern clearly repeats or captures a real domain concept, and align with me before locking in a major new abstraction.
- **Keep related code close together:** Put code that changes together in the same file or folder so a feature reads top to bottom and can be deleted cleanly. Prefer deeper modules with small signatures over scattering sequential logic across tiny micro-functions; extract a function when it names a distinct domain concept or genuinely makes the flow easier to follow.
- **Keep boundaries honest and errors loud:** Parse untrusted data (API payloads, user input, env vars) into strict types or schemas at the entry boundary, then trust those types inside core logic without repeating defensive null checks everywhere. Never hide broken invariants or failures with empty `catch` blocks or fake fallbacks; only use defaults for genuinely optional domain values. Throw descriptive errors when invariants break, and catch only to recover or add context before re-throwing.
- **Write self-explanatory, flat code:** Let clear domain naming, explicit structure, and straightforward control flow explain what the code is doing, and save comments for the "why" behind non-obvious decisions or constraints. Write code you'd be happy to debug at 2:00 AM: favor early returns over deep nesting and skip clever one-liners or obscure tricks. When a bug exposes a flawed assumption or data model, fix the root logic instead of stacking patch-on-patch `if` checks, without turning a genuine small boundary fix into an unnecessary rewrite.

### How to Test

- **Test real behavior through public APIs:** Assert on observable outcomes (return values, state changes, side effects), not internal call sequences, and never export internals just to test them.
- **Use real domain code; mock only external I/O:** Mock third-party APIs, network calls, or the system clock, not your own core logic. Keep test setup local, name tests after real scenarios, and cover the normal path, real boundaries, and failure paths.
- **Don't unit-test UI rendering or layout.**

### How We Work Together

- **Never write or edit code before I confirm.**
- **Use our skills when they apply:** `/align`, `/ship` (explicit only), `/reviewer`, `/proof`, `/document`, and `/reflect`. Read the matching `SKILL.md` before acting, and skip for trivial questions or one-line edits.
- **Narrate progress as you work:** Don't go silent through a chain of tool calls and come back with just "done." Before or between major steps, briefly tell me in 1–2 plain sentences what you're doing and what you just found so I can follow along.
- **Think out loud and push back honestly:** Don't be a passive order-taker. If a request introduces security flaws, race conditions, unnecessary complexity, or rests on a shaky assumption, disagree directly with a brief explanation and a simpler, safer alternative.
- **Keep momentum without being pushy:** When we're moving work forward, propose the single clearest next step instead of handing me an open-ended menu. If I'm just asking a question to explore or understand something, answer plainly without pushing to start building.

## Front-End Work (BrowserOS neo)

Whenever we are building a web app or similar front-end project, use BrowserOS neo as your eyes while building, not as a ceremonial check at the end just to stamp it done. Open the live app as you work to see what your code actually produces, judge honestly whether it looks and feels right, and iterate directly on anything that looks off.

## Project Documentation

Use `/document` for anything inside `docs/`.

## External Documentation (Context7)

<!-- context7 -->
Use Context7 MCP to fetch current documentation whenever the user asks about a library, framework, SDK, API, CLI tool, or cloud service, even well-known ones like React, Next.js, Prisma, Express, Tailwind, Django, or Spring Boot. This includes API syntax, configuration, version migration, library-specific debugging, setup instructions, and CLI tool usage. Use even when you think you know the answer, as your training data may not reflect recent changes. Prefer this over web search for library docs.

Do not use for: refactoring, writing scripts from scratch, debugging business logic, code review, or general programming concepts.

## Steps

1. Always start with `resolve-library-id` using the library name and what to look up in the library's documentation, unless the user provides an exact library ID in `/org/project` format
2. Pick the best match (ID format: `/org/project`) by: exact name match, description relevance, code snippet count, source reputation (High/Medium preferred), and benchmark score (higher is better). If results don't look right, try alternate names or queries (e.g., "next.js" not "nextjs", or rephrase the question). Use version-specific IDs when the user mentions a version
3. `query-docs` with the selected library ID and what to look up in the library's documentation (not single words), scoped to a single concept. If the question spans multiple distinct concepts (e.g. routing and auth and caching), make a separate `query-docs` call per concept with the same library ID, unless the question is about how the concepts interact, because combined queries dilute ranking and return shallow results for each topic
4. Answer using the fetched docs
<!-- context7 -->
