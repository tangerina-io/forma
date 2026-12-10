---
title: Paragraph
description: A paragraph in one of the type styles.
order: 4
source: src/components/typography/Paragraph.astro
---

```ts
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
```

## Examples

### Text styles

A paragraph takes the text style around it, or the one `variant` names: `large` for a lead, `main`, `small` for a note.
`maxWidth` keeps lines to a number of characters.

<!-- live-example: components/typography/paragraph/styles -->

```astro
---
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-4">
  <Paragraph variant="large" maxWidth={44}>
    Rubber bounces, metal dents and stays dented, and glass and concrete break
    into pieces.
  </Paragraph>
  <Paragraph maxWidth={52}>
    Every feature of the plugins and the SDKs is free up to 2,500 tetrahedrons
    per scene.
  </Paragraph>
  <Paragraph variant="small" class="color-faded">
    Prices are in US dollars and exclude tax.
  </Paragraph>
</div>
```

### Other elements

`tag` draws a `span` or a `div` in place of the `p`, for text in a heading's style that is not a heading, such as a
figure, and the small line under it.

<!-- live-example: components/typography/paragraph/tags -->

```astro
---
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-2">
  <Paragraph variant="h4" tag="div">2,500 tetrahedrons</Paragraph>
  <Paragraph variant="small" tag="span" class="color-faded">
    Free in every scene
  </Paragraph>
</div>
```

## Guidelines

- Use a paragraph for a line or two of text set on its own, such as a section's lead.
- For written HTML with several paragraphs, lists or links, use `RichText`, which spaces them.
- Keep text to a readable line, about 52 to 72 characters, with `maxWidth`.
- Fade a note with the `color-faded` class, never a new color.

## Behavior and accessibility

- A heading's style on a paragraph changes only its look: a screen reader still reads it as text.
- The component draws nothing without content.

View the properties of `Paragraph` in the [Components API Reference](/forma/api-references/components/typography/#paragraph).
