---
title: "Spacing"
description: "The steps of space, the section spaces, the page's margins and widths, the fluid scale and the sizes of controls."
order: 4
source: "src/styles/base.css"
---

The spacing tokens of `base.css`. Most are fluid: they grow with the window, between the two widths of the fluid scale. A fluid size is written as its range in pixels, at 320 pixels wide and from 1440.

**See also** [Guide: Spacing](/forma/foundations/spacing/)

## Space {#space}

Eight steps, from a label's gap to the space above a heading. The utilities such as `gap-4` and `padding-6` name the same steps.

**Properties**

| Property    | Value        | Description                                                               |
| ----------- | ------------ | ------------------------------------------------------------------------- |
| `--space-1` | 6px to 8px   | From `--space-1-min` and `--space-1-max`, in pixels at 320 and 1440 wide. |
| `--space-2` | 10px to 12px | From `--space-2-min` and `--space-2-max`, in pixels at 320 and 1440 wide. |
| `--space-3` | 14px to 16px | From `--space-3-min` and `--space-3-max`, in pixels at 320 and 1440 wide. |
| `--space-4` | 20px to 24px | From `--space-4-min` and `--space-4-max`, in pixels at 320 and 1440 wide. |
| `--space-5` | 28px to 32px | From `--space-5-min` and `--space-5-max`, in pixels at 320 and 1440 wide. |
| `--space-6` | 32px to 40px | From `--space-6-min` and `--space-6-max`, in pixels at 320 and 1440 wide. |
| `--space-7` | 36px to 48px | From `--space-7-min` and `--space-7-max`, in pixels at 320 and 1440 wide. |
| `--space-8` | 40px to 64px | From `--space-8-min` and `--space-8-max`, in pixels at 320 and 1440 wide. |

## Section space {#section-space}

The room above and below a [`Section`](/forma/api-references/components/wrapper/#section), picked with its `paddingTop` and `paddingBottom`. The nav overlap clears a bar fixed over the first section.

**Properties**

| Property                      | Value          | Description                                                                                                   |
| ----------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------- |
| `--section-space-small`       | 48px to 80px   | From `--section-space-small-min` and `--section-space-small-max`, in pixels at 320 and 1440 wide.             |
| `--section-space-medium`      | 64px to 112px  | From `--section-space-medium-min` and `--section-space-medium-max`, in pixels at 320 and 1440 wide.           |
| `--section-space-large`       | 88px to 160px  | From `--section-space-large-min` and `--section-space-large-max`, in pixels at 320 and 1440 wide.             |
| `--section-space-nav-overlap` | 160px to 224px | From `--section-space-nav-overlap-min` and `--section-space-nav-overlap-max`, in pixels at 320 and 1440 wide. |

## Page layout {#page-layout}

The margin at the page's sides, the gutter between columns, and the widest a container, a form or a column of reading text grows.

**Properties**

| Property                   | Value                                   | Description                                                                                                                                                                            |
| -------------------------- | --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--site-margin`            | 16px to 48px                            | From `--site-margin-min` and `--site-margin-max`, in pixels at 320 and 1440 wide. Widened to clear the notch and rounded corners in landscape.                                         |
| `--site-gutter`            | 16px to 32px                            | From `--site-gutter-min` and `--site-gutter-max`, in pixels at 320 and 1440 wide.                                                                                                      |
| `--site-width`             | `calc(100% - var(--site-margin) * 2)`   |                                                                                                                                                                                        |
| `--max-width-small`        | `70rem`                                 |                                                                                                                                                                                        |
| `--max-width-main`         | `calc(var(--viewport-max) / 16 * 1rem)` |                                                                                                                                                                                        |
| `--max-width-full`         | `100%`                                  |                                                                                                                                                                                        |
| `--max-width-form`         | `40rem`                                 |                                                                                                                                                                                        |
| `--max-width-column`       | `48rem`                                 | A column of reading text, such as an article beside a sidebar                                                                                                                          |
| `--section-text-max-width` | `60ch`                                  | The text under a section's title, read only by SectionHeader: set on body text, it would reach every paragraph inside, since a paragraph's width follows the nearest one set around it |

## Fluid scale {#fluid-scale}

The window widths, in pixels, between which every fluid size grows. At the first it takes its smallest, from the second its largest.

**Properties**

| Property         | Value  |
| ---------------- | ------ |
| `--viewport-min` | `320`  |
| `--viewport-max` | `1440` |

## Control sizes {#control-sizes}

The heights of the controls and bars, and the smallest target a finger can hit. A button and a one-line field share one height, set by their text size.

**Properties**

| Property                  | Value                                                                     | Description                                                                                                                                                                                |
| ------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--control-padding-block` | `0.8em`                                                                   | The height of a button, and of a field or control set beside buttons: kept unresolved, so 1cap and em take the size of the control that uses it, and smaller words make a shorter control. |
| `--field-height`          | `calc(1cap + var(--control-padding-block) * 2 + var(--border-width) * 2)` |                                                                                                                                                                                            |
| `--field-box-height`      | `3.5rem`                                                                  | A highlighted field (`.field-box`), taller than a form's, since it leads its page                                                                                                          |
| `--touch-size`            | `2.75rem`                                                                 | Touch target: the smallest box a finger can hit, around a control drawn smaller                                                                                                            |
| `--icon-faded-opacity`    | `0.6`                                                                     | Faded icon: an icon drawn in the text color and faded whole. The see-through --text-2 would paint darker where an icon's strokes cross.                                                    |
| `--nav-height`            | `4rem`                                                                    |                                                                                                                                                                                            |
| `--sidebar-bar-height`    | `3rem`                                                                    | A sidebar nav's bar below 64rem is no taller than this, so what sits under it clears it                                                                                                    |
| `--logo-size`             | `1.25rem`                                                                 | The logo as the link home, in the bar and on a page with no bar                                                                                                                            |
