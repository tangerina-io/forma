---
title: Marquee
description: A row of items that scrolls on its own, without end.
order: 5
source: src/components/interactive/Marquee.astro
---

```ts
import Marquee from "@tangerina-io/forma/components/interactive/Marquee.astro";
```

## Examples

### Tags

Short items, such as the file types an app opens, run in a strip with a pause button at its end. A short set spreads
across the strip.

<!-- render: _examples/marquee/tags.astro -->

<!-- code: _examples/marquee/tags.astro -->

### Backwards

`direction="backwards"` runs the strip the other way, for a second row under the first.

<!-- render: _examples/marquee/backwards.astro -->

<!-- code: _examples/marquee/backwards.astro -->

## Guidelines

- Use a marquee for a list that shows breadth, such as logos or supported tools, where no single item needs reading.
  Content the reader needs stays still on the page.
- One marquee or two per page. More pull the eye from everything else.

## Behavior

- The strip keeps the same pace however many items it holds: each item adds to its loop's length.
- Pictures and videos in the strip share one height, so every item stays on one line.
- The strip stops while something inside it has focus, so a link never moves away from the reader.
- For a reader who asked for less motion, the strip holds still until they start it with its button.

## Accessibility

- `label` names the strip for a screen reader. Write what the items are, such as "File types".
- The copy of the items that carries the loop is hidden from screen readers and the tab order, so each item is met once.
- The button at the end pauses and plays the strip, and says which it will do.

View the properties of `Marquee` in the [Components API Reference](/forma/api-references/components/interactive/#marquee).
