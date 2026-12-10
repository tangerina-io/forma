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

Short items, such as the hosts and the SDKs a product supports, run in a strip with a pause button at its end. A short
set spreads across the strip.

<!-- live-example: components/interactive/marquee/tags -->

```astro
---
import Marquee from "@tangerina-io/forma/components/interactive/Marquee.astro";
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
---

<Marquee label="Hosts and SDKs">
  <Eyebrow variant="tag">Blender</Eyebrow>
  <Eyebrow variant="tag">Maya</Eyebrow>
  <Eyebrow variant="tag">C</Eyebrow>
  <Eyebrow variant="tag">Rust</Eyebrow>
  <Eyebrow variant="tag">Python</Eyebrow>
</Marquee>
```

### Backwards

`direction="backwards"` runs the strip the other way, for a second row under the first. Pictures and videos in the strip
share one height, so every item stays on one line.

<!-- live-example: components/interactive/marquee/backwards -->

```astro
---
import Marquee from "@tangerina-io/forma/components/interactive/Marquee.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Marquee label="What studios simulate" direction="backwards">
  <Paragraph variant="h5">Metal that dents</Paragraph>
  <Paragraph variant="h5">Glass that cracks</Paragraph>
  <Paragraph variant="h5">Wood that splinters</Paragraph>
  <Paragraph variant="h5">Rubber that bounces</Paragraph>
</Marquee>
```

## Guidelines

- Use a marquee for a list that shows breadth, such as logos or supported tools, where no single item needs reading.
  Content the reader needs stays still on the page.
- One marquee or two per page. More pull the eye from everything else.

## Behavior

- The strip keeps the same pace however many items it holds: each item adds to its loop's length.
- The strip stops while something inside it has focus, so a link never moves away from the reader.
- For a reader who asked for less motion, the strip holds still until they start it with its button.

## Accessibility

- `label` names the strip for a screen reader. Write what the items are, such as "Hosts and SDKs".
- The copy of the items that carries the loop is hidden from screen readers and the tab order, so each item is met once.
- The button at the end pauses and plays the strip, and says which it will do.

View the properties of `Marquee` in the [Components API Reference](/forma/api-references/components/interactive/#marquee).
