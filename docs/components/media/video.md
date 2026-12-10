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
default, or `2-1`, `3-2`, `5-4`, `1-1`, `4-5` and `2-3`.

<!-- live-example: components/media/video/ratios -->

```astro
---
import Video from "@tangerina-io/forma/components/media/Video.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<Grid medium={2} class="align-items-center">
  <Video src={sampleVideo} poster={sampleImage.src} />
  <Video src={sampleVideo} poster={sampleImage.src} variant="1-1" />
</Grid>
```

### With controls

A video to watch through waits for the reader: turn `autoplay` and `loop` off and pass the browser's own `controls`.

<!-- live-example: components/media/video/controls -->

```astro
---
import Video from "@tangerina-io/forma/components/media/Video.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<Video
  src={sampleVideo}
  poster={sampleImage.src}
  autoplay={false}
  loop={false}
  controls
  aria-label="Red, orange and yellow light folds slowly"
/>
```

### Custom ratio

`variant="custom"` takes any CSS ratio in `ratio`; `auto` keeps the video's own.

<!-- live-example: components/media/video/custom -->

```astro
---
import Video from "@tangerina-io/forma/components/media/Video.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<Video
  src={sampleVideo}
  poster={sampleImage.src}
  variant="custom"
  ratio="21 / 9"
/>
```

## Accessibility and behavior

- Browsers only start a video on their own when it is muted, so `autoplay` needs `muted`, which is on by default.
- The video plays inline on phones. Name one that says something with `aria-label`.
- A video shows a faint fill while it loads; `transparent` fits it without cropping and drops the fill.

## Guidelines

- Keep looping videos short and silent, and always pass a `poster`.

View the properties of `Video` in the [Components API Reference](/forma/api-references/components/media/#video).
