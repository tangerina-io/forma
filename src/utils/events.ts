/**
 * Whether a click opens a link in place: the main button with no key held. A click with Command, Control, Shift or
 * Alt opens it in a new tab or window, or downloads it, so the page it leaves should not act on it.
 */
export const opensInPlace = (event: MouseEvent): boolean =>
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;
