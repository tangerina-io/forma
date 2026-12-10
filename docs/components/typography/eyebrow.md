---
title: Eyebrow
description: The short line over a heading that says where it sits.
order: 2
source: src/components/typography/Eyebrow.astro
---

```ts
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
```

## Examples

### Over a heading

A short line in the small text style, set over the heading it leads, in a `ContentWrapper`.

<!-- live-example: components/typography/eyebrow/default -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<ContentWrapper>
  <Eyebrow>Simulation engine</Eyebrow>
  <Heading anchor={false}>Objects that bend, dent and break</Heading>
  <Paragraph maxWidth={52}>
    Rubber bounces, metal dents and stays dented, and glass and concrete break
    into pieces.
  </Paragraph>
</ContentWrapper>
```

### Tags

The `tag` variant draws the words on a round, filled box, for a label such as a host or a language. `tag="span"` keeps a
row of them inline.

<!-- live-example: components/typography/eyebrow/tag -->

```astro
---
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
---

<div class="flex-horizontal-wrap gap-3">
  <Eyebrow variant="tag" tag="span">Blender</Eyebrow>
  <Eyebrow variant="tag" tag="span">Maya</Eyebrow>
  <Eyebrow variant="tag" tag="span">C</Eyebrow>
  <Eyebrow variant="tag" tag="span">Rust</Eyebrow>
  <Eyebrow variant="tag" tag="span">Python</Eyebrow>
</div>
```

### Centered

An eyebrow follows the alignment of the `ContentWrapper` it sits in.

<!-- live-example: components/typography/eyebrow/centered -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Eyebrow from "@tangerina-io/forma/components/typography/Eyebrow.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
---

<ContentWrapper centered>
  <Eyebrow variant="tag">New</Eyebrow>
  <Heading tag="h3" variant="h3">Bakes resume where they stopped</Heading>
</ContentWrapper>
```

## Guidelines

- Use an eyebrow to say where a section sits, such as its product or its kind: "Simulation engine", "Tutorial". Keep it
  to two or three words.
- Do not use it in place of a heading, nor for a sentence: it is read before the heading, not as one.
- Use the `tag` variant for a label, and `Notice` for news the reader must act on.

## Behavior and accessibility

- It is a paragraph by default. Set `tag` to a heading level only when the eyebrow is itself the heading of what
  follows.
- The component draws nothing without content.

View the properties of `Eyebrow` in the [Components API Reference](/forma/api-references/components/typography/#eyebrow).
