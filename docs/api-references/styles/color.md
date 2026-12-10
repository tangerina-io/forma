---
title: "Color"
description: "The swatches of the palette, the theme classes, and the color each theme gives each role."
order: 2
source: "src/styles/base.css"
---

The swatches and the color roles of `base.css`. A component names a role, never a swatch, and the theme around it picks the color.

**See also** [Guide: Color](/forma/foundations/color/)

## Swatches {#swatches}

Use a swatch only to define a theme's roles. Everywhere else, use a role.

**Properties**

| Property          | Value              |
| ----------------- | ------------------ |
| `--light-100`     | `#ffffff`          |
| `--light-200`     | `#f4f3f1`          |
| `--light-300`     | `#fcfcfb`          |
| `--dark-700`      | `#2c2b2a`          |
| `--dark-800`      | `#201f1e`          |
| `--dark-900`      | `#151414`          |
| `--brand-500`     | `#ff8a1f`          |
| `--warning-500`   | `#f2b705`          |
| `--info-500`      | `#1a73e8`          |
| `--brand-text`    | `var(--dark-900)`  |
| `--danger-500`    | `#d93025`          |
| `--danger-600`    | `#b3261e`          |
| `--danger-text`   | `var(--light-100)` |
| `--indicator-500` | `#f10168`          |

## Theme classes {#theme-classes}

A class sets a theme for an element and everything in it. Without one, a page follows the reader's system setting.

**Classes**

| Class          | Description                                                                           |
| -------------- | ------------------------------------------------------------------------------------- |
| `theme-light`  | The light theme.                                                                      |
| `theme-dark`   | The dark theme.                                                                       |
| `theme-brand`  | The brand theme.                                                                      |
| `theme-invert` | The other of light and dark, for a box that should stand out from the page around it. |

## Theme colors {#theme-colors}

Each role with its value in each theme. `currentcolor` in a value is the text color around it, so a faded text or a hover shade follows the text it sits in.

### Surfaces and text {#surfaces-and-text}

The backgrounds from the page to a raised box; the text and the faded text; the borders; the notices' backgrounds; and the indicator, the color of the marks a picture draws over what it shows, such as a dashed line around a space.

**Properties**

| Property                | Light                                                          | Dark                                                           | Brand                                                          |
| ----------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `--background`          | `var(--light-300)`                                             | `var(--dark-900)`                                              | `var(--brand-500)`                                             |
| `--background-2`        | `var(--light-200)`                                             | `var(--dark-800)`                                              | `color-mix(in lab, var(--background) 90%, var(--text))`        |
| `--background-3`        | `var(--light-100)`                                             | `var(--dark-700)`                                              | `color-mix(in lab, var(--background) 80%, var(--text))`        |
| `--background-skeleton` | `color-mix(in lab, currentcolor 10%, transparent)`             | `color-mix(in lab, currentcolor 10%, transparent)`             | `color-mix(in lab, currentcolor 10%, transparent)`             |
| `--background-hover`    | `color-mix(in lab, currentcolor 8%, transparent)`              | `color-mix(in lab, currentcolor 8%, transparent)`              | `color-mix(in lab, currentcolor 8%, transparent)`              |
| `--text`                | `var(--dark-900)`                                              | `var(--light-100)`                                             | `var(--brand-text)`                                            |
| `--text-2`              | `color-mix(in lab, currentcolor 60%, transparent)`             | `color-mix(in lab, currentcolor 60%, transparent)`             | `color-mix(in lab, currentcolor 60%, transparent)`             |
| `--border`              | `color-mix(in lab, var(--text) 20%, transparent)`              | `color-mix(in lab, var(--text) 20%, transparent)`              | `color-mix(in lab, var(--text) 20%, transparent)`              |
| `--field-border`        | `color-mix(in lab, var(--text) 50%, transparent)`              | `color-mix(in lab, var(--text) 50%, transparent)`              | `color-mix(in lab, var(--text) 50%, transparent)`              |
| `--heading-accent`      | `color-mix(in srgb, var(--brand-500), black 20%)`              | `var(--brand-500)`                                             | `color-mix(in srgb, var(--text), white 20%)`                   |
| `--warning-background`  | `color-mix(in lab, var(--warning-500) 16%, var(--background))` | `color-mix(in lab, var(--warning-500) 16%, var(--background))` | `color-mix(in lab, var(--warning-500) 16%, var(--background))` |
| `--info-background`     | `color-mix(in srgb, var(--info-500) 16%, var(--background))`   | `color-mix(in srgb, var(--info-500) 16%, var(--background))`   | `color-mix(in srgb, var(--info-500) 16%, var(--background))`   |
| `--error-background`    | `color-mix(in lab, var(--danger-500) 16%, var(--background))`  | `color-mix(in lab, var(--danger-500) 16%, var(--background))`  | `color-mix(in lab, var(--danger-500) 16%, var(--background))`  |
| `--error-text`          | `color-mix(in lab, var(--danger-500) 75%, var(--text))`        | `color-mix(in lab, var(--danger-500) 75%, var(--text))`        | `color-mix(in lab, var(--danger-500) 75%, var(--text))`        |
| `--indicator`           | `var(--indicator-500)`                                         | `var(--indicator-500)`                                         | `var(--indicator-500)`                                         |

### Selection {#selection}

Text the reader selects takes the theme's text and background, swapped.

**Properties**

| Property                 | Light               | Dark                | Brand               |
| ------------------------ | ------------------- | ------------------- | ------------------- |
| `--selection-background` | `var(--text)`       | `var(--text)`       | `var(--text)`       |
| `--selection-text`       | `var(--background)` | `var(--background)` | `var(--background)` |

### Primary button {#primary-button}

The filled button, at rest and under the pointer.

**Properties**

| Property                    | Light                            | Dark                             | Brand                            |
| --------------------------- | -------------------------------- | -------------------------------- | -------------------------------- |
| `--button-background`       | `var(--brand-500)`               | `var(--brand-500)`               | `var(--brand-text)`              |
| `--button-border`           | `var(--button-background)`       | `var(--button-background)`       | `var(--button-background)`       |
| `--button-text`             | `var(--brand-text)`              | `var(--brand-text)`              | `var(--background)`              |
| `--button-background-hover` | `var(--text)`                    | `var(--text)`                    | `var(--light-100)`               |
| `--button-border-hover`     | `var(--button-background-hover)` | `var(--button-background-hover)` | `var(--button-background-hover)` |
| `--button-text-hover`       | `var(--background)`              | `var(--background)`              | `var(--dark-900)`                |

### Secondary button {#secondary-button}

The outlined button, at rest and under the pointer.

**Properties**

| Property                      | Light                              | Dark                               | Brand                              |
| ----------------------------- | ---------------------------------- | ---------------------------------- | ---------------------------------- |
| `--button-2-background`       | `transparent`                      | `transparent`                      | `transparent`                      |
| `--button-2-border`           | `var(--border)`                    | `var(--border)`                    | `var(--border)`                    |
| `--button-2-text`             | `var(--text)`                      | `var(--text)`                      | `var(--text)`                      |
| `--button-2-background-hover` | `var(--text)`                      | `var(--text)`                      | `var(--light-100)`                 |
| `--button-2-border-hover`     | `var(--button-2-background-hover)` | `var(--button-2-background-hover)` | `var(--button-2-background-hover)` |
| `--button-2-text-hover`       | `var(--background)`                | `var(--background)`                | `var(--dark-900)`                  |

### Links {#links}

An underlined link, in the text color, and the faded link of a navigation part.

**Properties**

| Property       | Light                                             | Dark                                              | Brand                                             |
| -------------- | ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `--link-text`  | `var(--text)`                                     | `var(--text)`                                     | `var(--text)`                                     |
| `--link-faded` | `color-mix(in lab, var(--text) 60%, transparent)` | `color-mix(in lab, var(--text) 60%, transparent)` | `color-mix(in lab, var(--text) 60%, transparent)` |
