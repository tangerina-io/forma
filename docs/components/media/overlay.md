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

<!-- live-example: components/media/overlay/solid variant=full -->

```astro
---
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import sampleImage from "../assets/sample.jpg";
---

<Section theme="dark" paddingTop="small" paddingBottom="small">
  <Img slot="background" src={sampleImage} />
  <Overlay slot="background" strength={70} />
  <ContentWrapper centered>
    <Heading variant="h3" anchor={false}>Text over a picture</Heading>
    <Paragraph maxWidth={40}>
      An even tint, here at 70%, keeps every word readable.
    </Paragraph>
  </ContentWrapper>
</Section>
```

### Gradient

`variant="gradient"` is a lighter tint that darkens toward the bottom, so more of the picture shows above the words.

<!-- live-example: components/media/overlay/gradient variant=full -->

```astro
---
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import sampleImage from "../assets/sample.jpg";
---

<Section theme="dark" paddingTop="small" paddingBottom="small">
  <Img slot="background" src={sampleImage} />
  <Overlay slot="background" variant="gradient" strength={60} />
  <ContentWrapper>
    <Heading variant="h3" anchor={false}>One light. Every surface.</Heading>
    <Paragraph maxWidth={40}>
      The tint darkens toward the bottom, so more of the picture shows.
    </Paragraph>
  </ContentWrapper>
</Section>
```

## Accessibility and behavior

- The overlay fills the box it sits in, over what comes before it, such as a `Section`'s `background` slot after its
  picture.
- It is an empty box; screen readers pass it by.

## Guidelines

- Use the lowest `strength` at which the text still reads, and check it in both themes.
- Draw the section in the dark theme, so its text is light over the tint.

View the properties of `Overlay` in the [Components API Reference](/forma/api-references/components/media/#overlay).
