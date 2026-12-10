---
title: Textarea
description: A field of several lines that grows with its text.
order: 12
source: src/components/form/Textarea.astro
---

```ts
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";
```

## Examples

### Default

It grows from three lines to twelve, then scrolls. A `required` field marks its label; `help` sits under it.

<!-- live-example: components/form/textarea/default -->

```astro
---
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";
---

<Textarea
  label="Describe the problem"
  placeholder="What happened, and what did you expect?"
  help="Name the host and its version."
  maxlength={5000}
  required
/>
```

### Fewer or more lines

`minLines` and `maxLines` set how far it grows. Drag its corner to make it taller.

<!-- live-example: components/form/textarea/lines -->

```astro
---
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";
---

<Textarea
  label="Release notes"
  value={"Bakes resume where they stopped.\nPresets show their material in the list.\nA copied preset keeps its name."}
  minLines={2}
  maxLines={5}
/>
```

## Guidelines

- Use a textarea for text of more than one line, such as a message or a description. For one line, use an `Input`.
- Give it a `maxlength` that matches the server's: every field that takes free text has a limit.
- For a chat, where Enter sends, use `ChatComposer`.

## Behavior and accessibility

- It grows with its text in browsers that size a field to its content; in the others it keeps its lines and scrolls.
- `help` is tied to the field with `aria-describedby`, so a screen reader reads it with the label.
- `name` and the id default to the label's slug, so two fields with one label need a `name` each.

View the properties of `Textarea` in the [Components API Reference](/forma/api-references/components/form/#textarea).
