---
title: SectionHeader
description: A section's title and the faded text under it, at the top of the section.
order: 13
source: src/components/content/SectionHeader.astro
---

```ts
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";
```

## Examples

### A title and its text

The `heading` is an `h2` that links to itself on hover, and the `text` sits under it, faded, kept to 60 characters a
line.

<!-- render: _examples/section-header/text.astro -->

<!-- code: _examples/section-header/text.astro -->

### Two paragraphs, or a link

The default slot takes the place of `text` for one or two `Paragraph`s, or for a sentence that holds a link.

<!-- render: _examples/section-header/paragraphs.astro -->

<!-- code: _examples/section-header/paragraphs.astro -->

### Beside the section's buttons

In a `ContentWrapper` with the `auto-width` variant, the buttons that act on the section sit at the end of the row.

<!-- render: _examples/section-header/buttons.astro -->

<!-- code: _examples/section-header/buttons.astro -->

## Guidelines

- Open each section of a page with one `SectionHeader`, so section titles take the same size, color, width and space on
  every site.
- Leave out the text when the title says enough, such as Details. Otherwise say what the section holds or what its
  buttons change, in one or two short paragraphs.
- Headings inside a document, a card, a dialog or a form are a `Heading`, not a section header.

## Accessibility and behavior

- An `h2` takes its `id` from `headingAttrs`, or an id from its text, and shows the link to it on hover. A lower level
  set with `tag` keeps the same size and shows no link.
- It draws nothing without a `heading`.

View the properties of `SectionHeader` in the [Components API Reference](/forma/api-references/components/content/#sectionheader).
