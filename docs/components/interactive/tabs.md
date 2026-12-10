---
title: Tabs
description: Panels behind a row of tabs, shown one at a time.
order: 14
source: src/components/interactive/Tabs.astro
---

```ts
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
```

## Examples

### Horizontal

Each `TabLink` in the `links` slot opens the panel in the same place among the default slot's children. A row too wide
for the screen scrolls, and keeps the open tab in view.

<!-- render: _examples/tabs/horizontal.astro -->

<!-- code: _examples/tabs/horizontal.astro -->

### Side

The `side` variant stacks the tabs in a column beside the panels from 48rem up. `selected` on a `TabLink` opens its
panel first.

<!-- render: _examples/tabs/side.astro -->

<!-- code: _examples/tabs/side.astro -->

### Automatic

With `playback="auto"` the panels follow one another every few seconds, with arrow buttons and a pause button under
them.

<!-- render: _examples/tabs/auto.astro -->

<!-- code: _examples/tabs/auto.astro -->

## Guidelines

- Use tabs for a few parallel versions of one thing, such as the install steps for each platform. A reader needs one
  panel at a time.
- Keep tab names to a word or two, so the row fits a phone. A set too long for one row belongs on separate pages.
- Give each set an `id`, the name the address keeps its open tab under. A set whose panels each have an `id` needs none.
- Set `centered` when the section's heading is centered, so the tabs sit under it.

## Behavior

- The open tab is written into the address, as `?` the set's `id` and the tab's name, or as `#` the panel's own `id`
  when it has one. A shared link opens the same tab.
- Automatic tabs pause while anything inside them has focus, while they are off screen, when the reader asked for less
  motion, and when the address named a tab.
- The panels slide in the direction of the step.

## Accessibility

- The tabs form a tab list, each tab tied to its panel. Only the open tab takes focus with Tab.
- The arrow keys move between the tabs, and Home and End go to the first and the last.
- The pause button of automatic tabs says whether it pauses or starts the rotation.

View the properties of `Tabs` in the [Components API Reference](/forma/api-references/components/interactive/#tabs).
