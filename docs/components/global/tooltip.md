---
title: Tooltip
description: The one tooltip of a page, shown for elements that ask for it by attribute.
order: 8
source: src/components/global/Tooltip.astro
---

```ts
import Tooltip from "@tangerina-io/forma/components/global/Tooltip.astro";
```

## Examples

### Once per page

The layout writes one `Tooltip`, at the end of the `body`.

<!-- code: _examples/tooltip/layout.astro -->

### A short hint

`data-tooltip="…"` on an element shows its words on hover and on keyboard focus.

<!-- render: _examples/tooltip/hint.astro -->

<!-- code: _examples/tooltip/hint.astro -->

### Text cut off

`data-tooltip-overflow` on an element that cuts its text off, such as one with `truncate`, shows the whole text, only
while it is cut off.

<!-- render: _examples/tooltip/overflow.astro -->

<!-- code: _examples/tooltip/overflow.astro -->

## Accessibility and behavior

- A hint describes its element with `aria-describedby` while it shows, so a screen reader reads it after the element's
  name.
- The first tooltip waits half a second, as the browser's own does; moving on to the next one while one shows does not.
- It sits above its element, with its text lined up with the element's, and below when there is no room above.

## Guidelines

- Never use the `title` attribute for a tooltip.
- A hint never stands in for the element's name: a button drawn as a mark keeps its own label, and the hint repeats it.
- Keep a hint to a few words.

View the properties of `Tooltip` in the [Components API Reference](/forma/api-references/components/global/#tooltip).
