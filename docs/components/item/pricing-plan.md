---
title: PricingPlan
description: "One plan of a price table: its price, what it includes and its button."
order: 2
source: src/components/item/PricingPlan.astro
---

```ts
import PricingPlan from "@tangerina-io/forma/components/item/PricingPlan.astro";
```

## Examples

### Default and featured

Each plan shows its name, its price with a note on how often it is paid, a line of text, what it includes, and a button.
The `featured` plan is outlined and its button is the primary one.

<!-- render: _examples/pricing-plan/plans.astro -->

<!-- code: _examples/pricing-plan/plans.astro -->

### Several buttons

Buttons in the default slot take the place of `buttonLabel`, for a plan with more than one action; the plan lines
them up at its foot.

<!-- render: _examples/pricing-plan/actions.astro -->

<!-- code: _examples/pricing-plan/actions.astro -->

## Guidelines

- Put plans side by side in a `Grid`, cheapest first. Plans of one grid line up, their buttons at the foot.
- Feature one plan at most: the one most readers should pick.
- Write the price as shown, with its currency sign, and say how often it is paid in `priceNote`. Keep the lines of
  `features` in the same order on every plan.
- For a product with one price, use a `Card` instead.

## Behavior

- A plan draws nothing without a `heading` and a `price`. Its button is hidden with no `buttonLabel` and nothing in the
  default slot.

View the properties of `PricingPlan` in the [Components API Reference](/forma/api-references/components/item/#pricingplan).
