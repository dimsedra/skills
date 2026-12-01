# Blueprint Example & Altitude Calibration

Use this file to calibrate tone, length, and level of detail before drafting a Blueprint.

Your `/research` findings (exact function names, SQL columns, CLI flags, component names) are for you to verify that the plan is feasible and honest against the real codebase. Keep them out of the Blueprint unless a specific name is part of the product behavior or an external boundary the user cares about.

## Altitude Calibration: "How"

**Too technical (avoid):**
> - How: Add `evaluateOrderEligibility` in `src/orders/eligibility.ts` checking `order.paymentStatus === 'VERIFIED'` and `inventoryRepo.hasActiveReservation(pool, order.id)` inside a `SELECT ... FOR UPDATE` transaction, then dispatch `OrderHeldEvent` with `HoldReason.AWAITING_RESTOCK` or insert into `fulfillment_queue` with `status = 'READY'`.

**Just right (aim for this):**
> - How: Add an eligibility check in the orders module that verifies both payment and stock reservation before an order enters fulfillment. Keep unpaid orders in pending payment, hold paid orders with missing stock for restock with a clear reason, and pass fully verified orders into the fulfillment queue.

## Full Example

Notice how `Approach` stays plain text for the general direction, Step 1's `How` uses a `flowchart` for branching decision rules, Step 2's `How` uses a `sequenceDiagram` for a multi-component handoff, and Step 3 stays plain text because it is a straightforward UI change.

````markdown
---
title: "Blueprint: Order Fulfillment Eligibility Gate"
type: blueprint
parent_intent: docs/intent/20261201_order_fulfillment_gate.md
status: Draft
last_updated: 2026-12-01
---

# Blueprint: Order Fulfillment Eligibility Gate

Ensure only orders with both verified payment and reserved stock enter the fulfillment queue, so the warehouse never ships unpaid or out-of-stock items and operators can see why an order is waiting.

## Where Things Stand

Submitted orders currently move straight into the fulfillment queue as soon as checkout finishes. When payment confirmation lags or stock runs out mid-checkout, warehouse staff pick orders that later have to be cancelled manually.

## Approach

Place an eligibility gate in the orders module before any order enters fulfillment. Only orders with verified payment and reserved stock move into fulfillment. Orders missing payment stay pending payment, and orders with verified payment but insufficient stock are held for restock with an explicit reason so operators know what to act on.

## Plan

### 1. Eligibility decision rules in the orders module
- Serves: Unpaid or unreserved orders never reach fulfillment, and every held order records the exact reason it stopped.
- How: Add the fulfillment eligibility check in the orders domain module. Parse incoming order state at the boundary and classify each submitted order into one of three outcomes: pending payment when payment is not verified, held for restock when payment is verified but stock is not reserved, or ready for fulfillment when both checks pass.

  ```mermaid
  flowchart LR
    A["Submitted order"] --> B["Parse order state"]
    B --> C{"Payment verified?"}
    C -- "No" --> D["Pending payment"]
    C -- "Yes" --> E{"Stock reserved?"}
    E -- "No" --> F["Held for restock"]
    E -- "Yes" --> G["Ready for fulfillment"]
  ```
- Method: `tdd`, because the three eligibility outcomes and their boundary combinations are pure business rules best locked down by behavior tests first.
- Verification: Automated tests covering verified payment with reserved stock, unverified payment, verified payment with missing stock, and missing both.
- Commit: `test: add order fulfillment eligibility scenarios`, `feat: implement order fulfillment eligibility gate`

### 2. Wire the gate into order submission and persistence
- Serves: Submitted orders follow the new gate end to end and persist their status and hold reason cleanly.
- How: Update the order submission flow in the orders API so every submitted order runs through the eligibility gate first. Persist the resulting status (pending payment, held for restock, or ready for fulfillment) and any hold reason to the database for every order so downstream services and the dashboard read one source of truth, and enqueue the order into the fulfillment queue only when it is ready for fulfillment.

  ```mermaid
  sequenceDiagram
    participant API as Orders API
    participant Gate as Eligibility Gate
    participant DB as Database
    participant Queue as Fulfillment Queue

    API->>Gate: Evaluate submitted order
    Gate-->>API: Status & hold reason
    API->>DB: Save status & hold reason
    alt Ready for fulfillment
      API->>Queue: Enqueue order
    else Pending payment or held for restock
      Note over API,DB: Stop here (dashboard reads status from DB)
    end
  ```

- Method: `integration/e2e`, because this crosses the submission boundary, database persistence, and fulfillment queue handoff together.
- Verification: Integration tests against a test database confirming only fully eligible orders appear in the fulfillment queue, while held and pending orders keep their exact status and reason.
- Commit: `feat: enforce eligibility gate on order submission`

### 3. Show hold status and reason in the operations dashboard
- Serves: Warehouse and operations staff can immediately see why an order is waiting instead of investigating missing queue items.
- How: Update the orders list and order detail view in the operations dashboard to display pending payment and held-for-restock badges along with the recorded hold reason, matching the visual guidelines in `docs/design/brand.md`.
- Method: `visual testing`, because this is UI layout, status visibility, and readability across desktop and mobile viewports.
- Verification: Real browser screenshots on desktop and mobile showing orders across all three states (pending payment, held for restock with reason, and in fulfillment).
- Commit: `feat: display order hold status and reason in operations dashboard`

## Non-Goals

- Automatic restock purchasing or supplier notifications.
- Partial shipment splitting when only some items in an order are in stock.
- Changing payment provider webhook handling.
````
