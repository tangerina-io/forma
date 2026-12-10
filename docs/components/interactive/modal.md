---
title: Modal
description: A dialog over the page, which keeps the reader until it closes.
order: 6
source: src/components/interactive/Modal.astro
---

```ts
import Modal from "@tangerina-io/forma/components/interactive/Modal.astro";
```

## Examples

### Confirm

The default `small` modal asks one question, in `heading`, and says what the answer does, in `text`. Its buttons answer
it. A button with `data-modal-open` set to the modal's `id` opens it; any element with `data-modal-close` closes it.

<!-- render: _examples/modal/confirm.astro -->

<!-- code: _examples/modal/confirm.astro -->

### A hint with markup

The `text` slot takes the place of `text` for a hint that holds markup, such as a word in bold, or runs to a second
paragraph. Give it one or two `Paragraph`s; it fades them as it fades `text`.

<!-- render: _examples/modal/text-slot.astro -->

<!-- code: _examples/modal/text-slot.astro -->

### Side panel and full screen

A `side-panel` slides in from the end of the window, for details beside the list they come from. A `full-screen` modal
covers the whole window. A link to `#` and the modal's `id` opens it too.

<!-- render: _examples/modal/panels.astro -->

<!-- code: _examples/modal/panels.astro -->

### Near the top

A `top` modal opens near the top of the window, and fills the screen on a phone, as a search box does. It has no heading
and no close button of its own: its content brings them.

<!-- render: _examples/modal/top.astro -->

<!-- code: _examples/modal/top.astro -->

## Guidelines

- Use a modal for a question the reader must answer before going on, or a short task. Content the reader may want beside
  the page stays on the page.
- Write the heading as the question the buttons answer, and name each button after what it does: "Remove device",
  "Cancel".
- Give the safe answer `autofocus`, so Enter never takes something away by chance.

## Behavior

- Without an `id` nothing could open the modal, so it draws nothing.
- The modal opens from a `data-modal-open` button, a link to its `id`, or a page address with `?modal=` and its `id`,
  which it then removes from the address. A link opened in a new tab still goes to its page.
- Escape, the close button and a click on the backdrop close it. A page restored by Back or Forward opens with the modal
  closed.
- It sends `modal-open` and `modal-close` events, which bubble, for a page's script. The page behind it does not scroll.

## Accessibility

- The modal is a `dialog` element opened as modal: focus stays inside it, and the page behind is out of reach until it
  closes.
- `label` names the dialog for a screen reader. Set it on every modal, the more so on a `top` one, which has no heading.

View the properties of `Modal` in the [Components API Reference](/forma/api-references/components/interactive/#modal).
