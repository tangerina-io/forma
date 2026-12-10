---
title: Tabs
description: Panels behind a row of tabs, shown one at a time.
order: 14
source: src/components/interactive/Tabs.astro
---

```ts
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
```

## Examples

### Horizontal

Each `TabLink` in the `links` slot opens the panel in the same place among the default slot's children. A row too wide
for the screen scrolls, and keeps the open tab in view.

<!-- live-example: components/interactive/tabs/horizontal -->

```astro
---
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Code from "@tangerina-io/forma/components/typography/Code.astro";
import { highlight } from "@tangerina-io/forma/utils/highlight.ts";

const install = "cargo add deformable";
---

<Tabs id="install">
  <TabLink slot="links">Blender plugin</TabLink>
  <TabLink slot="links">Maya plugin</TabLink>
  <TabLink slot="links">Rust SDK</TabLink>
  <ContentWrapper>
    <Paragraph>Install the zip from Edit, Preferences, Add-ons.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Paragraph>Copy the module folder into your Maya modules path.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Code code={install} language="sh" html={await highlight(install, "sh")} />
  </ContentWrapper>
</Tabs>
```

### Side

The `side` variant stacks the tabs in a column beside the panels from 48rem up. `selected` on a `TabLink` opens its
panel first.

<!-- live-example: components/interactive/tabs/side -->

```astro
---
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Tabs id="materials" variant="side">
  <TabLink slot="links">Metal</TabLink>
  <TabLink slot="links" selected>Glass</TabLink>
  <TabLink slot="links">Wood</TabLink>
  <ContentWrapper>
    <Heading tag="h4" variant="h5" anchor={false}>Metal</Heading>
    <Paragraph>Bends, dents and keeps its new shape.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Heading tag="h4" variant="h5" anchor={false}>Glass</Heading>
    <Paragraph>Stiff until it cracks, then breaks into sharp pieces.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Heading tag="h4" variant="h5" anchor={false}>Wood</Heading>
    <Paragraph>Splits along its grain into long splinters.</Paragraph>
  </ContentWrapper>
</Tabs>
```

### Automatic

With `playback="auto"` the panels follow one another every few seconds, with arrow buttons and a pause button under
them.

<!-- live-example: components/interactive/tabs/auto -->

```astro
---
import Tabs from "@tangerina-io/forma/components/interactive/Tabs.astro";
import TabLink from "@tangerina-io/forma/components/interactive/TabLink.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<Tabs id="steps" playback="auto">
  <TabLink slot="links">Build</TabLink>
  <TabLink slot="links">Simulate</TabLink>
  <TabLink slot="links">Bake</TabLink>
  <ContentWrapper>
    <Paragraph>Turn a mesh into tetrahedrons, ready to simulate.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Paragraph>Press Play and watch the objects bend and break.</Paragraph>
  </ContentWrapper>
  <ContentWrapper>
    <Paragraph>Keep the result on disk and play it back at once.</Paragraph>
  </ContentWrapper>
</Tabs>
```

## Guidelines

- Use tabs for a few parallel versions of one thing, such as the install steps for each host. A reader needs one panel
  at a time.
- Keep tab names to a word or two, so the row fits a phone. A set too long for one row belongs on separate pages.
- Give each set an `id`: the address remembers the open tab under that name.
- Set `centered` when the section's heading is centered, so the tabs sit under it.

## Behavior

- The open tab is written into the address, as `?` the set's `id` and the tab's name, or as `#` the panel's own `id`
  when it has one. A shared link opens the same tab.
- Automatic tabs pause while anything inside them has focus, while they are off screen, when the reader asked for less
  motion, and when the address named a tab.
- The panels slide in the direction of the step.

## Accessibility

- The tabs form a tab list, each tab tied to its panel. Only the open tab takes focus with Tab.
- The arrow keys move between the tabs, and Home and End go to the first and the last.
- The pause button of automatic tabs says whether it pauses or starts the rotation.

View the properties of `Tabs` in the [Components API Reference](/forma/api-references/components/interactive/#tabs).
