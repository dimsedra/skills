# Method: Design by Contract

Enforce clean boundaries where untrusted data enters the system or where core domain invariants must hold, following "Parse, don't validate" so invalid states cannot leak into core business logic.

## How to Plan in the Blueprint

Use `design by contract` when a step focuses on entry boundaries (HTTP payloads, CLI arguments, environment variables, file imports, or third-party API responses) or strict domain invariants (such as account balances, state transitions, or permission gates). In the step's `How`, explain plainly:
- What raw untrusted input arrives, where it gets parsed, and what trusted domain type or schema comes out.
- What invariants are guaranteed to hold afterward, so downstream logic can trust the parsed types without defensive null checks.
- What clear, descriptive error happens immediately when invalid input or a broken invariant hits the boundary.

## How to Execute

1. **Define the boundary schema or domain type first:** Model the target data structure or parser at the entry boundary so valid data is transformed into a trusted type and invalid data is rejected outright. Avoid boolean validator helpers (`isValidX(raw)`) that inspect data and leave it as an untyped raw string or object, which forces defensive re-checking throughout the codebase.
2. **Fail fast and loud on violations:** At the boundary and on core state invariants, never write silent fallbacks (`input.price ?? 0` or empty `catch {}` blocks) that hide corrupted data. Throw or return an explicit, context-rich error immediately when a boundary rule or invariant is violated.
3. **Keep core logic free of defensive clutter:** Once data has passed the boundary parser, trust the parsed type inside the core business flow.
4. **Verify every boundary guarantee:** Write automated tests against the boundary entry point that prove:
   - Valid inputs (normal and real edge cases) parse cleanly into the expected structured output.
   - Malformed, missing, out-of-range, or corrupted inputs fail immediately with the clear, descriptive error expected.

## Guardrails

- Never scatter validation checks for raw input deep inside internal functions; push parsing all the way to the entry boundary.
- Never coerce invalid or missing required data into silent default values unless that default is an explicit, agreed business rule.
