---
title: Key
description: A key to press, or a combination with a box for each key.
order: 4
source: src/components/typography/Key.astro
---

```ts
import Key from "@tangerina-io/forma/components/typography/Key.astro";
```

## Examples

### Keys in a sentence

A key is a keycap in the text's own color. Write a combination with `+` between its keys, and each key gets its own
box. A `+` with nothing on one side is the `+` key itself, so `Ctrl++` is Ctrl and `+`.

<!-- render: _examples/key/default.astro -->

<!-- code: _examples/key/default.astro -->

### Subtle

The `subtle` variant draws the keys as faded text with no box, for a hint beside a control, such as a search field's
shortcut.

<!-- render: _examples/key/subtle.astro -->

<!-- code: _examples/key/subtle.astro -->

## Guidelines

- Name a key as it is printed on the keyboard: Ctrl, Shift, Esc, Page Up. Give the Mac's keys in their own `Key`.
- Use `subtle` only beside the control the shortcut opens, where a keycap would read as a second control.

## Behavior and accessibility

- Each key is a `kbd`, and a combination is a `kbd` of its keys, as the HTML specification nests them. A combination
  moves to the next line whole, and breaks after a `+` only when it is longer than a line, never inside a key.
- `RichText` draws a `kbd` written in its HTML with the same look, so HTML from Markdown needs no component.
  `comboMarkup` from `utils/keys.ts` writes the inside of a combination's `kbd` as the component does, for prose that
  turns its own text into keys.
- The component draws nothing without content.

View the properties of `Key` in the [Components API Reference](/forma/api-references/components/typography/#key).
