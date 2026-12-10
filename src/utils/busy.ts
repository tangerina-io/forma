import { opensInPlace } from "./events.ts";

/**
 * Marks a button or link busy, or no longer busy: a busy control (`aria-busy="true"`) shows its spinner before its
 * label and stays solid while the other controls it turned off fade. The label itself never changes, so the control
 * names what it does all along. Nothing happens for a missing control.
 */
export function markBusy(
  control: Element | null | undefined,
  busy: boolean,
): void {
  if (!control) return;
  if (busy) control.setAttribute("aria-busy", "true");
  else control.removeAttribute("aria-busy");
}

/**
 * Keeps a table's row forms from sending twice: the button that submits a row shows its spinner until the next page,
 * and every row button `selector` names turns off. They turn off only once the submission has read them, since a
 * turned-off button would not send the row it names. A page the browser brings back from its history gets them back.
 */
export function busyRowSubmits(table: Element, selector: string): void {
  const buttons = () => table.querySelectorAll<HTMLButtonElement>(selector);
  table.addEventListener("submit", (event) => {
    markBusy((event as SubmitEvent).submitter, true);
    setTimeout(() => {
      for (const button of buttons()) button.disabled = true;
    });
  });
  window.addEventListener("pageshow", () => {
    for (const button of buttons()) {
      button.disabled = false;
      markBusy(button, false);
    }
  });
}

/**
 * Shows a spinner on a download link `selector` names inside `root`, for `milliseconds` after its click: a download
 * leaves the page as it is and never says when it started, so the spinner lasts about as long as the server takes to
 * answer, and a click meanwhile starts no second download. A click with a key held opens the link elsewhere and waits
 * on nothing. A page the browser brings back from its history gets the links back.
 */
export function busyDownloadLinks(
  root: Element,
  selector: string,
  milliseconds = 4_000,
): void {
  root.addEventListener("click", (event) => {
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>(selector)
        : null;
    if (!link || event.defaultPrevented || !opensInPlace(event as MouseEvent))
      return;
    if (link.getAttribute("aria-busy") === "true") {
      event.preventDefault();
      return;
    }
    markBusy(link, true);
    setTimeout(() => markBusy(link, false), milliseconds);
  });
  window.addEventListener("pageshow", () => {
    for (const link of root.querySelectorAll(selector)) markBusy(link, false);
  });
}
