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

<!-- live-example: components/global/logo/default -->

```astro
---
import Logo from "@tangerina-io/forma/components/global/Logo.astro";
---

<div class="flex-horizontal-wrap align-items-center gap-8">
  <Logo />
  <Logo suffix="Help" />
  <Logo suffix="Account" />
</div>
```

### Collapsed

`variant="collapse"` hides the name below 64rem and keeps the mark and the suffix, for a bar with little room. Narrow
the window to view it.

<!-- live-example: components/global/logo/collapse -->

```astro
---
import Logo from "@tangerina-io/forma/components/global/Logo.astro";
---

<Logo suffix="Account" variant="collapse" />
```

### As a link

With `href` the logo is a link at the logo size that dims on hover. `label` names the link, since a screen reader reads
it in place of the logo.

<!-- live-example: components/global/logo/link -->

```astro
---
import Logo from "@tangerina-io/forma/components/global/Logo.astro";
---

<Logo href="/" label="Tangerina Forma" suffix="Forma" />
```

## Accessibility and behavior

- The mark is hidden from screen readers. A logo link is read by its `label`, such as the site's name; `href` and
  `label` only come together.
- A logo link takes its size from `--logo-size`, which `Footer` sets larger than the bar's.

## Guidelines

- `Nav`, `Footer` and `AuthSplit` already draw the logo; use `Logo` alone only where none of them fits.
- Never redraw the mark or set the name in another font.

View the properties of `Logo` in the [Components API Reference](/forma/api-references/components/global/#logo).
