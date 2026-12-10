---
title: Footer
description: "The page's footer: the logo, link columns, the theme switch and the legal row."
order: 1
source: src/components/global/Footer.astro
---

```ts
import Footer from "@tangerina-io/forma/components/global/Footer.astro";
```

## Examples

### Default

The logo leads to `homeUrl`, beside the icons of Tangerina's email and social pages and the site's `columns`. The bottom
row holds the copyright, the `legal` links and the `ThemeSelect`. On a phone it all stacks.

<!-- render: _examples/footer/default.astro height=41 layoutWidth=64 narrowHeight=54 -->

<!-- code: _examples/footer/default.astro -->

### Legal row alone

`variant="legal"` is the bottom row alone, laid out by its own width, to close a narrow column, as `AuthSplit` does
under its form.

<!-- render: _examples/footer/legal.astro height=24 layoutWidth=64 narrowHeight=35 -->

<!-- code: _examples/footer/legal.astro -->

## Accessibility and behavior

- The columns are a `nav` named "Footer", and the icons a list named "Contact and social". Each icon link is named for
  where it goes, and the social pages open in a new tab.
- The copyright writes the current year. The email and social links are the same on every site, so they are not
  properties.
- The footer holds the page's one `ThemeSelect`: every copy's options share one radio group.
- A page whose script fills the window, such as a chat with its field at the bottom of the screen, hides the footer by
  setting `data-footer-hidden` on the `html` element, and removes it on every way out of that state:
  `document.documentElement.toggleAttribute("data-footer-hidden", chatting)`.

## Guidelines

- Close every page with one `Footer`, after `<main>`.
- Link the site's own pages by path and the other sites in full, which shows their arrow.

View the properties of `Footer` in the [Components API Reference](/forma/api-references/components/global/#footer).
