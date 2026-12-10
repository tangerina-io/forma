---
title: Typography
description: One family, Inter, set in a fluid scale, so every size grows with the window between 320 and 1440 pixels wide.
order: 3
source: src/styles/base.css
---

Each type style is a class, such as `text-style-h3`, and the headings `h1` to `h6` take theirs by default. A style sets
the size, the line height, the letter spacing, the weight and the room above and below. Components pick a style with
their `variant` property, so a heading's level and its look stay apart: an `h2` may look like Heading 4.

The [Styles API Reference](/forma/api-references/styles/typography/) lists every type token with its value.

## Families and weights

Code takes the system's monospaced font. Three weights: regular for text, medium for headings and bold for emphasis.

<!-- render: ../examples/typography/families-and-weights-family.astro codeless -->

<!-- render: ../examples/typography/families-and-weights-weight.astro codeless -->

## Letter spacing

Headings are set tight; text keeps the font's own spacing.

<!-- render: ../examples/typography/letter-spacing.astro codeless -->

## Line height

Large headings sit close; reading text gets room between its lines.

<!-- render: ../examples/typography/line-height.astro codeless -->

## Type styles

Each style, largest first, with its class. A size is fluid: it takes its smallest at 320 pixels wide, and its largest
from 1440.

| Style     | Class                |
| --------- | -------------------- |
| Display   | `text-style-display` |
| Heading 1 | `text-style-h1`      |
| Heading 2 | `text-style-h2`      |
| Heading 3 | `text-style-h3`      |
| Heading 4 | `text-style-h4`      |
| Heading 5 | `text-style-h5`      |
| Heading 6 | `text-style-h6`      |
| Large     | `text-style-large`   |
| Main      | `text-style-main`    |
| Small     | `text-style-small`   |

<!-- render: ../examples/typography/type-styles.astro codeless -->
