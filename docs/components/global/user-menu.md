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

<!-- live-example: components/global/user-menu/default -->

```astro
---
import UserMenu from "@tangerina-io/forma/components/global/UserMenu.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import user from "@tangerina-io/forma/assets/icons/user.svg";
import squareKey from "@tangerina-io/forma/assets/icons/square-key.svg";
---

<ButtonWrapper marginTop="0" class="justify-content-end">
  <UserMenu
    name="Ada Lovelace"
    email="ada@example.com"
    links={[
      { label: "Manage account", href: "/get-started", icon: user },
      { label: "Licenses", href: "/components", icon: squareKey },
    ]}
    signOutHref="/get-started"
  />
</ButtonWrapper>
```

### Picture and email only

With `image` the button shows the account's picture. An account with no name shows its email, and its first letter
stands in for the initials. Without `signOutHref` there is no Sign out.

<!-- live-example: components/global/user-menu/picture -->

```astro
---
import UserMenu from "@tangerina-io/forma/components/global/UserMenu.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import sampleImage from "../assets/sample.jpg";
---

<ButtonWrapper marginTop="0" class="justify-content-end">
  <UserMenu
    name="Grace Hopper"
    email="grace@example.com"
    image={sampleImage.src}
    links={[{ label: "Manage account", href: "/get-started" }]}
  />
  <UserMenu
    email="linus@example.com"
    links={[{ label: "Manage account", href: "/get-started" }]}
  />
</ButtonWrapper>
```

### In the bar

`variant="nav"` sits in a `Nav`'s `bar` slot. Below 48rem it opens across the screen under the bar, as the bar's own
menu does.

<!-- live-frame: components/global/user-menu/in-the-bar height=22 layoutWidth=64 -->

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

## Accessibility and behavior

- The button is named by `label` and the account's name, such as "Account, Ada Lovelace", and the list is a `menu`
  described by the name and email over it. The arrow keys move through its items.
- Sign out shows a spinner in place of its icon until the next page loads, and a second press sends nothing more. The
  menu stays open meanwhile, so the spinner says a sign-out runs.
- Nothing renders without `email`, so a page can always write the menu and pass the signed-in account, if any.

## Guidelines

- Keep the links to the account's own pages, and Sign out last.

View the properties of `UserMenu` in the [Components API Reference](/forma/api-references/components/global/#usermenu).
