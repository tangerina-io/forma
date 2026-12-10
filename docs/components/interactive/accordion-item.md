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

<!-- live-example: components/interactive/accordion-item/levels -->

```astro
---
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-6">
  <Accordion>
    <AccordionItem heading="Previous versions" headingTag="h2">
      <Paragraph>Version 0.8 and older, with their release notes.</Paragraph>
    </AccordionItem>
  </Accordion>
  <Accordion>
    <AccordionItem heading="What is a tetrahedron?">
      <Paragraph>
        The small solid the engine splits each object into before it simulates
        it.
      </Paragraph>
    </AccordionItem>
  </Accordion>
</div>
```

### Open on load

With `open` the item is open when the page loads. In an `Accordion` that keeps one item open, use the set's `openFirst`
instead.

<!-- live-example: components/interactive/accordion-item/open -->

```astro
---
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Accordion single={false}>
  <AccordionItem heading="Before you start" open>
    <Paragraph>Install the plugin and sign in first.</Paragraph>
  </AccordionItem>
  <AccordionItem heading="System requirements">
    <Paragraph>A 64-bit computer with 8 GB of memory or more.</Paragraph>
  </AccordionItem>
</Accordion>
```

## Guidelines

- Place items inside an `Accordion`, even a single one: the set gives them their width and their one-at-a-time rule.
- An item needs both a `heading` and content; without either, it draws nothing.

## Accessibility

- The heading is a real heading inside the toggle, at the level `headingTag` sets, so the page's outline stays whole.
- The arrow beside the heading is a picture only: the toggle itself tells a screen reader whether the item is open.

View the properties of `AccordionItem` in the [Components API Reference](/forma/api-references/components/interactive/#accordionitem).
