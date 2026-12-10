---
title: Icon
description: An SVG icon at one of the set sizes, in the color of the text.
order: 2
source: src/components/media/Icon.astro
---

```ts
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
```

## Examples

### Sizes

`small`, `medium`, the default, and `large`. Every icon has one 24 by 24 frame, so each sits the same at every size.

<!-- live-example: components/media/icon/sizes -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
---

<div class="flex-horizontal-wrap align-items-center gap-6">
  <Icon src={deformable} variant="small" />
  <Icon src={deformable} />
  <Icon src={deformable} variant="large" />
</div>
```

### In text and bleeding

`inline` sets the icon in a line of text, at the text's size. `bleed` draws the frame's middle four fifths across the
whole size, for marks that reach the edges of their room, such as a check beside text. The second check is drawn larger
in the same room.

<!-- live-example: components/media/icon/in-text -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import download from "@tangerina-io/forma/assets/icons/download.svg";
import check from "@tangerina-io/forma/assets/icons/check.svg";
---

<div class="flex-vertical-nowrap gap-4">
  <Paragraph>
    Press <Icon src={download} variant="inline" /> Download to get the plugin.
  </Paragraph>
  <div class="flex-horizontal-wrap align-items-center gap-6">
    <Icon src={check} variant="small" />
    <Icon src={check} variant="small" bleed />
  </div>
</div>
```

### Named and full width

An icon is hidden from screen readers unless it has an `aria-label`, as the shield has. `full-width` fills the width of
its box; utilities such as `color-accent` color it.

<!-- live-example: components/media/icon/labelled -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import shieldCheck from "@tangerina-io/forma/assets/icons/shield-check.svg";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
---

<Grid xsmall={2} medium={4} class="align-items-center">
  <Icon src={shieldCheck} aria-label="Verified" />
  <Icon src={deformable} variant="full-width" class="color-accent" />
</Grid>
```

## Accessibility and behavior

- The icon takes the color of the text around it. With no `aria-label` or `aria-labelledby` it is hidden from screen
  readers, as most icons sit beside words that say the same.
- Nothing renders without `src`.

## Guidelines

- Import the SVG from `@tangerina-io/forma/assets/icons/` and pass it as `src`. The [Icons](/forma/foundations/icons/)
  page shows every one.
- Name an icon that stands alone and carries meaning, such as a status; leave a decorative one unnamed.

View the properties of `Icon` in the [Components API Reference](/forma/api-references/components/media/#icon).
