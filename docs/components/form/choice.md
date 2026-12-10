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

A checkbox says yes or no to one thing, sent with the form. A `description` adds a line under the label. Slot content
takes the label's place, for a label with a link; `label` still names it.

<!-- live-example: components/form/choice/checkbox -->

```astro
---
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-5">
  <Choice
    label="Email me about new releases"
    description="One email per release, never more."
  />
  <Choice label="Accept the license" name="accept-license" required>
    I accept the <TextLink href="/license">license</TextLink>
  </Choice>
</div>
```

### Radio buttons

With `type="radio"`, the choices that share a `name` form one group, of which only one is picked.

<!-- live-example: components/form/choice/radio -->

```astro
---
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-5">
  <Choice
    type="radio"
    name="billing"
    label="Monthly"
    description="Billed every month."
    value="monthly"
    checked
  />
  <Choice
    type="radio"
    name="billing"
    label="Yearly"
    description="Billed once a year."
    value="yearly"
  />
</div>
```

### Switches

The `toggle` variant draws a switch, for a setting that is on or off.

<!-- live-example: components/form/choice/toggle -->

```astro
---
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-5">
  <Choice variant="toggle" label="Renew automatically" checked />
  <Choice
    variant="toggle"
    label="Send crash reports"
    description="The plugin sends a report when Blender or Maya closes on an error."
  />
</div>
```

### Chips

The `chip` variant draws a round box that fills when picked, for a row of filters.

<!-- live-example: components/form/choice/chip -->

```astro
---
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
---

<div class="flex-horizontal-wrap gap-3">
  <Choice variant="chip" name="product" value="engine" label="Engine" checked />
  <Choice variant="chip" name="product" value="blender" label="Blender" />
  <Choice variant="chip" name="product" value="maya" label="Maya" />
  <Choice variant="chip" name="product" value="sdks" label="SDKs" />
</div>
```

### Turned off

A `disabled` choice fades, as a disabled field does.

<!-- live-example: components/form/choice/disabled -->

```astro
---
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-5">
  <Choice label="Keep my saved card" name="keep-card" checked disabled />
  <Choice
    variant="toggle"
    label="Pay with the saved card"
    name="pay-saved-card"
    disabled
  />
</div>
```

## Guidelines

- Use a checkbox for one yes-or-no that takes effect when the form is sent, and a switch for a setting read as on or
  off.
- Use radio buttons for one of two to five choices that all fit in view. For more, use a `Select`.
- Put a group of radio buttons in a `Fieldset`, whose legend asks the question they answer.
- Do not use a choice to start an action at once, such as deleting: that is a `Button`.

## Behavior and accessibility

- The whole row is the label, so pressing the words picks the choice. The native input stays on the page, out of sight,
  so the keyboard and screen readers use it as they would any input. Its focus shows on the mark.
- The `description` sits inside the label, so a screen reader reads it with the label.
- Without `label` the component draws nothing, even with slot content. `name` defaults to the label's slug and `value`
  to `on`.

View the properties of `Choice` in the [Components API Reference](/forma/api-references/components/form/#choice).
