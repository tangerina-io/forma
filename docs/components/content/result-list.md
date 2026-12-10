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

<!-- live-example: components/content/result-list/page -->

```astro
---
import ResultList from "@tangerina-io/forma/components/content/ResultList.astro";
---

<ResultList
  items={[
    {
      href: "/get-started",
      place: ["Deformable", "Blender plugin"],
      title: ["Getting started with Blender", "Install the plugin"],
      excerpt:
        "<mark>Install</mark> the plugin from the product page, then turn it on in the preferences.",
    },
    {
      href: "/get-started",
      place: ["Downloads"],
      title: ["Update"],
      excerpt:
        "Each new release <mark>installs</mark> beside the last one, so a scene keeps the version it was made with.",
    },
  ]}
/>
```

### In a search box

The `compact` variant sets results closer, under a search field or in a search dialog.

<!-- live-example: components/content/result-list/compact -->

```astro
---
import ResultList from "@tangerina-io/forma/components/content/ResultList.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-2">
  <Input
    variant="search"
    label="Search the documentation"
    labelHidden
    highlighted
    value="toughness"
  />
  <ResultList
    variant="compact"
    items={[
      {
        href: "/components",
        place: ["Deformable", "Materials"],
        title: ["Breaking"],
        excerpt:
          "Raise the <mark>toughness</mark> so an object cracks less at the same speed.",
      },
      {
        href: "/components",
        place: ["Deformable", "Presets"],
        title: ["Wood"],
        excerpt: "Wood has a high <mark>toughness</mark> along its grain.",
      },
    ]}
  />
</div>
```

### With an icon

A row that is not a page, such as one that asks the words, takes an `icon` before its title, as the action row of a
`SearchDialog` does.

<!-- live-example: components/content/result-list/icon -->

```astro
---
import ResultList from "@tangerina-io/forma/components/content/ResultList.astro";
import message from "@tangerina-io/forma/assets/icons/message-circle.svg";
---

<ResultList
  items={[
    {
      href: "/ask/?q=toughness",
      icon: message,
      title: ["Ask “toughness”"],
    },
  ]}
/>
```

## Guidelines

- Use `ResultList` for search results only. For a list of pages that is always the same, use links or a `Card` grid.
- `place` runs from the widest place in, such as the product, then the guide. Leave it out when every result lives in
  one place.
- Results that come as the reader types start from an empty list, filled with `resultItem` from `utils/result-list.ts`.
  An empty list draws nothing.
- `icon` is drawn with the page only: `resultItem` leaves it out. Give the icon only to a row that is not a page, and
  use the same icon as the search box's action row.

## Accessibility

- Each result is a single link, so a keyboard moves from result to result in one press. The arrows between places are
  hidden from screen readers, and spaces stand in for them.
- `excerpt` is HTML whose only tags are `mark` around the matched words: escape the rest of the text first.

View the properties of `ResultList` in the [Components API Reference](/forma/api-references/components/content/#resultlist).
