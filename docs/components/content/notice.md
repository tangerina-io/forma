---
title: Notice
description: A banner that tells the reader of a state, news, a risk or a failure.
order: 9
source: src/components/content/Notice.astro
---

```ts
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
```

## Examples

### Tones

The `tone` says what the reader must do. `note` is gray, for a state that stays, often one someone chose. `info` is
blue, for news of what just happened. `warning` is yellow, for a risk to act on before it goes wrong. `error` is red,
for something that failed.

<!-- render: _examples/notice/tones.astro -->

<!-- code: _examples/notice/tones.astro -->

### Above a form

The `main` variant sets the notice in the main text size, on an action page above its form. The `small` default fits the
header of an overview page.

<!-- render: _examples/notice/main.astro -->

<!-- code: _examples/notice/main.astro -->

### Filled by a script

With `keepEmpty`, the box is drawn with no content, for a script that fills it later. Here it starts hidden and shows
once the button is pressed.

<!-- render: _examples/notice/script.astro -->

<!-- code: _examples/notice/script.astro -->

## Guidelines

- Never draw a box of your own for a message: use a `Notice`.
- Pick the tone by what the reader must do, not by how the news feels. An archived project is a `note`, not a `warning`.
- Write one or two plain sentences: what happened, then what to do.

## Accessibility

- The role follows the tone: `error` is an `alert`, read out at once; `info` is a `status`, read out when the reader
  pauses; `note` and `warning` are a `note`. A `role` of your own wins.
- Color is never the only sign: the words say what kind of news it is.

View the properties of `Notice` in the [Components API Reference](/forma/api-references/components/content/#notice).
