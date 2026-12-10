---
title: SearchPager
description: A search field over a list, which filters and pages it.
order: 9
source: src/components/interactive/SearchPager.astro
---

```ts
import SearchPager from "@tangerina-io/forma/components/interactive/SearchPager.astro";
```

## Examples

### Search and pages

A field over a table that keeps the rows whose `data-search` holds the words, and a pager that shows `pageSize` of them
at a time. When nothing matches, an empty state says so, from `emptyHeading` and `emptyText`.

<!-- render: _examples/search-pager/search.astro -->

<!-- code: _examples/search-pager/search.astro -->

### With filters

`filters` adds a Filter button. Each filter the reader picks becomes a chip with a menu of values. Build the filters and
each row's `data-filter-` attributes from one place with `choiceFilter`, `usefulFilters` and `filterAttributes` from
`utils/table-filters.ts`.

<!-- render: _examples/search-pager/filters.astro -->

<!-- code: _examples/search-pager/filters.astro -->

## Guidelines

- Use a search pager for a list a reader looks through for one item, such as devices or members. For a short list, show
  it whole.
- Write each row's `data-search` in lowercase, with every word a reader may search for, including values shown in other
  words.
- Offer only filters that split the rows: `usefulFilters` drops values every row has, or none has.

## Behavior

- With nothing to find or page through, the field and the pager stay hidden, so a short list shows alone.
- Chips show in the order the reader added them. A chip with no value yet hides no row. A filter menu opens under its
  button, and moves left as far as the table's edges allow, so it stays on screen.

## Accessibility

- `label` names the field for a screen reader; the field's label is hidden, as its place says what it is.
- The pager reads the new range out as the reader pages or searches, and the empty state is a status that a screen
  reader reads when it shows.
- The filter menus are menus to a screen reader, and each value says whether it is picked.

View the properties of `SearchPager` in the [Components API Reference](/forma/api-references/components/interactive/#searchpager).
