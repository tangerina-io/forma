---
title: SidebarLayout
description: A page with a sidebar, an article and a column beside it, such as a guide.
order: 5
source: src/components/wrapper/SidebarLayout.astro
---

```ts
import SidebarLayout from "@tangerina-io/forma/components/wrapper/SidebarLayout.astro";
```

## Examples

### A guide

The `sidebar` slot holds a `SidebarNav`. The article opens with the `eyebrow`, then the `heading` and the `text` as a
`PageHeader`, and the `aside` slot holds a `TableOfContents`. `notice` puts a `Notice` over the header, `actions` a
link beside the eyebrow, and `links` a row of links under the text.

<!-- render: _examples/sidebar-layout/guide.astro height=44 layoutWidth=80 -->

<!-- code: _examples/sidebar-layout/guide.astro -->

## Accessibility and behavior

- The page's title is its `h1`; headings in the article start at `h2`.
- From 64rem the sidebar sits beside the article, and from 80rem the `aside` column joins them. Narrower, a `SidebarNav`
  folds into a bar over the article; give the article an inline `TableOfContents` for the narrow screens too.
- `articleAttrs`, `headerAttrs` and `eyebrowAttrs` pass attributes to those parts, such as an id to link to.

## Guidelines

- Use it for a set of pages read in order, such as documentation, with `PageSequence` at the end of the article.

View the properties of `SidebarLayout` in the [Components API Reference](/forma/api-references/components/wrapper/#sidebarlayout).
