---
title: Layout
description: The flex and grid classes for plain HTML in a custom component, and a few helpers for margins, covers and display.
order: 7
source: src/styles/patterns.css
---

`Section` and `ButtonWrapper` draw their boxes with the pattern classes `section`, `container` and `button-wrapper`.
For plain HTML inside a custom component, use these:

- `flex-horizontal-wrap`, `flex-horizontal-nowrap`, `flex-vertical-wrap` and `flex-vertical-nowrap`: a flex row or
  column, aligned by an `alignment-start`, `alignment-center` or `alignment-end` class on it or around it.
- `grid-autofit` and `grid-autofill`: as many columns as fit, up to twelve, each at least 8rem wide.
- `margin-trim`: no margin above the first child or below the last.
- `cover-absolute`: fills the positioned box around it.
- `display-contents`: lets its children take its place in the layout.
