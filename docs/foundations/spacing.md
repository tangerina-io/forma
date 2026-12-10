---
title: Spacing
description: The steps of room between and inside elements, the room around sections, the page's margins and widths, and the sizes of controls.
order: 4
source: src/styles/base.css
---

Like the type, most spaces are fluid: they grow with the window, from their smallest at 320 pixels wide to their largest
from 1440, so a phone and a wide screen keep the same proportions. Pick a step, not a length. The utilities `gap-4`,
`padding-6` or `margin-top-3` name the same steps, and components take them as properties, such as `Section`'s `gap`.

The [Styles API Reference](/forma/api-references/styles/spacing/) lists every spacing token with its value.

## Space

Eight steps, from a label's gap to the space above a heading.

<!-- render: ../examples/spacing/space.astro codeless -->

## Section space

The room above and below a `Section`, picked with its `paddingTop` and `paddingBottom`. The nav overlap clears a bar
fixed over the first section.

<!-- render: ../examples/spacing/section-space.astro codeless -->

## Page layout

The margin at the page's sides, the gutter between columns, and the widest a container, a form or a column of reading
text grows.

<!-- render: ../examples/spacing/page-layout.astro codeless -->

## Control sizes

The heights of the controls and bars, and the smallest target a finger can hit. A button and a one-line field share one
height, set by their text size.

<!-- render: ../examples/spacing/control-sizes.astro codeless -->
