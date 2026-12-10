---
title: FileField
description: A field that takes files, by picking, dropping or pasting them.
order: 4
source: src/components/form/FileField.astro
---

```ts
import FileField from "@tangerina-io/forma/components/form/FileField.astro";
```

## Examples

### Limits

`maximumFiles` and `maximumBytes` cap the files and their size together. The line under the list counts both, and turns
red past a limit.

<!-- render: _examples/file-field/limits.astro -->

<!-- code: _examples/file-field/limits.astro -->

### Pasted pictures

With `pasteFrom`, a picture pasted into another field of the form, such as a screenshot pasted into the message, becomes
an attachment.

<!-- render: _examples/file-field/paste.astro -->

<!-- code: _examples/file-field/paste.astro -->

### A site's own rules

A field with `rules` is left to the site's script, which binds it with `bindFileField` from `utils/file-field.ts` and
the rules its server keeps, so the browser refuses what the server would. Try a file ending in `.exe`.

<!-- render: _examples/file-field/rules.astro -->

<!-- code: _examples/file-field/rules.astro -->

## Guidelines

- Use a file field for files that go with a form, such as a support case's attachments. For an account's picture, use
  `PictureField`.
- Say the limits in `help`, in the same words and numbers as the server's.
- Put the field inside a form, whose post sends the files.

## Behavior and accessibility

- Files come in by the chooser, by a drop anywhere on the field, or by a paste. Each shows as a row with its name, its
  size and a button that removes it. The same file chosen twice is listed once.
- The native file input always holds the files shown, so the form's own post sends them.
- A file past a limit, refused by the rules or no longer readable stops the form from sending, and the focus goes to the
  first problem, with no note from the browser.
- The input is out of sight but still takes the focus, so the keyboard reaches the chooser and the box shows the focus.
  A screen reader hears each file added and removed.

View the properties of `FileField` in the [Components API Reference](/forma/api-references/components/form/#filefield).
