---
title: HiddenForm
description: A form with no fields of its own, posted by a button elsewhere on the page.
order: 6
source: src/components/form/HiddenForm.astro
---

```ts
import HiddenForm from "@tangerina-io/forma/components/form/HiddenForm.astro";
```

## Examples

### Approve or deny

Approve posts the `Form` it sits in. Deny names the hidden form in its `form` attribute, so it posts that one, with its
own fields, while it sits beside Approve. This site has no server, so both send with `method="get"` back to this page.

<!-- live-example: components/form/hidden-form/approve-or-deny -->

```astro
---
import Form from "@tangerina-io/forma/components/form/Form.astro";
import HiddenForm from "@tangerina-io/forma/components/form/HiddenForm.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<Form name="approve-sign-in" method="get" native>
  <Paragraph>Studio workstation asks to sign in to your account.</Paragraph>
  <ButtonWrapper>
    <Button type="submit" spinner>Approve</Button>
    <Button type="submit" emphasis="secondary" form="deny-sign-in" spinner>
      Deny
    </Button>
  </ButtonWrapper>
</Form>
<HiddenForm id="deny-sign-in" owner="approve-sign-in" method="get">
  <input type="hidden" name="intent" value="deny" />
</HiddenForm>
```

## Guidelines

- Use a hidden form when two buttons side by side post different things, such as Approve and Deny, or Save and Delete.
- Do not use it for a button that changes only how the same fields are sent: give that button a `name` and `value`
  instead.
- Place it after the `Form`, outside it: a form cannot hold another.

## Behavior and accessibility

- While the hidden form posts, the buttons of the `Form` named in `owner` turn off and the pressed one shows its
  spinner, as that form's own post does. They turn back on when the browser brings the page back from its history.
- It has no fields to see, so nothing changes for a screen reader: the button is read where it sits.
- The component draws nothing without an `id`, an `owner` and content.

View the properties of `HiddenForm` in the [Components API Reference](/forma/api-references/components/form/#hiddenform).
