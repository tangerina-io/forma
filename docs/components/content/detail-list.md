---
title: DetailList
description: A list of terms and their values, such as an invoice's details.
order: 3
source: src/components/content/DetailList.astro
---

```ts
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";
```

## Examples

### Details of a subscription

Each row is a `DetailListItem`: the term on the left and its value beside it. On a phone the term sits over its value.

<!-- render: _examples/detail-list/subscription.astro -->

<!-- code: _examples/detail-list/subscription.astro -->

### Links and code

A value holds any inline content, such as a key in `code` or a `TextLink` to the page that changes it.

<!-- render: _examples/detail-list/rich.astro -->

<!-- code: _examples/detail-list/rich.astro -->

## Guidelines

- Use `DetailList` for the facts of one thing, such as a subscription or a purchase, read top to bottom.
- For many things side by side, use a table with the `data-table` pattern instead.
- Write terms as short nouns, the same on every page that shows them.

## Accessibility

- The list is a `dl`, each row a `dt` and a `dd`, so a screen reader reads each term with its value.

View the properties of `DetailList` in the [Components API Reference](/forma/api-references/components/content/#detaillist).
