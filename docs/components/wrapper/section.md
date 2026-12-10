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
and everything in it in `light`, `dark` or `brand`. `paddingTop` and `paddingBottom` set the room above and below, here
`small`.

<!-- live-example: components/wrapper/section/themes variant=full -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Section theme="dark" paddingTop="small" paddingBottom="small">
  <ContentWrapper>
    <Heading variant="h4" anchor={false}>Dark</Heading>
    <Paragraph maxWidth={44}>
      A section draws itself and everything in it in its own theme.
    </Paragraph>
  </ContentWrapper>
</Section>
<Section theme="brand" paddingTop="small" paddingBottom="small">
  <ContentWrapper>
    <Heading variant="h4" anchor={false}>Brand</Heading>
    <Paragraph maxWidth={44}>
      The brand theme, for the one band a page wants to stand out.
    </Paragraph>
  </ContentWrapper>
</Section>
```

### With a background

The `background` slot fills the band behind its content, such as a picture and an `Overlay`. `align` lines the content
up at the start, center or end, and `gap` sets the space between its children.

<!-- live-example: components/wrapper/section/background variant=full -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";
import sampleImage from "../assets/sample.jpg";
---

<Section theme="dark" align="center" gap="4">
  <Img slot="background" src={sampleImage} />
  <Overlay slot="background" strength={60} />
  <Heading variant="h3" anchor={false}>Text over a picture</Heading>
  <Paragraph maxWidth={40}>
    The background slot holds a picture and the tint that keeps the text
    readable.
  </Paragraph>
  <ButtonWrapper marginTop="0">
    <Button element="link" href="/get-started">Get started</Button>
  </ButtonWrapper>
</Section>
```

## Behavior

- The section is a `section` element; its content sits in a container that `containerClass` and `containerAttrs` reach.
- `navoverlap` adds the bar's height to the room above, for a first section that runs under a `Nav` with `overlap`.
  `fullHeight` makes the section at least as tall as the window.
- Nothing renders when both slots are empty.

## Guidelines

- Build a page from sections, each holding a `ContentWrapper`, a `Grid` or both.
- Keep the default room between sections, and change it on the one section that needs it.

View the properties of `Section` in the [Components API Reference](/forma/api-references/components/wrapper/#section).
