---
title: SkipLink
description: The first link of a page, which skips the bar for keyboard readers.
order: 6
source: src/components/global/SkipLink.astro
---

```ts
import SkipLink from "@tangerina-io/forma/components/global/SkipLink.astro";
```

## Examples

### First on the page

Click inside the frame and press Tab: the link shows at the top left. Press Enter and the next Tab goes to the page's
content, past the bar.

<!-- render: _examples/skip-link/default.astro height=19.5 -->

<!-- code: _examples/skip-link/default.astro -->

## Accessibility and behavior

- The link stays out of sight until it takes the focus, then shows above the bar.
- It leads to the element whose id is `target`, `main` unless set. That element takes the focus without a ring, only
  while the link sends it there, so a later click on the page never moves the focus to it.

## Guidelines

- Make `SkipLink` the first element of the `body`, and give the page's `main` the id it leads to.
- Keep the default words unless the target is not the main content.

View the properties of `SkipLink` in the [Components API Reference](/forma/api-references/components/global/#skiplink).
