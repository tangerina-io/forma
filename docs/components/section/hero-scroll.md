---
title: HeroScroll
description: A first section over a video that plays as the page scrolls.
order: 2
source: src/components/section/HeroScroll.astro
---

```ts
import HeroScroll from "@tangerina-io/forma/components/section/HeroScroll.astro";
```

## Examples

### Scrolled video

Scroll inside the frame. The section stays pinned for three screens while the video plays forward with the page and a
ring in the corner fills; the words fade over the pinned part. The page then moves on as the video ends.

<!-- render: ../../examples/hero-scroll/default.astro height=32 -->

## Accessibility and behavior

- `label` names the video for screen readers. The video never plays with sound and has no controls: the scroll drives
  it.
- The video is loaded whole into memory, so every seek is instant and phones that need byte ranges still show it. It is
  primed on the first touch where the phone asks for one.
- `theme` is `dark` by default, so the words read over the video and its shade. `paddingTop` and `paddingBottom` pass to
  its `Section`.
- Nothing renders without `src`, or with an empty default slot.

## Guidelines

- Use it only as the first section of a page, under a `Nav` with `overlap` and `topTheme="dark"`, so the bar reads over
  the video.
- Keep the video short and small: it loads in full before it shows.
- Give `webmSrc` too, a 2K VP9 WebM with a keyframe on every frame, so Android phones keep up with the scroll.
- Give `smallSrc` and `smallWebmSrc` too, the same video at 1K, so phones decode fewer pixels.

View the properties of `HeroScroll` in the [Components API Reference](/forma/api-references/components/section/#heroscroll).
