---
title: Img
description: A picture, sized and compressed for the screens it shows on.
order: 3
source: src/components/media/Img.astro
---

```ts
import Img from "@tangerina-io/forma/components/media/Img.astro";
```

## Examples

### Full width

The default `full-width` picture fills its box, and the browser picks from a set of widths up to the size of the source.
Pass `alt` for a picture that says something.

<!-- render: _examples/img/default.astro -->

<!-- code: _examples/img/default.astro -->

### Constrained and densities

`constrained` serves a picture shown at most `width` wide, with its `sizes`. `densities` serves a fixed size at one and
two times, for a small picture such as a profile. Both `width` and `height` crop the picture to that ratio.

<!-- render: _examples/img/sized.astro -->

<!-- code: _examples/img/sized.astro -->

## Accessibility and behavior

- Without `alt` the picture is decorative and screen readers pass it by.
- Pictures load when they come near the screen. Set `loading="eager"`, and `fetchPriority="high"`, for the largest
  picture of the first screen.
- A picture shows a faint fill while it loads; `transparent` fits it without cropping and drops the fill, for a picture
  with transparent parts.
- An imported picture is resized and compressed at build time. A file of `public/` and an SVG are served as they are.

## Guidelines

- Import pictures from the site's `src/`, never `public/`, so each screen gets the size it needs.
- Write `alt` as what the picture shows, not "picture of".

View the properties of `Img` in the [Components API Reference](/forma/api-references/components/media/#img).
