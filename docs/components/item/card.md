---
title: Card
description: A box for one item of a set, with its icon or picture, title, text and button.
order: 1
source: src/components/item/Card.astro
---

```ts
import Card from "@tangerina-io/forma/components/item/Card.astro";
```

## Examples

### Default

An icon, a title, a line of text and a button, on a filled box. The icon takes the color around it, or the headings'
accent with `iconColor="accent"` for the card that leads a set.

<!-- live-example: components/item/card/default -->

```astro
---
import Card from "@tangerina-io/forma/components/item/Card.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
import puzzle from "@tangerina-io/forma/assets/icons/puzzle.svg";
---

<Grid medium={2}>
  <Card
    icon={deformable}
    iconColor="accent"
    heading="Engine"
    text="A simulation engine built on the finite element method. Objects bend, dent and break."
    buttonLabel="View features"
    buttonHref="/components"
  />
  <Card
    icon={puzzle}
    heading="Plugins"
    text="The engine in Blender and Maya, with their own nodes, menus and tools."
    buttonLabel="Download"
    buttonHref="/components"
  />
</Grid>
```

### Compact and themed

A compact card sets its parts closer, for a small grid, and its button is the primary one. `theme` draws a card in
another theme, such as `invert` for one that stands out of its set.

<!-- live-example: components/item/card/compact -->

```astro
---
import Card from "@tangerina-io/forma/components/item/Card.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import packageIcon from "@tangerina-io/forma/assets/icons/package.svg";
---

<Grid medium={2}>
  <Card
    variant="compact"
    icon={packageIcon}
    iconColor="text"
    eyebrow="SDKs"
    heading="C, Rust and Python"
    text="Build the engine into your own tools."
    buttonLabel="View the SDKs"
    buttonHref="/components"
  />
  <Card
    theme="invert"
    heading="Application license"
    text="Ship the engine inside your own app."
    buttonLabel="View pricing"
    buttonHref="/components"
  />
</Grid>
```

### With a picture

A `cover` card lays its words over the picture; a `stacked` card sets them under it, with no box around, and closes with
a link. The link is not underlined: it covers the card, so the whole card is the target. It ends in a chevron, and the
picture zooms under the pointer.

<!-- live-example: components/item/card/pictures -->

```astro
---
import Card from "@tangerina-io/forma/components/item/Card.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import sampleImage from "../assets/sample.jpg";
---

<Grid medium={2}>
  <Card
    variant="cover"
    image={sampleImage}
    eyebrow="Tutorial"
    heading="Break a chair"
    text="A steel ball, a wooden chair and one press of Play."
    buttonLabel="Read the tutorial"
    buttonHref="/components"
  />
  <Card
    variant="stacked"
    image={sampleImage}
    heading="Bake to disk"
    text="Keep a long simulation and play it back at once."
    buttonLabel="Read more"
    buttonHref="/components"
  />
</Grid>
```

## Guidelines

- Cards of one set share a variant, so they line up. Put them in a `Grid`; a card fills its cell.
- A card with a `buttonHref` is a card link: its button covers the card, so the reader can press anywhere on it. A
  link written in its text stays a link of its own. [Links](/forma/foundations/links/) says which kind of link to use.
- A new look for a card is a variant of `Card`, never a second card component.

View the properties of `Card` in the [Components API Reference](/forma/api-references/components/item/#card).
