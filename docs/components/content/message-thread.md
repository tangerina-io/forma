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

<!-- live-example: components/content/message-thread/cards -->

```astro
---
import MessageThread from "@tangerina-io/forma/components/content/MessageThread.astro";
import sampleImage from "../assets/sample.jpg";
---

<MessageThread
  headingTag="h4"
  messages={[
    {
      author: "Ada Lovelace",
      avatar: { name: "Ada Lovelace", email: "ada@example.com" },
      date: new Date("2026-11-27T14:05:00Z"),
      text: "The bake stops at frame 212 on the render node.\nThe log is attached.",
      mine: true,
      attachments: [
        { name: "render-node-04-bake.log", href: "/components", size: 48_213 },
      ],
    },
    {
      author: "Grace Hopper",
      badge: "Support",
      avatar: {
        name: "Grace Hopper",
        email: "grace@example.com",
        image: sampleImage.src,
      },
      date: new Date("2026-11-27T16:40:00Z"),
      text: "Thanks. The node runs out of memory at that frame. Lower the substeps to 6 and bake again.",
    },
    {
      author: "Tangerina Support",
      avatar: { email: "support@example.com", logo: true },
      date: new Date("2026-11-28T09:00:00Z"),
    },
  ]}
/>
```

### Chat

With `variant="chat"`, the viewer's messages are bubbles at the end of the line, with their files as chips over them,
and the other side's are plain text, as in an assistant's answers.

<!-- live-example: components/content/message-thread/chat -->

```astro
---
import MessageThread from "@tangerina-io/forma/components/content/MessageThread.astro";
---

<MessageThread
  variant="chat"
  messages={[
    {
      author: "Question",
      text: "Why does my object break too much?",
      mine: true,
      files: ["crack-frame-120.png"],
    },
    {
      author: "Answer",
      text: "Its toughness is too low for its tetrahedron size. Raise the toughness, or use larger tetrahedrons.",
    },
  ]}
/>
```

## Guidelines

- Use the cards for a conversation between people that lasts days, such as a support case, and the chat for a quick
  exchange, such as questions to an assistant.
- List messages oldest first. Set `headingTag` to the level under the section's heading, since each writer's name is a
  heading.
- A chat that grows as the reader types starts empty and fills with `messageItem` and `messageFiles` from
  `utils/message-thread.ts`.

## Accessibility

- The thread is an ordered list. Each card is an `article` whose writer is a heading, so a screen reader moves from
  message to message.
- A chat shows no names, so each message starts with its `author` for screen readers only. `filesLabel` names a
  message's files.
- Text is shown as typed and never read as markup. A long name or address wraps rather than widening the page.

View the properties of `MessageThread` in the [Components API Reference](/forma/api-references/components/content/#messagethread).
