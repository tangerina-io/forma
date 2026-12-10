---
title: SectionHeader
description: A section's title and the faded text under it, at the top of the section.
order: 13
source: src/components/content/SectionHeader.astro
---

```ts
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";
```

## Examples

### A title and its text

The `heading` is an `h2` that links to itself on hover, and the `text` sits under it, faded, kept to 60 characters a
line.

<!-- live-example: components/content/section-header/text -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";
---

<ContentWrapper>
  <SectionHeader
    heading="Payments"
    text="Your payments and refunds, newest first. Download their invoices here."
    headingAttrs={{ id: "sample-payments" }}
  />
</ContentWrapper>
```

### Two paragraphs, or a link

The default slot takes the place of `text` for one or two `Paragraph`s, or for a sentence that holds a link. `tag` sets
the title's level; its size stays the same.

<!-- live-example: components/content/section-header/paragraphs -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<ContentWrapper>
  <SectionHeader heading="Key" tag="h4">
    <Paragraph>
      Key 2, created 4 December 2026. It works on 3 devices.
    </Paragraph>
    <Paragraph>
      Paste it on each device. Each device activates online, then renews at
      least every 7 days. <TextLink href="/components"
        >Read how to activate it</TextLink
      >.
    </Paragraph>
  </SectionHeader>
</ContentWrapper>
```

### Beside the section's buttons

In a `ContentWrapper` with the `auto-width` variant, the buttons that act on the section sit at the end of the row.

<!-- live-example: components/content/section-header/buttons -->

```astro
---
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import SectionHeader from "@tangerina-io/forma/components/content/SectionHeader.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<ContentWrapper variant="auto-width" class="align-items-center">
  <SectionHeader
    heading="Sessions"
    tag="h4"
    text="The browsers where your account is signed in now."
  />
  <ButtonWrapper slot="column2" marginTop="0">
    <Button emphasis="secondary">Sign out other sessions</Button>
  </ButtonWrapper>
</ContentWrapper>
```

## Guidelines

- Open each section of a page with one `SectionHeader`, so section titles take the same size, color, width and space on
  every site.
- Say in the text what the section holds or what its buttons change, in one or two short paragraphs.
- Headings inside a document, a card, a dialog or a form are a `Heading`, not a section header.

## Accessibility and behavior

- An `h2` takes its `id` from `headingAttrs`, or an id from its text, and shows the link to it on hover. Other levels
  show none.
- It draws nothing without a `heading`.

View the properties of `SectionHeader` in the [Components API Reference](/forma/api-references/components/content/#sectionheader).
