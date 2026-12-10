---
title: ContentWrapper
description: A block of content laid out and aligned in one column or two.
order: 2
source: src/components/wrapper/ContentWrapper.astro
---

```ts
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
```

## Examples

### Stack and centered

The default `stack` holds a block of content in one column. `centered` centers it, and everything inside reads the same
alignment, so the buttons move with the words.

<!-- render: _examples/content-wrapper/stack.astro -->

<!-- code: _examples/content-wrapper/stack.astro -->

### Columns

`columns` sets the default slot beside the `column2` slot from 64rem, and one over the other below. `reverse` shows the
second column first, as here. A column that holds only a picture or a video takes a 3 by 2 frame.

<!-- render: _examples/content-wrapper/columns.astro -->

<!-- code: _examples/content-wrapper/columns.astro -->

### Auto width

`auto-width` sets each column only as wide as its content, at either end of the row, such as a title and its button.
The columns meet at their last lines, and a `SectionHeader` first in the row centers its buttons on it instead.

<!-- render: _examples/content-wrapper/auto-width.astro -->

<!-- code: _examples/content-wrapper/auto-width.astro -->

### Contain

`contain` puts both columns in one filled box, the picture reaching its edges.

<!-- render: _examples/content-wrapper/contain.astro -->

<!-- code: _examples/content-wrapper/contain.astro -->

### Card

`card` centers the words over the picture in a dark box with large corners. `mediaOpacity` fades the picture, 70 by
default.

<!-- render: _examples/content-wrapper/card.astro -->

<!-- code: _examples/content-wrapper/card.astro -->

### Sticky visual

From 64rem, `sticky-visual` keeps the square picture in view while the words beside it scroll; `sticky-content` keeps
the words in view instead. Scroll this page to view it.

<!-- render: _examples/content-wrapper/sticky.astro -->

<!-- code: _examples/content-wrapper/sticky.astro -->

### Breakout

`breakout` runs the picture to the window's edge while the words keep to the page's column. It needs the whole window,
so it is shown in a frame.

<!-- render: _examples/content-wrapper/breakout.astro height=27 layoutWidth=80 narrowHeight=31 -->

<!-- code: _examples/content-wrapper/breakout.astro -->

## Behavior

- `column1Class` and `column2Class` pass utility classes to each column. Nothing renders when both slots are empty.

## Guidelines

- Prefer `ContentWrapper` to a plain `div` for a block of content inside a `Section`.
- A layout that needs its own CSS is a variant here, not a new wrapper.

View the properties of `ContentWrapper` in the [Components API Reference](/forma/api-references/components/wrapper/#contentwrapper).
