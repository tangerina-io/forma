---
title: PageHeader
description: A page's title and the sentence under it, at the top of the page.
order: 10
source: src/components/content/PageHeader.astro
---

```ts
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
```

## Examples

### A page

The `heading` is the page's `h1` and the `text` its lead, in full color. Breadcrumbs over it keep the title's space
above; first in its column, the header has none.

<!-- render: _examples/page-header/page.astro height=22 narrowHeight=24 -->

<!-- code: _examples/page-header/page.astro -->

### The first page of a site

`variant="large"` sets a larger title, for the page a site opens on, or the first page of an area such as
Administration.

<!-- render: _examples/page-header/large.astro height=22 -->

<!-- code: _examples/page-header/large.astro -->

### A sign-in form

`variant="small"` sets a smaller title, with its lead at the size of the text under it, for a page in a narrow column,
such as a sign-in form.

<!-- render: _examples/page-header/small.astro height=22 -->

<!-- code: _examples/page-header/small.astro -->

### A one-line lead and a tag

`truncateText` keeps the lead to one line, cut off with an ellipsis and shown whole in a tooltip, for a lead the reader
wrote, such as a subject. A tag or a line, such as a date, right under the header sits one space under the lead, with
no utility.

<!-- render: _examples/page-header/details.astro height=22 narrowHeight=24 -->

<!-- code: _examples/page-header/details.astro -->

### An error page

`align="center"` centers the header and keeps its title to a short block. Around it, a centered `ContentWrapper` centers
the buttons too.

<!-- render: _examples/page-header/centered.astro height=22 narrowHeight=24 -->

<!-- code: _examples/page-header/centered.astro -->

### A title or a sentence with markup

The default slot takes the place of `heading` for a title that holds a `Spinner`, and the `text` slot the place of
`text` for a sentence that holds a link.

<!-- render: _examples/page-header/markup.astro height=22 -->

<!-- code: _examples/page-header/markup.astro -->

## Guidelines

- Open every page with one `PageHeader`, so titles and leads take the same size, color, width and space on every site. A
  sign-in form takes the `small` variant.
- Keep the lead to one or two sentences that say what the page is for, under four lines on a phone.
- Put breadcrumbs, an eyebrow, tags and buttons around the header, not in it: `SidebarLayout` sets its eyebrow over one,
  and a page sets its buttons under it. A tag or a line of text right under the header takes its space from the header.

## Accessibility and behavior

- The title is the page's `h1`; headings under it start at `h2`.
- It draws nothing without a `heading` or a default slot.

View the properties of `PageHeader` in the [Components API Reference](/forma/api-references/components/content/#pageheader).
