---
title: ThemeRestore
description: A script that puts the reader's theme back before the page draws.
order: 6
source: src/components/utility/ThemeRestore.astro
---

```ts
import ThemeRestore from "@tangerina-io/forma/components/utility/ThemeRestore.astro";
```

## Examples

### In the head

A small inline script that reads the theme cookie, set by `ThemeSelect`, and puts `theme-light` or `theme-dark` on the
page's root before the first paint.

<!-- example-source: components/utility/theme-restore/head -->

```astro
---
import ThemeRestore from "@tangerina-io/forma/components/utility/ThemeRestore.astro";
---

<head>
  <meta charset="utf-8" />
  <meta name="color-scheme" content="light dark" />
  <ThemeRestore />
</head>
```

## Behavior

- It runs before the page draws, so a page never flashes the other theme. With no cookie the page follows the system's
  theme.
- It leaves a theme class already on the root alone, so a page drawn in a fixed theme keeps it.
- `BaseHead` writes it already, or writes the same text from `utils/head.ts` when the site hashes its inline tags.

## Guidelines

- Use it alone only in a head without `BaseHead`, as early as possible, before the stylesheets.

View the properties of `ThemeRestore` in the [Components API Reference](/forma/api-references/components/utility/#themerestore).
