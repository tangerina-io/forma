---
title: Grid
description: A grid of a set number of columns per screen width, or as many as fit.
order: 3
source: src/components/wrapper/Grid.astro
---

```ts
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
```

## Examples

### Columns per width

The default `columns` sets how many columns at each width: `xsmall` below 30rem, `small` from 30rem, `medium` from 48rem
and `large` from 64rem. Each inherits the one before, so set only the widths where the count changes.

<!-- live-example: components/wrapper/grid/columns -->

```astro
---
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";

const materials = ["Rubber", "Steel", "Glass", "Wood", "Concrete", "Clay"];
---

<Grid small={2} medium={3}>
  {
    materials.map((material) => (
      <div class="filled-surface">
        <Paragraph class="margin-block-0">{material}</Paragraph>
      </div>
    ))
  }
</Grid>
```

### As many as fit

`autofit` and `autofill` fit as many columns of at least `minColumnWidth` rem as the row holds, up to `maxColumnCount`.
With few items, `autofit` stretches them across the row, as on top; `autofill` keeps the empty columns, as below.

<!-- live-example: components/wrapper/grid/auto -->

```astro
---
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";

const plugins = ["Blender", "Maya"];
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Grid variant="autofit" minColumnWidth={10}>
    {
      plugins.map((plugin) => (
        <div class="filled-surface">
          <Paragraph class="margin-block-0">{plugin}</Paragraph>
        </div>
      ))
    }
  </Grid>
  <Grid variant="autofill" minColumnWidth={10}>
    {
      plugins.map((plugin) => (
        <div class="filled-surface">
          <Paragraph class="margin-block-0">{plugin}</Paragraph>
        </div>
      ))
    }
  </Grid>
</div>
```

## Behavior

- Every cell of a row is as tall as the tallest, so cards of one set line up. The gap is the site's gutter.
- Nothing renders when the slot is empty.

## Guidelines

- A set of like items, such as cards or plans, goes in a `Grid`; text beside a picture goes in a `ContentWrapper` with
  `columns`.
- Use the widths `Grid` declares, never a breakpoint of your own.

View the properties of `Grid` in the [Components API Reference](/forma/api-references/components/wrapper/#grid).
