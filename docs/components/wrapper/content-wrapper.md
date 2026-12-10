---
title: ContentWrapper
description: A block of content laid out and aligned in one column or two.
order: 2
source: src/components/wrapper/ContentWrapper.astro
---

```ts
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
```

## Examples

### Stack and centered

The default `stack` holds a block of content in one column. `centered` centers it, and everything inside reads the same
alignment, so the buttons move with the words.

<!-- live-example: components/wrapper/content-wrapper/stack -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-8">
  <ContentWrapper>
    <Eyebrow>Simulation engine</Eyebrow>
    <Heading variant="h3" anchor={false}>Objects that bend and break</Heading>
    <Paragraph maxWidth={44}>
      Rubber bounces, metal dents and stays dented, and glass breaks into
      pieces.
    </Paragraph>
    <ButtonWrapper>
      <Button element="link" href="/get-started">Get started</Button>
    </ButtonWrapper>
  </ContentWrapper>
  <ContentWrapper centered>
    <Eyebrow>Simulation engine</Eyebrow>
    <Heading variant="h3" anchor={false}>Objects that bend and break</Heading>
    <Paragraph maxWidth={44}>
      Rubber bounces, metal dents and stays dented, and glass breaks into
      pieces.
    </Paragraph>
    <ButtonWrapper>
      <Button element="link" href="/get-started">Get started</Button>
    </ButtonWrapper>
  </ContentWrapper>
</div>
```

### Columns

`columns` sets the default slot beside the `column2` slot from 64rem, and one over the other below. `reverse` shows the
second column first, as here. A column that holds only a picture or a video takes a 3 by 2 frame.

<!-- live-example: components/wrapper/content-wrapper/columns -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<ContentWrapper variant="columns" reverse>
  <Heading variant="h4" anchor={false}>Bake to disk</Heading>
  <Paragraph>
    Keep a long simulation and play it back at once. A baked scene opens with
    its frames.
  </Paragraph>
  <Img
    slot="column2"
    src={sampleImage}
    alt="Red, orange and yellow light in soft folds"
  />
</ContentWrapper>
```

### Auto width

`auto-width` sets each column only as wide as its content, at either end of the row, such as a title and its button.

<!-- live-example: components/wrapper/content-wrapper/auto-width -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<ContentWrapper variant="auto-width">
  <Heading variant="h4" anchor={false}>Devices</Heading>
  <Paragraph class="color-faded">3 of 5 seats in use</Paragraph>
  <ButtonWrapper slot="column2" marginTop="0">
    <Button emphasis="secondary">Add a device</Button>
  </ButtonWrapper>
</ContentWrapper>
```

### Contain

`contain` puts both columns in one filled box, the picture reaching its edges.

<!-- live-example: components/wrapper/content-wrapper/contain -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<ContentWrapper variant="contain" class="radius-large">
  <Heading variant="h4" anchor={false}>One light. Every surface.</Heading>
  <Paragraph>
    The text and the picture share one filled box, the picture reaching its
    edges.
  </Paragraph>
  <Img slot="column2" src={sampleImage} />
</ContentWrapper>
```

### Card

`card` centers the words over the picture in a dark box with large corners. `mediaOpacity` fades the picture, 70 by
default.

<!-- live-example: components/wrapper/content-wrapper/card -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<ContentWrapper variant="card" mediaOpacity={50}>
  <Heading variant="h3" anchor={false}>Ready to break things?</Heading>
  <Paragraph maxWidth={36}>
    Free up to 2,500 tetrahedrons per scene.
  </Paragraph>
  <ButtonWrapper>
    <Button element="link" href="/get-started">Download</Button>
  </ButtonWrapper>
  <Img slot="column2" src={sampleImage} />
</ContentWrapper>
```

### Sticky visual

From 64rem, `sticky-visual` keeps the square picture in view while the words beside it scroll; `sticky-content` keeps
the words in view instead. Scroll this page to view it.

<!-- live-example: components/wrapper/content-wrapper/sticky -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<ContentWrapper variant="sticky-visual">
  <Heading variant="h4" anchor={false}>How a scene runs</Heading>
  <Paragraph>
    Each frame splits into substeps. A stiff material takes more of them to hold
    steady.
  </Paragraph>
  <Paragraph>
    Contacts are found between the surfaces of every pair of bodies that come
    close, then pushed apart.
  </Paragraph>
  <Paragraph>
    A body that breaks splits along the faces of its tetrahedrons, and each
    piece goes on as a body of its own.
  </Paragraph>
  <Paragraph>
    Bodies that stop moving fall asleep, so a settled pile costs nothing until
    something hits it.
  </Paragraph>
  <Paragraph>
    Bake the scene to disk to keep every frame and play it back at once.
  </Paragraph>
  <Img slot="column2" src={sampleImage} />
</ContentWrapper>
```

### Breakout

`breakout` runs the picture to the window's edge while the words keep to the page's column. It needs the whole window,
so it is shown in a frame.

<!-- live-frame: components/wrapper/content-wrapper/breakout height=27 layoutWidth=80 narrowHeight=31 -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<main id="main">
  <Section paddingTop="none" paddingBottom="none">
    <ContentWrapper variant="breakout">
      <Heading variant="h3">Bake to disk</Heading>
      <Paragraph maxWidth={36}>
        Keep a long simulation and play it back at once. The picture runs to the
        window's edge.
      </Paragraph>
      <Img slot="column2" src={sampleImage} />
    </ContentWrapper>
  </Section>
</main>
```

## Behavior

- Each column is a flex column that reads one alignment variable, so `ButtonWrapper` and everything else inside follow
  `centered`.
- `column1Class` and `column2Class` pass utility classes to each column. Nothing renders when both slots are empty.

## Guidelines

- Prefer `ContentWrapper` to a plain `div` for a block of content inside a `Section`.
- A layout that needs its own CSS is a variant here, not a new wrapper.

View the properties of `ContentWrapper` in the [Components API Reference](/forma/api-references/components/wrapper/#contentwrapper).
