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

<!-- live-example: components/form/file-field/limits -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import FileField from "@tangerina-io/forma/components/form/FileField.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="scene-files" successMessage="The files are attached.">
  <FileField
    name="scene-files"
    help="Up to 5 files of 10 MB together."
    maximumFiles={5}
    maximumBytes={10 * 1024 * 1024}
  />
  <ButtonWrapper>
    <Button type="submit">Attach</Button>
  </ButtonWrapper>
</Form>
```

### Pasted pictures

With `pasteFrom`, a picture pasted into another field of the form, such as a screenshot pasted into the message, becomes
an attachment.

<!-- live-example: components/form/file-field/paste -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";
import FileField from "@tangerina-io/forma/components/form/FileField.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="report" successMessage="Thanks. The report is in.">
  <Textarea
    label="What happened?"
    name="report-message"
    placeholder="Paste a screenshot here to attach it."
    required
  />
  <FileField name="report-files" pasteFrom="report-message" />
  <ButtonWrapper>
    <Button type="submit">Send report</Button>
  </ButtonWrapper>
</Form>
```

### A site's own rules

A field with `rules` is left to the site's script, which binds it with `bindFileField` from `utils/file-field.ts` and
the rules its server keeps, so the browser refuses what the server would. Try a file ending in `.exe`.

<!-- live-example: components/form/file-field/rules -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import FileField from "@tangerina-io/forma/components/form/FileField.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="case" successMessage="The files are attached to the case.">
  <FileField
    name="case-files"
    help="Any file but executable programs."
    rules="support"
  />
  <ButtonWrapper>
    <Button type="submit">Attach</Button>
  </ButtonWrapper>
</Form>

<script>
  import { bindFileField } from "@tangerina-io/forma/utils/file-field.ts";

  const EXECUTABLE = /\.(app|bat|cmd|com|dll|exe|msi|sh)$/i;

  for (const wrap of document.querySelectorAll<HTMLElement>(
    '[data-file-rules="support"]',
  )) {
    bindFileField(wrap, {
      refusal: (name) =>
        EXECUTABLE.test(name)
          ? {
              reason: "Executable programs are not taken.",
              problem: "is an executable program. Remove it.",
            }
          : undefined,
    });
  }
</script>
```

## Guidelines

- Use a file field for files that go with a form, such as a support case's attachments. For an account's picture, use
  `PictureField`.
- Say the limits in `help`, in the same words and numbers as the server's.
- Put the field inside a form: its script sends the files through it.

## Behavior and accessibility

- Files come in by the chooser, by a drop anywhere on the field, or by a paste. Each shows as a row with its name, its
  size and a button that removes it. The same file chosen twice is listed once.
- The native file input always holds the files shown, so the form's own post sends them.
- A file past a limit, refused by the rules or no longer readable stops the form from sending, and the focus goes to the
  first problem, with no note from the browser.
- The input is out of sight but still takes the focus, so the keyboard reaches the chooser and the box shows the focus.
  A screen reader hears each file added and removed.

View the properties of `FileField` in the [Components API Reference](/forma/api-references/components/form/#filefield).
