---
title: Layout
description: The flex and grid classes for plain HTML in a custom component, and a few helpers for margins, covers and display.
order: 7
source: src/styles/patterns.css
---

`Section` and `ButtonWrapper` draw their boxes with the pattern classes `section`, `container` and `button-wrapper`.

`page-end-large` on a page's `main` ends its last section in the large section space, so no page passes
`paddingBottom="large"` to its last `Section`, and a last section that only renders sometimes needs no condition: the
last section that renders takes it. A section's own `paddingBottom` still wins, except `medium`, the default, which
writes no class; put `padding-bottom-medium` on that section instead.

```astro
<main id="main" class="page-end-large">
  <slot />
</main>
```

For plain HTML inside a custom component, use these:

- `flex-horizontal-wrap`, `flex-horizontal-nowrap`, `flex-vertical-wrap` and `flex-vertical-nowrap`: a flex row or
  column, aligned by an `alignment-start`, `alignment-center` or `alignment-end` class on it or around it.
- `grid-autofit` and `grid-autofill`: as many columns as fit, up to twelve, each at least 8rem wide.
- `margin-trim`: no margin above the first child or below the last.
- `cover-absolute`: fills the positioned box around it.
- `display-contents`: lets its children take its place in the layout.
