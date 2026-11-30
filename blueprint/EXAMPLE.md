# Blueprint Example & Altitude Calibration

Use this file to calibrate tone, length, and level of detail before drafting a Blueprint.

Your `/research` findings (exact function names, SQL columns, CLI flags, component names) are for you to verify that the plan is feasible and honest against the real codebase. Keep them out of the Blueprint unless a specific name is part of the product behavior or an external boundary the user cares about.

## Altitude Calibration: "How"

**Too technical (avoid):**
> - How: Add `parseCsvExportParams` in `src/api/transactions/validators.ts` using `z.object({ from: z.iso.date(), to: z.iso.date() })` with `.refine()` for `MAX_RANGE_DAYS = 90`, wire `GET /api/transactions/export` in `src/api/transactions/router.ts` calling `TransactionRepository.streamByDateRange(pool, tenantId, from, to)` and piping through `formatCsvRow` with RFC 4180 quote escaping and `Content-Disposition: attachment; filename="transactions.csv"`.

**Just right (aim for this):**
> - How: Add an export endpoint in the transactions backend module that accepts the active date range, validates it at the API boundary (rejecting ranges over 90 days), fetches matching transactions, and streams them back as a downloadable CSV file with special characters properly escaped.

## Full Example

```markdown
---
title: "Blueprint: Export Transaction History to CSV"
type: blueprint
parent_intent: docs/intent/20261130_export_transaction_history.md
status: Draft
last_updated: 2026-11-30
---

# Blueprint: Export Transaction History to CSV

Add a CSV download for filtered transaction history so users can open their records directly in a spreadsheet without copying rows manually.

## Where Things Stand

The transaction history page currently loads paginated rows from the transactions API and displays them in a table. There is no way to download the full filtered result as a file.

## Approach

Generate the CSV on the backend rather than in the browser so the downloaded file always matches the full filtered dataset, not just the current page. Validate the date range strictly at the API boundary before querying, and stream the CSV response directly so large exports stay responsive.

## Plan

### 1. CSV formatting and date-range rules
- Serves: Exported files open cleanly in spreadsheets, and requests outside the agreed 90-day limit fail clearly instead of timing out.
- How: Build the CSV formatting and date-range parsing rules in the transactions module. Reject invalid dates or ranges longer than 90 days up front with a clear validation error. Format each row with the agreed columns (date, description, category, amount, status) and escape commas, quotes, and newlines so values never break columns.
- Method: `tdd`, because date-range boundaries and CSV escaping rules are pure logic best locked down by behavior tests before writing implementation.
- Verification: Automated tests covering valid ranges, ranges over 90 days, empty results (header row only), and descriptions containing commas or quotes.
- Commit: `test: add transaction csv formatting and range rules`, `feat: implement transaction csv formatter and range guard`

### 2. Backend CSV export endpoint
- Serves: Users can download all matching transactions for their chosen date filter in one request.
- How: Expose a download endpoint in the transactions API that applies the range check, queries all matching records for the signed-in user, and streams the formatted CSV with download headers. Reuse the existing auth and filter logic so exported rows match what the user sees in the table.
- Method: `integration/e2e`, because this crosses authentication, database querying, and HTTP streaming together.
- Verification: Integration test against a test database confirming authorized downloads return the exact matching rows, unauthorized requests are rejected, and invalid ranges return a 400 error.
- Commit: `feat: add transaction csv export endpoint`

### 3. Export button in the transaction history UI
- Serves: Users can trigger the download directly from the transaction history page and get clear feedback if something is wrong.
- How: Add an "Export CSV" button in the transaction history toolbar that passes the active date filter to the export endpoint. Disable the button with a loading state while the download starts, and show any validation error in the existing page alert area.
- Method: `visual testing`, because this is UI layout and interaction that needs verification in a real browser across desktop and mobile viewports.
- Verification: Real browser screenshots on desktop and mobile showing the default button, loading state, validation error state, and a successful file download.
- Commit: `feat: add export csv button to transaction history page`

## Non-Goals

- Exporting to Excel (`.xlsx`) or PDF formats.
- Scheduled or emailed exports in the background.
- Custom column selection by the user.
```
