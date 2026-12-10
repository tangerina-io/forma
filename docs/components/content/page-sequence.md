---
title: PageSequence
description: Links to the page before and the page after, at the end of a guide.
order: 11
source: src/components/content/PageSequence.astro
---

```ts
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";
```

## Examples

### Both pages

Each link is a box with a word over its title: the page before on the left, the page after on the right.

<!-- render: _examples/page-sequence/both.astro -->

<!-- code: _examples/page-sequence/both.astro -->

### One side only

On the first page, leave out `previous`: the next page keeps its place on the right.

<!-- render: _examples/page-sequence/first.astro -->

<!-- code: _examples/page-sequence/first.astro -->

## Guidelines

- Use `PageSequence` at the end of a page that is read in order, such as a guide or a tutorial, with the order of its
  sidebar.
- Give each link its page's title. For a page in another group of the sidebar, add the group's name, such as
  `Overview – Python`, since two groups can hold pages of the same title.
- Leave it off pages that are not read in order, such as an account's settings.
- `previousLabel` and `nextLabel` change the words over the titles, for a site in another language.

## Accessibility

- The links are a `nav` named by `label`, and carry `rel="prev"` and `rel="next"`.
- The arrows are hidden from screen readers.

## Behavior

- It draws nothing with neither `previous` nor `next`. It brings its own space and line above it, to set it apart from
  the page's text.

View the properties of `PageSequence` in the [Components API Reference](/forma/api-references/components/content/#pagesequence).
