---
title: Button
description: A button, or a link drawn as one, with words or a mark such as play, close or an arrow.
order: 3
source: src/components/interactive/Button.astro
---

```ts
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
```

## Examples

### Emphasis

One primary button per view, for the step most readers take next. The others are secondary. A danger button takes
something away for good.

<!-- render: _examples/button/emphasis.astro -->

<!-- code: _examples/button/emphasis.astro -->

### With an icon

An icon before the words. With `compact`, a phone shows the icon alone and a screen reader still reads the words.

<!-- render: _examples/button/icon.astro -->

<!-- code: _examples/button/icon.astro -->

### Links

With `element="link"` the button is a link drawn as a box, such as a call to action, or Cancel beside a form's Save as
a `secondary` one. A link to another site shows an arrow. The `link` variant is an underlined link led by its `icon`,
such as View source under a page's lead.

<!-- render: _examples/button/link.astro -->

<!-- code: _examples/button/link.astro -->

### Marks

A round button with a mark in place of words, for media, steps and lists. Each has an accessible label of its own, which
`label` changes.

<!-- render: _examples/button/marks.astro -->

<!-- code: _examples/button/marks.astro -->

### Directions

An `arrow` or a `chevron` points `forward` by default, or `back`, `up` or `down`. Up and down point along the page, such
as a jump to the end of a conversation; give them a `label` that says where they go.

<!-- render: _examples/button/directions.astro -->

<!-- code: _examples/button/directions.astro -->

### Busy and disabled

With `spinner`, `markBusy` from `utils/busy.ts` shows the spinner before the words while the page waits, and the words
never change. A disabled button fades whole.

<!-- render: _examples/button/states.astro -->

<!-- code: _examples/button/states.astro -->

## Guidelines

- Write what the button does, as a verb: "Download", "Remove device". Write "Create", never "Make", and "View", never
  "See".
- A button that opens a page is a link. A button that changes something on the page, or sends a form, is a button.
- A box is for one of the place's actions. A lone link of words only, such as Forgot your password?, is a `TextLink`.
  [Links](/forma/foundations/links/) says which kind of link to use.

View the properties of `Button` in the [Components API Reference](/forma/api-references/components/interactive/#button).
