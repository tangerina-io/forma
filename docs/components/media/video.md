---
title: Video
description: A video in a frame, playing on its own or with controls.
order: 7
source: src/components/media/Video.astro
---

```ts
import Video from "@tangerina-io/forma/components/media/Video.astro";
```

## Examples

### Playing on its own

By default the video plays muted and looping, as a moving picture. `variant` sets the frame's ratio: `16-9`, the
default, or `2-1`, `3-2`, `5-4`, `1-1`, `4-5` and `2-3`. `custom` takes any CSS ratio in `ratio`, and `auto` keeps the
video's own.

<!-- render: _examples/video/ratios.astro -->

<!-- code: _examples/video/ratios.astro -->

### With controls

A video to watch through waits for the reader: turn `autoplay` and `loop` off and pass the browser's own `controls`.

<!-- render: _examples/video/controls.astro -->

<!-- code: _examples/video/controls.astro -->

## Accessibility and behavior

- Browsers only start a video on their own when it is muted, so `autoplay` needs `muted`, which is on by default.
- The video plays inline on phones. Name one that says something with `aria-label`.
- A video shows a faint fill while it loads; `transparent` fits it without cropping and drops the fill.

## Guidelines

- Keep looping videos short and silent, and always pass a `poster`.

View the properties of `Video` in the [Components API Reference](/forma/api-references/components/media/#video).
