---
title: ResultList
description: The results of a search, as a page's list or in a search box.
order: 12
source: src/components/content/ResultList.astro
---

```ts
import ResultList from "@tangerina-io/forma/components/content/ResultList.astro";
```

## Examples

### On a page

A result shows where it lives, its title and the part of it that matched, then the text around the match with the
matched words marked.

<!-- render: _examples/result-list/page.astro -->

<!-- code: _examples/result-list/page.astro -->

### In a search box

The `compact` variant sets results closer, under a search field or in a search dialog.

<!-- render: _examples/result-list/compact.astro -->

<!-- code: _examples/result-list/compact.astro -->

### With an icon

A row that is not a page, such as one that asks the words, takes an `icon` before its title, as the action row of a
`SearchDialog` does.

<!-- render: _examples/result-list/icon.astro -->

<!-- code: _examples/result-list/icon.astro -->

## Guidelines

- Use `ResultList` for search results only. For a list of pages that is always the same, use links or a `Card` grid.
- `place` runs from the widest place in, such as the product, then the guide. Leave it out when every result lives in
  one place.
- Results that come as the reader types start from an empty list, filled with `resultItem` from `utils/result-list.ts`.
  An empty list draws nothing.
- `icon` is drawn with the page only: `resultItem` leaves it out. Use the icon of the search box's action row.

## Accessibility

- Each result is a single link, so a keyboard moves from result to result in one press. The arrows between places are
  hidden from screen readers, and spaces stand in for them.
- `excerpt` is HTML whose only tags are `mark` around the matched words: escape the rest of the text first.

View the properties of `ResultList` in the [Components API Reference](/forma/api-references/components/content/#resultlist).
