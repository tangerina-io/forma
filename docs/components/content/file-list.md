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

<!-- render: _examples/file-list/files.astro -->

<!-- code: _examples/file-list/files.astro -->

### Compact, with links

The `compact` variant sets rows close, for a short list under other text. `icon` swaps the file icon, such as a link
icon for sources. With `newTab` a row opens in a new tab, so the page stays open. With `download` a row saves its file
instead of opening it.

<!-- render: _examples/file-list/compact.astro -->

<!-- code: _examples/file-list/compact.astro -->

### Filled by a script

An empty list draws nothing until a script adds rows with `fileItem` from `utils/file-list.ts`, which builds the same
row as the component.

<!-- render: _examples/file-list/script.astro -->

<!-- code: _examples/file-list/script.astro -->

## Guidelines

- Use `FileList` for files or pages a reader downloads or opens, such as a message's attachments or an answer's sources.
- Show the name as the file has it. Leave out `size` when it is unknown rather than guessing.
- For files a reader is about to send, use the chips of `FileField` instead.

## Accessibility

- Give a row a `label` when its name alone says too little, such as "Download report.pdf, 2 MB".
- The icons are hidden from screen readers.

View the properties of `FileList` in the [Components API Reference](/forma/api-references/components/content/#filelist).
