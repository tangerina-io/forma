import { codeToHtml } from "shiki";
import { CODE_THEMES } from "./code-themes.ts";

/**
 * Colors code for `Code`'s `html`: Shiki's lines of colored tokens, in the light and the dark theme of `CODE_THEMES`,
 * without Shiki's own `<pre>` and `<code>`, since `Code` draws the block. Run it when the page builds: it loads Shiki's
 * grammars, which a browser should not download. A site needs `shiki` installed to import this file.
 */
export async function highlight(code: string, language: string) {
  const html = await codeToHtml(code, {
    lang: language,
    themes: CODE_THEMES,
    defaultColor: false,
  });
  return html
    .replace(/^<pre\b[^>]*><code>/, "")
    .replace(/<\/code><\/pre>$/, "");
}
