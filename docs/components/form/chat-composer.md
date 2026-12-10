---
title: ChatComposer
description: The box a message is written in, with its attachments and Send button.
order: 1
source: src/components/form/ChatComposer.astro
---

```ts
import ChatComposer from "@tangerina-io/forma/components/form/ChatComposer.astro";
```

## Examples

### Sending and stopping

The send button starts off: the site's script turns it on once there is something to send. While an answer comes,
`markAnswering` from `utils/chat-composer.ts` turns it into a stop button. Write a line and press Enter.

<!-- live-example: components/form/chat-composer/send -->

```astro
---
import ChatComposer from "@tangerina-io/forma/components/form/ChatComposer.astro";
---

<form name="ask">
  <ChatComposer maxLength={2000} />
</form>

<script>
  import {
    fitComposer,
    markAnswering,
  } from "@tangerina-io/forma/utils/chat-composer.ts";

  const form = document.forms.namedItem("ask");
  const composer = form?.querySelector<HTMLElement>(".chat-composer_wrap");
  const input = composer?.querySelector("textarea");
  const send = composer?.querySelector<HTMLButtonElement>(
    ".chat-composer_send",
  );

  if (form && composer && input && send) {
    let answer: ReturnType<typeof setTimeout> | undefined;
    // Only the site knows what counts as something to send: here, text
    // that is not blank. While an answer comes, the button stops it.
    const ready = () => {
      if (!composer.hasAttribute("data-answering"))
        send.disabled = input.value.trim() === "";
    };
    const settle = () => {
      clearTimeout(answer);
      markAnswering(composer, false);
      ready();
    };

    input.addEventListener("input", ready);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (composer.hasAttribute("data-answering")) return settle();
      input.value = "";
      fitComposer(composer);
      markAnswering(composer, true);
      // A wait stands in for the answer a site streams from its server.
      answer = setTimeout(settle, 3000);
    });
  }
</script>
```

### With attachments

With `attach`, a button adds files, and files dropped on the field come in too. The composer hands them to the site's
script in a `COMPOSER_FILES_EVENT`, and the script lists them as `fileChip`s from `utils/file-list.ts`.

<!-- live-example: components/form/chat-composer/attach -->

```astro
---
import ChatComposer from "@tangerina-io/forma/components/form/ChatComposer.astro";
---

<form name="ask-with-files">
  <ChatComposer
    name="question"
    label="Ask about your scene"
    maxLength={2000}
    attach
  />
</form>

<script>
  import {
    COMPOSER_FILES_EVENT,
    fitComposer,
    type ComposerFiles,
  } from "@tangerina-io/forma/utils/chat-composer.ts";
  import { fileChip } from "@tangerina-io/forma/utils/file-list.ts";

  const form = document.forms.namedItem("ask-with-files");
  const composer = form?.querySelector<HTMLElement>(".chat-composer_wrap");
  const input = composer?.querySelector("textarea");
  const list = composer?.querySelector<HTMLUListElement>(
    ".chat-composer_files",
  );
  const send = composer?.querySelector<HTMLButtonElement>(
    ".chat-composer_send",
  );

  if (form && composer && input && list && send) {
    const files: File[] = [];
    const update = () => {
      list.replaceChildren(
        ...files.map((file) =>
          fileChip(file.name, {
            label: `Remove ${file.name}`,
            onRemove: () => {
              files.splice(files.indexOf(file), 1);
              update();
              input.focus();
            },
          }),
        ),
      );
      list.hidden = files.length === 0;
      send.disabled = input.value.trim() === "" && files.length === 0;
      fitComposer(composer);
    };

    composer.addEventListener(COMPOSER_FILES_EVENT, (event) => {
      files.push(...(event as CustomEvent<ComposerFiles>).detail.files);
      update();
    });
    input.addEventListener("input", update);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      files.length = 0;
      input.value = "";
      update();
    });
  }
</script>
```

## Guidelines

- Use the composer for a conversation, where each message is sent on its own and the page answers.
- For a message sent once with a form, such as a support case, use a `Textarea` and a `FileField`.
- Put it in a form: Enter sends it. The site's script decides what counts as something to send and keeps the files.
- Write `label` as the question it asks, such as "Ask a question": it is the placeholder and the accessible label.

## Behavior and accessibility

- Enter sends and Shift+Enter starts a new line. On a touch screen Enter starts a new line and the button sends. Enter
  that ends a word being composed, as in Japanese, only ends the word.
- One line sits between the attach and send buttons. Past one line, the text takes the whole width and the buttons move
  to a row under it; past five lines the text scrolls.
- Enter never stops an answer; only the stop button does, named by `stopLabel`.
- With `attach`, a file let go beside the field is caught, so the browser does not open it in place of the page and lose
  what was written. A dropped folder comes as a name in `folders`, since it has no bytes to send.

View the properties of `ChatComposer` in the [Components API Reference](/forma/api-references/components/form/#chatcomposer).
