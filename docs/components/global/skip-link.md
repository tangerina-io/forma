---
title: SkipLink
description: The first link of a page, which skips the bar for keyboard readers.
order: 6
source: src/components/global/SkipLink.astro
---

```ts
import SkipLink from "@tangerina-io/forma/components/global/SkipLink.astro";
```

## Examples

### First on the page

Click inside the frame and press Tab: the link shows at the top left. Press Enter and the next Tab goes to the page's
content, past the bar.

<!-- live-frame: components/global/skip-link/default height=19.5 -->

```astro
---
import SkipLink from "@tangerina-io/forma/components/global/SkipLink.astro";
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import NavLink from "@tangerina-io/forma/components/global/NavLink.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<SkipLink />
<Nav siteName="Tangerina">
  <NavLink href="/components">Components</NavLink>
  <NavLink href="/get-started">Get started</NavLink>
</Nav>
<main id="main">
  <Section paddingTop="small">
    <ContentWrapper>
      <Heading tag="h1" variant="h3">Licenses</Heading>
      <Paragraph maxWidth={44}>
        After the skip link, the next Tab reaches this
        <TextLink href="/get-started">first link of the page</TextLink>, not the
        bar's.
      </Paragraph>
    </ContentWrapper>
  </Section>
</main>
```

## Accessibility and behavior

- The link stays out of sight until it takes the focus, then shows above the bar.
- It leads to the element whose id is `target`, `main` unless set. That element takes the focus without a ring, only
  while the link sends it there, so a later click on the page never moves the focus to it.

## Guidelines

- Make `SkipLink` the first element of the `body`, and give the page's `main` the id it leads to.
- Keep the default words unless the target is not the main content.

View the properties of `SkipLink` in the [Components API Reference](/forma/api-references/components/global/#skiplink).
