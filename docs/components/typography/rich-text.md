---
title: RichText
description: Written HTML, such as a guide or legal terms, in the page's styles.
order: 6
source: src/components/typography/RichText.astro
---

```ts
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
```

## Examples

### Written HTML

Headings, paragraphs, lists, links and inline code, spaced and styled as the rest of the page. Inline code takes the
look of an inline `Code`.

<!-- render: _examples/rich-text/default.astro -->

<!-- code: _examples/rich-text/default.astro -->

### A long document

`document` sets the scale and spacing of a long text, such as a guide or legal terms: smaller headings and more room
between them. Its headings go from h2 to h4: an h1 looks like an h2, and an h5 or an h6 like an h4. Quotes have their
own look, and keys to press look like a [`Key`](/forma/components/typography/key/): a `kbd` is a key, and a `kbd` of
keys joined by `+` is a combination.

<!-- render: _examples/rich-text/document.astro -->

<!-- code: _examples/rich-text/document.astro -->

### Tables

A table framed by `frameTables` from `utils/tables.ts` scrolls in its frame, with a shade on the edge that has more. On
a phone each row reads as a card.

<!-- render: _examples/rich-text/tables.astro -->

<!-- code: _examples/rich-text/tables.astro -->

## Guidelines

- Use rich text for HTML written as prose, such as a guide, a release note or legal terms, and for HTML from Markdown.
- Do not use it to lay out a page: sections, cards and buttons are their own components.
- Keep lines readable with `maxWidth`, about 72 characters for a document.

## Behavior and accessibility

- Each h2 and h3 gets an id and a link to it, named "Link to" and its text. Set `anchors={false}` for HTML whose
  headings bring their own links, or that a site dresses first and then gives the links with `anchorHeadings` from
  `utils/anchor.ts`.
- The spacing of a `document` is weak, so a site's prose can change it, and a heading that names its own text style
  keeps it.
- The component draws nothing without content.

View the properties of `RichText` in the [Components API Reference](/forma/api-references/components/typography/#richtext).
