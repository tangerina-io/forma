---
title: Choice
description: A checkbox, a radio button or a switch, with its label.
order: 2
source: src/components/form/Choice.astro
---

```ts
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
```

## Examples

### Checkboxes

A `description` adds a line under the label. Slot content takes the label's place, for a label with a link; `label`
still names it.

<!-- render: _examples/choice/checkbox.astro -->

<!-- code: _examples/choice/checkbox.astro -->

### Radio buttons

With `type="radio"`, the choices that share a `name` form one group, of which only one is picked.

<!-- render: _examples/choice/radio.astro -->

<!-- code: _examples/choice/radio.astro -->

### Switches

The `toggle` variant draws a switch, for a setting that is on or off.

<!-- render: _examples/choice/toggle.astro -->

<!-- code: _examples/choice/toggle.astro -->

### Chips

The `chip` variant draws a round box that fills when picked, for a row of filters.

<!-- render: _examples/choice/chip.astro -->

<!-- code: _examples/choice/chip.astro -->

### Turned off

A `disabled` choice fades, as a disabled field does, such as while a payment goes through.

<!-- render: _examples/choice/disabled.astro -->

<!-- code: _examples/choice/disabled.astro -->

## Guidelines

- Use a checkbox for one yes-or-no that takes effect when the form is sent, and a switch for a setting read as on or
  off.
- Use radio buttons for one of two to five choices that all fit in view. For more, use a `Select`.
- Put a group of radio buttons or checkboxes in a `Fieldset` with a `label` legend that names what they pick, such as
  Plan.
- Do not use a choice to start an action at once, such as deleting: that is a `Button`. To confirm a step that cannot be
  undone, ask for a `required` checkbox that says what happens, such as "Delete this project. It cannot be undone."

## Behavior and accessibility

- The whole row is the label, so pressing the words picks the choice. The native input stays on the page, out of sight,
  so the keyboard and screen readers use it as they would any input. Its focus shows on the mark.
- The `description` sits inside the label, so a screen reader reads it with the label.
- Without `label` the component draws nothing, even with slot content. `name` defaults to the label's slug and `value`
  to `on`.

View the properties of `Choice` in the [Components API Reference](/forma/api-references/components/form/#choice).
