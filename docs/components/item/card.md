---
title: Card
description: A box for one item of a set, with its icon or picture, title, text and button.
order: 1
source: src/components/item/Card.astro
---

```ts
import Card from "@tangerina-io/forma/components/item/Card.astro";
```

## Examples

### Default

An icon, a title, a line of text and a button, on a filled box. The icon takes the color around it; `iconColor` sets
it to the text color or the headings' accent. `iconSize="huge"` draws a product icon larger, as its tile holds fine
detail.

<!-- render: _examples/card/default.astro -->

<!-- code: _examples/card/default.astro -->

### Compact and themed

A compact card sets its parts closer, for a narrow column, and its button is the primary one. `theme` draws a card in
another theme, such as `brand` for a lone card that offers a plan beside an article.

<!-- render: _examples/card/compact.astro -->

<!-- code: _examples/card/compact.astro -->

### With a picture

A `cover` card lays its words over the picture; a `stacked` card sets them under it, with no box around, and closes with
a link that ends in a chevron. The picture zooms under the pointer.

<!-- render: _examples/card/pictures.astro -->

<!-- code: _examples/card/pictures.astro -->

## Guidelines

- Cards of one set share a variant, so they line up. Put them in a `Grid`; a card fills its cell.
- A card with a `buttonHref` is a card link: its button covers the card, so the reader can press anywhere on it. A
  link written in its text stays a link of its own. [Links](/forma/foundations/links/) says which kind of link to use.
- A new look for a card is a variant of `Card`, never a second card component.

View the properties of `Card` in the [Components API Reference](/forma/api-references/components/item/#card).
