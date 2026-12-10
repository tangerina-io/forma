---
title: Menus
description: The rows of a menu, each with a mark, a title and a line of text, and the panel a script opens.
order: 3
source: src/styles/patterns.css
---

`UserMenu` and `SearchPager` draw their rows with these classes, and a `Dropdown` makes room for a `menu-list` in its
panel. A menu a site opens itself can use them too. A panel that a script opens, as `bindMenu` does, is a
`menu-panel`. It shows while the element around it has the class `open`.

## Examples

### Menu rows

`menu-list` holds `menu-item` rows. Each has an optional `menu-item-mark`, a `menu-item-title` and a
`menu-item-text`. The row for the current page carries `aria-current`.

<!-- live-example: patterns/menus/menu -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import deformable from "@tangerina-io/forma/assets/icons/deformable.svg";
import download from "@tangerina-io/forma/assets/icons/download.svg";
---

<div class="menu-list outlined-frame padding-2 text-style-small">
  <a class="menu-item" href="/patterns/menus" aria-current="page">
    <span class="menu-item-mark"><Icon src={deformable} /></span>
    <span class="menu-item-title">Deformable</span>
    <span class="menu-item-text"
      >Deformation and fracture for Blender and Maya.</span
    >
  </a>
  <a class="menu-item" href="/icons">
    <span class="menu-item-mark"><Icon src={download} /></span>
    <span class="menu-item-title">Downloads</span>
    <span class="menu-item-text"
      >The plugins and the SDKs for every platform.</span
    >
  </a>
</div>
```
