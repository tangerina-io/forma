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

<!-- live-example: components/item/pricing-plan/plans -->

```astro
---
import PricingPlan from "@tangerina-io/forma/components/item/PricingPlan.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
---

<Grid medium={2}>
  <PricingPlan
    headingTag="h4"
    heading="Free"
    price="$0"
    priceNote="forever"
    text="Every feature of the engine, for your own work."
    features={[
      "Blender and Maya plugins",
      "Up to 2,500 tetrahedrons per scene",
      "Every future version included",
    ]}
    buttonLabel="Download"
    buttonHref="/get-started"
  />
  <PricingPlan
    headingTag="h4"
    heading="Subscription"
    price="$14"
    priceNote="per month, or $79 per year"
    text="The whole engine, for as long as you subscribe."
    features={[
      "Blender and Maya plugins",
      "No tetrahedron limit",
      "Email support",
    ]}
    buttonLabel="Subscribe"
    buttonHref="/get-started"
    variant="featured"
  />
</Grid>
```

### Several buttons

Buttons in the default slot take the place of `buttonLabel`, for a plan with more than one action.

<!-- live-example: components/item/pricing-plan/actions -->

```astro
---
import PricingPlan from "@tangerina-io/forma/components/item/PricingPlan.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
---

<Grid medium={2}>
  <PricingPlan
    headingTag="h4"
    heading="Application"
    price="$499"
    priceNote="per app, then $99 per year"
    text="Ship the engine inside your own app, with <strong>every update</strong> for a year."
    features={[
      "C, Rust and Python SDKs",
      "No tetrahedron limit",
      "Priority email support",
    ]}
  >
    <ButtonWrapper marginTop="0">
      <Button element="link" href="/get-started">Buy license</Button>
      <Button element="link" href="/license" emphasis="secondary">
        View terms
      </Button>
    </ButtonWrapper>
  </PricingPlan>
</Grid>
```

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
