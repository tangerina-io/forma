---
title: Motion and elevation
description: How fast things change under the pointer or open, the one shadow of a floating panel, and how a control that does nothing now, or a control's icon, fades.
order: 6
source: src/styles/base.css
---

The [Styles API Reference](/forma/api-references/styles/motion-and-elevation/) lists every motion, shadow and opacity
token with its value.

## Motion

A hover and an opening take the same short time and curve, so the site moves alike. When the reader asks the system for
less motion, every transition ends at once.

<!-- render: _examples/motion-and-elevation/motion-duration.astro -->

<!-- render: _examples/motion-and-elevation/motion-ease.astro -->

## Elevation

The page is flat: cards and boxes are set apart by their fill, not by shadows. Only a panel that floats over the page,
such as a menu or a dialog, casts one.

<!-- render: _examples/motion-and-elevation/elevation.astro -->

## Disabled

A disabled control's label and frame fade together.

<!-- render: _examples/motion-and-elevation/disabled.astro -->

## Faded icon

An icon in a control, such as a tab or a toolbar button, is drawn in the text color and faded whole, since the
see-through faded text color would paint darker where its strokes cross. `faded-icon` on the control does this for the
`Icon` directly inside it, and turns it full color when the control is chosen (`aria-selected="true"` or
`aria-pressed="true"`) or under the pointer, unless it is turned off. For any other state, the control's own CSS sets
`--_icon-opacity: 1`.

<!-- render: _examples/motion-and-elevation/faded-icon.astro -->

<!-- code: _examples/motion-and-elevation/faded-icon.astro -->
