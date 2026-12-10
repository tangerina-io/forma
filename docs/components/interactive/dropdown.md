---
title: Dropdown
description: A button that opens a menu or a panel under it.
order: 4
source: src/components/interactive/Dropdown.astro
---

```ts
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";
```

## Examples

### A menu of links

A `menu-list` of `menu-item` links, each with a mark, a title and a line of text. The panel keeps a thin edge around the
rows. With `stretch`, below 48rem the panel spans the nearest positioned ancestor, such as a sticky nav, so a wide menu
fits a phone.

<!-- live-example: components/interactive/dropdown/menu -->

```astro
---
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
import download from "@tangerina-io/forma/assets/icons/download.svg";
import bookOpen from "@tangerina-io/forma/assets/icons/book-open.svg";
---

<div class="position-relative">
  <Dropdown label="Resources" variant="stretch">
    <div class="menu-list">
      <a class="menu-item" href="/components">
        <span class="menu-item-mark"><Icon src={deformable} /></span>
        <span class="menu-item-title">Deformable</span>
        <span class="menu-item-text text-style-small">
          Deformation and fracture for Blender and Maya.
        </span>
      </a>
      <a class="menu-item" href="/get-started">
        <span class="menu-item-mark"><Icon src={download} /></span>
        <span class="menu-item-title">Downloads</span>
        <span class="menu-item-text text-style-small">
          The plugins and the SDKs for every platform.
        </span>
      </a>
      <a class="menu-item" href="/patterns/fields">
        <span class="menu-item-mark"><Icon src={bookOpen} /></span>
        <span class="menu-item-title">Documentation</span>
        <span class="menu-item-text text-style-small">
          Guides and references for every product.
        </span>
      </a>
    </div>
  </Dropdown>
</div>
```

### A panel of text

Any content fits the panel, such as a short note and a link. `toggleLabel` gives the trigger a fuller accessible name,
which holds its visible words.

<!-- live-example: components/interactive/dropdown/panel -->

```astro
---
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<Dropdown label="Version 0.9" toggleLabel="Version 0.9, what's new">
  <Paragraph>
    Faster contact between many small pieces, and a new Glass preset.
  </Paragraph>
  <Paragraph>
    <TextLink href="/get-started">View the release notes</TextLink>
  </Paragraph>
</Dropdown>
```

### In a nav bar

The `nav` variant reads as a link of the bar beside it, and opens in the flow below 48rem, as inside a phone's menu.
With `hover`, a mouse opens it from 48rem up.

<!-- live-example: components/interactive/dropdown/nav -->

```astro
---
import Dropdown from "@tangerina-io/forma/components/interactive/Dropdown.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
---

<Grid medium={4} class="gap-row-0">
  <Dropdown label="Products" variant="nav" hover>
    <div class="menu-list">
      <a class="menu-item" href="/components">
        <span class="menu-item-title">Deformable</span>
      </a>
    </div>
  </Dropdown>
  <Dropdown label="Learn" variant="nav" hover>
    <div class="menu-list">
      <a class="menu-item" href="/get-started">
        <span class="menu-item-title">Get started</span>
      </a>
      <a class="menu-item" href="/patterns">
        <span class="menu-item-title">Patterns</span>
      </a>
    </div>
  </Dropdown>
</Grid>
```

## Guidelines

- Use a dropdown for links and short content that would crowd the bar. For a choice in a form, use `Select`; for a task
  that keeps the reader, use `Modal`.
- Name the trigger after what the panel holds: "Resources", "Products". Omit `label` and give only `toggleLabel` for a
  trigger that shows the arrow alone.
- The `menu` variant is the end of a bordered control. Use it through `SplitButton`.

## Behavior

- The dropdown is a `details` element: it opens without JavaScript, and the script adds the rest.
- A click outside the panel, focus leaving it, or Escape closes it. Escape puts the focus back on the trigger.
- With `hover`, the panel stays open while the pointer crosses the gap to it. A click on the trigger keeps it open.
  Touch and keyboard still use the trigger.

## Accessibility

- While the panel is open, the Up and Down arrow keys move between its links and buttons, and wrap around at the ends.
- `toggleLabel` must hold the trigger's visible words, so a reader using voice control can name it.

View the properties of `Dropdown` in the [Components API Reference](/forma/api-references/components/interactive/#dropdown).
