---
title: "Layout"
description: "The classes of sections, flex and grid layouts, and the helpers for margins, covers, display and media."
order: 13
source: "src/styles/patterns.css"
---

The layout classes of `patterns.css`. [`Section`](/forma/api-references/components/wrapper/#section) and [`ButtonWrapper`](/forma/api-references/components/wrapper/#buttonwrapper) draw the first three. Use the others for plain HTML inside a custom component.

**See also** [Guide: Layout](/forma/patterns/layout/)

## Sections {#sections}

**Classes**

| Class            | Description                                                                                                                                          |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `section`        | A band of the page in its theme's colors, with the medium section space above and below.                                                             |
| `container`      | The column inside a section: the site's width, at most the main width.                                                                               |
| `button-wrapper` | A row of buttons that wraps on narrow screens.                                                                                                       |
| `page-end-large` | On a page's main element, ends its last section in the large section space. A section's own `paddingBottom` still wins, except the default `medium`. |

## Flex {#flex}

A flex row or column, aligned by an `alignment-start`, `alignment-center` or `alignment-end` class on it or around it.

**Classes**

| Class                    | Description               |
| ------------------------ | ------------------------- |
| `flex-horizontal-wrap`   | A flex row that wraps.    |
| `flex-horizontal-nowrap` | A flex row on one line.   |
| `flex-vertical-wrap`     | A flex column that wraps. |
| `flex-vertical-nowrap`   | A flex column.            |

## Grid {#grid}

As many columns as fit, up to twelve, each at least 8rem wide.

**Classes**

| Class           | Description                                                                   |
| --------------- | ----------------------------------------------------------------------------- |
| `grid-autofit`  | As many columns as fit, the items stretched to fill the row.                  |
| `grid-autofill` | As many columns as fit, with the empty columns kept when there are few items. |

## Margins, covers and display {#margins-covers-and-display}

`margin-trim` and the children of `layout` lose the margin above the first child and below the last. `cover-absolute` fills the positioned box around it. `display-contents` lets its children take its place in the layout.

**Classes**

| Class              | Description                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `margin-trim`      | No margin above the first child or below the last.                    |
| `layout`           | Each child loses the margin above its first child and below its last. |
| `cover-absolute`   | Fills the positioned box around it.                                   |
| `display-contents` | Lets its children take its place in the layout.                       |

## Images and videos {#images-and-videos}

[`Img`](/forma/api-references/components/media/#img) and [`Video`](/forma/api-references/components/media/#video) draw these classes. `transparent` drops the gray placeholder behind a picture with see-through parts; `densities` keeps a picture at its own width, never wider than its box.

**Classes**

| Class         | Description                                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| `image`       | A picture, on a gray placeholder until it loads.                                                              |
| `video`       | A video, on a gray placeholder until it loads.                                                                |
| `transparent` | With `image` or `video`, no placeholder, and the picture fits inside its box, for one with see-through parts. |
| `densities`   | With `image`, keeps a picture at its own width, never wider than its box.                                     |
