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

<!-- live-example: components/typography/heading/levels -->

```astro
---
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-4">
  <Heading tag="h2" anchor={false}>Heading 2</Heading>
  <Heading tag="h3">Heading 3</Heading>
  <Heading tag="h4">Heading 4</Heading>
  <Heading tag="h5">Heading 5</Heading>
  <Heading tag="h6">Heading 6</Heading>
</div>
```

### Styles apart from levels

`variant` sets a type style apart from the level, such as `display` for a hero or `h6` for a small h3. `maxWidth` keeps
lines to a number of characters.

<!-- live-example: components/typography/heading/styles -->

```astro
---
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-5">
  <Heading tag="h2" variant="display" anchor={false}>Break anything</Heading>
  <Heading tag="h3" variant="h6">Devices</Heading>
  <Heading tag="h3" variant="large" maxWidth={30}>
    A heading set in the large text style, kept to thirty characters a line
  </Heading>
</div>
```

### Links to a heading

An h2 shows a link to itself on hover. A string in `anchor` links elsewhere, such as an h3 to its section's h2. Point at
the heading to view the link.

<!-- live-example: components/typography/heading/anchor -->

```astro
---
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-4">
  <Heading id="sample-materials">Materials</Heading>
  <Heading tag="h3" variant="h5" anchor="sample-materials">Rubber</Heading>
</div>
```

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
