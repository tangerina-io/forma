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

<!-- render: _examples/chat-composer/send.astro -->

<!-- code: _examples/chat-composer/send.astro -->

### With attachments

With `attach`, a button adds files, and files dropped on the field come in too. The composer hands them to the site's
script in a `COMPOSER_FILES_EVENT`, and the script lists them as `fileChip`s from `utils/file-list.ts`.

<!-- render: _examples/chat-composer/attach.astro -->

<!-- code: _examples/chat-composer/attach.astro -->

## Guidelines

- Use the composer for a conversation, where each message is sent on its own and the page answers.
- For a message sent once with a form, such as a support case, use a `Textarea` and a `FileField`.
- Put it in a form: Enter sends it.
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
