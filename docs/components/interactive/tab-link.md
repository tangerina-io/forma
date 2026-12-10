---
title: TabLink
description: One tab of a Tabs set.
order: 13
source: src/components/interactive/TabLink.astro
---

```ts
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
```

## Examples

### Linked panels

A panel with an `id` takes its tab's place in the address, so a link to it opens its tab and scrolls to the set. Use
`selected` to open a tab other than the first on load.

<!-- render: _examples/tab-link/linked.astro -->

<!-- code: _examples/tab-link/linked.astro -->

## Guidelines

- Place each `TabLink` in the `links` slot of a `Tabs` set, one for each panel, in the same order.
- Its words name the tab in the address, so keep them short and unique within the set.

## Accessibility

- A tab is a button that `Tabs` turns into a tab tied to its panel, so the words of the tab name the panel too.

View the properties of `TabLink` in the [Components API Reference](/forma/api-references/components/interactive/#tablink).
