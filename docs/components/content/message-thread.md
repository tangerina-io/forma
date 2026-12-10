---
title: MessageThread
description: A conversation, as signed cards or as chat bubbles.
order: 7
source: src/components/content/MessageThread.astro
---

```ts
import MessageThread from "@tangerina-io/forma/components/content/MessageThread.astro";
```

## Examples

### Signed cards

The `default` variant signs each message as a card: the writer's avatar, name, an optional `badge`, the date and time,
the text with its line breaks, and its attachments as a `FileList`. The viewer's own messages, marked `mine`, are
filled. A message with neither text nor attachments shows `emptyText`.

<!-- render: _examples/message-thread/cards.astro -->

<!-- code: _examples/message-thread/cards.astro -->

### Chat

With `variant="chat"`, the viewer's messages are bubbles at the end of the line, with their files as chips over them,
and the other side's are plain text, as in an assistant's answers.

<!-- render: _examples/message-thread/chat.astro -->

<!-- code: _examples/message-thread/chat.astro -->

## Guidelines

- Use the cards for a conversation between people that lasts days, such as a support case, and the chat for a quick
  exchange, such as questions to an assistant.
- List messages oldest first. Set `headingTag` to the level under the section's heading, since each writer's name is a
  heading.
- A chat that grows as the reader types starts empty and fills with `messageItem` and `messageFiles` from
  `utils/message-thread.ts`.
- An action under a message, such as Copy or Retry, is a `button` with the `message-thread_action` class in the
  message's actions row, holding an `Icon`. A copy action holds two: the copy icon, then a check. While `copyText` from
  `utils/clipboard.ts` marks it copied, the check takes the copy icon's place.

## Accessibility

- The thread is an ordered list. Each card is an `article` whose writer is a heading, so a screen reader moves from
  message to message.
- A chat shows no names, so each message starts with its `author` for screen readers only. `filesLabel` names a
  message's files.
- Text is shown as typed and never read as markup. A long name or address wraps rather than widening the page.

View the properties of `MessageThread` in the [Components API Reference](/forma/api-references/components/content/#messagethread).
