---
title: Fieldset
description: A group of fields under one legend.
order: 3
source: src/components/form/Fieldset.astro
---

```ts
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
```

## Examples

### Stacked

By default the fields stack, each the full width, under a legend in a heading's style.

<!-- render: _examples/fieldset/stack.astro -->

<!-- code: _examples/fieldset/stack.astro -->

### Columns

The `columns` and `thirds` variants set the fields two or three to a row from `48rem`; on a phone they stack.

<!-- render: _examples/fieldset/columns.astro -->

<!-- code: _examples/fieldset/columns.astro -->

### In a row

The `inline` variant sets short fields, such as checkboxes, side by side, and wraps them when the row is full.

<!-- render: _examples/fieldset/inline.astro -->

<!-- code: _examples/fieldset/inline.astro -->

### A hint for the group

`help` puts a hint under the legend, on a row of its own over the fields in every layout, for what holds for the whole
group.

<!-- render: _examples/fieldset/help.astro -->

<!-- code: _examples/fieldset/help.astro -->

### Legend styles

A `label` legend reads as a field's label, for a group that answers one question. A `hidden` legend is read only by a
screen reader, for fields whose own labels say enough.

<!-- render: _examples/fieldset/legend-styles.astro -->

<!-- code: _examples/fieldset/legend-styles.astro -->

## Guidelines

- Use a fieldset for fields that belong together, such as an address, a group of radio buttons or checkboxes, or one part
  of a long form, such as its prices.
- Do not wrap a whole form of unrelated fields in one fieldset; a `Form` lays its fields out by itself.
- Keep short fields together in `columns` or `thirds`, and long ones, such as a message, stacked.

## Behavior and accessibility

- The legend names the group, so a screen reader reads it as the reader enters the group's first field, even when it is
  `hidden`. The `help` hint is the group's description, read with it.
- The component draws nothing without a `legend` or without fields. Two fieldsets in a row keep a space between them.

View the properties of `Fieldset` in the [Components API Reference](/forma/api-references/components/form/#fieldset).
