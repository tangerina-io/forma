---
title: Fieldset
description: A group of fields under one legend.
order: 3
source: src/components/form/Fieldset.astro
---

```ts
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
```

## Examples

### Stacked

By default the fields stack, each the full width, under a legend in a heading's style.

<!-- live-example: components/form/fieldset/stack -->

```astro
---
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<Fieldset legend="Your details">
  <Input variant="first-name" required />
  <Input variant="last-name" required />
  <Input variant="email" help="Receipts and license keys go here." required />
</Fieldset>
```

### Columns

The `columns` and `thirds` variants set the fields two or three to a row from `48rem`; on a phone they stack.

<!-- live-example: components/form/fieldset/columns -->

```astro
---
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import Select from "@tangerina-io/forma/components/form/Select.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-7">
  <Fieldset legend="Company" variant="columns">
    <Input label="Company name" />
    <Input label="Tax number" />
  </Fieldset>
  <Fieldset legend="Billing address" variant="thirds">
    <Input label="City" />
    <Select variant="state" />
    <Input variant="zip-code" />
  </Fieldset>
</div>
```

### In a row

The `inline` variant sets short fields, such as checkboxes, side by side, and wraps them when the row is full.

<!-- live-example: components/form/fieldset/inline -->

```astro
---
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
---

<Fieldset legend="Hosts" variant="inline" legendStyle="label">
  <Choice label="Blender" name="host" value="blender" checked />
  <Choice label="Maya" name="host" value="maya" />
  <Choice label="Unreal" name="host" value="unreal" />
</Fieldset>
```

### Legend styles

A `label` legend reads as a field's label, for a group that answers one question. A `hidden` legend is read only by a
screen reader, for fields whose own labels say enough.

<!-- live-example: components/form/fieldset/legend-styles -->

```astro
---
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
import Select from "@tangerina-io/forma/components/form/Select.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-7">
  <Fieldset legend="Billing" legendStyle="label">
    <Choice
      type="radio"
      name="plan-billing"
      label="Monthly"
      value="monthly"
      checked
    />
    <Choice type="radio" name="plan-billing" label="Yearly" value="yearly" />
  </Fieldset>
  <Fieldset legend="Card expiry" variant="columns" legendStyle="hidden">
    <Select variant="month" label="Expiry month" />
    <Select variant="year" label="Expiry year" from={2026} to={2040} />
  </Fieldset>
</div>
```

## Guidelines

- Use a fieldset for fields that answer one question together, such as an address or a billing period. Every group of
  radio buttons sits in one.
- Do not wrap a whole form of unrelated fields in one fieldset; a `Form` lays its fields out by itself.
- Keep short fields together in `columns` or `thirds`, and long ones, such as a message, stacked.

## Behavior and accessibility

- The legend names the group, so a screen reader reads it as the reader enters the group's first field, even when it is
  `hidden`.
- The component draws nothing without a `legend` or without fields. Two fieldsets in a row keep a space between them.

View the properties of `Fieldset` in the [Components API Reference](/forma/api-references/components/form/#fieldset).
