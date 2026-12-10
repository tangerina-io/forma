---
title: TableOfContents
description: The page's headings as links, beside the article or folded at its top.
order: 15
source: src/components/content/TableOfContents.astro
---

```ts
import TableOfContents from "@tangerina-io/forma/components/content/TableOfContents.astro";
```

## Examples

### Column and fold

The `default` variant is the column beside the article, shown from 80rem. Below that width, the `inline` variant folds
at the top of the article in its place, so a page draws both, as this one does. The sample's links lead to this page's
headings. What goes in the default slot sits under the column's list.

<!-- live-example: components/content/table-of-contents/column-and-fold -->

```astro
---
import TableOfContents from "@tangerina-io/forma/components/content/TableOfContents.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";

// A Markdown page passes the headings its `render()` returns.
const headings = [
  { depth: 2, slug: "examples", text: "Examples" },
  { depth: 3, slug: "column-and-fold", text: "Column and fold" },
  { depth: 2, slug: "guidelines", text: "Guidelines" },
  { depth: 2, slug: "properties", text: "Properties" },
];
---

<div class="flex-vertical-nowrap align-items-stretch">
  <TableOfContents headings={headings} variant="inline" />
  <TableOfContents headings={headings}>
    <TextLink href="/get-started">Get started</TextLink>
  </TableOfContents>
</div>
```

## Guidelines

- Use `TableOfContents` on a long page with several h2 headings, such as a guide. A short page needs none.
- Pass every heading of the page: only h2 and h3 are listed, each h3 under the h2 before it.
- For code names, `breaks` lets an entry wrap after a `_`, and `shorten` drops the owner's name from a member under it:

```astro
<TableOfContents
  headings={headings}
  breaks={/(?<=_)/}
  shorten={(text, parent) => text.replace(`${parent}.`, "")}
/>
```

## Behavior

- The entry of the heading at the top third of the screen is marked as the reader scrolls. When the column is taller
  than the screen, it scrolls to keep that entry in view.
- Choosing an entry in the fold closes the fold. With no headings, the column holds only what is slotted, and the fold
  draws nothing.

## Accessibility

- The column is a `nav` named by its `label`; the fold is a `details` whose summary is the label. The marked entry
  carries `aria-current="location"`.

View the properties of `TableOfContents` in the [Components API Reference](/forma/api-references/components/content/#tableofcontents).
