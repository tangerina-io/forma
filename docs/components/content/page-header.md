---
title: PageHeader
description: A page's title and the sentence under it, at the top of the page.
order: 10
source: src/components/content/PageHeader.astro
---

```ts
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
```

## Examples

### A page

The `heading` is the page's `h1` and the `text` its lead, in full color. Breadcrumbs over it keep the title's space
above; first in its column, the header has none.

<!-- live-frame: components/content/page-header/page height=22 -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Breadcrumbs from "@tangerina-io/forma/components/content/Breadcrumbs.astro";
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
---

<main id="main">
  <Section>
    <ContentWrapper>
      <Breadcrumbs
        items={[
          { label: "Subscriptions", href: "/components" },
          { label: "Deformable" },
        ]}
      />
      <PageHeader
        heading="Deformable"
        text="Monthly plan for Blender and Maya, on up to 3 devices. Renews on 4 January 2027."
      />
    </ContentWrapper>
  </Section>
</main>
```

### The first page of a site

`variant="large"` sets a larger title, for the page a site opens on.

<!-- live-frame: components/content/page-header/large height=22 -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
---

<main id="main">
  <Section>
    <ContentWrapper>
      <PageHeader
        variant="large"
        heading="Account"
        text="Manage your subscriptions, licenses and account, and ask us for support."
      />
    </ContentWrapper>
  </Section>
</main>
```

### An error page

`align="center"` centers the header and keeps its title to a short block. Around it, a centered `ContentWrapper` centers
the buttons too.

<!-- live-frame: components/content/page-header/centered height=22 narrowHeight=24 -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<main id="main">
  <Section>
    <ContentWrapper centered={true}>
      <PageHeader
        align="center"
        heading="This page doesn't exist"
        text="The page you're looking for may have moved, or the link that brought you here might be out of date."
      />
      <ButtonWrapper>
        <Button element="link" href="/components">Back to Account</Button>
      </ButtonWrapper>
    </ContentWrapper>
  </Section>
</main>
```

### A title or a sentence with markup

The default slot takes the place of `heading` for a title that holds a `Spinner`, and the `text` slot the place of
`text` for a sentence that holds a link.

<!-- live-frame: components/content/page-header/markup height=22 -->

```astro
---
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import PageHeader from "@tangerina-io/forma/components/content/PageHeader.astro";
import Spinner from "@tangerina-io/forma/components/media/Spinner.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<main id="main">
  <Section>
    <ContentWrapper>
      <PageHeader>
        <Spinner /> Payment received
        <Fragment slot="text">
          Your license opens here in a few seconds. Nothing after an hour?
          <TextLink href="/components">Create a support case</TextLink>.
        </Fragment>
      </PageHeader>
    </ContentWrapper>
  </Section>
</main>
```

## Guidelines

- Open every page with one `PageHeader`, so titles and leads take the same size, color, width and space on every site. A
  sign-in form keeps its own smaller title.
- Keep the lead to one or two sentences that say what the page is for, under four lines on a phone.
- Put breadcrumbs, an eyebrow, tags and buttons around the header, not in it: `SidebarLayout` sets its eyebrow over one,
  and a page sets its buttons under it.

## Accessibility and behavior

- The title is the page's `h1`; headings under it start at `h2`.
- It draws nothing without a `heading` or a default slot.

View the properties of `PageHeader` in the [Components API Reference](/forma/api-references/components/content/#pageheader).
