---
title: "Fields"
description: "The classes of a form field, a highlighted field and the chips a reader puts in."
order: 8
source: "src/styles/patterns.css"
---

The field classes of `patterns.css`. The form components draw them. Put them on plain HTML only for a field no component fits.

**See also** [Guide: Fields](/forma/patterns/fields/)

## Form field {#form-field}

`field` stacks a `field-label` over a `field-control`, a gray fill in a thin border. `aria-invalid="true"` turns the border red. [`Input`](/forma/api-references/components/form/#input), [`Select`](/forma/api-references/components/form/#select), [`Textarea`](/forma/api-references/components/form/#textarea), [`InputList`](/forma/api-references/components/form/#inputlist), [`PictureField`](/forma/api-references/components/form/#picturefield), [`Range`](/forma/api-references/components/form/#range) and [`FileField`](/forma/api-references/components/form/#filefield) draw it.

**Classes**

| Class           | Description                                                                                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `field`         | A field: its label over its control.                                                                                                 |
| `field-label`   | The field's label.                                                                                                                   |
| `field-star`    | The mark of a required field, in the faded text color.                                                                               |
| `field-control` | The input, select or text area: a gray fill in a thin border, lighter under the pointer, with a border in the text's color on focus. |

## Highlighted field {#highlighted-field}

`field-box` holds a bare `field-box-input` and its icons in a gray box with no border, for a field that leads its page. [`Input`](/forma/api-references/components/form/#input), [`ChatComposer`](/forma/api-references/components/form/#chatcomposer) and [`SearchDialog`](/forma/api-references/components/interactive/#searchdialog) draw it.

**Classes**

| Class               | Description                                                                                                                                |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `field-box`         | The highlighted field: a gray box with no border that holds a bare input and its icons, for a field that leads its page, such as a search. |
| `field-box-input`   | The bare input inside a `field-box`.                                                                                                       |
| `field-icon-button` | A small icon button inside a field or a row, such as clear, show password or remove.                                                       |
| `field-clear`       | A clear button, shown only while the field before it holds text.                                                                           |

## Chips {#chips}

`input-chip` is a value the reader put in, such as a file to send. A `field-icon-button` at its end removes it. [`MessageThread`](/forma/api-references/components/content/#messagethread) and [`SearchDialog`](/forma/api-references/components/interactive/#searchdialog) draw it.

**Classes**

| Class        | Description                                                       |
| ------------ | ----------------------------------------------------------------- |
| `input-chip` | A value the reader put in, such as a file to send, as a gray tag. |
