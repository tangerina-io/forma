---
title: ThemeSelect
description: The switch between the system, light and dark themes.
order: 7
source: src/components/global/ThemeSelect.astro
---

```ts
import ThemeSelect from "@tangerina-io/forma/components/global/ThemeSelect.astro";
```

## Examples

### System, light and dark

Three options in one row. A choice changes the theme at once and is kept for the next visit; System follows the
computer's setting. The frame keeps the choice to itself until this page reloads.

<!-- live-frame: components/global/theme-select/default height=16 -->

```astro
---
import ThemeSelect from "@tangerina-io/forma/components/global/ThemeSelect.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<main id="main">
  <Section paddingTop="small" paddingBottom="small">
    <ContentWrapper>
      <Heading tag="h1" variant="h5">Appearance</Heading>
      <Paragraph maxWidth={44}>
        The system theme follows your computer. Light and dark stay on every
        Tangerina site.
      </Paragraph>
      <ThemeSelect />
    </ContentWrapper>
  </Section>
</main>
```

## Accessibility and behavior

- A `fieldset` named "Theme" of three radio buttons, so the arrow keys move between the options and a screen reader
  reads which is chosen.
- Light and dark are kept in a cookie for a year, shared by every tangerina.io site, so one choice holds on all of them.
  System removes the cookie.
- `ThemeRestore`, which `BaseHead` writes, puts the kept theme back before the page draws, so a page never flashes the
  other one.

## Guidelines

- One `ThemeSelect` per page: every copy's options share the radio group named `theme`. `Footer` already holds one.

View the properties of `ThemeSelect` in the [Components API Reference](/forma/api-references/components/global/#themeselect).
