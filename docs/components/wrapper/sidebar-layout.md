---
title: SidebarLayout
description: A page with a sidebar, an article and a column beside it, such as a guide.
order: 5
source: src/components/wrapper/SidebarLayout.astro
---

```ts
import SidebarLayout from "@tangerina-io/forma/components/wrapper/SidebarLayout.astro";
```

## Examples

### A guide

The `sidebar` slot holds a `SidebarNav`. The article opens with the `eyebrow`, then the `heading` and the `text` as a
`PageHeader`, and the `aside` slot holds a `TableOfContents`. `notice` puts a `Notice` over the header, `actions` a
link beside the eyebrow, and `links` a row of links under the text. This page uses the same layout, with Copy page as
its action and View source as its link.

<!-- live-frame: components/wrapper/sidebar-layout/guide height=44 layoutWidth=80 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import SidebarNav from "@tangerina-io/forma/components/global/SidebarNav.astro";
import SidebarLayout from "@tangerina-io/forma/components/wrapper/SidebarLayout.astro";
import TableOfContents from "@tangerina-io/forma/components/content/TableOfContents.astro";
import PageSequence from "@tangerina-io/forma/components/content/PageSequence.astro";
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";

const headings = [
  { depth: 2, slug: "install", text: "Install" },
  { depth: 3, slug: "requirements", text: "Requirements" },
  { depth: 2, slug: "first-scene", text: "Your first scene" },
];
---

<Nav siteName="Tangerina Help" suffix="Help" />
<main id="main">
  <SidebarLayout
    eyebrow="Getting started"
    heading="Install Deformable"
    text="Install the plugin and run your first scene."
  >
    <SidebarNav
      slot="sidebar"
      label="Documentation"
      current="/get-started"
      trail={["Getting started", "Install Deformable"]}
      items={[
        { kind: "link", label: "Overview", href: "/" },
        {
          kind: "group",
          label: "Guides",
          sections: [
            {
              label: "Getting started",
              links: [
                { label: "Install Deformable", href: "/get-started" },
                { label: "Your first scene", href: "/components" },
              ],
            },
          ],
        },
      ]}
    />
    <Notice slot="notice" tone="note">
      This is the documentation of version 1.1.
    </Notice>
    <TextLink slot="actions" href="/get-started">View as Markdown</TextLink>
    <TableOfContents headings={headings} variant="inline" />
    <RichText document>
      <h2 id="install">Install</h2>
      <p>
        In Blender, open Edit, Preferences, Add-ons, and install the zip file.
      </p>
      <h3 id="requirements">Requirements</h3>
      <p>Blender 4.2 or later, on macOS, Linux or Windows.</p>
      <h2 id="first-scene">Your first scene</h2>
      <ol>
        <li>Create a new scene.</li>
        <li>Add a ground and one dynamic body.</li>
        <li>Press Play.</li>
      </ol>
    </RichText>
    <PageSequence
      previous={{ href: "/", title: "Overview" }}
      next={{ href: "/components", title: "Your first scene" }}
    />
    <TableOfContents slot="aside" headings={headings} />
  </SidebarLayout>
</main>
```

## Accessibility and behavior

- The page's title is its `h1`; headings in the article start at `h2`.
- From 64rem the sidebar sits beside the article, and from 80rem the `aside` column joins them. Narrower, a `SidebarNav`
  folds into a bar over the article; give the article an inline `TableOfContents` for the narrow screens too.
- `articleAttrs`, `headerAttrs` and `eyebrowAttrs` pass attributes to those parts, such as an id to link to.

## Guidelines

- Use it for a set of pages read in order, such as documentation, with `PageSequence` at the end of the article.

View the properties of `SidebarLayout` in the [Components API Reference](/forma/api-references/components/wrapper/#sidebarlayout).
