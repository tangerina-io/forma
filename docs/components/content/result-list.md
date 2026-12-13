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

<!-- render: ../../examples/result-list/page.astro -->

### In a search box

The `compact` variant sets results closer, under a search field or in a search dialog.

<!-- render: ../../examples/result-list/compact.astro -->

### With an icon and a hint

A row that is not a page, such as one that asks the words, takes an `icon` before its title, as the action row of a
`SearchDialog` does, and a `hint` at its end when a key opens it, such as Enter in the field above.

<!-- render: ../../examples/result-list/icon.astro -->

## Guidelines

- Use `ResultList` for search results only. For a list of pages that is always the same, use links or a `Card` grid.
- `place` runs from the widest place in, such as the product, then the guide. Leave it out when every result lives in
  one place.
- Results that come as the reader types start from an empty list, filled with `resultItem` from `utils/result-list.ts`.
  An empty list draws nothing.
- `icon` and `hint` are drawn with the page only: `resultItem` leaves them out. Use the icon of the search box's action
  row, and `corner-down-left.svg` for Enter.
- Show `hint` only while the key opens the row, such as while the field above has focus, on a screen with a keyboard.

## Accessibility

- Each result is a single link, so a keyboard moves from result to result in one press. The arrows between places are
  hidden from screen readers, and spaces stand in for them.
- `excerpt` is HTML whose only tags are `mark` around the matched words: escape the rest of the text first.

View the properties of `ResultList` in the [Components API Reference](/forma/api-references/components/content/#resultlist).
