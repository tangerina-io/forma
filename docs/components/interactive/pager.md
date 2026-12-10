---
title: Pager
description: The buttons that step through the pages of a list, and its range.
order: 7
source: src/components/interactive/Pager.astro
---

```ts
import Pager from "@tangerina-io/forma/components/interactive/Pager.astro";
```

## Examples

### Range

The range says which items show and how many there are, beside the buttons that step back and on.

<!-- render: _examples/pager/range.astro -->

<!-- code: _examples/pager/range.astro -->

### Paged by a script

The pager draws its buttons; the page's script pages the list. It finds the buttons by `data-pager="previous"` and
`data-pager="next"`, writes the range into `.pager_range`, and turns a button off at the end. With `live`, a screen
reader reads the new range out.

<!-- render: _examples/pager/script.astro -->

<!-- code: _examples/pager/script.astro -->

## Guidelines

- Use a pager for a list too long for one page, such as a table of devices or invoices. To filter and page a list the
  page already holds, use `SearchPager`, which brings its own field, pager and script.
- Write the range with an en dash and the item's name: "1–10 of 24 devices".

## Accessibility

- The buttons are "Previous page" and "Next page" to a screen reader. Change them with `previousLabel` and `nextLabel`
  when the list's name says more.
- Set `live` when nothing else on the page says that it paged, so a screen reader hears the new range.

View the properties of `Pager` in the [Components API Reference](/forma/api-references/components/interactive/#pager).
