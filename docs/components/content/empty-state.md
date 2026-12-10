---
title: EmptyState
description: The message a list or a page shows when it holds nothing yet, with what to do next.
order: 5
source: src/components/content/EmptyState.astro
---

```ts
import EmptyState from "@tangerina-io/forma/components/content/EmptyState.astro";
```

## Examples

### With an icon

The icon shows the kind of thing the list holds.

<!-- live-example: components/content/empty-state/icon -->

```astro
---
import EmptyState from "@tangerina-io/forma/components/content/EmptyState.astro";
import packageIcon from "@tangerina-io/forma/assets/icons/package.svg";
---

<EmptyState
  icon={packageIcon}
  headingTag="h4"
  heading="No licenses"
  text="A license shows here once you buy one or start a trial."
/>
```

### Without an icon

Leave out `icon` for a list that is empty only for now, such as a filter that matches nothing. `headingTag` sets the
title's level under the page's headings.

<!-- live-example: components/content/empty-state/plain -->

```astro
---
import EmptyState from "@tangerina-io/forma/components/content/EmptyState.astro";
---

<EmptyState
  headingTag="h4"
  heading="No devices match"
  text="No device runs Windows. Clear the filter to view all your devices."
/>
```

## Guidelines

- Show `EmptyState` in place of a list or a table that holds nothing, never beside an empty table.
- The title names what is missing ("No licenses"); the text says what fills it, or how to find what the reader looked
  for.
- For a failure, use a `Notice` with the `error` tone: an empty state is not an error.

## Behavior

- It draws nothing without a `heading`.

View the properties of `EmptyState` in the [Components API Reference](/forma/api-references/components/content/#emptystate).
