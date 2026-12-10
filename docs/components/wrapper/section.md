---
title: Section
description: A band of the page with its theme, its room above and below and its width.
order: 4
source: src/components/wrapper/Section.astro
---

```ts
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
```

## Examples

### Themes and room

A section is a band of the page across its whole width, its content held to the page's column. `theme` draws the band
and everything in it in `light`, `dark` or `brand`; keep `brand` for the one band a page sets apart. `paddingTop` and
`paddingBottom` set the room above and below, here `small`.

<!-- render: _examples/section/themes.astro variant=full -->

<!-- code: _examples/section/themes.astro -->

### With a background

The `background` slot fills the band behind its content, such as a picture and an `Overlay`. `align` lines the content
up at the start, center or end, and `gap` sets the space between its children.

<!-- render: _examples/section/background.astro variant=full -->

<!-- code: _examples/section/background.astro -->

## Behavior

- The section is a `section` element; its content sits in a container that `containerClass` and `containerAttrs` reach.
- `paddingTop="navoverlap"` adds the bar's height to the room above, for a first section that runs under a `Nav` with
  `overlap`. `fullHeight` makes the section at least as tall as the window.
- Nothing renders when both slots are empty.

## Guidelines

- Build a page from sections, each holding a `ContentWrapper`, a `Grid` or both.
- Keep the default room, and change it only where a page needs it, such as `paddingTop="none"` on a section that goes on
  from the one above it.

View the properties of `Section` in the [Components API Reference](/forma/api-references/components/wrapper/#section).
