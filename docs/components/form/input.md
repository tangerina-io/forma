---
title: Input
description: A one-line field set up for its kind of value, such as text, email, password or search.
order: 7
source: src/components/form/Input.astro
---

```ts
import Input from "@tangerina-io/forma/components/form/Input.astro";
```

## Examples

### Kinds of value

The `variant` sets the field's type, its keyboard on a phone, its autofill and its length limit. A password field has a
button that shows the password. A required field marks its label.

<!-- live-example: components/form/input/kinds -->

```astro
---
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Input variant="email" required help="We send the receipt here." />
  <Input variant="password" label="Password" />
  <Input variant="url" label="Website" placeholder="https://example.com" />
</div>
```

### Search

A search field has a button that clears it. A field that leads its page, such as a site's search, is `highlighted`: a
gray box without a border.

<!-- live-example: components/form/input/search -->

```astro
---
import Input from "@tangerina-io/forma/components/form/Input.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Input variant="search" label="Search devices" labelHidden />
  <Input
    variant="search"
    label="Search the documentation"
    labelHidden
    highlighted
  />
</div>
```

### A link beside the label

The `label-end` slot puts a link at the end of the label's line, outside the label itself.

<!-- live-example: components/form/input/label-end -->

```astro
---
import Input from "@tangerina-io/forma/components/form/Input.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<Input variant="password" label="Password" name="sign-in-password">
  <TextLink slot="label-end" href="/get-started">Forgot your password?</TextLink
  >
</Input>
```

## Guidelines

- Every field has a label. Hide it with `labelHidden` only when the field's place says what it is, as a search box does;
  a screen reader still reads it.
- Put a hint in `help` rather than the placeholder, which goes away as the reader types.
- Every field that takes free text has a length limit. The variant sets one; give a shorter `maxlength` when the value
  needs it.

View the properties of `Input` in the [Components API Reference](/forma/api-references/components/form/#input).
