/** The event a `ChatComposer` sends when files are chosen or dropped on it, with a `ComposerFiles` as its detail. */
export const COMPOSER_FILES_EVENT = "chat-composer-files";

/** What a `ChatComposer` was given in one choice or drop. */
export interface ComposerFiles {
  /** The files, in the order given. */
  files: File[];
  /** Names of dropped folders, which have no bytes to send, so the site can say they were not added. */
  folders: string[];
}

/**
 * Grows a composer's text with its lines, up to the height its CSS allows, past which it scrolls. Past one line, the
 * text takes the whole width and the buttons move to a row under it. Whether it is past one line is measured in the
 * one-row layout every time, since the wider text of the two rows could fit one line again and flip back and forth.
 * The composer runs it as the text is typed; a script that sets the text itself runs it after.
 */
export function fitComposer(composer: HTMLElement): void {
  const input = composer.querySelector<HTMLTextAreaElement>(
    ".chat-composer_input",
  );
  if (!input) return;
  composer.removeAttribute("data-lines");
  input.style.height = "auto";
  const lines = input.scrollHeight > input.clientHeight;
  composer.toggleAttribute("data-lines", lines);
  input.style.height = `${input.scrollHeight}px`;
}

/**
 * Marks a composer as waiting on an answer, or not: send turns into stop, named by the composer's stop label, and Enter
 * no longer sends.
 */
export function markAnswering(composer: HTMLElement, answering: boolean): void {
  composer.toggleAttribute("data-answering", answering);
  const send = composer.querySelector<HTMLButtonElement>(".chat-composer_send");
  if (send)
    send.ariaLabel =
      (answering ? send.dataset.stopLabel : send.dataset.sendLabel) ?? null;
}
