---
title: TabLink
description: One tab of a Tabs set.
order: 13
source: src/components/interactive/TabLink.astro
---

```ts
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
```

## Examples

### Linked panels

A panel with an `id` takes its tab's place in the address, so a link to it opens its tab and scrolls to the set. Use
`selected` to open a tab other than the first on load.

<!-- live-example: components/interactive/tab-link/linked -->

```astro
---
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Tabs id="systems">
    <TabLink slot="links">macOS</TabLink>
    <TabLink slot="links">Linux</TabLink>
    <TabLink slot="links">Windows</TabLink>
    <ContentWrapper id="on-macos">
      <Paragraph>macOS 14 or later, on Arm.</Paragraph>
    </ContentWrapper>
    <ContentWrapper id="on-linux">
      <Paragraph>Any 64-bit Linux with glibc 2.31 or later.</Paragraph>
    </ContentWrapper>
    <ContentWrapper id="on-windows">
      <Paragraph>Windows 10 or later, on x64.</Paragraph>
    </ContentWrapper>
  </Tabs>
  <Paragraph>
    <TextLink href="#on-linux">View the Linux requirements</TextLink>
  </Paragraph>
</div>
```

## Guidelines

- Place each `TabLink` in the `links` slot of a `Tabs` set, one for each panel, in the same order.
- Its words name the tab in the address, so keep them short and unique within the set.

## Accessibility

- A tab is a button that `Tabs` turns into a tab tied to its panel, so the words of the tab name the panel too.

View the properties of `TabLink` in the [Components API Reference](/forma/api-references/components/interactive/#tablink).
