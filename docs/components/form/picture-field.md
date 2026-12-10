---
title: PictureField
description: A field that picks, crops and sends an account's picture.
order: 9
source: src/components/form/PictureField.astro
---

```ts
import PictureField from "@tangerina-io/forma/components/form/PictureField.astro";
```

## Examples

### With a picture

The account's picture, with a pencil that opens the file chooser. A chosen picture opens in the frame, to move and zoom.
`removeHref` adds a Remove button, which asks first in a dialog; `cancelHref` adds Cancel.

<!-- live-example: components/form/picture-field/with-picture -->

```astro
---
import PictureField from "@tangerina-io/forma/components/form/PictureField.astro";
import sample from "../assets/sample.jpg";
---

<PictureField
  name="Ada Lovelace"
  email="ada@example.com"
  image={sample.src}
  help="A PNG, JPEG or WebP picture, up to 2 MB. It shows in a circle."
  cancelHref="/components"
  removeHref="/components/form/picture-field"
  removeText="Your initials show in place of your picture."
/>
```

### Initials

With no `image`, the frame shows the initials of the name, or the first letter of the email. `outputSide` sets the side
of the square sent, in pixels.

<!-- live-example: components/form/picture-field/initials -->

```astro
---
import PictureField from "@tangerina-io/forma/components/form/PictureField.astro";
---

<PictureField
  email="grace@example.com"
  label="Team picture"
  submitText="Save team picture"
  fieldName="team-picture"
  outputSide={256}
/>
```

## Guidelines

- Use it for a picture that shows in a circle, such as an account's or a team's. For other files, use `FileField`.
- Say the types and the largest size the server takes in `help`.
- It holds its own form, which posts to the page it is on. Put it on a page of its own, never inside another form.
- Give each field on one page its own `fieldName`, which also starts the ids of its parts.

## Behavior and accessibility

- The frame moves with a drag or the arrow keys, Shift for longer steps, and zooms with a pinch, the + and - keys or the
  slider under it. It names its keys to a screen reader.
- On Save, the square around the circle is drawn at `outputSide` pixels in the first of `outputTypes` the browser can
  save. A file the browser cannot read or draw goes as chosen, and the server says what is wrong with it.
- Save stays off until a picture is chosen. Its spinner shows until the next page.
- The component draws nothing without an `email`.

View the properties of `PictureField` in the [Components API Reference](/forma/api-references/components/form/#picturefield).
