---
title: ExamplePage
description: The page around an example that a documentation page shows in a frame.
order: 3
source: src/components/utility/ExamplePage.astro
---

```ts
import ExamplePage from "@tangerina-io/forma/components/utility/ExamplePage.astro";
```

## Examples

### A sample

A sample has space around it and tells the page around it the height it needs, so its frame grows and shrinks with it,
and with a menu, a list or a dialog that opens over it. With `?variant=full` in its address, it reaches the frame's
edges instead. Opened alone, outside a frame, a tall sample scrolls.

<!-- code: ../../examples/example-page/sample.astro -->

### A whole page

Without `sample`, the page is drawn at the height the documentation gives its frame, as a whole page of a site.

<!-- code: ../../examples/example-page/page.astro -->

## Behavior

- A sample sends the page around it a message, `{ type: EXAMPLE_HEIGHT, height }`, whenever the height it needs
  changes, and again when the page around sends `EXAMPLE_HEIGHT_REQUEST`. Both names come from
  `@tangerina-io/forma/utils/example-frame.ts`.
- The page follows the theme of the page around it, when both come from the same site.
- The `head` slot adds to the page's `<head>`, such as a meta tag that a page linking the example reads.
- In a frame, a link does nothing unless a component takes it over, such as a tab: a sample's link would load another
  page in the example's place. A form that sends still leaves the page, so the page around should load the example
  again when its frame shows another page.

## Guidelines

- Use it only for a page that a documentation page shows in a frame. It writes the whole document, from `<html>` on,
  and keeps search engines away from it.
- Import `styles/global.css` in the same page, and use the package's `fonts` in the site's Astro config, as for any
  page of the site.
- Serve the example pages from the documentation's own site: the page around reads the frame's height and theme only
  from the same site.

View the properties of `ExamplePage` in the [Components API Reference](/forma/api-references/components/utility/#examplepage).
