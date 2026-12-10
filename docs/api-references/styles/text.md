---
title: "Text"
description: "The classes of headings and text, a heading's accent and anchor, keys, and a price on one baseline."
order: 12
source: "src/styles/patterns.css"
---

The text classes of `patterns.css`. The utilities `truncate` and `line-clamp-2` to `line-clamp-4` cut text off at one line or a few.

**See also** [Guide: Text](/forma/patterns/text/)

## Headings and text {#headings-and-text}

[`Heading`](/forma/api-references/components/typography/#heading), [`Paragraph`](/forma/api-references/components/typography/#paragraph) and [`RichText`](/forma/api-references/components/typography/#richtext) draw these classes. A heading's anchor links to it.

**Classes**

| Class            | Description                                                                   |
| ---------------- | ----------------------------------------------------------------------------- |
| `heading`        | A heading's room above and below and its widest width, from its type style.   |
| `text`           | A paragraph's room above and below and its widest width, from its type style. |
| `heading-anchor` | The link beside a heading that points to it, shown under the pointer.         |

## Keys {#keys}

[`Key`](/forma/api-references/components/typography/#key) draws these classes. In [`RichText`](/forma/api-references/components/typography/#richtext), a `kbd` written in the HTML takes the same look: one that holds no other `kbd` is a key, and one that holds keys is a combination.

**Classes**

| Class       | Description                                                                                                                                                                                                                                                                               |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `key`       | A key to press, as a keycap in the text's own color.                                                                                                                                                                                                                                      |
| `subtle`    | With `key` or `key-combo`, the keys as faded text with no box, for a hint beside a control, such as a search field's shortcut.                                                                                                                                                            |
| `key-combo` | Keys pressed together, a keycap each, joined by a plain `+`. It breaks between its keys only when it is longer than a line. A `span` round each key and the `+` after it, as [`Key`](/forma/api-references/components/typography/#key) writes them, keeps the `+` at the end of the line. |

## Accent and prices {#accent-and-prices}

`heading-accent` sets a heading's `strong` words on yellow tiles. `price-row` sets an amount and its terms on one baseline; [`PricingPlan`](/forma/api-references/components/item/#pricingplan) draws it.

**Classes**

| Class            | Description                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| `heading-accent` | Sets a heading's `strong` words on yellow tiles, in italic.                                                        |
| `price-row`      | An amount with its terms, such as `per month`, on one baseline. Terms too long for the line wrap under the amount. |
