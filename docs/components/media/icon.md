---
title: Icon
description: An SVG icon at one of the set sizes, in the color of the text.
order: 2
source: src/components/media/Icon.astro
---

```ts
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
```

## Examples

### Sizes

`small`, `medium`, the default, `large` and `huge`, for a product icon. Every icon has one 24 by 24 frame, so each
sits the same at every size.

<!-- render: ../../examples/icon/sizes.astro -->

### In text and bleeding

`inline` sets the icon in a line of text, at the text's size, and always bleeds. `bleed` draws the frame's middle four
fifths across the whole size, for marks that reach the edges of their room, such as a check beside text. The second
check is drawn larger in the same room.

<!-- render: ../../examples/icon/in-text.astro -->

### Weight

An icon takes the weight of the words around it, as it takes their color: in `weight-medium` its lines are half again
as thick, and in `weight-bold` twice as thick. A weight class on the icon itself sets its own.

<!-- render: ../../examples/icon/weight.astro -->

### Named and full width

The shield has an `aria-label`, so screen readers read it. `full-width` fills the width of its box; utilities such as
`color-accent` color it.

<!-- render: ../../examples/icon/labelled.astro -->

## Accessibility and behavior

- The icon takes the color of the text around it. With no `aria-label` or `aria-labelledby` it is hidden from screen
  readers, as most icons sit beside words that say the same. Named, it is an image (`role="img"`), read by its name.
- Nothing renders without `src`.

## Guidelines

- Import the SVG from `@tangerina-io/forma/assets/icons/` and pass it as `src`. The [Icons](/forma/foundations/icons/)
  page shows every one.
- Name an icon that stands alone and carries meaning, such as a status; leave a decorative one unnamed.

View the properties of `Icon` in the [Components API Reference](/forma/api-references/components/media/#icon).
