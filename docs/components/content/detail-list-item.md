---
title: DetailListItem
description: One term and its value in a DetailList.
order: 4
source: src/components/content/DetailListItem.astro
---

```ts
import DetailListItem from "@tangerina-io/forma/components/content/DetailListItem.astro";
```

## Examples

### Kept line breaks

With `multiline`, the line breaks typed into the value stay, as a device's notes need.

<!-- render: _examples/detail-list-item/multiline.astro -->

<!-- code: _examples/detail-list-item/multiline.astro -->

### Optional values

An item with no term or no value draws nothing. Here the company is empty, so its row is left out, with no condition
around it.

<!-- render: _examples/detail-list-item/optional.astro -->

<!-- code: _examples/detail-list-item/optional.astro -->

## Guidelines

- Use `DetailListItem` only inside a `DetailList`.
- Leave an unknown value empty rather than writing "None" or a dash: the row goes away by itself.
- A long value wraps, even a long address or key, and never widens the page.

View the properties of `DetailListItem` in the [Components API Reference](/forma/api-references/components/content/#detaillistitem).
