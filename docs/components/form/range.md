---
title: Range
description: A slider that picks a number between two bounds.
order: 10
source: src/components/form/Range.astro
---

```ts
import Range from "@tangerina-io/forma/components/form/Range.astro";
```

## Examples

### Bounds and steps

`min`, `max` and `step` set the numbers the slider takes; it starts at `value`, or at the midpoint. While it moves, the
value shows under it, with its `unit`.

<!-- live-example: components/form/range/default -->

```astro
---
import Range from "@tangerina-io/forma/components/form/Range.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-6">
  <Range label="Seats" min={1} max={25} value={3} />
  <Range label="Damping" unit="%" value={20} />
  <Range label="Substeps" min={2} max={32} step={2} value={8} required />
</div>
```

### Bare

With `labelHidden` and `valueHidden` only the slider shows, for a control whose place says what it does, such as the
zoom of `PictureField`.

<!-- live-example: components/form/range/hidden -->

```astro
---
import Range from "@tangerina-io/forma/components/form/Range.astro";
---

<Range label="Zoom" min={100} max={400} value={150} labelHidden valueHidden />
```

## Guidelines

- Use a slider where the feel of the value matters more than the exact number, such as a zoom or a strength, or where
  the bounds are close.
- For an exact number from a wide range, such as a price, use an `Input` of the `number` variant.
- Keep the label even when it is hidden: a screen reader reads it.

## Behavior and accessibility

- It is a native range input under its drawing, so the arrow keys, Page Up and Page Down, Home and End move it.
- The value shows for a whole drag, and stays a moment after the release so the last number can be read. A key press
  shows it for each step.
- The id defaults to `range-` and the label's slug; give an `id` when two sliders share a label.

View the properties of `Range` in the [Components API Reference](/forma/api-references/components/form/#range).
