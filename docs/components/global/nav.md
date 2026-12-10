---
title: Nav
description: The bar at the top of every page, with its menu on a phone.
order: 3
source: src/components/global/Nav.astro
---

```ts
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
```

## Examples

### Links and actions

The menu's items are `NavLink`s in the default slot, and the `actions` slot holds the buttons that close it. From 48rem
the links sit in the bar and the buttons at its end; narrower, both fold into the menu button's panel.

<!-- render: _examples/nav/links.astro height=22 layoutWidth=64 -->

<!-- code: _examples/nav/links.astro -->

### With an account menu

The `bar` slot holds controls that stay in the bar on every screen, such as a `UserMenu` with `variant="nav"`. `suffix`
names the site; on a phone the name hides and the mark and the word stay. A bar with no items and no actions has no menu
button.

<!-- render: _examples/nav/account.astro height=22 layoutWidth=64 -->

<!-- code: _examples/nav/account.astro -->

### Over a hero

With `overlap` the bar is fixed over the page, so a first section runs under it, with `paddingTop="navoverlap"`.
`topTheme` draws the bar in that theme while the element marked `data-nav-top` is under it.

<!-- render: _examples/nav/over-a-hero.astro height=30 layoutWidth=64 -->

<!-- code: _examples/nav/over-a-hero.astro -->

## Accessibility and behavior

- The bar is a `header`, and its menu a `nav` named "Main". The menu button is named "Menu" and tells whether the menu
  is open with `aria-expanded`.
- Escape closes the open menu and puts the focus back on its button. A press outside the bar or on one of its links
  closes it too, and so does a window that grows past 48rem.
- At the top of the page the bar has no background. It takes one, with its line under it, once the page scrolls, and
  while a `data-nav-sheet` panel in the `bar` slot is open on a phone.
- `compactLogoLink` keeps the logo's link and its focus ring only as tall as the logo, rather than as tall as the bar.

## Guidelines

- One `Nav` per page, right after the `SkipLink`, with the page's content in `<main id="main">`.
- Keep the menu to a few links to the site's main pages.
- One primary button in `actions` at most, last, for the step most readers take next.

View the properties of `Nav` in the [Components API Reference](/forma/api-references/components/global/#nav).
