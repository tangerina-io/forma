---
title: Fields
description: The classes of a form field, a highlighted field and the chips a reader puts in.
order: 2
source: src/styles/patterns.css
---

`Input`, `Select` and `Textarea` draw these classes. Put them on plain HTML only for a field no component fits.

## Examples

### Form field

`field` stacks a `field-label` over a `field-control`, a gray fill in a thin border. The fill lightens under the
pointer, and the border takes the text's color on focus. `aria-invalid="true"` turns the border red.

<!-- render: _examples/fields/field-control.astro -->

<!-- code: _examples/fields/field-control.astro -->

### Highlighted field

`field-box` holds a bare `field-box-input` and its icons in a gray box with no border, for a field that leads its
page.

<!-- render: _examples/fields/field-box.astro -->

<!-- code: _examples/fields/field-box.astro -->

### Chips

`input-chip` is a value the reader put in, such as a file to send. A `field-icon-button` at its end removes it.

<!-- render: _examples/fields/input-chip.astro -->

<!-- code: _examples/fields/input-chip.astro -->
