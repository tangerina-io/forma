---
title: "Menus"
description: "The classes of a menu's rows and of the panel a script opens."
order: 9
source: "src/styles/patterns.css"
---

The menu classes of `patterns.css`. [`UserMenu`](/forma/api-references/components/global/#usermenu) and [`SearchPager`](/forma/api-references/components/interactive/#searchpager) draw their rows with them, and a menu a site opens itself can use them too.

**See also** [Guide: Menus](/forma/patterns/menus/)

## Menu rows {#menu-rows}

`menu-list` holds `menu-item` rows. The row for the current page carries `aria-current`.

**Classes**

| Class             | Description                                                                         |
| ----------------- | ----------------------------------------------------------------------------------- |
| `menu-list`       | The rows of a menu.                                                                 |
| `menu-item`       | One row: an optional mark, a title and a line of text. It lights under the pointer. |
| `menu-item-mark`  | The row's mark, beside its title and its text.                                      |
| `menu-item-title` | The row's title, in medium weight.                                                  |
| `menu-item-text`  | The row's line of text, faded. Without a mark, it goes under the title.             |

## Menu panel {#menu-panel}

A panel that a script opens, as `bindMenu` does, is a `menu-panel`. It shows while the element around it has the class `open`.

**Classes**

| Class        | Description                                                                       |
| ------------ | --------------------------------------------------------------------------------- |
| `menu-panel` | A menu's floating panel, hidden until the element around it has the class `open`. |
| `open`       | Shows the `menu-panel` inside the element that has it.                            |
