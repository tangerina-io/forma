---
title: Notice
description: A banner that tells the reader of a state, news, a risk or a failure.
order: 9
source: src/components/content/Notice.astro
---

```ts
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
```

## Examples

### Tones

The `tone` says what the reader must do. `note` is gray, for a state that stays, often one someone chose. `info` is
blue, for news of what just happened. `warning` is yellow, for a risk to act on before it goes wrong. `error` is red,
for something that failed.

<!-- live-example: components/content/notice/tones -->

```astro
---
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-3">
  <Notice tone="note">This license was archived.</Notice>
  <Notice tone="info">The device was removed.</Notice>
  <Notice tone="warning">
    Your card expires this month. Change it before the next payment.
  </Notice>
  <Notice tone="error">The payment failed. Try again.</Notice>
</div>
```

### Above a form

The `main` variant sets the notice in the main text size, on an action page above its form. The `small` default fits the
header of an overview page.

<!-- live-example: components/content/notice/main -->

```astro
---
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <Notice variant="main" tone="warning">
    The device signs out at once, and a scene it is baking stops.
  </Notice>
  <ButtonWrapper marginTop="0">
    <Button emphasis="danger">Remove device</Button>
  </ButtonWrapper>
</div>
```

### Filled by a script

With `keepEmpty`, the box is drawn with no content, for a script that fills it later. Here it starts hidden and shows
once the button is pressed.

<!-- live-example: components/content/notice/script -->

```astro
---
import Notice from "@tangerina-io/forma/components/content/Notice.astro";
import Button from "@tangerina-io/forma/components/interactive/Button.astro";
import ButtonWrapper from "@tangerina-io/forma/components/wrapper/ButtonWrapper.astro";
---

<div class="flex-vertical-nowrap align-items-stretch gap-5">
  <ButtonWrapper marginTop="0">
    <Button emphasis="secondary" id="send-test-email">Send a test email</Button>
  </ButtonWrapper>
  <Notice tone="info" id="test-email-notice" keepEmpty hidden />
</div>

<script>
  const notice = document.getElementById("test-email-notice");
  document.getElementById("send-test-email")?.addEventListener("click", () => {
    if (!notice) return;
    notice.textContent = "We sent a test email to ada@example.com.";
    notice.hidden = false;
  });
</script>
```

## Guidelines

- Never draw a box of your own for a message: use a `Notice`.
- Pick the tone by what the reader must do, not by how the news feels. An archived license is a `note`, not a `warning`.
- Write one or two plain sentences: what happened, then what to do.

## Accessibility

- The role follows the tone: `error` is an `alert`, read out at once; `info` is a `status`, read out when the reader
  pauses; `note` and `warning` are a `note`. A `role` of your own wins.
- Color is never the only sign: the words say what kind of news it is.

View the properties of `Notice` in the [Components API Reference](/forma/api-references/components/content/#notice).
