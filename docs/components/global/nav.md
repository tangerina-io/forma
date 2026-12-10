---
title: Nav
description: The bar at the top of every page, with its menu on a phone.
order: 3
source: src/components/global/Nav.astro
---

```ts
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
```

## Examples

### Links and actions

The menu's items are `NavLink`s in the default slot, and the `actions` slot holds the buttons that close it. From 48rem
the links sit in the bar and the buttons at its end; narrower, both fold into the menu button's panel.

<!-- live-frame: components/global/nav/links height=22 layoutWidth=64 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Nav siteName="Tangerina">
  <NavLink href="/components">Components</NavLink>
  <NavLink href="/get-started">Get started</NavLink>
  <NavLink href="https://help.tangerina.io">Help</NavLink>
  <Fragment slot="actions">
    <Button element="link" href="/get-started" emphasis="secondary">
      Sign in
    </Button>
    <Button element="link" href="/components">Get Deformable</Button>
  </Fragment>
</Nav>
<main id="main">
  <Section paddingTop="small">
    <ContentWrapper>
      <Heading tag="h1" variant="h3">Deformable</Heading>
      <Paragraph maxWidth={44}>
        Rubber bounces, metal dents and glass breaks, in Blender and Maya.
      </Paragraph>
    </ContentWrapper>
  </Section>
</main>
```

### With an account menu

The `bar` slot holds controls that stay in the bar on every screen, such as a `UserMenu` with `variant="nav"`. `suffix`
names the site; on a phone the name hides and the mark and the word stay. A bar with no items and no actions has no menu
button.

<!-- live-frame: components/global/nav/account height=22 layoutWidth=64 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import UserMenu from "@tangerina-io/forma/components/global/UserMenu.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import user from "@tangerina-io/forma/assets/icons/user.svg";
---

<Nav siteName="Tangerina Account" suffix="Account">
  <UserMenu
    slot="bar"
    name="Ada Lovelace"
    email="ada@example.com"
    links={[{ label: "Manage account", href: "/get-started", icon: user }]}
    signOutHref="/get-started"
    variant="nav"
  />
</Nav>
<main id="main">
  <Section paddingTop="small">
    <ContentWrapper>
      <Heading tag="h1" variant="h3">Licenses</Heading>
      <Paragraph maxWidth={44}>
        Your subscriptions and licenses, and the devices each one runs on.
      </Paragraph>
    </ContentWrapper>
  </Section>
</main>
```

### Over a hero

With `overlap` the bar is fixed over the page, so a first section runs under it, with `paddingTop="navoverlap"`.
`topTheme` draws the bar in that theme while the element marked `data-nav-top` is under it.

<!-- live-frame: components/global/nav/over-a-hero height=30 layoutWidth=64 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import Overlay from "@tangerina-io/forma/components/media/Overlay.astro";
import sampleImage from "../assets/sample.jpg";
---

<Nav siteName="Tangerina" overlap topTheme="dark">
  <NavLink href="/components">Components</NavLink>
  <NavLink href="/get-started">Get started</NavLink>
</Nav>
<main id="main">
  <Section theme="dark" paddingTop="navoverlap" data-nav-top>
    <Img slot="background" src={sampleImage} loading="eager" />
    <Overlay slot="background" variant="gradient" strength={60} />
    <ContentWrapper>
      <Heading tag="h1" variant="h2" maxWidth={18}>
        One light. Every surface.
      </Heading>
      <Paragraph variant="large" maxWidth={36}>
        Scroll down: the bar keeps the dark theme while the picture is under it.
      </Paragraph>
    </ContentWrapper>
  </Section>
  <Section>
    <ContentWrapper>
      <Heading variant="h4" anchor={false}>Bake to disk</Heading>
      <Paragraph maxWidth={52}>
        Keep a long simulation and play it back at once. A baked scene opens
        with its frames, so the next artist starts where you stopped.
      </Paragraph>
      <Paragraph maxWidth={52}>
        Every feature of the plugins and the SDKs is free up to 2,500
        tetrahedrons per scene.
      </Paragraph>
    </ContentWrapper>
  </Section>
</main>
```

## Accessibility and behavior

- The bar is a `header`, and its menu a `nav` named "Main". The menu button is named "Menu" and tells whether the menu
  is open with `aria-expanded`.
- Escape closes the open menu and puts the focus back on its button. A press outside the bar or on one of its links
  closes it too, and so does a window that grows past 48rem.
- At the top of the page the bar has no background. It takes one, with its line under it, once the page scrolls, and
  while a `data-nav-sheet` panel in the `bar` slot is open on a phone.
- `compactLogoLink` keeps the logo's link and its focus ring only as tall as the logo, rather than as tall as the bar.

## Guidelines

- One `Nav` per page, right after the `SkipLink`, with the page's content in `<main id="main">`.
- Keep the menu to a few links to the site's main pages. A link to another site shows an arrow.
- One primary button in `actions` at most, last, for the step most readers take next.

View the properties of `Nav` in the [Components API Reference](/forma/api-references/components/global/#nav).
