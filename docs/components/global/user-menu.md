---
title: UserMenu
description: "The signed-in account's menu: its picture, name, links and Sign out."
order: 9
source: src/components/global/UserMenu.astro
---

```ts
import UserMenu from "@tangerina-io/forma/components/global/UserMenu.astro";
```

## Examples

### Default

The account's picture or initials open a menu with its name and email, its `links`, each with an optional icon, and Sign
out, which posts to `signOutHref`.

<!-- render: _examples/user-menu/default.astro -->

<!-- code: _examples/user-menu/default.astro -->

### Picture and email only

With `image` the button shows the account's picture. An account with no name shows its email, and its first letter
stands in for the initials. Without `signOutHref` there is no Sign out.

<!-- render: _examples/user-menu/picture.astro -->

<!-- code: _examples/user-menu/picture.astro -->

### In the bar

`variant="nav"` sits in a `Nav`'s `bar` slot. Below 48rem it opens across the screen under the bar, as the bar's own
menu does.

<!-- render: _examples/user-menu/in-the-bar.astro height=22 layoutWidth=64 -->

<!-- code: _examples/user-menu/in-the-bar.astro -->

## Accessibility and behavior

- The button is named by `label` and the account's name, such as "Account, Ada Lovelace", and the list is a `menu`
  described by the name and email over it. The arrow keys move through its items.
- Sign out shows a spinner in place of its icon until the next page loads, and a second press sends nothing more. The
  menu stays open meanwhile, so the spinner says a sign-out runs.
- Nothing renders without `email`, so a page can always write the menu and pass the signed-in account, if any.

## Guidelines

- Keep the links to the account's own pages, each with its icon.

View the properties of `UserMenu` in the [Components API Reference](/forma/api-references/components/global/#usermenu).
