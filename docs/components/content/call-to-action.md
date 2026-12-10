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

<!-- render: _examples/call-to-action/brand.astro -->

<!-- code: _examples/call-to-action/brand.astro -->

### Other themes

With `theme="inherit"` the band is filled like a card in the theme around it, for a quieter close. `light` and `dark`
draw it in that theme on any page, and `invert` in the theme opposite the page's.

<!-- render: _examples/call-to-action/themes.astro -->

<!-- code: _examples/call-to-action/themes.astro -->

## Guidelines

- Use `CallToAction` once, at the end of a page, for the step a reader takes after reading it. Put it in a `Section`
  of its own with `paddingTop="small"`.
- Keep the title short and the text to a sentence or two. One or two buttons: the step itself, and a way to learn more.
- For a choice in the middle of a page, use a `Card` or a `ButtonWrapper` instead.

## Behavior

- The band draws nothing without a `heading`. Its title is an h2 and its words are centered.
- `heading` and `text` take inline markup, such as `<strong>`; never put text a reader typed in them.

View the properties of `CallToAction` in the [Components API Reference](/forma/api-references/components/content/#calltoaction).
