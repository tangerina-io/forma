---
title: Select
description: A field that picks one value from a list.
order: 11
source: src/components/form/Select.astro
---

```ts
import Select from "@tangerina-io/forma/components/form/Select.astro";
```

## Examples

### Own options

The `list` variant shows `options`: a string is both the value and the label, or give each a `value` and a `label`. The
`placeholder` shows until a value is picked.

<!-- render: _examples/select/list.astro -->

<!-- code: _examples/select/list.astro -->

### Dates and states

The `month`, `day` and `year` variants fill their own options, as `state` does with the US states. A year list runs from
`to` back to `from`.

<!-- render: _examples/select/presets.astro -->

<!-- code: _examples/select/presets.astro -->

## Guidelines

- Use a select for one value from a list too long to show at once, such as a state.
- For two to five choices, use radio buttons (`Choice`), which show every choice without a press.
- For a date, such as an end date, use an `Input` of the `date` variant. The `month`, `day` and `year` lists suit a
  date known by heart, such as a date of birth.

## Behavior and accessibility

- It is a native select, so the keyboard, autofill and screen readers use it as they would any. Where the browser
  allows, its open list takes the package's look.
- The placeholder is an empty option that cannot be picked again, so a `required` select sends only a real value.
- The label wraps the select and names it; a hidden label still does. The component draws nothing when it has no
  options.

View the properties of `Select` in the [Components API Reference](/forma/api-references/components/form/#select).
