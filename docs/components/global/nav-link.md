---
title: NavLink
description: One link of the bar's menu.
order: 4
source: src/components/global/NavLink.astro
---

```ts
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
```

## Examples

### In the bar

Each `NavLink` is one item of a `Nav`'s default slot. The first link leads to the page in the frame, so it is marked as
the current page and drawn at full strength. Links to Help and Account lead to other sites, so each shows an arrow.

<!-- live-frame: frames/global/nav-link/default height=16 layoutWidth=64 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
---

<Nav siteName="Tangerina">
  <NavLink href="/frames/global/nav-link/default">Deformable</NavLink>
  <NavLink href="/components">Components</NavLink>
  <NavLink href="https://help.tangerina.io">Help</NavLink>
  <NavLink href="https://account.tangerina.io">Account</NavLink>
</Nav>
<main id="main">
  <Section paddingTop="small">
    <Heading tag="h1" variant="h3">Deformable</Heading>
  </Section>
</main>
```

## Accessibility and behavior

- The link whose `href` is the page shown takes `aria-current="page"`, so a screen reader says which page is open.
  Trailing slashes do not count.
- `NavLink` renders its own `<li>`, and nothing when it has no words.

## Guidelines

- Link a site's own pages by path and other sites by their full address; the arrow comes from the address.
- Name each link with one or two words, the page's own title.

View the properties of `NavLink` in the [Components API Reference](/forma/api-references/components/global/#navlink).
