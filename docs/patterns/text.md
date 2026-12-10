---
title: Text
description: A heading's accent, text cut off at one line or a few, and a price on one baseline.
order: 6
source: src/styles/patterns.css
---

## Examples

### Accent, cut-off text and prices

`heading-accent` sets a heading's `strong` words on yellow tiles. `truncate` keeps text to one line; add
`data-tooltip-overflow` to show all of it in a tooltip. `line-clamp-2` to `line-clamp-4` keep it to a few lines.
`price-row` sets an amount and its terms on one baseline.

<!-- live-example: patterns/text/text -->

```astro
<div class="flex-vertical-nowrap align-items-stretch gap-4">
  <p class="text-style-h3 heading-accent margin-block-0">
    Objects that <strong>bend</strong> and break
  </p>
  <p class="truncate max-width-full" data-tooltip-overflow>
    A line too long for its box ends in an ellipsis, and the tooltip shows it
    whole when the pointer rests on it.
  </p>
  <p class="line-clamp-2 margin-block-0">
    Two lines at most, however long the text: rubber bounces, metal dents and
    stays dented, and glass and concrete break into pieces. A soft body sags
    under its own weight, a stiff one holds its shape until it snaps, and every
    piece keeps falling, sliding and settling until the scene comes to rest.
  </p>
  <div class="price-row">
    <span class="text-style-h3">$14</span>
    <span class="color-faded">per month, or $79 per year</span>
  </div>
</div>
```
