---
title: Form
description: A form that checks its fields, sends them and shows how it went.
order: 5
source: src/components/form/Form.astro
---

```ts
import Form from "@tangerina-io/forma/components/form/Form.astro";
```

## Examples

### Sent in place

The form checks its fields, sends them to `action` and, once the server answers, puts `successMessage` in their place.
Without `action` it sends nothing and shows the message, as here.

<!-- live-example: components/form/form/in-place -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="feedback" successMessage="Thanks. We read every message.">
  <Input variant="email" name="feedback-email" required />
  <Textarea
    label="Message"
    name="feedback-message"
    placeholder="What would make Deformable better for you?"
    required
  />
  <ButtonWrapper>
    <Button type="submit" spinner>Send</Button>
  </ButtonWrapper>
</Form>
```

### When sending fails

A failed send shows `errorMessage` under the fields and turns the button back on. This site has no server, so this form
always fails.

<!-- live-example: components/form/form/endpoint -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form
  name="newsletter"
  action="/api/newsletter"
  successMessage="You are on the list. The next release email comes to you."
  errorMessage="That did not send. Try again in a minute."
>
  <Input variant="email" name="newsletter-email" required />
  <ButtonWrapper>
    <Button type="submit" spinner>Subscribe</Button>
  </ButtonWrapper>
</Form>
```

### A native submission

A `native` form posts as a page request, and the server answers with a page. `submitWhenValid` keeps the button off
until every required field is filled. This site has no server, so this form sends with `method="get"` back to this page.

<!-- live-example: components/form/form/native -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="verify" method="get" native submitWhenValid>
  <Input
    label="Verification code"
    name="verification-code"
    inputmode="numeric"
    autocomplete="one-time-code"
    maxlength={6}
    help="The six digits in the email we sent you."
    required
  />
  <ButtonWrapper>
    <Button type="submit" spinner>Verify</Button>
  </ButtonWrapper>
</Form>
```

### Problems

A native form shows a problem above its fields: one the server found, in `problem`, or one a script found later. Press
the button: a wait stands in for a passkey prompt that was closed.

<!-- live-example: components/form/form/problem -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="passkey-sign-in" native>
  <Paragraph>Sign in with the passkey saved on this device.</Paragraph>
  <ButtonWrapper>
    <Button spinner>Sign in with a passkey</Button>
  </ButtonWrapper>
</Form>

<script>
  import { markBusy } from "@tangerina-io/forma/utils/busy.ts";

  const form = document.forms.namedItem("passkey-sign-in");
  const button = form?.querySelector("button");

  // Not a submit button, so the form leaves it to this script.
  button?.addEventListener("click", () => {
    button.disabled = true;
    markBusy(button, true);
    // A wait stands in for a passkey prompt closed without a passkey.
    setTimeout(() => {
      button.disabled = false;
      markBusy(button, false);
      form?.dispatchEvent(
        new CustomEvent("problem", {
          detail: "The passkey prompt was closed. Try again.",
        }),
      );
    }, 1000);
  });
</script>
```

### Fields shown on a choice

A field with `showWhen` shows only while another control of the form has a value, written `name=value`. Pick "A
company".

<!-- live-example: components/form/form/show-when -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";
import Choice from "@tangerina-io/forma/components/form/Choice.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="buyer" successMessage="The buyer's details are saved.">
  <Fieldset legend="Buying as" legendStyle="label">
    <Choice
      type="radio"
      name="buyer-kind"
      label="A person"
      value="person"
      checked
    />
    <Choice type="radio" name="buyer-kind" label="A company" value="company" />
  </Fieldset>
  <Input
    label="Company name"
    name="buyer-company"
    showWhen="buyer-kind=company"
    required
  />
  <ButtonWrapper>
    <Button type="submit">Save</Button>
  </ButtonWrapper>
</Form>
```

## Guidelines

- Use `Form` for every form that sends fields, so each one checks, waits and reports the same way.
- Choose `native` when the server answers with a page or a redirect, such as a sign-in. Leave it off when the page stays
  and only the form changes, such as a message to support.
- For a second button among the fields that posts something else, such as Deny beside Approve, use a `HiddenForm`.
- Give every form a `name` unique on its page.

## Behavior and accessibility

- The browser checks the fields first. While a form sends, its submit button turns off and shows its spinner, so a
  second press never sends it twice.
- A native form sends once: its buttons stay off until the next page, or until the browser brings the page back from its
  history. A script that takes the submission over with `preventDefault` marks its own buttons busy.
- The `problem` notice is an alert and takes the focus when the page loads. A script shows one later by dispatching a
  `problem` `CustomEvent` on the form, with the text as its `detail`. Point a field's `aria-describedby` at
  `<name>-problem` so its problem is read with it.
- A field hidden by `showWhen` is also disabled, so the browser neither checks nor sends it.
- The component draws nothing without a `name` or without fields. A native form does not fill its fields from what the
  browser remembers.

View the properties of `Form` in the [Components API Reference](/forma/api-references/components/form/#form).
