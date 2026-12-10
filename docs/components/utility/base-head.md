---
title: BaseHead
description: "The tags of a page's head: title, description, social cards, font, theme and layers."
order: 1
source: src/components/utility/BaseHead.astro
---

```ts
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";
```

## Examples

### In the layout

The site's layout writes `BaseHead` first in the `head`, with the site's name and description, and passes on each page's
own `title` and `description`. `noindexRoutes` lists the site's pages hidden from search.

<!-- example-source: components/utility/base-head/layout -->

```astro
---
import "@tangerina-io/forma/styles/global.css";
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";

interface Props {
  title?: string;
  description?: string;
}

const { title, description } = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <BaseHead
      siteName="Tangerina Help"
      siteDescription="Guides and answers for Deformable and your Tangerina account."
      noindexRoutes={["/search", "/ask"]}
      title={title}
      description={description}
    />
  </head>
  <body>
    <slot />
  </body>
</html>
```

### With a security policy

`hashable` writes the inline layer style and theme script as the exact text of `utils/head.ts`, so a site with a Content
Security Policy can hash the same text. `canonical` points search engines to the page to index instead.

<!-- example-source: components/utility/base-head/hashable -->

```astro
---
import BaseHead from "@tangerina-io/forma/components/utility/BaseHead.astro";
---

<head>
  <BaseHead
    siteName="Tangerina Account"
    siteDescription="Your subscriptions, licenses, devices and payments."
    title="Licenses"
    type="article"
    canonical="/licenses"
    hashable
  />
</head>
```

## What it writes

- The character set, then the cascade layers' order (`LayerOrder`), before any stylesheet, so every page's layers rank
  the same.
- The viewport, and with `colorScheme` the color schemes, so the browser's own controls and scroll bars follow the
  theme.
- `ThemeRestore`, which puts the reader's theme back before the page draws.
- The font, preloaded; the title, "Page | Site", or the site's name alone; the description, the canonical address and
  the robots tag.
- The social cards' tags, with `/og-image.png` unless the page passes its own `image`, and the icon, `/favicon.svg`.

## Guidelines

- One `BaseHead` per page, in the layout. A page sets only its own properties.
- Hide from search the pages that only make sense signed in or for one reader, such as search results.

View the properties of `BaseHead` in the [Components API Reference](/forma/api-references/components/utility/#basehead).
