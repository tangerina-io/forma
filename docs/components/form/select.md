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

<!-- live-example: components/form/select/list -->

```astro
---
import Select from "@tangerina-io/forma/components/form/Select.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Select
    label="License"
    options={["Standalone", "Application"]}
    value="Standalone"
  />
  <Select
    label="Host"
    options={[
      { value: "blender", label: "Blender" },
      { value: "maya", label: "Maya" },
    ]}
    placeholder="Choose a host…"
    required
  />
</div>
```

### Dates and states

The `month`, `day` and `year` variants fill their own options, as `state` does with the US states. A year list runs from
`to` back to `from`.

<!-- live-example: components/form/select/presets -->

```astro
---
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Select from "@tangerina-io/forma/components/form/Select.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-6">
  <Fieldset legend="Date of birth" variant="thirds" legendStyle="label">
    <Select variant="month" labelHidden />
    <Select variant="day" labelHidden />
    <Select variant="year" labelHidden to={2010} />
  </Fieldset>
  <Select variant="state" value="CA" />
</div>
```

## Guidelines

- Use a select for one value from a list too long to show at once, such as a state.
- For two to five choices, use radio buttons (`Choice`), which show every choice without a press.
- For a date a person types, such as a day in the past, an `Input` of the `date` variant may be quicker.

## Behavior and accessibility

- It is a native select, so the keyboard, autofill and screen readers use it as they would any. Where the browser
  allows, its open list takes the package's look.
- The placeholder is an empty option that cannot be picked again, so a `required` select sends only a real value.
- The label wraps the select and names it; a hidden label still does. The component draws nothing when it has no
  options.

View the properties of `Select` in the [Components API Reference](/forma/api-references/components/form/#select).
