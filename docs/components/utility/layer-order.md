---
title: LayerOrder
description: The order of the cascade layers, set before any style loads.
order: 5
source: src/components/utility/LayerOrder.astro
---

```ts
import LayerOrder from "@tangerina-io/forma/components/utility/LayerOrder.astro";
```

## Examples

### Before any stylesheet

An inline style that names the layers in order: `base`, `patterns`, `components`, `utilities`. A later layer wins over
an earlier one, so a utility always overrides a component's look.

<!-- example-source: components/utility/layer-order/head -->

```astro
---
import LayerOrder from "@tangerina-io/forma/components/utility/LayerOrder.astro";
---

<head>
  <meta charset="utf-8" />
  <LayerOrder />
  <link rel="stylesheet" href="/styles/site.css" />
</head>
```

## Behavior

- The first mention of a layer fixes its rank, so the order must come before any stylesheet that names one.
- `BaseHead` writes it already, or writes the same text from `utils/head.ts` when the site hashes its inline tags.

## Guidelines

- Use it alone only in a head without `BaseHead`. Every style goes in one of the four layers;
  [Patterns](/forma/patterns/overview/) holds the shared classes and the utilities.

View the properties of `LayerOrder` in the [Components API Reference](/forma/api-references/components/utility/#layerorder).
