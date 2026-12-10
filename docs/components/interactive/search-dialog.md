---
title: SearchDialog
description: A search field that opens in a box over the page, with its results.
order: 8
source: src/components/interactive/SearchDialog.astro
---

```ts
import SearchDialog from "@tangerina-io/forma/components/interactive/SearchDialog.astro";
```

## Examples

### Compact

The default trigger fits a nav bar. `scope` shows what the search keeps to, such as a product's version, as a chip in
the field that the reader can remove.

<!-- render: _examples/search-dialog/compact.astro -->

<!-- code: _examples/search-dialog/compact.astro -->

### Large, with an action

The `large` trigger leads a page. `action` adds a row above the results that takes the words elsewhere, such as Ask, to
`actionHref` with the words as `q`.

<!-- render: _examples/search-dialog/large.astro -->

<!-- code: _examples/search-dialog/large.astro -->

### Icon only

The `icon-only` trigger is a search button for a phone's top bar. Its `label` is its accessible name.

<!-- render: _examples/search-dialog/icon-only.astro -->

<!-- code: _examples/search-dialog/icon-only.astro -->

### Answering a search

The dialog has no search engine of its own. For each search it sends `SEARCH_EVENT` from `utils/search-dialog.ts` on its
root; the page's script answers through `respond` with the results to list. Try "card" or "color".

<!-- render: _examples/search-dialog/results.astro -->

<!-- code: _examples/search-dialog/results.astro -->

## Guidelines

- One search box per site, in the nav, and a `large` one where a page leads with search. For a search inside one list,
  use `SearchPager`.
- `href` is the page that lists every result. Enter in the field and the "View all results" link open it with the words
  as `q`.
- Change the scope from a script with `showScope`, and search again with `searchAgain`, both from
  `utils/search-dialog.ts`.

## Behavior

- Command K on a Mac, Control K elsewhere, opens the first search box the page shows. The trigger shows the keys of the
  reader's own system.
- A newer search cancels the one before through its `signal`, so results that land late are dropped. A dialog nobody
  answers shows only its action row.
- Escape closes the box at once, even with words in the field. Backspace at the start of the field removes the scope
  chip; a listener that calls `preventDefault()` on `SCOPE_REMOVE_EVENT` keeps it.
- A link opened in place, such as a heading on the same page, closes the box.

## Accessibility

- The trigger says it opens a dialog and names its keys. The box is a `Modal`, so focus stays inside it.
- The Up and Down arrow keys move from the field through the action row, the results and the link to every result.
- A screen reader hears the status once the results show, and the scope as the field's description.

View the properties of `SearchDialog` in the [Components API Reference](/forma/api-references/components/interactive/#searchdialog).
