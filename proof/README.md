# Proof Skill

Interactive verification review in conversation: the agent proves its completed work with real evidence, checks UI changes in a real browser, and owns up plainly when something was missed or untested.

## Install

```bash
npx skills add dimsedra/skills --skill proof
```

## Features

- **Real Evidence Over File Summaries**: Proves observable behavior directly in conversation using tests, terminal runs, real output, or live browser verification for front-end work.
- **Two-Question Self-Check**: Before claiming anything is done, the agent asks itself: *"Did I actually do what was asked, the way it was wanted?"* and *"Can I prove it right now?"*
- **Plain Honesty Under Questioning**: Built for real back-and-forth review — if something was forgotten, misunderstood, or never tested, the agent owns up plainly instead of making excuses or silently editing code.

## Usage

Trigger via `/proof` when reviewing completed work:

```text
/proof
```
