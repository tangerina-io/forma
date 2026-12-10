import type { FileItem } from "./file-list.ts";

/** Who wrote a message, as an `Avatar` shows them. */
export interface MessageAvatar {
  /** Name of the writer. Either it or `email` is needed. */
  name?: string | null;
  /** Email of the writer, whose first letter stands in for an empty name. */
  email?: string | null;
  /** Address of the writer's picture; omit to show their initials. */
  image?: string | null;
  /** Shows the Tangerina mark in place of a picture or initials, such as for the company itself. */
  logo?: boolean;
}

/** One message of a `MessageThread`'s `default` variant: a signed card. */
export interface ThreadMessage {
  /** The writer's name, the card's heading. */
  author: string;
  /** A short tag after the name, such as the writer's team. */
  badge?: string;
  /** The writer's avatar beside the name. Omit to show none. */
  avatar?: MessageAvatar;
  /** When it was written, shown under the name. */
  date: Date;
  /** The message as typed; its line breaks are kept. */
  text?: string;
  /** Whether the viewer wrote it, which draws it as a filled card. */
  mine?: boolean;
  /** Files sent with it, listed under the text. */
  attachments?: FileItem[];
}

/** One message of a `MessageThread`'s `chat` variant: a bubble for the viewer's own, plain text for the other side. */
export interface ChatMessage {
  /** Who speaks, read out before the message, as the bubbles only show it. */
  author: string;
  /** The message as typed; its line breaks are kept. */
  text?: string;
  /** Whether the viewer wrote it, which draws it as a bubble at the end of the line. */
  mine?: boolean;
  /** Names of the files sent with it, as chips over the text. */
  files?: string[];
}

/**
 * Builds one message of a `MessageThread`'s `chat` variant, for a thread a script fills: the item, the body that holds
 * its text, and the row of actions under it. Its files go before `body`, and anything else under the text before
 * `actions`.
 */
export function messageItem({ author, mine = false }: ChatMessage) {
  const item = document.createElement("li");
  item.className = mine ? "message-thread_item is-mine" : "message-thread_item";
  const speaker = document.createElement("span");
  speaker.className = "sr-only";
  speaker.textContent = `${author}: `;
  const body = document.createElement("div");
  body.className = "message-thread_body";
  const actions = document.createElement("div");
  actions.className = "message-thread_actions";
  item.appendChild(speaker);
  item.appendChild(body);
  item.appendChild(actions);
  return { item, body, actions };
}

/** Builds the row of file chips a `chat` message carries over its text. Fill it with `fileChip`. */
export function messageFiles(label: string) {
  const list = document.createElement("ul");
  list.className = "message-thread_files";
  list.ariaLabel = label;
  return list;
}
