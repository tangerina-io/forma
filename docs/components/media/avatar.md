---
title: Avatar
description: An account's picture, or its initials when it has none.
order: 1
source: src/components/media/Avatar.astro
---

```ts
import Avatar from "@tangerina-io/forma/components/media/Avatar.astro";
```

## Examples

### Initials and sizes

With no picture the avatar shows the initials of `name`, or the first letter of `email` when the name is empty.
`variant` sets the size: `small`, as in a menu button, `large` and `huge`, as on an account page.

<!-- live-example: components/media/avatar/initials -->

```astro
---
import Avatar from "@tangerina-io/forma/components/media/Avatar.astro";
---

<div class="flex-horizontal-wrap align-items-center gap-6">
  <Avatar name="Ada Lovelace" email="ada@example.com" />
  <Avatar email="grace@example.com" />
  <Avatar name="Ada Lovelace" variant="large" />
  <Avatar name="Ada Lovelace" variant="huge" />
</div>
```

### Picture and logo

`image` shows the account's picture. `logo` shows the Tangerina mark in its place, for the company itself, such as the
author of a support reply.

<!-- live-example: components/media/avatar/picture -->

```astro
---
import Avatar from "@tangerina-io/forma/components/media/Avatar.astro";
import sampleImage from "../assets/sample.jpg";
---

<div class="flex-horizontal-wrap align-items-center gap-6">
  <Avatar
    name="Ada Lovelace"
    image={sampleImage.src}
    label="Ada Lovelace's picture"
    variant="large"
  />
  <Avatar name="Tangerina" logo label="Tangerina" variant="large" />
</div>
```

## Accessibility and behavior

- Without `label` the avatar is hidden from screen readers, for when the control around it already names the account.
  With one it is an image of that name.
- Nothing renders without `name` or `email`.

## Guidelines

- Pass both `name` and `email` when the account has them; the avatar picks what to show.
- `loading="eager"` only for a picture in the first screen of the page.

View the properties of `Avatar` in the [Components API Reference](/forma/api-references/components/media/#avatar).
