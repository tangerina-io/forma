---
title: ButtonWrapper
description: A row of buttons that wraps on narrow screens.
order: 1
source: src/components/wrapper/ButtonWrapper.astro
---

```ts
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
```

## Examples

### After text

A row of buttons that wraps on a narrow screen. Its default top margin sets it apart from the text above; `marginTop`
changes it, and `"0"` drops it for a row that stands alone.

<!-- render: _examples/button-wrapper/default.astro -->

<!-- code: _examples/button-wrapper/default.astro -->

### Centered

The row follows the alignment of the `ContentWrapper` around it, so a `centered` block centers its buttons too.

<!-- render: _examples/button-wrapper/centered.astro -->

<!-- code: _examples/button-wrapper/centered.astro -->

## Behavior

- Nothing renders when the slot is empty.

## Guidelines

- Put every row of buttons in a `ButtonWrapper`, primary first.
- Change the space above with `marginTop`, never a margin utility.

View the properties of `ButtonWrapper` in the [Components API Reference](/forma/api-references/components/wrapper/#buttonwrapper).
