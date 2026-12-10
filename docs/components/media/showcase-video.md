---
title: ShowcaseVideo
description: A video that plays in its frame, with a title and text over it.
order: 5
source: src/components/media/ShowcaseVideo.astro
---

```ts
import ShowcaseVideo from "@tangerina-io/forma/components/media/ShowcaseVideo.astro";
```

## Examples

### With a title

The video plays in its frame, muted and looping, with `heading` and `text` over it and a button that pauses and plays
it.

<!-- live-example: components/media/showcase-video/default -->

```astro
---
import ShowcaseVideo from "@tangerina-io/forma/components/media/ShowcaseVideo.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<ShowcaseVideo
  src={sampleVideo}
  poster={sampleImage.src}
  label="Red, orange and yellow light folds slowly"
  heading="One light. Every surface."
  text="The colors fold into each other and drift apart."
/>
```

### Video alone

Without `heading` the frame holds the video and its button only.

<!-- live-example: components/media/showcase-video/plain -->

```astro
---
import ShowcaseVideo from "@tangerina-io/forma/components/media/ShowcaseVideo.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<ShowcaseVideo
  src={sampleVideo}
  poster={sampleImage.src}
  label="Red, orange and yellow light folds slowly"
/>
```

## Accessibility and behavior

- `label` names the video for screen readers. The button says "Pause" while the video plays and "Play" while it is
  paused.
- A reader who asks for reduced motion gets the video paused, to start with the button.
- The frame is always drawn in the dark theme, so its words read over the video. `heading` and `text` take inline
  markup.

## Guidelines

- A short, silent loop that shows the product at work. For a video with sound or one to watch through, use `Video` with
  `controls`.
- Always pass a `poster`, the first frame.

View the properties of `ShowcaseVideo` in the [Components API Reference](/forma/api-references/components/media/#showcasevideo).
