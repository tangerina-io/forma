---
title: AuthSplit
description: "The sign-in page's layout: the form beside a picture."
order: 1
source: src/components/section/AuthSplit.astro
---

```ts
import AuthSplit from "@tangerina-io/forma/components/section/AuthSplit.astro";
```

## Examples

### Sign-in page

The default slot holds the form and what goes with it, centered in its column, with the logo over it and the `legal` row
under it. From 64rem a panel beside the form holds the `art` slot and the logo moves into its corner; narrower, the
panel goes and the form fills the page.

<!-- render: _examples/auth-split/sign-in.astro height=46 layoutWidth=64 narrowHeight=48 -->

<!-- code: _examples/auth-split/sign-in.astro -->

## Accessibility and behavior

- The panel comes after the form in the page, though it shows on the left, so the keyboard and screen readers reach the
  form first.
- The panel stays in view while a long form scrolls. It clips the art and is a size container, so the art can size
  itself to the window's height with `cqh`.
- Nothing renders without `siteName`, or with an empty default slot.

## Guidelines

- Use it for the pages around signing in: sign in, create an account, reset a password. A page of the signed-in site
  uses `Nav` and `Footer` instead.
- Keep the form short, and one primary button under it.

View the properties of `AuthSplit` in the [Components API Reference](/forma/api-references/components/section/#authsplit).
