---
title: "Radius"
description: "The six radii, and the widths of borders and focus rings."
order: 5
source: "src/styles/base.css"
---

The corner and border tokens of `base.css`. The utilities `radius-small`, `radius-large` and `radius-round` set the radii on plain elements.

**See also** [Guide: Radius](/forma/foundations/radius/)

## Radius {#radius}

Six radii, from a highlight in a line of text to a round button.

**Properties**

| Property               | Value      | Description                                                                                                                              |
| ---------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `--radius-text`        | `0.3em`    | Highlights, inline code and keys: follows the text's size                                                                                |
| `--radius-small`       | `0.5rem`   |                                                                                                                                          |
| `--radius-medium`      | `1rem`     |                                                                                                                                          |
| `--radius-large`       | `1.25rem`  |                                                                                                                                          |
| `--radius-single-line` | `1.625rem` | A field or bubble that grows from one line: about half its one-line height, so one line looks round and more lines keep the same corners |
| `--radius-round`       | `100vw`    |                                                                                                                                          |

## Borders and focus {#borders-and-focus}

One hairline for every border and a thicker line for the item a set singles out. A control that takes keyboard focus shows a ring, drawn a little outside it.

**Properties**

| Property                  | Value                           | Description                                                                                             |
| ------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--border-width`          | `0.0625rem`                     |                                                                                                         |
| `--focus-width`           | `0.125rem`                      |                                                                                                         |
| `--focus-offset`          | `0.1827rem`                     |                                                                                                         |
| `--focus-offset-inner`    | `calc(var(--focus-width) * -1)` |                                                                                                         |
| `--featured-border-width` | `0.125rem`                      | The frame that singles out one item of a set, such as the plan a page recommends: thicker than a border |
