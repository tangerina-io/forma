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

<!-- live-frame: components/section/hero-scroll/default height=32 -->

```astro
---
import HeroScroll from "@tangerina-io/forma/components/section/HeroScroll.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import sampleVideo from "../assets/sample.mp4";
import sampleImage from "../assets/sample.jpg";
---

<main id="main">
  <HeroScroll
    src={sampleVideo}
    poster={sampleImage.src}
    label="Red, orange and yellow light folds slowly"
  >
    <ContentWrapper centered>
      <Heading tag="h1" variant="h1" maxWidth={18} class="heading-accent">
        Objects that <strong>bend</strong> and break
      </Heading>
      <Paragraph variant="large" maxWidth={44}>
        Scroll, and the colors drift with the page.
      </Paragraph>
      <ButtonWrapper>
        <Button element="link" href="/get-started">Get started</Button>
      </ButtonWrapper>
    </ContentWrapper>
  </HeroScroll>
  <Section>
    <ContentWrapper>
      <Heading variant="h4">After the hero</Heading>
      <Paragraph maxWidth={52}>
        The page goes on once the video has played to its end.
      </Paragraph>
    </ContentWrapper>
  </Section>
</main>
```

## Accessibility and behavior

- `label` names the video for screen readers. The video never plays with sound and has no controls: the scroll drives
  it.
- The video is loaded whole into memory, so every seek is instant and phones that need byte ranges still show it. It is
  primed on the first touch where the phone asks for one.
- `theme` is `dark` by default, so the words read over the video and its shade. `paddingTop` and `paddingBottom` pass to
  its `Section`.
- Nothing renders without `src`, or with an empty default slot.

## Guidelines

- Only as the first section of a page, under a `Nav` with `overlap`.
- Keep the video short and small: it loads in full before it shows.

View the properties of `HeroScroll` in the [Components API Reference](/forma/api-references/components/section/#heroscroll).
