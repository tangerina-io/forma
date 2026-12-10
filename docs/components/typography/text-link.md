---
title: TextLink
description: An underlined link, in a sentence or on its own.
order: 6
source: src/components/typography/TextLink.astro
---

```ts
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
```

## Examples

### In a sentence

An underlined link in the link color, the theme's text color, even inside faded text. It does not change under the
pointer: the underline already marks it. A link to another domain or an email address shows an arrow after its words.

<!-- live-example: components/typography/text-link/default -->

```astro
---
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-4">
  <Paragraph>
    Read the <TextLink href="/get-started">guide</TextLink> or the
    <TextLink href="https://help.tangerina.io">documentation</TextLink>.
  </Paragraph>
  <Paragraph>
    Write to <TextLink href="mailto:support@tangerina.io">support</TextLink>.
  </Paragraph>
</div>
```

### On its own

A link set alone, words only, is a text link too, such as Forgot your password? under a form.

<!-- live-example: components/typography/text-link/alone -->

```astro
---
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<div class="flex-vertical-nowrap align-items-start gap-4">
  <TextLink href="/get-started">Forgot your password?</TextLink>
  <TextLink href="/get-started">Back to sign in</TextLink>
</div>
```

### As a button

With `element="button"`, a button looks like a link, for an action inside a sentence. Its `type` defaults to `submit`,
so set `type="button"` outside a form's sending.

<!-- live-example: components/typography/text-link/button -->

```astro
---
import Paragraph from "@tangerina-io/forma/components/typography/Paragraph.astro";
import TextLink from "@tangerina-io/forma/components/typography/TextLink.astro";
---

<Paragraph>
  No code yet?
  <TextLink element="button" type="button">Send it again</TextLink>
</Paragraph>
```

## Guidelines

- Use a text link for every link you write, in a sentence or on its own. One of the place's actions, such as a call to
  action or Cancel beside a form's Save, is a `Button` with `element="link"`. A link led by an icon is a `Button` with
  `element="link"` and `variant="link"`. [Links](/forma/foundations/links/) says which kind of link to use.
- Never fade a text link or take its underline away. Faded words read as plain text, and a phone has no hover to tell
  them apart; only a navigation part draws a faded link.
- Write words that say where the link goes: "Read the guide", never "Click here".
- A link opens a page; a press that changes something on the page is a button, even when it looks like a link.

## Behavior and accessibility

- The arrow is drawn from the address, against the site's own domain, and hidden from screen readers.
- The words are trimmed, so a label written on a line of its own leaves no gap before the arrow.

View the properties of `TextLink` in the [Components API Reference](/forma/api-references/components/typography/#textlink).
