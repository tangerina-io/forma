/** How a copy ended: on the clipboard, selected for the keys to copy instead, or neither. */
export type CopyOutcome = "copied" | "selected" | "failed";

/** What `copyText` does beyond the copy itself. */
export type CopyOptions = {
  /** Selected when the browser refuses the clipboard, so the keys `copyShortcut` names copy it instead. */
  select?: Node;
  /** Shows how the copy ended, then runs again with `undefined` once the outcome has shown for two seconds. */
  show?: (outcome: CopyOutcome | undefined) => void;
};

const resets = new WeakMap<Element, number>();

/** Whether the device is an Apple one, whose keyboard shortcuts use Command where others use Control. */
export const isApplePlatform = (): boolean =>
  /Mac|iPhone|iPad/.test(navigator.userAgent);

/**
 * What a copy button says when the browser refuses the clipboard, after it selects the text to copy: the keys that
 * copy it, ⌘C on Apple devices and Ctrl+C elsewhere.
 */
export const copyShortcut = (): string =>
  isApplePlatform() ? "Press ⌘C" : "Press Ctrl+C";

/** What a copy button says for an outcome of `copyText`, and `label`, its resting words, once the outcome is over. */
export const copyLabel = (
  outcome: CopyOutcome | undefined,
  label = "Copy",
): string =>
  outcome === "copied"
    ? "Copied"
    : outcome === "selected"
      ? copyShortcut()
      : outcome === "failed"
        ? "Copy failed"
        : label;

// Text still on its way, such as a fetch, goes to the clipboard as a promise within the click, since Safari refuses a
// write that comes after waiting on the network.
async function write(text: string | Promise<string>): Promise<void> {
  if (typeof text === "string") return navigator.clipboard.writeText(text);
  try {
    await navigator.clipboard.write([
      new ClipboardItem({
        "text/plain": text.then(
          (value) => new Blob([value], { type: "text/plain" }),
        ),
      }),
    ]);
  } catch {
    await navigator.clipboard.writeText(await text);
  }
}

/**
 * Copies `text` for a copy control, which holds `data-copied` for two seconds once it copied, a new copy starting the
 * two seconds again. When the browser refuses the clipboard, it selects `select` instead.
 */
export async function copyText(
  control: Element,
  text: string | Promise<string>,
  options: CopyOptions = {},
): Promise<CopyOutcome> {
  const { select, show } = options;
  let outcome: CopyOutcome = "copied";
  try {
    await write(text);
  } catch {
    outcome = select ? "selected" : "failed";
    if (select) getSelection()?.selectAllChildren(select);
  }
  show?.(outcome);
  control.toggleAttribute("data-copied", outcome === "copied");
  window.clearTimeout(resets.get(control));
  resets.set(
    control,
    window.setTimeout(() => {
      control.removeAttribute("data-copied");
      show?.(undefined);
    }, 2000),
  );
  return outcome;
}
