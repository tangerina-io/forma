---
title: "Surfaces"
description: "The classes of a card's look on a plain box."
order: 10
source: "src/styles/patterns.css"
---

The surface classes of `patterns.css`, for a box that cannot be a [`Card`](/forma/api-references/components/item/#card), such as a price card or a message.

**See also** [Guide: Surfaces](/forma/patterns/surfaces/)

## Filled, brand and outlined {#filled-brand-and-outlined}

`brand-surface` adds the brand's warm fill on top of `filled-surface`. [`Card`](/forma/api-references/components/item/#card), [`CallToAction`](/forma/api-references/components/content/#calltoaction), [`PricingPlan`](/forma/api-references/components/item/#pricingplan), [`StepsTimeline`](/forma/api-references/components/content/#stepstimeline) and [`MessageThread`](/forma/api-references/components/content/#messagethread) draw `filled-surface`; [`EmptyState`](/forma/api-references/components/content/#emptystate), [`PageSequence`](/forma/api-references/components/content/#pagesequence) and [`MessageThread`](/forma/api-references/components/content/#messagethread) draw `outlined-frame`.

**Classes**

| Class            | Description                                        |
| ---------------- | -------------------------------------------------- |
| `filled-surface` | The card's fill, corners and room.                 |
| `brand-surface`  | The brand's warm fill, on top of `filled-surface`. |
| `outlined-frame` | A border with the card's corners and no fill.      |
