---
title: Input
description: A one-line field set up for its kind of value, such as text, email, password or search.
order: 7
source: src/components/form/Input.astro
---

```ts
import Input from "@tangerina-io/forma/components/form/Input.astro";
```

## Examples

### Kinds of value

The `variant` sets the field's type, its keyboard on a phone, its autofill and its default label. A password field has a
button that shows the password. A required field marks its label.

<!-- render: _examples/input/kinds.astro -->

<!-- code: _examples/input/kinds.astro -->

### Search

A search field has a button that clears it. A field that leads its page, such as a site's search, is `highlighted`: a
gray box without a border.

<!-- render: _examples/input/search.astro -->

<!-- code: _examples/input/search.astro -->

### A link beside the label

The `label-end` slot puts a link at the end of the label's line, outside the label itself.

<!-- render: _examples/input/label-end.astro -->

<!-- code: _examples/input/label-end.astro -->

### A slug that follows another field

`followField` names another field of the form: as that field is typed, this one fills with its slug, its letters and
digits in lowercase, accents dropped, with dashes between words and cut to the field's `maxlength`. Once someone types a
value of their own it stops following; emptied, it follows again.

<!-- render: _examples/input/follow-field.astro -->

<!-- code: _examples/input/follow-field.astro -->

## Guidelines

- Every field has a label. Hide it with `labelHidden` only when the field's place says what it is, as a search box does;
  a screen reader still reads it.
- Put a hint in `help` rather than the placeholder, which goes away as the reader types.
- Every field that takes free text has a length limit, the same as the server's. The `email`, `password`, `search` and
  `url` variants set one; give the others a `maxlength`.

View the properties of `Input` in the [Components API Reference](/forma/api-references/components/form/#input).
