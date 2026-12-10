---
title: "Text"
description: "The classes of headings and text, a heading's accent and anchor, and a price on one baseline."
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

## Accent and prices {#accent-and-prices}

`heading-accent` sets a heading's `strong` words on yellow tiles. `price-row` sets an amount and its terms on one baseline; [`PricingPlan`](/forma/api-references/components/item/#pricingplan) draws it.

**Classes**

| Class            | Description                                                                                                        |
| ---------------- | ------------------------------------------------------------------------------------------------------------------ |
| `heading-accent` | Sets a heading's `strong` words on yellow tiles, in italic.                                                        |
| `price-row`      | An amount with its terms, such as `per month`, on one baseline. Terms too long for the line wrap under the amount. |
