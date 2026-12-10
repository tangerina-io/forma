---
title: ThemeSelect
description: The switch between the system, light and dark themes.
order: 7
source: src/components/global/ThemeSelect.astro
---

```ts
import ThemeSelect from "@tangerina-io/forma/components/global/ThemeSelect.astro";
```

## Examples

### System, light and dark

Three options in one row. A choice changes the theme at once; System follows the computer's setting. The frame keeps
the choice to itself until this page reloads.

<!-- render: _examples/theme-select/default.astro height=16 -->

<!-- code: _examples/theme-select/default.astro -->

## Accessibility and behavior

- A `fieldset` named "Theme" of three radio buttons, so the arrow keys move between the options and a screen reader
  reads which is chosen.
- Light and dark are kept in a cookie for a year, shared by every tangerina.io site, so one choice holds on all of them.
  System removes the cookie.
- `ThemeRestore`, which `BaseHead` writes, puts the kept theme back before the page draws, so a page never flashes the
  other one.

## Guidelines

- One `ThemeSelect` per page: every copy's options share the radio group named `theme`. `Footer` already holds one.

View the properties of `ThemeSelect` in the [Components API Reference](/forma/api-references/components/global/#themeselect).
