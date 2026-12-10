---
title: Eyebrow
description: The short line over a heading that says where it sits.
order: 2
source: src/components/typography/Eyebrow.astro
---

```ts
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
```

## Examples

### Over a heading

A short line in the small text style, set over the heading it leads, in a `ContentWrapper`.

<!-- render: _examples/eyebrow/default.astro -->

<!-- code: _examples/eyebrow/default.astro -->

### Tags

The `tag` variant draws the words on a round, filled box, for a label such as a state or a role. `tag="span"` keeps a
row of them inline, and makes the whole eyebrow a `span`, so it may sit in a line of text, a label or a table cell.

<!-- render: _examples/eyebrow/tag.astro -->

<!-- code: _examples/eyebrow/tag.astro -->

### Centered

An eyebrow follows the alignment of the `ContentWrapper` it sits in.

<!-- render: _examples/eyebrow/centered.astro -->

<!-- code: _examples/eyebrow/centered.astro -->

## Guidelines

- Use an eyebrow to say where a section sits, such as its product or its kind: "Example app", "Tutorial". Keep it to
  two or three words.
- Do not use it in place of a heading, nor for a sentence: it is read before the heading, not as one.
- Use the `tag` variant for a label, and `Notice` for news the reader must act on.

## Behavior and accessibility

- It is a paragraph by default. Set `tag` to a heading level only when the eyebrow is itself the heading of what
  follows.
- The component draws nothing without content.

View the properties of `Eyebrow` in the [Components API Reference](/forma/api-references/components/typography/#eyebrow).
