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

<!-- render: _examples/avatar/initials.astro -->

<!-- code: _examples/avatar/initials.astro -->

### Picture and logo

`image` shows the account's picture. `logo` shows the Tangerina mark in its place, for the company itself, such as the
author of a reply.

<!-- render: _examples/avatar/picture.astro -->

<!-- code: _examples/avatar/picture.astro -->

## Accessibility and behavior

- Without `label` the avatar is hidden from screen readers, for when the control around it already names the account.
  With one it is an image of that name.
- Nothing renders without `name` or `email`.

## Guidelines

- Pass both `name` and `email` when the account has them; the avatar picks what to show.
- `loading="lazy"` for avatars in a long list, such as the rows of a table.

View the properties of `Avatar` in the [Components API Reference](/forma/api-references/components/media/#avatar).
