---
title: NavLink
description: One link of the bar's menu.
order: 4
source: src/components/global/NavLink.astro
---

```ts
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
```

## Examples

### In the bar

Each `NavLink` is one item of a `Nav`'s default slot. The first link leads to the page in the frame, so it is marked as
the current page and drawn at full strength. Documentation and Status lead to other sites, so each shows an arrow.

<!-- render: _examples/nav-link/default.astro height=16.5 layoutWidth=64 -->

<!-- code: _examples/nav-link/default.astro -->

## Accessibility and behavior

- The link whose `href` is the page shown takes `aria-current="page"`, so a screen reader says which page is open.
  Trailing slashes do not count.
- `NavLink` renders its own `<li>`, and nothing when it has no words.

## Guidelines

- Link a site's own pages by path and other sites by their full address; the arrow comes from the address.
- Name each link with one or two words, the page's own title.

View the properties of `NavLink` in the [Components API Reference](/forma/api-references/components/global/#navlink).
