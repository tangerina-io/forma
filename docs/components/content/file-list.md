---
title: FileList
description: A list of files, each a row with its icon, name and size.
order: 6
source: src/components/content/FileList.astro
---

```ts
import FileList from "@tangerina-io/forma/components/content/FileList.astro";
```

## Examples

### Files

Each row links to the file. A long name shrinks to an ellipsis and shows in full in its tooltip; the size stays beside
it.

<!-- live-example: components/content/file-list/files -->

```astro
---
import FileList from "@tangerina-io/forma/components/content/FileList.astro";
---

<FileList
  items={[
    {
      name: "render-node-04-bake.log",
      href: "/components",
      size: 48_213,
    },
    {
      name: "school-chair-break-with-the-kinematic-ball-final-version.blend",
      href: "/components",
      size: 18_874_368,
      label:
        "Download school-chair-break-with-the-kinematic-ball-final-version.blend, 18 MB",
    },
  ]}
/>
```

### Compact, with links

The `compact` variant sets rows close, for a short list under other text. `icon` swaps the file icon, such as a link
icon for sources. With `newTab` a row opens in a new tab, so the page stays open. With `download` a row saves its file
instead of opening it.

<!-- live-example: components/content/file-list/compact -->

```astro
---
import FileList from "@tangerina-io/forma/components/content/FileList.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import link from "@tangerina-io/forma/assets/icons/link.svg";
---

<div class="flex-vertical-nowrap align-items-stretch gap-2">
  <Paragraph variant="small" class="margin-block-0">Sources</Paragraph>
  <FileList
    variant="compact"
    icon={link}
    items={[
      { name: "Materials and breaking", href: "/components", newTab: true },
      { name: "Tetrahedron size", href: "/components", newTab: true },
    ]}
  />
</div>
```

### Filled by a script

An empty list draws nothing until a script adds rows with `fileItem` from `utils/file-list.ts`, which builds the same
row as the component.

<!-- live-example: components/content/file-list/script -->

```astro
---
import FileList from "@tangerina-io/forma/components/content/FileList.astro";
---

<FileList id="invoice-files" />

<script>
  import { fileItem } from "@tangerina-io/forma/utils/file-list.ts";

  const list = document.getElementById("invoice-files");
  const invoices = [
    { name: "invoice-2026-11.pdf", href: "/license", size: 82_944 },
    { name: "invoice-2026-12.pdf", href: "/license", size: 84_120 },
  ];
  for (const invoice of invoices) list?.append(fileItem(invoice));
</script>
```

## Guidelines

- Use `FileList` for files a reader downloads or opens: a message's attachments, invoices, logs.
- Show the name as the file has it. Leave out `size` when it is unknown rather than guessing.
- For files a reader is about to send, use the chips of `FileField` instead.

## Accessibility

- Give a row a `label` when its name alone says too little, such as "Download report.pdf, 2 MB".
- The icons are hidden from screen readers.

View the properties of `FileList` in the [Components API Reference](/forma/api-references/components/content/#filelist).
