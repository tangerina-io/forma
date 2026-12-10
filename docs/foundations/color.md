---
title: Color
description: The swatches the palette is drawn from, and the colors each theme gives them, light, dark and brand.
order: 2
source: src/styles/base.css
---

A component never names a swatch. It names a role, such as `--background-2` or `--button-text`, and the theme around it
picks the color. So a component works in every theme unchanged.

- A page follows the reader's system setting, light or dark, until the reader picks one with the theme switch in the
  footer.
- A class sets a theme for an element and everything in it: `theme-light`, `theme-dark` or `theme-brand`. Components
  with a `theme` property, such as `Section` and `Card`, set it for you.
- `theme-invert` flips to the other of light and dark, for a box that should stand out from the page around it.

The [Styles API Reference](/forma/api-references/styles/color/) lists every swatch, and the value each theme gives each
role.

## Swatches

Use a swatch only to define a theme's roles. Everywhere else, use a role.

<!-- render: ../examples/color/swatches.astro codeless -->

## Theme colors

Each theme gives every role its own color. `currentcolor` in a value is the text color around it, so a faded text or a
hover shade follows the text it sits in.

The roles come in the same runs, in the same order, in every theme:

- **Surfaces and text**: the backgrounds from the page to a raised box; the text and the faded text; the borders; the
  notices' backgrounds; and the indicator, the color of the marks a picture draws over what it shows, such as a dashed
  line around a space.
- **Selection**: text the reader selects takes the theme's text and background, swapped.
- **Primary button**: the filled button, at rest and under the pointer.
- **Secondary button**: the outlined button, at rest and under the pointer.
- **Links**: an underlined link, in the text color, and the faded link of a navigation part, which turns full color
  under the pointer. [Links](/forma/foundations/links/) says where each goes.

<!-- render: ../examples/color/theme-colors.astro codeless -->
