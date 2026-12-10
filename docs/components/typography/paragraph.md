---
title: Paragraph
description: A paragraph in one of the type styles.
order: 5
source: src/components/typography/Paragraph.astro
---

```ts
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
```

## Examples

### Text styles

A paragraph takes the text style around it, or the one `variant` names: `large` for a lead, `main`, `small` for a note.
`maxWidth` keeps lines to a number of characters.

<!-- render: _examples/paragraph/styles.astro -->

<!-- code: _examples/paragraph/styles.astro -->

### Other elements

`tag` draws a `span` or a `div` in place of the `p`, for text in a heading's style that is not a heading, such as a
figure, and the small line under it.

<!-- render: _examples/paragraph/tags.astro -->

<!-- code: _examples/paragraph/tags.astro -->

## Guidelines

- Use a paragraph for a line or two of text set on its own, such as a section's lead.
- For written HTML with several paragraphs, lists or links, use `RichText`, which spaces them.
- Keep text to a readable line, about 45 to 60 characters, with `maxWidth`.
- Fade a note with the `color-faded` class, never a new color.

## Behavior and accessibility

- A heading's style on a paragraph changes only its look: a screen reader still reads it as text.
- The component draws nothing without content.

View the properties of `Paragraph` in the [Components API Reference](/forma/api-references/components/typography/#paragraph).
