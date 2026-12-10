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
A failed send shows `errorMessage` under the fields and turns the button back on. Without `action` it sends nothing and
shows the success message, as here.

<!-- render: _examples/form/in-place.astro -->

<!-- code: _examples/form/in-place.astro -->

### A native submission

A `native` form posts as a page request, and the server answers with a page. `submitWhenValid` keeps the button off
until every required field is filled. This site has no server, so this form sends with `method="get"` back to this page.

<!-- render: _examples/form/native.astro -->

<!-- code: _examples/form/native.astro -->

### Problems

A native form shows a problem above its fields: one the server found, in `problem`, or one a script found later. Press
the button: a wait stands in for a passkey prompt that was closed.

<!-- render: _examples/form/problem.astro -->

<!-- code: _examples/form/problem.astro -->

### A problem about one field

`problemAttributes` from `utils/form-problem.ts` marks the field a `problem` is about: spread on the field, it makes the
field invalid and points its `aria-describedby` at the form's problem notice, so a screen reader reads the problem with
it. Pass the form's `name` and whether the problem is about this field.

<!-- render: _examples/form/field-problem.astro -->

<!-- code: _examples/form/field-problem.astro -->

### A password for an account

A form with a password field for an account already known, such as Change password, passes the account's username or
email in `username`. The form writes it as a hidden field before the fields, so a password manager saves or fills the
password for that account.

<!-- render: _examples/form/username.astro -->

<!-- code: _examples/form/username.astro -->

### Fields shown on a choice

A field with `showWhen` shows only while another control of the form has a value, written `name=value`. Pick "A
company".

<!-- render: _examples/form/show-when.astro -->

<!-- code: _examples/form/show-when.astro -->

## Guidelines

- Use `Form` for every form that sends fields, so each one checks, waits and reports the same way.
- Choose `native` when the server answers with a page or a redirect, such as a sign-in. Leave it off when the page stays
  and only the form changes.
- For a second button among the fields that posts something else, such as Deny beside Approve, use a `HiddenForm`.
- Give every form a `name` unique on its page.

## Behavior and accessibility

- The browser checks the fields first. While a form sends, its submit button turns off and shows its spinner, so a
  second press never sends it twice.
- A native form sends once: its buttons stay off until the next page, or until the browser brings the page back from its
  history. A script that takes the submission over with `preventDefault` marks its own buttons busy.
- The `problem` notice is an alert and takes the focus when the page loads. A script shows one later by dispatching a
  `problem` `CustomEvent` on the form, with the text as its `detail`. Point a field's `aria-describedby` at
  `<name>-problem` so its problem is read with it, with `problemAttributes`.
- The `username` field has no `name`, so it is never sent, and it is hidden from screen readers.
- A field hidden by `showWhen` is also disabled, so the browser neither checks nor sends it.
- The component draws nothing without a `name` or without fields. A native form does not fill its fields from what the
  browser remembers.

View the properties of `Form` in the [Components API Reference](/forma/api-references/components/form/#form).
