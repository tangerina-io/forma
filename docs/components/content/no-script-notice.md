---
title: NoScriptNotice
description: The notice a page shows when JavaScript is off.
order: 8
source: src/components/content/NoScriptNotice.astro
---

```ts
import NoScriptNotice from "@tangerina-io/forma/components/content/NoScriptNotice.astro";
```

## Examples

### What it shows

The notice sits inside `noscript`, so it shows only while JavaScript is off and an example would show nothing. Below
is what it draws: a `main` warning `Notice`.

```astro
---
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
---

<Notice variant="main" tone="warning">
  This site needs JavaScript. Turn it on in your browser and reload this page.
</Notice>
```

### A section

By default the notice opens the page's `main` as a `Section` of its own, above everything else.

```astro
<main id="main">
  <NoScriptNotice />
  <slot />
</main>
```

### Pinned

On a page whose `Nav` overlaps its first section, a notice at the top would sit under the bar. `pinned` holds it at the
foot of the screen instead.

```astro
<Nav siteName="Tangerina" overlap topTheme="dark" />
<main id="main">
  <NoScriptNotice variant="pinned" />
  <slot />
</main>
```

### Inline

`inline` is the notice alone, with no section around it, for a layout that places it itself, such as over a sign-in
form.

```astro
<main id="main">
  <AuthSplit siteName="Tangerina" suffix="Account" legal={legal}>
    <NoScriptNotice variant="inline" />
    <slot />
  </AuthSplit>
</main>
```

## Guidelines

- Put one `NoScriptNotice` in the layout of every page, before the page's content.

## Accessibility

- The notice is a `Notice` with the `warning` tone, so a screen reader reads it as a note in the page's flow.

View the properties of `NoScriptNotice` in the [Components API Reference](/forma/api-references/components/content/#noscriptnotice).
