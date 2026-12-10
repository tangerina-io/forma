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

<!-- render: _examples/accordion/single.astro -->

<!-- code: _examples/accordion/single.astro -->

### Several open

With `single={false}` each item opens and closes on its own, for parts the reader compares. `openFirst` opens the first
item on load, so the set shows what it holds.

<!-- render: _examples/accordion/several.astro -->

<!-- code: _examples/accordion/several.astro -->

## Guidelines

- Use an accordion for content most readers skip, such as answers to questions or closed and archived items. Content
  everyone reads stays on the page, open.
- Write each heading as the question or the name the reader looks for, short enough for one line.
- For a few parts the reader switches between, use `Tabs`; for a long page of sections, use headings and a table of
  contents.

## Behavior

- Each item is a `details` element, so it opens and closes without JavaScript. A one-at-a-time set gives its items the
  same `name`, and the browser closes the others.
- The content grows open and shrinks closed in every browser, at the `--open-duration` pace.
- An `Accordion` holds `AccordionItem`s, and draws nothing when it has none.

## Accessibility

- The toggle takes focus with Tab, and Enter or Space opens and closes it.

View the properties of `Accordion` in the [Components API Reference](/forma/api-references/components/interactive/#accordion).
