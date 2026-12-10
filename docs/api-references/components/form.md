---
title: "Form"
description: "Fields and the form that sends them, with their labels, hints and limits."
order: 3
source: "src/components/form"
---

Each entry gives the component's import, its properties, the attributes it passes on and its slots.

## ChatComposer {#chatcomposer}

**Component** · `src/components/form/ChatComposer.astro`

```ts
import ChatComposer from "@tangerina-io/forma/components/form/ChatComposer.astro";

interface Props {
  render?: boolean;
  label?: string;
  name?: string;
  maxLength?: number;
  attach?: boolean;
  attachLabel?: string;
  filesLabel?: string;
  sendLabel?: string;
  stopLabel?: string;
}
```

The box a message is written in, with its attachments and Send button.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Placeholder and accessible label of the text. Default `"Ask a question"`.
- `name` (`string`): Submitted name. Default `"message"`.
- `maxLength` (`number`): The most characters the text takes; omit for no limit. A whole number, at least `1`.
- `attach` (`boolean`): Shows a button that adds files and takes files dropped on the field. The files go out in a `COMPOSER_FILES_EVENT` (`utils/chat-composer.ts`); the site's script keeps them and shows them as `fileChip`s. Default `false`.
- `attachLabel` (`string`): Accessible label of the attach button. Default `"Add attachments"`.
- `filesLabel` (`string`): Accessible label of the list of files. Default `"Attachments"`.
- `sendLabel` (`string`): Accessible label of the send button. Default `"Send"`.
- `stopLabel` (`string`): Accessible label of the send button while an answer comes (`markAnswering`), when it stops it. Default `"Stop"`.

**Attributes**

Any other attribute of `<textarea>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: ChatComposer](/forma/components/form/chat-composer/) · [Styles: Highlighted field](/forma/api-references/styles/fields/#highlighted-field)

## Choice {#choice}

**Component** · `src/components/form/Choice.astro`

```ts
import Choice from "@tangerina-io/forma/components/form/Choice.astro";

interface Props {
  render?: boolean;
  label?: string;
  description?: string;
  value?: string;
  type?: "checkbox" | "radio";
  name?: string;
  variant?: "default" | "toggle" | "chip";
  checked?: boolean;
  required?: boolean;
}
```

A checkbox, a radio button or a switch, with its label.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Control label. Slot content, such as a label with a link, is shown in its place.
- `description` (`string`): Explanation shown under the label in small, faded text.
- `value` (`string`): Submitted value. Defaults to `on`.
- `type` (`"checkbox"` or `"radio"`): Input type. Default `"checkbox"`.
- `name` (`string`): `checkbox`: Submitted name. Defaults to the label slug. `radio`: Shared name for the radio group.
- `variant` (`"default"`, `"toggle"` or `"chip"`): Control style. Default `"default"`.
- `checked` (`boolean`): Start selected. Default `false`.
- `required` (`boolean`): Require a selection. Default `false`.

**Attributes**

Any other attribute of `<input>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Choice](/forma/components/form/choice/)

## Fieldset {#fieldset}

**Component** · `src/components/form/Fieldset.astro`

```ts
import Fieldset from "@tangerina-io/forma/components/form/Fieldset.astro";

interface Props {
  render?: boolean;
  legend?: string;
  help?: string;
  variant?: "stack" | "columns" | "thirds" | "inline";
  legendStyle?: "heading" | "label" | "hidden";
}
```

A group of fields under one legend.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `legend` (`string`): Field group label.
- `help` (`string`): Hint shown under the legend, for the whole group.
- `variant` (`"stack"`, `"columns"`, `"thirds"` or `"inline"`): Field layout. Default `"stack"`.
- `legendStyle` (`"heading"`, `"label"` or `"hidden"`): Legend style. Default `"heading"`.

**Attributes**

Any other attribute of `<fieldset>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Fieldset](/forma/components/form/fieldset/)

## FileField {#filefield}

**Component** · `src/components/form/FileField.astro`

```ts
import FileField from "@tangerina-io/forma/components/form/FileField.astro";

interface Props {
  render?: boolean;
  label?: string;
  name?: string;
  help?: string;
  pasteFrom?: string;
  maximumFiles?: number;
  maximumBytes?: number;
  rules?: string;
}
```

A field that takes files, by picking, dropping or pasting them.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label. Default `"Attachments"`.
- `name` (`string`): Submitted name. Default `"attachments"`.
- `help` (`string`): Hint shown under the field.
- `pasteFrom` (`string`): The `name` of another field of the same form whose pasted pictures, such as a screenshot, become attachments.
- `maximumFiles` (`number`): The most files the field takes; omit for no limit. A whole number, at least `1`.
- `maximumBytes` (`number`): The most bytes all files may hold together; omit for no limit. A whole number, at least `1`.
- `rules` (`string`): Name of the rules a site's script binds the field with (`bindFileField` in `utils/file-field.ts`), such as which files its server refuses; the field's own script then leaves it to that script. Omit to take any file.

**Attributes**

Any other attribute of `<input>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: FileField](/forma/components/form/file-field/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)

## Form {#form}

**Component** · `src/components/form/Form.astro`

```ts
import Form from "@tangerina-io/forma/components/form/Form.astro";

interface Props {
  render?: boolean;
  name?: string;
  action?: string;
  successMessage?: string;
  errorMessage?: string;
  native?: boolean;
  problem?: string;
  username?: string | null;
  submitWhenValid?: boolean;
}
```

A form that checks its fields, sends them and shows how it went.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `name` (`string`): Form name.
- `action` (`string`): Form endpoint. Omit to skip submission.
- `successMessage` (`string`): Message shown after submission. Default `"Sent."`.
- `errorMessage` (`string`): Message shown after an error. Default `"That did not send. Try again."`.
- `native` (`boolean`): Submit as a normal page request: the server answers with a page or a redirect, so the messages above are not used. The browser does not fill in the fields from what it remembers. Default `false`.
- `problem` (`string`): Mistake to show above the fields after a native submission. A script shows one later by dispatching a `problem` CustomEvent on the form, with the text as its `detail`.
- `username` (`string` or `null`): Username or email of the account a password field of the form belongs to, written as a hidden field before the fields, so a password manager saves or fills the password for that account.
- `submitWhenValid` (`boolean`): Keep the submit button off until every required field is filled or ticked. Default `false`.

**Attributes**

Any other attribute of `<form>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: Form](/forma/components/form/form/)

## HiddenForm {#hiddenform}

**Component** · `src/components/form/HiddenForm.astro`

```ts
import HiddenForm from "@tangerina-io/forma/components/form/HiddenForm.astro";

interface Props {
  render?: boolean;
  id: string;
  owner: string;
}
```

A form with no fields of its own, posted by a button elsewhere on the page.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `id` (`string`): Form id, which the submit button that posts it names in its `form` attribute.
- `owner` (`string`): Name of the Form that holds that button, whose buttons turn off while this one posts.

**Attributes**

Any other attribute of `<form>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the default slot.

**See also** [Guide: HiddenForm](/forma/components/form/hidden-form/)

## Input {#input}

**Component** · `src/components/form/Input.astro`

```ts
import Input from "@tangerina-io/forma/components/form/Input.astro";

interface Props {
  render?: boolean;
  label?: string;
  value?: string;
  variant?:
    | "text"
    | "first-name"
    | "last-name"
    | "email"
    | "phone"
    | "date"
    | "zip-code"
    | "number"
    | "search"
    | "password"
    | "url";
  highlighted?: boolean;
  name?: string;
  placeholder?: string;
  required?: boolean;
  labelHidden?: boolean;
  help?: string;
  showWhen?: string;
  followField?: string;
}
```

A one-line field set up for its kind of value, such as text, email, password or search.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label. Defaults to the variant name.
- `value` (`string`): Initial value.
- `variant` (`"text"`, `"first-name"`, `"last-name"`, `"email"`, `"phone"`, `"date"`, `"zip-code"`, `"number"`, `"search"`, `"password"` or `"url"`): Input type and autofill preset. Default `"text"`.
- `highlighted` (`boolean`): Draw the field as a gray box without a border, for a field that leads its page, such as a search. Default `false`.
- `name` (`string`): Submitted name. Defaults to the label slug.
- `placeholder` (`string`): Empty-field hint. Defaults to the variant name.
- `required` (`boolean`): Require the field and mark its label. Default `false`.
- `labelHidden` (`boolean`): Visually hide the label. Default `false`.
- `help` (`string`): Hint shown under the field.
- `showWhen` (`string`): Show the field only while the form's control `name` has `value`, written `name=value`.
- `followField` (`string`): Fill the field with a slug of the form's control of this name as it is typed, accents dropped and cut to the field's `maxlength`, until someone types a value of their own; emptied, it follows again.

**Attributes**

Any other attribute of `<input>` passes on to the element the component draws, and `class` takes utility classes.

**Slots**

It takes the `label-end` slot.

**See also** [Guide: Input](/forma/components/form/input/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field) · [Styles: Highlighted field](/forma/api-references/styles/fields/#highlighted-field)

## InputList {#inputlist}

**Component** · `src/components/form/InputList.astro`

```ts
import InputList from "@tangerina-io/forma/components/form/InputList.astro";

interface Props {
  render?: boolean;
  label?: string;
  values?: readonly string[];
  item?: string;
  name?: string;
  placeholder?: string;
  type?: "text" | "url" | "email";
  maxLength?: number;
  maxFields?: number;
  required?: boolean;
  help?: string;
}
```

A list of one-line fields that grows and shrinks with Add and Delete.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label.
- `values` (`readonly string[]`): Initial values, one field each. Default `[]`.
- `item` (`string`): One value in a sentence, such as `redirect URI`: it words the Add and Delete buttons and each field's accessible label.
- `name` (`string`): Submitted name, sent once per field. Defaults to the label slug.
- `placeholder` (`string`): Empty-field hint.
- `type` (`"text"`, `"url"` or `"email"`): Kind of value each field takes; the on-screen keyboard follows it. Defaults to `text`. Default `"text"`.
- `maxLength` (`number`): Longest value a field takes. Defaults to the field limit of `url` or `email`, and to none for `text`. A whole number, at least `1`. Default: worked out from `type`.
- `maxFields` (`number`): Maximum fields. Defaults to `10`. A whole number, at least `1`. Default `10`.
- `required` (`boolean`): Require at least one value and mark the label. Default `false`.
- `help` (`string`): Hint shown under the field.

**Attributes**

Any other attribute of `<input>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: InputList](/forma/components/form/input-list/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)

## PictureField {#picturefield}

**Component** · `src/components/form/PictureField.astro`

```ts
import PictureField from "@tangerina-io/forma/components/form/PictureField.astro";

interface Props {
  render?: boolean;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  problem?: string;
  label?: string;
  help?: string;
  submitText?: string;
  cancelHref?: string;
  removeHref?: string;
  removeLabel?: string;
  removeText?: string;
  fieldName?: string;
  types?: string[];
  outputSide?: number;
  outputTypes?: string[];
}
```

A field that picks, crops and sends an account's picture.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `name` (`string` or `null`): Name of the account.
- `email` (`string` or `null`): Email of the account, whose first letter stands in for an empty name. Required.
- `image` (`string` or `null`): Address of the account's current picture; omit when it has none.
- `problem` (`string`): Mistake to show above the field after a submission.
- `label` (`string`): Field label. Default `"Picture"`.
- `help` (`string`): Hint shown under the field, such as the types and the largest size the server takes.
- `submitText` (`string`): Text of the submit button. Default `"Save picture"`.
- `cancelHref` (`string`): Page the Cancel button opens; omit to show no Cancel button.
- `removeHref` (`string`): Page that removes the current picture, which its dialog posts to; omit to show no Remove button.
- `removeLabel` (`string`): Text of the Remove button, and the question its dialog asks. Default `"Remove picture"`.
- `removeText` (`string`): Faded text in the Remove dialog, saying what removing does. Plain text.
- `fieldName` (`string`): Submitted name of the file field, also its id and the start of the other parts' ids, so two on one page need different names. Default `"picture"`.
- `types` (`string[]`): Types of picture the field takes, which the browser reads to show the editor. Any other file goes as chosen. Default `["image/png", "image/jpeg", "image/webp"]`.
- `outputSide` (`number`): Side of the square picture sent, in pixels. A whole number, at least `1`. Default `512`.
- `outputTypes` (`string[]`): Types to send the square picture in, best first; a browser that can save none of them sends the file as chosen. Default `["image/webp", "image/png"]`.

**Attributes**

Any other attribute of `<div>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: PictureField](/forma/components/form/picture-field/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)

## Range {#range}

**Component** · `src/components/form/Range.astro`

```ts
import Range from "@tangerina-io/forma/components/form/Range.astro";

interface Props {
  render?: boolean;
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  name?: string;
  required?: boolean;
  labelHidden?: boolean;
  valueHidden?: boolean;
}
```

A slider that picks a number between two bounds.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label.
- `value` (`number`): Initial value. Defaults to the midpoint. A whole number, at least `0` and at most `100`.
- `min` (`number`): Minimum value. Defaults to `0`. A whole number. Default `0`.
- `max` (`number`): Maximum value. Defaults to `100`. A whole number. Default `100`.
- `step` (`number`): Value interval. Defaults to `1`. A whole number, at least `1`. Default `1`.
- `unit` (`string`): Unit shown after the value.
- `name` (`string`): Submitted name. Defaults to the label slug.
- `required` (`boolean`): Require the field and mark its label. Default `false`.
- `labelHidden` (`boolean`): Visually hide the label. Default `false`.
- `valueHidden` (`boolean`): Leave out the value shown under the slider. Default `false`.

**Attributes**

Any other attribute of `<input>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Range](/forma/components/form/range/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)

## Select {#select}

**Component** · `src/components/form/Select.astro`

```ts
import Select from "@tangerina-io/forma/components/form/Select.astro";

interface Props {
  render?: boolean;
  label?: string;
  value?: string;
  variant?: "list" | "month" | "day" | "state" | "year";
  options?: SelectOption[];
  from?: number;
  to?: number;
  name?: string;
  placeholder?: string;
  required?: boolean;
  labelHidden?: boolean;
}
```

A field that picks one value from a list.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label. Defaults to the variant name.
- `value` (`string`): Initially selected value.
- `variant` (`"list"`, `"month"`, `"day"`, `"state"` or `"year"`): Option source. Default `"list"`.
- `options` (`SelectOption[]`): Options to show. Strings double as labels. Only with `variant` `"list"`.
- `from` (`number`): First year. Defaults to 100 years before `to`. Only with `variant` `"year"`. A whole number.
- `to` (`number`): Last year. Defaults to the build year. Only with `variant` `"year"`. A whole number.
- `name` (`string`): Submitted name. Defaults to the label slug.
- `placeholder` (`string`): Prompt shown before selection. Defaults to the variant prompt.
- `required` (`boolean`): Require the field and mark its label. Default `false`.
- `labelHidden` (`boolean`): Visually hide the label. Default `false`.

**Attributes**

Any other attribute of `<select>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Select](/forma/components/form/select/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)

## Textarea {#textarea}

**Component** · `src/components/form/Textarea.astro`

```ts
import Textarea from "@tangerina-io/forma/components/form/Textarea.astro";

interface Props {
  render?: boolean;
  label?: string;
  value?: string;
  name?: string;
  placeholder?: string;
  minLines?: number;
  maxLines?: number;
  required?: boolean;
  help?: string;
}
```

A field of several lines that grows with its text.

**Properties**

- `render` (`boolean`): Set to `false` to omit the component. Default `true`.
- `label` (`string`): Field label.
- `value` (`string`): Initial value.
- `name` (`string`): Submitted name. Defaults to the label slug.
- `placeholder` (`string`): Empty-field hint.
- `minLines` (`number`): Minimum visible lines. Defaults to `3`. A whole number, at least `1`. Default `3`.
- `maxLines` (`number`): Maximum visible lines. Defaults to `12`. A whole number, at least `1`. Default `12`.
- `required` (`boolean`): Require the field and mark its label. Default `false`.
- `help` (`string`): Hint shown under the field.

**Attributes**

Any other attribute of `<textarea>` passes on to the element the component draws, and `class` takes utility classes.

**See also** [Guide: Textarea](/forma/components/form/textarea/) · [Styles: Form field](/forma/api-references/styles/fields/#form-field)
