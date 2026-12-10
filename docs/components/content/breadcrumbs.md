---
title: Breadcrumbs
description: The trail of pages above the one shown, each a link back up.
order: 1
source: src/components/content/Breadcrumbs.astro
---

```ts
import Breadcrumbs from "@tangerina-io/forma/components/content/Breadcrumbs.astro";
```

## Examples

### A trail

Each page above the one shown is a link. The last item is the current page: it takes no `href` and reads a little
stronger.

<!-- live-example: components/content/breadcrumbs/trail -->

```astro
---
import Breadcrumbs from "@tangerina-io/forma/components/content/Breadcrumbs.astro";
---

<Breadcrumbs
  items={[
    { label: "Licenses", href: "/components" },
    { label: "Standalone license", href: "/components" },
    { label: "Devices" },
  ]}
/>
```

### A long trail

The trail stays on one line and never scrolls the page sideways. When room runs out, the earlier crumbs shrink first,
down to an arrow and a few letters, so the current page keeps its name the longest. Narrow the window to watch it.

<!-- live-example: components/content/breadcrumbs/long -->

```astro
---
import Breadcrumbs from "@tangerina-io/forma/components/content/Breadcrumbs.astro";
---

<Breadcrumbs
  items={[
    { label: "Deformable", href: "/components" },
    { label: "Blender plugin", href: "/components" },
    { label: "Materials and breaking", href: "/components" },
    { label: "Toughness and tetrahedron size" },
  ]}
/>
```

## Guidelines

- Use `Breadcrumbs` on a page that sits inside another, such as a device inside a license, so the reader can go back up
  in one press.
- Start at the top page of the area, such as Licenses, not at the home page, and end at the page shown. Write each crumb
  as the title of its page.
- Leave them off that top page, and off a guide that has a sidebar and `PageSequence` to move between pages.

## Accessibility

- The trail is a `nav` named "Breadcrumb", holding an ordered list, so a screen reader announces it and counts its
  pages.
- The current page carries `aria-current="page"`. The arrows between crumbs are hidden from screen readers.

View the properties of `Breadcrumbs` in the [Components API Reference](/forma/api-references/components/content/#breadcrumbs).
