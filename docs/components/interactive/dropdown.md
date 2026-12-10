---
title: Dropdown
description: A button that opens a menu or a panel under it.
order: 4
source: src/components/interactive/Dropdown.astro
---

```ts
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";
```

## Examples

### A menu of links

A `menu-list` of `menu-item` links, each with a mark, a title and a line of text. With `stretch`, below 48rem the
panel spans the nearest positioned ancestor, such as a sticky nav, so a wide menu fits a phone.

<!-- render: _examples/dropdown/menu.astro -->

<!-- code: _examples/dropdown/menu.astro -->

### A panel of text

Any content fits the panel, such as a short note and a link. `toggleLabel` gives the trigger a fuller accessible name.

<!-- render: _examples/dropdown/panel.astro -->

<!-- code: _examples/dropdown/panel.astro -->

### In a nav bar

The `nav` variant reads as a link of the bar beside it, and opens in the flow below 48rem, as inside a phone's menu.
With `hover`, a mouse opens it from 48rem up.

<!-- render: _examples/dropdown/nav.astro -->

<!-- code: _examples/dropdown/nav.astro -->

## Guidelines

- Use a dropdown for links and short content that would crowd the bar. For a choice in a form, use `Select`; for a task
  that keeps the reader, use `Modal`.
- Name the trigger after what the panel holds: "Resources", "Products". Omit `label` and give only `toggleLabel` for a
  trigger that shows the arrow alone.
- The `menu` variant is the end of a bordered control. Use it through `SplitButton`.

## Behavior

- The dropdown is a `details` element: it opens without JavaScript, and the script adds the rest.
- A click outside the panel, focus leaving it, or Escape closes it. Escape puts the focus back on the trigger.
- With `hover`, the panel stays open while the pointer crosses the gap to it. A click on the trigger keeps it open.
  Touch and keyboard still use the trigger.

## Accessibility

- While the panel is open, the Up and Down arrow keys move between its links and buttons, and wrap around at the ends.
- `toggleLabel` must hold the trigger's visible words, so a reader using voice control can name it.

View the properties of `Dropdown` in the [Components API Reference](/forma/api-references/components/interactive/#dropdown).
