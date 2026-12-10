---
title: InputList
description: A list of one-line fields that grows and shrinks with Add and Delete.
order: 8
source: src/components/form/InputList.astro
---

```ts
import InputList from "@tangerina-io/forma/components/form/InputList.astro";
```

## Examples

### Addresses

Each value has its own field. `item` words the Add and Delete buttons and each field's accessible label; `maxFields`
sets the most fields. A `required` list asks for one value and marks its label.

<!-- render: _examples/input-list/urls.astro -->

<!-- code: _examples/input-list/urls.astro -->

## Guidelines

- Use an input list for a few values of one kind, such as redirect URIs, that a server takes as a list.
- Do not use it for free text a person would write on lines; that is a `Textarea`.
- Keep `maxFields` to what the server takes, and say it in `help`.

## Behavior and accessibility

- The fields share one `name`, so the form sends one value per field. The list is a group named by its label, and each
  field reads as "Redirect URI 1", "Redirect URI 2"…
- Add turns off at the most fields, and the last field's Delete at one. The focus always lands on a field: the new one,
  or the one that took a removed field's place.
- With no `values`, the list starts with one empty field. The buttons start hidden and show once the script runs.
- With `required`, only a lone field is required, so a person can clear the first field to keep the second.
- `aria-invalid` marks only the fields that were sent, never a new one.

View the properties of `InputList` in the [Components API Reference](/forma/api-references/components/form/#inputlist).
