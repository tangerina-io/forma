---
title: Logo
description: The Tangerina mark and name, alone or as the link home.
order: 2
source: src/components/global/Logo.astro
---

```ts
import Logo from "@tangerina-io/forma/components/global/Logo.astro";
```

## Examples

### With a suffix

The mark and the name, set at the size of the text around them. `suffix` names the site, such as Help or Account.

<!-- render: _examples/logo/default.astro -->

<!-- code: _examples/logo/default.astro -->

### Collapsed

`variant="collapse"` hides the name below 64rem and keeps the mark and the suffix, for a bar with little room. Narrow
the window to view it.

<!-- render: _examples/logo/collapse.astro -->

<!-- code: _examples/logo/collapse.astro -->

### As a link

With `href` the logo is a link at the logo size that dims on hover. `label` names the link, since a screen reader reads
it in place of the logo.

<!-- render: _examples/logo/link.astro -->

<!-- code: _examples/logo/link.astro -->

## Accessibility and behavior

- The mark is hidden from screen readers. A logo link is read by its `label`, such as the site's name; `href` and
  `label` only come together.
- A logo link takes its size from `--logo-size`, which `Footer` sets larger than the bar's.

## Guidelines

- `Nav`, `Footer` and `AuthSplit` already draw the logo; use `Logo` alone only where none of them fits.
- Never redraw the mark or set the name in another font.

View the properties of `Logo` in the [Components API Reference](/forma/api-references/components/global/#logo).
