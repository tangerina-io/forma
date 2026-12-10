import copyIcon from "../assets/icons/copy.svg?raw";
import checkIcon from "../assets/icons/check.svg?raw";

const escape = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const icon = (svg: string, className: string) =>
  svg.replace("<svg", `<svg class="${className}" aria-hidden="true"`);

/**
 * The bar of a code block, as `Code` draws it, for HTML that frames its own blocks in `.code_wrap`, such as rendered
 * Markdown: the language, when given, and the Copy button that `Code`'s script runs, with the check that replaces its
 * icon once copied. With a language the bar is a header over the code; without one, Copy sits beside the code's first
 * line. Put `Code` with `render={false}` on the page for the look and the script. `hidden` keeps the button hidden
 * until the script finds a clipboard; leave it off for a block a script adds after the page loads.
 */
export function codeBar(
  options: {
    language?: string;
    copyAriaLabel?: string;
    hidden?: boolean;
    attributes?: Record<string, string>;
  } = {},
): string {
  const { language, copyAriaLabel, hidden = false, attributes = {} } = options;
  const own = Object.entries(attributes)
    .map(([name, value]) => ` ${name}="${escape(value)}"`)
    .join("");
  const languageSpan =
    language === undefined
      ? ""
      : `<span class="code_language">${escape(language)}</span>`;
  const label =
    copyAriaLabel === undefined ? "" : ` aria-label="${escape(copyAriaLabel)}"`;
  return `<div class="code_bar"${own}>${languageSpan}<button class="code_copy" type="button"${label}${hidden ? " hidden" : ""}>${icon(copyIcon, "icon small code_copy-icon")}${icon(checkIcon, "icon small bleed code_copied-icon")}<span class="code_label" aria-live="polite">Copy</span></button></div>`;
}

/**
 * A wrapped command as `Code`'s `wrap` variant shows it: each word in its own `code_word` span, held whole on a line,
 * and the spaces between them as they are, so the text still copies exactly.
 */
export function codeWords(code: string): string {
  return code
    .split(/(\s+)/)
    .map((part) =>
      /\S/.test(part) ? `<span class="code_word">${escape(part)}</span>` : part,
    )
    .join("");
}
