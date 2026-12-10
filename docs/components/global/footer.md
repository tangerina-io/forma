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

<!-- live-frame: components/global/footer/default height=41 layoutWidth=64 narrowHeight=54 -->

```astro
---
import Footer from "@tangerina-io/forma/components/global/Footer.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
---

<main id="main">
  <Section paddingTop="small" paddingBottom="small" gap="3">
    <Heading tag="h1" variant="h4">Downloads</Heading>
    <Paragraph maxWidth={52}>
      The plugins and the SDKs for every platform.
    </Paragraph>
  </Section>
</main>
<Footer
  homeUrl="https://tangerina.io"
  columns={[
    {
      heading: "Products",
      links: [{ label: "Deformable", href: "https://tangerina.io/deformable" }],
    },
    {
      heading: "Resources",
      links: [
        { label: "Home", href: "https://tangerina.io" },
        { label: "Account", href: "https://account.tangerina.io" },
        { label: "Help", href: "https://help.tangerina.io" },
        { label: "Legal", href: "https://tangerina.io/legal" },
      ],
    },
  ]}
  legal={[
    {
      label: "Privacy Policy",
      href: "https://tangerina.io/legal/privacy-policy",
    },
    { label: "Terms of Use", href: "https://tangerina.io/legal/terms-of-use" },
  ]}
/>
```

### Legal row alone

`variant="legal"` is the bottom row alone, laid out by its own width, to close a narrow column, as `AuthSplit` does
under its form.

<!-- live-frame: components/global/footer/legal height=24 layoutWidth=64 narrowHeight=35 -->

```astro
---
import Footer from "@tangerina-io/forma/components/global/Footer.astro";
import Section from "@tangerina-io/forma/components/wrapper/Section.astro";
import Grid from "@tangerina-io/forma/components/wrapper/Grid.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
import Img from "@tangerina-io/forma/components/media/Img.astro";
import sampleImage from "../assets/sample.jpg";
---

<main id="main">
  <Section paddingTop="even" paddingBottom="even">
    <Grid medium={2}>
      <div class="flex-vertical-nowrap align-items-stretch gap-6">
        <Heading tag="h1" variant="h4">Sign in</Heading>
        <Paragraph>
          New user? <TextLink href="/get-started">Create an account</TextLink>
        </Paragraph>
        <Footer
          variant="legal"
          legal={[
            {
              label: "Privacy Policy",
              href: "https://tangerina.io/legal/privacy-policy",
            },
            {
              label: "Terms of Use",
              href: "https://tangerina.io/legal/terms-of-use",
            },
          ]}
        />
      </div>
      <Img
        src={sampleImage}
        variant="constrained"
        width={480}
        height={320}
        class="radius-large"
      />
    </Grid>
  </Section>
</main>
```

## Accessibility and behavior

- The columns are a `nav` named "Footer", and the icons a list named "Contact and social". Each icon link is named for
  where it goes, and the social pages open in a new tab.
- The copyright writes the current year. The email, social and company links are the same on every site, so they are not
  properties.
- The footer holds the page's one `ThemeSelect`: every copy's options share one radio group.

## Guidelines

- Close every page with one `Footer`, after `<main>`.
- Link the site's own pages by path and the other sites in full, which shows their arrow.

View the properties of `Footer` in the [Components API Reference](/forma/api-references/components/global/#footer).
