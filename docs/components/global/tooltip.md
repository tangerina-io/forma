---
title: Tooltip
description: The one tooltip of a page, shown for elements that ask for it by attribute.
order: 8
source: src/components/global/Tooltip.astro
---

```ts
import Tooltip from "@tangerina-io/forma/components/global/Tooltip.astro";
```

## Examples

### Once per page

The layout writes one `Tooltip`, at the end of the `body`.

<!-- example-source: components/global/tooltip/layout -->

```astro
---
import Tooltip from "@tangerina-io/forma/components/global/Tooltip.astro";
---

<body>
  <main id="main">
    <slot />
  </main>
  <Tooltip />
</body>
```

### A short hint

`data-tooltip="…"` on an element shows its words on hover and on keyboard focus.

<!-- live-example: components/global/tooltip/hint -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import copy from "@tangerina-io/forma/assets/icons/copy.svg";
---

<ButtonWrapper marginTop="0">
  <Button
    icon={copy}
    emphasis="secondary"
    data-tooltip="Copies the license key"
  >
    Copy
  </Button>
  <Button
    variant="delete"
    emphasis="secondary"
    label="Remove device"
    data-tooltip="Remove device"
  />
</ButtonWrapper>
```

### Text cut off

`data-tooltip-overflow` on an element that cuts its text off, such as one with `truncate`, shows the whole text, only
while it is cut off.

<!-- live-example: components/global/tooltip/overflow -->

```astro
---
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Grid xsmall={2} medium={3}>
  <Paragraph class="truncate" data-tooltip-overflow>
    Studio workstation in the second room, by the window
  </Paragraph>
  <Paragraph class="truncate" data-tooltip-overflow>
    Render node 04, Linux, rack B
  </Paragraph>
  <Paragraph class="truncate" data-tooltip-overflow>Travel laptop</Paragraph>
</Grid>
```

## Accessibility and behavior

- A hint describes its element with `aria-describedby` while it shows, so a screen reader reads it after the element's
  name.
- The first tooltip waits half a second, as the browser's own does; moving on to the next one while one shows does not.
- It sits above its element, with its text lined up with the element's, and below when there is no room above.

## Guidelines

- Never use the `title` attribute for a tooltip.
- A hint adds to the element's name, never replaces it: a button drawn as a mark still has its own label.
- Keep a hint to a few words.

View the properties of `Tooltip` in the [Components API Reference](/forma/api-references/components/global/#tooltip).
