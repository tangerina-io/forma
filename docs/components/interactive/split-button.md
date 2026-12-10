---
title: SplitButton
description: A button with a second one beside it that opens more choices.
order: 11
source: src/components/interactive/SplitButton.astro
---

```ts
import SplitButton from "@tangerina-io/forma/components/interactive/SplitButton.astro";
```

## Examples

### Share

The main button does the common thing; the arrow beside it opens the others. The `button` slot fills the main button,
here with an icon and words that say when the link is copied. `buttonAttrs` gives it the `data-` hook its script finds
it by.

<!-- live-example: components/interactive/split-button/share -->

```astro
---
import SplitButton from "@tangerina-io/forma/components/interactive/SplitButton.astro";
import Icon from "@tangerina-io/forma/components/media/Icon.astro";
import copy from "@tangerina-io/forma/assets/icons/copy.svg";
import mail from "@tangerina-io/forma/assets/icons/mail.svg";
import message from "@tangerina-io/forma/assets/icons/message-circle.svg";
---

<div class="flex-horizontal-nowrap justify-content-end">
  <SplitButton
    toggleLabel="More ways to share this page"
    buttonAttrs={{ "data-copy-link": "" }}
  >
    <Fragment slot="button">
      <Icon src={copy} variant="small" />
      <span data-copy-words>Copy link</span>
    </Fragment>
    <div class="menu-list">
      <a class="menu-item" href="/get-started">
        <span class="menu-item-mark"><Icon src={mail} variant="small" /></span>
        <span class="menu-item-title">Send by email</span>
        <span class="menu-item-text">Open a new message with the link</span>
      </a>
      <a class="menu-item" href="/get-started">
        <span class="menu-item-mark"
          ><Icon src={message} variant="small" /></span
        >
        <span class="menu-item-title">Ask about it</span>
        <span class="menu-item-text">Start a chat about this page</span>
      </a>
    </div>
  </SplitButton>
</div>

<script>
  import { copyLabel, copyText } from "@tangerina-io/forma/utils/clipboard.ts";

  for (const button of document.querySelectorAll("[data-copy-link]")) {
    const words = button.querySelector("[data-copy-words]");
    button.addEventListener("click", () => {
      void copyText(button, location.href, {
        show: (outcome) => {
          if (words) words.textContent = copyLabel(outcome, "Copy link");
        },
      });
    });
  }
</script>
```

### With a label

`label` writes the main button's words when they never change. The menu offers the other choices of the same kind.

<!-- live-example: components/interactive/split-button/label -->

```astro
---
import SplitButton from "@tangerina-io/forma/components/interactive/SplitButton.astro";
---

<div class="flex-horizontal-nowrap justify-content-end">
  <SplitButton label="Download for macOS" toggleLabel="Other systems">
    <div class="menu-list">
      <a class="menu-item" href="/get-started">
        <span class="menu-item-title">Download for Linux</span>
      </a>
      <a class="menu-item" href="/get-started">
        <span class="menu-item-title">Download for Windows</span>
      </a>
    </div>
  </SplitButton>
</div>
```

## Guidelines

- Use a split button when one action is far more common than its siblings, such as copying a link over the other ways to
  share it. When no choice leads, use a `Dropdown`.
- The menu holds choices of the main button's kind, never unrelated actions.

## Behavior

- The menu is a `Dropdown` of the `menu` variant, and behaves as one: Escape, a click outside and the arrow keys.
- A link in the menu closes it, so the page is as it was on coming back from a link opened in another tab.

## Accessibility

- The arrow has no words, so `toggleLabel` is its accessible name, and the split button draws nothing without it. Write
  what the menu offers: "More ways to share this page".

View the properties of `SplitButton` in the [Components API Reference](/forma/api-references/components/interactive/#splitbutton).
