---
title: Overview
description: The classes several components share, from a field's box to a table's rows, and the single-purpose utilities.
order: 1
---

`patterns.css` holds the looks several components share, and `utilities.css` the single-purpose classes. Both load with
`styles/global.css`, each in its own cascade layer: a utility wins over a component, and a component over a pattern.

Reach for a component first. Put a pattern class on plain HTML only where no component fits, such as a site's own table
or menu. The link classes, `underlined-link` and `faded-link`, are on the [Links](/forma/foundations/links/) page.

## Pages

- [Fields](/forma/patterns/fields/): The classes of a form field, a highlighted field and the chips a reader puts in.
- [Menus](/forma/patterns/menus/): The rows of a menu, each with a mark, a title and a line of text, and the panel a
  script opens.
- [Surfaces](/forma/patterns/surfaces/): The look of a card on a plain box: filled, brand and outlined.
- [Tables](/forma/patterns/tables/): A frame for wide tables, and rows of data that fold into lines when there is
  little room.
- [Text](/forma/patterns/text/): A heading's accent, text cut off at one line or a few, and a price on one baseline.
- [Layout](/forma/patterns/layout/): The flex and grid classes for plain HTML in a custom component, and a few helpers
  for margins, covers and display.
- [Utilities](/forma/patterns/utilities/): Single-purpose classes for spacing, alignment, size, type and display.
