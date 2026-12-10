---
title: SidebarNav
description: The sidebar of a set of pages, in folders, and its bar on a phone.
order: 5
source: src/components/global/SidebarNav.astro
---

```ts
import SidebarNav from "@tangerina-io/forma/components/global/SidebarNav.astro";
```

## Examples

### Links, groups and folders

`items` lists links and groups in order. Links in a row share one list. A group holds folders that open and close, after
any `links` of its own, such as All guides here. A `tag` adds a short note at the end of a row. The link at `current` is
marked, and its folder opens. An `icon` leads a link, a link to another site ends in an arrow, and `newTab` opens it in
a new tab, as View on GitHub does here. Below 64rem the sidebar folds into a bar that shows the `trail`, as this site's
sidebar does.

<!-- live-frame: components/global/sidebar-nav/default height=37 layoutWidth=64 -->

```astro
---
import Nav from "@tangerina-io/forma/components/global/Nav.astro";
import SidebarNav from "@tangerina-io/forma/components/global/SidebarNav.astro";
import SidebarLayout from "@tangerina-io/forma/components/wrapper/SidebarLayout.astro";
import RichText from "@tangerina-io/forma/components/typography/RichText.astro";
import github from "@tangerina-io/forma/assets/icons/github.svg";
---

<Nav siteName="Tangerina Help" suffix="Help" />
<main id="main">
  <SidebarLayout
    eyebrow="Getting started"
    heading="Your first scene"
    text="Add a ground and one dynamic body, then press Play."
  >
    <SidebarNav
      slot="sidebar"
      label="Documentation"
      current="/components"
      trail={["Guides", "Getting started", "Your first scene"]}
      items={[
        { kind: "link", label: "Overview", href: "/" },
        { kind: "link", label: "Release notes", href: "/license", tag: "1.2" },
        {
          kind: "group",
          label: "Guides",
          links: [{ label: "All guides", href: "/patterns/fields" }],
          sections: [
            {
              label: "Getting started",
              links: [
                { label: "Install", href: "/get-started" },
                { label: "Your first scene", href: "/components" },
              ],
            },
            {
              label: "Materials",
              tag: "New",
              links: [
                { label: "Rubber", href: "/foundations/color" },
                { label: "Glass", href: "/foundations/typography", tag: "New" },
              ],
            },
          ],
        },
        {
          kind: "link",
          label: "View on GitHub",
          href: "https://github.com/tangerina-io/forma",
          icon: github,
          newTab: true,
        },
      ]}
    />
    <RichText document anchors={false}>
      <ol>
        <li>Create a new scene.</li>
        <li>Add a ground and one dynamic body.</li>
        <li>Press Play.</li>
      </ol>
    </RichText>
  </SidebarLayout>
</main>
```

## Accessibility and behavior

- The links are a `nav` named by `label`. The current page's link takes `aria-current="page"`; set `current` on a link
  to mark it without comparing addresses.
- A folder is a `details` element, so it opens with the keyboard and stays usable without JavaScript. `open` on a folder
  opens it whatever the page.
- On a narrow screen the bar's button tells whether the panel is open with `aria-expanded`. Escape closes the panel and
  puts the focus back on the button; a press outside it closes it too.
- Give a folder's list a `listLabel` when its name alone does not say what the links are.

## Guidelines

- Put `SidebarNav` in the `sidebar` slot of `SidebarLayout`.
- Keep folders one level deep, and keep the trail to the group, the folder and the page.

View the properties of `SidebarNav` in the [Components API Reference](/forma/api-references/components/global/#sidebarnav).
