# Blueprint Example & Altitude Calibration

Use this file to calibrate tone, length, and level of detail before drafting a Blueprint.

Your `/research` findings (exact function names, SQL columns, CLI flags, component names) are for you to verify that the plan is feasible and honest against the real codebase. Keep them out of the Blueprint unless a specific name is part of the product behavior or an external boundary the user cares about.

## Altitude Calibration: "How"

**Too technical (avoid):**
> - How: Add `validatePromoCode(ctx, pool, code, cart)` in `src/promotions/validator.ts` querying `promo_codes WHERE code = $1 AND expires_at > NOW()` with `SELECT ... FOR UPDATE`, checking `redemption_count < max_redemptions` and `cart.subtotalCents >= promo.minSpendCents`, then returning `PromoResult.Rejected(Reason.EXPIRED)` or `PromoResult.Valid`.

**Just right (aim for this):**
> - How: Add a promo validation check in the promotions module that verifies whether a code is active, still within its redemption limit, and meets the cart's minimum spend. Reject ineligible codes with a clear reason and pass eligible codes forward for pricing.

## Altitude Calibration: Pseudocode

**Too code-like (avoid):**
```text
fn calcTotal(cart: CartDto, promos: Vec<PromoRow>) -> Result<i64, PricingErr>:
  let mut sub = cart.items.iter().map(|i| i.unit_price_cents * i.qty).sum()
  for p in promos.into_iter().filter(|p| p.scope == Scope::Item):
    sub -= apply_item_promo_tx(&mut db, &cart, p)?
  Ok(std::cmp::max(0, sub))
```

**Just right (aim for this):**
```text
Start with raw cart subtotal (sum of item price * quantity)
Apply each eligible item-level discount to its matching items
Apply the cart-level discount (if any) to the remaining subtotal
Cap total combined discount at the promotion maximum (if set)
Set final total to max(0, raw subtotal - total discount)
Return item discounts, cart discount, total discount, and final total
```

## Full Example

Notice how `Approach` stays plain text for the general direction, Step 1's `How` uses a `flowchart` for branching validation rules, Step 2's `How` uses domain-level `pseudocode` for ordered calculations and caps, Step 3's `How` uses a `sequenceDiagram` for a multi-component checkout handoff, and Step 4 stays plain text because it is a straightforward UI change.

````markdown
---
title: "Blueprint: Checkout Promotion & Order Pricing"
type: blueprint
parent_intent: docs/intent/20261207_checkout_promotions.md
status: Draft
last_updated: 2026-12-07
---

# Blueprint: Checkout Promotion & Order Pricing

Let customers apply promotional discounts at checkout with clear eligibility feedback and predictable stacking rules, while preventing over-discounting or leaked promo redemptions when payment fails.

## Where Things Stand

Checkout currently calculates order totals straight from item prices with no promotion support. Support staff manually issue partial refunds after purchase whenever a customer asks to apply a campaign code.

## Approach

Split promotion handling into three clear parts: validate whether a promo code is eligible for the cart, calculate the final discounted total using one deterministic rule order, and reserve the promo redemption atomically during checkout submission so failed payments release the redemption automatically.

## Plan

### 1. Promo code eligibility checks in the promotions module
- Serves: Expired, exhausted, or under-minimum promo codes are rejected immediately with a specific reason the customer can act on.
- How: Add a promo eligibility check in the promotions domain module. Parse the submitted promo code and cart summary at the boundary, then verify in order that the code exists and is within its active date window, has remaining redemptions, and meets the cart's minimum spend threshold. Return either an accepted promotion or the exact rejection reason.

  ```mermaid
  flowchart LR
    A["Submitted promo code"] --> B{"Exists and active?"}
    B -- "No" --> C["Reject: expired or invalid"]
    B -- "Yes" --> D{"Redemptions left?"}
    D -- "No" --> E["Reject: usage limit reached"]
    D -- "Yes" --> F{"Meets minimum spend?"}
    F -- "No" --> G["Reject: minimum spend not met"]
    F -- "Yes" --> H["Accept promotion"]
  ```
- Method: `tdd`, because the eligibility checks and precedence of rejection reasons are pure business rules best locked down with behavior tests first.
- Verification: Automated tests covering valid codes, expired codes, exhausted codes, under-minimum carts, and codes failing multiple checks at once.
- Commit: `test: add promo eligibility validation scenarios`, `feat: implement promo code eligibility checks`

### 2. Deterministic discount stacking and total calculation
- Serves: Combined discounts follow a predictable order, respect maximum discount caps, and never produce a negative order total.
- How: Add the order pricing calculator in the promotions domain module. Given the cart items and accepted promotions, apply item-level discounts first, apply any cart-level discount to the remaining subtotal, cap the combined discount if a maximum cap is configured, and floor the payable total at zero.

  ```text
  Start with raw subtotal = sum of (item price * item quantity)
  Set item discount total = 0

  For each eligible item-level promotion:
    Compute discount on matching items only
    Add to item discount total

  Set remaining subtotal = max(0, raw subtotal - item discount total)
  Set cart discount = 0

  If a cart-level promotion is present:
    Compute cart discount against remaining subtotal

  Set total discount = item discount total + cart discount
  If a maximum discount cap applies:
    Set total discount = min(total discount, maximum discount cap)

  Set final total = max(0, raw subtotal - total discount)
  Return breakdown (raw subtotal, item discount, cart discount, total discount, final total)
  ```
- Method: `tdd`, because stacking order, capping, and zero-floor boundaries are pure arithmetic rules where edge cases are easiest to verify through unit behavior tests.
- Verification: Automated tests covering item-only promos, cart-only promos, stacked item + cart promos, cap enforcement, and discounts exceeding the cart subtotal.
- Commit: `test: add discount stacking and cap scenarios`, `feat: implement deterministic order pricing calculator`

### 3. Reserve promo redemption and charge order during checkout
- Serves: Checkout charges the exact discounted total, records the breakdown on the order, and releases the promo redemption if payment fails.
- How: Update the checkout submission flow in the orders API to re-validate the promo and recalculate the total server-side, reserve one redemption in the database before calling the payment gateway, and persist the order with its discount breakdown once payment succeeds. If payment is declined or errors out, release the reserved redemption so the customer or other shoppers do not lose a usage slot.

  ```mermaid
  sequenceDiagram
    participant API as Checkout API
    participant Promo as Promotions Module
    participant DB as Database
    participant Pay as Payment Gateway

    API->>Promo: Validate promo & compute final total
    Promo-->>API: Validated breakdown & final total
    API->>DB: Reserve promo redemption
    API->>Pay: Charge final total
    alt Payment succeeds
      Pay-->>API: Payment confirmed
      API->>DB: Save order & discount breakdown
    else Payment fails
      Pay-->>API: Payment declined or error
      API->>DB: Release promo redemption
    end
  ```
- Method: `integration/e2e`, because this crosses the checkout API boundary, database reservation state, and payment gateway response handling together.
- Verification: Integration tests against a test database with a stubbed payment gateway confirming successful orders save the exact discount breakdown and decrement usage once, while failed payments release the reservation cleanly.
- Commit: `feat: integrate promo redemption and pricing into checkout submission`

### 4. Display promo input, discount breakdown, and rejection reasons at checkout
- Serves: Customers can enter a promo code, see exactly how their total changed, or see why a code was not accepted.
- How: Update the checkout summary view to include a promo code input, inline rejection messages when a code is ineligible, and itemized discount lines above the final payable total, matching the visual guidelines in `docs/design/brand.md`.
- Method: `visual testing`, because this is UI layout, error messaging clarity, and readability across desktop and mobile viewports.
- Verification: Real browser screenshots on desktop and mobile showing an applied stacked discount breakdown and an inline rejected promo message.
- Commit: `feat: display promo code input and discount breakdown in checkout UI`

## Non-Goals

- Automatic promo code discovery or best-coupon recommendation.
- Stacking more than one cart-level promo code on the same order.
- Retroactive promo application on already-completed orders.
````
