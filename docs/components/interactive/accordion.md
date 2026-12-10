---
title: Accordion
description: A set of items that open and close, one or several at a time.
order: 1
source: src/components/interactive/Accordion.astro
---

```ts
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";
```

## Examples

### One at a time

By default an `Accordion` keeps one item open: opening an item closes the one before. Use it for questions and answers,
where the reader looks for one answer.

<!-- live-example: components/interactive/accordion/single -->

```astro
---
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Accordion>
  <AccordionItem heading="What does Free include?">
    <Paragraph>Every feature, up to 2,500 tetrahedrons per scene.</Paragraph>
  </AccordionItem>
  <AccordionItem heading="Can I move a license to a new computer?">
    <Paragraph>Yes. Remove the old device on the Account site first.</Paragraph>
  </AccordionItem>
  <AccordionItem heading="Does Deformable work offline?">
    <Paragraph>
      Yes, for up to 7 days. Deformable checks the license again the next time
      the computer is online.
    </Paragraph>
  </AccordionItem>
</Accordion>
```

### Several open

With `single={false}` each item opens and closes on its own, for parts the reader compares. `openFirst` opens the first
item on load, so the set shows what it holds.

<!-- live-example: components/interactive/accordion/several -->

```astro
---
import Accordion from "@tangerina-io/forma/components/interactive/Accordion.astro";
import AccordionItem from "@tangerina-io/forma/components/interactive/AccordionItem.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Accordion single={false} openFirst>
  <AccordionItem heading="Blender">
    <Paragraph>Blender 4.2 or later, on macOS, Linux and Windows.</Paragraph>
  </AccordionItem>
  <AccordionItem heading="Maya">
    <Paragraph>Maya 2027, on macOS, Linux and Windows.</Paragraph>
  </AccordionItem>
  <AccordionItem heading="SDKs">
    <Paragraph>C, Rust and Python, on 64-bit Arm and x64.</Paragraph>
  </AccordionItem>
</Accordion>
```

## Guidelines

- Use an accordion for content most readers skip, such as answers to questions. Content everyone reads stays on the
  page, open.
- Write each heading as the question or the name the reader looks for, short enough for one line.
- For a few parts the reader switches between, use `Tabs`; for a long page of sections, use headings and a table of
  contents.

## Behavior

- Each item is a `details` element, so it opens and closes without JavaScript. A one-at-a-time set gives its items the
  same `name`, and the browser closes the others.
- The content grows open and shrinks closed in every browser, at the `--open-duration` pace.
- An `Accordion` holds `AccordionItem`s, and draws nothing when it has none.

## Accessibility

- Each item's heading sits inside its toggle, so a screen reader lists it among the page's headings and reads whether
  the item is open. Set its level to fit the page with `headingTag` on the item.
- The toggle takes focus with Tab, and Enter or Space opens and closes it.

View the properties of `Accordion` in the [Components API Reference](/forma/api-references/components/interactive/#accordion).
