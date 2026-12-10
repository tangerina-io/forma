---
title: Spinner
description: A turning mark that shows something is loading.
order: 6
source: src/components/media/Spinner.astro
---

```ts
import Spinner from "@tangerina-io/forma/components/media/Spinner.astro";
```

## Examples

### Inline

The default `inline` spinner turns beside text, at the text's size. A busy button draws one before its words, through
its `spinner` property.

<!-- render: _examples/spinner/inline.astro -->

<!-- code: _examples/spinner/inline.astro -->

### Region

`variant="region"` holds the place of a part that is still loading, such as the payment provider's card fields, and
turns in its middle.

<!-- render: _examples/spinner/region.astro -->

<!-- code: _examples/spinner/region.astro -->

## Accessibility and behavior

- With `label` the spinner is a status read out by screen readers, such as "Loading card fields". Without one it is
  hidden from them, for where the text beside it already says what is happening, as a busy button's own words do.
- A spinner the page shows and hides later is not read out as it appears: give it no label, and say what loads in a
  status region that stays on the page.
- When the reader asks for reduced motion the spinner still turns, slower, so it reads as waiting rather than as an
  icon.

## Guidelines

- One spinner per wait, where the result will appear; never a spinner over the whole page.
- To lay a `region` spinner over a box whose height is set by something else, such as a frame still loading, add the
  `cover-absolute` class and give the box `position-relative`: the spinner then takes the box's height, however short.

View the properties of `Spinner` in the [Components API Reference](/forma/api-references/components/media/#spinner).
