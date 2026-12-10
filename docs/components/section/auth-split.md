---
title: AuthSplit
description: "The sign-in page's layout: the form beside a picture."
order: 1
source: src/components/section/AuthSplit.astro
---

```ts
import AuthSplit from "@tangerina-io/forma/components/section/AuthSplit.astro";
```

## Examples

### Sign-in page

The default slot holds the form and what goes with it, centered in its column, with the logo over it and the `legal` row
under it. From 64rem a panel beside the form holds the `art` slot and the logo moves into its corner; narrower, the
panel goes and the form fills the page.

<!-- live-frame: components/section/auth-split/sign-in height=46 layoutWidth=64 narrowHeight=48 -->

```astro
---
import AuthSplit from "@tangerina-io/forma/components/section/AuthSplit.astro";
import ContentWrapper from "@tangerina-io/forma/components/wrapper/ContentWrapper.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
import Heading from "@tangerina-io/forma/components/typography/Heading.astro";
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
import Form from "@tangerina-io/forma/components/form/Form.astro";
import Input from "@tangerina-io/forma/components/form/Input.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
---

<main id="main">
  <AuthSplit
    siteName="Tangerina Account"
    suffix="Account"
    legal={[
      {
        label: "Privacy Policy",
        href: "https://tangerina.io/legal/privacy-policy",
      },
      {
        label: "Terms of Use",
        href: "https://tangerina.io/legal/terms-of-use",
      },
    ]}
  >
    <ContentWrapper>
      <Heading tag="h1" variant="h4">Sign in</Heading>
      <Paragraph>
        New user? <TextLink href="/get-started">Create an account</TextLink>
      </Paragraph>
    </ContentWrapper>
    <Form name="sign-in" native>
      <Input variant="email" name="email" />
      <Input variant="password" name="password" />
      <ButtonWrapper>
        <Button type="submit">Sign in</Button>
      </ButtonWrapper>
    </Form>
  </AuthSplit>
</main>
```

## Accessibility and behavior

- The panel comes after the form in the page, though it shows on the left, so the keyboard and screen readers reach the
  form first.
- The panel stays in view while a long form scrolls. It clips the art and is a size container, so the art can size
  itself to the window's height with `cqh`.
- Nothing renders without `siteName`, or with an empty default slot.

## Guidelines

- Use it for the pages around signing in: sign in, create an account, reset a password. A page of the signed-in site
  uses `Nav` and `Footer` instead.
- Keep the form short, and one primary button under it.

View the properties of `AuthSplit` in the [Components API Reference](/forma/api-references/components/section/#authsplit).
