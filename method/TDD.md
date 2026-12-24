# Method: TDD

Build new behavior through a tight Red-Green-Refactor loop against the module's public API, using tests to shape the design and verify behavior before the implementation exists.

## How to Plan in the Blueprint

Use `tdd` when a step's inputs, expected outputs, failure modes, and public interface are clear enough to test before writing code. Shape the step's `Verification` around running the public-API test suite across the scenarios that matter (normal flow, real edge cases, failure paths, and core invariants), and plan atomic `Commit` steps that reflect incremental delivery.

## How to Execute

Work one scenario at a time through three steps — never batch all tests and all production code together:

1. **Red (Write a failing test first):** Write a test that calls the module's public entry point (exported function, HTTP endpoint, or public interface) for a concrete user or business scenario (for example, "rejects checkout when cart exceeds credit limit"). Run the test runner and watch it fail for the exact reason you expect. If it passes immediately or fails on a broken import or syntax typo, fix the test until it fails on the missing behavior.
2. **Green (Make the test pass with minimal code):** Write the simplest, most direct production code that makes the failing test pass. Skip speculative abstractions, extra config flags, or future-proofing for scenarios you have not tested yet. Run the test runner to confirm it turns green.
3. **Refactor (Clean up while staying green):** With the test passing, clean up duplication, favor early returns over deep nesting, and make variable and function names clear. Re-run the tests after each change to prove the external behavior stayed intact.

Repeat this loop for the real scenarios the step needs to handle: the normal happy path, boundary conditions, explicit error paths, and core domain invariants.

## Guardrails

- Test through the public API. Never export private helpers or internal state just to test them, and never assert on internal call sequences (`toHaveBeenCalledWith`) unless firing an external side effect is the business requirement itself.
- Write sociable tests: use real instances of internal domain collaborators and only stub or mock external I/O boundaries (databases, third-party APIs, network calls, or the system clock).
- Keep test setup explicit and local to the test file rather than hiding context inside shared, magical fixtures.
