---
title: DetailList
description: A list of terms and their values, such as a license's details.
order: 3
source: src/components/content/DetailList.astro
---

```ts
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";
```

## Examples

### Details of a device

Each row is a `DetailListItem`: the term on the left and its value beside it. On a phone the term sits over its value.

<!-- live-example: components/content/detail-list/device -->

```astro
---
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";
import DetailListItem from "@tangerina-io/forma/components/content/DetailListItem.astro";
---

<DetailList>
  <DetailListItem term="Device">Studio workstation</DetailListItem>
  <DetailListItem term="System">macOS 26 on Apple silicon</DetailListItem>
  <DetailListItem term="Plugin">Blender 5.0, Deformable 0.9.2</DetailListItem>
  <DetailListItem term="Last seen">Today at 9:40</DetailListItem>
</DetailList>
```

### Links and code

A value holds any inline content, such as a key in `code` or a `TextLink` to the page that changes it.

<!-- live-example: components/content/detail-list/rich -->

```astro
---
import DetailList from "@tangerina-io/forma/components/content/DetailList.astro";
import DetailListItem from "@tangerina-io/forma/components/content/DetailListItem.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<DetailList>
  <DetailListItem term="License">Standalone, yearly</DetailListItem>
  <DetailListItem term="License key">
    <code>DFRM-7Q2K-91XW-PL4C</code>
  </DetailListItem>
  <DetailListItem term="Devices">
    2 of 3 in use. <TextLink href="/components">Manage devices</TextLink>
  </DetailListItem>
  <DetailListItem term="Renews">January 4, 2027</DetailListItem>
</DetailList>
```

## Guidelines

- Use `DetailList` for the facts of one thing, such as a license, a device or an invoice, read top to bottom.
- For many things side by side, use a table with the `data-table` pattern instead.
- Write terms as short nouns, the same on every page that shows them.

## Accessibility

- The list is a `dl`, each row a `dt` and a `dd`, so a screen reader reads each term with its value.

View the properties of `DetailList` in the [Components API Reference](/forma/api-references/components/content/#detaillist).
