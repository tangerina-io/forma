---
title: AccordionItem
description: "One item of an Accordion: a heading that opens its content."
order: 2
source: src/components/interactive/AccordionItem.astro
---

```ts
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";
```

## Examples

### Heading level

`headingTag` sets the heading's level, `h3` by default. An `h2` item is a section of its page, so it takes the size of
the section headings beside it.

<!-- render: _examples/accordion-item/levels.astro -->

<!-- code: _examples/accordion-item/levels.astro -->

### Open on load

With `open` the item is open when the page loads. In an `Accordion` that keeps one item open, use the set's `openFirst`
instead.

<!-- render: _examples/accordion-item/open.astro -->

<!-- code: _examples/accordion-item/open.astro -->

### Blocks in a column

With `stack` the body lays its blocks out as a column with space between them, for content other than flowing text,
such as a list and a button. `text` puts a faded lead at the top of the body, as wide as a section's text.

<!-- render: _examples/accordion-item/stack.astro -->

<!-- code: _examples/accordion-item/stack.astro -->

## Guidelines

- Place items inside an `Accordion`, even a single one: the set gives them their width and their one-at-a-time rule.
- An item needs both a `heading` and content; without either, it draws nothing.
- Leave `stack` off for paragraphs, which keep the space of flowing text between them.

## Accessibility

- The heading is a real heading inside the toggle, at the level `headingTag` sets, so a screen reader lists it among the
  page's headings.
- The arrow beside the heading is a picture only: the toggle itself tells a screen reader whether the item is open.

View the properties of `AccordionItem` in the [Components API Reference](/forma/api-references/components/interactive/#accordionitem).
