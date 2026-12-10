---
title: Fields
description: The classes of a form field, a highlighted field and the chips a reader puts in.
order: 2
source: src/styles/patterns.css
---

`Input`, `Select` and `Textarea` draw these classes. Put them on plain HTML only for a field no component fits.

## Examples

### Form field

`field` stacks a `field-label` over a `field-control`, a gray fill in a thin border. The fill lightens under the
pointer, and the border takes the text's color on focus. `aria-invalid="true"` turns the border red.

<!-- live-example: patterns/fields/field-control -->

```astro
<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <div class="field">
    <label class="field-label" for="pattern-studio">Studio name</label>
    <input
      class="field-control text-style-main"
      id="pattern-studio"
      placeholder="Studio name"
      maxlength="80"
    />
  </div>
  <div class="field">
    <label class="field-label" for="pattern-seats">Seats</label>
    <select class="field-control text-style-main" id="pattern-seats">
      <option>One seat</option>
      <option>Five seats</option>
    </select>
  </div>
  <div class="field">
    <label class="field-label" for="pattern-invalid">Email</label>
    <input
      class="field-control text-style-main"
      id="pattern-invalid"
      type="email"
      value="ada@"
      aria-invalid="true"
      maxlength="254"
    />
  </div>
</div>
```

### Highlighted field

`field-box` holds a bare `field-box-input` and its icons in a gray box with no border, for a field that leads its
page.

<!-- live-example: patterns/fields/field-box -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import search from "@tangerina-io/forma/assets/icons/search.svg";
---

<div class="field-box">
  <Icon src={search} variant="small" />
  <input
    class="field-box-input"
    type="search"
    aria-label="Search the documentation"
    placeholder="Search the documentation"
    maxlength="200"
  />
</div>
```

### Chips

`input-chip` is a value the reader put in, such as a file to send. A `field-icon-button` at its end removes it.

<!-- live-example: patterns/fields/input-chip -->

```astro
---
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import close from "@tangerina-io/forma/assets/icons/close.svg";
import file from "@tangerina-io/forma/assets/icons/file.svg";
---

<div class="flex-horizontal-wrap gap-2">
  <span class="input-chip text-style-small">Deformable 0.9</span>
  <span class="input-chip text-style-small">
    <Icon src={file} variant="small" />
    scene.blend
    <button
      class="field-icon-button"
      type="button"
      aria-label="Remove scene.blend"
    >
      <Icon src={close} variant="small" />
    </button>
  </span>
</div>
```
