---
title: ButtonWrapper
description: A row of buttons that wraps on narrow screens.
order: 1
source: src/components/wrapper/ButtonWrapper.astro
---

```ts
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
```

## Examples

### After text

A row of buttons that wraps on a narrow screen. Its default top margin sets it apart from the text above; `marginTop`
changes it, and `"0"` drops it for a row that stands alone.

<!-- live-example: components/wrapper/button-wrapper/default -->

```astro
---
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<ContentWrapper>
  <Heading variant="h4" anchor={false}>Get Deformable</Heading>
  <Paragraph maxWidth={44}>
    Every feature is free up to 2,500 tetrahedrons per scene.
  </Paragraph>
  <ButtonWrapper>
    <Button element="link" href="/get-started">Download</Button>
    <Button element="link" href="/components" emphasis="secondary">
      View pricing
    </Button>
  </ButtonWrapper>
</ContentWrapper>
```

### Centered

The row follows the alignment of the `ContentWrapper` around it, so a `centered` block centers its buttons too.

<!-- live-example: components/wrapper/button-wrapper/centered -->

```astro
---
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<ContentWrapper centered>
  <Heading variant="h4" anchor={false}>Ready to break things?</Heading>
  <ButtonWrapper marginTop="4">
    <Button element="link" href="/get-started">Get started</Button>
    <Button element="link" href="/components" emphasis="secondary">
      View components
    </Button>
  </ButtonWrapper>
</ContentWrapper>
```

## Behavior

- Nothing renders when the slot is empty.

## Guidelines

- Put every row of buttons in a `ButtonWrapper`, primary first.
- Use `marginTop` rather than a margin utility, so every row keeps the same space from the text above.

View the properties of `ButtonWrapper` in the [Components API Reference](/forma/api-references/components/wrapper/#buttonwrapper).
