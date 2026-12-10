---
title: SplitButton
description: A button with a second one beside it that opens more choices.
order: 11
source: src/components/interactive/SplitButton.astro
---

```ts
import SplitButton from "@tangerina-io/forma/components/interactive/SplitButton.astro";
```

## Examples

### Share

The main button does the common thing; the arrow beside it opens the others. The `button` slot fills the main button,
here with an icon and words that say when the link is copied. `buttonAttrs` gives it the `data-` hook its script finds
it by.

<!-- render: _examples/split-button/share.astro -->

<!-- code: _examples/split-button/share.astro -->

### With a label

`label` writes the main button's words when they never change. The menu offers the other choices of the same kind.

<!-- render: _examples/split-button/label.astro -->

<!-- code: _examples/split-button/label.astro -->

## Guidelines

- Use a split button when one action is far more common than its siblings, such as copying a link over the other ways to
  share it. When no choice leads, use a `Dropdown`.
- The menu holds choices of the main button's kind, never unrelated actions.

## Behavior

- The menu is a `Dropdown` of the `menu` variant, and behaves as one: Escape, a click outside and the arrow keys.
- A link in the menu closes it, so the page is as it was on coming back from a link opened in another tab.

## Accessibility

- The arrow has no words, so `toggleLabel` is its accessible name, and the split button draws nothing without it. Write
  what the menu offers: "More ways to share this page".

View the properties of `SplitButton` in the [Components API Reference](/forma/api-references/components/interactive/#splitbutton).
