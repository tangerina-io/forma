---
title: Heading
description: A heading at any level, in any of the type styles, with its link.
order: 3
source: src/components/typography/Heading.astro
---

```ts
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
```

## Examples

### Levels

`tag` sets the level, from `h1` to `h6`, and the type style follows it.

<!-- render: _examples/heading/levels.astro -->

<!-- code: _examples/heading/levels.astro -->

### Styles apart from levels

`variant` sets a type style apart from the level, such as `display` for a hero or `h6` for a small h3. `maxWidth` keeps
lines to a number of characters.

<!-- render: _examples/heading/styles.astro -->

<!-- code: _examples/heading/styles.astro -->

### Links to a heading

An h2 shows a link to itself on hover. A string in `anchor` links elsewhere, such as an h3 to its section's h2. Point at
the heading to view the link.

<!-- render: _examples/heading/anchor.astro -->

<!-- code: _examples/heading/anchor.astro -->

## Guidelines

- Pick the level for the outline of the page and the style for the look: one h1 per page, and no level skipped on the
  way down.
- Use a heading only for what names the content under it. A large number or a quote is a `Paragraph` in a heading's
  style.

## Behavior and accessibility

- An h2 takes its `id`, or an id from its text, and the link to it, named "Link to" and the heading's text. Set
  `anchor={false}` for an h2 that should not be linked, such as a hero's.
- `variant` defaults to the level, so a heading passed up with another `tag` changes size unless its `variant` is set.
- The component draws nothing without content.

View the properties of `Heading` in the [Components API Reference](/forma/api-references/components/typography/#heading).
