---
title: Button
description: A button, or a link drawn as one, with words or a mark such as play, close or an arrow.
order: 3
source: src/components/interactive/Button.astro
---

```ts
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
```

## Examples

### Emphasis

One primary button per view, for the step most readers take next. The others are secondary. A danger button takes
something away for good.

<!-- live-example: components/interactive/button/emphasis -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<ButtonWrapper marginTop="0">
  <Button>Subscribe</Button>
  <Button emphasis="secondary">View pricing</Button>
  <Button emphasis="danger">Remove device</Button>
</ButtonWrapper>
```

### With an icon

An icon before the words. With `compact`, a phone shows the icon alone and a screen reader still reads the words.

<!-- live-example: components/interactive/button/icon -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import download from "@tangerina-io/forma/assets/icons/download.svg";
import copy from "@tangerina-io/forma/assets/icons/copy.svg";
---

<ButtonWrapper marginTop="0">
  <Button icon={download}>Download</Button>
  <Button icon={copy} emphasis="secondary" compact>Copy the key</Button>
</ButtonWrapper>
```

### Links

With `element="link"` the button is a link drawn as a box, for one of the place's actions that opens a page: a call to
action, or Cancel beside a form's Save as a `secondary` one. A link to another site shows an arrow. The `link` variant
is not a box but an underlined link, for a lone link led by an `icon`, such as View source under a page's lead. Like
every underlined link, it does not change under the pointer.

<!-- live-example: components/interactive/button/link -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import codeXml from "@tangerina-io/forma/assets/icons/code-xml.svg";
---

<ButtonWrapper marginTop="0">
  <Button element="link" href="/get-started">Get started</Button>
  <Button
    element="link"
    href="https://github.com/tangerina-io/forma"
    emphasis="secondary"
  >
    View on GitHub
  </Button>
  <Button
    element="link"
    href="https://github.com/tangerina-io/forma"
    variant="link"
    icon={codeXml}
  >
    View source
  </Button>
</ButtonWrapper>
```

### Marks

A round button with a mark in place of words, for media, steps and lists. Each has an accessible label of its own, which
`label` changes.

<!-- live-example: components/interactive/button/marks -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<ButtonWrapper marginTop="0">
  <Button variant="play" />
  <Button variant="play" pressed emphasis="secondary" />
  <Button variant="arrow" direction="back" emphasis="secondary" />
  <Button variant="arrow" emphasis="secondary" />
  <Button variant="chevron" direction="back" emphasis="secondary" />
  <Button variant="chevron" emphasis="secondary" />
  <Button variant="minus" emphasis="secondary" />
  <Button variant="plus" emphasis="secondary" />
  <Button variant="close" emphasis="secondary" />
  <Button variant="delete" emphasis="secondary" />
</ButtonWrapper>
```

### Busy and disabled

With `spinner`, `markBusy` from `utils/busy.ts` shows the spinner before the words while the page waits, and the words
never change. A disabled button fades whole.

<!-- live-example: components/interactive/button/states -->

```astro
---
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<ButtonWrapper marginTop="0">
  <Button type="submit" spinner aria-busy="true">Save</Button>
  <Button emphasis="secondary" disabled>Saving is off</Button>
</ButtonWrapper>
```

## Guidelines

- Write what the button does, as a verb: "Download", "Remove device". Write "Create", never "Make", and "View", never
  "See".
- A button that opens a page is a link. A button that changes something on the page, or sends a form, is a button.
- A box is for one of the place's actions. A lone link of words only, such as Forgot your password?, is a `TextLink`;
  one led by an icon is the `link` variant. [Links](/forma/foundations/links/) says which kind of link to use.
- Keep the primary button for one action per view. Two primary buttons side by side leave the reader to guess.

View the properties of `Button` in the [Components API Reference](/forma/api-references/components/interactive/#button).
