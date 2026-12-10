---
title: CallToAction
description: A band that closes a page with a title, a line of text and its buttons.
order: 2
source: src/components/content/CallToAction.astro
---

```ts
import CallToAction from "@tangerina-io/forma/components/content/CallToAction.astro";
```

## Examples

### Brand

By default the band is drawn in the `brand` theme, on the brand surface. Its buttons go in the default slot, the first
one primary.

<!-- live-example: components/content/call-to-action/brand -->

```astro
---
import CallToAction from "@tangerina-io/forma/components/content/CallToAction.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<CallToAction
  heading="Start for free"
  text="Every feature is free up to 2,500 tetrahedrons per scene."
>
  <Button element="link" href="/get-started">Download</Button>
  <Button element="link" href="/components" emphasis="secondary">
    View pricing
  </Button>
</CallToAction>
```

### Other themes

With `theme="inherit"` the band is filled like a card in the theme around it, for a quieter close. `light` and `dark`
draw it in that theme on any page, and `invert` in the theme opposite the page's.

<!-- live-example: components/content/call-to-action/themes -->

```astro
---
import CallToAction from "@tangerina-io/forma/components/content/CallToAction.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <CallToAction
    theme="inherit"
    heading="Questions before you buy?"
    text="The documentation covers every license, plugin and SDK."
  >
    <Button element="link" href="/get-started">Read the documentation</Button>
  </CallToAction>
  <CallToAction
    theme="dark"
    heading="Ship the engine in your app"
    text="One Application license per app, with every update for a year."
  >
    <Button element="link" href="/components">View pricing</Button>
  </CallToAction>
</div>
```

## Guidelines

- Use `CallToAction` once, at the end of a page that sells or explains a product, for the step a reader takes after
  reading it.
- Keep the title short and the text to one line. One or two buttons: the step itself, and a way to learn more.
- For a choice in the middle of a page, use a `Card` or a `ButtonWrapper` instead.

## Behavior

- The band draws nothing without a `heading`. Its title is an h2 and its words are centered.
- `heading` and `text` take inline markup, such as `<strong>`; never put text a reader typed in them.

View the properties of `CallToAction` in the [Components API Reference](/forma/api-references/components/content/#calltoaction).
