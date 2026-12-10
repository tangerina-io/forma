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

`menu-list` holds `menu-item` rows. Each row has a `menu-item-title`, and may have a `menu-item-mark` before it and a
`menu-item-text` under it. The row for the current page carries `aria-current`.

<!-- render: _examples/menus/menu.astro -->

<!-- code: _examples/menus/menu.astro -->
