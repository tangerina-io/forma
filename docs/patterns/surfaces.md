---
title: Surfaces
description: The look of a card on a plain box, filled, brand or outlined.
order: 4
source: src/styles/patterns.css
---

Use these for a box that cannot be a `Card`, such as a price card or a message.

## Examples

### Filled, brand and outlined

`filled-surface` is the card's fill, corners and room. `brand-surface` adds the brand's warm fill on top of it.
`outlined-frame` draws a border with the card's corners and no fill.

<!-- live-example: patterns/surfaces/surfaces -->

```astro
<div class="grid-autofit gap-4">
  <div class="filled-surface">
    <p class="text-style-h6 margin-top-0 margin-bottom-2">Filled surface</p>
    <p class="text-style-small color-faded">The card's fill and corners.</p>
  </div>
  <div class="filled-surface brand-surface">
    <p class="text-style-h6 margin-top-0 margin-bottom-2">Brand surface</p>
    <p class="text-style-small">Warms toward yellow.</p>
  </div>
  <div class="outlined-frame padding-6">
    <p class="text-style-h6 margin-top-0 margin-bottom-2">Outlined frame</p>
    <p class="text-style-small color-faded">A border, no fill.</p>
  </div>
</div>
```
