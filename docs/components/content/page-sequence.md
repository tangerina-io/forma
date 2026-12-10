---
title: PageSequence
description: Links to the page before and the page after, at the end of a guide.
order: 11
source: src/components/content/PageSequence.astro
---

```ts
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";
```

## Examples

### Both pages

Each link is a box with a word over its title: the page before on the left, the page after on the right. This site
closes every page with one.

<!-- live-example: components/content/page-sequence/both -->

```astro
---
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Paragraph class="margin-block-0">
  Install the package, then add its styles to your layout.
</Paragraph>
<PageSequence
  previous={{ href: "/", title: "Overview" }}
  next={{ href: "/components", title: "Components" }}
/>
```

### One side only

On the first page, leave out `previous`: the next page keeps its place on the right. `label` names the links for screen
readers.

<!-- live-example: components/content/page-sequence/first -->

```astro
---
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Paragraph class="margin-block-0">
  The tokens, styles, components and icons of every Tangerina site.
</Paragraph>
<PageSequence
  label="Next page of the guide"
  next={{ href: "/get-started", title: "Get started" }}
/>
```

## Guidelines

- Use `PageSequence` at the end of a page that is read in order, such as a guide or a tutorial, with the order of its
  sidebar.
- Leave it off pages that are not read in order, such as an account's settings.
- `previousLabel` and `nextLabel` change the words over the titles, for a site in another language.

## Accessibility

- The links are a `nav` named by `label`, and carry `rel="prev"` and `rel="next"`.
- The arrows are hidden from screen readers.

## Behavior

- It draws nothing with neither `previous` nor `next`. It brings its own space and line above it, to set it apart from
  the page's text.

View the properties of `PageSequence` in the [Components API Reference](/forma/api-references/components/content/#pagesequence).
