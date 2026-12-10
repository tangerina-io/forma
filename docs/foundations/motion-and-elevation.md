---
title: Motion and elevation
description: How fast things change under the pointer or open, the one shadow of a floating panel, and how a control that does nothing now fades.
order: 6
source: src/styles/base.css
---

The [Styles API Reference](/forma/api-references/styles/motion-and-elevation/) lists every motion, shadow and opacity
token with its value.

## Motion

A hover and an opening take the same short time and curve, so the site moves alike. When the reader asks the system for
less motion, every transition ends at once.

<!-- live-tokens: motion-and-elevation#motion preview=duration -->
<!-- live-tokens: motion-and-elevation#motion preview=ease -->

## Elevation

The page is flat: cards and boxes are set apart by their fill, not by shadows. Only a panel that floats over the page,
such as a menu or a dialog, casts one.

<!-- live-tokens: motion-and-elevation#elevation preview=shadow -->

## Disabled

A disabled control's label and frame fade together.

<!-- live-tokens: motion-and-elevation#disabled preview=opacity -->
