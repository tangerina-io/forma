---
title: Slider
description: A row of slides that scrolls sideways, with its arrows.
order: 10
source: src/components/interactive/Slider.astro
---

```ts
import Slider from "@tangerina-io/forma/components/interactive/Slider.astro";
```

## Examples

### Contained

A `contained` slider keeps its slides inside its own box. Set how many slides show at each width with `xsmall`, `small`,
`medium` and `large`; each width takes the one below it unless set, and a part of a slide, such as 2.5, hints at the
next.

<!-- live-example: components/interactive/slider/contained -->

```astro
---
import Slider from "@tangerina-io/forma/components/interactive/Slider.astro";
import Card from "@tangerina-io/forma/components/item/Card.astro";
---

<Slider label="Tutorials" variant="contained" medium={2} large={3}>
  <Card heading="Drop a cube" text="One body, one ground, one press of Play." />
  <Card heading="Dent a can" text="A metal preset that keeps its new shape." />
  <Card
    heading="Break a window"
    text="Glass that cracks where the ball hits."
  />
  <Card
    heading="Bake to disk"
    text="Keep a long simulation and play it back at once."
  />
</Slider>
```

### Bleed

By default the slides run past the page's margins to the window's edges, and line up with the page's content at rest.
Scroll it: the slides pass the start edge too, here up to the frame's edge.

<!-- live-example: components/interactive/slider/bleed variant=full -->

```astro
---
import Slider from "@tangerina-io/forma/components/interactive/Slider.astro";
import Card from "@tangerina-io/forma/components/item/Card.astro";
---

<div class="padding-6">
  <Slider label="Tutorials" medium={2} large={2.5}>
    <Card
      heading="Drop a cube"
      text="One body, one ground, one press of Play."
    />
    <Card
      heading="Dent a can"
      text="A metal preset that keeps its new shape."
    />
    <Card
      heading="Break a window"
      text="Glass that cracks where the ball hits."
    />
    <Card
      heading="Bake to disk"
      text="Keep a long simulation and play it back at once."
    />
  </Slider>
</div>
```

### Crop start

`crop-start` cuts the slides at the content's start edge as they scroll, and lets them run past the end.

<!-- live-example: components/interactive/slider/crop-start variant=full -->

```astro
---
import Slider from "@tangerina-io/forma/components/interactive/Slider.astro";
import Card from "@tangerina-io/forma/components/item/Card.astro";
---

<div class="padding-6">
  <Slider label="Tutorials" variant="crop-start" medium={2} large={2.5}>
    <Card
      heading="Drop a cube"
      text="One body, one ground, one press of Play."
    />
    <Card
      heading="Dent a can"
      text="A metal preset that keeps its new shape."
    />
    <Card
      heading="Break a window"
      text="Glass that cracks where the ball hits."
    />
    <Card
      heading="Bake to disk"
      text="Keep a long simulation and play it back at once."
    />
  </Slider>
</div>
```

## Guidelines

- Use a slider for a set of like items the reader browses, such as tutorials or quotes. Items the reader compares stay
  side by side in a `Grid`.
- Slides of one set share a look, as `Card`s of one variant do.

## Behavior

- The slides scroll sideways and snap to a slide's start. A mouse drags them; touch swipes them.
- Under the slides, a dot for each stop and the arrow buttons step through them. They hide when every slide fits.
- For a reader who asked for less motion, the buttons jump instead of scrolling smoothly.

## Accessibility

- `label` names the slider for a screen reader, and each slide reads its place, such as "2 of 4".
- The row of slides takes focus, so the arrow keys scroll it. The arrow buttons turn off at the ends.

View the properties of `Slider` in the [Components API Reference](/forma/api-references/components/interactive/#slider).
