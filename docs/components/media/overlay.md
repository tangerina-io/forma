---
title: Overlay
description: A tint over a picture or a video, so the text on it reads.
order: 4
source: src/components/media/Overlay.astro
---

```ts
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";
```

## Examples

### Solid

An even tint over the whole picture. `strength` sets how dark, from 0 to 100; the default is 50.

<!-- render: _examples/overlay/solid.astro variant=full -->

<!-- code: _examples/overlay/solid.astro -->

### Gradient

`variant="gradient"` is a lighter tint that darkens toward the bottom, so more of the picture shows above the words.

<!-- render: _examples/overlay/gradient.astro variant=full -->

<!-- code: _examples/overlay/gradient.astro -->

## Accessibility and behavior

- The overlay fills the box it sits in, over what comes before it, such as a `Section`'s `background` slot after its
  picture.
- It is an empty box; screen readers pass it by.

## Guidelines

- Use the lowest `strength` at which the text still reads.
- Draw the section in the dark theme, so its text is light over the tint.

View the properties of `Overlay` in the [Components API Reference](/forma/api-references/components/media/#overlay).
